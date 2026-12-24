/**
 * Logic without a page: CSV parsing, dates, topics, statistics and export.
 * CommonJS, so that both the bundler and Node's test runner can load it.
 */
'use strict';

const MAX_CSV_BYTES = 10 * 1024 * 1024;
const MAX_CSV_ROWS = 2500;
const MIN_REVIEW_CHARS = 4;
const MAX_REVIEW_CHARS = 20000;
const DAY_MS = 24 * 60 * 60 * 1000;

function escapeHtml(value) {
  if (value == null) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ---------------------------------------------------------------------------
// CSV
// ---------------------------------------------------------------------------

// Counts candidate delimiters outside quotes on the first line.
function detectDelimiter(text) {
  const counts = { ',': 0, ';': 0, '\t': 0 };
  let quoted = false;
  for (const ch of text) {
    if (ch === '"') quoted = !quoted;
    else if (!quoted && (ch === '\n' || ch === '\r')) break;
    else if (!quoted && ch in counts) counts[ch]++;
  }
  return Object.keys(counts).reduce((best, d) => (counts[d] > counts[best] ? d : best), ',');
}

// RFC 4180: quoted fields may contain the delimiter, line breaks and doubled quotes.
// `complete` is false when the file ends inside a quoted field.
function readDelimited(text) {
  const source = text.replace(/^\uFEFF/, '');
  const delimiter = detectDelimiter(source);
  const records = [];
  let record = [];
  let field = '';
  let quoted = false;

  const endField = () => { record.push(field.trim()); field = ''; };
  const endRecord = () => {
    endField();
    if (record.some(value => value !== '')) records.push(record);
    record = [];
  };

  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch !== '"') field += ch;
      else if (source[i + 1] === '"') { field += '"'; i++; }
      else quoted = false;
    } else if (ch === '"' && field.trim() === '') {
      field = '';
      quoted = true;
    } else if (ch === delimiter) {
      endField();
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && source[i + 1] === '\n') i++;
      endRecord();
    } else {
      field += ch;
    }
  }
  if (field !== '' || record.length) endRecord();
  return { records, complete: !quoted };
}
const parseDelimited = text => readDelimited(text).records;

const headerWords = header => header.toLowerCase().split(/[^a-z]+/).filter(Boolean);
const findColumn = (headers, words) =>
  headers.findIndex(header => headerWords(header).some(word => words.includes(word)));

// Columns such as review_id or review_date mention "review" without holding the text.
function findReviewColumn(headers, records) {
  const metadata = ['id', 'date', 'time', 'rating', 'stars', 'score', 'source', 'platform', 'url', 'count', 'category', 'type', 'title', 'sentiment'];
  const candidates = headers.map((header, index) => ({ index, words: headerWords(header) }))
    .filter(c => !c.words.some(word => metadata.includes(word)));
  for (const name of ['text', 'review', 'reviews', 'comment', 'comments', 'feedback', 'content', 'body', 'description', 'message']) {
    const match = candidates.find(c => c.words.includes(name));
    if (match) return match.index;
  }
  // No recognisable header: use the column with the longest text.
  const sample = records.slice(0, 50);
  const lengths = headers.map((_, i) => sample.reduce((sum, record) => sum + (record[i] || '').length, 0));
  return lengths.indexOf(Math.max(...lengths));
}

function parseCsv(content, filename, filesize) {
  const { records: [headers = [], ...records], complete } = readDelimited(content);
  return {
    complete,
    filename,
    filesize,
    headers,
    records,
    reviewCol: records.length ? findReviewColumn(headers, records) : -1,
    dateCol: findColumn(headers, ['date', 'time', 'timestamp']),
    sourceCol: findColumn(headers, ['source', 'platform']),
    domainCol: findColumn(headers, ['domain', 'industry']),
    idCol: findColumn(headers, ['id'])
  };
}

