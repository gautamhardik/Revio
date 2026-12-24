// Run with: node --test tests/frontend/*.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import core from '../../frontend/src/core.cjs';

const rowsOf = csv => core.selectRows(core.parseCsv(csv, 'file.csv', csv.length));
const review = (sentiment, text, date) => ({ sentiment, text, date });

test('quoted fields keep delimiters, line breaks and doubled quotes', () => {
  const { rows } = rowsOf('review,source\r\n"Good, but ""slow""\nservice",Yelp\r\n');
  assert.equal(rows[0].text, 'Good, but "slow"\nservice');
  assert.equal(rows[0].source, 'Yelp');
});

test('comma, semicolon and tab files are recognised, with or without a BOM', () => {
  for (const d of [',', ';', '\t']) {
    const { rows } = rowsOf(`\uFEFFdate${d}review${d}source\n2026-10-01${d}Nice place${d}Yelp`);
    assert.deepEqual([rows[0].text, rows[0].date, rows[0].source], ['Nice place', '2026-10-01', 'Yelp']);
  }
});

test('a quote inside an unquoted field is kept', () => {
  assert.equal(rowsOf('review\nThe 12" pizza was great').rows[0].text, 'The 12" pizza was great');
});

test('the review column is not confused with review_id or review_date', () => {
  const parsed = core.parseCsv('review_id,review_date,review_rating,review_text\n1,2026-01-01,5,Lovely', 'f.csv', 1);
  assert.equal(parsed.reviewCol, 3);
  assert.equal(parsed.idCol, 0);
  assert.equal(parsed.dateCol, 1);
});

test('without a known header the column with the longest text is used', () => {
  assert.equal(core.parseCsv('a,b\nx,A long sentence about dinner', 'f.csv', 1).reviewCol, 1);
});

test('only an explicit domain column is sent as the domain', () => {
  assert.equal(core.parseCsv('review,room_type\nNice room,Deluxe', 'f.csv', 1).domainCol, -1);
  assert.equal(core.parseCsv('review,domain\nNice room,hotel', 'f.csv', 1).domainCol, 1);
});

test('short rows and rows over the limit are counted, not dropped silently', () => {
  const { rows, skipped } = rowsOf('id,review\n1,no\n2,Good food\n3,');
  assert.equal(rows.length, 1);
  assert.equal(skipped, 2);
  const many = rowsOf('review\n' + 'Good food\n'.repeat(core.MAX_CSV_ROWS + 7));
  assert.equal(many.rows.length, core.MAX_CSV_ROWS);
  assert.equal(many.overLimit, 7);
});

test('over-long rows are left out, so they cannot make the whole request fail', () => {
  const { rows, tooLong } = rowsOf(`review\nGood food\n${'a'.repeat(core.MAX_REVIEW_CHARS + 1)}`);
  assert.deepEqual([rows.length, tooLong], [1, 1]);
});

test('a quote that is never closed is reported', () => {
  assert.equal(core.parseCsv('review\n"open\nrow 2\nrow 3', 'f.csv', 1).complete, false);
  assert.equal(core.parseCsv('review\n"closed"\nrow 2', 'f.csv', 1).complete, true);
});

test('header-only and empty files give no rows', () => {
  assert.equal(rowsOf('review,date\n').rows.length, 0);
  assert.equal(rowsOf('').rows.length, 0);
});

test('dates: accepted formats, and ambiguous or impossible ones', () => {
  const day = Date.UTC(2026, 8, 29);
  for (const text of ['29 Sep 2026', '2026-09-29', '2026-09-29T10:00:00Z', '29 September 2026', 'Sep 29, 2026', '29/09/2026', '9/29/2026']) {
    assert.equal(core.parseDate(text), day, text);
  }
  for (const text of ['', null, 'Recently', '03/04/2026', '31 Feb 2026', '2026-13-01', '30/02/2026', '13/13/2026', 'Room 2026']) {
    assert.equal(core.parseDate(text), null, String(text));
  }
  assert.equal(core.formatDay(day), '29 Sep 2026');
  assert.equal(core.formatDay(core.parseDate(core.today())), core.today());
});

