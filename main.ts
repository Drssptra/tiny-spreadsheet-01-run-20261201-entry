import fs from'node:fs';
const D='#DIV/0!',V='#VALUE!',F='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!';
const E=c=>({e:c}),er=v=>v!==null&&typeof v==='object',id=(c,r)=>(r-1)*26+c;
const NR=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?%?$/;
let K,S,J,RL;
function tn(v,n){if(er(v))throw v;if(typeof v!=='string'){if(n===2)return v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);if(typeof v==='number')return n?v!==0:v;return n?!!v:+v;}if(n===2)return v;const t=n?v.toLowerCase():v.trim();if(n){if(t!=='true'&&t!=='false')throw E(V);return t==='true';}if(!NR.test(t))throw E(V);return t.endsWith('%')?+t.slice(0,-1)/100:+t;}
const ty=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function cm(a,b){if(typeof a==='boolean')return a-b;if(typeof a==='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;}
const nz=(x,y)=>x===null?(typeof y==='number'?0:typeof y==='string'?'':false):x;
function cp(a,b,o){if(er(a))throw a;if(er(b))throw b;a=nz(a,b);b=nz(b,a);const x=ty(a),y=ty(b),c=x!==y?x<y?-1:1:cm(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6};
const AR={IF:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,VLOOKUP:34,INDEX:23,MATCH:23};
function sk(){while(S[J]===' ')J++;}
function rr(){const m=/^\$?([A-Za-z])\$?([1-9]\d*)/.exec(S.slice(J));if(!m)return null;const x=J+m[0].length;if(/[A-Za-z]/.test(S[x]||''))return null;J=x;return[(m[1].charCodeAt(0)|32)-97,+m[2]];}
function pe(p){
sk();let l;const c=S[J],R=S.slice(J);const m=/^\d+(?:\.\d+)?/.exec(R);
if(m){J+=m[0].length;l=['n',+m[0]];}
else if(c==='"'){const w=/^"((?:""|[^"])*)"/.exec(R);J+=w[0].length;l=['s',w[1].replace(/""/g,'"')];}
else if(c==='('){J++;l=pe(0);sk();if(S[J]===')')J++;}
else if(c==='-'||c==='+'){J++;l=['u',c,pe(6)];}
else{
const g=rr();
if(g){l=['r',g[0],g[1]];RL.push(id(g[0],g[1]));sk();if(S[J]===':'){J++;sk();const u=rr();if(u){let a=g[0],b=g[1],c=u[0],d=u[1];if(a>c)[a,c]=[c,a];if(b>d)[b,d]=[d,b];l=['R',a,b,c,d];for(let r=b;r<=d;r++)for(let k=a;k<=c;k++)RL.push(id(k,r));}}}
else{
const w=/^[A-Za-z]+/.exec(R);if(!w)return['N'];
J+=w[0].length;const u=w[0].toUpperCase();
if(u==='TRUE'||u==='FALSE')l=['l',u==='TRUE'];
else{sk();if(S[J]==='('){J++;const a=[];sk();while(S[J]!==')'){a.push(pe(0));if(S[J]!==',')break;J++;sk();}if(S[J]===')')J++;l=['f',u,a];}else l=['N'];}
}
}
for(;;){sk();const t=S[J]+S[J+1],op=PR[t]?t:S[J],q=PR[op];if(q===undefined||q<=p)break;J+=op.length;l=op==='%'?['%',l]:['b',op,l,pe(q)];}
return l;
}
const rg=([t,a,b,...r])=>t==='r'?[a,b,a,b]:t==='R'?[a,b,...r]:null;
function lk(v,n,get,y){const t=ty(v);let b=-1;for(let i=0;i<n;i++){const c=get(i);if(c===null||er(c)||ty(c)-t)continue;const k=cm(c,v);if(!y){if(!k)return i;}else if(k*y<=0)b=i;else break;}return b;}
function it(a,s){const o=[];for(const g of a){const w=rg(g);if(w){for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++){const v=K(id(c,r));if(er(v)){if(s>1)continue;throw v;}o.push(v);}}else{try{let v=ev(g);if(er(v))throw v;if(s&&v!==null)v=tn(v);o.push(v);}catch(e){if(s>1)continue;throw e;}}}return s?o.filter(x=>typeof x==='number'):o;}
function ev(n){const[t,x,y,z]=n;switch(t){case'n':case's':case'l':return x;case'N':return E(N);case'r':{const v=K(id(x,y));if(er(v))throw v;return v;}case'R':throw E(V);case'%':return tn(ev(x))/100;case'u':{if(x==='+')return ev(y);return-tn(ev(y));}case'b':{const a=ev(y);if(x==='&')return tn(a,2)+tn(ev(z),2);if('=<>'.includes(x[0]))return cp(a,ev(z),x);const p=tn(a),q=tn(ev(z));if(x==='/'&&q===0)return E(D);if(x==='^'&&p===0&&q<=0)return q===0?E(U):E(D);const r={'+':p+q,'-':p-q,'*':p*q,'/':p/q,'^':Math.pow(p,q)}[x];return isFinite(r)?r:E(U);}default:return ec(x,y);}}
function ia(x){return Math.trunc(tn(ev(x)));}
function ec(f,a){
const r=AR[f];
if(r&&(a.length<(r/10|0)||a.length>r%10))return E(V);
switch(f){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{
const ns=it(a,1),s=ns.reduce((p,x)=>p+x,0);
if(f==='SUM')return isFinite(s)?s:E(U);
if(f==='AVERAGE')return ns.length?isFinite(s/ns.length)?s/ns.length:E(U):E(D);
return ns.length?Math[f==='MIN'?'min':'max'](...ns):0;
}
case'COUNT':{
return it(a,2).length;
}
case'IF':{
if(tn(ev(a[0]),1))return ev(a[1]);
return a.length===3?ev(a[2]):false;
}
case'CONCAT':{
return it(a).map(v=>tn(v,2)).join('');
}
case'LEFT':case'RIGHT':{
const s=tn(ev(a[0]),2);let m=1;if(a.length===2)m=ia(a[1]);
if(m<0)return E(V);
return f==='LEFT'?s.slice(0,m):m===0?'':s.slice(-m);
}
case'LEN':{
return tn(ev(a[0]),2).length;
}
case'DATE':{
const v=a.map(ia);
if(v[0]<1900||v[0]>9999)return E(U);
const s=Date.UTC(v[0],v[1]-1,v[2])/864e5+25569;
return s>=61&&s<=2958465?s:E(U);
}
case'YEAR':case'MONTH':case'DAY':{
const s=ia(a[0]);if(s<61||s>2958465)return E(U);
const d=new Date((s-25569)*864e5);
return f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}
case'VLOOKUP':{
const v=ev(a[0]);if(er(v))throw v;if(v===null)return E(A);
const g=rg(a[1]);if(!g)return E(V);
const ci=ia(a[2]);let ap=true;if(a.length===4)ap=tn(ev(a[3]),1);
if(ci<1)return E(V);if(ci>g[2]-g[0]+1)return E(F);
const row=lk(v,g[3]-g[1]+1,i=>K(id(g[0],g[1]+i)),ap);
return row<0?E(A):K(id(g[0]+ci-1,g[1]+row));
}
case'INDEX':{
const g=rg(a[0]);if(!g)return E(V);
const h=g[3]-g[1]+1,w=g[2]-g[0]+1;
let rn=ia(a[1]);let cn=1;if(a.length===3)cn=ia(a[2]);else if(h===1&&w>1){cn=rn;rn=1;}
if(rn<1||cn<1)return E(V);if(rn>h||cn>w)return E(F);
return K(id(g[0]+cn-1,g[1]+rn-1));
}
case'MATCH':{
const v=ev(a[0]);if(er(v))throw v;if(v===null)return E(A);
const g=rg(a[1]);if(!g)return E(V);let y=a.length===3?Math.sign(ia(a[2])):1;
const h=g[3]-g[1]+1,w=g[2]-g[0]+1;if(h>1&&w>1)return E(A);
const p=lk(v,h*w,i=>K(id(g[0]+i%w,g[1]+(i/w|0))),y);
return p<0?E(A):p+1;
}
default:return E(N);
}
}
function sw(text){
const vc=v=>({f:0,v}),cl={},od=[];
for(let line of text.split(/\r?\n/)){
const[f,ct='']=line.split('\t');
const c=(f.charCodeAt(0)|32)-97,r=+f.slice(1),j=id(c,r);
const q=ct[0]==='='?(S=ct.slice(1),J=0,RL=[],{f:1,a:pe(0),r:f,j,l:RL}):ct[0]==="'"?vc(ct.slice(1)):ct==='TRUE'?vc(true):ct==='FALSE'?vc(false):/^-?\d+(\.\d+)?$/.test(ct)?vc(+ct):vc(ct);
if(q.f)od.push(q);
cl[j]=q;
}
for(const q of od){const sn={},st=[...q.l];while(st.length){const x=st.pop();if(x===q.j){q.m=E(C);break;}if(sn[x])continue;sn[x]=1;const c=cl[x];if(c&&c.f)st.push(...c.l);}}
K=j=>{const c=cl[j]||{v:null};if(c.m!==undefined)return c.m;let v;try{v=!c.f?c.v:ev(c.a);}catch(e){v=e;}return c.m=v;};
const o=[];
for(const q of od){const v=K(q.j);o.push(q.r+'\t'+(v===null?'0':typeof v==='boolean'?(v?'TRUE':'FALSE'):v.e||JSON.stringify(v)));}
return o.length?o.join('\n')+'\n':'';
}
const e=process.env,I=e.MAKEFUN_INPUT_DIR,O=e.MAKEFUN_OUTPUT_DIR;
for(const q of fs.readdirSync(I).sort()){let t;try{t=fs.readFileSync(I+'/'+q+'/workbook.txt','utf8');}catch{continue;}fs.mkdirSync(O+'/'+q,{recursive:true});fs.writeFileSync(O+'/'+q+'/values.txt',sw(t));}