// Turns records into reviews for the chosen text column and says what was left out.
function selectRows(parsed) {
  const cell = (record, index) => (index === -1 ? '' : (record[index] || ''));
  const fallbackSource = (parsed.filename || 'Uploaded CSV').replace(/\.csv$/i, '');
  const length = record => cell(record, parsed.reviewCol).length;
  const longEnough = parsed.records.filter(record => length(record) >= MIN_REVIEW_CHARS);
  const usable = longEnough.filter(record => length(record) <= MAX_REVIEW_CHARS);
  return {
    rows: usable.slice(0, MAX_CSV_ROWS).map(record => ({
      text: cell(record, parsed.reviewCol),
      externalId: cell(record, parsed.idCol) || null,
      date: cell(record, parsed.dateCol) || null,
      source: cell(record, parsed.sourceCol) || fallbackSource,
      domain: cell(record, parsed.domainCol).slice(0, 100) || null
    })),
    skipped: parsed.records.length - longEnough.length,
    tooLong: longEnough.length - usable.length,
    overLimit: Math.max(0, usable.length - MAX_CSV_ROWS)
  };
}

// ---------------------------------------------------------------------------
// Dates
// ---------------------------------------------------------------------------
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// Returns a UTC day in milliseconds, or null when the text is not a date we can trust.
function parseDate(value) {
  if (!value) return null;
  const text = String(value).trim();
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(text);
  const named = /^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?,?\s+(\d{4})/.exec(text);
  const american = /^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/.exec(text);
  const slash = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(text);
  const month3 = name => MONTHS.indexOf(name.toLowerCase());
  let year, month, day;
  if (iso) [year, month, day] = [Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])];
  else if (named) [day, month, year] = [Number(named[1]), month3(named[2]), Number(named[3])];
  else if (american) [month, day, year] = [month3(american[1]), Number(american[2]), Number(american[3])];
  else if (slash) {
    // 25/12/2026 and 12/25/2026 are clear; 03/04/2026 could be March or April.
    const [first, second] = [Number(slash[1]), Number(slash[2])];
    if (first <= 12 && second <= 12 && first !== second) return null;
    [day, month, year] = first > 12 ? [first, second - 1, Number(slash[3])] : [second, first - 1, Number(slash[3])];
  } else return null;
  const time = Date.UTC(year, month, day);
  const check = new Date(time);
  return month >= 0 && check.getUTCMonth() === month && check.getUTCDate() === day ? time : null;
}

function formatDay(time) {
  const date = new Date(time);
  const month = MONTHS[date.getUTCMonth()];
  return `${date.getUTCDate()} ${month[0].toUpperCase()}${month.slice(1)} ${date.getUTCFullYear()}`;
}

