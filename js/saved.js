// Saved progress: backup, restore, reset, and installing the site as an app.
const plainId=k=>/^[a-z][\w-]{0,79}$/i.test(k);
function cleanTrade(t){
  const s=(v,n)=>typeof v==='string'?v.slice(0,n):'',day=v=>/^\d{4}-\d\d-\d\d$/.test(v)&&!isNaN(Date.parse(v)),pos=v=>Number.isFinite(v)&&v>0;
  if(!t||!/^trade-\w{1,20}$/.test(t.id)||!s(t.sym,20)||!pos(t.price)||!pos(t.stop)||!day(t.date))return null;
  const o={id:t.id,sym:s(t.sym,20),side:t.side==='short'?'short':'long',sig:SIGNALS.includes(t.sig)?t.sig:SIGNALS.at(-1),date:t.date,price:t.price,stop:t.stop,conf:clamp(+t.conf||50,1,100),spy0:pos(t.spy0)?t.spy0:0,why:s(t.why,600),wrong:s(t.wrong,400)};
  if(pos(t.exit))Object.assign(o,{exit:t.exit,exitDate:day(t.exitDate)?t.exitDate:'',spy1:pos(t.spy1)?t.spy1:0,note:s(t.note,400)});return o}
// A saved lesson goes back through the same checks as a newly written one.
function cleanTopic(t){
  if(!t||!/^topic-[\w-]{1,79}$/.test(t.id)||typeof t.title!=='string'||!t.title.trim())return null;
  const o={id:t.id,title:t.title.slice(0,90),why:typeof t.why==='string'?t.why.slice(0,400):''};if(typeof t.plan==='string'&&plainId(t.plan))o.plan=t.plan;
  if(t.lesson)try{const L=t.lesson;o.lesson=checkLesson({...L,quiz:L.quiz.map(q=>({q:q.q,options:q.o,best:q.a,why:q.why})),sources:(L.sources||[]).map(([title,url])=>({title,url}))});o.searched=typeof t.searched==='boolean'?t.searched:null}catch{}
  return o}
const makeBackup=()=>JSON.stringify({app:'finding-an-edge',version:1,saved:new Date().toISOString(),done:STATE.done,topics:STATE.topics,trades:STATE.trades,weights:STATE.weights,last:STATE.last,quiz:STATE.quiz,review:STATE.review,rounds:STATE.rounds,plays:STATE.plays});
const cleanReview=o=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).slice(0,2000).filter(([k,r])=>/^[a-z][\w-]{0,79}~(\d|c)$/i.test(k)&&Array.isArray(r)&&r.length===3&&r.every(Number.isFinite)&&r[0]>=0&&r[0]<GAPS.length).map(([k,r])=>[k,[r[0]|0,Math.min(r[1]|0,todayNo()+GAPS.at(-1)),Math.min(r[2],Date.now())]]));
const cleanRounds=a=>(Array.isArray(a)?a.slice(-200):[]).filter(r=>r&&[r.at,r.r,r.h].every(Number.isFinite)&&(r.t==null||r.t>=0&&r.t<=100)).map(r=>({at:r.at,r:r.r,h:r.h,...(r.t==null?{}:{t:+r.t})}));
const cleanPlays=a=>(Array.isArray(a)?a:[]).slice(-400).filter(p=>p&&/^[a-z]{2,20}$/.test(p.g)&&Number.isFinite(p.at)&&Number.isFinite(p.s)&&p.s>=0&&p.s<=100).map(p=>({at:Math.min(p.at,Date.now()),g:p.g,s:Math.round(p.s)}));
// Adds a backup to what is already here. Nothing is removed; for the same trade, a closed one beats an open one.
function restoreBackup(text){
  let b;try{b=JSON.parse(text)}catch{throw Error('That is not a complete backup.')}
  if(b?.app!=='finding-an-edge'||b.version!==1)throw Error('That is not a backup from this course.');
  const arr=x=>Array.isArray(x)?x.slice(0,5000):[],topics=arr(b.topics).map(cleanTopic).filter(Boolean),trades=arr(b.trades).map(cleanTrade).filter(Boolean),marks=Object.keys(b.done||{}).filter(k=>plainId(k)&&b.done[k]===true);
  marks.forEach(k=>{STATE.done[k]=true;delete STATE.quiz[k]});
  for(const[k,a]of Object.entries(b.quiz||{}))if(plainId(k)&&!STATE.done[k]&&!STATE.quiz[k]&&Array.isArray(a)&&a.length<=4&&a.every(x=>typeof x==='boolean'))STATE.quiz[k]=a;
  const lost=topics.filter(t=>!t.lesson&&arr(b.topics).some(x=>x?.id===t.id&&x.lesson)).length;
  topics.forEach(t=>{const m=STATE.topics.find(x=>x.id===t.id);if(!m||t.lesson&&!m.lesson)saveItem('topics',t)});
  trades.forEach(t=>{const m=STATE.trades.find(x=>x.id===t.id);if(!m||t.exit>0&&!(m.exit>0))saveItem('trades',t)});
  if(!STATE.weights&&b.weights&&PARTS.every(p=>b.weights[p.k]>=0&&b.weights[p.k]<=50))STATE.weights=Object.fromEntries(PARTS.map(p=>[p.k,+b.weights[p.k]]));
  if(b.last&&plainId(b.last.id)&&b.last.at>(STATE.last?.at||0))STATE.last={id:b.last.id,sec:clamp(b.last.sec|0,0,20),at:Math.min(+b.last.at,Date.now())};
  const review=cleanReview(b.review),rounds=cleanRounds(b.rounds),plays=cleanPlays(b.plays);mergePractice({review,rounds,plays});saveProgress();
  return{lost,marks:marks.length,topics:topics.length,trades:trades.length,review:Object.keys(review).length,rounds:rounds.length+plays.length,skipped:arr(b.topics).length+arr(b.trades).length-topics.length-trades.length}}

