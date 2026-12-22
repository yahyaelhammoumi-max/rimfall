
const $=id=>document.getElementById(id),T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),R=Math.random;
const ren=new T.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.outputEncoding=T.sRGBEncoding;document.body.prepend(ren.domElement);
const scene=new T.Scene();scene.fog=new T.FogExp2(0x6f8597,.012);scene.background=new T.Color(0x6f8597);
const cam=new T.PerspectiveCamera(60,innerWidth/innerHeight,.1,600);
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)};
scene.add(new T.HemisphereLight(0xbdd6ee,0x39422f,.75));
const sun=new T.DirectionalLight(0xffc98a,1.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;
Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,far:120});scene.add(sun,sun.target);const rim=new T.DirectionalLight(0x9fc4ff,.45);scene.add(rim,rim.target);
function tex(base,rep){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);
for(let i=0;i<5000;i++){g.fillStyle=R()<.5?'#0002':'#fff2';g.fillRect(R()*256,R()*256,1+R()*5,1+R()*3)}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.encoding=T.sRGBEncoding;return t}
const mat=(color,o={})=>new T.MeshStandardMaterial(Object.assign({color,roughness:.85,flatShading:true},o));
const stone=mat(0x7d848a,{map:tex('#999',2),bumpMap:tex('#777',2),bumpScale:.12}),bark=mat(0x4a3527),leaf=mat(0x2f4a3a),steel=mat(0xc3ced6,{metalness:.8,roughness:.3}),leather=mat(0x5a3b2a),skin=mat(0xc99574,{flatShading:false}),fur=mat(0xb9b2a4),glow=mat(0x88dfff,{emissive:0x2aa8e0,emissiveIntensity:1.5});
function mesh(g,m,p,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||scene).add(o);return o}
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s),ball=(r,d=1)=>new T.IcosahedronGeometry(r,d);
// world
const height=(x,z)=>{const r=Math.hypot(x,z),m=Math.max(0,r-160);return Math.sin(x*.11)*Math.cos(z*.09)*.7+Math.max(0,Math.sin(x*.045)*Math.sin(z*.05))*5*Math.min(1,Math.max(0,(r-45)/20))-3.5*Math.exp(-((x-48-10*Math.sin(z*.05))**2)/20)+m*m*.025*(1+.35*Math.sin(x*.2+z*.13))-4*Math.exp(-((x+24)**2+(z-12)**2)/90)};
const tg=new T.PlaneGeometry(520,520,260,260);tg.rotateX(-Math.PI/2);const tp=tg.attributes.position,col=[];
for(let i=0;i<tp.count;i++){const y=height(tp.getX(i),tp.getZ(i));tp.setY(i,y);const c=new T.Color(y>16||Math.sin(tp.getX(i)*.17)+Math.cos(tp.getZ(i)*.13)+R()*.6>.1?0xdde6ee:y>5?0x565d63:0x5d5b4c);c.offsetHSL(0,0,(R()-.5)*.05);col.push(c.r,c.g,c.b)}
tg.setAttribute('color',new T.Float32BufferAttribute(col,3));tg.computeVertexNormals();
mesh(tg,mat(0xffffff,{vertexColors:true,map:tex('#ddd',60),bumpMap:tex('#888',60),bumpScale:.25,roughness:.75,flatShading:false})).castShadow=false;
const water=mesh(new T.PlaneGeometry(400,400),mat(0x2f6478,{metalness:.7,roughness:.12,transparent:true,opacity:.82,flatShading:false}),null,0,-1.3,0);water.rotation.x=-Math.PI/2;
const SITES=[['Hearth Ring',0,0],['Drowned Village',92,30],['Sun Temple',-20,-105],['Reaver Camp',-100,30],['Northern Shore',30,110]];
const treeAt=[];function scatter(g,m,n,min,max,lift,s0){const im=new T.InstancedMesh(g,m,n),d=new T.Object3D();let i=0;
while(i<n){const a=R()*6.283,r=min+R()*(max-min),x=Math.cos(a)*r,z=Math.sin(a)*r;if(height(x,z)<-1||SITES.some(q=>Math.hypot(x-q[1],z-q[2])<18))continue;const s=s0*(.6+R());d.position.set(x,height(x,z)+lift*s,z);d.scale.setScalar(s);d.rotation.y=R()*6;d.updateMatrix();if(m==bark&&n>500)treeAt.push([x,z,.4*s]);im.setMatrixAt(i++,d.matrix)}
im.castShadow=m!=tuft;im.receiveShadow=true;im.frustumCulled=false;scene.add(im);return im}
const seed=()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647};
const tuft=mat(0x76855a),trunkN=1100,sr=Math.random;
for(const[g,m,l]of[[cyl(.25,.4,3,7),bark,1.5],[new T.ConeGeometry(1.9,3.6,8),leaf,3.8],[new T.ConeGeometry(1.4,3,8),leaf,5.4]]){Math.random=seed();scatter(g,m,trunkN,34,165,l,1)}Math.random=sr;
scatter(new T.DodecahedronGeometry(1),stone,600,10,160,.2,.8);const grass=scatter(new T.ConeGeometry(.12,.7,4),tuft,14000,3,150,.25,1);
const solids=[...treeAt];
for(let i=0;i<14;i++){const a=i/14*6.283,x=Math.cos(a)*24,z=Math.sin(a)*24,h=i%3?7:3,y=height(x,z);if(i==3)continue;
mesh(cyl(.9,1.1,h,9),stone,null,x,y+h/2,z);mesh(box(2.6,.6,2.6),stone,null,x,y+h,z);solids.push([x,z,1.3]);
if(i%3==1){const f=mesh(ball(.3),mat(0xffa040,{emissive:0xff6a10,emissiveIntensity:2}),null,x*.92,y+2.4,z*.92);const l=new T.PointLight(0xff7a30,1.4,14);l.position.copy(f.position);scene.add(l)}}
const pots=[];for(let i=0;i<10;i++){const x=(R()-.5)*32,z=(R()-.5)*32;pots.push(mesh(cyl(.35,.5,1,8),mat(0x8a5a3c),null,x,height(x,z)+.5,z))}
const shards=[[-24,26],[38,-8],[-6,-40],[20,34],[-38,-14]].map(([x,z])=>mesh(new T.OctahedronGeometry(.5),glow,null,x,height(x,z)+1.2,z));
const snow=new T.BufferGeometry(),sp=[];for(let i=0;i<1800;i++)sp.push((R()-.5)*80,R()*25,(R()-.5)*80);snow.setAttribute('position',new T.Float32BufferAttribute(sp,3));
const flakes=new T.Points(snow,new T.PointsMaterial({color:0xffffff,size:.08,transparent:true,opacity:.8}));scene.add(flakes);
const at0=0,at=(g,m,x,z,y)=>mesh(g,m,null,x,height(x,z)+y,z);
const fire=(x,z)=>{at(ball(.35),mat(0xffa040,{emissive:0xff6a10,emissiveIntensity:2}),x,z,1.2);const l=new T.PointLight(0xff7a30,1.5,18);l.position.set(x,height(x,z)+2,z);scene.add(l)};
for(let i=0;i<7;i++){const x=92+Math.cos(i*.9)*13,z=30+Math.sin(i*.9)*13;at(box(5,3.2,4),bark,x,z,1.6);at(new T.ConeGeometry(4.2,2.6,4),leather,x,z,4.5).rotation.y=.785;solids.push([x,z,3])}
for(let i=0;i<4;i++)at(box(26-i*5,1,18-i*3),stone,-20,-122,i);
for(let i=0;i<12;i++){const x=-32+(i%2)*24,z=-118+(i>>1)*6;at(cyl(.8,1,8,10),stone,x,z,4);solids.push([x,z,1.1])}
for(let i=0;i<6;i++){const x=-100+Math.cos(i)*11,z=30+Math.sin(i)*11;at(new T.ConeGeometry(2.6,3.4,6),fur,x,z,1.7);solids.push([x,z,2])}
fire(92,30);fire(-100,30);fire(30,106);
const braz=[-28,-20,-12].map(x=>{solids.push([x,-106,.6]);return at(cyl(.6,.3,1.2,8),steel,x,-106,.6)});let lit=0;const order=[1,0,2];
const chests=SITES.slice(1).map((q,i)=>{const c=at(box(1.4,.9,.9),mat(0x7a5a22,{metalness:.5}),q[1]+4,q[2]+4,.45);c.i=i;return c});
const sky=new T.Mesh(new T.SphereGeometry(550,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color(0x2c4a70)},low:{value:new T.Color(0x8aa3bd)},sd:{value:V(1,.4,.5).normalize()}},
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 top,low,sd;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float y=max(d.y,0.);vec3 c=mix(low,top,pow(y,.5));vec2 p=d.xz/(y+.15)*2.;float k=smoothstep(.45,.85,n(p)*.6+n(p*3.)*.3+n(p*9.)*.1);c=mix(c,low*1.35,k*smoothstep(0.,.2,y));float s=max(dot(d,sd),0.);c+=vec3(1.,.72,.4)*(pow(s,600.)*3.+pow(s,8.)*.35);gl_FragColor=vec4(c,1.);}'}));scene.add(sky);
for(let i=0;i<34;i++){const a=i/34*6.283+R()*.1,H=70+R()*90,g=new T.ConeGeometry(45+R()*35,H,11,7),p=g.attributes.position,c=[];for(let j=0;j<p.count;j++){const y=p.getY(j),n=Math.sin(p.getX(j)*.3+y*.17)*Math.cos(p.getZ(j)*.27)*7;p.setX(j,p.getX(j)+n);p.setZ(j,p.getZ(j)+n);const q=new T.Color(y+n>H*.08?0xdbe6ef:0x3d4857);c.push(q.r,q.g,q.b)}
g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();mesh(g,mat(0xffffff,{vertexColors:true}),null,Math.cos(a)*285,H*.35,Math.sin(a)*285).castShadow=false}
{const k=new T.Group();k.position.set(-20,height(-20,-140),-140);scene.add(k);mesh(cyl(4,8,22,9),stone,k,0,11);mesh(box(11,9,6),stone,k,0,25);mesh(ball(3.2),stone,k,0,32);mesh(new T.ConeGeometry(4.4,7,9),stone,k,0,34.5,-.8);for(const s of[-1,1]){mesh(box(3,13,3),stone,k,s*6.5,22,2).rotation.x=-.5;mesh(ball(.5),glow,k,s*1.1,32.3,3)}mesh(box(1.4,30,1),stone,k,0,15,7);mesh(box(8,1.4,1.4),stone,k,0,25,7);solids.push([-20,-140,8])}
for(let i=0;i<9;i++){const a=i*.7+.3,x=Math.cos(a)*33,z=Math.sin(a)*33;for(const s of[-2.2,2.2]){const px=x-Math.sin(a)*s,pz=z+Math.cos(a)*s,H=i%3?8:4;at(box(1.4,H,1.4),stone,px,pz,H/2);solids.push([px,pz,1])}if(i%3)at(new T.TorusGeometry(2.2,.6,5,10,Math.PI),stone,x,z,8).rotation.y=Math.PI/2-a}
// characters
function buildGlb(){const T=THREE,u8=Uint8Array.from(atob(window.GLB),c=>c.charCodeAt(0)),dv=new DataView(u8.buffer),n=dv.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(u8.subarray(20,20+n))),bin=20+n+8;
const read=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],w={SCALAR:1,VEC3:3,VEC4:4,MAT4:16}[a.type],[C,get]={5121:[Uint8Array,'getUint8'],5123:[Uint16Array,'getUint16'],5125:[Uint32Array,'getUint32'],5126:[Float32Array,'getFloat32']}[a.componentType],s=v.byteStride||w*C.BYTES_PER_ELEMENT,o=bin+(v.byteOffset||0)+(a.byteOffset||0),out=new C(a.count*w);
for(let k=0;k<a.count;k++)for(let c=0;c<w;c++)out[k*w+c]=dv[get](o+k*s+c*C.BYTES_PER_ELEMENT,true);return{out,w,norm:!!a.normalized}};
const pr=j.meshes[0].primitives[0],G=new T.BufferGeometry();
for(const[src,dst]of[['POSITION','position'],['COLOR_0','color'],['JOINTS_0','skinIndex'],['WEIGHTS_0','skinWeight']]){const r=read(pr.attributes[src]);G.setAttribute(dst,new T.BufferAttribute(r.out,r.w,r.norm))}
if(pr.indices!==undefined)G.setIndex(new T.BufferAttribute(read(pr.indices).out,1));
G.applyMatrix4(new T.Matrix4().makeRotationX(-Math.PI/2));G.computeVertexNormals();
// grey vertices become metal, everything else stays matte
const col=G.attributes.color,ix=G.index?G.index.array:[...Array(G.attributes.position.count).keys()],soft=[],hard=[],hsl={},c=new T.Color(),N=col.normalized?255:1;
for(let i=0;i<ix.length;i+=3){c.setRGB(col.getX(ix[i])/N,col.getY(ix[i])/N,col.getZ(ix[i])/N).getHSL(hsl);(hsl.s<.22&&hsl.l>.06&&hsl.l<.6?hard:soft).push(ix[i],ix[i+1],ix[i+2])}
const lin=new Float32Array(col.count*3);for(let i=0;i<col.count;i++){c.setRGB(col.getX(i)/N,col.getY(i)/N,col.getZ(i)/N).convertSRGBToLinear();lin.set([c.r,c.g,c.b],i*3)}G.setAttribute('color',new T.BufferAttribute(lin,3));
G.setIndex(soft.concat(hard));G.addGroup(0,soft.length,0);G.addGroup(soft.length,hard.length,1);
const M=(r,m)=>new T.MeshStandardMaterial({vertexColors:true,skinning:true,roughness:r,metalness:m,side:T.DoubleSide});
const g=new T.Group(),b=new T.Group(),model=new T.Group();g.add(b);b.add(model);
const ids=j.skins[0].joints,B={},bones=ids.map(i=>{const q=new T.Bone(),d=j.nodes[i];q.name=d.name;const t=d.translation||[0,0,0];q.position.set(t[0],t[2],-t[1]);
// joints moved to where the mesh actually bends
const x=Math.sign(t[0]),fix={Forearm:[x*.29,-.32,0],Hand:[x*.12,-.36,.07],Thigh:[t[0],0,0],Shin:[0,-.36,0],Foot:[0,-.41,0]}[d.name.split('_')[0]];if(fix)q.position.set(...fix);B[d.name]=q;return q});
ids.forEach((i,k)=>(j.nodes[i].children||[]).forEach(ch=>bones[k].add(bones[ids.indexOf(ch)])));
const mesh=new T.SkinnedMesh(G,[M(.72,.02),M(.38,.75)]);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;model.add(B.Root,mesh);g.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));
b.position.y=.98;model.position.y=-.95;B.UpperArm_L.rotation.z=.1;B.UpperArm_R.rotation.z=-.1;
const w=new T.Group();w.position.set(.015,-.09,.03);w.rotation.x=Math.PI/2;B.Hand_R.add(w);
const el=new T.Group();el.position.set(-.015,.36,.03);B.Hand_L.add(el);
return{g,b,w,el,glb:B}}
function poseGlb(t,a,dt,air){const u=a.rig,B=u.glb,m=Math.min(1,a.speed/3),run=Math.max(0,Math.min(1,(a.speed-3)/4)),s=Math.sin(a.walk),c=Math.cos(a.walk),p=Math.min(1,a.t/a.dur),br=Math.sin(t*2);
let tl=-s*(.5+.45*run)*m,tr=-tl,kl=.05+Math.max(0,c)*(.8+run)*m,kr=.05+Math.max(0,-c)*(.8+run)*m,al=s*(.45+.5*run)*m,ar=-al*.5-.1,el=.2+1.1*run,er=.35+.8*run,out=0,sx=.22*run+(a.speed>6.5?.16:0),cy=-s*.12*m,cx=br*.025,y=Math.abs(c)*.07*m+br*.008*(1-m),roll=0,fast=18;
if(air){tl=-.9;tr=-.35;kl=1.4;kr=.8;al=ar=-.5;out=.4}
if(a.land>0){kl+=a.land*3;kr+=a.land*3;tl-=a.land*1.5;tr-=a.land*1.5}
const wind=p<.38;
if(a.act=='light'){fast=30;const k=a.combo%3;if(k==0){ar=wind?-2.7:-.5;er=wind?1.2:.15;cy=wind?-.6:.6;sx=wind?-.1:.35}else if(k==1){ar=-1.45;er=wind?.9:.1;cy=wind?.95:-.95;out=.2}else{ar=wind?-.5:-1.5;er=wind?2:0;cy=wind?-.7:.45;sx=wind?0:.3}tl=-.45;tr=.35;kl=.5;kr=.3}
if(a.act=='heavy'||a.act=='fin'){fast=26;ar=al=wind?-2.9:-.6;er=el=wind?.9:.2;sx=wind?-.3:.65;tl=-.6;tr=.4;kl=wind?.3:.9;kr=.5;y=wind?.08:-.2}
if(a.act=='block'){ar=al=-1.15;er=el=1.65;sx=.18;kl=kr=.45;tl=-.4;tr=.15;y=-.08}
if(a.act=='hurt'||a.act=='stun'){sx=-.38;al=ar=.45;out=.35;kl=kr=.4}
if(a.act=='dodge'){fast=30;roll=p*6.2832;tl=tr=-1.8;kl=kr=2.2;al=ar=-1.2;el=er=1.5;sx=.8;y=-Math.sin(p*3.14)*.35}
const k=1-Math.exp(-dt*fast),set=(o,x,yy,z)=>{const r=o.rotation;r.x+=(x-r.x)*k;r.y+=(yy-r.y)*k;r.z+=(z-r.z)*k};
set(B.Thigh_L,tl,0,0);set(B.Thigh_R,tr,0,0);set(B.Shin_L,kl,0,0);set(B.Shin_R,kr,0,0);set(B.Foot_L,-(tl+kl)*.6,0,0);set(B.Foot_R,-(tr+kr)*.6,0,0);
set(B.UpperArm_L,al,0,.1-out);set(B.UpperArm_R,ar,0,out-.1);set(B.Forearm_L,-el,0,0);set(B.Forearm_R,-er,0,0);
set(B.Spine,sx,cy*.5,0);set(B.Chest,cx,cy*.5,0);set(B.Head,-sx*.6,-cy*.6,0);
u.b.position.y=.98+y;u.b.rotation.x=roll;u.g.rotation.z=a.hp<=0?Math.min(1.5,a.t*3):0}
function rig(body,armor,scale,hero){if(hero===true){const r=buildGlb();scene.add(r.g);return r}const g=new T.Group(),b=new T.Group();g.add(b);b.position.y=1.05;
mesh(cyl(.42,.3,.8),armor,b,0,.45);mesh(box(.66,.2,.42),leather,b,0,.02);mesh(ball(.25,2),body,b,0,1.12);
mesh(ball(.3),hero?mat(0x8d2f24):armor,b,0,1.2,-.08);if(hero){for(const s of[-1,1]){mesh(ball(.045),mat(0x1d3440),b,s*.09,1.17,.23);mesh(box(.11,.025,.05),leather,b,s*.09,1.24,.23)}mesh(new T.ConeGeometry(.17,.34,7),mat(0x8d2f24),b,0,.93,.17).rotation.x=Math.PI;mesh(cyl(.09,.04,.8),mat(0x8d2f24),b,0,.85,-.33);mesh(box(.8,1.1,.07),mat(0x1f3a52),b,0,.2,-.36)}
else if(hero!==null)for(const s of[-1,1]){mesh(ball(.045),glow,b,s*.09,1.15,.22);mesh(new T.ConeGeometry(.08,.45,6),fur,b,s*.22,1.42).rotation.z=-s*.6}
const limb=(x,y,m,w)=>{const j=new T.Group();j.position.set(x,y,0);b.add(j);mesh(cyl(w,w*.8,.5),m,j,0,-.22);const k=new T.Group();k.position.y=-.48;j.add(k);mesh(cyl(w*.85,w*.6,.5),armor,k,0,-.22);mesh(box(w*1.7,.14,w*2.2),leather,k,0,-.5,.04);return[j,k]};
const[al,el]=limb(-.55,.75,body,.13),[ar,er]=limb(.55,.75,body,.13),[ll]=limb(-.2,0,leather,.17),[lr]=limb(.2,0,leather,.17);
for(const s of[-1,1])mesh(ball(.24),hero&&s>0?armor:fur,b,s*.53,.82);
const w=new T.Group();w.position.y=-.45;er.add(w);w.rotation.x=Math.PI/2;mesh(cyl(.04,.04,2,6),bark,w,0,.35);
if(hero){mesh(new T.ConeGeometry(.14,.7,4),glow,w,0,1.65);mesh(box(.4,.06,.08),steel,w,0,1.3)}else mesh(box(.5,.35,.14),steel,w,.2,1.2);
if(hero!==null){const br=mat(0x9a7640,{metalness:.85,roughness:.35});for(const s of[-1,1]){for(let k=0;k<3;k++)mesh(new T.SphereGeometry(.27-k*.035,10,6,0,6.283,0,1.6),k%2?br:steel,b,s*(.55+k*.05),.86-k*.1);mesh(cyl(.12,.1,.24,8),br,s<0?el:er,0,-.28)}
mesh(cyl(.35,.35,.1,12),br,b,0,.1);mesh(box(.2,.5,.05),mat(hero?0x1f4a5a:0x7a1f1c),b,0,-.25,.24);mesh(box(.07,1,.05),leather,b,0,.48,.4).rotation.z=.6;
for(let i=0;i<26;i++){const a=i/26*6.283,f=mesh(new T.ConeGeometry(.09,.26,4),hero?fur:leather,b,Math.cos(a)*.42,.86+R()*.06,Math.sin(a)*.3-.04);f.rotation.set(Math.sin(a)*2,0,-Math.cos(a)*2)}}
if(hero)for(const s of[-1,1])for(let k=0;k<5;k++)mesh(ball(.075-k*.007),mat(0xb5562a),b,s*.2,1.12-k*.11,.1);
if(hero===undefined&&scale<1){const d=mesh(cyl(.46,.46,.08,14),bark,el,0,-.3,.14);d.rotation.x=Math.PI/2;mesh(ball(.13),steel,el,0,-.3,.2)}
w.visible=hero!==null;g.scale.setScalar(scale);scene.add(g);return{g,b,al,el,ar,er,ll,lr,w}}
function pose(c,a,dt){if(a.rig.glb)return poseGlb(c,a,dt,a===P&&jy>0);const u=a.rig,k=Math.min(1,dt*18),set=(o,x,z=0)=>{o.rotation.x+=(x-o.rotation.x)*k;o.rotation.z+=(z-o.rotation.z)*k};
const s=Math.sin(a.walk)*Math.min(1,a.speed/4);let ar=-s*.6-.15,er=-.3,al=s*.6,az=-.1,by=Math.sin(c*2)*.02,bx=a.speed>6?.25:0,tw=0;
if(a.act=='light'||a.act=='heavy'||a.act=='fin'){const p=a.t/a.dur,wind=p<.4;ar=wind?-2.6:-.3;er=wind?-1.1:-.1;tw=(wind?-1:.9)*(a.combo%2?-.6:.8);bx=wind?-.15:.4;if(a.act!='light'){al=ar;by=wind?.15:-.25}}
if(a.act=='block'){ar=al=-1.4;er=-1.5;az=.6}if(a.act=='hurt'||a.act=='stun'){bx=-.4;al=ar=.5}
set(u.ar,ar,.12);set(u.al,al,az);set(u.er,er);set(u.el,a.act=='block'?-1.5:-.3);set(u.ll,-s*.8);set(u.lr,s*.8);
if(u.kl){const c=Math.cos(a.walk)*Math.min(1,a.speed/4);set(u.kl,.08+Math.max(0,c)*1.1);set(u.kr,.08+Math.max(0,-c)*1.1)}
u.b.position.y=1.05+by+Math.abs(s)*.08;u.b.rotation.y=tw;u.b.rotation.x=a.act=='dodge'?a.t/a.dur*6.283:bx;
u.g.rotation.z=a.hp<=0?Math.min(1.5,a.t*3):0}
const W=[{"n":"Rimfang spear","d":1,"s":1,"r":3.4,"f":420,"y":1.2,"c":8900863,"p":[[0,0.9],[0.16,0.25],[0.07,0],[-0.07,0],[-0.16,0.25]]},{"n":"Thawbreaker axe","d":1.35,"s":1.2,"r":3.4,"f":260,"y":0.8,"c":16754000,"p":[[0.05,0],[0.55,-0.2],[0.72,0.25],[0.55,0.7],[0.05,0.45],[-0.25,0.6],[-0.18,0.2]]},{"n":"Barrow hammer","d":1.8,"s":1.45,"r":3.8,"f":150,"y":0.9,"c":10551200,"p":[[-0.45,0],[0.45,0],[0.55,0.12],[0.55,0.42],[0.45,0.54],[-0.45,0.54],[-0.55,0.42],[-0.55,0.12]]},{"n":"Twin frost blades","d":0.7,"s":0.65,"r":2.9,"f":700,"y":0.15,"c":13605119,"p":[[-0.08,0],[0.1,0],[0.2,0.55],[0.02,1.05],[-0.02,0.6]]}];
function arm(g,i){const q=W[i];g.clear();const gl=mat(q.c,{emissive:q.c,emissiveIntensity:.7}),sh=new T.Shape(q.p.map(([x,y])=>new T.Vector2(x,y)));
const len=i==3?.4:i?1.5:2;mesh(cyl(.045,.045,len,8),bark,g,0,len/2-(i==3?.2:.6));for(let k=0;k<6;k++)mesh(cyl(.062,.062,.05,8),leather,g,0,-.2+k*.08);
mesh(new T.ExtrudeGeometry(sh,{depth:i==2?.34:.05,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),steel,g,0,q.y,i==2?-.17:-.025);
for(let k=0;k<3;k++)mesh(box(.04,.09,i==2?.42:.13),gl,g,0,q.y+.12+k*.13)}
let weapon=0;const owned=[1,0,0,0],wl=new T.Group();
const folk=[['Brenna, smith',96,26,0x6b3a2a],['Odo, trader',86,36,0x37564a],['Ysolde, seer',-96,36,0x4a3a66],['Villager',92,40,0x6a6250],['Villager',82,28,0x52606a]].map(([n,x,z,c],i)=>{const r=rig(skin,mat(c),.92,null),p=r.g.position;p.set(x,height(x,z),z);mesh(ball(.33),mat(c),r.b,0,1.25,-.07);return{n,i,rig:r,p,x,z,hp:1,act:'',t:0,walk:0,speed:0}});
const rock=new T.DodecahedronGeometry(1);
for(let i=0;i<11;i++){const a=i/11*5+2.2,x=-62+Math.cos(a)*9,z=-70+Math.sin(a)*9;at(rock,stone,x,z,2).scale.set(3,4,3);solids.push([x,z,2.6])}
at(rock,stone,-62,-70,7.5).scale.set(11,2.5,11);const relic=at(new T.OctahedronGeometry(.6),glow,-62,-72,1.2);
at(cyl(2.4,3,10,10),stone,60,-60,5);solids.push([60,-60,2.6]);for(let i=0;i<16;i++)at(box(1,.1,.15),bark,60,-57.2,.5+i*.6);
const fallTex=tex('#9cc8dd',3);at(box(14,14,5),stone,55,146,5);
const fall=at(new T.PlaneGeometry(8,13),new T.MeshBasicMaterial({map:fallTex,transparent:true,opacity:.75}),55,143.3,0);fall.position.y=5;fall.rotation.y=Math.PI;
const birds=[...Array(14)].map((_,i)=>{const g=new T.Group();for(const s of[-1,1]){const w=new T.Group();g.add(w);mesh(box(.9,.04,.25),bark,w,s*.45)}scene.add(g);return g});
const deer=[[30,50],[35,54],[-60,60],[-55,66],[70,-20]].map(([x,z])=>{const g=new T.Group();mesh(box(.6,.7,1.4),leather,g,0,1.1);mesh(box(.3,.8,.3),leather,g,0,1.7,.7);mesh(box(.32,.3,.55),leather,g,0,2.1,.85);for(const a of[-1,1])for(const b of[-1,1])mesh(box(.14,.9,.14),bark,g,a*.2,.45,b*.5);g.position.set(x,0,z);scene.add(g);return g});
let boost=1,climbed=false,swim=false,note=0,beat=0;
function talk(){const f=folk.find(f=>f.p.distanceTo(P.p)<3.5);if(!f)return;f.rig.g.rotation.y=dirTo(f.p,P.p);
if(f.i==0){if(got&&boost==1){boost=1.3;say('Brenna: “Rune iron! Your edge will bite deeper now.”')}else say(boost>1?'Brenna: “That is the best I can do.”':'Brenna: “Bring me a rune shard and I’ll temper your steel.”')}
else if(f.i==1){P.hp=100;say('Odo: “Broth. No charge while the Jarl lives.”')}
else if(f.i==2)say('Ysolde: “A cave west of the temple, a tower to the east. Look in both.”');
else say(['Villager: “The falls north of here never froze.”','Villager: “We light the fire and wait for spring.”'][f.i-3])}
function life(dt,t){const night=Math.sin(day*6.283)<0;folk.forEach(f=>{f.speed=0;if(f.i>2){const tx=night?92+(f.i-3)*3:f.x+Math.sin(now*.15+f.i)*7,tz=night?32:f.z+Math.cos(now*.15+f.i)*7,d=Math.hypot(tx-f.p.x,tz-f.p.z);if(d>.5){f.speed=1.5;const a=Math.atan2(tx-f.p.x,tz-f.p.z);f.rig.g.rotation.y=a;f.p.x+=Math.sin(a)*dt*1.5;f.p.z+=Math.cos(a)*dt*1.5;f.walk+=dt*3;f.p.y=height(f.p.x,f.p.z)}}pose(t,f,dt)});
birds.forEach((b,i)=>{const a=t*.15+i*.3,r=30+i*3;b.position.set(Math.cos(a)*r,18+i%4*2,Math.sin(a)*r);b.rotation.y=-a;b.children.forEach((w,k)=>w.rotation.z=Math.sin(t*7+i)*(k?.5:-.5))});
deer.forEach(d=>{const p=d.position;if(p.distanceTo(P.p)<12){const a=dirTo(P.p,p);d.rotation.y=a;const x=p.x+Math.sin(a)*7*dt,z=p.z+Math.cos(a)*7*dt;if(Math.hypot(x,z)<150&&height(x,z)>-1){p.x=x;p.z=z}}p.y=height(p.x,p.z)});
fallTex.offset.y=t*.9;
if(ac&&(beat-=dt)<=0){const fight=foes.some(e=>e.hp>0&&e.p.distanceTo(P.p)<25);beat=fight?.45:2.4;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime,len=fight?.4:3;o.type=fight?'sawtooth':'triangle';o.frequency.value=fight?[55,55,65,49][note++%4]:[110,131,147,165,196][note++*3%5];g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(.06*S.mus*S.vol+.0001,n+len*.2);g.gain.linearRampToValueAtTime(.0001,n+len);o.connect(g).connect(ac.destination);o.start();o.stop(n+len)}}
const BIND=[['KeyW','Forward'],['KeyS','Back'],['KeyA','Left'],['KeyD','Right'],['ShiftLeft','Run'],['Space','Dodge'],['KeyQ','Block'],['KeyF','Throw'],['KeyE','Use'],['KeyR','Burst'],['KeyC','Jump'],['KeyM','Map'],['Tab','Lock'],['Mouse0','Light attack'],['Mouse2','Heavy attack'],['KeyX','Walk'],['KeyG','Next weapon'],['KeyP','Pause']];
const canon=c=>{const b=BIND.find(([k])=>(S.keys[k]||k)==c);return b?b[0]:BIND.some(([k])=>k==c)?'':c};
// audio and effects
const CATS={Graphics:'q|Quality preset|2|Low,Medium,High,Ultra;bloom|Bloom|1|Off,On;shadow|Shadows|2|Off,Low,High,Ultra;foliage|Foliage density|1|0|1|.1;fog|Fog thickness|1|.3|2|.1',
Display:'scale|Render scale|1|.5|1.5|.05;bright|Brightness|1.1|.6|1.8|.05;grade|Cinematic grade|1|Off,On;fps|Frame limit|0|Off,30,60;hud|HUD|1|Off,On',
Gameplay:'diff|Damage taken|1|.4|2|.1;aggro|Enemy aggression|1|.5|2|.1;assist|Attack aim assist|1|Off,On',
Movement:'walk|Walk speed|2.4|1|4|.1;run|Run speed|5|3|8|.1;sprint|Sprint speed|8.5|5|13|.5;accel|Acceleration|28|6|60|2;sacc|Sprint acceleration|18|4|50|2;decel|Deceleration|34|6|60|2;turn|Turn speed|12|3|24|1;smooth|Input smoothing|0|0|.3|.02;jumpH|Jump height|1.5|.5|4|.1;grav|Fall speed (shorter jump)|1|.5|2|.1;air|Air control|.4|0|1|.1;dspd|Dodge speed|13|7|22|1;ddist|Dodge distance|5.5|2|10|.5;dcd|Dodge cooldown|.2|0|2|.1;toggle|Sprint|0|Hold,Toggle;auto|Auto-run|0|Off,On;camrel|Movement|1|Character relative,Camera relative',
Camera:'sx|Horizontal sensitivity|1|.2|3|.1;sy|Vertical sensitivity|1|.2|3|.1;invx|Invert horizontal|0|Off,On;invy|Invert vertical|0|Off,On;dist|Distance|4|2.5|10|.25;cdist|Combat distance|4.8|2.5|11|.25;camh|Height|1.8|1|3.5|.1;side|Shoulder offset|.8|-1.5|1.5|.1;follow|Follow speed|12|3|30|1;rsm|Rotation smoothing speed|25|5|40|1;fov|Field of view|62|45|95|1;lockcam|Lock-on camera|2|Free,Soft,Hard;shake|Shake|.6|0|1.5|.1',
'Keyboard & mouse':'msens|Mouse sensitivity|1|.2|3|.1',
Controller:'psens|Stick sensitivity|1|.3|2.5|.1;dead|Dead zone|.18|.02|.5|.02;trig|Trigger threshold|.4|.05|.95|.05;vib|Vibration|.7|0|1|.1',
Audio:'vol|Master|.8|0|1|.05;sfx|Effects|1|0|1|.05;mus|Music|1|0|2|.1',
Accessibility:'subs|Subtitles|1|Off,On;text|Text size|1|.8|1.6|.1'};
const DEF={keys:{},pad:{}};for(const c in CATS)for(const r of CATS[c].split(';')){const a=r.split('|');DEF[a[0]]=+a[2]}
let stored={};try{stored=JSON.parse(localStorage.rimfall2)||{}}catch(e){}
const S=Object.assign(JSON.parse(JSON.stringify(DEF)),stored);
let ac;function sfx(f,d=.15,type='sawtooth',v=.15){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.3,t+d);g.gain.setValueAtTime(v*S.vol*S.sfx+.0001,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start();o.stop(t+d)}
const fx=[];let shake=0,stop=0;
const bit=new T.BoxGeometry(.07,.07,.07),bm={};function burst(p,color,n=14){const m=bm[color]||(bm[color]=new T.MeshBasicMaterial({color}));for(let i=0;i<n;i++){const o=mesh(bit,m,null,p.x,p.y,p.z);fx.push({o,v:V((R()-.5)*8,R()*6,(R()-.5)*8),t:.6})}}
function arc(p,yaw){const o=new T.Mesh(new T.RingGeometry(1.1,2.3,24,1,-.4,2.4),new T.MeshBasicMaterial({color:0x9fe4ff,transparent:true,opacity:.6,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));o.position.set(p.x,p.y+1.4,p.z);o.rotation.set(-Math.PI/2,0,yaw-2.3);scene.add(o);fx.push({o,v:V(),t:.18,trail:1})}
let say_t=0;const say=s=>{$('sub').textContent=S.subs?s:'';say_t=4};
// actors
const actor=(r,hp,speed)=>({rig:r,p:r.g.position,hp,max:hp,run:speed,speed:0,walk:0,act:'',t:0,dur:1,combo:0,cd:0,hit:false});
const P=actor(rig(skin,steel,1,true),100,0);let foes=[],st=100,rage=0,got=0,wave=0,lock=null,thrown=null,state='menu',day=.3,jy=0,vy=0,found=[1,0,0,0,0],yaw=0,pitch=.3,intro=0;
const equip=i=>{if(!owned[i]||thrown||(P.act&&P.act!='block'))return;weapon=i;arm(P.rig.w,i);i==3?arm(wl,i):wl.clear();say(W[i].n)};
wl.position.y=-.45;wl.rotation.x=Math.PI/2;P.rig.el.add(wl);arm(P.rig.w,0);
function spawn(){wave++;const list=wave==1?[0,0,0]:wave==2?[0,0,1,1]:[2];
list.forEach((k,i)=>add(k,Math.sin(i*1.7)*12,14+i*2));
say(['Husks. They still remember how to fight.','Stonebound. Their guard breaks under heavy blows.','Jarl: “You carry winter’s spear into my hall?”'][wave-1]);if(wave==3){intro=3;sfx(60,1.5)}}
function add(k,x,z){const d=[[mat(0x718078),mat(0x3c4440),.95,50,4.2],[mat(0x55606a),stone,1.35,120,2.6],[mat(0x46607a),mat(0x20242e,{metalness:.6}),1.9,420,3.4]][k];const e=actor(rig(d[0],d[1],d[2]),d[3],d[4]);e.kind=k;e.cd=1+R()*2;e.p.set(x,height(x,z),z);foes.push(e);burst(V(x,e.p.y+1,z),0x88dfff,25)}
const go=(a,act,dur)=>{a.act=act;a.dur=dur;a.t=0;a.hit=false};
const dirTo=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
function damage(e,n,heavy){if(e.hp<=0)return;if(e.kind&&!heavy&&e.act!='stun'&&R()<.35){sfx(900,.08,'square');burst(V(e.p.x,1.5,e.p.z),0xffe0a0,6);return}
e.hp-=n;rage=Math.min(100,rage+n*.4);stop=.06;shake=heavy?.35:.15;sfx(heavy?110:180,.18);burst(V(e.p.x,1.5,e.p.z),0x9fe4ff);
if(e.hp<=0){go(e,'dead',99);sfx(70,.7);st=100;P.hp=Math.min(100,P.hp+12)}else if(heavy||!e.kind)go(e,e.hp<e.max*.25?'stun':'hurt',e.hp<e.max*.25?3:.4)}
function attack(heavy){if(P.act&&!(P.act=='block'||P.t>P.dur*.65))return;const c=heavy?28:10,q=W[weapon];if(st<c||thrown||swim)return;st-=c;P.combo=heavy?0:(P.combo+1)%3;go(P,heavy?'heavy':'light',(heavy?.8:.45)*q.s);const near=lock||S.assist&&foes.find(e=>e.hp>0&&e.p.distanceTo(P.p)<5);if(near)P.rig.g.rotation.y=dirTo(P.p,near.p);sfx(q.f,.12,'triangle')}
const input={
dodge(){if(P.act!='dodge'&&st>=20&&now-lastDodge>S.ddist/S.dspd+S.dcd){lastDodge=now;st-=20;go(P,'dodge',S.ddist/S.dspd)}},
toss(){if(thrown){thrown.back=true;return}if(P.act||weapon>1)return;const m=P.rig.w.clone();scene.add(m);P.rig.w.visible=false;const y=lock?dirTo(P.p,lock.p):yaw;P.rig.g.rotation.y=y;m.position.copy(P.p).y+=1.5;m.rotation.set(Math.PI/2,0,-y);thrown={m,v:V(Math.sin(y),0,Math.cos(y)),t:0,hits:new Set()};sfx(300,.3)},
finish(){const e=foes.find(e=>e.act=='stun'&&e.p.distanceTo(P.p)<4);if(e){P.rig.g.rotation.y=dirTo(P.p,e.p);go(P,'fin',1.1);P.target=e;intro=0}else talk()},
nova(){if(rage<100)return;rage=0;go(P,'heavy',.8);P.hit=true;shake=.7;sfx(90,1);burst(V(P.p.x,P.p.y+1,P.p.z),0xbff0ff,120);foes.forEach(e=>e.p.distanceTo(P.p)<10&&damage(e,60,true))},
lock(){lock=lock?null:foes.filter(e=>e.hp>0).sort((a,b)=>a.p.distanceTo(P.p)-b.p.distanceTo(P.p))[0]||null}};
const keys={};let blockAt=0,now=0;
let rebind=null,sprintOn=false,lastDodge=-9;
function press(c){keys[c]=1;if(c=='KeyM')return toggleMap();if(c=='KeyP'||c=='Escape')return pause();if(state!='play')return;
({Space:input.dodge,KeyF:input.toss,KeyE:input.finish,KeyR:input.nova,Tab:input.lock,Mouse0:()=>attack(false),Mouse2:()=>attack(true),KeyG:nextW}[c]||(()=>{}))();
if(c=='KeyC'&&jy==0)vy=Math.sqrt(44*S.grav*S.jumpH);if(c=='ShiftLeft')sprintOn=!sprintOn;if(c=='KeyQ')blockAt=now;if(/Digit[1-4]/.test(c))equip(c[5]-1)}
const nextW=()=>{let i=weapon;do i=(i+1)%4;while(!owned[i]);equip(i)};
onkeydown=e=>{if(rebind){e.preventDefault();return bindTo(e.code)}if(e.code=='Tab')e.preventDefault();if(!e.repeat)press(canon(e.code))};
onkeyup=e=>keys[canon(e.code)]=0;onblur=()=>{for(const k in keys)keys[k]=0};
onmousedown=e=>{if(rebind){e.preventDefault();return bindTo('Mouse'+e.button)}if(state=='play')press(canon('Mouse'+e.button))};onmouseup=e=>keys[canon('Mouse'+e.button)]=0;oncontextmenu=e=>e.preventDefault();
onmousemove=e=>{if(state=='play'&&(document.pointerLockElement||e.buttons)){yaw-=e.movementX*.003*S.msens*S.sx*(S.invx?-1:1);pitch=Math.max(-.2,Math.min(1.1,pitch+e.movementY*.002*S.msens*S.sy*(S.invy?-1:1)))}};
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&state=='play')pause()};
function menu(title,msg,btn){state=title=='Paused'?'pause':'end';$('title').textContent=title;$('msg').textContent=msg;$('go').textContent=btn;$('menu').style.display='flex';document.exitPointerLock()}
function pause(){if(state=='play')menu('Paused','The valley waits.','Resume')}
let comp=null;if(T.UnrealBloomPass){comp=new T.EffectComposer(ren);comp.addPass(new T.RenderPass(scene,cam));comp.addPass(new T.UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.55,.4,.85));comp.addPass(new T.ShaderPass(T.GammaCorrectionShader));addEventListener('resize',()=>comp.setSize(innerWidth,innerHeight))}
function apply(){ren.setPixelRatio(Math.min(devicePixelRatio,[.75,1,1.5,2][S.q])*S.scale);if(comp){comp.setPixelRatio&&comp.setPixelRatio(ren.getPixelRatio());comp.setSize(innerWidth,innerHeight)}
sun.castShadow=S.shadow>0;const s=[512,1024,2048,4096][S.shadow];if(sun.shadow.mapSize.x!=s){sun.shadow.mapSize.set(s,s);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
grass.count=Math.floor(14000*S.foliage*[.2,.5,.8,1][S.q]);cam.fov=S.fov;cam.updateProjectionMatrix();ren.toneMappingExposure=S.bright;ren.domElement.style&&(ren.domElement.style.filter=S.grade?'contrast(1.08) saturate(.92)':'none');
$('hud').style.display=$('mm').style.display=$('quest').style.display=S.hud?'block':'none';$('hud').style.zoom=$('sub').style.zoom=S.text;try{localStorage.rimfall2=JSON.stringify(S)}catch(e){}}
const PB={Light:2,Heavy:3,Dodge:0,Jump:13,Block:4,Sprint:10,Use:1,Throw:5,Burst:7,Weapon:15,Lock:11,Map:12,Pause:9};let padbind=null,tab='Movement';
const el=(t,txt,p)=>{const e=document.createElement(t);if(txt)e.textContent=txt;p&&p.append(e);return e};
function build(){const t=$('tabs'),o=$('opts');t.innerHTML='';o.innerHTML='';for(const c in CATS){const b=el('button',c,t);b.className=c==tab?'on':'';b.onclick=()=>{tab=c;build()}}
for(const r of CATS[tab].split(';')){const[k,n,d,a,z,st]=r.split('|'),row=el('label',0,o);el('span',n,row);let i;
if(z===undefined){i=el('select',0,row);a.split(',').forEach((x,j)=>i.add(new Option(x,j)))}else{i=el('input',0,row);i.type='range';i.min=a;i.max=z;i.step=st}
i.value=S[k];const out=el('b',z===undefined?'':S[k],row);i.oninput=i.onchange=()=>{S[k]=+i.value;if(z!==undefined)out.textContent=i.value;apply()}}
if(tab=='Keyboard & mouse')for(const[k,n]of BIND){const b=el('button',n+': '+(S.keys[k]||k).replace('Key',''),o);b.onclick=e=>{e.stopPropagation();rebind=k;b.textContent=n+': press key or mouse'}}
if(tab=='Controller')for(const n in PB){const b=el('button',n+': button '+(S.pad[n]??PB[n]),o);b.onclick=()=>{padbind=n;b.textContent=n+': press a pad button'}}}
function bindTo(c){if(c!='Escape'){const old=S.keys[rebind]||rebind;BIND.forEach(([o])=>{if((S.keys[o]||o)==c)S.keys[o]=old});S.keys[rebind]=c}rebind=null;apply();build()}
$('reset').onclick=()=>{Object.assign(S,JSON.parse(JSON.stringify(DEF)));apply();build()};
$('save').onclick=()=>{apply();$('save').textContent='Saved'};
build();apply();
const mm=$('mm'),mg=mm.getContext('2d');let big=false;
function drawMap(){const z=mm.width/340,pt=(x,y)=>[mm.width/2+x*z,mm.width/2+y*z];mg.fillStyle='#14222ecc';mg.fillRect(0,0,mm.width,mm.width);mg.font=(big?14:9)+'px serif';
SITES.forEach(([n,x,y],i)=>{const[a,b]=pt(x,y);mg.fillStyle=found[i]?'#d6b25e':'#667';mg.fillRect(a-4,b-4,8,8);if(big)mg.fillText(found[i]?n:'?',a+7,b+4)});
mg.fillStyle='#f55';foes.forEach(e=>{if(e.hp>0)mg.fillRect(...pt(e.p.x,e.p.z),3,3)});mg.fillStyle='#fff';const[a,b]=pt(P.p.x,P.p.z);mg.beginPath();mg.arc(a,b,4,0,7);mg.fill()}
function toggleMap(){if(state=='play'){state='map';big=true;document.exitPointerLock();say('Click a gold marker to travel. M closes.')}else if(state=='map'){state='play';big=false}else return;mm.className=big?'big':'';mm.width=big?420:140;mm.height=mm.width}
mm.onclick=e=>{if(!big)return;const r=mm.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*340,z=((e.clientY-r.top)/r.height-.5)*340,i=SITES.findIndex((q,i)=>found[i]&&Math.hypot(x-q[1],z-q[2])<14);if(i<0)return;if(foes.some(f=>f.hp>0&&f.p.distanceTo(P.p)<20))return say('Enemies are too close to travel.');P.p.set(SITES[i][1],0,SITES[i][2]+7);toggleMap()};
$('go').onclick=()=>{if(state=='end')return location.reload();ac=ac||new AudioContext();apply();
$('menu').style.display='none';if(state=='menu'){intro=5;spawn();say('Torvald: “Sixty winters without a thaw. It ends today.”')}state='play';const l=ren.domElement.requestPointerLock();l&&l.catch&&l.catch(()=>{})};
let prev={};
function pad(dt){const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(x=>x);if(!g)return[0,0];const d=v=>Math.abs(v)>S.dead?(v-Math.sign(v)*S.dead)/(1-S.dead):0,b={};g.buttons.forEach((x,i)=>b[i]=x.pressed||x.value>S.trig);
const on=i=>b[i]&&!prev[i];if(padbind){const i=g.buttons.findIndex((x,i)=>on(i));if(i>=0){S.pad[padbind]=i;padbind=null;apply();build()}prev=b;return[0,0]}
const id=n=>S.pad[n]??PB[n],hit=n=>on(id(n));if(hit('Pause'))state=='play'?pause():$('go').click();if(hit('Map'))toggleMap();
if(state=='play'){for(const[n,c]of[['Light','Mouse0'],['Heavy','Mouse2'],['Dodge','Space'],['Jump','KeyC'],['Use','KeyE'],['Throw','KeyF'],['Burst','KeyR'],['Lock','Tab'],['Weapon','KeyG']])if(hit(n))press(c);if(hit('Block'))blockAt=now;if(hit('Sprint'))sprintOn=!sprintOn;
yaw-=d(g.axes[2])*dt*2.8*S.psens*S.sx*(S.invx?-1:1);pitch=Math.max(-.2,Math.min(1.1,pitch+d(g.axes[3])*dt*1.8*S.psens*S.sy*(S.invy?-1:1)));
if(shake>.25&&S.vib&&g.vibrationActuator&&now-rum>.2){rum=now;g.vibrationActuator.playEffect('dual-rumble',{duration:120,strongMagnitude:S.vib,weakMagnitude:S.vib*.5})}}
prev=b;keys.pad=b[id('Block')];keys.padrun=b[id('Sprint')];return[d(g.axes[0]),d(g.axes[1])]}
let rum=0;
function collide(p,r){for(const[x,z,s]of solids){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d<s+r&&d){p.x=x+dx/d*(s+r);p.z=z+dz/d*(s+r)}}const d=Math.hypot(p.x,p.z);if(d>165){p.x*=165/d;p.z*=165/d}p.y=height(p.x,p.z)}
function update(dt,[ax,ay]){now+=dt;P.t+=dt;if(say_t>0&&(say_t-=dt)<=0)$('sub').textContent='';
if(P.hp<=0){P.speed=0;if(P.t>2)menu('You fell','The frost keeps what it takes.','Try again');return}
if(P.act&&P.act!='block'&&P.t>P.dur)P.act='';
const block=keys.KeyQ||keys.pad;if(block&&!P.act)go(P,'block',1);if(!block&&P.act=='block')P.act='';
let ix=(keys.KeyD|0)-(keys.KeyA|0)+ax,iz=(keys.KeyW|0)-(keys.KeyS|0)-ay;if(S.auto&&!keys.KeyS&&iz<=0)iz=1;
if(S.smooth){const k=1-Math.exp(-dt/S.smooth);P.ix=(P.ix||0)+(ix-(P.ix||0))*k;P.iz=(P.iz||0)+(iz-(P.iz||0))*k;ix=P.ix;iz=P.iz}
const il=Math.min(1,Math.hypot(ix,iz)),face=P.rig.g.rotation.y,free=!P.act||P.act=='block';
const sprint=S.toggle?sprintOn:keys.ShiftLeft||keys.padrun,walking=keys.KeyX||il<.6||P.act=='block';
let top=free&&il>.1?(swim?S.walk:walking?S.walk:sprint?S.sprint:S.run):0,a=face;
if(top){if(S.camrel)a=yaw+Math.atan2(-ix,iz);else{a=face-ix*S.turn*.25*dt;if(iz<0)top=-Math.min(top,S.walk);else if(!iz)top=0;P.rig.g.rotation.y=a}P.moveDir=a}
const tx=Math.sin(a)*top,tz=Math.cos(a)*top,dx=tx-(P.vx||0),dz=tz-(P.vz||0),gap=Math.hypot(dx,dz),rate=(top?sprint?S.sacc:S.accel:S.decel)*(jy>0?S.air:1)*dt,f=gap>rate?rate/gap:1;
P.vx=(P.vx||0)+dx*f;P.vz=(P.vz||0)+dz*f;
if(P.act=='dodge'){const m=P.moveDir??face;P.p.x+=Math.sin(m)*S.dspd*dt;P.p.z+=Math.cos(m)*S.dspd*dt;P.vx=P.vz=0}else{P.p.x+=P.vx*dt;P.p.z+=P.vz*dt}
P.speed=Math.hypot(P.vx,P.vz);
if(free&&S.camrel&&(top||lock)){const goal=lock?dirTo(P.p,lock.p):a,d=Math.atan2(Math.sin(goal-face),Math.cos(goal-face));P.rig.g.rotation.y=face+Math.sign(d)*Math.min(Math.abs(d),S.turn*dt)}
P.walk+=dt*P.speed*1.8;collide(P.p,.5);const air=jy>0;vy-=22*S.grav*dt;jy=Math.max(0,jy+vy*dt);if(air&&!jy&&vy<-4){P.land=.25;sfx(90,.12,'sine')}if(!jy&&vy<0)vy=0;P.p.y+=jy;swim=height(P.p.x,P.p.z)<-2.4&&jy<.1;if(swim){P.p.y=-2.3+Math.sin(now*3)*.08;P.p.x-=Math.sin(P.rig.g.rotation.y)*P.speed*dt*.4;P.p.z-=Math.cos(P.rig.g.rotation.y)*P.speed*dt*.4;if(P.speed&&R()<dt*8)burst(V(P.p.x,-1.2,P.p.z),0xbfe0ee,3)}
if(Math.hypot(P.p.x-60,P.p.z+57)<1.8&&(keys.KeyW||ay<-.5)){jy=Math.min(9.5,jy+4*dt);vy=0;if(jy>9&&!climbed){climbed=true;found.fill(1);say('From the tower you see every road. Map revealed.')}}
if(relic.visible&&relic.position.distanceTo(P.p)<2.5){relic.visible=false;rage=100;boost+=.2;say('The hidden relic. Your strikes grow stronger.')}
SITES.forEach(([n,x,z],i)=>{if(!found[i]&&Math.hypot(P.p.x-x,P.p.z-z)<28){found[i]=1;say('Discovered: '+n);if(i<4)[0,0,1].slice(0,i+1).forEach((k,j)=>add(k,x-6+j*5,z-5))}});
chests.forEach(c=>{if(c.visible&&c.position.distanceTo(P.p)<2.5){if(c.i==1&&lit<3){if(say_t<=0)say('Sealed. Strike the braziers: middle, west, east.');return}c.visible=false;P.hp=100;sfx(900,.6,'sine');if(c.i<3){owned[c.i+1]=1;equip(c.i+1);say(W[c.i+1].n+' found. Keys 1–4 switch weapons.')}else say('A warm ember. You are healed.')}});st=Math.min(100,st+dt*(P.act?6:22));
if(!P.hit&&P.t>P.dur*.5&&['light','heavy','fin'].includes(P.act)){P.hit=true;const f=P.rig.g.rotation.y;arc(P.p,f);
if(P.act=='fin'){damage(P.target,999,true);shake=.8}else{const q=W[weapon],n=(P.act=='heavy'?34:P.combo==0?22:14)*q.d*boost;foes.forEach(e=>{const a=dirTo(P.p,e.p)-f;if(e.p.distanceTo(P.p)<q.r&&(Math.cos(a)>.2||weapon==2&&P.act=='heavy'))damage(e,n,P.act=='heavy')})}
braz.forEach((o,i)=>{if(lit<3&&o.position.distanceTo(P.p)<3){if(order[lit]==i){lit++;o.material=glow;say('The brazier wakes.')}else if(o.material!=glow){lit=0;braz.forEach(b=>b.material=steel);say('Wrong flame. “Middle, west, east,” says the carving.')}}});
pots.forEach(o=>{if(o.visible&&o.position.distanceTo(P.p)<2.8){o.visible=false;burst(o.position,0xb07850,22);sfx(600,.2,'square')}})}
if(thrown){const s=thrown;s.t+=dt;if(s.t>.7)s.back=true;const hand=V(P.p.x,P.p.y+1.4,P.p.z),d=s.back?hand.clone().sub(s.m.position).normalize():s.v;s.m.position.addScaledVector(d,28*dt);
if(s.back&&!s.was){s.hits.clear();s.was=true}foes.forEach(e=>{if(!s.hits.has(e)&&Math.hypot(e.p.x-s.m.position.x,e.p.z-s.m.position.z)<1.4){s.hits.add(e);damage(e,18,false)}});
if(s.back&&s.m.position.distanceTo(hand)<1){scene.remove(s.m);P.rig.w.visible=true;thrown=null;sfx(800,.1)}}
for(const e of foes){e.t+=dt;e.speed=0;if(e.hp<=0){if(e.t>3)e.p.y-=dt;continue}
const d=e.p.distanceTo(P.p),a=dirTo(e.p,P.p),reach=1.6+e.rig.g.scale.x;if(e.act&&e.t>e.dur)e.act='';e.cd-=dt*S.aggro;
if(e.kind==2)brain(e,d,a,dt);else if(!e.act&&d<40){e.rig.g.rotation.y=a;const fury=e.kind==2&&e.hp<e.max/2;
if(d>reach||e.kind==0&&e.cd>.6&&d<5){const m=d>reach?a:a+1.57;e.speed=e.run*(fury?1.4:1);e.p.x+=Math.sin(m)*e.speed*dt;e.p.z+=Math.cos(m)*e.speed*dt}
else if(e.cd<=0){go(e,e.kind&&R()<.5?'heavy':'light',[.9,1.3,1][e.kind]);e.cd=(fury?.4:1.2)+R()*1.5;burst(V(e.p.x,e.p.y+2.6*e.rig.g.scale.x,e.p.z),e.act=='heavy'?0xff3020:0xffd060,5)}}
if(!e.hit&&(e.act=='light'||e.act=='heavy')&&e.t>e.dur*.6){e.hit=true;if(e.kind==2&&e.act=='heavy'){arc(e.p,a);shake=.5}
const range=reach+(e.kind==2&&e.act=='heavy'?2.5:.6);if(d<(e.aoe||range)&&!(e.aoe&&jy>.4)&&P.act!='dodge'&&P.act!='fin'){
if(P.act=='block'&&now-blockAt<.25){go(e,'stun',2);sfx(1200,.3,'square');burst(V(P.p.x,P.p.y+1.5,P.p.z),0xffe8a0,30);say('Parry.')}
else{let n=[8,16,22][e.kind]*(e.act=='heavy'?1.5:1);if(P.act=='block'&&e.act=='light'){n*=.15;st-=15;sfx(500,.1,'square')}else{go(P,'hurt',.35);sfx(130,.2);shake=.4}P.hp-=n*S.diff;if(P.hp<=0)go(P,'dead',99)}}}
for(const o of foes)if(o!=e&&o.hp>0){const q=e.p.distanceTo(o.p);if(q<1.4&&q)e.p.addScaledVector(e.p.clone().sub(o.p),dt*2/q)}
e.walk+=dt*e.speed*2;collide(e.p,.7)}
foes.filter(e=>e.hp<=0&&e.t>5).forEach(e=>scene.remove(e.rig.g));foes=foes.filter(e=>e.hp>0||e.t<=5);if(lock&&lock.hp<=0)lock=null;
if(!foes.length){if(wave<3)spawn();else if(wave==3){wave=4;say('The Jarl is ash. The wider valley is yours to explore.')}}
shards.forEach(s=>{if(s.visible&&s.position.distanceTo(P.p)<2.2){s.visible=false;got++;P.hp=100;sfx(900,.6,'sine');say(['Carved: “He promised us an end to hunger.”','Carved: “We gave him the sun to keep safe.”','Carved: “The lake froze with the boats still out.”','Carved: “His guards stopped sleeping. Then breathing.”','Carved: “Forgive us. We crowned him.”'][got-1])}})}
let last=0;
let cyaw=0;function frame(t){requestAnimationFrame(frame);if(S.fps&&t-last<[0,33,16][S.fps]-2)return;let dt=Math.min(.05,(t-last)/1000)||0;last=t;const axes=pad(dt);if(state=='pause'||state=='map')dt=0;if(stop>0){stop-=dt;dt*=.1}
if(state=='play')update(dt,axes);if(state=='end'){P.t+=dt;foes.forEach(e=>e.t+=dt)}
pose(t/1000,P,dt);if(P.land>0){P.land-=dt;P.rig.b.position.y-=Math.max(0,P.land)}
sky.position.copy(cam.position);$('quest').textContent=wave>3?'Explore the valley':'The Lost Summer: '+(wave==3?'defeat the Hollow Jarl':'clear the Hearth Ring');foes.forEach(e=>pose(t/1000,e,dt));
for(let i=fx.length;i--;){const f=fx[i];f.t-=dt;if(f.trail)f.o.material.opacity=f.t*3;else{f.v.y-=15*dt;f.o.position.addScaledVector(f.v,dt)}if(f.t<=0){if(f.trail){f.o.geometry.dispose();f.o.material.dispose()}scene.remove(f.o);fx.splice(i,1)}}
const a=snow.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*1.3;a.setY(i,y<0?25:y)}a.needsUpdate=true;flakes.position.set(P.p.x,0,P.p.z);
shards.forEach(s=>s.rotation.y+=dt);water.position.y=-1.3+Math.sin(t/900)*.05;
if(lock&&state=='play'&&S.lockcam){const d=Math.atan2(Math.sin(dirTo(P.p,lock.p)-yaw),Math.cos(dirTo(P.p,lock.p)-yaw));yaw+=d*(S.lockcam==2?1:Math.min(1,dt*2.5))}
cyaw+=Math.atan2(Math.sin(yaw-cyaw),Math.cos(yaw-cyaw))*(1-Math.exp(-dt*S.rsm));
const look=V(P.p.x,P.p.y+S.camh,P.p.z),dist=P.act=='fin'?3.2:foes.some(e=>e.hp>0&&e.p.distanceTo(P.p)<14)?S.cdist:S.dist,cy=cyaw+(P.act=='fin'?1.2:0);
const want=V(look.x-Math.sin(cy)*dist*Math.cos(pitch)+Math.cos(cy)*S.side,look.y+Math.sin(pitch)*dist,look.z-Math.cos(cy)*dist*Math.cos(pitch)-Math.sin(cy)*S.side);
if(state=='menu'){want.set(Math.sin(t/9000)*26,9,Math.cos(t/9000)*26);look.set(0,3,0)}
else if(intro>0){intro-=dt;const boss=wave==3&&foes[0];if(boss){look.copy(boss.p).y+=3;want.set(boss.p.x-4,boss.p.y+2,boss.p.z-7)}else{const k=intro/5;want.lerp(V(30*k,22*k+4,-30*k),k)}}
want.y=Math.max(want.y,height(want.x,want.z)+.6);cam.position.lerp(want,state=='menu'?1:1-Math.exp(-dt*S.follow));
cam.position.x+=(R()-.5)*shake*S.shake*(dt>0);cam.position.y+=(R()-.5)*shake*S.shake*(dt>0);shake=Math.max(0,shake-dt*2);cam.lookAt(look);
day=(day+dt/360)%1;const el=Math.sin(day*6.283),lum=Math.max(0,Math.min(1,el*2+.4)),rain=Math.hypot(P.p.x-92,P.p.z-30)<45;
scene.background.set(0x0d1626).lerp(new T.Color(rain?0x59656d:0x8aa3bd),lum);scene.fog.color.copy(scene.background);sky.material.uniforms.low.value.copy(scene.background);sky.material.uniforms.top.value.set(0x03060d).lerp(new T.Color(0x2c4a70),lum);sky.material.uniforms.sd.value.set(Math.cos(day*6.283),.15+Math.abs(el)*.6,.6).normalize();scene.fog.density=(rain?.014:.008)*S.fog;sun.intensity=.25+1.5*lum*(rain?.5:1);sun.color.set(el<.3&&lum>.1?0xffa668:lum>.1?0xffe3bd:0x8fa8ff);
flakes.material.size=rain?.05:.09;flakes.material.color.set(rain?0x8fb8d8:0xffffff);if(rain)for(let i=0;i<a.count;i++){const y=a.getY(i)-dt*18;a.setY(i,y<0?25:y)}
if(!big&&mm.width!=140)mm.width=mm.height=140;drawMap();
sun.position.set(P.p.x+Math.cos(day*6.283)*35,8+Math.abs(el)*35,P.p.z+18);sun.target.position.copy(P.p);rim.position.set(2*P.p.x-cam.position.x,P.p.y+6,2*P.p.z-cam.position.z);rim.target.position.copy(P.p);
$('hp').style.width=Math.max(0,P.hp)+'%';$('st').style.width=Math.max(0,st)+'%';$('rg').style.width=rage+'%';
$('info').textContent=`Wave ${Math.min(wave||1,3)} of 3, ${W[weapon].n}, explored ${found.filter(x=>x).length+chests.filter(c=>!c.visible).length}/9, shards ${got}/5`+(foes.some(e=>e.act=='stun')?', press E to finish':'')+(lock?', locked on':'');
const b=foes.find(e=>e.kind==2);$('boss').style.display=b?'block':'none';if(b)$('bh').style.width=Math.max(0,b.hp/b.max*100)+'%';
life(dt,t/1000);extras(dt);models();animHero();animDemon();camClip();gfx();comp&&S.bloom&&S.q>0?comp.render():ren.render(scene,cam)}

