var wf=Object.create;var Th=Object.defineProperty;var Sf=Object.getOwnPropertyDescriptor;var Ef=Object.getOwnPropertyNames;var Tf=Object.getPrototypeOf,Af=Object.prototype.hasOwnProperty;var Rf=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Cf=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ef(e))!Af.call(n,s)&&s!==t&&Th(n,s,{get:()=>e[s],enumerable:!(i=Sf(e,s))||i.enumerable});return n};var Ah=(n,e,t)=>(t=n!=null?wf(Tf(n)):{},Cf(e||!n||!n.__esModule?Th(t,"default",{value:n,enumerable:!0}):t,n));var Tl=Rf((vv,Nh)=>{"use strict";function Pf(n){return n==null?"":String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function If(n){let e={",":0,";":0,"	":0},t=!1;for(let i of n)if(i==='"')t=!t;else{if(!t&&(i===`
`||i==="\r"))break;!t&&i in e&&e[i]++}return Object.keys(e).reduce((i,s)=>e[s]>e[i]?s:i,",")}function Rh(n){let e=n.replace(/^\uFEFF/,""),t=If(e),i=[],s=[],r="",a=!1,o=()=>{s.push(r.trim()),r=""},l=()=>{o(),s.some(c=>c!=="")&&i.push(s),s=[]};for(let c=0;c<e.length;c++){let h=e[c];a?h!=='"'?r+=h:e[c+1]==='"'?(r+='"',c++):a=!1:h==='"'&&r.trim()===""?(r="",a=!0):h===t?o():h===`
`||h==="\r"?(h==="\r"&&e[c+1]===`
`&&c++,l()):r+=h}return(r!==""||s.length)&&l(),{records:i,complete:!a}}var Lf=n=>Rh(n).records,Ch=n=>n.toLowerCase().split(/[^a-z]+/).filter(Boolean),$r=(n,e)=>n.findIndex(t=>Ch(t).some(i=>e.includes(i)));function Nf(n,e){let t=["id","date","time","rating","stars","score","source","platform","url","count","category","type","title","sentiment"],i=n.map((a,o)=>({index:o,words:Ch(a)})).filter(a=>!a.words.some(o=>t.includes(o)));for(let a of["text","review","reviews","comment","comments","feedback","content","body","description","message"]){let o=i.find(l=>l.words.includes(a));if(o)return o.index}let s=e.slice(0,50),r=n.map((a,o)=>s.reduce((l,c)=>l+(c[o]||"").length,0));return r.indexOf(Math.max(...r))}function Df(n,e,t){let{records:[i=[],...s],complete:r}=Rh(n);return{complete:r,filename:e,filesize:t,headers:i,records:s,reviewCol:s.length?Nf(i,s):-1,dateCol:$r(i,["date","time","timestamp"]),sourceCol:$r(i,["source","platform"]),domainCol:$r(i,["domain","industry"]),idCol:$r(i,["id"])}}function Uf(n){let e=(a,o)=>o===-1?"":a[o]||"",t=(n.filename||"Uploaded CSV").replace(/\.csv$/i,""),i=a=>e(a,n.reviewCol).length,s=n.records.filter(a=>i(a)>=4),r=s.filter(a=>i(a)<=2e4);return{rows:r.slice(0,2500).map(a=>({text:e(a,n.reviewCol),externalId:e(a,n.idCol)||null,date:e(a,n.dateCol)||null,source:e(a,n.sourceCol)||t,domain:e(a,n.domainCol).slice(0,100)||null})),skipped:n.records.length-s.length,tooLong:s.length-r.length,overLimit:Math.max(0,r.length-2500)}}var Ph=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];function Sl(n){if(!n)return null;let e=String(n).trim(),t=/^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(e),i=/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?,?\s+(\d{4})/.exec(e),s=/^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/.exec(e),r=/^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(e),a=p=>Ph.indexOf(p.toLowerCase()),o,l,c;if(t)[o,l,c]=[Number(t[1]),Number(t[2])-1,Number(t[3])];else if(i)[c,l,o]=[Number(i[1]),a(i[2]),Number(i[3])];else if(s)[l,c,o]=[a(s[1]),Number(s[2]),Number(s[3])];else if(r){let[p,d]=[Number(r[1]),Number(r[2])];if(p<=12&&d<=12&&p!==d)return null;[c,l,o]=p>12?[p,d-1,Number(r[3])]:[d,p-1,Number(r[3])]}else return null;let h=Date.UTC(o,l,c),g=new Date(h);return l>=0&&g.getUTCMonth()===l&&g.getUTCDate()===c?h:null}function Ih(n){let e=new Date(n),t=Ph[e.getUTCMonth()];return`${e.getUTCDate()} ${t[0].toUpperCase()}${t.slice(1)} ${e.getUTCFullYear()}`}var Of=()=>{let n=new Date;return Ih(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))};function Ff(n,e){if(!e)return n;let t=n.map(s=>Sl(s.date)),i=Math.max(...t.filter(s=>s!==null));return n.filter((s,r)=>t[r]!==null&&i-t[r]<e*864e5)}function Bf(n,e){let t=new Map;return n.forEach(i=>{let s=Sl(i.date);if(s===null)return;let r=s-(new Date(s).getUTCDay()+6)%7*864e5;t.has(r)||t.set(r,[]),t.get(r).push(i)}),[...t.entries()].sort((i,s)=>i[0]-s[0]).slice(-e).map(([i,s])=>({start:i,end:i+6*864e5,...Lh(s)}))}function Lh(n){let e=t=>n.filter(i=>i.sentiment===t).length;return{total:n.length,positive:e("Positive"),mixed:e("Mixed"),negative:e("Negative")}}var kf=n=>Math.max(n.positive_probability,1-n.positive_probability),Yr=[{key:"billing",name:"Billing, fees and refunds",regex:/\b(bill(s|ing|ed)?|(over)?charg(e|es|ed|ing)|fees?|refund\w*|deposits?|invoices?|pric(e|es|ed|ey|ing)|overpriced|expensive)\b/gi,label:{Positive:"Value & Pricing",other:"Billing & Pricing"}},{key:"facility",name:"Maintenance and facilities",regex:/\b(leak(s|ed|ing|y)?|broke(n)?|repair\w*|maintenance|plumbing|heater|elevators?|a\/?c|air condition\w*|noise|noisy|construction|smell(s|ed|y)?|stains?|stained|carpets?|mold|parking|wi-?fi|pool|rooms?|suites?|bathrooms?|showers?|mattress(es)?|beds?|balcony|towels?|amenities)\b/gi,label:{Positive:"Rooms & Amenities",other:"Maintenance & Facility"}},{key:"delay",name:"Waiting and speed of service",regex:/\b(wait(s|ed|ing)?|delay(s|ed)?|slow(ly)?|late|minutes?|hours?|queues?|quick(ly)?|fast|prompt(ly)?|rapid|turnaround|on hold)\b/gi,label:{Positive:"Prompt Service",other:"Slow Service & Delays"}},{key:"staff",name:"Staff and communication",regex:/\b(staff|team|managers?|servers?|waiters?|waitress(es)?|hosts?|concierge|valet|front desk|reception\w*|employees?|barista|technician|rude|unhelpful|friendly|polite|kind|attentive|helpful|welcoming|hospitality)\b/gi,label:{Positive:"Staff & Hospitality",other:"Staff & Communication"}},{key:"cleanliness",name:"Cleanliness",regex:/\b(clean\w*|spotless|immaculate|dirt(y)?|filthy|hygien\w*|cockroach(es)?|dust(y)?)\b/gi,label:{Positive:"Cleanliness",other:"Cleanliness & Hygiene"}},{key:"food",name:"Food and drink",regex:/\b(food|meals?|dinner|lunch|breakfast|dish(es)?|pizza|pasta|burgers?|steak|sushi|bread|dessert|coffee|latte|espresso|cocktails?|menu|drinks?|wine|beer|flavou?rs?|delicious|tasty|undercooked|buffet)\b/gi,label:{Positive:"Food & Dining",other:"Food & Dining"}}],El=(n,e)=>(e.match(n.regex)||[]).length,zf=(n,e)=>El(Yr.find(t=>t.key===n),e)>0;function Vf(n){let e=null,t=0;return Yr.forEach(i=>{let s=El(i,n.text);s>t&&(e=i,t=s)}),e?n.sentiment==="Positive"?e.label.Positive:e.label.other:"General feedback"}function Gf(n){return Yr.map(e=>{let t=n.filter(i=>El(e,i.text)>0);return{key:e.key,name:e.name,count:t.length,pct:n.length?Math.round(t.length/n.length*100):0,sample:t.length?t[0].text:""}}).sort((e,t)=>t.count-e.count)}function Hf(n){let e=n==null?"":String(n);return/^[=+\-@\t\r]/.test(e)&&(e=`'${e}`),`"${e.replace(/"/g,'""')}"`}function Wf(n){let e=["ID","Sentiment","Positive_Probability","Triage_Status","Source","Date","Reviewed","Review_Text"],t=n.map(i=>[i.externalId||i.id,i.sentiment,i.positive_probability.toFixed(4),i.triage_status,i.source,i.date,i.reviewed?"YES":"NO",i.text]);return"\uFEFF"+[e,...t].map(i=>i.map(Hf).join(",")).join(`\r
`)+`\r
`}Nh.exports={MAX_CSV_BYTES:10485760,MAX_CSV_ROWS:2500,MIN_REVIEW_CHARS:4,MAX_REVIEW_CHARS:2e4,TOPICS:Yr,escapeHtml:Pf,parseDelimited:Lf,parseCsv:Df,selectRows:Uf,parseDate:Sl,formatDay:Ih,today:Of,withinDays:Ff,weeklyBuckets:Bf,countSentiments:Lh,confidence:kf,mentionsTopic:zf,topicLabel:Vf,topicShares:Gf,reviewsToCsv:Wf}});var Uh=Ah(Tl(),1),Q=(n,e=document)=>e.querySelector(n),Ut=(n,e=document)=>[...e.querySelectorAll(n)],yt=Uh.default.escapeHtml,Ft=(n,e)=>`${n.toLocaleString("en")} ${e}${n===1?"":"s"}`,Et=(n,e=0)=>`${(n*100).toFixed(e)}%`,jt=(n,e)=>n.length>e?`${n.slice(0,e).trimEnd()}…`:n,Oh=n=>`${n>0?"+":"−"}${Math.abs(n).toFixed(2)}`,Fh=n=>n.ngram_type==="char"?`…${n.term}…`:n.term;function Ot(n,e=36){let t='<g fill="#fff"><ellipse cx="14.5" cy="19" rx="4" ry="4.8"/><ellipse cx="25.5" cy="19" rx="4" ry="4.8"/></g><g fill="#150f2e"><ellipse cx="14.9" cy="19.4" rx="2.1" ry="2.7"/><ellipse cx="25.1" cy="19.4" rx="2.1" ry="2.7"/></g>',i='fill="none" stroke="#150f2e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"',s={Positive:`<circle cx="20" cy="21" r="16" fill="#22cf74"/>${t}<path d="M14.5 27a6 5 0 0 0 11 0z" fill="#150f2e"/>`,Mixed:`<rect x="4.5" y="5.5" width="31" height="31" rx="11" fill="#ffc21f"/>${t}<path d="M14.5 29q2-2.6 4 0t4 0t3-1" ${i}/>`,Negative:`<path d="M6 3l9 5h10l9-5-1.6 10.5a16 16 0 1 1-24.8 0z" fill="#ff4a38"/>${t}<path d="M15 30.5a6 5 0 0 1 10 0M9.5 11.5l7 3.4M30.5 11.5l-7 3.4" ${i}/>`,None:`<circle cx="20" cy="21" r="16" fill="#aeb3cf"/><path d="M11 20h7M22 20h7" ${i}/>`}[n];return`<svg class="face" width="${e}" height="${e}" viewBox="0 0 40 40" aria-hidden="true">${s}</svg>`}var Dh;function Tt(n,e="info",t=4200){let i=Q("#toast");i.innerHTML=`${Ot({good:"Positive",bad:"Negative"}[e]||"Mixed",30)}<span>${yt(n)}</span>`,i.classList.add("on"),clearTimeout(Dh),Dh=setTimeout(()=>i.classList.remove("on"),t)}function rn(n,e="in"){n.classList.remove(e),n.offsetWidth,n.classList.add(e)}function Zr(n,e){let t=URL.createObjectURL(new Blob([n],{type:"text/csv;charset=utf-8"}));Object.assign(document.createElement("a"),{href:t,download:e}).click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}function Jr(n,e){let t=Q("#ask");return Q("p",t).textContent=n,Q("[value=yes]",t).textContent=e,t.returnValue="",t.showModal(),new Promise(i=>t.addEventListener("close",()=>i(t.returnValue==="yes"),{once:!0}))}var qe=Ah(Tl(),1);var Bh=[{id:1,externalId:"DEMO-01",text:"Staff went above and beyond to accommodate our early arrival. Truly wonderful hospitality.",sentiment:"Positive",positive_probability:.9809,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"wonderful",weight:.3094,polarity:"Positive",ngram_type:"word"},{term:"and beyond",weight:.1943,polarity:"Positive",ngram_type:"word"},{term:"above and",weight:.1903,polarity:"Positive",ngram_type:"word"},{term:"to accommodate",weight:.1236,polarity:"Positive",ngram_type:"word"},{term:"went above",weight:.1202,polarity:"Positive",ngram_type:"word"},{term:"early",weight:.0832,polarity:"Positive",ngram_type:"word"},{term:"rri",weight:-.0701,polarity:"Negative",ngram_type:"char"},{term:"truly",weight:.0681,polarity:"Positive",ngram_type:"word"}],source:"Google Reviews",date:"29 Sep 2026",reviewed:!1},{id:2,externalId:"DEMO-02",text:"Carpet had noticeable stains and hallway smelled like stale smoke. Expected better for the price.",sentiment:"Negative",positive_probability:.056,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"stale",weight:-.4244,polarity:"Negative",ngram_type:"word"},{term:"expected",weight:.2678,polarity:"Positive",ngram_type:"word"},{term:"better",weight:-.22,polarity:"Negative",ngram_type:"word"},{term:"for the price",weight:-.2176,polarity:"Negative",ngram_type:"word"},{term:"hallway",weight:-.1415,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1025,polarity:"Positive",ngram_type:"word"},{term:"oke",weight:-.0762,polarity:"Negative",ngram_type:"char"},{term:"like",weight:.0745,polarity:"Positive",ngram_type:"word"}],source:"Booking.com",date:"30 Sep 2026",reviewed:!1},{id:3,externalId:"DEMO-03",text:"Water heater broke over the weekend and emergency maintenance came within 30 minutes. Lifesavers!",sentiment:"Mixed",positive_probability:.4174,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"weekend",weight:.1415,polarity:"Positive",ngram_type:"word"},{term:"over",weight:-.1319,polarity:"Negative",ngram_type:"word"},{term:"broke",weight:.1241,polarity:"Positive",ngram_type:"word"},{term:"minutes",weight:-.1045,polarity:"Negative",ngram_type:"word"},{term:"came",weight:-.103,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.0952,polarity:"Positive",ngram_type:"word"},{term:"water",weight:-.0881,polarity:"Negative",ngram_type:"word"},{term:"eat",weight:.0838,polarity:"Positive",ngram_type:"char"}],source:"TenantEase",date:"01 Oct 2026",reviewed:!1},{id:4,externalId:"DEMO-04",text:"Beautiful rooftop views, creative cocktail menu, and attentive servers. Highly recommend!",sentiment:"Positive",positive_probability:.996,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"highly",weight:.3569,polarity:"Positive",ngram_type:"word"},{term:"attentive",weight:.3437,polarity:"Positive",ngram_type:"word"},{term:"views",weight:.2497,polarity:"Positive",ngram_type:"word"},{term:"recommend",weight:.2395,polarity:"Positive",ngram_type:"word"},{term:"cocktail",weight:.1435,polarity:"Positive",ngram_type:"word"},{term:"reat",weight:.1241,polarity:"Positive",ngram_type:"char"},{term:"rooftop",weight:.11,polarity:"Positive",ngram_type:"word"},{term:"and",weight:.109,polarity:"Positive",ngram_type:"word"}],source:"Yelp",date:"02 Oct 2026",reviewed:!1},{id:5,externalId:"DEMO-05",text:"Unbearable construction noise starting at 6 AM every weekday with zero advance notice from management.",sentiment:"Negative",positive_probability:.0998,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"management",weight:-.2728,polarity:"Negative",ngram_type:"word"},{term:"zero",weight:-.2303,polarity:"Negative",ngram_type:"word"},{term:"notice",weight:-.1538,polarity:"Negative",ngram_type:"word"},{term:"with",weight:.089,polarity:"Positive",ngram_type:"word"},{term:"advance",weight:-.0717,polarity:"Negative",ngram_type:"word"},{term:"ara",weight:.0675,polarity:"Positive",ngram_type:"char"},{term:"every",weight:.0569,polarity:"Positive",ngram_type:"word"},{term:"noise",weight:-.0568,polarity:"Negative",ngram_type:"word"}],source:"Google Reviews",date:"03 Oct 2026",reviewed:!1},{id:6,externalId:"DEMO-06",text:"The bedroom was spotless and modern, but the elevator was out of service all weekend.",sentiment:"Mixed",positive_probability:.4531,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"but the",weight:-.2068,polarity:"Negative",ngram_type:"word"},{term:"was",weight:-.1563,polarity:"Negative",ngram_type:"word"},{term:"modern",weight:.1466,polarity:"Positive",ngram_type:"word"},{term:"weekend",weight:.1463,polarity:"Positive",ngram_type:"word"},{term:"out of",weight:-.1332,polarity:"Negative",ngram_type:"word"},{term:"elevator",weight:-.1147,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.0984,polarity:"Positive",ngram_type:"word"},{term:"of service",weight:.0901,polarity:"Positive",ngram_type:"word"}],source:"Yelp",date:"04 Oct 2026",reviewed:!1},{id:7,externalId:"DEMO-07",text:"Delicious artisanal breakfast buffet, though finding seating took over twenty minutes.",sentiment:"Positive",positive_probability:.9339,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"delicious",weight:.578,polarity:"Positive",ngram_type:"word"},{term:"though",weight:.1675,polarity:"Positive",ngram_type:"word"},{term:"over",weight:-.1599,polarity:"Negative",ngram_type:"word"},{term:"minutes",weight:-.1267,polarity:"Negative",ngram_type:"word"},{term:"breakfast buffet",weight:-.124,polarity:"Negative",ngram_type:"word"},{term:"finding",weight:.1172,polarity:"Positive",ngram_type:"word"},{term:"eat",weight:.0917,polarity:"Positive",ngram_type:"char"},{term:"art",weight:.0821,polarity:"Positive",ngram_type:"char"}],source:"Google Reviews",date:"05 Oct 2026",reviewed:!1},{id:8,externalId:"DEMO-08",text:"Friendly front desk clerk helped rebook our flight; however the room Wi-Fi was sluggish.",sentiment:"Negative",positive_probability:.2158,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"friendly",weight:.3076,polarity:"Positive",ngram_type:"word"},{term:"however",weight:-.2011,polarity:"Negative",ngram_type:"word"},{term:"clerk",weight:-.1715,polarity:"Negative",ngram_type:"word"},{term:"flight",weight:-.1677,polarity:"Negative",ngram_type:"word"},{term:"helped",weight:.1414,polarity:"Positive",ngram_type:"word"},{term:"wi fi",weight:-.1396,polarity:"Negative",ngram_type:"word"},{term:"room",weight:-.1189,polarity:"Negative",ngram_type:"word"},{term:"was",weight:-.0931,polarity:"Negative",ngram_type:"word"}],source:"Booking.com",date:"06 Oct 2026",reviewed:!1},{id:9,externalId:"DEMO-09",text:"Lovely swimming pool and relaxing spa treatments, but parking garage was extremely congested.",sentiment:"Mixed",positive_probability:.4293,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"lov",weight:.1421,polarity:"Positive",ngram_type:"char"},{term:"treatments",weight:-.1393,polarity:"Negative",ngram_type:"word"},{term:"garage",weight:.1282,polarity:"Positive",ngram_type:"word"},{term:"poo",weight:-.1264,polarity:"Negative",ngram_type:"char"},{term:"relaxing",weight:.1107,polarity:"Positive",ngram_type:"word"},{term:"swimming",weight:-.1023,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.0964,polarity:"Positive",ngram_type:"word"},{term:"was",weight:-.0904,polarity:"Negative",ngram_type:"word"}],source:"TripAdvisor",date:"07 Oct 2026",reviewed:!1},{id:10,externalId:"DEMO-10",text:"The rooftop dinner was memorable and flavors were authentic, but reservation was delayed.",sentiment:"Mixed",positive_probability:.5269,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"was",weight:-.1936,polarity:"Negative",ngram_type:"word"},{term:"dinner",weight:.155,polarity:"Positive",ngram_type:"word"},{term:"ors",weight:-.1511,polarity:"Negative",ngram_type:"char"},{term:"rooftop",weight:.123,polarity:"Positive",ngram_type:"word"},{term:"and",weight:.122,polarity:"Positive",ngram_type:"word"},{term:"del",weight:.096,polarity:"Positive",ngram_type:"char"},{term:"were",weight:-.0872,polarity:"Negative",ngram_type:"word"},{term:"authentic",weight:.0819,polarity:"Positive",ngram_type:"word"}],source:"Yelp",date:"08 Oct 2026",reviewed:!1},{id:11,externalId:"DEMO-11",text:"Spacious suite with balcony view, though checkout bill had an incorrect minibar charge.",sentiment:"Positive",positive_probability:.7709,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"suite",weight:.2251,polarity:"Positive",ngram_type:"word"},{term:"had an",weight:-.2231,polarity:"Negative",ngram_type:"word"},{term:"view",weight:.2045,polarity:"Positive",ngram_type:"word"},{term:"checkout",weight:-.2028,polarity:"Negative",ngram_type:"word"},{term:"though",weight:.1677,polarity:"Positive",ngram_type:"word"},{term:"incorrect",weight:-.1584,polarity:"Negative",ngram_type:"word"},{term:"spacious",weight:.1033,polarity:"Positive",ngram_type:"word"},{term:"with",weight:.0978,polarity:"Positive",ngram_type:"word"}],source:"Booking.com",date:"09 Oct 2026",reviewed:!1},{id:12,externalId:"DEMO-12",text:"Exceptional service from the concierge team! The amenities were top-tier throughout.",sentiment:"Positive",positive_probability:.81,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"exceptional",weight:.3546,polarity:"Positive",ngram_type:"word"},{term:"team",weight:.2502,polarity:"Positive",ngram_type:"word"},{term:"top",weight:.2018,polarity:"Positive",ngram_type:"word"},{term:"service from",weight:.1856,polarity:"Positive",ngram_type:"word"},{term:"throughout",weight:.1714,polarity:"Positive",ngram_type:"word"},{term:"amenities",weight:.0979,polarity:"Positive",ngram_type:"word"},{term:"were",weight:-.0835,polarity:"Negative",ngram_type:"word"},{term:"nci",weight:-.0475,polarity:"Negative",ngram_type:"char"}],source:"Yelp",date:"10 Oct 2026",reviewed:!1},{id:13,externalId:"DEMO-13",text:"Spotless bathroom, comfortable king mattress, and rapid Wi-Fi. Will definitely rebook.",sentiment:"Positive",positive_probability:.7895,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"definitely",weight:.2665,polarity:"Positive",ngram_type:"word"},{term:"king",weight:-.2355,polarity:"Negative",ngram_type:"word"},{term:"comfortable",weight:.1784,polarity:"Positive",ngram_type:"word"},{term:"wi fi",weight:-.1551,polarity:"Negative",ngram_type:"word"},{term:"mattress",weight:-.1548,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1104,polarity:"Positive",ngram_type:"word"},{term:"less",weight:-.0726,polarity:"Negative",ngram_type:"char"},{term:"boo",weight:.0589,polarity:"Positive",ngram_type:"char"}],source:"Booking.com",date:"11 Oct 2026",reviewed:!1},{id:14,externalId:"DEMO-14",text:"Maintenance technician was polite and fixed the garbage disposal quickly. Fast turnaround.",sentiment:"Positive",positive_probability:.8409,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"fast",weight:.3374,polarity:"Positive",ngram_type:"word"},{term:"polite",weight:.2378,polarity:"Positive",ngram_type:"word"},{term:"garbage",weight:-.1864,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1043,polarity:"Positive",ngram_type:"word"},{term:"was",weight:-.0978,polarity:"Negative",ngram_type:"word"},{term:"ici",weight:.095,polarity:"Positive",ngram_type:"char"},{term:"fixed the",weight:.0937,polarity:"Positive",ngram_type:"word"},{term:"aint",weight:.0843,polarity:"Positive",ngram_type:"char"}],source:"TenantEase",date:"12 Oct 2026",reviewed:!1},{id:15,externalId:"DEMO-15",text:"Immaculate property grounds, friendly valet attendants, and prompt room service.",sentiment:"Positive",positive_probability:.8273,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"friendly",weight:.33,polarity:"Positive",ngram_type:"word"},{term:"immaculate",weight:.1557,polarity:"Positive",ngram_type:"word"},{term:"prompt",weight:.1476,polarity:"Positive",ngram_type:"word"},{term:"room",weight:-.1276,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1065,polarity:"Positive",ngram_type:"word"},{term:"attendants",weight:.0933,polarity:"Positive",ngram_type:"word"},{term:"gro",weight:-.0666,polarity:"Negative",ngram_type:"char"},{term:"rty",weight:-.0606,polarity:"Negative",ngram_type:"char"}],source:"Google Reviews",date:"13 Oct 2026",reviewed:!1},{id:16,externalId:"DEMO-16",text:"Great central location, quiet soundproofing, and delicious espresso in the lounge.",sentiment:"Positive",positive_probability:.9971,decision_threshold:.55,needs_human_review:!1,triage_status:"LOW PRIORITY / NO HUMAN REVIEW REQUIRED",word_contributions:[{term:"great",weight:.8094,polarity:"Positive",ngram_type:"word"},{term:"delicious",weight:.6559,polarity:"Positive",ngram_type:"word"},{term:"lounge",weight:.1325,polarity:"Positive",ngram_type:"word"},{term:"and",weight:.1309,polarity:"Positive",ngram_type:"word"},{term:"location",weight:-.1128,polarity:"Negative",ngram_type:"word"},{term:"central",weight:.11,polarity:"Positive",ngram_type:"word"},{term:"quiet",weight:.103,polarity:"Positive",ngram_type:"word"},{term:"in the",weight:.0968,polarity:"Positive",ngram_type:"word"}],source:"TripAdvisor",date:"14 Oct 2026",reviewed:!1},{id:17,externalId:"DEMO-17",text:"The concierge went above expectations to secure last-minute theater tickets for us.",sentiment:"Negative",positive_probability:.3258,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"went above",weight:.1524,polarity:"Positive",ngram_type:"word"},{term:"expectations",weight:-.1131,polarity:"Negative",ngram_type:"word"},{term:"theater",weight:.1058,polarity:"Positive",ngram_type:"word"},{term:"last",weight:-.0933,polarity:"Negative",ngram_type:"word"},{term:"minute",weight:.0912,polarity:"Positive",ngram_type:"word"},{term:"tickets",weight:-.0631,polarity:"Negative",ngram_type:"word"},{term:"nci",weight:-.0435,polarity:"Negative",ngram_type:"char"},{term:"for",weight:.0396,polarity:"Positive",ngram_type:"word"}],source:"Google Reviews",date:"15 Oct 2026",reviewed:!0},{id:18,externalId:"DEMO-18",text:"Clean linens, powerful shower pressure, and warm reception upon late arrival.",sentiment:"Mixed",positive_probability:.4574,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"clean",weight:.3348,polarity:"Positive",ngram_type:"word"},{term:"erf",weight:.1412,polarity:"Positive",ngram_type:"char"},{term:"linens",weight:-.1378,polarity:"Negative",ngram_type:"word"},{term:"reception",weight:-.1263,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1166,polarity:"Positive",ngram_type:"word"},{term:"shower",weight:-.1126,polarity:"Negative",ngram_type:"word"},{term:"rfu",weight:.0878,polarity:"Positive",ngram_type:"char"},{term:"rri",weight:-.0855,polarity:"Negative",ngram_type:"char"}],source:"Booking.com",date:"16 Oct 2026",reviewed:!0},{id:19,externalId:"DEMO-19",text:"The AC has been leaking for two weeks and maintenance keeps closing my ticket without fixing it.",sentiment:"Mixed",positive_probability:.5611,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Ambiguity / Low Confidence)",word_contributions:[{term:"weeks and",weight:.1436,polarity:"Positive",ngram_type:"word"},{term:"two",weight:-.1314,polarity:"Negative",ngram_type:"word"},{term:"has been",weight:.1102,polarity:"Positive",ngram_type:"word"},{term:"the ac",weight:.0889,polarity:"Positive",ngram_type:"word"},{term:"aint",weight:.0843,polarity:"Positive",ngram_type:"char"},{term:"ticket",weight:-.0827,polarity:"Negative",ngram_type:"word"},{term:"keeps",weight:.079,polarity:"Positive",ngram_type:"word"},{term:"without",weight:.0742,polarity:"Positive",ngram_type:"word"}],source:"TenantEase",date:"17 Oct 2026",reviewed:!1},{id:20,externalId:"DEMO-20",text:"Worst customer support experience ever. Waited on hold for an hour and was hung up on twice.",sentiment:"Negative",positive_probability:.0027,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"worst",weight:-.5735,polarity:"Negative",ngram_type:"word"},{term:"an hour",weight:-.1466,polarity:"Negative",ngram_type:"word"},{term:"waited",weight:-.131,polarity:"Negative",ngram_type:"word"},{term:"hold",weight:-.1289,polarity:"Negative",ngram_type:"word"},{term:"hung",weight:-.1228,polarity:"Negative",ngram_type:"word"},{term:"customer",weight:-.1204,polarity:"Negative",ngram_type:"word"},{term:"and was",weight:.0913,polarity:"Positive",ngram_type:"word"},{term:"twice",weight:-.0754,polarity:"Negative",ngram_type:"word"}],source:"Yelp",date:"18 Oct 2026",reviewed:!1},{id:21,externalId:"DEMO-21",text:"Billing department charged me twice for utility fees. Still waiting on a refund three weeks later.",sentiment:"Negative",positive_probability:.0232,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"refund",weight:-.1963,polarity:"Negative",ngram_type:"word"},{term:"still waiting",weight:-.1903,polarity:"Negative",ngram_type:"word"},{term:"charged",weight:-.1837,polarity:"Negative",ngram_type:"word"},{term:"department",weight:-.1512,polarity:"Negative",ngram_type:"word"},{term:"later",weight:-.1235,polarity:"Negative",ngram_type:"word"},{term:"three",weight:-.0955,polarity:"Negative",ngram_type:"word"},{term:"twice",weight:-.0853,polarity:"Negative",ngram_type:"word"},{term:"waiting on",weight:-.066,polarity:"Negative",ngram_type:"word"}],source:"TenantEase",date:"19 Oct 2026",reviewed:!1},{id:22,externalId:"DEMO-22",text:"Food arrived cold and undercooked. Took nearly fifty minutes to receive our simple order.",sentiment:"Negative",positive_probability:.0058,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"cold",weight:-.3409,polarity:"Negative",ngram_type:"word"},{term:"undercooked",weight:-.259,polarity:"Negative",ngram_type:"word"},{term:"food",weight:-.2478,polarity:"Negative",ngram_type:"word"},{term:"simple",weight:.1443,polarity:"Positive",ngram_type:"word"},{term:"minutes to",weight:-.1351,polarity:"Negative",ngram_type:"word"},{term:"receive",weight:-.1152,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1151,polarity:"Positive",ngram_type:"word"},{term:"rri",weight:-.0816,polarity:"Negative",ngram_type:"char"}],source:"Google Reviews",date:"20 Oct 2026",reviewed:!1},{id:23,externalId:"DEMO-23",text:"Keycard stopped working late at night and night auditor was nowhere to be found.",sentiment:"Negative",positive_probability:.2406,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"to be",weight:-.2448,polarity:"Negative",ngram_type:"word"},{term:"at night",weight:.1761,polarity:"Positive",ngram_type:"word"},{term:"found",weight:.1577,polarity:"Positive",ngram_type:"word"},{term:"night and",weight:-.0977,polarity:"Negative",ngram_type:"word"},{term:"was",weight:-.0874,polarity:"Negative",ngram_type:"word"},{term:"working",weight:.0824,polarity:"Positive",ngram_type:"word"},{term:"now",weight:-.0652,polarity:"Negative",ngram_type:"char"},{term:"top",weight:.0651,polarity:"Positive",ngram_type:"char"}],source:"Booking.com",date:"21 Oct 2026",reviewed:!1},{id:24,externalId:"DEMO-24",text:"Shower drain backed up immediately causing water damage in the bathroom. Staff refused discount.",sentiment:"Negative",positive_probability:.2018,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"immediately",weight:.173,polarity:"Positive",ngram_type:"word"},{term:"the bathroom",weight:-.0991,polarity:"Negative",ngram_type:"word"},{term:"discount",weight:.0933,polarity:"Positive",ngram_type:"word"},{term:"drain",weight:-.0924,polarity:"Negative",ngram_type:"word"},{term:"shower",weight:-.0915,polarity:"Negative",ngram_type:"word"},{term:"water",weight:-.0877,polarity:"Negative",ngram_type:"word"},{term:"ama",weight:.0839,polarity:"Positive",ngram_type:"char"},{term:"staff",weight:.0721,polarity:"Positive",ngram_type:"word"}],source:"TripAdvisor",date:"22 Oct 2026",reviewed:!1},{id:25,externalId:"DEMO-25",text:"Hidden resort fees added to bill that were never disclosed during online reservation.",sentiment:"Negative",positive_probability:.249,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"hidden",weight:.2354,polarity:"Positive",ngram_type:"word"},{term:"never",weight:-.1554,polarity:"Negative",ngram_type:"word"},{term:"during",weight:.1141,polarity:"Positive",ngram_type:"word"},{term:"dis",weight:-.0708,polarity:"Negative",ngram_type:"char"},{term:"were",weight:-.0695,polarity:"Negative",ngram_type:"word"},{term:"online",weight:.0672,polarity:"Positive",ngram_type:"word"},{term:"res",weight:-.061,polarity:"Negative",ngram_type:"char"},{term:"eso",weight:.0598,polarity:"Positive",ngram_type:"char"}],source:"Booking.com",date:"23 Oct 2026",reviewed:!1},{id:26,externalId:"DEMO-26",text:"Room was noisy facing the loading dock and street traffic. Could not sleep well.",sentiment:"Negative",positive_probability:.1748,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"not",weight:-.3764,polarity:"Negative",ngram_type:"word"},{term:"well",weight:.223,polarity:"Positive",ngram_type:"word"},{term:"traffic",weight:-.2091,polarity:"Negative",ngram_type:"word"},{term:"room was",weight:.1657,polarity:"Positive",ngram_type:"word"},{term:"noisy",weight:-.1528,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1168,polarity:"Positive",ngram_type:"word"},{term:"street",weight:.1032,polarity:"Positive",ngram_type:"word"},{term:"could",weight:.063,polarity:"Positive",ngram_type:"word"}],source:"Yelp",date:"24 Oct 2026",reviewed:!0},{id:27,externalId:"DEMO-27",text:"Breakfast was stale and coffee machine broke down during peak morning rush.",sentiment:"Negative",positive_probability:.2093,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"stale",weight:-.3694,polarity:"Negative",ngram_type:"word"},{term:"machine",weight:-.1469,polarity:"Negative",ngram_type:"word"},{term:"broke",weight:.1164,polarity:"Positive",ngram_type:"word"},{term:"during",weight:.1046,polarity:"Positive",ngram_type:"word"},{term:"down",weight:-.1027,polarity:"Negative",ngram_type:"word"},{term:"peak",weight:.0931,polarity:"Positive",ngram_type:"word"},{term:"and coffee",weight:.0911,polarity:"Positive",ngram_type:"word"},{term:"was",weight:-.0837,polarity:"Negative",ngram_type:"word"}],source:"Google Reviews",date:"25 Oct 2026",reviewed:!0},{id:28,externalId:"DEMO-28",text:"Gym equipment had out of order signs and towels were completely empty at 8 AM.",sentiment:"Negative",positive_probability:.0625,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"empty",weight:-.3395,polarity:"Negative",ngram_type:"word"},{term:"completely",weight:-.1664,polarity:"Negative",ngram_type:"word"},{term:"out of",weight:-.1301,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.0961,polarity:"Positive",ngram_type:"word"},{term:"were",weight:-.0687,polarity:"Negative",ngram_type:"word"},{term:"owe",weight:-.0683,polarity:"Negative",ngram_type:"char"},{term:"sign",weight:-.0601,polarity:"Negative",ngram_type:"char"},{term:"order",weight:.0585,polarity:"Positive",ngram_type:"word"}],source:"Booking.com",date:"26 Oct 2026",reviewed:!0},{id:29,externalId:"DEMO-29",text:"Parking lot gate was stuck shut and caused several guests to miss morning appointments.",sentiment:"Negative",positive_probability:.0924,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"miss",weight:.3164,polarity:"Positive",ngram_type:"word"},{term:"guests",weight:-.1427,polarity:"Negative",ngram_type:"word"},{term:"and",weight:.1014,polarity:"Positive",ngram_type:"word"},{term:"was",weight:-.095,polarity:"Negative",ngram_type:"word"},{term:"parking lot",weight:-.0833,polarity:"Negative",ngram_type:"word"},{term:"gate",weight:-.0771,polarity:"Negative",ngram_type:"word"},{term:"appo",weight:.0761,polarity:"Positive",ngram_type:"char"},{term:"uck",weight:-.0698,polarity:"Negative",ngram_type:"char"}],source:"TenantEase",date:"27 Oct 2026",reviewed:!0},{id:30,externalId:"DEMO-30",text:"Overcharged on mini-fridge bottled water despite never opening the refrigerator door.",sentiment:"Negative",positive_probability:.0756,decision_threshold:.55,needs_human_review:!0,triage_status:"ESCALATE (Negative / High Risk)",word_contributions:[{term:"mini",weight:.2438,polarity:"Positive",ngram_type:"word"},{term:"never",weight:-.1892,polarity:"Negative",ngram_type:"word"},{term:"opening",weight:.1843,polarity:"Positive",ngram_type:"word"},{term:"water",weight:-.1096,polarity:"Negative",ngram_type:"word"},{term:"overc",weight:-.0854,polarity:"Negative",ngram_type:"char"},{term:"dge",weight:.0806,polarity:"Positive",ngram_type:"char"},{term:"oor",weight:-.0756,polarity:"Negative",ngram_type:"char"},{term:"rat",weight:-.0701,polarity:"Negative",ngram_type:"char"}],source:"Yelp",date:"28 Oct 2026",reviewed:!0}],Al=[{text:"The room was clean and the staff were kind, but check-in took nearly forty minutes and no one explained the delay.",source:"Google Reviews",date:"12 Oct 2026"},{text:"Exceptional service from the front desk team! The amenities were top-tier and breakfast was fresh.",source:"Yelp",date:"11 Oct 2026"},{text:"The AC has been leaking for two weeks and maintenance keeps closing my ticket without fixing it. Unacceptable.",source:"TenantEase",date:"10 Oct 2026"},{text:"Great location and quiet neighborhood, though parking fees are surprisingly steep.",source:"Google Reviews",date:"9 Oct 2026"},{text:"Worst customer support experience ever. Waited on hold for an hour and was hung up on twice.",source:"Yelp",date:"8 Oct 2026"},{text:"Seamless check-in, spotless bathroom, comfortable mattress, and rapid Wi-Fi. Will definitely book again.",source:"Booking.com",date:"8 Oct 2026"},{text:"Food was good but the service was agonizingly slow. Took 45 minutes to get our entrees.",source:"Yelp",date:"7 Oct 2026"},{text:"The maintenance tech was polite and fixed the garbage disposal quickly. Appreciate the fast turnaround.",source:"TenantEase",date:"6 Oct 2026"},{text:"Billing department charged me twice for utility fees. Still waiting on a refund three weeks later.",source:"TenantEase",date:"5 Oct 2026"},{text:"Pleasant stay overall. Nice pool area and friendly valet staff.",source:"TripAdvisor",date:"4 Oct 2026"},{text:"Unbearable construction noise starting at 6 AM every weekday with zero advance notice from management.",source:"Google Reviews",date:"3 Oct 2026"},{text:"Beautiful rooftop views, creative cocktail menu, and attentive servers. Highly recommend!",source:"Yelp",date:"2 Oct 2026"},{text:"Water heater broke over the weekend and emergency maintenance came within 30 minutes. Lifesavers!",source:"TenantEase",date:"1 Oct 2026"},{text:"Carpet had noticeable stains and hallway smelled like stale smoke. Expected better for this price.",source:"Booking.com",date:"30 Sep 2026"},{text:"Staff went above and beyond to accommodate our early arrival. Truly wonderful hospitality.",source:"Google Reviews",date:"29 Sep 2026"}];var Rl="revio_reviews_state_v4",Gh="revio_user_settings_v2",Cl={sun:"#ffe14a",lime:"#c3f73a",candy:"#ffa3d1",cloud:"#ffffff"},jr={workspaceName:"Demo workspace",theme:"light",accent:"sun",sound:!1,calm:!1},En={tab:"all",search:"",topic:"all",status:"all",days:0},Pl=n=>{try{return globalThis[n]??null}catch{return null}};function Hh(n,e){try{return JSON.parse(Pl(n).getItem(e))}catch{return null}}function Wh(n,e,t){try{return Pl(n).setItem(e,JSON.stringify(t)),!0}catch{return!1}}var Xh=()=>Bh.map(n=>({...n})),Ls=Hh("sessionStorage",Rl),kh=!!(Ls&&Array.isArray(Ls.reviews)&&Ls.reviews.length),Xf=Hh("localStorage",Gh)||{},Se={reviews:kh?Ls.reviews:Xh(),isDemo:kh?!!Ls.isDemo:!0,settings:{...jr,...Object.fromEntries(Object.entries(Xf).filter(([n])=>n in jr))},filters:{...En},sort:"priority",selected:new Set};Se.settings.accent in Cl||(Se.settings.accent="sun");var qf=Math.max(0,...Se.reviews.map(n=>n.id))+1,Xn=()=>Wh("sessionStorage",Rl,{reviews:Se.reviews,isDemo:Se.isDemo}),qh=()=>Wh("localStorage",Gh,Se.settings);function Qr(n,e){return{id:qf++,externalId:e.externalId||null,text:n.text,sentiment:n.display_sentiment,positive_probability:n.positive_probability,decision_threshold:n.decision_threshold,needs_human_review:n.needs_human_review,triage_status:n.triage_status,word_contributions:n.word_contributions,source:e.source,date:e.date||"",reviewed:!1}}function ea(n,{fictional:e=!1}={}){return Se.reviews=e||Se.isDemo?n:[...n,...Se.reviews],Se.isDemo=e,Se.selected.clear(),Xn()}function $h(){Se.reviews=Xh(),Se.isDemo=!0,Se.selected.clear(),Se.filters={...En};try{Pl("sessionStorage").removeItem(Rl)}catch{}}var Vi=n=>Se.reviews.find(e=>e.id===n),ci=n=>n.needs_human_review&&!n.reviewed,Il=n=>n.reviewed?"read":n.needs_human_review?"person":"low",Ns=n=>{n.reviewed=!0},ta=n=>{n.needs_human_review||(n.triage_status="ESCALATE (Added by a reviewer)"),n.needs_human_review=!0,n.reviewed=!1},Yh={all:()=>!0,person:ci,Negative:n=>n.sentiment==="Negative",Mixed:n=>n.sentiment==="Mixed",Positive:n=>n.sentiment==="Positive"},$f={all:()=>!0,critical:n=>n.sentiment!=="Positive",person:ci,read:n=>n.reviewed,low:n=>!n.needs_human_review&&!n.reviewed},Kr=n=>qe.default.parseDate(n.date)??-1/0,zh=n=>(ci(n)?4:0)+{Negative:2,Mixed:1,Positive:0}[n.sentiment],Vh=(n,e)=>n===e?0:n<e?-1:1,Yf={priority:(n,e)=>zh(e)-zh(n)||n.positive_probability-e.positive_probability,newest:(n,e)=>Vh(Kr(e),Kr(n))||e.id-n.id,oldest:(n,e)=>Vh(Kr(n),Kr(e))||n.id-e.id,surest:(n,e)=>qe.default.confidence(e)-qe.default.confidence(n),unsure:(n,e)=>qe.default.confidence(n)-qe.default.confidence(e)},Ll=n=>Se.reviews.filter(Yh[n]).length,Zh=()=>Object.keys(En).some(n=>Se.filters[n]!==En[n]);function Jh(){let{tab:n,search:e,topic:t,status:i,days:s}=Se.filters,r=e.trim().toLowerCase();return qe.default.withinDays(Se.reviews,s).filter(Yh[n]).filter($f[i]).filter(a=>t==="all"||qe.default.mentionsTopic(t,a.text)).filter(a=>!r||[a.text,a.source,qe.default.topicLabel(a)].some(o=>o.toLowerCase().includes(r))).sort(Yf[Se.sort])}function Nl(n){return n.split(/\r?\n/).map(e=>e.trim().replace(/^(?:[-*•]|\d+[.)])\s+/,"").replace(/^["“](.*)["”]$/,"$1").trim()).filter(e=>e.length>=qe.default.MIN_REVIEW_CHARS&&e.length<=qe.default.MAX_REVIEW_CHARS).slice(0,qe.default.MAX_CSV_ROWS).map(e=>({text:e,externalId:null,date:qe.default.today(),source:"Pasted text",domain:null}))}function Kh(n){let e=[],t=1/0;for(let i of n){let s=i.text.length*2+100;(t+s>500*1024||e[e.length-1].length===50)&&(e.push([]),t=0),e[e.length-1].push(i),t+=s}return e}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Dd=0,yc=1,Ud=2;var On=1,Od=2,vs=3,gn=0,Bt=1,oi=2,Fn=0,ys=1,Mc=2,bc=3,wc=4,Fd=5;var Bn=100,Bd=101,kd=102,zd=103,Vd=104,Gd=200,Hd=201,Wd=202,Xd=203,Sc=204,Ec=205,qd=206,$d=207,Yd=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,eu=214,La=0,Na=1,Da=2,os=3,Ua=4,Oa=5,Fa=6,Ba=7,po=0,tu=1,iu=2,Oi=0,Tc=1,Ac=2,Rc=3,Cc=4,Pc=5,Ic=6,Er=7;var Lc=300,Ki=301,xn=302,Tr=303,Ar=304,ka=1e3,Ti=1001,za=1002,bt=1003,mo=1004;var Nc=1005;var Yt=1006,nu=1007;var kn=1008;var Kt=1009,Dc=1010,Uc=1011,Ms=1012,go=1013,yi=1014,li=1015,Mi=1016,xo=1017,_o=1018,zn=1020,Oc=35902,Fc=35899,Bc=1021,kc=1022,bi=1023,Ai=1026,Fi=1027,vo=1028,yo=1029,_n=1030,Mo=1031;var bo=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,wo=35840,So=35841,Eo=35842,To=35843,Ao=36196,Ro=37492,Co=37496,Po=37488,Io=37489,Lr=37490,Lo=37491,No=37808,Do=37809,Uo=37810,Oo=37811,Fo=37812,Bo=37813,ko=37814,zo=37815,Vo=37816,Go=37817,Ho=37818,Wo=37819,Xo=37820,qo=37821,$o=36492,Yo=36494,Zo=36495,Jo=36283,Ko=36284,Nr=36285,jo=36286;var Hs=2300,Va=2301,Pa=2302,oc=2303,lc=2400,cc=2401,hc=2402;var su=3200;var Dr=0,ru=1,ji="",qt="srgb",Ws="srgb-linear",Xs="linear",ht="srgb";var Ia=7680;var au=519,ou=512,lu=513,cu=514,zc=515,hu=516,du=517,Vc=518,Gc=519,uu=35044,Qo=35048;var Hc="300 es",di=2e3,ls=2001;function Zf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jf.Float16Array=Float16Array);function Kf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fu(){let n=qs("canvas");return n.style.display="block",n}var jh={},cs=null;function Wc(...n){let e="THREE."+n.shift();cs?cs("log",e,...n):console.log(e,...n)}function pu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=pu(n);let e="THREE."+n.shift();if(cs)cs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=pu(n);let e="THREE."+n.shift();if(cs)cs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ui(...n){let e=n.join(" ");e in jh||(jh[e]=!0,ze(...n))}function mu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var gu={[La]:La,[Da]:Fa,[Ua]:Ua,[os]:Oa,[Na]:Na,[Fa]:Da,[Ba]:Ba,[Oa]:os},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Ga=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function jf(n,e){return(n%e+e)%e}function Ul(n,e,t){return(1-t)*n+t*e}function el(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ep(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],g=i[s+3],p=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(g!==_||l!==p||c!==d||h!==x){let u=l*p+c*d+h*x+g*_;u<0&&(p=-p,d=-d,x=-x,_=-_,u=-u);let m=1-o;if(u<.9995){let y=Math.acos(u),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+p*o,c=c*m+d*o,h=h*m+x*o,g=g*m+_*o}else{l=l*m+p*o,c=c*m+d*o,h=h*m+x*o,g=g*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=y,c*=y,h*=y,g*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],g=r[a],p=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+h*g+l*d-c*p,e[t+1]=l*x+h*p+c*g-o*d,e[t+2]=c*x+h*d+o*p-l*g,e[t+3]=h*x-o*g-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),g=o(r/2),p=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*h*g+c*d*x,this._y=c*d*g-p*h*x,this._z=c*h*x+p*d*g,this._w=c*h*g-p*d*x;break;case"YXZ":this._x=p*h*g+c*d*x,this._y=c*d*g-p*h*x,this._z=c*h*x-p*d*g,this._w=c*h*g+p*d*x;break;case"ZXY":this._x=p*h*g-c*d*x,this._y=c*d*g+p*h*x,this._z=c*h*x+p*d*g,this._w=c*h*g-p*d*x;break;case"ZYX":this._x=p*h*g-c*d*x,this._y=c*d*g+p*h*x,this._z=c*h*x-p*d*g,this._w=c*h*g+p*d*x;break;case"YZX":this._x=p*h*g+c*d*x,this._y=c*d*g+p*h*x,this._z=c*h*x-p*d*g,this._w=c*h*g-p*d*x;break;case"XZY":this._x=p*h*g-c*d*x,this._y=c*d*g-p*h*x,this._z=c*h*x+p*d*g,this._w=c*h*g+p*d*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],p=i+o+g;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>g){let d=2*Math.sqrt(1+i-o-g);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>g){let d=2*Math.sqrt(1+o-i-g);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+g-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),g=2*(r*i-a*t);return this.x=t+l*c+a*g-o*h,this.y=i+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new F,Qh=new Ci,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],g=i[7],p=i[2],d=i[5],x=i[8],_=s[0],u=s[3],m=s[6],y=s[1],T=s[4],w=s[7],E=s[2],M=s[5],f=s[8];return r[0]=a*_+o*y+l*E,r[3]=a*u+o*T+l*M,r[6]=a*m+o*w+l*f,r[1]=c*_+h*y+g*E,r[4]=c*u+h*T+g*M,r[7]=c*m+h*w+g*f,r[2]=p*_+d*y+x*E,r[5]=p*u+d*T+x*M,r[8]=p*m+d*w+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,p=o*l-h*r,d=c*r-a*l,x=t*g+i*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=g*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new We,ed=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:Xs,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var st=tp();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qn,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qn===void 0&&(qn=qs("canvas")),qn.width=e.width,qn.height=e.height;let s=qn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var np=0,kl=new F,Zt=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Yt,a=kn,o=bi,l=Kt,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=bs(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Lc;Zt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],p=l[1],d=l[5],x=l[9],_=l[2],u=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(g-_)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(g+_)<.1&&Math.abs(x+u)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(d+1)/2,E=(m+1)/2,M=(h+p)/4,f=(g+_)/4,v=(x+u)/4;return T>w&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=f/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=v/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=f/r,s=v/r),this.set(i,s,r,t),this}let y=Math.sqrt((u-x)*(u-x)+(g-_)*(g-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(u-x)/y,this.y=(g-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends Ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Wa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$s=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,g,p,d,x,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,g,p,d,x,_,u)}set(e,t,i,s,r,a,o,l,c,h,g,p,d,x,_,u){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=p,m[3]=d,m[7]=x,m[11]=_,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$n.setFromMatrixColumn(e,0).length(),r=1/$n.setFromMatrixColumn(e,1).length(),a=1/$n.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*g,x=o*h,_=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=d+x*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*g,x=c*h,_=c*g;t[0]=p+_*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=d*o-x,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*g,x=c*h,_=c*g;t[0]=p-_*o,t[4]=-a*g,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*g,x=o*h,_=o*g;t[0]=l*h,t[4]=x*c-d,t[8]=p*c+_,t[1]=l*g,t[5]=_*c+p,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=_-p*g,t[8]=x*g+d,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*g+x,t[10]=p-_*g}else if(e.order==="XZY"){let p=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=p*g+_,t[5]=a*h,t[9]=d*g-x,t[2]=x*g-d,t[6]=o*h,t[10]=_*g+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,i){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),an.crossVectors(i,Qt),an.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),an.crossVectors(i,Qt)),an.normalize(),ia.crossVectors(Qt,an),s[0]=an.x,s[4]=ia.x,s[8]=Qt.x,s[1]=an.y,s[5]=ia.y,s[9]=Qt.y,s[2]=an.z,s[6]=ia.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],g=i[5],p=i[9],d=i[13],x=i[2],_=i[6],u=i[10],m=i[14],y=i[3],T=i[7],w=i[11],E=i[15],M=s[0],f=s[4],v=s[8],R=s[12],A=s[1],I=s[5],D=s[9],P=s[13],N=s[2],B=s[6],W=s[10],k=s[14],$=s[3],H=s[7],q=s[11],se=s[15];return r[0]=a*M+o*A+l*N+c*$,r[4]=a*f+o*I+l*B+c*H,r[8]=a*v+o*D+l*W+c*q,r[12]=a*R+o*P+l*k+c*se,r[1]=h*M+g*A+p*N+d*$,r[5]=h*f+g*I+p*B+d*H,r[9]=h*v+g*D+p*W+d*q,r[13]=h*R+g*P+p*k+d*se,r[2]=x*M+_*A+u*N+m*$,r[6]=x*f+_*I+u*B+m*H,r[10]=x*v+_*D+u*W+m*q,r[14]=x*R+_*P+u*k+m*se,r[3]=y*M+T*A+w*N+E*$,r[7]=y*f+T*I+w*B+E*H,r[11]=y*v+T*D+w*W+E*q,r[15]=y*R+T*P+w*k+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],p=e[10],d=e[14],x=e[3],_=e[7],u=e[11],m=e[15],y=l*d-c*p,T=o*d-c*g,w=o*p-l*g,E=a*d-c*h,M=a*p-l*h,f=a*g-o*h;return t*(_*y-u*T+m*w)-i*(x*y-u*E+m*M)+s*(x*T-_*E+m*f)-r*(x*w-_*M+u*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],p=e[10],d=e[11],x=e[12],_=e[13],u=e[14],m=e[15],y=t*o-i*a,T=t*l-s*a,w=t*c-r*a,E=i*l-s*o,M=i*c-r*o,f=s*c-r*l,v=h*_-g*x,R=h*u-p*x,A=h*m-d*x,I=g*u-p*_,D=g*m-d*_,P=p*m-d*u,N=y*P-T*D+w*I+E*A-M*R+f*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(o*P-l*D+c*I)*B,e[1]=(s*D-i*P-r*I)*B,e[2]=(_*f-u*M+m*E)*B,e[3]=(p*M-g*f-d*E)*B,e[4]=(l*A-a*P-c*R)*B,e[5]=(t*P-s*A+r*R)*B,e[6]=(u*w-x*f-m*T)*B,e[7]=(h*f-p*w+d*T)*B,e[8]=(a*D-o*A+c*v)*B,e[9]=(i*A-t*D-r*v)*B,e[10]=(x*M-_*w+m*y)*B,e[11]=(g*w-h*M-d*y)*B,e[12]=(o*R-a*I-l*v)*B,e[13]=(t*I-i*R+s*v)*B,e[14]=(_*T-x*E-u*y)*B,e[15]=(h*E-g*T+p*y)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,p=r*c,d=r*h,x=r*g,_=a*h,u=a*g,m=o*g,y=l*c,T=l*h,w=l*g,E=i.x,M=i.y,f=i.z;return s[0]=(1-(_+m))*E,s[1]=(d+w)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(d-w)*M,s[5]=(1-(p+m))*M,s[6]=(u+y)*M,s[7]=0,s[8]=(x+T)*f,s[9]=(u-y)*f,s[10]=(1-(p+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$n.set(s[0],s[1],s[2]).length(),o=$n.set(s[4],s[5],s[6]).length(),l=$n.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,g=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===di)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ls)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di,l=!1){let c=this.elements,h=2/(t-e),g=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===di)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===ls)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$n=new F,gi=new dt,sp=new F(0,0,0),rp=new F(1,1,1),an=new F,ia=new F,Qt=new F,id=new dt,nd=new Ci,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,sd=new F,Yn=new Ci,Gi=new dt,na=new F,Ds=new F,op=new F,lp=new Ci,rd=new F(1,0,0),ad=new F(0,1,0),od=new F(0,0,1),ld={type:"added"},cp={type:"removed"},Zn={type:"childadded",child:null},zl={type:"childremoved",child:null},Vl=!0,Gl=!0,Jt=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Pi,i=new Ci,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new We}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Vl,this.matrixWorldAutoUpdate=Gl,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.premultiply(Yn),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ds,na,this.up):Gi.lookAt(na,Ds,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Yn.setFromRotationMatrix(Gi),this.quaternion.premultiply(Yn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),p=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl=e}};Jt.DEFAULT_UP=new F(0,1,0);var $t=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let u=t.getJointPose(_,i),m=this._getHandJoint(c,_);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=h.position.distanceTo(g.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function Hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=jf(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=xu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return st.workingToColorSpace(Gt.copy(this),e),Math.round(Je(Gt.r*255,0,255))*65536+Math.round(Je(Gt.g*255,0,255))*256+Math.round(Je(Gt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=qt){st.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,s=Gt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Tn),xi.s===0&&(xi.h=Tn.h),Tn.s===0&&(Tn.h=xi.h);let i=Ul(xi.h,Tn.h,t),s=Ul(xi.s,Tn.s,t),r=Ul(xi.l,Tn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new $e;$e.NAMES=xu;var Ln=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new F,Hi=new F,Wl=new F,Wi=new F,Jn=new F,Kn=new F,cd=new F,Xl=new F,ql=new F,$l=new F,Yl=new gt,Zl=new gt,Jl=new gt,Ys=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),Hi.subVectors(i,t),Wl.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Hi),l=_i.dot(Wl),c=Hi.dot(Hi),h=Hi.dot(Wl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,d=(c*l-o*h)*p,x=(a*h-o*l)*p;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,i),Jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(Jl,r.z),a}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),Hi.subVectors(e,t),_i.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),_i.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Jn.subVectors(s,i),Kn.subVectors(r,i),Xl.subVectors(e,i);let l=Jn.dot(Xl),c=Kn.dot(Xl);if(l<=0&&c<=0)return t.copy(i);ql.subVectors(e,s);let h=Jn.dot(ql),g=Kn.dot(ql);if(h>=0&&g<=h)return t.copy(s);let p=l*g-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Jn,a);$l.subVectors(e,r);let d=Jn.dot($l),x=Kn.dot($l);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Kn,o);let u=h*x-d*g;if(u<=0&&g-h>=0&&d-x>=0)return cd.subVectors(r,s),o=(g-h)/(g-h+(d-x)),t.copy(s).addScaledVector(cd,o);let m=1/(u+_+p);return a=_*m,o=p*m,t.copy(i).addScaledVector(Jn,a).addScaledVector(Kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Us),ra.subVectors(this.max,Us),jn.subVectors(e.a,Us),Qn.subVectors(e.b,Us),es.subVectors(e.c,Us),!Kl(dp,jn,Qn,es,ra)))return!1;on.subVectors(Qn,jn),ln.subVectors(es,Qn),An.subVectors(jn,es);let t=[0,-on.z,on.y,0,-ln.z,ln.y,0,-An.z,An.y,on.z,0,-on.x,ln.z,0,-ln.x,An.z,0,-An.x,-on.y,on.x,0,-ln.y,ln.x,0,-An.y,An.x,0];return Kl(t,jn,Qn,es,ra)?(aa.crossVectors(on,ln),t=[aa.x,aa.y,aa.z],Kl(t,jn,Qn,es,ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,sa=new Ii,jn=new F,Qn=new F,es=new F,on=new F,ln=new F,An=new F,Us=new F,ra=new F,aa=new F,Rn=new F,dp=[1,0,0,0,1,0,0,0,1];function Kl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rn.fromArray(n,r);let o=s.x*Math.abs(Rn.x)+s.y*Math.abs(Rn.y)+s.z*Math.abs(Rn.z),l=e.dot(Rn),c=t.dot(Rn),h=i.dot(Rn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pt=new F,oa=new re,up=0,ii=class extends Ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ep(e,this.array)}};var Zs=class extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Js=class extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}},fp=new Ii,Os=new F,jl=new F,hn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(jl)),this.expandByPoint(Os.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pp=0,hi=new dt,Ql=new Jt,ts=new F,ei=new Ii,Fs=new Ii,Si=new F,la=new F,ca=new F,si=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?Js:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,ei.min),ca.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(ei.min,Fs.min),ca.addVectors(ei.max,Fs.max),ei.expandByPoint(la),ei.expandByPoint(ca)):(ei.expandByPoint(Fs.min),ei.expandByPoint(Fs.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),Si.add(ts)),s=Math.max(s,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,g=new F,p=new F,d=new re,x=new re,_=new re,u=new F,m=new F;function y(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),g.fromBufferAttribute(i,A),p.fromBufferAttribute(i,I),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),g.sub(h),p.sub(h),x.sub(d),_.sub(d);let D=1/(x.x*_.y-_.x*x.y);isFinite(D)&&(u.copy(g).multiplyScalar(_.y).addScaledVector(p,-x.y).multiplyScalar(D),m.copy(p).multiplyScalar(x.x).addScaledVector(g,-_.x).multiplyScalar(D),o[R].add(u),o[A].add(u),o[I].add(u),l[R].add(m),l[A].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let I=T[R],D=I.start,P=I.count;for(let N=D,B=Math.min(e.count,D+P);N<B;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new F,E=new F,M=new F,f=new F;function v(R){M.fromBufferAttribute(s,R),f.copy(M);let A=o[R];w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),E.crossVectors(f,A);let D=E.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,D)}for(let R=0,A=i.count;R<A;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,g=new F;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),_=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,p=new c.constructor(l.length*h),d=0,x=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)p[x++]=c[d++]}return new ii(p,h,g)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,p=c.length;g<p;g++){let d=c[g];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let p=0,d=g.length;p<d;p++)h.push(g[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new F,mp=new F,gp=new We,ti=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ec.subVectors(i,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gp.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xp=0,Li=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ys,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ec,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new F,tc=new F,ha=new F,da=new F,Ks=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tc.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),da.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=da.dot(this.direction),l=-da.dot(ha),c=da.lengthSq(),h=Math.abs(1-a*a),g,p,d,x;if(h>0)if(g=a*l-o,p=a*o-l,x=r*h,g>=0)if(p>=-x)if(p<=x){let _=1/h;g*=_,p*=_,d=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=r,g=Math.max(0,-(a*p+o)),d=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(a*p+o)),d=-g*g+p*(p+2*l)+c;else p<=-x?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),d=-g*g+p*(p+2*l)+c):p<=x?(g=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),d=-g*g+p*(p+2*l)+c);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),d=-g*g+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(tc).addScaledVector(ha,p),d}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-p.z)*g,l=(e.max.z-p.z)*g):(o=(e.max.z-p.z)*g,l=(e.min.z-p.z)*g),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,p=e.y-a.y,d=e.z-a.z,x=t.x-a.x,_=t.y-a.y,u=t.z-a.z,m=i.x-a.x,y=i.y-a.y,T=i.z-a.z,w=Math.abs(l),E=Math.abs(c),M=Math.abs(h),f,v,R,A,I,D,P,N,B,W,k,$;if(w>=E&&w>=M?(R=l,D=g,B=x,$=m,l>=0?(f=c,v=h,A=p,I=d,P=_,N=u,W=y,k=T):(f=h,v=c,A=d,I=p,P=u,N=_,W=T,k=y)):E>=M?(R=c,D=p,B=_,$=y,c>=0?(f=h,v=l,A=d,I=g,P=u,N=x,W=T,k=m):(f=l,v=h,A=g,I=d,P=x,N=u,W=m,k=T)):(R=h,D=d,B=u,$=T,h>=0?(f=l,v=c,A=g,I=p,P=x,N=_,W=m,k=y):(f=c,v=l,A=p,I=g,P=_,N=x,W=y,k=m)),R===0)return null;let H=f/R,q=v/R,se=1/R,_e=A-H*D,Ge=I-q*D,Z=P-H*B,ge=N-q*B,Te=W-H*$,De=k-q*$,ve=Te*ge-De*Z,Ue=_e*De-Ge*Te,xt=Z*Ge-ge*_e;if(s){if(ve<0||Ue<0||xt<0)return null}else if((ve<0||Ue<0||xt<0)&&(ve>0||Ue>0||xt>0))return null;let Oe=ve+Ue+xt;if(Oe===0)return null;let je=se*(ve*D+Ue*B+xt*$);return(Oe>0?je<0:je>0)?null:this.at(je/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new dt,Cn=new Ks,ua=new hn,dd=new F,fa=new F,pa=new F,ma=new F,ud=new F,fd=new F,pd=new F,ga=new re,xa=new re,_a=new re,ic=new gt,va=new gt,md=new F,ya=new F,at=class extends Jt{constructor(e=new si,t=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){va.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(ic.fromBufferAttribute(a[c],t),o?va.addScaledVector(ic,g):va.addScaledVector(ic.sub(i),g))}i.add(va)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),Cn.copy(e.ray).recast(e.near),!(ua.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere(ua,dd)===null||Cn.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(hd.copy(r).invert(),Cn.copy(e.ray).applyMatrix4(hd),!(i.boundingBox!==null&&Cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let u=p[x],m=a[u.materialIndex],y=Math.max(u.start,d.start),T=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let w=y,E=T;w<E;w+=3){let M=o.getX(w),f=o.getX(w+1),v=o.getX(w+2);s=Ma(this,m,e,i,c,h,g,M,f,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let u=x,m=_;u<m;u+=3){let y=o.getX(u),T=o.getX(u+1),w=o.getX(u+2);s=Ma(this,a,e,i,c,h,g,y,T,w),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=p.length;x<_;x++){let u=p[x],m=a[u.materialIndex],y=Math.max(u.start,d.start),T=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let w=y,E=T;w<E;w+=3){let M=w,f=w+1,v=w+2;s=Ma(this,m,e,i,c,h,g,M,f,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let u=x,m=_;u<m;u+=3){let y=u,T=u+1,w=u+2;s=Ma(this,a,e,i,c,h,g,y,T,w),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function _p(n,e,t,i,s,r,a,o){let l;if(e.side===Bt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===gn,o),l===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ya);return c<t.near||c>t.far?null:{distance:c,point:ya.clone(),object:n}}function Ma(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,fa),n.getVertexAttribute("position",l,pa),n.getVertexAttribute("position",c,ma);let h=_p(n,e,t,i,fa,pa,ma,md);if(h){let g=new F;Ys.getBarycoord(md,fa,pa,ma,g),s&&(n.getVertexAttribute("uv",o,ga),n.getVertexAttribute("uv",l,xa),n.getVertexAttribute("uv",c,_a),h.uv=new re().addScaledVector(ga,g.x).addScaledVector(xa,g.y).addScaledVector(_a,g.z)),r&&(n.getVertexAttribute("uv1",o,ga),n.getVertexAttribute("uv1",l,xa),n.getVertexAttribute("uv1",c,_a),h.uv1=new re().addScaledVector(ga,g.x).addScaledVector(xa,g.y).addScaledVector(_a,g.z)),a&&(n.getVertexAttribute("normal",o,ud),n.getVertexAttribute("normal",l,fd),n.getVertexAttribute("normal",c,pd),h.normal=new F().addScaledVector(ud,g.x).addScaledVector(fd,g.y).addScaledVector(pd,g.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};Ys.getNormal(fa,pa,ma,p.normal),h.face=p,h.barycoord=g}return h}var js=class extends Zt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=bt,h=bt,g,p){super(null,a,o,l,c,h,s,r,g,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends ii{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},is=new dt,gd=new dt,ba=[],xd=new Ii,vp=new dt,Bs=new at,ks=new hn,Nn=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,is),xd.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,is),ks.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),e.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),gd.multiplyMatrices(i,is),Bs.matrixWorld=gd,Bs.raycast(e,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,vo,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pn=new hn,yp=new re(.5,.5),wa=new F,dn=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],p=r[6],d=r[7],x=r[8],_=r[9],u=r[10],m=r[11],y=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-x,E-y).normalize(),s[1].setComponents(c+a,d+h,m+x,E+y).normalize(),s[2].setComponents(c+o,d+g,m+_,E+T).normalize(),s[3].setComponents(c-o,d-g,m-_,E-T).normalize(),i)s[4].setComponents(l,p,u,w).normalize(),s[5].setComponents(c-l,d-p,m-u,E-w).normalize();else if(s[4].setComponents(c-l,d-p,m-u,E-w).normalize(),t===di)s[5].setComponents(c+l,d+p,m+u,E+w).normalize();else if(t===ls)s[5].setComponents(l,p,u,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(e){Pn.center.set(0,0,0);let t=yp.distanceTo(e.center);return Pn.radius=.7071067811865476+t,Pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new dt,qa=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dn),i[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qs=class extends Zt{constructor(e=[],t=Ki,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},er=class extends Zt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Zt{constructor(e,t,i=yi,s,r,a,o=bt,l=bt,c,h=Ai,g=1){if(h!==Ai&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:g};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends Zi{constructor(e,t=yi,i=Ki,s,r,a=bt,o=bt,l,c=Ai){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class n extends si{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],p=0,d=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(g,2));function x(_,u,m,y,T,w,E,M,f,v,R){let A=w/f,I=E/v,D=w/2,P=E/2,N=M/2,B=f+1,W=v+1,k=0,$=0,H=new F;for(let q=0;q<W;q++){let se=q*I-P;for(let _e=0;_e<B;_e++){let Ge=_e*A-D;H[_]=Ge*y,H[u]=se*T,H[m]=N,c.push(H.x,H.y,H.z),H[_]=0,H[u]=0,H[m]=M>0?1:-1,h.push(H.x,H.y,H.z),g.push(_e/f),g.push(1-q/v),k+=1}}for(let q=0;q<v;q++)for(let se=0;se<f;se++){let _e=p+se+B*q,Ge=p+se+B*(q+1),Z=p+(se+1)+B*(q+1),ge=p+(se+1)+B*q;l.push(_e,Ge,ge),l.push(Ge,Z,ge),$+=6}o.addGroup(d,$,R),d+=$,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ps=class n extends si{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],p=[],d=[],x=0,_=[],u=i/2,m=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(p,3)),this.setAttribute("uv",new mt(d,2));function y(){let w=new F,E=new F,M=0,f=(t-e)/i;for(let v=0;v<=r;v++){let R=[],A=v/r,I=A*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,N=P*l+o,B=Math.sin(N),W=Math.cos(N);E.x=I*B,E.y=-A*i+u,E.z=I*W,g.push(E.x,E.y,E.z),w.set(B,f,W).normalize(),p.push(w.x,w.y,w.z),d.push(P,1-A),R.push(x++)}_.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let A=_[R][v],I=_[R+1][v],D=_[R+1][v+1],P=_[R][v+1];(e>0||R!==0)&&(h.push(A,I,P),M+=3),(t>0||R!==r-1)&&(h.push(I,D,P),M+=3)}c.addGroup(m,M,0),m+=M}function T(w){let E=x,M=new re,f=new F,v=0,R=w===!0?e:t,A=w===!0?1:-1;for(let D=1;D<=s;D++)g.push(0,u*A,0),p.push(0,A,0),d.push(.5,.5),x++;let I=x;for(let D=0;D<=s;D++){let N=D/s*l+o,B=Math.cos(N),W=Math.sin(N);f.x=R*W,f.y=u*A,f.z=R*B,g.push(f.x,f.y,f.z),p.push(0,A,0),M.x=B*.5+.5,M.y=W*.5*A+.5,d.push(M.x,M.y),x++}for(let D=0;D<s;D++){let P=E+D,N=I+D;w===!0?h.push(N,N+1,P):h.push(N+1,N,P),v+=3}c.addGroup(m,v,w===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nr=class n extends ps{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new dt;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),g<=c&&(c=g,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ms=class extends ri{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*g+this.aX,c=p*g+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends ms{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+g)+(l-o)/g;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var vd=new F,yd=new F,nc=new qc,sc=new qc,rc=new qc,Ya=class extends ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),c=yd);let g=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(g),d),_=Math.pow(g.distanceToSquared(p),d),u=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),u<1e-4&&(u=_),nc.initNonuniformCatmullRom(c.x,g.x,p.x,h.x,x,_,u),sc.initNonuniformCatmullRom(c.y,g.y,p.y,h.y,x,_,u),rc.initNonuniformCatmullRom(c.z,g.z,p.z,h.z,x,_,u)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,g.x,p.x,h.x,this.tension),sc.initCatmullRom(c.y,g.y,p.y,h.y,this.tension),rc.initCatmullRom(c.z,g.z,p.z,h.z,this.tension));return i.set(nc.calc(l),sc.calc(l),rc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Md(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Mp(n,e){let t=1-n;return t*t*e}function bp(n,e){return 2*(1-n)*n*e}function wp(n,e){return n*n*e}function Vs(n,e,t,i){return Mp(n,e)+bp(n,t)+wp(n,i)}function Sp(n,e){let t=1-n;return t*t*t*e}function Ep(n,e){let t=1-n;return 3*t*t*n*e}function Tp(n,e){return 3*(1-n)*n*n*e}function Ap(n,e){return n*n*n*e}function Gs(n,e,t,i,s){return Sp(n,e)+Ep(n,t)+Tp(n,i)+Ap(n,s)}var sr=class extends ri{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends ri{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y),Gs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rr=class extends ri{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ri{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends ri{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ri{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return i.set(Md(o,l.x,c.x,h.x,g.x),Md(o,l.y,c.y,h.y,g.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Ya,CubicBezierCurve:sr,CubicBezierCurve3:Za,EllipseCurve:ms,LineCurve:rr,LineCurve3:Ja,QuadraticBezierCurve:ar,QuadraticBezierCurve3:Ka,SplineCurve:or}),ja=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new dc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lr=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new rr(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ar(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new sr(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new or(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ms(e,t,i,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gs=class extends lr{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new lr().fromJSON(s))}return this}};function Rp(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_u(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Np(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,g=l;for(let p=t;p<s;p+=t){let d=n[p],x=n[p+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>g&&(g=x)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return cr(r,a,t,o,l,c,0),a}function _u(n,e,t,i,s){let r;if(s===Wp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=bd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=bd(a/i|0,n[a],n[a+1],r);return r&&xs(r,r.next)&&(dr(r),r=r.next),r}function Dn(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xs(t,t.next)||Mt(t.prev,t,t.next)===0)){if(dr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Pp(n,i,s,r):Cp(n)){e.push(l.i,n.i,c.i),dr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ip(Dn(n),e),cr(n,e,t,i,s,r,2)):a===2&&Lp(n,e,t,i,s,r):cr(Dn(n),e,t,i,s,r,1);break}}}function Cp(n){let e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),g=Math.min(o,l,c),p=Math.max(s,r,a),d=Math.max(o,l,c),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=p&&x.y>=g&&x.y<=d&&zs(s,o,r,l,a,c,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Pp(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Mt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,g=r.y,p=a.y,d=Math.min(o,l,c),x=Math.min(h,g,p),_=Math.max(o,l,c),u=Math.max(h,g,p),m=uc(d,x,e,t,i),y=uc(_,u,e,t,i),T=n.prevZ,w=n.nextZ;for(;T&&T.z>=m&&w&&w.z<=y;){if(T.x>=d&&T.x<=_&&T.y>=x&&T.y<=u&&T!==s&&T!==a&&zs(o,h,l,g,c,p,T.x,T.y)&&Mt(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=d&&w.x<=_&&w.y>=x&&w.y<=u&&w!==s&&w!==a&&zs(o,h,l,g,c,p,w.x,w.y)&&Mt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=_&&T.y>=x&&T.y<=u&&T!==s&&T!==a&&zs(o,h,l,g,c,p,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=y;){if(w.x>=d&&w.x<=_&&w.y>=x&&w.y<=u&&w!==s&&w!==a&&zs(o,h,l,g,c,p,w.x,w.y)&&Mt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ip(n,e){let t=n;do{let i=t.prev,s=t.next.next;!xs(i,s)&&yu(i,t,t.next,s)&&hr(i,s)&&hr(s,i)&&(e.push(i.i,t.i,s.i),dr(t),dr(t.next),t=n=s),t=t.next}while(t!==n);return Dn(t)}function Lp(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=Mu(a,o);a=Dn(a,a.next),l=Dn(l,l.next),cr(a,e,t,i,s,r,0),cr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Np(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=_u(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)t=Up(s[r],t);return t}function Dp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Up(n,e){let t=Op(n,e);if(!t)return e;let i=Mu(t,n);return Dn(i,i.next),Dn(t,t.next)}function Op(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(xs(n,t))return t;do{if(xs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=i&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&vu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let g=Math.abs(s-t.y)/(i-t.x);hr(t,n)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&Fp(a,t)))&&(a=t,h=g)}t=t.next}while(t!==o);return a}function Fp(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function Bp(n,e,t,i){let s=n;do s.z===0&&(s.z=uc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function uc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function zs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&vu(n,e,t,i,s,r,a,o)}function Vp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gp(n,e)&&(hr(n,e)&&hr(e,n)&&Hp(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||xs(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xs(n,e){return n.x===e.x&&n.y===e.y}function yu(n,e,t,i){let s=Ea(Mt(n,e,t)),r=Ea(Mt(n,e,i)),a=Ea(Mt(t,i,n)),o=Ea(Mt(t,i,e));return!!(s!==r&&a!==o||s===0&&Sa(n,t,e)||r===0&&Sa(n,i,e)||a===0&&Sa(t,n,i)||o===0&&Sa(t,e,i))}function Sa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ea(n){return n>0?1:n<0?-1:0}function Gp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hr(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function Hp(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Mu(n,e){let t=fc(n.i,n.x,n.y),i=fc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function bd(n,e,t,i){let s=fc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var pc=class{static triangulate(e,t,i=2){return Rp(e,t,i)}},In=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];wd(e),Sd(i,e);let a=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sd(i,t[l]);let o=pc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ur=class n extends si{constructor(e=new gs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Xp,T,w=!1,E,M,f,v;if(m){T=m.getSpacedPoints(h),w=!0,p=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ee),M=new F,f=new F,v=new F}p||(u=0,d=0,x=0,_=0);let R=o.extractPoints(c),A=R.shape,I=R.holes;!In.isClockWise(A)&&(A=A.reverse());for(let ee=0,he=I.length;ee<he;ee++){let oe=I[ee];In.isClockWise(oe)&&(I[ee]=oe.reverse())}function P(ee){let oe=10000000000000001e-36,Ee=ee[0];for(let me=1;me<=ee.length;me++){let Xe=me%ee.length,Le=ee[Xe],Qe=Le.x-Ee.x,it=Le.y-Ee.y,lt=Qe*Qe+it*it,O=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Ee.x),Math.abs(Ee.y)),Rt=oe*O*O;if(lt<=Rt){ee.splice(Xe,1),me--;continue}Ee=Le}}P(A),I.forEach(P);let N=I.length,B=A;for(let ee=0;ee<N;ee++){let he=I[ee];A=A.concat(he)}function W(ee,he,oe){return he||Be("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,oe)}let k=A.length;function $(ee,he,oe){let Ee,me,Xe,Le=ee.x-he.x,Qe=ee.y-he.y,it=oe.x-ee.x,lt=oe.y-ee.y,O=Le*Le+Qe*Qe,Rt=Le*lt-Qe*it;if(Math.abs(Rt)>Number.EPSILON){let et=Math.sqrt(O),ut=Math.sqrt(it*it+lt*lt),le=he.x-Qe/et,wt=he.y+Le/et,Fe=oe.x-lt/ut,He=oe.y+it/ut,C=((Fe-le)*lt-(He-wt)*it)/(Le*lt-Qe*it);Ee=le+Le*C-ee.x,me=wt+Qe*C-ee.y;let b=Ee*Ee+me*me;if(b<=2)return new re(Ee,me);Xe=Math.sqrt(b/2)}else{let et=!1;Le>Number.EPSILON?it>Number.EPSILON&&(et=!0):Le<-Number.EPSILON?it<-Number.EPSILON&&(et=!0):Math.sign(Qe)===Math.sign(lt)&&(et=!0),et?(Ee=-Qe,me=Le,Xe=Math.sqrt(O)):(Ee=Le,me=Qe,Xe=Math.sqrt(O/2))}return new re(Ee/Xe,me/Xe)}let H=[];for(let ee=0,he=B.length,oe=he-1,Ee=ee+1;ee<he;ee++,oe++,Ee++)oe===he&&(oe=0),Ee===he&&(Ee=0),H[ee]=$(B[ee],B[oe],B[Ee]);let q=[],se,_e=H.concat();for(let ee=0,he=N;ee<he;ee++){let oe=I[ee];se=[];for(let Ee=0,me=oe.length,Xe=me-1,Le=Ee+1;Ee<me;Ee++,Xe++,Le++)Xe===me&&(Xe=0),Le===me&&(Le=0),se[Ee]=$(oe[Ee],oe[Xe],oe[Le]);q.push(se),_e=_e.concat(se)}let Ge;if(u===0)Ge=In.triangulateShape(B,I);else{let ee=[],he=[];for(let oe=0;oe<u;oe++){let Ee=oe/u,me=d*Math.cos(Ee*Math.PI/2),Xe=x*Math.sin(Ee*Math.PI/2)+_;for(let Le=0,Qe=B.length;Le<Qe;Le++){let it=W(B[Le],H[Le],Xe);Ue(it.x,it.y,-me),Ee===0&&ee.push(it)}for(let Le=0,Qe=N;Le<Qe;Le++){let it=I[Le];se=q[Le];let lt=[];for(let O=0,Rt=it.length;O<Rt;O++){let et=W(it[O],se[O],Xe);Ue(et.x,et.y,-me),Ee===0&&lt.push(et)}Ee===0&&he.push(lt)}}Ge=In.triangulateShape(ee,he)}let Z=Ge.length,ge=x+_;for(let ee=0;ee<k;ee++){let he=p?W(A[ee],_e[ee],ge):A[ee];w?(f.copy(E.normals[0]).multiplyScalar(he.x),M.copy(E.binormals[0]).multiplyScalar(he.y),v.copy(T[0]).add(f).add(M),Ue(v.x,v.y,v.z)):Ue(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<k;he++){let oe=p?W(A[he],_e[he],ge):A[he];w?(f.copy(E.normals[ee]).multiplyScalar(oe.x),M.copy(E.binormals[ee]).multiplyScalar(oe.y),v.copy(T[ee]).add(f).add(M),Ue(v.x,v.y,v.z)):Ue(oe.x,oe.y,g/h*ee)}for(let ee=u-1;ee>=0;ee--){let he=ee/u,oe=d*Math.cos(he*Math.PI/2),Ee=x*Math.sin(he*Math.PI/2)+_;for(let me=0,Xe=B.length;me<Xe;me++){let Le=W(B[me],H[me],Ee);Ue(Le.x,Le.y,g+oe)}for(let me=0,Xe=I.length;me<Xe;me++){let Le=I[me];se=q[me];for(let Qe=0,it=Le.length;Qe<it;Qe++){let lt=W(Le[Qe],se[Qe],Ee);w?Ue(lt.x,lt.y+T[h-1].y,T[h-1].x+oe):Ue(lt.x,lt.y,g+oe)}}}Te(),De();function Te(){let ee=s.length/3;if(p){let he=0,oe=k*he;for(let Ee=0;Ee<Z;Ee++){let me=Ge[Ee];xt(me[2]+oe,me[1]+oe,me[0]+oe)}he=h+u*2,oe=k*he;for(let Ee=0;Ee<Z;Ee++){let me=Ge[Ee];xt(me[0]+oe,me[1]+oe,me[2]+oe)}}else{for(let he=0;he<Z;he++){let oe=Ge[he];xt(oe[2],oe[1],oe[0])}for(let he=0;he<Z;he++){let oe=Ge[he];xt(oe[0]+k*h,oe[1]+k*h,oe[2]+k*h)}}i.addGroup(ee,s.length/3-ee,0)}function De(){let ee=s.length/3,he=0;ve(B,he),he+=B.length;for(let oe=0,Ee=I.length;oe<Ee;oe++){let me=I[oe];ve(me,he),he+=me.length}i.addGroup(ee,s.length/3-ee,1)}function ve(ee,he){let oe=ee.length;for(;--oe>=0;){let Ee=oe,me=oe-1;me<0&&(me=ee.length-1);for(let Xe=0,Le=h+u*2;Xe<Le;Xe++){let Qe=k*Xe,it=k*(Xe+1),lt=he+Ee+Qe,O=he+me+Qe,Rt=he+me+it,et=he+Ee+it;Oe(lt,O,Rt,et)}}}function Ue(ee,he,oe){l.push(ee),l.push(he),l.push(oe)}function xt(ee,he,oe){je(ee),je(he),je(oe);let Ee=s.length/3,me=y.generateTopUV(i,s,Ee-3,Ee-2,Ee-1);rt(me[0]),rt(me[1]),rt(me[2])}function Oe(ee,he,oe,Ee){je(ee),je(he),je(Ee),je(he),je(oe),je(Ee);let me=s.length/3,Xe=y.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);rt(Xe[0]),rt(Xe[1]),rt(Xe[3]),rt(Xe[1]),rt(Xe[2]),rt(Xe[3])}function je(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function rt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qp(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dc[s.type]().fromJSON(s)),new n(i,e.options)}},Xp={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],g=e[i*3+2],p=e[s*3],d=e[s*3+1],x=e[s*3+2],_=e[r*3],u=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-g),new re(p,1-x),new re(_,1-m)]:[new re(o,1-l),new re(h,1-g),new re(d,1-x),new re(u,1-m)]}};function qp(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fr=class n extends si{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,g=new F,p=new re,d=new F,x=new F,_=new F,u=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:u=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-u,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:u=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-u,d.z=m*0,x.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(x)}for(let y=0;y<=t;y++){let T=i+y*h*s,w=Math.sin(T),E=Math.cos(T);for(let M=0;M<=e.length-1;M++){g.x=e[M].x*w,g.y=e[M].y,g.z=e[M].x*E,a.push(g.x,g.y,g.z),p.x=y/t,p.y=M/(e.length-1),o.push(p.x,p.y);let f=l[3*M+0]*w,v=l[3*M+1],R=l[3*M+0]*E;c.push(f,v,R)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let w=T+y*e.length,E=w,M=w+e.length,f=w+e.length+1,v=w+1;r.push(E,M,v),r.push(f,v,M)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ji=class n extends si{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,g=e/o,p=t/l,d=[],x=[],_=[],u=[];for(let m=0;m<h;m++){let y=m*p-a;for(let T=0;T<c;T++){let w=T*g-r;x.push(w,-y,0),_.push(0,0,1),u.push(T/o),u.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,w=y+c*(m+1),E=y+1+c*(m+1),M=y+1+c*m;d.push(T,w,M),d.push(w,E,M)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Di=class n extends si{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],g=new F,p=new F,d=[],x=[],_=[],u=[];for(let m=0;m<=i;m++){let y=[],T=m/i,w=a+T*o,E=e*Math.cos(w),M=Math.sqrt(e*e-E*E),f=0;m===0&&a===0?f=.5/t:m===i&&l===Math.PI&&(f=-.5/t);for(let v=0;v<=t;v++){let R=v/t,A=s+R*r;g.x=-M*Math.cos(A),g.y=E,g.z=M*Math.sin(A),x.push(g.x,g.y,g.z),p.copy(g).normalize(),_.push(p.x,p.y,p.z),u.push(R+f,1-T),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let T=h[m][y+1],w=h[m][y],E=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&d.push(T,w,M),(m!==i-1||l<Math.PI)&&d.push(w,E,M)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pr=class n extends si{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],g=[],p=new F,d=new F,x=new F;for(let _=0;_<=i;_++){let u=a+_/i*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(u))*Math.cos(y),d.y=(e+t*Math.cos(u))*Math.sin(y),d.z=t*Math.sin(u),c.push(d.x,d.y,d.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),x.subVectors(d,p).normalize(),h.push(x.x,x.y,x.z),g.push(m/s),g.push(_/i)}}for(let _=1;_<=i;_++)for(let u=1;u<=s;u++){let m=(s+1)*_+u-1,y=(s+1)*(_-1)+u-1,T=(s+1)*(_-1)+u,w=(s+1)*_+u;l.push(m,y,w),l.push(y,T,w)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var mr=class extends Li{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Vn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ed(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=Vn(n[t]);for(let s in i)e[s]=i[s]}return e}function Ed(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $c(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var bu={clone:Vn,merge:Wt},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vn(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Un{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gr=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eo=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ta(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends fn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=e,o=2*t-i;break;case hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=e,l=2*i-t;break;case hc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),_=x*x,u=_*x,m=-p*u+2*p*_-p*x,y=(1+p)*u+(-1.5-2*p)*_+(-.5+p)*x+1,T=(-1-d)*u+(1.5+d)*_+.5*x,w=d*u-d*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+y*a[c+E]+T*a[l+E]+w*a[g+E];return r}},no=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),g=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*h;return r}},so=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ro=class extends fn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let x=(i-t)/(s-t),_=1-x;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*x;return r}let p=o*2,d=e-1;for(let x=0;x!==o;++x){let _=a[c+x],u=a[l+x],m=d*p+x*2,y=g[m],T=g[m+1],w=e*p+x*2,E=h[w],M=h[w+1],f=Kp(i,t,y,E,s);r[x]=wu(f,_,T,M,u)}return r}};function wu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Jp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Kp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=wu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Jp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ta(e.settings)&&(i.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ta(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ta(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*i,p=g-i,d=g+i;for(let x=0;x!==i;++x){let _=t[g+x];if(_!==t[p+x]||_!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[g+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ad(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Va;var pn=class extends ai{constructor(e,t,i){super(e,t,i)}};pn.prototype.ValueTypeName="bool";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Hs;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};ao.prototype.ValueTypeName="color";var oo=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};oo.prototype.ValueTypeName="number";var lo=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends ai{constructor(e,t,i){super(e,t,i)}};mn.prototype.ValueTypeName="string";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Hs;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,p=c.length;g<p;g+=2){let d=c[g],x=c[g+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Su=new ho,uo=class{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ac=new dt,Rd=new F,Cd=new F,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dn,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ls||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new F,Ra=new Ci,Ei=new F,yr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ra,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Aa,Ra,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cn=new F,Pd=new re,Id=new re,Ht=class extends yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cn.x,cn.y).multiplyScalar(-e/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-e/cn.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Id),t.subVectors(Id,Pd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mc=class extends vr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},Mr=class extends _r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},br=class extends yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends vr{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=-90,rs=1,_s=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,p,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},fo=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",jp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",Qp="[^"+Yc.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Zc),tm=/(WCOD+)?/.source.replace("WCOD",Qp),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),sm=new RegExp("^"+em+tm+im+nm+"$"),rm=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],xc=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(i)||Ca.includes(t.objectIndex)||Ca.includes(s)||Ca.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=xc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var Ld=new dt,Sr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ks(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(Nd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_c(e[s],this,i,t);return i.sort(Nd),i}};function Nd(n,e){return n.distance-e.distance}function _c(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_c(r[a],e,t,!0)}}var vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Jc(n,e,t,i){let s=am(i);switch(t){case Bc:return n*e;case vo:return n*e/s.components*s.byteLength;case yo:return n*e/s.components*s.byteLength;case _n:return n*e*2/s.components*s.byteLength;case Mo:return n*e*2/s.components*s.byteLength;case kc:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case bo:return n*e*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:case To:return Math.max(n,16)*Math.max(e,8)/4;case wo:case Eo:return Math.max(n,8)*Math.max(e,8)/2;case Ao:case Ro:case Po:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Co:case Lr:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $o:case Yo:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jo:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nr:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(n){switch(n){case Kt:case Dc:return{byteLength:1,components:1};case Ms:case Uc:case Mi:return{byteLength:2,components:1};case xo:case _o:return{byteLength:2,components:4};case yi:case go:case li:return{byteLength:4,components:1};case Oc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function lm(n){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,p=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,g),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let g=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,g);else{p.sort(s);let d=0;for(let x=1;x<p.length;x++){let _=p[d],u=p[x];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++d,p[d]=u)}p.length=d+1;for(let x=0,_=p.length;x<_;x++){let u=p[x];n.bufferSubData(h,u.start*g.BYTES_PER_ELEMENT,g,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,eg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ag=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,m0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:dm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Im,common:Lm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Om,emissivemap_pars_fragment:Fm,colorspace_fragment:Bm,colorspace_pars_fragment:km,envmap_fragment:zm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:eg,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:$m,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Jm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:tg,lights_toon_pars_fragment:ig,lights_phong_fragment:ng,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:ag,lights_fragment_begin:og,lights_fragment_maps:lg,lights_fragment_end:cg,lightprobes_pars_fragment:hg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:bg,morphnormal_vertex:wg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Og,packing:Fg,premultiplied_alpha_fragment:Bg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:$g,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:i0,transmission_pars_fragment:n0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:d0,cube_vert:u0,cube_frag:f0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:x0,equirect_vert:_0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:M0,meshbasic_vert:b0,meshbasic_frag:w0,meshlambert_vert:S0,meshlambert_frag:E0,meshmatcap_vert:T0,meshmatcap_frag:A0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:P0,meshphong_frag:I0,meshphysical_vert:L0,meshphysical_frag:N0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:O0,points_frag:F0,shadow_vert:B0,shadow_frag:k0,sprite_vert:z0,sprite_frag:V0},Fr=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ni(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Fn});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Yt),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _s(1,10,null),this._boxMesh=new at(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ki||e.mapping===xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(n,e,t){return new Fr(n,{minFilter:kn,generateMipmaps:e,type:Mi,colorSpace:Ws,depthBuffer:t})}function Es(n,e,t){return new Ui({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Bt,blending:Fn,depthTest:!1,depthWrite:!1})}function Eu(n){return Es(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tu(n){return Es(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G0=256,Au=256,H0=512,Qc=class{constructor(e){this._cubeMapGenerator=new nl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(el(6/r),16),G0),o=Math.min(2*a,Au),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sl(a,!1,!1),i.texture.minFilter=Yt);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W0());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(g.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ki||e.mapping===xn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(el(s),Au),H0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W0(){return Es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var be={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ki={basic:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Wt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Wt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Wt([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Wt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Wt([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Wt([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Wt([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Wt([be.lights,be.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ki.physical={uniforms:Wt([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var tl={r:0,b:0,g:0},X0=new dt,$u=new We;$u.set(-1,0,0,0,1,0,0,0,1);function q0(n,e,t,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,g=0,p=null,d=new WeakMap,x=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let f=M.mapping;(f===Ki||f===xn||f===Tr||f===Ar)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(E):M=e.get(M)}return M}function u(E){let M=E.background,f=d.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},d.set(E,f));let v=E.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==v){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Qc(n)),f.renderTarget=x.fromTexture(M,v,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function m(E){let M=!1,f=_(E);f===null?T(a,o):f&&f.isColor&&(T(f,1),M=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,M){let f=_(M);f&&f.isCubeTexture?(c===void 0&&(c=new at(new Ni(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Vn(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($u),c.material.toneMapped=st.getTransfer(f.colorSpace)!==ht,(h!==f||g!==f.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,g=f.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new at(new Ji(2,2),new Ui({name:"BackgroundMaterial",uniforms:Vn(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(f.colorSpace)!==ht,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||g!==f.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,g=f.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,M){E.getRGB(tl,$c(n)),t.buffers.color.setClear(tl.r,tl.g,tl.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:m,addToRenderList:y,dispose:w}}function $0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(I,D,P,N,B){let W=!1,k=g(I,N,P,D);r!==k&&(r=k,c(r.object)),W=d(I,N,P,B),W&&x(I,N,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,w(I,D,P,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function g(I,D,P,N){let B=N.wireframe===!0,W=i[D.id];W===void 0&&(W={},i[D.id]=W);let k=I.isInstancedMesh===!0?I.id:0,$=W[k];$===void 0&&($={},W[k]=$);let H=$[P.id];H===void 0&&(H={},$[P.id]=H);let q=H[B];return q===void 0&&(q=p(l()),H[B]=q),q}function p(I){let D=[],P=[],N=[];for(let B=0;B<t;B++)D[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,D,P,N){let B=r.attributes,W=D.attributes,k=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=B[H],_e=W[H];if(_e===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),se===void 0||se.attribute!==_e||_e&&se.data!==_e.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function x(I,D,P,N){let B={},W=D.attributes,k=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=W[H];se===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let _e={};_e.attribute=se,se&&se.data&&(_e.data=se.data),B[H]=_e,k++}r.attributes=B,r.attributesNum=k,r.index=N}function _(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function u(I){m(I,0)}function m(I,D){let P=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;P[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),B[I]!==D&&(n.vertexAttribDivisor(I,D),B[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,N=D.length;P<N;P++)D[P]!==I[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function T(I,D,P,N,B,W,k){k===!0?n.vertexAttribIPointer(I,D,P,B,W):n.vertexAttribPointer(I,D,P,N,B,W)}function w(I,D,P,N){_();let B=N.attributes,W=P.getAttributes(),k=D.defaultAttributeValues;for(let $ in W){let H=W[$];if(H.location>=0){let q=B[$];if(q===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let se=q.normalized,_e=q.itemSize,Ge=e.get(q);if(Ge===void 0)continue;let Z=Ge.buffer,ge=Ge.type,Te=Ge.bytesPerElement,De=ge===n.INT||ge===n.UNSIGNED_INT||q.gpuType===go;if(q.isInterleavedBufferAttribute){let ve=q.data,Ue=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,xt=q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<H.locationSize;Oe++)m(H.location+Oe,ve.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)u(H.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Oe=0;Oe<H.locationSize;Oe++)T(H.location+Oe,_e/H.locationSize,ge,se,Ue*Te,(xt+_e/H.locationSize*Oe)*Te,De)}else{if(q.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve,q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<H.locationSize;ve++)u(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<H.locationSize;ve++)T(H.location+ve,_e/H.locationSize,ge,se,_e*Te,_e/H.locationSize*ve*Te,De)}}else if(k!==void 0){let se=k[$];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(H.location,se);break;case 3:n.vertexAttrib3fv(H.location,se);break;case 4:n.vertexAttrib4fv(H.location,se);break;default:n.vertexAttrib1fv(H.location,se)}}}}y()}function E(){R();for(let I in i){let D=i[I];for(let P in D){let N=D[P];for(let B in N){let W=N[B];for(let k in W)h(W[k].object),delete W[k];delete N[B]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let N=D[P];for(let B in N){let W=N[B];for(let k in W)h(W[k].object),delete W[k];delete N[B]}}delete i[I.id]}function f(I){for(let D in i){let P=i[D];for(let N in P){let B=P[N];if(B[I.id]===void 0)continue;let W=B[I.id];for(let k in W)h(W[k].object),delete W[k];delete B[I.id]}}}function v(I){for(let D in i){let P=i[D],N=I.isInstancedMesh===!0?I.id:0,B=P[N];if(B!==void 0){for(let W in B){let k=B[W];for(let $ in k)h(k[$].object),delete k[$];delete B[W]}delete P[N],Object.keys(P).length===0&&delete i[D]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:u,disableUnusedAttributes:y}}function Y0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==bi&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let v=f===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Kt&&f!==li&&!v&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:M}}function J0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ti,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let d=g.length!==0||p||i!==0||s;return s=p,i=g.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=h(g,p,0)},this.setState=function(g,p,d){let x=g.clippingPlanes,_=g.clipIntersection,u=g.clipShadows,m=n.get(g);if(!s||x===null||x.length===0||r&&!u)r?h(null):c();else{let y=r?0:i,T=y*4,w=m.clippingState||null;l.value=w,w=h(x,p,T,d);for(let E=0;E!==T;++E)w[E]=t[E];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(g,p,d,x){let _=g!==null?g.length:0,u=null;if(_!==0){if(u=l.value,x!==!0||u===null){let m=d+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(u===null||u.length<m)&&(u=new Float32Array(m));for(let T=0,w=d;T!==_;++T,w+=4)a.copy(g[T]).applyMatrix4(y,o),a.normal.toArray(u,w),u[w+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}var Ru=256,K0=3,j0=20,Yu=256,Zu=16,Q0=3,ex=new F,tx=new $e,Ss=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ex}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(tx));let u=new _s(i,s,h);return u.position.copy(o),u.update(l,e),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ru,el(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===xn?this._setSize(e.image.length===0?Ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sl(e,!1,!1),i=Math.log2(e)-K0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=nx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Q0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function ix(){return Es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nx(){return Es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sx(){return Es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Tr||d===Ar)if(e.has(p)){let x=e.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let _=new Fr(x.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,x=d===Tr||d===Ar,_=d===Ki||d===xn;if(x||_){let u=t.get(p),m=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new Ss(n)),u=x?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let y=p.image;return x&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ss(n)),u=x?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,d){return d===Tr?p.mapping=Ki:d===Ar&&(p.mapping=xn),p}function l(p){let d=0,x=6;for(let _=0;_<x;_++)p[_]!==void 0&&d++;return d===x}function c(p){let d=p.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function ax(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function ox(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let u in x.attributes)e.remove(x.attributes[u]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let u in _)e.update(_[u],n.ARRAY_BUFFER)}function g(x){let _=x.index,u=x.attributes.position,m=0;if(u===void 0)return;let y=_!==null?_.count:u.count-1,T=u.count>=65535?Js:Zs,w=new T(Math.ceil(y/3)*6,1),E=w.array;if(_!==null){let f=_.array;m=_.version;for(let v=0,R=0;v<y;v+=3){let A=f[v+0],I=f[v+1],D=f[v+2];E[R++]=A,E[R++]=I,E[R++]=I,E[R++]=D,E[R++]=D,E[R++]=A}}else{m=u.version;for(let f=0,v=0;f<y;f+=3){let R=f+0,A=f+1,I=f+2;E[v++]=R,E[v++]=A,E[v++]=A,E[v++]=I,E[v++]=I,E[v++]=R}}w.version=m;let M=r.get(x);M&&e.remove(M),r.set(x,w)}function p(x){let _=r.get(x);if(_){let u=x.index;u!==null&&_.version<u.version&&g(x)}else g(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function lx(n,e,t){let i;function s(g){i=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){n.drawElements(i,p,r,g*a),t.update(p,i,1)}function c(g,p,d){d!==0&&(n.drawElementsInstanced(i,p,r,g*a,d),t.update(p,i,d))}function h(g,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,d);let _=0;for(let u=0;u<d;u++)_+=p[u];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function hx(n,e,t){let i=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==g){let R=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*E*4*g),f=new $s(M,w,E,g);f.type=li,f.needsUpdate=!0;let v=T*4;for(let A=0;A<g;A++){let I=u[A],D=m[A],P=y[A],N=w*E*4*A;for(let B=0;B<I.count;B++){let W=B*v;d===!0&&(s.fromBufferAttribute(I,B),M[N+W+0]=s.x,M[N+W+1]=s.y,M[N+W+2]=s.z,M[N+W+3]=0),x===!0&&(s.fromBufferAttribute(D,B),M[N+W+4]=s.x,M[N+W+5]=s.y,M[N+W+6]=s.z,M[N+W+7]=0),_===!0&&(s.fromBufferAttribute(P,B),M[N+W+8]=s.x,M[N+W+9]=s.y,M[N+W+10]=s.z,M[N+W+11]=P.itemSize===4?s.w:1)}}p={count:g,texture:f,size:new re(w,E)},i.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function dx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,p=e.get(c,g);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ux={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Er]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function fx(n,e,t,i,s,r){let a=new ni(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new si;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let g=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new at(h,g),d=new br(-1,1,1,-1,0,1),x=null,_=null,u=!1,m,y=null,T=[],w=!1,E=performance.now();this.setSize=function(M,f){a.setSize(M,f),o!==null&&o.setSize(M,f),l!==null&&l.setSize(M,f);for(let v=0;v<T.length;v++){let R=T[v];R.setSize&&R.setSize(M,f)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let f=a.width,v=a.height;T.length>0&&o===null&&(o=new ni(f,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(f,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Zi(f,v),r===!0&&(c.format=Fi,c.type=zn)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let I=T[A];I.setSize&&I.setSize(f,v),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,f){if(u||M.toneMapping===Oi&&T.length===0)return!1;if(y=f,f!==null){let v=f.width,R=f.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return w===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=m,u=!0;let f=performance.now(),v=(f-E)/1e3;E=f;let R=a,A=o;for(let I=0;I<T.length;I++){let D=T[I];D.enabled!==!1&&(D.render(M,A,R,v),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,g.defines={},st.getTransfer(x)===ht&&(g.defines.SRGB_TRANSFER="");let I=ux[_];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(p,d),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var Ju=new Zt,Ku=new Zi(1,1),ju=new tr(1),Qu=new $s,ef=new Xa,tf=new Qs,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Nu=new Float32Array(4);function Ts(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function al(n,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),Nt(t,i)}}function vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),Nt(t,i)}}function yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),Nt(t,i)}}function Mx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function ol(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ol(Ku):r=Ju,t.setTexture2D(e||r,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ef,s)}function Ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ol(ju):r=tf,t.setTextureCube(e||r,s)}function Lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qu,s)}function Nx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return _x;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function Dx(n,e){n.uniform1fv(this.addr,e)}function Ux(n,e){let t=Ts(e,this.size,2);n.uniform2fv(this.addr,t)}function Ox(n,e){let t=Ts(e,this.size,3);n.uniform3fv(this.addr,t)}function Fx(n,e){let t=Ts(e,this.size,4);n.uniform4fv(this.addr,t)}function Bx(n,e){let t=Ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kx(n,e){let t=Ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zx(n,e){let t=Ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vx(n,e){n.uniform1iv(this.addr,e)}function Gx(n,e){n.uniform2iv(this.addr,e)}function Hx(n,e){n.uniform3iv(this.addr,e)}function Wx(n,e){n.uniform4iv(this.addr,e)}function Xx(n,e){n.uniform1uiv(this.addr,e)}function qx(n,e){n.uniform2uiv(this.addr,e)}function $x(n,e){n.uniform3uiv(this.addr,e)}function Yx(n,e){n.uniform4uiv(this.addr,e)}function Zx(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ol(Ku):a=Ju;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jx(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ef,r[a])}function Kx(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ol(ju):a=tf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jx(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qu,r[a])}function Qx(n){switch(n){case 5126:return Dx;case 35664:return Ux;case 35665:return Ox;case 35666:return Fx;case 35674:return Bx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Hx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return $x;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return jx}}var eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nx(t.type)}},th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Du(n,e){n.seq.push(e),n.map[e.id]=e}function e_(n,e,t){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(t,c===void 0?new eh(o,n,e):new th(o,n,e));break}else{let g=t.map[o];g===void 0&&(g=new ih(o),Du(t,g)),t=g}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);e_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Uu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var t_=37297,i_=0;function n_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ou=new We;function s_(n){st._getMatrix(Ou,st.workingColorSpace,n);let e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Xs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n_(n.getShaderSource(e),o)}else return r}function r_(n,e){let t=s_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[Tc]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Ic]:"AgX",[Er]:"Neutral",[Pc]:"Custom"};function o_(n,e){let t=a_[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new F;function l_(){st.getLuminanceCoefficients(il);let n=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function h_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Or(n){return n!==""}function Bu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ku(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(u_,f_)}function f_(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(p_,m_)}function m_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var g_={[On]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function x_(n){return g_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var __={[xn]:"ENVMAP_MODE_REFRACTION"};function v_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":__[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[po]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function M_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":y_[n.combine]||"ENVMAP_BLENDING_NONE"}function b_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=x_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v_(t),g=M_(t),p=c_(t),d=h_(r),x=s.createProgram(),_,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Or).join(`
`),u.length>0&&(u+=`
`)):(_=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),u=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Oi?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=nh(a),a=Bu(a,t),a=ku(a,t),o=nh(o),o=Bu(o,t),o=ku(o,t),a=zu(a),o=zu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=m+_+a,T=m+u+o,w=Uu(s,s.VERTEX_SHADER,y),E=Uu(s,s.FRAGMENT_SHADER,T);s.attachShader(x,w),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(E)||"",N=I.trim(),B=D.trim(),W=P.trim(),k=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,E);else{let H=Fu(s,w,"vertex"),q=Fu(s,E,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+H+`
`+q)}else N!==""?ze("WebGLProgram: Program Info Log:",N):(B===""||W==="")&&($=!1);$&&(A.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:u}})}s.deleteShader(w),s.deleteShader(E),f=new ws(s,x),v=d_(s,x)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,t_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var w_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rh(e),t.set(e,i)),i}},rh=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function S_(n){return n===_n||n===Lr||n===Nr}function E_(n,e,t,i,s,r){let a=new ds,o=new sh,l=new Set,c=[],h=new Map,g=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,v,R,A,I,D){let P=A.fog,N=I.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||B,W),$=p[f.type],H=i.precision;f.precision!==null&&(H=i.getMaxPrecision(f.precision),H!==f.precision&&ze("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=q!==void 0?q.length:0,_e=0;N.morphAttributes.position!==void 0&&(_e=1),N.morphAttributes.normal!==void 0&&(_e=2),N.morphAttributes.color!==void 0&&(_e=3);let Ge,Z,ge,Te;if($){let Me=ki[$];Ge=Me.vertexShader,Z=Me.fragmentShader}else{Ge=f.vertexShader,Z=f.fragmentShader;let Me=o.getVertexShaderStage(f),Ze=o.getFragmentShaderStage(f);o.update(f,Me,Ze),ge=Me.id,Te=Ze.id}let De=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,Oe=!!f.map,je=!!f.matcap,rt=!!k,ee=rt&&k.isPMREMTexture===!0,he=!!f.aoMap,oe=!!f.lightMap,Ee=!!f.bumpMap&&f.wireframe===!1,me=!!f.normalMap,Xe=!!f.displacementMap,Le=!!f.emissiveMap,Qe=!!f.metalnessMap,it=!!f.roughnessMap,lt=f.anisotropy>0,O=f.clearcoat>0,Rt=f.diffuseRoughness>0,et=f.dispersion>0,ut=f.retroreflectivity>0,le=f.iridescence>0,wt=f.sheen>0,Fe=f.transmission>0,He=lt&&!!f.anisotropyMap,C=O&&!!f.clearcoatMap,b=O&&!!f.clearcoatNormalMap,z=O&&!!f.clearcoatRoughnessMap,te=Rt&&!!f.diffuseRoughnessMap,j=le&&!!f.iridescenceMap,ce=le&&!!f.iridescenceThicknessMap,ue=wt&&!!f.sheenColorMap,J=wt&&!!f.sheenRoughnessMap,K=!!f.specularMap,de=!!f.specularColorMap,Ae=!!f.specularIntensityMap,L=Fe&&!!f.transmissionMap,Y=Fe&&!!f.thicknessMap,ie=!!f.gradientMap,ae=!!f.alphaMap,xe=f.alphaTest>0,ye=!!f.alphaHash,ke=!!f.extensions,ne=Oi;f.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ye=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ie={shaderID:$,shaderType:f.type,shaderName:f.name,vertexShader:Ge,fragmentShader:Z,defines:f.defines,customVertexShaderID:ge,customFragmentShaderID:Te,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Oe,matcap:je,envMap:rt,envMapMode:rt&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ye.length-1:null,envMapSize:ee?Ye[0].width:null,aoMap:he,lightMap:oe,bumpMap:Ee,normalMap:me,displacementMap:Xe,emissiveMap:Le,normalMapObjectSpace:me&&f.normalMapType===ru,normalMapTangentSpace:me&&f.normalMapType===Dr,packedNormalMap:me&&f.normalMapType===Dr&&S_(f.normalMap.format),metalnessMap:Qe,roughnessMap:it,anisotropy:lt,anisotropyMap:He,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Rt,diffuseRoughnessMap:te,dispersion:et,retroreflection:ut,iridescence:le,iridescenceMap:j,iridescenceThicknessMap:ce,sheen:wt,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:K,specularColorMap:de,specularIntensityMap:Ae,transmission:Fe,transmissionMap:L,thicknessMap:Y,gradientMap:ie,opaque:f.transparent===!1&&f.blending===ys&&f.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:ye,combine:f.combine,mapUv:Oe&&d(f.map.channel),aoMapUv:he&&d(f.aoMap.channel),lightMapUv:oe&&d(f.lightMap.channel),bumpMapUv:Ee&&d(f.bumpMap.channel),normalMapUv:me&&d(f.normalMap.channel),displacementMapUv:Xe&&d(f.displacementMap.channel),emissiveMapUv:Le&&d(f.emissiveMap.channel),metalnessMapUv:Qe&&d(f.metalnessMap.channel),roughnessMapUv:it&&d(f.roughnessMap.channel),anisotropyMapUv:He&&d(f.anisotropyMap.channel),clearcoatMapUv:C&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(f.sheenRoughnessMap.channel),specularMapUv:K&&d(f.specularMap.channel),specularColorMapUv:de&&d(f.specularColorMap.channel),specularIntensityMapUv:Ae&&d(f.specularIntensityMap.channel),transmissionMapUv:L&&d(f.transmissionMap.channel),thicknessMapUv:Y&&d(f.thicknessMap.channel),alphaMapUv:ae&&d(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(me||lt),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Oe||ae),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&f.map.isVideoTexture===!0&&st.getTransfer(f.map.colorSpace)===ht,decodeVideoTextureEmissive:Le&&f.emissiveMap.isVideoTexture===!0&&st.getTransfer(f.emissiveMap.colorSpace)===ht,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===oi,flipSided:f.side===Bt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ke&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&f.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)v.push(R),v.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(u(v,f),m(v,f)),v.push(f.customProgramCacheKey),v.join()}function u(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function m(f,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let v=p[f.type],R;if(v){let A=ki[v];R=bu.clone(A.uniforms)}else R=f.uniforms;return R}function T(f,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new b_(n,v,f,s),c.push(R),h.set(v,R)),R}function w(f){if(--f.usedTimes===0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function E(f){o.remove(f)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:M}}function T_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function A_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,x,_,u,m){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:d,material:x,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:u,group:m},n[e]=y):(y.id=p.id,y.object=p,y.geometry=d,y.material=x,y.materialVariant=a(p),y.groupOrder=_,y.renderOrder=p.renderOrder,y.z=u,y.group=m),e++,y}function l(p,d,x,_,u,m,y){y.reversedDepth===!0&&(u=-u);let T=o(p,d,x,_,u,m);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(p,d,x,_,u,m){let y=o(p,d,x,_,u,m);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,d){t.length>1&&t.sort(p||A_),i.length>1&&i.sort(d||Gu),s.length>1&&s.sort(d||Gu)}function g(){for(let p=e,d=n.length;p<d;p++){let x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function R_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Hu,n.set(i,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function P_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var I_=0;function L_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N_(n){let e=new C_,t=P_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new dt,a=new dt;function o(c){let h=0,g=0,p=0,d=0,x=0,_=0,u=0,m=0,y=0,T=0,w=0,E=0,M=0,f=0,v=0,R=0;c.sort(L_);for(let I=0,D=c.length;I<D;I++){let P=c[I],N=P.color,B=P.intensity,W=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_n?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*B,g+=N.g*B,p+=N.b*B;else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=t.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=k;let se=H.getViewportCount();for(let _e=0;_e<se;_e++)i.sunShadowMatrix[_+_e]=H.getMatrix(_e),i.sunShadowCascade[_+_e]=H._cascadeData[_e];_+=se,x++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=t.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=k,i.directionalShadowMatrix[u]=P.shadow.matrix,E++}i.directional[u]=$,u++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(N).multiplyScalar(B),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let H=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,H.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[y]=H.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=k,f++}y++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(N).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=$,T++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let H=P.shadow,q=t.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=$,m++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[w]=$,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=g,i.ambient[2]=p;let A=i.hash;(A.sunLength!==d||A.directionalLength!==u||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==w||A.numSunShadows!==x||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==f||A.numSpotMaps!==v)&&(i.sun.length=d,i.directional.length=u,i.spot.length=y,i.rectArea.length=T,i.point.length=m,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=u,A.pointLength=m,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=w,A.numSunShadows=x,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=f,A.numSpotMaps=v,i.version=I_++)}function l(c,h){let g=0,p=0,d=0,x=0,_=0,u=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let w=c[y];if(w.isSunLight){let E=i.sun[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),g++}else if(w.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(w.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let E=i.hemi[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),u++}}}return{setup:o,setupView:l,state:i}}function Wu(n){let e=new N_(n),t=[],i=[],s=[];function r(g){h.camera=g,t.length=0,i.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){i.push(g)}function l(){e.setup(t),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wu(n),e.set(s,[o])):r>=a.length?(o=new Wu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],B_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Xu=new dt,Ur=new F,jc=new F;function k_(n,e,t){let i=new dn,s=new re,r=new re,a=new gt,o=new eo,l=new to,c={},h=t.maxTextureSize,g={[gn]:Bt,[Bt]:gn,[oi]:oi},p=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:U_,fragmentShader:O_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new si;x.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(x,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=On;let m=this.type;this.render=function(M,f,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===Od&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=On);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Fn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=M.length;N<B;N++){let W=M[N],k=W.shadow;if(k===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vs){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ni(s.x,s.y,{format:_n,type:Mi,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Zi(s.x,s.y,li),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt}else W.isPointLight?(k.map=new Fr(s.x),k.map.depthTexture=new tr(s.x,yi)):(k.map=new ni(s.x,s.y),k.map.depthTexture=new Zi(s.x,s.y,yi)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===On?(k.map.depthTexture.compareFunction=H?Vc:zc,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,v);let se=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let _e=0;_e<q;_e++){let Ge=k.getCamera(_e);if(W.isPointLight){let Z=k.camera,ge=k.matrix,Te=W.distance||Z.far;Te!==Z.far&&(Z.far=Te,Z.updateProjectionMatrix()),Ur.setFromMatrixPosition(W.matrixWorld),Z.position.copy(Ur),jc.copy(Z.position),jc.add(F_[_e]),Z.up.copy(B_[_e]),Z.lookAt(jc),Z.updateMatrixWorld(),ge.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Xu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Xu,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(_e);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=k.getFrustum(_e),w(f,v,Ge,W,se,this.type)}k.isPointLightShadow!==!0&&this.type===vs&&y(k,v),k.needsUpdate=!1}m=this.type,u.needsUpdate=!1,n.setRenderTarget(R,A,I)};function y(M,f){let v=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ni(s.x,s.y,{format:_n,type:Mi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(f,null,v,p,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(f,null,v,d,_,null)}function T(M,f,v,R){let A=null,I=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=A.uuid,P=f.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let B=N[P];B===void 0&&(B=A.clone(),N[P]=B,f.addEventListener("dispose",E)),A=B}if(A.visible=f.visible,A.wireframe=f.wireframe,R===vs?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:g[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=v}return A}function w(M,f,v,R,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===vs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let N=e.update(M),B=M.material;if(Array.isArray(B)){let W=N.groups;for(let k=0,$=W.length;k<$;k++){let H=W[k],q=B[H.materialIndex];if(q&&q.visible){let se=T(M,q,R,I);M.onBeforeShadow(n,M,f,v,N,se,H),n.renderBufferDirect(v,null,N,se,M,H),M.onAfterShadow(n,M,f,v,N,se,H)}}}else if(B.visible){let W=T(M,B,R,I);M.onBeforeShadow(n,M,f,v,N,W,null),n.renderBufferDirect(v,null,N,W,M,null),M.onAfterShadow(n,M,f,v,N,W,null)}}let P=M.children;for(let N=0,B=P.length;N<B;N++)w(P[N],f,v,R,A,I)}function E(M){M.target.removeEventListener("dispose",E);for(let v in c){let R=c[v],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function z_(n,e){function t(){let L=!1,Y=new gt,ie=null,ae=new gt(0,0,0,0);return{setMask:function(xe){ie!==xe&&!L&&(n.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){L=xe},setClear:function(xe,ye,ke,ne,Ye){Ye===!0&&(xe*=ne,ye*=ne,ke*=ne),Y.set(xe,ye,ke,ne),ae.equals(Y)===!1&&(n.clearColor(xe,ye,ke,ne),ae.copy(Y))},reset:function(){L=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let L=!1,Y=!1,ie=null,ae=null,xe=null;return{setReversed:function(ye){if(Y!==ye){let ke=e.get("EXT_clip_control");ye?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Y=ye;let ne=xe;xe=null,this.setClear(ne)}},getReversed:function(){return Y},setTest:function(ye){ye?ve(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!L&&(n.depthMask(ye),ie=ye)},setFunc:function(ye){if(Y&&(ye=gu[ye]),ae!==ye){switch(ye){case La:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Oa:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=ye}},setLocked:function(ye){L=ye},setClear:function(ye){xe!==ye&&(xe=ye,Y&&(ye=1-ye),n.clearDepth(ye))},reset:function(){L=!1,ie=null,ae=null,xe=null,Y=!1}}}function s(){let L=!1,Y=null,ie=null,ae=null,xe=null,ye=null,ke=null,ne=null,Ye=null;return{setTest:function(Ie){L||(Ie?ve(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Ie){Y!==Ie&&!L&&(n.stencilMask(Ie),Y=Ie)},setFunc:function(Ie,Me,Ze){(ie!==Ie||ae!==Me||xe!==Ze)&&(n.stencilFunc(Ie,Me,Ze),ie=Ie,ae=Me,xe=Ze)},setOp:function(Ie,Me,Ze){(ye!==Ie||ke!==Me||ne!==Ze)&&(n.stencilOp(Ie,Me,Ze),ye=Ie,ke=Me,ne=Ze)},setLocked:function(Ie){L=Ie},setClear:function(Ie){Ye!==Ie&&(n.clearStencil(Ie),Ye=Ie)},reset:function(){L=!1,Y=null,ie=null,ae=null,xe=null,ye=null,ke=null,ne=null,Ye=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},g={},p={},d=new WeakMap,x=[],_=null,u=!1,m=null,y=null,T=null,w=null,E=null,M=null,f=null,v=new $e(0,0,0),R=0,A=!1,I=null,D=null,P=null,N=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=$>=2);let q=null,se={},_e=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),Z=new gt().fromArray(_e),ge=new gt().fromArray(Ge);function Te(L,Y,ie,ae){let xe=new Uint8Array(4),ye=n.createTexture();n.bindTexture(L,ye),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ie;ke++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(Y+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ye}let De={};De[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(os),me(!1),Xe(yc),ve(n.CULL_FACE),oe(Fn);function ve(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ue(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function xt(L,Y){return L===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Y&&p[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),p[n.DRAW_FRAMEBUFFER]=Y,p[n.READ_FRAMEBUFFER]=Y,!0):p[L]===Y?!1:(n.bindFramebuffer(L,Y),p[L]=Y,!0)}function Oe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),p[L]||null}function je(L,Y){let ie=x,ae=!1;if(L){ie=d.get(Y),ie===void 0&&(ie=[],d.set(Y,ie));let xe=L.textures;if(ie.length!==xe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,ke=xe.length;ye<ke;ye++)ie[ye]=n.COLOR_ATTACHMENT0+ye;ie.length=xe.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function rt(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let ee={[Bn]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[kd]:n.FUNC_REVERSE_SUBTRACT};ee[zd]=n.MIN,ee[Vd]=n.MAX;let he={[Gd]:n.ZERO,[Hd]:n.ONE,[Wd]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[eu]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(L,Y,ie,ae,xe,ye,ke,ne,Ye,Ie){if(L===Fn){u===!0&&(Ue(n.BLEND),u=!1);return}if(u===!1&&(ve(n.BLEND),u=!0),L!==Fd){if(L!==m||Ie!==A){if((y!==Bn||E!==Bn)&&(n.blendEquation(n.FUNC_ADD),y=Bn,E=Bn),Ie)switch(L){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",L);break}else switch(L){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",L);break}T=null,w=null,M=null,f=null,v.set(0,0,0),R=0,m=L,A=Ie}return}xe=xe||Y,ye=ye||ie,ke=ke||ae,(Y!==y||xe!==E)&&(n.blendEquationSeparate(ee[Y],ee[xe]),y=Y,E=xe),(ie!==T||ae!==w||ye!==M||ke!==f)&&(n.blendFuncSeparate(he[ie],he[ae],he[ye],he[ke]),T=ie,w=ae,M=ye,f=ke),(ne.equals(v)===!1||Ye!==R)&&(n.blendColor(ne.r,ne.g,ne.b,Ye),v.copy(ne),R=Ye),m=L,A=!1}function Ee(L,Y){L.side===oi?Ue(n.CULL_FACE):ve(n.CULL_FACE);let ie=L.side===Bt;Y&&(ie=!ie),me(ie),L.blending===ys&&L.transparent===!1?oe(Fn):oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function Xe(L){L!==Dd?(ve(n.CULL_FACE),L!==D&&(L===yc?n.cullFace(n.BACK):L===Ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),D=L}function Le(L){L!==P&&(k&&n.lineWidth(L),P=L)}function Qe(L,Y,ie){L?(ve(n.POLYGON_OFFSET_FILL),(N!==Y||B!==ie)&&(N=Y,B=ie,a.getReversed()&&(Y=-Y,ie=-ie),n.polygonOffset(Y,ie))):Ue(n.POLYGON_OFFSET_FILL)}function it(L){L?ve(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function lt(L){L===void 0&&(L=n.TEXTURE0+W-1),q!==L&&(n.activeTexture(L),q=L)}function O(L,Y,ie){ie===void 0&&(q===null?ie=n.TEXTURE0+W-1:ie=q);let ae=se[ie];ae===void 0&&(ae={type:void 0,texture:void 0},se[ie]=ae),(ae.type!==L||ae.texture!==Y)&&(q!==ie&&(n.activeTexture(ie),q=ie),n.bindTexture(L,Y||De[L]),ae.type=L,ae.texture=Y)}function Rt(){let L=se[q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function le(){try{n.texSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function wt(){try{n.texSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function z(){try{n.texImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function te(){try{n.texImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function j(L){return g[L]!==void 0?g[L]:n.getParameter(L)}function ce(L,Y){g[L]!==Y&&(n.pixelStorei(L,Y),g[L]=Y)}function ue(L){Z.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function J(L){ge.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function K(L,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let ae=ie.get(L);ae===void 0&&(ae=n.getUniformBlockIndex(Y,L.name),n.uniformBlockBinding(Y,ae,ae),ie.set(L,ae))}function de(L,Y,ie){let xe=c.get(Y).get(L);l[xe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ie),l[xe]=ie)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},g={},q=null,se={},p={},l={},d=new WeakMap,x=[],_=null,u=!1,m=null,y=null,T=null,w=null,E=null,M=null,f=null,v=new $e(0,0,0),R=0,A=!1,I=null,D=null,P=null,N=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ue,bindFramebuffer:xt,getBoundFramebuffer:Oe,drawBuffers:je,useProgram:rt,setBlending:oe,setMaterial:Ee,setFlipSided:me,setCullFace:Xe,setLineWidth:Le,setPolygonOffset:Qe,setScissorTest:it,activeTexture:lt,bindTexture:O,unbindTexture:Rt,compressedTexImage2D:et,compressedTexImage3D:ut,texImage2D:z,texImage3D:te,pixelStorei:ce,getParameter:j,updateUBOMapping:K,uniformBlockBinding:de,texStorage2D:C,texStorage3D:b,texSubImage2D:le,texSubImage3D:wt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:He,scissor:ue,viewport:J,reset:Ae}}function V_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,g=new Set,p,d=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return u?new OffscreenCanvas(C,b):qs("canvas")}function y(C,b,z){let te=1,j=He(C);if((j.width>z||j.height>z)&&(te=z/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(te*j.width),ue=Math.floor(te*j.height);p===void 0&&(p=m(ce,ue));let J=b?m(ce,ue):p;return J.width=ce,J.height=ue,J.getContext("2d").drawImage(C,0,0,ce,ue),ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+ue+")."),J}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function T(C){return C.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,b,z,te,j,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8),z===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),z===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),b===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),z===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),z===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let K=ce?Xs:st.getTransfer(j);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=K===ht?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),z===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function f(C,b){let z;return C?b===null||b===yi||b===zn?z=n.DEPTH24_STENCIL8:b===li?z=n.DEPTH32F_STENCIL8:b===Ms&&(z=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===zn?z=n.DEPTH_COMPONENT24:b===li?z=n.DEPTH_COMPONENT32F:b===Ms&&(z=n.DEPTH_COMPONENT16),z}function v(C,b){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==Yt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);i.get(C).__ref=b,x.add(b),_.register(C,b,b)}function A(C){let b=i.get(C).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function I(C){P(C.target)}function D(C){N(C.target)}function P(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&g.delete(C)}function N(C){C.removeEventListener("dispose",D),A(C),$(C)}function B(){for(let C of x){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):P(b))}x.clear(),g.clear()}function W(C){let b=i.get(C);if(b.__webglInit===void 0)return;let z=C.source,te=d.get(z);if(te){let j=te[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(C),Object.keys(te).length===0&&d.delete(z)}i.remove(C)}function k(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let z=C.source,te=d.get(z);delete te[b.__cacheKey],a.memory.textures--}function $(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&P(z),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ce=0;ce<b.__webglFramebuffer[j].length;ce++)n.deleteFramebuffer(b.__webglFramebuffer[j][ce]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=C.textures;for(let j=0,ce=te.length;j<ce;j++){let ue=i.get(te[j]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(te[j])}i.remove(C)}let H=0;function q(){H=0}function se(){return H}function _e(C){H=C}function Ge(){let C=H;return C>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ge(C,b){let z=i.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let te=C.image;if(te===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function Te(C,b){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){oe(z,C,b);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function De(C,b){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){oe(z,C,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function ve(C,b){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Ee(z,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Ue={[ka]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},xt={[bt]:n.NEAREST,[mo]:n.NEAREST_MIPMAP_NEAREST,[Nc]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[nu]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},Oe={[ou]:n.NEVER,[Gc]:n.ALWAYS,[lu]:n.LESS,[zc]:n.LEQUAL,[cu]:n.EQUAL,[Vc]:n.GEQUAL,[hu]:n.GREATER,[du]:n.NOTEQUAL};function je(C,b){let z=b.magFilter,te=b.minFilter;if(b.type===li&&b.format!==Ai&&b.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((z!==bt||te!==bt&&te!==mo)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=bt,te=te!==bt&&te!==Yt&&b.mipmaps.length>0?mo:bt),n.texParameteri(C,n.TEXTURE_WRAP_S,Ue[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ue[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ue[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,xt[z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,xt[te]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==Nc&&b.minFilter!==kn||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function rt(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));let te=b.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let ce=Z(b);if(ce!==C.__cacheKey){j[ce]===void 0&&(j[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ce].usedTimes++;let ue=j[C.__cacheKey];ue!==void 0&&(j[C.__cacheKey].usedTimes--,ue.usedTimes===0&&k(b)),C.__cacheKey=ce,C.__webglTexture=j[ce].texture}return z}function ee(C,b,z){return Math.floor(Math.floor(C/z)/b)}function he(C,b,z,te){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,te,b.data);else{ce.sort((Ae,L)=>Ae.start-L.start);let ue=0;for(let Ae=1;Ae<ce.length;Ae++){let L=ce[ue],Y=ce[Ae],ie=L.start+L.count,ae=ee(Y.start,b.width,4),xe=ee(L.start,b.width,4);Y.start<=ie+1&&ae===xe&&ee(Y.start+Y.count-1,b.width,4)===ae?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++ue,ce[ue]=Y)}ce.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ae=0,L=ce.length;Ae<L;Ae++){let Y=ce[Ae],ie=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),xe=ie%b.width,ye=Math.floor(ie/b.width),ke=ae,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,xe,ye,ke,ne,z,te,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function oe(C,b,z){let te=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=n.TEXTURE_3D);let j=rt(C,b),ce=b.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+z);let ue=i.get(ce);if(ce.version!==ue.__version||j===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ne=st.getPrimaries(st.workingColorSpace),Ye=b.colorSpace===ji?null:st.getPrimaries(b.colorSpace),Ie=b.colorSpace===ji||ne===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,s.maxTextureSize);K=Fe(b,K);let de=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),L=M(b.internalFormat,de,Ae,b.normalized,b.colorSpace,b.isVideoTexture);je(te,b);let Y,ie=b.mipmaps,ae=b.isVideoTexture!==!0,xe=ue.__version===void 0||j===!0,ye=ce.dataReady,ke=v(b,K);if(b.isDepthTexture)L=f(b.format===Fi,b.type),xe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,de,Ae,null));else if(b.isDataTexture)if(ie.length>0){ae&&xe&&t.texStorage2D(n.TEXTURE_2D,ke,L,ie[0].width,ie[0].height);for(let ne=0,Ye=ie.length;ne<Ye;ne++)Y=ie[ne],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Y.width,Y.height,de,Ae,Y.data):t.texImage2D(n.TEXTURE_2D,ne,L,Y.width,Y.height,0,de,Ae,Y.data);b.generateMipmaps=!1}else ae?(xe&&t.texStorage2D(n.TEXTURE_2D,ke,L,K.width,K.height),ye&&he(b,K,de,Ae)):t.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,de,Ae,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,L,ie[0].width,ie[0].height,K.depth);for(let ne=0,Ye=ie.length;ne<Ye;ne++)if(Y=ie[ne],b.format!==bi)if(de!==null)if(ae){if(ye)if(b.layerUpdates.size>0){let Ie=Jc(Y.width,Y.height,b.format,b.type);for(let Me of b.layerUpdates){let Ze=Y.data.subarray(Me*Ie/Y.data.BYTES_PER_ELEMENT,(Me+1)*Ie/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Me,Y.width,Y.height,1,de,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,K.depth,de,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,L,Y.width,Y.height,K.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,K.depth,de,Ae,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,L,Y.width,Y.height,K.depth,0,de,Ae,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&xe&&t.texStorage2D(n.TEXTURE_2D,ke,L,ie[0].width,ie[0].height);for(let ne=0,Ye=ie.length;ne<Ye;ne++)Y=ie[ne],b.format!==bi?de!==null?ae?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,Y.width,Y.height,de,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,L,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Y.width,Y.height,de,Ae,Y.data):t.texImage2D(n.TEXTURE_2D,ne,L,Y.width,Y.height,0,de,Ae,Y.data)}else if(b.isDataArrayTexture)if(ae){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,L,K.width,K.height,K.depth),ye)if(b.layerUpdates.size>0){let ne=Jc(K.width,K.height,b.format,b.type);for(let Ye of b.layerUpdates){let Ie=K.data.subarray(Ye*ne/K.data.BYTES_PER_ELEMENT,(Ye+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,K.width,K.height,1,de,Ae,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,de,Ae,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,de,Ae,K.data);else if(b.isData3DTexture)ae?(xe&&t.texStorage3D(n.TEXTURE_3D,ke,L,K.width,K.height,K.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,de,Ae,K.data)):t.texImage3D(n.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,de,Ae,K.data);else if(b.isFramebufferTexture){if(xe)if(ae)t.texStorage2D(n.TEXTURE_2D,ke,L,K.width,K.height);else{let ne=K.width,Ye=K.height;for(let Ie=0;Ie<ke;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,L,ne,Ye,0,de,Ae,null),ne>>=1,Ye>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),g.add(b),ne.onpaint=Ze=>{let Ct=Ze.changedElements;for(let pi of g)Ct.includes(pi.image)&&(pi.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(K)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ne.requestPaint();return}let Ie=Math.ceil(Ye.width),Me=Math.ceil(Ye.height);if(Ie===0||Me===0)return;(xe||C.__width!==Ie||C.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ie,C.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ie,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&xe){let ne=He(ie[0]);t.texStorage2D(n.TEXTURE_2D,ke,L,ne.width,ne.height)}for(let ne=0,Ye=ie.length;ne<Ye;ne++)Y=ie[ne],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de,Ae,Y):t.texImage2D(n.TEXTURE_2D,ne,L,de,Ae,Y);b.generateMipmaps=!1}else if(ae){if(xe){let ne=He(K);t.texStorage2D(n.TEXTURE_2D,ke,L,ne.width,ne.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Ae,K)}else t.texImage2D(n.TEXTURE_2D,0,L,de,Ae,K);T(b)&&b.mipmapsAutoUpdate===!0&&w(te),ue.__version=ce.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ee(C,b,z){if(b.image.length!==6)return;let te=rt(C,b),j=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let ce=i.get(j);if(j.version!==ce.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let ue=st.getPrimaries(st.workingColorSpace),J=b.colorSpace===ji?null:st.getPrimaries(b.colorSpace),K=b.colorSpace===ji||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let de=b.isCompressedTexture||b.image[0].isCompressedTexture,Ae=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!de&&!Ae?L[Me]=y(b.image[Me],!0,s.maxCubemapSize):L[Me]=Ae?b.image[Me].image:b.image[Me],L[Me]=Fe(b,L[Me]);let Y=L[0],ie=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),xe=M(b.internalFormat,ie,ae,b.normalized,b.colorSpace),ye=b.isVideoTexture!==!0,ke=ce.__version===void 0||te===!0,ne=j.dataReady,Ye=v(b,Y);je(n.TEXTURE_CUBE_MAP,b);let Ie;if(b.isDepthTexture){if(xe=f(b.format===Fi,b.type),ke)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,Y.width,Y.height,0,ie,ae,null)}else if(de){ye&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,xe,Y.width,Y.height);for(let Me=0;Me<6;Me++){Ie=L[Me].mipmaps;for(let Ze=0;Ze<Ie.length;Ze++){let Ct=Ie[Ze];b.format!==bi?ie!==null?ye?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,0,0,Ct.width,Ct.height,ie,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,xe,Ct.width,Ct.height,0,Ct.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,0,0,Ct.width,Ct.height,ie,ae,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,xe,Ct.width,Ct.height,0,ie,ae,Ct.data)}}}else{if(Ie=b.mipmaps,ye&&ke){Ie.length>0&&Ye++;let Me=He(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ae){ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,ie,ae,L[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,L[Me].width,L[Me].height,0,ie,ae,L[Me].data);for(let Ze=0;Ze<Ie.length;Ze++){let pi=Ie[Ze].image[Me].image;ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,0,0,pi.width,pi.height,ie,ae,pi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,xe,pi.width,pi.height,0,ie,ae,pi.data)}}else{ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ie,ae,L[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,ie,ae,L[Me]);for(let Ze=0;Ze<Ie.length;Ze++){let Ct=Ie[Ze];ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,0,0,ie,ae,Ct.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,xe,ie,ae,Ct.image[Me])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ce.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function me(C,b,z,te,j,ce){let ue=r.convert(z.format,z.colorSpace),J=r.convert(z.type),K=M(z.internalFormat,ue,J,z.normalized,z.colorSpace),de=i.get(b),Ae=i.get(z);if(Ae.__renderTarget=b,!de.__hasExternalTextures){let L=Math.max(1,b.width>>ce),Y=Math.max(1,b.height>>ce);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,K,L,Y,b.depth,0,ue,J,null):t.texImage2D(j,ce,K,L,Y,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,j,Ae.__webglTexture,0,ut(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,j,Ae.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(C,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let te=b.depthTexture,j=te&&te.isDepthTexture?te.type:null,ce=f(b.stencilBuffer,j),ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(b),ce,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(b),ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ce,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,C)}else{let te=b.textures;for(let j=0;j<te.length;j++){let ce=te[j],ue=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),K=M(ce.internalFormat,ue,J,ce.normalized,ce.colorSpace);le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(b),K,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(C,b,z){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let ce=te?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),te?ve(b.depthTexture,0):ge(b.depthTexture,0);let ue=j.__webglTexture,J=ut(b),K=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,de=b.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,de,K,ue,0);else if(b.depthTexture.format===Fi)le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,de,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let b=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=te}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)Le(b.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Le(b.__webglFramebuffer[0],C,0):Le(b.__webglFramebuffer,C,0);else if(z){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=n.createRenderbuffer(),Xe(b.__webglDepthbuffer[te],C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Xe(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(C,b,z){let te=i.get(C);b!==void 0&&me(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Qe(C)}function lt(C){let b=C.texture,z=i.get(C),te=i.get(b);C.addEventListener("dispose",D),R(C);let j=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=b.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)z.__webglFramebuffer[J][K]=n.createFramebuffer()}else z.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[J]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,K=j.length;J<K;J++){let de=i.get(j[J]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&le(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];z.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let de=r.convert(K.format,K.colorSpace),Ae=r.convert(K.type),L=M(K.internalFormat,de,Ae,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Y=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,z.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),je(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)me(z.__webglFramebuffer[J][K],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else me(z.__webglFramebuffer[J],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,K=j.length;J<K;J++){let de=j[J],Ae=i.get(de),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Ae.__webglTexture),je(L,de),me(z.__webglFramebuffer,C,de,n.COLOR_ATTACHMENT0+J,L,0),T(de)&&w(L)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),je(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)me(z.__webglFramebuffer[K],C,b,n.COLOR_ATTACHMENT0,J,K);else me(z.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,J,0);T(b)?w(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function O(C){let b=C.textures;for(let z=0,te=b.length;z<te;z++){let j=b[z];if(T(j)&&j.mipmapsAutoUpdate===!0){let ce=E(C),ue=i.get(j).__webglTexture;t.bindTexture(ce,ue),w(ce),t.unbindTexture()}}}let Rt=[];function et(C){if(C.samples>0){if(le(C)===!1){let b=C.textures,z=C.width,te=C.height,j=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(C),J=b.length>1;if(J)for(let de=0;de<b.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<b.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Ae=i.get(b[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,j,n.NEAREST),l===!0&&(Rt.length=0,Rt.push(n.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Rt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<b.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Ae=i.get(b[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function le(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Fe(C,b){let z=C.colorSpace,te=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ws&&z!==ji&&(st.getTransfer(z)===ht?(te!==bi||j!==Kt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",z)),b}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=q,this.getTextureUnits=se,this.setTextureUnits=_e,this.setTexture2D=ge,this.setTexture2DArray=Te,this.setTexture3D=De,this.setTextureCube=ve,this.rebindTextures=it,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=le,this.dispose=B}function G_(n,e){function t(i,s=ji){let r,a=st.getTransfer(s);if(i===Kt)return n.UNSIGNED_BYTE;if(i===xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===go)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Bc)return n.ALPHA;if(i===kc)return n.RGB;if(i===bi)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===vo)return n.RED;if(i===yo)return n.RED_INTEGER;if(i===_n)return n.RG;if(i===Mo)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===Rr||i===Cr||i===Pr||i===Ir)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===So||i===Eo||i===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lr||i===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===Ro)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Po)return r.COMPRESSED_R11_EAC;if(i===Io)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lr)return r.COMPRESSED_RG11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Do||i===Uo||i===Oo||i===Fo||i===Bo||i===ko||i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===Xo||i===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Do)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Yo||i===Zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===Ko||i===Nr||i===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ui({vertexShader:H_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Ri{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,p=null,d=null,x=null,_=typeof XRWebGLBinding<"u",u=new ah,m={},y=t.getContextAttributes(),T=null,w=null,E=[],M=[],f=new re,v=null,R=null,A=new Ht;A.viewport=new gt;let I=new Ht;I.viewport=new gt;let D=[A,I],P=new fo,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=E[Z];return ge===void 0&&(ge=new us,E[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=E[Z];return ge===void 0&&(ge=new us,E[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=E[Z];return ge===void 0&&(ge=new us,E[Z]=ge),ge.getHandSpace()};function W(Z){let ge=M.indexOf(Z.inputSource);if(ge===-1)return;let Te=E[ge];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||a),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let ge=M[Z];ge!==null&&(M[Z]=null,E[Z].disconnect(ge))}N=null,B=null,u.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(T),d=null,p=null,g=null,s=null,w=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(f.width,f.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,De=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Fi:Ai,De=y.stencil?zn:yi);let Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Ue),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new ni(p.textureWidth,p.textureHeight,{format:bi,type:Kt,depthTexture:new Zi(p.textureWidth,p.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ni(d.framebufferWidth,d.framebufferHeight,{format:bi,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function $(Z){for(let ge=0;ge<Z.removed.length;ge++){let Te=Z.removed[ge],De=M.indexOf(Te);De>=0&&(M[De]=null,E[De].disconnect(Te))}for(let ge=0;ge<Z.added.length;ge++){let Te=Z.added[ge],De=M.indexOf(Te);if(De===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=M.length){M.push(Te),De=Ue;break}else if(M[Ue]===null){M[Ue]=Te,De=Ue;break}if(De===-1)break}let ve=E[De];ve&&ve.connect(Te)}}function H(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,Te=Z.far;u.texture!==null&&(u.depthNear>0&&(ge=u.depthNear),u.depthFar>0&&(Te=u.depthFar)),P.near=I.near=A.near=ge,P.far=I.far=A.far=Te,(N!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,B=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let De=Z.parent,ve=P.cameras;H(P,De);for(let Ue=0;Ue<ve.length;Ue++)H(ve[Ue],De);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,De)};function q(Z,ge,Te){Te===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let se=null;function _e(Z,ge){if(h=ge.getViewerPose(c||a),x=ge,h!==null){let Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let De=!1;Te.length!==P.cameras.length&&(P.cameras.length=0,De=!0);for(let Oe=0;Oe<Te.length;Oe++){let je=Te[Oe],rt=null;if(d!==null)rt=d.getViewport(je);else{let he=g.getViewSubImage(p,je);rt=he.viewport,Oe===0&&(e.setRenderTargetTextures(w,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(w))}let ee=D[Oe];ee===void 0&&(ee=new Ht,ee.layers.enable(Oe),ee.viewport=new gt,D[Oe]=ee),ee.matrix.fromArray(je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(rt.x,rt.y,rt.width,rt.height),Oe===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),De===!0&&P.cameras.push(ee)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=i.getBinding();let Oe=g.getDepthInformation(Te[0]);Oe&&Oe.isValid&&Oe.texture&&u.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),g=i.getBinding();for(let Oe=0;Oe<Te.length;Oe++){let je=Te[Oe].camera;if(je){let rt=m[je];rt||(rt=new ir,m[je]=rt);let ee=g.getCameraImage(je);rt.sourceTexture=ee}}}}for(let Te=0;Te<E.length;Te++){let De=M[Te],ve=E[Te];De!==null&&ve!==void 0&&ve.update(De,ge,c||a)}se&&se(Z,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),x=null}let Ge=new qu;Ge.setAnimationLoop(_e),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},X_=new dt,nf=new We;nf.set(-1,0,0,0,1,0,0,0,1);function q_(n,e){function t(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function i(u,m){m.color.getRGB(u.fogColor.value,$c(n)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,y,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),g(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),p(u,m),m.isMeshPhysicalMaterial&&d(u,m,w)):m.isMeshMatcapMaterial?(r(u,m),x(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),_(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(a(u,m),m.isLineDashedMaterial&&o(u,m)):m.isPointsMaterial?l(u,m,y,T):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,t(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Bt&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,t(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Bt&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,t(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,t(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let y=e.get(m),T=y.envMap,w=y.envMapRotation;T&&(u.envMap.value=T,u.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(nf),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,u.aoMapTransform))}function a(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform))}function o(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,y,T){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*y,u.scale.value=T*.5,m.map&&(u.map.value=m.map,t(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function g(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function p(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function d(u,m,y){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bt&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,m){m.matcap&&(u.matcap.value=m.matcap)}function _(u,m){let y=e.get(m).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,e,t,i){let s={},r={};function a(y,T){let w=T.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,T){let w=s[y.id];w===void 0&&(x(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",u));let E=T.program;i.updateUBOMapping(y,E);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let T=n.createBuffer(),w=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],w=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,f=w.length;M<f;M++){let v=w[M];if(Array.isArray(v))for(let R=0,A=v.length;R<A;R++)h(v[R],M,R,E);else h(v,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,w,E){if(p(y,T,w,E)===!0){let M=y.__offset,f=y.value;if(Array.isArray(f)){let v=0;for(let R=0;R<f.length;R++){let A=f[R],I=_(A,!0);g(A,y.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function g(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function p(y,T,w,E){let M=y.value,f=T+"_"+w;if(Array.isArray(M)){E[f]===void 0&&(E[f]=[]);let v=E[f],R=!1;for(let A=0;A<M.length;A++)d(M[A],v,A)===!0&&(R=!0);return R}return d(M,E,f)}function d(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let E=T[w];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function x(y){let T=y.uniforms,w=0,E=16;for(let f=0,v=T.length;f<v;f++){let R=Array.isArray(T[f])?T[f]:[T[f]];for(let A=0,I=R.length;A<I;A++){let D=R[A],P=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(T[f])||Array.isArray(D.value),B=w;for(let k=0,$=P.length;k<$;k++){let H=P[k],q=_(H,N),se=w%E,_e=se%q.boundary,Ge=se+_e;w+=_e,Ge!==0&&E-Ge<q.storage&&(w+=E-Ge),k===0&&(B=w),w+=q.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((w-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let M=w%E;return M>0&&(w+=E-M),y.__size=w,y.__cache={},this}function _(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function u(y){let T=y.target;T.removeEventListener("dispose",u),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Z_(){return Bi===null&&(Bi=new js(Y_,16,16,_n,Mi),Bi.name="DFG_LUT",Bi.minFilter=Yt,Bi.magFilter=Yt,Bi.wrapS=Ti,Bi.wrapT=Ti,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var rl=class{constructor(e={}){let{canvas:t=fu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=d,u=new Set([bo,Mo,yo]),m=new Set([Kt,yi,Ms,zn,xo,_o]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,f=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,P=null,N=null,B=null;this._outputColorSpace=qt;let W=0,k=0,$=null,H=-1,q=null,se=new gt,_e=new gt,Ge=null,Z=new $e(0),ge=0,Te=t.width,De=t.height,ve=1,Ue=null,xt=null,Oe=new gt(0,0,Te,De),je=new gt(0,0,Te,De),rt=!1,ee=new dn,he=new qa,oe=!1,Ee=!1,me=new dt,Xe=new F,Le=new gt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function lt(){return $===null?ve:1}let O=i;function Rt(S,U){return t.getContext(S,U)}let et,ut,le,wt,Fe,He,C,b,z,te,j,ce,ue,J,K,de,Ae,L,Y,ie,ae,xe,ye;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let U="webgl2";if(O=Rt(U,S),O===null)throw Rt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(S){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Be("WebGLRenderer: "+S.message),S}function ke(){et=new ax(O),et.init(),ae=new G_(O,et),ut=new Z0(O,et,e,ae),le=new z_(O,et),ut.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),P=O.createFramebuffer(),N=O.createFramebuffer(),B=O.createFramebuffer(),wt=new cx(O),Fe=new T_,He=new V_(O,et,le,Fe,ut,ae,wt),C=new rx(A),b=new lm(O),xe=new $0(O,b),z=new ox(O,b,wt,xe),te=new dx(O,z,b,xe,wt),L=new hx(O,ut,He),K=new J0(Fe),j=new E_(A,C,et,ut,xe,K),ce=new q_(A,Fe),ue=new R_,J=new D_(et),Ae=new q0(A,C,le,te,x,l),de=new k_(A,te,ut),ye=new $_(O,wt,ut,le),Y=new Y0(O,et,wt),ie=new lx(O,et,wt),wt.programs=j.programs,A.capabilities=ut,A.extensions=et,A.properties=Fe,A.renderLists=ue,A.shadowMap=de,A.state=le,A.info=wt}_!==Kt&&(R=new fx(_,t.width,t.height,o,s,r));let ne=new oh(A,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(Te,De,!1))},this.getSize=function(S){return S.set(Te,De)},this.setSize=function(S,U,X=!0){if(ne.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=S,De=U,t.width=Math.floor(S*ve),t.height=Math.floor(U*ve),X===!0&&(t.style.width=S+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Te*ve,De*ve).floor()},this.setDrawingBufferSize=function(S,U,X){Te=S,De=U,ve=X,t.width=Math.floor(S*X),t.height=Math.floor(U*X),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(_===Kt){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,U,X,V){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,U,X,V),le.viewport(se.copy(Oe).multiplyScalar(lt()).round())},this.getScissor=function(S){return S.copy(je)},this.setScissor=function(S,U,X,V){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,U,X,V),le.scissor(_e.copy(je).multiplyScalar(lt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(S){le.setScissorTest(rt=S)},this.setOpaqueSort=function(S){Ue=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let V=0;if(S){let G=!1;if($!==null){let fe=$.texture.format;G=u.has(fe)}if(G){let fe=$.texture.type,Re=m.has(fe),pe=Ae.getClearColor(),we=Ae.getClearAlpha(),Ne=pe.r,Ve=pe.g,nt=pe.b;Re?(y[0]=Ne,y[1]=Ve,y[2]=nt,y[3]=we,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Ne,T[1]=Ve,T[2]=nt,T[3]=we,O.clearBufferiv(O.COLOR,0,T))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R!==null&&R.dispose(),Ae.dispose(),ue.dispose(),J.dispose(),He.dispose(),Fe.dispose(),C.dispose(),te.dispose(),z.dispose(),xe.dispose(),ye.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",gh),ne.removeEventListener("sessionend",xh),bn.stop()};function Ye(S){S.preventDefault(),Wc("WebGLRenderer: Context Lost."),I=!0}function Ie(){Wc("WebGLRenderer: Context Restored."),I=!1;let S=wt.autoReset,U=de.enabled,X=de.autoUpdate,V=de.needsUpdate,G=de.type;ke(),wt.autoReset=S,de.enabled=U,de.autoUpdate=X,de.needsUpdate=V,de.type=G}function Me(S){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let U=S.target;U.removeEventListener("dispose",Ze),Ct(U)}function Ct(S){pi(S),Fe.remove(S)}function pi(S){let U=Fe.get(S).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,V,G,fe){U===null&&(U=Qe);let Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=yf(S,U,X,V,G);le.setMaterial(V,Re);let we=X.index,Ne=1;if(V.wireframe===!0){if(we=z.getWireframeAttribute(X),we===void 0)return;Ne=2}let Ve=X.drawRange,nt=X.attributes.position,Pe=Ve.start*Ne,tt=(Ve.start+Ve.count)*Ne;fe!==null&&(Pe=Math.max(Pe,fe.start*Ne),tt=Math.min(tt,(fe.start+fe.count)*Ne)),we!==null?(Pe=Math.max(Pe,0),tt=Math.min(tt,we.count)):nt!=null&&(Pe=Math.max(Pe,0),tt=Math.min(tt,nt.count));let St=tt-Pe;if(St<0||St===1/0)return;xe.setup(G,V,pe,X,we);let pt,ft=Y;if(we!==null&&(pt=b.get(we),ft=ie,ft.setIndex(pt)),G.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*lt()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(G.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),le.setLineWidth(kt*lt()),G.isLineSegments?ft.setMode(O.LINES):G.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else G.isPoints?ft.setMode(O.POINTS):G.isSprite&&ft.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ft.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let kt=G._multiDrawStarts,Ce=G._multiDrawCounts,Xt=G._multiDrawCount,ct=we?b.get(we).bytesPerElement:1,wn=Fe.get(V).currentProgram.getUniforms();for(let zt=0;zt<Xt;zt++)wn.setValue(O,"_gl_DrawID",zt),ft.render(kt[zt]/ct,Ce[zt])}else if(G.isInstancedMesh)ft.renderInstances(Pe,St,G.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,kt);ft.renderInstances(Pe,St,Ce)}else ft.render(Pe,St)};function mh(S,U,X,V){D!==null&&S.isNodeMaterial&&D.setObject(V,S),oe===!0&&K.setState(S,X,!1),S.transparent===!0&&S.side===oi&&S.forceSinglePass===!1?(S.side=Bt,S.needsUpdate=!0,Is(S,U,V),S.side=gn,S.needsUpdate=!0,Is(S,U,V),S.side=oi):Is(S,U,V)}this.compile=function(S,U,X=null){X===null&&(X=S),D!==null&&D.renderStart(S,U,X),M=J.get(X),M.init(U),v.push(M),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Ee),oe===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&de.render(M.state.shadowsArray,X,U);let V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Re=0;Re<fe.length;Re++){let pe=fe[Re];mh(pe,X,U,G),V.add(pe)}else mh(fe,X,U,G),V.add(fe)}),M=v.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(S,U,X=null){let V=this.compile(S,U,X);return new Promise(G=>{function fe(){if(V.forEach(function(Re){let we=Fe.get(Re).currentProgram;(we===void 0||we.isReady())&&V.delete(Re)}),V.size===0){G(S);return}setTimeout(fe,10)}et.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let bl=null;function _f(S){bl&&bl(S)}function gh(){bn.stop()}function xh(){bn.start()}let bn=new qu;bn.setAnimationLoop(_f),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(S){bl=S,ne.setAnimationLoop(S),S===null?bn.stop():bn.start()},ne.addEventListener("sessionstart",gh),ne.addEventListener("sessionend",xh),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(S,U);let X=ne.enabled===!0&&ne.isPresenting===!0,V=R!==null&&($===null||X)&&R.begin(A,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,U,$),M=J.get(S,v.length),M.init(U),M.state.textureUnits=He.getTextureUnits(),v.push(M),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?he.setFromArrayCamera(U):ee.setFromProjectionMatrix(me,di,U.reversedDepth),Ee=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Ee),E=ue.get(S,f.length),E.init(),f.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Re=A.xr.getDepthSensingMesh();Re!==null&&wl(Re,U,-1/0,A.sortObjects)}wl(S,U,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Ue,xt),it=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,it&&Ae.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),oe===!0&&K.beginShadows();let G=M.state.shadowsArray;if(de.render(G,S,U),oe===!0&&K.endShadows(),(V&&R.hasRenderPass())===!1){let Re=E.opaque,pe=E.transmissive;if(M.setupLights(),U.isArrayCamera){let we=U.cameras;if(pe.length>0)for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){let nt=we[Ne];vh(Re,pe,S,nt)}it&&Ae.render(S);for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){let nt=we[Ne];_h(E,S,nt,nt.viewport)}}else pe.length>0&&vh(Re,pe,S,U),it&&Ae.render(S),_h(E,S,U)}$!==null&&k===0&&(He.updateMultisampleRenderTarget($),He.updateRenderTargetMipmap($)),V&&R.end(A),S.isScene===!0&&S.onAfterRender(A,S,U),xe.resetDefaultState(),H=-1,q=null,v.pop(),v.length>0?(M=v[v.length-1],He.setTextureUnits(M.state.textureUnits),oe===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,D!==null&&D.renderEnd()};function wl(S,U,X,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Re=U.isArrayCamera?he:ee;if(!S.frustumCulled||S.intersectsFrustum(Re)){V&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(me);let pe=te.update(S),we=S.material;we.visible&&E.push(S,pe,we,X,Le.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Re=U.isArrayCamera?he:ee;if(!S.frustumCulled||S.intersectsFrustum(Re)){let pe=te.update(S),we=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Le.copy(pe.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(me)),Array.isArray(we)){let Ne=pe.groups;for(let Ve=0,nt=Ne.length;Ve<nt;Ve++){let Pe=Ne[Ve],tt=we[Pe.materialIndex];tt&&tt.visible&&E.push(S,pe,tt,X,Le.z,Pe,U)}}else we.visible&&E.push(S,pe,we,X,Le.z,null,U)}}}let fe=S.children;for(let Re=0,pe=fe.length;Re<pe;Re++)wl(fe[Re],U,X,V)}function _h(S,U,X,V){let{opaque:G,transmissive:fe,transparent:Re}=S;M.setupLightsView(X),oe===!0&&K.setGlobalState(A.clippingPlanes,X),V&&le.viewport(se.copy(V)),G.length>0&&Xr(G,U,X),fe.length>0&&Xr(fe,U,X),Re.length>0&&Xr(Re,U,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function vh(S,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Pe=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new ni(1,1,{generateMipmaps:!0,type:Pe?Mi:Kt,minFilter:kn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let fe=M.state.transmissionRenderTarget[V.id],Re=V.viewport||se;fe.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);let pe=A.getRenderTarget(),we=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(fe),A.getClearColor(Z),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),it&&Ae.render(X);let Ve=A.toneMapping;A.toneMapping=Oi;let nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),oe===!0&&K.setGlobalState(A.clippingPlanes,V),Xr(S,X,V),He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe),et.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let tt=0,St=U.length;tt<St;tt++){let pt=U[tt],{object:ft,geometry:kt,material:Ce,group:Xt}=pt;if(Ce.side===oi&&ft.layers.test(V.layers)){let ct=Ce.side;Ce.side=Bt,Ce.needsUpdate=!0,yh(ft,X,V,kt,Ce,Xt),Ce.side=ct,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe))}A.setRenderTarget(pe,we,Ne),A.setClearColor(Z,ge),nt!==void 0&&(V.viewport=nt),A.toneMapping=Ve}function Xr(S,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,fe=S.length;G<fe;G++){let Re=S[G],{object:pe,geometry:we,group:Ne}=Re,Ve=Re.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),pe.layers.test(X.layers)&&yh(pe,U,X,we,Ve,Ne)}}function yh(S,U,X,V,G,fe){D!==null&&G.isNodeMaterial&&D.setObject(S,G),S.onBeforeRender(A,U,X,V,G,fe),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(A,U,X,V,S,fe),G.transparent===!0&&G.side===oi&&G.forceSinglePass===!1?(G.side=Bt,G.needsUpdate=!0,A.renderBufferDirect(X,U,V,G,S,fe),G.side=gn,G.needsUpdate=!0,A.renderBufferDirect(X,U,V,G,S,fe),G.side=oi):A.renderBufferDirect(X,U,V,G,S,fe),S.onAfterRender(A,U,X,V,G,fe)}function Mh(S){let U=0;for(let X of S)X.texture!==null&&U++;return U}function Is(S,U,X){U.isScene!==!0&&(U=Qe);let V=Fe.get(S),G=M.state.lights,fe=M.state.shadowsArray,Re=G.state.version,pe=j.getParameters(S,G.state,fe,U,X,M.state.lightProbeGridArray),we=j.getProgramCacheKey(pe),Ne=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ve=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=C.get(S.envMap||V.environment,Ve),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",Ze),Ne=new Map,V.programs=Ne,V.programVariants=new Map);let nt=Ne.get(we);if(nt!==void 0){if(V.currentProgram===nt&&V.lightsStateVersion===Re)return wh(S,pe),nt}else pe.uniforms=j.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,X,pe),S.onBeforeCompile(pe,A),nt=j.acquireProgram(pe,we),Ne.set(we,nt),V.uniforms=pe.uniforms;let Pe=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=K.uniform),wh(S,pe),V.needsLights=bf(S),V.lightsStateVersion=Re,V.needsLights&&(Pe.ambientLightColor.value=G.state.ambient,Pe.sunLights.value=G.state.sun,Pe.sunLightShadows.value=G.state.sunShadow,Pe.directionalLights.value=G.state.directional,Pe.directionalLightShadows.value=G.state.directionalShadow,Pe.spotLights.value=G.state.spot,Pe.spotLightShadows.value=G.state.spotShadow,Pe.rectAreaLights.value=G.state.rectArea,Pe.ltc_1.value=G.state.rectAreaLTC1,Pe.ltc_2.value=G.state.rectAreaLTC2,Pe.pointLights.value=G.state.point,Pe.pointLightShadows.value=G.state.pointShadow,Pe.hemisphereLights.value=G.state.hemi,Pe.sunShadowMatrix.value=G.state.sunShadowMatrix,Pe.sunShadowCascade.value=G.state.sunShadowCascade,Pe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pe.spotLightMatrix.value=G.state.spotLightMatrix,Pe.spotLightMap.value=G.state.spotLightMap,Pe.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Mh(M.state.lightProbeGridArray),V.currentProgram=nt,V.uniformsList=null,nt}function vf(S,U,X,V,G){let fe=Fe.get(S),Re=fe.currentProgram.id+","+V+","+G,pe=fe.programVariants.get(Re);return pe===void 0?(pe=Is(S,U,X),fe.programVariants.set(Re,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=G),pe}function bh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=ws.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function wh(S,U){let X=Fe.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function yf(S,U,X,V,G){U.isScene!==!0&&(U=Qe),He.resetTextureUnits();let fe=U.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,pe=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:st.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ne=C.get(V.envMap||Re,we),Ve=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,nt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,St=!!X.morphAttributes.color,pt=Oi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=A.toneMapping);let ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=ft!==void 0?ft.length:0,Ce=Fe.get(V),Xt=M.state.lights;if(oe===!0&&(Ee===!0||S!==q)){let _t=S===q&&V.id===H;K.setState(V,S,_t)}let ct=!1,wn=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Xt.state.version||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==Ne||V.fog===!0&&Ce.fog!==fe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==K.numPlanes||Ce.numIntersection!==K.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==nt||Ce.morphTargets!==Pe||Ce.morphNormals!==tt||Ce.morphColors!==St||Ce.morphTargetsCount!==kt||Ce.numLightProbeGrids!==Mh(M.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==pt)&&(wn=!0):(ct=!0,Ce.__version=V.version);let zt=Ce.currentProgram;(ct===!0||wn===!0)&&(zt=wn===!0?vf(V,U,G,pe,pt):Is(V,U,G),D&&V.isNodeMaterial&&D.onUpdateProgram(V,zt,Ce));let qr=!1,sn=!1,Sn=!1,ot=zt.getUniforms(),Dt=Ce.uniforms;if(le.useProgram(zt.program)&&(qr=!0,sn=!0,Sn=!0),V.id!==H&&(H=V.id,sn=!0),qr||q!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",S.projectionMatrix),ot.setValue(O,"viewMatrix",S.matrixWorldInverse);let It=ot.map.cameraPosition;It!==void 0&&It.setValue(O,Xe.setFromMatrixPosition(S.matrixWorld)),ut.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,sn=!0,Sn=!0)}if(Ce.needsLights&&(Xt.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Xt.state.sunShadowMap,He),Xt.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Xt.state.directionalShadowMap,He),Xt.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Xt.state.spotShadowMap,He),Xt.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Xt.state.pointShadowMap,He)),G.isSkinnedMesh){ot.setOptional(O,G,"bindMatrix"),ot.setOptional(O,G,"bindMatrixInverse");let _t=G.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ot.setValue(O,"boneTexture",_t.boneTexture,He))}G.isBatchedMesh&&(ot.setOptional(O,G,"batchingTexture"),ot.setValue(O,"batchingTexture",G._matricesTexture,He),ot.setOptional(O,G,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",G._indirectTexture,He),ot.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",G._colorsTexture,He));let mi=X.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&L.update(G,X,zt),(sn||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,ot.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Dt.envMapIntensity.value=U.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=Z_()),sn){if(ot.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&Mf(Dt,Sn),fe&&V.fog===!0&&ce.refreshFogUniforms(Dt,fe),ce.refreshMaterialUniforms(Dt,V,ve,De,M.state.transmissionRenderTarget[S.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let _t=w,It=0;for(let wi of M.state.lightProbeGridArray)wi.texture!==null&&(_t.textures[It]=wi.texture,_t.min[It]=wi.boundingBox.min,_t.max[It]=wi.boundingBox.max,_t.resolution[It]=wi.resolution,_t.intensity[It]=wi.intensity,It++);for(let wi in _t)_t[wi].length=It;Dt.probesSH.value=_t.textures,Dt.probesMin.value=_t.min,Dt.probesMax.value=_t.max,Dt.probesResolution.value=_t.resolution,Dt.probesIntensity.value=_t.intensity}ws.upload(O,bh(Ce),Dt,He)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ws.upload(O,bh(Ce),Dt,He),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(O,"center",G.center),ot.setValue(O,"modelViewMatrix",G.modelViewMatrix),ot.setValue(O,"normalMatrix",G.normalMatrix),ot.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let _t=V.uniformsGroups;for(let It=0,wi=_t.length;It<wi;It++){let Eh=_t[It];ye.update(Eh,zt),ye.bind(Eh,zt)}}return zt}function Mf(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function bf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,U,X){let V=Fe.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(S.texture).__webglTexture=U,Fe.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=Fe.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,X=0){$=S,W=U,k=X;let V=null,G=!1,fe=!1;if(S){let pe=Fe.get(S);if(pe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),se.copy(S.viewport),_e.copy(S.scissor),Ge=S.scissorTest,le.viewport(se),le.scissor(_e),le.setScissorTest(Ge),H=-1;return}else if(pe.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(pe.__hasExternalTextures)He.rebindTextures(S,Fe.get(S.texture).__webglTexture,Fe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ve=S.depthTexture;if(pe.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(S.width!==Ve.image.width||S.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);let Ne=Fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?V=Ne[U][X]:V=Ne[U],G=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?V=Fe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[X]:V=Ne,se.copy(S.viewport),_e.copy(S.scissor),Ge=S.scissorTest}else se.copy(Oe).multiplyScalar(ve).round(),_e.copy(je).multiplyScalar(ve).round(),Ge=rt;if(X!==0&&(V=P),le.bindFramebuffer(O.FRAMEBUFFER,V)&&le.drawBuffers(S,V),le.viewport(se),le.scissor(_e),le.setScissorTest(Ge),G){let pe=Fe.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,X)}else if(fe){let pe=U;for(let we=0;we<S.textures.length;we++){let Ne=Fe.get(S.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Ne.__webglTexture,X,pe)}}else if(S!==null&&X!==0){let pe=Fe.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,X)}H=-1};function Sh(S){let U=Fe.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=ut.textureFormatReadable(S.format),U.__typeReadable=ut.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,X,V,G,fe,Re,pe=0){if(!(S&&S.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we){let Ne=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let Ve=S.textures[pe],nt=Ve.format,Pe=Ve.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let tt=Sh(Ve);if(tt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&X>=0&&X<=S.height-G&&O.readPixels(U,X,V,G,ae.convert(nt),ae.convert(Pe),fe)}finally{le.bindFramebuffer(O.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,V,G,fe,Re,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we)if(U>=0&&U<=S.width-V&&X>=0&&X<=S.height-G){let Ne=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,we);let Ve=S.textures[pe],nt=Ve.format,Pe=Ve.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let tt=Sh(Ve);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(U,X,V,G,ae.convert(nt),ae.convert(Pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(O.READ_FRAMEBUFFER,Ne);let pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mu(O,pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(St),O.deleteSync(pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let V=Math.pow(2,-X),G=Math.floor(S.image.width*V),fe=Math.floor(S.image.height*V),Re=U!==null?U.x:0,pe=U!==null?U.y:0;He.setTexture2D(S,0),le.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Re,pe,G,fe),le.unbindTexture()},this.copyTextureToTexture=function(S,U,X=null,V=null,G=0,fe=0){let Re,pe,we,Ne,Ve,nt,Pe,tt,St,pt=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(X!==null)Re=X.max.x-X.min.x,pe=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Ve=X.min.y,nt=X.isBox3?X.min.z:0;else{let ot=Math.pow(2,-G);Re=Math.floor(S.width*ot),pe=Math.floor(S.height*ot),S.isDataArrayTexture?we=pt.depth:S.isData3DTexture?we=Math.floor(pt.depth*ot):we=1,Ne=0,Ve=0,nt=0}V!==null?(Pe=V.x,tt=V.y,St=V.z):(Pe=0,tt=0,St=0);let ft=ae.convert(U.format),kt=ae.convert(U.type),Ce;U.isData3DTexture?(He.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),Ce=O.TEXTURE_2D),le.activeTexture(O.TEXTURE0),le.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Xt=le.getParameter(O.UNPACK_ROW_LENGTH),ct=le.getParameter(O.UNPACK_IMAGE_HEIGHT),wn=le.getParameter(O.UNPACK_SKIP_PIXELS),zt=le.getParameter(O.UNPACK_SKIP_ROWS),qr=le.getParameter(O.UNPACK_SKIP_IMAGES);le.pixelStorei(O.UNPACK_ROW_LENGTH,pt.width),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt.height),le.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),le.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),le.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);let sn=S.isDataArrayTexture||S.isData3DTexture,Sn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ot=Fe.get(S),Dt=Fe.get(U),mi=Fe.get(ot.__renderTarget),_t=Fe.get(Dt.__renderTarget);le.bindFramebuffer(O.READ_FRAMEBUFFER,mi.__webglFramebuffer),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let It=0;It<we;It++)sn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(S).__webglTexture,G,nt+It),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,fe,St+It)),O.blitFramebuffer(Ne,Ve,Ne+Re,Ve+pe,Pe,tt,Pe+Re,tt+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Fe.has(S)){let ot=Fe.get(S),Dt=Fe.get(U);le.bindFramebuffer(O.READ_FRAMEBUFFER,N),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let mi=0;mi<we;mi++)sn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,G,nt+mi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,G),Sn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,St+mi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,fe),G!==0?O.blitFramebuffer(Ne,Ve,Ne+Re,Ve+pe,Pe,tt,Pe+Re,tt+pe,O.COLOR_BUFFER_BIT,O.NEAREST):Sn?O.copyTexSubImage3D(Ce,fe,Pe,tt,St+mi,Ne,Ve,Re,pe):O.copyTexSubImage2D(Ce,fe,Pe,tt,Ne,Ve,Re,pe);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Sn?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Ce,fe,Pe,tt,St,Re,pe,we,ft,kt,pt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,fe,Pe,tt,St,pt.width,pt.height,we,ft,pt.data):O.texSubImage3D(Ce,fe,Pe,tt,St,Re,pe,we,ft,kt,pt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,Pe,tt,Re,pe,ft,kt,pt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,Pe,tt,pt.width,pt.height,ft,pt.data):O.texSubImage2D(O.TEXTURE_2D,fe,Pe,tt,Re,pe,ft,kt,pt);le.pixelStorei(O.UNPACK_ROW_LENGTH,Xt),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),le.pixelStorei(O.UNPACK_SKIP_PIXELS,wn),le.pixelStorei(O.UNPACK_SKIP_ROWS,zt),le.pixelStorei(O.UNPACK_SKIP_IMAGES,qr),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),le.unbindTexture()},this.initRenderTarget=function(S){Fe.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){W=0,k=0,$=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ll=class extends Ln{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ni;e.deleteAttribute("uv");let t=new Un({side:Bt}),i=new Un,s=new Mr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Nn(e,i,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new at(e,As(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new at(e,As(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new at(e,As(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new at(e,As(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let p=new at(e,As(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new at(e,As(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function As(n){return new gr({color:0,emissive:16777215,emissiveIntensity:n})}var Gn=6e3,J_=-26,vn={negative:"#ff4a38",mixed:"#ffcb1a",positive:"#22cf74",none:"#aeb3cf"},yn={Negative:-1,Mixed:0,Positive:1},K_=`
  attribute vec4 aLook;   // mood (-1..1), lit (0..1), seed (0..1), dim (0..1)
  varying vec4 vLook;
  varying vec3 vBody;
