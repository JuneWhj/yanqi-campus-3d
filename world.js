import * as T from 'three'
export function build(scene) {
let seed=273
const R=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
const pi=Math.PI, V=(...v)=>new T.Vector3(...v), TA=pi*2, walls=[], batches=new Map(), surfaces={}, box=new T.BoxGeometry(), cyl=new T.CylinderGeometry(1,1,1,12), leaf=new T.DodecahedronGeometry(1,0)
function texture(draw,n=512){
 const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t
}
function pattern(id,m,base,nx,ny,amp=18){
 const t=texture((c,n)=>{
  c.fillStyle='#998b80';c.fillRect(0,0,n,n)
  let a=n/nx,b=n/ny
  for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++){
   const v=(R()-.5)*amp;c.fillStyle='rgb('+base.map(x=>x+v).join(',')+')'
   let x=a*(i+(id=='brick'?j%2/2:0))
   c.fillRect(x,j*b,a-1.3,b-1.3)
   c.fillStyle='#ffffff20';c.fillRect(x,j*b,a-1,1)
  }
  if(id=='tile'){
   c.fillStyle='#8e7064';c.fillRect(0,0,n,n)
   for(let i=-1;i<16;i++)for(let j=-1;j<16;j++){
    let x=i*32,y=j*32,t=(i+j+4)%4
    if(t==0||t==2){
     let w=t==0?64:32,h=t==0?32:64
     let v=R()*26-13;c.fillStyle='rgb('+[179+v,137+v,121+v].join(',')+')'
     c.fillRect(x+1,y+1,w-2,h-2);c.fillStyle='#fff4';c.fillRect(x+1,y+1,w-2,1)
    }
   }
  }
  if(nx==1){c.fillStyle='rgb('+base.join(',')+')';c.fillRect(0,0,n,n)}
  // Scale-dependent grain, chipped edges, aggregate and surface fibres.
  const saved=seed
  for(const k of [8,32,128]){
   let g=document.createElement('canvas');g.width=g.height=k
   const gc=g.getContext('2d')
   for(let y=0;y<k;y++)for(let x=0;x<k;x++){
    gc.fillStyle=R()<.5?'#554127':'#fffde5';gc.globalAlpha=R()
    gc.fillRect(x,y,1,1)
   }
   c.globalAlpha=id==='grass'?.205:id==='brick'||id==='road'?.116:.074
   c.drawImage(g,0,0,n,n);c.globalAlpha=1
  }
  if(id==='oak'){
   for(let i=0;i<1300;i++){
    const x=R()*n,y=R()*n
    c.strokeStyle=R()<.56?'#fff6d73a':'#48250539'
    c.lineWidth=.25+R()
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+88,y+R()*5-2.5,x+207,y);c.stroke()
   }
  }
  if(id==='grass'){
   const shades=['#26381e71','#32472280','#baca66bb','#e0ce7f99','#6e8d3ebb','#57762acc']
   for(let i=0;i<55000;i++){
    let x=n*R(),y=n*R(),a=TA*R(),r=2+R()*7
    c.strokeStyle=shades[Math.floor(R()*6)];c.lineWidth=.5+1.25*R()
    c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(a)*r,y+Math.cos(a)*r);c.stroke()
   }
  }else{
   for(let i=0;i<11500;i++){
    c.fillStyle=R()<.6?'#28190c3d':'#fff8ee60'
    c.fillRect(R()*n,R()*n,.28+1.26*R(),.45+1.24*R())
   }
   if(id==='brick'||id==='tile'){
    for(let i=0;i<3600;i++){
     c.fillStyle=R()<.5?'#271b1755':'#fff9e64a'
     c.fillRect(R()*n,(id==='brick'?b*Math.floor(R()*ny):32*Math.floor(R()*16))-R()*2,1+R()*6,.26+R())
    }
   }
  }
  seed=saved

  let d=c.getImageData(0,0,n,n)
  for(let i=0;i<d.data.length;i+=4){let s=(R()-.5)*(id=='grass'?48:id=='road'?48:29);for(let k=0;k<3;k++)d.data[i+k]+=s}c.putImageData(d,0,0)
 })
 let mat=new T.MeshPhongMaterial({map:t,bumpMap:t,bumpScale:id=='brick'?.026:id=='grass'?.042:.012,shininess:9,specular:0x0a0a09})
 mat.customProgramCacheKey=()=>id
 mat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 surfaceP;\n'+s.vertexShader.replace('#include <uv_vertex>',`
 #include <uv_vertex>
 vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 surfaceP=(instanceMatrix*vec4(position,1.)).xyz;
 vMapUv=uv*(abs(normal.y)>.5?sz.xz:abs(normal.x)>.5?sz.zy:sz.xy)/${m.toFixed(3)};
 if(abs(normal.y)<.5)vMapUv.y=surfaceP.y/${m.toFixed(3)};
 vBumpMapUv=vMapUv;
 `)
 s.fragmentShader='varying vec3 surfaceP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 pp=surfaceP;
 float mottling=sin(pp.x*.61+pp.z*.29+pp.y*.9)*sin(pp.z*.47+pp.x*.14+pp.y*1.3);
 diffuseColor.rgb *= (.964+.036*mottling);
 ${id==='grass'?`
 float belt=smoothstep(-.18,.18,sin(pp.x*.93+.11*sin(pp.z*.9)));
 float mott=sin(.34*pp.z+.21*pp.x+sin(pp.x*.2))*cos(.21*pp.x-.17*pp.z)+.54*mottling;
 diffuseColor.rgb*=vec3(.98+.16*mott,1.+.098*mott,1.-.12*mott)*(.934+.109*belt);
 ` : ''}
 {
  diffuseColor.rgb*=.87+.13*smoothstep(0.,1.25,pp.y+.14);
 }
 `)
 }
 surfaces[id]=mat
}
pattern('brick',2.4,[171,100,77],10,30,36);pattern('lime',4.8,[230,227,216],3,6,10)
pattern('base',3,[195,196,192],2,6,13);pattern('tile',2.4,[184,145,130],10,10,18)
pattern('slab',4,[193,186,174],5,5);pattern('grass',5,[119,151,67],1,1,0)
pattern('road',4,[105,108,108],1,1,0)
pattern('oak',2.4,[186,135,86],1,8,21)
pattern('felt',2.2,[57,75,78],4,4,9)
pattern('pearl',3.6,[216,206,188],4,4,9)
surfaces.glass=new T.MeshPhongMaterial({shininess:65,specular:0x7795a9,reflectivity:.245,combine:T.MixOperation,map:texture((c,n)=>{
 const g=c.createLinearGradient(0,0,0,n);['#38576e','#526a77','#223341','#303f49'].forEach((v,i)=>g.addColorStop(i/3,v));c.fillStyle=g;c.fillRect(0,0,n,n)
 for(let i=0;i<12;i++){c.fillStyle='#d5f6ff0b';c.fillRect(R()*n,0,R()*35,n)}
 for(let j=0;j<64;j++){c.fillStyle='#d4e6ed19';c.fillRect(0,8*j,n,1.8)}
})})
scene.userData.reflections=renderer=>{
 const rt=new T.WebGLCubeRenderTarget(innerWidth>760?512:256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const probe=new T.CubeCamera(.8,1300,rt)
 probe.position.set(-65,10,62)
 probe.update(renderer,scene)
 surfaces.glass.envMap=rt.texture;surfaces.glass.needsUpdate=true
}

surfaces.flat=new T.MeshLambertMaterial()
// A local dusk setting. Artificial lighting is illustrative, not a measured lighting plan.
surfaces.bulb=new T.MeshBasicMaterial({color:0xfff7da})
const pools=[]
const lightMap=texture((c,n)=>{
 let g=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2)
 for(let [a,v] of [[0,.83],[.3,.48],[.65,.15],[1,0]])g.addColorStop(a,'rgba(255,192,94,'+v+')')
 c.fillStyle=g;c.fillRect(0,0,n,n)
},128)
const halo=new T.MeshBasicMaterial({map:lightMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0})
const quad=new T.PlaneGeometry(2,2)
function pool(x,z,r,y){
 let m=new T.Mesh(quad,halo);m.scale.set(r,r,1);m.position.set(x,y,z);m.rotation.x=-Math.PI/2
 m.visible=false;scene.add(m);pools.push(m)
}
const power={value:0}
surfaces.glass.onBeforeCompile=shader=>{
 shader.uniforms.duskPower=power
 shader.vertexShader='varying vec3 bayP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bayP=(instanceMatrix*vec4(position,1.)).xyz;')
 shader.fragmentShader='varying vec3 bayP;uniform float duskPower;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 grid=vec2((bayP.x+bayP.z)/2.67,bayP.y/3.92);
 vec2 room=floor(grid);float rnd=fract(sin(dot(room,vec2(56.23,14.17)))*954.357);
 float shade=.55+.45*smoothstep(.0,.62,fract(grid.y));
 vec3 lamp=mix(vec3(.96,.41,.13),vec3(.97,.81,.54),rnd);
 float lit=step(.41,rnd)*shade;
 outgoingLight+=duskPower*lamp*(.055+lit*.76);
 #include <opaque_fragment>
 `)
}
scene.userData.night=amount=>{
 power.value=amount
 surfaces.glass.reflectivity=.245*(1-amount*.93)
 surfaces.bulb.color.setRGB(1,.91-.18*amount,.78-.48*amount)
 halo.opacity=amount*.79
 pools.forEach(m=>{m.visible=amount>0})
}


let frame=new T.Matrix4()
function local(x,z,r,f){let old=frame;frame=old.clone().multiply(new T.Matrix4().makeRotationY(r).setPosition(x,0,z));f();frame=old}
function place(g,x,y,z,w,h,d,m,q){
 let id=surfaces[m]?m:'flat',key=g.id+id
 if(!batches.has(key))batches.set(key,{g,mat:surfaces[id],rows:[]})
 batches.get(key).rows.push([frame.clone().multiply(new T.Matrix4().compose(V(x,y,z),q||new T.Quaternion(),V(w,h,d))),new T.Color(id=='flat'?m:0xffffff)])
}
function B(x,y,z,w,h,d,m){place(box,x,y,z,w,h,d,m)}
function C(x,y,z,r,h,m){place(cyl,x,y,z,r,h,r,m)}
function beam(a,b,r,m){a=V(...a);b=V(...b);let p=a.clone().lerp(b,.5),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());place(box,p.x,p.y,p.z,r,a.distanceTo(b)+.012,r,m,q)}
function block(x,z,w,d){
 let a=V(x-w/2,0,z-d/2).applyMatrix4(frame),b=V(x+w/2,0,z+d/2).applyMatrix4(frame)
 walls.push([Math.min(a.x,b.x)-.39,Math.min(a.z,b.z)-.39,Math.max(a.x,b.x)+.39,Math.max(a.z,b.z)+.39])
}
function solid(x,z,w,d,h,m){B(x,h/2,z,w,h,d,m);block(x,z,w,d)}
const steel=0x424b50,silver=0xb2b9b9, black=0x24333a,cream=0xede2ce,coal=0x535351,wood='oak'
function pane(x,y,z,w,h,n=2,rows=2){
 B(x,y,z,w,h,.12,'glass')
 for(let i=0;i<=n;i++)B(x-w/2+i*w/n,y,z+.085,.072,h+.07,.095,black)
 for(let i=0;i<=rows;i++)B(x,y-h/2+h*i/rows,z+.08,w,.075,.09,steel)
 B(x,y-h/2,z+.14,w+.13,.09,.29,silver)
}
function door(x,y,z,n){
 pane(x,y+1.65,z,n*1.9,3.3,n*2,1);B(x,y+2.55,z+.13,n*1.9,.12,.12,silver)
 for(let i=0;i<n;i++)for(let s of [-1,1]){let a=x+(i-(n-1)/2)*1.9+s*.13;B(a,y+1.25,z+.24,.037,.81,.04,silver);for(let t of [.95,1.55])B(a,y+t,z+.17,.04,.04,.18,silver)}
}
function roof(x,z,w,d,h){
 B(x,h,z,w+.28,.35,d+.28,'base');B(x,h+.19,z,w-.4,.07,d-.4,0x8f8580)
 for(let s of [-1,1]){B(x,h+.39,z+s*d/2,w+.18,.44,.23,cream);B(x+s*w/2,h+.39,z,.23,.44,d,cream)}
 for(let j=0;j<w/9;j++){let a=x-w*.38+j*3;B(a,h+.81,z,1.85,1.2,1.65,silver);C(a,h+1.42,z,.6,.06,steel);for(let i=-2;i<=2;i++)B(a,h+.77+i*.14,z+.83,1.55,.063,.05,coal)}
}
function art(x,y,z,w,h,draw){
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(draw),transparent:true,alphaTest:.05}))
 m.position.set(x,y,z);m.applyMatrix4(frame);scene.add(m)
}
// Four-sided clock with enamel panels, projecting numerals, independent hands.
const brass=0xbc7734,ink=0x22262d
const dial=(c,n)=>{
 c.fillStyle='#fffef3';c.fillRect(0,0,n,n);c.translate(256,256)
 c.fillStyle=c.strokeStyle='#22272e';c.lineWidth=4
 for(let r of [231,225,161,153]){c.beginPath();c.arc(0,0,r,0,TA);c.stroke()}
 c.font='900 69px Arial';c.textAlign='center';c.textBaseline='middle'
 for(let i=0;i<4;i++)c.fillText([12,3,6,9][i],189*Math.sin(i*pi/2),-189*Math.cos(i*pi/2)+3)
}
function relief(g,x,y,z,color,rx=0,ry=0,rz=0){
 let obj=new T.Mesh(g,new T.MeshPhongMaterial({color,shininess:35}))
 obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.applyMatrix4(frame)
 obj.castShadow=true;obj.receiveShadow=true;scene.add(obj);return obj
}
const hands=[]
function hand(y,z,l,w,rate){
 const shape=new T.Shape()
 shape.moveTo(-w*.55,-.27);shape.lineTo(-w,.42);shape.lineTo(0,l);shape.lineTo(w,.42);shape.lineTo(w*.55,-.27);shape.closePath()
 let obj=relief(new T.ExtrudeGeometry(shape,{depth:.032,bevelThickness:.009,bevelSize:.009,bevelSegments:2}),0,y,z,ink)
 hands.push({obj,start:obj.quaternion.clone(),rate})
}
scene.userData.setHands=()=>{
 const now=new Date(),minutes=60*now.getHours()+now.getMinutes()
 for(const h of hands)h.obj.quaternion.copy(h.start).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-TA*minutes/h.rate))
}
solid(0,0,7.22,7.22,3.57,'base')
B(0,19.29,0,6.08,31.5,6.08,0x312326)
B(0,35.07,0,6.99,.32,6.99,0x604239)
B(0,38.93,0,6.98,.22,6.98,0x352523)
B(0,42.05,0,7.1,6.14,7.1,'brick')
for(let [y,w,h,m] of [[.16,7.45,.34,0x8a857b],[3.56,7.29,.1,0xb8afa0],[45.17,7.24,.12,steel],[45.32,7.46,.2,'base'],[45.46,7.53,.07,silver],[45.55,7.04,.14,0x797770]])B(0,y,0,w,h,w,m)
C(0,38.1,0,.119,1.6,coal)
const profile=[[.07,37.76],[.33,37.72],[.49,37.51],[.6,36.55],[.8,36.18],[.91,36.1],[.91,36.03],[.81,36.04],[.59,36.28],[.41,37.29],[.03,37.53]]
relief(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48),0,0,0,0xb57b30)
for(let [y,r] of [[36.2,.79],[36.36,.718],[36.86,.6],[37.41,.55]])C(0,y,0,r,.052,brass)
C(0,36.1,0,.075,1.22,coal);C(0,35.65,0,.183,.29,brass)
const emblem=(c,n)=>{
 c.translate(256,256);c.fillStyle='#0d408e';c.strokeStyle='#edece7';c.lineWidth=6
 for(let r of [247,177]){c.beginPath();c.arc(0,0,r,0,TA);c.fill();c.stroke()}
 c.fillStyle='#eef5fa'
 for(let i=0;i<6;i++){c.rotate(pi/3);c.beginPath();c.moveTo(-27,-55);c.bezierCurveTo(-101,-100,-23,-141,0,-165);c.bezierCurveTo(19,-112,94,-75,24,-55);c.fill()}
 c.lineWidth=5
 for(let i=0;i<3;i++){c.rotate(pi/3);c.beginPath();c.ellipse(0,0,91,33,0,0,TA);c.stroke()}
 c.rotate(pi);c.font='bold 35px KaiTi,serif';c.textAlign='center'
 for(const [i,v] of [...'中国科学院大学'].entries()){c.save();c.rotate((i-3)*.34);c.fillText(v,0,-196);c.restore()}
 c.font='bold 23px Arial';c.fillText('U C A S',0,219)
}
const glyphs=[...'中国科学院大学'].map(str=>texture((c,n)=>{
 c.fillStyle='#fff';c.font='bold 435px KaiTi, STKaiti, serif';c.textAlign='center';c.textBaseline='middle';c.fillText(str,n/2,n/2+18)
}))
for(let i=0;i<4;i++)local(0,0,i*pi/2,()=>{
 B(2.59,21.29,2.59,1.92,35.48,1.92,'brick')
 for(let j=0;j<7;j++){
  let y=5.82+j*3.78
  for(let k=0;k<=5;k++)B(-1.575+k*.63,y,3.348,.261,3.8,.404,'brick')
  for(let k=0;k<=7;k++)B(0,y-1.59+k*.454,3.343,3.3,.193,.39,'brick')
  B(0,y+1.858,3.351,3.31,.36,.398,'brick')
  for(let a of [-.17,0,.17])B(0,y+1.81+a,3.555,7.104,.055,.045,0x90513b)
 }
 B(0,3.78,3.34,3.36,.47,.42,'brick')
 B(0,32.63,3.34,3.42,4.84,.42,'brick')
 if(i!=3){
  relief(new T.CylinderGeometry(1.63,1.63,.127,64),0,32.66,3.62,0x154379,pi/2)
  art(0,32.66,3.7,3.31,3.31,emblem)
  for(let j=0;j<7;j++){
   let y=28.27-j*3.03
   for(let k=0;k<=5;k++){
    let obj=new T.Mesh(new T.PlaneGeometry(2.78,2.78),new T.MeshLambertMaterial({map:glyphs[j],color:k==5?0x0e3984:0x14233c,alphaTest:.39}))
    obj.position.set(0,y,3.578+k*.023);obj.applyMatrix4(frame);obj.castShadow=true;scene.add(obj)
   }
   
  }
 }
 for(let s of [-1,1]){
  B(s*1.53,37.02,3.29,.23,3.94,.34,brass)
  B(s*1.029,37.02,3.29,.155,3.94,.34,brass)
  for(let j=0;j<8;j++)B(s*1.28,35.25+j*.49,3.28,.65,.146,.31,brass)
 }
 for(let j=0;j<3;j++)B(0,35.26+j*.42,3.3,3.2,.14,.32,brass)
 for(let j=-2;j<=2;j++)B(.45*j,35.7,3.29,.13,1,.29,brass)
 for(let k=0;k<18;k++){
  let a=k*pi/18,b=a+pi/18
  beam([.96*Math.cos(a),37.69+.96*Math.sin(a),3.345],[.96*Math.cos(b),37.69+.96*Math.sin(b),3.345],.172,brass)
 }
 B(0,38.865,3.29,3.32,.24,.38,brass);B(0,35.12,3.42,3.45,.135,.45,0x86512f)
 for(let j=0;j<6;j++)B(0,35.34+.11*j,3.05,3.36,.04,.07,steel)
 B(0,42,3.58,4.49,4.49,.18,0x5c4842);art(0,42,3.68,4.31,4.31,dial)
 for(let s of [-1,1]){
  B(s*2.18,42,3.675,.066,4.43,.09,0xb9ad9b);B(0,42+2.18*s,3.675,4.42,.066,.09,0xb9ad9b)
 }
 for(let j=0;j<60;j++){
  if(j%15==0)continue
  let a=TA*j/60
  if(j%5==0)relief(new T.CylinderGeometry(.097,.097,.065,16),Math.sin(a)*1.604,42+Math.cos(a)*1.604,3.715,ink,pi/2)
  else beam([1.79*Math.sin(a),42+1.79*Math.cos(a),3.706],[1.858*Math.sin(a),42+1.858*Math.cos(a),3.706],.024,ink)
 }
 hand(42,3.759,1.07,.117,720);hand(42,3.847,1.513,.079,60)
 relief(new T.CylinderGeometry(.151,.151,.254,32),0,42,3.829,ink,pi/2)
 relief(new T.CylinderGeometry(.058,.058,.028,24),0,42,3.968,brass,pi/2)
})
scene.userData.setHands()

// Long red-brick gallery, with recessed curtain wall and raised entrance.
function gallery(x,z,r,w,n){
 local(x,z,r,()=>{
  if(x===-69){
   B(0,12.61,-9,w,15.18,16,'brick')
   for(const s of [-1,1]){
    solid(s*39,-9,52,16,5.1,'brick')
    B(s*33.75,1.65,-.74,62.5,3.3,.62,'base')
    block(s*33.75,-.34,62.5,1.37)
   }
   portal(0,.78,-.23,5)
  }else{
   solid(0,-9,w,16,20.2,'brick')
   B(0,1.65,-.74,w,3.3,.62,'base')
   block(0,.12,w,.17)
   door(0,.78,-.23,5)
  }
  roof(0,-9,w,18,20.3)
  B(0,19.6,-.38,w,1.2,1.5,'brick')
  let pitch=w/n
  for(let i=0;i<n;i++){
   let a=-w/2+(i+.5)*pitch
   if(i<8||i>=n-8){
    for(let j=0;j<4;j++){
     let y=5.4+j*3.88
     pane(a,y,-.84,1.74,2.59,2,1);B(a,y+.51,-.73,1.73,.06,.08,silver)
     B(a,y-1.96,-.5,pitch,1.2,1,'brick')
    }
    for(let s of [-1,1])B(a+s*(pitch+1.89)/4,11.15,-.56,(pitch-1.89)/2,15.7,1.13,'brick')
    block(a,0,pitch,.06)
   }else{
    pane(a,11.16,-.89,pitch,15.93,3,8)
    if(Math.abs(a)>5){B(a,10.86,-.08,.99,16.3,2.25,'brick');B(a,1.65,-.08,1.07,3.32,2.28,'base');block(a,0,1.07,2.15)}
   }
  }
  B(0,4.45,1.29,10.3,.29,4.4,steel);B(0,4.61,1.22,10.36,.06,4.61,silver)
  for(let a of [-4.7,4.7])beam([a,4.68,3.39],[a,6.68,-.46],.065,silver)
  for(let i=0;i<5;i++)B(0,.078*(5-i),.51+i*.41,10+i*.5,.156*(5-i),1.7,'base')
 })
}
gallery(-69,8,0,130,35)
gallery(-94,146,pi,61,21);gallery(-22,150,pi,66,23)
function wing(x,z,w,d,h){
 solid(x,z,w,d,h,'brick');B(x,1.55,z,w+.22,3.1,d+.23,'base');roof(x,z,w,d,h)
 for(let i=0;i<4;i++)local(x,z,i*pi/2,()=>{
 let W=i%2?d:w,D=i%2?w:d
 for(let a=-W/2+2.3;a<W/2-1;a+=3.8){
  for(let y=5.45;y<h-1;y+=3.84)pane(a,y,D/2+.02,1.54,2.35,1,2)
  B(a-1.1,(h+3)/2,D/2+.08,.4,h-3,.42,'brick')
 }
 })
}
wing(-46,-35,20,36,19.6);wing(-104,-35,14,36,19.6);wing(-108,-61,47,16,19.6)
wing(-25,181,40,22,31)
// Library. Local +Z faces east. Side wings, void between them, rear reading rooms.
local(-130,78,pi/2,()=>{
 for(let s of [-1,1]){
  solid(s*34,-37,24,74,21,'lime');roof(s*34,-37,24,74,21)
  solid(s*17,-10,10,16,21,'lime')
  B(s*17,10.6,-1.92,10,20.6,.2,'glass')
  pane(s*17,12.4,-1.74,10,15.6,7,8)
  B(s*17,4.41,-.8,10,.66,2,'base')
  solid(s*13.75,-.92,3.5,2,21,s<0?'lime':'base')
  if(s>0)pane(13.75,10.9,.12,2.2,19.72,2,10)
  pane(s*(s<0?26:37),12.24,.07,s<0?6:2.6,15.9,s<0?5:2,8)
  pane(s*40.75,10.5,.04,.6,19.8,1,39)
  if(s<0)door(-26,.1,.1,3)
  for(let j=0;j<16;j++){
   let z=-2.55-4.55*j
   local(s*46,z,s*pi/2,()=>{pane(0,11,.03,2.61,18.7,2,8);B(1.8,10.5,.2,.47,21,.56,'lime')})
   if(j>3&&j<12)local(s*22,z,-s*pi/2,()=>pane(0,11,.08,3.7,17,3,8))
  }
  B(s*17,21.05,-10,10,.56,20,'lime')
  block(s*17,-.52,10,1)
 }
 solid(0,-63,44,22,20.9,'lime');roof(0,-63,44,22,21)
 pane(0,12,-51.92,42,15,29,8)
 B(0,20.9,-8.97,92.25,1.35,18.6,'lime')
 B(0,20.13,-9,24,.19,18,'base')
 for(let j=0;j<=24;j++)B(j-12,20,-9,.045,.08,18,0x928677)
 B(0,2.32,-9,24,4.64,18,'base');
 pane(0,11.33,-12.2,24,6.8,16,4)
 for(let s of [-1,1]){
  pane(8.84*s,6.29,-12.2,6.32,3.3,4,2)
  block(8.84*s,-12.08,6.32,.44)
  portal(2.88*s,4.64,-11.96,5.76)
 }
 block(0,-12,.29,.48)
 B(0,14.85,-12.2,24,.4,.6,'base')
 B(0,10.56,-12.05,24,.58,.31,0x99a3a7)
 for(let i=-2;i<=2;i++)B(i*5.85,9.52,-11.94,.24,10.25,.48,0xc5cbc8);
 B(0,8.48,-10,17,.21,4.6,steel);B(0,8.62,-10,17.17,.08,4.66,silver)
 for(let k=-2;k<=2;k++)beam([k*3.8,8.7,-7.76],[k*3.8,10.2,-12],.05,steel)
 for(let j=0;j<29;j++){
  let h=(29-j)*.16;B(0,h/2,j*.44+.22,24,h,.44,'base');B(0,h-.03,j*.44+.43,24,.06,.052,cream)
  for(let s of [-1,1])B(12*s,(h+.63)/2,j*.44+.22,.49,h+.63,.46,'lime')
 }
 for(let x of [-12,-6,0,6,12]){
  block(x,6.4,.12,12.8)
  for(let j=0;j<=10;j++){let z=j*1.275;B(x,5.16-z*.364,z,.065,1.03,.065,steel)}
  for(let h of [.56,1.01])beam([x,4.64+h,0],[x,h,12.76],.067,silver)
  beam([x,5.65,-1.3],[x,5.65,0],.069,silver)
 }
 for(let s of [-1,1])block(12*s,-5.8,.22,12)
})
// Fittings, railings and stone joints on the public side
function fittings(x,y,z,w,d){
 for(let i=-4;i<=4;i++){
  B(x+i*w/9,y-.14,z,.064,.12,d,0x39454b)
  for(let s of [-1,1]){
   C(x+i*w/9,y-.209,z+s*d*.28,.112,.032,0xc3c6c2)
   C(x+i*w/9,y-.23,z+s*d*.28,.077,.02,'bulb')
  }
 }
 for(let s of [-1,1])B(x,y-.081,z+s*d*.49,w,.225,.12,0x839195)
}
function safety(x,y,z,w,n){
 for(let j=0;j<=n;j++){
  let a=x+w*(j/n-.5)
  B(a,y+.54,z,.052,1.08,.052,steel);C(a,y+.044,z,.086,.088,silver)
 }
 for(let i=0;i<5;i++)B(x,y+.14+i*.177,z,w,.023,.025,silver)
 B(x,y+1.06,z,w+.11,.069,.08,steel)
}
function doorsFine(x,y,z,n){
 for(let j=0;j<n;j++){
  const a=x+1.9*(j-(n-1)/2)
  for(let s of [-1,1]){
   B(a+.88*s,y+1.26,z+.16,.034,2.49,.069,silver)
   B(a+.45*s,y+.135,z+.14,.86,.204,.056,0x73818b)
   B(a+.635*s,y+2.45,z+.16,.41,.11,.095,0xa1abb0)
   for(let k=0;k<3;k++)B(a+.902*s,y+.39+k*.88,z+.19,.055,.158,.056,0xced3d4)
   for(let k=0;k<5;k++)B(a+s*(.2+.145*k),y+1.43,z+.155,.071,.047,.018,0xdee4e1)
  }
  B(a,y+2.986,z+.12,1.77,.54,.05,0x354653)
 }
 B(x,y+.027,z+.71,1.9*n,.048,.69,0x3b4443)
 for(let j=0;j<9;j++)B(x,y+.058,z+.406+.067*j,1.9*n,.018,.02,0x757e7a)
}
local(-130,78,pi/2,()=>{
 fittings(0,8.48,-10,17,4.61);
 B(0,20.15,.327,92.05,.094,.073,steel)
 for(let s of [-1,1]){
  safety(s*18.7,4.74,.13,6.45,6)
  for(let i=0;i<15;i++){
   let h=1.02+i*1.253
   for(let j=0;j<6;j++)B(s*40.75,h+.13*j,.209,.747,.076,.135,0xa4a19a)
  }
  for(let y of [5.1,10.1,15.1]){
   B(s*18.78,y,-1.56,6.28,.47,.169,0x738896)
   B(s*(s<0?26:37),y,.224,s<0?6:2.6,.41,.12,0x6a7982)
  }
  for(let u=0;u<5;u++)B(s*18.65,5.8+u*3.27,-1.55,6.3,.076,.175,0xc3c8c6)
  for(let v of [-2,-6,-10,-14]){
   for(let u=-2;u<=2;u++)C(4*u,19.989,v,.156,.037,'bulb')
  }
  for(let j=0;j<15;j++)B(s*21.43,12.6,-20.4-j*2.13,.97,15.85,.48,'lime')
  for(let j=0;j<10;j++)B(s*11.98,4.85,-.5-j*1.1,.056,.44,.054,steel)
  for(let y of [4.92,5.19,5.62])B(s*11.98,y,-5.5,.065,.067,11,steel)
 }
 for(let j=-7;j<=7;j++)B(j*2.74,12.05,-51.37,1.04,16.04,1.16,'lime')
 safety(0,4.62,-50.45,42,32)
 B(0,4.35,-49.9,43,.63,4.6,'base')
 for(let j=-4;j<=4;j++)B(j*4.75,2,-49.26,.81,4,.81,'base')
 B(0,.026,-34,34,.138,21,'grass')
 for(let j=0;j<29;j++){
  let h=(29-j)*.16,z=j*.44
  for(let k=0;k<2;k++)B(0,h+.008,z+.342+k*.04,23.74,.014,.018,0x787776)
  for(let s of [-1,1])B(s*12,h+.61,z+.217,.55,.098,.443,0xc2bdb4)
 }
 for(let x of [-6,0,6]){
  for(let j=0;j<=10;j++){
   let z=j*1.275
   C(x,4.724-z*.364,z,.113,.101,0x687073)
   for(let s of [-1,1])C(x+s*.069,4.786-z*.364,z,.013,.032,silver)
  }
  beam([x,5.65,0],[x,1.001,12.76],.093,steel)
  beam([x,1.001,12.76],[x,1.001,13.14],.089,steel)
  beam([x,1.001,13.14],[x,.8,13.14],.089,steel)
 }
})
local(-69,8,0,()=>{
 fittings(0,4.44,1.29,10.3,4.4);
 for(let i=0;i<5;i++)B(0,.156*(5-i)+.006,1.24+.41*i,10+i*.5,.016,.052,0x8a8b81)
 for(let j of [-1,1]){
  for(let i=0;i<8;i++){
   let x=j*(65-(i+.5)*130/35)
   for(let k=0;k<4;k++){
    const y=5.4+k*3.88
    B(x,y+1.19,-.4,1.89,.24,.869,'brick')
    B(x,y-1.257,-.35,1.91,.098,1.068,0x746058)
    for(let a of [-1,1])B(x+.828*a,y,-.691,.05,2.51,.084,0x916e58)
    for(let u=0;u<4;u++)B(x,y-.99+u*.15,-.66,1.63,.027,.032,0x8d9691)
   }
  }
  for(let k=2;k<=9;k++){
   let x=j*k*130/35
   B(x,3.29,-.02,1.12,.143,2.4,'base')
   B(x,.21,-.012,1.17,.42,2.42,0x94918b)
   for(let h of [7.12,11.15,15.12])B(x-j*1.857,h,-.695,2.71,.43,.15,0x3b4850)
  }
 }
})
// top edge seams, cable runs, louvred plant rooms
for(let [x,z,w,d,y] of [[-69,-1,130,18,20.3],[-167,44,74,24,21],[-167,112,74,24,21],[-193,78,22,43,21]]){
 for(let k=0;k<d-2;k+=1.22)B(x,y+.24,z-d/2+1+k,w-1.17,.039,.04,0xbfb2a2)
 for(let s of [-1,1])B(x,y+.89,z+s*2.36,w*.79,.149,.174,silver)
 for(let i=-1;i<=1;i++){
  let a=x+i*w*.29
  B(a,y+1.14,z-3.1,5.34,1.8,2.4,0xa3998f);B(a,y+2.08,z-3.1,5.51,.175,2.56,0xbdbab6)
  for(let k=0;k<8;k++)B(a,y+.65+k*.15,z-1.843,4.88,.087,.127,0x504f4b)
  for(let k=-2;k<=2;k++)B(a+1.04*k,y+1.17,z-1.789,.086,1.34,.09,0xbcbcb7)
 }
}

// Ground finishes and streets
B(50,-.48,0,2600,.7,2200,'grass')
function ground(x,z,w,d,m,y=0){B(x,y-.19,z,w,.38,d,m)}
ground(-84,56,309,302,'slab',-.094);ground(249,48,218,301,'slab',-.092)
ground(-86,78,86,60,'tile',-.035)
for(let j=0;j<=10;j++)ground(-114+j*6,78,.16,60,'base',-.018)
for(let j=0;j<=10;j++)ground(-84,48+j*6,86,.16,'base',-.019)
ground(-118,71,8,177,'road',-.051)
ground(-26,78,53,90,'grass',.005)
for(let s of [-1,1]){
 ground(-84,78+s*44,53,23,'grass',-.008)
 ground(-154,78+s*57,111,8,'road',-.07)
 ground(-27,78+s*58,175,9,'road',-.065)
 ground(-26,78+s*45,53,.28,'base',.05)
 ground(-26+s*26.5,78,.32,90,'base',.051)
}
ground(12,79,20,237,'road',-.064);ground(40,74,36,116,'grass',-.042)
ground(41,78,40,22,'slab',-.021)
ground(96,12,30,430,'road',-.025)
for(let a of [90,102])for(let z=-190;z<210;z+=8)ground(a,z,.18,4,cream,0)
ground(96,12,1.2,430,'base',.09)
for(let j=0;j<12;j++)ground(2.9+j*1.56,16,.66,5,cream,-.032)
for(let j=0;j<3;j++)B(-8,.1+j*.19,78,9-j*1.12,.23,9-j*1.12,'base')
C(-8,10.9,78,.107,21,silver);C(-8,21.43,78,.17,.27,0xc59136);block(-8,78,.5,.5)
let flag=new T.PlaneGeometry(4.45,2.97,35,5),p=flag.attributes.position
for(let i=0;i<p.count;i++){let x=p.getX(i)+2.23;p.setXYZ(i,x,p.getY(i)-x*.066,.21*Math.sin(x*2.24))}
const cloth=new T.Mesh(flag,new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(c=>{
 c.fillStyle='#dc1e22';c.fillRect(0,0,512,512);c.scale(1,1.5);c.fillStyle='#ffdf30'
 for(let [x,y,r,a] of [[5,5,3,0],[10,2,1,.58],[12,4,1,.09],[12,7,1,-.28],[10,9,1,.57]]){
 c.beginPath();for(let j=0;j<5;j++)c.lineTo(17*(x+r*Math.sin(a+2.513*j)),17*(y-r*Math.cos(a+2.513*j)));c.fill()}
})}));cloth.position.set(-8,19.61,78);scene.add(cloth)

// Bridge over G111. Stations 0..160, stairs at both ends
const orange=0xd46729
// Flights rise 1.60 m at a time, separated by landings. The walk height follows the same profile.
function approach(u){
 if(u>=20)return 6.4
 let j=Math.floor(Math.max(0,u)/5)
 return 1.6*j+Math.min(1.6,Math.max(0,u-j*5)*.4)
}
scene.userData.bridgeY=x=>approach(Math.min(x-16,176-x))
for(let side of [-1,1]){
 const X=u=>side==1?16+u:176-u
 for(let f=0;f<4;f++){
  for(let j=0;j<11;j++){
   let h=f*1.6+Math.min(j+1,10)*.16,u=5*f+j*.4,w=j<10?.4:1
   B(X(u+w/2),h-.25,-12,w,.5,8.54,'base')
   B(X(u+w/2),h+.014,-12,w,.032,8.06,'tile')
   if(j<10)for(let t of [.039,.083])B(X(u+t),h+.034,-12,.019,.011,8,steel)
   for(let s of [-1,1])B(X(u+w/2),h+.056,-12+s*4.11,w,.18,.27,0x747d82)
  }
  const u=5*f
  for(let s of [-1,1]){
   let z=-12+4.077*s
   for(let k=0;k<5;k++){
    let a=u+k,h=approach(a)
    C(X(a),h+.67,z,.037,1.18,steel);C(X(a),h+.2,z,.094,.132,0x87979b)
    for(let v of [.37,.61,.85,1.05,1.26])beam([X(a),h+v,z],[X(a+1),approach(a+1)+v,z],v>1.2?.082:.036,v>1.2?0x556774:silver)
   }
   for(let [a,b] of [[0,4],[4,5]])beam([X(u+a),approach(u+a)-.246,z+s*.21],[X(u+b),approach(u+b)-.246,z+s*.21],.49,0x65717a)
  }
  for(let s of [-1,1]){C(X(u+4.43),.8*(f+1)-.26,-12+2.9*s,.36,1.6*(f+1)-.42,'base')}
  B(X(u+4.43),1.6*(f+1)-.55,-12,.54,.42,8.22,0x687982)
 }
 block(X(10),-13.6,20,.09)
 for(let u=0;u<=20;u++){
  let y=approach(u)
  C(X(u),y+.61,-13.6,.034,1.13,steel)
  if(u<20)for(let h of [.7,1.17])beam([X(u),y+h,-13.6],[X(u+1),approach(u+1)+h,-13.6],.063,silver)
 }
}
for(let k=20;k<140;k++){
 let x=16.5+k
 B(x,6.03,-12,1,.74,8.6,'base')
 B(x,6.42,-12,1,.05,8.1,'tile')
 for(let s of [-1,1]){
  let z=-12+s*4
  B(x,7.01,z,.064,1.2,.064,silver)
  for(let y of [.26,.54,.83,1.2])B(x,6.4+y,z,1,.064,.064,silver)
  B(x,6.458,z-s*.28,1,.019,.135,0xb7a991)
  if(k%4==0){
   B(x,6.62,z-s*.109,.29,.21,.073,steel)
   B(x,6.62,z-s*.16,.21,.085,.016,'bulb')
  }
 }
}
for(let s of [-1,1]){
 block(96,-12+s*4.12,160,.35)
 B(96,5.86,-12+4.2*s,120,.68,.28,0x3f6965)
 for(let j=0;j<2;j++){
 let start=36+j*60,ar=t=>6.07+11.3*Math.sin(t*pi/60),z=-12+s*4.32
 for(let t=0;t<60;t+=2){
 beam([start+t,ar(t),z],[start+t+2,ar(t+2),z],.59,orange)
 if(t%4===0&&t>=4)beam([start+t,6.3,z],[start+t,ar(t),z],.125,steel)
 if(t>=10&&t<=50&&t%8==0&&s>0)beam([start+t,ar(t),z],[start+t,ar(t),-12-4.32],.3,orange)
 }
 }
 for(let x of [37,55,74,96,118,137,155])C(x,2.87,-12+2.87*s,.74,5.76,'base')
}
block(96,94,55,202);block(96,-67,55,101)
// East side: gymnasium courtyard and raked auditorium roof
function hall(x,z,w,d,h){
 if(x===320){
  B(x,15,z,w,4,d,'brick')
  for(let s of [-1,1])solid(x,z+24*s,w,24,13,'brick')
  solid(340,z,8,24,13,'brick')
 }else solid(x,z,w,d,h,'brick')
 roof(x,z,w,d,h)
 for(let i=0;i<4;i++)local(x,z,i*pi/2,()=>{
 let W=i%2?d:w,D=i%2?w:d
 if(x===320&&i===3)return
 for(let u=2;u<W-1;u+=3.1){
 B(u-W/2,h*.47,D/2+.06,.7,h*.77,.18,'glass')
 B(u-W/2+.52,h*.48,D/2+.14,.36,h*.88,.54,'brick')
 }
 B(0,1.07,D/2+.09,W,2.16,.28,'base')
 })
}
hall(221,-91,56,51,15);hall(221,-8,56,43,15)
for(let s of [-1,1])hall(221+s*23,-47,10,37,13)
hall(320,-28,48,72,17)
pane(320,10,8.48,42,12.6,26,4);door(320,.08,8.57,6)
for(let j=0;j<23;j++){
 let h=1+7*Math.sin(j/22*pi)
 B(320,17+h/2,-58+j*2.6,45,h,2.65,'brick')
 B(320,17+h,-58+j*2.6,45.4,.25,2.4,0x955641)
}
wing(257,150,145,17,18)
ground(239,80,154,81,'grass',-.04);ground(222,79,115,13,'slab',-.013)
for(let i=0;i<49;i++){
 let z=47+i*1.55,x=295-31*Math.sin(i*.087),w=13+14*Math.sin(i*.14)**2
 ground(x,z,w,1.7,0x53909c,.001);block(x,z,w,1.6)
}
ground(270,-23,8,152,'road',-.063)
// Planting, street furniture
// Leaf clusters are painted once, then instanced with varying scale and orientation.
let leafSeed=23291
const F=()=> (leafSeed=Math.imul(1664525,leafSeed)+1013904223>>>0)/4294967296
const canopy=texture((c,n)=>{
 for(let i=0;i<63;i++){
  const a=F()*TA,r=F()**.62*183,x=256+r*Math.sin(a),y=256+r*Math.cos(a)
  c.strokeStyle='#554c3a';c.lineWidth=1.55;c.beginPath();c.moveTo(256,256);c.quadraticCurveTo(240+x*.11,230+y*.13,x,y);c.stroke()
  for(let j=0;j<84;j++){
   let b=TA*F(),t=F()**.58*65,u=x+Math.sin(b)*t,v=y+Math.cos(b)*t
   let light=Math.floor(96+83*F()+60*(1-v/512))
   c.fillStyle='rgb('+light+','+(light+8)+','+(light-17)+')'
   c.beginPath();c.ellipse(u,v,2+3.7*F(),4+6*F(),b+F()*1.3,0,TA);c.fill()
  }
 }
})
const cards=new T.PlaneGeometry(2,2)
surfaces.branch=new T.MeshLambertMaterial({side:T.DoubleSide,map:canopy,alphaTest:.32,alphaToCoverage:false,emissive:0x080a03})
const bark=texture((c,n)=>{
 c.fillStyle='#665448';c.fillRect(0,0,n,n)
 for(let i=0;i<3800;i++){
  let x=F()*n,y=F()*n
  c.fillStyle=F()<.54?'#201e1b50':'#e0c49b42'
  c.fillRect(x,y,F()*7,3+F()*68)
 }
})
surfaces.bark=new T.MeshLambertMaterial({map:bark})
function branchCard(x,y,z,r,h,tint,theta,tilt){
 place(cards,x,y,z,r,h,1,'branch',new T.Quaternion().setFromEuler(new T.Euler(tilt,theta,F()*.65-.325,'YXZ')))
 const rows=batches.get(cards.id+'branch').rows
 rows[rows.length-1][1]=new T.Color(tint).multiplyScalar(.86+F()*.62)
}
function tree(x,z,h,far=false){
 let tint=[0x789636,0x669034,0x679546,0x84a23d,0x567e47,0x849542,0xb2a636][Math.floor(R()*7)]
 C(x,h*.274,z,h*.0165,h*.55,'bark')
 if(!far){
  block(x,z,h*.035,h*.035)
  B(x,.012,z,1.55,.09,1.55,'base');B(x,.063,z,1.33,.04,1.33,0x574c36)
  for(let i=-4;i<=4;i++)B(x+i*.14,.09,z,.068,.024,1.23,0x383d32)
  C(x,.57,z,h*.0168,1.12,0xcac7ad)
  for(let i=0;i<3;i++){
   let a=i*TA/3+.42
   beam([x+.78*Math.sin(a),.05,z+.78*Math.cos(a)],[x+.13*Math.sin(a),1.64,z+.13*Math.cos(a)],.062,0x776048)
  }
  C(x,1.62,z,h*.018,.16,steel)
 }
 const count=far?4:13
 for(let i=0;i<count;i++){
  let a=i*2.399+F()*.2,q=i/count,r=h*(far?.265:.163+.044*F()),d=h*(far?.075:.12+.05*F())*(1-q*q)
  let tx=x+d*Math.cos(a),tz=z+d*Math.sin(a),ty=h*(.49+q*.44+F()*.06)
  if(!far){
   let m=[x+.39*d*Math.cos(a),ty*.72,z+.39*d*Math.sin(a)]
   beam([x,h*(.27+.17*q),z],m,.084,'bark')
   beam(m,[tx,ty,tz],.053,'bark')
   branchCard(tx,ty,tz,r,r*1.18,tint,a+pi/2,-1.14+F()*.8)
  }
  branchCard(tx,ty,tz,r,r*1.22,tint,a,.48*F())
 }
}

for(let x=-130;x<-8;x+=7.6)for(let z of [27,129]){if(Math.abs(x+69)>6)tree(x,z,6+R()*3.5)}
for(let x of [-122,-208,30,53,155,184,281])for(let z=-88;z<148;z+=8.5)if((x!=281||Math.abs(z+28)>23)&&Math.abs(z-78)>17&&Math.abs(z+12)>10&&(x!=-122||z>18))tree(x,z,6+R()*4)
for(let z=-105;z<187;z+=6)for(let x of [63,131])if(Math.abs(z+12)>7)tree(x,z,10+R()*5)
for(let i=0;i<2700;i++){
 let x=-360+R()*810,z=-245+R()*536
 if(x< -225||x>354||z< -121||z>198)tree(x,z,8+R()*15,true)
}
for(let i=0;i<2;i++)for(let k=0;k<32;k++){
 let z=36+i*56+k*1.01
 place(leaf,1,.48,z,.68,.67,.74,k%2?0x536d2e:0x607739)
}
for(let x of [-112,-86,-59,-4,23,149,178,275])for(let z of [24,52,105,132]){
 if(x<0&&z!=24&&z!=132&&x!=-112)continue
 C(x,2.44,z,.068,5,steel);C(x,.3,z,.147,.63,steel);beam([x,4.85,z],[x+1,5.35,z],.078,steel);B(x+1.21,5.31,z,.71,.11,.26,cream);block(x,z,.14,.14)
}
for(let x of [-99,-83,-62])for(let z of [46,110]){
 for(let j=-2;j<=2;j++)B(x,.52,z+j*.108,3,.08,.095,wood)
 for(let s of [-1,1])B(x+s,.22,z,.16,.53,.52,steel)
 block(x,z,3,.55)
}
// Raised planting beds and mowing bands
for(let s of [-1,1]){

 for(let x of [-103,-76]){
  let z=78+s*39
  ground(x,z,12,2.4,'base',.19)
  ground(x,z,11.5,2.12,0x464f2b,.26)
  block(x,z,12,2.4)
 }
}
for(let xx=-124;xx<=-10;xx+=.64)if(Math.abs(xx+69)>=5.7)place(leaf,xx,.32,30.7,.44,.317,.319,0x46632d)
for(let z of [-50,-39,-29,40,52,100,115,128]){
 for(let x of [41,172])for(let i=0;i<4;i++)tree(x+R()*9,z+R()*9,6+6*R())
}
for(let z of [35,113])for(let i=0;i<6;i++)tree(-190+9*i,z+(z<50?-10:18),6+R()*4)
for(let x=-212;x<52;x+=6){
 tree(x,-82+R()*4,7+R()*9)
 tree(x,-90+R()*3,9+R()*11)
}
for(let x=-119;x<41;x+=6.5)if(x< -57||x> -34)tree(x,-24,6+R()*6)
for(let [x,z,h] of [[-172,65,5.9],[-167,90,6.5],[-159,68,4.2],[-171,83,5.3]])tree(x,z,h)
for(let s of [-1,1]){
 B(-164,.14,78+17*s,21.4,.23,.25,'base')
 B(-164+10.5*s,.14,78,.25,.23,34,'base')
}
for(let z of [43,48,54,100,106,112]){
 ground(-125,z,6,4.95,'grass',.01)
 for(let j=0;j<4;j++)branchCard(-125+F()*2,.619,z+j*.75-1.5,1.1,.92,0x587334,F()*3,.5)
}
// Bridge hanger shoes, stiffeners, lower rails and expansion joints.
for(let s of [-1,1]){
 const z=-12+4.32*s
 for(let start of [36,96]){
  const ar=t=>6.07+11.3*Math.sin(t*pi/60)
  for(let t=4;t<=56;t+=4){
   const x=start+t,y=ar(t)
   for(let v of [6.9,y-.47]){
    C(x,v,z,.13,.46,0x4b5754)
    for(let a of [-1,1])C(x,v+.16*a,z,.165,.052,0x88958b)
   }
   B(x,6.49,z,.47,.36,.48,0x394a45)
   B(x,y-.34,z,.43,.37,.45,0xb14826)
   for(let a of [-1,1])B(x+a*.16,6.72,z,.084,.09,.09,silver)
  }
  for(let t=0;t<60;t+=2){
   beam([start+t,ar(t)+.187,z-.31*s],[start+t+2,ar(t+2)+.187,z-.31*s],.089,0xffb270)
   beam([start+t,ar(t)-.19,z-.31*s],[start+t+2,ar(t+2)-.19,z-.31*s],.084,0xaa461e)
  }
 }
 for(let k=0;k<120;k++){
  B(36.5+k,6.5,-12+3.98*s,.18,.13,.19,0x718482)
  B(36.5+k,7.63,-12+4*s,1,.07,.109,steel)
 }
 B(96,6.55,-12+4.1*s,120,.24,.18,0x487875)
 for(let x of [36,66,96,126,156])B(x+.052*s,6.452,-12,.059,.022,8,0x48434a)
}
// Public side of auditorium: fan profile, recessed doors and split flights.
local(296,-28,-pi/2,()=>{
 for(let k=-10;k<=10;k++){
  const x=3.22*k,h=23.94-.64*Math.abs(k)
  const low=Math.abs(k)<=1?4.72:0
  B(x,(h+low)/2,.7,3.15,h-low,1.4,'brick')
  B(x,h+.02,.7,3.19,.098,1.53,0x94533e)
  if(k===-1||k===0)pane(x+1.592,13,1.424,.56,16,1,7)
  else pane(x+1.592,h*.47,1.424,.56,h*.79,1,7)
 }
 B(0,1.18,1.72,34,.58,3.5,'base')
 for(let i=0;i<9;i++)B(0,(9-i)*.08,3.77+.38*i,32,(9-i)*.16,.392,'base')
 for(let s of [-1,1]){
  for(let j=0;j<22;j++){
   const h=1.49+.171*j
   B(s*(12+j*.42),h/2,2.82,.42,h,3,'base')
   B(s*(12+j*.42),h/2,4.4,.42,h+.41,.34,'brick')
   if(j%2===0)B(s*(12+j*.42),h+.53,4.4,.059,1.06,.064,silver)
  }
  for(let y of [2.05,2.54])beam([s*12,y,4.4],[s*21,y+3.66,4.4],.071,silver)
  portal(s*2.4,1.48,1.49,4.8);B(s*2.4,4.82,2.07,4.85,.144,1.59,steel)
  block(s*20.2,.75,30.8,1.6)
 }
 B(0,2.36,.65,.28,4.72,1.6,steel);block(0,.66,.28,1.6)
 for(let s of [-1,1])block(s*16.6,2.88,9.93,3.37)
})
// Bollards, benches, landscape edging, safety rails
for(let x=296;x<346;x+=2.5){
 if(Math.abs(x-320)<7)continue
 C(x,.287,18,.14,.69,0x828785);C(x,.587,18,.145,.11,0xeeb445)
 C(x,.664,18,.152,.06,0xc4c7c5);block(x,18,.31,.31)
}
for(let x of [-99,-83,-62])for(let z of [46,110]){
 const s=z==46?-1:1
 for(let k=0;k<4;k++)B(x,.68+k*.115,z+s*(.256+.023*k),3,.093,.079,0x975034)
 for(let i of [-1,1]){
  beam([x+i,.35,z+s*.22],[x+i,1.08,z+s*.35],.071,steel)
  for(let j=0;j<4;j++)B(x+i,.68+j*.115,z+s*(.21+.023*j),.034,.034,.029,silver)
 }
}
for(let i=0;i<4;i++)local(-8,78,i*pi/2,()=>{
 for(let a of [-3.24,-2.12,2.12,3.24]){
  B(a,1.02,3.24,.165,1.01,.165,'base');B(a,.68,3.24,.265,.26,.265,'lime')
  B(a,1.51,3.24,.244,.1,.244,'lime');C(a,1.646,3.24,.076,.21,cream)
  block(a,3.24,.22,.22)
 }
 for(let s of [-1,1])for(let k=0;k<3;k++)B(2.69*s,.83+.234*k,3.24,1.14,.081,.079,cream)
})
for(let x of [-11,-5])for(let z of [74,82]){
 C(x,.52,z,.18,.24,0x8b8e81);C(x,.661,z,.126,.063,0xcbd0c3)
}
// Recessed drain channels and bolted grates near the library.
for(let x of [-114.32,-55.61]){
 ground(x,78,.23,59,0x505556,-.009)
 for(let j=0;j<590;j++)B(x,-.004,48.59+j*.1,.205,.028,.06,0x787b74)
}
for(let z of [29,42,117,128]){
 for(let x of [-119.5,4,20]){
  C(x,-.055,z,.371,.038,steel);C(x,-.031,z,.32,.021,0x707373)
  for(let j=-4;j<=4;j++)B(x,-.019,z+j*.056,.53-.013*j*j,.009,.029,coal)
 }
}
for(let k=0;k<17;k++){
 let z=30+k*6
 if(Math.abs(z-78)<10)continue
 ground(12,z,.107,2.4,0xe5d4a2,-.042)
}
// Under the trees on the square. All furnishings are interpretive.
function cycle(x,z,r,tint){
 local(x,z,r,()=>{
  for(let s of [-1,1]){
   const a=.54*s
   place(tyre,a,.32,0,1,1,1,0x262e2d)
   place(rim,a,.32,0,1,1,1,0xabb2ab)
   for(let i=0;i<10;i++)beam([a,.32,0],[a+.318*Math.sin(i*TA/10),.32+.318*Math.cos(i*TA/10),0],.008,silver)
  }
  for(let [a,b] of [[[-.54,.32,0],[-.1,.28,0]],[[-.54,.32,0],[-.21,.77,0]],[[-.22,.89,0],[-.1,.28,0]],[[-.1,.28,0],[.39,.68,0]],[[-.2,.72,0],[.36,.78,0]],[[.54,.32,0],[.32,1,0]]])beam(a,b,.041,tint)
  B(-.23,.894,0,.257,.057,.155,black);B(.32,1,0,.045,.046,.52,black)
  for(let s of [-1,1])B(-.1,.3+s*.12,s*.14,.127,.036,.081,steel)
 })
}
const tyre=new T.TorusGeometry(.336,.022,6,24),rim=new T.TorusGeometry(.311,.011,5,24)
for(let x of [-87,-51,27]){
 const z=x==27?22:16
 for(let k=0;k<5;k++){
  cycle(x+1.18*k,z,.88+.09*k,[0x2b717f,0x4e626c,0xd59626,0x6c7b86,0x88402a][k])
  B(x+1.18*k,.33,z-.73,.055,.7,.055,steel)
 }
 B(x+2.36,.113,z-.73,5.57,.061,.061,silver)
 block(x+2.36,z,6.35,1.87)
}
// Bronze fittings and voussoirs. These are interpretive details within the photographed opening.
const bronze=0xb47535
for(let [y,r] of [[37.39,.556],[37.33,.575],[36.98,.602],[36.91,.606],[36.41,.714],[36.24,.794],[36.09,.918]]){
 relief(new T.TorusGeometry(r,.026,8,56),0,y,0,0xe5aa51,pi/2)
}
for(let k=0;k<36;k++){
 let a=k*pi/18
 for(let [y,r] of [[37.16,.556],[36.62,.614]])place(leaf,r*Math.cos(a),y,r*Math.sin(a),.045,.046,.045,bronze)
}
B(0,38.51,0,5.1,.26,.32,steel)
for(let s of [-1,1]){
 B(s*.37,38.09,0,.09,.79,.12,black)
 beam([s*.37,37.81,0],[0,37.65,0],.09,brass)
}
for(let i=0;i<4;i++) local(0,0,i*pi/2,()=>{
 for(let s of [-1,1]){
  for(let u=0;u<8;u++){
   B(1.781*s,35.32+u*.456,3.567,.233,.401,.092,'brick')
   C(s*1.535,35.45+u*.44,3.468,.034,.066,brass)
  }
  for(let j=0;j<10;j++){
   let v=-1.935+j*.43
   B(s*2.182,42+v,3.731,.039,.046,.023,steel)
   B(v,42+s*2.18,3.731,.046,.04,.023,steel)
  }
 }
 B(0,35.01,3.51,3.71,.14,.43,0x783e29)
 for(let k=-8;k<=8;k++)B(k*.211,39.035,3.566,.199,.32,.119,'brick')
 for(let t of [3.65,30.25,34.87,39.3,44.79])B(0,t,3.582,7.174,.061,.091,0x824531)
 B(0,3.59,3.616,7.31,.051,.088,0xb7a694)
 for(let k=-2;k<=2;k++){
  for(let t of [1.44,2.93])B(k*1.47,t,3.612,.016,1.425,.012,0x918d85)
  B(k*1.46,1.512,3.611,1.46,.013,.017,0x878784)
 }
})
// Library entrance. Glass canopy ribs, cable mounts, drainage and tactile paving.
local(-130,78,pi/2,()=>{
 for(let j=-4;j<=4;j++){
  let x=j*1.9
  B(x,8.653,-10,.076,.092,4.55,0x576771)
  B(x,8.37,-7.645,.12,.098,.21,0x839097)
  for(let z of [-11.71,-7.87]){
   C(x,8.743,z,.075,.078,steel);C(x,8.801,z,.031,.048,silver)
  }
  if(j%2==0){
   B(x,10.18,-11.942,.28,.44,.23,steel)
   for(let s of [-1,1])B(x+.09*s,10.18+.12*s,-11.808,.053,.053,.061,silver)
  }
 }
 for(let a of [-8.1,8.1])for(let s of [-1,1]){
  let x=a+s*.86
  B(x,6.24,-11.714,.043,3.13,.065,0x82919a)
 }
 for(let x of [-9,-3,3,9])for(let y of [.004,4.67]){
  let z=y>1?-1.56:13.54
  B(x,y,z,5.53,.052,.55,0xc4ad7c)
  for(let i=-21;i<=21;i++)for(let j=-1;j<=1;j++)C(x+i*.124,y+.032,z+j*.131,.031,.019,0x988360)
 }
 for(let s of [-1,1]){
  for(let x of [6,12]){
   let a=x*s
   B(a,5.125,-1.28,.065,1.06,.071,steel)
   C(a,4.714,-1.28,.119,.139,silver)
  }
  for(let t=0;t<28;t++){
   let a=23.2+t*.796
   B(s*a,1.09,.034,.022,2.18,.035,0x867f73)
  }
 }
})
// Street lights, window bays, garden edges, pavement furniture
for(let x of [-112,-86,-59,-4,23,149,178,275])for(let z of [24,52,105,132]){
 if(x<0&&z!=24&&z!=132&&x!=-112)continue
 B(x+1.21,5.244,z,.64,.044,.226,'bulb')
 C(x,.089,z,.252,.16,coal)
 for(let s of [-1,1])for(let t of [-1,1])C(x+s*.13,.173,z+t*.13,.022,.048,silver)
 pool(x+1.2,z,4.8,.044)
}
for(let x of [-109,-83,-58,-29])for(let z of [35,121]){
 C(x,.364,z,.068,.85,0x3c4648);C(x,.63,z,.079,.179,'bulb')
 C(x,.79,z,.098,.098,steel);block(x,z,.21,.21);pool(x,z,1.73,.045)
}
for(let x of [-74,-70,-66,-62])pool(x,10.3,3.5,.079)
for(let z of [69,73,77,81,85])pool(-139,z,4.7,4.713)
for(let x=40;x<156;x+=8)for(let z of [-15.92,-8.08])pool(x+.5,z,2.9,6.488)
for(let i=0;i<4;i++){
 let x=[-105,-80,-91,-60][i],z=i%2?114:41
 for(let j=0;j<4;j++){
  let a=x+j*.47
  B(a,.485,z,.45,.95,.46,0x444b4a)
  for(let k=0;k<6;k++)B(a-.186+.074*k,.404,z+.244,.059,.768,.042,0x98603d)
  B(a,.885,z+.232,.316,.121,.014,0x222624)
  B(a,1.047,z,.485,.08,.53,steel)
 }
 block(x+.705,z,1.92,.53)
}
// Interlocking hedge volumes and individually rooted blossoms. The path in front of the benches remains clear.
const stalk=new T.CylinderGeometry(.004,.009,1,5)
function garden(x,z,w,d,h,petals){
 B(x,.071,z,w,.157,d,'base')
 B(x,.166,z,w-.123,.047,d-.123,0x543f2a)
 for(let j=0;j<w/.39;j++){
  let a=x-w/2+.18+j*.39
  for(let t of [-1,1]){
   const b=z+t*d*.199
   place(leaf,a,.19+h*.27,b,.298,h*.38,d*.182,0x4d6923)
   for(let u=0;u<5;u++)branchCard(a+.1*F(),.17+h*.48,b+t*d*.185*F(),.49,h*.72,u%2?0x769646:0x5c8934,u*1.27,.28+.73*F())
   if(petals)for(let k=0;k<2;k++){
    let X=a+F()*.27-.145,Z=b+.13*(F()-.5),Y=.17+h*(.85+.302*F())
    place(stalk,X,Y/2+.082,Z,1,Y-.164,1,0x476322)
    const col=[0xff9c39,0xfbd759,0xe45235][Math.floor(3*F())]
    for(let q=0;q<5;q++){
      let angle=q*TA/5
      place(leaf,X+.034*Math.cos(angle),Y,Z+.034*Math.sin(angle),.037,.025,.037,col)
    }
    place(leaf,X,Y+.014,Z,.027,.027,.027,0xcc7011)
   }
  }
 }
}
for(let s of [-1,1])for(let x of [-105,-94,-88,-77,-70,-57])garden(x,78+s*32.4,5.04,1.03,.5,true)
for(let x of [-103,-76])for(let z of [39,117])garden(x,z,11.6,2.05,.81,false)
for(let x=-124;x<=-10;x+=.56){
 if(Math.abs(x+69)<5.7)continue
 for(let k=0;k<5;k++)branchCard(x+F()*.24,.38+F()*.165,30.72+.445*Math.sin(k*1.38),.61,.65,k%2?0x759337:0x58843e,k*1.61,.33+F()*.55)
}

for(let x of [-82,-51])for(let k=0;k<9;k++){
 let z=32+k*10.16
 if(x==-82&&k>1&&k<8)continue
 C(x,.02,z,.077,.052,0x3d4644)
}

const round=new T.SphereGeometry(1,10,7)
const trail=[],moving=new Map()
function person(x,y,z,r,sit=false,walk=0){
 local(x,z,r,()=>{
  const scale=.93+F()*.128
  frame.multiply(new T.Matrix4().makeTranslation(0,y,0))
  frame.scale(V(scale,scale,scale))
  let sw=F()*TA,actor,limb=0,mark
  if(walk){
   actor={walk,r,x,z,sw,parts:[],speed:1.05+F()*.38}
   trail.push(actor)
   mark=new Map([...batches.values()].map(o=>[o,o.rows.length]))
  }
  const pick=a=>a[Math.floor(F()*a.length)]
  let coat=pick([0x9e4939,0x376787,0xe0b45b,0x344853,0xe5e1cc,0x65877d,0xeeeeed,0xca7755,0x8d93b2])
  let pants=pick([0x2d3645,0x435873,0x292c31,0xa6937c]),skin=pick([0xe6b48a,0xeec59c,0xbd8365])
  const hip=sit?.608:.899
  const ball=(x,y,z,a,b,c,m)=>place(round,x,y,z,a,b,c,m)
  const tube=(a,b,r,m)=>{
   const u=V(...a),v=V(...b),p=u.clone().lerp(v,.5)
   place(round,p.x,p.y,p.z,r,u.distanceTo(v)*.61,r,m,new T.Quaternion().setFromUnitVectors(V(0,1,0),v.sub(u).normalize()))
  }
  function capture(){
   if(!actor)return
   for(let o of batches.values()){
    for(let i=mark.get(o)||0;i<o.rows.length;i++)moving.set(o.rows[i],{actor,limb})
    mark.set(o,o.rows.length)
   }
  }
  const hair=pick([0x302523,0x1e2025,0x44352e])
  ball(0,hip,0,.175,.145,.121,pants)
  ball(0,hip+.265,0,.207,.352,.135,coat)
  ball(0,hip+.441,0,.243,.131,.136,coat)
  C(0,hip+.56,0,.064,.17,skin)
  ball(0,hip+.701,.022,.107,.141,.114,skin)
  ball(0,hip+.76,-.012,.119,.109,.128,hair)
  ball(0,hip+.687,-.066,.104,.116,.074,hair)
  if(F()>.62)ball(0,hip+.62,-.143,.073,.174,.071,hair)
  for(let s of [-1,1]){
   ball(.102*s,hip+.692,.012,.019,.026,.019,skin)
   ball(.043*s,hip+.704,.127,.01,.009,.006,hair)
  }
  if(!sit&&F()<.7){
   ball(0,hip+.298,-.144,.164,.248,.116,0x293746)
   ball(0,hip+.202,-.216,.13,.115,.058,0x445565)
   for(let s of [-1,1])tube([s*.139,hip+.525,-.097],[s*.151,hip+.265,.116],.028,black)
  }
  if(sit)local(0,.396,0,()=>{
   for(const s of [-1,1]){
    B(s*.067,hip+.28,0,.137,.033,.202,0x994d34)
    B(s*.067,hip+.301,0,.13,.017,.187,cream)
   }
  })
  capture()
  for(const s of [-1,1]){
   limb=s
   const a=.094*s,knee=[a,sit?.514:.471,sit?.41:.041],ankle=[a,.089,sit?.435:0]
   tube([a,hip,0],knee,.088,pants);tube(knee,ankle,.069,pants)
   ball(a,.065,ankle[2]+.049,.073,.069,.146,cream)
   capture();limb=s*2
   const elbow=[s*.244,hip+.209,sit?.151:-.027],hand=[s*(sit?.116:.236),hip+(sit?.29:-.031),sit?.37:.096]
   tube([s*.188,hip+.458,0],elbow,.076,coat);tube(elbow,hand,.055,coat)
   ball(...hand,.049,.07,.045,skin);capture()
  }
 })
}
// Walking loops along unobstructed paths. Reverse at ends, with alternating arm and leg swings.
for(const [x,z,r,d,y=0] of [
 [-102,59,1.57,38],[-72,62,-1.57,37],[-101,98,1.57,38],[-105,85,1.57,47],[-64,103,3.14,50],[-60,50,0,39],[-111,52,0,49],
 [-102,21,1.57,81],[-25,23,-1.57,67],[-95,13,1.57,74],[-37,25,-1.57,74],[-45,140,1.57,36],
 [5,33,0,87],[7,113,3.14,86],[18,33,0,68],[39,-10,1.57,112,6.45],[143,-14.85,-1.57,94,6.45],
 [182,75,1.57,62],[244,82,-1.57,63],[257,-57,0,86],[263,21,3.14,66],[277,-39,0,71],[287,13,3.14,61],[201,21,1.57,46]
])person(x,y,z,r,false,d)
let Tform=new T.Matrix4(),swing=new T.Matrix4(),move=new T.Matrix4()
scene.userData.animateVisitors=t=>{
 for(let a of trail){
  let dist=(t*a.speed+a.sw*a.walk*.23)%(2*a.walk),back=dist>a.walk
  let step=Math.min(dist,2*a.walk)
  const x=a.x+step*Math.sin(a.r),z=a.z+step*Math.cos(a.r)
  const phase=t*5.6*a.speed+a.sw
  Tform.makeRotationY(a.r+(back?pi:0)).setPosition(x,.031*Math.abs(Math.sin(phase)),z)
  for(let {mesh,i,base,limb} of a.parts){
   if(!limb)move.copy(Tform)
   else{
    const arm=Math.abs(limb)>1,h=arm?1.34:.89
    swing.makeRotationX(Math.sin(phase)*Math.sign(limb)*(arm?-.33:.42))
    swing.setPosition(0,h*(1-swing.elements[5]),-h*swing.elements[6])
    move.multiplyMatrices(Tform,swing)
   }
   mesh.setMatrixAt(i,move.multiply(base));mesh.instanceMatrix.needsUpdate=true
  }
 }
}
for(let [x,z,r,y=0] of [[-75,72,.4],[-98,95,-.9],[-67,53,1],[-87,57,-1],[-108,71,.4],[-103,88,.3],[-59,93,-.5],[-89,102,1],[-25,37,1.4],[-22,101,1],[-44,52,0],[-38,90,-.8],[-15,63,.3],[-33,107,.6],[-18,19,1],[-92,17,1],[-63,16,.8],[-72,34,-.7],[-111,32,.8],[-3,13,1],[-8,7,.4],[9,7,2],[14,-10,.8],[-134,73,1,4.64],[-138,86,1,4.64],[56,-9,.9,6.45],[121,-14,1.7,6.45],[181,-16,.5],[190,21,1],[220,24,1],[246,36,1],[256,-15,2],[260,-38,-.1],[284,-8,1],[282,-36,1],[277,24,.8],[239,66,1],[203,86,2],[193,132,1],[285,130,.5],[315,19,1]]){
 person(x,y,z,r);person(x+1.23*Math.sin(r),y,z+1.23*Math.cos(r),r+pi)
 if(F()<.48)person(x+1.08*Math.sin(r+1),y,z+1.08*Math.cos(r+1),r-1.68)
}
for(let x of [-99,-83,-62])for(let z of [46,110])person(x-.39,.019,z,z===46?0:pi,true)
// Tree islands and shaded seating outside the main ceremonial plaza.
for(let [x,z] of [[-39,29],[-23,29],[-13,127],[-43,127],[-104,123],[-92,34],[-75,124],[199,48],[221,52],[241,45],[201,106],[228,106],[257,109],[258,-58],[258,-29],[258,5],[257,32],[281,29],[279,-55],[285,17],[317,34],[-157,16],[-193,14],[-170,141]]){
 ground(x,z,12,4.3,'grass',.021)
 for(let t of [-1,1]){
  tree(x+3.37*t,z,6.26+F()*3)
  for(let j=0;j<11;j++){
   let a=x+3.37*t+F()*3-1.5,b=z+F()*3-1.5
   branchCard(a,.43,b,.75,.7,F()<.5?0x7c9635:0x587d36,F()*pi,.61)
  }
 }
 for(let t of [-1,1])B(x,.067,z+t*2.15,12,.19,.126,'base')
 for(let j=-2;j<=2;j++)B(x,.505,z+.145*j,3,.096,.123,wood)
 for(let s of [-1,1])B(x+s*1.21,.247,z,.154,.54,.6,steel)
 block(x,z,3,.71)
 if(F()<.6)person(x,.015,z,0,true)
}
for(let [x,z] of [[-108,28],[-104,131],[-37,13],[198,18],[209,18],[256,-44],[260,38],[306,26],[211,135]]){
 for(let i=0;i<7;i++)cycle(x+i*.883,z,1.18+F()*.27,[0xf7b525,0x576877,0x326776,0xc55839][i%4])
 block(x+2.65,z,6.4,1.98)
}
// Road traffic and parked cars, with tires, wheel hubs and recessed window bands.
for(let [x,z] of [[86,12],[86,49],[93,84],[93,-35],[100,-62],[106,17],[106,73],[100,26],[19,43],[19,49],[19,56],[19,84],[19,91],[19,97],[272,-59],[272,-47],[272,9],[272,16]]){
 local(x,z,x<95?pi:0,()=>{
  const paint=[0xf3efdf,0x7e8a98,0xa54438,0x354854][Math.floor(F()*4)]
  B(0,.648,0,1.86,.678,4.47,paint);B(0,1.167,-.15,1.695,.607,2.72,black)
  B(0,1.512,-.15,1.717,.105,2.74,paint)
  for(let s of [-1,1]){
   for(let a of [-1.364,-.25,1.11])B(s*.846,1.19,a,.066,.561,.104,paint)
   for(let u of [-1.48,1.48]){
    place(tyre,s*.93,.327,u,1,1,2,black,new T.Quaternion().setFromAxisAngle(V(0,1,0),pi/2))
    for(let k of [0,1])place(cyl,s*(.916+.072*k),.327,u,k?.191:.336,k?.038:.155,k?.191:.336,k?silver:black,new T.Quaternion().setFromAxisAngle(V(0,0,1),pi/2))
   }
   B(s*.633,.73,2.246,.443,.178,.031,'bulb')
   B(s*.633,.73,-2.246,.517,.205,.035,0xb33729)
  }
  B(0,.563,2.247,.766,.263,.041,black);block(0,0,2.05,4.53)
 })
}
// Ground-level meadow. Blade clusters with curved tips fade into the textured sod.
const bladePos=[],bladeColor=[],bladeIx=[]
for(let i=0;i<3800;i++){
 const x=4*F()-2,z=4*F()-2,h=.052+.095*F(),a=TA*F()
 const tint=new T.Color([0x75962c,0x9ea64b,0x688c36,0x92ac4c,0xb4b85b,0x567527][i%6])
 for(let k=0;k<4;k++){
  const b=a+k*1.76,H=h*(.64+F()*.57),u=Math.cos(b),v=Math.sin(b),w=.004+F()*.005
  const start=bladePos.length/3
  for(let [t,side] of [[0,-1],[0,1],[.58,-.62],[.58,.62],[1,0]]){
   const r=(.14+.52*t*t)*H
   bladePos.push(x+u*r-v*side*w+.015*t,t*H-.006,z+v*r+u*side*w)
   const l=.37+t*.95
   bladeColor.push(tint.r*l,tint.g*l,tint.b*l)
  }
  bladeIx.push(start,start+1,start+2,start+1,start+3,start+2,start+2,start+3,start+4)
 }
}
const meadow=new T.BufferGeometry()
meadow.setAttribute('position',new T.Float32BufferAttribute(bladePos,3))
meadow.setAttribute('color',new T.Float32BufferAttribute(bladeColor,3))
meadow.setIndex(bladeIx);meadow.computeVertexNormals()
const sod=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const patches=[]
for(let [x0,z0,w,d,y] of [[-52,34,52,88,.005],[-110,23,52,20,-.008],[-110,111,52,20,-.008],[162,40,88,32,-.04],[162,86,88,32,-.04],[22,17,36,48,-.042],[22,90,36,40,-.042]]){
 for(let x=x0+2;x<x0+w;x+=4)for(let z=z0+2;z<z0+d;z+=4){
  if(Math.abs(x+8)<6.5&&Math.abs(z-78)<6.5)continue
  let m=new T.Mesh(meadow,sod)
  m.rotation.y=pi/2*Math.floor(F()*4);m.position.set(x,y,z);m.visible=false;m.receiveShadow=true
  scene.add(m);patches.push(m)
 }
}
scene.userData.grassAt=p=>{
 for(let m of patches){
  const d=p.distanceTo(m.position)
  m.visible=d<8.6
  if(m.visible)m.scale.y=Math.min(1,(8.6-d)*.32)
 }
}
for(let k=0;k<940;k++){
 const x=-52+F()*50,z=F()<.5?33.3+F()*3:120+F()*2.7
 const t=F()
 if(t<.63){
  place(leaf,x,.014,z,.041,.006,.019,0xaba043,new T.Quaternion().setFromAxisAngle(V(0,1,0),F()*TA))
 }else{
  const h=.087+.085*F()
  C(x,h*.5,z,.0027,h,0x527334)
  for(let j=0;j<5;j++)place(leaf,x+.015*Math.sin(j*1.257),h,z+.015*Math.cos(j*1.257),.013,.006,.013,t<.9?0xfff8da:0xe8b740)
  place(leaf,x,h+.005,z,.009,.008,.009,0xeba72b)
 }
}

// Three illustrative interiors. All share the exterior coordinate system.
function portal(x,y,z,w){
 const side=(w-2.76)/2
 for(const s of [-1,1]){
  const u=x+s*(w-side)/2
  pane(u,y+1.37,z,side,2.74,1,1)
  B(u,y+.19,z+.12,side,.26,.07,steel)
  block(u,z,side,.22)
  const a=x+s*1.38
  B(a,y+1.38,z,.086,2.77,.21,silver)
  B(a+s*.18,y+1.21,z+.21,.046,.76,.062,silver)
  for(let j of [.9,1.53])B(a+s*.18,y+j,z+.14,.049,.045,.17,silver)
  for(let k=0;k<6;k++)B(u+s*(k-2.5)*.14,y+1.49,z+.15,.068,.051,.023,cream)
 }
 B(x,y+3,z,w,.61,.26,black)
 B(x,y+2.7,z+.1,2.8,.036,.18,'bulb')
 B(x,y+.02,z,2.81,.038,1.26,0x374442)
 for(let j=-7;j<8;j++)B(x,y+.044,z+.08*j,2.81,.012,.024,0x596463)
}
function lettering(x,y,z,w,h,txt,fg='#fff7d9',bg='#184843'){
 art(x,y,z,w,h,(c,n)=>{
  c.fillStyle=bg;c.fillRect(0,0,n,n);c.scale(h/w,1)
  c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
  c.font='600 '+Math.min(296,430*w/(h*txt.length))+'px Microsoft YaHei, sans-serif'
  c.fillText(txt,n*w/h/2,263,n*w/h*.91)
 })
}
// Indirect light and variations under the ceiling strips, including at night.
surfaces.room=new T.MeshLambertMaterial()
for(let key of ['room','oak','felt','pearl']){
 const mat=surfaces[key],original=mat.onBeforeCompile
 mat.customProgramCacheKey=()=>key
 mat.onBeforeCompile=function(sh){
  original.call(this,sh)
  sh.vertexShader='varying vec3 interiorPt;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ninteriorPt=(instanceMatrix*vec4(position,1.)).xyz;')
  sh.uniforms.floorShade={value:contact}
  sh.fragmentShader='uniform sampler2D floorShade;varying vec3 interiorPt;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 p=interiorPt;
   float fall=.5+.5*cos(p.x*1.57)*cos(p.z*1.57);
   float up=.5+.5*(inverseTransformDirection(normal,viewMatrix)).y;
   if((p.x< -141.74&&p.x> -154.6&&abs(p.z-78.)<12.1)||(abs(p.x+69.)<13.2&&p.z<8.1&&p.z> -9.1)||(p.x>294.4&&p.x<336.&&abs(p.z+28.)<12.1)){
    outgoingLight=outgoingLight*.51+diffuseColor.rgb*vec3(1.,.895,.762)*(.26+.29*up+.19*fall);
   }
   ${key==='pearl'||key==='felt'?'outgoingLight*=.26+.74*texture2D(floorShade,(p.xz+vec2(256.))/640.).r;':''}
   #include <opaque_fragment>`)
 }
}
function roomBox(x,y,z,w,h,d,m){
 if(typeof m==='string')return B(x,y,z,w,h,d,m)
 place(box,x,y,z,w,h,d,'room')
 batches.get(box.id+'room').rows.at(-1)[1].setHex(m)
}
const I=roomBox
function fixture(x,y,z,w,h,d,m){I(x,y+h/2,z,w,h,d,m);block(x,z,w,d)}
function plant(x,y,z){
 C(x,y+.29,z,.278,.56,0xcaab86);C(x,y+.57,z,.31,.08,cream);C(x,y+.608,z,.268,.024,0x493d37)
 for(let j=0;j<24;j++){
  const a=j*2.4,r=.16+.31*F(),h=.4+F()*.72
  let b=V(Math.sin(a)*r,h,Math.cos(a)*r)
  place(round,x+b.x/2,y+.61+h/2,z+b.z/2,.083,b.length()*.52,.037,[0x336643,0x669946,0x83a241][j%3],new T.Quaternion().setFromUnitVectors(V(0,1,0),b.normalize()))
 }
 block(x,z,.57,.57)
}
function chair(x,y,z,dir,tint){
 I(x,y+.45,z,.49,.073,.485,tint);I(x,y+.72,z+.218*dir,.485,.479,.065,tint)
 for(let u of [-1,1]){
  I(x+.194*u,y+.224,z,.035,.442,.376,steel)
  I(x+.194*u,y+.04,z,.055,.061,.488,black)
 }
}
function shell(w,depth,f,h,start,carpet){
 const z=start-depth/2
 I(0,f-.09,z,w,.2,depth,'pearl')
 I(0,f+h+.09,z,w,.18,depth,0xe1dbce)
 if(carpet)I(0,f+.018,z,w-1.6,.012,depth-1.3,'felt')
 for(let s of [-1,1]){
  fixture(s*w/2,f,z,.19,h,depth,0xece6d6)
  I(s*(w/2-.11),f+.68,z,.049,1.33,depth,'oak')
  I(s*(w/2-.148),f+.09,z,.058,.18,depth,steel)
  for(let a=1;a<depth;a+=2){
   I(s*(w/2-.14),f+h*.56,start-a,.13,h*.88,.087,0xb4a288)
  }
 }
 for(let a=-w/2+.6;a<w/2;a+=.64)I(a,f+h-.01,z,.043,.065,depth,0xaf9f8c)
 for(let a=-8;a<=8;a+=4){
  for(let b=1.8;b<depth;b+=3.9){
   I(a,f+h-.16,start-b,2.93,.26,.43,0x9c958d)
   I(a,f+h-.299,start-b,2.84,.034,.35,'bulb')
  }
 }
}
local(-130,78,pi/2,()=>{
 const y=4.64
 shell(24,11.75,y,5.72,-12.12,false)
 I(0,y-2.4,-20.91,24,4.59,5.82,'lime')
 I(0,y+3.42,-14.93,24,.22,5.45,0xeadccc)
 // keep the central volume open to the high ceiling
 for(const s of [-1,1])lettering(2.88*s,y+3.05,-11.797,3.95,.48,'图 书 馆   /   LIBRARY')
 for(let x=-10;x<=10;x+=2){
  I(x,y+3.29,-14.95,.14,.05,5.18,'bulb')
  for(let t of [-1,1])I(x+.127*t,y+3.27,-14.95,.085,.11,5.18,'oak')
 }
 for(const s of [-1,1]){
  local(2.88*s,-12.32,pi,()=>lettering(0,y+2.99,.04,2.52,.44,'↑  出 口   EXIT'))
  for(let i=0;i<2;i++){
   let x=s*(6.03+i*4.13)
   C(x,y+2.84,-17.76,.268,5.68,'base');C(x,y+.22,-17.76,.34,.44,brass)
   block(x,-17.76,.58,.58)
  }
  plant(s*5.76,y,-14.15);plant(s*10.86,y,-22.87)
  for(let j=0;j<2;j++){
   let x=s*8.35,z=-15-j*6.03
   I(x,y+.733,z,4.17,.1,1.38,'oak');block(x,z,4.26,2.44)
   for(let t of [-1,1]){
    I(x+t*1.87,y+.356,z,.116,.721,1.22,steel)
    for(let k=-1;k<=1;k++){
     chair(x+k*1.25,y,z+t*.946,t,0x327063)
     I(x+k*1.25,y+.811,z+t*.38,.34,.047,.238,k===1?0x944a36:cream)
     I(x+k*1.25,y+.84,z+t*.38,.328,.016,.211,0xfff6d9)
    }
   }
   I(x,y+1.285,z,3.8,.087,.21,0x3b5951);I(x,y+1.235,z,3.66,.033,.187,'bulb')
   for(let t of [-1,1])I(x+t*1.74,y+1.01,z,.035,.53,.035,brass)
   if(j===1)person(x,y,z+.94,pi,true)
  }
 }
 fixture(0,y,-23.81,24,5.7,.17,0xede7d6)
 for(let a=-5;a<=5;a++){
  let x=a*1.81
  I(x,y+1.24,-23.49,1.8,2.48,.49,'oak')
  I(x,y+1.24,-23.224,1.7,2.3,.043,0x46372a)
  for(let k=0;k<6;k++){
   let h=y+.079+.386*k
   I(x,h,-23.117,1.79,.049,.38,'oak')
   for(let j=0;j<23;j++){
    let u=x-.78+j*.071,v=.231+F()*.117,l=-23.068+F()*.05
    I(u,h+.025+v/2,l,.046+F()*.022,v,.207,[0xbc6948,0x284960,0x3a716c,0xefdbac,0x72858a,0x953532,0x465882][Math.floor(F()*7)])
    I(u,h+.087,l+.105,.045,.023,.006,cream)
   }
  }
 }
 lettering(0,y+3.49,-23.68,5.43,.72,'雁栖馆　·　阅览区')
 fixture(0,y,-17.58,3.26,1.04,1.08,'oak')
 for(let j=-14;j<=14;j++)I(j*.107,y+.52,-17.024,.044,.89,.05,0x855034)
 I(0,y+1.07,-17.58,3.36,.095,1.19,cream)
 lettering(0,y+.69,-16.975,2.03,.338,'咨 询　 INFORMATION')
 for(let x of [-.91,.91]){
  I(x,y+1.385,-17.64,.49,.33,.057,0x34484a)
  I(x,y+1.21,-17.64,.063,.24,.07,steel)
 }
 person(.25,y,-18.54,0)
})

