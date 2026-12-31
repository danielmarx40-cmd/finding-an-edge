// The Tutorial button and its popups. Words live in the other files here: TOUR('page id',[steps]) and LESSON_TIPS.
// A step: {t: title, b: one or two short sentences, at: CSS selector inside <main> (or a function returning an element),
//          art: a name from ART, do: 'Drag the slider', on: 'input'}. "do" asks the reader to use the real control under
//          the highlight; the step is ticked when that event ("click" unless on says otherwise) happens inside it.
// Only ask for things that are safe to try: never something that ends a round, saves, or deletes. Never give away an answer.
const TOURS={};
const TOUR=(id,steps)=>{TOURS[id]=steps};
const LESSON_TIPS={}; // lesson id -> steps about that lesson's own visual. Their "at" is looked up inside the visual's section.

// Small moving pictures for the popups. Each is drawn on a 240 by 84 canvas and stands still if the reader prefers less motion.
const HAND='<path d="M0 0v-15a3.2 3.2 0 0 1 6.4 0V-5l9 2.6a4 4 0 0 1 2.9 4.4L17 12H3L-5 3.4A3 3 0 0 1-.6-.6Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>';
const hand=(c,x,y)=>`<g transform="translate(${x} ${y})"><g class="${c}">${HAND}</g></g>`;
const artBox=(x,y,w,h,c='')=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
const ART={
  slider:`<path class="g-line g-bend" d="M20 40C80 40 130 34 220 12"/><path class="g-rail" d="M20 62H220"/><g class="g-slide"><circle class="g-on" cx="70" cy="62" r="8"/>${hand('',68,80)}</g>`,
  tap:artBox(20,26,58,32,'g-box')+artBox(91,26,58,32,'g-box g-pick')+artBox(162,26,58,32,'g-box')+hand('g-press',122,62),
  type:artBox(30,24,180,36,'g-box')+'<path class="g-line g-write" d="M44 42H150" pathLength="1"/><path class="g-caret" d="M160 32V52"/>',
  chart:'<path class="g-line" d="M16 60L48 44L78 52L112 24L146 36L180 16L224 28"/><g class="g-scan"><path class="g-dash" d="M30 8V72"/><rect class="g-ink" x="36" y="8" width="40" height="17" rx="4"/></g>',
  bars:[[34,30],[74,46],[114,22],[154,56],[194,38]].map(([x,h],i)=>`<rect class="g-bar${i===3?' g-on':''}" x="${x-14}" y="${74-h}" width="28" height="${h}" rx="3" style="animation-delay:${i*.12}s"/>`).join('')+'<path class="g-rail" d="M12 75H228"/>',
  many:[-30,-20,-9,4,15,26].map((d,i)=>`<path class="g-faint g-draw" pathLength="1" style="animation-delay:${i*.15}s" d="M16 44C80 ${44+d*.2} 150 ${44+d*.6} 224 ${44+d}"/>`).join('')+'<path class="g-line g-draw" pathLength="1" d="M16 44C80 42 150 36 224 30"/>',
  score:'<path class="g-rail g-fat" d="M60 70A60 60 0 0 1 180 70"/><path class="g-line g-fat g-draw" pathLength="1" d="M60 70A60 60 0 0 1 162 28"/><path class="g-needle" d="M120 70L88 40"/><circle class="g-ink" cx="120" cy="70" r="5"/>',
  checks:[18,42,66].map((y,i)=>`<circle class="g-ring" cx="42" cy="${y}" r="8"/><path class="g-tick" style="animation-delay:${i*.45}s" d="M38 ${y}l3 4l6-8"/><path class="g-rail" d="M62 ${y}H${200-i*26}"/>`).join(''),
  swipe:'<g class="g-shift">'+[0,1,2,3,4].map(i=>artBox(24+i*52,14,44,22,'g-box')+artBox(24+i*52,42,44,22,'g-box')).join('')+'</g>'+hand('g-swipe',150,66),
  order:'<g class="g-up">'+artBox(50,48,140,24,'g-box g-pick')+'</g><g class="g-down">'+artBox(50,14,140,24,'g-box')+'</g>'+hand('g-press',182,74),
  choose:artBox(30,12,80,60,'g-box')+artBox(130,12,80,60,'g-box g-pick')+'<path class="g-rail" d="M42 28H98M42 42H86M42 56H92M142 28H198M142 42H186M142 56H192"/>'+hand('g-press',182,74),
  chat:'<path class="g-box" d="M20 12H130a5 5 0 0 1 5 5V34a5 5 0 0 1-5 5H36L24 48V39H20a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5Z"/><path class="g-rail" d="M28 25H112"/><g class="g-reply"><rect class="g-on" x="104" y="46" width="120" height="30" rx="5"/><path d="M116 57H208M116 66H180" stroke="var(--on)" stroke-width="3"/></g>',
  keep:artBox(82,14,76,54,'g-box')+'<path class="g-rail" d="M96 14V32H140V14"/><path class="g-tick" d="M106 50l10 10l20-22"/>',
  read:[16,31,46,61].map((y,i)=>`<path class="g-rail g-draw" pathLength="1" style="animation-delay:${i*.2}s" d="M44 ${y}H${196-(i%2)*40}"/>`).join('')+'<circle class="g-ring g-lens" cx="70" cy="31" r="16"/>',
  search:artBox(30,14,180,28,'g-box')+'<circle class="g-ring" cx="48" cy="27" r="6"/><path class="g-rail" d="M53 32L58 37"/><path class="g-line g-write" pathLength="1" d="M70 28H140"/><path class="g-rail" d="M44 56H190M44 70H150"/>'};