`,j_=`
  #include <begin_vertex>
  vLook = aLook;
  vec3 dir = normalize(position);
  vBody = dir;
  float angry = smoothstep(-0.25, -0.9, aLook.x) * aLook.y;
  float unsure = (1.0 - smoothstep(0.0, 0.5, abs(aLook.x))) * aLook.y;
  vec3 side = vec3(abs(dir.x), dir.y, dir.z);
  float horn = smoothstep(0.90, 1.0, dot(side, normalize(vec3(0.56, 0.80, 0.12))));
  transformed += normalize(vec3(sign(dir.x) * 0.35, 1.0, 0.0)) * horn * 0.42 * angry;
  vec3 p4 = dir * dir * dir * dir;
  transformed *= mix(1.0, pow(p4.x + p4.y + p4.z, -0.25) * 0.90, unsure * 0.62);
`,Q_=`
  varying vec4 vLook;
  varying vec3 vBody;
  uniform vec3 uNegative, uMixed, uPositive, uNone, uBackdrop;
  uniform float uTime;
  uniform vec2 uGaze;

  float disc(vec2 p, vec2 r) {
    float d = length(p / r) - 1.0;
    float w = fwidth(d);
    return 1.0 - smoothstep(-w, w, d);
  }
  float stroke(float d, float r) {
    float w = fwidth(d);
    return 1.0 - smoothstep(r - w, r + w, abs(d));
  }
