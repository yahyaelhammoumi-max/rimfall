
/* full-body motion, combat feel, direct start, simple settings */
{const C=(v,a,b)=>Math.max(a,Math.min(b,v)),E=x=>{x=C(x,0,1);return x*x*(3-2*x)},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// pose: hipYaw,chestYaw,lean,drop,rArmX,rArmZ,rElbow,lArmX,lElbow,rFootZ,lFootZ
const ATK=[[[-.35,-.6,-.05,.06,-1.9,-.8,-1.4,-.6,-1,-.25,.2],[.35,.7,.3,.1,-1.3,.3,-.15,.3,-.8,-.15,.45]],
[[.35,.7,.05,.06,-1.6,.6,-1.2,-.5,-1,.3,-.15],[-.35,-.75,.2,.1,-1.4,-.9,-.1,.2,-.7,.4,-.25]],
[[-.3,-.45,-.2,.05,-3,-.2,-1.2,-1,-1,-.3,.15],[.2,.3,.55,.18,-.7,0,-.1,.4,-.5,-.2,.5]],
[[-.2,-.3,-.35,0,-3,.2,-.9,-3,-.9,-.3,.1],[.1,.2,.75,.28,-.6,.15,-.1,-.6,-.1,-.25,.55]]];
let cur=null,ph=0,pv=0,pf=0,lean=0,buf=null;
const a0=attack;attack=h=>{if(P.act&&P.act!='block'&&P.t<=P.dur*.65){buf={h,t:now};return}a0(h)};
animHero=()=>{const dt=C(now-pt,0,.05);pt=now;if(!inG){P.rig.g.children.forEach(c=>c.visible=false);P.rig.g.add(heroG);hand.add(P.rig.w);inG=true}
if(buf&&(!P.act||P.t>P.dur*.65)){const b=buf;buf=null;if(now-b.t<.45)a0(b.h)}
heroG.scale.setScalar(1.05/P.rig.g.scale.x);P.rig.w.position.set(0,0,0);P.rig.w.rotation.set(1.3,0,0);
const [hp,ch,hd,aR,fR,aL,fL,tR,sR,tL,sL]=bones,face=P.rig.g.rotation.y,v=P.speed,m=C(v/2,0,1),run=C((v-3)/4,0,1),k=P.act?C(P.t/P.dur,0,1):0;
let rel=v>.2?wrap(Math.atan2(P.vx,P.vz)-face):0,dir=1;if(Math.abs(rel)>1.75){rel=wrap(rel+Math.PI);dir=-1}
const f=1.1+v*.17,st=.62-.24*run,S=Math.min(.75,v*st/f);ph=(ph+dir*f*dt+1)%1;
if(dt){lean+=(C((v-pv)/dt*.014,-.2,.22)-lean)*(1-Math.exp(-dt*8));pv=v}
const turn=dt?C(wrap(face-pf)/dt,-6,6):0;pf=face;
const leg=o=>{const u=(ph+o)%1;if(u<st)return[(S/2-S*u/st)*m,0];const s=(u-st)/(1-st);return[(-S/2+S*E(s))*m,Math.sin(s*Math.PI)*(.09+.24*run)*m]};
let R_=leg(0),L=leg(.5);const sw=Math.cos(ph*6.283)*m,br=Math.sin(now*2),idle=1-m;
let q=[C(rel,-.9,.9)*m-sw*.12,-C(rel,-.9,.9)*m+sw*.22,.05*m+.2*run+lean+br*.015*idle,.02+.04*run-Math.cos(ph*12.566)*.035*m+.02*idle,
sw*(.45+.45*run),-.12,-.35-1.1*run,-sw*(.45+.45*run),-.35-1.1*run,-.08*idle,.12*idle];
const attacking=P.act=='light'||P.act=='heavy'||P.act=='fin';
if(attacking){const i=P.act=='light'?P.combo%3:3,[W,X]=ATK[i],base=[0,0,.08,.04,-.4,-.2,-.6,-.2,-.6,-.1,.12];
q=base.map((b,j)=>{const a=j>8?R_[0]:0;return k<.38?q[j]+(W[j]-q[j])*E(k/.38):k<.54?W[j]+(X[j]-W[j])*E((k-.38)/.16):k<.7?X[j]:X[j]+(q[j]-X[j])*E((k-.7)/.3)});
R_=[q[9],0];L=[q[10],k<.54?Math.sin(C((k-.25)/.29,0,1)*Math.PI)*.12:0];
if(k>.36&&k<.56&&!foes.some(e=>e.hp>0&&e.p.distanceTo(P.p)<1.8)){const s=(i==3?4.5:2.6)*dt;P.p.x+=Math.sin(face)*s;P.p.z+=Math.cos(face)*s}}
if(P.act=='block'){q[2]=.2;q[3]=.14;q[4]=q[7]=-1.2;q[6]=q[8]=-1.5;if(v<.2){R_=[-.22,0];L=[.25,0]}}
if(P.act=='hurt'){const h=Math.sin(k*3.14);q[2]=-.45*h;q[1]+=.35*h;q[3]=.14*h;q[4]=q[7]=.6*h;R_=[-.4*h,.08*h];L=[.1,0];if(k<.45){P.p.x-=Math.sin(face)*3*dt;P.p.z-=Math.cos(face)*3*dt}}
heroG.rotation.set(0,0,0);heroG.position.set(0,0,0);
if(P.act=='dodge'){const d=wrap((P.moveDir??face)-face),h=.6,s=Math.sin(k*3.14);
if(Math.abs(d)<.9){const a=E(k)*6.283;heroG.rotation.x=a;heroG.position.set(0,h*(1-Math.cos(a))-.3*s,-h*Math.sin(a));q[2]=.9*s;q[3]=.25*s;q[4]=q[7]=-1.3*s;q[6]=q[8]=-1.6*s;R_=[.2,.5*s];L=[.05,.45*s]}
else{heroG.rotation.z=-Math.sin(d)*.45*s;heroG.position.y=.18*s;q[2]=(Math.cos(d)<0?-.3:.2)*s;q[3]=.2*s;R_=[Math.cos(d)*.45*s,.25*s];L=[-Math.cos(d)*.3*s,.12*s]}}
if(jy>.05){R_=[.25,.35];L=[-.15,.18]}
let look=0,n=12;foes.forEach(e=>{const d=e.p.distanceTo(P.p);if(e.hp>0&&d<n){n=d;look=C(wrap(dirTo(P.p,e.p)-face),-1.2,1.2)}});
const H=.945-q[3],set=(o,x,y=0,z=0)=>o.rotation.set(x,y,z);
const ik=(t,s,[z,y])=>{const h=Math.max(.15,H-.02-y),a=.43,b=.5,d=C(Math.hypot(z,h),.2,.929),knee=Math.PI-Math.acos(C((a*a+b*b-d*d)/(2*a*b),-1,1));set(t,-Math.atan2(z,h)-Math.acos(C((a*a+d*d-b*b)/(2*a*d),-1,1)),-q[0]*.6);set(s,knee)};
set(hp,q[2]*.3,q[0],C(-turn*v*.008,-.14,.14)+Math.sin(ph*6.283)*.04*m);set(ch,q[2]*.7+br*.012,q[1]);set(hd,-q[2]*.6,C(look-q[0]-q[1],-.9,.9));
set(aR,q[4],0,q[5]);set(fR,q[6]);set(aL,q[7],0,.12);set(fL,q[8]);ik(tR,sR,R_);ik(tL,sL,L);
const t=1-Math.exp(-dt*(P.act?30:16));let y=H;
if(cur){bones.forEach((o,i)=>['x','y','z'].forEach(a=>o.rotation[a]=cur.r[i][a]+(o.rotation[a]-cur.r[i][a])*t));y=cur.y+(H-cur.y)*t}
hp.position.y=y;ch.position.y=J[1][1]-J[0][1];cur={y,r:bones.map(o=>({x:o.rotation.x,y:o.rotation.y,z:o.rotation.z}))};
if(P.hp<=0){heroG.rotation.x=-Math.min(1.55,P.t*2);heroG.position.y=.15}
foes.forEach(e=>{const g=e.rig.g;g.rotation.order='YXZ';g.rotation.x=e.act=='hurt'||e.act=='stun'?-.3*Math.sin(C(e.t/.4,0,1)*3.14):0;if(e.kb){e.p.addScaledVector(e.kb,dt);e.kb.multiplyScalar(Math.exp(-dt*9))}})};
// impact: knockback, hit-stop, ground debris
const d1=damage;damage=(e,n,heavy)=>{const h=e.hp;d1(e,n,heavy);if(e.hp>=h)return;const a=dirTo(P.p,e.p),s=(heavy?9:4)*(e===boss?.25:1);e.kb=V(Math.sin(a)*s,0,Math.cos(a)*s);stop=heavy?.11:.05;shake=Math.max(shake,heavy?.45:.14);
if(heavy){burst(V(e.p.x,.2,e.p.z),0x8d877a,30);sfx(55,.3,'sine')}};
// PLAY drops straight into the fight
const go0=$('go').onclick;$('go').textContent='Play';$('go').onclick=()=>{const first=state=='menu';go0();if(first){intro=0;$('sub').textContent='';yaw=cyaw=0;P.rig.g.rotation.y=0;cam.position.set(P.p.x,P.p.y+3,P.p.z-6)}};
// five settings only
const pn=$('panel'),box=document.createElement('div');
box.innerHTML='<p>Graphics <select id="s0"><option>Low<option>Medium<option>High<option>Ultra</select><p>Resolution <input id="s1" type="range" min=".5" max="1" step=".05"><p>Sound volume <input id="s2" type="range" min="0" max="1" step=".05"><p>Music volume <input id="s4" type="range" min="0" max="1" step=".05"><p>Sensitivity <input id="s3" type="range" min=".2" max="3" step=".1">';
[...pn.children].forEach(c=>c.style.display='none');pn.append(box);box.style.color='#eadfc8';ui.style.display='none';
const q=i=>box.querySelector('#s'+i),vk='vol';q(0).value=G.name;q(1).value=S.scale;q(2).value=S[vk]>1?S[vk]/100:S[vk];q(4).value=S.mus;q(4).oninput=e=>{S.mus=+e.target.value;apply()};q(3).value=S.msens;
const pct=S[vk]>1;q(0).onchange=e=>{const n=e.target.value;G={name:n,...PRE[n],dyn:G.dyn};setG()};
q(1).oninput=e=>{S.scale=+e.target.value;apply()};q(2).oninput=e=>{S[vk]=pct?e.target.value*100:+e.target.value;apply()};q(3).oninput=e=>{S.msens=+e.target.value;apply()};}
