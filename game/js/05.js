/* grounded visuals + Demon warlord boss */
{pa.material.visible=ba.material.visible=false;flakes.visible=false;glow.emissiveIntensity=0;
ring.material.blending=T.NormalBlending;ring.material.color.set(0x5a1a10);core.color.set(0xffd2b0);core.distance=.01;
if(comp)comp.passes.forEach(p=>{if(p.strength!==undefined)p.enabled=false});
const V_=new T.Group(),body=new T.Group(),A={},W={};let mix,spine,last=0,ph=0;
const gl=new T.GLTFLoader(),load=u=>new Promise((ok,no)=>gl.load(u,ok,undefined,no)),key=n=>n.replace(/^mixamorig\d*:?/,''),names=['slash','jump','kick','block'];
Promise.all(['villain/demon',...names.map(n=>'hero/'+n)].map(n=>load('assets/'+n+'.glb?v=1'))).then(([d,...clips])=>{
const m=d.scene,bones={};m.traverse(o=>{if(o.isBone)bones[key(o.name)]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.material.metalness=.2;o.material.roughness=.65;o.material.emissive.set(0)}});
mix=new T.AnimationMixer(m);
const own=d.animations.reduce((a,b)=>b.duration>a.duration?b:a);
const add=(n,c)=>{A[n]=mix.clipAction(c);A[n].play();A[n].setEffectiveWeight(0)};
for(const t of own.tracks)if(/Hips\.position$/.test(t.name))for(let j=0,v=t.values;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]}
add('run',own);
names.forEach((n,i)=>{const tr=[];for(const t of clips[i].animations[0].tracks){const[b,p]=t.name.split('.'),o=bones[key(b)];if(o&&p=='quaternion'){const c=t.clone();c.name=o.name+'.quaternion';tr.push(c)}}add(n,new T.AnimationClip(n,-1,tr))});
const c=A.slash.getClip().clone();c.name='idle';add('idle',c);
A.run.setEffectiveWeight(1);mix.update(0);m.updateMatrixWorld(true);
const y=n=>bones[n].getWorldPosition(V()).y,k=3.3/(y('HeadTop_End')-y('LeftToeBase'));m.scale.multiplyScalar(k);m.updateMatrixWorld(true);m.position.y-=y('LeftToeBase')-.08;
spine=bones.Spine1;body.add(m);V_.add(body);window.villainReady=true}).catch(e=>console.error('Villain failed to load',e));
const L=n=>A[n].getClip().duration;
/* anticipation: slow wind-up, short hold, fast strike, slow recovery */
const curve=(k,a,h,b)=>k<.45?a+(h-.08-a)*Math.sin(k/.45*1.5708):k<.58?h-.08:k<.7?h-.08+(k-.58)/.12*.2:h+.12+(b-h-.12)*(k-.7)/.3;
const prev=animDemon;animDemon=()=>{prev();if(!mix||!boss)return;const now=performance.now()/1000,dt=Math.min(.05,now-last)*(state=='play'?1:0);last=now;
const g=boss.rig.g;if(V_.parent!=g)g.add(V_);for(const c of g.children)c.visible=c==V_;V_.scale.setScalar(1/g.scale.x);
const act=boss.hp<=0?'dead':boss.act,k=Math.min(1,(boss.t||0)/(boss.dur||1)),move=act?0:Math.min(1,(boss.speed||0)/2);
ph=(ph+dt*(boss.speed||0)/4.5)%1;const goal={idle:1-move,run:move},time={idle:L('idle')*(.02+.015*Math.sin(now*1.6)),run:ph*L('run')};
const use=(n,f)=>{goal.idle=goal.run=0;goal[n]=1;time[n]=L(n)*f};
if(act=='light')boss.cd>1.4?use('slash',curve(k,.1,.45,.8)):use('kick',curve(k,.05,.5,.9));
if(act=='heavy')use('jump',curve(k,.05,.55,.95));if(act=='block')use('block',.4);
body.rotation.set(0,0,0);body.position.set(0,0,0);
if(act=='heavy'&&boss.fly&&k<.6)body.position.y=Math.sin(k/.6*3.14)*3;
if(act=='dodge'){use('run',k*.9);body.rotation.z=(boss.side||0)*.3*Math.sin(k*3.14)}
if(act=='stun'){use('block',.6);body.rotation.x=.25;body.rotation.z=Math.sin(now*5)*.05}
if(act=='dead'){use('block',.7);const d=Math.min(1,boss.t/1.6);body.rotation.x=-1.5*d*d;body.position.y=.35*d}
const f=1-Math.exp(-dt*12);let s=0;for(const n in A){W[n]=(W[n]||0)+((goal[n]||0)-(W[n]||0))*f;s+=W[n]}
for(const n in A){if(n in time)A[n].time=Math.min(time[n],L(n)-.001);A[n].setEffectiveWeight(W[n]/(s||1))}mix.update(0);
/* breathing and flinch */
if(act!='dead'){const hurt=boss.hp<(V_.hp??boss.hp)?1:V_.flinch*Math.exp(-dt*9)||0;V_.flinch=hurt;V_.hp=boss.hp;spine.rotation.x+=.035*Math.sin(now*1.9)-.3*hurt}};}