`,ev=`
  float mood = vLook.x, lit = vLook.y, seed = vLook.z;
  vec3 skin = mood < 0.0 ? mix(uMixed, uNegative, smoothstep(0.0, 0.7, -mood)) : mix(uMixed, uPositive, smoothstep(0.0, 0.7, mood));
  skin = mix(uNone, skin, lit);
  float rough = 0.32;
  if (vBody.z > 0.0) {
    vec2 f = vBody.xy;
    float beat = fract(uTime * (0.17 + seed * 0.13) + seed * 7.0);
    float open = 1.0 - smoothstep(0.0, 0.012, beat) * (1.0 - smoothstep(0.022, 0.036, beat));
    open = mix(0.10, open, step(0.5, lit));                       // asleep until scored
    vec2 look = uGaze * 0.05;
    vec2 eye = vec2(abs(f.x) - 0.27, f.y - 0.16);
    float white = disc(eye, vec2(0.165, 0.20 * max(open, 0.12)));
    vec2 pupilAt = vec2(abs(f.x) - 0.27, f.y - 0.16) - vec2(look.x * sign(f.x), look.y);
    float pupil = disc(pupilAt, vec2(0.088, 0.112 * max(open, 0.10)));
    float glint = disc(vec2(f.x - sign(f.x) * 0.27 - look.x + 0.03, f.y - 0.205 - look.y), vec2(0.028)) * step(0.5, open);

    float happy = smoothstep(0.2, 0.9, mood), angry = smoothstep(0.2, 0.9, -mood);
    float bend = (happy - angry) * 2.1;
    float mouthY = f.y + 0.24 + happy * 0.10 + angry * 0.03 - bend * f.x * f.x + (1.0 - happy - angry) * 0.035 * sin(f.x * 24.0);
    float width = 1.0 - smoothstep(0.215, 0.235, abs(f.x));
    float mouth = stroke(mouthY, 0.026) * width;
    float grin = happy * width * step(0.0, mouthY) * step(f.y, -0.235);
    mouth = max(mouth, grin) * lit;
    vec2 brow = vec2(abs(f.x) - 0.27, f.y - 0.385);
    float brows = stroke(brow.y - brow.x * 0.62, 0.036) * (1.0 - smoothstep(0.16, 0.18, abs(brow.x))) * angry * lit;
    float cheeks = disc(vec2(abs(f.x) - 0.50, f.y + 0.09), vec2(0.105, 0.07)) * happy * 0.55 * lit;

    vec3 ink = vec3(0.022, 0.016, 0.055);
    skin = mix(skin, vec3(1.0, 0.36, 0.42), cheeks);
    skin = mix(skin, vec3(1.0), white * step(0.5, lit));
    skin = mix(skin, ink, max(max(pupil, mouth), brows));
    skin = mix(skin, vec3(1.0), glint * step(0.5, lit));
  }
  diffuseColor.rgb = mix(skin, uBackdrop, vLook.w * 0.72);