local(-69,8,0,()=>{
 const y=.78
 shell(26,16.55,y,4.12,-.34,false)
 fixture(0,y,-16.82,26,4.14,.23,0xe6e0ca)
 lettering(0,3.79,-.082,3.87,.43,'教一楼　 /　 教室')
 local(0,-.56,pi,()=>lettering(0,3.8,.01,2.2,.395,'↑  出 口   EXIT'))
 for(let s of [-1,1]){
  // Recessed wall lining below the window ribbon.
  I(s*7.7,y+2.01,-1.08,10.5,4.19,.14,0xe4dac4)
  plant(s*3.15,y,-1.95);plant(s*10.9,y,-15.7)
  I(s*5.96,y+1.9,-16.61,5.41,2.45,.162,silver)
  I(s*5.96,y+1.9,-16.51,5.29,2.33,.083,0x214743)
  I(s*5.96,y+.752,-16.416,5.35,.064,.219,steel)
  for(let j=-2;j<=2;j++)I(s*5.96+j*.58,y+.805,-16.388,.11,.018,.026,cream)
  for(let i=0;i<7;i++){
   let z=-3.69-i*1.41
   for(let k of [0,1]){
    const x=s*(3.24+5*k)
    block(x,z+.28,3.53,1.04)
    I(x,y+.791,z,3.57,.069,.564,'oak')
    I(x,y+.549,z-.237,3.47,.41,.045,0xb69672)
    for(let t of [-1,1])I(x+t*1.55,y+.38,z,.058,.756,.487,steel)
    for(let j=-1;j<=1;j++){
     chair(x+j*1.11,y,z+.62,1,0x566f78)
     if(F()<.19){
      person(x+j*1.11,y-.068,z+.62,pi,true)
      I(x+j*1.11,y+.845,z,.32,.028,.23,0xf4e9d4)
     }
    }
   }
  }
  fixture(s*5.07,y,-14.91,1.65,1.03,.78,'oak')
  I(s*5.07,y+1.04,-14.91,1.77,.087,.876,steel)
  beam([s*5.07,y+1.07,-14.91],[s*5.07+.17,y+1.41,-14.94],.016,steel)
 }
 I(0,y+2,-16.55,6.3,3.38,.134,0x37434b)
 I(0,y+3.78,-16.37,6.49,.165,.237,silver)
 art(0,y+2,-16.459,6.07,3.17,(c,n)=>{
  c.fillStyle='#e8f1ec';c.fillRect(0,0,n,n);c.fillStyle='#204951';c.fillRect(0,0,n,102)
  c.fillStyle='#ffffff';c.font='bold 34px Microsoft YaHei';c.fillText('大学物理    /    波的叠加',22,64)
  c.strokeStyle='#9aa9af';c.lineWidth=1
  for(let i=0;i<18;i++){c.beginPath();c.moveTo(24+27*i,145);c.lineTo(24+27*i,400);c.stroke()}
  for(let i=0;i<10;i++){c.beginPath();c.moveTo(24,150+27*i);c.lineTo(483,150+27*i);c.stroke()}
  for(let i=0;i<3;i++){
   c.strokeStyle=['#de8046','#257d8e','#173a5b'][i];c.lineWidth=3;c.beginPath()
   for(let t=0;t<459;t++){const a=Math.sin(t*.06),b=Math.sin(t*.074);c.lineTo(t+24,273+56*[a,b,a+b][i])}c.stroke()
  }
  c.fillStyle='#284554';c.font='28px Georgia';c.fillText('y(t)  =  sin(ω₁t)  +  sin(ω₂t)',98,465)
 })
 I(0,y+3.55,-8,.63,.21,.43,cream);C(0,y+3.86,-8,.043,.55,steel)
})
local(296,-28,-pi/2,()=>{
 const y=1.48
 shell(24,41.33,y,11.38,1.48,true)
 lettering(0,4.55,1.64,4.78,.43,'学生礼堂   /   AUDITORIUM')
 for(let s of [-1,1]){
  I(s*8.38,3,.04,7.16,6,.18,'oak')
  local(s*2.4,-.28,pi,()=>lettering(0,4.43,.02,2.64,.51,'↑  出 口   EXIT'))
  plant(s*6,y,-1.57)
  for(let i=0;i<13;i++){
   let z=-2.5-i*2.76
   I(s*11.79,y+5.38,z,.31,10.68,2.58,'oak')
   I(s*11.59,y+4.86,z,.091,3.45,.14,'bulb')
   for(let k=-3;k<=3;k++)I(s*11.611,y+2.63,z+.33*k,.07,5.26,.064,0x845032)
  }
  for(let row=0;row<16;row++){
   const z=-5.6-row*1.41
   for(let j=0;j<10;j++){
    let x=s*(3.84+j*.76)
    chair(x,y,z,1,0x892434)
    I(x,y+.858,z+.218,.608,.676,.202,0xa53739)
    I(x,y+.504,z,.615,.156,.544,0xac3034)
    I(x+s*.347,y+.622,z,.091,.104,.616,0x7e5436)
    if(F()<.117)person(x,y+.026,z,pi,true)
   }
   block(s*7.27,z,7.63,.66)
  }
  for(let i=0;i<28;i++)C(s*(7.5+i*.154),y+5.22,-33.77+.124*Math.cos(i),.156,10.4,i%2?0x712330:0x9b2435)
  for(let k=0;k<4;k++)I(s*8.34,y+7.7-.59*k,-32.87,.864,.558,.553,black)
 }
 fixture(0,y,-35.5,23.91,.896,8.82,'oak')
 for(let i=0;i<6;i++)fixture(0,y,-31.1+.34*i,6,(6-i)*.15,.35,'oak')
 I(0,y+5.8,-36,16.3,8.5,.32,black)
 I(0,y+5.8,-35.8,15.91,8.24,.09,0x27405b)
 lettering(0,y+6.22,-35.72,12.6,2.21,'雁 栖 湖　·　学 术 讲 座','#f6ead5','#213952')
 lettering(0,y+4.28,-35.72,9.6,.94,'Y A N Q I    L A K E    /    L E C T U R E','#e7bc81','#213952')
 I(0,y+10.08,-33.83,23.86,2.34,.436,0x772033)
 for(let i=-7;i<=7;i++){C(i*1.4,y+8.71,-32.86,.162,.5,steel);C(i*1.4,y+8.44,-32.86,.141,.049,'bulb')}
 I(5.91,y+1.46,-32.69,1.04,1.13,.74,'oak')
 I(5.91,y+2.05,-32.69,1.27,.061,.83,black)
})

