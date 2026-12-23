import * as T from 'three'
import {build} from './world.js'
const canvas=$('stage'), renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.13,1600)
scene.fog=new T.FogExp2(0xddeaf0,.00153)
const sun=new T.DirectionalLight(0xfff1d7,3.01)
sun.position.set(110,119,146);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-215,right:215,bottom:-192,top:192,near:.1,far:550})
sun.shadow.mapSize.setScalar(Math.min(renderer.capabilities.maxTextureSize,innerWidth<750?2048:4096))
sun.shadow.normalBias=.052;sun.shadow.bias=-.00009
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
const hemi=new T.HemisphereLight(0xe3f1ff,0xf7ede5,1.41);scene.add(sun,hemi)
// Procedural day sky with thin high clouds.
let sky=new T.Mesh(new T.SphereGeometry(1190,48,32),new T.ShaderMaterial({uniforms:{skyTime:{value:0},sunVector:{value:sun.position.clone().normalize()}},side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 p;
uniform float skyTime;uniform vec3 sunVector;
float hsh(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+1.),f.x),f.y);}
void main(){
 vec3 d=normalize(p);float h=clamp(d.y*1.36,0.,1.);
 vec3 col=mix(vec3(.84,.916,.976),vec3(.057,.309,.667),pow(h,.64));
 vec2 uv=d.xz*3./max(.06,d.y+.06);
 float cloud=0.,a=.5;
 for(int i=0;i<6;i++){cloud+=a*noise2(uv);uv=mat2(1.68,1.26,-1.26,1.68)*uv+1.;a*=.52;}
 float mask=smoothstep(.51,.79,cloud)*smoothstep(.02,.16,d.y);
 vec3 lightDir=sunVector;
 col=mix(col,vec3(.987,.981,.988),mask*.84);
 col+=vec3(.8,.67,.43)*pow(max(dot(d,lightDir),0.),17.);
 if(skyTime>.5){
 float rim=pow(max(dot(lightDir,d),0.),22.);
 vec3 dawn=mix(vec3(1.,.49,.26),vec3(.10,.185,.34),pow(h,.62));
 dawn+=rim*vec3(1.,.53,.19);
 dawn=mix(dawn,vec3(1.,.707,.48),mask*.84);
 vec3 blue=mix(vec3(.13,.185,.32),vec3(.006,.012,.054),pow(h,.46));
 vec2 cell=vec2(atan(d.z,d.x),asin(d.y))*226.;
 float star=step(.989,hsh(floor(cell)))*(1.-smoothstep(.01,.18,length(fract(cell)-.5)))*h;
 blue+=.4*star+vec3(.055,.05,.06)*mask;
 col=skyTime<1.5?dawn:blue;
}
gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`}))
scene.add(sky)

const walls=build(scene),clamp=T.MathUtils.clamp
scene.userData.reflections(renderer)
setInterval(()=>{scene.userData.setHands();dirty=true},30000)
const stops=[
 ['广场',-56,87,-.61,.16,'M2 20h20M4 16h16M6 12h12M12 12V2l7 2-7 3'],
 ['钟楼',13,36,.347,.48,'M6 22V3l12-1v20M4 22h16M9 12h6M10 15v4M14 15v4M15 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 5.7V7l1 .5'],
 ['图书馆',-83,81,Math.PI/2,.075,'M2 21h20M4 18V6h16v12M2 3h20M7 6v12M17 6v12M10 18v-6h4v6'],
 ['教一楼',-69,35,0,.04,'M2 21h20M4 21V4h16v17M8 8h1m6 0h1M8 12h1m6 0h1M10 21v-5h4v5'],
 ['国科大桥',37,-12,-Math.PI/2,.084,'M2 17h20M2 16Q12 -4 22 16M7 10v10M17 10v10M12 7v10'],
 ['东区',266,28,-.74,.16,'M2 20h20M4 20V9l9-5v16M13 10h7v10M8 11v1m0 3v1m8-3v3']
]
let walking=false, index=-1, x=0,z=52,yaw=0,pitch=.32,az=.79,el=.367,radius=172,tx=-59,tz=38,dirty=true
let keys={},touches=new Map(),drag=null,dist=0
const narrow=()=>matchMedia('(max-width:740px),(pointer:coarse)').matches
// Architectural detail viewer. Azimuth zero looks north; keep the inspection camera outside walls.
const views=[
 ['钟盘与钟室',0,39.43,0,.17,-.028,20.4,8.4,31,3.15],
 ['镂空砖格',0,21,0,.365,-.24,27,8,43,3.15],
 ['图书馆台阶',-130,4.52,78,1.87,.12,29,15.4,40,.55],
 ['入口雨棚',-141.8,6.75,78,1.69,.008,10,5.7,17,.45],
 ['中庭回廊',-174,7.67,78,1.14,.18,20,10,22,.45],
 ['教一楼柱廊',-48,7,8,1.04,.016,29,8,40,.25],
 ['桥拱节点',65,14.3,-12,.81,.28,23,13,40,3.14],
 ['礼堂西侧',296,9,-28,-1.31,.22,48,17,63,.33],
 ['钟室铜钟',0,36.98,0,.02,.06,7.7,5.4,16,3.15],
 ['西侧引桥',26,3.2,-12,-1.06,.22,21,14,32,.43],
 ['广场花坛',-80,1.21,45.6,.63,.145,11.2,7.8,17,.8],
 ['草叶与野花',-31,.15,34.17,-.28,.138,1.65,.81,4.6,2.98],
 ['树下小憩',-99,.94,46,.33,.122,5.2,2.3,7.2,.55]
]
let focus=-1,prevWalk=false,viewR=0,viewA=0,viewE=0
function inspect(i){
 stop()
 if(focus<0)prevWalk=walking
 focus=(i+views.length)%views.length;walking=false
 const v=views[focus];viewA=v[4];viewE=v[5];viewR=v[6]
 $('which').textContent=(focus+1)+' / '+views.length+'　'+v[0]
 dirty=true;ui()
}
function leave(){if(focus<0)return;focus=-1;walking=prevWalk;dirty=true;ui()}
$('inspect').onclick=()=>inspect(walking?[0,0,2,5,6,7][index]||0:0)
$('prev').onclick=()=>inspect(focus-1)
$('next').onclick=()=>inspect(focus+1)
$('exit').onclick=leave
function zoomView(factor){
 if(focus>=0)viewR=clamp(viewR*factor,views[focus][7],views[focus][8])
 else if(!walking)radius=clamp(radius*factor,47,390)
 else lens=clamp(lens*factor,.34,1.15)
 dirty=true
}
let lens=1
function detailCamera(){
 const [,a,h,b]=views[focus]
 let r=viewR*(cam.aspect<1?1.27:1)
 
 if(focus==4)r=Math.min(19,r)
 const d=r*Math.cos(viewE)
 cam.position.set(a+d*Math.sin(viewA),h+r*Math.sin(viewE),b+d*Math.cos(viewA))
 cam.lookAt(a,h,b);cam.fov=cam.aspect<1?65:47
}

const entrances=[
 ['图书馆',-143.72,81,Math.PI/2-.191,-.04,-134,81,-Math.PI/2],
 ['教一楼',-69,6.12,0,-.04,-69,13,Math.PI],
 ['学生礼堂',297.8,-25.6,-Math.PI/2+.083,.09,287,-25.6,Math.PI/2]
]
function currentRoom(){
 if(!walking||focus>=0)return -1
 if(x< -142.16&&x> -154&&Math.abs(z-78)<12)return 0
 if(z<7.67&&z> -9&&Math.abs(x+69)<13)return 1
 if(x>294.6&&x<336&&Math.abs(z+28)<12)return 2
 return -1
}
function menu(v){
 $('rooms').classList.toggle('open',v);$('choices').hidden=!v;$('inside').setAttribute('aria-expanded',String(v))
}
function relocate(i,exit=false){
 const a=entrances[i];mode(true,[2,3,5][i])
 x=a[exit?5:1];z=a[exit?6:2];yaw=a[exit?7:3];pitch=exit?0:a[4]
 menu(false);dirty=true
}
$('inside').onclick=()=>{
 const i=currentRoom()
 if(i>=0)relocate(i,true)
 else menu($('choices').hidden)
}
$('choices').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>relocate(i))
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;dirty=true;ui()}
function ui(){
 $('rooms').hidden=focus>=0||mapped;menu(false)
 $('detailbar').hidden=focus<0||mapped
 $('inspect').hidden=focus>=0||mapped
 $('dock').hidden=focus>=0||mapped
 $('comp').hidden=focus>=0||mapped; $('time3').hidden=mapped
 
 document.body.classList.toggle('walking',walking)
 $('air').classList.toggle('sel',!walking);$('walk').classList.toggle('sel',walking)
 ;[...$('dock').children].forEach((b,i)=>b.classList.toggle('sel',walking&&i==index))
 $('tip').textContent=focus>=0?(narrow()?'拖动环绕 · 双指缩放':'拖动环绕　·　滚轮缩放　·　方向键切换　·　Esc 返回'):walking?'WASD 移动　·　拖动环视　·　滚轮变焦　·　Shift 快走':narrow()?'拖动旋转 · 双指缩放 · 点地标步行':'拖动旋转　·　滚轮缩放　·　WASD 平移　·　点击地标步行'
}
function stop(){keys={};touches.clear();drag=null;document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))}
function mode(w,i=-1){
 leave();lens=1
 stop()
 if(mapped)showMap(false)
 if(i>=0){index=i;[,x,z,yaw,pitch]=stops[i]}
 if(!w){
 if(walking){tx=x;tz=z;az=yaw;el=.55;radius=112}
 else{tx=-59;tz=38;az=.79;el=.367;radius=172}
 }
 walking=w;dirty=true;ui()
}
$('air').onclick=()=>mode(false);$('walk').onclick=()=>mode(true,walking?1:-1)
stops.forEach(([name,,,,,path],i)=>{
 let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+name;b.onclick=()=>mode(true,i);$('dock').append(b)
})
for(let [key,angle,label] of [['w',0,'前进'],['a',-90,'左移'],['s',180,'后退'],['d',90,'右移']]){
 let b=document.createElement('button');b.setAttribute('aria-label',label);b.innerHTML='<svg style="transform:rotate('+angle+'deg)" viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8"/></svg>'
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[key]=true;b.classList.add('on')}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{keys[key]=false;b.classList.remove('on')}
 $('pad').append(b)
}
window.onkeydown=e=>{if(mapped)return
 if(e.key=='Escape')leave()
 if(focus>=0){if(e.key=='ArrowLeft')inspect(focus-1);if(e.key=='ArrowRight')inspect(focus+1);return}
 keys[e.key.toLowerCase()]=true}
window.onkeyup=e=>keys[e.key.toLowerCase()]=false
window.onblur=stop;document.addEventListener('pausewalk',stop)
const pinch=()=>{let [a,b]=touches.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);drag=e;if(touches.size===2)dist=pinch()}
canvas.onlostpointercapture=e=>{touches.delete(e.pointerId);drag=[...touches.values()][0]}
canvas.onpointermove=e=>{
 if(!drag||!touches.has(e.pointerId))return
 touches.set(e.pointerId,e)
 let dx=(e.clientX-drag.clientX)*.005,dy=(e.clientY-drag.clientY)*.005
 if(touches.size==2){let next=pinch();zoomView(dist/Math.max(1,next));dist=next}
 else if(focus>=0){
 let v=views[focus]
 viewA=clamp(viewA-dx,v[4]-v[9],v[4]+v[9])
 viewE=clamp(viewE+dy,[-.61,-.61,-.084,-.084,.06,-.062,-.035,-.08,-.09,-.07,-.09,.044,.011][focus],[.82,.82,.52,.12,.7,.37,.82,.82,.22,.49,.39,.77,.49][focus])
 }
 else if(walking){yaw-=dx*lens;pitch=clamp(pitch-dy*lens,-1.36,1.49)}
 else{az-=dx;el=clamp(el+dy,.27,1.53)}
 drag=e;dirty=true
}
canvas.onwheel=e=>{zoomView(Math.exp(e.deltaY*.001))}
function valid(a,b){
 if(a< -223||a>351||b< -102||b>192)return false
 return !walls.some(([l,n,r,s])=>a>l&&a<r&&b>n&&b<s)
}
function floorY(){
 if(x>288.9&&x<336&&Math.abs(z+28)<11.9)return Math.min(1.48,(x-288.9)*.435)

 if(x>=16&&x<=176&&Math.abs(z+12)<4.2)return scene.userData.bridgeY(x)+.09
 if(Math.abs(z-78)<12&&x< -117.23&&x> -154)return Math.min(4.64,(-117.23-x)*.364)+.07
 if(Math.abs(x+8)<4.5&&Math.abs(z-78)<4.5)return .57
 if(Math.abs(x+69)<13&&z<11&&z> -9)return z<8||Math.abs(x+69)<5.3?Math.min(.8,(11-z)*.346):0
 return 0
}
const lights=[
 ['日间',0xfff1d7,3.01,0xe3f1ff,0xf7ede5,1.41,0xddeaf0,110,119,146,0],
 ['夕照',0xffb477,3.43,0xc2d6f0,0xffbd97,1.12,0xf0c8b0,-170,68,109,.19],
 ['蓝调',0x94bbff,.67,0x95b3ff,0x6077ae,.82,0x384c70,-124,165,-78,1]
]
function setTime(i){
 const [name,s,c,t,g,o,f,X,Y,Z,n]=lights[i]
 sun.color.setHex(s);sun.intensity=c;sun.position.set(X,Y,Z)
 hemi.color.setHex(t);hemi.groundColor.setHex(g);hemi.intensity=o
 scene.fog.color.setHex(f);scene.userData.night(n)
 sky.material.uniforms.skyTime.value=i
 sky.material.uniforms.sunVector.value.copy(sun.position).normalize()
 renderer.shadowMap.needsUpdate=true
 $('time3').querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('sel',j===i);b.setAttribute('aria-pressed',i==j?'true':'false')})
 dirty=true
}
lights.forEach(([label],i)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>setTime(i)
 $('time3').append(b)
})
setTime(0)

function draw(){
 if(focus>=0)detailCamera()
 else if(walking){
 cam.position.set(x,1.68+floorY(),z);cam.rotation.set(pitch,yaw,0,'YXZ');cam.fov=lens*(narrow()?82:71)
 }else{
 let r=radius*(cam.aspect<1?1.53:1)
 cam.position.set(tx+r*Math.cos(el)*Math.sin(az),Math.max(32,9+r*Math.sin(el)),tz+r*Math.cos(el)*Math.cos(az))
 cam.lookAt(tx,9,tz);cam.fov=cam.aspect<1?74:54
 }
 $('loc').setAttribute('cx',focus>=0?views[focus][1]:walking?x:tx);$('loc').setAttribute('cy',focus>=0?views[focus][3]:walking?z:tz)
 $('comp').style.transform='rotate('+(walking?yaw:az)+'rad)'
 sky.position.copy(cam.position);cam.updateProjectionMatrix()
 const current=currentRoom()
 const entry=current<0?'进入室内':'走出'+entrances[current][0]
 if($('entry').textContent!==entry){
  menu(false);$('entry').textContent=entry
  document.querySelector('header small').textContent=current<0?'北京怀柔 · 非官方样段':entrances[current][0]+' · 内饰示意'
 }
 scene.userData.grassAt(cam.position)
 renderer.render(scene,cam);dirty=false
}
let last=performance.now(),activity=0
const still=matchMedia('(prefers-reduced-motion: reduce)')
scene.userData.animateVisitors(0)
function loop(t){
 let dt=clamp((t-last)/1000,0,.1);last=t
 if(!mapped){
 let f=(+!!keys.w)-(+!!keys.s),s=(+!!keys.d)-(+!!keys.a)
 let a=walking?yaw:az,k=dt*(walking?(keys.shift?10:4.6):radius*.46)/(Math.hypot(f,s)||1)
 if(f||s){
 let dx=k*(s*Math.cos(a)-f*Math.sin(a)),dz=k*(-f*Math.cos(a)-s*Math.sin(a))
 if(walking){
 let n=Math.ceil(k/.18)
 for(let j=0;j<n;j++){
 if(valid(x+dx/n,z))x+=dx/n
 if(valid(x,z+dz/n))z+=dz/n
 }
 }else{tx=clamp(tx+dx,-200,335);tz=clamp(tz+dz,-95,170)}
 dirty=true
 }
 if(!still.matches&&t-activity>80&&focus<0&&currentRoom()<0&&!document.hidden){
  activity=t;scene.userData.animateVisitors(t*.001);dirty=true
 }
 if(dirty)draw()
 }
 requestAnimationFrame(loop)
}
resize();window.onresize=resize;draw();ready=true;showMap(false);requestAnimationFrame(loop)
