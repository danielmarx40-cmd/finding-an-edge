// Shared helpers, saved state and the lesson registry.
const $=(s,r=document)=>r.querySelector(s);
const el=(tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==='on')for(const[n,f]of Object.entries(v))e.addEventListener(n,f);else if(k==='html')e.innerHTML=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}e.append(...kids.flat().filter(k=>k!=null));return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const usd=n=>(n<0?'-$':'$')+Math.round(Math.abs(n)).toLocaleString('en-US');
const big=n=>n>=1e9?'$'+(n/1e9).toFixed(1)+'B':n>=1e6?'$'+(n/1e6).toFixed(1)+'M':n>=1e3?'$'+Math.round(n/1e3)+'k':usd(n);
const pct=(n,d=0)=>(n>0?'+':'')+n.toFixed(d)+'%';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length?s.length%2?s[m]:(s[m-1]+s[m])/2:NaN};

const REPO=''; // "owner/name" on GitHub. The publish step fills this in, which turns on "Report a mistake" links.
const LESSONS=[];
const LESSON=o=>LESSONS.push(o);
// Lessons quote exact figures, so they always see data up to COURSE_END. Tools see everything the monthly update has added.
const COURSE_END='2026-12-24';
let DATA=null,NOW=null,COURSE=null; // {prices, insiders, daily}; DATA is whichever of the two the current page uses

// This code is the public edition: an invented market, SEC filings and cited facts.
// A private copy may add its own licensed prices plus data/course.json, which replaces names and text. Neither is in the repository.
let EXTRA=null;
const REAL=()=>!DATA.prices.sample;                                  // true only in a private copy with real prices
const nm=t=>EXTRA?.names?.[t]||DATA.prices.px[t]?.n||t;              // name to show for a price series
const tk=t=>REAL()?t:nm(t);                                          // ticker, or the name when the company is invented
const say=(k,t)=>EXTRA?.say?.[k]??t;                                 // text inside a visual, unless the private copy replaces it
const yr=y=>REAL()?String(y):'Year '+(y-1999);                       // invented prices have numbered years, not calendar dates
const day=d=>REAL()?nice(d):`${yr(+d.slice(0,4))}, ${new Date(d+'T00:00Z').toLocaleDateString('en-US',{month:'short',timeZone:'UTC'})}`;
function useExtra(x){EXTRA=x;if(!x)return;for(const l of LESSONS)Object.assign(l,x.lessons?.[l.id]);Object.assign(DATA_NOTES,x.notes);for(const t of TRACKS)for(const p of t.plan)if(x.plan?.[p[0]])p[2]=x.plan[p[0]]}