const artNode=n=>el('div',{class:'g-art',html:`<svg viewBox="0 0 240 84" aria-hidden="true">${ART[n]||ART.read}</svg>`});

// The steps for the page being shown: its own tour, or one put together for a lesson.
function lessonTour(id){
  const S=[...document.querySelectorAll('#main .page .sec')],of=t=>S.find(s=>s.querySelector('h2')?.textContent===t),vis=S[0],tips=(LESSON_TIPS[id]||[]).map(s=>({...s,root:()=>vis}));
  return[{t:'Start with the idea',b:'These lines hold the whole lesson in short. Everything below lets you test it.',at:'.idea',art:'read'},
   ...(tips.length?tips:[{t:'Work the visual',b:'Move or press what you see here and watch what changes.',at:()=>vis,art:'chart'}]),
   {t:'Make the call',b:'Decide before you look. The best answer and the reason appear once you choose, and it does not count toward your progress.',at:()=>of('Make the call'),art:'choose'},
   {t:'Where it breaks down',b:'Every idea here has limits. Read this box before you trust the idea with real money.',at:'.fail',art:'read'},
   {t:'Finish with the quick check',b:'Answer every question to mark the lesson as done. A wrong answer still counts, and you can try again.',at:()=>of('Quick check'),art:'checks'},
   ...(of('Try it yourself')?[{t:'Practice it',b:'These tools and games use the same idea with more freedom.',at:()=>of('Try it yourself'),art:'tap'}]:[]),
   {t:'Ask when something is unclear',b:'Type a question and it goes to your own Claude account with this lesson attached. The answer is not checked by this site.',at:()=>of('Ask Claude about this lesson'),art:'chat'},
   {t:'Move on',b:'Go to the next lesson here. The site remembers where you stopped.',at:'.nextrow',art:'swipe'}]}
const pageId=()=>{const h=location.hash.slice(1)||'home';return h==='add'&&!OWNER?'home':h};
const tourFor=id=>Object.hasOwn(TOURS,id)?TOURS[id]:$('#main .page')?(lessonById(id)?lessonTour(id):TOURS.idea):TOURS.home;

