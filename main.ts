import fs from'node:fs'
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output'
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const[VE,NA,NU,DV,RF,NE,CI]=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}))
const Z=v=>v&&v.e,mn=Math.min
const nn=v=>typeof v=='number',ss=v=>typeof v=='string',bb=v=>typeof v=='boolean'
let m
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const NT=/^\s*([+-]?(?:\d*\.?\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>nn(v)?v:v===null?0:Z(v)?v:bb(v)?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:VE
const S=v=>ss(v)?v:v===null?'':Z(v)?v:bb(v)?v?'TRUE':'FALSE':v.toPrecision(15)*1+''
const B=v=>bb(v)?v:Z(v)?v:v===null?false:nn(v)?v!==0:(v=v.toUpperCase(),v==='TRUE'?true:v==='FALSE'?false:VE)
const J=x=>isFinite(x)?x:NU
const W=v=>Z(v)?v:Math.trunc(v)
const C=(a,b)=>a===null?(nn(b)?0:ss(b)?'':false):a
const OR=(a,b)=>{a=C(a,b);b=C(b,a);if(typeof a!==typeof b)return(nn(a)?0:ss(a)?1:2)-(nn(b)?0:ss(b)?1:2);if(ss(a))return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:+(a>b);return a<b?-1:+(a>b)}
function P(s){let t=[],i=0;R.lastIndex=0;for(;R.lastIndex<s.length&&(m=R.exec(s));)t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);const k=v=>t[i]?.[0]===4&&t[i][1]===v,D=(n,o)=>()=>{let a=n();for(;t[i]?.[0]===4&&o.includes(t[i][1]);)a=[6,t[i++][1],a,n()];return a},p=()=>{let x=t[i++];if(!x[0])return[0,x[1]];if(x[0]===2){let q=x[1].split(':'),a=at(q[0]),b=at(q[1]||q[0]);return q[1]?[2,mn(a[0],b[0]),mn(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]]}if(x[0]===3){if(k('(')){i++;let a=[];for(;!k(')');){a.push(c());if(!k(','))break;i++}i++;return[5,x[1],a]}if(/^(TRUE|FALSE)$/.test(x[1]))return[0,x[1]==='TRUE'];return[3,x[1]]}let e=c();return i++,e},u=()=>k('-')|k('+')?[4,t[i++][1],u()]:p(),g=()=>{let a=u();for(;k('%');)i++,a=[4,'%',a];return a},w=D(g,'^'),r=D(w,'*/'),v=D(r,'+-'),j=D(v,'&'),c=D(j,'=<><=>=');return c()}
const NM=(n,s,q)=>{const k=n[0];k===1?s.push(n):k===2?q.push(n):k===6?(NM(n[2],s,q),NM(n[3],s,q)):k===4?NM(n[2],s,q):k===5&&n[2].forEach(a=>NM(a,s,q))}
function wb(text){const am=new Map();for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,t:ref};if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;am.set(r*32+c,x)}const fs=[...am.values()].filter(x=>x.a);for(const f of fs){const s=[],q=[];NM(f.a,s,q);const o=new Set();for(const n of s){const x=am.get(n[2]*32+n[1]);if(x?.a)o.add(x)}for(const n of q)for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);f.d=[...o]}const circ=new Set();let n=0;const st=[],on=new Set();const vs=v=>{v.i=v.l=n++;st.push(v);on.add(v);for(const w of v.d){if(w.i==null){vs(w);v.l=mn(v.l,w.l)}else if(on.has(w))v.l=mn(v.l,w.i)}if(v.l===v.i){const co=[];let w;do{w=st.pop();on.delete(w);co.push(w)}while(w!==v);if(co[1]||v.d.includes(v))for(const x of co)circ.add(x)}};for(const f of fs)if(f.i==null)vs(f)
const G=(c,r)=>{const x=am.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return CI;return x.v==null?x.v=E(x.a)??0:x.v}
const Q=n=>n[0]===2?[n[1],n[2],n[3],n[4]]:n[0]===1?[n[1],n[2],n[1],n[2]]:null
const V=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
const M=a=>{const o=[];for(const x of a){const q=Q(x);for(const v of q?V(q):[N(E(x))]){if(Z(v))return v;nn(v)&&o.push(v)}}return o}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||Z(x)||Z(v)||typeof x!==typeof v)continue;const o=OR(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const SM=x=>x.reduce((s,y)=>s+y,0)
const EX=(x,h)=>{let m=x[0]??0;for(const y of x)if(h?y>m:y<m)m=y;return m}
const X=(a,l)=>{const t=S(E(a[0]));if(Z(t))return t;const n=a[1]?W(N(E(a[1]))):1;return l?t.slice(0,n):n?t.slice(-n):''}
const PT=(a,k)=>{const x=N(E(a[0]));if(Z(x))return x;const d=new Date((Math.floor(x)-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const H=(o,a,b)=>{if(o==='&'){const s=S(a),t=S(b);return Z(s)?s:Z(t)?t:s+t}if('=<>'.includes(o[0])){if(Z(a))return a;if(Z(b))return b;const r=OR(a,b);return o==='='?r===0:o[0]==='<'?(o[1]?o[1]==='>'?r!==0:r<=0:r<0):o[1]?r>=0:r>0}const x=N(a),y=N(b);if(Z(x))return x;if(Z(y))return y;const v={'+':x+y,'-':x-y,'*':x*y,'/':y===0?DV:x/y}[o];if(v!==undefined)return Z(v)?v:J(v);if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NU:J(p)}
const U=n=>{const v=E(n[2]),x=N(v);return n[1]==='+'?v:Z(x)?x:n[1]==='%'?x/100:x===0?0:-x}
const A2=(a,f)=>{const x=M(a);return Z(x)?x:f(x)}
const FN={SUM:a=>A2(a,x=>J(SM(x))),AVERAGE:a=>A2(a,x=>x.length?J(SM(x)/x.length):DV),MIN:a=>A2(a,x=>EX(x,0)),MAX:a=>A2(a,x=>EX(x,1)),COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of V(q))nn(v)&&n++}else{const v=E(x);if(nn(v)||bb(v)||ss(v)&&!Z(N(v)))n++}}return n},IF:a=>{const c=B(E(a[0]));if(Z(c))return c;return c?E(a[1]):a[2]?E(a[2]):false},VLOOKUP:a=>{const v=E(a[0]);const q=Q(a[1]);const c=W(N(E(a[2])));const p=a[3]?B(E(a[3])):true;if(c>q[2]-q[0]+1)return RF;const k=L(v,V([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k)},INDEX:a=>{const q=Q(a[0]);let r=W(N(E(a[1])));if(Z(r))return r;let c=1;if(a[2]){c=W(N(E(a[2])))}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return G(q[0]+c-1,q[1]+r-1)},MATCH:a=>{const v=E(a[0]);const q=Q(a[1]);let t=1;if(a[2]){t=W(N(E(a[2])));t=Math.sign(t)}const k=L(v,V(q),t);return k<0?NA:k+1},CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?V(q):[E(x)]){const t=S(v);if(Z(t))return t;s+=t}}return s},LEFT:a=>X(a,1),RIGHT:a=>X(a,0),LEN:a=>{const t=S(E(a[0]));return Z(t)?t:t.length},DATE:a=>{const p=a.map(x=>E(x));const y=p[0],mo=p[1],d=p[2];if(y<1900||y>9999)return NU;const s=Math.round((Date.UTC(y,mo-1,d)-Date.UTC(1899,11,30))/864e5);return s},YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)}
const E=n=>{const k=n[0];return!k?n[1]:k===1?G(n[1],n[2]):k===3?NE:k===4?U(n):k===5?(FN[n[1]]||(()=>NE))(n[2]):H(n[1],E(n[2]),E(n[3]))}
const FV=v=>Z(v)?v.e:bb(v)?v?'TRUE':'FALSE':ss(v)?JSON.stringify(v):v===null?'0':''+v
return fs.map(x=>x.t+'\t'+FV(G(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))
