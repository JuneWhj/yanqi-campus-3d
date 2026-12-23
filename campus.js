(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Rh=0,Nl=1,Ih=2;var Gc=1,dl=2,In=3,Kn=0,Ne=1,We=2,$n=0,qi=1,Mr=2,Fl=3,Ol=4,Ph=5,li=100,Lh=101,Dh=102,Uh=103,Nh=104,Fh=200,Oh=201,Bh=202,zh=203,Wo=204,Xo=205,kh=206,Vh=207,Hh=208,Gh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,qo=0,Yo=1,Zo=2,Ji=3,$o=4,Jo=5,Ko=6,jo=7,Qr=0,pl=1,$h=2,Jn=0,Jh=1,Kh=2,jh=3,Qh=4,tu=5,eu=6,nu=7;var Wc=300,Ki=301,ji=302,Qo=303,ta=304,to=306,As=1e3,Ln=1001,ea=1002,$e=1003,iu=1004;var Ws=1005;var xn=1006,uo=1007;var Dn=1008;var Fn=1009,Xc=1010,qc=1011,Cs=1012,ml=1013,ui=1014,vn=1015,Bs=1016,gl=1017,_l=1018,Qi=1020,Yc=35902,Zc=1021,$c=1022,un=1023,Jc=1024,Kc=1025,Yi=1026,ts=1027,xl=1028,vl=1029,jc=1030,yl=1031;var Ml=1033,gr=33776,_r=33777,xr=33778,vr=33779,na=35840,ia=35841,sa=35842,ra=35843,oa=36196,aa=37492,la=37496,ca=37808,ha=37809,ua=37810,fa=37811,da=37812,pa=37813,ma=37814,ga=37815,_a=37816,xa=37817,va=37818,ya=37819,Ma=37820,Sa=37821,yr=36492,ba=36494,Ta=36495,Qc=36283,wa=36284,Ea=36285,Aa=36286;var Sr=2300,Ca=2301,fo=2302,Bl=2400,zl=2401,kl=2402;var su=3200,ru=3201;var Sl=0,ou=1,_n="",Ge="srgb",os="srgb-linear",eo="linear",de="srgb";var Ai=7680;var Vl=519,au=512,lu=513,cu=514,th=515,hu=516,uu=517,fu=518,du=519,Hl=35044,eh=35048;var Gl="300 es",Un=2e3,br=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wl=1234567,Ms=Math.PI/180,Rs=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function bl(i,t){return(i%t+t)%t}function pu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function gu(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function _u(i,t=1){return t-Math.abs(bl(i,t*2)-t)}function xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mu(i,t){return i+Math.random()*(t-i)}function Su(i){return i*(.5-Math.random())}function bu(i){i!==void 0&&(Wl=i);let t=Wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tu(i){return i*Ms}function wu(i){return i*Rs}function Eu(i){return(i&i-1)===0&&i!==0}function Au(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ru(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),g=r((n-t)/2),M=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*d,l*p,a*u);break;case"YZY":i.set(l*p,a*f,l*d,a*u);break;case"ZXZ":i.set(l*d,l*p,a*f,a*u);break;case"XZX":i.set(a*f,l*M,l*g,a*u);break;case"YXY":i.set(l*g,a*f,l*M,a*u);break;case"ZYZ":i.set(l*M,l*g,a*f,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nh={DEG2RAD:Ms,RAD2DEG:Rs,generateUUID:_i,clamp:Ie,euclideanModulo:bl,mapLinear:pu,inverseLerp:mu,lerp:Ss,damp:gu,pingpong:_u,smoothstep:xu,smootherstep:vu,randInt:yu,randFloat:Mu,randFloatSpread:Su,seededRandom:bu,degToRad:Tu,radToDeg:wu,isPowerOfTwo:Eu,ceilPowerOfTwo:Au,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:Ru,normalize:Be,denormalize:Hi},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,o,a,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u)}set(t,e,n,s,r,o,a,l,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],f=n[4],d=n[7],p=n[2],g=n[5],M=n[8],E=s[0],v=s[3],m=s[6],P=s[1],R=s[4],T=s[7],z=s[2],N=s[5],y=s[8];return r[0]=o*E+a*P+l*z,r[3]=o*v+a*R+l*N,r[6]=o*m+a*T+l*y,r[1]=u*E+f*P+d*z,r[4]=u*v+f*R+d*N,r[7]=u*m+f*T+d*y,r[2]=p*E+g*P+M*z,r[5]=p*v+g*R+M*N,r[8]=p*m+g*T+M*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8];return e*o*f-e*a*u-n*r*f+n*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],d=f*o-a*u,p=a*l-f*r,g=u*r-o*l,M=e*d+n*p+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=d*E,t[1]=(s*u-f*n)*E,t[2]=(a*n-s*o)*E,t[3]=p*E,t[4]=(f*e-s*l)*E,t[5]=(s*r-a*e)*E,t[6]=g*E,t[7]=(n*l-u*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},po=new jt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=Tr("canvas");return i.style.display="block",i}var Xl={};function vs(i){i in Xl||(Xl[i]=!0,console.warn(i))}function Pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Lu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Du(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_n?eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ql=[.64,.33,.3,.6,.15,.06],Yl=[.2126,.7152,.0722],Zl=[.3127,.329],$l=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[os]:{primaries:ql,whitePoint:Zl,transfer:eo,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:Yl,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:ql,whitePoint:Zl,transfer:de,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:Yl,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});var Ci,Ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Tr("canvas")),Ci.width=t.width,Ci.height=t.height;let n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mo(s[o].image)):r.push(mo(s[o]))}else r=mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nu=0,Xe=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=xn,o=Dn,a=un,l=Fn,u=i.DEFAULT_ANISOTROPY,f=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=_i(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Wc;Xe.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],f=l[4],d=l[8],p=l[1],g=l[5],M=l[9],E=l[2],v=l[6],m=l[10];if(Math.abs(f-p)<.01&&Math.abs(d-E)<.01&&Math.abs(M-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(d+E)<.1&&Math.abs(M+v)<.1&&Math.abs(u+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(u+1)/2,T=(g+1)/2,z=(m+1)/2,N=(f+p)/4,y=(d+E)/4,U=(M+v)/4;return R>T&&R>z?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=N/n,r=y/n):T>z?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=N/s,r=U/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=y/r,s=U/r),this.set(n,s,r,e),this}let P=Math.sqrt((v-M)*(v-M)+(d-E)*(d-E)+(p-f)*(p-f));return Math.abs(P)<.001&&(P=1),this.x=(v-M)/P,this.y=(d-E)/P,this.z=(p-f)/P,this.w=Math.acos((u+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],u=n[s+1],f=n[s+2],d=n[s+3],p=r[o+0],g=r[o+1],M=r[o+2],E=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=g,t[e+2]=M,t[e+3]=E;return}if(d!==E||l!==p||u!==g||f!==M){let v=1-a,m=l*p+u*g+f*M+d*E,P=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let z=Math.sqrt(R),N=Math.atan2(z,m*P);v=Math.sin(v*N)/z,a=Math.sin(a*N)/z}let T=a*P;if(l=l*v+p*T,u=u*v+g*T,f=f*v+M*T,d=d*v+E*T,v===1-a){let z=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=z,u*=z,f*=z,d*=z}}t[e]=l,t[e+1]=u,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o],p=r[o+1],g=r[o+2],M=r[o+3];return t[e]=a*M+f*d+l*g-u*p,t[e+1]=l*M+f*p+u*d-a*g,t[e+2]=u*M+f*g+a*p-l*d,t[e+3]=f*M-a*d-l*p-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),f=a(s/2),d=a(r/2),p=l(n/2),g=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=p*f*d+u*g*M,this._y=u*g*d-p*f*M,this._z=u*f*M+p*g*d,this._w=u*f*d-p*g*M;break;case"YXZ":this._x=p*f*d+u*g*M,this._y=u*g*d-p*f*M,this._z=u*f*M-p*g*d,this._w=u*f*d+p*g*M;break;case"ZXY":this._x=p*f*d-u*g*M,this._y=u*g*d+p*f*M,this._z=u*f*M+p*g*d,this._w=u*f*d-p*g*M;break;case"ZYX":this._x=p*f*d-u*g*M,this._y=u*g*d+p*f*M,this._z=u*f*M-p*g*d,this._w=u*f*d+p*g*M;break;case"YZX":this._x=p*f*d+u*g*M,this._y=u*g*d+p*f*M,this._z=u*f*M-p*g*d,this._w=u*f*d-p*g*M;break;case"XZY":this._x=p*f*d-u*g*M,this._y=u*g*d-p*f*M,this._z=u*f*M+p*g*d,this._w=u*f*d+p*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],f=e[6],d=e[10],p=n+a+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-u)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(f-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+u)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+u)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,f=e._w;return this._x=n*f+o*a+s*u-r*l,this._y=s*f+o*l+r*a-n*u,this._z=r*f+o*u+n*l-s*a,this._w=o*f-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,a),d=Math.sin((1-e)*f)/u,p=Math.sin(e*f)/u;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*u+o*d-a*f,this.y=n+l*f+a*u-r*d,this.z=s+l*d+r*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new X,Kl=new Pe,Bn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),qs.subVectors(this.max,ds),Ri.subVectors(t.a,ds),Ii.subVectors(t.b,ds),Pi.subVectors(t.c,ds),Gn.subVectors(Ii,Ri),Wn.subVectors(Pi,Ii),ei.subVectors(Ri,Pi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ei.z,ei.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ei.z,0,-ei.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ei.y,ei.x,0];return!_o(e,Ri,Ii,Pi,qs)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Ri,Ii,Pi,qs))?!1:(Ys.crossVectors(Gn,Wn),e=[Ys.x,Ys.y,Ys.z],_o(e,Ri,Ii,Pi,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},wn=[new X,new X,new X,new X,new X,new X,new X,new X],ln=new X,Xs=new Bn,Ri=new X,Ii=new X,Pi=new X,Gn=new X,Wn=new X,ei=new X,ds=new X,qs=new X,Ys=new X,ni=new X;function _o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);let a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=t.dot(ni),u=e.dot(ni),f=n.dot(ni);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}var Fu=new Bn,ps=new X,xo=new X,fi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(xo)),this.expandByPoint(ps.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new X,vo=new X,Zs=new X,Xn=new X,yo=new X,$s=new X,Mo=new X,La=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vo.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(vo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zs),a=Xn.dot(this.direction),l=-Xn.dot(Zs),u=Xn.lengthSq(),f=Math.abs(1-o*o),d,p,g,M;if(f>0)if(d=o*l-a,p=o*a-l,M=r*f,d>=0)if(p>=-M)if(p<=M){let E=1/f;d*=E,p*=E,g=d*(d+o*p+2*a)+p*(o*d+p+2*l)+u}else p=r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+u;else p=-r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+u;else p<=-M?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+u):p<=M?(d=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+u):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+u);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vo).addScaledVector(Zs,p),g}intersectSphere(t,e){En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){yo.subVectors(e,t),$s.subVectors(n,t),Mo.crossVectors(yo,$s);let o=this.direction.dot(Mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);let l=a*this.direction.dot($s.crossVectors(Xn,$s));if(l<0)return null;let u=a*this.direction.dot(yo.cross(Xn));if(u<0||l+u>o)return null;let f=-a*Xn.dot(Mo);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,u,f,d,p,g,M,E,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u,f,d,p,g,M,E,v)}set(t,e,n,s,r,o,a,l,u,f,d,p,g,M,E,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=f,m[10]=d,m[14]=p,m[3]=g,m[7]=M,m[11]=E,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*f,g=o*d,M=a*f,E=a*d;e[0]=l*f,e[4]=-l*d,e[8]=u,e[1]=g+M*u,e[5]=p-E*u,e[9]=-a*l,e[2]=E-p*u,e[6]=M+g*u,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,g=l*d,M=u*f,E=u*d;e[0]=p+E*a,e[4]=M*a-g,e[8]=o*u,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=g*a-M,e[6]=E+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,g=l*d,M=u*f,E=u*d;e[0]=p-E*a,e[4]=-o*d,e[8]=M+g*a,e[1]=g+M*a,e[5]=o*f,e[9]=E-p*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,g=o*d,M=a*f,E=a*d;e[0]=l*f,e[4]=M*u-g,e[8]=p*u+E,e[1]=l*d,e[5]=E*u+p,e[9]=g*u-M,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,g=o*u,M=a*l,E=a*u;e[0]=l*f,e[4]=E-p*d,e[8]=M*d+g,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-u*f,e[6]=g*d+M,e[10]=p-E*d}else if(t.order==="XZY"){let p=o*l,g=o*u,M=a*l,E=a*u;e[0]=l*f,e[4]=-d,e[8]=u*f,e[1]=p*d+E,e[5]=o*f,e[9]=g*d-M,e[2]=M*d-g,e[6]=a*f,e[10]=E*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,Bu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),qn.crossVectors(n,Ye),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),qn.crossVectors(n,Ye)),qn.normalize(),Js.crossVectors(Ye,qn),s[0]=qn.x,s[4]=Js.x,s[8]=Ye.x,s[1]=qn.y,s[5]=Js.y,s[9]=Ye.y,s[2]=qn.z,s[6]=Js.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],f=n[1],d=n[5],p=n[9],g=n[13],M=n[2],E=n[6],v=n[10],m=n[14],P=n[3],R=n[7],T=n[11],z=n[15],N=s[0],y=s[4],U=s[8],A=s[12],S=s[1],O=s[5],H=s[9],q=s[13],J=s[2],tt=s[6],j=s[10],dt=s[14],K=s[3],vt=s[7],wt=s[11],It=s[15];return r[0]=o*N+a*S+l*J+u*K,r[4]=o*y+a*O+l*tt+u*vt,r[8]=o*U+a*H+l*j+u*wt,r[12]=o*A+a*q+l*dt+u*It,r[1]=f*N+d*S+p*J+g*K,r[5]=f*y+d*O+p*tt+g*vt,r[9]=f*U+d*H+p*j+g*wt,r[13]=f*A+d*q+p*dt+g*It,r[2]=M*N+E*S+v*J+m*K,r[6]=M*y+E*O+v*tt+m*vt,r[10]=M*U+E*H+v*j+m*wt,r[14]=M*A+E*q+v*dt+m*It,r[3]=P*N+R*S+T*J+z*K,r[7]=P*y+R*O+T*tt+z*vt,r[11]=P*U+R*H+T*j+z*wt,r[15]=P*A+R*q+T*dt+z*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],f=t[2],d=t[6],p=t[10],g=t[14],M=t[3],E=t[7],v=t[11],m=t[15];return M*(+r*l*d-s*u*d-r*a*p+n*u*p+s*a*g-n*l*g)+E*(+e*l*g-e*u*p+r*o*p-s*o*g+s*u*f-r*l*f)+v*(+e*u*d-e*a*g-r*o*d+n*o*g+r*a*f-n*u*f)+m*(-s*a*f-e*l*d+e*a*p+s*o*d-n*o*p+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],d=t[9],p=t[10],g=t[11],M=t[12],E=t[13],v=t[14],m=t[15],P=d*v*u-E*p*u+E*l*g-a*v*g-d*l*m+a*p*m,R=M*p*u-f*v*u-M*l*g+o*v*g+f*l*m-o*p*m,T=f*E*u-M*d*u+M*a*g-o*E*g-f*a*m+o*d*m,z=M*d*l-f*E*l-M*a*p+o*E*p+f*a*v-o*d*v,N=e*P+n*R+s*T+r*z;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/N;return t[0]=P*y,t[1]=(E*p*r-d*v*r-E*s*g+n*v*g+d*s*m-n*p*m)*y,t[2]=(a*v*r-E*l*r+E*s*u-n*v*u-a*s*m+n*l*m)*y,t[3]=(d*l*r-a*p*r-d*s*u+n*p*u+a*s*g-n*l*g)*y,t[4]=R*y,t[5]=(f*v*r-M*p*r+M*s*g-e*v*g-f*s*m+e*p*m)*y,t[6]=(M*l*r-o*v*r-M*s*u+e*v*u+o*s*m-e*l*m)*y,t[7]=(o*p*r-f*l*r+f*s*u-e*p*u-o*s*g+e*l*g)*y,t[8]=T*y,t[9]=(M*d*r-f*E*r-M*n*g+e*E*g+f*n*m-e*d*m)*y,t[10]=(o*E*r-M*a*r+M*n*u-e*E*u-o*n*m+e*a*m)*y,t[11]=(f*a*r-o*d*r-f*n*u+e*d*u+o*n*g-e*a*g)*y,t[12]=z*y,t[13]=(f*E*s-M*d*s+M*n*p-e*E*p-f*n*v+e*d*v)*y,t[14]=(M*a*s-o*E*s-M*n*l+e*E*l+o*n*v-e*a*v)*y,t[15]=(o*d*s-f*a*s+f*n*l-e*d*l-o*n*p+e*a*p)*y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,f=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,f*a+n,f*l-s*o,0,u*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,f=o+o,d=a+a,p=r*u,g=r*f,M=r*d,E=o*f,v=o*d,m=a*d,P=l*u,R=l*f,T=l*d,z=n.x,N=n.y,y=n.z;return s[0]=(1-(E+m))*z,s[1]=(g+T)*z,s[2]=(M-R)*z,s[3]=0,s[4]=(g-T)*N,s[5]=(1-(p+m))*N,s[6]=(v+P)*N,s[7]=0,s[8]=(M+R)*y,s[9]=(v-P)*y,s[10]=(1-(p+E))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);let u=1/r,f=1/o,d=1/a;return cn.elements[0]*=u,cn.elements[1]*=u,cn.elements[2]*=u,cn.elements[4]*=f,cn.elements[5]*=f,cn.elements[6]*=f,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un){let l=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,M;if(a===Un)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===br)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un){let l=this.elements,u=1/(e-t),f=1/(n-s),d=1/(o-r),p=(e+t)*u,g=(n+s)*f,M,E;if(a===Un)M=(o+r)*d,E=-2*d;else if(a===br)M=r*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=E,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new X,cn=new oe,Ou=new X(0,0,0),Bu=new X(1,1,1),qn=new X,Js=new X,Ye=new X,jl=new oe,Ql=new Pe,Ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],f=s[9],d=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zu=0,tc=new X,Di=new Pe,An=new oe,Ks=new X,ms=new X,ku=new X,Vu=new Pe,ec=new X(1,0,0),nc=new X(0,1,0),ic=new X(0,0,1),sc={type:"added"},Hu={type:"removed"},Ui={type:"childadded",child:null},So={type:"childremoved",child:null},Ve=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ke,n=new Pe,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new jt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ms,Ks,this.up):An.lookAt(Ks,ms,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(An),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),f=o(t.images),d=o(t.shapes),p=o(t.skeletons),g=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let l=[];for(let u in a){let f=a[u];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new X(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new X,Cn=new X,bo=new X,Rn=new X,Ni=new X,Fi=new X,rc=new X,To=new X,wo=new X,Eo=new X,Ao=new ye,Co=new ye,Ro=new ye,ci=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Cn.subVectors(n,e),bo.subVectors(t,e);let o=hn.dot(hn),a=hn.dot(Cn),l=hn.dot(bo),u=Cn.dot(Cn),f=Cn.dot(bo),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,g=(u*l-a*f)*p,M=(o*f-a*l)*p;return r.set(1-g-M,M,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ao.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Co,r.y),o.addScaledVector(Ro,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Cn.subVectors(t,e),hn.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),hn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),To.subVectors(t,n);let l=Ni.dot(To),u=Fi.dot(To);if(l<=0&&u<=0)return e.copy(n);wo.subVectors(t,s);let f=Ni.dot(wo),d=Fi.dot(wo);if(f>=0&&d<=f)return e.copy(s);let p=l*d-f*u;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Ni,o);Eo.subVectors(t,r);let g=Ni.dot(Eo),M=Fi.dot(Eo);if(M>=0&&g<=M)return e.copy(r);let E=g*u-l*M;if(E<=0&&u>=0&&M<=0)return a=u/(u-M),e.copy(n).addScaledVector(Fi,a);let v=f*M-g*d;if(v<=0&&d-f>=0&&g-M>=0)return rc.subVectors(r,s),a=(d-f)/(d-f+(g-M)),e.copy(s).addScaledVector(rc,a);let m=1/(v+E+p);return o=E*m,a=p*m,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},js={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=bl(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Io(o,r,t+1/3),this.g=Io(o,r,t),this.b=Io(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ae.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ie(Ue.r*255,0,255))*65536+Math.round(Ie(Ue.g*255,0,255))*256+Math.round(Ie(Ue.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,f=(a+o)/2;if(a===o)l=0,u=0;else{let d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=f,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ge){ae.fromWorkingColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(js);let n=Ss(Yn.h,js.h,e),s=Ss(Yn.s,js.s,e),r=Ss(Yn.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Kt;Kt.NAMES=sh;var Gu=0,Qn=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=_i(),this.name="",this.blending=qi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new X,Qs=new xt,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}};var Cr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=0,en=new oe,Po=new Ve,Oi=new X,Ze=new Bn,gs=new Bn,Re=new X,He=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?Rr:Cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Ze.min,gs.min),Ze.expandByPoint(Re),Re.addVectors(Ze.max,gs.max),Ze.expandByPoint(Re)):(Ze.expandByPoint(gs.min),Ze.expandByPoint(gs.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Re.fromBufferAttribute(a,u),l&&(Oi.fromBufferAttribute(t,u),Re.add(Oi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new X,l[U]=new X;let u=new X,f=new X,d=new X,p=new xt,g=new xt,M=new xt,E=new X,v=new X;function m(U,A,S){u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,A),M.fromBufferAttribute(r,S),f.sub(u),d.sub(u),g.sub(p),M.sub(p);let O=1/(g.x*M.y-M.x*g.y);isFinite(O)&&(E.copy(f).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(O),v.copy(d).multiplyScalar(g.x).addScaledVector(f,-M.x).multiplyScalar(O),a[U].add(E),a[A].add(E),a[S].add(E),l[U].add(v),l[A].add(v),l[S].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let U=0,A=P.length;U<A;++U){let S=P[U],O=S.start,H=S.count;for(let q=O,J=O+H;q<J;q+=3)m(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let R=new X,T=new X,z=new X,N=new X;function y(U){z.fromBufferAttribute(s,U),N.copy(z);let A=a[U];R.copy(A),R.sub(z.multiplyScalar(z.dot(A))).normalize(),T.crossVectors(N,A);let O=T.dot(l[U])<0?-1:1;o.setXYZW(U,R.x,R.y,R.z,O)}for(let U=0,A=P.length;U<A;++U){let S=P[U],O=S.start,H=S.count;for(let q=O,J=O+H;q<J;q+=3)y(t.getX(q+0)),y(t.getX(q+1)),y(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,u=new X,f=new X,d=new X;if(t)for(let p=0,g=t.count;p<g;p+=3){let M=t.getX(p+0),E=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,v),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),a.add(f),l.add(f),u.add(f),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){let u=a.array,f=a.itemSize,d=a.normalized,p=new u.constructor(l.length*f),g=0,M=0;for(let E=0,v=l.length;E<v;E++){a.isInterleavedBufferAttribute?g=l[E]*a.data.stride+a.offset:g=l[E]*f;for(let m=0;m<f;m++)p[M++]=u[g++]}return new Je(p,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let f=0,d=u.length;f<d;f++){let p=u[f],g=t(p,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let d=0,p=u.length;d<p;d++){let g=u[d];f.push(g.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],d=r[u];for(let p=0,g=d.length;p<g;p++)f.push(d[p].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=new oe,ii=new La,tr=new fi,ac=new X,er=new X,nr=new X,ir=new X,Lo=new X,sr=new X,lc=new X,rr=new X,xe=class extends Ve{constructor(t=new He,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let f=a[l],d=r[l];f!==0&&(Lo.fromBufferAttribute(d,t),o?sr.addScaledVector(Lo,f):sr.addScaledVector(Lo.sub(e),f))}e.add(sr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(tr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(tr,ac)===null||ii.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(oc.copy(r).invert(),ii.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,E=p.length;M<E;M++){let v=p[M],m=o[v.materialIndex],P=Math.max(v.start,g.start),R=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let T=P,z=R;T<z;T+=3){let N=a.getX(T),y=a.getX(T+1),U=a.getX(T+2);s=or(this,m,t,n,u,f,d,N,y,U),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let v=M,m=E;v<m;v+=3){let P=a.getX(v),R=a.getX(v+1),T=a.getX(v+2);s=or(this,o,t,n,u,f,d,P,R,T),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,E=p.length;M<E;M++){let v=p[M],m=o[v.materialIndex],P=Math.max(v.start,g.start),R=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let T=P,z=R;T<z;T+=3){let N=T,y=T+1,U=T+2;s=or(this,m,t,n,u,f,d,N,y,U),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),E=Math.min(l.count,g.start+g.count);for(let v=M,m=E;v<m;v+=3){let P=v,R=v+1,T=v+2;s=or(this,o,t,n,u,f,d,P,R,T),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Xu(i,t,e,n,s,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Kn,a),l===null)return null;rr.copy(a),rr.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(rr);return u<e.near||u>e.far?null:{distance:u,point:rr.clone(),object:i}}function or(i,t,e,n,s,r,o,a,l,u){i.getVertexPosition(a,er),i.getVertexPosition(l,nr),i.getVertexPosition(u,ir);let f=Xu(i,t,e,n,er,nr,ir,lc);if(f){let d=new X;ci.getBarycoord(lc,er,nr,ir,d),s&&(f.uv=ci.getInterpolatedAttribute(s,a,l,u,d,new xt)),r&&(f.uv1=ci.getInterpolatedAttribute(r,a,l,u,d,new xt)),o&&(f.normal=ci.getInterpolatedAttribute(o,a,l,u,d,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:u,normal:new X,materialIndex:0};ci.getNormal(er,nr,ir,p.normal),f.face=p,f.barycoord=d}return f}var di=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],f=[],d=[],p=0,g=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function M(E,v,m,P,R,T,z,N,y,U,A){let S=T/y,O=z/U,H=T/2,q=z/2,J=N/2,tt=y+1,j=U+1,dt=0,K=0,vt=new X;for(let wt=0;wt<j;wt++){let It=wt*O-q;for(let kt=0;kt<tt;kt++){let re=kt*S-H;vt[E]=re*P,vt[v]=It*R,vt[m]=J,u.push(vt.x,vt.y,vt.z),vt[E]=0,vt[v]=0,vt[m]=N>0?1:-1,f.push(vt.x,vt.y,vt.z),d.push(kt/y),d.push(1-wt/U),dt+=1}}for(let wt=0;wt<U;wt++)for(let It=0;It<y;It++){let kt=p+It+tt*wt,re=p+It+tt*(wt+1),st=p+(It+1)+tt*(wt+1),ut=p+(It+1)+tt*wt;l.push(kt,re,ut),l.push(re,st,ut),K+=6}a.addGroup(g,K,A),g+=K,p+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Yu={clone:es,merge:ze},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ir=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new X,cc=new xt,hc=new xt,ke=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,zi=1,Is=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new ke(Bi,zi,t,e);r.layers=this.layers,this.add(r);let o=new ke(Bi,zi,t,e);o.layers=this.layers,this.add(o);let a=new ke(Bi,zi,t,e);a.layers=this.layers,this.add(a);let l=new ke(Bi,zi,t,e);l.layers=this.layers,this.add(l);let u=new ke(Bi,zi,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,f]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,p,g),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Pr=class extends Xe{constructor(t,e,n,s,r,o,a,l,u,f){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ps=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new di(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:$n});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=xn),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Do=new X,Ju=new X,Ku=new jt,Pn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Do.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Do),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(Do).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new fi,ar=new X,Ls=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],f=s[5],d=s[6],p=s[7],g=s[8],M=s[9],E=s[10],v=s[11],m=s[12],P=s[13],R=s[14],T=s[15];if(n[0].setComponents(l-r,p-u,v-g,T-m).normalize(),n[1].setComponents(l+r,p+u,v+g,T+m).normalize(),n[2].setComponents(l+o,p+f,v+M,T+P).normalize(),n[3].setComponents(l-o,p-f,v-M,T-P).normalize(),n[4].setComponents(l-a,p-d,v-E,T-R).normalize(),e===Un)n[5].setComponents(l+a,p+d,v+E,T+R).normalize();else if(e===br)n[5].setComponents(a,d,E,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ar.x=s.normal.x>0?t.max.x:t.min.x,ar.y=s.normal.y>0?t.max.y:t.min.y,ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ju(i){let t=new WeakMap;function e(a,l){let u=a.array,f=a.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),a.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){let f=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,f);else{d.sort((g,M)=>g.start-M.start);let p=0;for(let g=1;g<d.length;g++){let M=d[p],E=d[g];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++p,d[p]=E)}d.length=p+1;for(let g=0,M=d.length;g<M;g++){let E=d[g];i.bufferSubData(u,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var fn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,f=l+1,d=t/a,p=e/l,g=[],M=[],E=[],v=[];for(let m=0;m<f;m++){let P=m*p-o;for(let R=0;R<u;R++){let T=R*d-r;M.push(T,-P,0),E.push(0,0,1),v.push(R/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let P=0;P<a;P++){let R=P+u*m,T=P+u*(m+1),z=P+1+u*(m+1),N=P+1+u*m;g.push(R,T,N),g.push(T,z,N)}this.setIndex(g),this.setAttribute("position",new ue(M,3)),this.setAttribute("normal",new ue(E,3)),this.setAttribute("uv",new ue(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,df=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,td=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ld=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Id=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ld=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,op=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ap=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Qu,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:of,aomap_pars_fragment:af,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:ff,iridescence_fragment:df,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:vf,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:Sf,common:bf,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Cf,emissivemap_pars_fragment:Rf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Uf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:$f,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:jf,lights_fragment_begin:Qf,lights_fragment_maps:td,lights_fragment_end:ed,logdepthbuf_fragment:nd,logdepthbuf_pars_fragment:id,logdepthbuf_pars_vertex:sd,logdepthbuf_vertex:rd,map_fragment:od,map_pars_fragment:ad,map_particle_fragment:ld,map_particle_pars_fragment:cd,metalnessmap_fragment:hd,metalnessmap_pars_fragment:ud,morphinstance_vertex:fd,morphcolor_vertex:dd,morphnormal_vertex:pd,morphtarget_pars_vertex:md,morphtarget_vertex:gd,normal_fragment_begin:_d,normal_fragment_maps:xd,normal_pars_fragment:vd,normal_pars_vertex:yd,normal_vertex:Md,normalmap_pars_fragment:Sd,clearcoat_normal_fragment_begin:bd,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:wd,iridescence_pars_fragment:Ed,opaque_fragment:Ad,packing:Cd,premultiplied_alpha_fragment:Rd,project_vertex:Id,dithering_fragment:Pd,dithering_pars_fragment:Ld,roughnessmap_fragment:Dd,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Nd,shadowmap_pars_vertex:Fd,shadowmap_vertex:Od,shadowmask_pars_fragment:Bd,skinbase_vertex:zd,skinning_pars_vertex:kd,skinning_vertex:Vd,skinnormal_vertex:Hd,specularmap_fragment:Gd,specularmap_pars_fragment:Wd,tonemapping_fragment:Xd,tonemapping_pars_fragment:qd,transmission_fragment:Yd,transmission_pars_fragment:Zd,uv_pars_fragment:$d,uv_pars_vertex:Jd,uv_vertex:Kd,worldpos_vertex:jd,background_vert:Qd,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:op,distanceRGBA_vert:ap,distanceRGBA_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:fp,meshbasic_vert:dp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:vp,meshnormal_frag:yp,meshphong_vert:Mp,meshphong_frag:Sp,meshphysical_vert:bp,meshphysical_frag:Tp,meshtoon_vert:wp,meshtoon_frag:Ep,points_vert:Ap,points_frag:Cp,shadow_vert:Rp,shadow_frag:Ip,sprite_vert:Pp,sprite_frag:Lp},Tt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},gn={basic:{uniforms:ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ze([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ze([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ze([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ze([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ze([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ze([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ze([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ze([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ze([Tt.common,Tt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ze([Tt.lights,Tt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};gn.physical={uniforms:ze([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var lr={r:0,b:0,g:0},ri=new Ke,Dp=new oe;function Up(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,u,f,d=null,p=0,g=null;function M(P){let R=P.isScene===!0?P.background:null;return R&&R.isTexture&&(R=(P.backgroundBlurriness>0?e:t).get(R)),R}function E(P){let R=!1,T=M(P);T===null?m(a,l):T&&T.isColor&&(m(T,1),R=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,R){let T=M(R);T&&(T.isCubeTexture||T.mapping===to)?(f===void 0&&(f=new xe(new di(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:es(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(z,N,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ri.copy(R.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(ri)),f.material.toneMapped=ae.getTransfer(T.colorSpace)!==de,(d!==T||p!==T.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,d=T,p=T.version,g=i.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new xe(new fn(2,2),new nn({name:"BackgroundMaterial",uniforms:es(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=ae.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||p!==T.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,p=T.version,g=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null))}function m(P,R){P.getRGB(lr,rh(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(P,R=1){a.set(P),l=R,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,m(a,l)},render:E,addToRenderList:v}}function Np(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(S,O,H,q,J){let tt=!1,j=d(q,H,O);r!==j&&(r=j,u(r.object)),tt=g(S,q,H,J),tt&&M(S,q,H,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,T(S,O,H,q),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function u(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function d(S,O,H){let q=H.wireframe===!0,J=n[S.id];J===void 0&&(J={},n[S.id]=J);let tt=J[O.id];tt===void 0&&(tt={},J[O.id]=tt);let j=tt[q];return j===void 0&&(j=p(l()),tt[q]=j),j}function p(S){let O=[],H=[],q=[];for(let J=0;J<e;J++)O[J]=0,H[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:q,object:S,attributes:{},index:null}}function g(S,O,H,q){let J=r.attributes,tt=O.attributes,j=0,dt=H.getAttributes();for(let K in dt)if(dt[K].location>=0){let wt=J[K],It=tt[K];if(It===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(It=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(It=S.instanceColor)),wt===void 0||wt.attribute!==It||It&&wt.data!==It.data)return!0;j++}return r.attributesNum!==j||r.index!==q}function M(S,O,H,q){let J={},tt=O.attributes,j=0,dt=H.getAttributes();for(let K in dt)if(dt[K].location>=0){let wt=tt[K];wt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor));let It={};It.attribute=wt,wt&&wt.data&&(It.data=wt.data),J[K]=It,j++}r.attributes=J,r.attributesNum=j,r.index=q}function E(){let S=r.newAttributes;for(let O=0,H=S.length;O<H;O++)S[O]=0}function v(S){m(S,0)}function m(S,O){let H=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;H[S]=1,q[S]===0&&(i.enableVertexAttribArray(S),q[S]=1),J[S]!==O&&(i.vertexAttribDivisor(S,O),J[S]=O)}function P(){let S=r.newAttributes,O=r.enabledAttributes;for(let H=0,q=O.length;H<q;H++)O[H]!==S[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function R(S,O,H,q,J,tt,j){j===!0?i.vertexAttribIPointer(S,O,H,J,tt):i.vertexAttribPointer(S,O,H,q,J,tt)}function T(S,O,H,q){E();let J=q.attributes,tt=H.getAttributes(),j=O.defaultAttributeValues;for(let dt in tt){let K=tt[dt];if(K.location>=0){let vt=J[dt];if(vt===void 0&&(dt==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),dt==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){let wt=vt.normalized,It=vt.itemSize,kt=t.get(vt);if(kt===void 0)continue;let re=kt.buffer,st=kt.type,ut=kt.bytesPerElement,Ut=st===i.INT||st===i.UNSIGNED_INT||vt.gpuType===ml;if(vt.isInterleavedBufferAttribute){let gt=vt.data,Vt=gt.stride,qt=vt.offset;if(gt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<K.locationSize;Wt++)m(K.location+Wt,gt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Wt=0;Wt<K.locationSize;Wt++)v(K.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Wt=0;Wt<K.locationSize;Wt++)R(K.location+Wt,It/K.locationSize,st,wt,Vt*ut,(qt+It/K.locationSize*Wt)*ut,Ut)}else{if(vt.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt,vt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let gt=0;gt<K.locationSize;gt++)v(K.location+gt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let gt=0;gt<K.locationSize;gt++)R(K.location+gt,It/K.locationSize,st,wt,It*ut,It/K.locationSize*gt*ut,Ut)}}else if(j!==void 0){let wt=j[dt];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(K.location,wt);break;case 3:i.vertexAttrib3fv(K.location,wt);break;case 4:i.vertexAttrib4fv(K.location,wt);break;default:i.vertexAttrib1fv(K.location,wt)}}}}P()}function z(){U();for(let S in n){let O=n[S];for(let H in O){let q=O[H];for(let J in q)f(q[J].object),delete q[J];delete O[H]}delete n[S]}}function N(S){if(n[S.id]===void 0)return;let O=n[S.id];for(let H in O){let q=O[H];for(let J in q)f(q[J].object),delete q[J];delete O[H]}delete n[S.id]}function y(S){for(let O in n){let H=n[O];if(H[S.id]===void 0)continue;let q=H[S.id];for(let J in q)f(q[J].object),delete q[J];delete H[S.id]}}function U(){A(),o=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:z,releaseStatesOfGeometry:N,releaseStatesOfProgram:y,initAttributes:E,enableAttribute:v,disableUnusedAttributes:P}}function Fp(i,t,e){let n;function s(u){n=u}function r(u,f){i.drawArrays(n,u,f),e.update(f,n,1)}function o(u,f,d){d!==0&&(i.drawArraysInstanced(n,u,f,d),e.update(f,n,d))}function a(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,d);let g=0;for(let M=0;M<d;M++)g+=f[M];e.update(g,n,1)}function l(u,f,d,p){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<u.length;M++)o(u[M],f[M],p[M]);else{g.multiDrawArraysInstancedWEBGL(n,u,0,f,0,p,0,d);let M=0;for(let E=0;E<d;E++)M+=f[E]*p[E];e.update(M,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==un&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let U=y===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Fn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==vn&&!U)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=M>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:z,maxSamples:N}}function Bp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let g=d.length!==0||p||n!==0||s;return s=p,n=d.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=f(d,p,0)},this.setState=function(d,p,g){let M=d.clippingPlanes,E=d.clipIntersection,v=d.clipShadows,m=i.get(d);if(!s||M===null||M.length===0||r&&!v)r?f(null):u();else{let P=r?0:n,R=P*4,T=m.clippingState||null;l.value=T,T=f(M,p,R,g);for(let z=0;z!==R;++z)T[z]=e[z];m.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,p,g,M){let E=d!==null?d.length:0,v=null;if(E!==0){if(v=l.value,M!==!0||v===null){let m=g+E*4,P=p.matrixWorldInverse;a.getNormalMatrix(P),(v===null||v.length<m)&&(v=new Float32Array(m));for(let R=0,T=g;R!==E;++R,T+=4)o.copy(d[R]).applyMatrix4(P,a),o.normal.toArray(v,T),v[T+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,v}}function zp(i){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=Ki:a===ta&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===ta)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new Ps(l.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gi=4,uc=[.125,.215,.35,.446,.526,.582],hi=20,Uo=new Lr,fc=new Kt,No=null,Fo=0,Oo=0,Bo=!1,ai=(1+Math.sqrt(5))/2,ki=1/ai,dc=[new X(-ai,ki,0),new X(ai,ki,0),new X(-ki,0,ai),new X(ki,0,ai),new X(0,ai,-ki),new X(0,ai,ki),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,Fo,Oo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Bs,format:un,colorSpace:os,depthBuffer:!1},s=pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Vp(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,n,s){let a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(fc),f.toneMapping=Jn,f.autoClear=!1;let g=new ti({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),M=new xe(new di,g),E=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,E=!0):(g.color.copy(fc),E=!0);for(let m=0;m<6;m++){let P=m%3;P===0?(a.up.set(0,l[m],0),a.lookAt(u[m],0,0)):P===1?(a.up.set(0,0,l[m]),a.lookAt(0,u[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,u[m]));let R=this._cubeSize;cr(s,P*R,m>2?R:0,R,R),f.setRenderTarget(s),E&&f.render(M,a),f.render(t,a)}M.geometry.dispose(),M.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dc[(s-r-1)%dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new xe(this._lodPlanes[s],u),p=u.uniforms,g=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*hi-1),E=r/M,v=isFinite(r)?1+Math.floor(f*E):hi;v>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${hi}`);let m=[],P=0;for(let y=0;y<hi;++y){let U=y/E,A=Math.exp(-U*U/2);m.push(A),y===0?P+=A:y<v&&(P+=2*A)}for(let y=0;y<m.length;y++)m[y]=m[y]/P;p.envMap.value=t.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:R}=this;p.dTheta.value=M,p.mipInt.value=R-n;let T=this._sizeLods[s],z=3*T*(s>R-Gi?s-R+Gi:0),N=4*(this._cubeSize-T);cr(e,z,N,3*T,2*T),l.setRenderTarget(e),l.render(d,Uo)}};function kp(i){let t=[],e=[],n=[],s=i,r=i-Gi+1+uc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Gi?l=uc[o-i+Gi-1]:o===0&&(l=0),n.push(l);let u=1/(a-2),f=-u,d=1+u,p=[f,f,d,f,d,d,f,f,d,d,f,d],g=6,M=6,E=3,v=2,m=1,P=new Float32Array(E*M*g),R=new Float32Array(v*M*g),T=new Float32Array(m*M*g);for(let N=0;N<g;N++){let y=N%3*2/3-1,U=N>2?0:-1,A=[y,U,0,y+2/3,U,0,y+2/3,U+1,0,y,U,0,y+2/3,U+1,0,y,U+1,0];P.set(A,E*M*N),R.set(p,v*M*N);let S=[N,N,N,N,N,N];T.set(S,m*M*N)}let z=new He;z.setAttribute("position",new Je(P,E)),z.setAttribute("uv",new Je(R,v)),z.setAttribute("faceIndex",new Je(T,m)),t.push(z),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pc(i,t,e){let n=new On(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vp(i,t,e){let n=new Float32Array(hi),s=new X(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function mc(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function gc(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,u=l===Qo||l===ta,f=l===Ki||l===ji;if(u||f){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Dr(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let g=a.image;return u&&g&&g.height>0||f&&g&&s(g)?(e===null&&(e=new Dr(i)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,u=6;for(let f=0;f<u;f++)a[f]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let M in p.attributes)t.remove(p.attributes[M]);for(let M in p.morphAttributes){let E=p.morphAttributes[M];for(let v=0,m=E.length;v<m;v++)t.remove(E[v])}p.removeEventListener("dispose",o),delete s[p.id];let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let M in p)t.update(p[M],i.ARRAY_BUFFER);let g=d.morphAttributes;for(let M in g){let E=g[M];for(let v=0,m=E.length;v<m;v++)t.update(E[v],i.ARRAY_BUFFER)}}function u(d){let p=[],g=d.index,M=d.attributes.position,E=0;if(g!==null){let P=g.array;E=g.version;for(let R=0,T=P.length;R<T;R+=3){let z=P[R+0],N=P[R+1],y=P[R+2];p.push(z,N,N,y,y,z)}}else if(M!==void 0){let P=M.array;E=M.version;for(let R=0,T=P.length/3-1;R<T;R+=3){let z=R+0,N=R+1,y=R+2;p.push(z,N,N,y,y,z)}}else return;let v=new(ih(p)?Rr:Cr)(p,1);v.version=E;let m=r.get(d);m&&t.remove(m),r.set(d,v)}function f(d){let p=r.get(d);if(p){let g=d.index;g!==null&&p.version<g.version&&u(d)}else u(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function Xp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,g){i.drawElements(n,g,r,p*o),e.update(g,n,1)}function u(p,g,M){M!==0&&(i.drawElementsInstanced(n,g,r,p*o,M),e.update(g,n,M))}function f(p,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,M);let v=0;for(let m=0;m<M;m++)v+=g[m];e.update(v,n,1)}function d(p,g,M,E){if(M===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<p.length;m++)u(p[m]/o,g[m],E[m]);else{v.multiDrawElementsInstancedWEBGL(n,g,0,r,p,0,E,0,M);let m=0;for(let P=0;P<M;P++)m+=g[P]*E[P];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function qp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yp(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==d){let A=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],R=0;g===!0&&(R=1),M===!0&&(R=2),E===!0&&(R=3);let T=a.attributes.position.count*R,z=1;T>t.maxTextureSize&&(z=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let N=new Float32Array(T*z*4*d),y=new Er(N,T,z,d);y.type=vn,y.needsUpdate=!0;let U=R*4;for(let S=0;S<d;S++){let O=v[S],H=m[S],q=P[S],J=T*z*4*S;for(let tt=0;tt<O.count;tt++){let j=tt*U;g===!0&&(s.fromBufferAttribute(O,tt),N[J+j+0]=s.x,N[J+j+1]=s.y,N[J+j+2]=s.z,N[J+j+3]=0),M===!0&&(s.fromBufferAttribute(H,tt),N[J+j+4]=s.x,N[J+j+5]=s.y,N[J+j+6]=s.z,N[J+j+7]=0),E===!0&&(s.fromBufferAttribute(q,tt),N[J+j+8]=s.x,N[J+j+9]=s.y,N[J+j+10]=s.z,N[J+j+11]=q.itemSize===4?s.w:1)}}p={count:d,texture:y,size:new xt(T,z)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let E=0;E<u.length;E++)g+=u[E];let M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Zp(i,t,e,n){let s=new WeakMap;function r(l){let u=n.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var Ur=class extends Xe{constructor(t,e,n,s,r,o,a,l,u,f=Yi){if(f!==Yi&&f!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Yi&&(n=ui),n===void 0&&f===ts&&(n=Qi),super(null,s,r,o,a,l,f,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ah=new Xe,_c=new Ur(1,1),lh=new Er,ch=new Pa,hh=new Pr,xc=[],vc=[],yc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function as(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function no(i,t){let e=vc[t];e===void 0&&(e=new Int32Array(t),vc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Ee(e,n)}}function tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Ee(e,n)}}function em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),Ee(e,n)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_c.compareFunction=th,r=_c):r=ah,e.setTexture2D(t||r,s)}function um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ch,s)}function fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hh,s)}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lh,s)}function pm(i){switch(i){case 5126:return $p;case 35664:return Jp;case 35665:return Kp;case 35666:return jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}function mm(i,t){i.uniform1fv(this.addr,t)}function gm(i,t){let e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function _m(i,t){let e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){let e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function vm(i,t){let e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ym(i,t){let e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){let e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sm(i,t){i.uniform1iv(this.addr,t)}function bm(i,t){i.uniform2iv(this.addr,t)}function Tm(i,t){i.uniform3iv(this.addr,t)}function wm(i,t){i.uniform4iv(this.addr,t)}function Em(i,t){i.uniform1uiv(this.addr,t)}function Am(i,t){i.uniform2uiv(this.addr,t)}function Cm(i,t){i.uniform3uiv(this.addr,t)}function Rm(i,t){i.uniform4uiv(this.addr,t)}function Im(i,t,e){let n=this.cache,s=t.length,r=no(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ah,r[o])}function Pm(i,t,e){let n=this.cache,s=t.length,r=no(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ch,r[o])}function Lm(i,t,e){let n=this.cache,s=t.length,r=no(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hh,r[o])}function Dm(i,t,e){let n=this.cache,s=t.length,r=no(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lh,r[o])}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Am;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}var Da=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}},Ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}},Na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zo=/(\w+)(\])?(\[|\.)?/g;function bc(i,t){i.seq.push(t),i.map[t.id]=t}function Nm(i,t,e){let n=i.name,s=n.length;for(zo.lastIndex=0;;){let r=zo.exec(n),o=zo.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){bc(e,u===void 0?new Da(a,i,t):new Ua(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Na(a),bc(e,d)),e=d}}}var $i=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Nm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fm=37297,Om=0;function Bm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wc=new jt;function zm(i){ae._getMatrix(wc,ae.workingColorSpace,i);let t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bm(i.getShaderSource(t),o)}else return s}function km(i,t){let e=zm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vm(i,t){let e;switch(t){case Jh:e="Linear";break;case Kh:e="Reinhard";break;case jh:e="Cineon";break;case Qh:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hr=new X;function Hm(){ae.getLuminanceCoefficients(hr);let i=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Wm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function Ac(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(qm,Zm)}var Ym=new Map;function Zm(i,t){let e=Qt[t];if(e===void 0){let n=Ym.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace($m,Jm)}function Jm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Km(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function t0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qr:t="ENVMAP_BLENDING_MULTIPLY";break;case pl:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function e0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Km(e),u=jm(e),f=Qm(e),d=t0(e),p=e0(e),g=Gm(e),M=Wm(r),E=s.createProgram(),v,m,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(ys).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(ys).join(`
`),m.length>0&&(m+=`
`)):(v=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Fa(o),o=Ac(o,e),o=Cc(o,e),a=Fa(a),a=Ac(a,e),a=Cc(a,e),o=Rc(o),a=Rc(a),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=P+v+o,T=P+m+a,z=Tc(s,s.VERTEX_SHADER,R),N=Tc(s,s.FRAGMENT_SHADER,T);s.attachShader(E,z),s.attachShader(E,N),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function y(O){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(E).trim(),q=s.getShaderInfoLog(z).trim(),J=s.getShaderInfoLog(N).trim(),tt=!0,j=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,z,N);else{let dt=Ec(s,z,"vertex"),K=Ec(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+dt+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||J==="")&&(j=!1);j&&(O.diagnostics={runnable:tt,programLog:H,vertexShader:{log:q,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(z),s.deleteShader(N),U=new $i(s,E),A=Xm(s,E)}let U;this.getUniforms=function(){return U===void 0&&y(this),U};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,Fm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=N,this}var i0=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ba(t),e.set(t,n)),n}},Ba=class{constructor(t){this.id=i0++,this.code=t,this.usedTimes=0}};function s0(i,t,e,n,s,r,o){let a=new Ar,l=new Oa,u=new Set,f=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return u.add(A),A===0?"uv":`uv${A}`}function v(A,S,O,H,q){let J=H.fog,tt=q.geometry,j=A.isMeshStandardMaterial?H.environment:null,dt=(A.isMeshStandardMaterial?e:t).get(A.envMap||j),K=dt&&dt.mapping===to?dt.image.height:null,vt=M[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));let wt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,It=wt!==void 0?wt.length:0,kt=0;tt.morphAttributes.position!==void 0&&(kt=1),tt.morphAttributes.normal!==void 0&&(kt=2),tt.morphAttributes.color!==void 0&&(kt=3);let re,st,ut,Ut;if(vt){let ce=gn[vt];re=ce.vertexShader,st=ce.fragmentShader}else re=A.vertexShader,st=A.fragmentShader,l.update(A),ut=l.getVertexShaderID(A),Ut=l.getFragmentShaderID(A);let gt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),qt=q.isInstancedMesh===!0,Wt=q.isBatchedMesh===!0,ne=!!A.map,rt=!!A.matcap,pt=!!dt,F=!!A.aoMap,zt=!!A.lightMap,et=!!A.bumpMap,Rt=!!A.normalMap,_t=!!A.displacementMap,Ht=!!A.emissiveMap,Ct=!!A.metalnessMap,L=!!A.roughnessMap,w=A.anisotropy>0,Z=A.clearcoat>0,W=A.dispersion>0,lt=A.iridescence>0,nt=A.sheen>0,Ft=A.transmission>0,yt=w&&!!A.anisotropyMap,Mt=Z&&!!A.clearcoatMap,te=Z&&!!A.clearcoatNormalMap,ft=Z&&!!A.clearcoatRoughnessMap,Lt=lt&&!!A.iridescenceMap,Gt=lt&&!!A.iridescenceThicknessMap,Xt=nt&&!!A.sheenColorMap,Pt=nt&&!!A.sheenRoughnessMap,ee=!!A.specularMap,Zt=!!A.specularColorMap,he=!!A.specularIntensityMap,V=Ft&&!!A.transmissionMap,St=Ft&&!!A.thicknessMap,Q=!!A.gradientMap,ot=!!A.alphaMap,Et=A.alphaTest>0,At=!!A.alphaHash,Yt=!!A.extensions,fe=Jn;A.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ae={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:re,fragmentShader:st,defines:A.defines,customVertexShaderID:ut,customFragmentShaderID:Ut,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Wt,batchingColor:Wt&&q._colorsTexture!==null,instancing:qt,instancingColor:qt&&q.instanceColor!==null,instancingMorph:qt&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:os,alphaToCoverage:!!A.alphaToCoverage,map:ne,matcap:rt,envMap:pt,envMapMode:pt&&dt.mapping,envMapCubeUVHeight:K,aoMap:F,lightMap:zt,bumpMap:et,normalMap:Rt,displacementMap:p&&_t,emissiveMap:Ht,normalMapObjectSpace:Rt&&A.normalMapType===ou,normalMapTangentSpace:Rt&&A.normalMapType===Sl,metalnessMap:Ct,roughnessMap:L,anisotropy:w,anisotropyMap:yt,clearcoat:Z,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:ft,dispersion:W,iridescence:lt,iridescenceMap:Lt,iridescenceThicknessMap:Gt,sheen:nt,sheenColorMap:Xt,sheenRoughnessMap:Pt,specularMap:ee,specularColorMap:Zt,specularIntensityMap:he,transmission:Ft,transmissionMap:V,thicknessMap:St,gradientMap:Q,opaque:A.transparent===!1&&A.blending===qi&&A.alphaToCoverage===!1,alphaMap:ot,alphaTest:Et,alphaHash:At,combine:A.combine,mapUv:ne&&E(A.map.channel),aoMapUv:F&&E(A.aoMap.channel),lightMapUv:zt&&E(A.lightMap.channel),bumpMapUv:et&&E(A.bumpMap.channel),normalMapUv:Rt&&E(A.normalMap.channel),displacementMapUv:_t&&E(A.displacementMap.channel),emissiveMapUv:Ht&&E(A.emissiveMap.channel),metalnessMapUv:Ct&&E(A.metalnessMap.channel),roughnessMapUv:L&&E(A.roughnessMap.channel),anisotropyMapUv:yt&&E(A.anisotropyMap.channel),clearcoatMapUv:Mt&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:te&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&E(A.sheenRoughnessMap.channel),specularMapUv:ee&&E(A.specularMap.channel),specularColorMapUv:Zt&&E(A.specularColorMap.channel),specularIntensityMapUv:he&&E(A.specularIntensityMap.channel),transmissionMapUv:V&&E(A.transmissionMap.channel),thicknessMapUv:St&&E(A.thicknessMap.channel),alphaMapUv:ot&&E(A.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Rt||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!tt.attributes.uv&&(ne||ot),fog:!!J,useFog:A.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Vt,skinning:q.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ne&&A.map.isVideoTexture===!0&&ae.getTransfer(A.map.colorSpace)===de,decodeVideoTextureEmissive:Ht&&A.emissiveMap.isVideoTexture===!0&&ae.getTransfer(A.emissiveMap.colorSpace)===de,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===We,flipSided:A.side===Ne,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Yt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&A.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ae.vertexUv1s=u.has(1),Ae.vertexUv2s=u.has(2),Ae.vertexUv3s=u.has(3),u.clear(),Ae}function m(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let O in A.defines)S.push(O),S.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(P(S,A),R(S,A),S.push(i.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function P(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function R(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function T(A){let S=M[A.type],O;if(S){let H=gn[S];O=Yu.clone(H.uniforms)}else O=A.uniforms;return O}function z(A,S){let O;for(let H=0,q=f.length;H<q;H++){let J=f[H];if(J.cacheKey===S){O=J,++O.usedTimes;break}}return O===void 0&&(O=new n0(i,S,A,r),f.push(O)),O}function N(A){if(--A.usedTimes===0){let S=f.indexOf(A);f[S]=f[f.length-1],f.pop(),A.destroy()}}function y(A){l.remove(A)}function U(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:T,acquireProgram:z,releaseProgram:N,releaseShaderCache:y,programs:f,dispose:U}}function r0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,g,M,E,v){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:p,material:g,groupOrder:M,renderOrder:d.renderOrder,z:E,group:v},i[t]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=g,m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=E,m.group=v),t++,m}function a(d,p,g,M,E,v){let m=o(d,p,g,M,E,v);g.transmission>0?n.push(m):g.transparent===!0?s.push(m):e.push(m)}function l(d,p,g,M,E,v){let m=o(d,p,g,M,E,v);g.transmission>0?n.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function u(d,p){e.length>1&&e.sort(d||o0),n.length>1&&n.sort(p||Pc),s.length>1&&s.sort(p||Pc)}function f(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:u}}function a0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lc,i.set(n,[o])):s>=r.length?(o=new Lc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function l0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Kt};break;case"SpotLight":e={position:new X,direction:new X,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function c0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h0=0;function u0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f0(i){let t=new l0,e=c0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new X);let s=new X,r=new oe,o=new oe;function a(u){let f=0,d=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,M=0,E=0,v=0,m=0,P=0,R=0,T=0,z=0,N=0,y=0;u.sort(u0);for(let A=0,S=u.length;A<S;A++){let O=u[A],H=O.color,q=O.intensity,J=O.distance,tt=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=H.r*q,d+=H.g*q,p+=H.b*q;else if(O.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(O.sh.coefficients[j],q);y++}else if(O.isDirectionalLight){let j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let dt=O.shadow,K=e.get(O);K.shadowIntensity=dt.intensity,K.shadowBias=dt.bias,K.shadowNormalBias=dt.normalBias,K.shadowRadius=dt.radius,K.shadowMapSize=dt.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=O.shadow.matrix,P++}n.directional[g]=j,g++}else if(O.isSpotLight){let j=t.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(H).multiplyScalar(q),j.distance=J,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,n.spot[E]=j;let dt=O.shadow;if(O.map&&(n.spotLightMap[z]=O.map,z++,dt.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[E]=dt.matrix,O.castShadow){let K=e.get(O);K.shadowIntensity=dt.intensity,K.shadowBias=dt.bias,K.shadowNormalBias=dt.normalBias,K.shadowRadius=dt.radius,K.shadowMapSize=dt.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=tt,T++}E++}else if(O.isRectAreaLight){let j=t.get(O);j.color.copy(H).multiplyScalar(q),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),n.rectArea[v]=j,v++}else if(O.isPointLight){let j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let dt=O.shadow,K=e.get(O);K.shadowIntensity=dt.intensity,K.shadowBias=dt.bias,K.shadowNormalBias=dt.normalBias,K.shadowRadius=dt.radius,K.shadowMapSize=dt.mapSize,K.shadowCameraNear=dt.camera.near,K.shadowCameraFar=dt.camera.far,n.pointShadow[M]=K,n.pointShadowMap[M]=tt,n.pointShadowMatrix[M]=O.shadow.matrix,R++}n.point[M]=j,M++}else if(O.isHemisphereLight){let j=t.get(O);j.skyColor.copy(O.color).multiplyScalar(q),j.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[m]=j,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=p;let U=n.hash;(U.directionalLength!==g||U.pointLength!==M||U.spotLength!==E||U.rectAreaLength!==v||U.hemiLength!==m||U.numDirectionalShadows!==P||U.numPointShadows!==R||U.numSpotShadows!==T||U.numSpotMaps!==z||U.numLightProbes!==y)&&(n.directional.length=g,n.spot.length=E,n.rectArea.length=v,n.point.length=M,n.hemi.length=m,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=T+z-N,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=y,U.directionalLength=g,U.pointLength=M,U.spotLength=E,U.rectAreaLength=v,U.hemiLength=m,U.numDirectionalShadows=P,U.numPointShadows=R,U.numSpotShadows=T,U.numSpotMaps=z,U.numLightProbes=y,n.version=h0++)}function l(u,f){let d=0,p=0,g=0,M=0,E=0,v=f.matrixWorldInverse;for(let m=0,P=u.length;m<P;m++){let R=u[m];if(R.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),d++}else if(R.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(v),T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),g++}else if(R.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(R.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(v),p++}else if(R.isHemisphereLight){let T=n.hemi[E];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(v),E++}}}return{setup:a,setupView:l,state:n}}function Dc(i){let t=new f0(i),e=[],n=[];function s(f){u.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function d0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dc(i),t.set(s,[a])):r>=o.length?(a=new Dc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var za=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g0(i,t,e){let n=new Ls,s=new xt,r=new xt,o=new ye,a=new za({depthPacking:ru}),l=new ka,u={},f=e.maxTextureSize,d={[Kn]:Ne,[Ne]:Kn,[We]:We},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let M=new He;M.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new xe(M,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let m=this.type;this.render=function(N,y,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;let A=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending($n),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=m!==In&&this.type===In,J=m===In&&this.type!==In;for(let tt=0,j=N.length;tt<j;tt++){let dt=N[tt],K=dt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let vt=K.getFrameExtents();if(s.multiply(vt),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/vt.x),s.x=r.x*vt.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/vt.y),s.y=r.y*vt.y,K.mapSize.y=r.y)),K.map===null||q===!0||J===!0){let It=this.type!==In?{minFilter:$e,magFilter:$e}:{};K.map!==null&&K.map.dispose(),K.map=new On(s.x,s.y,It),K.map.texture.name=dt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let wt=K.getViewportCount();for(let It=0;It<wt;It++){let kt=K.getViewport(It);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),H.viewport(o),K.updateMatrices(dt,It),n=K.getFrustum(),T(y,U,K.camera,dt,this.type)}K.isPointLightShadow!==!0&&this.type===In&&P(K,U),K.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(A,S,O)};function P(N,y){let U=t.update(E);p.defines.VSM_SAMPLES!==N.blurSamples&&(p.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new On(s.x,s.y)),p.uniforms.shadow_pass.value=N.map.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(y,null,U,p,E,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(y,null,U,g,E,null)}function R(N,y,U,A){let S=null,O=U.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)S=O;else if(S=U.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let H=S.uuid,q=y.uuid,J=u[H];J===void 0&&(J={},u[H]=J);let tt=J[q];tt===void 0&&(tt=S.clone(),J[q]=tt,y.addEventListener("dispose",z)),S=tt}if(S.visible=y.visible,S.wireframe=y.wireframe,A===In?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=U}return S}function T(N,y,U,A,S){if(N.visible===!1)return;if(N.layers.test(y.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&S===In)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,N.matrixWorld);let q=t.update(N),J=N.material;if(Array.isArray(J)){let tt=q.groups;for(let j=0,dt=tt.length;j<dt;j++){let K=tt[j],vt=J[K.materialIndex];if(vt&&vt.visible){let wt=R(N,vt,A,S);N.onBeforeShadow(i,N,y,U,q,wt,K),i.renderBufferDirect(U,null,q,wt,N,K),N.onAfterShadow(i,N,y,U,q,wt,K)}}}else if(J.visible){let tt=R(N,J,A,S);N.onBeforeShadow(i,N,y,U,q,tt,null),i.renderBufferDirect(U,null,q,tt,N,null),N.onAfterShadow(i,N,y,U,q,tt,null)}}let H=N.children;for(let q=0,J=H.length;q<J;q++)T(H[q],y,U,A,S)}function z(N){N.target.removeEventListener("dispose",z);for(let U in u){let A=u[U],S=N.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var _0={[qo]:Yo,[Zo]:Ko,[$o]:jo,[Ji]:Jo,[Yo]:qo,[Ko]:Zo,[jo]:$o,[Jo]:Ji};function x0(i,t){function e(){let V=!1,St=new ye,Q=null,ot=new ye(0,0,0,0);return{setMask:function(Et){Q!==Et&&!V&&(i.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){V=Et},setClear:function(Et,At,Yt,fe,Ae){Ae===!0&&(Et*=fe,At*=fe,Yt*=fe),St.set(Et,At,Yt,fe),ot.equals(St)===!1&&(i.clearColor(Et,At,Yt,fe),ot.copy(St))},reset:function(){V=!1,Q=null,ot.set(-1,0,0,0)}}}function n(){let V=!1,St=!1,Q=null,ot=null,Et=null;return{setReversed:function(At){if(St!==At){let Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let fe=Et;Et=null,this.setClear(fe)}St=At},getReversed:function(){return St},setTest:function(At){At?gt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(At){Q!==At&&!V&&(i.depthMask(At),Q=At)},setFunc:function(At){if(St&&(At=_0[At]),ot!==At){switch(At){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=At}},setLocked:function(At){V=At},setClear:function(At){Et!==At&&(St&&(At=1-At),i.clearDepth(At),Et=At)},reset:function(){V=!1,Q=null,ot=null,Et=null,St=!1}}}function s(){let V=!1,St=null,Q=null,ot=null,Et=null,At=null,Yt=null,fe=null,Ae=null;return{setTest:function(ce){V||(ce?gt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(ce){St!==ce&&!V&&(i.stencilMask(ce),St=ce)},setFunc:function(ce,Fe,Se){(Q!==ce||ot!==Fe||Et!==Se)&&(i.stencilFunc(ce,Fe,Se),Q=ce,ot=Fe,Et=Se)},setOp:function(ce,Fe,Se){(At!==ce||Yt!==Fe||fe!==Se)&&(i.stencilOp(ce,Fe,Se),At=ce,Yt=Fe,fe=Se)},setLocked:function(ce){V=ce},setClear:function(ce){Ae!==ce&&(i.clearStencil(ce),Ae=ce)},reset:function(){V=!1,St=null,Q=null,ot=null,Et=null,At=null,Yt=null,fe=null,Ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,u=new WeakMap,f={},d={},p=new WeakMap,g=[],M=null,E=!1,v=null,m=null,P=null,R=null,T=null,z=null,N=null,y=new Kt(0,0,0),U=0,A=!1,S=null,O=null,H=null,q=null,J=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,dt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=dt>=1):K.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=dt>=2);let vt=null,wt={},It=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),re=new ye().fromArray(It),st=new ye().fromArray(kt);function ut(V,St,Q,ot){let Et=new Uint8Array(4),At=i.createTexture();i.bindTexture(V,At),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<Q;Yt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(St+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return At}let Ut={};Ut[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Ji),et(!1),Rt(Nl),gt(i.CULL_FACE),F($n);function gt(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Vt(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function qt(V,St){return d[V]!==St?(i.bindFramebuffer(V,St),d[V]=St,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=St),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Wt(V,St){let Q=g,ot=!1;if(V){Q=p.get(St),Q===void 0&&(Q=[],p.set(St,Q));let Et=V.textures;if(Q.length!==Et.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Yt=Et.length;At<Yt;At++)Q[At]=i.COLOR_ATTACHMENT0+At;Q.length=Et.length,ot=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Q)}function ne(V){return M!==V?(i.useProgram(V),M=V,!0):!1}let rt={[li]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};rt[Uh]=i.MIN,rt[Nh]=i.MAX;let pt={[Fh]:i.ZERO,[Oh]:i.ONE,[Bh]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[kh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function F(V,St,Q,ot,Et,At,Yt,fe,Ae,ce){if(V===$n){E===!0&&(Vt(i.BLEND),E=!1);return}if(E===!1&&(gt(i.BLEND),E=!0),V!==Ph){if(V!==v||ce!==A){if((m!==li||T!==li)&&(i.blendEquation(i.FUNC_ADD),m=li,T=li),ce)switch(V){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,R=null,z=null,N=null,y.set(0,0,0),U=0,v=V,A=ce}return}Et=Et||St,At=At||Q,Yt=Yt||ot,(St!==m||Et!==T)&&(i.blendEquationSeparate(rt[St],rt[Et]),m=St,T=Et),(Q!==P||ot!==R||At!==z||Yt!==N)&&(i.blendFuncSeparate(pt[Q],pt[ot],pt[At],pt[Yt]),P=Q,R=ot,z=At,N=Yt),(fe.equals(y)===!1||Ae!==U)&&(i.blendColor(fe.r,fe.g,fe.b,Ae),y.copy(fe),U=Ae),v=V,A=!1}function zt(V,St){V.side===We?Vt(i.CULL_FACE):gt(i.CULL_FACE);let Q=V.side===Ne;St&&(Q=!Q),et(Q),V.blending===qi&&V.transparent===!1?F($n):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ot=V.stencilWrite;a.setTest(ot),ot&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function Rt(V){V!==Rh?(gt(i.CULL_FACE),V!==O&&(V===Nl?i.cullFace(i.BACK):V===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),O=V}function _t(V){V!==H&&(j&&i.lineWidth(V),H=V)}function Ht(V,St,Q){V?(gt(i.POLYGON_OFFSET_FILL),(q!==St||J!==Q)&&(i.polygonOffset(St,Q),q=St,J=Q)):Vt(i.POLYGON_OFFSET_FILL)}function Ct(V){V?gt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+tt-1),vt!==V&&(i.activeTexture(V),vt=V)}function w(V,St,Q){Q===void 0&&(vt===null?Q=i.TEXTURE0+tt-1:Q=vt);let ot=wt[Q];ot===void 0&&(ot={type:void 0,texture:void 0},wt[Q]=ot),(ot.type!==V||ot.texture!==St)&&(vt!==Q&&(i.activeTexture(Q),vt=Q),i.bindTexture(V,St||Ut[V]),ot.type=V,ot.texture=St)}function Z(){let V=wt[vt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(V){re.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),re.copy(V))}function Pt(V){st.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),st.copy(V))}function ee(V,St){let Q=u.get(St);Q===void 0&&(Q=new WeakMap,u.set(St,Q));let ot=Q.get(V);ot===void 0&&(ot=i.getUniformBlockIndex(St,V.name),Q.set(V,ot))}function Zt(V,St){let ot=u.get(St).get(V);l.get(St)!==ot&&(i.uniformBlockBinding(St,ot,V.__bindingPointIndex),l.set(St,ot))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},vt=null,wt={},d={},p=new WeakMap,g=[],M=null,E=!1,v=null,m=null,P=null,R=null,T=null,z=null,N=null,y=new Kt(0,0,0),U=0,A=!1,S=null,O=null,H=null,q=null,J=null,re.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Vt,bindFramebuffer:qt,drawBuffers:Wt,useProgram:ne,setBlending:F,setMaterial:zt,setFlipSided:et,setCullFace:Rt,setLineWidth:_t,setPolygonOffset:Ht,setScissorTest:Ct,activeTexture:L,bindTexture:w,unbindTexture:Z,compressedTexImage2D:W,compressedTexImage3D:lt,texImage2D:Lt,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:te,texStorage3D:ft,texSubImage2D:nt,texSubImage3D:Ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Mt,scissor:Xt,viewport:Pt,reset:he}}function Uc(i,t,e,n){let s=v0(n);switch(e){case Zc:return i*t;case Jc:return i*t;case Kc:return i*t*2;case xl:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case $c:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:case ra:return Math.max(i,16)*Math.max(t,8)/4;case na:case sa:return Math.max(i,8)*Math.max(t,8)/2;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yr:case ba:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case Fn:case Xc:return{byteLength:1,components:1};case Cs:case qc:case Bs:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case ui:case ml:case vn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function y0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new xt,f=new WeakMap,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,w){return g?new OffscreenCanvas(L,w):Tr("canvas")}function E(L,w,Z){let W=1,lt=Ct(L);if((lt.width>Z||lt.height>Z)&&(W=Z/Math.max(lt.width,lt.height)),W<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let nt=Math.floor(W*lt.width),Ft=Math.floor(W*lt.height);d===void 0&&(d=M(nt,Ft));let yt=w?M(nt,Ft):d;return yt.width=nt,yt.height=Ft,yt.getContext("2d").drawImage(L,0,0,nt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+nt+"x"+Ft+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function v(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,w,Z,W,lt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=w;if(w===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),w===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),w===i.RGBA){let Ft=lt?eo:ae.getTransfer(W);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=Ft===de?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function T(L,w){let Z;return L?w===null||w===ui||w===Qi?Z=i.DEPTH24_STENCIL8:w===vn?Z=i.DEPTH32F_STENCIL8:w===Cs&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===Qi?Z=i.DEPTH_COMPONENT24:w===vn?Z=i.DEPTH_COMPONENT32F:w===Cs&&(Z=i.DEPTH_COMPONENT16),Z}function z(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function N(L){let w=L.target;w.removeEventListener("dispose",N),U(w),w.isVideoTexture&&f.delete(w)}function y(L){let w=L.target;w.removeEventListener("dispose",y),S(w)}function U(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Z=L.source,W=p.get(Z);if(W){let lt=W[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(L),Object.keys(W).length===0&&p.delete(Z)}n.remove(L)}function A(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let Z=L.source,W=p.get(Z);delete W[w.__cacheKey],o.memory.textures--}function S(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let lt=0;lt<w.__webglFramebuffer[W].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[W][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)i.deleteFramebuffer(w.__webglFramebuffer[W]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=L.textures;for(let W=0,lt=Z.length;W<lt;W++){let nt=n.get(Z[W]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(Z[W])}n.remove(L)}let O=0;function H(){O=0}function q(){let L=O;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function J(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function tt(L,w){let Z=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let W=L.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(Z,L,w);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function j(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){st(Z,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function dt(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){st(Z,L,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function K(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){ut(Z,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let vt={[As]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},wt={[$e]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},It={[au]:i.NEVER,[du]:i.ALWAYS,[lu]:i.LESS,[th]:i.LEQUAL,[cu]:i.EQUAL,[fu]:i.GEQUAL,[hu]:i.GREATER,[uu]:i.NOTEQUAL};function kt(L,w){if(w.type===vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===uo||w.magFilter===Ws||w.magFilter===Dn||w.minFilter===xn||w.minFilter===uo||w.minFilter===Ws||w.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,vt[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,vt[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,vt[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,wt[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==Ws&&w.minFilter!==Dn||w.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function re(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",N));let W=w.source,lt=p.get(W);lt===void 0&&(lt={},p.set(W,lt));let nt=J(w);if(nt!==L.__cacheKey){lt[nt]===void 0&&(lt[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),lt[nt].usedTimes++;let Ft=lt[L.__cacheKey];Ft!==void 0&&(lt[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&A(w)),L.__cacheKey=nt,L.__webglTexture=lt[nt].texture}return Z}function st(L,w,Z){let W=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=i.TEXTURE_3D);let lt=re(L,w),nt=w.source;e.bindTexture(W,L.__webglTexture,i.TEXTURE0+Z);let Ft=n.get(nt);if(nt.version!==Ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+Z);let yt=ae.getPrimaries(ae.workingColorSpace),Mt=w.colorSpace===_n?null:ae.getPrimaries(w.colorSpace),te=w.colorSpace===_n||yt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ft=E(w.image,!1,s.maxTextureSize);ft=Ht(w,ft);let Lt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),Xt=R(w.internalFormat,Lt,Gt,w.colorSpace,w.isVideoTexture);kt(W,w);let Pt,ee=w.mipmaps,Zt=w.isVideoTexture!==!0,he=Ft.__version===void 0||lt===!0,V=nt.dataReady,St=z(w,ft);if(w.isDepthTexture)Xt=T(w.format===ts,w.type),he&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Lt,Gt,null));else if(w.isDataTexture)if(ee.length>0){Zt&&he&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)Pt=ee[Q],Zt?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Lt,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Pt.width,Pt.height,0,Lt,Gt,Pt.data);w.generateMipmaps=!1}else Zt?(he&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ft.width,ft.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Gt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Lt,Gt,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,ee[0].width,ee[0].height,ft.depth);for(let Q=0,ot=ee.length;Q<ot;Q++)if(Pt=ee[Q],w.format!==un)if(Lt!==null)if(Zt){if(V)if(w.layerUpdates.size>0){let Et=Uc(Pt.width,Pt.height,w.format,w.type);for(let At of w.layerUpdates){let Yt=Pt.data.subarray(At*Et/Pt.data.BYTES_PER_ELEMENT,(At+1)*Et/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,At,Pt.width,Pt.height,1,Lt,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ft.depth,Lt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Pt.width,Pt.height,ft.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ft.depth,Lt,Gt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Pt.width,Pt.height,ft.depth,0,Lt,Gt,Pt.data)}else{Zt&&he&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)Pt=ee[Q],w.format!==un?Lt!==null?Zt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Lt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Xt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Lt,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Pt.width,Pt.height,0,Lt,Gt,Pt.data)}else if(w.isDataArrayTexture)if(Zt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,ft.width,ft.height,ft.depth),V)if(w.layerUpdates.size>0){let Q=Uc(ft.width,ft.height,w.format,w.type);for(let ot of w.layerUpdates){let Et=ft.data.subarray(ot*Q/ft.data.BYTES_PER_ELEMENT,(ot+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Lt,Gt,Et)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ft.width,ft.height,ft.depth,0,Lt,Gt,ft.data);else if(w.isData3DTexture)Zt?(he&&e.texStorage3D(i.TEXTURE_3D,St,Xt,ft.width,ft.height,ft.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ft.width,ft.height,ft.depth,0,Lt,Gt,ft.data);else if(w.isFramebufferTexture){if(he)if(Zt)e.texStorage2D(i.TEXTURE_2D,St,Xt,ft.width,ft.height);else{let Q=ft.width,ot=ft.height;for(let Et=0;Et<St;Et++)e.texImage2D(i.TEXTURE_2D,Et,Xt,Q,ot,0,Lt,Gt,null),Q>>=1,ot>>=1}}else if(ee.length>0){if(Zt&&he){let Q=Ct(ee[0]);e.texStorage2D(i.TEXTURE_2D,St,Xt,Q.width,Q.height)}for(let Q=0,ot=ee.length;Q<ot;Q++)Pt=ee[Q],Zt?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Lt,Gt,Pt):e.texImage2D(i.TEXTURE_2D,Q,Xt,Lt,Gt,Pt);w.generateMipmaps=!1}else if(Zt){if(he){let Q=Ct(ft);e.texStorage2D(i.TEXTURE_2D,St,Xt,Q.width,Q.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Lt,Gt,ft);v(w)&&m(W),Ft.__version=nt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ut(L,w,Z){if(w.image.length!==6)return;let W=re(L,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let nt=n.get(lt);if(lt.version!==nt.__version||W===!0){e.activeTexture(i.TEXTURE0+Z);let Ft=ae.getPrimaries(ae.workingColorSpace),yt=w.colorSpace===_n?null:ae.getPrimaries(w.colorSpace),Mt=w.colorSpace===_n||Ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let te=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let ot=0;ot<6;ot++)!te&&!ft?Lt[ot]=E(w.image[ot],!0,s.maxCubemapSize):Lt[ot]=ft?w.image[ot].image:w.image[ot],Lt[ot]=Ht(w,Lt[ot]);let Gt=Lt[0],Xt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),ee=R(w.internalFormat,Xt,Pt,w.colorSpace),Zt=w.isVideoTexture!==!0,he=nt.__version===void 0||W===!0,V=lt.dataReady,St=z(w,Gt);kt(i.TEXTURE_CUBE_MAP,w);let Q;if(te){Zt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,Gt.width,Gt.height);for(let ot=0;ot<6;ot++){Q=Lt[ot].mipmaps;for(let Et=0;Et<Q.length;Et++){let At=Q[Et];w.format!==un?Xt!==null?Zt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et,0,0,At.width,At.height,Xt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et,ee,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et,0,0,At.width,At.height,Xt,Pt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et,ee,At.width,At.height,0,Xt,Pt,At.data)}}}else{if(Q=w.mipmaps,Zt&&he){Q.length>0&&St++;let ot=Ct(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){Zt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Lt[ot].width,Lt[ot].height,Xt,Pt,Lt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Lt[ot].width,Lt[ot].height,0,Xt,Pt,Lt[ot].data);for(let Et=0;Et<Q.length;Et++){let Yt=Q[Et].image[ot].image;Zt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et+1,0,0,Yt.width,Yt.height,Xt,Pt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et+1,ee,Yt.width,Yt.height,0,Xt,Pt,Yt.data)}}else{Zt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Xt,Pt,Lt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Xt,Pt,Lt[ot]);for(let Et=0;Et<Q.length;Et++){let At=Q[Et];Zt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et+1,0,0,Xt,Pt,At.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et+1,ee,Xt,Pt,At.image[ot])}}}v(w)&&m(i.TEXTURE_CUBE_MAP),nt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ut(L,w,Z,W,lt,nt){let Ft=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),Mt=R(Z.internalFormat,Ft,yt,Z.colorSpace),te=n.get(w),ft=n.get(Z);if(ft.__renderTarget=w,!te.__hasExternalTextures){let Lt=Math.max(1,w.width>>nt),Gt=Math.max(1,w.height>>nt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,nt,Mt,Lt,Gt,w.depth,0,Ft,yt,null):e.texImage2D(lt,nt,Mt,Lt,Gt,0,Ft,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,lt,ft.__webglTexture,0,et(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,lt,ft.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(L,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let W=w.depthTexture,lt=W&&W.isDepthTexture?W.type:null,nt=T(w.stencilBuffer,lt),Ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=et(w);Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,nt,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,L)}else{let W=w.textures;for(let lt=0;lt<W.length;lt++){let nt=W[lt],Ft=r.convert(nt.format,nt.colorSpace),yt=r.convert(nt.type),Mt=R(nt.internalFormat,Ft,yt,nt.colorSpace),te=et(w);Z&&Rt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Mt,w.width,w.height):Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(w.depthTexture);W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),tt(w.depthTexture,0);let lt=W.__webglTexture,nt=et(w);if(w.depthTexture.format===Yi)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(w.depthTexture.format===ts)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function qt(L){let w=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let W=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",lt)};W.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=W}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Vt(w.__webglFramebuffer,L)}else if(Z){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=i.createRenderbuffer(),gt(w.__webglDepthbuffer[W],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),gt(w.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(L,w,Z){let W=n.get(L);w!==void 0&&Ut(W.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&qt(L)}function ne(L){let w=L.texture,Z=n.get(L),W=n.get(w);L.addEventListener("dispose",y);let lt=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Ft=lt.length>1;if(Ft||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=w.version,o.memory.textures++),nt){Z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[yt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)Z.__webglFramebuffer[yt][Mt]=i.createFramebuffer()}else Z.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)Z.__webglFramebuffer[yt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let yt=0,Mt=lt.length;yt<Mt;yt++){let te=n.get(lt[yt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Rt(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let yt=0;yt<lt.length;yt++){let Mt=lt[yt];Z.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[yt]);let te=r.convert(Mt.format,Mt.colorSpace),ft=r.convert(Mt.type),Lt=R(Mt.internalFormat,te,ft,Mt.colorSpace,L.isXRRenderTarget===!0),Gt=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),kt(i.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)Ut(Z.__webglFramebuffer[yt][Mt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Mt);else Ut(Z.__webglFramebuffer[yt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);v(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let yt=0,Mt=lt.length;yt<Mt;yt++){let te=lt[yt],ft=n.get(te);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),kt(i.TEXTURE_2D,te),Ut(Z.__webglFramebuffer,L,te,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,W.__webglTexture),kt(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)Ut(Z.__webglFramebuffer[Mt],L,w,i.COLOR_ATTACHMENT0,yt,Mt);else Ut(Z.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,yt,0);v(w)&&m(yt),e.unbindTexture()}L.depthBuffer&&qt(L)}function rt(L){let w=L.textures;for(let Z=0,W=w.length;Z<W;Z++){let lt=w[Z];if(v(lt)){let nt=P(L),Ft=n.get(lt).__webglTexture;e.bindTexture(nt,Ft),m(nt),e.unbindTexture()}}}let pt=[],F=[];function zt(L){if(L.samples>0){if(Rt(L)===!1){let w=L.textures,Z=L.width,W=L.height,lt=i.COLOR_BUFFER_BIT,nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(L),yt=w.length>1;if(yt)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Mt]);let te=n.get(w[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,Z,W,0,0,Z,W,lt,i.NEAREST),l===!0&&(pt.length=0,F.length=0,pt.push(i.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(pt.push(nt),F.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Mt]);let te=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(L){return Math.min(s.maxSamples,L.samples)}function Rt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(L){let w=o.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function Ht(L,w){let Z=L.colorSpace,W=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==os&&Z!==_n&&(ae.getTransfer(Z)===de?(W!==un||lt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.setTexture2D=tt,this.setTexture2DArray=j,this.setTexture3D=dt,this.setTextureCube=K,this.rebindTextures=Wt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Rt}function M0(i,t){function e(n,s=_n){let r,o=ae.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===$c)return i.RGB;if(n===un)return i.RGBA;if(n===Jc)return i.LUMINANCE;if(n===Kc)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===gr||n===_r||n===xr||n===vr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===sa||n===ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===aa||n===la)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===aa)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===la)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ca)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yr||n===ba||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===wa||n===Ea||n===Aa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Va=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let E of t.hand.values()){let v=e.getJointPose(E,n),m=this._getHandJoint(u,E);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],p=f.position.distanceTo(d.position),g=.02,M=.005;u.inputState.pinching&&p>g+M?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=g-M&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ha=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:b0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,f=null,d=null,p=null,g=null,M=null,E=new Ha,v=e.getContextAttributes(),m=null,P=null,R=[],T=[],z=new xt,N=null,y=new ke;y.viewport=new ye;let U=new ke;U.viewport=new ye;let A=[y,U],S=new Va,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ut=R[st];return ut===void 0&&(ut=new bs,R[st]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(st){let ut=R[st];return ut===void 0&&(ut=new bs,R[st]=ut),ut.getGripSpace()},this.getHand=function(st){let ut=R[st];return ut===void 0&&(ut=new bs,R[st]=ut),ut.getHandSpace()};function q(st){let ut=T.indexOf(st.inputSource);if(ut===-1)return;let Ut=R[ut];Ut!==void 0&&(Ut.update(st.inputSource,st.frame,u||o),Ut.dispatchEvent({type:st.type,data:st.inputSource}))}function J(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",tt);for(let st=0;st<R.length;st++){let ut=T[st];ut!==null&&(T[st]=null,R[st].disconnect(ut))}O=null,H=null,E.reset(),t.setRenderTarget(m),g=null,p=null,d=null,s=null,P=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(st){u=st},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new On(g.framebufferWidth,g.framebufferHeight,{format:un,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let ut=null,Ut=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?ts:Yi,Ut=v.stencil?Qi:ui);let Vt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),P=new On(p.textureWidth,p.textureHeight,{format:un,type:Fn,depthTexture:new Ur(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function tt(st){for(let ut=0;ut<st.removed.length;ut++){let Ut=st.removed[ut],gt=T.indexOf(Ut);gt>=0&&(T[gt]=null,R[gt].disconnect(Ut))}for(let ut=0;ut<st.added.length;ut++){let Ut=st.added[ut],gt=T.indexOf(Ut);if(gt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=T.length){T.push(Ut),gt=qt;break}else if(T[qt]===null){T[qt]=Ut,gt=qt;break}if(gt===-1)break}let Vt=R[gt];Vt&&Vt.connect(Ut)}}let j=new X,dt=new X;function K(st,ut,Ut){j.setFromMatrixPosition(ut.matrixWorld),dt.setFromMatrixPosition(Ut.matrixWorld);let gt=j.distanceTo(dt),Vt=ut.projectionMatrix.elements,qt=Ut.projectionMatrix.elements,Wt=Vt[14]/(Vt[10]-1),ne=Vt[14]/(Vt[10]+1),rt=(Vt[9]+1)/Vt[5],pt=(Vt[9]-1)/Vt[5],F=(Vt[8]-1)/Vt[0],zt=(qt[8]+1)/qt[0],et=Wt*F,Rt=Wt*zt,_t=gt/(-F+zt),Ht=_t*-F;if(ut.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Ht),st.translateZ(_t),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Vt[10]===-1)st.projectionMatrix.copy(ut.projectionMatrix),st.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Ct=Wt+_t,L=ne+_t,w=et-Ht,Z=Rt+(gt-Ht),W=rt*ne/L*Ct,lt=pt*ne/L*Ct;st.projectionMatrix.makePerspective(w,Z,W,lt,Ct,L),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function vt(st,ut){ut===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ut.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let ut=st.near,Ut=st.far;E.texture!==null&&(E.depthNear>0&&(ut=E.depthNear),E.depthFar>0&&(Ut=E.depthFar)),S.near=U.near=y.near=ut,S.far=U.far=y.far=Ut,(O!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,H=S.far),y.layers.mask=st.layers.mask|2,U.layers.mask=st.layers.mask|4,S.layers.mask=y.layers.mask|U.layers.mask;let gt=st.parent,Vt=S.cameras;vt(S,gt);for(let qt=0;qt<Vt.length;qt++)vt(Vt[qt],gt);Vt.length===2?K(S,y,U):S.projectionMatrix.copy(y.projectionMatrix),wt(st,S,gt)};function wt(st,ut,Ut){Ut===null?st.matrix.copy(ut.matrixWorld):(st.matrix.copy(Ut.matrixWorld),st.matrix.invert(),st.matrix.multiply(ut.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ut.projectionMatrix),st.projectionMatrixInverse.copy(ut.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Rs*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(st){l=st,p!==null&&(p.fixedFoveation=st),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=st)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(S)};let It=null;function kt(st,ut){if(f=ut.getViewerPose(u||o),M=ut,f!==null){let Ut=f.views;g!==null&&(t.setRenderTargetFramebuffer(P,g.framebuffer),t.setRenderTarget(P));let gt=!1;Ut.length!==S.cameras.length&&(S.cameras.length=0,gt=!0);for(let qt=0;qt<Ut.length;qt++){let Wt=Ut[qt],ne=null;if(g!==null)ne=g.getViewport(Wt);else{let pt=d.getViewSubImage(p,Wt);ne=pt.viewport,qt===0&&(t.setRenderTargetTextures(P,pt.colorTexture,p.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(P))}let rt=A[qt];rt===void 0&&(rt=new ke,rt.layers.enable(qt),rt.viewport=new ye,A[qt]=rt),rt.matrix.fromArray(Wt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Wt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ne.x,ne.y,ne.width,ne.height),qt===0&&(S.matrix.copy(rt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),gt===!0&&S.cameras.push(rt)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let qt=d.getDepthInformation(Ut[0]);qt&&qt.isValid&&qt.texture&&E.init(t,qt,s.renderState)}}for(let Ut=0;Ut<R.length;Ut++){let gt=T[Ut],Vt=R[Ut];gt!==null&&Vt!==void 0&&Vt.update(gt,ut,u||o)}It&&It(st,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),M=null}let re=new oh;re.setAnimationLoop(kt),this.setAnimationLoop=function(st){It=st},this.dispose=function(){}}},oi=new Ke,w0=new oe;function E0(i,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,rh(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,P,R,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),d(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),p(v,m),m.isMeshPhysicalMaterial&&g(v,m,T)):m.isMeshMatcapMaterial?(r(v,m),M(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),E(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,P,R):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Ne&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Ne&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let P=t.get(m),R=P.envMap,T=P.envMapRotation;R&&(v.envMap.value=R,oi.copy(T),oi.x*=-1,oi.y*=-1,oi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),v.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(oi)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,P,R){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*P,v.scale.value=R*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function p(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function g(v,m,P){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ne&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,m){m.matcap&&(v.matcap.value=m.matcap)}function E(v,m){let P=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,R){let T=R.program;n.uniformBlockBinding(P,T)}function u(P,R){let T=s[P.id];T===void 0&&(M(P),T=f(P),s[P.id]=T,P.addEventListener("dispose",v));let z=R.program;n.updateUBOMapping(P,z);let N=t.render.frame;r[P.id]!==N&&(p(P),r[P.id]=N)}function f(P){let R=d();P.__bindingPointIndex=R;let T=i.createBuffer(),z=P.__size,N=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,z,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function d(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(P){let R=s[P.id],T=P.uniforms,z=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let N=0,y=T.length;N<y;N++){let U=Array.isArray(T[N])?T[N]:[T[N]];for(let A=0,S=U.length;A<S;A++){let O=U[A];if(g(O,N,A,z)===!0){let H=O.__offset,q=Array.isArray(O.value)?O.value:[O.value],J=0;for(let tt=0;tt<q.length;tt++){let j=q[tt],dt=E(j);typeof j=="number"||typeof j=="boolean"?(O.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,H+J,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=0,O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=0,O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=0):(j.toArray(O.__data,J),J+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(P,R,T,z){let N=P.value,y=R+"_"+T;if(z[y]===void 0)return typeof N=="number"||typeof N=="boolean"?z[y]=N:z[y]=N.clone(),!0;{let U=z[y];if(typeof N=="number"||typeof N=="boolean"){if(U!==N)return z[y]=N,!0}else if(U.equals(N)===!1)return U.copy(N),!0}return!1}function M(P){let R=P.uniforms,T=0,z=16;for(let y=0,U=R.length;y<U;y++){let A=Array.isArray(R[y])?R[y]:[R[y]];for(let S=0,O=A.length;S<O;S++){let H=A[S],q=Array.isArray(H.value)?H.value:[H.value];for(let J=0,tt=q.length;J<tt;J++){let j=q[J],dt=E(j),K=T%z,vt=K%dt.boundary,wt=K+vt;T+=vt,wt!==0&&z-wt<dt.storage&&(T+=z-wt),H.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=dt.storage}}}let N=T%z;return N>0&&(T+=z-N),P.__size=T,P.__cache={},this}function E(P){let R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=48,R.storage=48):P.isMatrix4?(R.boundary=64,R.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),R}function v(P){let R=P.target;R.removeEventListener("dispose",v);let T=o.indexOf(R.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let P in s)i.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:l,update:u,dispose:m}}var Nr=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=new Uint32Array(4),E=new Int32Array(4),v=null,m=null,P=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Jn,this.toneMappingExposure=1;let T=this,z=!1,N=0,y=0,U=null,A=-1,S=null,O=new ye,H=new ye,q=null,J=new Kt(0),tt=0,j=e.width,dt=e.height,K=1,vt=null,wt=null,It=new ye(0,0,j,dt),kt=new ye(0,0,j,dt),re=!1,st=new Ls,ut=!1,Ut=!1,gt=new oe,Vt=new oe,qt=new X,Wt=new ye,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function pt(){return U===null?K:1}let F=n;function zt(x,C){return e.getContext(x,C)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let C="webgl2";if(F=zt(C,x),F===null)throw zt(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let et,Rt,_t,Ht,Ct,L,w,Z,W,lt,nt,Ft,yt,Mt,te,ft,Lt,Gt,Xt,Pt,ee,Zt,he,V;function St(){et=new Gp(F),et.init(),Zt=new M0(F,et),Rt=new Op(F,et,t,Zt),_t=new x0(F,et),Rt.reverseDepthBuffer&&p&&_t.buffers.depth.setReversed(!0),Ht=new qp(F),Ct=new r0,L=new y0(F,et,_t,Ct,Rt,Zt,Ht),w=new zp(T),Z=new Hp(T),W=new ju(F),he=new Np(F,W),lt=new Wp(F,W,Ht,he),nt=new Zp(F,lt,W,Ht),Xt=new Yp(F,Rt,L),ft=new Bp(Ct),Ft=new s0(T,w,Z,et,Rt,he,ft),yt=new E0(T,Ct),Mt=new a0,te=new d0(et),Gt=new Up(T,w,Z,_t,nt,g,l),Lt=new g0(T,nt,Rt),V=new A0(F,Ht,Rt,_t),Pt=new Fp(F,et,Ht),ee=new Xp(F,et,Ht),Ht.programs=Ft.programs,T.capabilities=Rt,T.extensions=et,T.properties=Ct,T.renderLists=Mt,T.shadowMap=Lt,T.state=_t,T.info=Ht}St();let Q=new Ga(T,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=et.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=et.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(x){x!==void 0&&(K=x,this.setSize(j,dt,!1))},this.getSize=function(x){return x.set(j,dt)},this.setSize=function(x,C,B=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=x,dt=C,e.width=Math.floor(x*K),e.height=Math.floor(C*K),B===!0&&(e.style.width=x+"px",e.style.height=C+"px"),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(j*K,dt*K).floor()},this.setDrawingBufferSize=function(x,C,B){j=x,dt=C,K=B,e.width=Math.floor(x*B),e.height=Math.floor(C*B),this.setViewport(0,0,x,C)},this.getCurrentViewport=function(x){return x.copy(O)},this.getViewport=function(x){return x.copy(It)},this.setViewport=function(x,C,B,Y){x.isVector4?It.set(x.x,x.y,x.z,x.w):It.set(x,C,B,Y),_t.viewport(O.copy(It).multiplyScalar(K).round())},this.getScissor=function(x){return x.copy(kt)},this.setScissor=function(x,C,B,Y){x.isVector4?kt.set(x.x,x.y,x.z,x.w):kt.set(x,C,B,Y),_t.scissor(H.copy(kt).multiplyScalar(K).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(x){_t.setScissorTest(re=x)},this.setOpaqueSort=function(x){vt=x},this.setTransparentSort=function(x){wt=x},this.getClearColor=function(x){return x.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(x=!0,C=!0,B=!0){let Y=0;if(x){let k=!1;if(U!==null){let it=U.texture.format;k=it===Ml||it===yl||it===vl}if(k){let it=U.texture.type,ht=it===Fn||it===ui||it===Cs||it===Qi||it===gl||it===_l,ct=Gt.getClearColor(),at=Gt.getClearAlpha(),mt=ct.r,Ot=ct.g,bt=ct.b;ht?(M[0]=mt,M[1]=Ot,M[2]=bt,M[3]=at,F.clearBufferuiv(F.COLOR,0,M)):(E[0]=mt,E[1]=Ot,E[2]=bt,E[3]=at,F.clearBufferiv(F.COLOR,0,E))}else Y|=F.COLOR_BUFFER_BIT}C&&(Y|=F.DEPTH_BUFFER_BIT),B&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Mt.dispose(),te.dispose(),Ct.dispose(),w.dispose(),Z.dispose(),nt.dispose(),he.dispose(),V.dispose(),Ft.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Gs),Q.removeEventListener("sessionend",Nt),Oe.stop()};function ot(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let x=Ht.autoReset,C=Lt.enabled,B=Lt.autoUpdate,Y=Lt.needsUpdate,k=Lt.type;St(),Ht.autoReset=x,Lt.enabled=C,Lt.autoUpdate=B,Lt.needsUpdate=Y,Lt.type=k}function At(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Yt(x){let C=x.target;C.removeEventListener("dispose",Yt),fe(C)}function fe(x){Ae(x),Ct.remove(x)}function Ae(x){let C=Ct.get(x).programs;C!==void 0&&(C.forEach(function(B){Ft.releaseProgram(B)}),x.isShaderMaterial&&Ft.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,B,Y,k,it){C===null&&(C=ne);let ht=k.isMesh&&k.matrixWorld.determinant()<0,ct=I(x,C,B,Y,k);_t.setMaterial(Y,ht);let at=B.index,mt=1;if(Y.wireframe===!0){if(at=lt.getWireframeAttribute(B),at===void 0)return;mt=2}let Ot=B.drawRange,bt=B.attributes.position,$t=Ot.start*mt,Bt=(Ot.start+Ot.count)*mt;it!==null&&($t=Math.max($t,it.start*mt),Bt=Math.min(Bt,(it.start+it.count)*mt)),at!==null?($t=Math.max($t,0),Bt=Math.min(Bt,at.count)):bt!=null&&($t=Math.max($t,0),Bt=Math.min(Bt,bt.count));let Jt=Bt-$t;if(Jt<0||Jt===1/0)return;he.setup(k,Y,ct,B,at);let ve,ie=Pt;if(at!==null&&(ve=W.get(at),ie=ee,ie.setIndex(ve)),k.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*pt()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(k.isLine){let Dt=Y.linewidth;Dt===void 0&&(Dt=1),_t.setLineWidth(Dt*pt()),k.isLineSegments?ie.setMode(F.LINES):k.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else k.isPoints?ie.setMode(F.POINTS):k.isSprite&&ie.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ie.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ie.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Dt=k._multiDrawStarts,Ce=k._multiDrawCounts,se=k._multiDrawCount,an=at?W.get(at).bytesPerElement:1,Ei=Ct.get(Y).currentProgram.getUniforms();for(let qe=0;qe<se;qe++)Ei.setValue(F,"_gl_DrawID",qe),ie.render(Dt[qe]/an,Ce[qe])}else if(k.isInstancedMesh)ie.renderInstances($t,Jt,k.count);else if(B.isInstancedBufferGeometry){let Dt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ce=Math.min(B.instanceCount,Dt);ie.renderInstances($t,Jt,Ce)}else ie.render($t,Jt)};function ce(x,C,B){x.transparent===!0&&x.side===We&&x.forceSinglePass===!1?(x.side=Ne,x.needsUpdate=!0,h(x,C,B),x.side=Kn,x.needsUpdate=!0,h(x,C,B),x.side=We):h(x,C,B)}this.compile=function(x,C,B=null){B===null&&(B=x),m=te.get(B),m.init(C),R.push(m),B.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),x!==B&&x.traverseVisible(function(k){k.isLight&&k.layers.test(C.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let Y=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let it=k.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){let ct=it[ht];ce(ct,B,k),Y.add(ct)}else ce(it,B,k),Y.add(it)}),R.pop(),m=null,Y},this.compileAsync=function(x,C,B=null){let Y=this.compile(x,C,B);return new Promise(k=>{function it(){if(Y.forEach(function(ht){Ct.get(ht).currentProgram.isReady()&&Y.delete(ht)}),Y.size===0){k(x);return}setTimeout(it,10)}et.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Fe=null;function Se(x){Fe&&Fe(x)}function Gs(){Oe.stop()}function Nt(){Oe.start()}let Oe=new oh;Oe.setAnimationLoop(Se),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(x){Fe=x,Q.setAnimationLoop(x),x===null?Oe.stop():Oe.start()},Q.addEventListener("sessionstart",Gs),Q.addEventListener("sessionend",Nt),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(C),C=Q.getCamera()),x.isScene===!0&&x.onBeforeRender(T,x,C,U),m=te.get(x,R.length),m.init(C),R.push(m),Vt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),st.setFromProjectionMatrix(Vt),Ut=this.localClippingEnabled,ut=ft.init(this.clippingPlanes,Ut),v=Mt.get(x,P.length),v.init(),P.push(v),Q.enabled===!0&&Q.isPresenting===!0){let it=T.xr.getDepthSensingMesh();it!==null&&Tn(it,C,-1/0,T.sortObjects)}Tn(x,C,0,T.sortObjects),v.finish(),T.sortObjects===!0&&v.sort(vt,wt),rt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,rt&&Gt.addToRenderList(v,x),this.info.render.frame++,ut===!0&&ft.beginShadows();let B=m.state.shadowsArray;Lt.render(B,x,C),ut===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=v.opaque,k=v.transmissive;if(m.setupLights(),C.isArrayCamera){let it=C.cameras;if(k.length>0)for(let ht=0,ct=it.length;ht<ct;ht++){let at=it[ht];wi(Y,k,x,at)}rt&&Gt.render(x);for(let ht=0,ct=it.length;ht<ct;ht++){let at=it[ht];Ti(v,x,at,at.viewport)}}else k.length>0&&wi(Y,k,x,C),rt&&Gt.render(x),Ti(v,x,C);U!==null&&(L.updateMultisampleRenderTarget(U),L.updateRenderTargetMipmap(U)),x.isScene===!0&&x.onAfterRender(T,x,C),he.resetDefaultState(),A=-1,S=null,R.pop(),R.length>0?(m=R[R.length-1],ut===!0&&ft.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,P.pop(),P.length>0?v=P[P.length-1]:v=null};function Tn(x,C,B,Y){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLight)m.pushLight(x),x.castShadow&&m.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||st.intersectsSprite(x)){Y&&Wt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Vt);let ht=nt.update(x),ct=x.material;ct.visible&&v.push(x,ht,ct,B,Wt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||st.intersectsObject(x))){let ht=nt.update(x),ct=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Wt.copy(x.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Wt.copy(ht.boundingSphere.center)),Wt.applyMatrix4(x.matrixWorld).applyMatrix4(Vt)),Array.isArray(ct)){let at=ht.groups;for(let mt=0,Ot=at.length;mt<Ot;mt++){let bt=at[mt],$t=ct[bt.materialIndex];$t&&$t.visible&&v.push(x,ht,$t,B,Wt.z,bt)}}else ct.visible&&v.push(x,ht,ct,B,Wt.z,null)}}let it=x.children;for(let ht=0,ct=it.length;ht<ct;ht++)Tn(it[ht],C,B,Y)}function Ti(x,C,B,Y){let k=x.opaque,it=x.transmissive,ht=x.transparent;m.setupLightsView(B),ut===!0&&ft.setGlobalState(T.clippingPlanes,B),Y&&_t.viewport(O.copy(Y)),k.length>0&&on(k,C,B),it.length>0&&on(it,C,B),ht.length>0&&on(ht,C,B),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function wi(x,C,B,Y){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new On(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Bs:Fn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let it=m.state.transmissionRenderTarget[Y.id],ht=Y.viewport||O;it.setSize(ht.z,ht.w);let ct=T.getRenderTarget();T.setRenderTarget(it),T.getClearColor(J),tt=T.getClearAlpha(),tt<1&&T.setClearColor(16777215,.5),T.clear(),rt&&Gt.render(B);let at=T.toneMapping;T.toneMapping=Jn;let mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ut===!0&&ft.setGlobalState(T.clippingPlanes,Y),on(x,B,Y),L.updateMultisampleRenderTarget(it),L.updateRenderTargetMipmap(it),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let bt=0,$t=C.length;bt<$t;bt++){let Bt=C[bt],Jt=Bt.object,ve=Bt.geometry,ie=Bt.material,Dt=Bt.group;if(ie.side===We&&Jt.layers.test(Y.layers)){let Ce=ie.side;ie.side=Ne,ie.needsUpdate=!0,c(Jt,B,Y,ve,ie,Dt),ie.side=Ce,ie.needsUpdate=!0,Ot=!0}}Ot===!0&&(L.updateMultisampleRenderTarget(it),L.updateRenderTargetMipmap(it))}T.setRenderTarget(ct),T.setClearColor(J,tt),mt!==void 0&&(Y.viewport=mt),T.toneMapping=at}function on(x,C,B){let Y=C.isScene===!0?C.overrideMaterial:null;for(let k=0,it=x.length;k<it;k++){let ht=x[k],ct=ht.object,at=ht.geometry,mt=Y===null?ht.material:Y,Ot=ht.group;ct.layers.test(B.layers)&&c(ct,C,B,at,mt,Ot)}}function c(x,C,B,Y,k,it){x.onBeforeRender(T,C,B,Y,k,it),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(T,C,B,Y,x,it),k.transparent===!0&&k.side===We&&k.forceSinglePass===!1?(k.side=Ne,k.needsUpdate=!0,T.renderBufferDirect(B,C,Y,k,x,it),k.side=Kn,k.needsUpdate=!0,T.renderBufferDirect(B,C,Y,k,x,it),k.side=We):T.renderBufferDirect(B,C,Y,k,x,it),x.onAfterRender(T,C,B,Y,k,it)}function h(x,C,B){C.isScene!==!0&&(C=ne);let Y=Ct.get(x),k=m.state.lights,it=m.state.shadowsArray,ht=k.state.version,ct=Ft.getParameters(x,k.state,it,C,B),at=Ft.getProgramCacheKey(ct),mt=Y.programs;Y.environment=x.isMeshStandardMaterial?C.environment:null,Y.fog=C.fog,Y.envMap=(x.isMeshStandardMaterial?Z:w).get(x.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,mt===void 0&&(x.addEventListener("dispose",Yt),mt=new Map,Y.programs=mt);let Ot=mt.get(at);if(Ot!==void 0){if(Y.currentProgram===Ot&&Y.lightsStateVersion===ht)return b(x,ct),Ot}else ct.uniforms=Ft.getUniforms(x),x.onBeforeCompile(ct,T),Ot=Ft.acquireProgram(ct,at),mt.set(at,Ot),Y.uniforms=ct.uniforms;let bt=Y.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(bt.clippingPlanes=ft.uniform),b(x,ct),Y.needsLights=G(x),Y.lightsStateVersion=ht,Y.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.lightProbe.value=k.state.probe,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.directionalShadowMap.value=k.state.directionalShadowMap,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotShadowMap.value=k.state.spotShadowMap,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMap.value=k.state.pointShadowMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Ot,Y.uniformsList=null,Ot}function _(x){if(x.uniformsList===null){let C=x.currentProgram.getUniforms();x.uniformsList=$i.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function b(x,C){let B=Ct.get(x);B.outputColorSpace=C.outputColorSpace,B.batching=C.batching,B.batchingColor=C.batchingColor,B.instancing=C.instancing,B.instancingColor=C.instancingColor,B.instancingMorph=C.instancingMorph,B.skinning=C.skinning,B.morphTargets=C.morphTargets,B.morphNormals=C.morphNormals,B.morphColors=C.morphColors,B.morphTargetsCount=C.morphTargetsCount,B.numClippingPlanes=C.numClippingPlanes,B.numIntersection=C.numClipIntersection,B.vertexAlphas=C.vertexAlphas,B.vertexTangents=C.vertexTangents,B.toneMapping=C.toneMapping}function I(x,C,B,Y,k){C.isScene!==!0&&(C=ne),L.resetTextureUnits();let it=C.fog,ht=Y.isMeshStandardMaterial?C.environment:null,ct=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:os,at=(Y.isMeshStandardMaterial?Z:w).get(Y.envMap||ht),mt=Y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),bt=!!B.morphAttributes.position,$t=!!B.morphAttributes.normal,Bt=!!B.morphAttributes.color,Jt=Jn;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Jt=T.toneMapping);let ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=ve!==void 0?ve.length:0,Dt=Ct.get(Y),Ce=m.state.lights;if(ut===!0&&(Ut===!0||x!==S)){let tn=x===S&&Y.id===A;ft.setState(Y,x,tn)}let se=!1;Y.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ce.state.version||Dt.outputColorSpace!==ct||k.isBatchedMesh&&Dt.batching===!1||!k.isBatchedMesh&&Dt.batching===!0||k.isBatchedMesh&&Dt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Dt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Dt.instancing===!1||!k.isInstancedMesh&&Dt.instancing===!0||k.isSkinnedMesh&&Dt.skinning===!1||!k.isSkinnedMesh&&Dt.skinning===!0||k.isInstancedMesh&&Dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Dt.instancingMorph===!1&&k.morphTexture!==null||Dt.envMap!==at||Y.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ft.numPlanes||Dt.numIntersection!==ft.numIntersection)||Dt.vertexAlphas!==mt||Dt.vertexTangents!==Ot||Dt.morphTargets!==bt||Dt.morphNormals!==$t||Dt.morphColors!==Bt||Dt.toneMapping!==Jt||Dt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Dt.__version=Y.version);let an=Dt.currentProgram;se===!0&&(an=h(Y,C,k));let Ei=!1,qe=!1,us=!1,pe=an.getUniforms(),mn=Dt.uniforms;if(_t.useProgram(an.program)&&(Ei=!0,qe=!0,us=!0),Y.id!==A&&(A=Y.id,qe=!0),Ei||S!==x){_t.buffers.depth.getReversed()?(gt.copy(x.projectionMatrix),Lu(gt),Du(gt),pe.setValue(F,"projectionMatrix",gt)):pe.setValue(F,"projectionMatrix",x.projectionMatrix),pe.setValue(F,"viewMatrix",x.matrixWorldInverse);let Vn=pe.map.cameraPosition;Vn!==void 0&&Vn.setValue(F,qt.setFromMatrixPosition(x.matrixWorld)),Rt.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pe.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,qe=!0,us=!0)}if(k.isSkinnedMesh){pe.setOptional(F,k,"bindMatrix"),pe.setOptional(F,k,"bindMatrixInverse");let tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),pe.setValue(F,"boneTexture",tn.boneTexture,L))}k.isBatchedMesh&&(pe.setOptional(F,k,"batchingTexture"),pe.setValue(F,"batchingTexture",k._matricesTexture,L),pe.setOptional(F,k,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",k._indirectTexture,L),pe.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",k._colorsTexture,L));let fs=B.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Xt.update(k,B,an),(qe||Dt.receiveShadow!==k.receiveShadow)&&(Dt.receiveShadow=k.receiveShadow,pe.setValue(F,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(mn.envMap.value=at,mn.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&C.environment!==null&&(mn.envMapIntensity.value=C.environmentIntensity),qe&&(pe.setValue(F,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&D(mn,us),it&&Y.fog===!0&&yt.refreshFogUniforms(mn,it),yt.refreshMaterialUniforms(mn,Y,K,dt,m.state.transmissionRenderTarget[x.id]),$i.upload(F,_(Dt),mn,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&($i.upload(F,_(Dt),mn,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pe.setValue(F,"center",k.center),pe.setValue(F,"modelViewMatrix",k.modelViewMatrix),pe.setValue(F,"normalMatrix",k.normalMatrix),pe.setValue(F,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let tn=Y.uniformsGroups;for(let Vn=0,Hn=tn.length;Vn<Hn;Vn++){let Ul=tn[Vn];V.update(Ul,an),V.bind(Ul,an)}}return an}function D(x,C){x.ambientLightColor.needsUpdate=C,x.lightProbe.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function G(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(x,C,B){Ct.get(x.texture).__webglTexture=C,Ct.get(x.depthTexture).__webglTexture=B;let Y=Ct.get(x);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=B===void 0,Y.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,C){let B=Ct.get(x);B.__webglFramebuffer=C,B.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,B=0){U=x,N=C,y=B;let Y=!0,k=null,it=!1,ht=!1;if(x){let at=Ct.get(x);if(at.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(at.__webglFramebuffer===void 0)L.setupRenderTarget(x);else if(at.__hasExternalTextures)L.rebindTextures(x,Ct.get(x.texture).__webglTexture,Ct.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let bt=x.depthTexture;if(at.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(x.width!==bt.image.width||x.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(x)}}let mt=x.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ht=!0);let Ot=Ct.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ot[C])?k=Ot[C][B]:k=Ot[C],it=!0):x.samples>0&&L.useMultisampledRTT(x)===!1?k=Ct.get(x).__webglMultisampledFramebuffer:Array.isArray(Ot)?k=Ot[B]:k=Ot,O.copy(x.viewport),H.copy(x.scissor),q=x.scissorTest}else O.copy(It).multiplyScalar(K).floor(),H.copy(kt).multiplyScalar(K).floor(),q=re;if(_t.bindFramebuffer(F.FRAMEBUFFER,k)&&Y&&_t.drawBuffers(x,k),_t.viewport(O),_t.scissor(H),_t.setScissorTest(q),it){let at=Ct.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+C,at.__webglTexture,B)}else if(ht){let at=Ct.get(x.texture),mt=C||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,B||0,mt)}A=-1},this.readRenderTargetPixels=function(x,C,B,Y,k,it,ht){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ht!==void 0&&(ct=ct[ht]),ct){_t.bindFramebuffer(F.FRAMEBUFFER,ct);try{let at=x.texture,mt=at.format,Ot=at.type;if(!Rt.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-Y&&B>=0&&B<=x.height-k&&F.readPixels(C,B,Y,k,Zt.convert(mt),Zt.convert(Ot),it)}finally{let at=U!==null?Ct.get(U).__webglFramebuffer:null;_t.bindFramebuffer(F.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(x,C,B,Y,k,it,ht){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ht!==void 0&&(ct=ct[ht]),ct){let at=x.texture,mt=at.format,Ot=at.type;if(!Rt.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(C>=0&&C<=x.width-Y&&B>=0&&B<=x.height-k){_t.bindFramebuffer(F.FRAMEBUFFER,ct);let bt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,bt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(C,B,Y,k,Zt.convert(mt),Zt.convert(Ot),0);let $t=U!==null?Ct.get(U).__webglFramebuffer:null;_t.bindFramebuffer(F.FRAMEBUFFER,$t);let Bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pu(F,Bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,bt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(bt),F.deleteSync(Bt),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,C=null,B=0){x.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),C=arguments[0]||null,x=arguments[1]);let Y=Math.pow(2,-B),k=Math.floor(x.image.width*Y),it=Math.floor(x.image.height*Y),ht=C!==null?C.x:0,ct=C!==null?C.y:0;L.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,ht,ct,k,it),_t.unbindTexture()},this.copyTextureToTexture=function(x,C,B=null,Y=null,k=0){x.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,x=arguments[1],C=arguments[2],k=arguments[3]||0,B=null);let it,ht,ct,at,mt,Ot,bt,$t,Bt,Jt=x.isCompressedTexture?x.mipmaps[k]:x.image;B!==null?(it=B.max.x-B.min.x,ht=B.max.y-B.min.y,ct=B.isBox3?B.max.z-B.min.z:1,at=B.min.x,mt=B.min.y,Ot=B.isBox3?B.min.z:0):(it=Jt.width,ht=Jt.height,ct=Jt.depth||1,at=0,mt=0,Ot=0),Y!==null?(bt=Y.x,$t=Y.y,Bt=Y.z):(bt=0,$t=0,Bt=0);let ve=Zt.convert(C.format),ie=Zt.convert(C.type),Dt;C.isData3DTexture?(L.setTexture3D(C,0),Dt=F.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(L.setTexture2DArray(C,0),Dt=F.TEXTURE_2D_ARRAY):(L.setTexture2D(C,0),Dt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,C.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,C.unpackAlignment);let Ce=F.getParameter(F.UNPACK_ROW_LENGTH),se=F.getParameter(F.UNPACK_IMAGE_HEIGHT),an=F.getParameter(F.UNPACK_SKIP_PIXELS),Ei=F.getParameter(F.UNPACK_SKIP_ROWS),qe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Jt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Jt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,at),F.pixelStorei(F.UNPACK_SKIP_ROWS,mt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ot);let us=x.isDataArrayTexture||x.isData3DTexture,pe=C.isDataArrayTexture||C.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let mn=Ct.get(x),fs=Ct.get(C),tn=Ct.get(mn.__renderTarget),Vn=Ct.get(fs.__renderTarget);_t.bindFramebuffer(F.READ_FRAMEBUFFER,tn.__webglFramebuffer),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Hn=0;Hn<ct;Hn++)us&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(x).__webglTexture,k,Ot+Hn),x.isDepthTexture?(pe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(C).__webglTexture,k,Bt+Hn),F.blitFramebuffer(at,mt,it,ht,bt,$t,it,ht,F.DEPTH_BUFFER_BIT,F.NEAREST)):pe?F.copyTexSubImage3D(Dt,k,bt,$t,Bt+Hn,at,mt,it,ht):F.copyTexSubImage2D(Dt,k,bt,$t,Bt+Hn,at,mt,it,ht);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pe?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Dt,k,bt,$t,Bt,it,ht,ct,ve,ie,Jt.data):C.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,k,bt,$t,Bt,it,ht,ct,ve,Jt.data):F.texSubImage3D(Dt,k,bt,$t,Bt,it,ht,ct,ve,ie,Jt):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,bt,$t,it,ht,ve,ie,Jt.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,bt,$t,Jt.width,Jt.height,ve,Jt.data):F.texSubImage2D(F.TEXTURE_2D,k,bt,$t,it,ht,ve,ie,Jt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),F.pixelStorei(F.UNPACK_SKIP_PIXELS,an),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ei),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qe),k===0&&C.generateMipmaps&&F.generateMipmap(Dt),_t.unbindTexture()},this.copyTextureToTexture3D=function(x,C,B=null,Y=null,k=0){return x.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,Y=arguments[1]||null,x=arguments[2],C=arguments[3],k=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,C,B,Y,k)},this.initRenderTarget=function(x){Ct.get(x).__webglFramebuffer===void 0&&L.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?L.setTextureCube(x,0):x.isData3DTexture?L.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?L.setTexture2DArray(x,0):L.setTexture2D(x,0),_t.unbindTexture()},this.resetState=function(){N=0,y=0,U=null,_t.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},Fr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wa=class extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,l,u=$e,f=$e,d,p){super(null,o,a,l,u,f,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vi=new oe,Nc=new oe,ur=[],Fc=new Bn,C0=new oe,_s=new xe,xs=new fi,zr=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Fc.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Fc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),xs.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Nc.multiplyMatrices(n,Vi),_s.matrixWorld=Nc,_s.raycast(t,ur);for(let o=0,a=ur.length;o<a;o++){let l=ur[o];l.instanceId=r,l.object=this,e.push(l)}ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,xl,vn));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kr=class extends Xe{constructor(t,e,n,s,r,o,a,l,u){super(t,e,n,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,g=(o-f)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,l=new oe;for(let g=0;g<=t;g++){let M=g/t;s[g]=this.getTangentAt(M,new X)}r[0]=new X,o[0]=new X;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),p<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let M=Math.acos(Ie(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,M))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ie(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let M=1;M<=t;M++)r[M].applyMatrix4(l.makeRotationAxis(s[M],g*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ds=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,g=u-this.aY;l=p*f-g*d+this.aX,u=p*d+g*f+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends Ds{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,f,d){let p=(o-r)/u-(a-r)/(u+f)+(a-o)/f,g=(a-o)/f-(l-o)/(f+d)+(l-a)/d;p*=f,g*=f,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fr=new X,ko=new wl,Vo=new wl,Ho=new wl,qa=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,f;this.closed||a>0?u=s[(a-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),u=fr);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=fr),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(u.distanceToSquared(d),g),E=Math.pow(d.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(f),g);E<1e-4&&(E=1),M<1e-4&&(M=E),v<1e-4&&(v=E),ko.initNonuniformCatmullRom(u.x,d.x,p.x,f.x,M,E,v),Vo.initNonuniformCatmullRom(u.y,d.y,p.y,f.y,M,E,v),Ho.initNonuniformCatmullRom(u.z,d.z,p.z,f.z,M,E,v)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(u.x,d.x,p.x,f.x,this.tension),Vo.initCatmullRom(u.y,d.y,p.y,f.y,this.tension),Ho.initCatmullRom(u.z,d.z,p.z,f.z,this.tension));return n.set(ko.calc(l),Vo.calc(l),Ho.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function R0(i,t){let e=1-i;return e*e*t}function I0(i,t){return 2*(1-i)*i*t}function P0(i,t){return i*i*t}function Ts(i,t,e,n){return R0(i,t)+I0(i,e)+P0(i,n)}function L0(i,t){let e=1-i;return e*e*e*t}function D0(i,t){let e=1-i;return 3*e*e*i*t}function U0(i,t){return 3*(1-i)*i*i*t}function N0(i,t){return i*i*i*t}function ws(i,t,e,n,s){return L0(i,t)+D0(i,e)+U0(i,n)+N0(i,s)}var Vr=class extends sn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends sn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y),ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends sn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends sn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends sn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ts(t,s.x,r.x,o.x),Ts(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends sn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ts(t,s.x,r.x,o.x),Ts(t,s.y,r.y,o.y),Ts(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Oc(a,l.x,u.x,f.x,d.x),Oc(a,l.y,u.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:qa,CubicBezierCurve:Vr,CubicBezierCurve3:Ya,EllipseCurve:Ds,LineCurve:Hr,LineCurve3:Za,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:$a,SplineCurve:Wr}),Ka=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let f=l[u];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ja[s.type]().fromJSON(s))}return this}},Xr=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let u=new Ds(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qr=class i extends He{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],u=[],f=1/e,d=new X,p=new xt,g=new X,M=new X,E=new X,v=0,m=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:v=t[P+1].x-t[P].x,m=t[P+1].y-t[P].y,g.x=m*1,g.y=-v,g.z=m*0,E.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:l.push(E.x,E.y,E.z);break;default:v=t[P+1].x-t[P].x,m=t[P+1].y-t[P].y,g.x=m*1,g.y=-v,g.z=m*0,M.copy(g),g.x+=E.x,g.y+=E.y,g.z+=E.z,g.normalize(),l.push(g.x,g.y,g.z),E.copy(M)}for(let P=0;P<=e;P++){let R=n+P*f*s,T=Math.sin(R),z=Math.cos(R);for(let N=0;N<=t.length-1;N++){d.x=t[N].x*T,d.y=t[N].y,d.z=t[N].x*z,o.push(d.x,d.y,d.z),p.x=P/e,p.y=N/(t.length-1),a.push(p.x,p.y);let y=l[3*N+0]*T,U=l[3*N+1],A=l[3*N+0]*z;u.push(y,U,A)}}for(let P=0;P<e;P++)for(let R=0;R<t.length-1;R++){let T=R+P*t.length,z=T,N=T+t.length,y=T+t.length+1,U=T+1;r.push(z,N,U),r.push(y,U,N)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var zn=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],p=[],g=[],M=0,E=[],v=n/2,m=0;P(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(g,2));function P(){let T=new X,z=new X,N=0,y=(e-t)/n;for(let U=0;U<=r;U++){let A=[],S=U/r,O=S*(e-t)+t;for(let H=0;H<=s;H++){let q=H/s,J=q*l+a,tt=Math.sin(J),j=Math.cos(J);z.x=O*tt,z.y=-S*n+v,z.z=O*j,d.push(z.x,z.y,z.z),T.set(tt,y,j).normalize(),p.push(T.x,T.y,T.z),g.push(q,1-S),A.push(M++)}E.push(A)}for(let U=0;U<s;U++)for(let A=0;A<r;A++){let S=E[A][U],O=E[A+1][U],H=E[A+1][U+1],q=E[A][U+1];(t>0||A!==0)&&(f.push(S,O,q),N+=3),(e>0||A!==r-1)&&(f.push(O,H,q),N+=3)}u.addGroup(m,N,0),m+=N}function R(T){let z=M,N=new xt,y=new X,U=0,A=T===!0?t:e,S=T===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,v*S,0),p.push(0,S,0),g.push(.5,.5),M++;let O=M;for(let H=0;H<=s;H++){let J=H/s*l+a,tt=Math.cos(J),j=Math.sin(J);y.x=A*j,y.y=v*S,y.z=A*tt,d.push(y.x,y.y,y.z),p.push(0,S,0),N.x=tt*.5+.5,N.y=j*.5*S+.5,g.push(N.x,N.y),M++}for(let H=0;H<s;H++){let q=z+H,J=O+H;T===!0?f.push(J,J+1,q):f.push(J+1,J,q),U+=3}u.addGroup(m,U,T===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ja=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),u(n),f(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let R=new X,T=new X,z=new X;for(let N=0;N<e.length;N+=3)g(e[N+0],R),g(e[N+1],T),g(e[N+2],z),l(R,T,z,P)}function l(P,R,T,z){let N=z+1,y=[];for(let U=0;U<=N;U++){y[U]=[];let A=P.clone().lerp(T,U/N),S=R.clone().lerp(T,U/N),O=N-U;for(let H=0;H<=O;H++)H===0&&U===N?y[U][H]=A:y[U][H]=A.clone().lerp(S,H/O)}for(let U=0;U<N;U++)for(let A=0;A<2*(N-U)-1;A++){let S=Math.floor(A/2);A%2===0?(p(y[U][S+1]),p(y[U+1][S]),p(y[U][S])):(p(y[U][S+1]),p(y[U+1][S+1]),p(y[U+1][S]))}}function u(P){let R=new X;for(let T=0;T<r.length;T+=3)R.x=r[T+0],R.y=r[T+1],R.z=r[T+2],R.normalize().multiplyScalar(P),r[T+0]=R.x,r[T+1]=R.y,r[T+2]=R.z}function f(){let P=new X;for(let R=0;R<r.length;R+=3){P.x=r[R+0],P.y=r[R+1],P.z=r[R+2];let T=v(P)/2/Math.PI+.5,z=m(P)/Math.PI+.5;o.push(T,1-z)}M(),d()}function d(){for(let P=0;P<o.length;P+=6){let R=o[P+0],T=o[P+2],z=o[P+4],N=Math.max(R,T,z),y=Math.min(R,T,z);N>.9&&y<.1&&(R<.2&&(o[P+0]+=1),T<.2&&(o[P+2]+=1),z<.2&&(o[P+4]+=1))}}function p(P){r.push(P.x,P.y,P.z)}function g(P,R){let T=P*3;R.x=t[T+0],R.y=t[T+1],R.z=t[T+2]}function M(){let P=new X,R=new X,T=new X,z=new X,N=new xt,y=new xt,U=new xt;for(let A=0,S=0;A<r.length;A+=9,S+=6){P.set(r[A+0],r[A+1],r[A+2]),R.set(r[A+3],r[A+4],r[A+5]),T.set(r[A+6],r[A+7],r[A+8]),N.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),U.set(o[S+4],o[S+5]),z.copy(P).add(R).add(T).divideScalar(3);let O=v(z);E(N,S+0,P,O),E(y,S+2,R,O),E(U,S+4,T,O)}}function E(P,R,T,z){z<0&&P.x===1&&(o[R]=P.x-1),T.x===0&&T.z===0&&(o[R]=z/2/Math.PI+.5)}function v(P){return Math.atan2(P.z,-P.x)}function m(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Yr=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Us=class extends Xr{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xr().fromJSON(s))}return this}},F0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,f,d,p,g;if(n&&(r=V0(i,t,r,e)),i.length>80*e){a=u=i[0],l=f=i[1];for(let M=e;M<s;M+=e)d=i[M],p=i[M+1],d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p);g=Math.max(u-a,f-l),g=g!==0?32767/g:0}return Ns(r,o,e,a,l,g,0),o}};function uh(i,t,e,n,s){let r,o;if(s===j0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Bc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Bc(r,i[r],i[r+1],o);return o&&io(o,o.next)&&(Os(o),o=o.next),o}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(io(e,e.next)||_e(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,s,r,o){if(!i)return;!o&&r&&q0(i,n,s,r);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?B0(i,n,s,r):O0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Os(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=z0(pi(i),t,e),Ns(i,t,e,n,s,r,2)):o===2&&k0(i,t,e,n,s,r):Ns(pi(i),t,e,n,s,r,1);break}}}function O0(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,f=s<r?s<o?s:o:r<o?r:o,d=a<l?a<u?a:u:l<u?l:u,p=s>r?s>o?s:o:r>o?r:o,g=a>l?a>u?a:u:l>u?l:u,M=n.next;for(;M!==t;){if(M.x>=f&&M.x<=p&&M.y>=d&&M.y<=g&&Xi(s,a,r,l,o,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function B0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,f=s.y,d=r.y,p=o.y,g=a<l?a<u?a:u:l<u?l:u,M=f<d?f<p?f:p:d<p?d:p,E=a>l?a>u?a:u:l>u?l:u,v=f>d?f>p?f:p:d>p?d:p,m=Qa(g,M,t,e,n),P=Qa(E,v,t,e,n),R=i.prevZ,T=i.nextZ;for(;R&&R.z>=m&&T&&T.z<=P;){if(R.x>=g&&R.x<=E&&R.y>=M&&R.y<=v&&R!==s&&R!==o&&Xi(a,f,l,d,u,p,R.x,R.y)&&_e(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=g&&T.x<=E&&T.y>=M&&T.y<=v&&T!==s&&T!==o&&Xi(a,f,l,d,u,p,T.x,T.y)&&_e(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=m;){if(R.x>=g&&R.x<=E&&R.y>=M&&R.y<=v&&R!==s&&R!==o&&Xi(a,f,l,d,u,p,R.x,R.y)&&_e(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=P;){if(T.x>=g&&T.x<=E&&T.y>=M&&T.y<=v&&T!==s&&T!==o&&Xi(a,f,l,d,u,p,T.x,T.y)&&_e(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function z0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!io(s,r)&&fh(s,n,n.next,r)&&Fs(s,r)&&Fs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Os(n),Os(n.next),n=i=r),n=n.next}while(n!==i);return pi(n)}function k0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$0(o,a)){let l=dh(o,a);o=pi(o,o.next),l=pi(l,l.next),Ns(o,t,e,n,s,r,0),Ns(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V0(i,t,e,n){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,u=uh(i,a,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Z0(u));for(s.sort(H0),r=0;r<s.length;r++)e=G0(s[r],e);return e}function H0(i,t){return i.x-t.x}function G0(i,t){let e=W0(i,t);if(!e)return t;let n=dh(e,i);return pi(n,n.next),pi(e,e.next)}function W0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,f=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xi(o<u?r:n,o,l,u,o<u?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Fs(e,i)&&(d<f||d===f&&(e.x>s.x||e.x===s.x&&X0(s,e)))&&(s=e,f=d)),e=e.next;while(e!==a);return s}function X0(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function q0(i,t,e,n){let s=i;do s.z===0&&(s.z=Qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(i){let t,e,n,s,r,o,a,l,u=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(o>1);return i}function Qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Z0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!J0(i,t)&&(Fs(i,t)&&Fs(t,i)&&K0(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||io(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function io(i,t){return i.x===t.x&&i.y===t.y}function fh(i,t,e,n){let s=pr(_e(i,t,e)),r=pr(_e(i,t,n)),o=pr(_e(e,n,i)),a=pr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&dr(i,e,t)||r===0&&dr(i,n,t)||o===0&&dr(e,i,n)||a===0&&dr(e,t,n))}function dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pr(i){return i>0?1:i<0?-1:0}function J0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function K0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dh(i,t){let e=new tl(i.i,i.x,i.y),n=new tl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bc(i,t,e,n){let s=new tl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zc(t),kc(n,t);let o=t.length;e.forEach(zc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kc(n,e[l]);let a=F0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zr=class i extends He{constructor(t=new Us([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:g-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:Q0,R,T=!1,z,N,y,U;m&&(R=m.getSpacedPoints(f),T=!0,p=!1,z=m.computeFrenetFrames(f,!1),N=new X,y=new X,U=new X),p||(v=0,g=0,M=0,E=0);let A=a.extractPoints(u),S=A.shape,O=A.holes;if(!Es.isClockWise(S)){S=S.reverse();for(let rt=0,pt=O.length;rt<pt;rt++){let F=O[rt];Es.isClockWise(F)&&(O[rt]=F.reverse())}}let q=Es.triangulateShape(S,O),J=S;for(let rt=0,pt=O.length;rt<pt;rt++){let F=O[rt];S=S.concat(F)}function tt(rt,pt,F){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(pt,F)}let j=S.length,dt=q.length;function K(rt,pt,F){let zt,et,Rt,_t=rt.x-pt.x,Ht=rt.y-pt.y,Ct=F.x-rt.x,L=F.y-rt.y,w=_t*_t+Ht*Ht,Z=_t*L-Ht*Ct;if(Math.abs(Z)>Number.EPSILON){let W=Math.sqrt(w),lt=Math.sqrt(Ct*Ct+L*L),nt=pt.x-Ht/W,Ft=pt.y+_t/W,yt=F.x-L/lt,Mt=F.y+Ct/lt,te=((yt-nt)*L-(Mt-Ft)*Ct)/(_t*L-Ht*Ct);zt=nt+_t*te-rt.x,et=Ft+Ht*te-rt.y;let ft=zt*zt+et*et;if(ft<=2)return new xt(zt,et);Rt=Math.sqrt(ft/2)}else{let W=!1;_t>Number.EPSILON?Ct>Number.EPSILON&&(W=!0):_t<-Number.EPSILON?Ct<-Number.EPSILON&&(W=!0):Math.sign(Ht)===Math.sign(L)&&(W=!0),W?(zt=-Ht,et=_t,Rt=Math.sqrt(w)):(zt=_t,et=Ht,Rt=Math.sqrt(w/2))}return new xt(zt/Rt,et/Rt)}let vt=[];for(let rt=0,pt=J.length,F=pt-1,zt=rt+1;rt<pt;rt++,F++,zt++)F===pt&&(F=0),zt===pt&&(zt=0),vt[rt]=K(J[rt],J[F],J[zt]);let wt=[],It,kt=vt.concat();for(let rt=0,pt=O.length;rt<pt;rt++){let F=O[rt];It=[];for(let zt=0,et=F.length,Rt=et-1,_t=zt+1;zt<et;zt++,Rt++,_t++)Rt===et&&(Rt=0),_t===et&&(_t=0),It[zt]=K(F[zt],F[Rt],F[_t]);wt.push(It),kt=kt.concat(It)}for(let rt=0;rt<v;rt++){let pt=rt/v,F=g*Math.cos(pt*Math.PI/2),zt=M*Math.sin(pt*Math.PI/2)+E;for(let et=0,Rt=J.length;et<Rt;et++){let _t=tt(J[et],vt[et],zt);gt(_t.x,_t.y,-F)}for(let et=0,Rt=O.length;et<Rt;et++){let _t=O[et];It=wt[et];for(let Ht=0,Ct=_t.length;Ht<Ct;Ht++){let L=tt(_t[Ht],It[Ht],zt);gt(L.x,L.y,-F)}}}let re=M+E;for(let rt=0;rt<j;rt++){let pt=p?tt(S[rt],kt[rt],re):S[rt];T?(y.copy(z.normals[0]).multiplyScalar(pt.x),N.copy(z.binormals[0]).multiplyScalar(pt.y),U.copy(R[0]).add(y).add(N),gt(U.x,U.y,U.z)):gt(pt.x,pt.y,0)}for(let rt=1;rt<=f;rt++)for(let pt=0;pt<j;pt++){let F=p?tt(S[pt],kt[pt],re):S[pt];T?(y.copy(z.normals[rt]).multiplyScalar(F.x),N.copy(z.binormals[rt]).multiplyScalar(F.y),U.copy(R[rt]).add(y).add(N),gt(U.x,U.y,U.z)):gt(F.x,F.y,d/f*rt)}for(let rt=v-1;rt>=0;rt--){let pt=rt/v,F=g*Math.cos(pt*Math.PI/2),zt=M*Math.sin(pt*Math.PI/2)+E;for(let et=0,Rt=J.length;et<Rt;et++){let _t=tt(J[et],vt[et],zt);gt(_t.x,_t.y,d+F)}for(let et=0,Rt=O.length;et<Rt;et++){let _t=O[et];It=wt[et];for(let Ht=0,Ct=_t.length;Ht<Ct;Ht++){let L=tt(_t[Ht],It[Ht],zt);T?gt(L.x,L.y+R[f-1].y,R[f-1].x+F):gt(L.x,L.y,d+F)}}}st(),ut();function st(){let rt=s.length/3;if(p){let pt=0,F=j*pt;for(let zt=0;zt<dt;zt++){let et=q[zt];Vt(et[2]+F,et[1]+F,et[0]+F)}pt=f+v*2,F=j*pt;for(let zt=0;zt<dt;zt++){let et=q[zt];Vt(et[0]+F,et[1]+F,et[2]+F)}}else{for(let pt=0;pt<dt;pt++){let F=q[pt];Vt(F[2],F[1],F[0])}for(let pt=0;pt<dt;pt++){let F=q[pt];Vt(F[0]+j*f,F[1]+j*f,F[2]+j*f)}}n.addGroup(rt,s.length/3-rt,0)}function ut(){let rt=s.length/3,pt=0;Ut(J,pt),pt+=J.length;for(let F=0,zt=O.length;F<zt;F++){let et=O[F];Ut(et,pt),pt+=et.length}n.addGroup(rt,s.length/3-rt,1)}function Ut(rt,pt){let F=rt.length;for(;--F>=0;){let zt=F,et=F-1;et<0&&(et=rt.length-1);for(let Rt=0,_t=f+v*2;Rt<_t;Rt++){let Ht=j*Rt,Ct=j*(Rt+1),L=pt+zt+Ht,w=pt+et+Ht,Z=pt+et+Ct,W=pt+zt+Ct;qt(L,w,Z,W)}}}function gt(rt,pt,F){l.push(rt),l.push(pt),l.push(F)}function Vt(rt,pt,F){Wt(rt),Wt(pt),Wt(F);let zt=s.length/3,et=P.generateTopUV(n,s,zt-3,zt-2,zt-1);ne(et[0]),ne(et[1]),ne(et[2])}function qt(rt,pt,F,zt){Wt(rt),Wt(pt),Wt(zt),Wt(pt),Wt(F),Wt(zt);let et=s.length/3,Rt=P.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ne(Rt[0]),ne(Rt[1]),ne(Rt[3]),ne(Rt[1]),ne(Rt[2]),ne(Rt[3])}function Wt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ne(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ja[s.type]().fromJSON(s)),new i(n,t.options)}},Q0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[s*3],f=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(u,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],f=t[n*3+1],d=t[n*3+2],p=t[s*3],g=t[s*3+1],M=t[s*3+2],E=t[r*3],v=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-u)?[new xt(o,1-l),new xt(u,1-d),new xt(p,1-M),new xt(E,1-m)]:[new xt(a,1-l),new xt(f,1-d),new xt(g,1-M),new xt(v,1-m)]}};function tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,f=[],d=new X,p=new X,g=[],M=[],E=[],v=[];for(let m=0;m<=n;m++){let P=[],R=m/n,T=0;m===0&&o===0?T=.5/e:m===n&&l===Math.PI&&(T=-.5/e);for(let z=0;z<=e;z++){let N=z/e;d.x=-t*Math.cos(s+N*r)*Math.sin(o+R*a),d.y=t*Math.cos(o+R*a),d.z=t*Math.sin(s+N*r)*Math.sin(o+R*a),M.push(d.x,d.y,d.z),p.copy(d).normalize(),E.push(p.x,p.y,p.z),v.push(N+T,1-R),P.push(u++)}f.push(P)}for(let m=0;m<n;m++)for(let P=0;P<e;P++){let R=f[m][P+1],T=f[m][P],z=f[m+1][P],N=f[m+1][P+1];(m!==0||o>0)&&g.push(R,T,N),(m!==n-1||l<Math.PI)&&g.push(T,z,N)}this.setIndex(g),this.setAttribute("position",new ue(M,3)),this.setAttribute("normal",new ue(E,3)),this.setAttribute("uv",new ue(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],u=[],f=new X,d=new X,p=new X;for(let g=0;g<=n;g++)for(let M=0;M<=s;M++){let E=M/s*r,v=g/n*Math.PI*2;d.x=(t+e*Math.cos(v))*Math.cos(E),d.y=(t+e*Math.cos(v))*Math.sin(E),d.z=e*Math.sin(v),a.push(d.x,d.y,d.z),f.x=t*Math.cos(E),f.y=t*Math.sin(E),p.subVectors(d,f).normalize(),l.push(p.x,p.y,p.z),u.push(M/s),u.push(g/n)}for(let g=1;g<=n;g++)for(let M=1;M<=s;M++){let E=(s+1)*g+M-1,v=(s+1)*(g-1)+M-1,m=(s+1)*(g-1)+M,P=(s+1)*g+M;o.push(E,v,P),o.push(v,m,P)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ss=class extends Qn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:r=t,a=2*e-n;break;case kl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:o=t,l=2*n-e;break;case kl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,f=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,M=(n-e)/(s-e),E=M*M,v=E*M,m=-p*v+2*p*E-p*M,P=(1+p)*v+(-1.5-2*p)*E+(-.5+p)*M+1,R=(-1-g)*v+(1.5+g)*E+.5*M,T=g*v-g*E;for(let z=0;z!==a;++z)r[z]=m*o[f+z]+P*o[u+z]+R*o[l+z]+T*o[d+z];return r}},nl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,f=(n-e)/(s-e),d=1-f;for(let p=0;p!==a;++p)r[p]=o[u+p]*d+o[l+p]*f;return r}},il=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&eg(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],f=t[a+1];if(u!==f&&(a!==1||u!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,g=d+n;for(let M=0;M!==n;++M){let E=e[d+M];if(E!==e[p+M]||E!==e[g+M]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ca;var mi=class extends pn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Sr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends pn{};sl.prototype.ValueTypeName="color";var rl=class extends pn{};rl.prototype.ValueTypeName="number";var ol=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),u=t*a;for(let f=u+a;u!==f;u+=4)Pe.slerpFlat(r,0,o,u-a,o,u,l);return r}},$r=class extends pn{InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends pn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Sr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends pn{};al.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,p=u.length;d<p;d+=2){let g=u[d],M=u[d+1];if(g.global&&(g.lastIndex=0),g.test(f))return M}return null}}},ng=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kr=class extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Go=new oe,Vc=new X,Hc=new X,hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ul=class extends hl{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var El="\\[\\]\\.:\\/",ig=new RegExp("["+El+"]","g"),Al="[^"+El+"]",sg="[^"+El.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Al),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),cg=new RegExp("^"+rg+og+ag+lg+"$"),hg=["material","materials","bones","map"],fl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=fl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function mh(i){let t=273,e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,n=Math.PI,s=(...c)=>new X(...c),r=n*2,o=[],a=new Map,l={},u=new di,f=new zn(1,1,1,12),d=new Yr(1,0);function p(c,h=512){let _=document.createElement("canvas");_.width=_.height=h,c(_.getContext("2d"),h);let b=new kr(_);return b.colorSpace=Ge,b.wrapS=b.wrapT=As,b.anisotropy=8,b}function g(c,h,_,b,I,D=18){let G=p((C,B)=>{C.fillStyle="#998b80",C.fillRect(0,0,B,B);let Y=B/b,k=B/I;for(let ct=0;ct<I;ct++)for(let at=-1;at<b;at++){let mt=(e()-.5)*D;C.fillStyle="rgb("+_.map(bt=>bt+mt).join(",")+")";let Ot=Y*(at+(c=="brick"?ct%2/2:0));C.fillRect(Ot,ct*k,Y-1.3,k-1.3),C.fillStyle="#ffffff20",C.fillRect(Ot,ct*k,Y-1,1)}if(c=="tile"){C.fillStyle="#8e7064",C.fillRect(0,0,B,B);for(let ct=-1;ct<16;ct++)for(let at=-1;at<16;at++){let mt=ct*32,Ot=at*32,bt=(ct+at+4)%4;if(bt==0||bt==2){let $t=bt==0?64:32,Bt=bt==0?32:64,Jt=e()*26-13;C.fillStyle="rgb("+[179+Jt,137+Jt,121+Jt].join(",")+")",C.fillRect(mt+1,Ot+1,$t-2,Bt-2),C.fillStyle="#fff4",C.fillRect(mt+1,Ot+1,$t-2,1)}}}b==1&&(C.fillStyle="rgb("+_.join(",")+")",C.fillRect(0,0,B,B));let it=t;for(let ct of[8,32,128]){let at=document.createElement("canvas");at.width=at.height=ct;let mt=at.getContext("2d");for(let Ot=0;Ot<ct;Ot++)for(let bt=0;bt<ct;bt++)mt.fillStyle=e()<.5?"#554127":"#fffde5",mt.globalAlpha=e(),mt.fillRect(bt,Ot,1,1);C.globalAlpha=c==="grass"?.205:c==="brick"||c==="road"?.116:.074,C.drawImage(at,0,0,B,B),C.globalAlpha=1}if(c==="oak")for(let ct=0;ct<1300;ct++){let at=e()*B,mt=e()*B;C.strokeStyle=e()<.56?"#fff6d73a":"#48250539",C.lineWidth=.25+e(),C.beginPath(),C.moveTo(at,mt),C.quadraticCurveTo(at+88,mt+e()*5-2.5,at+207,mt),C.stroke()}if(c==="grass"){let ct=["#26381e71","#32472280","#baca66bb","#e0ce7f99","#6e8d3ebb","#57762acc"];for(let at=0;at<55e3;at++){let mt=B*e(),Ot=B*e(),bt=r*e(),$t=2+e()*7;C.strokeStyle=ct[Math.floor(e()*6)],C.lineWidth=.5+1.25*e(),C.beginPath(),C.moveTo(mt,Ot),C.lineTo(mt+Math.sin(bt)*$t,Ot+Math.cos(bt)*$t),C.stroke()}}else{for(let ct=0;ct<11500;ct++)C.fillStyle=e()<.6?"#28190c3d":"#fff8ee60",C.fillRect(e()*B,e()*B,.28+1.26*e(),.45+1.24*e());if(c==="brick"||c==="tile")for(let ct=0;ct<3600;ct++)C.fillStyle=e()<.5?"#271b1755":"#fff9e64a",C.fillRect(e()*B,(c==="brick"?k*Math.floor(e()*I):32*Math.floor(e()*16))-e()*2,1+e()*6,.26+e())}t=it;let ht=C.getImageData(0,0,B,B);for(let ct=0;ct<ht.data.length;ct+=4){let at=(e()-.5)*(c=="grass"||c=="road"?48:29);for(let mt=0;mt<3;mt++)ht.data[ct+mt]+=at}C.putImageData(ht,0,0)}),x=new ss({map:G,bumpMap:G,bumpScale:c=="brick"?.026:c=="grass"?.042:.012,shininess:9,specular:657929});x.customProgramCacheKey=()=>c,x.onBeforeCompile=C=>{C.vertexShader=`varying vec3 surfaceP;
`+C.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 surfaceP=(instanceMatrix*vec4(position,1.)).xyz;
 vMapUv=uv*(abs(normal.y)>.5?sz.xz:abs(normal.x)>.5?sz.zy:sz.xy)/${h.toFixed(3)};
 if(abs(normal.y)<.5)vMapUv.y=surfaceP.y/${h.toFixed(3)};
 vBumpMapUv=vMapUv;
 `),C.fragmentShader=`varying vec3 surfaceP;
`+C.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 pp=surfaceP;
 float mottling=sin(pp.x*.61+pp.z*.29+pp.y*.9)*sin(pp.z*.47+pp.x*.14+pp.y*1.3);
 diffuseColor.rgb *= (.964+.036*mottling);
 ${c==="grass"?`
 float belt=smoothstep(-.18,.18,sin(pp.x*.93+.11*sin(pp.z*.9)));
 float mott=sin(.34*pp.z+.21*pp.x+sin(pp.x*.2))*cos(.21*pp.x-.17*pp.z)+.54*mottling;
 diffuseColor.rgb*=vec3(.98+.16*mott,1.+.098*mott,1.-.12*mott)*(.934+.109*belt);
 `:""}
 {
  diffuseColor.rgb*=.87+.13*smoothstep(0.,1.25,pp.y+.14);
 }
 `)},l[c]=x}g("brick",2.4,[171,100,77],10,30,36),g("lime",4.8,[230,227,216],3,6,10),g("base",3,[195,196,192],2,6,13),g("tile",2.4,[184,145,130],10,10,18),g("slab",4,[193,186,174],5,5),g("grass",5,[119,151,67],1,1,0),g("road",4,[105,108,108],1,1,0),g("oak",2.4,[186,135,86],1,8,21),g("felt",2.2,[57,75,78],4,4,9),g("pearl",3.6,[216,206,188],4,4,9),l.glass=new ss({shininess:65,specular:7837097,reflectivity:.245,combine:pl,map:p((c,h)=>{let _=c.createLinearGradient(0,0,0,h);["#38576e","#526a77","#223341","#303f49"].forEach((b,I)=>_.addColorStop(I/3,b)),c.fillStyle=_,c.fillRect(0,0,h,h);for(let b=0;b<12;b++)c.fillStyle="#d5f6ff0b",c.fillRect(e()*h,0,e()*35,h);for(let b=0;b<64;b++)c.fillStyle="#d4e6ed19",c.fillRect(0,8*b,h,1.8)})}),i.userData.reflections=c=>{let h=new Ps(innerWidth>760?512:256,{generateMipmaps:!0,minFilter:Dn}),_=new Is(.8,1300,h);_.position.set(-65,10,62),_.update(c,i),l.glass.envMap=h.texture,l.glass.needsUpdate=!0},l.flat=new dn,l.bulb=new ti({color:16775130});let M=[],E=p((c,h)=>{let _=c.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);for(let[b,I]of[[0,.83],[.3,.48],[.65,.15],[1,0]])_.addColorStop(b,"rgba(255,192,94,"+I+")");c.fillStyle=_,c.fillRect(0,0,h,h)},128),v=new ti({map:E,transparent:!0,blending:Mr,depthWrite:!1,opacity:0}),m=new fn(2,2);function P(c,h,_,b){let I=new xe(m,v);I.scale.set(_,_,1),I.position.set(c,b,h),I.rotation.x=-Math.PI/2,I.visible=!1,i.add(I),M.push(I)}let R={value:0};l.glass.onBeforeCompile=c=>{c.uniforms.duskPower=R,c.vertexShader=`varying vec3 bayP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 bayP=(instanceMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 bayP;uniform float duskPower;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 grid=vec2((bayP.x+bayP.z)/2.67,bayP.y/3.92);
 vec2 room=floor(grid);float rnd=fract(sin(dot(room,vec2(56.23,14.17)))*954.357);
 float shade=.55+.45*smoothstep(.0,.62,fract(grid.y));
 vec3 lamp=mix(vec3(.96,.41,.13),vec3(.97,.81,.54),rnd);
 float lit=step(.41,rnd)*shade;
 outgoingLight+=duskPower*lamp*(.055+lit*.76);
 #include <opaque_fragment>
 `)},i.userData.night=c=>{R.value=c,l.glass.reflectivity=.245*(1-c*.93),l.bulb.color.setRGB(1,.91-.18*c,.78-.48*c),v.opacity=c*.79,M.forEach(h=>{h.visible=c>0})};let T=new oe;function z(c,h,_,b){let I=T;T=I.clone().multiply(new oe().makeRotationY(_).setPosition(c,0,h)),b(),T=I}function N(c,h,_,b,I,D,G,x,C){let B=l[x]?x:"flat",Y=c.id+B;a.has(Y)||a.set(Y,{g:c,mat:l[B],rows:[]}),a.get(Y).rows.push([T.clone().multiply(new oe().compose(s(h,_,b),C||new Pe,s(I,D,G))),new Kt(B=="flat"?x:16777215)])}function y(c,h,_,b,I,D,G){N(u,c,h,_,b,I,D,G)}function U(c,h,_,b,I,D){N(f,c,h,_,b,I,b,D)}function A(c,h,_,b){c=s(...c),h=s(...h);let I=c.clone().lerp(h,.5),D=new Pe().setFromUnitVectors(s(0,1,0),h.clone().sub(c).normalize());N(u,I.x,I.y,I.z,_,c.distanceTo(h)+.012,_,b,D)}function S(c,h,_,b){let I=s(c-_/2,0,h-b/2).applyMatrix4(T),D=s(c+_/2,0,h+b/2).applyMatrix4(T);o.push([Math.min(I.x,D.x)-.39,Math.min(I.z,D.z)-.39,Math.max(I.x,D.x)+.39,Math.max(I.z,D.z)+.39])}function O(c,h,_,b,I,D){y(c,I/2,h,_,I,b,D),S(c,h,_,b)}let H=4344656,q=11712953,J=2372410,tt=15590094,j=5460817,dt="oak";function K(c,h,_,b,I,D=2,G=2){y(c,h,_,b,I,.12,"glass");for(let x=0;x<=D;x++)y(c-b/2+x*b/D,h,_+.085,.072,I+.07,.095,J);for(let x=0;x<=G;x++)y(c,h-I/2+I*x/G,_+.08,b,.075,.09,H);y(c,h-I/2,_+.14,b+.13,.09,.29,q)}function vt(c,h,_,b){K(c,h+1.65,_,b*1.9,3.3,b*2,1),y(c,h+2.55,_+.13,b*1.9,.12,.12,q);for(let I=0;I<b;I++)for(let D of[-1,1]){let G=c+(I-(b-1)/2)*1.9+D*.13;y(G,h+1.25,_+.24,.037,.81,.04,q);for(let x of[.95,1.55])y(G,h+x,_+.17,.04,.04,.18,q)}}function wt(c,h,_,b,I){y(c,I,h,_+.28,.35,b+.28,"base"),y(c,I+.19,h,_-.4,.07,b-.4,9405824);for(let D of[-1,1])y(c,I+.39,h+D*b/2,_+.18,.44,.23,tt),y(c+D*_/2,I+.39,h,.23,.44,b,tt);for(let D=0;D<_/9;D++){let G=c-_*.38+D*3;y(G,I+.81,h,1.85,1.2,1.65,q),U(G,I+1.42,h,.6,.06,H);for(let x=-2;x<=2;x++)y(G,I+.77+x*.14,h+.83,1.55,.063,.05,j)}}function It(c,h,_,b,I,D){let G=new xe(new fn(b,I),new ti({map:p(D),transparent:!0,alphaTest:.05}));G.position.set(c,h,_),G.applyMatrix4(T),i.add(G)}let kt=12351284,re=2237997,st=(c,h)=>{c.fillStyle="#fffef3",c.fillRect(0,0,h,h),c.translate(256,256),c.fillStyle=c.strokeStyle="#22272e",c.lineWidth=4;for(let _ of[231,225,161,153])c.beginPath(),c.arc(0,0,_,0,r),c.stroke();c.font="900 69px Arial",c.textAlign="center",c.textBaseline="middle";for(let _=0;_<4;_++)c.fillText([12,3,6,9][_],189*Math.sin(_*n/2),-189*Math.cos(_*n/2)+3)};function ut(c,h,_,b,I,D=0,G=0,x=0){let C=new xe(c,new ss({color:I,shininess:35}));return C.position.set(h,_,b),C.rotation.set(D,G,x),C.applyMatrix4(T),C.castShadow=!0,C.receiveShadow=!0,i.add(C),C}let Ut=[];function gt(c,h,_,b,I){let D=new Us;D.moveTo(-b*.55,-.27),D.lineTo(-b,.42),D.lineTo(0,_),D.lineTo(b,.42),D.lineTo(b*.55,-.27),D.closePath();let G=ut(new Zr(D,{depth:.032,bevelThickness:.009,bevelSize:.009,bevelSegments:2}),0,c,h,re);Ut.push({obj:G,start:G.quaternion.clone(),rate:I})}i.userData.setHands=()=>{let c=new Date,h=60*c.getHours()+c.getMinutes();for(let _ of Ut)_.obj.quaternion.copy(_.start).multiply(new Pe().setFromAxisAngle(s(0,0,1),-r*h/_.rate))},O(0,0,7.22,7.22,3.57,"base"),y(0,19.29,0,6.08,31.5,6.08,3220262),y(0,35.07,0,6.99,.32,6.99,6308409),y(0,38.93,0,6.98,.22,6.98,3482915),y(0,42.05,0,7.1,6.14,7.1,"brick");for(let[c,h,_,b]of[[.16,7.45,.34,9078139],[3.56,7.29,.1,12103584],[45.17,7.24,.12,H],[45.32,7.46,.2,"base"],[45.46,7.53,.07,q],[45.55,7.04,.14,7960432]])y(0,c,0,h,_,h,b);U(0,38.1,0,.119,1.6,j);let Vt=[[.07,37.76],[.33,37.72],[.49,37.51],[.6,36.55],[.8,36.18],[.91,36.1],[.91,36.03],[.81,36.04],[.59,36.28],[.41,37.29],[.03,37.53]];ut(new qr(Vt.map(c=>new xt(...c)),48),0,0,0,11893552);for(let[c,h]of[[36.2,.79],[36.36,.718],[36.86,.6],[37.41,.55]])U(0,c,0,h,.052,kt);U(0,36.1,0,.075,1.22,j),U(0,35.65,0,.183,.29,kt);let qt=(c,h)=>{c.translate(256,256),c.fillStyle="#0d408e",c.strokeStyle="#edece7",c.lineWidth=6;for(let _ of[247,177])c.beginPath(),c.arc(0,0,_,0,r),c.fill(),c.stroke();c.fillStyle="#eef5fa";for(let _=0;_<6;_++)c.rotate(n/3),c.beginPath(),c.moveTo(-27,-55),c.bezierCurveTo(-101,-100,-23,-141,0,-165),c.bezierCurveTo(19,-112,94,-75,24,-55),c.fill();c.lineWidth=5;for(let _=0;_<3;_++)c.rotate(n/3),c.beginPath(),c.ellipse(0,0,91,33,0,0,r),c.stroke();c.rotate(n),c.font="bold 35px KaiTi,serif",c.textAlign="center";for(let[_,b]of[..."\u4E2D\u56FD\u79D1\u5B66\u9662\u5927\u5B66"].entries())c.save(),c.rotate((_-3)*.34),c.fillText(b,0,-196),c.restore();c.font="bold 23px Arial",c.fillText("U C A S",0,219)},Wt=[..."\u4E2D\u56FD\u79D1\u5B66\u9662\u5927\u5B66"].map(c=>p((h,_)=>{h.fillStyle="#fff",h.font="bold 435px KaiTi, STKaiti, serif",h.textAlign="center",h.textBaseline="middle",h.fillText(c,_/2,_/2+18)}));for(let c=0;c<4;c++)z(0,0,c*n/2,()=>{y(2.59,21.29,2.59,1.92,35.48,1.92,"brick");for(let h=0;h<7;h++){let _=5.82+h*3.78;for(let b=0;b<=5;b++)y(-1.575+b*.63,_,3.348,.261,3.8,.404,"brick");for(let b=0;b<=7;b++)y(0,_-1.59+b*.454,3.343,3.3,.193,.39,"brick");y(0,_+1.858,3.351,3.31,.36,.398,"brick");for(let b of[-.17,0,.17])y(0,_+1.81+b,3.555,7.104,.055,.045,9457979)}if(y(0,3.78,3.34,3.36,.47,.42,"brick"),y(0,32.63,3.34,3.42,4.84,.42,"brick"),c!=3){ut(new zn(1.63,1.63,.127,64),0,32.66,3.62,1393529,n/2),It(0,32.66,3.7,3.31,3.31,qt);for(let h=0;h<7;h++){let _=28.27-h*3.03;for(let b=0;b<=5;b++){let I=new xe(new fn(2.78,2.78),new dn({map:Wt[h],color:b==5?932228:1319740,alphaTest:.39}));I.position.set(0,_,3.578+b*.023),I.applyMatrix4(T),I.castShadow=!0,i.add(I)}}}for(let h of[-1,1]){y(h*1.53,37.02,3.29,.23,3.94,.34,kt),y(h*1.029,37.02,3.29,.155,3.94,.34,kt);for(let _=0;_<8;_++)y(h*1.28,35.25+_*.49,3.28,.65,.146,.31,kt)}for(let h=0;h<3;h++)y(0,35.26+h*.42,3.3,3.2,.14,.32,kt);for(let h=-2;h<=2;h++)y(.45*h,35.7,3.29,.13,1,.29,kt);for(let h=0;h<18;h++){let _=h*n/18,b=_+n/18;A([.96*Math.cos(_),37.69+.96*Math.sin(_),3.345],[.96*Math.cos(b),37.69+.96*Math.sin(b),3.345],.172,kt)}y(0,38.865,3.29,3.32,.24,.38,kt),y(0,35.12,3.42,3.45,.135,.45,8802607);for(let h=0;h<6;h++)y(0,35.34+.11*h,3.05,3.36,.04,.07,H);y(0,42,3.58,4.49,4.49,.18,6047810),It(0,42,3.68,4.31,4.31,st);for(let h of[-1,1])y(h*2.18,42,3.675,.066,4.43,.09,12168603),y(0,42+2.18*h,3.675,4.42,.066,.09,12168603);for(let h=0;h<60;h++){if(h%15==0)continue;let _=r*h/60;h%5==0?ut(new zn(.097,.097,.065,16),Math.sin(_)*1.604,42+Math.cos(_)*1.604,3.715,re,n/2):A([1.79*Math.sin(_),42+1.79*Math.cos(_),3.706],[1.858*Math.sin(_),42+1.858*Math.cos(_),3.706],.024,re)}gt(42,3.759,1.07,.117,720),gt(42,3.847,1.513,.079,60),ut(new zn(.151,.151,.254,32),0,42,3.829,re,n/2),ut(new zn(.058,.058,.028,24),0,42,3.968,kt,n/2)});i.userData.setHands();function ne(c,h,_,b,I){z(c,h,_,()=>{if(c===-69){y(0,12.61,-9,b,15.18,16,"brick");for(let G of[-1,1])O(G*39,-9,52,16,5.1,"brick"),y(G*33.75,1.65,-.74,62.5,3.3,.62,"base"),S(G*33.75,-.34,62.5,1.37);Fe(0,.78,-.23,5)}else O(0,-9,b,16,20.2,"brick"),y(0,1.65,-.74,b,3.3,.62,"base"),S(0,.12,b,.17),vt(0,.78,-.23,5);wt(0,-9,b,18,20.3),y(0,19.6,-.38,b,1.2,1.5,"brick");let D=b/I;for(let G=0;G<I;G++){let x=-b/2+(G+.5)*D;if(G<8||G>=I-8){for(let C=0;C<4;C++){let B=5.4+C*3.88;K(x,B,-.84,1.74,2.59,2,1),y(x,B+.51,-.73,1.73,.06,.08,q),y(x,B-1.96,-.5,D,1.2,1,"brick")}for(let C of[-1,1])y(x+C*(D+1.89)/4,11.15,-.56,(D-1.89)/2,15.7,1.13,"brick");S(x,0,D,.06)}else K(x,11.16,-.89,D,15.93,3,8),Math.abs(x)>5&&(y(x,10.86,-.08,.99,16.3,2.25,"brick"),y(x,1.65,-.08,1.07,3.32,2.28,"base"),S(x,0,1.07,2.15))}y(0,4.45,1.29,10.3,.29,4.4,H),y(0,4.61,1.22,10.36,.06,4.61,q);for(let G of[-4.7,4.7])A([G,4.68,3.39],[G,6.68,-.46],.065,q);for(let G=0;G<5;G++)y(0,.078*(5-G),.51+G*.41,10+G*.5,.156*(5-G),1.7,"base")})}ne(-69,8,0,130,35),ne(-94,146,n,61,21),ne(-22,150,n,66,23);function rt(c,h,_,b,I){O(c,h,_,b,I,"brick"),y(c,1.55,h,_+.22,3.1,b+.23,"base"),wt(c,h,_,b,I);for(let D=0;D<4;D++)z(c,h,D*n/2,()=>{let G=D%2?b:_,x=D%2?_:b;for(let C=-G/2+2.3;C<G/2-1;C+=3.8){for(let B=5.45;B<I-1;B+=3.84)K(C,B,x/2+.02,1.54,2.35,1,2);y(C-1.1,(I+3)/2,x/2+.08,.4,I-3,.42,"brick")}})}rt(-46,-35,20,36,19.6),rt(-104,-35,14,36,19.6),rt(-108,-61,47,16,19.6),rt(-25,181,40,22,31),z(-130,78,n/2,()=>{for(let c of[-1,1]){O(c*34,-37,24,74,21,"lime"),wt(c*34,-37,24,74,21),O(c*17,-10,10,16,21,"lime"),y(c*17,10.6,-1.92,10,20.6,.2,"glass"),K(c*17,12.4,-1.74,10,15.6,7,8),y(c*17,4.41,-.8,10,.66,2,"base"),O(c*13.75,-.92,3.5,2,21,c<0?"lime":"base"),c>0&&K(13.75,10.9,.12,2.2,19.72,2,10),K(c*(c<0?26:37),12.24,.07,c<0?6:2.6,15.9,c<0?5:2,8),K(c*40.75,10.5,.04,.6,19.8,1,39),c<0&&vt(-26,.1,.1,3);for(let h=0;h<16;h++){let _=-2.55-4.55*h;z(c*46,_,c*n/2,()=>{K(0,11,.03,2.61,18.7,2,8),y(1.8,10.5,.2,.47,21,.56,"lime")}),h>3&&h<12&&z(c*22,_,-c*n/2,()=>K(0,11,.08,3.7,17,3,8))}y(c*17,21.05,-10,10,.56,20,"lime"),S(c*17,-.52,10,1)}O(0,-63,44,22,20.9,"lime"),wt(0,-63,44,22,21),K(0,12,-51.92,42,15,29,8),y(0,20.9,-8.97,92.25,1.35,18.6,"lime"),y(0,20.13,-9,24,.19,18,"base");for(let c=0;c<=24;c++)y(c-12,20,-9,.045,.08,18,9602679);y(0,2.32,-9,24,4.64,18,"base"),K(0,11.33,-12.2,24,6.8,16,4);for(let c of[-1,1])K(8.84*c,6.29,-12.2,6.32,3.3,4,2),S(8.84*c,-12.08,6.32,.44),Fe(2.88*c,4.64,-11.96,5.76);S(0,-12,.29,.48),y(0,14.85,-12.2,24,.4,.6,"base"),y(0,10.56,-12.05,24,.58,.31,10068903);for(let c=-2;c<=2;c++)y(c*5.85,9.52,-11.94,.24,10.25,.48,12962760);y(0,8.48,-10,17,.21,4.6,H),y(0,8.62,-10,17.17,.08,4.66,q);for(let c=-2;c<=2;c++)A([c*3.8,8.7,-7.76],[c*3.8,10.2,-12],.05,H);for(let c=0;c<29;c++){let h=(29-c)*.16;y(0,h/2,c*.44+.22,24,h,.44,"base"),y(0,h-.03,c*.44+.43,24,.06,.052,tt);for(let _ of[-1,1])y(12*_,(h+.63)/2,c*.44+.22,.49,h+.63,.46,"lime")}for(let c of[-12,-6,0,6,12]){S(c,6.4,.12,12.8);for(let h=0;h<=10;h++){let _=h*1.275;y(c,5.16-_*.364,_,.065,1.03,.065,H)}for(let h of[.56,1.01])A([c,4.64+h,0],[c,h,12.76],.067,q);A([c,5.65,-1.3],[c,5.65,0],.069,q)}for(let c of[-1,1])S(12*c,-5.8,.22,12)});function pt(c,h,_,b,I){for(let D=-4;D<=4;D++){y(c+D*b/9,h-.14,_,.064,.12,I,3753291);for(let G of[-1,1])U(c+D*b/9,h-.209,_+G*I*.28,.112,.032,12830402),U(c+D*b/9,h-.23,_+G*I*.28,.077,.02,"bulb")}for(let D of[-1,1])y(c,h-.081,_+D*I*.49,b,.225,.12,8622485)}function F(c,h,_,b,I){for(let D=0;D<=I;D++){let G=c+b*(D/I-.5);y(G,h+.54,_,.052,1.08,.052,H),U(G,h+.044,_,.086,.088,q)}for(let D=0;D<5;D++)y(c,h+.14+D*.177,_,b,.023,.025,q);y(c,h+1.06,_,b+.11,.069,.08,H)}function zt(c,h,_,b){for(let I=0;I<b;I++){let D=c+1.9*(I-(b-1)/2);for(let G of[-1,1]){y(D+.88*G,h+1.26,_+.16,.034,2.49,.069,q),y(D+.45*G,h+.135,_+.14,.86,.204,.056,7569803),y(D+.635*G,h+2.45,_+.16,.41,.11,.095,10595248);for(let x=0;x<3;x++)y(D+.902*G,h+.39+x*.88,_+.19,.055,.158,.056,13554644);for(let x=0;x<5;x++)y(D+G*(.2+.145*x),h+1.43,_+.155,.071,.047,.018,14607585)}y(D,h+2.986,_+.12,1.77,.54,.05,3491411)}y(c,h+.027,_+.71,1.9*b,.048,.69,3884099);for(let I=0;I<9;I++)y(c,h+.058,_+.406+.067*I,1.9*b,.018,.02,7700090)}z(-130,78,n/2,()=>{pt(0,8.48,-10,17,4.61),y(0,20.15,.327,92.05,.094,.073,H);for(let c of[-1,1]){F(c*18.7,4.74,.13,6.45,6);for(let h=0;h<15;h++){let _=1.02+h*1.253;for(let b=0;b<6;b++)y(c*40.75,_+.13*b,.209,.747,.076,.135,10789274)}for(let h of[5.1,10.1,15.1])y(c*18.78,h,-1.56,6.28,.47,.169,7571606),y(c*(c<0?26:37),h,.224,c<0?6:2.6,.41,.12,6977922);for(let h=0;h<5;h++)y(c*18.65,5.8+h*3.27,-1.55,6.3,.076,.175,12830918);for(let h of[-2,-6,-10,-14])for(let _=-2;_<=2;_++)U(4*_,19.989,h,.156,.037,"bulb");for(let h=0;h<15;h++)y(c*21.43,12.6,-20.4-h*2.13,.97,15.85,.48,"lime");for(let h=0;h<10;h++)y(c*11.98,4.85,-.5-h*1.1,.056,.44,.054,H);for(let h of[4.92,5.19,5.62])y(c*11.98,h,-5.5,.065,.067,11,H)}for(let c=-7;c<=7;c++)y(c*2.74,12.05,-51.37,1.04,16.04,1.16,"lime");F(0,4.62,-50.45,42,32),y(0,4.35,-49.9,43,.63,4.6,"base");for(let c=-4;c<=4;c++)y(c*4.75,2,-49.26,.81,4,.81,"base");y(0,.026,-34,34,.138,21,"grass");for(let c=0;c<29;c++){let h=(29-c)*.16,_=c*.44;for(let b=0;b<2;b++)y(0,h+.008,_+.342+b*.04,23.74,.014,.018,7894902);for(let b of[-1,1])y(b*12,h+.61,_+.217,.55,.098,.443,12762548)}for(let c of[-6,0,6]){for(let h=0;h<=10;h++){let _=h*1.275;U(c,4.724-_*.364,_,.113,.101,6844531);for(let b of[-1,1])U(c+b*.069,4.786-_*.364,_,.013,.032,q)}A([c,5.65,0],[c,1.001,12.76],.093,H),A([c,1.001,12.76],[c,1.001,13.14],.089,H),A([c,1.001,13.14],[c,.8,13.14],.089,H)}}),z(-69,8,0,()=>{pt(0,4.44,1.29,10.3,4.4);for(let c=0;c<5;c++)y(0,.156*(5-c)+.006,1.24+.41*c,10+c*.5,.016,.052,9079681);for(let c of[-1,1]){for(let h=0;h<8;h++){let _=c*(65-(h+.5)*130/35);for(let b=0;b<4;b++){let I=5.4+b*3.88;y(_,I+1.19,-.4,1.89,.24,.869,"brick"),y(_,I-1.257,-.35,1.91,.098,1.068,7626840);for(let D of[-1,1])y(_+.828*D,I,-.691,.05,2.51,.084,9530968);for(let D=0;D<4;D++)y(_,I-.99+D*.15,-.66,1.63,.027,.032,9279121)}}for(let h=2;h<=9;h++){let _=c*h*130/35;y(_,3.29,-.02,1.12,.143,2.4,"base"),y(_,.21,-.012,1.17,.42,2.42,9736587);for(let b of[7.12,11.15,15.12])y(_-c*1.857,b,-.695,2.71,.43,.15,3885136)}}});for(let[c,h,_,b,I]of[[-69,-1,130,18,20.3],[-167,44,74,24,21],[-167,112,74,24,21],[-193,78,22,43,21]]){for(let D=0;D<b-2;D+=1.22)y(c,I+.24,h-b/2+1+D,_-1.17,.039,.04,12563106);for(let D of[-1,1])y(c,I+.89,h+D*2.36,_*.79,.149,.174,q);for(let D=-1;D<=1;D++){let G=c+D*_*.29;y(G,I+1.14,h-3.1,5.34,1.8,2.4,10721679),y(G,I+2.08,h-3.1,5.51,.175,2.56,12434102);for(let x=0;x<8;x++)y(G,I+.65+x*.15,h-1.843,4.88,.087,.127,5263179);for(let x=-2;x<=2;x++)y(G+1.04*x,I+1.17,h-1.789,.086,1.34,.09,12369079)}}y(50,-.48,0,2600,.7,2200,"grass");function et(c,h,_,b,I,D=0){y(c,D-.19,h,_,.38,b,I)}et(-84,56,309,302,"slab",-.094),et(249,48,218,301,"slab",-.092),et(-86,78,86,60,"tile",-.035);for(let c=0;c<=10;c++)et(-114+c*6,78,.16,60,"base",-.018);for(let c=0;c<=10;c++)et(-84,48+c*6,86,.16,"base",-.019);et(-118,71,8,177,"road",-.051),et(-26,78,53,90,"grass",.005);for(let c of[-1,1])et(-84,78+c*44,53,23,"grass",-.008),et(-154,78+c*57,111,8,"road",-.07),et(-27,78+c*58,175,9,"road",-.065),et(-26,78+c*45,53,.28,"base",.05),et(-26+c*26.5,78,.32,90,"base",.051);et(12,79,20,237,"road",-.064),et(40,74,36,116,"grass",-.042),et(41,78,40,22,"slab",-.021),et(96,12,30,430,"road",-.025);for(let c of[90,102])for(let h=-190;h<210;h+=8)et(c,h,.18,4,tt,0);et(96,12,1.2,430,"base",.09);for(let c=0;c<12;c++)et(2.9+c*1.56,16,.66,5,tt,-.032);for(let c=0;c<3;c++)y(-8,.1+c*.19,78,9-c*1.12,.23,9-c*1.12,"base");U(-8,10.9,78,.107,21,q),U(-8,21.43,78,.17,.27,12947766),S(-8,78,.5,.5);let Rt=new fn(4.45,2.97,35,5),_t=Rt.attributes.position;for(let c=0;c<_t.count;c++){let h=_t.getX(c)+2.23;_t.setXYZ(c,h,_t.getY(c)-h*.066,.21*Math.sin(h*2.24))}let Ht=new xe(Rt,new dn({side:We,map:p(c=>{c.fillStyle="#dc1e22",c.fillRect(0,0,512,512),c.scale(1,1.5),c.fillStyle="#ffdf30";for(let[h,_,b,I]of[[5,5,3,0],[10,2,1,.58],[12,4,1,.09],[12,7,1,-.28],[10,9,1,.57]]){c.beginPath();for(let D=0;D<5;D++)c.lineTo(17*(h+b*Math.sin(I+2.513*D)),17*(_-b*Math.cos(I+2.513*D)));c.fill()}})}));Ht.position.set(-8,19.61,78),i.add(Ht);let Ct=13920041;function L(c){if(c>=20)return 6.4;let h=Math.floor(Math.max(0,c)/5);return 1.6*h+Math.min(1.6,Math.max(0,c-h*5)*.4)}i.userData.bridgeY=c=>L(Math.min(c-16,176-c));for(let c of[-1,1]){let h=_=>c==1?16+_:176-_;for(let _=0;_<4;_++){for(let I=0;I<11;I++){let D=_*1.6+Math.min(I+1,10)*.16,G=5*_+I*.4,x=I<10?.4:1;if(y(h(G+x/2),D-.25,-12,x,.5,8.54,"base"),y(h(G+x/2),D+.014,-12,x,.032,8.06,"tile"),I<10)for(let C of[.039,.083])y(h(G+C),D+.034,-12,.019,.011,8,H);for(let C of[-1,1])y(h(G+x/2),D+.056,-12+C*4.11,x,.18,.27,7634306)}let b=5*_;for(let I of[-1,1]){let D=-12+4.077*I;for(let G=0;G<5;G++){let x=b+G,C=L(x);U(h(x),C+.67,D,.037,1.18,H),U(h(x),C+.2,D,.094,.132,8886171);for(let B of[.37,.61,.85,1.05,1.26])A([h(x),C+B,D],[h(x+1),L(x+1)+B,D],B>1.2?.082:.036,B>1.2?5597044:q)}for(let[G,x]of[[0,4],[4,5]])A([h(b+G),L(b+G)-.246,D+I*.21],[h(b+x),L(b+x)-.246,D+I*.21],.49,6648186)}for(let I of[-1,1])U(h(b+4.43),.8*(_+1)-.26,-12+2.9*I,.36,1.6*(_+1)-.42,"base");y(h(b+4.43),1.6*(_+1)-.55,-12,.54,.42,8.22,6846850)}S(h(10),-13.6,20,.09);for(let _=0;_<=20;_++){let b=L(_);if(U(h(_),b+.61,-13.6,.034,1.13,H),_<20)for(let I of[.7,1.17])A([h(_),b+I,-13.6],[h(_+1),L(_+1)+I,-13.6],.063,q)}}for(let c=20;c<140;c++){let h=16.5+c;y(h,6.03,-12,1,.74,8.6,"base"),y(h,6.42,-12,1,.05,8.1,"tile");for(let _ of[-1,1]){let b=-12+_*4;y(h,7.01,b,.064,1.2,.064,q);for(let I of[.26,.54,.83,1.2])y(h,6.4+I,b,1,.064,.064,q);y(h,6.458,b-_*.28,1,.019,.135,12036497),c%4==0&&(y(h,6.62,b-_*.109,.29,.21,.073,H),y(h,6.62,b-_*.16,.21,.085,.016,"bulb"))}}for(let c of[-1,1]){S(96,-12+c*4.12,160,.35),y(96,5.86,-12+4.2*c,120,.68,.28,4155749);for(let h=0;h<2;h++){let _=36+h*60,b=D=>6.07+11.3*Math.sin(D*n/60),I=-12+c*4.32;for(let D=0;D<60;D+=2)A([_+D,b(D),I],[_+D+2,b(D+2),I],.59,Ct),D%4===0&&D>=4&&A([_+D,6.3,I],[_+D,b(D),I],.125,H),D>=10&&D<=50&&D%8==0&&c>0&&A([_+D,b(D),I],[_+D,b(D),-12-4.32],.3,Ct)}for(let h of[37,55,74,96,118,137,155])U(h,2.87,-12+2.87*c,.74,5.76,"base")}S(96,94,55,202),S(96,-67,55,101);function w(c,h,_,b,I){if(c===320){y(c,15,h,_,4,b,"brick");for(let D of[-1,1])O(c,h+24*D,_,24,13,"brick");O(340,h,8,24,13,"brick")}else O(c,h,_,b,I,"brick");wt(c,h,_,b,I);for(let D=0;D<4;D++)z(c,h,D*n/2,()=>{let G=D%2?b:_,x=D%2?_:b;if(!(c===320&&D===3)){for(let C=2;C<G-1;C+=3.1)y(C-G/2,I*.47,x/2+.06,.7,I*.77,.18,"glass"),y(C-G/2+.52,I*.48,x/2+.14,.36,I*.88,.54,"brick");y(0,1.07,x/2+.09,G,2.16,.28,"base")}})}w(221,-91,56,51,15),w(221,-8,56,43,15);for(let c of[-1,1])w(221+c*23,-47,10,37,13);w(320,-28,48,72,17),K(320,10,8.48,42,12.6,26,4),vt(320,.08,8.57,6);for(let c=0;c<23;c++){let h=1+7*Math.sin(c/22*n);y(320,17+h/2,-58+c*2.6,45,h,2.65,"brick"),y(320,17+h,-58+c*2.6,45.4,.25,2.4,9786945)}rt(257,150,145,17,18),et(239,80,154,81,"grass",-.04),et(222,79,115,13,"slab",-.013);for(let c=0;c<49;c++){let h=47+c*1.55,_=295-31*Math.sin(c*.087),b=13+14*Math.sin(c*.14)**2;et(_,h,b,1.7,5476508,.001),S(_,h,b,1.6)}et(270,-23,8,152,"road",-.063);let Z=23291,W=()=>(Z=Math.imul(1664525,Z)+1013904223>>>0)/4294967296,lt=p((c,h)=>{for(let _=0;_<63;_++){let b=W()*r,I=W()**.62*183,D=256+I*Math.sin(b),G=256+I*Math.cos(b);c.strokeStyle="#554c3a",c.lineWidth=1.55,c.beginPath(),c.moveTo(256,256),c.quadraticCurveTo(240+D*.11,230+G*.13,D,G),c.stroke();for(let x=0;x<84;x++){let C=r*W(),B=W()**.58*65,Y=D+Math.sin(C)*B,k=G+Math.cos(C)*B,it=Math.floor(96+83*W()+60*(1-k/512));c.fillStyle="rgb("+it+","+(it+8)+","+(it-17)+")",c.beginPath(),c.ellipse(Y,k,2+3.7*W(),4+6*W(),C+W()*1.3,0,r),c.fill()}}}),nt=new fn(2,2);l.branch=new dn({side:We,map:lt,alphaTest:.32,alphaToCoverage:!1,emissive:526851});let Ft=p((c,h)=>{c.fillStyle="#665448",c.fillRect(0,0,h,h);for(let _=0;_<3800;_++){let b=W()*h,I=W()*h;c.fillStyle=W()<.54?"#201e1b50":"#e0c49b42",c.fillRect(b,I,W()*7,3+W()*68)}});l.bark=new dn({map:Ft});function yt(c,h,_,b,I,D,G,x){N(nt,c,h,_,b,I,1,"branch",new Pe().setFromEuler(new Ke(x,G,W()*.65-.325,"YXZ")));let C=a.get(nt.id+"branch").rows;C[C.length-1][1]=new Kt(D).multiplyScalar(.86+W()*.62)}function Mt(c,h,_,b=!1){let I=[7902774,6721588,6788422,8692285,5668423,8688962,11707958][Math.floor(e()*7)];if(U(c,_*.274,h,_*.0165,_*.55,"bark"),!b){S(c,h,_*.035,_*.035),y(c,.012,h,1.55,.09,1.55,"base"),y(c,.063,h,1.33,.04,1.33,5721142);for(let G=-4;G<=4;G++)y(c+G*.14,.09,h,.068,.024,1.23,3685682);U(c,.57,h,_*.0168,1.12,13289389);for(let G=0;G<3;G++){let x=G*r/3+.42;A([c+.78*Math.sin(x),.05,h+.78*Math.cos(x)],[c+.13*Math.sin(x),1.64,h+.13*Math.cos(x)],.062,7823432)}U(c,1.62,h,_*.018,.16,H)}let D=b?4:13;for(let G=0;G<D;G++){let x=G*2.399+W()*.2,C=G/D,B=_*(b?.265:.163+.044*W()),Y=_*(b?.075:.12+.05*W())*(1-C*C),k=c+Y*Math.cos(x),it=h+Y*Math.sin(x),ht=_*(.49+C*.44+W()*.06);if(!b){let ct=[c+.39*Y*Math.cos(x),ht*.72,h+.39*Y*Math.sin(x)];A([c,_*(.27+.17*C),h],ct,.084,"bark"),A(ct,[k,ht,it],.053,"bark"),yt(k,ht,it,B,B*1.18,I,x+n/2,-1.14+W()*.8)}yt(k,ht,it,B,B*1.22,I,x,.48*W())}}for(let c=-130;c<-8;c+=7.6)for(let h of[27,129])Math.abs(c+69)>6&&Mt(c,h,6+e()*3.5);for(let c of[-122,-208,30,53,155,184,281])for(let h=-88;h<148;h+=8.5)(c!=281||Math.abs(h+28)>23)&&Math.abs(h-78)>17&&Math.abs(h+12)>10&&(c!=-122||h>18)&&Mt(c,h,6+e()*4);for(let c=-105;c<187;c+=6)for(let h of[63,131])Math.abs(c+12)>7&&Mt(h,c,10+e()*5);for(let c=0;c<2700;c++){let h=-360+e()*810,_=-245+e()*536;(h<-225||h>354||_<-121||_>198)&&Mt(h,_,8+e()*15,!0)}for(let c=0;c<2;c++)for(let h=0;h<32;h++){let _=36+c*56+h*1.01;N(d,1,.48,_,.68,.67,.74,h%2?5467438:6321977)}for(let c of[-112,-86,-59,-4,23,149,178,275])for(let h of[24,52,105,132])c<0&&h!=24&&h!=132&&c!=-112||(U(c,2.44,h,.068,5,H),U(c,.3,h,.147,.63,H),A([c,4.85,h],[c+1,5.35,h],.078,H),y(c+1.21,5.31,h,.71,.11,.26,tt),S(c,h,.14,.14));for(let c of[-99,-83,-62])for(let h of[46,110]){for(let _=-2;_<=2;_++)y(c,.52,h+_*.108,3,.08,.095,dt);for(let _ of[-1,1])y(c+_,.22,h,.16,.53,.52,H);S(c,h,3,.55)}for(let c of[-1,1])for(let h of[-103,-76]){let _=78+c*39;et(h,_,12,2.4,"base",.19),et(h,_,11.5,2.12,4607787,.26),S(h,_,12,2.4)}for(let c=-124;c<=-10;c+=.64)Math.abs(c+69)>=5.7&&N(d,c,.32,30.7,.44,.317,.319,4612909);for(let c of[-50,-39,-29,40,52,100,115,128])for(let h of[41,172])for(let _=0;_<4;_++)Mt(h+e()*9,c+e()*9,6+6*e());for(let c of[35,113])for(let h=0;h<6;h++)Mt(-190+9*h,c+(c<50?-10:18),6+e()*4);for(let c=-212;c<52;c+=6)Mt(c,-82+e()*4,7+e()*9),Mt(c,-90+e()*3,9+e()*11);for(let c=-119;c<41;c+=6.5)(c<-57||c>-34)&&Mt(c,-24,6+e()*6);for(let[c,h,_]of[[-172,65,5.9],[-167,90,6.5],[-159,68,4.2],[-171,83,5.3]])Mt(c,h,_);for(let c of[-1,1])y(-164,.14,78+17*c,21.4,.23,.25,"base"),y(-164+10.5*c,.14,78,.25,.23,34,"base");for(let c of[43,48,54,100,106,112]){et(-125,c,6,4.95,"grass",.01);for(let h=0;h<4;h++)yt(-125+W()*2,.619,c+h*.75-1.5,1.1,.92,5796660,W()*3,.5)}for(let c of[-1,1]){let h=-12+4.32*c;for(let _ of[36,96]){let b=I=>6.07+11.3*Math.sin(I*n/60);for(let I=4;I<=56;I+=4){let D=_+I,G=b(I);for(let x of[6.9,G-.47]){U(D,x,h,.13,.46,4937556);for(let C of[-1,1])U(D,x+.16*C,h,.165,.052,8951179)}y(D,6.49,h,.47,.36,.48,3754565),y(D,G-.34,h,.43,.37,.45,11618342);for(let x of[-1,1])y(D+x*.16,6.72,h,.084,.09,.09,q)}for(let I=0;I<60;I+=2)A([_+I,b(I)+.187,h-.31*c],[_+I+2,b(I+2)+.187,h-.31*c],.089,16757360),A([_+I,b(I)-.19,h-.31*c],[_+I+2,b(I+2)-.19,h-.31*c],.084,11159070)}for(let _=0;_<120;_++)y(36.5+_,6.5,-12+3.98*c,.18,.13,.19,7439490),y(36.5+_,7.63,-12+4*c,1,.07,.109,H);y(96,6.55,-12+4.1*c,120,.24,.18,4749429);for(let _ of[36,66,96,126,156])y(_+.052*c,6.452,-12,.059,.022,8,4735818)}z(296,-28,-n/2,()=>{for(let c=-10;c<=10;c++){let h=3.22*c,_=23.94-.64*Math.abs(c),b=Math.abs(c)<=1?4.72:0;y(h,(_+b)/2,.7,3.15,_-b,1.4,"brick"),y(h,_+.02,.7,3.19,.098,1.53,9720638),c===-1||c===0?K(h+1.592,13,1.424,.56,16,1,7):K(h+1.592,_*.47,1.424,.56,_*.79,1,7)}y(0,1.18,1.72,34,.58,3.5,"base");for(let c=0;c<9;c++)y(0,(9-c)*.08,3.77+.38*c,32,(9-c)*.16,.392,"base");for(let c of[-1,1]){for(let h=0;h<22;h++){let _=1.49+.171*h;y(c*(12+h*.42),_/2,2.82,.42,_,3,"base"),y(c*(12+h*.42),_/2,4.4,.42,_+.41,.34,"brick"),h%2===0&&y(c*(12+h*.42),_+.53,4.4,.059,1.06,.064,q)}for(let h of[2.05,2.54])A([c*12,h,4.4],[c*21,h+3.66,4.4],.071,q);Fe(c*2.4,1.48,1.49,4.8),y(c*2.4,4.82,2.07,4.85,.144,1.59,H),S(c*20.2,.75,30.8,1.6)}y(0,2.36,.65,.28,4.72,1.6,H),S(0,.66,.28,1.6);for(let c of[-1,1])S(c*16.6,2.88,9.93,3.37)});for(let c=296;c<346;c+=2.5)Math.abs(c-320)<7||(U(c,.287,18,.14,.69,8554373),U(c,.587,18,.145,.11,15643717),U(c,.664,18,.152,.06,12896197),S(c,18,.31,.31));for(let c of[-99,-83,-62])for(let h of[46,110]){let _=h==46?-1:1;for(let b=0;b<4;b++)y(c,.68+b*.115,h+_*(.256+.023*b),3,.093,.079,9916468);for(let b of[-1,1]){A([c+b,.35,h+_*.22],[c+b,1.08,h+_*.35],.071,H);for(let I=0;I<4;I++)y(c+b,.68+I*.115,h+_*(.21+.023*I),.034,.034,.029,q)}}for(let c=0;c<4;c++)z(-8,78,c*n/2,()=>{for(let h of[-3.24,-2.12,2.12,3.24])y(h,1.02,3.24,.165,1.01,.165,"base"),y(h,.68,3.24,.265,.26,.265,"lime"),y(h,1.51,3.24,.244,.1,.244,"lime"),U(h,1.646,3.24,.076,.21,tt),S(h,3.24,.22,.22);for(let h of[-1,1])for(let _=0;_<3;_++)y(2.69*h,.83+.234*_,3.24,1.14,.081,.079,tt)});for(let c of[-11,-5])for(let h of[74,82])U(c,.52,h,.18,.24,9145985),U(c,.661,h,.126,.063,13357251);for(let c of[-114.32,-55.61]){et(c,78,.23,59,5264726,-.009);for(let h=0;h<590;h++)y(c,-.004,48.59+h*.1,.205,.028,.06,7895924)}for(let c of[29,42,117,128])for(let h of[-119.5,4,20]){U(h,-.055,c,.371,.038,H),U(h,-.031,c,.32,.021,7369587);for(let _=-4;_<=4;_++)y(h,-.019,c+_*.056,.53-.013*_*_,.009,.029,j)}for(let c=0;c<17;c++){let h=30+c*6;Math.abs(h-78)<10||et(12,h,.107,2.4,15062178,-.042)}function te(c,h,_,b){z(c,h,_,()=>{for(let I of[-1,1]){let D=.54*I;N(ft,D,.32,0,1,1,1,2502189),N(Lt,D,.32,0,1,1,1,11252395);for(let G=0;G<10;G++)A([D,.32,0],[D+.318*Math.sin(G*r/10),.32+.318*Math.cos(G*r/10),0],.008,q)}for(let[I,D]of[[[-.54,.32,0],[-.1,.28,0]],[[-.54,.32,0],[-.21,.77,0]],[[-.22,.89,0],[-.1,.28,0]],[[-.1,.28,0],[.39,.68,0]],[[-.2,.72,0],[.36,.78,0]],[[.54,.32,0],[.32,1,0]]])A(I,D,.041,b);y(-.23,.894,0,.257,.057,.155,J),y(.32,1,0,.045,.046,.52,J);for(let I of[-1,1])y(-.1,.3+I*.12,I*.14,.127,.036,.081,H)})}let ft=new is(.336,.022,6,24),Lt=new is(.311,.011,5,24);for(let c of[-87,-51,27]){let h=c==27?22:16;for(let _=0;_<5;_++)te(c+1.18*_,h,.88+.09*_,[2847103,5137004,13997606,7109510,8929322][_]),y(c+1.18*_,.33,h-.73,.055,.7,.055,H);y(c+2.36,.113,h-.73,5.57,.061,.061,q),S(c+2.36,h,6.35,1.87)}let Gt=11826485;for(let[c,h]of[[37.39,.556],[37.33,.575],[36.98,.602],[36.91,.606],[36.41,.714],[36.24,.794],[36.09,.918]])ut(new is(h,.026,8,56),0,c,0,15051345,n/2);for(let c=0;c<36;c++){let h=c*n/18;for(let[_,b]of[[37.16,.556],[36.62,.614]])N(d,b*Math.cos(h),_,b*Math.sin(h),.045,.046,.045,Gt)}y(0,38.51,0,5.1,.26,.32,H);for(let c of[-1,1])y(c*.37,38.09,0,.09,.79,.12,J),A([c*.37,37.81,0],[0,37.65,0],.09,kt);for(let c=0;c<4;c++)z(0,0,c*n/2,()=>{for(let h of[-1,1]){for(let _=0;_<8;_++)y(1.781*h,35.32+_*.456,3.567,.233,.401,.092,"brick"),U(h*1.535,35.45+_*.44,3.468,.034,.066,kt);for(let _=0;_<10;_++){let b=-1.935+_*.43;y(h*2.182,42+b,3.731,.039,.046,.023,H),y(b,42+h*2.18,3.731,.046,.04,.023,H)}}y(0,35.01,3.51,3.71,.14,.43,7880233);for(let h=-8;h<=8;h++)y(h*.211,39.035,3.566,.199,.32,.119,"brick");for(let h of[3.65,30.25,34.87,39.3,44.79])y(0,h,3.582,7.174,.061,.091,8537393);y(0,3.59,3.616,7.31,.051,.088,12035732);for(let h=-2;h<=2;h++){for(let _ of[1.44,2.93])y(h*1.47,_,3.612,.016,1.425,.012,9538949);y(h*1.46,1.512,3.611,1.46,.013,.017,8882052)}});z(-130,78,n/2,()=>{for(let c=-4;c<=4;c++){let h=c*1.9;y(h,8.653,-10,.076,.092,4.55,5728113),y(h,8.37,-7.645,.12,.098,.21,8622231);for(let _ of[-11.71,-7.87])U(h,8.743,_,.075,.078,H),U(h,8.801,_,.031,.048,q);if(c%2==0){y(h,10.18,-11.942,.28,.44,.23,H);for(let _ of[-1,1])y(h+.09*_,10.18+.12*_,-11.808,.053,.053,.061,q)}}for(let c of[-8.1,8.1])for(let h of[-1,1]){let _=c+h*.86;y(_,6.24,-11.714,.043,3.13,.065,8556954)}for(let c of[-9,-3,3,9])for(let h of[.004,4.67]){let _=h>1?-1.56:13.54;y(c,h,_,5.53,.052,.55,12889468);for(let b=-21;b<=21;b++)for(let I=-1;I<=1;I++)U(c+b*.124,h+.032,_+I*.131,.031,.019,9995104)}for(let c of[-1,1]){for(let h of[6,12]){let _=h*c;y(_,5.125,-1.28,.065,1.06,.071,H),U(_,4.714,-1.28,.119,.139,q)}for(let h=0;h<28;h++){let _=23.2+h*.796;y(c*_,1.09,.034,.022,2.18,.035,8814451)}}});for(let c of[-112,-86,-59,-4,23,149,178,275])for(let h of[24,52,105,132])if(!(c<0&&h!=24&&h!=132&&c!=-112)){y(c+1.21,5.244,h,.64,.044,.226,"bulb"),U(c,.089,h,.252,.16,j);for(let _ of[-1,1])for(let b of[-1,1])U(c+_*.13,.173,h+b*.13,.022,.048,q);P(c+1.2,h,4.8,.044)}for(let c of[-109,-83,-58,-29])for(let h of[35,121])U(c,.364,h,.068,.85,3950152),U(c,.63,h,.079,.179,"bulb"),U(c,.79,h,.098,.098,H),S(c,h,.21,.21),P(c,h,1.73,.045);for(let c of[-74,-70,-66,-62])P(c,10.3,3.5,.079);for(let c of[69,73,77,81,85])P(-139,c,4.7,4.713);for(let c=40;c<156;c+=8)for(let h of[-15.92,-8.08])P(c+.5,h,2.9,6.488);for(let c=0;c<4;c++){let h=[-105,-80,-91,-60][c],_=c%2?114:41;for(let b=0;b<4;b++){let I=h+b*.47;y(I,.485,_,.45,.95,.46,4475722);for(let D=0;D<6;D++)y(I-.186+.074*D,.404,_+.244,.059,.768,.042,9986109);y(I,.885,_+.232,.316,.121,.014,2237988),y(I,1.047,_,.485,.08,.53,H)}S(h+.705,_,1.92,.53)}let Xt=new zn(.004,.009,1,5);function Pt(c,h,_,b,I,D){y(c,.071,h,_,.157,b,"base"),y(c,.166,h,_-.123,.047,b-.123,5521194);for(let G=0;G<_/.39;G++){let x=c-_/2+.18+G*.39;for(let C of[-1,1]){let B=h+C*b*.199;N(d,x,.19+I*.27,B,.298,I*.38,b*.182,5073187);for(let Y=0;Y<5;Y++)yt(x+.1*W(),.17+I*.48,B+C*b*.185*W(),.49,I*.72,Y%2?7771718:6064436,Y*1.27,.28+.73*W());if(D)for(let Y=0;Y<2;Y++){let k=x+W()*.27-.145,it=B+.13*(W()-.5),ht=.17+I*(.85+.302*W());N(Xt,k,ht/2+.082,it,1,ht-.164,1,4678434);let ct=[16751673,16504665,14963253][Math.floor(3*W())];for(let at=0;at<5;at++){let mt=at*r/5;N(d,k+.034*Math.cos(mt),ht,it+.034*Math.sin(mt),.037,.025,.037,ct)}N(d,k,ht+.014,it,.027,.027,.027,13398033)}}}}for(let c of[-1,1])for(let h of[-105,-94,-88,-77,-70,-57])Pt(h,78+c*32.4,5.04,1.03,.5,!0);for(let c of[-103,-76])for(let h of[39,117])Pt(c,h,11.6,2.05,.81,!1);for(let c=-124;c<=-10;c+=.56)if(!(Math.abs(c+69)<5.7))for(let h=0;h<5;h++)yt(c+W()*.24,.38+W()*.165,30.72+.445*Math.sin(h*1.38),.61,.65,h%2?7705399:5801022,h*1.61,.33+W()*.55);for(let c of[-82,-51])for(let h=0;h<9;h++){let _=32+h*10.16;c==-82&&h>1&&h<8||U(c,.02,_,.077,.052,4015684)}let ee=new ns(1,10,7),Zt=[],he=new Map;function V(c,h,_,b,I=!1,D=0){z(c,_,b,()=>{let G=.93+W()*.128;T.multiply(new oe().makeTranslation(0,h,0)),T.scale(s(G,G,G));let x=W()*r,C,B=0,Y;D&&(C={walk:D,r:b,x:c,z:_,sw:x,parts:[],speed:1.05+W()*.38},Zt.push(C),Y=new Map([...a.values()].map(Bt=>[Bt,Bt.rows.length])));let k=Bt=>Bt[Math.floor(W()*Bt.length)],it=k([10373433,3630983,14726235,3426387,15065548,6653821,15658733,13268821,9278386]),ht=k([2963013,4413555,2698289,10916732]),ct=k([15119498,15648156,12419941]),at=I?.608:.899,mt=(Bt,Jt,ve,ie,Dt,Ce,se)=>N(ee,Bt,Jt,ve,ie,Dt,Ce,se),Ot=(Bt,Jt,ve,ie)=>{let Dt=s(...Bt),Ce=s(...Jt),se=Dt.clone().lerp(Ce,.5);N(ee,se.x,se.y,se.z,ve,Dt.distanceTo(Ce)*.61,ve,ie,new Pe().setFromUnitVectors(s(0,1,0),Ce.sub(Dt).normalize()))};function bt(){if(C)for(let Bt of a.values()){for(let Jt=Y.get(Bt)||0;Jt<Bt.rows.length;Jt++)he.set(Bt.rows[Jt],{actor:C,limb:B});Y.set(Bt,Bt.rows.length)}}let $t=k([3155235,1974309,4470062]);mt(0,at,0,.175,.145,.121,ht),mt(0,at+.265,0,.207,.352,.135,it),mt(0,at+.441,0,.243,.131,.136,it),U(0,at+.56,0,.064,.17,ct),mt(0,at+.701,.022,.107,.141,.114,ct),mt(0,at+.76,-.012,.119,.109,.128,$t),mt(0,at+.687,-.066,.104,.116,.074,$t),W()>.62&&mt(0,at+.62,-.143,.073,.174,.071,$t);for(let Bt of[-1,1])mt(.102*Bt,at+.692,.012,.019,.026,.019,ct),mt(.043*Bt,at+.704,.127,.01,.009,.006,$t);if(!I&&W()<.7){mt(0,at+.298,-.144,.164,.248,.116,2701126),mt(0,at+.202,-.216,.13,.115,.058,4478309);for(let Bt of[-1,1])Ot([Bt*.139,at+.525,-.097],[Bt*.151,at+.265,.116],.028,J)}I&&z(0,.396,0,()=>{for(let Bt of[-1,1])y(Bt*.067,at+.28,0,.137,.033,.202,10046772),y(Bt*.067,at+.301,0,.13,.017,.187,tt)}),bt();for(let Bt of[-1,1]){B=Bt;let Jt=.094*Bt,ve=[Jt,I?.514:.471,I?.41:.041],ie=[Jt,.089,I?.435:0];Ot([Jt,at,0],ve,.088,ht),Ot(ve,ie,.069,ht),mt(Jt,.065,ie[2]+.049,.073,.069,.146,tt),bt(),B=Bt*2;let Dt=[Bt*.244,at+.209,I?.151:-.027],Ce=[Bt*(I?.116:.236),at+(I?.29:-.031),I?.37:.096];Ot([Bt*.188,at+.458,0],Dt,.076,it),Ot(Dt,Ce,.055,it),mt(...Ce,.049,.07,.045,ct),bt()}})}for(let[c,h,_,b,I=0]of[[-102,59,1.57,38],[-72,62,-1.57,37],[-101,98,1.57,38],[-105,85,1.57,47],[-64,103,3.14,50],[-60,50,0,39],[-111,52,0,49],[-102,21,1.57,81],[-25,23,-1.57,67],[-95,13,1.57,74],[-37,25,-1.57,74],[-45,140,1.57,36],[5,33,0,87],[7,113,3.14,86],[18,33,0,68],[39,-10,1.57,112,6.45],[143,-14.85,-1.57,94,6.45],[182,75,1.57,62],[244,82,-1.57,63],[257,-57,0,86],[263,21,3.14,66],[277,-39,0,71],[287,13,3.14,61],[201,21,1.57,46]])V(c,I,h,_,!1,b);let St=new oe,Q=new oe,ot=new oe;i.userData.animateVisitors=c=>{for(let h of Zt){let _=(c*h.speed+h.sw*h.walk*.23)%(2*h.walk),b=_>h.walk,I=Math.min(_,2*h.walk),D=h.x+I*Math.sin(h.r),G=h.z+I*Math.cos(h.r),x=c*5.6*h.speed+h.sw;St.makeRotationY(h.r+(b?n:0)).setPosition(D,.031*Math.abs(Math.sin(x)),G);for(let{mesh:C,i:B,base:Y,limb:k}of h.parts){if(!k)ot.copy(St);else{let it=Math.abs(k)>1,ht=it?1.34:.89;Q.makeRotationX(Math.sin(x)*Math.sign(k)*(it?-.33:.42)),Q.setPosition(0,ht*(1-Q.elements[5]),-ht*Q.elements[6]),ot.multiplyMatrices(St,Q)}C.setMatrixAt(B,ot.multiply(Y)),C.instanceMatrix.needsUpdate=!0}}};for(let[c,h,_,b=0]of[[-75,72,.4],[-98,95,-.9],[-67,53,1],[-87,57,-1],[-108,71,.4],[-103,88,.3],[-59,93,-.5],[-89,102,1],[-25,37,1.4],[-22,101,1],[-44,52,0],[-38,90,-.8],[-15,63,.3],[-33,107,.6],[-18,19,1],[-92,17,1],[-63,16,.8],[-72,34,-.7],[-111,32,.8],[-3,13,1],[-8,7,.4],[9,7,2],[14,-10,.8],[-134,73,1,4.64],[-138,86,1,4.64],[56,-9,.9,6.45],[121,-14,1.7,6.45],[181,-16,.5],[190,21,1],[220,24,1],[246,36,1],[256,-15,2],[260,-38,-.1],[284,-8,1],[282,-36,1],[277,24,.8],[239,66,1],[203,86,2],[193,132,1],[285,130,.5],[315,19,1]])V(c,b,h,_),V(c+1.23*Math.sin(_),b,h+1.23*Math.cos(_),_+n),W()<.48&&V(c+1.08*Math.sin(_+1),b,h+1.08*Math.cos(_+1),_-1.68);for(let c of[-99,-83,-62])for(let h of[46,110])V(c-.39,.019,h,h===46?0:n,!0);for(let[c,h]of[[-39,29],[-23,29],[-13,127],[-43,127],[-104,123],[-92,34],[-75,124],[199,48],[221,52],[241,45],[201,106],[228,106],[257,109],[258,-58],[258,-29],[258,5],[257,32],[281,29],[279,-55],[285,17],[317,34],[-157,16],[-193,14],[-170,141]]){et(c,h,12,4.3,"grass",.021);for(let _ of[-1,1]){Mt(c+3.37*_,h,6.26+W()*3);for(let b=0;b<11;b++){let I=c+3.37*_+W()*3-1.5,D=h+W()*3-1.5;yt(I,.43,D,.75,.7,W()<.5?8164917:5799222,W()*n,.61)}}for(let _ of[-1,1])y(c,.067,h+_*2.15,12,.19,.126,"base");for(let _=-2;_<=2;_++)y(c,.505,h+.145*_,3,.096,.123,dt);for(let _ of[-1,1])y(c+_*1.21,.247,h,.154,.54,.6,H);S(c,h,3,.71),W()<.6&&V(c,.015,h,0,!0)}for(let[c,h]of[[-108,28],[-104,131],[-37,13],[198,18],[209,18],[256,-44],[260,38],[306,26],[211,135]]){for(let _=0;_<7;_++)te(c+_*.883,h,1.18+W()*.27,[16233765,5728375,3303286,12933177][_%4]);S(c+2.65,h,6.4,1.98)}for(let[c,h]of[[86,12],[86,49],[93,84],[93,-35],[100,-62],[106,17],[106,73],[100,26],[19,43],[19,49],[19,56],[19,84],[19,91],[19,97],[272,-59],[272,-47],[272,9],[272,16]])z(c,h,c<95?n:0,()=>{let _=[15986655,8293016,10830904,3491924][Math.floor(W()*4)];y(0,.648,0,1.86,.678,4.47,_),y(0,1.167,-.15,1.695,.607,2.72,J),y(0,1.512,-.15,1.717,.105,2.74,_);for(let b of[-1,1]){for(let I of[-1.364,-.25,1.11])y(b*.846,1.19,I,.066,.561,.104,_);for(let I of[-1.48,1.48]){N(ft,b*.93,.327,I,1,1,2,J,new Pe().setFromAxisAngle(s(0,1,0),n/2));for(let D of[0,1])N(f,b*(.916+.072*D),.327,I,D?.191:.336,D?.038:.155,D?.191:.336,D?q:J,new Pe().setFromAxisAngle(s(0,0,1),n/2))}y(b*.633,.73,2.246,.443,.178,.031,"bulb"),y(b*.633,.73,-2.246,.517,.205,.035,11745065)}y(0,.563,2.247,.766,.263,.041,J),S(0,0,2.05,4.53)});let Et=[],At=[],Yt=[];for(let c=0;c<3800;c++){let h=4*W()-2,_=4*W()-2,b=.052+.095*W(),I=r*W(),D=new Kt([7706156,10397259,6851638,9612364,11843675,5666087][c%6]);for(let G=0;G<4;G++){let x=I+G*1.76,C=b*(.64+W()*.57),B=Math.cos(x),Y=Math.sin(x),k=.004+W()*.005,it=Et.length/3;for(let[ht,ct]of[[0,-1],[0,1],[.58,-.62],[.58,.62],[1,0]]){let at=(.14+.52*ht*ht)*C;Et.push(h+B*at-Y*ct*k+.015*ht,ht*C-.006,_+Y*at+B*ct*k);let mt=.37+ht*.95;At.push(D.r*mt,D.g*mt,D.b*mt)}Yt.push(it,it+1,it+2,it+1,it+3,it+2,it+2,it+3,it+4)}}let fe=new He;fe.setAttribute("position",new ue(Et,3)),fe.setAttribute("color",new ue(At,3)),fe.setIndex(Yt),fe.computeVertexNormals();let Ae=new dn({vertexColors:!0,side:We}),ce=[];for(let[c,h,_,b,I]of[[-52,34,52,88,.005],[-110,23,52,20,-.008],[-110,111,52,20,-.008],[162,40,88,32,-.04],[162,86,88,32,-.04],[22,17,36,48,-.042],[22,90,36,40,-.042]])for(let D=c+2;D<c+_;D+=4)for(let G=h+2;G<h+b;G+=4){if(Math.abs(D+8)<6.5&&Math.abs(G-78)<6.5)continue;let x=new xe(fe,Ae);x.rotation.y=n/2*Math.floor(W()*4),x.position.set(D,I,G),x.visible=!1,x.receiveShadow=!0,i.add(x),ce.push(x)}i.userData.grassAt=c=>{for(let h of ce){let _=c.distanceTo(h.position);h.visible=_<8.6,h.visible&&(h.scale.y=Math.min(1,(8.6-_)*.32))}};for(let c=0;c<940;c++){let h=-52+W()*50,_=W()<.5?33.3+W()*3:120+W()*2.7,b=W();if(b<.63)N(d,h,.014,_,.041,.006,.019,11247683,new Pe().setFromAxisAngle(s(0,1,0),W()*r));else{let I=.087+.085*W();U(h,I*.5,_,.0027,I,5403444);for(let D=0;D<5;D++)N(d,h+.015*Math.sin(D*1.257),I,_+.015*Math.cos(D*1.257),.013,.006,.013,b<.9?16775386:15251264);N(d,h,I+.005,_,.009,.008,.009,15443755)}}function Fe(c,h,_,b){let I=(b-2.76)/2;for(let D of[-1,1]){let G=c+D*(b-I)/2;K(G,h+1.37,_,I,2.74,1,1),y(G,h+.19,_+.12,I,.26,.07,H),S(G,_,I,.22);let x=c+D*1.38;y(x,h+1.38,_,.086,2.77,.21,q),y(x+D*.18,h+1.21,_+.21,.046,.76,.062,q);for(let C of[.9,1.53])y(x+D*.18,h+C,_+.14,.049,.045,.17,q);for(let C=0;C<6;C++)y(G+D*(C-2.5)*.14,h+1.49,_+.15,.068,.051,.023,tt)}y(c,h+3,_,b,.61,.26,J),y(c,h+2.7,_+.1,2.8,.036,.18,"bulb"),y(c,h+.02,_,2.81,.038,1.26,3621954);for(let D=-7;D<8;D++)y(c,h+.044,_+.08*D,2.81,.012,.024,5858403)}function Se(c,h,_,b,I,D,G="#fff7d9",x="#184843"){It(c,h,_,b,I,(C,B)=>{C.fillStyle=x,C.fillRect(0,0,B,B),C.scale(I/b,1),C.fillStyle=G,C.textAlign="center",C.textBaseline="middle",C.font="600 "+Math.min(296,430*b/(I*D.length))+"px Microsoft YaHei, sans-serif",C.fillText(D,B*b/I/2,263,B*b/I*.91)})}l.room=new dn;for(let c of["room","oak","felt","pearl"]){let h=l[c],_=h.onBeforeCompile;h.customProgramCacheKey=()=>c,h.onBeforeCompile=function(b){_.call(this,b),b.vertexShader=`varying vec3 interiorPt;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
interiorPt=(instanceMatrix*vec4(position,1.)).xyz;`),b.uniforms.floorShade={value:on},b.fragmentShader=`uniform sampler2D floorShade;varying vec3 interiorPt;
`+b.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 p=interiorPt;
   float fall=.5+.5*cos(p.x*1.57)*cos(p.z*1.57);
   float up=.5+.5*(inverseTransformDirection(normal,viewMatrix)).y;
   if((p.x< -141.74&&p.x> -154.6&&abs(p.z-78.)<12.1)||(abs(p.x+69.)<13.2&&p.z<8.1&&p.z> -9.1)||(p.x>294.4&&p.x<336.&&abs(p.z+28.)<12.1)){
    outgoingLight=outgoingLight*.51+diffuseColor.rgb*vec3(1.,.895,.762)*(.26+.29*up+.19*fall);
   }
   ${c==="pearl"||c==="felt"?"outgoingLight*=.26+.74*texture2D(floorShade,(p.xz+vec2(256.))/640.).r;":""}
   #include <opaque_fragment>`)}}function Gs(c,h,_,b,I,D,G){if(typeof G=="string")return y(c,h,_,b,I,D,G);N(u,c,h,_,b,I,D,"room"),a.get(u.id+"room").rows.at(-1)[1].setHex(G)}let Nt=Gs;function Oe(c,h,_,b,I,D,G){Nt(c,h+I/2,_,b,I,D,G),S(c,_,b,D)}function Tn(c,h,_){U(c,h+.29,_,.278,.56,13282182),U(c,h+.57,_,.31,.08,tt),U(c,h+.608,_,.268,.024,4799799);for(let b=0;b<24;b++){let I=b*2.4,D=.16+.31*W(),G=.4+W()*.72,x=s(Math.sin(I)*D,G,Math.cos(I)*D);N(ee,c+x.x/2,h+.61+G/2,_+x.z/2,.083,x.length()*.52,.037,[3368515,6723910,8626753][b%3],new Pe().setFromUnitVectors(s(0,1,0),x.normalize()))}S(c,_,.57,.57)}function Ti(c,h,_,b,I){Nt(c,h+.45,_,.49,.073,.485,I),Nt(c,h+.72,_+.218*b,.485,.479,.065,I);for(let D of[-1,1])Nt(c+.194*D,h+.224,_,.035,.442,.376,H),Nt(c+.194*D,h+.04,_,.055,.061,.488,J)}function wi(c,h,_,b,I,D){let G=I-h/2;Nt(0,_-.09,G,c,.2,h,"pearl"),Nt(0,_+b+.09,G,c,.18,h,14801870),D&&Nt(0,_+.018,G,c-1.6,.012,h-1.3,"felt");for(let x of[-1,1]){Oe(x*c/2,_,G,.19,b,h,15525590),Nt(x*(c/2-.11),_+.68,G,.049,1.33,h,"oak"),Nt(x*(c/2-.148),_+.09,G,.058,.18,h,H);for(let C=1;C<h;C+=2)Nt(x*(c/2-.14),_+b*.56,I-C,.13,b*.88,.087,11838088)}for(let x=-c/2+.6;x<c/2;x+=.64)Nt(x,_+b-.01,G,.043,.065,h,11509644);for(let x=-8;x<=8;x+=4)for(let C=1.8;C<h;C+=3.9)Nt(x,_+b-.16,I-C,2.93,.26,.43,10261901),Nt(x,_+b-.299,I-C,2.84,.034,.35,"bulb")}z(-130,78,n/2,()=>{wi(24,11.75,4.64,5.72,-12.12,!1),Nt(0,4.64-2.4,-20.91,24,4.59,5.82,"lime"),Nt(0,4.64+3.42,-14.93,24,.22,5.45,15391948);for(let h of[-1,1])Se(2.88*h,4.64+3.05,-11.797,3.95,.48,"\u56FE \u4E66 \u9986   /   LIBRARY");for(let h=-10;h<=10;h+=2){Nt(h,4.64+3.29,-14.95,.14,.05,5.18,"bulb");for(let _ of[-1,1])Nt(h+.127*_,4.64+3.27,-14.95,.085,.11,5.18,"oak")}for(let h of[-1,1]){z(2.88*h,-12.32,n,()=>Se(0,4.64+2.99,.04,2.52,.44,"\u2191  \u51FA \u53E3   EXIT"));for(let _=0;_<2;_++){let b=h*(6.03+_*4.13);U(b,4.64+2.84,-17.76,.268,5.68,"base"),U(b,4.64+.22,-17.76,.34,.44,kt),S(b,-17.76,.58,.58)}Tn(h*5.76,4.64,-14.15),Tn(h*10.86,4.64,-22.87);for(let _=0;_<2;_++){let b=h*8.35,I=-15-_*6.03;Nt(b,4.64+.733,I,4.17,.1,1.38,"oak"),S(b,I,4.26,2.44);for(let D of[-1,1]){Nt(b+D*1.87,4.64+.356,I,.116,.721,1.22,H);for(let G=-1;G<=1;G++)Ti(b+G*1.25,4.64,I+D*.946,D,3305571),Nt(b+G*1.25,4.64+.811,I+D*.38,.34,.047,.238,G===1?9718326:tt),Nt(b+G*1.25,4.64+.84,I+D*.38,.328,.016,.211,16774873)}Nt(b,4.64+1.285,I,3.8,.087,.21,3889489),Nt(b,4.64+1.235,I,3.66,.033,.187,"bulb");for(let D of[-1,1])Nt(b+D*1.74,4.64+1.01,I,.035,.53,.035,kt);_===1&&V(b,4.64,I+.94,n,!0)}}Oe(0,4.64,-23.81,24,5.7,.17,15591382);for(let h=-5;h<=5;h++){let _=h*1.81;Nt(_,4.64+1.24,-23.49,1.8,2.48,.49,"oak"),Nt(_,4.64+1.24,-23.224,1.7,2.3,.043,4601642);for(let b=0;b<6;b++){let I=4.718999999999999+.386*b;Nt(_,I,-23.117,1.79,.049,.38,"oak");for(let D=0;D<23;D++){let G=_-.78+D*.071,x=.231+W()*.117,C=-23.068+W()*.05;Nt(G,I+.025+x/2,C,.046+W()*.022,x,.207,[12347720,2640224,3830124,15719340,7505290,9778482,4610178][Math.floor(W()*7)]),Nt(G,I+.087,C+.105,.045,.023,.006,tt)}}}Se(0,4.64+3.49,-23.68,5.43,.72,"\u96C1\u6816\u9986\u3000\xB7\u3000\u9605\u89C8\u533A"),Oe(0,4.64,-17.58,3.26,1.04,1.08,"oak");for(let h=-14;h<=14;h++)Nt(h*.107,4.64+.52,-17.024,.044,.89,.05,8736820);Nt(0,4.64+1.07,-17.58,3.36,.095,1.19,tt),Se(0,4.64+.69,-16.975,2.03,.338,"\u54A8 \u8BE2\u3000 INFORMATION");for(let h of[-.91,.91])Nt(h,4.64+1.385,-17.64,.49,.33,.057,3426378),Nt(h,4.64+1.21,-17.64,.063,.24,.07,H);V(.25,4.64,-18.54,0)}),z(-69,8,0,()=>{wi(26,16.55,.78,4.12,-.34,!1),Oe(0,.78,-16.82,26,4.14,.23,15130826),Se(0,3.79,-.082,3.87,.43,"\u6559\u4E00\u697C\u3000 /\u3000 \u6559\u5BA4"),z(0,-.56,n,()=>Se(0,3.8,.01,2.2,.395,"\u2191  \u51FA \u53E3   EXIT"));for(let h of[-1,1]){Nt(h*7.7,.78+2.01,-1.08,10.5,4.19,.14,14998212),Tn(h*3.15,.78,-1.95),Tn(h*10.9,.78,-15.7),Nt(h*5.96,.78+1.9,-16.61,5.41,2.45,.162,q),Nt(h*5.96,.78+1.9,-16.51,5.29,2.33,.083,2180931),Nt(h*5.96,.78+.752,-16.416,5.35,.064,.219,H);for(let _=-2;_<=2;_++)Nt(h*5.96+_*.58,.78+.805,-16.388,.11,.018,.026,tt);for(let _=0;_<7;_++){let b=-3.69-_*1.41;for(let I of[0,1]){let D=h*(3.24+5*I);S(D,b+.28,3.53,1.04),Nt(D,.78+.791,b,3.57,.069,.564,"oak"),Nt(D,.78+.549,b-.237,3.47,.41,.045,11966066);for(let G of[-1,1])Nt(D+G*1.55,.78+.38,b,.058,.756,.487,H);for(let G=-1;G<=1;G++)Ti(D+G*1.11,.78,b+.62,1,5664632),W()<.19&&(V(D+G*1.11,.78-.068,b+.62,n,!0),Nt(D+G*1.11,.78+.845,b,.32,.028,.23,16050644))}}Oe(h*5.07,.78,-14.91,1.65,1.03,.78,"oak"),Nt(h*5.07,.78+1.04,-14.91,1.77,.087,.876,H),A([h*5.07,.78+1.07,-14.91],[h*5.07+.17,.78+1.41,-14.94],.016,H)}Nt(0,.78+2,-16.55,6.3,3.38,.134,3621707),Nt(0,.78+3.78,-16.37,6.49,.165,.237,q),It(0,.78+2,-16.459,6.07,3.17,(h,_)=>{h.fillStyle="#e8f1ec",h.fillRect(0,0,_,_),h.fillStyle="#204951",h.fillRect(0,0,_,102),h.fillStyle="#ffffff",h.font="bold 34px Microsoft YaHei",h.fillText("\u5927\u5B66\u7269\u7406    /    \u6CE2\u7684\u53E0\u52A0",22,64),h.strokeStyle="#9aa9af",h.lineWidth=1;for(let b=0;b<18;b++)h.beginPath(),h.moveTo(24+27*b,145),h.lineTo(24+27*b,400),h.stroke();for(let b=0;b<10;b++)h.beginPath(),h.moveTo(24,150+27*b),h.lineTo(483,150+27*b),h.stroke();for(let b=0;b<3;b++){h.strokeStyle=["#de8046","#257d8e","#173a5b"][b],h.lineWidth=3,h.beginPath();for(let I=0;I<459;I++){let D=Math.sin(I*.06),G=Math.sin(I*.074);h.lineTo(I+24,273+56*[D,G,D+G][b])}h.stroke()}h.fillStyle="#284554",h.font="28px Georgia",h.fillText("y(t)  =  sin(\u03C9\u2081t)  +  sin(\u03C9\u2082t)",98,465)}),Nt(0,.78+3.55,-8,.63,.21,.43,tt),U(0,.78+3.86,-8,.043,.55,H)}),z(296,-28,-n/2,()=>{wi(24,41.33,1.48,11.38,1.48,!0),Se(0,4.55,1.64,4.78,.43,"\u5B66\u751F\u793C\u5802   /   AUDITORIUM");for(let h of[-1,1]){Nt(h*8.38,3,.04,7.16,6,.18,"oak"),z(h*2.4,-.28,n,()=>Se(0,4.43,.02,2.64,.51,"\u2191  \u51FA \u53E3   EXIT")),Tn(h*6,1.48,-1.57);for(let _=0;_<13;_++){let b=-2.5-_*2.76;Nt(h*11.79,1.48+5.38,b,.31,10.68,2.58,"oak"),Nt(h*11.59,1.48+4.86,b,.091,3.45,.14,"bulb");for(let I=-3;I<=3;I++)Nt(h*11.611,1.48+2.63,b+.33*I,.07,5.26,.064,8671282)}for(let _=0;_<16;_++){let b=-5.6-_*1.41;for(let I=0;I<10;I++){let D=h*(3.84+I*.76);Ti(D,1.48,b,1,8987700),Nt(D,1.48+.858,b+.218,.608,.676,.202,10827577),Nt(D,1.48+.504,b,.615,.156,.544,11284532),Nt(D+h*.347,1.48+.622,b,.091,.104,.616,8279094),W()<.117&&V(D,1.48+.026,b,n,!0)}S(h*7.27,b,7.63,.66)}for(let _=0;_<28;_++)U(h*(7.5+_*.154),1.48+5.22,-33.77+.124*Math.cos(_),.156,10.4,_%2?7414576:10167349);for(let _=0;_<4;_++)Nt(h*8.34,1.48+7.7-.59*_,-32.87,.864,.558,.553,J)}Oe(0,1.48,-35.5,23.91,.896,8.82,"oak");for(let h=0;h<6;h++)Oe(0,1.48,-31.1+.34*h,6,(6-h)*.15,.35,"oak");Nt(0,1.48+5.8,-36,16.3,8.5,.32,J),Nt(0,1.48+5.8,-35.8,15.91,8.24,.09,2572379),Se(0,1.48+6.22,-35.72,12.6,2.21,"\u96C1 \u6816 \u6E56\u3000\xB7\u3000\u5B66 \u672F \u8BB2 \u5EA7","#f6ead5","#213952"),Se(0,1.48+4.28,-35.72,9.6,.94,"Y A N Q I    L A K E    /    L E C T U R E","#e7bc81","#213952"),Nt(0,1.48+10.08,-33.83,23.86,2.34,.436,7807027);for(let h=-7;h<=7;h++)U(h*1.4,1.48+8.71,-32.86,.162,.5,H),U(h*1.4,1.48+8.44,-32.86,.141,.049,"bulb");Nt(5.91,1.48+1.46,-32.69,1.04,1.13,.74,"oak"),Nt(5.91,1.48+2.05,-32.69,1.27,.061,.83,J)});let on=p((c,h)=>{c.fillStyle="#fff",c.fillRect(0,0,h,h),c.scale(h/640,h/640),c.translate(256,256);for(let[_,b,I,D]of o){if(I-_>49&&D-b>79||_>245&&b>36&&b<129)continue;let G=I-_>4&&D-b>4?3.6:1.42;for(let x=1;x<=7;x++){let C=G*x/7-.32;c.fillStyle="rgba(17,21,25,"+(.115-.011*x)+")",c.fillRect(_-C,b-C,I-_+2*C,D-b+2*C)}}},2048);on.flipY=!1,on.colorSpace=_n,on.wrapS=on.wrapT=Ln;for(let c of["slab","road","grass","tile","base","lime","brick"]){let h=l[c],_=h.onBeforeCompile;h.onBeforeCompile=b=>{_(b),b.uniforms.contactMap={value:on},b.fragmentShader=`uniform sampler2D contactMap;
`+b.fragmentShader.replace("#include <alphamap_fragment>",`
  float occ=texture2D(contactMap,(surfaceP.xz+vec2(256.))/640.).r;
  diffuseColor.rgb*=mix(occ,1.,smoothstep(.13,2.22,surfaceP.y));
  #include <alphamap_fragment>
  `)}}for(let{g:c,mat:h,rows:_}of a.values()){let b=new Map;for(let I of _){let D=I[0].elements,G=Math.floor(D[12]/94)+"/"+Math.floor(D[14]/94);he.has(I)&&(G="walking"),b.has(G)||b.set(G,[]),b.get(G).push(I)}for(let I of b.values()){let D=new zr(c,h,I.length);I.forEach(([G,x],C)=>{D.setMatrixAt(C,G),D.setColorAt(C,x)}),he.has(I[0])?(D.frustumCulled=!1,D.instanceMatrix.setUsage(eh),I.forEach((G,x)=>{let{actor:C,limb:B}=he.get(G),Y=new oe().makeRotationY(C.r).setPosition(C.x,0,C.z).invert().multiply(G[0]);C.parts.push({mesh:D,i:x,limb:B,base:Y})})):D.castShadow=!0,D.receiveShadow=!0,i.add(D)}}for(let c=0;c<3;c++){let h=new fn(1,1,320,7),_=h.attributes.position;for(let b=0;b<_.count;b++){let I=_.getX(b)*r,D=_.getY(b)+.5,G=435+130*c+216*D+12*e(),x=59+39*c+20*Math.sin(7*I+c)+12*Math.cos(16*I+3*c)+7*Math.sin(31*I)+6*e();_.setXYZ(b,G*Math.cos(I),D*x-12,G*Math.sin(I))}h.computeVertexNormals(),i.add(new xe(h,new dn({color:[2706487,2707544,3428457][c],flatShading:!0,side:We})))}return o}var ls=$("stage"),bn=new Nr({canvas:ls,antialias:!0,powerPreference:"high-performance"}),Qe=new Or,Le=new ke(55,1,.13,1600);Qe.fog=new Fr(14543600,.00153);var rn=new jr(16773591,3.01);rn.position.set(110,119,146);rn.castShadow=!0;Object.assign(rn.shadow.camera,{left:-215,right:215,bottom:-192,top:192,near:.1,far:550});rn.shadow.mapSize.setScalar(Math.min(bn.capabilities.maxTextureSize,innerWidth<750?2048:4096));rn.shadow.normalBias=.052;rn.shadow.bias=-9e-5;bn.shadowMap.enabled=!0;bn.shadowMap.type=dl;bn.shadowMap.autoUpdate=!1;bn.shadowMap.needsUpdate=!0;var so=new Kr(14938623,16248293,1.41);Qe.add(rn,so);var ro=new xe(new ns(1190,48,32),new nn({uniforms:{skyTime:{value:0},sunVector:{value:rn.position.clone().normalize()}},side:Ne,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
}`}));Qe.add(ro);var ug=mh(Qe),Mn=nh.clamp;Qe.userData.reflections(bn);setInterval(()=>{Qe.userData.setHands(),je=!0},3e4);var vh=[["\u5E7F\u573A",-56,87,-.61,.16,"M2 20h20M4 16h16M6 12h12M12 12V2l7 2-7 3"],["\u949F\u697C",13,36,.347,.48,"M6 22V3l12-1v20M4 22h16M9 12h6M10 15v4M14 15v4M15 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 5.7V7l1 .5"],["\u56FE\u4E66\u9986",-83,81,Math.PI/2,.075,"M2 21h20M4 18V6h16v12M2 3h20M7 6v12M17 6v12M10 18v-6h4v6"],["\u6559\u4E00\u697C",-69,35,0,.04,"M2 21h20M4 21V4h16v17M8 8h1m6 0h1M8 12h1m6 0h1M10 21v-5h4v5"],["\u56FD\u79D1\u5927\u6865",37,-12,-Math.PI/2,.084,"M2 17h20M2 16Q12 -4 22 16M7 10v10M17 10v10M12 7v10"],["\u4E1C\u533A",266,28,-.74,.16,"M2 20h20M4 20V9l9-5v16M13 10h7v10M8 11v1m0 3v1m8-3v3"]],Me=!1,Pl=-1,me=0,Te=52,bi=0,zs=.32,vi=.79,yi=.367,cs=172,Mi=-59,Si=38,je=!0,yn={},kn=new Map,xi=null,Cl=0,Rl=()=>matchMedia("(max-width:740px),(pointer:coarse)").matches,Sn=[["\u949F\u76D8\u4E0E\u949F\u5BA4",0,39.43,0,.17,-.028,20.4,8.4,31,3.15],["\u9542\u7A7A\u7816\u683C",0,21,0,.365,-.24,27,8,43,3.15],["\u56FE\u4E66\u9986\u53F0\u9636",-130,4.52,78,1.87,.12,29,15.4,40,.55],["\u5165\u53E3\u96E8\u68DA",-141.8,6.75,78,1.69,.008,10,5.7,17,.45],["\u4E2D\u5EAD\u56DE\u5ECA",-174,7.67,78,1.14,.18,20,10,22,.45],["\u6559\u4E00\u697C\u67F1\u5ECA",-48,7,8,1.04,.016,29,8,40,.25],["\u6865\u62F1\u8282\u70B9",65,14.3,-12,.81,.28,23,13,40,3.14],["\u793C\u5802\u897F\u4FA7",296,9,-28,-1.31,.22,48,17,63,.33],["\u949F\u5BA4\u94DC\u949F",0,36.98,0,.02,.06,7.7,5.4,16,3.15],["\u897F\u4FA7\u5F15\u6865",26,3.2,-12,-1.06,.22,21,14,32,.43],["\u5E7F\u573A\u82B1\u575B",-80,1.21,45.6,.63,.145,11.2,7.8,17,.8],["\u8349\u53F6\u4E0E\u91CE\u82B1",-31,.15,34.17,-.28,.138,1.65,.81,4.6,2.98],["\u6811\u4E0B\u5C0F\u61A9",-99,.94,46,.33,.122,5.2,2.3,7.2,.55]],le=-1,yh=!1,oo=0,ks=0,Vs=0;function Hs(i){co(),le<0&&(yh=Me),le=(i+Sn.length)%Sn.length,Me=!1;let t=Sn[le];ks=t[4],Vs=t[5],oo=t[6],$("which").textContent=le+1+" / "+Sn.length+"\u3000"+t[0],je=!0,lo()}function Ll(){le<0||(le=-1,Me=yh,je=!0,lo())}$("inspect").onclick=()=>Hs(Me&&[0,0,2,5,6,7][Pl]||0);$("prev").onclick=()=>Hs(le-1);$("next").onclick=()=>Hs(le+1);$("exit").onclick=Ll;function Mh(i){le>=0?oo=Mn(oo*i,Sn[le][7],Sn[le][8]):Me?hs=Mn(hs*i,.34,1.15):cs=Mn(cs*i,47,390),je=!0}var hs=1;function fg(){let[,i,t,e]=Sn[le],n=oo*(Le.aspect<1?1.27:1);le==4&&(n=Math.min(19,n));let s=n*Math.cos(Vs);Le.position.set(i+s*Math.sin(ks),t+n*Math.sin(Vs),e+s*Math.cos(ks)),Le.lookAt(i,t,e),Le.fov=Le.aspect<1?65:47}var Il=[["\u56FE\u4E66\u9986",-143.72,81,Math.PI/2-.191,-.04,-134,81,-Math.PI/2],["\u6559\u4E00\u697C",-69,6.12,0,-.04,-69,13,Math.PI],["\u5B66\u751F\u793C\u5802",297.8,-25.6,-Math.PI/2+.083,.09,287,-25.6,Math.PI/2]];function Dl(){return!Me||le>=0?-1:me<-142.16&&me>-154&&Math.abs(Te-78)<12?0:Te<7.67&&Te>-9&&Math.abs(me+69)<13?1:me>294.6&&me<336&&Math.abs(Te+28)<12?2:-1}function ao(i){$("rooms").classList.toggle("open",i),$("choices").hidden=!i,$("inside").setAttribute("aria-expanded",String(i))}function Sh(i,t=!1){let e=Il[i];ho(!0,[2,3,5][i]),me=e[t?5:1],Te=e[t?6:2],bi=e[t?7:3],zs=t?0:e[4],ao(!1),je=!0}$("inside").onclick=()=>{let i=Dl();i>=0?Sh(i,!0):ao($("choices").hidden)};$("choices").querySelectorAll("button").forEach((i,t)=>i.onclick=()=>Sh(t));function bh(){bn.setPixelRatio(Math.min(devicePixelRatio,1.55)),bn.setSize(innerWidth,innerHeight,!1),Le.aspect=innerWidth/innerHeight,je=!0,lo()}function lo(){$("rooms").hidden=le>=0||mapped,ao(!1),$("detailbar").hidden=le<0||mapped,$("inspect").hidden=le>=0||mapped,$("dock").hidden=le>=0||mapped,$("comp").hidden=le>=0||mapped,$("time3").hidden=mapped,document.body.classList.toggle("walking",Me),$("air").classList.toggle("sel",!Me),$("walk").classList.toggle("sel",Me),[...$("dock").children].forEach((i,t)=>i.classList.toggle("sel",Me&&t==Pl)),$("tip").textContent=le>=0?Rl()?"\u62D6\u52A8\u73AF\u7ED5 \xB7 \u53CC\u6307\u7F29\u653E":"\u62D6\u52A8\u73AF\u7ED5\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u65B9\u5411\u952E\u5207\u6362\u3000\xB7\u3000Esc \u8FD4\u56DE":Me?"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u89C6\u3000\xB7\u3000\u6EDA\u8F6E\u53D8\u7126\u3000\xB7\u3000Shift \u5FEB\u8D70":Rl()?"\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u5730\u6807\u6B65\u884C":"\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000WASD \u5E73\u79FB\u3000\xB7\u3000\u70B9\u51FB\u5730\u6807\u6B65\u884C"}function co(){yn={},kn.clear(),xi=null,document.querySelectorAll(".on").forEach(i=>i.classList.remove("on"))}function ho(i,t=-1){Ll(),hs=1,co(),mapped&&showMap(!1),t>=0&&(Pl=t,[,me,Te,bi,zs]=vh[t]),i||(Me?(Mi=me,Si=Te,vi=bi,yi=.55,cs=112):(Mi=-59,Si=38,vi=.79,yi=.367,cs=172)),Me=i,je=!0,lo()}$("air").onclick=()=>ho(!1);$("walk").onclick=()=>ho(!0,Me?1:-1);vh.forEach(([i,,,,,t],e)=>{let n=document.createElement("button");n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>'+i,n.onclick=()=>ho(!0,e),$("dock").append(n)});for(let[i,t,e]of[["w",0,"\u524D\u8FDB"],["a",-90,"\u5DE6\u79FB"],["s",180,"\u540E\u9000"],["d",90,"\u53F3\u79FB"]]){let n=document.createElement("button");n.setAttribute("aria-label",e),n.innerHTML='<svg style="transform:rotate('+t+'deg)" viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8"/></svg>',n.onpointerdown=s=>{n.setPointerCapture(s.pointerId),yn[i]=!0,n.classList.add("on")},n.onlostpointercapture=n.onpointercancel=n.onpointerup=()=>{yn[i]=!1,n.classList.remove("on")},$("pad").append(n)}window.onkeydown=i=>{if(!mapped){if(i.key=="Escape"&&Ll(),le>=0){i.key=="ArrowLeft"&&Hs(le-1),i.key=="ArrowRight"&&Hs(le+1);return}yn[i.key.toLowerCase()]=!0}};window.onkeyup=i=>yn[i.key.toLowerCase()]=!1;window.onblur=co;document.addEventListener("pausewalk",co);var Th=()=>{let[i,t]=kn.values();return Math.hypot(i.clientX-t.clientX,i.clientY-t.clientY)};ls.onpointerdown=i=>{ls.setPointerCapture(i.pointerId),kn.set(i.pointerId,i),xi=i,kn.size===2&&(Cl=Th())};ls.onlostpointercapture=i=>{kn.delete(i.pointerId),xi=[...kn.values()][0]};ls.onpointermove=i=>{if(!xi||!kn.has(i.pointerId))return;kn.set(i.pointerId,i);let t=(i.clientX-xi.clientX)*.005,e=(i.clientY-xi.clientY)*.005;if(kn.size==2){let n=Th();Mh(Cl/Math.max(1,n)),Cl=n}else if(le>=0){let n=Sn[le];ks=Mn(ks-t,n[4]-n[9],n[4]+n[9]),Vs=Mn(Vs+e,[-.61,-.61,-.084,-.084,.06,-.062,-.035,-.08,-.09,-.07,-.09,.044,.011][le],[.82,.82,.52,.12,.7,.37,.82,.82,.22,.49,.39,.77,.49][le])}else Me?(bi-=t*hs,zs=Mn(zs-e*hs,-1.36,1.49)):(vi-=t,yi=Mn(yi+e,.27,1.53));xi=i,je=!0};ls.onwheel=i=>{Mh(Math.exp(i.deltaY*.001))};function gh(i,t){return i<-223||i>351||t<-102||t>192?!1:!ug.some(([e,n,s,r])=>i>e&&i<s&&t>n&&t<r)}function dg(){return me>288.9&&me<336&&Math.abs(Te+28)<11.9?Math.min(1.48,(me-288.9)*.435):me>=16&&me<=176&&Math.abs(Te+12)<4.2?Qe.userData.bridgeY(me)+.09:Math.abs(Te-78)<12&&me<-117.23&&me>-154?Math.min(4.64,(-117.23-me)*.364)+.07:Math.abs(me+8)<4.5&&Math.abs(Te-78)<4.5?.57:Math.abs(me+69)<13&&Te<11&&Te>-9&&(Te<8||Math.abs(me+69)<5.3)?Math.min(.8,(11-Te)*.346):0}var wh=[["\u65E5\u95F4",16773591,3.01,14938623,16248293,1.41,14543600,110,119,146,0],["\u5915\u7167",16757879,3.43,12769008,16760215,1.12,15780016,-170,68,109,.19],["\u84DD\u8C03",9747455,.67,9810943,6322094,.82,3689584,-124,165,-78,1]];function Eh(i){let[t,e,n,s,r,o,a,l,u,f,d]=wh[i];rn.color.setHex(e),rn.intensity=n,rn.position.set(l,u,f),so.color.setHex(s),so.groundColor.setHex(r),so.intensity=o,Qe.fog.color.setHex(a),Qe.userData.night(d),ro.material.uniforms.skyTime.value=i,ro.material.uniforms.sunVector.value.copy(rn.position).normalize(),bn.shadowMap.needsUpdate=!0,$("time3").querySelectorAll("button").forEach((p,g)=>{p.classList.toggle("sel",g===i),p.setAttribute("aria-pressed",i==g?"true":"false")}),je=!0}wh.forEach(([i],t)=>{let e=document.createElement("button");e.textContent=i,e.onclick=()=>Eh(t),$("time3").append(e)});Eh(0);function Ah(){if(le>=0)fg();else if(Me)Le.position.set(me,1.68+dg(),Te),Le.rotation.set(zs,bi,0,"YXZ"),Le.fov=hs*(Rl()?82:71);else{let e=cs*(Le.aspect<1?1.53:1);Le.position.set(Mi+e*Math.cos(yi)*Math.sin(vi),Math.max(32,9+e*Math.sin(yi)),Si+e*Math.cos(yi)*Math.cos(vi)),Le.lookAt(Mi,9,Si),Le.fov=Le.aspect<1?74:54}$("loc").setAttribute("cx",le>=0?Sn[le][1]:Me?me:Mi),$("loc").setAttribute("cy",le>=0?Sn[le][3]:Me?Te:Si),$("comp").style.transform="rotate("+(Me?bi:vi)+"rad)",ro.position.copy(Le.position),Le.updateProjectionMatrix();let i=Dl(),t=i<0?"\u8FDB\u5165\u5BA4\u5185":"\u8D70\u51FA"+Il[i][0];$("entry").textContent!==t&&(ao(!1),$("entry").textContent=t,document.querySelector("header small").textContent=i<0?"\u5317\u4EAC\u6000\u67D4 \xB7 \u975E\u5B98\u65B9\u6837\u6BB5":Il[i][0]+" \xB7 \u5185\u9970\u793A\u610F"),Qe.userData.grassAt(Le.position),bn.render(Qe,Le),je=!1}var _h=performance.now(),xh=0,pg=matchMedia("(prefers-reduced-motion: reduce)");Qe.userData.animateVisitors(0);function Ch(i){let t=Mn((i-_h)/1e3,0,.1);if(_h=i,!mapped){let e=+!!yn.w-+!!yn.s,n=+!!yn.d-+!!yn.a,s=Me?bi:vi,r=t*(Me?yn.shift?10:4.6:cs*.46)/(Math.hypot(e,n)||1);if(e||n){let o=r*(n*Math.cos(s)-e*Math.sin(s)),a=r*(-e*Math.cos(s)-n*Math.sin(s));if(Me){let l=Math.ceil(r/.18);for(let u=0;u<l;u++)gh(me+o/l,Te)&&(me+=o/l),gh(me,Te+a/l)&&(Te+=a/l)}else Mi=Mn(Mi+o,-200,335),Si=Mn(Si+a,-95,170);je=!0}!pg.matches&&i-xh>80&&le<0&&Dl()<0&&!document.hidden&&(xh=i,Qe.userData.animateVisitors(i*.001),je=!0),je&&Ah()}requestAnimationFrame(Ch)}bh();window.onresize=bh;Ah();ready=!0;showMap(!1);requestAnimationFrame(Ch);})();