/* boss duel upgrade */
const glowM=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false});
function aura(c,r,h){const n=90,g=new T.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){const q=R()*6.283;p.set([Math.cos(q)*r*(.6+R()*.5),R()*h,Math.sin(q)*r*(.6+R()*.5)],i*3)}g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({color:c,size:.09,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.frustumCulled=false;o.userData.h=h;scene.add(o);return o}
const pa=aura(0x3fa9ff,.7,2.4),ba=aura(0xff5a14,1.8,5),core=new T.PointLight(0xff5a14,2,12),ring=new T.Mesh(new T.RingGeometry(.92,1,48),glowM(0xff3010));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(core,ring);
let boss=null,rageT=0,cool=[0,0,0],spam=0,was='';
spawn=function(){wave=3;add(2,0,13);boss=foes[foes.length-1];boss.hp=boss.max=1400;boss.rig.g.scale.multiplyScalar(1.35);intro=3;sfx(50,2);say('The Hollow Jarl wakes.')};
function brain(e,d,a,dt){const ph=e.hp>e.max*.66?0:e.hp>e.max*.33?1:2;e.rig.g.rotation.y=a;
if(e.act)return;e.aoe=0;
const punish=spam>2.2&&d<5;
if(e.cd<=0&&(d<4.5||punish||ph&&d<9&&R()<.02)){const slam=punish||d>4.5||R()<.2+ph*.12;go(e,slam?'heavy':'light',(slam?1.5:1)-ph*.15);if(slam)e.aoe=5+ph;e.cd=2.2-ph*.6+R();spam=0;sfx(slam?55:140,.4);return}
let m=null,v=e.run*(1+ph*.2);if(d>7)m=a;else if(d<2.5)m=a+Math.PI;else{m=a+(Math.sin(now*.4)>0?1.57:-1.57);if(e.cd<.5)m=a;else v*=.55}
e.speed=v;e.p.x+=Math.sin(m)*v*dt;e.p.z+=Math.cos(m)*v*dt}
input.nova=()=>{if(rage<100||rageT>0)return;rageT=10;boost*=1.6;shake=.9;sfx(70,1.5,'sawtooth');burst(V(P.p.x,P.p.y+1,P.p.z),0xff2a10,150);say('Rage.')};
const links=Array.from({length:28},()=>{const o=new T.Mesh(new T.TorusGeometry(.11,.035,6,10),mat(0x8a8f99,{metalness:.9,roughness:.3,emissive:0x1b5fd0}));o.visible=false;scene.add(o);return o});let wt=0;
function hitArea(r,n,cone){const f=P.rig.g.rotation.y;foes.forEach(e=>{if(e.p.distanceTo(P.p)<r&&Math.cos(dirTo(P.p,e.p)-f)>cone)damage(e,n*boost,true)})}
function skill(i){if(state!='play'||cool[i]>0||P.hp<=0||(P.act&&P.act!='block')||st<20)return;st-=20;cool[i]=[3,6,8][i];if(lock||boss)P.rig.g.rotation.y=dirTo(P.p,(lock||boss).p);go(P,'heavy',.7);P.hit=true;shake=.4;
if(i==0){wt=.5;sfx(500,.3,'sawtooth');setTimeout(()=>hitArea(9,30,.8),220)}
if(i==1){sfx(45,.8);arc(P.p,0);burst(P.p.clone(),0xffa040,80);shake=.9;hitArea(5,55,-1)}
if(i==2){sfx(220,.7,'sine');for(let k=1;k<9;k++)setTimeout(()=>burst(V(P.p.x+Math.sin(P.rig.g.rotation.y)*k*1.5,P.p.y+1,P.p.z+Math.cos(P.rig.g.rotation.y)*k*1.5),0x4fc8ff,18),k*40);setTimeout(()=>hitArea(13,40,.9),250)}}
const bar=document.createElement('div');bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom));display:flex;gap:10px;z-index:4';
const btn=['Whip','Slam','Wave'].map((n,i)=>{const b=document.createElement('button');b.style.cssText='width:58px;height:58px;border-radius:50%;border:1px solid #b89a62;background:#120d0bcc;color:#eadfc8;font:600 13px Georgia,serif;touch-action:none';b.textContent=n;b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();skill(i)};bar.append(b);return b});document.body.append(bar);
addEventListener('keydown',e=>{const i=['Digit5','Digit6','Digit7'].indexOf(e.code);if(i>=0)skill(i)});
function extras(dt){
owned.fill(true);[...chests,...shards,...pots,...braz].forEach(o=>o.visible=false);SITES.length=1;
if(P.act!=was&&(P.act=='light'||P.act=='heavy'))spam++;was=P.act;spam=Math.max(0,spam-dt*.6);
if(rageT>0){rageT-=dt;rage=Math.max(0,rageT*10);if(rageT<=0)boost/=1.6}
cool=cool.map((c,i)=>{c=Math.max(0,c-dt);btn[i].style.opacity=c?.35:1;return c});bar.style.display=state=='play'?'flex':'none';
for(const[o,t,sp]of[[pa,P,1],[ba,boss,.7]]){o.visible=!!t&&t.hp>0;if(!o.visible)continue;o.position.copy(t.p);o.rotation.y+=dt*2;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,(q.getY(i)+dt*sp*(rageT>0?3:1))%o.userData.h);q.needsUpdate=true}
pa.material.color.set(rageT>0?0xff2a10:0x3fa9ff);pa.material.size=rageT>0?.16:.07;
if(boss){core.visible=boss.hp>0;core.position.copy(boss.p).y+=3;core.intensity=2+Math.sin(now*5)+(boss.hp<boss.max/3?2:0);ring.visible=!!boss.aoe&&boss.act=='heavy'&&!boss.hit;if(ring.visible){ring.position.copy(boss.p).y+=.15;ring.scale.setScalar(boss.aoe);ring.material.opacity=.2+boss.t/boss.dur}
$('quest').textContent=boss.hp>0?'Defeat the Hollow Jarl':'The Jarl has fallen'}
wt=Math.max(0,wt-dt);const f=P.rig.g.rotation.y,ext=Math.sin((1-wt*2)*Math.PI);links.forEach((o,i)=>{o.visible=wt>0;const k=i/27*9*ext,w=Math.sin(i*.45-wt*25)*(i/27)*1.2*wt*2;o.position.set(P.p.x+Math.sin(f)*k+Math.cos(f)*w,P.p.y+1.3+Math.sin(i*.2)*.3,P.p.z+Math.cos(f)*k-Math.sin(f)*w);o.rotation.set(i%2*1.57,f,0)})}

