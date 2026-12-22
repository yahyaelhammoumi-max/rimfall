/* Mixamo hero, captured animations, original frost greatsword */
{const hero=new T.Group(),L={},W={},A={},sword=new T.Group();let mixer,hand,ph=0,last=0;
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.9,roughness:.28},o)),gold=M(0xc9973f),
add=(g,m,x=0,y=0,z=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.z=rz;o.castShadow=true;sword.add(o);return o};
const s=new T.Shape([[-.07,.16],[-.095,.9],[-.06,1.18],[0,1.4],[.06,1.18],[.095,.9],[.07,.16]].map(p=>new T.Vector2(...p)));
const blade=new T.ExtrudeGeometry(s,{depth:.012,bevelThickness:.008,bevelSize:.014,bevelSegments:1});blade.translate(0,0,-.006);
add(blade,M(0x9aa4ad,{metalness:.6,roughness:.18}));
for(const d of[-1,1]){add(new T.ConeGeometry(.04,.24,8),gold,d*.13,.17,0,-d*1.95);add(new T.ConeGeometry(.02,.13,6),gold,d*.07,.23,0,-d*.5)}
add(new T.OctahedronGeometry(.065),gold,0,.15);add(new T.CylinderGeometry(.027,.03,.28,10),M(0x20242c,{roughness:.6}),0,-.01);add(new T.OctahedronGeometry(.055),gold,0,-.18);
const zg=new T.BufferGeometry(),zp=new Float32Array(72);zg.setAttribute('position',new T.BufferAttribute(zp,3));
const zap=new T.LineSegments(zg,new T.LineBasicMaterial({color:0xbfefff,transparent:true,blending:T.AdditiveBlending}));zap.frustumCulled=false;
const arm1=arm;arm=(g,i)=>{if(i)return arm1(g,i);g.clear();g.add(sword.clone())};
const gl=new T.GLTFLoader(),load=n=>new Promise((ok,no)=>gl.load('assets/hero/'+n+'.glb?v=1',ok,undefined,no)),names=['run','slash','jump','kick','block'];
Promise.all(['body',...names].map(load)).then(([body,...clips])=>{const m=body.scene;hero.add(m);m.updateMatrixWorld(true);
const find=n=>{let r;m.traverse(o=>{if(!r&&o.isBone&&o.name.endsWith(n))r=o});return r},y=n=>find(n).getWorldPosition(V()).y;
const k=1.9/(y('HeadTop_End')-y('LeftToe_End'));m.scale.multiplyScalar(k);m.position.y=0;m.updateMatrixWorld(true);m.position.y=-y('LeftToe_End')+.02;
m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=!/sword/i.test(o.name);o.material.metalness=.15}});
mixer=new T.AnimationMixer(m);clips.forEach((g,i)=>{const c=g.animations[0];const B={},K=n=>n.replace(/^mixamorig\d*:?/,'');m.traverse(o=>{if(o.isBone)B[K(o.name)]=o.name});c.tracks=c.tracks.filter(t=>{const[b,q]=t.name.split('.');if(q!='quaternion'||!B[K(b)])return false;t.name=B[K(b)]+'.quaternion';return true});for(const t of c.tracks)if(t.name.endsWith('Hips.position')){const v=t.values;for(let j=0;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]}}
const a=mixer.clipAction(c);a.play();a.setEffectiveWeight(0);A[names[i]]=a;L[names[i]]=c.duration});
A.idle=mixer.clipAction(A.slash.getClip().clone());A.idle.play();L.idle=L.slash;
hand=new T.Group();find('RightHand').add(hand);hand.position.set(0,9,3);
m.updateMatrixWorld(true);const ws=find('RightHand').getWorldScale(V()).x;hand.scale.setScalar(.82/ws);hand.position.set(0,.09/ws,.03/ws);hand.rotation.x=Math.PI/2;
P.rig.g.add(hero);W0();}).catch(e=>console.error('Hero failed to load',e));
function W0(){W.idle=1;if(weapon==0)arm(P.rig.w,0)}
const prev=animHero;animHero=()=>{prev();if(!mixer)return;const t=performance.now()/1000,dt=Math.min(.05,t-last)*(state=='pause'||state=='map'?0:1);last=t;
heroG.visible=false;hero.visible=true;hero.scale.setScalar(1/P.rig.g.scale.x);hero.position.copy(heroG.position);hero.rotation.copy(heroG.rotation);
if(P.rig.w.parent!=hand)hand.add(P.rig.w);P.rig.w.position.set(0,0,0);P.rig.w.rotation.set(0,0,0);
const v=P.speed,k=P.act?Math.min(1,P.t/P.dur):0;let rel=v>.2?Math.atan2(P.vx,P.vz)-P.rig.g.rotation.y:0;rel=Math.atan2(Math.sin(rel),Math.cos(rel));let dir=1;if(Math.abs(rel)>1.75){rel-=Math.sign(rel)*Math.PI;dir=-1}
ph=(ph+dir*dt*v/2.2+1)%1;const m=Math.min(1,v/2.5),goal={idle:1-m,run:m},time={idle:(1+Math.sin(t*2))*.025,run:ph*L.run};
const swing=(n,a,hit,b)=>{for(const x in goal)goal[x]=0;goal[n]=1;time[n]=L[n]*(k<.5?a+(hit-a)*k*2:hit+(b-hit)*(k-.5)*2)};
if(P.act=='light')[()=>swing('slash',.15,.45,.75),()=>swing('kick',.1,.5,.85),()=>swing('jump',.15,.55,.8)][P.combo%3]();
if(P.act=='heavy')swing('jump',.05,.55,.9);if(P.act=='fin')swing('slash',.05,.45,.9);
if(P.act=='block')swing('block',0,0,0);if(P.act=='hurt')swing('block',.05,.4,.85);
if(P.act=='dodge')swing('run',0,.5,.9);if(jy>.05&&!P.act)swing('jump',.3,.45,.6);
if(!P.act&&m>0)hero.rotation.y=rel*m;
const f=1-Math.exp(-dt*(P.act?22:11));let sum=0;for(const n in A){W[n]=(W[n]||0)+((goal[n]||0)-(W[n]||0))*f;sum+=W[n]}
for(const n in A){if(n in time)A[n].time=Math.min(time[n],L[n]-.001);A[n].setEffectiveWeight(W[n]/(sum||1))}mixer.update(0);
if(0){if(zap.parent!=P.rig.w)P.rig.w.add(zap);for(let i=0;i<24;i+=2){const h=.2+Math.random()*1.1,x=(Math.random()-.5)*.2;zp.set([x,h,.02,x+(Math.random()-.5)*.14,h+Math.random()*.12,.02],i*3)}zg.attributes.position.needsUpdate=true}else if(zap.parent)zap.parent.remove(zap)};
}
