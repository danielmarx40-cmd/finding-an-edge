// Scoring for the practice experiment only: it sorts a past group whose results are already known, to show how hard it is to
// pick well in advance. It is never applied to current filings. Each part runs from 0 to 1; the sliders set how much it counts.
const PARTS=[
 {k:'people',label:'Group buying',tip:'How many insiders bought',f:b=>clamp((b.n-1)/3,0,1)},
 {k:'role',label:'Seniority',tip:'CEO and CFO count most',f:b=>b.roles.some(r=>/C[EF]O/.test(r))?1:b.roles.includes('Officer')?.6:.4},
 {k:'size',label:'Dollar size',tip:'$25k is weak, $2.5M or more is full marks',f:b=>clamp(Math.log10(b.v/25e3)/2,0,1)},
 {k:'stake',label:'Stake increase',tip:'How much they added to what they already held',f:b=>clamp(b.g/100,0,1)},
];
const DEFAULT_WEIGHTS={people:25,role:25,size:25,stake:25};

// Your own rule: points added to (or taken from) the score, from -20 to 20.
// b has: b.n (number of insiders), b.v (total dollars), b.g (% added to holdings, 999 = first purchase or a huge jump),
// b.roles (list of 'CEO', 'CFO', 'Director', 'Officer'), b.pre (% price change over the 6 months before, sometimes missing).
function myRule(b){
  // Left empty on purpose. Add points here if you want to test an idea of your own.
  return 0;
}

function scoreBuy(b,w){
  const sum=PARTS.reduce((a,p)=>a+w[p.k],0)||1,parts=PARTS.map(p=>({label:p.label,pts:p.f(b)*w[p.k]/sum*100})),extra=clamp(Number(myRule(b))||0,-20,20);
  return{parts,extra,total:clamp(parts.reduce((a,p)=>a+p.pts,0)+extra,0,100)};
}