/* imported models */
window.createImageBitmap=undefined;
const glb=(b,cb)=>new T.GLTFLoader().parse(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});cb(g.scene)},e=>say('A model failed to load.'));
function fit(m,h){const b=new T.Box3().setFromObject(m),c=b.getCenter(V(0,0,0)),k=h/(b.max.y-b.min.y),w=new T.Group();m.position.set(-c.x,-b.min.y,-c.z);w.add(m);w.scale.setScalar(k);return w}
let demon=null,temple=null,dw=null;
glb(A['0977ec8223'],m=>{const b=new T.Box3().setFromObject(m);temple=fit(m,(b.max.y-b.min.y)*30);temple.rotation.y=Math.PI;temple.position.y=height(0,0)-.1;scene.add(temple)});
glb(A['b65b506318'],m=>{dw=fit(rigDemon(m),6);demon=new T.Group();demon.add(dw);const h=(new T.Box3().setFromObject(dw)).max.y;for(const x of[-.13,.13]){const eye=new T.Mesh(new T.SphereGeometry(.07,8,8),glowM(0xffb020));eye.position.set(x,h*.82,h*.085);demon.add(eye)}});
function models(){if(temple){const d=Math.hypot(P.p.x,P.p.z);if(d>16){P.p.x*=16/d;P.p.z*=16/d}}
if(!boss||!demon)return;const g=boss.rig.g;if(demon.parent!=g){g.children.forEach(c=>c.visible=false);g.add(demon);demon.scale.setScalar(1/g.scale.x)}
const k=boss.act?Math.min(1,boss.t/boss.dur):0,atk=boss.act=='light'||boss.act=='heavy';
dw.parent.rotation.x=0;dw.rotation.x=boss.hp<=0?-Math.min(1.5,boss.t):atk?(k<.6?-.3*k:.45*(1-k)*2):0;dw.rotation.z=Math.sin(boss.walk)*.05;dw.position.y=Math.abs(Math.sin(boss.walk))*.2+(boss.act=='heavy'&&k<.6?Math.sin(k/.6*3.14)*1.2:0)}

