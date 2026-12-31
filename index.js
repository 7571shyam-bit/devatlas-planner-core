export const tracks = Object.freeze([
  {id:'dsa', title:'Data structures & algorithms', category:'Foundations', topic:'Arrays', progress:'Start with arrays and traversal', color:'mint', url:'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2'},
  {id:'cp', title:'Competitive programming', category:'Practice', topic:'Complexity & STL', progress:'Build contest fundamentals', color:'blue', url:'https://cses.fi/problemset/'},
  {id:'web', title:'Web development', category:'Development', topic:'HTML & CSS', progress:'Build your first accessible page', color:'sand', url:'https://developer.mozilla.org/en-US/curriculum/'},
  {id:'ml', title:'Machine learning', category:'Data & AI', topic:'Supervised learning', progress:'Understand training and evaluation', color:'lilac', url:'https://developers.google.com/machine-learning/crash-course'},
  {id:'system', title:'System design', category:'Engineering', topic:'Networking & storage', progress:'Learn the building blocks', color:'blue', url:'https://github.com/donnemartin/system-design-primer'},
  {id:'security', title:'Cybersecurity', category:'Engineering', topic:'HTTP & authentication', progress:'Learn safe web security', color:'sand', url:'https://portswigger.net/web-security'},
  {id:'cloud', title:'Cloud & DevOps', category:'Engineering', topic:'Containers & CI', progress:'Build operational basics', color:'mint', url:'https://kubernetes.io/docs/tutorials/kubernetes-basics/'},
  {id:'backend', title:'Backend development', category:'Development', topic:'HTTP & APIs', progress:'Build your first API', color:'lilac', url:'https://fullstackopen.com/en/'}
]);
export const durations = [15,30,45,60,90,120,180,240];
export function makePlan(trackId, minutes) {
  const track = tracks.find(t => t.id === trackId);
  if (!track || !Number.isInteger(minutes) || minutes < 0 || minutes > 240) throw new RangeError('Unknown track or daily minutes outside 0–240');
  if (!minutes) return [];
  if (minutes < 15) return [{id:trackId+'-review',kind:'Review',title:'Recall one idea from '+track.topic,minutes}];
  const learn = Math.max(5, Math.floor(minutes * 0.25));
  const review = minutes < 30 ? 0 : Math.max(5, Math.floor(minutes * 0.15));
  const practice = minutes - learn - review;
  return [
    {id:trackId+'-learn',kind:'Learn',title:'Continue: '+track.topic,minutes:learn},
    {id:trackId+'-practice',kind:'Practice',title:trackId==='dsa'?'Attempt a matrix traversal problem':'Apply one concept without a walkthrough',minutes:practice},
    ...(review ? [{id:trackId+'-review',kind:'Review',title:'Recall edge cases and record a reflection',minutes:review}] : [])
  ];
}
export function summarize(plan, completed) {
  const ids = new Set(Array.isArray(completed) ? completed : []);
  return { total:plan.length, done:plan.filter(t=>ids.has(t.id)).length, plannedMinutes:plan.reduce((n,t)=>n+t.minutes,0), completedMinutes:plan.filter(t=>ids.has(t.id)).reduce((n,t)=>n+t.minutes,0) };
}
export function reviewInterval(recall, previous=0) {
  if (!Number.isInteger(previous) || previous<0 || previous>365) throw new RangeError('Invalid prior interval');
  if (recall==='forgot') return 1;
  if (recall==='partial') return Math.min(7, Math.max(2, previous));
  if (recall==='independent') return Math.min(60, Math.max(3,previous*2));
  throw new RangeError('Invalid recall');
}
export function localDay(now=new Date()) {
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
export function defaultState(day) { return {day, trackId:'dsa', minutes:120, completed:[], reflection:''}; }
export function parseDemoState(raw, day) {
  const base=defaultState(day);
  try {
    const o=JSON.parse(raw);
    if (!o || typeof o!=='object') return base;
    const trackId=tracks.some(t=>t.id===o.trackId)?o.trackId:base.trackId;
    const minutes=durations.includes(o.minutes)?o.minutes:base.minutes;
    const allowed=new Set(makePlan(trackId,minutes).map(t=>t.id));
    return {day,trackId,minutes,completed:o.day===day&&Array.isArray(o.completed)?[...new Set(o.completed.filter(id=>allowed.has(id)))]:[],reflection:o.day===day&&typeof o.reflection==='string'?o.reflection.slice(0,1500):''};
  } catch { return base; }
}