// ---- weekly price series ----
const weekOf=d=>Math.floor((Date.parse(d+'T00:00Z')/864e5+3)/7);
const dateOf=w=>new Date((w*7+1)*864e5).toISOString().slice(0,10);
const nice=d=>new Date(d+'T00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
// kind 'a' = total return (dividends reinvested), 'c' = price only, adjusted for splits
function series(sym,from,to,kind='a'){const p=DATA.prices.px[sym],v=p[kind]||p.a,w0=Math.max(p.w0,weekOf(from)),w1=Math.min(p.w0+v.length-1,to?weekOf(to):1e9),out=[];for(let w=w0;w<=w1;w++)out.push([w,v[w-p.w0]]);return out}
const rebase=(s,base=100)=>s.map(([w,v])=>[w,v/s[0][1]*base]);
const maxDrop=s=>{let hi=0,dd=0;for(const[,v]of s){hi=Math.max(hi,v);dd=Math.min(dd,v/hi-1)}return dd*100};

const dataEnd=()=>DATA.prices.end||COURSE_END,endYear=()=>+dataEnd().slice(0,4),endMonth=()=>new Date(dataEnd()+'T00:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
function setData(prices,insiders,daily){
  NOW={prices,insiders,daily};const w=weekOf(COURSE_END),d=dayOf(COURSE_END),n=daily.cal.filter(x=>x<=d).length,px={},dx={};
  for(const[s,p]of Object.entries(prices.px)){const m=w-p.w0+1;px[s]={...p,a:p.a.slice(0,m),...(p.c?{c:p.c.slice(0,m)}:{})}}
  for(const[s,p]of Object.entries(daily.px))dx[s]={...p,k:1,kv:1,c:p.c.slice(0,n-p.i0),...(p.v?{v:p.v.slice(0,n-p.v0)}:{})};
  COURSE={prices:{...prices,end:COURSE_END,px},insiders,daily:{cal:daily.cal.slice(0,n),px:dx}};DATA=NOW;
}

// ---- daily prices ----
const isoDay=d=>new Date(d*864e5).toISOString().slice(0,10),dayOf=d=>Math.floor(Date.parse(d+'T00:00Z')/864e5);
const firstDay=d=>{const c=DATA.daily.cal,t=dayOf(d);let a=0,b=c.length;while(a<b){const m=a+b>>1;c[m]<t?a=m+1:b=m}return a};
// p.k turns stored prices into today's share price after later splits and dividends.
// [[day number, close]] ; daily symbols are the keys of DATA.daily.px
function daily(sym,from,to){const p=DATA.daily.px[sym],a=Math.max(p.i0,firstDay(from)),b=Math.min(p.i0+p.c.length,to?firstDay(to)+1:1e9),o=[];for(let i=a;i<b;i++)o.push([DATA.daily.cal[i],p.c[i-p.i0]*(p.k||1)]);return o}

// Only the owner of the claude.ai page can add or write lessons. On a public website nobody can, so new lessons arrive with the code.
let OWNER=false;
async function checkOwner(){try{OWNER=!!await(await window.claude?.use('user'))?.isOwner()}catch{OWNER=false}return OWNER}

// ---- saved state: browser first, then the private database when signed in ----
const KEY='findingEdge.v1';
const LISTS={topics:'topic',trades:'trade'}; // state list -> field name in the database
let STATE={done:{},topics:[],trades:[],weights:null,last:null,quiz:{},review:{},rounds:[],plays:[],resetAt:0}; // last: lesson and section you stopped at; quiz: answers in unfinished quizzes; review: when each question is next due; rounds: practice market results; plays: practice game scores
// Another tab or the installed app may have saved since this page loaded, so read again before relying on STATE.
const reload=()=>{try{STATE={...STATE,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}};
reload();
addEventListener('storage',e=>{if(e.key===KEY)reload()});addEventListener('pageshow',e=>{if(e.persisted)reload()});
let STORE=null;
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(STATE))}catch{}};
let writing=Promise.resolve();
const queue=f=>writing=writing.then(f).catch(()=>{});
function saveProgress(){saveLocal();if(STORE)queue(async()=>{const v=(await STORE.doc('progress').get()).data?.();if(v)mergeProgress(v);saveLocal();const{done,weights,last,quiz,review,rounds,plays,resetAt}=STATE;await STORE.doc('progress').set({done,weights,last,quiz,review,rounds,plays,resetAt})})}
// Combine progress from another device. The newest "Reset progress" wins over anything finished before it.
function mergeProgress(v){
  const theirs=v.resetAt||0,mine=STATE.resetAt||0;STATE.weights=STATE.weights||v.weights||null;if(theirs<mine)return;
  if(theirs>mine)Object.assign(STATE,{done:{},quiz:{},review:{},rounds:[],plays:[],last:null,resetAt:theirs});
  STATE.done={...STATE.done,...v.done};if((v.last?.at||0)>(STATE.last?.at||0))STATE.last=v.last;STATE.quiz={...v.quiz,...STATE.quiz};for(const k in STATE.done)delete STATE.quiz[k];mergePractice(v);
}
// For each review question the latest answer wins. Rounds and game scores are added together.
function mergePractice(v){for(const[k,r]of Object.entries(v.review||{}))if(!STATE.review[k]||r[2]>STATE.review[k][2])STATE.review[k]=r;for(const[k,max]of[['rounds',200],['plays',400]]){const key=r=>r.at+(r.g||''),seen=new Set(STATE[k].map(key));STATE[k]=[...STATE[k],...(v[k]||[]).filter(r=>!seen.has(key(r)))].sort((a,b)=>a.at-b.at).slice(-max)}}
const push=(list,t)=>STORE&&queue(async()=>{const sent=JSON.stringify({...t,synced:true});await STORE.doc(t.id).set({[LISTS[list]]:sent});t.synced=true;saveLocal()});
function saveItem(list,t){t.synced=false;const i=STATE[list].findIndex(x=>x.id===t.id);i<0?STATE[list].push(t):STATE[list][i]=t;saveLocal();push(list,t)}
function dropItem(list,id){STATE[list]=STATE[list].filter(t=>t.id!==id);delete STATE.done[id];saveProgress();if(STORE)queue(()=>STORE.doc(id).delete())}
const saveTopic=t=>saveItem('topics',t),dropTopic=id=>dropItem('topics',id);
async function connectStore(){
  try{
    const db=await window.claude?.use('db'),user=await window.claude?.use('user');if(!db||!user)return false;
    const id=await user.id();if(!id)return false;
    const c=db.collection('data/users/'+id),snap=await c.get();
    if(snap.metadata?.fromCache)return false;
    const seen={topics:[],trades:[]};
    snap.docs.forEach(d=>{const v=d.data();if(d.id==='progress')mergeProgress(v);
      else for(const[l,f]of Object.entries(LISTS))if(v[f])try{seen[l].push(JSON.parse(v[f]))}catch{}});
    STORE=c;
    for(const l in LISTS){const mine=STATE[l].filter(t=>!t.synced);STATE[l]=[...seen[l].filter(s=>!mine.some(t=>t.id===s.id)),...mine];mine.forEach(t=>push(l,t))}
    saveProgress();return true;
  }catch{return false}
}
