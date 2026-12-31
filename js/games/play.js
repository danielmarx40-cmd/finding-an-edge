// Shared base for the practice games in js/games/. Each game is one GAME({...}) call; the page, card, lesson links and offline copy follow from it.
// Everything in a game is invented unless it sets facts:true. Rules for a good one: the reader commits before seeing the answer,
// the score rewards the decision and not the luck, and many repeats show what one round cannot.
const GAMES=[];
// {id, name, card (one line for the tools page), sub (under the page title), icon (SVG path, 120 by 48), lessons:[lesson ids], page(main), facts}
const GAME=g=>{GAMES.push(g);TOOLS.push([g.id,g.name,g.card,g.icon])};

// Repeatable random numbers: the same seed always gives the same game, so tests can check them.
function rng(seed){let s=seed|0;const u=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  return{u,n:()=>Math.sqrt(-2*Math.log(1-u()))*Math.cos(2*Math.PI*u()),between:(a,b)=>a+(b-a)*u(),int:(a,b)=>a+Math.floor(u()*(b-a+1)),pick:a=>a[Math.floor(u()*a.length)],shuffle:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(u()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}}}
const newSeed=()=>Math.floor(Math.random()*2147483647);

// Fill a box. Empty values are skipped (the browser's own replaceChildren would print "null").
const put=(box,...k)=>box.replaceChildren(...k.flat(3).filter(x=>x!=null&&x!==false&&x!==''));
// The same, then move keyboard focus to the first heading, so a screen reader starts reading at the new step.
const showStep=(box,...k)=>{put(box,...k);const h=box.querySelector('h2,h3');if(h){h.tabIndex=-1;h.focus()}};
const button=(t,on,c='btn primary',a={})=>el('button',{class:c,...a,on:{click:on,keydown:e=>{if(e.repeat&&e.key==='Enter')e.preventDefault()}}},t); // a held Enter key presses once
const plural=(n,one,many=one+'s')=>`${n.toLocaleString('en-US')} ${n===1?one:many}`;

// Saved results: {at, g: game id, s: score from 0 to 100}. The newest 400 are kept.
const playsOf=id=>STATE.plays.filter(p=>p.g===id||id==='detective'&&p.g==='accounts'); // that game was briefly saved under a lesson's name
function savePlay(id,score){reload();STATE.plays=[...STATE.plays,{at:Date.now(),g:id,s:Math.round(clamp(score,0,100))}].slice(-400);saveProgress()}
// A section with the reader's record. Call .add(score) once when a round ends. note says what the score measures.
function gameRecord(id,note){
  const node=el('div'),draw=()=>{const P=playsOf(id);put(node,P.length?stats([['Rounds finished',P.length],['Latest score',P.at(-1).s+' of 100'],['Best score',Math.max(...P.map(p=>p.s))+' of 100'],...(P.length>2?[['Average',Math.round(P.reduce((a,p)=>a+p.s,0)/P.length)+' of 100']]:[])]):el('p',{},'Finish a round to start your record.'),el('p',{class:'note'},note))};
  draw();refreshRounds=draw;return{node:sec(el('h2',{},'Your record'),node),add:s=>{savePlay(id,s);draw()}}}
const lessonLinks=ids=>ids.map(id=>LESSONS.find(l=>l.id===id)).filter(Boolean).flatMap((l,i)=>[i?', ':'',el('a',{href:'#'+l.id},l.title)]);
const gamePage=g=>[g.name,g.sub,m=>{g.page(m);m.append(el('p',{class:'note'},g.facts?'The answers are real, and each shows its source or its working.':'The companies, prices and people in this game are invented.',' It is for practice and is not advice about your own money.'),el('p',{},'Read the idea behind it: ',lessonLinks(g.lessons),'.'))}];