// Ground contact darkening from the same footprints as the collision model.
const contact=texture((c,n)=>{
 c.fillStyle='#fff';c.fillRect(0,0,n,n)
 c.scale(n/640,n/640);c.translate(256,256)
 for(let [a,z,b,d] of walls){
  if(b-a>49&&d-z>79||a>245&&z>36&&z<129)continue
  let q=b-a>4&&d-z>4?3.6:1.42
  for(let k=1;k<=7;k++){
   const extent=q*k/7-.32
   c.fillStyle='rgba(17,21,25,'+(.115-.011*k)+')';c.fillRect(a-extent,z-extent,b-a+2*extent,d-z+2*extent)
  }
 }
},2048)
contact.flipY=false;contact.colorSpace=T.NoColorSpace;contact.wrapS=contact.wrapT=T.ClampToEdgeWrapping
for(const id of ['slab','road','grass','tile','base','lime','brick']){
 const mat=surfaces[id],before=mat.onBeforeCompile
 mat.onBeforeCompile=s=>{
  before(s);s.uniforms.contactMap={value:contact}
  s.fragmentShader='uniform sampler2D contactMap;\n'+s.fragmentShader.replace('#include <alphamap_fragment>',`
  float occ=texture2D(contactMap,(surfaceP.xz+vec2(256.))/640.).r;
  diffuseColor.rgb*=mix(occ,1.,smoothstep(.13,2.22,surfaceP.y));
  #include <alphamap_fragment>
  `)
 }
}