test('periods end at the newest review and leave out undated reviews', () => {
  const items = ['20 Oct 2026', '14 Oct 2026', '13 Oct 2026', 'unknown'].map(d => review('Mixed', 'x', d));
  assert.equal(core.withinDays(items, 7).length, 2);
  assert.equal(core.withinDays(items, 0).length, 4);
  assert.equal(core.withinDays([review('Mixed', 'x', 'unknown')], 7).length, 0);
});

test('weekly buckets start on Monday and add up', () => {
  const buckets = core.weeklyBuckets([
    review('Positive', 'x', '5 Oct 2026'), review('Negative', 'x', '11 Oct 2026'),
    review('Mixed', 'x', '12 Oct 2026'), review('Mixed', 'x', 'unknown')
  ], 8);
  assert.deepEqual(buckets.map(b => [core.formatDay(b.start), b.total, b.positive, b.mixed, b.negative]),
    [['5 Oct 2026', 2, 1, 0, 1], ['12 Oct 2026', 1, 0, 1, 0]]);
});

test('topics match whole words only', () => {
  const text = 'A great place, back again for coffee and steam rooms';
  assert.equal(core.mentionsTopic('billing', text), false); // "coffee" contains "fee"
  assert.equal(core.mentionsTopic('staff', text), false); // "steam" contains "team"
  assert.equal(core.mentionsTopic('facility', 'The AC failed'), true);
});

test('the topic label follows the strongest topic and the sentiment', () => {
  const stains = 'Carpet had noticeable stains and hallway smelled like stale smoke. Expected better for this price.';
  assert.equal(core.topicLabel(review('Negative', stains)), 'Maintenance & Facility');
  assert.equal(core.topicLabel(review('Positive', 'Spacious suite and a comfortable bed')), 'Rooms & Amenities');
  assert.equal(core.topicLabel(review('Negative', 'I was overcharged')), 'Billing & Pricing');
  assert.equal(core.topicLabel(review('Mixed', 'It was fine')), 'General feedback');
  // The regexes are global, so a second call must not depend on the first.
  assert.equal(core.topicLabel(review('Negative', stains)), 'Maintenance & Facility');
});

test('topic percentages are not inflated', () => {
  const shares = core.topicShares([...Array(99)].map(() => review('Mixed', 'ok')).concat(review('Mixed', 'refund')));
  assert.deepEqual([shares[0].key, shares[0].count, shares[0].pct], ['billing', 1, 1]);
  assert.equal(shares[1].pct, 0);
});

test('confidence is the probability of the more likely class', () => {
  assert.equal(core.confidence({ positive_probability: 0.5 }), 0.5);
  assert.equal(core.confidence({ positive_probability: 0.1 }), 0.9);
});

test('export escapes quotes, neutralises formulas and survives a round trip', () => {
  const item = {
    id: 7, externalId: '=1+1', sentiment: 'Positive', positive_probability: 0.9, triage_status: 'LOW "x"',
    source: '@SUM(A1)', date: '1 Oct 2026', reviewed: true, text: 'Room #5, "nice"\nand clean'
  };
  const [, row] = core.parseDelimited(core.reviewsToCsv([item]));
  assert.deepEqual(row, ["'=1+1", 'Positive', '0.9000', 'LOW "x"', "'@SUM(A1)", '1 Oct 2026', 'YES', 'Room #5, "nice"\nand clean']);
});

test('escapeHtml neutralises markup and quotes', () => {
  assert.equal(core.escapeHtml(`<img src=x onerror='a("b")'>&`), '&lt;img src=x onerror=&#039;a(&quot;b&quot;)&#039;&gt;&amp;');
});
