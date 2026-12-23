/* Main Hall arena + boss greatsword */
{const gl=new T.GLTFLoader(),S_=2,cell=new Set(),key=(x,z)=>Math.round(x*2)+','+Math.round(z*2);let hall,last=new Map();
gl.load('assets/hall.glb?v=2',g=>{hall=g.scene;hall.scale.setScalar(S_);hall.updateMatrixWorld(true);
for(const o of scene.children)if((o.isMesh||o.isGroup||o.isPoints||o.isLineSegments)&&o!=P.rig.g&&!foes.some(e=>e.rig.g==o)&&o.frustumCulled!==false&&o!=ring)o.visible=false;
const v=V();hall.traverse(o=>{if(!o.isMesh)return;o.receiveShadow=true;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(v.y>.7&&v.y<2.2)cell.add(key(v.x,v.z))}});
scene.add(hall,new T.HemisphereLight(0xcfd8ff,0x3a2a1c,.7));for(const z of[-9,9]){const l=new T.PointLight(0xffc58a,1.2,30);l.position.set(0,9,z);scene.add(l)}
try{height=()=>0}catch(e){}});
const sword=new T.Group(),tip=new T.Object3D(),tl=new T.TextureLoader(),tex=n=>{const t=tl.load('assets/sword_'+n+'.jpg');t.flipY=false;return t};
gl.load('assets/sword.glb',g=>{const c=tex('col');c.encoding=T.sRGBEncoding;const m=new T.MeshStandardMaterial({map:c,normalMap:tex('nor'),metalnessMap:tex('met'),roughnessMap:tex('rou'),metalness:1});
g.scene.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=true}});g.scene.position.y=-.6;tip.position.y=-4.1;sword.add(g.scene,tip)});
const N=14,tp=new Float32Array(N*6),tg=new T.BufferGeometry(),ix=[];for(let i=0;i<N-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setIndex(ix);
const trail=new T.Mesh(tg,new T.MeshBasicMaterial({color:0xd8c8b8,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));trail.frustumCulled=false;scene.add(trail);
let hand;const prev=animDemon;animDemon=()=>{prev();if(!boss)return;
if(!hand){boss.rig.g.traverse(o=>{if(!hand&&o.isBone&&/RightHand$/.test(o.name))hand=o});if(!hand)return;hand.add(sword);sword.rotation.x=-Math.PI/2}
hand.updateWorldMatrix(true,false);const w=hand.getWorldScale(V()).x;sword.scale.setScalar(.6/w);sword.position.set(0,.14/w,.05/w);
sword.updateMatrixWorld(true);const atk=(boss.act=='light'||boss.act=='heavy')&&boss.t/boss.dur>.45&&boss.t/boss.dur<.8;
const a=sword.localToWorld(V(0,-1,0)),b=tip.getWorldPosition(V());tp.copyWithin(6,0,N*6-6);tp.set([a.x,a.y,a.z,b.x,b.y,b.z]);
if(!atk)for(let i=1;i<N;i++)tp.set(tp.subarray(0,6),i*6);trail.visible=atk;tg.attributes.position.needsUpdate=true};
const cam_=camClip;camClip=()=>{cam_();if(!hall)return;
for(const u of[P,...foes]){const p=u.p,r=Math.hypot(p.x,p.z);if(r>15){p.x*=15/r;p.z*=15/r}const q=last.get(u);if(q&&cell.has(key(p.x,p.z))&&!cell.has(key(q.x,q.z))){p.x=q.x;p.z=q.z}last.set(u,{x:p.x,z:p.z})}
const c=cam.position,r=Math.hypot(c.x,c.z);if(r>18){c.x*=18/r;c.z*=18/r}c.y=Math.min(c.y,10)};}
