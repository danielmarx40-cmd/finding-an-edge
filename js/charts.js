// Small chart kit. Every chart gets hover readouts and a table view.
const COL=['var(--s1)','var(--s2)','var(--s3)','var(--s4)','var(--s5)'];
const stats=a=>el('div',{class:'stats'},a.map(([k,v,c])=>el('div',{},k,el('b',{class:c||null},v))));
const tone=n=>n>0?'gain':n<0?'loss':'';
function seg(opts,cur,on){const d=el('div',{class:'seg'});opts.forEach(([k,t])=>d.append(el('button',{'aria-pressed':String(k===cur),on:{click:e=>{[...d.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));on(k)}}},t)));return d}
let uid=0;
// specs: [{k,label,min,max,step,v,f}] -> {node, v}
function sliders(specs,on){const v={},node=el('div',{class:'ctl'});specs.forEach(s=>{v[s.k]=s.v;const out=el('b',{},s.f?s.f(s.v):String(s.v));node.append(el('label',{},out,s.label,el('input',{type:'range',id:'sl'+(++uid),min:s.min,max:s.max,step:s.step||1,value:s.v,on:{input:e=>{v[s.k]=+e.target.value;out.textContent=s.f?s.f(v[s.k]):v[s.k];on(v)}}})))});return{node,v}}
const legend=ss=>el('div',{class:'legend'},ss.map((s,i)=>el('span',{},el('i',{style:'background:'+(s.c||COL[i])}),s.n)));
const table=(head,rows)=>el('details',{class:'asTable'},el('summary',{},'Show as table'),el('div',{class:'scroll'},el('table',{},el('thead',{},el('tr',{},head.map(h=>el('th',{},h)))),el('tbody',{},rows.map(r=>el('tr',{},r.map(c=>el('td',{},c))))))));
const RO=new ResizeObserver(es=>es.forEach(e=>{const w=Math.round(e.contentRect.width);if(w&&w!==e.target._w){e.target._w=w;e.target._draw(w)}}));
function ticks(a,b,n){const s=(b-a)/n||1,p=10**Math.floor(Math.log10(s)),m=[1,2,2.5,5,10].find(k=>k*p>=s)*p,o=[];for(let x=Math.ceil(a/m)*m;x<=b+m*1e-6;x+=m)o.push(+x.toPrecision(12));return o}
// o.real: these are real dates and figures even in the public edition, whose own prices are invented.
// o: {series:[{n,pts:[[x,y]],c}], xf, yf, h, marks:[{x,y,t}], vlines:[{x,t}], hlines:[{y,t}], ymin, ymax, aria, dates}
// Nudge labels that would run past an edge back inside.
const fitText=(box,W)=>box.querySelectorAll('svg text').forEach(t=>{const b=t.getBBox(),d=b.x<0?-b.x:b.x+b.width>W?W-b.x-b.width:0;if(d)t.setAttribute('x',+t.getAttribute('x')+d)});
function lineChart(o){
  // o.dates: 'day' = x is a day number, false = plain numbers, otherwise x is a week number
  const toD=o.dates==='day'?isoDay:dateOf,ofD=o.dates==='day'?dayOf:weekOf;
  const box=el('div',{class:'chart'}),ss=o.series.filter(s=>s.pts.length),fake=o.dates!==false&&!o.real&&!REAL(),xf=o.xf||(o.dates===false?String:w=>(fake?day:nice)(toD(w))),yf=o.yf||String,leg=ss.length>1?legend(ss):null;
  const all=ss.flatMap(s=>s.pts),X0=Math.min(...all.map(p=>p[0])),X1=Math.max(...all.map(p=>p[0]));
  let lo=o.ymin??Math.min(...all.map(p=>p[1]),...(o.hlines||[]).map(h=>h.y)),hi=o.ymax??Math.max(...all.map(p=>p[1]),...(o.hlines||[]).map(h=>h.y));
  if(hi===lo){hi+=1;lo-=1}const pad=(hi-lo)*.06;if(o.ymin==null)lo=lo>=0?Math.max(0,lo-pad):lo-pad;if(o.ymax==null)hi+=pad;
  box._draw=W=>{
    const ends=W>620&&ss.length>1&&ss.length<5,cut=t=>t.length>22?t.slice(0,21)+'…':t,H=o.h||(W>620?360:290),L=Math.max(...ticks(lo,hi,5).map(t=>yf(t).length+(yf(t).match(/[M%]/g)||[]).length*.8))*7.6+12,R=ends?Math.max(...ss.map(s=>cut(s.n).length))*7.4+18:14,T=22,B=28,sx=x=>L+(x-X0)/(X1-X0||1)*(W-L-R),sy=y=>H-B-(y-lo)/(hi-lo)*(H-T-B);
    let g='';ticks(lo,hi,5).forEach(t=>g+=`<line x1="${L}" x2="${W-R}" y1="${sy(t)}" y2="${sy(t)}" stroke="var(--hair)"/><text x="${L-8}" y="${sy(t)+4}" text-anchor="end">${esc(yf(t))}</text>`);
    const n=Math.max(2,Math.floor(W/130));
    if(o.dates!==false){const y0=+toD(X0).slice(0,4),y1=+toD(X1).slice(0,4);if(y1-y0>=n-1){const st=Math.ceil((y1-y0)/n);for(let y=y0+1;y<=y1;y+=st){const x=sx(ofD(y+'-01-02'));if(x>L&&x<W-R-10)g+=`<text x="${x}" y="${H-8}" text-anchor="middle">${fake?yr(y):y}</text>`}}else for(let i=0;i<=n-1;i++){const w=X0+(X1-X0)*(i+.5)/n;g+=`<text x="${sx(w)}" y="${H-8}" text-anchor="middle">${fake?day(toD(Math.round(w))).replace('Year ','Y'):new Date(toD(Math.round(w))+'T00:00Z').toLocaleDateString('en-US',{month:'short',year:'2-digit',timeZone:'UTC'})}</text>`}}
    else ticks(X0,X1,n).forEach(t=>g+=`<text x="${sx(t)}" y="${H-8}" text-anchor="middle">${esc(xf(t))}</text>`);
    (o.hlines||[]).forEach(h=>g+=`<line x1="${L}" x2="${W-R}" y1="${sy(h.y)}" y2="${sy(h.y)}" stroke="var(--ink2)" stroke-dasharray="5 4"/><text class="k" x="${W-R}" y="${sy(h.y)-6}" text-anchor="end">${esc(h.t)}</text>`);
    (o.vlines||[]).forEach((v,i)=>{if(v.x<X0||v.x>X1)return;const x=sx(v.x),end=x>W*.6;g+=`<line x1="${x}" x2="${x}" y1="${T}" y2="${H-B}" stroke="var(--ink2)" stroke-dasharray="3 3"/><text class="k" x="${x+(end?-5:5)}" y="${T-7+(i%3)*16}" text-anchor="${end?'end':'start'}">${esc(v.t)}</text>`});
    if(leg)leg.hidden=ends;
    if(ss.length===1&&!o.noarea){const p=ss[0].pts,b=sy(clamp(0,lo,hi));g+=`<path d="${p.map((q,j)=>(j?'L':'M')+sx(q[0]).toFixed(1)+' '+sy(clamp(q[1],lo,hi)).toFixed(1)).join('')}L${sx(p.at(-1)[0])} ${b}L${sx(p[0][0])} ${b}Z" fill="${ss[0].c||COL[0]}" opacity=".12"/>`}
    if(ends){const E=ss.map((s,i)=>({s,i,y:sy(clamp(s.pts.at(-1)[1],lo,hi))})).sort((a,b)=>a.y-b.y);let last=-99;E.forEach(e=>{e.t=Math.max(e.y,last+17);last=e.t});const over=Math.max(0,last-(H-B));E.forEach(e=>g+=`<circle cx="${sx(e.s.pts.at(-1)[0])}" cy="${e.y}" r="4" fill="${e.s.c||COL[e.i]}"/><text class="k" x="${W-R+10}" y="${e.t-over+4}">${esc(cut(e.s.n))}</text>`)}
    ss.forEach((s,i)=>g+=`<path d="${s.pts.map((p,j)=>(j?'L':'M')+sx(p[0]).toFixed(1)+' '+sy(clamp(p[1],lo,hi)).toFixed(1)).join('')}" fill="none" stroke="${s.c||COL[i]}" stroke-width="${s.w||2}" stroke-linejoin="round"/>`);
    (o.marks||[]).forEach(m=>{const x=sx(m.x),end=x>W*.7;g+=`<circle cx="${x}" cy="${sy(m.y)}" r="6" fill="${m.c||'var(--ink)'}" stroke="var(--surface)" stroke-width="2"/>`+(m.t?`<text class="k" x="${x+(end?-11:11)}" y="${sy(m.y)-8}" text-anchor="${end?'end':'start'}">${esc(m.t)}</text>`:'')});
    box.querySelector('svg')?.remove();box.insertAdjacentHTML('afterbegin',`<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||ss.map(s=>s.n).join(' versus '))}">${g}<line class="x" y1="${T}" y2="${H-B}" stroke="var(--ink2)" visibility="hidden"/></svg>`);
    fitText(box,W);const svg=$('svg',box),hair=$('.x',svg);
    svg.onpointermove=e=>{const px=e.clientX-svg.getBoundingClientRect().left,x=X0+(px-L)/(W-L-R)*(X1-X0);if(x<X0-1||x>X1+(X1-X0)*.03)return svg.onpointerleave();
      const near=ss.map((s,i)=>({s,i,p:s.pts.reduce((a,b)=>Math.abs(b[0]-x)<Math.abs(a[0]-x)?b:a)})),cx=sx(near[0].p[0]);
      hair.setAttribute('x1',cx);hair.setAttribute('x2',cx);hair.setAttribute('visibility','visible');
      tip.replaceChildren(el('b',{},xf(near[0].p[0])),...near.map(q=>el('div',{},q.s.n+': '+yf(q.p[1]))));tip.hidden=false;tip.style.left=cx>W/2?'auto':cx+12+'px';tip.style.right=cx>W/2?W-cx+12+'px':'auto'};
    svg.onpointerdown=svg.onpointermove;svg.onpointercancel=()=>{hair.setAttribute('visibility','hidden');tip.hidden=true};svg.onpointerleave=e=>{if(e?.pointerType!=='touch')svg.onpointercancel()}; // a tap keeps the value on screen
  };
  const tip=el('div',{class:'tip',hidden:true});box.append(tip);RO.observe(box);
  const m=ss[0].pts,step=Math.max(1,Math.floor(m.length/10)),rows=m.filter((_,i)=>i%step===0||i===m.length-1).map(p=>[xf(p[0]),...ss.map(s=>{const q=s.pts.find(z=>z[0]===p[0]);return q?yf(q[1]):'–'})]);
  // Say when the data is from. Weekly points are named by month; the newest one by its exact date.
  const when=(x,end)=>o.dates==='day'?nice(isoDay(x)):end&&!o.real&&x>=weekOf(dataEnd())?nice(dataEnd()):new Date(dateOf(x)+'T00:00Z').toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
  const src=o.dates===false?null:el('p',{class:'src'},fake?'Invented prices, made for teaching. Not a real market.':`${when(X0)} to ${when(X1,true)}. ${o.real||say('source','Prices supplied by the owner of this copy.')}`);
  return el('div',{},leg,box,src,table([o.xname||'Date',...ss.map(s=>s.n)],rows));
}
// bars: [{l, v, c, note}] vertical bars, or a histogram
function barChart(o){
  const box=el('div',{class:'chart'}),B=o.bars,yf=o.yf||String,lo=Math.min(0,...B.map(b=>b.v)),hi=o.ymax??Math.max(0,...B.map(b=>b.v))*1.12;
  box._draw=W=>{const H=o.h||260,Bm=30,T=12,bw=W/B.length,sy=v=>H-Bm-(v-lo)/(hi-lo)*(H-Bm-T),every=Math.ceil(B.length*(Math.max(...B.map(b=>b.l.length))*7.5+8)/W);
    let g='';B.forEach((b,i)=>{const y=sy(Math.max(0,b.v)),h=Math.max(1,Math.abs(sy(b.v)-sy(0))),x=i*bw+Math.min(1,bw*.1),w=Math.min(bw-2,o.maxw||999),xx=x+(bw-2-w)/2;
      g+=`<rect data-i="${i}" x="${xx}" y="${y}" width="${w}" height="${h}" rx="${Math.min(4,w/3)}" fill="${b.c||'var(--s1)'}"/>`;if(o.labels)g+=`<text class="k" x="${i*bw+bw/2}" y="${b.v<0?y+h+14:y-5}" text-anchor="middle">${esc(yf(b.v))}</text>`;
      if(i%every===0)g+=`<text x="${i*bw+bw/2}" y="${H-8}" text-anchor="middle">${esc(b.l)}</text>`});
    g+=`<line x1="0" x2="${W}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--ink2)"/>`;
    (o.vlines||[]).forEach(v=>{const x=v.i*bw,end=x>W*.6;g+=`<line x1="${x}" x2="${x}" y1="0" y2="${H-Bm}" stroke="var(--ink)" stroke-width="2"/><text class="k" x="${x+(end?-6:6)}" y="13" text-anchor="${end?'end':'start'}">${esc(v.t)}</text>`});
    box.querySelector('svg')?.remove();box.insertAdjacentHTML('afterbegin',`<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria)}">${g}</svg>`);
    fitText(box,W);const svg=$('svg',box);svg.onpointermove=e=>{const px=e.clientX-svg.getBoundingClientRect().left,b=B[clamp(Math.floor(px/bw),0,B.length-1)];tip.textContent=(b.note||b.l)+': '+yf(b.v);tip.hidden=false;tip.style.left=px>W/2?'auto':px+12+'px';tip.style.right=px>W/2?W-px+12+'px':'auto'};svg.onpointerdown=svg.onpointermove;svg.onpointercancel=()=>tip.hidden=true;svg.onpointerleave=e=>{if(e.pointerType!=='touch')tip.hidden=true}};
  const tip=el('div',{class:'tip',hidden:true});box.append(tip);RO.observe(box);
  return el('div',{},box,table([o.xname||'Group',o.yname||'Value'],B.map(b=>[b.note||b.l,yf(b.v)])));
}
function histogram(vals,{from,to,step,yname='Count',mark,aria,unit='%'}){const bars=[];for(let x=from;x<to;x+=step){const last=x+step>=to,first=x===from;bars.push({l:(first?'≤':last?'≥':'')+(first?x+step:x),v:vals.filter(v=>(first||v>=x)&&(last||v<x+step)).length,c:mark!=null&&x>=mark?'var(--s1)':'var(--s2)',note:first?`Below ${x+step}${unit}`:last?`${x}${unit} or more`:`${x} to ${x+step}${unit}`})}return barChart({bars,aria,yname,xname:'Range'})}
// horizontal bars: [[label, value, text, color]]
const hbars=(rows,max)=>{const m=max||Math.max(...rows.map(r=>Math.abs(r[1])),1e-9);return el('div',{class:'hb'},rows.flatMap(r=>[el('span',{},r[0]),el('div',{},el('i',{style:`width:calc(${clamp(Math.abs(r[1])/m*100,0,100)}% * var(--hb));background:${r[3]||'var(--s1)'}`}),r[2]??String(r[1]))]))};
