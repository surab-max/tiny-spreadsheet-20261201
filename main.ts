import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=c=>({c}),V=e('#VALUE!'),D=e('#DIV/0!'),R=e('#REF!'),A=e('#N/A'),U=e('#NUM!');
const q=v=>v&&v.c;
const fi=x=>isFinite(x)?x:U;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let RL;
function P(s){
try{
const t=[...s.matchAll(T)];let i=0;RL=[];
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{
const k=t[i++];
if(k[1])return['l',+k[1]];
if(k[2])return['l',k[2].slice(1,-1).replaceAll('""','"')];
if(k[3]){const z=k[3].replaceAll('$','').split(':'),a=at(z[0]),d=z[1]?at(z[1]):a,r={c1:Math.min(a[0],d[0]),r1:Math.min(a[1],d[1]),c2:Math.max(a[0],d[0]),r2:Math.max(a[1],d[1])};RL.push(r);return['g',r,z[1]===undefined]}
if(k[4]){const w=k[4].toUpperCase();
if(o('(')){i++;const a=[];while(!o(')')){a.push(x());if(o(','))i++;else break}if(!o(')'))throw 0;i++;return['f',w,a]}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w]}
if(k[5]=='('){const a=x();if(!o(')'))throw 0;i++;return a}
throw 0};
const u=()=>{let a=o('-')||o('+')?['n',t[i++][5],u()]:p();while(o('%')){i++;a=['p',a]}return a};
const x=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return x()}catch{RL=[];return['l',0]}}
function W(t){
const K=new Map();
for(const l of t.split('\n')){
if(!l)continue;
const j=l.indexOf('\t'),s=l.slice(j+1),f=l.slice(0,j),[c,r]=at(f),x=s[0]=='='?{a:P(s.slice(1)),q:RL}:{v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
K.set(r*32+c,{...x,c,r,f})}
const F=[...K.values()].filter(x=>x.a);
for(const f of F){const s=[];for(const z of f.q)for(const g of F)if(g.c>=z.c1&&g.c<=z.c2&&g.r>=z.r1&&g.r<=z.r2)s.push(g);f.d=s}
for(const f of F){const sn=[f];for(let i=0;i<sn.length;i++){const v=sn[i];for(const w of v.d){if(w===f){f.y=1;i=1e9;break}if(!sn.includes(w))sn.push(w)}}}
const g=(c,r)=>{const x=K.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return e('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:q(v)?v:typeof v=='boolean'?v?1:0:((m)=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:q(v)?v:v===null?false:typeof v=='number'?v!==0:({'TRUE':true,'FALSE':false}[v.toUpperCase()]??V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{
if(a===null)a=[0,'',false][rk(b)];
if(b===null)b=[0,'',false][rk(a)];
const ra=rk(a),rb=rk(b);
if(ra-rb)return ra<rb?-1:1;
if(ra===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
a=+a;b=+b;return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n[1]:null;
const al=z=>{const o=[];for(let r=z.r1;r<=z.r2;r++)for(let c=z.c1;c<=z.c2;c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const z=rc(n);for(const v of z?al(z):[N(ev(n))]){if(q(v))return v;if(v===+v)o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||q(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f};
const wn=a=>{const v=N(ev(a));return q(v)?v:Math.trunc(v)};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const G=(x,f)=>q(x)?x:f(x);
function sd(a,left){if(!cn(a,1,2))return V;const t=S(ev(a[0]));if(q(t))return t;const n=a[1]?wn(a[1]):1;if(q(n))return n;if(n<0)return V;return left?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return V;let n=N(ev(a[0]));if(q(n))return n;if((n=Math.floor(n))<61||n>2958465)return U;const d=new Date(-22091616e5+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>G(nm(a),x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>G(nm(a),x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>G(nm(a),x=>x.length?x.reduce((s,v)=>s<v?s:v):0),
MAX:a=>G(nm(a),x=>x.length?x.reduce((s,v)=>s>v?s:v):0),
COUNT:a=>{let n=0;for(const x of a){const z=rc(x);if(z){for(const v of al(z))if(v===+v)n++;continue}const v=ev(x);if(v===+v)n++;else if(typeof v=='boolean'||(typeof v=='string'&&!q(N(v))))n++}return n},
IF:a=>{if(!cn(a,2,3))return V;const c=B(ev(a[0]));if(q(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return V;const v=ev(a[0]);if(q(v))return v;if(v===null)return A;const z=rc(a[1]);if(!z)return V;const c=wn(a[2]);if(q(c))return c;const p=a[3]?B(ev(a[3])):true;if(q(p))return p;if(c<1)return V;if(c>z.c2-z.c1+1)return R;const k=lk(v,al({...z,c2:z.c1}),p?1:0);if(k<0)return A;return g(z.c1+c-1,z.r1+k)},
INDEX:a=>{if(!cn(a,2,3))return V;const z=rc(a[0]);if(!z)return V;let r=wn(a[1]),c=1;if(q(r))return r;if(a[2]){c=wn(a[2]);if(q(c))return c}else if(z.r1===z.r2&&z.c2>z.c1){c=r;r=1}if(r<1||c<1)return V;if(r>z.r2-z.r1+1||c>z.c2-z.c1+1)return R;return g(z.c1+c-1,z.r1+r-1)},
MATCH:a=>{if(!cn(a,2,3))return V;const v=ev(a[0]);if(q(v))return v;if(v===null)return A;const z=rc(a[1]);if(!z)return V;let t=1;if(a[2]){t=wn(a[2]);if(q(t))return t;t=Math.sign(t)}if(z.r1!==z.r2&&z.c1!==z.c2)return A;const k=lk(v,al(z),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const z=rc(x);for(const v of z?al(z):[ev(x)]){const t=S(v);if(q(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return V;const t=S(ev(a[0]));return q(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return V;const p=a.map(wn);for(const v of p)if(q(v))return v;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])+22091616e5)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const co={'=':r=>!r,'<>':r=>!!r,'<':r=>r<0,'>':r=>r>0,'<=':r=>r<=0,'>=':r=>r>=0};
function bi(o,a,b){
if(o=='&'){const s=S(a);if(q(s))return s;const t=S(b);return q(t)?t:s+t}
if(co[o]){if(q(a))return a;if(q(b))return b;return co[o](od(a,b))}
const x=N(a);if(q(x))return x;const y=N(b);if(q(y))return y;
if(o=='/')return y===0?D:fi(x/y);
if(o=='^'){if(x===0)return y===0?U:y<0?D:0;const p=Math.pow(x,y);return p!==p?U:fi(p)}
return fi({'+':x+y,'-':x-y,'*':x*y}[o])}
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='m')return e('#NAME?');
if(k=='g')return n[2]?g(n[1].c1,n[1].r1):V;
if(k=='n'){const v=ev(n[2]);return n[1]=='+'?v:(x=>q(x)?x:x&&-x)(N(v))}
if(k=='p'){const x=N(ev(n[1]));return q(x)?x:x/100}
if(k=='f')return FN[n[1]]?FN[n[1]](n[2]):e('#NAME?');
return bi(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>q(v)?v.c:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return F.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const id of rd(I)){
mk(O+'/'+id,{recursive:true});
wf(O+'/'+id+'/values.txt',W(rf(I+'/'+id+'/workbook.txt','utf8')))}