// Separate repetitions by material; keep draw calls low
for(let {g,mat,rows} of batches.values()){
 let partitions=new Map()
 for(let item of rows){
  let e=item[0].elements,key=Math.floor(e[12]/94)+'/'+Math.floor(e[14]/94)
  if(moving.has(item))key='walking'
  if(!partitions.has(key))partitions.set(key,[])
  partitions.get(key).push(item)
 }
 for(const rows of partitions.values()){
 let mesh=new T.InstancedMesh(g,mat,rows.length)
 rows.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
 if(moving.has(rows[0])){
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  rows.forEach((item,i)=>{
   const {actor,limb}=moving.get(item)
   const base=new T.Matrix4().makeRotationY(actor.r).setPosition(actor.x,0,actor.z).invert().multiply(item[0])
   actor.parts.push({mesh,i,limb,base})
  })
 }else mesh.castShadow=true
 mesh.receiveShadow=true;scene.add(mesh)}
}
for(let j=0;j<3;j++){
 let geo=new T.PlaneGeometry(1,1,320,7),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  let a=p.getX(i)*TA,t=p.getY(i)+.5,r=435+130*j+216*t+12*R()
  let h=59+39*j+20*Math.sin(7*a+j)+12*Math.cos(16*a+3*j)+7*Math.sin(31*a)+6*R()
  p.setXYZ(i,r*Math.cos(a),t*h-12,r*Math.sin(a))
 }
 geo.computeVertexNormals()
 scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({color:[0x294c37,0x295058,0x345069][j],flatShading:true,side:T.DoubleSide})))
}
return walls
}