`,Br=n=>({value:new $e(n)});function ch(n){let e=new un({roughness:.34,clearcoat:.75,clearcoatRoughness:.22,envMapIntensity:.75});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
${K_}`).replace("#include <begin_vertex>",j_),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
${Q_}`).replace("#include <color_fragment>",ev)},e}function dl(){return{uNegative:Br(vn.negative),uMixed:Br(vn.mixed),uPositive:Br(vn.positive),uNone:Br(vn.none),uBackdrop:Br("#3d5afe"),uTime:{value:0},uGaze:{value:new re}}}var cl=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),hl=class{constructor(e,t){this.uniforms=t,this.detailed=new Di(1,40,28),this.simple=new Di(1,20,14),this.look=new Yi(new Float32Array(Gn*4),4).setUsage(Qo);for(let s of[this.detailed,this.simple])s.setAttribute("aLook",this.look);this.mesh=new Nn(this.detailed,ch(t),Gn),this.mesh.instanceMatrix.setUsage(Qo),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh);let i=s=>new Float32Array(Gn*s);this.pos=i(3),this.vel=i(3),this.goal=i(3),this.radius=i(1),this.goalRadius=i(1),this.goalLook=i(4),this.roll=i(1),this.squash=i(1),this.squashVel=i(1),this.wait=i(1),this.hop=i(1),this.keys=new Array(Gn).fill(null),this.index=new Map,this.free=Array.from({length:Gn},(s,r)=>Gn-1-r),this.mode="place",this.pit={minX:-8,maxX:8,minZ:-1.4,maxZ:1.4,floor:0,radius:0},this.pointer=null,this.pitch=0,this.hovered=-1,this.onImpact=null,this.calm=!1,this.high=0}get count(){return this.index.size}arrange(e,{mode:t="place",spawn:i,stagger:s=.35}={}){this.mode=t;let r=new Set(e.map(a=>a.key));for(let[a,o]of this.index)r.has(a)||this.dismiss(a,o);e.forEach((a,o)=>{let l=this.index.get(a.key);if(l===void 0){if(l=this.free.pop(),l===void 0)return;this.index.set(a.key,l),this.keys[l]=a.key;let[c,h,g]=i?i(o,a):[a.x,a.y+9+Math.random()*4,a.z];this.pos.set([c,h,g],l*3),this.vel.fill(0,l*3,l*3+3),this.radius[l]=this.calm?a.r:.001,this.look.array.set([a.mood,a.lit??1,Math.random(),a.dim??0],l*4),this.roll[l]=0}if(this.goalRadius[l]=a.r,this.goalLook.set([a.mood,a.lit??1,0,a.dim??0],l*4),t==="place"){let c=Math.hypot(this.goal[l*3]-a.x,this.goal[l*3+1]-a.y,this.goal[l*3+2]-a.z)>.02;this.goal.set([a.x,a.y,a.z],l*3),c&&(this.wait[l]=this.calm?0:Math.random()*s,this.hop[l]=1),this.calm&&this.pos.set([a.x,a.y,a.z],l*3)}}),this.high=0;for(let a of this.index.values())this.high=Math.max(this.high,a+1);this.high=Math.max(this.high,this.dyingHigh||0),this.useDetail(e.length<=420)}useDetail(e){this.mesh.geometry=e?this.detailed:this.simple}dismiss(e,t){this.index.delete(e),this.keys[t]=null,this.goalRadius[t]=0,this.dyingHigh=Math.max(this.dyingHigh||0,t+1),(this.dying||=new Set).add(t)}setLook(e,{mood:t,lit:i=1,dim:s=0}){let r=this.index.get(e);r!==void 0&&(this.goalLook.set([t,i,0,s],r*4),this.squashVel[r]+=5)}rename(e,t){let i=this.index.get(e);i!==void 0&&(this.index.delete(e),this.index.set(t,i),this.keys[i]=t)}kick(e,t=6){let i=this.index.get(e);i===void 0||this.calm||(this.vel[i*3+1]+=t,this.squashVel[i]+=6)}burst(e,t,i=9){for(let s of this.index.values()){let r=this.pos[s*3]-e,a=this.pos[s*3+1]-t,o=Math.max(0,1-Math.hypot(r,a)/3.2);this.vel[s*3]+=r*o*i*.5,this.vel[s*3+1]+=o*i}}step(e){let{pos:t,vel:i,goal:s,radius:r,goalRadius:a,squash:o,squashVel:l,wait:c,hop:h,roll:g}=this,p=this.look.array;this.mode==="pit"&&this.stepPit(e);for(let d=0;d<this.high;d++){if(this.keys[d]===null&&r[d]===0)continue;let x=d*3;if(r[d]=this.calm?a[d]:cl(r[d],a[d],this.keys[d]===null?14:9,e),this.keys[d]===null&&r[d]<.004){r[d]=0,this.dying?.delete(d)&&this.free.push(d);continue}let _=d*4;for(let u of[0,1,3])p[_+u]=cl(p[_+u],this.goalLook[_+u],9,e);if(this.mode==="place"&&this.keys[d]!==null){if(c[d]>0)c[d]-=e;else{h[d]&&(i[x+1]+=3.2+Math.random()*2.4,l[d]+=4,h[d]=0);for(let u=0;u<3;u++){let m=(s[x+u]-t[x+u])*(u===1?46:34)-i[x+u]*(u===1?7.5:9);i[x+u]+=m*e,t[x+u]+=i[x+u]*e}t[x+1]<s[x+1]&&i[x+1]<0&&(i[x+1]<-2.5&&(l[d]-=i[x+1]*.55),t[x+1]=s[x+1],i[x+1]*=-.32)}g[d]=cl(g[d],-i[x]*.05,10,e)}l[d]+=(-o[d]*260-l[d]*13)*e,o[d]=Math.max(-.35,Math.min(.35,o[d]+l[d]*e))}}stepPit(e){let{pos:t,vel:i,radius:s,roll:r,pit:a,pointer:o}=this,l=this.pitSlots||=[];l.length=0;let c=.05;for(let x of this.index.values())l.push(x),c=Math.max(c,s[x],this.goalRadius[x]);for(let x of l){let _=x*3;if(i[_+1]+=J_*e,o){let u=t[_]-o.x,m=t[_+1]-o.y,y=Math.hypot(u,m)+.001,T=1.15+s[x];if(y<T){let w=(1-y/T)*95*e;i[_]+=u/y*w+o.vx*.05,i[_+1]+=m/y*w*1.2+Math.max(0,o.vy)*.05}}i[_]*=.996,i[_+2]*=.985,i[_+1]=Math.max(-15,i[_+1]);for(let u=0;u<3;u++)t[_+u]+=i[_+u]*e}let h=c*2.05,g=(x,_,u)=>(x*73856093^_*19349663^u*83492791)&8191,p=this.heads||=new Int32Array(8192),d=this.next||=new Int32Array(Gn);for(let x=0;x<3;x++){p.fill(-1);for(let _ of l){let u=g(Math.floor(t[_*3]/h),Math.floor(t[_*3+1]/h),Math.floor(t[_*3+2]/h));d[_]=p[u],p[u]=_}for(let _ of l){let u=_*3,m=Math.floor(t[u]/h),y=Math.floor(t[u+1]/h),T=Math.floor(t[u+2]/h);for(let w=m-1;w<=m+1;w++)for(let E=y-1;E<=y+1;E++)for(let M=T-1;M<=T+1;M++)for(let f=p[g(w,E,M)];f!==-1;f=d[f]){if(f<=_)continue;let v=f*3,R=t[v]-t[u],A=t[v+1]-t[u+1],I=t[v+2]-t[u+2],D=s[_]+s[f],P=R*R+A*A+I*I;if(P>=D*D||P===0)continue;let N=Math.sqrt(P),B=R/N,W=A/N,k=I/N,$=(D-N)*.42;t[u]-=B*$,t[u+1]-=W*$,t[u+2]-=k*$,t[v]+=B*$,t[v+1]+=W*$,t[v+2]+=k*$;let H=(i[v]-i[u])*B+(i[v+1]-i[u+1])*W+(i[v+2]-i[u+2])*k;if(H<0){let q=-H*.56;i[u]-=B*q,i[u+1]-=W*q,i[u+2]-=k*q,i[v]+=B*q,i[v+1]+=W*q,i[v+2]+=k*q,H<-5&&x===0&&(this.squashVel[_]+=2,this.squashVel[f]+=2)}}}for(let _ of l){let u=_*3,m=s[_];if(t[u+1]<a.floor+m&&(t[u+1]=a.floor+m,i[u+1]<0&&(i[u+1]<-4&&(this.squashVel[_]-=i[u+1]*.45,this.onImpact?.(-i[u+1])),i[u+1]*=i[u+1]<-1.2?-.36:0),i[u]*=.97,i[u+2]*=.97),a.radius){let y=Math.hypot(t[u],t[u+2]),T=(t[u+1]<a.height?a.radius:Math.max(a.neck,m))-m;if(y>T){let w=t[u]/y,E=t[u+2]/y,M=i[u]*w+i[u+2]*E;t[u]=w*T,t[u+2]=E*T,M>0&&(i[u]-=w*M*1.3,i[u+2]-=E*M*1.3)}}else t[u]<a.minX+m&&(t[u]=a.minX+m,i[u]=Math.abs(i[u])*.5),t[u]>a.maxX-m&&(t[u]=a.maxX-m,i[u]=-Math.abs(i[u])*.5),t[u+2]<a.minZ+m&&(t[u+2]=a.minZ+m,i[u+2]*=-.3),t[u+2]>a.maxZ-m&&(t[u+2]=a.maxZ-m,i[u+2]*=-.3)}}for(let x of l)r[x]-=i[x*3]/Math.max(.12,s[x])*e*.55,r[x]=cl(r[x],Math.round(r[x]/(Math.PI*2))*Math.PI*2,1.6,e)}draw(e,t){this.uniforms.uTime.value=e;let i=this.mesh.instanceMatrix.array,{pos:s,radius:r,roll:a,squash:o}=this,l=this.look.array;for(let c=0;c<this.high;c++){let h=c*16,g=r[c];if(g===0){i.fill(0,h,h+16),i[h+15]=1;continue}let p=c*3,d=l[c*4+2];c===this.hovered&&(g*=1.22),g*=1-l[c*4+3]*.42;let x=this.calm?0:Math.sin(e*2.2+d*40)*.018,_=o[c]+x,u=g*(1+_*.6),m=g*(1-_),y=Math.max(-.7,Math.min(.7,(t.x-s[p])*.09))+(d-.5)*.3,T=-this.pitch+Math.max(-.4,Math.min(.4,(s[p+1]-t.y)*.05)),w=Math.cos(a[c]),E=Math.sin(a[c]),M=Math.cos(y),f=Math.sin(y),v=Math.cos(T),R=Math.sin(T),A=M,I=f,D=R*f,P=v,N=-R*M,B=-v*f,W=R,k=v*M;i[h]=(w*A-E*D)*u,i[h+1]=(E*A+w*D)*u,i[h+2]=B*u,i[h+3]=0,i[h+4]=-E*P*m,i[h+5]=w*P*m,i[h+6]=W*m,i[h+7]=0,i[h+8]=(w*I-E*N)*u,i[h+9]=(E*I+w*N)*u,i[h+10]=k*u,i[h+11]=0,i[h+12]=s[p],i[h+13]=s[p+1]-(_>0?_*g:0),i[h+14]=s[p+2],i[h+15]=1}this.mesh.count=this.high,this.mesh.instanceMatrix.needsUpdate=!0,this.look.needsUpdate=!0}pick(e,t,i){let s=null,r=1/0;for(let[a,o]of this.index){let l=o*3,c=i(this.pos[l],this.pos[l+1],this.pos[l+2],this.radius[o]);Math.hypot(c.x-e,c.y-t)<Math.max(c.r,9)&&c.depth<r&&(s=a,r=c.depth)}return s}};var hh=20,kr=1/60,ul=Math.PI/180,Rs=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),fl=class{constructor(e){this.canvas=e,this.renderer=new rl({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Er,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=On,this.scene=new Ln,this.camera=new Ht(hh,1,1,200);let t=new Ss(this.renderer);this.scene.environment=t.fromScene(new ll,.04).texture,this.scene.environmentIntensity=.62,t.dispose(),this.sun=new wr("#fff4e2",2.5),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=5,this.sun.shadow.normalBias=.03,this.sun.shadow.bias=-4e-4,Object.assign(this.sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:50}),this.scene.add(this.sun,this.sun.target),this.floor=new at(new Ji(200,200),new mr({color:"#0b0630",opacity:.26})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.uniforms=dl(),this.crowd=new hl(this.scene,this.uniforms),this.props=[],this.updates=new Set,this.anchors=new Map,this.view={x:0,y:3,w:12,h:9,pitch:4,left:0,right:0,top:0,bottom:0},this.goal={...this.view},this.shake=0,this.pointer={x:0,y:0,inside:!1,px:0,py:0,vx:0,vy:0},this.gaze=new re(0,3),this.time=0,this.lag=0,this.slowFrames=0,this.maxRatio=Math.min(2,devicePixelRatio||1),this.resize(),addEventListener("resize",()=>this.resize()),addEventListener("pointermove",i=>this.onPointer(i),{passive:!0}),document.addEventListener("pointerleave",()=>{this.pointer.inside=!1}),e.addEventListener("webglcontextlost",i=>i.preventDefault()),this.last=performance.now(),this.renderer.setAnimationLoop(i=>this.frame(i))}onPointer(e){this.pointer.px=e.clientX,this.pointer.py=e.clientY,this.pointer.inside=e.pointerType!=="touch"||e.buttons>0}resize(){this.width=innerWidth,this.height=innerHeight,this.renderer.setPixelRatio(this.maxRatio),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.onResize?.()}get short(){return this.height<=500&&this.width>this.height}get wide(){return this.width>=900||this.short}insets(e){return this.short?{[e]:Math.min(400,this.width*.5)+14,top:8,bottom:56}:this.wide?{[e]:476,top:64,bottom:108}:{top:60,bottom:Math.round(this.height*.57)}}look(e,t={},i=!1){this.goal={pitch:4,left:0,right:0,top:0,bottom:0,...e,...t},i&&(this.view={...this.goal})}visible(){let e=this.goal,t=Math.min((this.width-e.left-e.right)/e.w,(this.height-e.top-e.bottom)/e.h),i=(e.left+this.width-e.right)/2;return{scale:t,left:e.x-i/t,right:e.x+(this.width-i)/t,width:this.width/t,height:this.height/t}}updateCamera(e){let t=this.view,i=this.goal;for(let y in i)t[y]=this.crowd.calm?i[y]:Rs(t[y],i[y],4.2,e);let s=Math.max(80,this.width-t.left-t.right),r=Math.max(80,this.height-t.top-t.bottom),a=Math.min(s/t.w,r/t.h),o=this.height/(2*Math.tan(hh*ul/2)*a),l=this.crowd.calm?0:1,c=(this.pointer.px/this.width-.5)*l,h=(this.pointer.py/this.height-.5)*l;this.swayX=Rs(this.swayX??0,c,3,e),this.swayY=Rs(this.swayY??0,h,3,e);let g=t.pitch*ul+this.swayY*.05,p=this.swayX*.1;this.shake=Rs(this.shake,0,7,e);let d=Math.sin(this.time*71)*this.shake*.12;this.camera.position.set(t.x+Math.sin(p)*Math.cos(g)*o,t.y+Math.sin(g)*o+d,Math.cos(p)*Math.cos(g)*o),this.camera.lookAt(t.x,t.y+d*.5,0);let x=t.left+s/2,_=t.top+r/2;this.camera.setViewOffset(this.width,this.height,this.width/2-x,this.height/2-_,this.width,this.height),this.camera.far=o+80,this.camera.updateMatrixWorld(),this.crowd.pitch=t.pitch*ul;let u=Math.max(t.w,t.h)*.75+3;this.sun.position.set(t.x-7,19,12),this.sun.target.position.set(t.x,1.5,0);let m=this.sun.shadow.camera;Math.abs(m.right-u)>.5&&(Object.assign(m,{left:-u,right:u,top:u,bottom:-u}),m.updateProjectionMatrix())}updatePointer(e){let t=this.pointer;this.ray||=new Sr,this.plane||=new ti(new F(0,0,1),0),this.hit||=new F;let i=this.ndc||=new re;i.set(t.px/this.width*2-1,1-t.py/this.height*2),this.ray.setFromCamera(i,this.camera),this.ray.ray.intersectPlane(this.plane,this.hit)&&(t.vx=Math.max(-40,Math.min(40,(this.hit.x-t.x)/Math.max(e,.008))),t.vy=Math.max(-40,Math.min(40,(this.hit.y-t.y)/Math.max(e,.008))),t.x=this.hit.x,t.y=this.hit.y),this.crowd.pointer=t.inside?t:null,this.gaze.x=Rs(this.gaze.x,t.x,6,e),this.gaze.y=Rs(this.gaze.y,t.y,6,e),this.uniforms.uGaze.value.set(Math.max(-1,Math.min(1,(t.x-this.view.x)/6)),Math.max(-1,Math.min(1,(t.y-this.view.y)/4)))}project(e,t,i,s=0){let r=(this.projected||=new F).set(e,t,i),a=r.distanceTo(this.camera.position);return r.project(this.camera),{x:(r.x+1)/2*this.width,y:(1-r.y)/2*this.height,depth:a,r:s*this.height/(2*Math.tan(hh*ul/2)*a)}}pick(e,t){return this.crowd.pick(e,t,(...i)=>this.project(...i))}anchor(e,t,i,s=0){this.anchors.set(e,[t,i,s])}release(e){this.anchors.delete(e)}frame(e){let t=Math.min(.1,Math.max(0,(e-this.last)/1e3));for(this.last=e,this.time+=t,this.lag=Math.min(this.lag+t,kr*5);this.lag>=kr;){for(let i of this.updates)i(kr);this.crowd.step(kr),this.lag-=kr}this.updateCamera(t),this.updatePointer(t),this.crowd.draw(this.time,this.gaze),this.renderer.render(this.scene,this.camera);for(let[i,s]of this.anchors){let r=this.project(...s);i.style.transform=`translate(-50%, 0) translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px)`}this.adapt(t)}adapt(e){document.hidden||e>.09||(this.slowFrames=Math.max(0,this.slowFrames+(e>1/38?1:-.5)),this.slowFrames>45&&this.maxRatio>.8&&(this.maxRatio=Math.max(.8,this.maxRatio*.8),this.slowFrames=0,this.renderer.setPixelRatio(this.maxRatio),this.renderer.setSize(this.width,this.height,!1)))}};var Wn=null,rf=!1,sf=0;function dh(n){rf=n,n&&(Wn||=new AudioContext,Wn.resume())}function Hn({from:n,to:e=n,length:t=.12,type:i="sine",volume:s=.12,delay:r=0}){if(!rf||!Wn)return;let a=Wn.currentTime+r,o=Wn.createOscillator(),l=Wn.createGain();o.type=i,o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,e),a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(s,a+.006),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l).connect(Wn.destination),o.start(a),o.stop(a+t+.02)}var At={tap:()=>Hn({from:520,to:760,length:.07,volume:.07}),pop:()=>Hn({from:260,to:620,length:.1,volume:.1}),bump:n=>{let e=performance.now();e-sf<45||(sf=e,Hn({from:190+Math.random()*160,to:90,length:.07,volume:Math.min(.09,n*.007)}))},block:n=>{Hn({from:n>0?300:170,to:n>0?230:70,length:.16,type:"triangle",volume:.12+Math.min(.12,Math.abs(n)*.1)}),Hn({from:1400,to:500,length:.03,volume:.04})},verdict:n=>{(n>0?[523,659,784,1047]:n<0?[392,330,262]:[440,466,440]).forEach((t,i)=>Hn({from:t,length:.24,type:"triangle",volume:.1,delay:i*.085}))},whoosh:()=>Hn({from:140,to:520,length:.28,type:"sine",volume:.05})};function af({stage:n}){let e=n.crowd,t=Array.from({length:150},(s,r)=>({key:`h${r}`,mood:[-1,0,1,1,-1,1][r%6],lit:1,r:r<7?.62+r%3*.12:.2+r*37%23/100}));function i(){let s=n.width<700&&!n.short;n.look({x:0,y:s?4:4.1,w:s?6:13.5,h:s?8:8.4,pitch:3},{bottom:s?250:n.short?50:86});let{left:r,right:a}=n.visible();e.pit={minX:r,maxX:a,minZ:-1.3,maxZ:1.3,floor:0,radius:0};let o=t.slice(0,s?56:128);e.arrange(o,{mode:"pit",spawn:l=>[r+Math.random()*(a-r),9+l*.11,(Math.random()-.5)*2]})}return{element:Q("#home"),enter:i,resize:i,leave(){},click(){let{x:s,y:r}=n.pointer;e.burst(s,r,13),At.pop()}}}var tv=["localhost","127.0.0.1"].includes(location.hostname)&&location.port==="3000",iv=tv?`http://${location.hostname}:8000`:"",nv=3e4;async function Qi(n,e){let t=await fetch(`${iv}/api/v1${n}`,{signal:AbortSignal.timeout(nv),...e&&{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}});if(!t.ok)throw Object.assign(new Error(`${n} answered with status ${t.status}`),{status:t.status});return t.json()}function pl(n){return n.status===429?"Too many requests. Please wait a few minutes and try again.":n.status>=400&&n.status<500?"The scoring service did not accept this input.":"The scoring service could not be reached."}var zr=new F;function fi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;zr.copy(e),zr[i]=0,zr.normalize();let c=.5*a/(a+o),h=1-zr.angleTo(n)/l;return Math.sign(zr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Vr=class n extends Ni{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),g=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=g.length/6,_=new F,u=.5/a;for(let m=0,y=0;m<g.length;m+=3,y+=2)switch(l.fromArray(g,m),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),g[m+0]=h.x*Math.sign(l.x)+c.x*r,g[m+1]=h.y*Math.sign(l.y)+c.y*r,g[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/x)){case 0:_.set(1,0,0),d[y+0]=fi(_,c,"z","y",r,i),d[y+1]=1-fi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-fi(_,c,"z","y",r,i),d[y+1]=1-fi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-fi(_,c,"x","z",r,e),d[y+1]=fi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[y+0]=1-fi(_,c,"x","z",r,e),d[y+1]=1-fi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[y+0]=1-fi(_,c,"x","y",r,e),d[y+1]=1-fi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=fi(_,c,"x","y",r,e),d[y+1]=1-fi(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var zi=(n,e={})=>new un({color:n,roughness:.38,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.8,...e}),tn=n=>(n.castShadow=!0,n.receiveShadow=!0,n),Cs=(n,e,t=72)=>tn(new at(new fr(n.map(i=>new re(...i)),t),e)),Hr=class{constructor(e){this.stage=e,this.group=new $t,this.group.visible=!1,this.size=0,this.speed=0,this.goal=0,e.scene.add(this.group),e.updates.add(t=>this.tick(t))}show(e=!0){this.goal=e?1:0}tick(e){this.stage.crowd.calm&&(this.size=this.goal,this.speed=0),this.speed+=((this.goal-this.size)*150-this.speed*(this.goal?13:24))*e,this.size=Math.max(0,this.size+this.speed*e),this.group.visible=this.size>.01,this.group.scale.setScalar(Math.max(.001,this.size)),this.group.visible&&this.update?.(e)}},Gr=4.5,ml=3.15,of=2.55,en=1.55,sv=n=>1/(1+Math.exp(-n));function rv(n,e){let t=document.createElement("canvas"),i=t.getContext("2d"),s=(o,l)=>`${o}px ${l}`;i.font=s(84,'"Bagel Fat One"');let r=Math.ceil(Math.max(i.measureText(n[0]).width,120))+48;t.width=r,t.height=176,i.textAlign="center",i.fillStyle=e,i.font=s(84,'"Bagel Fat One"'),i.fillText(n[0],r/2,88),i.font="700 48px Onest",i.globalAlpha=.78,i.fillText(n[1],r/2,148);let a=new er(t);return a.colorSpace=qt,a.anisotropy=8,{texture:a,aspect:r/176}}var gl=class extends Hr{constructor(e){super(e);let t=zi("#fff3dc"),i=zi("#2a2358"),s=zi("#ffce3a",{metalness:.25,roughness:.28});this.group.add(Cs([[0,0],[1.75,0],[1.75,.16],[1.6,.34],[.62,.5],[.3,.9],[.2,1.6],[.17,3.4],[.24,Gr],[0,Gr+.1]],i)),this.dial=new $t,this.dial.position.set(0,1.05,.62);let r=h=>Math.PI*(1-h);[[0,.4,vn.negative],[.4,.6,vn.mixed],[.6,1,vn.positive]].forEach(([h,g,p])=>{let d=r(g)+.03,x=(g-h)*Math.PI-.06,_=new gs;_.absarc(0,0,1.28,d,d+x,!1),_.absarc(0,0,.86,d+x,d,!0),this.dial.add(tn(new at(new ur(_,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:40}),zi(p))))}),this.needle=new $t;let a=tn(new at(new nr(.085,1.12,20),t));a.position.y=.52,this.needle.add(a,tn(new at(new Di(.17,24,18),t))),this.needle.position.z=.2,this.dial.add(this.needle),this.group.add(this.dial),this.beam=new $t,this.beam.position.y=Gr;let o=tn(new at(new Vr(ml*2+.5,.3,.34,5,.14),s)),l=[-ml,ml].map(h=>{let g=tn(new at(new Di(.24,28,20),i));return g.position.x=h,g});this.beam.add(o,...l),this.group.add(this.beam);let c=new ps(.022,.022,1,8);this.pans=[-1,1].map(h=>{let g=new $t;g.add(Cs([[0,0],[en-.1,0],[en,.08],[en+.06,.24],[en-.02,.24],[en-.09,.12],[0,.1]],zi(h<0?"#ff8a7d":"#7fe9b0")));for(let p of[0,1,1.5].map(d=>d*Math.PI)){let d=new F(Math.cos(p)*en,.22,Math.sin(p)*en),x=new F(0,of,0),_=new at(c,i);_.position.copy(d).lerp(x,.5),_.scale.y=d.distanceTo(x),_.quaternion.setFromUnitVectors(new F(0,1,0),x.clone().sub(d).normalize()),g.add(_)}return this.group.add(g),g}),this.hero=tn(new at(new Di(.82,64,44),ch(e.uniforms))),this.heroLook=new Yi(new Float32Array([0,0,.4,0]),4),this.hero.geometry.setAttribute("aLook",new ii(new Float32Array(this.hero.geometry.attributes.position.count*4),4)),this.group.add(this.hero),this.heroNow={mood:0,lit:0,squash:0,speed:0},this.blocks=[],this.tilt=0,this.tiltSpeed=0,this.total=0,this.probability=.5,this.shown=.5,this.lit=0}weigh(e,{onLand:t,onDone:i}={}){this.clear();let s=Math.min(.9999,Math.max(1e-4,e.positive_probability));this.target=Math.log(s/(1-s));let r=e.word_contributions.map(l=>({text:l.ngram_type==="char"?`…${l.term}…`:l.term,weight:l.weight})),a=this.target-r.reduce((l,c)=>l+c.weight,0);r.sort((l,c)=>Math.abs(c.weight)-Math.abs(l.weight)),Math.abs(a)>.005&&r.push({text:"the rest",weight:a,rest:!0});let o=Math.max(...r.map(l=>Math.abs(l.weight)));this.pans.forEach((l,c)=>{let h=c?1:-1,p=r.filter(_=>Math.sign(_.weight)===h).map(_=>this.makeBlock(_,o)),d=[];p.sort((_,u)=>u.w-_.w).forEach(_=>{let u=d.find(m=>m.width+_.w+.05<=en*1.75);u?(u.blocks.push(_),u.width+=_.w+.05):d.push({blocks:[_],width:_.w})}),d.sort((_,u)=>u.width-_.width);let x=.12;d.forEach(_=>{let u=Math.max(..._.blocks.map(y=>y.h)),m=-_.width/2;_.blocks.forEach(y=>{y.rest=x+y.h/2,y.group.position.set(m+y.w/2,y.rest+9,0),y.group.rotation.z=(Math.random()-.5)*.09,y.lean=(Math.random()-.5)*.05,m+=y.w+.05,l.add(y.group)}),x+=u+.015}),this.blocks.push(...p)}),this.blocks.sort((l,c)=>(l.cue.rest?1:0)-(c.cue.rest?1:0)||Math.abs(c.cue.weight)-Math.abs(l.cue.weight)),this.blocks.forEach((l,c)=>{l.wait=.25+c*.24}),this.finalMood={Positive:1,Mixed:0,Negative:-1}[e.display_sentiment??e.sentiment],this.finalProbability=e.positive_probability,this.pending=this.blocks.length,this.onLand=t,this.onDone=i,(this.stage.crowd.calm||!this.blocks.length)&&this.finish()}makeBlock(e,t){let{texture:i,aspect:s}=rv([e.text,`${e.weight>0?"+":"−"}${Math.abs(e.weight).toFixed(2)}`],e.rest?"#ffffff":"#170f33"),r=.44+.34*Math.sqrt(Math.abs(e.weight)/t),a=Math.min(r*.86,.62),o=Math.min(en*1.72,Math.max(.62,a*s+.08)),l=new $t,c=e.rest?"#4b4380":e.weight>0?"#3be08a":"#ff6a59";l.add(tn(new at(new Vr(o,r,.72,4,.1),zi(c))));let h=new at(new Ji(Math.min(o,a*s),Math.min(a,o/s)),new fs({map:i,transparent:!0,toneMapped:!1}));return h.position.z=.366,l.add(h),{cue:e,group:l,w:o,h:r,speed:0,landed:!1}}clear(){for(let e of this.blocks)e.group.removeFromParent(),e.group.traverse(t=>{t.geometry?.dispose(),t.material?.map?.dispose(),t.material?.dispose()});this.blocks=[],this.pending=0,this.total=0,this.probability=.5,this.lit=0,this.finalMood=null}finish(){for(let e of this.blocks)e.landed=!0,e.wait=0,e.group.position.y=e.rest;this.total=this.target??0,this.settle()}settle(){this.pending=0,this.probability=this.finalProbability,this.lit=1,this.heroNow.speed+=7;let e=this.onDone;this.onDone=null,e?.()}update(e){for(let o of this.blocks){if(o.wait>0){o.wait-=e,o.group.visible=o.wait<=0;continue}let{position:l,rotation:c}=o.group;(l.y>o.rest||o.speed>0)&&(o.speed-=34*e,l.y+=o.speed*e,l.y<=o.rest&&(l.y=o.rest,o.landed||(o.landed=!0,this.total+=o.cue.weight,this.probability=sv(this.total),this.lit=1,this.tiltSpeed-=Math.sign(o.cue.weight)*Math.min(1.4,Math.abs(o.cue.weight)*1.6+.2),this.heroNow.speed+=3,this.stage.shake=Math.min(1,this.stage.shake+Math.abs(o.cue.weight)*.5),this.onLand?.(o.cue),--this.pending===0&&this.settle()),o.speed=o.speed<-2?-o.speed*.24:0)),o.landed&&(c.z+=(o.lean*.3-c.z)*Math.min(1,9*e))}let t=-Math.tanh(this.total*.55)*.34;this.stage.crowd.calm&&(this.tilt=t,this.tiltSpeed=0),this.tiltSpeed+=((t-this.tilt)*42-this.tiltSpeed*3.4)*e,this.tilt+=this.tiltSpeed*e,this.beam.rotation.z=this.tilt,this.pans.forEach((o,l)=>{let c=(l?1:-1)*ml;o.position.set(Math.cos(this.tilt)*c,Gr+Math.sin(this.tilt)*c-of,0),o.rotation.z=-this.tiltSpeed*.06}),this.shown+=(this.probability-this.shown)*Math.min(1,8*e),this.needle.rotation.z=Math.PI*(.5-this.shown);let i=this.heroNow,s=this.probability>=.4&&this.probability<=.6,r=this.pending===0&&this.finalMood!=null?this.finalMood:s?0:(this.probability-.5)*2;i.mood+=(r-i.mood)*Math.min(1,7*e),i.lit+=(this.lit-i.lit)*Math.min(1,7*e),i.speed+=(-i.squash*200-i.speed*9)*e,i.squash=Math.max(-.3,Math.min(.3,i.squash+i.speed*e));let a=this.hero.geometry.attributes.aLook;for(let o=0;o<a.count;o++)a.setXYZW(o,i.mood,i.lit,.4,0);a.needsUpdate=!0,this.hero.scale.set(1+i.squash*.6,1-i.squash,1+i.squash*.6),this.hero.position.y=Gr+.15+.8*(1-i.squash),this.hero.rotation.set(.05,Math.max(-.5,Math.min(.5,this.stage.gaze.x*.06)),this.tilt*.7)}},nn={radius:2.7,height:5.4},xl=class extends Hr{constructor(e){super(e);let t=new un({color:"#ffffff",transparent:!0,opacity:.16,roughness:.05,clearcoat:1,envMapIntensity:1.5,side:oi,depthWrite:!1}),i=nn.radius+.08,s=nn.height,r=Cs([[0,.02],[i-.1,.02],[i,.14],[i,s],[i+.16,s+.1],[i+.1,s+.2]],t,96);r.castShadow=!1,r.renderOrder=2;let a=tn(new at(new pr(i+.08,.1,18,96),zi("#ffffff")));a.rotation.x=Math.PI/2,a.position.y=s+.1;let o=Cs([[0,0],[i+.2,0],[i+.2,.05],[i,.09],[0,.09]],zi("#2a2358"),96);this.funnel=new $t;let l=zi("#ffe14a",{side:oi});this.funnel.add(Cs([[.62,0],[.62,.7],[2.1,2],[2.2,2.06],[2.26,2],[.72,.62],[.7,0]],l,96)),this.funnel.position.y=s+1.15,this.funnel.children[0].receiveShadow=!1,this.group.add(r,a,o,this.funnel),this.pouring=0}update(){let e=this.stage.time;this.funnel.rotation.z=this.pouring*Math.sin(e*26)*.035,this.funnel.position.y=nn.height+1.15+this.pouring*Math.abs(Math.sin(e*13))*.07}},Ps=class extends Hr{constructor(e){super(e),this.trays=[]}place(e){for(;this.trays.length<e.length;){let t=Cs([[0,0],[.98,0],[1,.02],[1,.1],[.98,.12],[.965,.12],[.95,.045],[0,.04]],zi("#ffffff"),96);t.scale.setScalar(.001),this.group.add(t),this.trays.push({mesh:t,now:{x:0,z:0,r:0},goal:{x:0,z:0,r:0}})}this.trays.forEach((t,i)=>{let s=e[i];s?(t.now.r<.05&&Object.assign(t.now,{x:s.x,z:s.z}),t.goal={x:s.x,z:s.z,r:s.r},t.mesh.material.color.set(s.color)):t.goal={...t.goal,r:0}})}update(e){for(let t of this.trays){let i=this.stage.crowd.calm?1:1-Math.exp(-7*e);for(let s of["x","z","r"])t.now[s]+=(t.goal[s]-t.now[s])*i;t.mesh.visible=t.now.r>.02,t.mesh.position.set(t.now.x,0,t.now.z),t.mesh.scale.set(Math.max(.001,t.now.r),1.4,Math.max(.001,t.now.r))}}};var uh=[["Pizza","Mixed","The pizza arrived steaming hot and crispy, but the delivery driver took fifty minutes and forgot our dipping sauce."],["Hotel","Positive","Exceptional experience! The front desk staff upgraded us to the penthouse suite and provided complimentary champagne."],["Leak","Negative","Complete disaster. The AC unit leaked dirty water all over our bags and front desk arrogantly refused any compensation."],["Cafe","Mixed","Cozy cafe with good coffee, but it was noisy and the parking was expensive."]];function lf({stage:n,go:e,actions:t}){let i=new gl(n),s=Q("#weigh");s.innerHTML=`
    <div class="bubble">
      <div class="row between">
        <h2 id="weighTitle">Weigh a review</h2>
        <div class="row tight" id="weighNav" hidden>
          <button class="round" data-act="weighStep" data-step="-1" aria-label="Previous review">←</button>
          <button class="round" data-act="weighStep" data-step="1" aria-label="Next review">→</button>
        </div>
      </div>
      <textarea id="weighText" rows="4" maxlength="5000" aria-label="Customer review" placeholder="Type or paste a customer review"></textarea>
      <p id="weighMeta" class="small" hidden></p>
      <div class="row between" id="weighTyping">
        <span class="small" id="weighCount"></span>
        <div class="row tight">
          <button class="quiet" data-act="weighClear">Clear</button>
          <button class="big" data-act="weighRun" id="weighRun">Weigh it</button>
        </div>
      </div>
      <div class="row wrap" id="weighExamples" role="group" aria-label="Examples">
        ${uh.map(([v,R],A)=>`<button class="chip" data-act="weighExample" data-i="${A}">${Ot(R,24)}${v}</button>`).join("")}
      </div>
    </div>
    <div class="sheet" id="weighResult" aria-live="polite" hidden></div>`;let r=Q("#weighText"),a=Q("#weighResult"),o=null,l=null,c=0,h=0,g=!1,p=!1,d=()=>Se.reviews.filter(v=>v!==o).slice(0,n.width<700?8:22);function x(){if(!p)return;n.look({x:0,y:3.35,w:n.wide?9.2:10.2,h:7.2,pitch:5},n.insets(n.short?"right":"left"));let v=d();n.crowd.arrange(v.map((R,A)=>{let I=A%2?1:-1,D=Math.floor(A/2);return{key:`r${R.id}`,mood:yn[R.sentiment],x:I*(.9+D*.92),y:.4,z:-3.4-D%2*.8,r:.4}}))}function _(){Q("#weighCount").textContent=`${r.value.length} / ${r.maxLength}`}function u(){let v=!!o;Q("#weighTitle").textContent=v?"On the balance":"Weigh a review",Q("#weighNav").hidden=!v,Q("#weighTyping").hidden=v,Q("#weighExamples").hidden=v,r.readOnly=v,Q("#weighMeta").hidden=!v,v&&(Q("#weighMeta").textContent=[o.source,o.date,`#${o.externalId||o.id}`].filter(Boolean).join(" · "))}function m(v){l=v,a.hidden=!0,i.weigh(v,{onLand:R=>At.block(R.weight),onDone:()=>{l===v&&(T(),At.verdict(i.finalMood))}})}function y(v,R){if(v>=.4&&v<=.6)return"That is inside the 40–60% zone, where the model does not decide.";let A=`${(Math.abs(v-R)*100).toFixed(1)} points from the ${Et(R)} threshold`;return v>=.85||v<=.15?`A clear result, ${A}.`:`A moderate result, ${A}.`}function T(){let v=l.positive_probability,R=l.display_sentiment??l.sentiment,A=o?ci(o):l.needs_human_review,I=o?.reviewed?"You have read this one.":A?"A person should read this.":"Low priority. No one has to read it.",D=P=>l.word_contributions.filter(N=>Math.sign(N.weight)===P).map(N=>`<li><span>${yt(Fh(N))}</span><b>${Oh(N.weight)}</b></li>`).join("")||'<li class="none">Nothing strong</li>';a.innerHTML=`
      <div class="verdict ${R}">
        ${Ot(R,64)}
        <div><h3>${R}</h3><p>${I}</p></div>
      </div>
      <div class="meter" role="img" aria-label="${Et(v,1)} positive. Threshold ${Et(l.decision_threshold)}.">
        <i class="needle" id="weighNeedle"></i>
        <i class="mark" id="weighMark"></i>
      </div>
      <p><strong>${Et(v,1)} positive.</strong> ${y(v,l.decision_threshold)}</p>
      <div class="row wrap">
        ${o?`
          <button class="big" data-act="weighRead">${o.reviewed?"Mark as unread":"Mark as read"}</button>
          ${ci(o)?"":'<button data-act="weighSend">Send to a person</button>'}
          <button data-act="weighCopy">Copy text</button>
          <button class="quiet" data-act="weighNew">Weigh a new one</button>`:'<button class="big" data-act="weighKeep">Keep this review</button>'}
        <button class="quiet" data-act="explain">How does this work?</button>
      </div>
      <div class="cues">
        <ul class="neg" aria-label="Words that pull down">${D(-1)}</ul>
        <ul class="pos" aria-label="Words that lift up">${D(1)}</ul>
      </div>
      <p class="small">Rule applied: ${yt(l.triage_status)}${o?"":` · answered in ${h} ms`}</p>`,Q("#weighNeedle").style.left=Et(v,1),Q("#weighMark").style.left=Et(l.decision_threshold,1),a.hidden=!1,rn(a),n.wide||a.scrollIntoView({block:"start",behavior:n.crowd.calm?"auto":"smooth"})}async function w(){let v=r.value.trim();if(!v){Tt("Type a review first, or pick an example."),r.focus();return}let R=++c,A=Q("#weighRun");A.disabled=!0,i.clear(),l=null,a.hidden=!0;let I=performance.now();try{let D=await Qi("/revio/predict",{text:v});if(R!==c)return;h=Math.round(performance.now()-I),m(D)}catch(D){if(R!==c)return;console.warn("Scoring failed:",D),Tt(`${pl(D)} This review has not been scored.`,"bad",6e3)}finally{R===c&&(A.disabled=!1)}}function E(v){let R=Vi(v);R&&(c++,Q("#weighRun").disabled=!1,o=R,r.value=R.text,u(),x(),m(R))}function M(v=""){c++,Q("#weighRun").disabled=!1,o=null,l=null,r.value=v,i.clear(),a.hidden=!0,u(),_(),x()}function f(v,R){v(o),Xn(),T(),Q("[data-act=weighRead]").focus(),At.pop(),Tt(R,"good")}return Object.assign(t,{weighRun:w,weighClear:()=>{M(),r.focus()},weighExample:v=>{M(uh[v.dataset.i][2]),w()},weighNew:()=>{M(),r.focus()},weighStep:v=>{let R=Se.reviews.indexOf(o),A=Se.reviews.length;e("weigh",{id:Se.reviews[(R+Number(v.dataset.step)+A)%A].id})},weighKeep:()=>{if(!l||l.text!==r.value.trim()){Tt("The text has changed. Weigh it again first.");return}let v=Qr(l,{source:"Weighed by hand",date:qe.default.today()}),R=Se.isDemo;ea([v]),o=v,u(),T(),Q("[data-act=weighRead]").focus(),x(),Tt(R?"Kept. The example reviews have made room for yours.":`Kept. You now have ${Ft(Se.reviews.length,"review")}.`,"good")},weighRead:()=>f(v=>{v.reviewed?v.reviewed=!1:Ns(v)},o.reviewed?"Back in the queue":"Marked as read"),weighSend:()=>f(ta,"Sent to a person"),weighCopy:async()=>{try{await navigator.clipboard.writeText(o.text),Tt("Copied","good")}catch{Tt("The browser did not allow copying.","bad")}}}),r.addEventListener("input",_),r.addEventListener("keydown",v=>{v.key==="Enter"&&(v.ctrlKey||v.metaKey)&&w()}),{element:s,enter({id:v}={}){p=!0,i.show(),v&&Vi(v)?E(v):o||!g?(g=!0,M(uh[0][2]),w()):(u(),x())},leave(){p=!1,i.show(!1)},resize:x,hint:v=>{let R=Vi(Number(v.slice(1)));return R&&jt(R.text,90)},click:v=>{v&&e("weigh",{id:Number(v.slice(1))})},forget(){o&&!Vi(o.id)&&M()}}}function cf({stage:n,go:e,actions:t,changed:i}){let s=new xl(n),r=n.crowd,a=Q("#pour");a.innerHTML=`
    <div class="sheet" id="pourStart">
      <h2>Pour them in</h2>
      <div class="tabs" role="group" aria-label="How to add reviews">
        <button data-act="pourTab" data-tab="csv" aria-pressed="true">CSV file</button>
        <button data-act="pourTab" data-tab="text" aria-pressed="false">Paste</button>
        <button data-act="pourTab" data-tab="sample" aria-pressed="false">Try a sample</button>
      </div>
      <div data-pane="csv">
        <label class="drop" id="pourDrop">
          <input type="file" id="pourFile" accept=".csv,text/csv">
          ${Ot("None",54)}
          <strong>Drop a CSV here, or choose a file</strong>
          <span class="small">Up to 10 MB and 2,500 reviews. Any column names.</span>
        </label>
        <button class="quiet" data-act="pourTemplate" id="pourTemplate">Download an example file</button>
        <div id="pourMap" hidden></div>
      </div>
      <div data-pane="text" hidden>
        <textarea id="pourText" rows="7" aria-label="Reviews, one per line" placeholder="One review per line"></textarea>
        <div class="row between"><span class="small" id="pourTextCount">0 reviews</span><button class="big" data-act="pourLines" id="pourLines" disabled>Pour them in</button></div>
      </div>
      <div data-pane="sample" hidden>
        <p>${Al.length} made-up hotel and restaurant reviews. The model scores them live.</p>
        <button class="big" data-act="pourSample">Pour the sample</button>
      </div>
    </div>
    <div class="sheet" id="pourBusy" hidden>
      <h2 class="huge" id="pourPercent">0%</h2>
      <p id="pourStatus" aria-live="polite"></p>
    </div>
    <div class="sheet" id="pourDone" hidden></div>`;let o=null,l=!1,c=!1,h=[],g=E=>["pourStart","pourBusy","pourDone"].forEach(M=>{Q(`#${M}`).hidden=M!==E,M===E&&rn(Q(`#${M}`))}),p=E=>Math.min(.78,Math.cbrt(.52*Math.PI*nn.radius**2*nn.height*.6/(4.19*Math.max(1,E))));function d(){c&&(n.look({x:0,y:4.2,w:8,h:9.4,pitch:7},{...n.insets("right"),top:n.short?8:44}),r.pit={floor:.09,radius:nn.radius,height:nn.height,neck:.66},r.arrange(h,{mode:"pit",spawn:(E,M)=>[(Math.random()-.5)*.4,nn.height+2.5+E*Math.max(.03,M.r**2*1.5),(Math.random()-.5)*.4]}))}async function x(E){if(!E)return;if(!/\.csv$/i.test(E.name)){Tt("Please choose a CSV file.","bad");return}if(E.size>qe.default.MAX_CSV_BYTES){Tt("This file is larger than 10 MB. Please split it into smaller files.","bad",6e3);return}let M;try{M=qe.default.parseCsv(await E.text(),E.name,E.size)}catch{Tt("The file could not be read.","bad");return}if(!M.records.length||!M.headers.length){Tt("The CSV needs a header row and at least one review.","bad",6e3);return}if(!M.complete){Tt("A quoted text in this file is never closed, so its rows cannot be separated. Please check the quotation marks.","bad",8e3);return}o=M,g("pourStart"),m("csv"),u(),At.pop()}function _(){o=null,Q("#pourFile").value="",Q("#pourMap").hidden=!0,Q("#pourDrop").hidden=Q("#pourTemplate").hidden=!1}function u(){let E=D=>D===-1?"none":yt(o.headers[D]),{rows:M,skipped:f,tooLong:v,overLimit:R}=qe.default.selectRows(o),A=[f&&`${Ft(f,"row")} skipped: empty or under ${qe.default.MIN_REVIEW_CHARS} characters.`,v&&`${Ft(v,"row")} skipped: over ${qe.default.MAX_REVIEW_CHARS.toLocaleString("en")} characters.`,R&&`${Ft(R,"row")} over the limit of ${qe.default.MAX_CSV_ROWS.toLocaleString("en")} will be left out.`].filter(Boolean);Q("#pourDrop").hidden=Q("#pourTemplate").hidden=!0;let I=Q("#pourMap");I.hidden=!1,I.innerHTML=`
      <div class="row between"><strong class="clip">${yt(o.filename)}</strong><button class="quiet" data-act="pourForget">Remove</button></div>
      <label class="field">The review text is in
        <select id="pourColumn">${o.headers.map((D,P)=>`<option value="${P}" ${P===o.reviewCol?"selected":""}>${yt(D||`Column ${P+1}`)}</option>`).join("")}</select>
      </label>
      <ol class="preview">${M.slice(0,3).map(D=>`<li>${yt(jt(D.text,90))}<span class="small">${yt([D.source,D.date].filter(Boolean).join(" · "))}</span></li>`).join("")||"<li>No reviews in this column.</li>"}</ol>
      <p class="small">Also found: date (${E(o.dateCol)}), source (${E(o.sourceCol)}), type of business (${E(o.domainCol)}), ID (${E(o.idCol)}). ${A.join(" ")}</p>
      <button class="big wide" data-act="pourFile" ${M.length?"":"disabled"}>Pour in ${Ft(M.length,"review")}</button>`,Q("#pourColumn").addEventListener("change",D=>{o.reviewCol=Number(D.target.value),u()})}function m(E){Ut("[data-act=pourTab]",a).forEach(M=>M.setAttribute("aria-pressed",String(M.dataset.tab===E))),Ut("[data-pane]",a).forEach(M=>{M.hidden=M.dataset.pane!==E})}async function y(E,M={}){if(l)return!1;l=!0,g("pourBusy"),Q("#pourPercent").textContent="0%";let f=p(E.length);h=[],r.arrange([],{mode:"pit"}),h=E.map((N,B)=>({key:`n${B}`,mood:0,lit:0,r:f})),d(),s.pouring=1;let v=new Promise(N=>setTimeout(N,n.crowd.calm?0:1500)),R=[],A=0,I=0,D;for(let N of Kh(E)){Q("#pourStatus").textContent=`Weighing ${(A+1).toLocaleString("en")} to ${(A+N.length).toLocaleString("en")} of ${E.length.toLocaleString("en")}`;try{let[{reviews:B}]=await Promise.all([Qi("/revio/batch",{reviews:N.map(W=>W.text),domains:N.map(W=>W.domain||null)}),v]);B.forEach((W,k)=>{let $=Qr(W,N[k]);R.push($);let H=h[A+k];Object.assign(H,{mood:yn[$.sentiment],lit:1,id:$.id}),r.setLook(H.key,H),r.kick(H.key,2+Math.random()*3)}),At.pop()}catch(B){console.warn("A group of reviews failed:",B),D=B,I+=N.length}A+=N.length,Q("#pourPercent").textContent=Et(A/E.length)}if(l=!1,s.pouring=0,!R.length)return h=[],d(),g("pourStart"),Tt(`${pl(D)} Nothing was scored.`,"bad",7e3),!1;let P=ea(R,M);return h.forEach(N=>{N.id&&(r.rename(N.key,`r${N.id}`),N.key=`r${N.id}`)}),T(R,I),i(),c||Tt(`${Ft(R.length,"review")} poured in and scored.`,"good"),P||Tt("This batch is too large to survive a page refresh. Export it to keep it.","bad",7e3),!0}function T(E,M){let{total:f,positive:v,mixed:R,negative:A}=qe.default.countSentiments(E),I=E.filter(ci).length,D=qe.default.topicShares(E).filter(N=>N.count).slice(0,4);Q("#pourDone").innerHTML=`
      <h2>${I===0?"Nobody has to read any.":`${I.toLocaleString("en")} of ${f.toLocaleString("en")} need${I===1?"s":""} a person.`}</h2>
      <div class="split" id="pourSplit" role="img" aria-label="${A} negative, ${R} mixed, ${v} positive"><i class="neg"></i><i class="mix"></i><i class="pos"></i></div>
      <p class="row wrap facts">${[["Negative",A],["Mixed",R],["Positive",v]].map(([N,B])=>`<span>${Ot(N,26)}<b>${B.toLocaleString("en")}</b> ${N.toLowerCase()} (${Et(B/f)})</span>`).join("")}</p>
      ${D.length?`<p>They mostly talk about:</p><ul class="topics">${D.map(N=>`<li><button data-act="openTopic" data-topic="${N.key}">${yt(N.name)}<b>${N.count}</b></button></li>`).join("")}</ul>`:""}
      ${M?`<p class="warn">${Ft(M,"review")} could not be scored and ${M===1?"is":"are"} not included.</p>`:""}
      <div class="row wrap"><button class="big" data-act="goSort">Sort them</button><button data-act="goStacks">Stack them</button><button class="quiet" data-act="pourAgain">Pour in more</button></div>`;let P=Ut("#pourSplit i");[A,R,v].forEach((N,B)=>{P[B].style.flexGrow=N}),g("pourDone"),At.verdict(1)}Object.assign(t,{pourTab:E=>m(E.dataset.tab),pourForget:_,pourFile:async()=>{await y(qe.default.selectRows(o).rows)&&_()},pourLines:async()=>{await y(Nl(Q("#pourText").value))&&(Q("#pourText").value="",w())},pourSample:async()=>{!Se.isDemo&&!await Jr(`Replace your ${Ft(Se.reviews.length,"review")} with the made-up sample?`,"Replace them")||y(Al,{fictional:!0})},pourAgain:()=>{h=[],d(),g("pourStart")},goSort:()=>e("sort"),goStacks:()=>e("stacks"),pourTemplate:()=>{Zr([["review_text","date","source","domain"],["The room was spotless and the staff were exceptionally welcoming. Will definitely return!","2026-10-12","Google Reviews","hotel"],["Slow service during peak breakfast hours and our bill had extra charges that needed correcting.","2026-10-11","Yelp","restaurant"],["Great central location and quiet rooms, but check-in was delayed by 30 minutes.","2026-10-10","TripAdvisor","hotel"],["Excellent dining experience! The truffle pasta was superb and the waiter was very attentive.","2026-10-08","OpenTable","restaurant"]].map(M=>M.map(f=>`"${f}"`).join(",")).join(`\r
