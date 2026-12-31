// Calculations shared by lessons and tools: indicators, backtests, option values.
const sma=(a,n)=>{let s=0;return a.map((x,i)=>{s+=x;if(i>=n)s-=a[i-n];return i>=n-1?s/n:null})};
const ema=(a,n)=>{const k=2/(n+1);let e=a[0];return a.map(x=>e=x*k+e*(1-k))};
const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/a.length)};
const rets=a=>a.slice(1).map((x,i)=>x/a[i]-1);
function rsi(a,n=14){let u=0,d=0;return a.map((x,i)=>{if(!i)return null;const c=x-a[i-1],g=Math.max(c,0),l=Math.max(-c,0);if(i<=n){u+=g/n;d+=l/n;if(i<n)return null}else{u=(u*(n-1)+g)/n;d=(d*(n-1)+l)/n}return d===0?100:100-100/(1+u/d)})}
const bands=(a,n=20,k=2)=>{const m=sma(a,n);return a.map((_,i)=>{if(m[i]==null)return null;const s=sd(a.slice(i-n+1,i+1));return[m[i]-k*s,m[i],m[i]+k*s]})};
const corr=(a,b)=>{const n=a.length,ma=a.reduce((x,y)=>x+y,0)/n,mb=b.reduce((x,y)=>x+y,0)/n;let c=0,x=0,y=0;for(let i=0;i<n;i++){c+=(a[i]-ma)*(b[i]-mb);x+=(a[i]-ma)**2;y+=(b[i]-mb)**2}return c/Math.sqrt(x*y)};
// Hold when want[i] is true, starting the NEXT day (a signal at today's close cannot earn today's move). cost is % per trade.
function backtest(px,want,cost=0){let v=1,pos=0,trades=0,days=0;const curve=[1];for(let i=1;i<px.length;i++){const w=want[i-1]?1:0;if(w!==pos){v*=1-cost/100;trades++;pos=w}if(pos){v*=px[i]/px[i-1];days++}curve.push(v)}return{curve,trades,exposure:days/(px.length-1)*100}}
const cagr=(end,days)=>(end**(365.25/days)-1)*100;
// bad: why these settings make no sense for the rule, or empty when they do.
const RULES={
 ma:{n:'Moving-average cross',bad:v=>v.fast>=v.slow?'The fast average must use fewer days than the slow one.':'',p:[['fast','Fast average (days)',5,100,5,50],['slow','Slow average (days)',20,300,10,200]],want:(c,v)=>{const f=sma(c,v.fast),s=sma(c,v.slow);return c.map((_,i)=>s[i]!=null&&f[i]>s[i])}},
 rsi:{n:'Buy oversold (RSI)',p:[['buy','Buy when RSI falls below',10,45,1,30],['sell','Sell when RSI rises above',50,90,1,60]],want:(c,v)=>{const r=rsi(c);let on=false;return r.map(x=>{if(x!=null){if(x<v.buy)on=true;else if(x>v.sell)on=false}return on})}},
 brk:{n:'Breakout',p:[['hi','Buy at a new high of (days)',20,250,5,100],['lo','Sell at a new low of (days)',10,150,5,50]],want:(c,v)=>{let on=false;return c.map((x,i)=>{if(i>=v.hi&&x>=Math.max(...c.slice(i-v.hi,i)))on=true;else if(i>=v.lo&&x<=Math.min(...c.slice(i-v.lo,i)))on=false;return on})}},
 mom:{n:'Momentum',p:[['look','Hold if up over the past (days)',20,300,10,250]],want:(c,v)=>c.map((x,i)=>i>=v.look&&x>c[i-v.look])}};
const cdf=z=>FN.norm(z);
function bs(S,K,T,r,vol,call=true){if(T<=0||vol<=0)return Math.max(0,call?S-K:K-S);const d=(Math.log(S/K)+(r+vol*vol/2)*T)/(vol*Math.sqrt(T)),e=d-vol*Math.sqrt(T);return call?S*cdf(d)-K*Math.exp(-r*T)*cdf(e):K*Math.exp(-r*T)*cdf(-e)-S*cdf(-d)}
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