/* custom axe */
let axe=null;const arm0=arm;arm=(g,i)=>{arm0(g,i);if(i==1&&axe){g.clear();g.add(axe.clone())}};
glb(A['13da5ddcc8'],m=>{axe=m;owned[1]=1;weapon=1;arm(P.rig.w,1)});

/* graphics presets, dynamic resolution, benchmark */
const es=new T.Scene();es.background=new T.Color(0x26344a);
for(const[c,x,y,z,r]of[[0xffc27a,20,14,8,7],[0x7fa8ff,-18,10,-12,9],[0xff6a20,0,-4,22,6],[0xdfe8ff,0,25,0,8]]){const o=new T.Mesh(new T.SphereGeometry(r,16,8),new T.MeshBasicMaterial({color:c}));o.position.set(x,y,z);es.add(o)}
const envMap=new T.PMREMGenerator(ren).fromScene(es,.04).texture;
const PRE={Low:{q:0,sh:0,bloom:false,env:false},Medium:{q:1,sh:1024,bloom:false,env:true},High:{q:2,sh:2048,bloom:true,env:true},Ultra:{q:3,sh:4096,bloom:true,env:true}};
let G={name:'High',...PRE.High,dyn:true},dyn=1,times=[],prevT=0,bench=null,tick=0,result='';
try{G=Object.assign(G,JSON.parse(localStorage.getItem('gfx')||'{}'))}catch(e){}
function res(){const r=Math.min(devicePixelRatio,[.75,1,1.5,2][G.q])*dyn;ren.setPixelRatio(r);ren.setSize(innerWidth,innerHeight);if(comp){comp.setPixelRatio&&comp.setPixelRatio(r);comp.setSize(innerWidth,innerHeight)}}
function setG(){S.q=G.q;S.bloom=G.bloom;apply();scene.environment=G.env?envMap:null;sun.castShadow=G.sh>0;const n=Math.min(G.sh||512,ren.capabilities.maxTextureSize);if(sun.shadow.mapSize.x!=n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
const an=G.q>1?ren.capabilities.getMaxAnisotropy():1;scene.traverse(o=>{if(o.material){const m=o.material;if(m.map){m.map.anisotropy=an;m.map.needsUpdate=!!m.map.image}m.needsUpdate=true}});res();try{localStorage.setItem('gfx',JSON.stringify(G))}catch(e){}}
const gl=ren.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info'),gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'hidden by browser';
const ui=document.createElement('div');ui.style.cssText='position:fixed;right:8px;top:calc(8px + env(safe-area-inset-top));z-index:30;font:12px system-ui,sans-serif;color:#eadfc8;background:#100c0ae6;border:1px solid #806b45;border-radius:8px;padding:8px;max-width:220px';
ui.innerHTML='<button id="gT">Graphics</button> <span id="gF"></span><div id="gP" hidden><p>Preset <select id="gS"><option>Low<option>Medium<option>High<option>Ultra<option>Custom</select></p><p>Resolution <select id="gq"><option value="0">0.75×<option value="1">1×<option value="2">1.5×<option value="3">2×</select></p><p>Shadows <select id="gsh"><option value="0">Off<option value="1024">1K<option value="2048">2K<option value="4096">4K</select></p><p><label><input type="checkbox" id="gbloom"> Bloom</label> <label><input type="checkbox" id="genv"> Reflections</label></p><p><label><input type="checkbox" id="gdyn"> Dynamic resolution</label></p><button id="gB">Run 15 s benchmark</button><p id="gR"></p></div>';
document.body.append(ui);ui.onpointerdown=e=>e.stopPropagation();
const q=id=>ui.querySelector('#'+id);
function sync(){q('gS').value=G.name;q('gq').value=G.q;q('gsh').value=G.sh;for(const k of['bloom','env','dyn'])q('g'+k).checked=G[k]}
q('gT').onclick=()=>q('gP').hidden=!q('gP').hidden;
q('gS').onchange=e=>{G.name=e.target.value;Object.assign(G,PRE[G.name]);dyn=1;sync();setG()};
for(const k of['q','sh','bloom','env','dyn'])q('g'+k).onchange=e=>{G[k]=e.target.type=='checkbox'?e.target.checked:+e.target.value;G.name='Custom';dyn=1;sync();setG()};
q('gB').onclick=()=>{bench={t:0,f:[]};q('gR').textContent='Fight the boss while this runs.'};
function gfx(){const n=performance.now(),d=n-prevT;prevT=n;if(d>500||d<=0)return;times.push(d);
if(++tick==120)setG();
if(bench&&state=='play'){bench.f.push(d);bench.t+=d;if(bench.t>15000){const f=bench.f.slice().sort((a,b)=>b-a),low=f.slice(0,Math.ceil(f.length/100));result=`Average ${(1000*f.length/bench.t).toFixed(0)} FPS, 1% low ${(1000*low.length/low.reduce((a,b)=>a+b)).toFixed(0)} FPS. ${G.name}, ${ren.domElement.width}×${ren.domElement.height}, shadows ${G.sh||'off'}, bloom ${G.bloom?'on':'off'}. GPU: ${gpu}`;bench=null;q('gR').textContent=result}}
if(times.length>=60){const fps=1000*times.length/times.reduce((a,b)=>a+b);times=[];q('gF').textContent=fps.toFixed(0)+' FPS, '+G.name;if(G.dyn&&!bench){const nd=fps<50?Math.max(.6,dyn-.1):fps>57?Math.min(1,dyn+.05):dyn;if(nd!=dyn){dyn=nd;res()}}}}
addEventListener('resize',res);sync();setG();

/* skinned hero */
const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const hg=new T.BufferGeometry();[['position',new Float32Array(bin(A['8de7152d96'])),3],['uv',new Float32Array(bin(A['e5925f5a6f'])),2],['skinWeight',new Float32Array(bin(A['5bb05f77c1'])),4],['skinIndex',new Uint16Array(bin(A['02f045ffe9'])),4]].forEach(([n,a,s])=>hg.setAttribute(n,new T.BufferAttribute(a,s)));hg.setIndex(new T.BufferAttribute(new Uint32Array(bin(A['fc94070525'])),1));hg.computeVertexNormals();
const htex=new T.Texture(),himg=new Image();htex.flipY=false;htex.encoding=T.sRGBEncoding;himg.onload=()=>{htex.image=himg;htex.needsUpdate=true};himg.src=A['8817df45ad'];
const hero=new T.SkinnedMesh(hg,new T.MeshStandardMaterial({map:htex,roughness:.6,skinning:true,side:T.DoubleSide}));hero.castShadow=true;hero.frustumCulled=false;
const J=[[0.0, 0.95, 0.0], [0.0, 1.12, 0.0], [0.0, 1.55, 0.0], [-0.2, 1.43, 0.0], [-0.34, 1.17, 0.0], [0.2, 1.43, 0.0], [0.34, 1.17, 0.0], [-0.1, 0.93, 0.0], [-0.11, 0.5, 0.0], [0.1, 0.93, 0.0], [0.11, 0.5, 0.0]],par=[-1, 0, 1, 1, 3, 1, 5, 0, 7, 0, 9],bones=J.map(()=>new T.Bone());bones.forEach((o,i)=>{const p=par[i];o.position.fromArray(J[i]);if(p>=0){o.position.sub(V(...J[p]));bones[p].add(o)}});hero.add(bones[0]);hero.updateMatrixWorld(true);hero.bind(new T.Skeleton(bones));
const heroG=new T.Group(),hand=new T.Group();heroG.add(hero);hand.position.set(-.16,-.3,0);bones[4].add(hand);let inG=false;
let ph=0,pt=0,lastPose=null;function animHero(){const dt=Math.min(.05,Math.max(0,now-pt));pt=now;if(!inG){P.rig.g.children.forEach(c=>c.visible=false);P.rig.g.add(heroG);hand.add(P.rig.w);inG=true}
heroG.scale.setScalar(1.05/P.rig.g.scale.x*1);P.rig.w.position.set(0,0,0);P.rig.w.rotation.set(1.3,0,0);
const [hp,ch,hd,aR,fR,aL,fL,tR,sR,tL,sL]=bones,k=P.act?Math.min(1,P.t/P.dur):0,m=Math.min(1,P.speed/4),A=.4+.35*Math.min(1,P.speed/7);ph+=dt*P.speed*Math.PI/(2*Math.sin(A));const s=Math.sin(ph);
bones.forEach(o=>o.rotation.set(0,0,0));hp.position.y=J[0][1]+Math.abs(s)*.05*m;heroG.rotation.x=0;heroG.position.y=0;
tR.rotation.x=s*A*m;tL.rotation.x=-s*A*m;sR.rotation.x=(.5-.5*Math.cos(ph))*m;sL.rotation.x=(.5+.5*Math.cos(ph))*m;if(jy>.05){tR.rotation.x=-.8;tL.rotation.x=-.3;sR.rotation.x=1.2;sL.rotation.x=.7}
ch.rotation.x=.18*m;aL.rotation.x=s*.5*m;aR.rotation.x=-s*.25*m;fR.rotation.x=-.5;fL.rotation.x=-.25;ch.position.y=J[1][1]-J[0][1]+Math.sin(now*2)*.006;
if(P.act=='light'||P.act=='heavy'||P.act=='fin'){const up=k<.4?k/.4:0,dn=k>=.4?Math.min(1,(k-.4)/.2):0;aR.rotation.x=k<.4?-2.7*up:-2.7+2.6*dn;fR.rotation.x=-.4-.7*up;ch.rotation.y=k<.4?-.6*up:-.6+1.1*dn;ch.rotation.x=.3*dn*(1-k)*2;if(P.act!='light'){aL.rotation.x=aR.rotation.x*.8;hp.position.y-=.18*dn*(1-k)}}
if(P.act=='block'){aR.rotation.x=aL.rotation.x=-1.1;fR.rotation.x=fL.rotation.x=-1.3}
if(P.act=='hurt'){ch.rotation.x=-.35*Math.sin(k*3.14);hd.rotation.x=-.3*Math.sin(k*3.14)}
if(P.act=='dodge'){heroG.rotation.x=k*6.283;heroG.position.y=Math.sin(k*3.14)*.9;tR.rotation.x=tL.rotation.x=-1.6;sR.rotation.x=sL.rotation.x=1.9}
const f=1-Math.exp(-dt*18);if(lastPose)bones.forEach((o,i)=>{for(const a of["x","y","z"])o.rotation[a]=lastPose[i][a]+(o.rotation[a]-lastPose[i][a])*f});lastPose=bones.map(o=>({x:o.rotation.x,y:o.rotation.y,z:o.rotation.z}));
if(P.hp<=0){heroG.rotation.x=-Math.min(1.55,P.t*2);heroG.position.y=.15}}

/* demon skeleton, menu, camera collision */
let dRig=null;
function rigDemon(m){m.updateMatrixWorld(true);const list=[];m.traverse(o=>{if(o.isMesh)list.push(o)});const all=new T.Box3();list.forEach(o=>{o.geometry=o.geometry.clone().applyMatrix4(o.matrixWorld);o.geometry.computeBoundingBox();all.union(o.geometry.boundingBox)});
const H=all.max.y-all.min.y,y0=all.min.y,g=new T.Group(),rigs=[];
const J=[[0,.5,0],[-.1,.72,-.05],[.1,.72,-.05],[-.08,.45,0],[.08,.45,0]].map(a=>V(a[0]*H,y0+a[1]*H,a[2]*H));
const sm=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
for(const o of list){const p=o.geometry.attributes.position,ji=[],w=[];for(let i=0;i<p.count;i++){const x=p.getX(i)/H,y=(p.getY(i)-y0)/H,z=p.getZ(i)/H;let b=0,k=0;
if(z<-.035&&Math.abs(x)>.08&&y>.12){b=x<0?1:2;k=sm(.08,.2,Math.abs(x))}else if(y<.47&&Math.abs(x)<.2){b=x<0?3:4;k=sm(.47,.36,y)}ji.push(b,0,0,0);w.push(k,1-k,0,0)}
o.geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(ji,4));o.geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));o.material.skinning=true;
const mesh=new T.SkinnedMesh(o.geometry,o.material),bones=J.map((q,i)=>{const b=new T.Bone();b.position.copy(q);if(i)b.position.sub(J[0]);return b});bones.slice(1).forEach(b=>bones[0].add(b));mesh.add(bones[0]);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true;g.add(mesh);rigs.push(bones)}
dRig=rigs;return g}
function animDemon(){if(!dRig||!boss)return;const atk=boss.act=='light'||boss.act=='heavy',flap=atk?.7*Math.sin(Math.min(1,boss.t/boss.dur)*3.14):.18*Math.sin(now*2),s=Math.sin(boss.walk*1.5)*(boss.speed?.35:0);
for(const b of dRig){b[1].rotation.y=flap;b[2].rotation.y=-flap;b[3].rotation.x=s;b[4].rotation.x=-s}}
const ray=new T.Raycaster();
function camClip(){if(!temple||state!='play')return;const from=V(P.p.x,P.p.y+1.6,P.p.z),d=cam.position.clone().sub(from),len=d.length();ray.set(from,d.normalize());ray.far=len;const h=ray.intersectObject(temple,true)[0];if(h)cam.position.copy(from).addScaledVector(d,Math.max(.8,h.distance-.3))}
const st2=document.createElement('style');st2.textContent=`#menu>*:not(#title):not(#go):not(#panel):not(#gear){display:none!important}#menu{background:radial-gradient(ellipse at 50% 110%,#7a2a0e 0,#1a0d12 45%,#05060a 100%);background-size:100% 100%;animation:ember 7s ease-in-out infinite alternate}@keyframes ember{to{background-size:130% 125%}}
#title{position:absolute;top:14%;left:0;right:0;text-align:center;margin:0;font:700 clamp(44px,13vw,110px) Georgia,serif;letter-spacing:.06em;color:#eadfc8;text-shadow:0 0 30px #c2481a}
#go{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:600 24px Georgia,serif;padding:14px 56px;background:#140c0acc;color:#eadfc8;border:1px solid #b89a62}
#gear{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top));padding:10px 16px;background:#140c0acc;color:#eadfc8;border:1px solid #b89a62}
#panel{display:none!important;position:absolute;inset:70px 8px 8px;overflow:auto;background:#100b09;z-index:5;padding:10px}#panel.open{display:block!important}`;document.head.append(st2);
const gear=document.createElement('button');gear.id='gear';gear.textContent='Settings';$('menu').append(gear);gear.onclick=()=>{const o=$('panel').classList.toggle('open');gear.textContent=o?'Close':'Settings'};
$('go').textContent='Play';ui.style.cssText='position:static;font:13px system-ui;color:#eadfc8;margin-top:12px';$('panel').append(ui);
$('save').addEventListener('click',()=>{G.q=S.q;G.bloom=!!S.bloom;G.name='Custom';sync();res()});