let endTour=null,tourClosed=-1e4;
function startTour(){
  if(performance.now()-tourClosed<500)return; // the second tap of a double tap on Finish
  endTour?.();let steps=tourFor(pageId());if(!steps?.length)return;
  let i=0,target=null,raf=0,last='',off=null;const done=new Set(),main=$('#main'),btn=$('#tutorial'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ring=el('div',{class:'g-spot','aria-hidden':'true'}),pop=el('div',{class:'g-pop',role:'dialog','aria-label':'Tutorial for this page'});
  const find=s=>{try{const root=s.root?.()||main,e=typeof s.at==='function'?s.at():s.at?root.querySelector(s.at):null;return e&&e.isConnected&&e.getClientRects().length?e:null}catch(e){console.error(e);return null}};
  // Leave out steps about things that are not on the page now, such as a button from an earlier part of a game.
  steps=steps.filter(s=>!s.at||find(s));if(!steps.length)return;
  const usable=e=>{const c=e.matches('button,input,select,textarea')?[e]:[...e.querySelectorAll('button,input,select,textarea')];return!c.length||c.some(x=>!x.disabled)};
  const headH=()=>$('.top').getBoundingClientRect().bottom,small=()=>innerWidth<760||innerHeight<520,side=()=>innerHeight<520&&innerWidth>=560;
  // Keep the popup next to the highlight on a wide screen, and at the top or bottom edge on a phone, above the keyboard.
  const loop=()=>{raf=requestAnimationFrame(loop);place()},place=()=>{const s=steps[i];if(!target?.isConnected||!target.getClientRects().length){const was=target;target=find(s);if(target!==was)watch()}
    const v=window.visualViewport,f=document.activeElement,z=v?.scale>1.05; // zoomed in: the smaller visible area is not a keyboard
    pop.classList.toggle('g-typing',!!v&&!z&&v.height<innerHeight-120&&!!f?.matches('input,textarea'));
    const r=target?.getBoundingClientRect(),vt=z?0:v?.offsetTop||0,vh=z?document.documentElement.clientHeight:v?.height||innerHeight,vw=document.documentElement.clientWidth,key=[r&&[r.top,r.left,r.width,r.height],vt,vh,vw,scrollY,pop.offsetHeight].join();if(key===last)return;last=key;
    const top=headH(),ph=pop.offsetHeight,pw=pop.offsetWidth;let px,py;
    if(side()){px=r&&r.left+r.right>vw+40?10:vw-pw-10;py=vt+vh-ph-10}
    else if(small()){px=(vw-pw)/2;const low=vt+vh-ph-10;py=r&&r.top>vt+vh/2&&r.bottom>low&&r.top-top>ph+20?top+10:low}
    else if(!r){px=(vw-pw)/2;py=vt+(vh-ph)/2}
    else if(r.right+pw+36<vw){px=r.right+20;py=r.top}else if(r.left-pw-36>0){px=r.left-pw-20;py=r.top}
    else{px=r.left+Math.min(24,r.width/2);py=r.bottom+18+ph<vt+vh?r.bottom+18:r.top-ph-18>top?r.top-ph-18:vt+vh-ph-18}
    px=clamp(px,10,Math.max(10,vw-pw-10));py=clamp(py,Math.min(top+8,vt+vh-ph-8),Math.max(8,vt+vh-ph-8));pop.style.transform=`translate(${Math.round(px)}px,${Math.round(py)}px)`;
    if(r){const p=6,a=Math.max(r.top-p,top+2),b=Math.min(r.bottom+p,innerHeight+40),l=Math.max(r.left-p,3),R=Math.min(r.right+p,vw-3);ring.style.cssText=`left:${l+scrollX}px;top:${a+scrollY}px;width:${Math.max(0,R-l)}px;height:${Math.max(0,b-a)}px`;ring.classList.toggle('none',b<=a)}
    else{ring.style.cssText=`top:${scrollY}px`;ring.classList.add('none')}};
  // Tick the step when the reader uses the real control. Listening on <main> keeps working when a game redraws itself.
  const watch=()=>{off?.();off=null;const s=steps[i];if(!s.do)return;const ev=s.on||'click',f=e=>{const t=find(s)||target;if(t&&(t.contains(e.target)||e.composedPath().includes(t)))tick()};main.addEventListener(ev,f,true);off=()=>main.removeEventListener(ev,f,true)};
  const tick=()=>{if(done.has(i))return;done.add(i);const d=pop.querySelector('.g-do');if(d){d.classList.add('ok');d.querySelector('span').textContent='Done: ';}};
  const show=n=>{i=n;const s=steps[i],end=i===steps.length-1;target=find(s);last='';
    const h=el('h2',{tabindex:-1},s.t),nav=(t,k,c)=>el('button',{class:'btn small '+c,on:{click:k}},t);
    pop.replaceChildren(artNode(s.art),el('div',{class:'g-body'},h,el('p',{},s.b),s.do&&target&&usable(target)?el('p',{class:'g-do'+(done.has(i)?' ok':''),'aria-live':'polite'},el('i',{'aria-hidden':'true'}),el('b',{},el('span',{},done.has(i)?'Done: ':'Try it: '),s.do)):null,
      el('div',{class:'g-nav'},el('span',{class:'note'},`${i+1} of ${steps.length}`),i?nav('Back',()=>show(i-1),''):null,nav(end?'Finish':'Next',()=>end?close():show(i+1),'primary'))),
      el('button',{class:'g-x','aria-label':'Close the tutorial',on:{click:()=>close()}},el('span',{'aria-hidden':'true'},'×')));
    if(target){const r=target.getBoundingClientRect(),top=headH(),room=side()?innerHeight-top:small()?innerHeight-top-pop.offsetHeight-30:innerHeight-top,y=r.height>room||small()?r.top-top-16:r.top-top-(room-r.height)/2;scrollBy({top:y,behavior:calm?'instant':'smooth'})}
    watch();h.focus({preventScroll:true});place()};
  const key=e=>{if(e.key==='Escape')close()},close=()=>{cancelAnimationFrame(raf);off?.();removeEventListener('keydown',key);removeEventListener('scroll',place);ring.remove();pop.remove();document.body.classList.remove('touring');endTour=null;tourClosed=performance.now();btn.focus({preventScroll:true})};
  endTour=close;addEventListener('keydown',key);addEventListener('scroll',place,{passive:true});document.body.classList.add('touring');document.body.append(ring,pop);show(0);loop()}
addEventListener('hashchange',()=>{endTour?.();tourClosed=-1e4});