`),"revio_example.csv")}});function w(){let E=Nl(Q("#pourText").value).length;Q("#pourTextCount").textContent=Ft(E,"review"),Q("#pourLines").disabled=!E}return Q("#pourText").addEventListener("input",w),Q("#pourFile").addEventListener("change",E=>x(E.target.files[0])),addEventListener("dragover",E=>{E.dataTransfer?.types.includes("Files")&&(E.preventDefault(),document.body.classList.add("dragging"))}),addEventListener("dragleave",E=>{E.relatedTarget||document.body.classList.remove("dragging")}),addEventListener("drop",E=>{E.dataTransfer?.files.length&&(E.preventDefault(),document.body.classList.remove("dragging"),!l&&(e("pour"),x(E.dataTransfer.files[0])))}),addEventListener("beforeunload",E=>{l&&E.preventDefault()}),{element:a,enter(){c=!0,s.show();let E=h.length>0&&h.some(M=>Se.reviews.some(f=>`r${f.id}`===M.key));!l&&!E&&(h=[],g("pourStart")),d()},leave(){c=!1,s.show(!1)},resize:d,hint:E=>{let M=Se.reviews.find(f=>`r${f.id}`===E);return M&&jt(M.text,90)},click:E=>{E?.startsWith("r")&&e("weigh",{id:Number(E.slice(1))})}}}var hf=Math.PI*(3-Math.sqrt(5)),df=1.16,_l=(n,e)=>e*(df*Math.sqrt(n)+1);function vl(n,e){let t=e*df*Math.sqrt(n+.5);return[Math.cos(n*hf)*t,Math.sin(n*hf)*t]}function uf(n,e,t,i,s=.42){let r=t/Math.max(1,e),a={r:0,across:1};for(let o=1;o<=24;o++){let l=Math.ceil(n/o),c=Math.min(s,r*.8/(o*2),i/(Math.max(1,l)*1.94));c>a.r&&(a={r:c,across:o})}return{...a,slot:r}}function ff(n,e,{r:t,across:i}){let s=Math.floor(n/i),r=n%i;return[e+(r-(i-1)/2)*t*2,t+s*t*1.94,0]}var Wr=[{key:"person",name:"Needs a person",color:"#ffb4a8"},{key:"low",name:"Low priority",color:"#b7f3d2"},{key:"read",name:"Read",color:"#cfd6ff"}],av=2900,yl=30;function pf({stage:n,go:e,actions:t,labels:i}){let s=new Ps(n),r=n.crowd,a=Q("#sort"),o=(f,v)=>`<option value="${f}">${yt(v)}</option>`;a.innerHTML=`
    <div class="sheet tall">
      <div class="row between"><h2 id="sortTitle"></h2><button class="big" data-act="deckOpen" id="deckOpen">One by one</button></div>
      <input type="search" id="sortSearch" placeholder="Search reviews" aria-label="Search reviews">
      <div class="tabs" id="sortTabs" role="group" aria-label="Show">
        ${[["all","All"],["person","Needs a person"],["Negative","Negative"],["Mixed","Mixed"],["Positive","Positive"]].map(([f,v])=>`<button data-act="sortTab" data-tab="${f}">${v} <b></b></button>`).join("")}
      </div>
      <details id="sortMore">
        <summary>Filter and order <span id="sortActive"></span></summary>
        <div class="fields">
          <label>Topic<select id="sortTopic">${o("all","Any")}${qe.default.TOPICS.map(f=>o(f.key,f.name)).join("")}</select></label>
          <label>Status<select id="sortStatus">${[["all","Any"],["critical","Negative or mixed"],["person","Needs a person"],["read","Read"],["low","Low priority"]].map(f=>o(...f)).join("")}</select></label>
          <label>Date<select id="sortDays">${[[0,"Any"],[7,"Last 7 days"],[30,"Last 30 days"],[90,"Last 90 days"]].map(f=>o(...f)).join("")}</select></label>
          <label>Order<select id="sortOrder">${[["priority","Most urgent first"],["newest","Newest first"],["oldest","Oldest first"],["surest","Surest first"],["unsure","Least sure first"]].map(f=>o(...f)).join("")}</select></label>
        </div>
      </details>
      <div class="row between bulk">
        <label class="check"><input type="checkbox" id="sortAll"> <span id="sortPicked"></span></label>
        <div class="row tight"><button data-act="bulkRead" id="bulkRead">Mark read</button><button data-act="bulkSend" id="bulkSend">Send to a person</button></div>
      </div>
      <ul class="list" id="sortList"></ul>
      <div class="row between"><button class="quiet" data-act="sortReset" id="sortReset">Clear filters</button><button class="quiet" data-act="export">Export CSV</button></div>
    </div>`;let l=Wr.map(f=>i.make(`<b></b><span>${f.name}</span>`,"tag")),c=yl,h=[],g=!1,p=null,d=0;function x(){if(!g)return;let f=n.wide,v=Object.fromEntries(Wr.map(q=>[q.key,[]])),R=new Set(h.map(q=>q.id));Se.reviews.slice(0,av).forEach(q=>v[Il(q)].push(q)),Object.values(v).forEach(q=>q.sort((se,_e)=>R.has(_e.id)-R.has(se.id)||se.positive_probability-_e.positive_probability));let A=Wr.map(q=>v[q.key].length),I=f?13:8.4,D=.55,P=.52,N=()=>A.map(q=>Math.max(1.15,_l(q,P)+.16)),B=()=>N().reduce((q,se)=>q+se*2,0)+D*2;for(;B()>I&&P>.05;)P*=.97;let W=N(),k=-B()/2,$=W.map((q,se)=>{let _e={x:k+q,z:0,r:q,color:Wr[se].color};return k+=q*2+D,_e});s.place($),n.look({x:0,y:.5,w:B()+.8,h:Math.max(5.2,Math.max(...W)*1.9+2.2),pitch:36},n.insets("right"));let H=[];Wr.forEach((q,se)=>v[q.key].forEach((_e,Ge)=>{let[Z,ge]=vl(Ge,P);H.push({key:`r${_e.id}`,mood:yn[_e.sentiment],dim:R.has(_e.id)?0:1,x:$[se].x+Z,y:.06+P,z:$[se].z+ge,r:P})})),r.arrange(H),l.forEach((q,se)=>{Q("b",q).textContent=A[se].toLocaleString("en"),n.anchor(q,$[se].x,0,$[se].r+.15)})}function _(){h=Jh();let f=Ll("person");Q("#sortTitle").textContent=f?`${f.toLocaleString("en")} need${f===1?"s":""} a person`:"All read",Q("#deckOpen").hidden=!f,Ut("[data-act=sortTab]",a).forEach(P=>{P.setAttribute("aria-pressed",String(P.dataset.tab===Se.filters.tab)),Q("b",P).textContent=Ll(P.dataset.tab).toLocaleString("en")});let{search:v,topic:R,status:A,days:I}=Se.filters;Q("#sortSearch").value!==v&&(Q("#sortSearch").value=v),Q("#sortTopic").value=R,Q("#sortStatus").value=A,Q("#sortDays").value=String(I),Q("#sortOrder").value=Se.sort;let D=[R!=="all",A!=="all",I!==0].filter(Boolean).length;Q("#sortActive").textContent=D?`(${D} on)`:"",D&&(Q("#sortMore").open=!0),Q("#sortReset").hidden=!Zh(),Q("#sortList").innerHTML=h.slice(0,c).map(P=>`
      <li class="${Il(P)}">
        <input type="checkbox" data-pick="${P.id}" aria-label="Select this review" ${Se.selected.has(P.id)?"checked":""}>
        <button data-act="openReview" data-id="${P.id}">
          ${Ot(P.sentiment,38)}
          <span><strong>${yt(jt(P.text,120))}</strong>
          <span class="small">${yt([qe.default.topicLabel(P),P.source,P.date].filter(Boolean).join(" · "))} · ${qe.default.confidence(P)>=.995?"over 99%":Et(qe.default.confidence(P))} sure${P.reviewed?" · read":""}</span></span>
        </button>
      </li>`).join("")+(h.length>c?`<li><button class="wide" data-act="sortMoreRows">Show more (${h.length-c} left)</button></li>`:"")||'<li class="none">No review matches. Clear the filters to see them all.</li>',u(),x()}function u(){let f=Se.selected.size;Q("#sortPicked").textContent=f?`${f} selected`:`Select all ${h.length.toLocaleString("en")}`,Q("#sortAll").checked=h.length>0&&h.every(v=>Se.selected.has(v.id)),Q("#bulkRead").disabled=Q("#bulkSend").disabled=!f}function m(f){Object.assign(Se.filters,f),c=yl,Se.selected.clear(),_()}function y(f,v){let R=Se.reviews.filter(A=>Se.selected.has(A.id));R.forEach(f),Xn(),Se.selected.clear(),_(),At.pop(),Tt(`${Ft(R.length,"review")} ${v}`,"good")}let T=Q("#deck");function w(){let f=p?.[0]&&Vi(p[0]);if(!f){let R=p&&d;p=null,R?(T.innerHTML=`<div class="card end">${Ot("Positive",96)}<h2>That was the last one.</h2><button class="big" data-act="deckClose">Done</button></div>`,At.verdict(1),d=0,Q(".big",T).focus()):E();return}let v=[...f.word_contributions].sort((R,A)=>Math.abs(A.weight)-Math.abs(R.weight)).filter(R=>R.ngram_type!=="char").slice(0,3);T.innerHTML=`
      <article class="card ${f.sentiment}" id="deckCard">
        <div class="row between"><span class="small">${d-p.length+1} of ${d}</span><button class="round" data-act="deckClose" aria-label="Close">✕</button></div>
        ${Ot(f.sentiment,84)}
        <blockquote>${yt(jt(f.text,420))}</blockquote>
        <p class="small">${yt([f.source,f.date,qe.default.topicLabel(f)].filter(Boolean).join(" · "))}</p>
        <p class="row wrap words">${v.map(R=>`<span class="${R.weight<0?"neg":"pos"}">${yt(R.term)}</span>`).join("")}</p>
        <div class="row wrap answers"><button data-act="deckSkip">Later <kbd>←</kbd></button><button data-act="deckWeigh">Weigh it</button><button class="big" data-act="deckRead">I’ve read it <kbd>→</kbd></button></div>
      </article>`,rn(Q("#deckCard")),Q("[data-act=deckRead]",T).focus({preventScroll:!0})}function E(){T.open&&T.close()}T.addEventListener("close",()=>{p=null,T.innerHTML="",g&&(Q("#deckOpen").hidden?Q("#sortSearch"):Q("#deckOpen")).focus()});function M(f,v){let R=Q("#deckCard");!R||R.dataset.leaving||(R.dataset.leaving=f,setTimeout(()=>{v(),w()},r.calm?0:260))}return T.addEventListener("keydown",f=>{f.key==="ArrowRight"?t.deckRead():f.key==="ArrowLeft"&&t.deckSkip()}),Object.assign(t,{sortTab:f=>m({tab:f.dataset.tab}),sortReset:()=>m({...En}),sortMoreRows:()=>{c+=yl*2,_()},openReview:f=>e("weigh",{id:Number(f.dataset.id)}),openTopic:f=>{let{topic:v,lens:R="all",days:A=0}=f.dataset;Object.assign(Se.filters,En,{topic:v,days:Number(A),tab:R==="praise"?"Positive":"all",status:R==="complaints"?"critical":"all"}),Se.selected.clear(),e("sort")},bulkRead:()=>y(Ns,"marked as read"),bulkSend:()=>y(ta,"sent to a person"),export:f=>{f.closest("dialog")?.close(),Zr(qe.default.reviewsToCsv(Se.reviews),`revio_report_${new Date().toISOString().slice(0,10)}.csv`),Tt(`Downloaded ${Ft(Se.reviews.length,"review")}`,"good")},deckOpen:()=>{p=Se.reviews.filter(ci).sort((f,v)=>f.positive_probability-v.positive_probability).map(f=>f.id),d=p.length,T.showModal(),w()},deckClose:()=>{d=0,E()},deckSkip:()=>M("left",()=>p?.shift()),deckRead:()=>M("right",()=>{let f=Vi(p?.shift());f&&(Ns(f),Xn(),At.pop(),_())}),deckWeigh:()=>{let f=p[0];E(),e("weigh",{id:f})}}),Q("#sortSearch").addEventListener("input",f=>m({search:f.target.value})),[["sortTopic","topic",String],["sortStatus","status",String],["sortDays","days",Number]].forEach(([f,v,R])=>{Q(`#${f}`).addEventListener("change",A=>m({[v]:R(A.target.value)}))}),Q("#sortOrder").addEventListener("change",f=>{Se.sort=f.target.value,_()}),Q("#sortAll").addEventListener("change",f=>{Se.selected=new Set(f.target.checked?h.map(v=>v.id):[]),_()}),Q("#sortList").addEventListener("change",f=>{let v=Number(f.target.dataset.pick);Se.selected.delete(v)||Se.selected.add(v),u()}),{element:a,enter(){g=!0,s.show(),c=yl,i.show(l),_()},leave(){g=!1,s.show(!1),E(),i.hide(l)},resize:x,refresh:_,search(){Q("#sortSearch").focus()},hint:f=>{let v=Vi(Number(f.slice(1)));return v&&jt(v.text,90)},click:f=>{f&&e("weigh",{id:Number(f.slice(1))})}}}var ov={billing:"Billing",facility:"Building",delay:"Waiting",staff:"Staff",cleanliness:"Cleanliness",food:"Food"},lv={all:()=>!0,complaints:n=>n.sentiment!=="Positive",praise:n=>n.sentiment==="Positive"},cv=2600;function mf({stage:n,actions:e,labels:t,go:i}){let s=Q("#stacks"),r=(m,y)=>y.map(([T,w])=>`<button data-act="${m}" data-key="${T}">${w}</button>`).join("");s.innerHTML=`
    <div class="sheet tall">
      <h2 id="stackTitle"></h2>
      <div class="tabs" role="group" aria-label="Stack by">${r("stackBy",[["topic","Topics"],["week","Weeks"],["mood","Moods"]])}</div>
      <div class="tabs slim" role="group" aria-label="Which reviews">${r("stackLens",[["all","Everything"],["complaints","Complaints"],["praise","Praise"]])}</div>
      <label class="field">From <select id="stackDays"><option value="0">all dates</option><option value="7">the last 7 days</option><option value="30">the last 30 days</option><option value="90">the last 90 days</option></select></label>
      <div id="stackText"></div>
    </div>`;let a="topic",o="all",l=0,c=!1,h=[],g=[];function p(){let m=qe.default.withinDays(Se.reviews,l).filter(lv[o]);return a==="mood"?g=["Negative","Mixed","Positive"].map(y=>({key:y,name:y,reviews:m.filter(T=>T.sentiment===y)})):a==="week"?g=qe.default.weeklyBuckets(m,12).map(y=>({key:String(y.start),name:qe.default.formatDay(y.start).replace(/ \d{4}$/,""),week:y,reviews:m.filter(T=>{let w=qe.default.parseDate(T.date);return w!==null&&w>=y.start&&w<=y.end})})):g=qe.default.topicShares(m).map(y=>({key:y.key,name:ov[y.key],topic:y,reviews:m.filter(T=>qe.default.mentionsTopic(y.key,T.text))})),m}function d(){if(!c)return;let m=n.wide,y=m?12:7.2,T=m?6.4:6,w=g.reduce((I,D)=>I+D.reviews.length,0),E=Math.max(1,Math.ceil(w/cv)),M=Math.max(1,...g.map(I=>Math.ceil(I.reviews.length/E))),f=uf(M,g.length,y,T);n.look({x:0,y:3.05,w:y+.6,h:T+1.7,pitch:8},{...n.insets("right"),...!m&&{bottom:Math.round(n.height*.6)}});let v=f.slot*n.visible().scale<66,R=[],A=new Set;g.forEach((I,D)=>{let P=(D-(g.length-1)/2)*f.slot;I.reviews.slice().sort((N,B)=>N.positive_probability-B.positive_probability).filter((N,B)=>B%E===0).forEach((N,B)=>{let[W,k,$]=ff(B,P,f),H=A.has(N.id)?`r${N.id}:${I.key}`:`r${N.id}`;A.add(N.id),R.push({key:H,mood:yn[N.sentiment],x:W,y:k,z:$,r:f.r})})}),n.crowd.arrange(R,{stagger:.55}),t.remove(h),h=g.map((I,D)=>{let P=t.make(`<b>${I.reviews.length.toLocaleString("en")}</b><span>${yt(I.name)}</span>`,v?"tag tiny":"tag",a==="week"?null:()=>x(I));return v&&(P.title=I.name),n.anchor(P,(D-(g.length-1)/2)*f.slot,-.12,.5),P}),t.show(h),Q("#stackPer")?.remove(),E>1&&Q("#stackText").insertAdjacentHTML("afterbegin",`<p class="small" id="stackPer">One character stands for ${E} reviews.</p>`)}function x(m){a==="topic"?e.openTopic({dataset:{topic:m.key,lens:o,days:l}}):a==="mood"&&(Object.assign(Se.filters,{tab:m.key,search:"",topic:"all",status:"all",days:l}),i("sort"))}function _(){let m=p();Ut("[data-act=stackBy]",s).forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.key===a))),Ut("[data-act=stackLens]",s).forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.key===o))),Q("#stackDays").value=String(l);let y=qe.default.countSentiments(m),T=m.filter(ci).length,w=g.length?g.reduce((R,A)=>A.reviews.length>R.reviews.length?A:R):null,E={all:"reviews",complaints:"complaints",praise:"happy reviews"}[o],M=g.filter(R=>R.reviews.length===w?.reviews.length).length;Q("#stackTitle").textContent=m.length?w?.reviews.length?a==="topic"?`${{all:"Most talked about",complaints:"Most complained about",praise:"Most praised"}[o]}: ${w.topic.name.toLowerCase()}`:a==="week"?M>1?`${M} weeks tie for the busiest`:`Busiest in the week of ${w.name}`:M>1?"No mood leads":`${w.name} reviews lead`:"Nothing stands out":`No ${E} here`;let f=a==="week"?m.length-g.reduce((R,A)=>R+A.reviews.length,0):0,v=[`<p>${Ft(m.length,"review")}: ${y.negative} negative, ${y.mixed} mixed and ${y.positive} positive. ${T?`${T} still need${T===1?"s":""} a person.`:"None is waiting for a person."}</p>`];if(a==="topic")v.push(`<ul class="topics long">${g.map(({topic:R})=>`
        <li><button data-act="openTopic" data-topic="${R.key}" data-lens="${o}" data-days="${l}" ${R.count?"":"disabled"}>
          <span><strong>${yt(R.name)}</strong>${R.sample?`<span class="small">“${yt(jt(R.sample,80))}”</span>`:""}</span><b>${R.pct}%</b>
        </button></li>`).join("")}</ul><p class="small">A review can mention several topics. Topics are found by keyword.</p>`);else if(a==="week")v.push(g.length?`<ul class="weeks">${g.slice().reverse().map(({week:R})=>`
        <li><strong>${qe.default.formatDay(R.start)} to ${qe.default.formatDay(R.end)}</strong><span class="row tight">${Ot("Negative",22)}${R.negative} ${Ot("Mixed",22)}${R.mixed} ${Ot("Positive",22)}${R.positive}</span></li>`).join("")}</ul>
        ${f?`<p class="small">${Ft(f,"review")} without a readable date, or older than twelve weeks, left out.</p>`:""}`:"<p>None of these reviews has a date that could be read.</p>");else{let R=m.slice().sort((A,I)=>(qe.default.parseDate(I.date)??0)-(qe.default.parseDate(A.date)??0)).slice(0,8);v.push(`<p>${["Negative","Mixed","Positive"].map(A=>`${Et(m.length?y[A.toLowerCase()]/m.length:0)} ${A.toLowerCase()}`).join(", ")}. The latest ones:</p>
        <ul class="list">${R.map(A=>`<li><button data-act="openReview" data-id="${A.id}">${Ot(A.sentiment,34)}<span><strong>${yt(jt(A.text,90))}</strong><span class="small">${yt([A.source,A.date].filter(Boolean).join(" · "))}</span></span></button></li>`).join("")}</ul>`)}Q("#stackText").innerHTML=v.join(""),d()}Object.assign(e,{stackBy:m=>{a=m.dataset.key,_()},stackLens:m=>{o=m.dataset.key,_()}}),Q("#stackDays").addEventListener("change",m=>{l=Number(m.target.value),_()});let u=m=>Number(m.slice(1).split(":")[0]);return{element:s,enter(){c=!0,_()},leave(){c=!1,t.remove(h),h=[]},resize:d,refresh:_,hint:m=>{let y=Se.reviews.find(T=>T.id===u(m));return y&&jt(y.text,90)},click:m=>{m&&i("weigh",{id:u(m)})}}}var Ml={dataset:"fancyzhx/yelp_polarity, official test split",n_test:3e3,sample_sha256:"2ca8f5732ce49b19c82b41a83f36bba6b58a684ddfd03ca982ac7f179aab2076",models:{champion:{model:"yelp_word_char_lr",threshold:.48,n_features:65e3,accuracy:.9247,macro_f1:.9247,negative_recall:.9233,negative_precision:.9258,positive_recall:.926,positive_precision:.9235,confusion:{tn:1385,fp:115,fn:111,tp:1389},expected_calibration_error:.0648,triage_share:{auto:.4557,negative:.467,corridor:.0763,domain:.001},negatives_auto_approved:.0387,"negatives_above_0.85":.0053,"share_above_0.85":.323},candidate:{model:"yelp_word_char_lr_optimized",threshold:.55,n_features:65e3,accuracy:.927,macro_f1:.927,negative_recall:.9487,negative_precision:.9093,positive_recall:.9053,positive_precision:.9463,confusion:{tn:1423,fp:77,fn:142,tp:1358},expected_calibration_error:.0328,triage_share:{auto:.4657,negative:.4803,corridor:.053,domain:.001},negatives_auto_approved:.0427,"negatives_above_0.85":.01,"share_above_0.85":.374}}};var ph=Ml.n_test,Mn=n=>n.toLocaleString("en");function gf({stage:n,actions:e,labels:t}){let i=new Ps(n),s=Q("#proof");s.innerHTML=`
    <div class="sheet tall">
      <h2 id="proofTitle"></h2>
      <div class="tabs" role="group" aria-label="Topic">
        ${[["right","Right or wrong"],["route","Who reads it"],["data","The data"],["how","How it works"]].map(([d,x])=>`<button data-act="proofTab" data-key="${d}">${x}</button>`).join("")}
      </div>
      <div class="tabs slim" role="group" aria-label="Model">
        ${[["candidate","Model in use"],["champion","Earlier model"]].map(([d,x])=>`<button data-act="proofModel" data-key="${d}">${x}</button>`).join("")}
      </div>
      <div id="proofText"></div>
      <p class="small" id="proofStatus" aria-live="polite"></p>
    </div>`;let r="right",a="candidate",o=!1,l=[];function c(){let d=Ml.models[a],x=d.confusion;if(r!=="route")return[{name:"Complaints caught",count:x.tn,mood:()=>-1,color:"#ffb4a8",big:!0},{name:"Complaints missed",count:x.fp,mood:()=>-1,color:"#ffe14a"},{name:"False alarms",count:x.fn,mood:()=>1,color:"#ffe14a"},{name:"Praise recognised",count:x.tp,mood:()=>1,color:"#b7f3d2",big:!0}];let _=m=>Math.round(d.triage_share[m]*ph),u=Math.round(d.negatives_auto_approved*(x.tn+x.fp));return[{name:"A person: negative",count:_("negative"),mood:()=>-1,color:"#ffb4a8",big:!0},{name:"A person: not sure",count:_("corridor"),mood:()=>0,color:"#ffe9a8"},{name:"A person: other topic",count:_("domain"),mood:()=>0,color:"#cfd6ff"},{name:"Low priority",count:_("auto"),mood:m=>m<u?-1:1,color:"#b7f3d2",big:!0}]}function h(){if(!o)return;let d=n.wide,x=c(),_=.098,u=x.map(A=>Math.max(.55,_l(A.count,_)+.12)),[m,y,T,w]=u,E=Math.max(y,T)+.35,M=d?[{x:-(E+m),z:0},{x:0,z:-T-1.35},{x:0,z:y+1.15},{x:E+w,z:0}]:[{x:-m-.1,z:-m*.75},{x:-m,z:m*1.3},{x:w,z:m*1.3},{x:w+.1,z:-m*.75}];M.forEach((A,I)=>Object.assign(A,{r:u[I],color:x[I].color})),i.place(M);let f=d?(m+w+E)*2+.5:(m+w)*2+.6;n.look({x:0,y:d?.1:-1.9,w:f,h:d?8.8:14,pitch:48},n.insets("right"));let v=[],R={"-1":0,0:0,1:0};x.forEach((A,I)=>{for(let D=0;D<A.count;D++){let P=A.mood(D),[N,B]=vl(D,_);v.push({key:`t${P}:${R[P]++}`,mood:P,x:M[I].x+N,y:.06+_,z:M[I].z+B,r:_})}}),n.crowd.arrange(v,{stagger:.9,spawn:(A,I)=>[I.x*.6+(Math.random()-.5)*2,7+Math.random()*9,I.z*.6]}),t.remove(l),l=x.map((A,I)=>{let D=(M[2].z-u[2]-M[1].z-u[1])*.74*n.visible().scale,P=t.make(`<b>${Mn(A.count)}</b><span>${A.name}</span>`,(d?I===1&&D<58:n.width<370)?"tag tiny":"tag");return n.anchor(P,M[I].x,0,M[I].z+M[I].r+.12),P}),t.show(l)}function g(){let d=Ml.models[a],x=d.confusion;Ut("[data-act=proofTab]",s).forEach(m=>m.setAttribute("aria-pressed",String(m.dataset.key===r))),Ut("[data-act=proofModel]",s).forEach(m=>m.setAttribute("aria-pressed",String(m.dataset.key===a)));let _=Math.round(d.negatives_auto_approved*(x.tn+x.fp)),u={right:[`Right ${Math.round(d.accuracy*10)} times in 10`,`
        <p>${Mn(ph)} Yelp reviews the model had never seen, half of them negative. Each character is one of them. It caught ${Mn(x.tn)} complaints and missed ${Mn(x.fp)}; it recognised ${Mn(x.tp)} happy reviews and raised ${Mn(x.fn)} false alarms.</p>
        <dl>
          <div><dt>All reviews judged correctly</dt><dd>${Et(d.accuracy,2)}</dd></div>
          <div><dt>Negative reviews found</dt><dd>${Et(d.negative_recall,2)}</dd></div>
          <div><dt>Positive reviews found</dt><dd>${Et(d.positive_recall,2)}</dd></div>
          <div><dt>Right when it says “negative”</dt><dd>${Et(d.negative_precision,2)}</dd></div>
          <div><dt>Macro F1</dt><dd>${Et(d.macro_f1,2)}</dd></div>
        </dl>
        <p class="small">${d.model}, decision threshold ${d.threshold.toFixed(2)}.</p>`],route:[`${Et(d.triage_share.auto)} can wait`,`
        <p>The rest goes to a person, because it is negative, because the model is not sure, or because the text is about something Revio does not cover.</p>
        <p class="note">${Ot("Negative",40)}<span><strong>${_} complaints slipped into the green tray.</strong> That is ${Et(d.negatives_auto_approved,2)} of all negative reviews, and nobody would be asked to read them. They are the red ones in the middle of it.</span></p>
        <p class="small">Real review streams are rarely half negative, so your shares will differ.</p>`],data:["What it learned from",`
        ${a==="candidate"?"":'<p class="small">These numbers belong to the model in use.</p>'}
        <dl>
          <div><dt>Dataset</dt><dd>Yelp Review Polarity</dd></div>
          <div><dt>Learned from</dt><dd>9,600 reviews</dd></div>
          <div><dt>Tuned on</dt><dd>2,400 reviews</dd></div>
          <div><dt>Tested on</dt><dd>${Mn(ph)} reviews</dd></div>
        </dl>
        <p>Three-star reviews are not in this dataset, so lukewarm opinions are unfamiliar to the model.</p>
        <p>It has not been tested on maintenance tickets, resident surveys or languages other than English. Sarcasm can fool it.</p>`],how:["It adds up words",`
        <ol class="steps">
          <li>The text is split into ${Mn(d.n_features)} known pieces: phrases of one to three words, and patterns of three to five letters.</li>
          <li>Every piece has a weight learned in training. The weights are added up.</li>
          <li>The sum becomes a probability that the review is positive.</li>
          <li>Below 40% a person reads it. From 40 to 60% the model is not sure, so a person reads it too.</li>
          <li>Above 60% it can wait, unless the topic is unfamiliar.</li>
        </ol>
        <button data-act="explain">The formula</button>`]}[r];Q("#proofTitle").textContent=u[0],Q("#proofText").innerHTML=u[1],h()}async function p(){let d=Q("#proofStatus");try{let x=await Qi("/revio/models"),_=x.active_default===a;d.textContent=x[`${a}_available`]?_?"The server is running this model now.":"The server keeps this model in reserve.":"The server cannot load this model at the moment."}catch{d.textContent="The server could not be asked which model is running."}}return Object.assign(e,{proofTab:d=>{r=d.dataset.key,g()},proofModel:d=>{a=d.dataset.key,g(),p()}}),{element:s,enter(){o=!0,i.show(),g(),p()},leave(){o=!1,i.show(!1),t.remove(l),l=[]},resize:h,click(){}}}function xf({stage:n,actions:e,changed:t}){let i=Q("#settings"),s=matchMedia("(prefers-color-scheme: dark)"),r=matchMedia("(prefers-reduced-motion: reduce)");function a(){let{theme:c,accent:h,workspaceName:g,calm:p}=Se.settings,d=c==="dark"||c==="system"&&s.matches;document.documentElement.dataset.theme=d?"dark":"light",document.documentElement.style.setProperty("--accent",Cl[h]),Q("#workspace").textContent=g,n.crowd.calm=p||r.matches||!!n.flat,document.documentElement.classList.toggle("calm",n.crowd.calm),Q("#soundButton").setAttribute("aria-pressed",String(Se.settings.sound)),Q("#soundButton").setAttribute("aria-label",Se.settings.sound?"Turn sound off":"Turn sound on"),Ut("[data-act=theme]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.key===c))),Ut("[data-act=accent]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.key===h))),Q("#calmBox").checked=p,n.onTheme?.()}let o=c=>{Object.assign(Se.settings,c),qh(),a()};async function l(){let c=Q("#healthLine");c.textContent="Asking the server…";let h=performance.now();try{let[g,p]=await Promise.all([Qi("/health"),Qi("/revio/models")]);c.textContent=`Working. ${g.active_model}, threshold ${p[`${p.active_default}_threshold`]}, answered in ${Math.round(performance.now()-h)} ms.`}catch{c.textContent="The scoring service could not be reached."}}Object.assign(e,{settings:()=>{Q("#nameBox").value=Se.settings.workspaceName,i.showModal(),l()},closeDialog:c=>c.closest("dialog").close(),explain:()=>Q("#explain").showModal(),health:l,theme:c=>{o({theme:c.dataset.key}),At.tap()},accent:c=>{o({accent:c.dataset.key}),At.tap()},sound:()=>{o({sound:!Se.settings.sound}),dh(Se.settings.sound),At.pop()},reset:async()=>{i.close(),await Jr("Remove all your reviews from this browser tab and show the examples again?","Remove them")&&($h(),t(),Tt("Your reviews were removed from this tab","good"))}}),Q("#nameBox").addEventListener("change",c=>o({workspaceName:c.target.value.trim()||jr.workspaceName})),Q("#calmBox").addEventListener("change",c=>o({calm:c.target.checked})),Ut("dialog").forEach(c=>c.addEventListener("click",h=>{let g=c.getBoundingClientRect();h.target===c&&(h.clientX<g.left||h.clientX>g.right||h.clientY<g.top||h.clientY>g.bottom)&&c.close()})),s.addEventListener("change",a),r.addEventListener("change",a),Se.settings.sound&&addEventListener("pointerdown",()=>dh(Se.settings.sound),{once:!0}),a()}var dv={landing:"home",playground:"weigh",detail:"weigh",import:"pour",results:"pour",inbox:"sort",insights:"stacks",models:"proof",settings:"home"};function uv(){let n=()=>{};return document.documentElement.classList.add("flat"),{flat:!0,wide:!0,width:innerWidth,height:innerHeight,time:0,shake:0,insets:()=>({}),crowd:{calm:!0,index:new Map,arrange:n,burst:n,kick:n,rename:n,setLook:n},scene:{add:n},updates:new Set,uniforms:dl(),pointer:{},gaze:{x:0,y:0},look:n,anchor:n,release:n,pick:()=>null,visible:()=>({left:-5,right:5,scale:100})}}function fv(){try{return new fl(Q("#stage"))}catch(n){return console.warn("3D is not available:",n),uv()}}function pv(n){let e=Q("#labels");return{make(t,i,s){let r=document.createElement(s?"button":"div");return r.className=`label ${i}`,r.innerHTML=t,s&&r.addEventListener("click",s),r},show(t){t.forEach(i=>{e.append(i),requestAnimationFrame(()=>i.classList.add("on"))})},hide(t){t.forEach(i=>{i.classList.remove("on"),i.remove()})},remove(t){t.forEach(i=>{n.release(i),i.remove()})}}}async function mv(){await Promise.all([document.fonts.load('84px "Bagel Fat One"'),document.fonts.load("700 48px Onest")]).catch(()=>{});let n=fv(),e={},t=pv(n),i={stage:n,actions:e,labels:t,go:h,changed:p};xf(i);let s={home:af(i),weigh:lf(i),pour:cf(i),sort:pf(i),stacks:mf(i),proof:gf(i)},r=null,a=[innerWidth/2,innerHeight];function o(y){let T=Q("#backdrop"),w=T.cloneNode();w.dataset.set=y,w.style.setProperty("--fx",`${a[0]}px`),w.style.setProperty("--fy",`${a[1]}px`),w.classList.toggle("flood",!!r&&!n.crowd.calm),T.after(w),T.removeAttribute("id"),setTimeout(()=>T.remove(),n.crowd.calm?0:900),document.body.dataset.place=y,l()}function l(){let y=getComputedStyle(Q("#backdrop")).backgroundColor;Q("meta[name=theme-color]").content=y,n.uniforms&&n.uniforms.uBackdrop.value.setStyle(y)}n.onTheme=l;function c(y,T){let w=s[y];r!==y&&(r&&(s[r].leave(),s[r].element.hidden=!0),o(y),w.element.hidden=!1,rn(w.element),Ut(".dock a").forEach(E=>{E.dataset.place===y?E.setAttribute("aria-current","page"):E.removeAttribute("aria-current")}),r=y,_(),At.whoosh()),Q("#demoNote").hidden=!Se.isDemo||!["sort","stacks"].includes(y),w.enter(T),scrollTo(0,0)}function h(y,T={}){let w=`#${y}${T.id?`/${T.id}`:""}`;location.hash===w?c(y,T):location.hash=w}function g(){let[y,T]=location.hash.slice(1).split("/");y=dv[y]||y,c(s[y]?y:"home",{id:Number(T)||void 0})}function p(){s.weigh.forget(),Q("#demoNote").hidden=!Se.isDemo||!["sort","stacks"].includes(r),s[r].refresh?.()}i.changed=p,document.addEventListener("pointerdown",y=>{a=[y.clientX,y.clientY]},{capture:!0,passive:!0}),document.addEventListener("click",y=>{let T=y.target.closest("[data-act]");T&&(T.tagName==="A"&&y.preventDefault(),At.tap(),e[T.dataset.act]?.(T))});let d=Q("#stage"),x=Q("#hint");function _(){x.classList.remove("on"),n.crowd&&(n.crowd.hovered=-1),d.style.cursor=""}d.addEventListener("pointermove",y=>{let T=s[r];if(!T.hint)return;let w=n.pick(y.clientX,y.clientY),E=w&&T.hint(w);if(!E){_();return}n.crowd.hovered=n.crowd.index.get(w),x.textContent=E,x.style.left=`${Math.min(Math.max(y.clientX,150),innerWidth-150)}px`,x.style.top=`${y.clientY}px`,x.classList.add("on"),d.style.cursor="pointer"}),d.addEventListener("pointerleave",_),d.addEventListener("click",y=>s[r].click(n.pick(y.clientX,y.clientY))),addEventListener("keydown",y=>{(y.metaKey||y.ctrlKey)&&y.key.toLowerCase()==="k"&&(y.preventDefault(),h("sort"),setTimeout(()=>s.sort.search(),60))}),addEventListener("hashchange",g);let u,m=()=>{clearTimeout(u),u=setTimeout(()=>s[r].resize(),120)};n.flat&&addEventListener("resize",()=>{n.width=innerWidth,n.height=innerHeight}),addEventListener("resize",m),n.crowd.onImpact=y=>At.bump(y),g(),document.documentElement.classList.add("ready")}mv();