/* boss reactions, dive attack, victory */
let poise=0,seen=false,won=false;
const dmg0=damage;damage=function(e,n,heavy){if(e!==boss)return dmg0(e,n,heavy);if(e.hp<=0||e.act=='dodge')return;
if(n==999)n=250;if(e.act=='block'){if(!heavy){sfx(900,.08,'square');burst(V(e.p.x,e.p.y+2,e.p.z),0xffe0a0,10);return}n*=.5}
e.hp-=n;rage=Math.min(100,rage+n*.25);stop=.06;shake=heavy?.35:.15;sfx(heavy?110:180,.18);burst(V(e.p.x,e.p.y+2.5,e.p.z),0xff5020);
if(e.hp<=0){e.aoe=0;go(e,'dead',99);sfx(70,1.5);return}if(e.act!='stun'){poise+=n;if(poise>240){poise=0;e.aoe=0;e.fly=false;go(e,'stun',2.4);say('The Jarl staggers. Strike now.')}}};
const brain0=brain;brain=function(e,d,a,dt){poise=Math.max(0,poise-dt*12);
if(e.act!='heavy')e.fly=false;
if(e.fly){e.rig.g.rotation.y=a;if(e.t<e.dur*.6&&d>2){e.p.x+=Math.sin(a)*11*dt;e.p.z+=Math.cos(a)*11*dt}return}
if(e.act=='dodge'){const m=a+Math.PI+e.side;e.p.x+=Math.sin(m)*9*dt;e.p.z+=Math.cos(m)*9*dt;return}
const attacking=P.act=='light'||P.act=='heavy';
if(attacking&&!seen&&!e.act&&d<5){const r=R(),low=e.hp<e.max*.5;if(r<(low?.3:.22)){go(e,'block',.9);return}if(r<(low?.55:.38)){e.side=R()<.5?.8:-.8;go(e,'dodge',.4);seen=true;return}}
seen=attacking;
if(!e.act&&e.cd<=0&&d>6&&e.hp<e.max*.66){go(e,'heavy',2.2);e.fly=true;e.aoe=5;e.cd=3;sfx(60,1.2,'sawtooth');say('The Jarl takes wing.');return}
brain0(e,d,a,dt)};
const demon0=animDemon;animDemon=function(){demon0();if(!won&&boss&&boss.hp<=0&&boss.t>3.5&&state=='play'){won=true;menu('Victory','','Play again')}
if(!dRig||!boss)return;const act=boss.act,k=Math.min(1,boss.t/boss.dur),fly=boss.fly&&act=='heavy';
dw.position.x=0;if(act=='stun'){dw.rotation.x=.35;dw.rotation.z=Math.sin(now*6)*.06}if(act=='block')dw.rotation.x=.15;if(act=='dodge')dw.rotation.z=(boss.side||0)*.4*Math.sin(k*3.14);
if(fly)dw.position.y=k<.6?Math.sin(k/.6*3.14)*4:0;
for(const b of dRig){for(const i of[1,2]){const s=i==1?1:-1;b[i].rotation.z=act=='stun'||boss.hp<=0?s*.5:0;if(act=='block')b[i].rotation.y=s*1.3;if(fly&&k<.6)b[i].rotation.y=s*Math.sin(now*14)*.7}if(fly&&k<.6){b[3].rotation.x=b[4].rotation.x=.5}}};
/* graphics upgrade */
(()=>{
const lat=(x,y,L,s)=>{let n=((x%L)*374761+(y%L)*668265+s*9973)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
const noise=(u,v,L,s)=>{const x=u*L,y=v*L,i=x|0,j=y|0;let a=x-i,b=y-j;a*=a*(3-2*a);b*=b*(3-2*b);const p=lat(i,j,L,s),r=lat(i,j+1,L,s);return(p+(lat(i+1,j,L,s)-p)*a)*(1-b)+(r+(lat(i+1,j+1,L,s)-r)*a)*b};
const canvas=(N,f)=>{const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),d=g.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=f(x,y);d.data.set([p[0],p[1],p[2],255],(y*N+x)*4)}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
function pbr(N,L,seed,{sx=1,crack=0,str=3,lo=130,hi=235,r=.85}={}){const h=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0,a=.5,l=L;for(let o=0;o<5;o++){v+=a*noise(x/N,y/N,l*(o<3?sx:1),seed+o);a*=.55;l*=2}if(crack){const k=Math.abs(noise(x/N,y/N,L,seed+9)-.5);if(k<.025)v-=(.025-k)*crack}h[y*N+x]=v}
const H=(x,y)=>h[((y+N)%N)*N+(x+N)%N],g=v=>[v,v,v];
const map=canvas(N,(x,y)=>g(lo+(hi-lo)*Math.max(0,Math.min(1,(H(x,y)-.25)*1.8))+(lat(x,y,N,seed)-.5)*18));map.encoding=T.sRGBEncoding;
return{map,normalMap:canvas(N,(x,y)=>{const n=V((H(x-1,y)-H(x+1,y))*str*N/128,(H(x,y+1)-H(x,y-1))*str*N/128,1).normalize();return[(n.x+1)*127.5,(n.y+1)*127.5,(n.z+1)*127.5]}),roughnessMap:canvas(N,(x,y)=>g(255*Math.min(1,r+(.5-H(x,y))*.5)))}}
const use=(m,set,rep,o={})=>{for(const k in set){const t=set[k].clone();t.needsUpdate=true;t.repeat.set(rep,rep);m[k]=t}m.bumpMap=null;m.flatShading=false;m.roughness=1;Object.assign(m,o);m.needsUpdate=true};
const rock=pbr(1024,6,3,{crack:9}),soil=pbr(1024,10,20,{str:2.5,lo:160}),wood=pbr(512,4,40,{sx:6,str:4,lo:110}),metal=pbr(512,8,60,{str:1,lo:170,r:.45}),hide=pbr(512,32,80,{str:2});
use(stone,rock,1);use(bark,wood,2);use(steel,metal,1);use(leather,hide,3);use(fur,hide,4);
const ground=scene.children.find(o=>o.geometry===tg);use(ground.material,soil,70);
ground.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.55+texture2D(map,vUv*.071).g*.9;')};
{const p=tg.attributes.position,n=tg.attributes.normal,c=tg.attributes.color,white=new T.Color(0xc9d3dc),dirt=new T.Color(0x4f4838),cliff=new T.Color(0x55585c),k=new T.Color(),ss=T.MathUtils.smoothstep;for(let i=0;i<p.count;i++){const x=p.getX(i)+700,z=p.getZ(i)+700,f=noise(x/1400,z/1400,90,5)*.7+noise(x/1400,z/1400,330,6)*.3;k.copy(dirt).lerp(white,ss(f+p.getY(i)*.012,.44,.62)).lerp(cliff,ss(1-n.getY(i),.08,.28));c.setXYZ(i,k.r,k.g,k.b)}c.needsUpdate=true}
scene.updateMatrixWorld(true);const list=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material===stone)list.push(o)});
for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),p=g.attributes.position,uv=g.attributes.uv;if(!uv)continue;for(let i=0;i<p.count;i+=3){const v=[0,1,2].map(j=>V().fromBufferAttribute(p,i+j).applyMatrix4(o.matrixWorld)),n=V().subVectors(v[1],v[0]).cross(V().subVectors(v[2],v[0])),X=Math.abs(n.x),Y=Math.abs(n.y),Z=Math.abs(n.z),up=Y>X&&Y>Z;v.forEach((w,j)=>uv.setXY(i+j,(up||X<=Z?w.x:w.z)/4,(up?w.z:w.y)/4))}o.geometry=g}
const inst=scene.children.filter(o=>o.isInstancedMesh),shape=(g,f)=>{const p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
inst[3].geometry=shape(new T.IcosahedronGeometry(1,3),v=>{v.multiplyScalar(.9+.5*Math.sin(v.x*2.3+v.y*3.1)*Math.sin(v.z*2.7+1)+.2*Math.sin(v.x*7+v.z*5)*Math.sin(v.y*8));v.y*=.7});
for(const[i,r,h]of[[1,1.9,3.6],[2,1.4,3]])inst[i].geometry=shape(new T.ConeGeometry(r,h,22,8,true),v=>{const t=v.y/h+.5,a=Math.atan2(v.z,v.x),k=(.55+.65*(1-(t*4)%1))*(1+.22*Math.sin(a*11+t*30));v.x*=k;v.z*=k;v.y-=.16*Math.abs(Math.sin(a*7))});
use(leaf,hide,3,{side:T.DoubleSide,color:new T.Color(0x35503f)});
const time={value:0},bp=[];for(let b=0;b<6;b++){const a=b*2.4,cx=Math.cos(a)*.22*(b%3),cz=Math.sin(a)*.22*(b%3),dx=Math.cos(a*1.7)*.035,dz=Math.sin(a*1.7)*.035,A=[cx-dx,-.35,cz-dz],B=[cx+dx,-.35,cz+dz],C=[cx+dz*4,.25+(b%4)*.12,cz-dx*4];bp.push(...A,...B,...C,...B,...A,...C)}
const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(bp,3));gg.setAttribute('normal',new T.Float32BufferAttribute(bp.map((_,i)=>i%3==1?1:0),3));grass.geometry=gg;
tuft.flatShading=false;tuft.color.set(0x8c8a5e);tuft.onBeforeCompile=s=>{s.uniforms.uT=time;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(uT*2.+instanceMatrix[3].x+instanceMatrix[3].z*.7)*.16*max(0.,position.y+.35);')};tuft.needsUpdate=true;
hero.material.bumpMap=htex;hero.material.bumpScale=.006;hero.material.roughness=.7;
/* sky light: the sky shader must encode its output, or the environment map turns every lit surface black */
const es2=new T.Scene(),sm=sky.material.clone();sm.fragmentShader=sm.fragmentShader.replace(/\}\s*$/,'gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#include <encodings_fragment>\n}');es2.add(new T.Mesh(sky.geometry,sm));
const floor=new T.Mesh(new T.CircleGeometry(500,32),new T.MeshBasicMaterial({color:0x2b2a26}));floor.rotation.x=-Math.PI/2;floor.position.y=-4;es2.add(floor);
const env2=new T.PMREMGenerator(ren).fromScene(es2,.02,1,1000).texture;
/* fire and embers */
const dot=canvas(64,(x,y)=>{const v=255*Math.max(0,1-Math.hypot(x-32,y-32)/32);return[v,v,v]});
const fires=[];scene.traverse(o=>{if(o.isPointLight&&o.color.getHex()==0xff7a30){o.userData.base=o.intensity;fires.push(o)}});
const cloud=(n,o)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const p=new T.Points(g,new T.PointsMaterial(Object.assign({map:dot,transparent:true,depthWrite:false,blending:T.AdditiveBlending},o)));p.frustumCulled=false;scene.add(p);return p};
const flame=cloud(fires.length*45,{color:0xff6a18,size:.7,opacity:.55}),ember=cloud(fires.length*14,{color:0xffb050,size:.12});
function fx(){const t=performance.now()/1000;time.value=t;if(temple){scene.remove(temple);temple=null}
fires.forEach((l,i)=>l.intensity=l.userData.base*(1.1+.18*Math.sin(t*11+i)+.12*Math.sin(t*23+i*3)));
for(const[c,n,hg2,w,sp]of[[flame,45,1.1,.28,1.3],[ember,14,3.5,.9,.45]]){const a=c.geometry.attributes.position;for(let i=0;i<a.count;i++){const l=fires[i/n|0],k=(t*sp*(.7+(i%7)*.1)+i*.618)%1,s=w*(c==flame?1-k:k);a.setXYZ(i,l.position.x+Math.sin(i*9+t*3)*s,l.position.y-.9+k*hg2,l.position.z+Math.cos(i*7+t*2.3)*s)}a.needsUpdate=true}
sky.material.uniforms.sd.value.copy(sun.position).sub(sun.target.position).normalize()}
/* post: ambient occlusion, anti-aliasing, grade */
const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';let ao,grade;
if(comp){for(const rt of[comp.renderTarget1,comp.renderTarget2]){rt.texture.type=T.HalfFloatType;rt.depthTexture=new T.DepthTexture();rt.depthTexture.type=T.UnsignedIntType;rt.dispose()}
ao=new T.ShaderPass({uniforms:{tDiffuse:{value:null},tDepth:{value:null},px:{value:new T.Vector2()},n:{value:8}},vertexShader:vs,fragmentShader:'uniform sampler2D tDiffuse,tDepth;uniform vec2 px;uniform int n;varying vec2 v;float z(vec2 u){return 60./(600.-texture2D(tDepth,u).x*599.9);}void main(){float c=z(v),o=0.,a=fract(sin(dot(v,vec2(41.3,289.1)))*43758.5)*6.283;float rad=clamp(.55/c,.006,.06);for(int i=0;i<16;i++){if(i>=n)break;a+=2.4;vec2 d=vec2(cos(a),sin(a)*px.y/px.x)*rad*sqrt((float(i)+1.)/float(n));float e=c-.5*(z(v+d)+z(v-d));o+=smoothstep(.02,.25,e)*(1.-smoothstep(.6,1.8,e));}vec4 col=texture2D(tDiffuse,v);col.rgb*=1.-min(.75,o/float(n)*1.5)*(1.-smoothstep(50.,110.,c));gl_FragColor=col;}'});
const r0=ao.render.bind(ao);ao.render=(r,w,rb,...x)=>{ao.uniforms.tDepth.value=rb.depthTexture;ao.uniforms.px.value.set(1/rb.width,1/rb.height);r0(r,w,rb,...x)};comp.insertPass(ao,1);
grade=new T.ShaderPass({uniforms:{tDiffuse:{value:null},px:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:'uniform sampler2D tDiffuse;uniform vec2 px;varying vec2 v;float l(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 c=texture2D(tDiffuse,v).rgb,a=texture2D(tDiffuse,v+px*vec2(-.5,-.5)).rgb,b=texture2D(tDiffuse,v+px*vec2(.5,-.5)).rgb,d=texture2D(tDiffuse,v+px*vec2(-.5,.5)).rgb,e=texture2D(tDiffuse,v+px*vec2(.5,.5)).rgb;float k=max(max(l(a),l(b)),max(l(d),l(e)))-min(min(l(a),l(b)),min(l(d),l(e)));c=mix(c,(a+b+d+e)*.25,smoothstep(.06,.3,k)*.75);float y=l(c);c*=mix(vec3(.93,1.,1.07),vec3(1.07,1.,.92),smoothstep(.15,.75,y));c=mix(c,c*c*(3.-2.*c),.3);c*=1.-.45*pow(length(v-.5)*1.25,2.5);gl_FragColor=vec4(c,1.);}'});comp.addPass(grade)}
for(const k in PRE)PRE[k].dyn=true;PRE.Cinematic={q:3,sh:4096,bloom:true,env:true,dyn:false};
q('gS').insertBefore(new Option('Cinematic'),q('gS').lastElementChild);
const s0=setG;setG=function(){s0();scene.environment=G.env?env2:null;scene.children.find(o=>o.isHemisphereLight).intensity=G.env?.3:.75;sun.shadow.normalBias=.03;if(ao){ao.enabled=G.q>1;ao.uniforms.n.value=G.q>2?16:8}};
const g0=gfx;gfx=function(){g0();fx();if(grade)grade.uniforms.px.value.set(1/ren.domElement.width,1/ren.domElement.height)};
sync();setG();
})();
(()=>{
/* exposure and colour space */
const post=()=>comp&&S.bloom&&S.q>0,sm=sky.material;sm.uniforms.lin={value:1};sm.fragmentShader='uniform float lin;\n'+sm.fragmentShader.replace(/\}\s*$/,'gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(lin));}');sm.needsUpdate=true;
if(comp)for(const p of comp.passes)if(p instanceof T.UnrealBloomPass){p.strength=.3;p.threshold=.92}
const col=tg.attributes.color;for(let i=0;i<col.array.length;i++)col.array[i]*=.78;col.needsUpdate=true;
let base=scene.fog.color.clone(),set=base.clone();
/* hero armour on the skeleton */
const [hp,ch,hd,aR,fR,aL,fL,tR,sR,tL,sL]=bones,iron=steel.clone();iron.color.set(0x59616b);iron.roughness=.75;
const hide=leather.clone();hide.color.set(0x2c1d13);
const tube=(a,b,h,m,p,x,y,z=0,rz=0)=>{const o=mesh(new T.CylinderGeometry(a,b,h,20,3,true),m,p,x,y,z);o.rotation.z=rz;m.side=T.DoubleSide;return o};
tube(.2,.155,.4,iron,ch,0,.21).scale.z=.7;tube(.165,.21,.24,hide,hp,0,-.04).scale.z=.75;tube(.162,.162,.07,iron,hp,0,.09).scale.z=.75;
for(const[s,a,f,t,k]of[[-1,aR,fR,tR,sR],[1,aL,fL,tL,sL]]){const d=mesh(new T.SphereGeometry(.095,20,12,0,6.29,0,1.8),iron,a,s*.02,0,0);d.rotation.z=-s*.5;
tube(.07,.06,.2,hide,a,s*.07,-.13,0,s*.49);tube(.065,.048,.2,iron,f,s*.07,-.13,0,s*.45);
tube(.095,.07,.36,hide,t,s*.005,-.22);tube(.077,.055,.34,iron,k,0,-.22);
mesh(box(.12,.09,.24),hide,k,0,-.45,.05)}
const cg=new T.PlaneGeometry(.46,1.05,8,14);cg.translate(0,-.52,0);const cp=cg.attributes.position,c0=cp.array.slice();
const cloak=mesh(cg,new T.MeshStandardMaterial({color:0x4a1512,roughness:.95,side:T.DoubleSide,normalMap:leather.normalMap}),ch,0,.38,-.21);
/* trail, dust, motion blur */
const N=14,tr=new T.BufferGeometry(),tp=new Float32Array(N*6),ix=[];for(let i=0;i<N-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}tr.setIndex(ix);tr.setAttribute('position',new T.BufferAttribute(tp,3));
const trail=new T.Mesh(tr,new T.MeshBasicMaterial({color:0x9fd4ff,transparent:true,opacity:.35,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false}));trail.frustumCulled=false;scene.add(trail);
const dg=new T.BufferGeometry(),dp=new Float32Array(180).fill(-99),age=new Float32Array(60);dg.setAttribute('position',new T.BufferAttribute(dp,3));
const dust=new T.Points(dg,new T.PointsMaterial({color:0x8d877a,size:.16,transparent:true,opacity:.4,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);let di=0,hist=[];
let blur;if(comp){blur=new T.ShaderPass({uniforms:{tDiffuse:{value:null},k:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D tDiffuse;uniform float k;varying vec2 v;void main(){vec4 c=vec4(0.);for(int i=0;i<8;i++)c+=texture2D(tDiffuse,v-(v-.5)*k*float(i)/8.);gl_FragColor=c/8.;}'});comp.addPass(blur)}
let fxOn=true;
function tick(){const t=performance.now()/1000,run=P.speed>3.5&&jy<.05;
if(!scene.fog.color.equals(set))base.copy(scene.fog.color);scene.fog.color.copy(base);if(post())scene.fog.color.convertSRGBToLinear();set.copy(scene.fog.color);
for(let i=0;i<cp.count;i++){const d=-c0[i*3+1];cp.setZ(i,-d*Math.min(.6,P.speed*.08)+Math.sin(t*6+d*7+c0[i*3]*9)*.05*d)}cp.needsUpdate=true;cg.computeVertexNormals();
if(fxOn&&(P.act=='light'||P.act=='heavy'||P.act=='fin')){P.rig.w.updateWorldMatrix(true,false);hist.unshift([P.rig.w.localToWorld(V(0,.55,0)),P.rig.w.localToWorld(V(0,1.05,0))])}else hist.pop();hist.length=Math.min(hist.length,N);
trail.visible=hist.length>1;for(let i=0;i<N;i++){const h=hist[Math.min(i,hist.length-1)];if(h){h[0].toArray(tp,i*6);h[1].toArray(tp,i*6+3)}}tr.attributes.position.needsUpdate=true;
for(let i=0;i<60;i++){age[i]++;dp[i*3+1]=age[i]>40?-99:dp[i*3+1]+.008}if(fxOn&&run){dp.set([P.p.x+R()*.4-.2,P.p.y+.08,P.p.z+R()*.4-.2],di*3);age[di]=0;di=(di+1)%60}dg.attributes.position.needsUpdate=true;
if(blur){blur.uniforms.k.value=fxOn?Math.min(.05,shake*.08+(P.act=='dodge'?.03:0)):0;blur.enabled=G.q>1}}
/* extra settings */
const box2=document.createElement('p');box2.innerHTML='View <select id="gv"><option value="300">Near<option value="600" selected>Far</select> FPS cap <select id="gc"><option value="0">Off<option value="30">30<option value="60">60</select> <label><input type="checkbox" id="gfxo" checked> Effects</label>';q('gS').closest('div').append(box2);
let cap=0,last=0;q('gv').onchange=e=>{cam.far=+e.target.value;cam.updateProjectionMatrix();scene.fog.density=cam.far<400?.02:.012};q('gc').onchange=e=>cap=+e.target.value;q('gfxo').onchange=e=>{fxOn=e.target.checked;flakes.visible=fxOn};
const f0=frame;frame=t=>{if(cap&&t-last<1000/cap-2)return requestAnimationFrame(frame);last=t;f0(t)};
const s0=setG;setG=function(){s0();ren.toneMappingExposure=.78;sm.uniforms.lin.value=post()?2.2:1};
const g0=gfx;gfx=function(){g0();tick()};setG();
})();
requestAnimationFrame(frame);