const STANDALONE=!window.claude; // true on your own website, false inside claude.ai
let installEvent=null;
if(STANDALONE&&typeof navigator!=='undefined'){
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;if(location.hash==='#saved')route()});
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  navigator.storage?.persist?.().catch(()=>{}); // ask the browser not to clear saved progress when space runs low
}
// "Restored 2 finished lessons and 1 practice round." Names only what the backup held.
function restoredText(r){
  const n=(k,w)=>`${k} ${w}${k===1?'':'s'}`,L=[[r.marks,'finished lesson'],[r.topics,'topic'],[r.trades,'trade'],[r.review,'review question'],[r.rounds,'practice round']].filter(x=>x[0]).map(x=>n(...x));
  return(L.length?`Restored ${L.length>1?L.slice(0,-1).join(', ')+' and '+L.at(-1):L[0]}.`:'This backup has no saved progress in it, so nothing was added.')+(r.skipped?` ${n(r.skipped,'damaged item')} left out.`:'')+(r.lost?` ${n(r.lost,'lesson')} could not be read, so only the topic was kept. Do not delete the backup.`:'')}
function savedPage(main){
  // Each message sits beside the buttons it answers and is scrolled into view, because the page is longer than a phone screen.
  const line=()=>el('p',{class:'why inview',hidden:true,role:'status'}),saved=line(),restored=line(),tell=(p,t)=>{p.textContent=t;p.hidden=false;p.scrollIntoView?.({block:'nearest'})},say=t=>tell(saved,t);
  const counts=el('div'),count=()=>counts.replaceChildren(stats([['Lessons finished',Object.keys(STATE.done).length],...(OWNER||STATE.topics.length?[['Your topics',STATE.topics.length]]:[]),['Trades in your journal',STATE.trades.length],['Questions in review',Object.keys(STATE.review).length],['Practice rounds',STATE.rounds.length+STATE.plays.length]]));count();
  const read=t=>{try{const r=restoreBackup(t);meter();count();tell(restored,restoredText(r))}catch(e){tell(restored,e.message)}};
  const box=el('textarea',{id:'restore',rows:3,placeholder:'Paste a backup here'}),file=el('input',{type:'file',id:'restore-file',accept:'.json,application/json',on:{change:async()=>{const f=file.files[0];if(f)read(await f.text());file.value=''}}});
  const save=()=>{const a=el('a',{href:URL.createObjectURL(new Blob([makeBackup()],{type:'application/json'})),download:'finding-an-edge-backup.json'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1e4);say('Backup saved to your downloads.')};
  let sure=false;
  main.append(sec(el('h2',{},'What is saved'),counts,el('p',{class:'note'},STANDALONE?'This stays in this browser on this device. Clearing your browsing data deletes it, and Safari may clear it after a week without a visit unless you install the app. Save a backup now and then.':'This is kept in this browser and, when you are signed in, privately with this page on claude.ai.')),
   sec(el('h2',{},'Back up or move to another device'),el('p',{},'A backup holds your finished lessons, topics, trades, review and practice rounds. Restoring adds to what is here and removes nothing.'),el('div',{class:'row'},STANDALONE?el('button',{class:'btn primary',on:{click:save}},'Save a backup file'):null,el('button',{class:'btn',on:{click:async()=>{if(await copyText(makeBackup()))say('Backup copied. Paste it somewhere safe, or into this page on another device.');else{box.value=makeBackup();box.select();say('Copy the text in the box below.')}}}},'Copy backup as text')),saved,
    el('p',{style:'margin-top:18px'},el('label',{class:'fld',for:'restore-file'},'Restore from a file'),file),el('p',{},el('label',{class:'fld',for:'restore'},'Or paste a backup'),box),el('button',{class:'btn',on:{click:()=>read(box.value)}},'Restore pasted backup'),restored),
   STANDALONE?sec(el('h2',{},'Install as an app'),matchMedia('(display-mode: standalone)').matches?el('p',{},'You are using the installed app. It also works offline.'):el('div',{},installEvent?el('button',{class:'btn primary',on:{click:()=>{installEvent.prompt();installEvent=null}}},'Install'):null,el('ul',{},el('li',{},'iPhone or iPad: in Safari, tap Share, then Add to Home Screen.'),el('li',{},'Mac: in Safari, choose File, then Add to Dock. In Chrome, use the install icon in the address bar.'),el('li',{},'Android or Windows: in Chrome or Edge, open the menu and choose Install.')))):'',
   sec(el('h2',{},'Start over'),el('p',{},'This clears your finished lessons, review, practice rounds and your place in the course. Topics and trades stay.'),el('button',{class:'btn small',on:{click:e=>{if(!sure){sure=true;e.currentTarget.textContent='Really clear my progress?';return}reload();STATE.done={};STATE.quiz={};STATE.review={};STATE.rounds=[];STATE.plays=[];STATE.last=null;STATE.resetAt=Date.now();saveProgress();route()}}},'Reset progress')));
}
function aboutPage(main){
  const ins=DATA.insiders.recent.map(b=>b.d).sort(),li=(b,t)=>el('li',{},el('b',{},b+' '),t);
  const S=!!DATA.prices.sample,fake=invented(),span=`${nice(ins[0])} to ${nice(ins.at(-1))}`;
  main.append(...[sec(el('h2',{},'For education only'),el('p',{},'This course teaches how to think about investments. It is not investment advice, and nothing here is a recommendation to buy, sell or hold anything. It does not know your situation. Strategies shown here can lose money, and a good result in a test does not tell you what will happen next.'),el('p',{},'This is an independent project. It is not affiliated with, endorsed by or approved by the US Securities and Exchange Commission (SEC) or any company named here.')),
   sec(el('h2',{},'What is real and what is invented'),el('ul',{},...(S?[li('Prices:','invented. The charts show a made-up market with made-up companies, numbered in years, not calendar dates. It is built to behave like a market, so you can learn how things work without mistaking an example for a track record.'),
     li('Insider filings:',fake?'the explorer uses invented filings for practice. Real trades in the lessons are linked to the filing on SEC EDGAR.':`real, from the SEC\u2019s public data sets, filed ${span}. Each links to the filing.`),li('Interest rates:','the 10-year yield chart in the rates lesson is real, from the US Treasury.'),li('Facts in the text:','real. Most dated figures and events are linked at the end of the lesson. General statements without a link are common teaching points, so check them before you rely on them.')]
     :[li('Lessons:',`prices up to ${nice(COURSE_END)}. They do not change, so the numbers always match the text. Each lesson says what period its numbers cover.`),li('Tools:',`prices up to ${nice(dataEnd())} and insider purchases filed ${span}. Updated about once a month.`),say('about.src','')?li('Sources:',say('about.src','')):null].filter(Boolean)),li('Rules and tax limits:','as of the date given in the lesson. Check the official source before you rely on one.'))),
   sec(el('h2',{},'Reading insider filings fairly'),el('p',{},'A filing shows what someone reported. It does not show why, and it is not a sign of wrongdoing: insiders may legally buy and sell their own company\u2019s shares as long as they follow the rules and report it. Filings are sometimes late or corrected afterwards, and the explorer can lag behind. The filing on SEC EDGAR is always the version to trust.')),
   sec(el('h2',{},'Found a mistake?'),el('p',{},REPO?el('a',{href:`https://github.com/${REPO}/issues/new`,target:'_blank',rel:'noopener'},'Report it here'):'Tell the person who shared this page with you',', with the page and what looks wrong. If it concerns a real person or company, please include a link to the source.')),
   sec(el('h2',{},'Credits and licenses'),el('ul',{},li('Font:',[el('a',{href:'https://github.com/googlefonts/Libre-Franklin',target:'_blank',rel:'noopener'},'Libre Franklin'),' by The Libre Franklin Project Authors, under the ',el('a',{href:'fonts/OFL.txt',target:'_blank',rel:'noopener'},'SIL Open Font License 1.1'),'.']),
     li('Random numbers:','the repeatable generator is Mulberry32 by Tommy Ettinger, placed in the public domain (CC0).'),
     S?li('Public data:','insider filings come from the SEC and interest rates from the US Treasury. Neither has reviewed or approved this site.'):li('Prices and filings:','the sources named above allow private use only, so keep this copy to yourself. The public edition can be shared.'),
     li('Names:','S&P 500, Dow Jones, Nasdaq, VIX, Claude and other names belong to their owners. They are used here only to say what is being described.'),li('Everything else:','the lessons, charts, drawings, icons and code were made for this course.'))),
   sec(el('h2',{},'Privacy'),el('p',{},STANDALONE?'There are no accounts, ads or tracking here. Your progress, trades and notes stay in this browser and are never sent anywhere. The company that hosts the site can see ordinary visit details, such as your IP address. Questions for Claude are copied to your clipboard. They leave this page only if you paste them somewhere or press the button that opens the Claude desktop app.':'Your progress, trades and notes are saved in this browser and privately with this page on claude.ai. Questions you ask Claude use your own account.'))].filter(Boolean));
}