const today = () => {
  const now = new Date();
  return formatDay(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};

// Keeps reviews from the last N days of the data. Imported files are often old, so the
// period ends at the newest review and not today. Undated reviews cannot be placed.
function withinDays(reviews, days) {
  if (!days) return reviews;
  const times = reviews.map(r => parseDate(r.date));
  const newest = Math.max(...times.filter(t => t !== null));
  return reviews.filter((_, i) => times[i] !== null && newest - times[i] < days * DAY_MS);
}

// Splits dated reviews into calendar weeks (Monday to Sunday), oldest first.
function weeklyBuckets(reviews, maxWeeks) {
  const weeks = new Map();
  reviews.forEach(review => {
    const time = parseDate(review.date);
    if (time === null) return;
    const monday = time - ((new Date(time).getUTCDay() + 6) % 7) * DAY_MS;
    if (!weeks.has(monday)) weeks.set(monday, []);
    weeks.get(monday).push(review);
  });
  return [...weeks.entries()]
    .sort((a, b) => a[0] - b[0])
    .slice(-maxWeeks)
    .map(([start, items]) => ({ start, end: start + 6 * DAY_MS, ...countSentiments(items) }));
}

// ---------------------------------------------------------------------------
// Scores and topics
// ---------------------------------------------------------------------------
function countSentiments(reviews) {
  const count = name => reviews.filter(r => r.sentiment === name).length;
  return { total: reviews.length, positive: count('Positive'), mixed: count('Mixed'), negative: count('Negative') };
}

// Probability of the more likely class, from 0.5 (undecided) to 1.
const confidence = review => Math.max(review.positive_probability, 1 - review.positive_probability);

// Keyword topics. `label` is what the inbox shows for each sentiment.
const TOPICS = [
  { key: 'billing', name: 'Billing, fees and refunds', regex: /\b(bill(s|ing|ed)?|(over)?charg(e|es|ed|ing)|fees?|refund\w*|deposits?|invoices?|pric(e|es|ed|ey|ing)|overpriced|expensive)\b/gi, label: { Positive: 'Value & Pricing', other: 'Billing & Pricing' } },
  { key: 'facility', name: 'Maintenance and facilities', regex: /\b(leak(s|ed|ing|y)?|broke(n)?|repair\w*|maintenance|plumbing|heater|elevators?|a\/?c|air condition\w*|noise|noisy|construction|smell(s|ed|y)?|stains?|stained|carpets?|mold|parking|wi-?fi|pool|rooms?|suites?|bathrooms?|showers?|mattress(es)?|beds?|balcony|towels?|amenities)\b/gi, label: { Positive: 'Rooms & Amenities', other: 'Maintenance & Facility' } },
  { key: 'delay', name: 'Waiting and speed of service', regex: /\b(wait(s|ed|ing)?|delay(s|ed)?|slow(ly)?|late|minutes?|hours?|queues?|quick(ly)?|fast|prompt(ly)?|rapid|turnaround|on hold)\b/gi, label: { Positive: 'Prompt Service', other: 'Slow Service & Delays' } },
  { key: 'staff', name: 'Staff and communication', regex: /\b(staff|team|managers?|servers?|waiters?|waitress(es)?|hosts?|concierge|valet|front desk|reception\w*|employees?|barista|technician|rude|unhelpful|friendly|polite|kind|attentive|helpful|welcoming|hospitality)\b/gi, label: { Positive: 'Staff & Hospitality', other: 'Staff & Communication' } },
  { key: 'cleanliness', name: 'Cleanliness', regex: /\b(clean\w*|spotless|immaculate|dirt(y)?|filthy|hygien\w*|cockroach(es)?|dust(y)?)\b/gi, label: { Positive: 'Cleanliness', other: 'Cleanliness & Hygiene' } },
  { key: 'food', name: 'Food and drink', regex: /\b(food|meals?|dinner|lunch|breakfast|dish(es)?|pizza|pasta|burgers?|steak|sushi|bread|dessert|coffee|latte|espresso|cocktails?|menu|drinks?|wine|beer|flavou?rs?|delicious|tasty|undercooked|buffet)\b/gi, label: { Positive: 'Food & Dining', other: 'Food & Dining' } }
];

const matchCount = (topic, text) => (text.match(topic.regex) || []).length;
const mentionsTopic = (key, text) => matchCount(TOPICS.find(t => t.key === key), text) > 0;

// The topic with the most keyword matches; ties go to the topic listed first.
function topicLabel(review) {
  let best = null;
  let bestCount = 0;
  TOPICS.forEach(topic => {
    const count = matchCount(topic, review.text);
    if (count > bestCount) { best = topic; bestCount = count; }
  });
  if (!best) return 'General feedback';
  return review.sentiment === 'Positive' ? best.label.Positive : best.label.other;
}

// How many of the reviews mention each topic, most frequent first.
function topicShares(reviews) {
  return TOPICS.map(topic => {
    const matching = reviews.filter(r => matchCount(topic, r.text) > 0);
    return {
      key: topic.key,
      name: topic.name,
      count: matching.length,
      pct: reviews.length ? Math.round((matching.length / reviews.length) * 100) : 0,
      sample: matching.length ? matching[0].text : ''
    };
  }).sort((a, b) => b.count - a.count);
}

// ---------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------

// Spreadsheets run cells that start with these characters as formulas.
function csvCell(value) {
  let text = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function reviewsToCsv(reviews) {
  const header = ['ID', 'Sentiment', 'Positive_Probability', 'Triage_Status', 'Source', 'Date', 'Reviewed', 'Review_Text'];
  const rows = reviews.map(r => [
    r.externalId || r.id, r.sentiment, r.positive_probability.toFixed(4), r.triage_status,
    r.source, r.date, r.reviewed ? 'YES' : 'NO', r.text
  ]);
  // The byte order mark makes Excel read the file as UTF-8.
  return '\uFEFF' + [header, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

module.exports = {
  MAX_CSV_BYTES, MAX_CSV_ROWS, MIN_REVIEW_CHARS, MAX_REVIEW_CHARS, TOPICS,
  escapeHtml, parseDelimited, parseCsv, selectRows,
  parseDate, formatDay, today, withinDays, weeklyBuckets,
  countSentiments, confidence, mentionsTopic, topicLabel, topicShares, reviewsToCsv
};
