(()=>{var Ul="170";var Uf=0,Qh=1,Ff=2;var pa=1,Of=2,Zn=3,Dn=0,kt=1,zt=2,Ri=0,Us=1,Qi=2,eu=3,tu=4,Bf=5,Ji=100,zf=101,kf=102,Hf=103,Vf=104,Gf=200,Wf=201,Xf=202,qf=203,bc=204,Ec=205,Yf=206,Zf=207,Kf=208,$f=209,Jf=210,jf=211,Qf=212,ep=213,tp=214,Tc=0,Ac=1,wc=2,zs=3,Rc=4,Cc=5,Ic=6,Pc=7,Fl=0,np=1,ip=2,Ln=0,sp=1,rp=2,op=3,ap=4,cp=5,lp=6,hp=7,nu="attached",up="detached",yd=300,ks=301,Hs=302,Lc=303,Dc=304,ma=306,Qn=1e3,$n=1001,Rr=1002,Ht=1003,Ol=1004;var Ds=1005;var Kt=1006,Er=1007;var Pn=1008;var ei=1009,vd=1010,Md=1011,Cr=1012,Bl=1013,es=1014,Mn=1015,Ur=1016,zl=1017,kl=1018,Vs=1020,Sd=35902,bd=1021,Ed=1022,ln=1023,Td=1024,Ad=1025,Fs=1026,Gs=1027,Hl=1028,Vl=1029,wd=1030,Gl=1031;var Wl=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,zc=37492,kc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Kc=37816,$c=37817,Jc=37818,jc=37819,Qc=37820,el=37821,Bo=36492,tl=36494,nl=36495,Rd=36283,il=36284,sl=36285,rl=36286;var Ws=2300,Xs=2301,Wa=2302,iu=2400,su=2401,ru=2402,dp=2500;var Cd=0,ga=1,Fr=2,fp=3200,pp=3201;var Xl=0,mp=1,Ti="",pt="srgb",Gt="srgb-linear",_a="linear",ft="srgb";var ps=7680;var ou=519,gp=512,_p=513,xp=514,Id=515,yp=516,vp=517,Mp=518,Sp=519,ol=35044;var au="300 es",Jn=2e3,zo=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,Tr=Math.PI/180,qs=180/Math.PI;function Sn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function ql(i,e){return(i%e+e)%e}function bp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ep(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function Tp(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function Ap(i,e=1){return e-Math.abs(ql(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ip(i,e){return i+Math.random()*(e-i)}function Pp(i){return i*(.5-Math.random())}function Lp(i){i!==void 0&&(cu=i);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dp(i){return i*Tr}function Np(i){return i*qs}function Up(i){return(i&i-1)===0&&i!==0}function Fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pd={DEG2RAD:Tr,RAD2DEG:qs,generateUUID:Sn,clamp:Bt,euclideanModulo:ql,mapLinear:bp,inverseLerp:Ep,lerp:Ar,damp:Tp,pingpong:Ap,smoothstep:wp,smootherstep:Rp,randInt:Cp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Op,setQuaternionFromProperEuler:Bp,normalize:ht,denormalize:vn},ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],S=s[4],x=s[7],A=s[2],w=s[5],b=s[8];return r[0]=o*_+a*v+c*A,r[3]=o*g+a*S+c*w,r[6]=o*m+a*x+c*b,r[1]=l*_+h*v+u*A,r[4]=l*g+h*S+u*w,r[7]=l*m+h*x+u*b,r[2]=d*_+f*v+p*A,r[5]=d*g+f*S+p*w,r[8]=d*m+f*x+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new qe;function Ld(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=Ir("canvas");return i.style.display="block",i}var lu={};function Sr(i){i in lu||(lu[i]=!0,console.warn(i))}function kp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var je={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hu=[.64,.33,.3,.6,.15,.06],uu=[.2126,.7152,.0722],du=[.3127,.329],fu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[Gt]:{primaries:hu,whitePoint:du,transfer:_a,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:uu,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:hu,whitePoint:du,transfer:ft,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:uu,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}});var ms,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=Ir("canvas")),ms.width=e.width,ms.height=e.height;let n=ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wp=0,Lt=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=Kt,o=Pn,a=ln,c=ei,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Sn(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=yd;Lt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(f+1)/2,A=(m+1)/2,w=(h+d)/4,b=(u+_)/4,P=(p+g)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=b/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Lt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ko(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*_,v=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,m*v);g=Math.sin(g*w)/A,a=Math.sin(a*w)/A}let x=a*v;if(c=c*g+d*x,l=l*g+f*x,h=h*g+p*x,u=u*g+_*x,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new D,mu=new nn,hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),so.subVectors(this.max,ur),gs.subVectors(e.a,ur),_s.subVectors(e.b,ur),xs.subVectors(e.c,ur),yi.subVectors(_s,gs),vi.subVectors(xs,_s),Wi.subVectors(gs,xs);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Wi.y,Wi.x,0];return!Za(t,gs,_s,xs,so)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,gs,_s,xs,so))?!1:(ro.crossVectors(yi,vi),t=[ro.x,ro.y,ro.z],Za(t,gs,_s,xs,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,io=new hn,gs=new D,_s=new D,xs=new D,yi=new D,vi=new D,Wi=new D,ur=new D,so=new D,ro=new D,Xi=new D;function Za(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Xp=new hn,dr=new D,Ka=new D,sn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Ka)),this.expandByPoint(dr.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new D,$a=new D,oo=new D,Mi=new D,Ja=new D,ao=new D,ja=new D,Ys=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$a.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub($a);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=Mi.dot(this.direction),c=-Mi.dot(oo),l=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(oo,d),f}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,s,r){Ja.subVectors(t,e),ao.subVectors(n,e),ja.crossVectors(Ja,ao);let o=this.direction.dot(ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let c=a*this.direction.dot(ao.crossVectors(Mi,ao));if(c<0)return null;let l=a*this.direction.dot(Ja.cross(Mi));if(l<0||c+l>o)return null;let h=-a*Mi.dot(ja);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,Yp)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Si.crossVectors(n,Qt),Si.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Si.crossVectors(n,Qt)),Si.normalize(),co.crossVectors(Qt,Si),s[0]=Si.x,s[4]=co.x,s[8]=Qt.x,s[1]=Si.y,s[5]=co.y,s[9]=Qt.y,s[2]=Si.z,s[6]=co.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],S=n[7],x=n[11],A=n[15],w=s[0],b=s[4],P=s[8],E=s[12],y=s[1],I=s[5],R=s[9],N=s[13],z=s[2],W=s[6],F=s[10],K=s[14],V=s[3],ne=s[7],$=s[11],ee=s[15];return r[0]=o*w+a*y+c*z+l*V,r[4]=o*b+a*I+c*W+l*ne,r[8]=o*P+a*R+c*F+l*$,r[12]=o*E+a*N+c*K+l*ee,r[1]=h*w+u*y+d*z+f*V,r[5]=h*b+u*I+d*W+f*ne,r[9]=h*P+u*R+d*F+f*$,r[13]=h*E+u*N+d*K+f*ee,r[2]=p*w+_*y+g*z+m*V,r[6]=p*b+_*I+g*W+m*ne,r[10]=p*P+_*R+g*F+m*$,r[14]=p*E+_*N+g*K+m*ee,r[3]=v*w+S*y+x*z+A*V,r[7]=v*b+S*I+x*W+A*ne,r[11]=v*P+S*R+x*F+A*$,r[15]=v*E+S*N+x*K+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=u*g*l-_*d*l+_*c*f-a*g*f-u*c*m+a*d*m,S=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,x=h*_*l-p*u*l+p*a*f-o*_*f-h*a*m+o*u*m,A=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,w=t*v+n*S+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=v*b,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*m-n*d*m)*b,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*m+n*c*m)*b,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*b,e[4]=S*b,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*b,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*b,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*b,e[8]=x*b,e[9]=(p*u*r-h*_*r-p*n*f+t*_*f+h*n*m-t*u*m)*b,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*m+t*a*m)*b,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*b,e[12]=A*b,e[13]=(h*_*s-p*u*s+p*n*d-t*_*d-h*n*g+t*u*g)*b,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*g-t*a*g)*b,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,v=c*l,S=c*h,x=c*u,A=n.x,w=n.y,b=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+x)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+S)*b,s[9]=(g-v)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);let l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Jn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,p;if(a===Jn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===zo)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,p,_;if(a===Jn)p=(o+r)*u,_=-2*u;else if(a===zo)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new D,xn=new Ve,qp=new D(0,0,0),Yp=new D(1,1,1),Si=new D,co=new D,Qt=new D,gu=new Ve,_u=new nn,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,xu=new D,vs=new nn,Wn=new Ve,lo=new D,fr=new D,Kp=new D,$p=new nn,yu=new D(1,0,0),vu=new D(0,1,0),Mu=new D(0,0,1),Su={type:"added"},Jp={type:"removed"},Ms={type:"childadded",child:null},Qa={type:"childremoved",child:null},St=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new bn,n=new nn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(fr,lo,this.up):Wn.lookAt(lo,fr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(Wn),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),Qa.child=e,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new D(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new D,Xn=new D,ec=new D,qn=new D,Ss=new D,bs=new D,bu=new D,tc=new D,nc=new D,ic=new D,sc=new rt,rc=new rt,oc=new rt,Ai=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Xn.subVectors(n,t),ec.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Xn),c=yn.dot(ec),l=Xn.dot(Xn),h=Xn.dot(ec),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Xn.subVectors(e,t),yn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),bs.subVectors(r,n),tc.subVectors(e,n);let c=Ss.dot(tc),l=bs.dot(tc);if(c<=0&&l<=0)return t.copy(n);nc.subVectors(e,s);let h=Ss.dot(nc),u=bs.dot(nc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ss,o);ic.subVectors(e,r);let f=Ss.dot(ic),p=bs.dot(ic);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(bs,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return bu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(bu,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=ql(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ac(o,r,e+1/3),this.g=ac(o,r,e),this.b=ac(o,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return je.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Bt(Ot.r*255,0,255))*65536+Math.round(Bt(Ot.g*255,0,255))*256+Math.round(Bt(Ot.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=pt){je.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ho);let n=Ar(bi.h,ho.h,t),s=Ar(bi.s,ho.s,t),r=Ar(bi.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Se;Se.NAMES=Dd;var jp=0,qt=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Sn(),this.name="",this.blending=Us,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vt=class extends qt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new D,uo=new ke,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ol,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}};var Go=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=0,cn=new Ve,cc=new St,Es=new D,en=new hn,pr=new hn,Pt=new D,bt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ld(e)?Wo:Go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(en.min,pr.min),en.expandByPoint(Pt),Pt.addVectors(en.max,pr.max),en.expandByPoint(Pt)):(en.expandByPoint(pr.min),en.expandByPoint(pr.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pt.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(e,l),Pt.add(Es)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,d=new ke,f=new ke,p=new ke,_=new D,g=new D;function m(P,E,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[P].add(_),a[E].add(_),a[y].add(_),c[P].add(g),c[E].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,E=v.length;P<E;++P){let y=v[P],I=y.start,R=y.count;for(let N=I,z=I+R;N<z;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new D,x=new D,A=new D,w=new D;function b(P){A.fromBufferAttribute(s,P),w.copy(A);let E=a[P];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(w,E);let I=x.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,E=v.length;P<E;++P){let y=v[P],I=y.start,R=y.count;for(let N=I,z=I+R;N<z;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new Ve,qi=new Ys,fo=new sn,Tu=new D,po=new D,mo=new D,go=new D,lc=new D,_o=new D,Au=new D,xo=new D,xt=class extends St{constructor(e=new bt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(lc.fromBufferAttribute(u,e),o?_o.addScaledVector(lc,h):_o.addScaledVector(lc.sub(t),h))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(fo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(fo,Tu)===null||qi.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,A=S;x<A;x+=3){let w=a.getX(x),b=a.getX(x+1),P=a.getX(x+2);s=yo(this,m,e,n,l,h,u,w,b,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=yo(this,o,e,n,l,h,u,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,A=S;x<A;x+=3){let w=x,b=x+1,P=x+2;s=yo(this,m,e,n,l,h,u,w,b,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,S=g+1,x=g+2;s=yo(this,o,e,n,l,h,u,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function e0(i,e,t,n,s,r,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Dn,a),c===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xo);return l<t.near||l>t.far?null:{distance:l,point:xo.clone(),object:i}}function yo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,po),i.getVertexPosition(c,mo),i.getVertexPosition(l,go);let h=e0(i,e,t,n,po,mo,go,Au);if(h){let u=new D;Ai.getBarycoord(Au,po,mo,go,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,c,l,u,new ke)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Ai.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}var ts=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function p(_,g,m,v,S,x,A,w,b,P,E){let y=x/b,I=A/P,R=x/2,N=A/2,z=w/2,W=b+1,F=P+1,K=0,V=0,ne=new D;for(let $=0;$<F;$++){let ee=$*I-N;for(let ue=0;ue<W;ue++){let _e=ue*y-R;ne[_]=_e*v,ne[g]=ee*S,ne[m]=z,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[m]=w>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ue/b),u.push(1-$/P),K+=1}}for(let $=0;$<P;$++)for(let ee=0;ee<b;ee++){let ue=d+ee+W*$,_e=d+ee+W*($+1),H=d+(ee+1)+W*($+1),J=d+(ee+1)+W*$;c.push(ue,_e,J),c.push(_e,H,J),V+=6}a.addGroup(f,V,E),f+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var n0={clone:Zs,merge:Xt},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends qt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new D,wu=new ke,Ru=new ke,wt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Ru),t.subVectors(Ru,wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,As=1,hl=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Ts,As,e,t);s.layers=this.layers,this.add(s);let r=new wt(Ts,As,e,t);r.layers=this.layers,this.add(r);let o=new wt(Ts,As,e,t);o.layers=this.layers,this.add(o);let a=new wt(Ts,As,e,t);a.layers=this.layers,this.add(a);let c=new wt(Ts,As,e,t);c.layers=this.layers,this.add(c);let l=new wt(Ts,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends Lt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ri});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Kt),new hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},hc=new D,r0=new D,o0=new qe,Kn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new sn,vo=new D,Pr=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],_=s[10],g=s[11],m=s[12],v=s[13],S=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,g-f,x-m).normalize(),n[1].setComponents(c+r,d+l,g+f,x+m).normalize(),n[2].setComponents(c+o,d+h,g+p,x+v).normalize(),n[3].setComponents(c-o,d-h,g-p,x-v).normalize(),n[4].setComponents(c-a,d-u,g-_,x-S).normalize(),t===Jn)n[5].setComponents(c+a,d+u,g+_,x+S).normalize();else if(t===zo)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ks=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let S=0;S<l;S++){let x=S*u-r;p.push(x,-v,0),_.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let S=v+l*m,x=v+l*(m+1),A=v+1+l*(m+1),w=v+1+l*m;f.push(S,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,a1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c2=`uniform sampler2D t2D;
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`uniform float scale;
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
}`,v2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,S2=`uniform vec3 diffuse;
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
}`,b2=`#define LAMBERT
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
}`,E2=`#define LAMBERT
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
}`,T2=`#define MATCAP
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
}`,A2=`#define MATCAP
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
}`,w2=`#define NORMAL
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
}`,R2=`#define NORMAL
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
}`,C2=`#define PHONG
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
}`,I2=`#define PHONG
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
}`,P2=`#define STANDARD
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
}`,L2=`#define STANDARD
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
}`,D2=`#define TOON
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
}`,N2=`#define TOON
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
}`,U2=`uniform float size;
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
}`,F2=`uniform vec3 diffuse;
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
}`,O2=`#include <common>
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
}`,B2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:_0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:v0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:w0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:k0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:e1,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:c1,lights_fragment_end:l1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:f1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:_1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:y1,morphinstance_vertex:v1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:b1,morphtarget_vertex:E1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:w1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:N1,opaque_fragment:U1,packing:F1,premultiplied_alpha_fragment:O1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:k1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:$1,specularmap_fragment:J1,specularmap_pars_fragment:j1,tonemapping_fragment:Q1,tonemapping_pars_fragment:e2,transmission_fragment:t2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:s2,uv_vertex:r2,worldpos_vertex:o2,background_vert:a2,background_frag:c2,backgroundCube_vert:l2,backgroundCube_frag:h2,cube_vert:u2,cube_frag:d2,depth_vert:f2,depth_frag:p2,distanceRGBA_vert:m2,distanceRGBA_frag:g2,equirect_vert:_2,equirect_frag:x2,linedashed_vert:y2,linedashed_frag:v2,meshbasic_vert:M2,meshbasic_frag:S2,meshlambert_vert:b2,meshlambert_frag:E2,meshmatcap_vert:T2,meshmatcap_frag:A2,meshnormal_vert:w2,meshnormal_frag:R2,meshphong_vert:C2,meshphong_frag:I2,meshphysical_vert:P2,meshphysical_frag:L2,meshtoon_vert:D2,meshtoon_frag:N2,points_vert:U2,points_frag:F2,shadow_vert:O2,shadow_frag:B2,sprite_vert:z2,sprite_frag:k2},he={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},In={basic:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([he.points,he.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([he.common,he.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([he.sprite,he.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([he.lights,he.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};In.physical={uniforms:Xt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Mo={r:0,b:0,g:0},Zi=new bn,H2=new Ve;function V2(i,e,t,n,s,r,o){let a=new Se(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?t:e).get(S)),S}function _(v){let S=!1,x=p(v);x===null?m(a,c):x&&x.isColor&&(m(x,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,S){let x=p(S);x&&(x.isCubeTexture||x.mapping===ma)?(h===void 0&&(h=new xt(new ts(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Zs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(S.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H2.makeRotationFromEuler(Zi)),h.material.toneMapped=je.getTransfer(x.colorSpace)!==ft,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xt(new Ks(2,2),new Nn({name:"BackgroundMaterial",uniforms:Zs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=je.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Mo,Nd(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:g}}function G2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,I,R,N,z){let W=!1,F=u(N,R,I);r!==F&&(r=F,l(r.object)),W=f(y,N,R,z),W&&p(y,N,R,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(y,I,R,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,R){let N=R.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let W=z[I.id];W===void 0&&(W={},z[I.id]=W);let F=W[N];return F===void 0&&(F=d(c()),W[N]=F),F}function d(y){let I=[],R=[],N=[];for(let z=0;z<t;z++)I[z]=0,R[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,I,R,N){let z=r.attributes,W=I.attributes,F=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let $=z[V],ee=W[V];if(ee===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function p(y,I,R,N){let z={},W=I.attributes,F=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let $=W[V];$===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),z[V]=ee,F++}r.attributes=z,r.attributesNum=F,r.index=N}function _(){let y=r.newAttributes;for(let I=0,R=y.length;I<R;I++)y[I]=0}function g(y){m(y,0)}function m(y,I){let R=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;R[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),z[y]!==I&&(i.vertexAttribDivisor(y,I),z[y]=I)}function v(){let y=r.newAttributes,I=r.enabledAttributes;for(let R=0,N=I.length;R<N;R++)I[R]!==y[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function S(y,I,R,N,z,W,F){F===!0?i.vertexAttribIPointer(y,I,R,z,W):i.vertexAttribPointer(y,I,R,N,z,W)}function x(y,I,R,N){_();let z=N.attributes,W=R.getAttributes(),F=I.defaultAttributeValues;for(let K in W){let V=W[K];if(V.location>=0){let ne=z[K];if(ne===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let $=ne.normalized,ee=ne.itemSize,ue=e.get(ne);if(ue===void 0)continue;let _e=ue.buffer,H=ue.type,J=ue.bytesPerElement,ce=H===i.INT||H===i.UNSIGNED_INT||ne.gpuType===Bl;if(ne.isInterleavedBufferAttribute){let le=ne.data,Ie=le.stride,Be=ne.offset;if(le.isInstancedInterleavedBuffer){for(let He=0;He<V.locationSize;He++)m(V.location+He,le.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let He=0;He<V.locationSize;He++)g(V.location+He);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let He=0;He<V.locationSize;He++)S(V.location+He,ee/V.locationSize,H,$,Ie*J,(Be+ee/V.locationSize*He)*J,ce)}else{if(ne.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)m(V.location+le,ne.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<V.locationSize;le++)g(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let le=0;le<V.locationSize;le++)S(V.location+le,ee/V.locationSize,H,$,ee*J,ee/V.locationSize*le*J,ce)}}else if(F!==void 0){let $=F[K];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}v()}function A(){P();for(let y in n){let I=n[y];for(let R in I){let N=I[R];for(let z in N)h(N[z].object),delete N[z];delete I[R]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let R in I){let N=I[R];for(let z in N)h(N[z].object),delete N[z];delete I[R]}delete n[y.id]}function b(y){for(let I in n){let R=n[I];if(R[y.id]===void 0)continue;let N=R[y.id];for(let z in N)h(N[z].object),delete N[z];delete R[y.id]}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function W2(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let P=b===Ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ei&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Mn&&!P)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function q2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,S=v*4,x=m.clippingState||null;c.value=x,x=h(p,d,S,f);for(let A=0;A!==S;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,x=f;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Y2(i){let e=new WeakMap;function t(o,a){return a===Lc?o.mapping=ks:a===Dc&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ul(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $s=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=4,Cu=[.125,.215,.35,.446,.526,.582],ji=20,uc=new $s,Iu=new Se,dc=null,fc=0,pc=0,mc=!1,$i=(1+Math.sqrt(5))/2,ws=1/$i,Pu=[new D(-$i,ws,0),new D($i,ws,0),new D(-ws,0,$i),new D(ws,0,$i),new D(0,$i,-ws),new D(0,$i,ws),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Ur,format:ln,colorSpace:Gt,depthBuffer:!1},s=Lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z2(r)),this._blurMaterial=K2(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,n,s){let a=new wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Iu),h.toneMapping=Ln,h.autoClear=!1;let f=new Vt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),p=new xt(new ts,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Iu),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let S=this._cubeSize;So(s,v*S,m>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;So(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pu[(s-r-1)%Pu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let m=[],v=0;for(let b=0;b<ji;++b){let P=b/_,E=Math.exp(-P*P/2);m.push(E),b===0?v+=E:b<g&&(v+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-n;let x=this._sizeLods[s],A=3*x*(s>S-Ns?s-S+Ns:0),w=4*(this._cubeSize-x);So(t,A,w,3*x,2*x),c.setRenderTarget(t),c.render(u,uc)}};function Z2(i){let e=[],t=[],n=[],s=i,r=i-Ns+1+Cu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ns?c=Cu[o-i+Ns-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,v=new Float32Array(_*p*f),S=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let w=0;w<f;w++){let b=w%3*2/3-1,P=w>2?0:-1,E=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];v.set(E,_*p*w),S.set(d,g*p*w);let y=[w,w,w,w,w,w];x.set(y,m*p*w)}let A=new bt;A.setAttribute("position",new Tt(v,_)),A.setAttribute("uv",new Tt(S,g)),A.setAttribute("faceIndex",new Tt(x,m)),e.push(A),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lu(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function K2(i,e,t){let n=new Float32Array(ji),s=new D(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Du(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Nu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function $2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Dc,h=c===ks||c===Hs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Yo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Yo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function J2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function j2(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let _=f[p];for(let g=0,m=_.length;g<m;g++)e.update(_[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let S=0,x=v.length;S<x;S+=3){let A=v[S+0],w=v[S+1],b=v[S+2];d.push(A,w,w,b,b,A)}}else if(p!==void 0){let v=p.array;_=p.version;for(let S=0,x=v.length/3-1;S<x;S+=3){let A=S+0,w=S+1,b=S+2;d.push(A,w,w,b,b,A)}}else return;let g=new(Ld(d)?Wo:Go)(d,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Q2(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*_[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tm(i,e,t){let n=new WeakMap,s=new rt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*A*4*u),b=new Ho(w,x,A,u);b.type=Mn,b.needsUpdate=!0;let P=S*4;for(let y=0;y<u;y++){let I=g[y],R=m[y],N=v[y],z=x*A*4*y;for(let W=0;W<I.count;W++){let F=W*P;f===!0&&(s.fromBufferAttribute(I,W),w[z+F+0]=s.x,w[z+F+1]=s.y,w[z+F+2]=s.z,w[z+F+3]=0),p===!0&&(s.fromBufferAttribute(R,W),w[z+F+4]=s.x,w[z+F+5]=s.y,w[z+F+6]=s.z,w[z+F+7]=0),_===!0&&(s.fromBufferAttribute(N,W),w[z+F+8]=s.x,w[z+F+9]=s.y,w[z+F+10]=s.z,w[z+F+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ke(x,A)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zo=class extends Lt{constructor(e,t,n,s,r,o,a,c,l,h=Fs){if(h!==Fs&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=es),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ht,this.minFilter=c!==void 0?c:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fd=new Lt,Uu=new Zo(1,1),Od=new Ho,Bd=new ll,zd=new qo,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Ct(t,n)}}function cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ct(t,n)}}function lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Ct(t,n)}}function hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=Id,r=Uu):r=Fd,t.setTexture2D(e||r,s)}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bd,s)}function vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zd,s)}function Mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Od,s)}function Sm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return Mm}}function bm(i,e){i.uniform1fv(this.addr,e)}function Em(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Tm(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Am(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function wm(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rm(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cm(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Im(i,e){i.uniform1iv(this.addr,e)}function Pm(i,e){i.uniform2iv(this.addr,e)}function Lm(i,e){i.uniform3iv(this.addr,e)}function Dm(i,e){i.uniform4iv(this.addr,e)}function Nm(i,e){i.uniform1uiv(this.addr,e)}function Um(i,e){i.uniform2uiv(this.addr,e)}function Fm(i,e){i.uniform3uiv(this.addr,e)}function Om(i,e){i.uniform4uiv(this.addr,e)}function Bm(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fd,r[o])}function zm(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bd,r[o])}function km(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zd,r[o])}function Hm(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Od,r[o])}function Vm(i){switch(i){case 5126:return bm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return wm;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}var dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sm(t.type)}},fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vm(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,e){i.seq.push(e),i.map[e.id]=e}function Gm(i,e,t){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),o=gc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hu(t,l===void 0?new dl(a,i,e):new fl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pl(a),Hu(t,u)),t=u}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wm=37297,Xm=0;function qm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gu=new qe;function Ym(i){je._getMatrix(Gu,je.workingColorSpace,i);let e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+qm(i.getShaderSource(e),o)}else return s}function Zm(i,e){let t=Ym(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Km(i,e){let t;switch(e){case sp:t="Linear";break;case rp:t="Reinhard";break;case op:t="Cineon";break;case ap:t="ACESFilmic";break;case lp:t="AgX";break;case hp:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new D;function $m(){je.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function br(i){return i!==""}function Xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e3=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(e3,n3)}var t3=new Map;function n3(i,e){let t=Ze[e];if(t===void 0){let n=t3.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}var i3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(i3,s3)}function s3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function o3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Hs:e="ENVMAP_TYPE_CUBE";break;case ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a3(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function c3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function l3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function h3(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=r3(t),l=o3(t),h=a3(t),u=c3(t),d=l3(t),f=Jm(t),p=jm(r),_=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(br).join(`
`),m.length>0&&(m+=`
`)):(g=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Zm("linearToOutputTexel",t.outputColorSpace),$m(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=ml(o),o=Xu(o,t),o=qu(o,t),a=ml(a),a=Xu(a,t),a=qu(a,t),o=Yu(o),a=Yu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=v+g+o,x=v+m+a,A=Vu(s,s.VERTEX_SHADER,S),w=Vu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(w).trim(),W=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{let K=Wu(s,A,"vertex"),V=Wu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+K+`
`+V)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(N===""||z==="")&&(F=!1);F&&(I.diagnostics={runnable:W,programLog:R,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(A),s.deleteShader(w),P=new Bs(s,_),E=Qm(s,_)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var u3=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _l(e),t.set(e,n)),n}},_l=class{constructor(e){this.id=u3++,this.code=e,this.usedTimes=0}};function d3(i,e,t,n,s,r,o){let a=new Vo,c=new gl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,y,I,R,N){let z=R.fog,W=N.geometry,F=E.isMeshStandardMaterial?R.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),V=K&&K.mapping===ma?K.image.height:null,ne=p[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=$!==void 0?$.length:0,ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let _e,H,J,ce;if(ne){let lt=In[ne];_e=lt.vertexShader,H=lt.fragmentShader}else _e=E.vertexShader,H=E.fragmentShader,c.update(E),J=c.getVertexShaderID(E),ce=c.getFragmentShaderID(E);let le=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Be=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,dt=!!E.map,$e=!!E.matcap,te=!!K,L=!!E.aoMap,st=!!E.lightMap,Ge=!!E.bumpMap,Ke=!!E.normalMap,Ae=!!E.displacementMap,Qe=!!E.emissiveMap,Ce=!!E.metalnessMap,C=!!E.roughnessMap,M=E.anisotropy>0,G=E.clearcoat>0,Q=E.dispersion>0,se=E.iridescence>0,j=E.sheen>0,we=E.transmission>0,fe=M&&!!E.anisotropyMap,xe=G&&!!E.clearcoatMap,tt=G&&!!E.clearcoatNormalMap,oe=G&&!!E.clearcoatRoughnessMap,ye=se&&!!E.iridescenceMap,Le=se&&!!E.iridescenceThicknessMap,Ue=j&&!!E.sheenColorMap,ve=j&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ye=!!E.specularColorMap,mt=!!E.specularIntensityMap,U=we&&!!E.transmissionMap,de=we&&!!E.thicknessMap,Z=!!E.gradientMap,ie=!!E.alphaMap,ge=E.alphaTest>0,pe=!!E.alphaHash,We=!!E.extensions,Et=Ln;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Ut={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:_e,fragmentShader:H,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:ce,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Be,instancingColor:Be&&N.instanceColor!==null,instancingMorph:Be&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Gt,alphaToCoverage:!!E.alphaToCoverage,map:dt,matcap:$e,envMap:te,envMapMode:te&&K.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:st,bumpMap:Ge,normalMap:Ke,displacementMap:d&&Ae,emissiveMap:Qe,normalMapObjectSpace:Ke&&E.normalMapType===mp,normalMapTangentSpace:Ke&&E.normalMapType===Xl,metalnessMap:Ce,roughnessMap:C,anisotropy:M,anisotropyMap:fe,clearcoat:G,clearcoatMap:xe,clearcoatNormalMap:tt,clearcoatRoughnessMap:oe,dispersion:Q,iridescence:se,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:ve,specularMap:et,specularColorMap:Ye,specularIntensityMap:mt,transmission:we,transmissionMap:U,thicknessMap:de,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Us&&E.alphaToCoverage===!1,alphaMap:ie,alphaTest:ge,alphaHash:pe,combine:E.combine,mapUv:dt&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:st&&_(E.lightMap.channel),bumpMapUv:Ge&&_(E.bumpMap.channel),normalMapUv:Ke&&_(E.normalMap.channel),displacementMapUv:Ae&&_(E.displacementMap.channel),emissiveMapUv:Qe&&_(E.emissiveMap.channel),metalnessMapUv:Ce&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:fe&&_(E.anisotropyMap.channel),clearcoatMapUv:xe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(E.sheenRoughnessMap.channel),specularMapUv:et&&_(E.specularMap.channel),specularColorMapUv:Ye&&_(E.specularColorMap.channel),specularIntensityMapUv:mt&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:de&&_(E.thicknessMap.channel),alphaMapUv:ie&&_(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ke||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(dt||ie),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:dt&&E.map.isVideoTexture===!0&&je.getTransfer(E.map.colorSpace)===ft,decodeVideoTextureEmissive:Qe&&E.emissiveMap.isVideoTexture===!0&&je.getTransfer(E.emissiveMap.colorSpace)===ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===zt,flipSided:E.side===kt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function m(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)y.push(I),y.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(v(y,E),S(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function v(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function S(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let y=p[E.type],I;if(y){let R=In[y];I=n0.clone(R.uniforms)}else I=E.uniforms;return I}function A(E,y){let I;for(let R=0,N=h.length;R<N;R++){let z=h[R];if(z.cacheKey===y){I=z,++I.usedTimes;break}}return I===void 0&&(I=new h3(i,y,E,r),h.push(I)),I}function w(E){if(--E.usedTimes===0){let y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function b(E){c.remove(E)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:P}}function f3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ku(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,p,_,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||p3),n.length>1&&n.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m3(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $u,i.set(n,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function g3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Se};break;case"SpotLight":t={position:new D,direction:new D,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function _3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x3=0;function y3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v3(i){let e=new g3,t=_3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Ve,o=new Ve;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,v=0,S=0,x=0,A=0,w=0,b=0;l.sort(y3);for(let E=0,y=l.length;E<y;E++){let I=l[E],R=I.color,N=I.intensity,z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],N);b++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=F,f++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(R).multiplyScalar(N),F.distance=z,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[_]=F;let K=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,K.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=K.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=W,x++}_++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(R).multiplyScalar(N),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=F,g++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=F,p++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(N),F.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,P.directionalLength=f,P.pointLength=p,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=b,n.version=x3++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let S=l[m];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Ju(i){let e=new v3(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function M3(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ju(i),e.set(s,[a])):r>=o.length?(a=new Ju(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xl=class extends qt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends qt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b3=`uniform sampler2D shadow_pass;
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
}`;function E3(i,e,t){let n=new Pr,s=new ke,r=new ke,o=new rt,a=new xl({depthPacking:pp}),c=new yl,l={},h=t.maxTextureSize,u={[Dn]:kt,[kt]:Dn,[zt]:zt},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:S3,fragmentShader:b3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let m=this.type;this.render=function(w,b,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ri),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=m!==Zn&&this.type===Zn,z=m===Zn&&this.type!==Zn;for(let W=0,F=w.length;W<F;W++){let K=w[W],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||N===!0||z===!0){let ee=this.type!==Zn?{minFilter:Ht,magFilter:Ht}:{};V.map!==null&&V.map.dispose(),V.map=new ti(s.x,s.y,ee),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let $=V.getViewportCount();for(let ee=0;ee<$;ee++){let ue=V.getViewport(ee);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(o),V.updateMatrices(K,ee),n=V.getFrustum(),x(b,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Zn&&v(V,P),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,y,I)};function v(w,b){let P=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,P,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,P,f,_,null)}function S(w,b,P,E){let y=null,I=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let R=y.uuid,N=b.uuid,z=l[R];z===void 0&&(z={},l[R]=z);let W=z[N];W===void 0&&(W=y.clone(),z[N]=W,b.addEventListener("dispose",A)),y=W}if(y.visible=b.visible,y.wireframe=b.wireframe,E===Zn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=P}return y}function x(w,b,P,E,y){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let N=e.update(w),z=w.material;if(Array.isArray(z)){let W=N.groups;for(let F=0,K=W.length;F<K;F++){let V=W[F],ne=z[V.materialIndex];if(ne&&ne.visible){let $=S(w,ne,E,y);w.onBeforeShadow(i,w,b,P,N,$,V),i.renderBufferDirect(P,null,N,$,w,V),w.onAfterShadow(i,w,b,P,N,$,V)}}}else if(z.visible){let W=S(w,z,E,y);w.onBeforeShadow(i,w,b,P,N,W,null),i.renderBufferDirect(P,null,N,W,w,null),w.onAfterShadow(i,w,b,P,N,W,null)}}let R=w.children;for(let N=0,z=R.length;N<z;N++)x(R[N],b,P,E,y)}function A(w){w.target.removeEventListener("dispose",A);for(let P in l){let E=l[P],y=w.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var T3={[Tc]:Ac,[wc]:Ic,[Rc]:Pc,[zs]:Cc,[Ac]:Tc,[Ic]:wc,[Pc]:Rc,[Cc]:zs};function A3(i,e){function t(){let U=!1,de=new rt,Z=null,ie=new rt(0,0,0,0);return{setMask:function(ge){Z!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),Z=ge)},setLocked:function(ge){U=ge},setClear:function(ge,pe,We,Et,Ut){Ut===!0&&(ge*=Et,pe*=Et,We*=Et),de.set(ge,pe,We,Et),ie.equals(de)===!1&&(i.clearColor(ge,pe,We,Et),ie.copy(de))},reset:function(){U=!1,Z=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,Z=null,ie=null,ge=null;return{setReversed:function(pe){if(de!==pe){let We=e.get("EXT_clip_control");de?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Et=ge;ge=null,this.setClear(Et)}de=pe},getReversed:function(){return de},setTest:function(pe){pe?le(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!U&&(i.depthMask(pe),Z=pe)},setFunc:function(pe){if(de&&(pe=T3[pe]),ie!==pe){switch(pe){case Tc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Rc:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=pe}},setLocked:function(pe){U=pe},setClear:function(pe){ge!==pe&&(de&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){U=!1,Z=null,ie=null,ge=null,de=!1}}}function s(){let U=!1,de=null,Z=null,ie=null,ge=null,pe=null,We=null,Et=null,Ut=null;return{setTest:function(lt){U||(lt?le(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(lt){de!==lt&&!U&&(i.stencilMask(lt),de=lt)},setFunc:function(lt,mn,kn){(Z!==lt||ie!==mn||ge!==kn)&&(i.stencilFunc(lt,mn,kn),Z=lt,ie=mn,ge=kn)},setOp:function(lt,mn,kn){(pe!==lt||We!==mn||Et!==kn)&&(i.stencilOp(lt,mn,kn),pe=lt,We=mn,Et=kn)},setLocked:function(lt){U=lt},setClear:function(lt){Ut!==lt&&(i.clearStencil(lt),Ut=lt)},reset:function(){U=!1,de=null,Z=null,ie=null,ge=null,pe=null,We=null,Et=null,Ut=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,v=null,S=null,x=null,A=null,w=null,b=new Se(0,0,0),P=0,E=!1,y=null,I=null,R=null,N=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=K>=2);let ne=null,$={},ee=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),_e=new rt().fromArray(ee),H=new rt().fromArray(ue);function J(U,de,Z,ie){let ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(U,pe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Z;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(de+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}let ce={};ce[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(zs),Ge(!1),Ke(Qh),le(i.CULL_FACE),L(Ri);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ie(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Be(U,de){return u[U]!==de?(i.bindFramebuffer(U,de),u[U]=de,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function He(U,de){let Z=f,ie=!1;if(U){Z=d.get(de),Z===void 0&&(Z=[],d.set(de,Z));let ge=U.textures;if(Z.length!==ge.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,We=ge.length;pe<We;pe++)Z[pe]=i.COLOR_ATTACHMENT0+pe;Z.length=ge.length,ie=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ie=!0);ie&&i.drawBuffers(Z)}function dt(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let $e={[Ji]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};$e[Hf]=i.MIN,$e[Vf]=i.MAX;let te={[Gf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,de,Z,ie,ge,pe,We,Et,Ut,lt){if(U===Ri){_===!0&&(Ie(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),U!==Bf){if(U!==g||lt!==E){if((m!==Ji||x!==Ji)&&(i.blendEquation(i.FUNC_ADD),m=Ji,x=Ji),lt)switch(U){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,S=null,A=null,w=null,b.set(0,0,0),P=0,g=U,E=lt}return}ge=ge||de,pe=pe||Z,We=We||ie,(de!==m||ge!==x)&&(i.blendEquationSeparate($e[de],$e[ge]),m=de,x=ge),(Z!==v||ie!==S||pe!==A||We!==w)&&(i.blendFuncSeparate(te[Z],te[ie],te[pe],te[We]),v=Z,S=ie,A=pe,w=We),(Et.equals(b)===!1||Ut!==P)&&(i.blendColor(Et.r,Et.g,Et.b,Ut),b.copy(Et),P=Ut),g=U,E=!1}function st(U,de){U.side===zt?Ie(i.CULL_FACE):le(i.CULL_FACE);let Z=U.side===kt;de&&(Z=!Z),Ge(Z),U.blending===Us&&U.transparent===!1?L(Ri):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ie=U.stencilWrite;a.setTest(ie),ie&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Ke(U){U!==Uf?(le(i.CULL_FACE),U!==I&&(U===Qh?i.cullFace(i.BACK):U===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),I=U}function Ae(U){U!==R&&(F&&i.lineWidth(U),R=U)}function Qe(U,de,Z){U?(le(i.POLYGON_OFFSET_FILL),(N!==de||z!==Z)&&(i.polygonOffset(de,Z),N=de,z=Z)):Ie(i.POLYGON_OFFSET_FILL)}function Ce(U){U?le(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+W-1),ne!==U&&(i.activeTexture(U),ne=U)}function M(U,de,Z){Z===void 0&&(ne===null?Z=i.TEXTURE0+W-1:Z=ne);let ie=$[Z];ie===void 0&&(ie={type:void 0,texture:void 0},$[Z]=ie),(ie.type!==U||ie.texture!==de)&&(ne!==Z&&(i.activeTexture(Z),ne=Z),i.bindTexture(U,de||ce[U]),ie.type=U,ie.texture=de)}function G(){let U=$[ne];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){_e.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function ve(U){H.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),H.copy(U))}function et(U,de){let Z=l.get(de);Z===void 0&&(Z=new WeakMap,l.set(de,Z));let ie=Z.get(U);ie===void 0&&(ie=i.getUniformBlockIndex(de,U.name),Z.set(U,ie))}function Ye(U,de){let ie=l.get(de).get(U);c.get(de)!==ie&&(i.uniformBlockBinding(de,ie,U.__bindingPointIndex),c.set(de,ie))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,$={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,v=null,S=null,x=null,A=null,w=null,b=new Se(0,0,0),P=0,E=!1,y=null,I=null,R=null,N=null,z=null,_e.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ie,bindFramebuffer:Be,drawBuffers:He,useProgram:dt,setBlending:L,setMaterial:st,setFlipSided:Ge,setCullFace:Ke,setLineWidth:Ae,setPolygonOffset:Qe,setScissorTest:Ce,activeTexture:C,bindTexture:M,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:ye,texImage3D:Le,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:tt,texStorage3D:oe,texSubImage2D:j,texSubImage3D:we,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Ue,viewport:ve,reset:mt}}function ju(i,e,t,n){let s=w3(n);switch(t){case bd:return i*e;case Td:return i*e;case Ad:return i*e*2;case Hl:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case wd:return i*e*2/s.components*s.byteLength;case Gl:return i*e*2/s.components*s.byteLength;case Ed:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Wl:return i*e*4/s.components*s.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Oc:return Math.max(i,16)*Math.max(e,8)/4;case Nc:case Fc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bo:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rd:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w3(i){switch(i){case ei:case vd:return{byteLength:1,components:1};case Cr:case Md:case Ur:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case es:case Bl:case Mn:return{byteLength:4,components:1};case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function R3(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return f?new OffscreenCanvas(C,M):Ir("canvas")}function _(C,M,G){let Q=1,se=Ce(C);if((se.width>G||se.height>G)&&(Q=G/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(Q*se.width),we=Math.floor(Q*se.height);u===void 0&&(u=p(j,we));let fe=M?p(j,we):u;return fe.width=j,fe.height=we,fe.getContext("2d").drawImage(C,0,0,j,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+we+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,G,Q,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=M;if(M===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),M===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),M===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let we=se?_a:je.getTransfer(Q);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=we===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,M){let G;return C?M===null||M===es||M===Vs?G=i.DEPTH24_STENCIL8:M===Mn?G=i.DEPTH32F_STENCIL8:M===Cr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===es||M===Vs?G=i.DEPTH_COMPONENT24:M===Mn?G=i.DEPTH_COMPONENT32F:M===Cr&&(G=i.DEPTH_COMPONENT16),G}function A(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==Kt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),P(M),M.isVideoTexture&&h.delete(M)}function b(C){let M=C.target;M.removeEventListener("dispose",b),y(M)}function P(C){let M=n.get(C);if(M.__webglInit===void 0)return;let G=C.source,Q=d.get(G);if(Q){let se=Q[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(C),Object.keys(Q).length===0&&d.delete(G)}n.remove(C)}function E(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let G=C.source,Q=d.get(G);delete Q[M.__cacheKey],o.memory.textures--}function y(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let se=0;se<M.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let Q=0,se=G.length;Q<se;Q++){let j=n.get(G[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(C)}let I=0;function R(){I=0}function N(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function W(C,M){let G=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,C,M);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function F(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){H(G,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function K(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){H(G,C,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function V(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let ne={[Qn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},$={[Ht]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Er]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},ee={[gp]:i.NEVER,[Sp]:i.ALWAYS,[_p]:i.LESS,[Id]:i.LEQUAL,[xp]:i.EQUAL,[Mp]:i.GEQUAL,[yp]:i.GREATER,[vp]:i.NOTEQUAL};function ue(C,M){if(M.type===Mn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Kt||M.magFilter===Er||M.magFilter===Ds||M.magFilter===Pn||M.minFilter===Kt||M.minFilter===Er||M.minFilter===Ds||M.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ne[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ne[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ne[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ht||M.minFilter!==Ds&&M.minFilter!==Pn||M.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let Q=M.source,se=d.get(Q);se===void 0&&(se={},d.set(Q,se));let j=z(M);if(j!==C.__cacheKey){se[j]===void 0&&(se[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[j].usedTimes++;let we=se[C.__cacheKey];we!==void 0&&(se[C.__cacheKey].usedTimes--,we.usedTimes===0&&E(M)),C.__cacheKey=j,C.__webglTexture=se[j].texture}return G}function H(C,M,G){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let se=_e(C,M),j=M.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+G);let we=n.get(j);if(j.version!==we.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let fe=je.getPrimaries(je.workingColorSpace),xe=M.colorSpace===Ti?null:je.getPrimaries(M.colorSpace),tt=M.colorSpace===Ti||fe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let oe=_(M.image,!1,s.maxTextureSize);oe=Qe(M,oe);let ye=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),Ue=S(M.internalFormat,ye,Le,M.colorSpace,M.isVideoTexture);ue(Q,M);let ve,et=M.mipmaps,Ye=M.isVideoTexture!==!0,mt=we.__version===void 0||se===!0,U=j.dataReady,de=A(M,oe);if(M.isDepthTexture)Ue=x(M.format===Gs,M.type),mt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ye,Le,null));else if(M.isDataTexture)if(et.length>0){Ye&&mt&&t.texStorage2D(i.TEXTURE_2D,de,Ue,et[0].width,et[0].height);for(let Z=0,ie=et.length;Z<ie;Z++)ve=et[Z],Ye?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ve.width,ve.height,ye,Le,ve.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,ve.width,ve.height,0,ye,Le,ve.data);M.generateMipmaps=!1}else Ye?(mt&&t.texStorage2D(i.TEXTURE_2D,de,Ue,oe.width,oe.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,ye,Le,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ye,Le,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ue,et[0].width,et[0].height,oe.depth);for(let Z=0,ie=et.length;Z<ie;Z++)if(ve=et[Z],M.format!==ln)if(ye!==null)if(Ye){if(U)if(M.layerUpdates.size>0){let ge=ju(ve.width,ve.height,M.format,M.type);for(let pe of M.layerUpdates){let We=ve.data.subarray(pe*ge/ve.data.BYTES_PER_ELEMENT,(pe+1)*ge/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,pe,ve.width,ve.height,1,ye,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ve.width,ve.height,oe.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,ve.width,ve.height,oe.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ve.width,ve.height,oe.depth,ye,Le,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,ve.width,ve.height,oe.depth,0,ye,Le,ve.data)}else{Ye&&mt&&t.texStorage2D(i.TEXTURE_2D,de,Ue,et[0].width,et[0].height);for(let Z=0,ie=et.length;Z<ie;Z++)ve=et[Z],M.format!==ln?ye!==null?Ye?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ve.width,ve.height,ye,Le,ve.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,ve.width,ve.height,0,ye,Le,ve.data)}else if(M.isDataArrayTexture)if(Ye){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ue,oe.width,oe.height,oe.depth),U)if(M.layerUpdates.size>0){let Z=ju(oe.width,oe.height,M.format,M.type);for(let ie of M.layerUpdates){let ge=oe.data.subarray(ie*Z/oe.data.BYTES_PER_ELEMENT,(ie+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,ye,Le,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Le,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,ye,Le,oe.data);else if(M.isData3DTexture)Ye?(mt&&t.texStorage3D(i.TEXTURE_3D,de,Ue,oe.width,oe.height,oe.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Le,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,ye,Le,oe.data);else if(M.isFramebufferTexture){if(mt)if(Ye)t.texStorage2D(i.TEXTURE_2D,de,Ue,oe.width,oe.height);else{let Z=oe.width,ie=oe.height;for(let ge=0;ge<de;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ue,Z,ie,0,ye,Le,null),Z>>=1,ie>>=1}}else if(et.length>0){if(Ye&&mt){let Z=Ce(et[0]);t.texStorage2D(i.TEXTURE_2D,de,Ue,Z.width,Z.height)}for(let Z=0,ie=et.length;Z<ie;Z++)ve=et[Z],Ye?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ye,Le,ve):t.texImage2D(i.TEXTURE_2D,Z,Ue,ye,Le,ve);M.generateMipmaps=!1}else if(Ye){if(mt){let Z=Ce(oe);t.texStorage2D(i.TEXTURE_2D,de,Ue,Z.width,Z.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Le,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ye,Le,oe);g(M)&&m(Q),we.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function J(C,M,G){if(M.image.length!==6)return;let Q=_e(C,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let j=n.get(se);if(se.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let we=je.getPrimaries(je.workingColorSpace),fe=M.colorSpace===Ti?null:je.getPrimaries(M.colorSpace),xe=M.colorSpace===Ti||we===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let tt=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!tt&&!oe?ye[ie]=_(M.image[ie],!0,s.maxCubemapSize):ye[ie]=oe?M.image[ie].image:M.image[ie],ye[ie]=Qe(M,ye[ie]);let Le=ye[0],Ue=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),et=S(M.internalFormat,Ue,ve,M.colorSpace),Ye=M.isVideoTexture!==!0,mt=j.__version===void 0||Q===!0,U=se.dataReady,de=A(M,Le);ue(i.TEXTURE_CUBE_MAP,M);let Z;if(tt){Ye&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,et,Le.width,Le.height);for(let ie=0;ie<6;ie++){Z=ye[ie].mipmaps;for(let ge=0;ge<Z.length;ge++){let pe=Z[ge];M.format!==ln?Ue!==null?Ye?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,0,0,pe.width,pe.height,Ue,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,et,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,0,0,pe.width,pe.height,Ue,ve,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,et,pe.width,pe.height,0,Ue,ve,pe.data)}}}else{if(Z=M.mipmaps,Ye&&mt){Z.length>0&&de++;let ie=Ce(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,et,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,Ue,ve,ye[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,ye[ie].width,ye[ie].height,0,Ue,ve,ye[ie].data);for(let ge=0;ge<Z.length;ge++){let We=Z[ge].image[ie].image;Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,0,0,We.width,We.height,Ue,ve,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,et,We.width,We.height,0,Ue,ve,We.data)}}else{Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,ve,ye[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,Ue,ve,ye[ie]);for(let ge=0;ge<Z.length;ge++){let pe=Z[ge];Ye?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,0,0,Ue,ve,pe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,et,Ue,ve,pe.image[ie])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),j.__version=se.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ce(C,M,G,Q,se,j){let we=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),xe=S(G.internalFormat,we,fe,G.colorSpace),tt=n.get(M),oe=n.get(G);if(oe.__renderTarget=M,!tt.__hasExternalTextures){let ye=Math.max(1,M.width>>j),Le=Math.max(1,M.height>>j);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,j,xe,ye,Le,M.depth,0,we,fe,null):t.texImage2D(se,j,xe,ye,Le,0,we,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,oe.__webglTexture,0,Ge(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,oe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Q=M.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,j=x(M.stencilBuffer,se),we=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Ge(M);Ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,j,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let Q=M.textures;for(let se=0;se<Q.length;se++){let j=Q[se],we=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),xe=S(j.internalFormat,we,fe,j.colorSpace),tt=Ge(M);G&&Ke(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,xe,M.width,M.height):Ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let se=Q.__webglTexture,j=Ge(M);if(M.depthTexture.format===Fs)Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(M.depthTexture.format===Gs)Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Be(C){let M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=Q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),le(M.__webglDepthbuffer[Q],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),le(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(C,M,G){let Q=n.get(C);M!==void 0&&ce(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Be(C)}function dt(C){let M=C.texture,G=n.get(C),Q=n.get(M);C.addEventListener("dispose",b);let se=C.textures,j=C.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)G.__webglFramebuffer[fe][xe]=i.createFramebuffer()}else G.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)G.__webglFramebuffer[fe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(we)for(let fe=0,xe=se.length;fe<xe;fe++){let tt=n.get(se[fe]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ke(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let xe=se[fe];G.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let tt=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),ye=S(xe.internalFormat,tt,oe,xe.colorSpace,C.isXRRenderTarget===!0),Le=Ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),le(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ue(i.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ce(G.__webglFramebuffer[fe][xe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else ce(G.__webglFramebuffer[fe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let fe=0,xe=se.length;fe<xe;fe++){let tt=se[fe],oe=n.get(tt);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),ue(i.TEXTURE_2D,tt),ce(G.__webglFramebuffer,C,tt,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),g(tt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),ue(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ce(G.__webglFramebuffer[xe],C,M,i.COLOR_ATTACHMENT0,fe,xe);else ce(G.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,fe,0);g(M)&&m(fe),t.unbindTexture()}C.depthBuffer&&Be(C)}function $e(C){let M=C.textures;for(let G=0,Q=M.length;G<Q;G++){let se=M[G];if(g(se)){let j=v(C),we=n.get(se).__webglTexture;t.bindTexture(j,we),m(j),t.unbindTexture()}}}let te=[],L=[];function st(C){if(C.samples>0){if(Ke(C)===!1){let M=C.textures,G=C.width,Q=C.height,se=i.COLOR_BUFFER_BIT,j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),fe=M.length>1;if(fe)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let tt=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,se,i.NEAREST),c===!0&&(te.length=0,L.length=0,te.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(te.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let tt=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ge(C){return Math.min(s.maxSamples,C.samples)}function Ke(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Qe(C,M){let G=C.colorSpace,Q=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Gt&&G!==Ti&&(je.getTransfer(G)===ft?(Q!==ln||se!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=He,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Ke}function C3(i,e){function t(n,s=Ti){let r,o=je.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.BYTE;if(n===Md)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===bd)return i.ALPHA;if(n===Ed)return i.RGB;if(n===ln)return i.RGBA;if(n===Td)return i.LUMINANCE;if(n===Ad)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===wd)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Fo||n===Oo)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rd||n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vl=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},I3={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L3=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Lt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:P3,fragmentShader:L3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=new Ml,g=t.getContextAttributes(),m=null,v=null,S=[],x=[],A=new ke,w=null,b=new wt;b.viewport=new rt;let P=new wt;P.viewport=new rt;let E=[b,P],y=new vl,I=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=S[H];return J===void 0&&(J=new wr,S[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=S[H];return J===void 0&&(J=new wr,S[H]=J),J.getGripSpace()},this.getHand=function(H){let J=S[H];return J===void 0&&(J=new wr,S[H]=J),J.getHandSpace()};function N(H){let J=x.indexOf(H.inputSource);if(J===-1)return;let ce=S[J];ce!==void 0&&(ce.update(H.inputSource,H.frame,l||o),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let H=0;H<S.length;H++){let J=x[H];J!==null&&(x[H]=null,S[H].disconnect(J))}I=null,R=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,v=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ti(f.framebufferWidth,f.framebufferHeight,{format:ln,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,ce=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=g.stencil?Gs:Fs,ce=g.stencil?Vs:es);let Ie={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ti(d.textureWidth,d.textureHeight,{format:ln,type:ei,depthTexture:new Zo(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(H){for(let J=0;J<H.removed.length;J++){let ce=H.removed[J],le=x.indexOf(ce);le>=0&&(x[le]=null,S[le].disconnect(ce))}for(let J=0;J<H.added.length;J++){let ce=H.added[J],le=x.indexOf(ce);if(le===-1){for(let Be=0;Be<S.length;Be++)if(Be>=x.length){x.push(ce),le=Be;break}else if(x[Be]===null){x[Be]=ce,le=Be;break}if(le===-1)break}let Ie=S[le];Ie&&Ie.connect(ce)}}let F=new D,K=new D;function V(H,J,ce){F.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(ce.matrixWorld);let le=F.distanceTo(K),Ie=J.projectionMatrix.elements,Be=ce.projectionMatrix.elements,He=Ie[14]/(Ie[10]-1),dt=Ie[14]/(Ie[10]+1),$e=(Ie[9]+1)/Ie[5],te=(Ie[9]-1)/Ie[5],L=(Ie[8]-1)/Ie[0],st=(Be[8]+1)/Be[0],Ge=He*L,Ke=He*st,Ae=le/(-L+st),Qe=Ae*-L;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Qe),H.translateZ(Ae),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ie[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ce=He+Ae,C=dt+Ae,M=Ge-Qe,G=Ke+(le-Qe),Q=$e*dt/C*Ce,se=te*dt/C*Ce;H.projectionMatrix.makePerspective(M,G,Q,se,Ce,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ne(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,ce=H.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),y.near=P.near=b.near=J,y.far=P.far=b.far=ce,(I!==y.near||R!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,R=y.far),b.layers.mask=H.layers.mask|2,P.layers.mask=H.layers.mask|4,y.layers.mask=b.layers.mask|P.layers.mask;let le=H.parent,Ie=y.cameras;ne(y,le);for(let Be=0;Be<Ie.length;Be++)ne(Ie[Be],le);Ie.length===2?V(y,b,P):y.projectionMatrix.copy(b.projectionMatrix),$(H,y,le)};function $(H,J,ce){ce===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=qs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ee=null;function ue(H,J){if(h=J.getViewerPose(l||o),p=J,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let le=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Be=0;Be<ce.length;Be++){let He=ce[Be],dt=null;if(f!==null)dt=f.getViewport(He);else{let te=u.getViewSubImage(d,He);dt=te.viewport,Be===0&&(e.setRenderTargetTextures(v,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(v))}let $e=E[Be];$e===void 0&&($e=new wt,$e.layers.enable(Be),$e.viewport=new rt,E[Be]=$e),$e.matrix.fromArray(He.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(He.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(dt.x,dt.y,dt.width,dt.height),Be===0&&(y.matrix.copy($e.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push($e)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Be=u.getDepthInformation(ce[0]);Be&&Be.isValid&&Be.texture&&_.init(e,Be,s.renderState)}}for(let ce=0;ce<S.length;ce++){let le=x[ce],Ie=S[ce];le!==null&&Ie!==void 0&&Ie.update(le,J,l||o)}ee&&ee(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let _e=new Ud;_e.setAnimationLoop(ue),this.setAnimationLoop=function(H){ee=H},this.dispose=function(){}}},Ki=new bn,D3=new Ve;function N3(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,x=v.envMapRotation;S&&(g.envMap.value=S,Ki.copy(x),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(D3.makeRotationFromEuler(Ki)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let x=S.program;n.uniformBlockBinding(v,x)}function l(v,S){let x=s[v.id];x===void 0&&(p(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",g));let A=S.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let S=u();v.__bindingPointIndex=S;let x=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],x=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,b=x.length;w<b;w++){let P=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,y=P.length;E<y;E++){let I=P[E];if(f(I,w,E,A)===!0){let R=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],z=0;for(let W=0;W<N.length;W++){let F=N[W],K=_(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,R+z,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,S,x,A){let w=v.value,b=S+"_"+x;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{let P=A[b];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[b]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function p(v){let S=v.uniforms,x=0,A=16;for(let b=0,P=S.length;b<P;b++){let E=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,I=E.length;y<I;y++){let R=E[y],N=Array.isArray(R.value)?R.value:[R.value];for(let z=0,W=N.length;z<W;z++){let F=N[z],K=_(F),V=x%A,ne=V%K.boundary,$=V+ne;x+=ne,$!==0&&A-$<K.storage&&(x+=A-$),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=K.storage}}}let w=x%A;return w>0&&(x+=A-w),v.__size=x,v.__cache={},this}function _(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){let S=v.target;S.removeEventListener("dispose",g);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ko=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=Ln,this.toneMappingExposure=1;let x=this,A=!1,w=0,b=0,P=null,E=-1,y=null,I=new rt,R=new rt,N=null,z=new Se(0),W=0,F=t.width,K=t.height,V=1,ne=null,$=null,ee=new rt(0,0,F,K),ue=new rt(0,0,F,K),_e=!1,H=new Pr,J=!1,ce=!1,le=new Ve,Ie=new Ve,Be=new D,He=new rt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function te(){return P===null?V:1}let L=n;function st(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ul}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let O="webgl2";if(L=st(O,T),L===null)throw st(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ge,Ke,Ae,Qe,Ce,C,M,G,Q,se,j,we,fe,xe,tt,oe,ye,Le,Ue,ve,et,Ye,mt,U;function de(){Ge=new J2(L),Ge.init(),Ye=new C3(L,Ge),Ke=new X2(L,Ge,e,Ye),Ae=new A3(L,Ge),Ke.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Qe=new em(L),Ce=new f3,C=new R3(L,Ge,Ae,Ce,Ke,Ye,Qe),M=new Y2(x),G=new $2(x),Q=new a0(L),mt=new G2(L,Q),se=new j2(L,Q,Qe,mt),j=new nm(L,se,Q,Qe),Ue=new tm(L,Ke,C),oe=new q2(Ce),we=new d3(x,M,G,Ge,Ke,mt,oe),fe=new N3(x,Ce),xe=new m3,tt=new M3(Ge),Le=new V2(x,M,G,Ae,j,f,c),ye=new E3(x,j,Ke),U=new U3(L,Qe,Ke,Ae),ve=new W2(L,Ge,Qe),et=new Q2(L,Ge,Qe),Qe.programs=we.programs,x.capabilities=Ke,x.extensions=Ge,x.properties=Ce,x.renderLists=xe,x.shadowMap=ye,x.state=Ae,x.info=Qe}de();let Z=new Sl(x,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(F,K,!1))},this.getSize=function(T){return T.set(F,K)},this.setSize=function(T,O,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,K=O,t.width=Math.floor(T*V),t.height=Math.floor(O*V),X===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(F*V,K*V).floor()},this.setDrawingBufferSize=function(T,O,X){F=T,K=O,V=X,t.width=Math.floor(T*X),t.height=Math.floor(O*X),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ee)},this.setViewport=function(T,O,X,q){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,O,X,q),Ae.viewport(I.copy(ee).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,O,X,q){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,O,X,q),Ae.scissor(R.copy(ue).multiplyScalar(V).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){Ae.setScissorTest(_e=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(T=!0,O=!0,X=!0){let q=0;if(T){let B=!1;if(P!==null){let ae=P.texture.format;B=ae===Wl||ae===Gl||ae===Vl}if(B){let ae=P.texture.type,me=ae===ei||ae===es||ae===Cr||ae===Vs||ae===zl||ae===kl,be=Le.getClearColor(),Ee=Le.getClearAlpha(),ze=be.r,Xe=be.g,Te=be.b;me?(p[0]=ze,p[1]=Xe,p[2]=Te,p[3]=Ee,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=ze,_[1]=Xe,_[2]=Te,_[3]=Ee,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),xe.dispose(),tt.dispose(),Ce.dispose(),M.dispose(),G.dispose(),j.dispose(),mt.dispose(),U.dispose(),we.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Xh),Z.removeEventListener("sessionend",qh),Gi.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Qe.autoReset,O=ye.enabled,X=ye.autoUpdate,q=ye.needsUpdate,B=ye.type;de(),Qe.autoReset=T,ye.enabled=O,ye.autoUpdate=X,ye.needsUpdate=q,ye.type=B}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let O=T.target;O.removeEventListener("dispose",We),Et(O)}function Et(T){Ut(T),Ce.remove(T)}function Ut(T){let O=Ce.get(T).programs;O!==void 0&&(O.forEach(function(X){we.releaseProgram(X)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,q,B,ae){O===null&&(O=dt);let me=B.isMesh&&B.matrixWorld.determinant()<0,be=Lf(T,O,X,q,B);Ae.setMaterial(q,me);let Ee=X.index,ze=1;if(q.wireframe===!0){if(Ee=se.getWireframeAttribute(X),Ee===void 0)return;ze=2}let Xe=X.drawRange,Te=X.attributes.position,nt=Xe.start*ze,gt=(Xe.start+Xe.count)*ze;ae!==null&&(nt=Math.max(nt,ae.start*ze),gt=Math.min(gt,(ae.start+ae.count)*ze)),Ee!==null?(nt=Math.max(nt,0),gt=Math.min(gt,Ee.count)):Te!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,Te.count));let vt=gt-nt;if(vt<0||vt===1/0)return;mt.setup(B,q,be,X,Ee);let Zt,at=ve;if(Ee!==null&&(Zt=Q.get(Ee),at=et,at.setIndex(Zt)),B.isMesh)q.wireframe===!0?(Ae.setLineWidth(q.wireframeLinewidth*te()),at.setMode(L.LINES)):at.setMode(L.TRIANGLES);else if(B.isLine){let Re=q.linewidth;Re===void 0&&(Re=1),Ae.setLineWidth(Re*te()),B.isLineSegments?at.setMode(L.LINES):B.isLineLoop?at.setMode(L.LINE_LOOP):at.setMode(L.LINE_STRIP)}else B.isPoints?at.setMode(L.POINTS):B.isSprite&&at.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)at.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))at.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Re=B._multiDrawStarts,Hn=B._multiDrawCounts,ct=B._multiDrawCount,gn=Ee?Q.get(Ee).bytesPerElement:1,fs=Ce.get(q).currentProgram.getUniforms();for(let jt=0;jt<ct;jt++)fs.setValue(L,"_gl_DrawID",jt),at.render(Re[jt]/gn,Hn[jt])}else if(B.isInstancedMesh)at.renderInstances(nt,vt,B.count);else if(X.isInstancedBufferGeometry){let Re=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Hn=Math.min(X.instanceCount,Re);at.renderInstances(nt,vt,Hn)}else at.render(nt,vt)};function lt(T,O,X){T.transparent===!0&&T.side===zt&&T.forceSinglePass===!1?(T.side=kt,T.needsUpdate=!0,no(T,O,X),T.side=Dn,T.needsUpdate=!0,no(T,O,X),T.side=zt):no(T,O,X)}this.compile=function(T,O,X=null){X===null&&(X=T),m=tt.get(X),m.init(O),S.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==X&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){let be=ae[me];lt(be,X,B),q.add(be)}else lt(ae,X,B),q.add(ae)}),S.pop(),m=null,q},this.compileAsync=function(T,O,X=null){let q=this.compile(T,O,X);return new Promise(B=>{function ae(){if(q.forEach(function(me){Ce.get(me).currentProgram.isReady()&&q.delete(me)}),q.size===0){B(T);return}setTimeout(ae,10)}Ge.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let mn=null;function kn(T){mn&&mn(T)}function Xh(){Gi.stop()}function qh(){Gi.start()}let Gi=new Ud;Gi.setAnimationLoop(kn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){mn=T,Z.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},Z.addEventListener("sessionstart",Xh),Z.addEventListener("sessionend",qh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,P),m=tt.get(T,S.length),m.init(O),S.push(m),Ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H.setFromProjectionMatrix(Ie),ce=this.localClippingEnabled,J=oe.init(this.clippingPlanes,ce),g=xe.get(T,v.length),g.init(),v.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ae=x.xr.getDepthSensingMesh();ae!==null&&Ga(ae,O,-1/0,x.sortObjects)}Ga(T,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ne,$),$e=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,$e&&Le.addToRenderList(g,T),this.info.render.frame++,J===!0&&oe.beginShadows();let X=m.state.shadowsArray;ye.render(X,T,O),J===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ae=O.cameras;if(B.length>0)for(let me=0,be=ae.length;me<be;me++){let Ee=ae[me];Zh(q,B,T,Ee)}$e&&Le.render(T);for(let me=0,be=ae.length;me<be;me++){let Ee=ae[me];Yh(g,T,Ee,Ee.viewport)}}else B.length>0&&Zh(q,B,T,O),$e&&Le.render(T),Yh(g,T,O);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,O),mt.resetDefaultState(),E=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],J===!0&&oe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ga(T,O,X,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){q&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ie);let me=j.update(T),be=T.material;be.visible&&g.push(T,me,be,X,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let me=j.update(T),be=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),He.copy(me.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Ie)),Array.isArray(be)){let Ee=me.groups;for(let ze=0,Xe=Ee.length;ze<Xe;ze++){let Te=Ee[ze],nt=be[Te.materialIndex];nt&&nt.visible&&g.push(T,me,nt,X,He.z,Te)}}else be.visible&&g.push(T,me,be,X,He.z,null)}}let ae=T.children;for(let me=0,be=ae.length;me<be;me++)Ga(ae[me],O,X,q)}function Yh(T,O,X,q){let B=T.opaque,ae=T.transmissive,me=T.transparent;m.setupLightsView(X),J===!0&&oe.setGlobalState(x.clippingPlanes,X),q&&Ae.viewport(I.copy(q)),B.length>0&&to(B,O,X),ae.length>0&&to(ae,O,X),me.length>0&&to(me,O,X),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Zh(T,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new ti(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Ur:ei,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ae=m.state.transmissionRenderTarget[q.id],me=q.viewport||I;ae.setSize(me.z,me.w);let be=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(z),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),$e&&Le.render(X);let Ee=x.toneMapping;x.toneMapping=Ln;let ze=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),J===!0&&oe.setGlobalState(x.clippingPlanes,q),to(T,X,q),C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Te=0,nt=O.length;Te<nt;Te++){let gt=O[Te],vt=gt.object,Zt=gt.geometry,at=gt.material,Re=gt.group;if(at.side===zt&&vt.layers.test(q.layers)){let Hn=at.side;at.side=kt,at.needsUpdate=!0,Kh(vt,X,q,Zt,at,Re),at.side=Hn,at.needsUpdate=!0,Xe=!0}}Xe===!0&&(C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae))}x.setRenderTarget(be),x.setClearColor(z,W),ze!==void 0&&(q.viewport=ze),x.toneMapping=Ee}function to(T,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ae=T.length;B<ae;B++){let me=T[B],be=me.object,Ee=me.geometry,ze=q===null?me.material:q,Xe=me.group;be.layers.test(X.layers)&&Kh(be,O,X,Ee,ze,Xe)}}function Kh(T,O,X,q,B,ae){T.onBeforeRender(x,O,X,q,B,ae),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,O,X,q,T,ae),B.transparent===!0&&B.side===zt&&B.forceSinglePass===!1?(B.side=kt,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,T,ae),B.side=Dn,B.needsUpdate=!0,x.renderBufferDirect(X,O,q,B,T,ae),B.side=zt):x.renderBufferDirect(X,O,q,B,T,ae),T.onAfterRender(x,O,X,q,B,ae)}function no(T,O,X){O.isScene!==!0&&(O=dt);let q=Ce.get(T),B=m.state.lights,ae=m.state.shadowsArray,me=B.state.version,be=we.getParameters(T,B.state,ae,O,X),Ee=we.getProgramCacheKey(be),ze=q.programs;q.environment=T.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(T.isMeshStandardMaterial?G:M).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",We),ze=new Map,q.programs=ze);let Xe=ze.get(Ee);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===me)return Jh(T,be),Xe}else be.uniforms=we.getUniforms(T),T.onBeforeCompile(be,x),Xe=we.acquireProgram(be,Ee),ze.set(Ee,Xe),q.uniforms=be.uniforms;let Te=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=oe.uniform),Jh(T,be),q.needsLights=Nf(T),q.lightsStateVersion=me,q.needsLights&&(Te.ambientLightColor.value=B.state.ambient,Te.lightProbe.value=B.state.probe,Te.directionalLights.value=B.state.directional,Te.directionalLightShadows.value=B.state.directionalShadow,Te.spotLights.value=B.state.spot,Te.spotLightShadows.value=B.state.spotShadow,Te.rectAreaLights.value=B.state.rectArea,Te.ltc_1.value=B.state.rectAreaLTC1,Te.ltc_2.value=B.state.rectAreaLTC2,Te.pointLights.value=B.state.point,Te.pointLightShadows.value=B.state.pointShadow,Te.hemisphereLights.value=B.state.hemi,Te.directionalShadowMap.value=B.state.directionalShadowMap,Te.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Te.spotShadowMap.value=B.state.spotShadowMap,Te.spotLightMatrix.value=B.state.spotLightMatrix,Te.spotLightMap.value=B.state.spotLightMap,Te.pointShadowMap.value=B.state.pointShadowMap,Te.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function $h(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Jh(T,O){let X=Ce.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Lf(T,O,X,q,B){O.isScene!==!0&&(O=dt),C.resetTextureUnits();let ae=O.fog,me=q.isMeshStandardMaterial?O.environment:null,be=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gt,Ee=(q.isMeshStandardMaterial?G:M).get(q.envMap||me),ze=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,gt=!!X.morphAttributes.color,vt=Ln;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(vt=x.toneMapping);let Zt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=Zt!==void 0?Zt.length:0,Re=Ce.get(q),Hn=m.state.lights;if(J===!0&&(ce===!0||T!==y)){let an=T===y&&q.id===E;oe.setState(q,T,an)}let ct=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Hn.state.version||Re.outputColorSpace!==be||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==Ee||q.fog===!0&&Re.fog!==ae||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==oe.numPlanes||Re.numIntersection!==oe.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==Xe||Re.morphTargets!==Te||Re.morphNormals!==nt||Re.morphColors!==gt||Re.toneMapping!==vt||Re.morphTargetsCount!==at)&&(ct=!0):(ct=!0,Re.__version=q.version);let gn=Re.currentProgram;ct===!0&&(gn=no(q,O,B));let fs=!1,jt=!1,lr=!1,Mt=gn.getUniforms(),Cn=Re.uniforms;if(Ae.useProgram(gn.program)&&(fs=!0,jt=!0,lr=!0),q.id!==E&&(E=q.id,jt=!0),fs||y!==T){Ae.buffers.depth.getReversed()?(le.copy(T.projectionMatrix),Hp(le),Vp(le),Mt.setValue(L,"projectionMatrix",le)):Mt.setValue(L,"projectionMatrix",T.projectionMatrix),Mt.setValue(L,"viewMatrix",T.matrixWorldInverse);let _i=Mt.map.cameraPosition;_i!==void 0&&_i.setValue(L,Be.setFromMatrixPosition(T.matrixWorld)),Ke.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,jt=!0,lr=!0)}if(B.isSkinnedMesh){Mt.setOptional(L,B,"bindMatrix"),Mt.setOptional(L,B,"bindMatrixInverse");let an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Mt.setValue(L,"boneTexture",an.boneTexture,C))}B.isBatchedMesh&&(Mt.setOptional(L,B,"batchingTexture"),Mt.setValue(L,"batchingTexture",B._matricesTexture,C),Mt.setOptional(L,B,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",B._indirectTexture,C),Mt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",B._colorsTexture,C));let hr=X.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&Ue.update(B,X,gn),(jt||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,Mt.setValue(L,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cn.envMap.value=Ee,Cn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),jt&&(Mt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Df(Cn,lr),ae&&q.fog===!0&&fe.refreshFogUniforms(Cn,ae),fe.refreshMaterialUniforms(Cn,q,V,K,m.state.transmissionRenderTarget[T.id]),Bs.upload(L,$h(Re),Cn,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bs.upload(L,$h(Re),Cn,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(L,"center",B.center),Mt.setValue(L,"modelViewMatrix",B.modelViewMatrix),Mt.setValue(L,"normalMatrix",B.normalMatrix),Mt.setValue(L,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let an=q.uniformsGroups;for(let _i=0,xi=an.length;_i<xi;_i++){let jh=an[_i];U.update(jh,gn),U.bind(jh,gn)}}return gn}function Df(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Nf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,O,X){Ce.get(T.texture).__webglTexture=O,Ce.get(T.depthTexture).__webglTexture=X;let q=Ce.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let X=Ce.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){P=T,w=O,b=X;let q=!0,B=null,ae=!1,me=!1;if(T){let Ee=Ce.get(T);if(Ee.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ee.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ee.__hasExternalTextures)C.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Te=T.depthTexture;if(Ee.__boundDepthTexture!==Te){if(Te!==null&&Ce.has(Te)&&(T.width!==Te.image.width||T.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(me=!0);let Xe=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?B=Xe[O][X]:B=Xe[O],ae=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?B=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?B=Xe[X]:B=Xe,I.copy(T.viewport),R.copy(T.scissor),N=T.scissorTest}else I.copy(ee).multiplyScalar(V).floor(),R.copy(ue).multiplyScalar(V).floor(),N=_e;if(Ae.bindFramebuffer(L.FRAMEBUFFER,B)&&q&&Ae.drawBuffers(T,B),Ae.viewport(I),Ae.scissor(R),Ae.setScissorTest(N),ae){let Ee=Ce.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,X)}else if(me){let Ee=Ce.get(T.texture),ze=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,X||0,ze)}E=-1},this.readRenderTargetPixels=function(T,O,X,q,B,ae,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){Ae.bindFramebuffer(L.FRAMEBUFFER,be);try{let Ee=T.texture,ze=Ee.format,Xe=Ee.type;if(!Ke.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&X>=0&&X<=T.height-B&&L.readPixels(O,X,q,B,Ye.convert(ze),Ye.convert(Xe),ae)}finally{let Ee=P!==null?Ce.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,q,B,ae,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){let Ee=T.texture,ze=Ee.format,Xe=Ee.type;if(!Ke.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-q&&X>=0&&X<=T.height-B){Ae.bindFramebuffer(L.FRAMEBUFFER,be);let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),L.readPixels(O,X,q,B,Ye.convert(ze),Ye.convert(Xe),0);let nt=P!==null?Ce.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,nt);let gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await kp(L,gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.deleteBuffer(Te),L.deleteSync(gt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,X=0){T.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(T.image.width*q),ae=Math.floor(T.image.height*q),me=O!==null?O.x:0,be=O!==null?O.y:0;C.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,me,be,B,ae),Ae.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,q=null,B=0){T.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let ae,me,be,Ee,ze,Xe,Te,nt,gt,vt=T.isCompressedTexture?T.mipmaps[B]:T.image;X!==null?(ae=X.max.x-X.min.x,me=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Ee=X.min.x,ze=X.min.y,Xe=X.isBox3?X.min.z:0):(ae=vt.width,me=vt.height,be=vt.depth||1,Ee=0,ze=0,Xe=0),q!==null?(Te=q.x,nt=q.y,gt=q.z):(Te=0,nt=0,gt=0);let Zt=Ye.convert(O.format),at=Ye.convert(O.type),Re;O.isData3DTexture?(C.setTexture3D(O,0),Re=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Re=L.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=L.getParameter(L.UNPACK_ROW_LENGTH),ct=L.getParameter(L.UNPACK_IMAGE_HEIGHT),gn=L.getParameter(L.UNPACK_SKIP_PIXELS),fs=L.getParameter(L.UNPACK_SKIP_ROWS),jt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ee),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);let lr=T.isDataArrayTexture||T.isData3DTexture,Mt=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Cn=Ce.get(T),hr=Ce.get(O),an=Ce.get(Cn.__renderTarget),_i=Ce.get(hr.__renderTarget);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let xi=0;xi<be;xi++)lr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,B,Xe+xi),T.isDepthTexture?(Mt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,B,gt+xi),L.blitFramebuffer(Ee,ze,ae,me,Te,nt,ae,me,L.DEPTH_BUFFER_BIT,L.NEAREST)):Mt?L.copyTexSubImage3D(Re,B,Te,nt,gt+xi,Ee,ze,ae,me):L.copyTexSubImage2D(Re,B,Te,nt,gt+xi,Ee,ze,ae,me);Ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mt?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Re,B,Te,nt,gt,ae,me,be,Zt,at,vt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,B,Te,nt,gt,ae,me,be,Zt,vt.data):L.texSubImage3D(Re,B,Te,nt,gt,ae,me,be,Zt,at,vt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Te,nt,ae,me,Zt,at,vt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Te,nt,vt.width,vt.height,Zt,vt.data):L.texSubImage2D(L.TEXTURE_2D,B,Te,nt,ae,me,Zt,at,vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Hn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct),L.pixelStorei(L.UNPACK_SKIP_PIXELS,gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,fs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,jt),B===0&&O.generateMipmaps&&L.generateMipmap(Re),Ae.unbindTexture()},this.copyTextureToTexture3D=function(T,O,X=null,q=null,B=0){return T.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,X,q,B)},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ae.unbindTexture()},this.resetState=function(){w=0,b=0,P=null,Ae.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var $o=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jo=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new D,ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends qt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rs,mr=new D,Cs=new D,Is=new D,Ps=new ke,gr=new ke,kd=new Ve,Eo=new D,_r=new D,To=new D,Qu=new ke,_c=new ke,ed=new ke,Ii=class extends St{constructor(e=new ni){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Js(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new ns(n,3,0,!1)),Rs.setAttribute("uv",new ns(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),kd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ao(Eo.set(-.5,-.5,0),Is,o,Cs,s,r),Ao(_r.set(.5,-.5,0),Is,o,Cs,s,r),Ao(To.set(.5,.5,0),Is,o,Cs,s,r),Qu.set(0,0),_c.set(1,0),ed.set(1,1);let a=e.ray.intersectTriangle(Eo,_r,To,!1,mr);if(a===null&&(Ao(_r.set(-.5,.5,0),Is,o,Cs,s,r),_c.set(0,1),a=e.ray.intersectTriangle(Eo,To,_r,!1,mr),a===null))return;let c=e.ray.origin.distanceTo(mr);c<e.near||c>e.far||t.push({distance:c,point:mr.clone(),uv:Ai.getInterpolation(mr,Eo,_r,To,Qu,_c,ed,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ao(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*Ps.x-s*Ps.y,gr.y=s*Ps.x+r*Ps.y):gr.copy(Ps),i.copy(e),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(kd)}var td=new D,nd=new rt,id=new rt,F3=new D,sd=new Ve,wo=new D,xc=new sn,rd=new Ve,yc=new Ys,jo=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(s),e.ray.intersectsSphere(xc)!==!1&&(rd.copy(s).invert(),yc.copy(e.ray).applyMatrix4(rd),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nd.fromBufferAttribute(s.attributes.skinIndex,e),id.fromBufferAttribute(s.attributes.skinWeight,e),td.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=id.getComponent(r);if(o!==0){let a=nd.getComponent(r);sd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(F3.copy(td).applyMatrix4(sd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qo=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ht,h=Ht,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},od=new Ve,O3=new Ve,ea=class i{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:O3;od.multiplyMatrices(a,t[r]),od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qo(t,e,e,ln,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},is=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new Ve,ad=new Ve,Ro=[],cd=new hn,B3=new Ve,xr=new xt,yr=new sn,ta=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),cd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),yr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),ad.multiplyMatrices(n,Ls),xr.matrixWorld=ad,xr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){let c=Ro[o];c.instanceId=r,c.object=this,t.push(c)}Ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(s*this.count),s,this.count,Hl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ss=class extends qt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},na=new D,ia=new D,ld=new Ve,vr=new Ys,Co=new sn,vc=new D,hd=new D,Pi=class extends St{constructor(e=new bt,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)na.fromBufferAttribute(t,s-1),ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;ld.copy(s).invert(),vr.copy(e.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=h.getX(_),v=h.getX(_+1),S=Io(this,e,vr,c,m,v);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Io(this,e,vr,c,_,g);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=Io(this,e,vr,c,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=Io(this,e,vr,c,p-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(na.fromBufferAttribute(o,s),ia.fromBufferAttribute(o,r),t.distanceSqToSegment(na,ia,vc,hd)>n)return;vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vc);if(!(c<e.near||c>e.far))return{distance:c,point:hd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ud=new D,dd=new D,sa=class extends Pi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ud.fromBufferAttribute(t,s),dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ud.distanceTo(dd);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ra=class extends Pi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends qt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new Ve,bl=new Ys,Po=new sn,Lo=new D,js=class extends St{constructor(e=new bt,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;fd.copy(s).invert(),bl.copy(e.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);Lo.fromBufferAttribute(u,g),pd(Lo,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Lo.fromBufferAttribute(u,p),pd(Lo,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pd(i,e,t,n,s,r,o){let a=bl.distanceSqToPoint(i);if(a<t){let c=new D;bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Lt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oa=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,h=new ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var aa=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-S),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],x=h[m][v],A=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&f.push(S,x,w),(m!==n-1||c<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qs=class extends qt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends Qs{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Un=class extends qt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function z3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function k3(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function md(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Hd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case su:r=e,a=2*t-n;break;case ru:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case su:o=e,c=2*n-t;break;case ru:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[l+A]+S*o[c+A]+x*o[u+A];return r}},Tl=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Al=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&z3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Xs;var Di=class extends un{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ws;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends un{};ca.prototype.ValueTypeName="color";var ii=class extends un{};ii.prototype.ValueTypeName="number";var wl=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},si=class extends un{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};si.prototype.ValueTypeName="quaternion";si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends un{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ws;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends un{};ri.prototype.ValueTypeName="vector";var la=class{constructor(e="",t=-1,n=[],s=dp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Sn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(V3(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=k3(c);c=md(c,1,h),l=md(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ii(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,_){if(f.length!==0){let g=[],m=[];Hd(f,g,m,p),g.length!==0&&_.push(new u(d,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let _=0;_<d[p].morphTargets.length;_++)f[d[p].morphTargets[_]]=-1;for(let _ in f){let g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){let S=d[p];g.push(S.time),m.push(S.morphTarget===_?1:0)}s.push(new ii(".morphTargetInfluence["+_+"]",g,m))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ri,f+".position",d,"pos",s),n(si,f+".quaternion",d,"rot",s),n(ri,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function H3(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ii;case"vector":case"vector2":case"vector3":case"vector4":return ri;case"color":return ca;case"quaternion":return si;case"bool":case"boolean":return Di;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function V3(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=H3(i.type);if(i.times===void 0){let t=[],n=[];Hd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},G3=new Rl,oi=class{constructor(e){this.manager=e!==void 0?e:G3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yn={},Cl=class extends Error{constructor(e,t){super(e),this.response=t}},Dr=class extends oi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Yn[e]!==void 0){Yn[e].push({onLoad:t,onProgress:n,onError:s});return}Yn[e]=[],Yn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Yn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:S,value:x})=>{if(S)m.close();else{_+=x.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let w=0,b=h.length;w<b;w++){let P=h[w];P.onProgress&&P.onProgress(A)}m.enqueue(x),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Cl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{wi.add(e,l);let h=Yn[e];delete Yn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Yn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Yn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Il=class extends oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ir("img");function c(){h(),wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ha=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},er=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ua=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new Ve,gd=new D,_d=new D,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=class extends Nr{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},da=class extends er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xd=new Ve,Mr=new D,Sc=new D,Ll=class extends Nr{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Sc.copy(n.position),Sc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sc),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},ai=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dl=class extends Nr{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ui=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fa=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(e,c),r.manager.itemStart(e)}};var Zl="\\[\\]\\.:\\/",W3=new RegExp("["+Zl+"]","g"),Kl="[^"+Zl+"]",X3="[^"+Zl.replace("\\.","")+"]",q3=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Y3=/(WCOD+)?/.source.replace("WCOD",X3),Z3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),K3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),$3=new RegExp("^"+q3+Y3+Z3+K3+"$"),J3=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W3,"")}static parseTrackName(e){let t=$3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Nl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M4=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);function $l(i,e){if(e===Cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fr||e===ga){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Fr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ya=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ui.extractUrlBase(e);o=Ui.resolveURL(l,this.path)}else o=Ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Dr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Yd){try{o[Je.KHR_BINARY_GLTF]=new xh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Th(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:o[u]=new th;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[u]=new yh(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[u]=new vh;break;case Je.KHR_MESH_QUANTIZATION:o[u]=new Mh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function j3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eh=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Se(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Gt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new os(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ai(h),l.distance=u;break;case"spot":l=new da(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},th=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}},nh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ih=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},rh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ph=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},mh=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gh=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},_h=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==dn.TRIANGLES&&l.mode!==dn.TRIANGLE_STRIP&&l.mode!==dn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let _=new Ve,g=new D,m=new nn,v=new D(1,1,1),S=new ta(p.geometry,p.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),S.setMatrixAt(x,_.compose(g,m,v));for(let x in c)if(x==="_COLOR_0"){let A=c[x];S.instanceColor=new is(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);St.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Yd="glTF",Or=12,Gd={JSON:1313821514,BIN:5130562},xh=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Or),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Or,r=new DataView(e,Or),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Gd.JSON){let l=new Uint8Array(e,Or+o,a);this.content=n.decode(l)}else if(c===Gd.BIN){let l=Or+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=bh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=bh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=nr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(f)},a,l,Gt,d)})})}},vh=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mh=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,_=p-l,g=-2*f+3*d,m=f-d,v=1-g,S=m-d+u;for(let x=0;x!==a;x++){let A=o[_+x+a],w=o[_+x+c]*h,b=o[p+x+a],P=o[p+x]*h;r[x]=v*A+S*w+g*b+m*P}return r}},Q3=new nn,Sh=class extends va{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q3.fromArray(r).normalize().toArray(r),r}},dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wd={9728:Ht,9729:Kt,9984:Ol,9985:Er,9986:Ds,9987:Pn},Xd={33071:$n,33648:Rr,10497:Qn},Jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eg={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tg(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),i.DefaultMaterial}function as(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ng(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ig(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sg(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ql(t.attributes):e=i.indices+":"+Ql(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ql(i.targets[n]);return e}function Ql(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rg(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var og=new Ve,Th=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new j3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ha(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return as(r,a,s),ci(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ui.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Jl[s.type],a=nr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Jl[s.type],l=nr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(v);S||(_=new l(a,m*f,s.count*f/h),S=new Js(_,f/h),t.cache.add(v,S)),g=new ns(S,c,d%f/h,p)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new Tt(_,c,p);if(s.sparse!==void 0){let m=Jl.SCALAR,v=nr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,A=new v(o[1],S,s.sparse.count*m),w=new l(o[2],x,s.sparse.count*c);a!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,P=A.length;b<P;b++){let E=A[b];if(g.setX(E,w[b*c]),c>=2&&g.setY(E,w[b*c+1]),c>=3&&g.setZ(E,w[b*c+2]),c>=4&&g.setW(E,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wd[d.magFilter]||Kt,h.minFilter=Wd[d.minFilter]||Pn,h.wrapS=Xd[d.wrapS]||Qn,h.wrapT=Xd[d.wrapT]||Qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){let g=new Lt(_);g.needsUpdate=!0,d(g)}),t.load(Ui.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ci(u,o),u.userData.mimeType=o.mimeType||rg(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new rs,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ss,qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Gt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=zt);let h=r.alphaMode||jl.OPAQUE;if(h===jl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&o!==Vt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&as(s,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return qd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=sg(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=qd(new bt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?tg(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],g=o[f],m,v=l[f];if(g.mode===dn.TRIANGLES||g.mode===dn.TRIANGLE_STRIP||g.mode===dn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new jo(_,v):new xt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===dn.TRIANGLE_STRIP?m.geometry=$l(m.geometry,ga):g.mode===dn.TRIANGLE_FAN&&(m.geometry=$l(m.geometry,Fr));else if(g.mode===dn.LINES)m=new sa(_,v);else if(g.mode===dn.LINE_STRIP)m=new Pi(_,v);else if(g.mode===dn.LINE_LOOP)m=new ra(_,v);else if(g.mode===dn.POINTS)m=new js(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ig(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ci(m,r),g.extensions&&as(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&as(s,u[0],r),u[0];let d=new tn;r.extensions&&as(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(Pd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $s(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ea(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let v=0,S=d.length;v<S;v++){let x=d[v],A=f[v],w=p[v],b=_[v],P=g[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let E=n._createAnimationTracks(x,A,w,b,P);if(E)for(let y=0;y<E.length;y++)m.push(E[y])}return new la(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,og)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Lr:l.length>1?h=new tn:l.length===1?h=l[0]:h=new St,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ci(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tn;n.name&&(r.name=s.createUniqueName(n.name)),ci(r,n),n.extensions&&as(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof qt||d instanceof Lt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Fi[r.path]===Fi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Fi[r.path]){case Fi.weights:l=ii;break;case Fi.rotation:l=si;break;case Fi.position:case Fi.scale:l=ri;break;default:switch(n.itemSize){case 1:l=ii;break;case 2:case 3:default:l=ri;break}break}let h=s.interpolation!==void 0?eg[s.interpolation]:Xs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+Fi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof si?Sh:va;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ag(i,e,t){let n=e.attributes,s=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let h=Eh(nr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Eh(nr[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function qd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=bh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return je.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),ci(i,e),ag(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ng(i,e.targets,t):i})}function Zd(i){let e=new Map,t=new Map,n=i.clone();return Kd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Kd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Kd(i.children[n],e.children[n],t)}var It={CX:206,CZ:215,R:120,HREF:20.94,step:1.9913366336633664,x0:43,z0:47,nx:122,nz:123,grid:[[-11.08,-10.87,-10.68,-10.52,-10.38,-10.22,-10.09,-9.91,-9.75,-9.62,-9.47,-9.31,-9.13,-9.13,-9.12,-9.03,-8.9,-8.77,-8.84,-8.77,-8.68,-8.69,-8.72,-8.69,-8.79,-8.92,-8.96,-9.08,-9.15,-9.32,-9.43,-9.42,-9.59,-9.93,-10.14,-10.38,-10.59,-10.79,-10.98,-11.23,-11.36,-11.49,-11.57,-11.63,-12.01,-12.26,-12.29,-12.35,-12.45,-12.51,-12.51,-12.48,-12.41,-12.35,-12.31,-12.25,-12.25,-12.31,-12.37,-12.54,-12.72,-12.89,-13.01,-13.09,-13.21,-13.19,-13.18,-13.23,-13.28,-13.23,-13.29,-13.66,-13.95,-13.95,-13.9,-14.06,-14.1,-14.09,-14.03,-14.01,-14.04,-14.07,-14.09,-13.98,-14.01,-14.05,-14.05,-14.07,-14.07,-14.06,-14.08,-14.11,-14.15,-14.19,-14.19,-14.17,-14.14,-14.13,-14.1,-14.07,-14.04,-14.02,-13.79,-13.7,-13.67,-13.57,-13.47,-13.37,-13.38,-13.49,-13.49,-13.48,-13.46,-13.44,-13.45,-13.49,-13.43,-13.37,-13.39,-13.24,-12.78,-12.57],[-10.5,-10.29,-10.11,-9.95,-9.77,-9.54,-9.4,-9.24,-9.17,-9.03,-8.79,-8.51,-8.44,-8.5,-8.46,-8.37,-8.26,-8.17,-8.2,-8.13,-8.07,-8.11,-8.09,-8.16,-8.18,-8.26,-8.38,-8.45,-8.61,-8.61,-8.62,-8.64,-8.87,-9.15,-9.54,-9.84,-10.1,-10.3,-10.57,-10.77,-10.91,-11.21,-11.42,-11.41,-11.5,-11.71,-11.83,-11.91,-12.07,-12.21,-12.31,-12.37,-12.4,-12.39,-12.29,-12.2,-12.26,-12.28,-12.31,-12.33,-12.51,-12.67,-12.78,-12.86,-12.97,-12.94,-12.93,-12.99,-13.04,-12.97,-13.01,-13.38,-13.78,-13.85,-13.78,-13.88,-13.93,-13.92,-13.88,-13.81,-13.82,-13.83,-13.87,-13.65,-13.84,-14.06,-14.05,-14.05,-14.06,-14.04,-14.06,-13.96,-13.85,-13.84,-13.84,-13.8,-13.76,-13.76,-13.76,-13.74,-13.69,-13.62,-13.17,-13.21,-13.25,-13.18,-13.17,-13.23,-13.17,-13.32,-13.26,-13.2,-13.16,-13.14,-13.14,-13.22,-13.16,-13.1,-13.13,-13.05,-12.75,-12.54],[-9.94,-9.75,-9.53,-9.31,-9.12,-8.94,-8.82,-8.7,-8.56,-8.4,-8.2,-7.91,-7.83,-7.86,-7.83,-7.77,-7.66,-7.49,-7.53,-7.52,-7.46,-7.47,-7.54,-7.41,-7.35,-7.65,-7.78,-7.87,-7.97,-8.15,-8.08,-8.2,-8.36,-8.66,-9,-9.3,-9.52,-9.7,-9.85,-9.96,-10.16,-10.33,-10.49,-10.67,-10.9,-11.02,-11.02,-11.08,-11.25,-11.41,-11.55,-11.67,-11.94,-12.1,-12.19,-12.15,-12.17,-12.2,-12.22,-12.21,-12.32,-12.46,-12.55,-12.63,-12.71,-12.69,-12.68,-12.75,-12.79,-12.72,-12.78,-13.17,-13.65,-13.7,-13.56,-13.61,-13.67,-13.65,-13.66,-13.45,-13.42,-13.45,-13.72,-13.69,-13.77,-13.97,-14.03,-14.02,-14.03,-14.04,-13.99,-13.49,-13.34,-13.33,-13.36,-13.35,-13.37,-13.37,-13.38,-13.39,-13.35,-13.32,-13.08,-13.05,-13.01,-13.04,-13.11,-13.2,-13.27,-13.29,-13.17,-13.08,-12.96,-12.88,-12.88,-12.97,-12.9,-12.84,-12.87,-12.84,-12.65,-12.47],[-9.34,-9.14,-8.93,-8.68,-8.45,-8.32,-8.26,-8.05,-7.89,-7.72,-7.52,-7.36,-7.38,-7.29,-7.21,-7.12,-6.9,-6.82,-6.97,-6.95,-6.79,-6.85,-6.9,-6.9,-6.9,-7.09,-7.26,-7.4,-7.45,-7.7,-7.86,-7.96,-8.18,-8.35,-8.54,-8.68,-8.77,-8.83,-8.87,-8.84,-8.96,-9.24,-9.37,-9.5,-9.66,-9.85,-9.96,-10.01,-10.23,-10.38,-10.49,-10.55,-10.8,-11.1,-11.25,-11.22,-11.23,-11.5,-11.75,-11.86,-11.96,-12.14,-12.26,-12.38,-12.46,-12.43,-12.44,-12.5,-12.55,-12.49,-12.53,-13.04,-13.31,-13.26,-13.38,-13.35,-13.4,-13.37,-13.44,-13.24,-13.03,-13.11,-13.6,-13.6,-13.55,-13.51,-13.87,-13.99,-13.96,-13.92,-13.22,-12.65,-12.56,-12.47,-12.57,-12.68,-12.73,-12.76,-12.79,-12.79,-12.81,-12.9,-12.96,-13.03,-12.98,-12.92,-13.01,-13.11,-13.25,-13.25,-13.11,-12.99,-12.85,-12.67,-12.64,-12.71,-12.63,-12.59,-12.61,-12.66,-12.55,-12.38],[-8.79,-8.58,-8.36,-8.16,-7.96,-7.78,-7.74,-7.59,-7.33,-7.14,-7.15,-7.08,-7.04,-6.85,-6.74,-6.7,-6.54,-6.43,-6.56,-6.46,-6.27,-6.45,-6.53,-6.57,-6.58,-6.68,-6.86,-7.03,-7.16,-7.4,-7.58,-7.63,-7.58,-7.77,-7.93,-7.98,-7.89,-7.81,-7.86,-7.83,-8.01,-8.12,-8.12,-8.19,-8.25,-8.36,-8.53,-8.66,-8.89,-8.99,-9.21,-9.41,-9.59,-9.69,-9.9,-10.13,-10.28,-10.37,-10.55,-10.7,-10.96,-11.29,-11.78,-12.15,-12.22,-12.18,-12.2,-12.26,-12.3,-12.22,-12.22,-12.69,-13.12,-13.21,-13.27,-13.19,-13.12,-13.09,-13.2,-13.11,-12.71,-12.89,-13.44,-13.09,-12.85,-12.76,-12.63,-12.65,-12.57,-12.46,-12.05,-11.73,-11.74,-11.7,-11.77,-12.07,-12.11,-12.1,-12.07,-12.08,-12.12,-12.2,-12.37,-12.59,-12.89,-12.59,-12.62,-12.65,-13.04,-13.03,-12.89,-12.75,-12.61,-12.41,-12.32,-12.43,-12.38,-12.32,-12.35,-12.34,-12.35,-12.04],[-8.24,-7.98,-7.77,-7.58,-7.42,-7.29,-7.26,-7.12,-6.93,-6.82,-6.79,-6.7,-6.61,-6.48,-6.41,-6.34,-6.3,-6.26,-6.14,-6.1,-6,-6.12,-6.31,-6.33,-6.41,-6.52,-6.68,-6.86,-6.94,-7.23,-7.2,-6.98,-7.13,-7.18,-7.32,-7.32,-7.27,-7.28,-7.27,-7.39,-7.58,-7.68,-7.68,-7.72,-7.75,-7.77,-7.8,-7.87,-7.97,-8.03,-8.2,-8.36,-8.59,-8.75,-8.9,-9.24,-9.4,-9.57,-9.67,-9.87,-10.3,-10.87,-11.49,-11.88,-11.96,-11.94,-11.95,-12.02,-12.03,-11.94,-11.87,-12.28,-12.65,-12.85,-12.82,-12.83,-12.65,-12.63,-12.64,-12.65,-12.35,-12.43,-12.55,-12.16,-11.97,-11.95,-11.74,-11.55,-11.4,-11.31,-11.15,-10.74,-10.83,-10.72,-10.95,-11.3,-11.34,-11.26,-11.16,-11.23,-11.32,-11.42,-11.59,-11.79,-12.1,-12.37,-12.05,-11.97,-12.31,-12.3,-12.16,-12.06,-11.98,-11.9,-11.87,-12.08,-12.11,-12.07,-12.09,-12.1,-12.12,-11.71],[-7.74,-7.44,-7.28,-7.13,-7.02,-6.88,-6.82,-6.67,-6.55,-6.47,-6.45,-6.3,-6.2,-6.15,-6.14,-6.11,-6.05,-5.98,-5.89,-5.92,-5.92,-5.94,-6.1,-6.12,-6.19,-6.35,-6.52,-6.83,-6.95,-7.09,-6.96,-6.97,-6.93,-6.92,-6.94,-6.98,-6.96,-6.97,-6.99,-7.15,-7.31,-7.38,-7.42,-7.45,-7.45,-7.48,-7.5,-7.53,-7.58,-7.62,-7.69,-7.67,-7.63,-7.87,-8.15,-8.72,-8.9,-9,-9.11,-9.32,-9.81,-10.2,-11.26,-11.64,-11.71,-11.69,-11.71,-11.77,-11.75,-11.68,-11.62,-11.9,-12.19,-12.53,-12.55,-12.39,-12.08,-11.79,-11.49,-11.4,-11.14,-11.01,-11.17,-11.09,-10.97,-10.82,-10.62,-10.36,-10.12,-10.16,-10.13,-9.75,-9.95,-9.89,-10.21,-10.46,-10.37,-10.31,-10.24,-10.36,-10.49,-10.62,-10.91,-11.15,-11.17,-11.52,-11.39,-11.18,-11.23,-11.32,-11.11,-11.05,-11.1,-11.26,-11.46,-11.81,-11.84,-11.81,-11.85,-11.82,-11.81,-11.39],[-7.4,-6.99,-6.85,-6.8,-6.67,-6.55,-6.44,-6.35,-6.23,-6.16,-6.1,-6,-5.95,-5.93,-5.93,-5.92,-5.81,-5.75,-5.7,-5.72,-5.72,-5.65,-5.46,-5.26,-5.32,-5.86,-6.38,-6.8,-6.94,-6.92,-6.83,-6.86,-6.87,-6.86,-6.82,-6.84,-6.9,-6.81,-6.81,-6.89,-7.12,-7.15,-7.19,-7.23,-7.25,-7.26,-7.31,-7.31,-7.31,-7.37,-7.42,-7.35,-7.24,-7.4,-7.77,-8.37,-8.59,-8.67,-8.82,-9.06,-9.42,-9.76,-11.03,-11.41,-11.46,-11.44,-11.45,-11.52,-11.46,-11.43,-11.42,-11.48,-11.75,-12.04,-12.01,-11.75,-11.39,-10.87,-10.41,-10.2,-10.02,-9.97,-9.95,-9.87,-9.64,-9.51,-9.52,-9.09,-8.85,-8.92,-9.01,-9.05,-9.19,-9.26,-9.55,-9.59,-9.42,-9.39,-9.34,-9.4,-9.6,-9.63,-9.85,-10.1,-10.17,-10.39,-10.49,-10.51,-10.6,-10.57,-10.43,-10.35,-10.49,-10.69,-11.11,-11.52,-11.55,-11.52,-11.56,-11.57,-11.53,-11.05],[-7.15,-6.63,-6.43,-6.38,-6.33,-6.24,-6.15,-6.1,-6.02,-5.99,-5.91,-5.87,-5.83,-5.84,-5.85,-5.77,-5.69,-5.63,-5.55,-5.55,-5.52,-5.19,-4.91,-4.94,-5.11,-5.61,-6.28,-6.6,-6.75,-6.64,-6.6,-6.68,-6.77,-6.76,-6.75,-6.77,-6.83,-6.75,-6.77,-6.82,-7.04,-6.92,-6.98,-7.08,-7.07,-7.08,-7.15,-7.13,-7.15,-7.2,-7.25,-7.16,-7.11,-7.27,-7.51,-8.07,-8.26,-8.4,-8.57,-8.82,-9.22,-9.99,-10.93,-11.16,-11.21,-11.18,-11.2,-11.26,-11.21,-11.18,-11.08,-11.03,-11.05,-11.08,-11.03,-10.68,-10.32,-9.8,-9.51,-9.27,-8.91,-8.55,-8.55,-8.61,-8.42,-8.48,-8.48,-8.35,-8.19,-8.22,-8.34,-8.57,-8.59,-8.58,-8.72,-8.72,-8.65,-8.74,-8.64,-8.47,-8.45,-8.44,-8.48,-8.65,-8.79,-8.97,-9.07,-9.27,-9.47,-9.79,-9.76,-9.72,-9.93,-10.09,-10.62,-11.2,-11.23,-11.23,-11.28,-11.32,-11.24,-10.75],[-6.95,-6.35,-6.22,-6.07,-6.09,-6.03,-6,-5.94,-5.89,-5.87,-5.82,-5.79,-5.77,-5.77,-5.78,-5.71,-5.63,-5.51,-5.44,-5.43,-5.42,-5.12,-4.86,-5.03,-5.21,-5.48,-6.11,-6.37,-6.44,-6.43,-6.5,-6.59,-6.66,-6.68,-6.66,-6.66,-6.72,-6.76,-6.83,-6.8,-6.93,-6.85,-6.91,-6.95,-6.97,-6.95,-6.99,-7,-7.03,-7.05,-7.06,-7.04,-7.07,-7.2,-7.34,-7.83,-8.02,-8.13,-8.36,-8.61,-9.11,-9.89,-10.75,-10.91,-10.98,-10.93,-10.94,-11,-10.95,-10.9,-10.58,-10.3,-10.07,-9.95,-9.79,-9.5,-9.26,-9.07,-8.97,-8.81,-8.43,-8,-7.95,-7.98,-8.14,-8.16,-8.07,-8.07,-7.98,-7.96,-8,-8.15,-8.11,-8.07,-8.09,-8.11,-8.06,-8.08,-8.16,-8.13,-8.13,-8.07,-7.91,-7.87,-7.89,-7.98,-8.16,-8.26,-8.34,-8.63,-8.82,-8.92,-9.33,-9.61,-10.55,-11,-10.96,-10.94,-11,-11.06,-10.96,-10.45],[-6.59,-6.12,-6.06,-5.91,-5.81,-5.89,-5.9,-5.85,-5.81,-5.8,-5.78,-5.75,-5.73,-5.7,-5.69,-5.66,-5.55,-5.4,-5.27,-5.28,-5.28,-5.14,-4.79,-4.92,-5.08,-5.26,-5.87,-6.28,-6.32,-6.27,-6.39,-6.49,-6.55,-6.57,-6.6,-6.59,-6.62,-6.66,-6.76,-6.76,-6.79,-6.8,-6.79,-6.84,-6.85,-6.84,-6.85,-6.86,-6.91,-6.96,-6.97,-7.05,-7.19,-7.25,-7.28,-7.63,-7.84,-7.92,-8.14,-8.42,-8.96,-9.79,-10.55,-10.66,-10.71,-10.67,-10.68,-10.74,-10.68,-10.63,-10.29,-9.98,-9.77,-9.65,-9.52,-9.34,-9.12,-8.86,-8.67,-8.37,-8.02,-7.77,-7.97,-7.94,-7.95,-7.95,-7.95,-7.94,-7.91,-7.88,-7.98,-8.13,-8.06,-8.04,-8.03,-8.01,-7.97,-7.99,-8.04,-8.05,-8.03,-7.94,-7.76,-7.71,-7.7,-7.77,-8,-8.13,-8.13,-8.18,-8.22,-8.26,-8.26,-9.16,-10.53,-10.74,-10.68,-10.65,-10.71,-10.8,-10.68,-10.43],[-6.17,-6.02,-5.99,-5.87,-5.73,-5.79,-5.82,-5.8,-5.82,-5.79,-5.74,-5.67,-5.63,-5.63,-5.64,-5.61,-5.48,-5.36,-5.2,-5.11,-5.07,-5.01,-4.72,-4.78,-4.89,-4.98,-5.58,-6.07,-6.2,-6.21,-6.31,-6.39,-6.46,-6.47,-6.47,-6.49,-6.5,-6.48,-6.55,-6.58,-6.61,-6.65,-6.69,-6.75,-6.76,-6.77,-6.79,-6.79,-6.82,-6.8,-6.72,-7.01,-7.15,-7.16,-7.21,-7.44,-7.58,-7.65,-7.83,-8.25,-8.87,-9.54,-10.32,-10.43,-10.45,-10.42,-10.43,-10.48,-10.42,-10.35,-10.14,-9.93,-9.74,-9.59,-9.45,-9.33,-9.12,-8.81,-8.47,-8.11,-7.72,-7.48,-7.91,-7.86,-7.79,-7.89,-7.93,-7.88,-7.84,-7.86,-8.01,-8.11,-7.92,-7.92,-7.98,-7.98,-7.96,-7.96,-7.98,-8,-7.97,-7.87,-7.7,-7.69,-7.69,-7.72,-7.9,-8.01,-8.05,-8.09,-8.12,-8.14,-8.19,-9.89,-10.32,-10.44,-10.37,-10.35,-10.43,-10.54,-10.44,-10.35],[-6.01,-5.89,-5.83,-5.81,-5.74,-5.72,-5.71,-5.79,-5.78,-5.71,-5.66,-5.63,-5.6,-5.6,-5.59,-5.56,-5.49,-5.33,-5.13,-4.98,-4.91,-4.9,-4.71,-4.68,-4.74,-4.74,-5.29,-5.86,-6.05,-6.1,-6.15,-6.21,-6.27,-6.26,-6.21,-6.27,-6.31,-6.28,-6.33,-6.4,-6.4,-6.38,-6.41,-6.46,-6.51,-6.57,-6.6,-6.65,-6.66,-6.23,-5.7,-6.85,-7,-7.02,-7.08,-7.3,-7.48,-7.52,-7.64,-8.05,-8.6,-9.25,-10.08,-10.18,-10.2,-10.17,-10.19,-10.24,-10.2,-10.09,-9.98,-9.82,-9.65,-9.52,-9.41,-9.31,-9.12,-8.75,-8.34,-7.93,-7.54,-7.36,-7.81,-7.81,-7.77,-7.85,-7.89,-7.86,-7.87,-7.93,-8.01,-8.04,-7.82,-7.86,-7.91,-7.97,-7.94,-7.93,-7.94,-7.95,-7.93,-7.84,-7.67,-7.68,-7.69,-7.73,-7.77,-7.87,-7.93,-7.99,-8.03,-8.06,-8.14,-9.77,-10.07,-10.15,-10.09,-10.08,-10.15,-10.17,-10.12,-9.85],[-6.07,-5.94,-5.8,-5.79,-5.72,-5.71,-5.56,-5.68,-5.67,-5.64,-5.59,-5.57,-5.53,-5.47,-5.49,-5.54,-5.49,-5.31,-5.1,-4.88,-4.8,-4.79,-4.74,-4.64,-4.67,-4.7,-5.08,-5.66,-5.81,-5.89,-5.97,-6.05,-6.07,-5.95,-5.84,-5.93,-5.94,-5.94,-6.02,-6.19,-6.18,-6.04,-5.99,-6,-6.03,-6.06,-6.1,-6.2,-6.29,-5.82,-5.46,-6.1,-6.63,-6.87,-6.93,-7.12,-7.11,-7.23,-7.55,-7.88,-8.47,-9.04,-9.79,-9.9,-9.95,-9.92,-9.94,-10,-9.96,-9.85,-9.79,-9.7,-9.56,-9.44,-9.36,-9.28,-9.09,-8.7,-8.27,-7.85,-7.43,-7.34,-7.73,-7.73,-7.68,-7.79,-7.85,-7.82,-7.84,-7.88,-7.91,-7.94,-7.8,-7.87,-7.91,-7.93,-7.92,-7.89,-7.89,-7.89,-7.89,-7.82,-7.68,-7.67,-7.67,-7.72,-7.64,-7.76,-7.83,-7.88,-7.94,-8.01,-8.11,-9.59,-9.78,-9.88,-9.81,-9.82,-9.84,-9.84,-9.78,-9.11],[-6.12,-5.9,-5.83,-5.76,-5.7,-5.63,-5.54,-5.57,-5.59,-5.57,-5.5,-5.37,-5.28,-5.24,-5.28,-5.44,-5.5,-5.32,-5.05,-4.79,-4.67,-4.68,-4.71,-4.6,-4.66,-4.7,-4.96,-5.48,-5.61,-5.69,-5.77,-5.89,-5.9,-5.72,-5.56,-5.59,-5.56,-5.59,-5.76,-6.01,-6.01,-5.8,-5.74,-5.75,-5.72,-5.77,-5.84,-5.91,-5.96,-5.67,-5.61,-5.8,-6.39,-6.76,-6.79,-6.75,-6.74,-7.13,-7.53,-7.84,-8.34,-8.91,-9.58,-9.67,-9.7,-9.67,-9.69,-9.75,-9.72,-9.64,-9.6,-9.54,-9.45,-9.37,-9.3,-9.23,-8.94,-8.07,-7.64,-7.25,-7.08,-7.28,-7.62,-7.6,-7.57,-7.64,-7.66,-7.7,-7.71,-7.72,-7.78,-7.87,-7.86,-7.84,-7.83,-7.84,-7.79,-7.8,-7.8,-7.79,-7.82,-7.78,-7.76,-7.77,-7.75,-7.74,-7.52,-7.67,-7.78,-7.84,-7.89,-7.94,-8.11,-9.4,-9.52,-9.6,-9.53,-9.54,-9.58,-9.56,-9.51,-8.73],[-6.06,-5.97,-5.83,-5.75,-5.71,-5.62,-5.55,-5.5,-5.52,-5.45,-5.24,-5.16,-5.14,-5.14,-5.13,-5.17,-5.34,-5.26,-5.03,-4.84,-4.6,-4.6,-4.62,-4.62,-4.67,-4.72,-4.91,-5.36,-5.49,-5.55,-5.64,-5.73,-5.75,-5.63,-5.41,-5.41,-5.4,-5.39,-5.48,-5.89,-5.91,-5.65,-5.6,-5.61,-5.56,-5.54,-5.72,-5.79,-5.8,-5.77,-5.96,-6.13,-6.35,-6.65,-6.68,-6.6,-6.75,-7.12,-7.5,-7.88,-8.26,-8.75,-9.27,-9.44,-9.45,-9.44,-9.44,-9.5,-9.44,-9.4,-9.35,-9.29,-8.86,-8.5,-8.45,-8.43,-8.23,-7.38,-6.97,-6.93,-7.01,-7.14,-7.37,-7.43,-7.45,-7.4,-7.34,-7.33,-7.37,-7.4,-7.58,-7.73,-7.7,-7.67,-7.75,-7.76,-7.64,-7.61,-7.68,-7.69,-7.76,-7.78,-7.77,-7.77,-7.72,-7.68,-7.42,-7.53,-7.67,-7.78,-7.91,-8.1,-8.09,-9.16,-9.27,-9.35,-9.27,-9.27,-9.37,-9.29,-9.24,-8.45],[-6.19,-6.04,-5.9,-5.8,-5.73,-5.63,-5.55,-5.47,-5.45,-5.34,-5.08,-5.03,-5.02,-5.02,-4.98,-4.95,-4.97,-5.11,-5.01,-4.9,-4.75,-4.73,-4.71,-4.68,-4.72,-4.74,-4.85,-5.32,-5.43,-5.47,-5.54,-5.63,-5.64,-5.55,-5.38,-5.38,-5.4,-5.42,-5.5,-5.79,-5.81,-5.55,-5.52,-5.52,-5.49,-5.39,-5.29,-5.67,-5.77,-5.78,-5.95,-6.13,-6.3,-6.55,-6.63,-6.7,-6.92,-7.28,-7.63,-7.98,-8.28,-8.66,-9.04,-9.21,-9.21,-9.19,-9.22,-9.22,-9.11,-9.06,-8.81,-8.66,-8.34,-7.95,-7.79,-7.71,-7.46,-6.94,-6.75,-6.8,-6.9,-7.03,-7.07,-7.27,-7.29,-7.21,-7.15,-7.17,-7.25,-7.25,-7.47,-7.54,-7.48,-7.49,-7.82,-7.82,-7.44,-7.42,-7.51,-7.54,-7.6,-7.64,-7.67,-7.63,-7.66,-7.4,-7.17,-7.17,-7.45,-7.87,-8.35,-8.59,-8.69,-8.98,-9.09,-9.08,-9.01,-9.01,-9.11,-9.06,-9.01,-8.21],[-6.26,-6.13,-5.99,-5.88,-5.76,-5.67,-5.57,-5.44,-5.37,-5.26,-4.99,-4.9,-4.86,-4.78,-4.74,-4.73,-4.78,-4.99,-4.96,-4.87,-4.81,-4.78,-4.75,-4.71,-4.71,-4.77,-4.84,-5.22,-5.32,-5.38,-5.45,-5.53,-5.52,-5.39,-5.28,-5.3,-5.33,-5.37,-5.46,-5.7,-5.71,-5.48,-5.45,-5.43,-5.4,-5.36,-5.34,-5.61,-5.75,-5.79,-5.92,-6.07,-6.26,-6.49,-6.55,-6.55,-6.67,-6.88,-7.15,-7.47,-7.69,-8.32,-8.86,-8.97,-8.97,-8.94,-8.96,-8.96,-8.78,-8.72,-8.39,-8.09,-7.84,-7.58,-7.39,-7.27,-7.11,-6.81,-6.6,-6.73,-6.86,-7,-7.05,-7.16,-7.13,-7,-6.98,-7.06,-7.12,-7.1,-7.36,-7.37,-7.24,-7.39,-7.57,-7.6,-7.4,-7.29,-7.34,-7.28,-7.3,-7.35,-7.36,-7.29,-7.17,-6.97,-6.95,-6.93,-7.24,-7.69,-8.06,-8.04,-8.44,-8.78,-8.87,-8.83,-8.77,-8.78,-8.87,-8.84,-8.78,-8],[-6.33,-6.18,-6.05,-5.95,-5.83,-5.73,-5.6,-5.38,-5.15,-5.04,-4.93,-4.67,-4.58,-4.54,-4.57,-4.68,-4.75,-4.89,-4.86,-4.78,-4.78,-4.78,-4.76,-4.72,-4.69,-4.79,-4.86,-5.11,-5.22,-5.29,-5.35,-5.43,-5.38,-5.26,-5.22,-5.2,-5.15,-5.04,-5.14,-5.6,-5.62,-5.45,-5.44,-5.37,-5.37,-5.39,-5.42,-5.59,-5.64,-5.74,-5.88,-5.99,-6.17,-6.45,-6.47,-6.41,-6.55,-6.7,-6.86,-7.01,-7.35,-8.08,-8.65,-8.72,-8.7,-8.7,-8.72,-8.69,-8.47,-8.45,-8.08,-7.72,-7.46,-7.27,-7.13,-7.02,-6.92,-6.77,-6.68,-6.75,-6.83,-6.92,-6.99,-7.1,-7.02,-6.86,-6.85,-6.9,-6.94,-7,-7.27,-7.24,-7.09,-7.14,-7.18,-7.22,-7.22,-7.17,-7.2,-7.07,-7.1,-7.1,-7.09,-7.09,-7.05,-6.95,-6.75,-6.75,-6.79,-6.92,-7.17,-7.16,-7.99,-8.56,-8.61,-8.6,-8.54,-8.56,-8.65,-8.64,-8.54,-8.09],[-6.34,-6.2,-6.06,-5.95,-5.85,-5.72,-5.49,-5.19,-4.81,-4.65,-4.75,-4.6,-4.29,-4.45,-4.62,-4.68,-4.73,-4.5,-4.55,-4.72,-4.71,-4.74,-4.76,-4.75,-4.76,-4.83,-4.89,-5.04,-5.14,-5.2,-5.26,-5.33,-5.32,-5.27,-5.23,-5.17,-5.09,-5.04,-5.24,-5.54,-5.55,-5.46,-5.45,-5.46,-5.49,-5.49,-5.48,-5.57,-5.7,-5.74,-5.8,-5.85,-5.97,-6.37,-6.38,-6.13,-6.31,-6.49,-6.62,-6.7,-6.94,-7.85,-8.4,-8.48,-8.46,-8.43,-8.45,-8.44,-8.26,-8.15,-7.79,-7.42,-7.16,-7.04,-6.96,-6.87,-6.78,-6.66,-6.62,-6.66,-6.7,-6.74,-6.83,-7.01,-6.91,-6.72,-6.71,-6.75,-6.78,-6.85,-7.1,-7.07,-6.88,-6.92,-6.96,-6.98,-6.98,-7.04,-7.04,-6.9,-6.87,-6.87,-6.88,-6.88,-6.95,-6.83,-6.69,-6.71,-6.71,-6.71,-6.73,-7.04,-7.84,-8.34,-8.39,-8.38,-8.34,-8.34,-8.44,-8.45,-8.34,-8.08],[-6.31,-6.19,-6.04,-5.93,-5.82,-5.61,-5.29,-4.94,-4.59,-4.54,-4.58,-4.66,-4.48,-4.57,-4.65,-4.72,-4.61,-4.26,-4.39,-4.68,-4.73,-4.74,-4.76,-4.78,-4.8,-4.88,-4.93,-5.02,-5.08,-5.12,-5.21,-5.24,-5.23,-5.23,-5.23,-5.2,-5.19,-5.19,-5.29,-5.48,-5.49,-5.41,-5.42,-5.49,-5.51,-5.52,-5.55,-5.62,-5.76,-5.79,-5.84,-5.88,-5.96,-6.29,-6.3,-6,-6.04,-6.24,-6.29,-6.34,-6.75,-7.69,-8.14,-8.23,-8.2,-8.2,-8.22,-8.2,-8.04,-7.88,-7.49,-7.15,-6.94,-6.85,-6.8,-6.74,-6.67,-6.56,-6.51,-6.52,-6.56,-6.58,-6.65,-6.84,-6.78,-6.46,-6.52,-6.55,-6.59,-6.59,-6.89,-6.84,-6.63,-6.7,-6.74,-6.77,-6.81,-6.9,-6.93,-6.83,-6.76,-6.77,-6.78,-6.78,-6.84,-6.77,-6.65,-6.58,-6.57,-6.56,-6.6,-6.91,-7.69,-8.15,-8.21,-8.17,-8.13,-8.15,-8.25,-8.25,-8.12,-7.95],[-6.26,-6.17,-6.09,-5.99,-5.77,-5.39,-5.31,-4.97,-4.64,-4.42,-4.58,-4.66,-4.64,-4.62,-4.7,-4.63,-4.43,-4.4,-4.43,-4.63,-4.73,-4.77,-4.79,-4.84,-4.87,-4.93,-4.98,-5.05,-5.1,-5.15,-5.2,-5.23,-5.13,-5.12,-5.23,-5.23,-5.24,-5.25,-5.33,-5.49,-5.52,-5.45,-5.47,-5.52,-5.55,-5.58,-5.61,-5.68,-5.79,-5.84,-5.88,-5.94,-6.02,-6.25,-6.26,-6.04,-6.01,-6.1,-6.1,-6.18,-6.63,-7.5,-7.89,-7.98,-7.94,-7.94,-7.95,-7.94,-7.81,-7.6,-7.24,-6.95,-6.79,-6.72,-6.66,-6.63,-6.56,-6.49,-6.44,-6.41,-6.4,-6.41,-6.48,-6.68,-6.65,-6.26,-6.28,-6.34,-6.32,-6.33,-6.71,-6.64,-6.32,-6.36,-6.4,-6.42,-6.36,-6.67,-6.8,-6.71,-6.6,-6.63,-6.56,-6.49,-6.62,-6.57,-6.44,-6.44,-6.41,-6.41,-6.47,-6.74,-7.54,-7.98,-8.03,-7.98,-7.94,-7.96,-8.06,-8.02,-7.93,-7.82],[-6.16,-6.04,-6.02,-5.96,-5.74,-5.42,-5.21,-4.92,-4.63,-4.55,-4.51,-4.59,-4.65,-4.64,-4.74,-4.6,-4.48,-4.53,-4.59,-4.67,-4.77,-4.84,-4.88,-4.92,-4.94,-4.97,-5.03,-5.09,-5.12,-5.15,-5.18,-5.24,-5.21,-5.23,-5.27,-5.28,-5.3,-5.32,-5.37,-5.51,-5.54,-5.5,-5.52,-5.58,-5.61,-5.65,-5.7,-5.76,-5.84,-5.89,-5.92,-5.97,-6.02,-6.21,-6.21,-6.02,-6.02,-6.1,-6.07,-6.18,-6.71,-7.42,-7.65,-7.72,-7.68,-7.68,-7.7,-7.67,-7.56,-7.35,-7.05,-6.79,-6.68,-6.64,-6.59,-6.54,-6.48,-6.41,-6.36,-6.36,-6.3,-6.3,-6.39,-6.55,-6.52,-6.26,-6.34,-6.31,-6.31,-6.37,-6.56,-6.54,-6.34,-6.28,-6.33,-6.31,-6.32,-6.59,-6.71,-6.6,-6.31,-6.57,-6.52,-6.33,-6.48,-6.43,-6.31,-6.34,-6.28,-6.33,-6.38,-6.62,-7.44,-7.82,-7.84,-7.79,-7.75,-7.79,-7.88,-7.81,-7.75,-7.67],[-6.21,-5.98,-5.86,-5.78,-5.52,-5.37,-5.14,-4.85,-4.73,-4.55,-4.42,-4.54,-4.56,-4.6,-4.74,-4.77,-4.64,-4.61,-4.66,-4.74,-4.82,-4.91,-4.95,-4.97,-5,-5.05,-5.1,-5.14,-5.16,-5.18,-5.22,-5.27,-5.3,-5.33,-5.35,-5.38,-5.4,-5.41,-5.45,-5.54,-5.59,-5.61,-5.64,-5.68,-5.72,-5.77,-5.82,-5.84,-5.88,-5.93,-5.98,-6.02,-6.04,-6.17,-6.18,-6.05,-6.09,-6.22,-6.21,-6.38,-6.9,-7.28,-7.41,-7.46,-7.42,-7.4,-7.42,-7.43,-7.33,-7.15,-6.87,-6.65,-6.6,-6.56,-6.53,-6.47,-6.39,-6.28,-6.27,-6.38,-6.31,-6.3,-6.36,-6.5,-6.46,-6.3,-6.36,-6.36,-6.4,-6.45,-6.5,-6.49,-6.44,-6.42,-6.47,-6.4,-6.41,-6.57,-6.66,-6.55,-6.47,-6.48,-6.5,-6.47,-6.47,-6.45,-6.45,-6.4,-6.36,-6.37,-6.4,-6.59,-7.34,-7.66,-7.68,-7.6,-7.58,-7.62,-7.74,-7.71,-7.62,-7.53],[-6.16,-5.97,-5.77,-5.58,-5.37,-5.26,-5.06,-4.91,-4.71,-4.41,-4.33,-4.57,-4.55,-4.57,-4.67,-4.79,-4.77,-4.69,-4.74,-4.81,-4.9,-4.98,-5.01,-5.03,-5.06,-5.11,-5.21,-5.25,-5.26,-5.27,-5.3,-5.34,-5.34,-5.36,-5.38,-5.4,-5.43,-5.45,-5.5,-5.61,-5.67,-5.68,-5.72,-5.75,-5.8,-5.84,-5.88,-5.91,-5.93,-5.96,-6.02,-6.08,-6.13,-6.2,-6.23,-6.27,-6.31,-6.39,-6.48,-6.67,-6.93,-7.11,-7.2,-7.19,-7.15,-7.13,-7.15,-7.21,-7.15,-7.02,-6.77,-6.6,-6.53,-6.48,-6.46,-6.42,-6.34,-6.12,-6.18,-6.39,-6.34,-6.34,-6.38,-6.48,-6.42,-6.29,-6.36,-6.4,-6.42,-6.45,-6.5,-6.51,-6.49,-6.49,-6.53,-6.46,-6.47,-6.6,-6.65,-6.54,-6.52,-6.52,-6.56,-6.52,-6.51,-6.51,-6.51,-6.41,-6.39,-6.38,-6.4,-6.56,-7.27,-7.49,-7.51,-7.44,-7.42,-7.46,-7.59,-7.57,-7.48,-7.42],[-6.13,-5.87,-5.66,-5.52,-5.33,-5.19,-5.11,-4.88,-4.56,-4.25,-4.31,-4.58,-4.61,-4.55,-4.54,-4.78,-4.85,-4.8,-4.85,-4.92,-4.95,-5.02,-5.08,-5.13,-5.18,-5.22,-5.26,-5.29,-5.31,-5.34,-5.36,-5.37,-5.37,-5.44,-5.49,-5.52,-5.55,-5.58,-5.62,-5.69,-5.74,-5.77,-5.79,-5.81,-5.85,-5.88,-5.91,-5.94,-5.96,-6.01,-6.06,-6.13,-6.17,-6.24,-6.26,-6.28,-6.36,-6.44,-6.5,-6.61,-6.79,-6.92,-6.95,-6.92,-6.88,-6.87,-6.88,-6.94,-6.96,-6.86,-6.72,-6.61,-6.55,-6.52,-6.51,-6.48,-6.45,-6.39,-6.39,-6.46,-6.45,-6.46,-6.47,-6.49,-6.47,-6.45,-6.44,-6.45,-6.47,-6.49,-6.53,-6.55,-6.54,-6.55,-6.61,-6.53,-6.52,-6.63,-6.67,-6.58,-6.57,-6.61,-6.64,-6.61,-6.59,-6.58,-6.58,-6.49,-6.46,-6.45,-6.45,-6.69,-7.23,-7.34,-7.35,-7.28,-7.27,-7.33,-7.44,-7.41,-7.27,-7.07],[-6.18,-5.84,-5.56,-5.37,-5.31,-5.21,-5.06,-4.66,-4.32,-4.19,-4.36,-4.55,-4.62,-4.63,-4.6,-4.73,-4.86,-4.89,-4.93,-4.94,-5.01,-5.09,-5.13,-5.16,-5.19,-5.22,-5.25,-5.28,-5.31,-5.35,-5.38,-5.4,-5.43,-5.46,-5.49,-5.53,-5.55,-5.58,-5.62,-5.68,-5.72,-5.75,-5.78,-5.81,-5.83,-5.86,-5.89,-5.93,-5.99,-6.01,-6.05,-6.06,-6.15,-6.22,-6.29,-6.35,-6.43,-6.52,-6.61,-6.65,-6.69,-6.71,-6.73,-6.69,-6.65,-6.63,-6.64,-6.69,-6.71,-6.69,-6.63,-6.57,-6.53,-6.53,-6.52,-6.51,-6.5,-6.5,-6.52,-6.51,-6.53,-6.53,-6.54,-6.59,-6.56,-6.56,-6.55,-6.57,-6.6,-6.63,-6.65,-6.66,-6.67,-6.68,-6.7,-6.68,-6.67,-6.71,-6.71,-6.69,-6.67,-6.69,-6.71,-6.7,-6.7,-6.7,-6.7,-6.64,-6.62,-6.61,-6.66,-6.89,-7.12,-7.18,-7.17,-7.13,-7.12,-7.2,-7.28,-7.25,-7.06,-6.74],[-5.7,-5.8,-5.6,-5.36,-5.24,-5.12,-4.83,-4.39,-4.18,-4.33,-4.36,-4.43,-4.63,-4.69,-4.7,-4.75,-4.86,-4.94,-4.98,-5.02,-5.06,-5.08,-5.12,-5.16,-5.2,-5.22,-5.25,-5.29,-5.31,-5.35,-5.38,-5.4,-5.43,-5.46,-5.51,-5.53,-5.56,-5.6,-5.64,-5.68,-5.72,-5.74,-5.77,-5.8,-5.83,-5.87,-5.89,-5.92,-5.96,-6,-6.04,-6.08,-6.13,-6.18,-6.24,-6.28,-6.35,-6.41,-6.47,-6.51,-6.53,-6.54,-6.54,-6.5,-6.46,-6.45,-6.45,-6.49,-6.51,-6.51,-6.53,-6.54,-6.54,-6.56,-6.56,-6.56,-6.58,-6.61,-6.62,-6.6,-6.61,-6.6,-6.63,-6.65,-6.63,-6.61,-6.57,-6.58,-6.59,-6.64,-6.66,-6.68,-6.7,-6.71,-6.72,-6.75,-6.76,-6.77,-6.76,-6.73,-6.74,-6.74,-6.74,-6.75,-6.77,-6.79,-6.79,-6.79,-6.8,-6.81,-6.87,-6.94,-7,-7.04,-7.01,-6.99,-7,-7.07,-7.15,-7.09,-6.92,-6.59],[-5.35,-5.37,-5.27,-5.12,-4.98,-4.83,-4.52,-4.31,-4.2,-4.24,-4.36,-4.45,-4.55,-4.7,-4.77,-4.82,-4.88,-4.98,-5,-5.02,-5.04,-5.09,-5.12,-5.15,-5.18,-5.22,-5.25,-5.29,-5.32,-5.34,-5.38,-5.41,-5.44,-5.46,-5.5,-5.53,-5.58,-5.63,-5.67,-5.7,-5.73,-5.76,-5.8,-5.82,-5.85,-5.89,-5.91,-5.94,-5.98,-6.01,-6.05,-6.09,-6.13,-6.17,-6.22,-6.26,-6.31,-6.34,-6.37,-6.4,-6.4,-6.4,-6.39,-6.35,-6.32,-6.32,-6.32,-6.35,-6.37,-6.37,-6.4,-6.43,-6.45,-6.46,-6.46,-6.48,-6.5,-6.51,-6.52,-6.54,-6.55,-6.55,-6.57,-6.57,-6.59,-6.6,-6.58,-6.59,-6.61,-6.65,-6.68,-6.69,-6.7,-6.69,-6.72,-6.73,-6.75,-6.75,-6.76,-6.77,-6.77,-6.78,-6.78,-6.78,-6.79,-6.8,-6.8,-6.8,-6.8,-6.81,-6.84,-6.89,-6.91,-6.9,-6.87,-6.86,-6.88,-6.96,-7.05,-6.94,-6.78,-6.44],[-5.4,-5.12,-4.9,-4.75,-4.57,-4.37,-4.32,-4.34,-4.29,-4.19,-4.36,-4.5,-4.58,-4.71,-4.82,-4.91,-4.93,-4.96,-4.99,-5,-5.03,-5.08,-5.13,-5.14,-5.13,-5.13,-5.14,-5.16,-5.2,-5.22,-5.25,-5.27,-5.35,-5.4,-5.39,-5.42,-5.49,-5.53,-5.58,-5.61,-5.65,-5.72,-5.76,-5.8,-5.84,-5.88,-5.91,-5.95,-5.99,-6.02,-6.07,-6.11,-6.14,-6.19,-6.23,-6.27,-6.31,-6.33,-6.34,-6.34,-6.32,-6.3,-6.27,-6.23,-6.2,-6.2,-6.2,-6.24,-6.27,-6.29,-6.34,-6.38,-6.4,-6.41,-6.43,-6.43,-6.46,-6.47,-6.49,-6.5,-6.5,-6.51,-6.52,-6.52,-6.53,-6.55,-6.55,-6.56,-6.57,-6.59,-6.61,-6.62,-6.63,-6.63,-6.63,-6.65,-6.65,-6.67,-6.69,-6.71,-6.72,-6.73,-6.74,-6.73,-6.74,-6.74,-6.76,-6.76,-6.78,-6.79,-6.81,-6.8,-6.79,-6.77,-6.76,-6.76,-6.78,-6.86,-6.96,-6.82,-6.62,-6.3],[-5.12,-4.85,-4.56,-4.35,-4.15,-4.16,-4.33,-4.35,-4.35,-4.39,-4.48,-4.56,-4.67,-4.75,-4.85,-4.91,-4.92,-4.95,-4.97,-5,-5.04,-5.06,-5.04,-5.03,-5.03,-5.04,-4.95,-4.91,-4.87,-4.93,-4.96,-5.02,-5.28,-5.36,-5.39,-5.4,-5.44,-5.48,-5.52,-5.56,-5.58,-5.62,-5.67,-5.69,-5.73,-5.77,-5.79,-5.82,-5.86,-5.89,-5.98,-6.01,-6.02,-6.05,-6.1,-6.14,-6.19,-6.22,-6.22,-6.25,-6.24,-6.2,-6.16,-6.12,-6.09,-6.08,-6.1,-6.15,-6.19,-6.24,-6.3,-6.36,-6.39,-6.43,-6.43,-6.44,-6.46,-6.47,-6.5,-6.5,-6.51,-6.51,-6.51,-6.52,-6.52,-6.53,-6.54,-6.55,-6.55,-6.56,-6.58,-6.59,-6.6,-6.6,-6.6,-6.61,-6.61,-6.62,-6.65,-6.66,-6.67,-6.68,-6.69,-6.69,-6.68,-6.69,-6.69,-6.69,-6.68,-6.68,-6.68,-6.7,-6.69,-6.66,-6.64,-6.65,-6.68,-6.77,-6.84,-6.72,-6.49,-6.13],[-4.85,-4.7,-4.48,-4.25,-4,-4.17,-4.35,-4.35,-4.33,-4.44,-4.52,-4.63,-4.68,-4.76,-4.86,-4.89,-4.91,-4.94,-4.97,-5,-4.98,-4.94,-4.94,-4.84,-4.66,-4.47,-4.21,-4.08,-4.17,-4.28,-4.33,-4.42,-5.14,-5.38,-5.32,-5.17,-5.09,-5.17,-5.23,-5.3,-5.37,-5.43,-5.5,-5.56,-5.61,-5.64,-5.67,-5.72,-5.76,-5.82,-5.91,-5.93,-5.9,-5.93,-5.97,-6.01,-6.04,-6.08,-6.1,-6.11,-6.12,-6.08,-6.04,-5.99,-5.98,-5.97,-6,-6.06,-6.12,-6.16,-6.19,-6.28,-6.34,-6.35,-6.35,-6.36,-6.4,-6.43,-6.43,-6.44,-6.48,-6.5,-6.5,-6.52,-6.53,-6.53,-6.54,-6.56,-6.55,-6.54,-6.57,-6.59,-6.6,-6.58,-6.62,-6.63,-6.63,-6.64,-6.66,-6.66,-6.66,-6.67,-6.67,-6.67,-6.67,-6.66,-6.67,-6.66,-6.65,-6.64,-6.63,-6.64,-6.62,-6.57,-6.55,-6.54,-6.58,-6.67,-6.72,-6.64,-6.36,-6],[-4.8,-4.61,-4.45,-4.28,-4.29,-4.42,-4.4,-4.38,-4.37,-4.47,-4.58,-4.66,-4.69,-4.82,-4.85,-4.87,-4.89,-4.93,-4.94,-4.87,-4.86,-4.79,-4.53,-4.19,-3.97,-3.93,-3.9,-3.84,-3.84,-3.96,-4.13,-4.43,-5.2,-5.44,-5.28,-4.94,-4.71,-4.8,-4.86,-4.94,-5.03,-5.09,-5.16,-5.24,-5.32,-5.36,-5.38,-5.46,-5.52,-5.67,-5.86,-5.78,-5.43,-5.38,-5.44,-5.51,-5.63,-5.73,-5.83,-5.9,-5.97,-5.99,-5.92,-5.86,-5.85,-5.86,-5.88,-5.95,-6.02,-6.07,-6.13,-6.17,-6.18,-6.2,-6.19,-6.22,-6.28,-6.32,-6.35,-6.34,-6.36,-6.38,-6.39,-6.4,-6.42,-6.45,-6.46,-6.46,-6.46,-6.47,-6.48,-6.47,-6.46,-6.48,-6.5,-6.53,-6.56,-6.57,-6.6,-6.63,-6.65,-6.67,-6.68,-6.68,-6.68,-6.69,-6.67,-6.68,-6.68,-6.67,-6.65,-6.61,-6.59,-6.5,-6.47,-6.46,-6.51,-6.59,-6.59,-6.54,-6.25,-5.87],[-4.67,-4.63,-4.55,-4.38,-4.52,-4.6,-4.56,-4.49,-4.47,-4.53,-4.64,-4.67,-4.79,-4.8,-4.82,-4.84,-4.89,-4.9,-4.8,-4.79,-4.64,-4.36,-4.08,-3.89,-3.79,-3.78,-3.8,-3.79,-3.81,-3.91,-4.15,-4.69,-5.12,-5.13,-4.87,-4.5,-4.44,-4.51,-4.59,-4.67,-4.74,-4.79,-4.85,-4.93,-4.98,-5.03,-5.07,-5.15,-5.21,-5.39,-5.73,-5.5,-5,-4.81,-4.62,-4.64,-5.02,-5.22,-5.4,-5.56,-5.72,-5.8,-5.77,-5.73,-5.71,-5.72,-5.75,-5.8,-5.84,-5.81,-5.67,-5.61,-5.66,-5.73,-5.79,-5.82,-5.89,-5.96,-6.01,-6.04,-6.09,-6.12,-6.15,-6.17,-6.21,-6.26,-6.3,-6.31,-6.33,-6.36,-6.37,-6.31,-6.27,-6.28,-6.28,-6.29,-6.31,-6.31,-6.37,-6.44,-6.5,-6.56,-6.59,-6.62,-6.63,-6.63,-6.62,-6.61,-6.57,-6.53,-6.55,-6.59,-6.55,-6.47,-6.41,-6.39,-6.43,-6.52,-6.47,-6.44,-6.11,-5.78],[-4.52,-4.52,-4.52,-4.49,-4.48,-4.54,-4.61,-4.61,-4.59,-4.61,-4.66,-4.73,-4.79,-4.78,-4.79,-4.82,-4.85,-4.75,-4.7,-4.55,-4.31,-4.12,-3.94,-3.82,-3.73,-3.72,-3.72,-3.72,-3.74,-3.79,-3.94,-4.44,-4.73,-4.51,-4.18,-4.09,-4.2,-4.28,-4.36,-4.44,-4.5,-4.53,-4.59,-4.64,-4.66,-4.69,-4.74,-4.76,-4.77,-4.84,-4.93,-4.76,-4.7,-4.57,-4.31,-4.25,-4.56,-4.88,-5.1,-5.3,-5.48,-5.57,-5.6,-5.58,-5.56,-5.57,-5.61,-5.6,-5.58,-5.31,-4.93,-4.87,-4.9,-4.94,-4.96,-5,-5.06,-5.1,-5.15,-5.2,-5.24,-5.27,-5.31,-5.34,-5.4,-5.45,-5.5,-5.58,-5.61,-5.71,-5.76,-5.8,-5.88,-5.9,-5.97,-6.02,-6.05,-6.1,-6.13,-6.17,-6.21,-6.28,-6.34,-6.37,-6.39,-6.4,-6.42,-6.39,-6.35,-6.34,-6.36,-6.46,-6.49,-6.42,-6.34,-6.31,-6.34,-6.43,-6.43,-6.37,-6,-5.69],[-4.37,-4.36,-4.39,-4.48,-4.53,-4.51,-4.49,-4.62,-4.63,-4.66,-4.71,-4.76,-4.76,-4.76,-4.77,-4.79,-4.7,-4.67,-4.53,-4.27,-4.08,-3.95,-3.84,-3.75,-3.69,-3.69,-3.64,-3.59,-3.63,-3.67,-3.75,-4.18,-4.31,-4.02,-3.97,-3.95,-3.96,-4.11,-4.22,-4.26,-4.33,-4.32,-4.32,-4.37,-4.38,-4.4,-4.42,-4.4,-4.38,-4.38,-4.36,-4.42,-4.44,-4.31,-4.14,-4.13,-4.44,-4.68,-4.88,-5.07,-5.26,-5.39,-5.44,-5.41,-5.38,-5.39,-5.43,-5.36,-5.29,-4.86,-4.6,-4.52,-4.5,-4.53,-4.55,-4.58,-4.61,-4.65,-4.68,-4.69,-4.69,-4.7,-4.71,-4.72,-4.74,-4.77,-4.8,-4.83,-4.83,-4.87,-4.91,-5.02,-5.15,-5.2,-5.26,-5.34,-5.45,-5.49,-5.48,-5.46,-5.48,-5.54,-5.56,-5.58,-5.62,-5.66,-5.69,-5.72,-5.79,-5.93,-6.12,-6.26,-6.35,-6.38,-6.29,-6.23,-6.26,-6.34,-6.34,-6.29,-5.93,-5.65],[-4.22,-4.28,-4.34,-4.44,-4.5,-4.52,-4.57,-4.61,-4.66,-4.69,-4.76,-4.74,-4.73,-4.74,-4.76,-4.69,-4.61,-4.54,-4.33,-4.13,-3.96,-3.85,-3.76,-3.69,-3.67,-3.66,-3.49,-3.41,-3.53,-3.55,-3.6,-3.88,-3.89,-3.77,-3.9,-3.94,-3.95,-4.1,-4.18,-4.12,-4.18,-4.2,-4.18,-4.18,-4.15,-4.1,-4.2,-4.16,-4.15,-4.19,-4.13,-4.17,-4.17,-4.04,-3.89,-3.95,-4.31,-4.47,-4.64,-4.84,-5.05,-5.19,-5.26,-5.22,-5.2,-5.21,-5.24,-5.14,-5.05,-4.64,-4.28,-3.9,-3.73,-3.74,-3.78,-3.83,-3.88,-3.94,-3.99,-4.06,-4.1,-4.13,-4.17,-4.19,-4.24,-4.29,-4.36,-4.42,-4.44,-4.47,-4.48,-4.48,-4.48,-4.51,-4.57,-4.61,-4.71,-4.69,-4.67,-4.68,-4.73,-4.76,-4.79,-4.84,-4.87,-4.89,-4.9,-4.95,-5.08,-5.32,-5.68,-6.01,-6.19,-6.28,-6.23,-6.16,-6.18,-6.22,-6.25,-6.19,-5.87,-5.64],[-4.15,-4.28,-4.33,-4.39,-4.45,-4.49,-4.54,-4.6,-4.64,-4.65,-4.72,-4.7,-4.7,-4.72,-4.72,-4.58,-4.53,-4.23,-3.98,-3.8,-3.7,-3.62,-3.57,-3.58,-3.58,-3.57,-3.39,-3.37,-3.45,-3.46,-3.48,-3.63,-3.64,-3.75,-3.88,-3.93,-3.99,-4.08,-4.08,-4.01,-4.08,-4.1,-4.07,-4.05,-4.03,-4.02,-4.03,-4.01,-4,-4.01,-3.94,-3.93,-3.91,-3.81,-3.83,-3.95,-4.21,-4.32,-4.47,-4.64,-4.86,-4.98,-5.07,-5.05,-5.02,-5.02,-5.02,-4.92,-4.82,-4.41,-3.86,-3.29,-3.14,-3.15,-3.16,-3.17,-3.18,-3.21,-3.23,-3.27,-3.29,-3.31,-3.32,-3.36,-3.37,-3.39,-3.5,-3.58,-3.64,-3.7,-3.77,-3.86,-3.9,-3.84,-3.84,-3.93,-3.99,-4.02,-4.02,-4.05,-4.09,-4.13,-4.16,-4.22,-4.29,-4.32,-4.26,-4.26,-4.56,-4.84,-5.21,-5.74,-6.05,-6.18,-6.16,-6.08,-6.1,-6.19,-6.16,-6.09,-5.82,-5.67],[-4.11,-4.22,-4.29,-4.37,-4.41,-4.45,-4.5,-4.55,-4.61,-4.68,-4.68,-4.67,-4.68,-4.71,-4.61,-4.53,-4.29,-3.79,-3.59,-3.5,-3.44,-3.41,-3.39,-3.43,-3.4,-3.35,-3.36,-3.35,-3.35,-3.34,-3.42,-3.5,-3.58,-3.7,-3.81,-3.9,-3.96,-4.03,-3.99,-3.89,-4,-4,-3.98,-3.94,-3.91,-3.91,-3.91,-3.91,-3.92,-3.93,-3.88,-3.85,-3.85,-3.83,-3.81,-3.91,-4.14,-4.23,-4.34,-4.49,-4.68,-4.77,-4.85,-4.85,-4.82,-4.82,-4.83,-4.72,-4.58,-4.15,-3.52,-3.05,-2.86,-2.7,-2.65,-2.64,-2.76,-2.78,-2.82,-2.87,-2.86,-2.87,-2.89,-2.92,-2.91,-2.93,-2.99,-3.02,-3.06,-3.08,-3.1,-3.15,-3.23,-3.15,-3.09,-3.13,-3.14,-3.11,-3.1,-3.12,-3.15,-3.14,-3.2,-3.26,-3.4,-3.52,-3.58,-3.62,-4.01,-4.56,-4.98,-5.6,-5.92,-6.05,-6.08,-6.01,-6.02,-6.12,-6.08,-6.02,-5.84,-5.72],[-3.91,-4.05,-4.22,-4.29,-4.3,-4.35,-4.43,-4.49,-4.57,-4.67,-4.64,-4.64,-4.67,-4.68,-4.5,-4.44,-3.97,-3.58,-3.49,-3.29,-3.07,-3.2,-3.35,-3.28,-3.24,-3.24,-3.3,-3.32,-3.32,-3.35,-3.36,-3.41,-3.51,-3.67,-3.82,-3.91,-3.95,-3.97,-4,-3.91,-3.83,-3.88,-3.9,-3.88,-3.85,-3.84,-3.84,-3.84,-3.85,-3.89,-3.92,-3.94,-3.96,-3.98,-4.02,-4.06,-4.09,-4.16,-4.25,-4.36,-4.51,-4.57,-4.66,-4.64,-4.62,-4.64,-4.64,-4.52,-4.34,-3.86,-3.24,-2.81,-2.29,-1.88,-1.8,-1.82,-1.92,-1.95,-1.97,-2.03,-1.99,-2.05,-2.08,-2.11,-2.14,-2.21,-2.32,-2.33,-2.35,-2.36,-2.46,-2.55,-2.64,-2.58,-2.51,-2.54,-2.59,-2.56,-2.52,-2.51,-2.47,-2.47,-2.4,-2.43,-2.57,-2.79,-2.98,-3.22,-3.58,-4.26,-4.83,-5.47,-5.81,-5.94,-5.98,-5.92,-5.95,-6.04,-6.05,-5.96,-5.82,-5.64],[-3.7,-3.98,-4.15,-4.18,-4.19,-4.15,-4.26,-4.45,-4.53,-4.61,-4.59,-4.6,-4.64,-4.59,-4.46,-4.29,-3.7,-3.48,-3.41,-3.03,-2.83,-3.11,-3.33,-3.24,-3.11,-3.15,-3.28,-3.3,-3.27,-3.26,-3.28,-3.35,-3.42,-3.55,-3.69,-3.82,-3.86,-3.91,-3.95,-3.82,-3.6,-3.68,-3.85,-3.83,-3.81,-3.79,-3.78,-3.73,-3.61,-3.72,-3.75,-3.79,-3.88,-3.91,-3.9,-3.83,-3.87,-3.94,-4.02,-4.13,-4.28,-4.36,-4.47,-4.43,-4.43,-4.45,-4.43,-4.32,-4.09,-3.55,-2.97,-2.45,-1.89,-1.62,-1.55,-1.52,-1.51,-1.51,-1.53,-1.54,-1.54,-1.54,-1.52,-1.51,-1.51,-1.54,-1.57,-1.51,-1.58,-1.59,-1.83,-2.06,-1.99,-2.02,-2.17,-2.26,-2.34,-2.35,-2.38,-2.36,-2.25,-2.16,-2.12,-2.14,-2.2,-2.38,-2.6,-2.94,-3.37,-3.98,-4.67,-5.37,-5.74,-5.85,-5.88,-5.84,-5.86,-5.96,-5.96,-5.86,-5.62,-5.47],[-3.62,-3.97,-4.07,-4.11,-4.1,-3.93,-4.21,-4.41,-4.46,-4.56,-4.54,-4.54,-4.58,-4.46,-4.41,-4.09,-3.58,-3.41,-3.34,-2.97,-2.77,-3.09,-3.3,-3.22,-3.11,-3.07,-3.12,-3.24,-3.24,-3.2,-3.19,-3.25,-3.34,-3.43,-3.56,-3.72,-3.81,-3.83,-3.91,-3.75,-3.5,-3.64,-3.81,-3.79,-3.78,-3.75,-3.76,-3.35,-2.83,-2.97,-3.21,-3.41,-3.67,-3.81,-3.76,-3.58,-3.62,-3.76,-3.83,-3.94,-4.09,-4.16,-4.28,-4.25,-4.22,-4.25,-4.23,-4.11,-3.86,-3.33,-2.76,-2.19,-1.76,-1.53,-1.45,-1.41,-1.37,-1.36,-1.35,-1.26,-1.17,-1.19,-1.18,-1.21,-1.25,-1.32,-1.35,-1.27,-1.24,-1.26,-1.55,-1.83,-1.79,-1.84,-1.92,-2,-2.1,-2.15,-2.24,-2.23,-2.12,-1.95,-1.95,-2.03,-2.09,-2.28,-2.49,-2.84,-3.31,-3.8,-4.53,-5.29,-5.67,-5.77,-5.78,-5.76,-5.78,-5.88,-5.83,-5.71,-5.47,-5.35],[-3.78,-3.97,-4.04,-4.09,-4.11,-4.09,-4.21,-4.32,-4.45,-4.46,-4.43,-4.45,-4.48,-4.38,-4.26,-3.78,-3.47,-3.35,-3.29,-3,-2.81,-3.06,-3.28,-3.2,-3.15,-3.09,-3.03,-3.22,-3.2,-3.12,-3.07,-3.06,-3.19,-3.29,-3.4,-3.58,-3.7,-3.74,-3.83,-3.7,-3.61,-3.71,-3.77,-3.73,-3.69,-3.68,-3.69,-3.14,-2.8,-2.7,-2.9,-3.16,-3.43,-3.66,-3.65,-3.46,-3.47,-3.57,-3.66,-3.77,-3.88,-3.96,-4.08,-4.05,-4.02,-4.04,-4.01,-3.88,-3.64,-3.15,-2.63,-2.1,-1.72,-1.54,-1.41,-1.34,-1.27,-1.24,-1.14,-.84,-.72,-.69,-.65,-.68,-.74,-.98,-1.21,-1.22,-1.17,-1.14,-1.42,-1.72,-1.7,-1.66,-1.66,-1.75,-1.86,-1.94,-2.1,-2.1,-1.99,-1.82,-1.95,-2.02,-2.1,-2.25,-2.44,-2.8,-3.3,-3.85,-4.53,-5.25,-5.59,-5.69,-5.69,-5.67,-5.7,-5.78,-5.72,-5.61,-5.37,-5.28],[-3.77,-3.96,-4.02,-4.04,-4.1,-4.12,-4.2,-4.25,-4.39,-4.36,-4.35,-4.42,-4.42,-4.32,-4.15,-3.76,-3.52,-3.4,-3.3,-3.11,-3.1,-3.21,-3.28,-3.24,-3.21,-3.16,-3.21,-3.27,-3.19,-3.1,-3.04,-2.96,-2.97,-3.04,-3.16,-3.41,-3.57,-3.68,-3.71,-3.6,-3.68,-3.71,-3.72,-3.69,-3.67,-3.65,-3.63,-3.31,-2.89,-2.78,-2.83,-2.98,-3.2,-3.46,-3.54,-3.39,-3.43,-3.43,-3.48,-3.54,-3.65,-3.74,-3.88,-3.85,-3.83,-3.84,-3.78,-3.65,-3.43,-2.98,-2.5,-2.03,-1.7,-1.54,-1.39,-1.28,-1.22,-1.16,-.98,-.66,-.58,-.49,-.39,-.32,-.4,-.91,-1.1,-1.15,-1.07,-1.02,-1.26,-1.63,-1.63,-1.64,-1.53,-1.5,-1.63,-1.73,-1.95,-1.96,-1.85,-1.85,-1.98,-2.03,-2.13,-2.29,-2.49,-2.92,-3.34,-3.91,-4.61,-5.19,-5.48,-5.59,-5.59,-5.57,-5.59,-5.7,-5.67,-5.54,-5.32,-5.19],[-3.78,-3.93,-3.95,-3.97,-4.05,-4.08,-4.12,-4.19,-4.3,-4.27,-4.28,-4.35,-4.35,-4.23,-4.11,-3.97,-3.84,-3.71,-3.58,-3.48,-3.42,-3.41,-3.38,-3.37,-3.33,-3.31,-3.28,-3.25,-3.17,-3.09,-3.03,-2.93,-2.93,-2.95,-3.07,-3.29,-3.38,-3.5,-3.56,-3.5,-3.6,-3.64,-3.65,-3.64,-3.66,-3.64,-3.55,-3.48,-3.2,-2.99,-3.01,-3.08,-3.16,-3.29,-3.44,-3.46,-3.47,-3.42,-3.41,-3.4,-3.45,-3.55,-3.66,-3.62,-3.62,-3.65,-3.56,-3.42,-3.2,-2.81,-2.37,-1.95,-1.67,-1.49,-1.24,-1.13,-1.15,-1.09,-.88,-.65,-.54,-.42,-.32,-.24,-.31,-1,-1.09,-1.11,-1.08,-.95,-1.34,-1.61,-1.63,-1.65,-1.62,-1.58,-1.5,-1.56,-1.85,-1.89,-1.84,-2,-1.99,-2.05,-2.18,-2.41,-2.7,-3.17,-3.59,-4.1,-4.66,-5.05,-5.3,-5.5,-5.49,-5.47,-5.49,-5.6,-5.65,-5.53,-5.42,-5.35],[-3.84,-3.89,-3.86,-3.79,-3.87,-3.95,-4.01,-4.13,-4.19,-4.16,-4.19,-4.24,-4.19,-4.09,-3.93,-3.82,-3.72,-3.65,-3.56,-3.48,-3.43,-3.4,-3.38,-3.36,-3.34,-3.32,-3.28,-3.22,-3.13,-3.05,-2.99,-2.92,-2.97,-3,-3.07,-3.19,-3.28,-3.36,-3.41,-3.36,-3.45,-3.53,-3.55,-3.58,-3.59,-3.56,-3.48,-3.43,-3.32,-3.24,-3.19,-3.26,-3.32,-3.32,-3.39,-3.54,-3.45,-3.38,-3.32,-3.27,-3.25,-3.38,-3.44,-3.41,-3.4,-3.44,-3.34,-3.21,-3.01,-2.63,-2.31,-1.9,-1.64,-1.43,-1.11,-.96,-1.06,-.98,-.81,-.67,-.57,-.51,-.5,-.52,-.54,-.89,-1.11,-1.08,-1.09,-1.05,-1.35,-1.56,-1.65,-1.68,-1.74,-1.74,-1.52,-1.58,-1.87,-1.91,-1.93,-2,-2,-2.07,-2.23,-2.53,-2.84,-3.25,-3.68,-4.17,-4.61,-4.95,-5.21,-5.39,-5.37,-5.36,-5.38,-5.49,-5.55,-5.55,-5.52,-5.53],[-3.82,-3.83,-3.72,-3.32,-3.45,-3.81,-3.91,-4.04,-4.05,-4.04,-4.1,-4.16,-4.01,-3.96,-3.68,-3.44,-3.41,-3.42,-3.45,-3.44,-3.43,-3.4,-3.38,-3.34,-3.29,-3.26,-3.2,-3.15,-3.08,-3,-2.95,-3.01,-3.03,-3.09,-3.13,-3.21,-3.24,-3.29,-3.26,-3.24,-3.35,-3.34,-3.46,-3.5,-3.51,-3.5,-3.46,-3.43,-3.41,-3.4,-3.37,-3.29,-2.97,-2.84,-3.17,-3.45,-3.37,-3.26,-3.16,-3.08,-3.04,-3.17,-3.22,-3.19,-3.18,-3.24,-3.12,-2.98,-2.85,-2.46,-2.11,-1.87,-1.63,-1.43,-1.19,-1.07,-1.05,-.96,-.84,-.78,-.78,-.79,-.8,-.81,-.82,-.91,-1.12,-1.1,-1.1,-1.1,-1.35,-1.52,-1.63,-1.69,-1.8,-1.83,-1.81,-1.84,-1.9,-1.91,-1.94,-2.04,-2.05,-2.11,-2.27,-2.54,-2.83,-3.15,-3.57,-4.01,-4.51,-4.93,-5.16,-5.3,-5.28,-5.27,-5.29,-5.39,-5.43,-5.46,-5.5,-5.55],[-3.78,-3.75,-3.64,-3.29,-3.34,-3.7,-3.8,-3.95,-3.95,-3.94,-4.01,-4.04,-3.88,-3.81,-3.55,-3.37,-3.3,-3.35,-3.46,-3.48,-3.48,-3.45,-3.41,-3.38,-3.31,-3.25,-3.18,-3.11,-3.04,-3,-2.96,-2.97,-2.98,-3.02,-3.08,-3.12,-3.14,-3.18,-3.11,-3.15,-3.23,-3.3,-3.37,-3.42,-3.42,-3.43,-3.4,-3.36,-3.33,-3.3,-2.84,-2.71,-2.59,-2.54,-2.49,-2.65,-2.69,-2.68,-2.71,-2.73,-2.84,-2.96,-3.02,-2.98,-2.98,-3.02,-2.9,-2.78,-2.65,-2.31,-2.05,-1.88,-1.64,-1.46,-1.3,-1.17,-1.11,-.99,-.89,-.87,-.86,-.86,-.85,-.84,-.84,-.91,-1.09,-1.08,-1.1,-1.07,-1.23,-1.4,-1.5,-1.55,-1.67,-1.72,-1.76,-1.79,-1.82,-1.89,-1.89,-1.95,-2,-2.05,-2.15,-2.31,-2.53,-2.88,-3.34,-3.81,-4.31,-4.77,-5.09,-5.23,-5.17,-5.16,-5.19,-5.29,-5.32,-5.37,-5.42,-5.46],[-3.67,-3.66,-3.61,-3.55,-3.51,-3.63,-3.67,-3.85,-3.84,-3.85,-3.91,-3.9,-3.77,-3.67,-3.5,-3.4,-3.33,-3.37,-3.45,-3.47,-3.49,-3.46,-3.41,-3.37,-3.3,-3.21,-3.13,-3.03,-2.98,-2.97,-2.92,-2.89,-2.88,-2.89,-2.98,-3.03,-3.06,-3.1,-3.05,-2.97,-2.88,-3.04,-3.21,-3.29,-3.31,-3.3,-3.28,-3.28,-3.38,-3.28,-2.73,-2.54,-2.34,-2.15,-1.91,-2.24,-2.33,-2.36,-2.41,-2.5,-2.63,-2.74,-2.8,-2.76,-2.78,-2.82,-2.71,-2.6,-2.49,-2.35,-2.09,-1.85,-1.61,-1.44,-1.3,-1.2,-1.13,-.97,-.9,-.88,-.87,-.86,-.85,-.84,-.83,-.91,-1.08,-1.05,-1.09,-1.04,-1.13,-1.25,-1.37,-1.43,-1.52,-1.59,-1.63,-1.65,-1.68,-1.72,-1.78,-1.81,-1.77,-1.81,-1.86,-1.99,-2.16,-2.57,-3.08,-3.61,-4.18,-4.73,-4.98,-5.13,-5.07,-5.05,-5.09,-5.19,-5.25,-5.31,-5.37,-5.43],[-3.18,-3.29,-3.43,-3.43,-3.43,-3.52,-3.55,-3.73,-3.72,-3.74,-3.79,-3.73,-3.65,-3.47,-3.32,-3.21,-3.3,-3.39,-3.42,-3.42,-3.39,-3.37,-3.37,-3.33,-3.27,-3.17,-2.96,-2.82,-2.89,-2.89,-2.83,-2.76,-2.77,-2.81,-2.83,-2.88,-2.95,-2.98,-2.93,-2.91,-2.82,-3.01,-3.06,-3.07,-3.13,-3.15,-3.15,-3.25,-3.43,-3.31,-2.61,-2.3,-2.04,-1.79,-1.66,-2.04,-2.15,-2.19,-2.24,-2.31,-2.42,-2.55,-2.59,-2.55,-2.57,-2.62,-2.55,-2.44,-2.36,-2.24,-2.07,-1.84,-1.61,-1.42,-1.29,-1.21,-1.13,-1.01,-.92,-.87,-.84,-.81,-.8,-.79,-.78,-.96,-1.05,-1.03,-1.07,-1.02,-1.08,-1.22,-1.34,-1.35,-1.45,-1.52,-1.56,-1.56,-1.45,-1.4,-1.34,-1.3,-1.45,-1.6,-1.63,-1.87,-2.04,-2.35,-2.81,-3.45,-4.11,-4.7,-4.9,-5.04,-4.97,-4.96,-5,-5.12,-5.2,-5.25,-5.29,-5.35],[-2.51,-2.65,-2.79,-2.92,-3.16,-3.39,-3.48,-3.6,-3.6,-3.6,-3.67,-3.57,-3.51,-3.32,-3.25,-3.15,-3.22,-3.32,-3.31,-3.27,-3.22,-3.25,-3.26,-3.23,-3.2,-3.12,-3,-2.89,-2.85,-2.82,-2.73,-2.59,-2.69,-2.77,-2.74,-2.71,-2.74,-2.74,-2.75,-2.86,-2.9,-2.92,-2.81,-2.75,-2.79,-2.73,-2.59,-2.63,-2.67,-2.66,-2.31,-2.02,-1.78,-1.54,-1.46,-1.9,-2.01,-2.05,-2.08,-2.14,-2.23,-2.36,-2.39,-2.37,-2.37,-2.42,-2.36,-2.3,-2.25,-2.17,-2.04,-1.84,-1.6,-1.42,-1.31,-1.21,-1.11,-1.03,-.91,-.83,-.81,-.79,-.76,-.74,-.75,-.92,-1.07,-1.06,-1.07,-.99,-1.05,-1.14,-1.26,-1.28,-1.38,-1.47,-1.51,-1.46,-.89,-.87,-.96,-1,-1.23,-1.32,-1.39,-1.56,-1.92,-2.18,-2.66,-3.33,-4.02,-4.6,-4.83,-4.92,-4.88,-4.86,-4.92,-5.06,-5.1,-5.05,-4.89,-4.85],[-2.36,-2.44,-2.32,-2.56,-3.07,-3.26,-3.4,-3.46,-3.46,-3.48,-3.53,-3.4,-3.36,-3.15,-3.2,-3.2,-3.14,-3.22,-3.23,-3.22,-3.19,-3.18,-3.15,-3.06,-3.05,-3.01,-2.95,-2.88,-2.79,-2.74,-2.66,-2.51,-2.61,-2.7,-2.68,-2.63,-2.62,-2.6,-2.6,-2.63,-2.69,-2.68,-2.63,-2.55,-2.42,-2.27,-2.12,-2,-2.01,-2.02,-1.94,-1.77,-1.57,-1.45,-1.56,-1.87,-1.9,-1.9,-1.9,-1.93,-2.01,-2.14,-2.18,-2.16,-2.17,-2.21,-2.13,-2.12,-2.08,-2.04,-1.95,-1.81,-1.62,-1.44,-1.3,-1.18,-1.1,-1.04,-.89,-.81,-.8,-.79,-.78,-.77,-.79,-.93,-1.07,-1.07,-1.09,-1.01,-1.03,-1.07,-1.14,-1.23,-1.33,-1.42,-1.49,-1.47,-.99,-.95,-.97,-.96,-1,-1.05,-1.13,-1.2,-1.54,-2.1,-2.51,-3.19,-3.96,-4.55,-4.78,-4.83,-4.78,-4.77,-4.85,-4.93,-4.89,-4.59,-4.34,-4.31],[-2.2,-2.33,-2.4,-2.63,-2.96,-3.08,-3.28,-3.3,-3.31,-3.34,-3.37,-3.25,-3.18,-3.04,-3.1,-3.18,-3.18,-3.2,-3.2,-3.17,-3.1,-3.11,-3.03,-2.92,-2.84,-2.84,-2.77,-2.77,-2.7,-2.65,-2.58,-2.4,-2.34,-2.49,-2.39,-2.49,-2.52,-2.47,-2.35,-2.15,-2.26,-2.31,-2.28,-2.21,-2.13,-1.97,-1.88,-1.82,-1.78,-1.79,-1.78,-1.69,-1.68,-1.72,-1.85,-1.88,-1.82,-1.77,-1.72,-1.74,-1.82,-1.94,-1.97,-1.95,-1.96,-2,-1.9,-1.9,-1.77,-1.81,-1.8,-1.71,-1.57,-1.39,-1.25,-1.18,-1.12,-1.02,-.89,-.84,-.89,-.88,-.87,-.83,-.78,-.96,-.99,-.92,-.93,-.95,-.99,-1.02,-1.12,-1.21,-1.32,-1.42,-1.46,-1.46,-1.18,-1.09,-1.14,-1.19,-1.14,-1.09,-1.04,-1.03,-1.36,-2.02,-2.37,-3.06,-3.88,-4.51,-4.73,-4.76,-4.68,-4.68,-4.78,-4.75,-4.71,-4.38,-4.21,-4.19],[-2.1,-2.22,-2.39,-2.57,-2.79,-2.91,-3.14,-3.15,-3.18,-3.22,-3.23,-3.11,-3.03,-2.9,-2.84,-2.82,-2.76,-2.71,-2.7,-2.72,-2.73,-2.72,-2.72,-2.68,-2.63,-2.61,-2.62,-2.6,-2.53,-2.47,-2.43,-2.32,-2.17,-2.13,-2.17,-2.31,-2.39,-2.29,-1.92,-1.69,-1.65,-1.54,-1.44,-1.48,-1.49,-1.49,-1.46,-1.4,-1.42,-1.53,-1.75,-1.72,-1.68,-1.69,-1.81,-1.78,-1.71,-1.64,-1.57,-1.56,-1.62,-1.74,-1.76,-1.74,-1.75,-1.78,-1.7,-1.67,-1.54,-1.58,-1.6,-1.57,-1.47,-1.36,-1.27,-1.22,-1.17,-1.06,-1.02,-.98,-.98,-.97,-.91,-.84,-.84,-.98,-.96,-.89,-.68,-.69,-.94,-.99,-1.09,-1.19,-1.29,-1.35,-1.33,-1.3,-1.34,-1.39,-1.38,-1.2,-1.09,-1.07,-1.1,-1.15,-1.36,-1.95,-2.27,-2.91,-3.8,-4.42,-4.63,-4.65,-4.59,-4.6,-4.69,-4.64,-4.56,-4.34,-4.21,-4.13],[-2.04,-2.14,-2.3,-2.45,-2.63,-2.76,-2.99,-3,-3.01,-3.07,-3.12,-3.01,-2.89,-2.75,-2.61,-2.48,-2.35,-2.29,-2.24,-2.2,-2.17,-2.14,-2.14,-2.14,-2.15,-2.19,-2.27,-2.31,-2.29,-2.24,-2.18,-2.15,-2.12,-2.08,-2.09,-2.14,-2.13,-1.98,-1.57,-1.24,-1.18,-1.06,-1.03,-1.01,-.99,-.91,-.9,-.88,-.84,-.88,-.95,-1.05,-1.2,-1.26,-1.2,-1.23,-1.24,-1.25,-1.27,-1.31,-1.41,-1.53,-1.55,-1.52,-1.54,-1.58,-1.49,-1.45,-1.33,-1.36,-1.41,-1.43,-1.36,-1.31,-1.26,-1.23,-1.21,-1.19,-1.16,-1.14,-1.11,-1.07,-1.04,-1.03,-1.03,-1.04,-1.02,-.97,-.78,-.66,-.9,-.97,-1.06,-1.15,-1.23,-1.3,-1.31,-1.26,-1.34,-1.36,-1.35,-1.16,-1.17,-1.25,-1.3,-1.36,-1.53,-1.87,-2.21,-2.84,-3.78,-4.33,-4.47,-4.56,-4.5,-4.52,-4.61,-4.62,-4.49,-4.33,-4.23,-4.15],[-2.01,-2.08,-2.21,-2.34,-2.46,-2.58,-2.84,-2.84,-2.88,-2.93,-2.95,-2.83,-2.71,-2.58,-2.46,-2.34,-2.23,-2.17,-2.12,-2.08,-2.05,-2.03,-1.99,-1.99,-1.97,-1.94,-1.86,-1.78,-1.79,-1.81,-1.82,-1.87,-1.93,-1.93,-1.96,-1.97,-1.92,-1.82,-1.46,-1.21,-1.1,-.99,-1.04,-1.04,-1,-.88,-.86,-.84,-.79,-.74,-.73,-.74,-.74,-.75,-.79,-.83,-.88,-.94,-1.01,-1.1,-1.22,-1.33,-1.33,-1.32,-1.33,-1.37,-1.27,-1.22,-1.1,-1.14,-1.26,-1.3,-1.27,-1.22,-1.14,-1.09,-1.08,-1.07,-1.06,-1.06,-1.05,-1.03,-1.05,-1.07,-1.08,-1.07,-1.07,-1.06,-.97,-.78,-.86,-.96,-1.04,-1.11,-1.17,-1.23,-1.32,-1.36,-1.35,-1.33,-1.33,-1.18,-1.26,-1.38,-1.49,-1.56,-1.72,-1.89,-2.2,-2.8,-3.73,-4.23,-4.4,-4.48,-4.41,-4.43,-4.5,-4.46,-4.37,-4.2,-4.12,-4.09],[-1.99,-2.02,-2.09,-2.21,-2.27,-2.42,-2.67,-2.68,-2.72,-2.8,-2.68,-2.64,-2.43,-2.31,-2.22,-2.15,-2.13,-2.07,-2.03,-2.01,-2,-1.99,-1.96,-1.86,-1.86,-1.8,-1.59,-1.42,-1.37,-1.47,-1.58,-1.67,-1.74,-1.78,-1.79,-1.8,-1.79,-1.66,-1.31,-1.1,-1.04,-.98,-.99,-.99,-.92,-.88,-.8,-.63,-.35,-.15,-.2,-.38,-.32,-.18,-.22,-.38,-.46,-.54,-.63,-.83,-1.02,-1.13,-1.12,-1.1,-1.13,-1.15,-1.05,-.99,-.95,-1.05,-1.13,-1.17,-1.04,-.86,-.73,-.64,-.62,-.62,-.61,-.61,-.6,-.49,-.65,-1.07,-1.09,-1.1,-1.1,-1.08,-.98,-.79,-.8,-.95,-.99,-.98,-1.08,-1.17,-1.22,-1.31,-1.34,-1.33,-1.3,-1.25,-1.33,-1.45,-1.57,-1.69,-1.74,-1.92,-2.19,-2.8,-3.7,-4.12,-4.31,-4.37,-4.32,-4.36,-4.41,-4.34,-4.27,-4.14,-4.06,-4.05],[-1.97,-1.99,-2.02,-2.1,-2.18,-2.39,-2.5,-2.52,-2.57,-2.65,-2.49,-2.42,-2.13,-2,-1.87,-1.83,-1.88,-1.75,-1.73,-1.72,-1.77,-1.87,-1.65,-.92,-1.1,-1.56,-1.43,-1.06,-.77,-1.03,-1.46,-1.56,-1.6,-1.63,-1.63,-1.64,-1.62,-1.5,-1.15,-.94,-.86,-.87,-.92,-.89,-.83,-.75,-.52,-0,.36,.59,.35,.05,.16,.42,.49,.29,.12,.07,-0,-.46,-.77,-.89,-.9,-.88,-.91,-.95,-.86,-.86,-.91,-.97,-.98,-.88,-.6,-.42,-.35,-.33,-.33,-.33,-.33,-.32,-.32,-.27,-.29,-.97,-1.12,-1.13,-1.13,-1.11,-.97,-.75,-.77,-.81,-.84,-.83,-1.04,-1.12,-1.2,-1.3,-1.36,-1.34,-1.33,-1.32,-1.39,-1.53,-1.66,-1.79,-1.77,-1.96,-2.13,-2.77,-3.64,-4.01,-4.22,-4.27,-4.23,-4.27,-4.38,-4.23,-4.14,-4.05,-4.06,-4.06],[-1.95,-1.95,-1.92,-1.96,-2.12,-2.28,-2.34,-2.36,-2.43,-2.48,-2.33,-2.18,-1.66,-1.41,-1.33,-1.26,-1.13,-1.06,-1.02,-.85,-.77,-.96,-.7,-.26,-.43,-.96,-1.02,-.64,-.39,-.5,-1.32,-1.44,-1.47,-1.46,-1.45,-1.46,-1.42,-1.33,-1.05,-1.01,-.93,-.84,-.78,-.7,-.68,-.53,-0,.5,.65,.88,.77,.48,.61,.88,.94,.69,.48,.32,.14,-.3,-.55,-.68,-.68,-.68,-.71,-.74,-.65,-.67,-.73,-.79,-.74,-.51,-.29,-.19,-.17,-.21,-.2,-.2,-.2,-.22,-.21,-.14,-.15,-.95,-1.15,-1.17,-1.16,-1.14,-.93,-.73,-.7,-.75,-.79,-.88,-1.08,-1.15,-1.19,-1.29,-1.36,-1.32,-1.32,-1.33,-1.41,-1.55,-1.69,-1.79,-1.84,-1.99,-2.14,-2.79,-3.57,-3.91,-4.14,-4.18,-4.15,-4.18,-4.27,-4.05,-4.01,-3.93,-3.95,-3.98],[-1.94,-1.95,-1.95,-1.97,-2.06,-2.15,-2.17,-2.21,-2.26,-2.24,-2.15,-1.84,-.98,-.62,-.56,-.54,-.44,-.32,-.15,.02,.19,.14,.07,.21,.1,-.13,-.23,-.31,-.3,-.63,-1.12,-1.23,-1.3,-1.3,-1.28,-1.25,-1.22,-1.11,-.87,-.88,-.87,-.78,-.71,-.61,-.39,.03,.51,.68,.74,.99,1.1,.91,1.03,1.19,1.26,1.05,.82,.72,.47,-.1,-.33,-.47,-.47,-.47,-.5,-.51,-.43,-.42,-.42,-.42,-.37,-.26,-.2,-.13,-.11,-.13,-.14,-.13,-.14,-.15,-.12,.08,.17,-.53,-.84,-1.02,-1.01,-.94,-.88,-.68,-.61,-.71,-.82,-.95,-1.09,-1.15,-1.16,-1.28,-1.3,-1.37,-1.34,-1.34,-1.38,-1.53,-1.66,-1.7,-1.83,-2.03,-2.31,-2.83,-3.5,-3.83,-4.05,-4.09,-4.06,-4.09,-4.16,-3.79,-3.91,-3.69,-3.64,-3.58],[-1.93,-1.94,-1.92,-1.88,-1.95,-2,-2.02,-2.06,-2.1,-2.06,-2,-1.52,-.56,-.21,-.12,-.04,.08,.31,.58,.83,1.04,1.18,.91,.71,.66,.52,.11,-.05,-.09,-.36,-.7,-.88,-.99,-1.02,-1,-.99,-.94,-.83,-.73,-.73,-.69,-.63,-.52,-.3,.17,.58,.75,.79,.84,.97,1.14,1.15,1.16,1.3,1.38,1.16,.82,.77,.63,.07,-.14,-.28,-.26,-.25,-.29,-.28,-.21,-.18,-.16,-.13,-.11,-.13,-.12,-.08,-.06,-.08,-.1,-.09,-.08,-.07,-0,.19,.2,-.12,-.5,-.74,-.74,-.67,-.74,-.67,-.67,-.75,-.83,-1,-1.09,-1.14,-1.21,-1.27,-1.32,-1.39,-1.39,-1.45,-1.52,-1.66,-1.8,-1.89,-2.11,-2.32,-2.66,-2.95,-3.4,-3.75,-3.95,-4,-3.97,-4,-4.08,-3.85,-3.82,-3.66,-3.58,-3.51],[-1.98,-1.97,-1.87,-1.75,-1.79,-1.86,-1.87,-1.91,-1.97,-1.95,-1.86,-1.24,-.35,.08,.33,.31,.23,.3,.44,.67,1,1.37,1.14,.9,.9,.84,.53,.38,.28,.13,-.01,-.15,-.23,-.28,-.36,-.47,-.51,-.46,-.25,-.28,-.22,-.11,.03,.23,.76,1.05,1.13,1.1,1.09,1.04,1.1,1.1,1.1,1.11,1.13,1.1,.96,.83,.67,.22,.07,-.07,-.06,-.03,-.06,-.06,.01,.01,.06,.07,.05,.02,-0,.04,.05,-.01,-.03,-.04,-.03,.01,.13,.29,.31,.14,-.21,-.48,-.48,-.5,-.73,-.64,-.62,-.68,-.77,-1,-1.09,-1.14,-1.21,-1.25,-1.32,-1.37,-1.45,-1.55,-1.67,-1.85,-2.05,-2.23,-2.46,-2.68,-2.94,-3.19,-3.46,-3.68,-3.89,-3.91,-3.88,-3.92,-4.01,-3.86,-3.79,-3.71,-3.63,-3.57],[-1.9,-1.76,-1.49,-1.52,-1.6,-1.7,-1.72,-1.75,-1.81,-1.75,-1.67,-.98,-.25,.37,.65,.54,.41,.39,.51,.63,.76,.88,.8,.77,.77,.74,.68,.57,.53,.42,.29,.23,.18,.12,.09,.05,.02,-0,.17,.25,.39,.57,.77,.99,1.42,1.95,2.15,2.04,1.96,1.89,1.73,1.6,1.68,1.54,1.51,1.5,1.43,1.21,.94,.44,.31,.14,.17,.19,.14,.15,.25,.27,.3,.26,.19,.16,.17,.25,.28,.22,.17,.11,.08,.14,.31,.47,.38,.14,-.05,-.21,-.23,-.39,-.7,-.56,-.52,-.53,-.66,-.98,-1.08,-1.14,-1.19,-1.24,-1.3,-1.37,-1.45,-1.57,-1.7,-1.87,-2.07,-2.29,-2.52,-2.74,-2.98,-3.23,-3.47,-3.66,-3.85,-3.81,-3.79,-3.84,-3.9,-3.67,-3.66,-3.56,-3.53,-3.51],[-1.16,-1.08,-1.22,-1.35,-1.44,-1.56,-1.57,-1.61,-1.66,-1.61,-1.52,-.95,-.22,.39,.79,.71,.61,.52,.6,.72,.83,.47,.69,.83,.85,.8,.75,.68,.64,.52,.41,.36,.31,.26,.25,.25,.24,.24,.46,.66,.88,1.2,1.49,1.75,2.08,2.5,2.66,2.72,2.61,2.61,2.58,2.52,2.59,2.69,2.65,2.45,2.2,2,1.34,.68,.56,.34,.38,.39,.35,.39,.49,.69,.93,.91,.81,.76,.74,.72,.77,.79,.75,.63,.65,.52,.54,.66,.56,.56,.36,.31,.28,.13,-.23,-.28,-.41,-.39,-.45,-.62,-.91,-.98,-1.03,-1.06,-1.15,-1.25,-1.35,-1.45,-1.6,-1.79,-1.97,-2.15,-2.39,-2.65,-2.91,-3.17,-3.42,-3.61,-3.76,-3.73,-3.7,-3.76,-3.8,-3.53,-3.58,-3.48,-3.45,-3.43],[-.67,-.81,-1.01,-1.21,-1.32,-1.39,-1.42,-1.45,-1.5,-1.4,-1.35,-.73,-.13,.46,.84,.85,.76,.68,.69,.81,.58,.11,.77,.9,.91,.89,.85,.78,.7,.6,.52,.48,.45,.43,.43,.41,.41,.41,.66,.95,1.26,1.61,1.94,2.21,2.5,2.79,2.96,3.02,2.93,2.84,2.75,2.72,2.92,3.19,3.16,2.72,2.44,2.24,1.53,.83,.73,.55,.58,.59,.54,.64,.73,1.07,1.57,1.73,1.77,1.78,1.78,1.65,1.58,1.61,1.7,1.86,1.87,1.82,1.72,1.71,1.59,1.68,1.54,1.49,1.48,1.37,.59,-.06,-.18,-.25,-.34,-.52,-.66,-.73,-.79,-.84,-.92,-.98,-1.04,-1.04,-1.23,-1.58,-1.8,-1.86,-2.05,-2.28,-2.57,-2.89,-3.18,-3.43,-3.67,-3.64,-3.62,-3.66,-3.72,-3.55,-3.51,-3.44,-3.43,-3.42],[-.54,-.73,-.91,-1.1,-1.2,-1.24,-1.26,-1.3,-1.35,-1.23,-1.15,-.53,-.05,.49,.7,.92,.86,.8,.8,.74,.45,.85,.95,.94,.95,.97,.97,.88,.81,.73,.63,.59,.57,.58,.61,.6,.56,.58,.86,1.13,1.45,1.79,2.08,2.35,2.66,2.93,3.09,3.17,3.09,2.98,2.88,2.89,3.12,3.33,3.19,2.76,2.47,2.26,1.63,.97,.86,.76,.79,.78,.73,.83,.94,1.3,1.78,1.94,2.17,2.27,2.16,2.12,2.04,1.98,2.15,2.08,2.05,2.02,2,1.98,1.93,1.9,1.92,1.93,1.92,1.89,1.41,.18,-.09,-.14,-.27,-.35,-.44,-.49,-.55,-.64,-.66,-.68,-.67,-.58,-.87,-1.21,-1.55,-1.77,-1.92,-2.1,-2.39,-2.71,-3.04,-3.31,-3.59,-3.56,-3.53,-3.59,-3.66,-3.51,-3.46,-3.42,-3.43,-3.47],[-.47,-.63,-.8,-.96,-1.06,-1.09,-1.12,-1.17,-1.2,-1.11,-.97,-.55,-.18,.2,.46,.69,.8,.75,.78,.8,.89,1,.96,.97,.99,1,1.05,1.02,.94,.82,.71,.69,.69,.72,.76,.73,.68,.75,1.06,1.27,1.64,1.98,2.21,2.42,2.72,3.04,3.21,3.35,3.22,3.1,3.02,3.07,3.3,3.37,3.23,2.76,2.49,2.31,1.71,1.12,1.05,.95,.98,.97,.92,1.02,1.15,1.51,1.85,2,2.34,2.42,2.22,2.26,2.32,2.32,2.31,2.21,2.17,2.11,2.13,2.11,2.06,2.03,2.08,2.07,2.06,2.01,1.06,.1,-.05,-.09,-.18,-.26,-.32,-.33,-.34,-.42,-.44,-.43,-.44,-.38,-.71,-1.06,-1.42,-1.76,-1.87,-2.06,-2.36,-2.67,-3.01,-3.28,-3.52,-3.47,-3.46,-3.52,-3.57,-3.44,-3.37,-3.35,-3.35,-3.39],[-.21,-.41,-.63,-.81,-.9,-.94,-.97,-1.02,-1.05,-.98,-.83,-.58,-.34,-.12,.08,.27,.43,.59,.7,.8,.87,.92,.96,.98,1,1.02,1.12,1.11,1.05,.92,.81,.79,.81,.83,.84,.83,.78,.95,1.29,1.44,1.85,2.22,2.37,2.58,2.86,3.16,3.25,3.38,3.35,3.24,3.16,3.25,3.38,3.28,2.99,2.63,2.53,2.35,1.8,1.28,1.22,1.15,1.17,1.16,1.1,1.24,1.35,1.66,1.9,2.04,2.37,2.48,2.28,2.25,2.33,2.42,2.41,2.25,2.22,2.18,2.2,2.17,2.13,2.15,2.25,2.21,2.19,2.08,.3,.01,-.02,-.06,-.13,-.21,-.21,-.22,-.22,-.26,-.31,-.29,-.29,-.29,-.67,-1.06,-1.43,-1.7,-1.81,-1.97,-2.29,-2.64,-2.99,-3.23,-3.44,-3.39,-3.39,-3.45,-3.5,-3.38,-3.28,-3.24,-3.25,-3.29],[.05,-.22,-.5,-.66,-.76,-.79,-.81,-.85,-.86,-.75,-.53,-.07,.26,.48,.62,.74,.84,.89,.95,1.02,1.08,1.17,1.17,1.19,1.27,1.29,1.32,1.24,1.19,1.07,.96,.97,.99,.93,.94,.96,.92,1.21,1.54,1.66,1.98,2.38,2.59,2.82,3.05,3.33,3.29,3.32,3.31,3.31,3.29,3.36,3.34,3.23,2.95,2.67,2.56,2.38,1.89,1.46,1.39,1.34,1.37,1.36,1.3,1.44,1.51,1.7,1.88,2.03,2.23,2.52,2.36,2.25,2.32,2.42,2.4,2.27,2.24,2.23,2.21,2.17,2.14,2.15,2.29,2.26,2.23,1.92,.33,.07,.02,-.02,-.11,-.17,-.16,-.16,-.17,-.21,-.16,-.18,-.16,-.24,-.51,-.7,-.85,-.92,-1.19,-1.55,-1.95,-2.45,-2.97,-3.17,-3.37,-3.32,-3.31,-3.38,-3.43,-3.31,-3.21,-3.18,-3.16,-3.17],[.22,-.09,-.38,-.51,-.64,-.65,-.67,-.71,-.68,-.57,-.27,.41,.9,1.31,1.57,1.72,1.8,1.84,1.88,1.89,1.84,1.82,1.81,1.91,1.86,1.76,1.71,1.62,1.5,1.39,1.41,1.45,1.42,1.35,1.4,1.47,1.44,1.64,1.74,1.84,2.09,2.46,2.74,2.97,3.19,3.34,3.29,3.27,3.27,3.28,3.27,3.28,3.24,3.13,2.95,2.73,2.48,2.21,1.89,1.63,1.54,1.51,1.55,1.53,1.48,1.62,1.73,1.86,1.96,2.06,2.13,2.27,2.29,2.25,2.32,2.34,2.33,2.26,2.28,2.26,2.23,2.19,2.16,2.17,2.28,2.29,2.29,2.07,.76,.34,.14,.01,-.1,-.18,-.13,-.13,-.17,-.15,-.12,-.14,-.14,-.12,-.19,-.26,-.34,-.47,-.81,-1.07,-1.45,-2.21,-2.95,-3.12,-3.28,-3.24,-3.25,-3.31,-3.33,-3.25,-3.18,-3.14,-3.11,-3.11],[.27,.03,-.24,-.38,-.51,-.51,-.52,-.55,-.51,-.41,-.06,.66,1.34,1.9,2.23,2.44,2.47,2.59,2.64,2.59,2.54,2.49,2.44,2.46,2.42,2.35,2.32,2.3,2.23,2.19,2.29,2.32,2.31,2.28,2.45,2.42,2.17,1.93,1.87,1.97,2.21,2.52,2.82,3.06,3.3,3.37,3.26,3.25,3.27,3.35,3.41,3.42,3.34,3.21,3.02,2.79,2.53,2.26,1.99,1.79,1.68,1.69,1.71,1.69,1.65,1.79,1.89,1.96,2.03,2.1,2.16,2.18,2.2,2.23,2.26,2.27,2.28,2.27,2.26,2.26,2.25,2.22,2.18,2.2,2.31,2.33,2.28,2.12,.93,.46,.19,.02,-.06,-.15,-.17,-.15,-.21,-.1,-.08,-.14,-.09,-.07,-.16,-.22,-.29,-.45,-.68,-.89,-1.27,-2.13,-2.93,-3.06,-3.19,-3.16,-3.17,-3.22,-3.19,-3.18,-3.1,-3.05,-3.01,-3.01],[.36,.13,-.11,-.25,-.36,-.37,-.36,-.39,-.3,-.23,.14,.88,1.66,2.24,2.56,2.7,2.8,2.84,2.99,2.87,2.83,2.82,2.81,2.75,2.68,2.63,2.63,2.65,2.64,2.63,2.68,2.8,2.82,2.84,2.92,2.92,2.59,2.08,2.02,2.13,2.28,2.59,2.89,3.12,3.34,3.4,3.23,3.33,3.55,3.84,4.01,4.08,4.08,4,3.86,3.67,3.34,2.85,2.26,1.95,1.85,1.85,1.87,1.85,1.83,1.95,2.02,2.08,2.14,2.2,2.24,2.26,2.28,2.29,2.3,2.3,2.31,2.27,2.23,2.22,2.21,2.21,2.21,2.19,2.19,2.24,2.21,2.06,1.22,.5,.29,.12,-.01,-.11,-.15,-.19,-.24,-.21,-.19,-.23,-.13,-.12,-.16,-.23,-.31,-.42,-.71,-.92,-1.27,-2.18,-2.92,-3,-3.12,-3.08,-3.1,-3.12,-3.09,-3.1,-3.01,-2.97,-2.96,-2.95],[.49,.3,.02,-.08,-.22,-.22,-.21,-.21,-.1,-.03,.31,1.05,1.82,2.35,2.58,2.74,2.89,2.87,2.93,3.02,2.99,2.87,2.87,2.91,2.82,2.76,2.82,2.84,2.7,2.72,2.86,3.01,3.1,3.05,3.11,3.16,2.81,2.28,2.26,2.35,2.43,2.65,2.93,3.16,3.35,3.34,3.29,3.51,3.76,3.97,4.08,4.16,4.18,4.18,4.16,4.12,3.98,3.33,2.42,2.1,2.03,2,2.02,2.02,2,2.13,2.23,2.45,2.62,2.75,2.79,2.85,2.81,2.61,2.47,2.4,2.36,2.32,2.29,2.24,2.21,2.22,2.31,2.3,2.29,2.32,2.19,1.93,1.3,.53,.3,.19,.15,.11,.01,-.22,-.23,-.23,-.22,-.21,-.2,-.24,-.26,-.27,-.3,-.33,-.46,-.8,-1.15,-2.15,-2.91,-2.96,-3.05,-3,-3.02,-3.07,-3.02,-3.02,-2.93,-2.89,-2.85,-2.84],[.64,.43,.17,.07,-.06,-.05,-.06,.01,.1,.15,.61,1.19,1.79,2.33,2.59,2.71,2.85,2.89,2.95,3,3.01,2.88,2.88,3,2.93,2.82,2.84,2.86,2.8,2.88,3.03,3.15,3.17,3.14,3.18,3.24,3.03,2.58,2.55,2.61,2.67,2.83,2.97,3.16,3.27,3.36,3.46,3.69,3.89,4.02,4.11,4.16,4.21,4.22,4.22,4.2,4.09,3.47,2.56,2.25,2.18,2.16,2.18,2.17,2.18,2.33,2.44,2.69,2.83,2.91,2.98,3.11,3.12,2.98,2.88,2.74,2.53,2.39,2.35,2.3,2.24,2.27,2.48,2.48,2.48,2.36,2.14,1.88,1.05,.42,.31,.29,.3,.25,.16,-.22,-.24,-.24,-.18,-.22,-.23,-.27,-.21,-.09,-.1,-.11,-.22,-.73,-1.01,-2.09,-2.86,-2.91,-2.96,-2.93,-2.94,-3.01,-2.92,-2.92,-2.77,-2.64,-2.48,-2.4],[.69,.51,.31,.23,.1,.11,.11,.1,.15,.31,.52,.85,1.68,2.33,2.93,3.06,2.87,2.87,2.89,2.92,2.94,2.93,2.92,3.04,3,2.91,2.89,2.88,2.91,3.01,3.11,3.17,3.21,3.17,3.21,3.3,3.19,2.88,2.83,2.86,2.94,3.06,3.1,3.19,3.3,3.45,3.59,3.8,3.99,4.09,4.15,4.19,4.24,4.27,4.26,4.27,4.19,3.61,2.68,2.41,2.31,2.3,2.32,2.32,2.33,2.49,2.59,2.77,2.87,2.94,2.99,3.17,3.3,3.17,3.02,2.88,2.66,2.47,2.41,2.33,2.26,2.28,2.49,2.56,2.59,2.36,2.16,1.84,.92,.39,.33,.32,.32,.3,.21,-.18,-.2,-.23,-.2,-.15,-.2,-.25,-.19,-.03,.12,-.02,-.23,-.76,-1.04,-2.1,-2.78,-2.85,-2.88,-2.85,-2.87,-2.93,-2.83,-2.8,-2.64,-2.5,-2.36,-2.21],[.65,.6,.45,.38,.25,.26,.26,.23,.27,.43,.54,.67,1.19,2.15,3,3.11,2.99,2.91,2.93,2.95,3,3.15,3.16,3.13,3.05,2.99,2.96,2.96,2.99,3.1,3.17,3.22,3.25,3.22,3.31,3.44,3.32,3.24,3.2,3.19,3.18,3.25,3.29,3.32,3.42,3.55,3.73,3.9,4.07,4.17,4.22,4.26,4.29,4.3,4.31,4.35,4.26,3.66,2.82,2.55,2.45,2.44,2.47,2.47,2.48,2.64,2.66,2.74,2.81,2.88,3.04,3.29,3.29,3.21,3.12,2.99,2.82,2.6,2.54,2.46,2.34,2.34,2.46,2.49,2.5,2.32,2.13,1.85,.92,.43,.37,.35,.36,.34,.24,-.12,-.18,-.17,-.09,-.12,-.18,-.23,-.17,-.02,.09,-.05,-.3,-.74,-1.04,-2.05,-2.71,-2.77,-2.79,-2.76,-2.78,-2.86,-2.74,-2.69,-2.58,-2.43,-2.31,-2.16],[1,.96,.61,.52,.4,.43,.41,.4,.44,.55,.62,.71,1.26,2.27,2.97,3.05,3.02,2.97,2.97,3,3.12,3.24,3.43,3.24,3.15,3.11,3.09,3.09,3.15,3.26,3.36,3.4,3.43,3.42,3.36,3.43,3.47,3.46,3.49,3.5,3.47,3.38,3.4,3.5,3.6,3.72,3.87,4.02,4.19,4.3,4.35,4.36,4.38,4.38,4.41,4.5,4.32,3.73,2.93,2.69,2.58,2.59,2.62,2.6,2.62,2.75,2.85,2.95,2.98,3,3.08,3.29,3.28,3.18,3.11,3.05,2.82,2.65,2.6,2.54,2.41,2.4,2.45,2.44,2.36,2.25,2.1,1.77,1.05,.49,.39,.36,.42,.36,.28,-.03,-.16,-.15,-.1,-.1,-.16,-.21,-.15,-.02,.05,-.08,-.29,-.71,-1.07,-2.05,-2.63,-2.68,-2.68,-2.68,-2.71,-2.79,-2.68,-2.61,-2.49,-2.39,-2.33,-2.18],[1.8,1.52,.79,.67,.55,.58,.57,.56,.6,.67,.7,.74,1.56,2.45,2.91,2.99,2.94,3,3.01,3.1,3.18,3.21,3.29,3.33,3.32,3.28,3.25,3.26,3.24,3.54,3.56,3.59,3.61,3.59,3.56,3.57,3.68,3.74,3.79,3.8,3.78,3.75,3.73,3.78,3.83,3.95,4.09,4.27,4.48,4.58,4.6,4.59,4.59,4.6,4.59,4.56,4.35,3.78,3.08,2.83,2.7,2.71,2.74,2.73,2.77,2.88,2.97,3.07,3.1,3.09,3.14,3.24,3.24,3.17,3.16,3.03,2.82,2.69,2.62,2.56,2.43,2.34,2.29,2.25,2.21,2.11,2.06,1.85,1.01,.56,.5,.42,.49,.41,.29,.01,-.17,-.16,-.16,-.12,-.14,-.18,-.14,-.09,.02,-.12,-.28,-.7,-1.05,-2.02,-2.55,-2.58,-2.58,-2.6,-2.63,-2.73,-2.65,-2.49,-2.32,-2.32,-2.26,-2.17],[2.03,1.61,.98,.82,.69,.72,.73,.71,.87,.87,1.15,1.41,2.48,2.79,2.82,2.86,2.84,2.91,3,3.03,3.05,3.16,3.4,3.55,3.58,3.59,3.59,3.57,3.71,3.91,3.78,3.73,3.8,3.8,3.73,3.73,3.83,3.94,4,3.98,4.02,4.03,4.06,4.12,4.18,4.3,4.48,4.67,4.77,4.89,4.82,4.79,4.79,4.89,4.81,4.69,4.39,3.84,3.17,2.97,2.84,2.84,2.86,2.86,2.9,3.01,3.07,3.16,3.19,3.19,3.18,3.16,3.1,3.06,3.05,2.98,2.87,2.74,2.65,2.55,2.44,2.35,2.26,2.18,2.16,2.07,2.03,1.67,.97,.62,.63,.48,.55,.46,.34,.01,-.18,-.21,-.23,-.23,-.18,-.18,-.19,-.2,-.16,-.22,-.21,-.69,-1.04,-2,-2.44,-2.46,-2.49,-2.5,-2.55,-2.65,-2.5,-2.41,-2.22,-2.23,-2.2,-2.09],[2.18,1.78,1.13,.99,.84,.88,.89,.87,1.02,1.03,1.51,2.24,2.73,2.98,3.16,3.32,3.42,3.58,3.64,3.71,3.87,4.13,4.11,4.11,4.19,4.16,4.02,4.04,4.13,4.26,3.98,3.88,3.91,4,3.97,3.94,4,4.14,4.24,4.24,4.26,4.25,4.27,4.32,4.41,4.53,4.75,4.93,4.89,5.01,5.04,5.01,4.99,5.11,4.93,4.8,4.44,3.88,3.22,3.08,2.96,2.96,2.97,2.95,3.05,3.16,3.22,3.38,3.46,3.49,3.46,3.43,3.49,3.4,3.37,3.31,3.26,3.09,2.85,2.78,2.68,2.56,2.45,2.32,2.18,2.09,2.04,1.62,.97,.62,.47,.46,.46,.45,.31,-.01,-.17,-.22,-.25,-.28,-.31,-.35,-.4,-.46,-.53,-.68,-.93,-1.28,-1.68,-2.15,-2.39,-2.46,-2.43,-2.41,-2.48,-2.57,-2.39,-2.3,-2.22,-2.17,-2.13,-2.09],[2.28,1.94,1.3,1.13,.99,1.02,1.04,1.02,1.14,1.16,1.63,2.34,2.89,3.28,3.54,3.72,3.87,4.01,4.18,4.36,4.49,4.61,4.67,4.67,4.67,4.67,4.66,4.61,4.55,4.38,4.25,4.1,4.05,4.05,4.1,4.27,4.31,4.41,4.44,4.45,4.63,4.55,4.44,4.48,4.57,4.65,4.84,5.01,5.01,5.08,5.1,5.12,5.11,5.03,4.95,4.83,4.48,3.91,3.35,3.29,3.07,3.07,3.08,3.07,3.21,3.32,3.35,3.45,3.54,3.61,3.53,3.5,3.47,3.47,3.46,3.43,3.49,3.46,2.92,2.82,2.8,2.73,2.57,2.37,2.3,2.27,2.1,1.47,.79,.53,.53,.45,.44,.45,.27,-0,-.14,-.2,-.23,-.25,-.26,-.29,-.33,-.38,-.47,-.63,-.89,-1.24,-1.66,-2.07,-2.3,-2.38,-2.33,-2.33,-2.4,-2.49,-2.36,-2.26,-2.19,-2.13,-2.12,-2.12],[2.45,2.14,1.44,1.27,1.12,1.16,1.18,1.16,1.26,1.31,1.79,2.48,3.07,3.53,3.88,4.14,4.34,4.54,4.72,4.8,4.93,5.06,5.11,5.05,5.05,5.12,5.03,5.01,5.01,4.83,4.56,4.56,4.49,4.51,4.6,4.68,4.64,4.7,4.66,4.64,4.7,4.69,4.62,4.62,4.68,4.75,4.92,5.09,5.1,5.13,5.12,5.07,5,4.93,4.93,4.86,4.58,3.96,3.41,3.33,3.21,3.18,3.18,3.16,3.26,3.39,3.43,3.5,3.56,3.57,3.54,3.54,3.5,3.49,3.48,3.54,3.58,3.48,2.93,2.82,2.78,2.71,2.53,2.4,2.29,2.24,2.15,1.45,.75,.61,.6,.51,.49,.51,.38,.2,.17,.07,-.19,-.2,-.21,-.21,-.2,-.21,-.22,-.22,-.27,-.45,-.84,-1.65,-2.08,-2.21,-2.23,-2.23,-2.29,-2.39,-2.25,-2.19,-2.14,-2.1,-2.08,-2.08],[2.61,2.38,1.61,1.47,1.26,1.3,1.31,1.28,1.4,1.46,1.91,2.61,3.23,3.79,4.21,4.6,4.75,4.79,4.94,5,5.11,5.26,5.38,5.29,5.24,5.35,5.31,5.3,5.24,5.13,4.99,4.96,5,4.96,4.87,4.93,5,4.91,4.82,4.73,4.72,4.75,4.74,4.74,4.77,4.81,4.96,5.11,5.16,5.17,4.97,4.76,4.54,4.41,4.45,4.46,4.39,3.88,3.41,3.38,3.29,3.26,3.27,3.25,3.33,3.44,3.5,3.56,3.63,3.62,3.59,3.58,3.52,3.51,3.5,3.51,3.53,3.32,2.9,2.83,2.79,2.72,2.58,2.42,2.28,2.2,2.1,1.36,.73,.6,.56,.54,.51,.53,.62,.64,.62,.51,-.09,-.12,-.16,-.1,-.11,.04,.03,.03,-.14,-.27,-.64,-1.63,-1.96,-2.12,-2.13,-2.15,-2.21,-2.29,-2.13,-2.08,-1.97,-1.87,-1.82,-1.73],[2.67,2.51,1.74,1.62,1.4,1.43,1.43,1.41,1.51,1.61,2.03,2.71,3.37,4,4.43,4.76,4.9,4.94,5.04,5.05,5.17,5.31,5.35,5.33,5.27,5.39,5.43,5.43,5.34,5.33,5.35,5.35,5.44,5.38,5.29,5.27,5.28,5.19,5.04,4.87,4.84,4.87,4.85,4.85,4.83,4.89,5.02,5.08,5.13,5.23,4.92,4.42,3.91,3.72,3.71,3.72,3.72,3.62,3.47,3.38,3.34,3.35,3.35,3.33,3.4,3.48,3.57,3.63,3.7,3.69,3.65,3.62,3.55,3.53,3.52,3.46,3.36,3.17,2.92,2.87,2.78,2.8,2.58,2.39,2.26,2.19,2.07,1.34,.74,.64,.61,.58,.55,.53,.55,.58,.6,.48,.01,-.06,-.11,.01,-.02,.07,.39,.17,-.2,-.25,-.65,-1.63,-1.87,-2.06,-2.05,-2.05,-2.07,-2.13,-2.06,-2.05,-1.94,-1.84,-1.75,-1.37],[2.65,2.55,1.86,1.73,1.54,1.56,1.57,1.54,1.65,1.75,2.14,2.81,3.48,4.1,4.57,4.88,5.12,5.16,5.12,5.11,5.14,5.24,5.2,5.19,5.23,5.43,5.47,5.48,5.38,5.53,5.67,5.75,5.79,5.77,5.67,5.51,5.35,5.31,5.21,5.11,5.08,5.1,5.09,5.09,5.06,5.08,5.16,5.23,5.26,5.22,5.17,4.9,4.28,3.89,3.77,3.75,3.7,3.62,3.52,3.42,3.41,3.44,3.43,3.42,3.44,3.55,3.6,3.65,3.7,3.72,3.69,3.63,3.56,3.5,3.46,3.39,3.26,3.07,2.96,2.95,2.84,2.73,2.52,2.41,2.26,2.16,2.08,1.32,.76,.69,.66,.64,.62,.5,.1,.05,.18,.08,.01,-.04,-.04,.1,.07,.05,.45,.04,-.2,-.28,-.66,-1.55,-1.77,-1.97,-1.95,-1.94,-1.97,-2.06,-1.94,-1.95,-1.87,-1.81,-1.69,-1.16],[2.65,2.55,1.96,1.83,1.67,1.69,1.69,1.65,1.76,1.87,2.25,2.93,3.59,4.2,4.67,4.95,5.11,5.17,5.19,5.22,5.25,5.26,5.14,5.16,5.26,5.45,5.45,5.44,5.34,5.57,5.83,5.89,5.92,5.95,5.98,5.71,5.5,5.5,5.47,5.39,5.35,5.35,5.4,5.38,5.36,5.33,5.31,5.31,5.31,5.35,5.41,5.29,5.18,5.08,5.01,4.93,4.61,4.06,3.62,3.54,3.49,3.51,3.5,3.48,3.53,3.63,3.7,3.69,3.69,3.67,3.62,3.54,3.47,3.42,3.37,3.31,3.21,3.05,2.98,3,2.91,2.87,2.65,2.51,2.32,2.19,2.05,1.41,.88,.77,.7,.7,.67,.53,.09,-.06,-.07,-.1,-.11,-.15,-.11,.02,-.05,-.05,-.16,-.22,-.25,-.31,-.68,-1.48,-1.64,-1.87,-1.85,-1.85,-1.91,-1.97,-1.84,-1.82,-1.74,-1.7,-1.63,-1.38],[2.76,2.67,2.13,1.93,1.78,1.81,1.79,1.77,1.86,1.96,2.34,3.01,3.66,4.27,4.76,4.98,5.12,5.24,5.24,5.24,5.24,5.16,5.14,5.19,5.27,5.39,5.41,5.39,5.33,5.65,5.92,5.93,5.93,5.92,5.93,5.79,5.66,5.62,5.6,5.57,5.5,5.51,5.48,5.46,5.47,5.44,5.42,5.4,5.41,5.45,5.56,5.57,5.5,5.51,5.52,5.53,5.13,4.29,3.71,3.61,3.56,3.58,3.57,3.54,3.6,3.71,3.73,3.72,3.7,3.67,3.62,3.54,3.48,3.43,3.37,3.3,3.2,3.1,3.04,2.92,2.81,2.68,2.56,2.45,2.34,2.29,2.13,1.53,.98,.84,.76,.74,.72,.54,.12,-.06,-.08,-.1,-.12,-.15,-.2,-.21,-.19,-.18,-.26,-.26,-.34,-.44,-.85,-1.47,-1.54,-1.76,-1.73,-1.73,-1.8,-1.86,-1.73,-1.68,-1.67,-1.64,-1.57,-1.42],[2.83,2.75,2.23,2.04,1.89,1.91,1.9,1.89,1.96,2.09,2.42,3.05,3.71,4.31,4.77,4.99,5.07,5.28,5.29,5.29,5.24,5.16,5.15,5.22,5.29,5.3,5.32,5.35,5.36,5.74,5.99,6,5.99,5.98,5.98,5.9,5.87,5.77,5.74,5.67,5.64,5.66,5.69,5.61,5.61,5.61,5.57,5.53,5.5,5.51,5.68,5.7,5.63,5.64,5.63,5.62,5.14,4.26,3.75,3.67,3.62,3.64,3.64,3.61,3.7,3.81,3.86,3.84,3.83,3.78,3.68,3.6,3.59,3.57,3.51,3.33,3.27,3.18,3.01,2.87,2.69,2.55,2.38,2.26,2.29,2.23,2.1,1.63,1.28,1.11,.95,.79,.68,.55,.17,.11,.04,-.02,-.09,-.15,-.2,-.23,-.25,-.26,-.27,-.34,-.47,-.71,-1.09,-1.41,-1.51,-1.66,-1.62,-1.62,-1.69,-1.74,-1.63,-1.59,-1.56,-1.55,-1.55,-1.55],[2.84,2.67,2.29,2.09,1.97,2,2.01,2,2.04,2.18,2.48,3.09,3.73,4.35,4.8,5,5.12,5.36,5.37,5.37,5.26,5.18,5.19,5.23,5.28,5.24,5.24,5.27,5.4,5.8,6.06,6.06,6.13,6.11,6.06,6.04,6.03,5.95,5.94,5.81,5.79,5.94,5.91,5.77,5.77,5.76,5.68,5.62,5.59,5.57,5.62,5.73,5.79,5.72,5.66,5.65,5.08,4.22,3.79,3.75,3.69,3.71,3.7,3.68,3.83,3.88,3.95,4,3.99,4.1,3.83,3.65,3.64,3.62,3.6,3.51,3.38,3.3,3.04,2.83,2.65,2.49,2.3,2.16,2.2,2.15,2.04,1.58,1.38,1.23,.89,.71,.64,.6,.59,.66,.62,.6,.55,.39,.22,.18,.13,.08,.05,-.04,-.22,-.47,-.88,-1.33,-1.43,-1.56,-1.51,-1.51,-1.58,-1.61,-1.52,-1.49,-1.5,-1.5,-1.51,-1.53],[2.65,2.48,2.33,2.14,2.04,2.09,2.11,2.1,2.13,2.27,2.54,3.16,3.78,4.35,4.82,5.01,5.09,5.3,5.47,5.51,5.27,5.22,5.25,5.28,5.26,5.21,5.22,5.26,5.48,5.89,6.14,6.16,6.38,6.33,6.13,6.18,6.15,5.98,6.12,5.92,5.94,6.05,6.08,5.93,5.9,5.86,5.79,5.74,5.71,5.71,5.71,5.71,5.7,5.69,5.71,5.65,5.08,4.2,3.84,3.79,3.76,3.77,3.76,3.74,3.9,3.94,4.03,4.03,4,4.1,3.95,3.67,3.65,3.64,3.6,3.61,3.53,3.41,3.1,2.82,2.62,2.45,2.28,2.16,2.19,2.12,2.03,1.59,1.44,1.28,.86,.66,.72,.73,.76,.77,.68,.91,.85,.71,.44,.37,.35,.39,.43,.38,.3,.24,-.21,-1.12,-1.26,-1.45,-1.4,-1.39,-1.45,-1.46,-1.36,-1.11,-1.01,-.92,-.85,-.84],[2.74,2.55,2.42,2.28,2.14,2.17,2.2,2.2,2.23,2.36,2.6,3.23,3.78,4.27,4.72,4.98,5.13,5.18,5.15,5.18,5.19,5.23,5.27,5.28,5.24,5.21,5.23,5.28,5.54,5.99,6.22,6.22,6.38,6.35,6.19,6.25,6.26,5.99,5.97,6.04,6.09,6.1,6.1,6.07,6.03,5.99,5.95,5.91,5.89,5.87,5.87,5.86,5.81,5.79,5.78,5.71,5.19,4.29,3.9,3.85,3.81,3.83,3.82,3.79,3.93,4.01,4.17,4.12,4.11,4.23,4.08,3.74,3.66,3.64,3.59,3.59,3.51,3.42,3.09,2.86,2.66,2.5,2.34,2.22,2.19,2.17,2.05,1.63,1.48,1.33,.91,.62,.68,.69,.7,.69,.8,1.18,1.18,.71,.53,.44,.43,.49,.5,.46,.29,.27,-.15,-1.01,-1.12,-1.33,-1.27,-1.27,-1.34,-1.32,-1.24,-.99,-.84,-.77,-.71,-.63],[2.79,2.68,2.49,2.38,2.25,2.25,2.27,2.28,2.31,2.42,2.62,3.12,3.54,3.96,4.33,4.45,4.67,4.87,4.95,5.06,5.11,5.18,5.2,5.21,5.19,5.23,5.27,5.33,5.59,6.09,6.29,6.29,6.31,6.32,6.29,6.34,6.45,6.19,6.22,6.24,6.24,6.36,6.32,6.23,6.18,6.14,6.1,6.07,6.05,6.04,6.04,6.02,5.98,5.92,5.9,5.83,5.24,4.33,3.95,3.89,3.86,3.88,3.86,3.84,3.97,4.04,4.15,4.13,4.24,4.23,4.16,3.83,3.66,3.63,3.59,3.55,3.46,3.39,3.04,2.86,2.69,2.57,2.41,2.27,2.17,2.09,2.01,1.62,1.51,1.38,1.02,.64,.67,.64,.63,.63,1.01,1.18,1.07,.69,.61,.51,.51,.57,.62,.43,.31,.29,-.12,-.94,-.98,-1.2,-1.14,-1.14,-1.21,-1.19,-1.1,-.91,-.79,-.72,-.67,-.57],[2.87,2.78,2.58,2.46,2.35,2.31,2.35,2.37,2.38,2.48,2.66,2.98,3.29,3.58,3.85,4.06,4.28,4.5,4.68,4.84,4.99,5.08,5.13,5.17,5.21,5.26,5.31,5.4,5.78,6.25,6.38,6.38,6.4,6.41,6.46,6.48,6.61,6.63,6.63,6.64,6.58,6.59,6.64,6.53,6.48,6.34,6.19,6.16,6.22,6.26,6.18,6.18,6.16,6.02,5.95,5.86,5.3,4.34,4.01,3.93,3.96,3.93,3.92,3.9,4.04,4.07,4.11,4.08,4.16,4.09,3.84,3.65,3.62,3.6,3.59,3.48,3.44,3.35,2.97,2.85,2.71,2.64,2.4,2.22,2.15,2.08,1.99,1.61,1.52,1.43,1.15,.76,.69,.64,.63,.65,.74,.71,.68,.7,.67,.58,.6,.66,.67,.44,.36,.34,-.08,-.81,-.89,-1.07,-1.01,-1.02,-1.09,-1.07,-1,-.83,-.71,-.64,-.59,-.52],[2.92,2.82,2.64,2.54,2.45,2.41,2.43,2.44,2.44,2.55,2.69,3,3.32,3.59,3.85,4.07,4.29,4.51,4.7,4.87,5.02,5.13,5.21,5.3,5.37,5.47,5.6,5.81,6.14,6.45,6.5,6.49,6.5,6.5,6.58,6.68,6.87,6.92,6.96,7,6.96,6.92,6.99,6.99,6.83,6.57,6.35,6.38,6.59,6.76,6.88,6.9,6.76,6.3,6.16,5.96,5.42,4.4,4.07,3.98,3.97,3.98,3.96,3.95,4.06,4.11,4.1,4.06,3.95,3.79,3.61,3.5,3.44,3.4,3.48,3.4,3.33,3.21,2.92,2.78,2.64,2.52,2.37,2.22,2.12,2.07,1.96,1.65,1.55,1.48,1.38,.87,.66,.67,.63,.63,.73,.67,.62,.63,.63,.61,.65,.64,.58,.5,.38,.35,-.05,-.72,-.8,-.94,-.87,-.9,-.97,-.94,-.86,-.73,-.65,-.61,-.46,-.63],[2.88,2.8,2.69,2.6,2.54,2.48,2.51,2.5,2.5,2.68,2.73,3.17,3.72,4.05,4.26,4.44,4.63,4.85,5.07,5.29,5.49,5.66,5.78,5.9,5.99,6.08,6.18,6.31,6.51,6.59,6.57,6.57,6.57,6.6,6.67,6.8,7.08,7.05,7.02,7.05,7.07,7.04,7.05,7.06,6.95,6.69,6.52,6.65,6.87,7.1,7.2,7.18,7.03,6.5,6.28,6.06,5.43,4.42,4.11,4.03,4.02,4.04,4.01,3.97,4.05,4.12,4.15,4.1,4.03,3.92,3.76,3.63,3.53,3.44,3.37,3.28,3.21,3.11,2.96,2.83,2.69,2.56,2.42,2.3,2.18,2.08,1.99,1.73,1.66,1.6,1.48,.92,.67,.65,.65,.62,.61,.67,.6,.56,.5,.5,.48,.52,.5,.39,.36,.3,-.03,-.63,-.69,-.79,-.75,-.76,-.86,-.81,-.74,-.63,-.6,-.49,-.46,-.64],[2.95,2.87,2.75,2.64,2.6,2.55,2.56,2.55,2.56,2.76,2.79,3.21,3.87,4.21,4.36,4.5,4.7,4.94,5.21,5.49,5.78,6.02,6.22,6.39,6.51,6.58,6.63,6.69,6.72,6.72,6.72,6.76,6.75,6.76,6.8,6.92,7.14,7.11,7.08,7.16,7.11,7.05,7.04,7.1,7.05,6.8,6.73,6.93,7.15,7.29,7.24,7.22,7.01,6.53,6.32,6.07,5.4,4.39,4.13,4.03,4.06,4.07,4.04,4.01,4.11,4.18,4.19,4.16,4.11,3.99,3.84,3.69,3.56,3.47,3.35,3.25,3.13,2.98,2.81,2.69,2.64,2.55,2.43,2.33,2.25,2.18,2.08,1.95,1.76,1.68,1.63,1.19,.97,.91,.82,.75,.68,.6,.52,.46,.41,.37,.35,.3,.26,.21,.12,-.02,-.28,-.52,-.64,-.66,-.62,-.64,-.72,-.67,-.6,-.54,-.52,-.44,-.45,-.65],[2.95,2.88,2.8,2.7,2.67,2.6,2.64,2.63,2.63,2.84,2.87,3.22,3.88,4.25,4.39,4.54,4.78,5.05,5.29,5.56,5.83,6.07,6.26,6.42,6.56,6.62,6.67,6.71,6.76,6.8,6.85,6.93,6.98,6.99,6.98,7.05,7.27,7.2,7.14,7.18,7.08,7.05,7.04,7.12,7.11,6.93,6.98,7.19,7.32,7.3,7.22,7.22,6.95,6.48,6.34,6.08,5.31,4.39,4.19,4.1,4.12,4.13,4.1,4.12,4.2,4.27,4.35,4.34,4.43,4.56,4.44,4.02,3.66,3.51,3.36,3.12,3.08,2.87,2.68,2.62,2.56,2.52,2.43,2.35,2.26,2.18,2.18,1.94,1.78,1.71,1.95,1.74,1.55,1.23,1.05,.92,.78,.68,.82,.98,.74,.56,.47,.46,.45,.4,.21,-0,-.23,-.4,-.53,-.52,-.49,-.52,-.6,-.54,-.48,-.46,-.49,-.53,-.51,-.65],[2.97,2.92,2.85,2.75,2.73,2.64,2.69,2.7,2.7,2.8,2.88,3.23,3.79,4.18,4.4,4.62,4.9,5.2,5.45,5.68,5.92,6.11,6.27,6.42,6.54,6.6,6.66,6.74,6.79,6.83,6.88,7,7.07,7.1,7.1,7.15,7.39,7.31,7.22,7.14,7.06,7.04,7.02,7.11,7.14,7.1,7.22,7.34,7.37,7.29,7.23,7.22,6.9,6.5,6.37,6.07,5.26,4.41,4.23,4.18,4.17,4.17,4.15,4.17,4.24,4.33,4.4,4.41,4.49,4.81,4.68,4.2,3.77,3.63,3.46,3.14,2.87,2.58,2.54,2.55,2.51,2.49,2.43,2.38,2.3,2.21,2.1,1.91,1.83,1.78,1.99,1.83,1.55,1.21,1.03,.94,.89,1.05,1.26,1.25,1.07,.93,.78,.75,1.09,1.07,.71,.59,.18,-.23,-.36,-.39,-.36,-.38,-.49,-.44,-.37,-.41,-.46,-.53,-.6,-.64],[2.93,2.88,2.83,2.78,2.72,2.69,2.74,2.76,2.78,2.79,2.87,3.08,3.45,3.85,4.2,4.56,4.89,5.19,5.47,5.73,5.95,6.11,6.22,6.37,6.48,6.54,6.6,6.7,6.8,6.97,7.09,7.13,7.11,7.15,7.12,7.2,7.41,7.31,7.25,7.13,7.07,7.03,7.01,7.03,7.09,7.16,7.33,7.43,7.37,7.32,7.18,7.23,6.89,6.55,6.35,6.06,5.25,4.42,4.28,4.16,4.2,4.21,4.19,4.22,4.28,4.32,4.38,4.43,4.45,4.68,4.78,4.32,3.89,3.74,3.56,3.23,2.91,2.61,2.55,2.54,2.51,2.48,2.43,2.39,2.36,2.28,2.16,1.89,1.75,1.69,1.75,1.63,1.43,1.21,1.09,1,1.17,1.26,1.29,1.31,1.34,1.22,1.08,.99,1.33,1.19,.76,.68,.31,-.09,-.22,-.26,-.23,-.26,-.36,-.28,-.23,-.29,-.39,-.48,-.59,-.65],[2.9,2.87,2.86,2.83,2.76,2.73,2.78,2.81,2.81,2.8,2.88,3.08,3.5,3.91,4.28,4.64,4.95,5.22,5.53,5.79,5.98,6.14,6.22,6.3,6.4,6.47,6.52,6.6,6.8,7.03,7.12,7.18,7.12,7.19,7.17,7.25,7.4,7.29,7.2,7.12,7.07,7.02,6.99,6.96,6.95,6.94,7.05,7.22,7.13,6.99,6.78,6.93,6.77,6.46,6.26,5.97,5.23,4.47,4.33,4.21,4.25,4.27,4.24,4.29,4.36,4.42,4.48,4.52,4.54,4.78,4.65,4.4,4.01,3.86,3.66,3.38,3.05,2.59,2.55,2.52,2.5,2.5,2.47,2.44,2.42,2.37,2.27,1.96,1.81,1.67,1.56,1.47,1.39,1.34,1.32,1.35,1.35,1.33,1.26,1.31,1.38,1.4,1.35,1.25,1.43,1.2,.8,.71,.39,.05,-.12,-.13,-.11,-.14,-.23,-.11,-.09,-.16,-.16,-.16,-.48,-.64],[2.93,2.9,2.89,2.86,2.81,2.77,2.82,2.85,2.84,2.82,2.92,3.16,3.89,4.51,5.01,5.27,5.49,5.63,5.78,5.98,6.03,6.13,6.24,6.29,6.39,6.47,6.56,6.63,6.77,6.96,7.12,7.14,7.1,7.17,7.16,7.24,7.28,7.21,7.13,7.02,7,7,6.97,6.94,6.89,6.86,6.84,6.75,6.61,6.45,6.27,6.06,5.85,5.64,5.37,5.12,4.74,4.44,4.3,4.25,4.29,4.31,4.29,4.35,4.44,4.48,4.5,4.51,4.48,4.51,4.39,4.19,4.08,3.96,3.79,3.63,3.32,2.6,2.54,2.52,2.53,2.65,2.62,2.56,2.53,2.49,2.4,2.11,1.88,1.77,1.71,1.64,1.56,1.51,1.48,1.46,1.41,1.38,1.31,1.32,1.38,1.37,1.4,1.39,1.31,1.26,.87,.82,.48,.19,-.01,-0,.01,-.02,-.1,.01,.05,.06,.02,-.03,-.22,-.34],[2.98,2.94,2.92,2.9,2.87,2.8,2.83,2.88,2.88,2.85,2.97,3.1,3.9,4.66,5.26,5.45,5.54,5.75,6.31,6.28,6.19,6.2,6.24,6.36,6.43,6.5,6.57,6.66,6.77,6.88,6.97,7.02,7.07,7.1,7.14,7.27,7.35,7.23,7.17,6.96,6.95,6.97,6.97,6.93,6.91,6.87,6.82,6.73,6.62,6.49,6.33,6.12,5.89,5.62,5.39,5.11,4.77,4.47,4.32,4.28,4.35,4.36,4.32,4.41,4.52,4.57,4.6,4.63,4.66,4.63,4.43,4.25,4.13,4,3.88,3.76,3.66,3.07,2.72,2.73,2.87,3.03,3.03,2.92,2.82,2.71,2.54,2.29,1.94,1.82,1.77,1.73,1.65,1.58,1.49,1.46,1.41,1.35,1.33,1.3,1.31,1.3,1.31,1.31,1.3,1.28,1.22,1.15,.6,.32,.18,.13,.14,.1,.03,.11,.17,.25,.25,.22,.2,.16],[2.98,2.96,2.96,2.95,2.92,2.85,2.85,2.91,2.9,2.88,2.98,3.09,3.77,4.54,5.05,5.29,5.59,5.82,6.07,6.23,6.18,6.18,6.23,6.38,6.45,6.5,6.56,6.59,6.64,6.78,6.9,6.99,7.08,7.13,7.18,7.27,7.21,7.16,7.06,6.95,6.94,6.98,6.96,6.95,6.99,6.88,6.82,6.75,6.74,6.92,6.87,6.83,6.62,6.34,6.11,5.85,5.31,4.61,4.43,4.35,4.39,4.4,4.36,4.49,4.58,4.68,4.77,4.99,4.98,5.09,4.97,4.81,4.69,4.53,4.47,4.39,4.3,4.15,3.94,3.83,3.76,3.62,3.49,3.3,3.14,2.95,2.79,2.61,2.29,2.14,2.06,1.99,1.89,1.81,1.75,1.71,1.66,1.6,1.56,1.51,1.47,1.44,1.43,1.43,1.43,1.32,1.27,1.16,.54,.46,.26,.23,.26,.21,.15,.22,.29,.41,.42,.38,.34,.3],[3.05,3.08,3.14,3.2,3.01,2.95,2.9,2.93,2.94,2.92,3.01,3.11,3.55,4.19,4.85,5.29,5.61,5.84,5.99,6.15,6.15,6.16,6.22,6.32,6.4,6.52,6.62,6.57,6.59,6.75,6.88,7.01,7.09,7.1,7.14,7.24,7.13,6.95,6.91,6.88,6.89,6.94,6.97,6.91,6.91,6.9,6.84,6.77,6.76,7.08,7.34,7.21,6.85,6.53,6.37,6.21,5.48,4.64,4.49,4.4,4.45,4.47,4.43,4.55,4.66,4.74,4.81,4.89,5.08,5.23,5.21,4.98,4.76,4.66,4.62,4.54,4.41,4.3,4.19,4.07,4.08,3.89,3.74,3.51,3.3,3.13,2.87,2.71,2.56,2.43,2.32,2.26,2.14,2.06,2.13,2.16,2.07,1.89,1.88,1.85,1.84,1.85,1.85,1.82,1.77,1.64,1.51,1.34,.73,.55,.34,.35,.35,.31,.26,.34,.47,.7,.71,.64,.59,.51],[3.54,3.51,3.54,3.49,3.1,3.04,2.93,2.96,2.99,2.98,3.01,3.14,3.39,4.14,4.87,5.31,5.6,5.81,5.97,6.15,6.17,6.2,6.17,6.25,6.34,6.5,6.53,6.55,6.58,6.75,6.87,6.98,7.06,7.07,7.15,7.21,7.11,6.89,6.86,6.83,6.82,6.87,6.89,6.9,6.95,6.94,6.86,6.78,6.77,7.09,7.27,7.18,6.76,6.49,6.39,6.18,5.42,4.65,4.53,4.51,4.52,4.52,4.48,4.61,4.73,4.77,4.85,4.95,5.07,5.18,5.16,4.95,4.76,4.71,4.71,4.55,4.45,4.35,4.26,4.11,4.15,4.05,3.91,3.63,3.39,3.25,2.96,2.71,2.61,2.5,2.43,2.33,2.23,2.22,2.31,2.31,2.24,1.96,1.93,1.96,1.93,1.9,1.93,1.9,1.87,1.76,1.67,1.49,.83,.64,.42,.45,.46,.42,.39,.46,.68,.94,.99,.97,1,.91],[3.75,3.63,3.59,3.57,3.22,3.08,2.99,2.99,3.02,3.03,3.03,3.17,3.27,3.91,4.61,5.14,5.46,5.71,5.92,6.1,6.13,6.17,6.1,6.13,6.19,6.28,6.38,6.48,6.6,6.71,6.82,6.92,7,7.07,7.14,7.22,7.09,6.89,6.84,6.79,6.79,6.84,6.9,6.88,6.97,6.95,6.87,6.79,6.78,7.03,7.08,7.1,6.72,6.45,6.4,6.19,5.39,4.7,4.61,4.56,4.56,4.57,4.53,4.66,4.77,4.8,4.99,5.13,5.05,5.11,5.1,4.91,4.78,4.75,4.73,4.56,4.53,4.45,4.25,4.15,4.08,4.04,3.91,3.65,3.44,3.27,2.98,2.74,2.65,2.56,2.47,2.41,2.38,2.35,2.41,2.42,2.37,2.18,2.12,2.13,2.06,1.92,1.91,1.97,2,1.91,1.76,1.6,.92,.72,.52,.55,.56,.52,.5,.57,.78,1.01,1.06,1.06,1.09,1.15],[3.92,3.68,3.62,3.56,3.33,3.1,3.06,3.02,3.05,3.07,3.07,3.14,3.23,3.53,4.11,4.63,5.04,5.34,5.58,5.76,5.85,5.88,5.93,6.05,6.1,6.15,6.25,6.37,6.5,6.64,6.75,6.86,6.94,7.03,7.13,7.23,7.07,6.93,6.87,6.78,6.76,6.79,6.83,6.83,6.89,6.92,6.88,6.8,6.78,6.87,6.89,7,6.67,6.44,6.41,6.19,5.38,4.81,4.71,4.57,4.62,4.62,4.58,4.75,4.79,4.83,4.89,4.95,4.98,5.02,5.03,4.89,4.81,4.79,4.73,4.68,4.65,4.49,4.29,4.15,4.03,3.98,3.92,3.89,3.76,3.38,2.98,2.77,2.7,2.62,2.56,2.51,2.48,2.43,2.41,2.4,2.46,2.37,2.31,2.29,2.15,1.99,1.93,2.03,2.09,1.92,1.8,1.62,.97,.8,.69,.66,.67,.61,.62,.67,.86,1.02,1.05,1.08,1.14,1.19],[4.11,3.68,3.61,3.61,3.52,3.19,3.12,3.05,3.08,3.1,3.11,3.12,3.26,3.37,3.73,4.12,4.48,4.78,5.05,5.29,5.42,5.5,5.66,5.82,5.91,5.97,6.03,6.15,6.23,6.32,6.43,6.58,6.74,6.88,7.01,7.15,7.04,6.79,6.75,6.71,6.71,6.72,6.75,6.76,6.75,6.77,6.78,6.77,6.68,6.66,6.67,6.69,6.6,6.45,6.39,6.15,5.36,4.83,4.75,4.64,4.68,4.68,4.63,4.73,4.82,4.89,4.94,4.94,4.93,4.94,4.95,4.88,4.83,4.82,4.72,4.73,4.62,4.45,4.3,4.17,4.07,4.01,3.94,3.91,3.87,3.45,3.01,2.81,2.75,2.7,2.66,2.61,2.57,2.54,2.53,2.62,2.65,2.55,2.5,2.4,2.24,2.07,1.96,2.05,2.14,1.95,1.87,1.68,1.03,.89,.8,.76,.76,.71,.71,.78,.9,1,1.03,1.07,1.19,1.28],[4.21,3.7,3.65,3.69,3.63,3.33,3.18,3.12,3.1,3.13,3.15,3.16,3.22,3.37,3.53,3.87,4.2,4.46,4.71,4.98,5.19,5.39,5.75,5.82,5.9,5.95,6.08,6.13,6.16,6.18,6.3,6.53,6.59,6.67,6.81,6.97,6.91,6.63,6.58,6.6,6.63,6.61,6.56,6.54,6.54,6.52,6.5,6.5,6.48,6.47,6.47,6.46,6.44,6.4,6.34,6.11,5.35,4.82,4.73,4.68,4.73,4.73,4.68,4.74,4.82,4.88,4.9,4.91,4.91,4.89,4.86,4.81,4.76,4.72,4.67,4.63,4.56,4.44,4.32,4.2,4.1,4.03,3.97,3.95,3.77,3.44,3.04,2.88,2.82,2.78,2.73,2.69,2.63,2.61,2.59,2.61,2.68,2.71,2.64,2.48,2.32,2.16,2.01,2.05,2.09,1.99,1.9,1.7,1.06,.97,.89,.85,.85,.79,.84,.88,1.04,1.12,1.13,1.13,1.2,1.35],[4.09,3.93,3.72,3.73,3.69,3.51,3.25,3.22,3.14,3.17,3.2,3.22,3.22,3.41,3.61,3.69,3.93,4.21,4.54,4.85,5.13,5.3,5.78,5.84,5.87,6.01,6.16,6.12,6.1,6.13,6.28,6.47,6.47,6.58,6.89,6.92,6.78,6.55,6.52,6.56,6.71,6.69,6.54,6.18,6.12,6.44,6.42,6.42,6.41,6.38,6.38,6.36,6.34,6.31,6.16,5.83,5.22,4.89,4.81,4.74,4.78,4.78,4.75,4.83,4.88,4.98,5.01,5,4.99,4.96,4.96,4.94,4.92,4.88,4.79,4.73,4.66,4.53,4.4,4.26,4.15,4.06,4,3.98,3.81,3.49,3.1,2.93,2.9,2.86,2.82,2.76,2.7,2.68,2.64,2.61,2.63,2.64,2.71,2.55,2.38,2.22,2.05,1.88,1.88,1.84,1.73,1.54,1.09,1.02,.9,.94,.94,.87,.94,.98,1.12,1.18,1.17,1.13,1.17,1.24],[4.08,3.93,3.71,3.72,3.7,3.62,3.4,3.27,3.2,3.19,3.23,3.26,3.27,3.31,3.6,3.6,3.7,3.98,4.31,4.68,5,5.22,5.71,5.89,5.92,6.06,6.24,6.12,6.05,6.07,6.16,6.31,6.38,6.75,6.95,6.82,6.65,6.47,6.48,6.5,6.71,6.56,6.09,5.65,5.67,6.36,6.43,6.42,6.4,6.38,6.34,6.32,6.27,6.2,6,5.63,5.17,4.97,4.88,4.8,4.85,4.84,4.8,4.88,4.95,5.04,5.07,5.07,5.09,5.12,5.15,5.12,5.12,5.1,5.04,5.02,4.99,4.9,4.8,4.69,4.56,4.4,4.2,4.03,3.86,3.6,3.27,2.97,2.95,2.93,2.89,2.83,2.8,2.75,2.72,2.69,2.69,2.69,2.75,2.64,2.46,2.28,2.08,1.86,1.73,1.6,1.46,1.28,1.1,1.03,.99,1.02,1.03,.95,.98,1.07,1.14,1.17,1.18,1.15,1.2,1.16],[4.1,3.9,3.67,3.67,3.65,3.62,3.52,3.32,3.22,3.21,3.25,3.29,3.33,3.34,3.38,3.55,3.58,3.72,3.99,4.34,4.7,5.04,5.65,5.96,5.95,5.93,6.19,6.09,5.89,5.85,5.76,6.06,6.3,6.48,6.6,6.66,6.56,6.39,6.42,6.39,6.69,6.32,5.56,5.12,5.26,6.23,6.45,6.44,6.44,6.44,6.4,6.33,6.29,6.17,5.96,5.62,5.18,4.99,4.91,4.87,4.91,4.88,4.86,4.95,5,5.09,5.12,5.15,5.17,5.22,5.27,5.23,5.21,5.2,5.19,5.22,5.22,5.08,5,4.96,4.83,4.65,4.43,4.17,3.91,3.68,3.35,2.98,2.99,2.98,2.95,2.89,2.86,2.82,2.8,2.76,2.71,2.73,2.84,2.79,2.62,2.41,2.1,1.87,1.77,1.64,1.5,1.34,1.18,1.1,1.08,1.11,1.1,1.03,1.04,1.15,1.17,1.18,1.17,1.16,1.12,1.05],[3.9,3.81,3.61,3.63,3.63,3.62,3.53,3.4,3.32,3.28,3.27,3.31,3.35,3.39,3.39,3.42,3.57,3.64,3.71,3.94,4.31,4.71,5.17,5.51,5.64,5.66,5.86,5.9,5.92,5.77,5.38,5.91,6.34,6.42,6.48,6.52,6.44,6.37,6.36,6.3,6.69,6.06,4.89,4.6,4.9,6.04,6.46,6.46,6.45,6.48,6.45,6.32,6.25,6.12,5.91,5.65,5.26,5.1,4.96,4.93,4.97,4.94,4.9,5.01,5.06,5.12,5.17,5.2,5.26,5.36,5.4,5.33,5.31,5.29,5.26,5.27,5.29,5.2,5.1,5.06,4.98,4.8,4.58,4.26,3.97,3.72,3.43,3.06,3.04,3.07,3.06,2.97,2.91,2.86,2.83,2.79,2.74,2.75,2.86,2.92,2.78,2.66,2.22,1.91,1.79,1.68,1.55,1.41,1.26,1.19,1.16,1.19,1.18,1.1,1.18,1.24,1.3,1.33,1.3,1.24,1.15,1.04],[3.69,3.64,3.57,3.67,3.72,3.67,3.6,3.6,3.52,3.39,3.34,3.32,3.37,3.41,3.43,3.44,3.47,3.58,3.72,3.77,3.89,4.09,4.38,4.75,5.1,5.22,5.39,5.45,5.51,5.37,4.94,5.55,5.9,5.99,6.11,6.11,5.94,5.98,6,6.04,6.2,5.74,4.54,4.44,4.85,5.84,6.34,6.38,6.34,6.34,6.32,6.21,6.1,5.97,5.78,5.6,5.28,5.18,5,5,5.01,4.99,4.95,5.07,5.11,5.15,5.19,5.23,5.37,5.5,5.53,5.42,5.4,5.37,5.32,5.31,5.33,5.24,5.23,5.19,5.12,4.95,4.69,4.36,4.04,3.8,3.54,3.41,3.47,3.51,3.49,3.1,2.99,2.94,2.89,2.85,2.82,2.77,2.73,2.68,2.63,2.56,2.42,2.22,2.14,2.03,1.88,1.67,1.36,1.28,1.24,1.27,1.26,1.16,1.26,1.32,1.4,1.47,1.46,1.34,1.18,1.02],[3.54,3.62,3.78,3.83,3.81,3.8,3.95,4.09,3.93,3.57,3.42,3.4,3.38,3.44,3.46,3.5,3.5,3.52,3.58,3.75,3.91,3.9,3.92,3.99,4.14,4.26,4.4,4.48,4.55,4.56,4.49,4.85,5.03,5.17,5.29,5.22,5.23,5.29,5.34,5.45,5.52,5.28,4.56,4.51,4.87,5.66,6.04,6.07,6.07,6.03,5.95,5.87,5.79,5.74,5.68,5.55,5.27,5.12,5.01,5.05,5.08,5.04,5.01,5.13,5.21,5.26,5.29,5.3,5.46,5.63,5.66,5.52,5.48,5.44,5.39,5.35,5.32,5.28,5.35,5.38,5.45,5.13,4.79,4.43,4.08,3.85,3.64,3.53,3.54,3.45,3.37,3.23,3.12,3.06,3.02,2.98,2.95,2.89,2.82,2.75,2.68,2.63,2.61,2.56,2.49,2.37,2.17,1.84,1.42,1.35,1.32,1.34,1.32,1.24,1.32,1.39,1.46,1.56,1.61,1.6,1.55,1.47],[3.77,3.89,3.88,3.91,4.02,4.17,4.27,4.29,4.22,3.98,3.55,3.46,3.45,3.43,3.48,3.52,3.54,3.57,3.59,3.62,3.68,3.76,3.84,3.93,3.99,4.03,4.08,4.13,4.17,4.19,4.23,4.34,4.41,4.49,4.56,4.52,4.55,4.58,4.63,4.68,4.74,4.73,4.59,4.6,4.83,5.18,5.29,5.31,5.36,5.37,5.38,5.39,5.42,5.41,5.38,5.3,5.15,5.05,5.05,5.1,5.12,5.08,5.04,5.16,5.26,5.31,5.32,5.34,5.43,5.67,5.74,5.6,5.54,5.51,5.47,5.38,5.28,5.28,5.36,5.39,5.46,5.14,4.84,4.47,4.15,3.89,3.68,3.52,3.42,3.38,3.33,3.25,3.18,3.15,3.14,3.1,3.08,3.13,3.06,2.91,2.92,2.93,2.85,2.74,2.64,2.49,2.23,1.88,1.49,1.41,1.39,1.42,1.39,1.29,1.37,1.46,1.53,1.61,1.69,1.75,1.81,1.84],[3.94,3.93,3.99,4.19,4.3,4.33,4.37,4.38,4.34,4.25,4.06,3.67,3.51,3.5,3.48,3.51,3.55,3.6,3.64,3.66,3.68,3.71,3.73,3.78,3.83,3.88,3.93,4,4.05,4.07,4.09,4.22,4.28,4.34,4.41,4.43,4.45,4.47,4.52,4.56,4.6,4.59,4.57,4.61,4.69,4.78,4.84,4.89,4.94,4.97,4.99,5.02,5.07,5.13,5.16,5.19,5.08,5.05,5.11,5.15,5.17,5.12,5.05,5.17,5.27,5.3,5.3,5.31,5.34,5.37,5.38,5.37,5.38,5.34,5.35,5.32,5.29,5.29,5.35,5.39,5.38,5.14,4.86,4.53,4.23,3.99,3.74,3.58,3.47,3.42,3.38,3.31,3.27,3.26,3.23,3.2,3.22,3.33,3.28,3.12,3.13,3.12,2.93,2.77,2.58,2.33,2.06,1.74,1.54,1.41,1.46,1.48,1.46,1.34,1.45,1.52,1.57,1.64,1.71,1.79,1.85,1.92],[3.99,4.07,4.3,4.46,4.51,4.44,4.41,4.43,4.41,4.42,4.39,4.21,3.8,3.58,3.59,3.57,3.56,3.61,3.66,3.69,3.71,3.76,3.79,3.82,3.86,3.89,3.93,3.97,4.01,4.05,4.07,4.12,4.15,4.19,4.23,4.26,4.29,4.33,4.37,4.42,4.47,4.5,4.53,4.56,4.62,4.66,4.7,4.75,4.81,4.85,4.89,4.94,4.99,5.03,5.08,5.07,5.07,5.12,5.15,5.2,5.2,5.14,5.13,5.27,5.38,5.41,5.4,5.37,5.36,5.35,5.34,5.32,5.34,5.32,5.33,5.33,5.3,5.27,5.24,5.22,5.21,5.07,4.83,4.56,4.33,4.08,3.87,3.73,3.6,3.55,3.49,3.46,3.43,3.39,3.36,3.33,3.36,3.4,3.4,3.31,3.34,3.24,3.02,2.91,2.73,2.49,2.18,1.8,1.58,1.47,1.52,1.54,1.51,1.41,1.52,1.59,1.65,1.7,1.76,1.81,1.87,1.94],[4.12,4.34,4.49,4.6,4.65,4.56,4.49,4.47,4.5,4.52,4.54,4.54,4.36,3.99,3.71,3.67,3.67,3.64,3.66,3.7,3.72,3.77,3.81,3.85,3.88,3.93,3.96,3.99,4.04,4.07,4.11,4.15,4.2,4.23,4.27,4.32,4.36,4.4,4.44,4.48,4.51,4.54,4.56,4.58,4.63,4.65,4.68,4.73,4.77,4.81,4.84,4.88,4.93,5,5.04,5.08,5.14,5.17,5.19,5.24,5.22,5.16,5.23,5.35,5.48,5.57,5.56,5.54,5.49,5.43,5.42,5.4,5.37,5.37,5.36,5.31,5.27,5.22,5.16,5.13,5.09,5,4.78,4.55,4.37,4.24,4.01,3.89,3.74,3.67,3.65,3.63,3.6,3.57,3.55,3.51,3.39,3.39,3.37,3.39,3.4,3.31,3.28,3.25,3.2,3.13,2.77,2.01,1.66,1.57,1.58,1.6,1.56,1.49,1.63,1.69,1.8,1.85,1.89,1.87,2.09,2.07],[4.33,4.51,4.6,4.75,4.73,4.71,4.59,4.53,4.54,4.57,4.62,4.63,4.58,4.48,4.27,3.95,3.76,3.73,3.74,3.74,3.74,3.77,3.81,3.85,3.88,3.92,3.97,4,4.04,4.09,4.13,4.16,4.2,4.24,4.29,4.33,4.38,4.42,4.46,4.49,4.52,4.54,4.57,4.6,4.64,4.68,4.72,4.76,4.81,4.86,4.9,4.94,4.99,5.04,5.08,5.12,5.19,5.22,5.24,5.26,5.25,5.2,5.29,5.4,5.52,5.58,5.58,5.59,5.56,5.53,5.51,5.47,5.42,5.4,5.35,5.3,5.28,5.21,5.13,5.09,5.04,4.93,4.71,4.51,4.38,4.28,4.14,4.03,3.86,3.78,3.75,3.73,3.74,3.71,3.68,3.62,3.4,3.38,3.74,3.77,3.58,3.47,3.41,3.31,3.33,3.25,2.89,2.05,1.7,1.61,1.64,1.65,1.62,1.55,1.69,1.75,1.87,1.92,1.97,1.96,2.25,2.25],[4.44,4.53,4.63,4.69,4.75,4.81,4.7,4.56,4.57,4.62,4.67,4.65,4.64,4.61,4.58,4.49,4.31,4.05,3.85,3.83,3.85,3.86,3.82,3.84,3.9,3.95,4,4.04,4.07,4.1,4.14,4.16,4.19,4.23,4.27,4.31,4.33,4.36,4.41,4.43,4.45,4.47,4.54,4.59,4.64,4.69,4.72,4.76,4.82,4.87,4.92,4.96,5.01,5.05,5.1,5.13,5.2,5.25,5.26,5.28,5.27,5.22,5.31,5.41,5.52,5.58,5.61,5.62,5.61,5.6,5.57,5.52,5.48,5.45,5.4,5.33,5.26,5.19,5.12,5.08,5,4.91,4.73,4.54,4.42,4.32,4.32,4.18,3.95,3.86,3.8,3.77,3.79,3.79,3.78,3.67,3.43,3.43,4.03,3.95,3.8,3.64,3.44,3.34,3.32,3.24,2.92,2.04,1.77,1.66,1.7,1.71,1.67,1.61,1.74,1.81,1.92,2,2.02,2.05,2.44,2.44],[4.45,4.54,4.61,4.76,4.91,5.04,4.84,4.57,4.58,4.63,4.66,4.66,4.66,4.65,4.64,4.62,4.59,4.55,4.41,4.23,4.07,3.98,3.92,3.94,3.99,4.05,4.11,4.17,4.2,4.22,4.26,4.27,4.27,4.25,4.32,4.37,4.39,4.41,4.44,4.45,4.46,4.52,4.58,4.61,4.65,4.69,4.71,4.78,4.82,4.89,4.93,4.96,4.99,5.03,5.06,5.12,5.19,5.23,5.26,5.29,5.27,5.22,5.31,5.4,5.53,5.6,5.64,5.66,5.66,5.65,5.62,5.56,5.5,5.45,5.4,5.33,5.28,5.2,5.13,5.08,5,4.89,4.76,4.58,4.46,4.35,4.26,4.16,3.99,3.93,3.88,3.82,3.82,3.82,3.82,3.77,3.7,3.61,3.82,3.75,3.68,3.61,3.54,3.41,3.33,3.26,2.9,2.03,1.82,1.71,1.75,1.75,1.71,1.68,1.79,1.87,1.97,2.03,2.06,2.12,2.54,2.59],[4.68,4.6,4.56,4.72,4.89,5.02,5.02,4.61,4.58,4.62,4.66,4.68,4.67,4.66,4.66,4.66,4.65,4.66,4.64,4.61,4.53,4.35,3.99,4.11,4.35,4.35,4.33,4.33,4.33,4.34,4.35,4.37,4.39,4.36,4.41,4.45,4.46,4.47,4.48,4.49,4.51,4.56,4.63,4.7,4.74,4.77,4.77,4.93,5.02,5.19,5.16,5.15,5.2,5.25,5.31,5.15,5.15,5.19,5.24,5.27,5.26,5.2,5.3,5.38,5.54,5.64,5.68,5.69,5.68,5.68,5.64,5.6,5.55,5.48,5.41,5.36,5.29,5.22,5.15,5.15,5.04,4.89,4.76,4.59,4.51,4.39,4.31,4.25,4.03,4,3.94,3.9,3.9,3.9,3.89,3.85,3.82,3.79,3.84,3.81,3.75,3.68,3.61,3.55,3.27,3.18,2.72,1.95,1.86,1.75,1.79,1.8,1.76,1.73,1.86,1.94,2.02,2.05,2.08,2.13,2.56,2.49]],houses:[[112.57,207.13,15.01,18.01,1],[240.15,178.61,12.01,18.01,0],[276.17,300.19,15.01,15.01,2],[108.07,237.15,21.01,10.51,2],[285.18,190.62,10.51,21.01,1],[268.67,169.61,19.51,10.51,2],[171.11,295.68,18.01,10.51,1],[237.15,115.57,12.01,15.01,0],[282.18,220.64,12.01,13.51,3],[180.11,174.11,15.01,10.51,0],[177.11,219.14,15.01,10.51,2],[279.17,237.15,15.01,10.51,3],[222.14,283.68,16.51,9.01,2],[193.62,117.07,10.51,13.51,4],[237.15,85.55,12.01,12.01,1],[106.57,121.58,10.51,13.51,1],[177.11,247.65,13.51,10.51,0],[276.17,255.16,18.01,7.5,4],[327.2,195.12,12.01,10.51,2],[130.58,306.19,16.51,7.5,2],[166.6,307.69,13.51,9.01,3],[282.18,124.58,9.01,12.01,2],[330.21,208.63,9.01,13.51,3],[174.11,277.67,9.01,12.01,2],[295.68,123.08,9.01,12.01,3],[223.64,295.68,9.01,12.01,4],[267.17,124.58,10.51,10.51,3],[282.18,270.17,12.01,9.01,1],[222.14,312.19,10.51,10.51,0],[168.1,117.07,9.01,12.01,4],[124.58,171.11,12.01,9.01,3],[166.6,226.64,9.01,12.01,3],[123.08,292.68,12.01,9.01,0],[253.66,123.08,10.51,10.51,0],[280.67,283.68,12.01,9.01,4],[141.09,157.6,10.51,9.01,3],[183.11,159.1,10.51,9.01,0],[151.59,118.57,9.01,10.51,1],[123.08,120.07,9.01,10.51,4],[223.64,265.67,9.01,10.51,2],[226.64,222.14,9.01,9.01,0],[181.61,204.13,10.51,9.01,4],[184.61,187.62,7.5,10.51,0],[330.21,225.14,7.5,10.51,0],[181.61,118.57,7.5,10.51,2],[225.14,250.66,9.01,9.01,0],[118.57,258.16,7.5,12.01,1],[226.64,237.15,7.5,10.51,4],[246.15,235.65,7.5,10.51,1],[264.16,204.13,6,12.01,3],[247.65,210.13,12.01,4.5,4],[262.66,280.67,7.5,7.5,0],[156.1,283.68,7.5,7.5,0],[250.66,265.67,6,7.5,4],[243.15,297.18,7.5,6,2],[267.17,265.67,7.5,6,2],[258.16,112.57,7.5,6,4],[186.12,105.07,6,7.5,3],[147.09,177.11,6,6,1],[267.17,114.07,6,6,3],[141.09,286.68,6,6,2],[240.15,256.66,6,6,0]],trees:[[168.85,264.91,5,1],[155.35,303.94,5,2],[183.86,266.42,5,0],[266.42,197.37,5,1],[171.86,174.86,5,1],[167.35,251.41,5,1],[141.84,189.87,5,0],[143.34,128.33,5,2],[201.88,93.81,5,1],[302.44,194.37,5,0],[147.84,255.91,5,1],[192.87,284.43,5,0],[150.84,296.43,5,1],[141.84,110.32,5,2],[144.84,234.9,5,0],[302.44,203.38,5,0],[201.88,86.3,5,0],[125.33,309.94,5,1],[234.9,180.86,5,0],[180.86,95.31,5,0],[116.32,192.87,5,1],[119.32,116.32,5,1],[174.86,167.35,5,0],[264.91,243.9,5,0],[153.85,234.9,5,0],[246.9,279.92,5,0],[231.89,87.8,5,2],[84.8,230.39,5,0],[138.84,227.39,5,2],[173.36,209.38,5,2],[156.85,315.95,5,0],[123.83,137.34,5,2],[107.32,147.84,5,1],[165.85,102.81,5,1],[231.89,128.33,5,2],[266.42,186.87,5,2],[302.44,186.87,5,2],[170.36,86.3,5,0],[84.8,239.4,5,0],[218.39,293.43,5,0],[234.9,189.87,5,0],[198.87,191.37,5,2],[219.89,275.42,5,0],[246.9,272.42,5,2],[149.34,222.89,5,2],[143.34,99.81,5,0],[299.44,245.4,5,2],[258.91,230.39,5,0],[176.36,243.9,5,0],[204.88,110.32,5,2],[197.37,242.4,5,1],[161.35,243.9,5,0],[150.84,111.82,5,1],[158.35,102.81,5,1],[261.91,218.39,5,2],[146.34,212.38,5,0],[215.38,342.96,5,0],[171.86,200.37,5,2],[296.43,164.35,5,2],[305.44,164.35,5,2],[86.3,276.92,5,2],[258.91,194.37,5,0],[174.86,191.37,5,2],[260.41,173.36,5,2],[116.32,293.43,4,0],[258.91,294.93,4,2],[230.39,101.31,4,2],[252.91,102.81,4,1],[269.42,102.81,4,1],[180.86,104.31,4,0],[296.43,300.94,4,1],[263.41,140.34,4,0],[242.4,138.84,4,1],[98.31,152.34,4,1],[135.83,159.85,4,2],[329.45,174.86,4,1],[140.34,173.36,4,2],[120.83,185.37,4,0],[150.84,188.37,4,1],[279.92,188.37,4,1],[159.85,255.91,4,1],[198.87,207.88,4,0],[110.32,210.88,4,1],[324.95,209.38,4,2],[237.9,219.89,4,1],[198.87,221.39,4,0],[131.33,227.39,4,2],[257.41,327.95,4,1],[108.82,230.39,4,0],[248.4,321.95,4,2],[138.84,239.4,4,0],[255.91,321.95,4,2],[272.42,240.9,4,2],[162.85,237.9,4,1],[297.94,293.43,4,0],[150.84,318.95,4,1],[186.87,290.43,4,2],[267.92,234.9,4,0],[162.85,231.89,4,2],[239.4,228.89,4,1],[158.35,228.89,4,1],[138.84,317.45,4,2],[258.91,287.43,4,1],[120.83,287.43,4,1],[279.92,222.89,4,2],[221.39,248.4,4,0],[323.45,219.89,4,1],[191.37,296.43,4,1],[213.88,336.96,4,1],[260.41,336.96,4,1],[246.9,336.96,4,1],[138.84,215.38,4,1],[146.34,249.91,4,2],[243.9,213.88,4,2],[219.89,213.88,4,2],[248.4,249.91,4,2],[171.86,93.81,4,1],[149.34,93.81,4,1],[188.37,93.81,4,1],[299.44,210.88,4,1],[227.39,95.31,4,0],[264.91,251.41,4,1],[273.92,203.38,4,0],[192.87,252.91,4,0],[123.83,198.87,4,0],[131.33,198.87,4,0],[138.84,198.87,4,0],[206.38,101.31,4,2],[237.9,344.46,4,2],[245.4,101.31,4,2],[179.36,198.87,4,0],[192.87,344.46,4,2],[191.37,102.81,4,1],[273.92,195.87,4,2],[186.87,279.92,4,0],[258.91,314.45,4,1],[81.8,195.87,4,2],[129.83,192.87,4,1],[92.31,192.87,4,1],[162.85,299.44,4,2],[252.91,299.44,4,2],[287.43,188.37,4,1],[128.33,108.82,4,0],[174.86,258.91,4,2],[275.42,108.82,4,0],[254.41,110.32,4,2],[117.82,300.94,4,1],[182.36,260.41,4,1],[155.35,182.36,4,2],[165.85,179.36,4,1],[165.85,114.82,4,2],[297.94,116.32,4,1],[182.36,311.44,4,0],[146.34,122.33,4,0],[162.85,273.92,4,1],[137.34,123.83,4,2],[225.89,125.33,4,1],[146.34,263.41,4,2],[140.34,263.41,4,2],[197.37,168.85,4,2],[126.83,164.35,4,2],[98.31,162.85,4,0],[197.37,162.85,4,0],[177.86,161.35,4,1],[150.84,132.83,4,2],[224.39,132.83,4,2],[129.83,158.35,4,0],[108.82,138.84,4,1],[203.38,137.34,4,2],[191.37,267.92,4,2],[251.41,293.43,3,0],[138.84,303.94,3,2],[126.83,303.94,3,2],[92.31,144.84,3,0],[254.41,140.34,3,0],[131.33,267.92,3,2],[162.85,267.92,3,2],[177.86,269.42,3,1],[144.84,135.83,3,0],[218.39,269.42,3,1],[153.85,161.35,3,1],[204.88,131.33,3,0],[239.4,302.44,3,0],[152.34,167.35,3,0],[138.84,167.35,3,0],[162.85,263.41,3,2],[119.32,309.94,3,1],[248.4,171.86,3,0],[266.42,123.83,3,2],[165.85,173.36,3,2],[89.31,171.86,3,0],[155.35,174.86,3,1],[306.94,174.86,3,1],[198.87,176.36,3,0],[261.91,180.86,3,0],[297.94,258.91,3,2],[249.91,258.91,3,2],[150.84,312.94,3,2],[92.31,186.87,3,2],[264.91,110.32,3,2],[170.36,110.32,3,2],[135.83,189.87,3,0],[158.35,189.87,3,0],[228.89,278.42,3,1],[234.9,299.44,3,2],[144.84,299.44,3,2],[168.85,194.37,3,0],[137.34,104.31,3,0],[216.88,314.45,3,1],[153.85,197.37,3,1],[156.85,281.42,3,2],[137.34,252.91,3,0],[78.8,203.38,3,0],[110.32,204.88,3,2],[161.35,96.81,3,2],[107.32,251.41,3,1],[242.4,251.41,3,1],[149.34,284.43,3,0],[254.41,284.43,3,0],[153.85,210.88,3,1],[155.35,251.41,3,1],[176.36,216.88,3,0],[177.86,89.31,3,1],[78.8,225.89,3,0],[219.89,287.43,3,1],[243.9,287.43,3,1],[222.89,330.96,3,2],[227.39,81.8,3,0],[237.9,245.4,3,2],[170.36,245.4,3,2],[297.94,233.4,3,1],[107.32,237.9,3,1],[296.43,239.4,3,0],[149.34,242.4,3,1],[305.44,132.83,2,2],[249.91,132.83,2,2],[131.33,134.33,2,1],[98.31,134.33,2,1],[102.81,134.33,2,1],[209.38,81.8,2,0],[194.37,81.8,2,0],[176.36,84.8,2,1],[198.87,344.46,2,2],[209.38,342.96,2,0],[222.89,86.3,2,0],[207.88,86.3,2,0],[221.39,336.96,2,1],[252.91,336.96,2,1],[236.4,336.96,2,1],[149.34,336.96,2,1],[255.91,333.96,2,0],[243.9,332.46,2,1],[158.35,89.31,2,1],[182.36,89.31,2,1],[273.92,330.96,2,2],[264.91,327.95,2,1],[269.42,326.45,2,2],[194.37,320.45,2,0],[164.35,90.81,2,0],[261.91,323.45,2,1],[198.87,323.45,2,1],[221.39,90.81,2,0],[207.88,90.81,2,0],[287.43,321.95,2,2],[213.88,321.95,2,2],[218.39,321.95,2,2],[279.92,320.45,2,0],[264.91,318.95,2,1],[198.87,317.45,2,2],[288.93,317.45,2,2],[180.86,317.45,2,2],[131.33,317.45,2,2],[126.83,317.45,2,2],[186.87,315.95,2,0],[155.35,92.31,2,2],[162.85,314.45,2,1],[195.87,92.31,2,2],[236.4,312.94,2,2],[267.92,311.44,2,0],[230.39,311.44,2,0],[210.88,311.44,2,0],[155.35,309.94,2,1],[162.85,309.94,2,1],[255.91,309.94,2,1],[296.43,308.44,2,2],[149.34,308.44,2,2],[218.39,306.94,2,0],[171.86,306.94,2,0],[267.92,306.94,2,0],[258.91,306.94,2,0],[213.88,305.44,2,1],[233.4,93.81,2,1],[134.33,305.44,2,1],[143.34,305.44,2,1],[189.87,305.44,2,1],[161.35,305.44,2,1],[254.41,305.44,2,1],[252.91,93.81,2,1],[165.85,303.94,2,2],[149.34,303.94,2,2],[219.89,302.44,2,0],[267.92,302.44,2,0],[258.91,302.44,2,0],[192.87,302.44,2,0],[134.33,300.94,2,1],[213.88,300.94,2,1],[110.32,300.94,2,1],[272.42,300.94,2,1],[165.85,95.31,2,0],[207.88,95.31,2,0],[200.37,299.44,2,2],[221.39,95.31,2,0],[276.92,297.94,2,0],[239.4,297.94,2,0],[156.85,296.43,2,1],[108.82,296.43,2,1],[230.39,296.43,2,1],[291.93,296.43,2,1],[264.91,294.93,2,2],[132.83,294.93,2,2],[236.4,294.93,2,2],[144.84,294.93,2,2],[137.34,293.43,2,0],[177.86,291.93,2,1],[156.85,291.93,2,1],[243.9,291.93,2,1],[194.37,290.43,2,2],[110.32,290.43,2,2],[147.84,290.43,2,2],[152.34,98.31,2,1],[239.4,288.93,2,0],[270.92,288.93,2,0],[126.83,287.43,2,1],[215.38,287.43,2,1],[299.44,287.43,2,1],[155.35,287.43,2,1],[113.32,285.93,2,2],[183.86,285.93,2,2],[212.38,284.43,2,0],[240.9,282.93,2,1],[198.87,99.81,2,0],[173.36,99.81,2,0],[162.85,282.93,2,1],[216.88,282.93,2,1],[221.39,282.93,2,1],[198.87,281.42,2,2],[275.42,99.81,2,0],[221.39,99.81,2,0],[237.9,279.92,2,0],[290.43,279.92,2,0],[294.93,279.92,2,0],[279.92,279.92,2,0],[252.91,279.92,2,0],[324.95,278.42,2,1],[299.44,278.42,2,1],[92.31,278.42,2,1],[176.36,278.42,2,1],[192.87,278.42,2,1],[182.36,276.92,2,2],[170.36,276.92,2,2],[240.9,276.92,2,2],[303.94,275.42,2,0],[107.32,275.42,2,0],[179.36,273.92,2,1],[117.82,273.92,2,1],[122.33,273.92,2,1],[102.81,273.92,2,1],[185.37,273.92,2,1],[239.4,272.42,2,2],[170.36,272.42,2,2],[326.45,272.42,2,2],[149.34,102.81,2,1],[296.43,270.92,2,0],[125.33,270.92,2,0],[279.92,102.81,2,1],[158.35,267.92,2,2],[239.4,267.92,2,2],[234.9,267.92,2,2],[266.42,266.42,2,0],[87.8,266.42,2,0],[171.86,104.31,2,0],[81.8,264.91,2,1],[132.83,104.31,2,0],[248.4,263.41,2,2],[158.35,261.91,2,0],[189.87,261.91,2,0],[266.42,261.91,2,0],[128.33,260.41,2,1],[134.33,260.41,2,1],[302.44,258.91,2,2],[216.88,258.91,2,2],[131.33,257.41,2,0],[332.46,255.91,2,1],[318.95,255.91,2,1],[258.91,105.82,2,2],[197.37,105.82,2,2],[141.84,255.91,2,1],[219.89,255.91,2,1],[198.87,255.91,2,1],[153.85,255.91,2,1],[269.42,255.91,2,1],[326.45,255.91,2,1],[288.93,254.41,2,2],[260.41,254.41,2,2],[213.88,254.41,2,2],[237.9,254.41,2,2],[87.8,254.41,2,2],[272.42,252.91,2,0],[276.92,252.91,2,0],[173.36,252.91,2,0],[77.3,252.91,2,0],[216.88,251.41,2,1],[230.39,107.32,2,1],[237.9,107.32,2,1],[248.4,107.32,2,1],[111.82,251.41,2,1],[101.31,251.41,2,1],[200.37,249.91,2,2],[161.35,249.91,2,2],[195.87,248.4,2,0],[233.4,248.4,2,0],[213.88,248.4,2,0],[75.8,248.4,2,0],[120.83,248.4,2,0],[87.8,248.4,2,0],[134.33,248.4,2,0],[125.33,248.4,2,0],[242.4,246.9,2,1],[164.35,108.82,2,0],[192.87,108.82,2,0],[153.85,246.9,2,1],[140.34,246.9,2,1],[156.85,108.82,2,0],[101.31,246.9,2,1],[182.36,246.9,2,1],[203.38,246.9,2,1],[84.8,245.4,2,2],[143.34,243.9,2,0],[134.33,243.9,2,0],[203.38,242.4,2,1],[182.36,242.4,2,1],[258.91,242.4,2,1],[153.85,240.9,2,2],[135.83,110.32,2,2],[300.94,239.4,2,0],[254.41,239.4,2,0],[281.42,110.32,2,2],[327.95,239.4,2,0],[101.31,239.4,2,0],[203.38,237.9,2,1],[176.36,237.9,2,1],[278.42,237.9,2,1],[263.41,237.9,2,1],[332.46,236.4,2,2],[111.82,236.4,2,2],[198.87,236.4,2,2],[302.44,234.9,2,0],[338.46,234.9,2,0],[101.31,234.9,2,0],[179.36,234.9,2,0],[138.84,233.4,2,1],[122.33,233.4,2,1],[246.9,111.82,2,1],[227.39,111.82,2,1],[233.4,111.82,2,1],[270.92,111.82,2,1],[264.91,230.39,2,0],[302.44,230.39,2,0],[102.81,230.39,2,0],[249.91,228.89,2,1],[150.84,228.89,2,1],[114.82,228.89,2,1],[200.37,228.89,2,1],[192.87,228.89,2,1],[267.92,227.39,2,2],[192.87,113.32,2,0],[165.85,227.39,2,2],[252.91,225.89,2,0],[102.81,225.89,2,0],[171.86,225.89,2,0],[192.87,224.39,2,1],[257.41,224.39,2,1],[263.41,224.39,2,1],[83.3,224.39,2,1],[269.42,222.89,2,2],[246.9,222.89,2,2],[302.44,221.39,2,0],[297.94,221.39,2,0],[126.83,114.82,2,2],[135.83,221.39,2,0],[143.34,221.39,2,0],[128.33,221.39,2,0],[80.3,221.39,2,0],[159.85,114.82,2,2],[135.83,114.82,2,2],[272.42,219.89,2,1],[221.39,114.82,2,2],[75.8,221.39,2,0],[231.89,219.89,2,1],[215.38,219.89,2,1],[197.37,114.82,2,2],[249.91,114.82,2,2],[87.8,218.39,2,2],[267.92,218.39,2,2],[246.9,218.39,2,2],[132.83,218.39,2,2],[72.8,218.39,2,2],[255.91,216.88,2,0],[180.86,216.88,2,0],[185.37,216.88,2,0],[128.33,215.38,2,1],[197.37,215.38,2,1],[170.36,215.38,2,1],[201.88,116.32,2,1],[186.87,116.32,2,1],[140.34,116.32,2,1],[144.84,116.32,2,1],[291.93,213.88,2,2],[236.4,213.88,2,2],[104.31,213.88,2,2],[207.88,116.32,2,1],[260.41,212.38,2,0],[305.44,212.38,2,0],[179.36,212.38,2,0],[131.33,212.38,2,0],[338.46,209.38,2,2],[167.35,209.38,2,2],[192.87,209.38,2,2],[179.36,207.88,2,0],[249.91,207.88,2,0],[149.34,117.82,2,0],[177.86,117.82,2,0],[114.82,206.38,2,1],[296.43,206.38,2,1],[260.41,206.38,2,1],[156.85,203.38,2,0],[264.91,203.38,2,0],[296.43,201.88,2,1],[221.39,200.37,2,2],[257.41,200.37,2,2],[113.32,119.32,2,2],[90.81,200.37,2,2],[110.32,200.37,2,2],[114.82,200.37,2,2],[149.34,198.87,2,0],[245.4,198.87,2,0],[125.33,119.32,2,2],[246.9,119.32,2,2],[95.31,198.87,2,0],[158.35,197.37,2,1],[296.43,197.37,2,1],[144.84,197.37,2,1],[321.95,195.87,2,2],[110.32,195.87,2,2],[306.94,194.37,2,0],[326.45,194.37,2,0],[330.96,194.37,2,0],[147.84,194.37,2,0],[165.85,120.83,2,1],[122.33,192.87,2,1],[206.38,120.83,2,1],[249.91,191.37,2,2],[216.88,191.37,2,2],[228.89,191.37,2,2],[308.44,189.87,2,0],[78.8,191.37,2,2],[257.41,188.37,2,1],[87.8,189.87,2,0],[126.83,188.37,2,1],[182.36,188.37,2,1],[272.42,186.87,2,2],[188.37,186.87,2,2],[116.32,122.33,2,0],[114.82,186.87,2,2],[162.85,186.87,2,2],[131.33,186.87,2,2],[216.88,186.87,2,2],[224.39,185.37,2,0],[260.41,185.37,2,0],[296.43,185.37,2,0],[270.92,122.33,2,0],[95.31,183.86,2,1],[86.3,183.86,2,1],[126.83,183.86,2,1],[140.34,183.86,2,1],[144.84,183.86,2,1],[134.33,183.86,2,1],[174.86,182.36,2,2],[228.89,182.36,2,2],[114.82,182.36,2,2],[308.44,182.36,2,2],[266.42,180.86,2,0],[332.46,179.36,2,0],[326.45,179.36,2,0],[302.44,180.86,2,0],[89.31,180.86,2,0],[119.32,179.36,2,1],[177.86,179.36,2,1],[240.9,179.36,2,1],[245.4,177.86,2,2],[84.8,179.36,2,1],[228.89,177.86,2,2],[234.9,174.86,2,1],[89.31,176.36,2,0],[260.41,123.83,2,2],[177.86,174.86,2,1],[239.4,174.86,2,1],[254.41,173.36,2,2],[288.93,173.36,2,2],[323.45,173.36,2,2],[192.87,171.86,2,0],[182.36,171.86,2,0],[230.39,171.86,2,0],[188.37,171.86,2,0],[278.42,170.36,2,1],[158.35,170.36,2,1],[146.34,170.36,2,1],[266.42,170.36,2,1],[234.9,170.36,2,1],[306.94,170.36,2,1],[206.38,125.33,2,1],[165.85,168.85,2,2],[324.95,168.85,2,2],[284.43,168.85,2,2],[278.42,125.33,2,1],[320.45,168.85,2,2],[207.88,167.35,2,0],[161.35,167.35,2,0],[203.38,167.35,2,0],[180.86,167.35,2,0],[156.85,165.85,2,1],[320.45,164.35,2,2],[134.33,165.85,2,1],[120.83,164.35,2,2],[117.82,126.83,2,0],[159.85,162.85,2,0],[177.86,126.83,2,0],[87.8,161.35,2,1],[105.82,159.85,2,1],[171.86,161.35,2,1],[92.31,159.85,2,2],[201.88,159.85,2,2],[101.31,158.35,2,0],[182.36,158.35,2,0],[141.84,156.85,2,1],[146.34,156.85,2,1],[134.33,128.33,2,2],[111.82,152.34,2,2],[104.31,155.35,2,2],[125.33,155.35,2,2],[180.86,152.34,2,1],[113.32,147.84,2,1],[99.81,146.34,2,2],[224.39,138.84,2,1],[114.82,143.34,2,1],[119.32,143.34,2,1],[281.42,143.34,2,1],[96.81,143.34,2,1],[269.42,141.84,2,2],[249.91,141.84,2,2],[207.88,140.34,2,2],[104.31,141.84,2,2],[275.42,140.34,2,0],[120.83,131.33,2,0],[233.4,140.34,2,0],[291.93,140.34,2,0],[285.93,140.34,2,0],[182.36,131.33,2,0],[308.44,138.84,2,1],[299.44,138.84,2,1],[281.42,138.84,2,1],[116.32,138.84,2,1],[225.89,138.84,2,1],[129.83,138.84,2,1],[248.4,137.34,2,2],[258.91,135.83,2,0],[291.93,135.83,2,0],[159.85,135.83,2,0],[140.34,135.83,2,0],[176.36,132.83,2,2],[237.9,132.83,2,2],[233.4,134.33,2,1]],roads:[{name:"ROAD B",pts:[[302.25,402.25],[302.43,398.48],[311.45,233],[313.98,185.47]]},{name:"ROAD C",pts:[[313.98,185.47],[320.82,185.8],[355.7,187.4],[402.25,189.15]]},{name:"ROAD B",pts:[[313.98,185.47],[315.5,153.5]]},{name:"ROAD B",pts:[[315.5,153.5],[316.27,137.6],[317.45,103.5],[319.07,45.75],[319.27,38.38]]},{name:"ROAD A",pts:[[201.15,402.25],[202.12,377.55],[204.5,332],[204.57,330.62]]},{name:"ROAD A",pts:[[204.57,330.62],[205.55,312.62],[207.07,283.62],[210.18,220.6],[212.47,176.55],[213.65,149.6],[213.7,148.28]]},{name:"ROAD D",pts:[[204.57,330.62],[194.45,330.07],[140.95,327.18],[134.8,326.48],[127.55,325.05],[121.95,323.48],[117.6,321.05],[113.65,318.25],[110.05,314.82],[106.72,311.05],[104.38,307.65],[102.65,303.9],[101.3,299.65],[99.5,290.23],[98.08,280.45],[97,267.43],[96.35,254.18],[96.22,238.5],[97.05,225.22],[98.45,212.55],[100.45,200.47],[101.78,192.18],[103.72,182.7],[105.85,174.4],[107.95,168.47],[110.4,164.15],[112.65,160.53],[115.62,156.95],[117.88,154.65],[120.88,152.2],[125.17,149.25],[129.72,147.22],[135.03,145.55],[140.9,144.65],[149.6,144.55],[172.2,145.85],[186.95,146.62],[201.25,147.68],[213.7,148.28]]},{name:"ROAD D",pts:[[213.7,148.28],[282.6,151.78],[306.62,153.05],[315.5,153.5]]},{name:"ROAD A",pts:[[213.7,148.28],[214.43,129.2],[216.43,90.17],[216.9,77.7],[217.4,69.12],[218.22,47.73]]}],start:[192.68,211.54],base:303.81,source:"USGS 3D Elevation Program (3DEP) standard 1 m bare-earth DEM / house heights assumed (1 storey, 4 m walls)"};var jd=new URLSearchParams(location.search),$d=jd.get("touch"),cg=!!(window.matchMedia&&matchMedia("(any-pointer: coarse)").matches),lg=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,Fe={supported:$d==="1"?!0:$d==="0"?!1:cg&&lg,mx:0,my:0,run:!1,aim:!1,fireHeld:!1,_lookX:0,_lookY:0,_reload:!1,_fireEdge:!1,_lastTouch:0,_vis:null,takeLook(){let i={x:this._lookX,y:this._lookY};return this._lookX=this._lookY=0,i},takeReload(){let i=this._reload;return this._reload=!1,i},takeFire(){let i=this._fireEdge;return this._fireEdge=!1,i},recentTouch(){return performance.now()-this._lastTouch<900},reset(){this.mx=this.my=0,this.run=!1,this.aim=!1,this.fireHeld=!1,this._lookX=this._lookY=0,this._ui&&this._ui.sync()},setVisible(i){if(this._vis===i)return;document.documentElement.classList.toggle("playing",i),window.dispatchEvent(new Event("resize"));let e=document.getElementById("touch");e&&e.classList.toggle("hidden",!i||!this.supported),i||(this.mx=this.my=0,this.run=!1,this.fireHeld=!1,this._ui&&this._ui.clearAll())}},Jd=jd.get("safe");if(Jd){let[i,e,t,n]=Jd.split(",").map(r=>parseFloat(r)||0),s=document.documentElement.style;s.setProperty("--sal",i+"px"),s.setProperty("--sat",e+"px"),s.setProperty("--sab",t+"px"),s.setProperty("--sar",n+"px")}if(Fe.supported){document.documentElement.classList.add("touch");let i=R=>document.getElementById(R),e=R=>{R.cancelable&&R.preventDefault()};for(let R of["gesturestart","gesturechange","gestureend"])document.addEventListener(R,e,{passive:!1});document.addEventListener("touchmove",e,{passive:!1}),document.addEventListener("touchstart",R=>{Fe._lastTouch=performance.now(),R.touches.length>1&&R.cancelable&&R.preventDefault()},{passive:!1}),document.addEventListener("touchend",R=>{Fe._lastTouch=performance.now(),R.cancelable&&R.target&&R.target.closest&&!R.target.closest("button")&&R.preventDefault()},{passive:!1}),document.addEventListener("dblclick",e,{passive:!1}),document.addEventListener("selectstart",e),document.addEventListener("contextmenu",e),document.addEventListener("visibilitychange",()=>{document.hidden&&window.__A1&&window.__A1.pause&&window.__A1.pause()});let t=()=>{let R=innerHeight>innerWidth&&Math.min(innerWidth,innerHeight)<600;document.documentElement.classList.toggle("rotate",R),R&&window.__A1&&window.__A1.pause&&window.__A1.pause()};addEventListener("resize",t),addEventListener("orientationchange",t),t();for(let R of["startBtn"]){let N=i(R);N&&N.addEventListener("click",()=>{try{let z=document.documentElement,W=z.requestFullscreen||z.webkitRequestFullscreen;if(W&&!document.fullscreenElement){let F=W.call(z);F&&F.catch&&F.catch(()=>{})}}catch{}})}let n=i("game"),s=i("stick"),r=i("stickKnob"),o=i("stickBase"),a=i("moveZone"),c=i("lookZone"),l=null,h=null,u=null,d={x:0,y:0},f=56,p=R=>{let N=n.getBoundingClientRect();return{x:R.clientX-N.left,y:R.clientY-N.top}},_=()=>{let R=o.getBoundingClientRect(),N=n.getBoundingClientRect();return{x:R.left-N.left+R.width/2,y:R.top-N.top+R.height/2}},g=null,m=R=>{s.style.setProperty("--sx",R.x+"px"),s.style.setProperty("--sy",R.y+"px"),s.classList.add("free")},v=R=>{let N=p(R),z=N.x-d.x,W=N.y-d.y,F=Math.hypot(z,W),K=F>f?f/F:1;z*=K,W*=K,r.style.transform="translate("+z+"px,"+W+"px)";let V=Math.min(1,Math.hypot(z,W)/f),ne=.12,$=V<ne?0:(V-ne)/(1-ne),ee=Math.atan2(W,z);Fe.mx=Math.cos(ee)*$,Fe.my=Math.sin(ee)*$,Fe.run=V>.86,s.classList.toggle("run",Fe.run)},S=()=>{l=null,Fe.mx=Fe.my=0,Fe.run=!1,r.style.transform="translate(0,0)",s.classList.remove("free","run"),s.style.removeProperty("--sx"),s.style.removeProperty("--sy")};a.addEventListener("pointerdown",R=>{if(!(R.pointerType==="mouse"||l!==null)){l=R.pointerId;try{a.setPointerCapture(R.pointerId)}catch{}d=p(R),m(d),v(R),R.preventDefault()}}),a.addEventListener("pointermove",R=>{R.pointerId===l&&(v(R),R.preventDefault())});for(let R of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(R,N=>{N.pointerId===l&&S()});let x=i("touch"),A=(R,N)=>["bAim","bShoot","bReload"].some(z=>{let W=i(z).getBoundingClientRect(),F=W.left+W.width/2,K=W.top+W.height/2;return Math.hypot(R-F,N-K)<=W.width/2+8});Fe.onButton=A,x.addEventListener("pointerdown",R=>{if(R.pointerType==="mouse"||h!==null||R.target&&R.target.closest&&R.target.closest(".tbtn"))return;let N=n.getBoundingClientRect();if(!(R.clientX-N.left<N.width/2)&&!A(R.clientX,R.clientY)){h=R.pointerId,u={x:R.clientX,y:R.clientY};try{x.setPointerCapture(R.pointerId)}catch{}R.preventDefault()}}),x.addEventListener("pointermove",R=>{R.pointerId===h&&(Fe._lookX+=R.clientX-u.x,Fe._lookY+=R.clientY-u.y,u={x:R.clientX,y:R.clientY},R.preventDefault())});for(let R of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(R,N=>{N.pointerId===h&&(h=null,u=null)});let w=i("bAim"),b=i("bShoot"),P=i("bReload"),E=(R,N,z)=>{let W=null;R.addEventListener("pointerdown",F=>{if(!(F.pointerType==="mouse"||W!==null)){W=F.pointerId;try{R.setPointerCapture(F.pointerId)}catch{}R.classList.add("down"),N(F),F.preventDefault(),F.stopPropagation()}});for(let F of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(F,K=>{K.pointerId===W&&(W=null,R.classList.remove("down"),z&&z(K))});return()=>{W=null,R.classList.remove("down")}},y=[];y.push(E(w,()=>{Fe.aim=!Fe.aim,I.sync()})),y.push(E(b,()=>{Fe.fireHeld=!0,Fe._fireEdge=!0},()=>{Fe.fireHeld=!1})),y.push(E(P,()=>{Fe._reload=!0}));let I={sync(){w.classList.toggle("on",Fe.aim),w.setAttribute("aria-pressed",Fe.aim?"true":"false"),w.textContent=Fe.aim?"AIM ON":"AIM"},clearAll(){S(),h=null,y.forEach(R=>R())}};Fe._ui=I,I.sync()}var Y=D,zr=(i,e,t)=>Math.max(e,Math.min(t,i)),{CX:Oe,CZ:Pe,step:zi,x0:wh,z0:Rh,nx:ui,nz:Br,grid:ir}=It,kr=85,Aa={litSnow:"#E9EEF2",shadowSnow:"#B7C3CF",fog:"#C9D3DC",warm:"#F2B35E",bandana:"#C8582A"};function Hi(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Tn(i,e){let t=i/zi-wh,n=e/zi-Rh;t=zr(t,0,ui-1.001),n=zr(n,0,Br-1.001);let s=t|0,r=n|0,o=t-s,a=n-r;return ir[r][s]*(1-o)*(1-a)+ir[r][s+1]*o*(1-a)+ir[r+1][s]*(1-o)*a+ir[r+1][s+1]*o*a}var Hr=(i,e)=>Tn(i+Oe,e+Pe);function Bi(i,e,t){return i+(e-i)*t}function hg(i){let e=[[3.7,.03],[4.2,.46],[4.85,.82],[5.55,.4],[6.45,.04]];if(i<=e[0][0]||i>=e[e.length-1][0])return 0;for(let t=0;t<e.length-1;t++){let[n,s]=e[t],[r,o]=e[t+1];if(i>=n&&i<=r)return Bi(s,o,(i-n)/(r-n))}return 0}function ug(i){return i<3.42||i>5.2?0:i<3.58?.04:i<3.78?.09:.08}var Ch=[];function wa(i,e){let t=Ph(i,e),n=Math.hypot(i-t.x,e-t.z);return Tn(i,e)+Math.max(ug(n),hg(n))}function nf(i,e){let t=Math.abs(i),n=Math.abs(e),s=1.48,r=2.7,o=3.15,a=4.35;if(t>=o||n>=a)return 0;let c=t<=s?1:(o-t)/(o-s),l=n<=r?1:(a-n)/(a-r),h=Math.min(c,l);return h*h*(3-2*h)}function dg(i,e){let t=0;for(let n of Ch){let s=i-n.x,r=e-n.z,o=s*n.c+r*n.s,a=-s*n.s+r*n.c,c=nf(o,a);if(c<=0)continue;let l=wa(i,e);t=Math.max(t,(n.y-l)*c)}return t}function sf(i,e){return wa(i,e)+dg(i,e)}var Vr=(i,e)=>sf(i+Oe,e+Pe),ki=[];for(let i of It.roads)i.name==="ROAD A"&&ki.push(...i.pts);ki.sort((i,e)=>i[1]-e[1]);function Ra(i){for(let e=0;e<ki.length-1;e++){let t=ki[e],n=ki[e+1];if(t[1]<=i&&i<=n[1]){let s=(i-t[1])/Math.max(1e-6,n[1]-t[1]);return t[0]+(n[0]-t[0])*s}}return 210}function Ih(i,e){let t=1e9;for(let n of It.roads){let s=n.pts;for(let r=0;r<s.length-1;r++){let o=s[r][0],a=s[r][1],c=s[r+1][0],l=s[r+1][1],h=c-o,u=l-a,d=h*h+u*u||1,f=zr(((i-o)*h+(e-a)*u)/d,0,1),p=o+h*f-i,_=a+u*f-e;t=Math.min(t,p*p+_*_)}}return Math.sqrt(t)}function Ph(i,e){let t=1e9,n={x:i,z:e,dx:1,dz:0};for(let s of It.roads){let r=s.pts;for(let o=0;o<r.length-1;o++){let a=r[o][0],c=r[o][1],l=r[o+1][0],h=r[o+1][1],u=l-a,d=h-c,f=u*u+d*d||1,p=zr(((i-a)*u+(e-c)*d)/f,0,1),_=a+u*p,g=c+d*p,m=(_-i)*(_-i)+(g-e)*(g-e);if(m<t){t=m;let v=Math.hypot(u,d)||1;n={x:_,z:g,dx:u/v,dz:d/v}}}}return n}function fg(i,e){return Math.min(i,e)<8.2?4.7:5.7}function pg(i,e){return Math.min(i,e)/2*.62}var An=It.houses.map(i=>{let[e,t,n,s]=i,r=[Tn(e,t),Tn(e+n,t),Tn(e,t+s),Tn(e+n,t+s)],o=Math.min(...r),a=Math.max(...r),c=fg(n,s),l=pg(n,s);return{h:i,minX:e-Oe,maxX:e+n-Oe,minZ:t-Pe,maxZ:t+s-Pe,minY:o-.4,maxY:a+c+l+.8,gmin:o,gmax:a,wallH:c,rh:l}}),Gr=[],hs=[],Ca=(i,e,t)=>new Y(i-Oe,t,e-Pe),Me=i=>new Se(i),fn=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let r=0;r<3;r++)this.c.push(s.r,s.g,s.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}mesh(e){let t=new bt;return t.setAttribute("position",new ut(this.p,3)),t.setAttribute("color",new ut(this.c,3)),t.computeVertexNormals(),t.computeBoundingSphere(),new xt(t,e)}},sr=class{constructor(){this.p=[],this.u=[],this.c=[]}tri(e,t,n,s,r,o,a){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z),this.u.push(s[0],s[1],r[0],r[1],o[0],o[1]);for(let c=0;c<3;c++)this.c.push(a.r,a.g,a.b)}quad(e,t,n,s,r,o,a,c,l){this.tri(e,t,n,r,o,a,l),this.tri(e,n,s,r,a,c,l)}mesh(e){let t=new bt;return t.setAttribute("position",new ut(this.p,3)),t.setAttribute("uv",new ut(this.u,2)),t.setAttribute("color",new ut(this.c,3)),t.computeVertexNormals(),t.computeBoundingSphere(),new xt(t,e)}};function Wr(i,e,t){let n=document.createElement("canvas");n.width=n.height=e,i(n.getContext("2d"),e);let s=new En(n);return s.wrapS=s.wrapT=Qn,s.colorSpace=pt,s.anisotropy=4,s.repeat.set(t||1,t||1),s}function mg(){return Wr((i,e)=>{i.fillStyle="#d4d0c8",i.fillRect(0,0,e,e);for(let n=0;n<e;n+=10){let s=188+n*13%22;i.fillStyle=`rgb(${s+8},${s+4},${s})`,i.fillRect(0,n,e,8),i.fillStyle="rgba(70,62,52,0.28)",i.fillRect(0,n+8,e,2),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(0,n,e,1)}let t=Hi(21);for(let n=0;n<80;n++)i.fillStyle=`rgba(90,78,64,${.04+t()*.08})`,i.fillRect(t()*e,t()*e,8+t()*30,2+t()*6);i.fillStyle="rgba(90,100,110,0.18)",i.fillRect(0,e*.82,e,e*.18)},256,1)}function gg(){return Wr((i,e)=>{i.fillStyle="#c8b8b0",i.fillRect(0,0,e,e);let t=28,n=12;for(let s=0,r=0;r<e;s++,r+=n){let o=s%2*(t/2);for(let a=-t;a<e;a+=t){let c=(s*17+a)%23;i.fillStyle=`rgb(${196+c},${168+c%10},${158+c%8})`,i.fillRect(a+o+1,r+1,t-2,n-2)}}i.fillStyle="rgba(40,30,26,0.2)",i.fillRect(0,e*.86,e,e*.14)},256,1)}function _g(){return Wr((i,e)=>{i.fillStyle="#8a8680",i.fillRect(0,0,e,e);let t=Hi(9);for(let n=0;n<e;n+=9)for(let s=n/9%2?8:0;s<e;s+=16){let r=110+t()*30;i.fillStyle=`rgb(${r},${r-4},${r-8})`,i.fillRect(s,n,15,8),i.fillStyle="rgba(40,38,36,0.28)",i.fillRect(s,n+7,15,1)}for(let n=0;n<70;n++)i.fillStyle="rgba(233,238,242,0.28)",i.fillRect(t()*e,t()*e,12,4)},256,1)}function xg(){return Wr((i,e)=>{i.fillStyle="#6a5340",i.fillRect(0,0,e,e);for(let t=0;t<e;t+=7)i.fillStyle=`rgba(${90+t%20},${68+t%12},48,0.55)`,i.fillRect(t,0,5,e);i.fillStyle="rgba(40,30,22,0.25)";for(let t=0;t<e;t+=18)i.fillRect(0,t,e,1)},128,1)}function yg(){return Wr((i,e)=>{i.fillStyle="#5c6168",i.fillRect(0,0,e,e);let t=Hi(4);for(let n=0;n<1400;n++){let s=70+t()*40;i.fillStyle=`rgba(${s},${s+2},${s+4},${.18+t()*.2})`,i.fillRect(t()*e,t()*e,1+t()*3,1+t()*3)}i.strokeStyle="rgba(40,42,46,0.55)",i.lineWidth=1.2;for(let n=0;n<18;n++){i.beginPath();let s=t()*e,r=t()*e;i.moveTo(s,r);for(let o=0;o<8;o++)s+=(t()-.5)*40,r+=(t()-.4)*28,i.lineTo(s,r);i.stroke()}i.fillStyle="rgba(210,218,226,0.16)";for(let n=0;n<220;n++)i.fillRect(t()*e,t()*e,2+t()*8,1+t()*3)},512,1)}function Fn(i,e,t,n,s,r,o,a,c=.35){let l=[[[e,t,o],[s,t,o],[s,r,o],[e,r,o]],[[s,t,n],[e,t,n],[e,r,n],[s,r,n]],[[e,t,n],[e,t,o],[e,r,o],[e,r,n]],[[s,t,o],[s,t,n],[s,r,n],[s,r,o]],[[e,r,o],[s,r,o],[s,r,n],[e,r,n]],[[e,t,n],[s,t,n],[s,t,o],[e,t,o]]];for(let h of l){let u=new Y(...h[0]),d=new Y(...h[1]),f=new Y(...h[2]),p=new Y(...h[3]),_=Math.hypot(d.x-u.x,d.z-u.z)*c,g=Math.abs(f.y-d.y)*c||Math.hypot(f.x-d.x,f.z-d.z)*c,m=Math.max(1,Math.round(Math.hypot(d.x-u.x,d.y-u.y,d.z-u.z)/.7)),v=Math.max(1,Math.round(Math.hypot(p.x-u.x,p.y-u.y,p.z-u.z)/.7));for(let S=0;S<m;S++)for(let x=0;x<v;x++){let A=S/m,w=(S+1)/m,b=x/v,P=(x+1)/v,E=(y,I)=>u.clone().lerp(d,y).lerp(p.clone().lerp(f,y),I);i.quad(E(A,b),E(w,b),E(w,P),E(A,P),[_*A,g*b],[_*w,g*b],[_*w,g*P],[_*A,g*P],a)}}}function yt(i,e,t,n,s,r,o,a){let c=(l,h,u,d)=>i.quad(new Y(...l),new Y(...h),new Y(...u),new Y(...d),a);c([e,t,o],[s,t,o],[s,r,o],[e,r,o]),c([s,t,n],[e,t,n],[e,r,n],[s,r,n]),c([e,t,n],[e,t,o],[e,r,o],[e,r,n]),c([s,t,o],[s,t,n],[s,r,n],[s,r,o]),c([e,r,o],[s,r,o],[s,r,n],[e,r,n]),c([e,t,n],[s,t,n],[s,t,o],[e,t,o])}function vg(){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d"),n=(ui-1)*zi,s=(Br-1)*zi,r=wh*zi,o=Rh*zi,a=f=>(f-r)/n*2048,c=f=>(f-o)/s*2048,l=2048/n;t.fillStyle="#E9EEF2",t.fillRect(0,0,2048,2048);let h=Hi(7);for(let f=0;f<1100;f++){let p=h()*2048,_=h()*2048,g=8+h()*48,m=t.createRadialGradient(p,_,0,p,_,g);m.addColorStop(0,"rgba(183,195,207,0.42)"),m.addColorStop(1,"rgba(183,195,207,0)"),t.fillStyle=m,t.fillRect(p-g,_-g,2*g,2*g)}for(let f=0;f<1e4;f++)t.fillStyle=h()<.5?"rgba(233,238,242,0.35)":"rgba(183,195,207,0.34)",t.fillRect(h()*2048,h()*2048,2,2);let u=(f,p,_)=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle=p,t.lineWidth=f*l,t.setLineDash(_||[]);for(let g of It.roads)t.beginPath(),g.pts.forEach((m,v)=>v?t.lineTo(a(m[0]),c(m[1])):t.moveTo(a(m[0]),c(m[1]))),t.stroke()};u(13.6,"#B7C3CF"),u(11.6,"#dce4ea"),u(9.4,"#c9d3dc"),u(7.6,"#b7c0c8"),u(5.8,"#8b949c");for(let f of[-2.15,-1.25,1.25,2.15]){t.lineWidth=(.55+(f>0?.08:0))*l,t.strokeStyle="rgba(62,69,77,0.82)";for(let p of It.roads)t.beginPath(),p.pts.forEach((_,g)=>{let m=p.pts[Math.min(g+1,p.pts.length-1)],v=p.pts[Math.max(g-1,0)],S=m[0]-v[0],x=m[1]-v[1],A=Math.hypot(S,x)||1,w=-x/A,b=S/A,P=Math.sin(g*.37+f)*.18,E=a(_[0]+w*(f+P)),y=c(_[1]+b*(f+P));g?t.lineTo(E,y):t.moveTo(E,y)}),t.stroke()}for(let f=0;f<420;f++){let p=It.roads[h()*It.roads.length|0],_=p.pts[h()*(p.pts.length-1)|0],g=a(_[0]+(h()-.5)*6.4),m=c(_[1]+(h()-.5)*6.4);t.fillStyle=h()<.45?"rgba(85,94,104,0.5)":"rgba(62,69,77,0.46)",t.beginPath(),t.ellipse(g,m,6+h()*18,3+h()*8,h()*3,0,6.28),t.fill()}for(let f=0;f<260;f++){let p=It.roads[h()*It.roads.length|0],_=p.pts[h()*(p.pts.length-1)|0];t.fillStyle="rgba(233,238,242,0.46)",t.beginPath(),t.ellipse(a(_[0]+(h()-.5)*5),c(_[1]+(h()-.5)*5),4+h()*14,2+h()*6,h()*2,0,6.28),t.fill()}for(let f=0;f<1800;f++)t.fillStyle="rgba(183,195,207,0.22)",t.fillRect(h()*2048,h()*2048,1+h()*3,1+h()*5);for(let f of An)t.fillStyle="rgba(150,165,182,0.32)",t.fillRect(a(f.minX+Oe)-6,c(f.minZ+Pe)-6,(f.maxX-f.minX)*l+12,(f.maxZ-f.minZ)*l+12);let d=new En(e);return d.flipY=!1,d.colorSpace=pt,d.anisotropy=8,d}function Mg(i){let e=[],t=[],n=[];for(let c=0;c<Br;c++)for(let l=0;l<ui;l++){let h=(wh+l)*zi,u=(Rh+c)*zi;e.push(h-Oe,ir[c][l],u-Pe),t.push(l/(ui-1),c/(Br-1))}for(let c=0;c<Br-1;c++)for(let l=0;l<ui-1;l++){let h=c*ui+l;n.push(h,h+ui,h+1,h+1,h+ui,h+ui+1)}let s=new bt;s.setAttribute("position",new ut(e,3)),s.setAttribute("uv",new ut(t,2)),s.setIndex(n),s.computeVertexNormals();let r=yg();r.repeat.set(18,18);let o=new xt(s,new Un({map:vg()}));o.receiveShadow=!0,i.add(o);let a=new xt(new oa(600,48).rotateX(-Math.PI/2),new Un({color:Aa.litSnow}));return a.position.y=Math.min(...ir.flat())-.6,i.add(a),r}var Qd=["#6D776E","#5F6E7A","#B9B3A4","#6D776E","#5F6E7A","#B9B3A4"],ef=["#6E322C","#6E322C","#6E322C"],P4=Me("#CFD6DC"),li=Me("#6b5340"),Sg=Me("#2A343E"),bg=Me("#7a6248"),on=Me("#E9EEF2"),cs=Me("#E9EEF2"),Ea=Me("#B7C3CF"),Oi=Me("#CFD6DC");function rf(i){let[e,t,n,s]=i.h,r=e+n/2,o=t+s/2,a=[{nx:0,nz:1,mx:r,mz:t+s,span:n,axis:"x"},{nx:0,nz:-1,mx:r,mz:t,span:n,axis:"x"},{nx:1,nz:0,mx:e+n,mz:o,span:s,axis:"z"},{nx:-1,nz:0,mx:e,mz:o,span:s,axis:"z"}],c=a[0],l=1e9;for(let h of a){let u=Ph(h.mx+h.nx*2,h.mz+h.nz*2),d=Math.hypot(u.x-h.mx,u.z-h.mz);d<l&&(l=d,c=h)}return c}function tf(i,e,t,n,s,r,o,a,c,l,h){let u=n,d=s,f=r,p=(m,v,S=.03)=>u.clone().addScaledVector(d,m).addScaledVector(f,v).add(new Y(n._nx*S,0,n._nz*S)),_=.13,g=Me("#8d969e");i.quad(p(-o/2-_,-_,.1),p(o/2+_,-_,.1),p(o/2+_,-.01,.1),p(-o/2-_,-.01,.1),Oi),i.quad(p(-o/2-_,a+.01,.1),p(o/2+_,a+.01,.1),p(o/2+_,a+_,.1),p(-o/2-_,a+_,.1),Oi),i.quad(p(-o/2-_,-.01,.1),p(-o/2-.01,-.01,.1),p(-o/2-.01,a+.01,.1),p(-o/2-_,a+.01,.1),Oi),i.quad(p(o/2+.01,-.01,.1),p(o/2+_,-.01,.1),p(o/2+_,a+.01,.1),p(o/2+.01,a+.01,.1),Oi),i.quad(p(-o/2-.14,-.24,.14),p(o/2+.14,-.24,.14),p(o/2+.14,-.05,.14),p(-o/2-.14,-.05,.14),Oi),i.quad(p(-o/2-.14,-.05,.14),p(o/2+.14,-.05,.14),p(o/2+.14,-.05,.04),p(-o/2-.14,-.05,.04),Oi),i.quad(p(-o/2,0,.02),p(-o/2,0,.08),p(-o/2,a,.08),p(-o/2,a,.02),g),i.quad(p(o/2,0,.08),p(o/2,0,.02),p(o/2,a,.02),p(o/2,a,.08),g),i.quad(p(-o/2,a,.08),p(o/2,a,.08),p(o/2,a,.02),p(-o/2,a,.02),g),i.quad(p(-o/2,0,.08),p(o/2,0,.08),p(o/2,0,.02),p(-o/2,0,.02),g),c?(t.quad(p(-o/2,0,.05),p(o/2,0,.05),p(o/2,a,.05),p(-o/2,a,.05),bg),t.quad(p(-o/2,a*.28,.07),p(o/2,a*.42,.07),p(o/2,a*.52,.07),p(-o/2,a*.38,.07),Me("#5a4634")),t.quad(p(-o/2,a*.62,.07),p(o/2,a*.74,.07),p(o/2,a*.84,.07),p(-o/2,a*.72,.07),Me("#5a4634"))):(e.quad(p(-o/2,0,.035),p(o/2,0,.035),p(o/2,a,.035),p(-o/2,a,.035),Sg),i.quad(p(-.03,.02,.055),p(.03,.02,.055),p(.03,a-.02,.055),p(-.03,a-.02,.055),Oi),i.quad(p(-o/2+.02,a/2-.03,.055),p(o/2-.02,a/2-.03,.055),p(o/2-.02,a/2+.03,.055),p(-o/2+.02,a/2+.03,.055),Oi),h&&l.push([p(-o/2+.05,.05,.04),p(o/2-.05,.05,.04),p(o/2-.05,a-.05,.04),p(-o/2+.05,a-.05,.04)]))}function Eg(i,e,t,n,s,r,o,a,c){let l=Hi(3);An.forEach((h,u)=>{let[d,f,p,_,g]=h.h,m=g%5===2,v=Me(m?ef[g%ef.length]:Qd[g%Qd.length]),S=m?e:i,x=h.gmin-.28,A=h.gmax+h.wallH,w=h.rh,b=.58,P=d-Oe,E=d+p-Oe,y=f-Pe,I=f+_-Pe;if(Fn(S,P,x,y,E,A,I,v,m?.55:.42),yt(s,P-.02,x,y-.02,E+.02,x+.42,I+.02,Me("#6a6258")),p>=_){let te=(y+I)/2;t.quad(new Y(P-b,A-.18,I+b),new Y(E+b,A-.18,I+b),new Y(E+b,A+w,te),new Y(P-b,A+w,te),[0,0],[p*.4,0],[p*.4,1.2],[0,1.2],on),t.quad(new Y(E+b,A-.18,y-b),new Y(P-b,A-.18,y-b),new Y(P-b,A+w,te),new Y(E+b,A+w,te),[0,0],[p*.4,0],[p*.4,1.2],[0,1.2],Ea),s.tri(new Y(P-b,A+.02,I+b),new Y(E+b,A+.02,I+b),new Y(E+b,A+w+.08,te),on),s.tri(new Y(P-b,A+.02,I+b),new Y(E+b,A+w+.08,te),new Y(P-b,A+w+.08,te),on),s.tri(new Y(E+b,A+.02,y-b),new Y(P-b,A+.02,y-b),new Y(P-b,A+w+.08,te),cs),s.tri(new Y(E+b,A+.02,y-b),new Y(P-b,A+w+.08,te),new Y(E+b,A+w+.08,te),cs),S.tri(new Y(P,A,I),new Y(P,A,y),new Y(P,A+w,te),[0,0],[_*.4,0],[_*.2,1],v),S.tri(new Y(E,A,y),new Y(E,A,I),new Y(E,A+w,te),[0,0],[_*.4,0],[_*.2,1],v),yt(s,P-b,A+w-.08,te-.12,E+b,A+w+.16,te+.12,cs)}else{let te=(P+E)/2;t.quad(new Y(P-b,A-.18,I+b),new Y(P-b,A-.18,y-b),new Y(te,A+w,y-b),new Y(te,A+w,I+b),[0,0],[_*.4,0],[_*.4,1.2],[0,1.2],on),t.quad(new Y(E+b,A-.18,y-b),new Y(E+b,A-.18,I+b),new Y(te,A+w,I+b),new Y(te,A+w,y-b),[0,0],[_*.4,0],[_*.4,1.2],[0,1.2],Ea),s.tri(new Y(P-b,A+.02,I+b),new Y(P-b,A+.02,y-b),new Y(te,A+w+.08,y-b),on),s.tri(new Y(P-b,A+.02,I+b),new Y(te,A+w+.08,y-b),new Y(te,A+w+.08,I+b),on),s.tri(new Y(E+b,A+.02,y-b),new Y(E+b,A+.02,I+b),new Y(te,A+w+.08,I+b),cs),s.tri(new Y(E+b,A+.02,y-b),new Y(te,A+w+.08,I+b),new Y(te,A+w+.08,y-b),cs),S.tri(new Y(E,A,I),new Y(P,A,I),new Y(te,A+w,I),[0,0],[p*.4,0],[p*.2,1],v),S.tri(new Y(P,A,y),new Y(E,A,y),new Y(te,A+w,y),[0,0],[p*.4,0],[p*.2,1],v),yt(s,te-.12,A+w-.08,y-b,te+.12,A+w+.16,I+b,cs)}yt(s,P-b,A-.08,y-b,E+b,A+.08,y-b+.22,on),yt(s,P-b,A-.08,I+b-.22,E+b,A+.08,I+b,on),yt(s,P-b,A-.22,y-b,E+b,A-.08,y-b+.1,Me("#8a8176")),yt(s,P-b,A-.22,I+b-.1,E+b,A-.08,I+b,Me("#8a8176")),yt(s,P-b,A-.22,y-b,P-b+.1,A-.08,I+b,Me("#8a8176")),yt(s,E+b-.1,A-.22,y-b,E+b,A-.08,I+b,Me("#8a8176"));let R=rf(h),N=Math.min(R.span*.78,6.4),z=1.85,W=h.gmin+.42,F,K,V,ne;R.axis==="x"?(F=R.mx-Oe-N/2,V=R.mx-Oe+N/2,R.nz>0?(K=R.mz-Pe,ne=R.mz-Pe+z):(ne=R.mz-Pe,K=R.mz-Pe-z)):(K=R.mz-Pe-N/2,ne=R.mz-Pe+N/2,R.nx>0?(F=R.mx-Oe,V=R.mx-Oe+z):(V=R.mx-Oe,F=R.mx-Oe-z)),Fn(n,F,W-.12,K,V,W,ne,li,.7);let $=R.axis==="x"?[[F+.12,K+(R.nz>0?z-.12:.12)],[V-.12,K+(R.nz>0?z-.12:.12)],[(F+V)/2,K+(R.nz>0?z-.12:.12)]]:[[F+(R.nx>0?z-.12:.12),K+.12],[F+(R.nx>0?z-.12:.12),ne-.12],[F+(R.nx>0?z-.12:.12),(K+ne)/2]];for(let[te,L]of $){let st=Hr(te,L);Fn(n,te-.09,st-.04,L-.09,te+.09,W+2.38,L+.09,li,.9)}if(Fn(n,F,W+2.35,K,V,W+2.48,ne,li,.6),yt(s,F-.08,W+2.48,K-.08,V+.08,W+2.62,ne+.08,on),R.axis==="x"){let te=R.nz>0?ne-.08:K+.08;Fn(n,F+.1,W+.85,te-.04,V-.1,W+.95,te+.04,li,.8);for(let L=0;L<5;L++){let st=F+.2+L*((V-F-.4)/4);Fn(n,st-.03,W,te-.03,st+.03,W+.9,te+.03,li,.9)}}else{let te=R.nx>0?V-.08:F+.08;Fn(n,te-.04,W+.85,K+.1,te+.04,W+.95,ne-.1,li,.8);for(let L=0;L<5;L++){let st=K+.2+L*((ne-K-.4)/4);Fn(n,te-.03,W,st-.03,te+.03,W+.9,st+.03,li,.9)}}yt(s,P-.06,x,y-.06,P+.08,A,y+.08,Me("#6a6258")),yt(s,E-.08,x,y-.06,E+.06,A,y+.08,Me("#6a6258")),yt(s,P-.06,x,I-.08,P+.08,A,I+.06,Me("#6a6258")),yt(s,E-.08,x,I-.08,E+.06,A,I+.06,Me("#6a6258"));for(let te=0;te<3;te++){let L=(te+1)/3,st=h.gmin+.08+(W-h.gmin-.08)*(1-L);if(R.axis==="x"){let Ge=R.nz>0?ne+te*.28:K-(te+1)*.28;Fn(n,(F+V)/2-.7,st,Ge,(F+V)/2+.7,st+.12,Ge+.28,li,.8)}else{let Ge=R.nx>0?V+te*.28:F-(te+1)*.28;Fn(n,Ge,st,(K+ne)/2-.7,Ge+.28,st+.12,(K+ne)/2+.7,li,.8)}}hs.push({minX:Math.min(F,V),maxX:Math.max(F,V),minZ:Math.min(K,ne),maxZ:Math.max(K,ne),minY:h.gmin-.2,maxY:W+2.6}),h.minX=Math.min(h.minX,F),h.maxX=Math.max(h.maxX,V),h.minZ=Math.min(h.minZ,K),h.maxZ=Math.max(h.maxZ,ne),h.maxY=Math.max(h.maxY,W+2.7);let ee=.95,ue=2.15,_e=new Y(R.mx-Oe,W,R.mz-Pe);_e._nx=R.nx,_e._nz=R.nz;let H=R.axis==="x"?new Y(1,0,0):new Y(0,0,1),J=new Y(0,1,0),ce=_e.clone().addScaledVector(H,-ee/2);s.quad(ce.clone().add(new Y(R.nx*.04,0,R.nz*.04)),ce.clone().addScaledVector(H,ee).add(new Y(R.nx*.04,0,R.nz*.04)),ce.clone().addScaledVector(H,ee).add(new Y(R.nx*.04,ue,R.nz*.04)),ce.clone().add(new Y(R.nx*.04,ue,R.nz*.04)),Me("#4a3428"));let le=Math.hypot((h.minX+h.maxX)/2,(h.minZ+h.maxZ)/2)<42,Ie=le&&u%3!==2,Be=[{nx:0,nz:1,mx:d+p/2,mz:f+_,span:p,axis:"x"},{nx:0,nz:-1,mx:d+p/2,mz:f,span:p,axis:"x"},{nx:1,nz:0,mx:d+p,mz:f+_/2,span:_,axis:"z"},{nx:-1,nz:0,mx:d,mz:f+_/2,span:_,axis:"z"}];for(let te of Be){let L=te.span>12?3:2;for(let st=0;st<L;st++){let Ke=((st+1)/(L+1)-.5)*te.span*.72;if(te.nx===R.nx&&te.nz===R.nz&&Math.abs(Ke)<.7)continue;let Ae=new Y(te.mx-Oe+(te.axis==="x"?Ke:0),x+1.35,te.mz-Pe+(te.axis==="z"?Ke:0));Ae._nx=te.nx,Ae._nz=te.nz;let Qe=te.axis==="x"?new Y(1,0,0):new Y(0,0,1),Ce=l()<.22,C=Ie&&te.nx===R.nx&&te.nz===R.nz&&st<2&&!Ce;if(tf(s,r,o,Ae,Qe,J,1.05,1.35,Ce,a,C),!Ce){let M=Me("#4a4036"),G=Ae.clone().addScaledVector(Qe,-.72),Q=Ae.clone().addScaledVector(Qe,.72);s.quad(G.clone().add(new Y(te.nx*.05,0,te.nz*.05)),G.clone().addScaledVector(Qe,.16).add(new Y(te.nx*.05,0,te.nz*.05)),G.clone().addScaledVector(Qe,.16).add(new Y(te.nx*.05,1.35,te.nz*.05)),G.clone().add(new Y(te.nx*.05,1.35,te.nz*.05)),M),s.quad(Q.clone().add(new Y(te.nx*.05,0,te.nz*.05)),Q.clone().addScaledVector(Qe,.16).add(new Y(te.nx*.05,0,te.nz*.05)),Q.clone().addScaledVector(Qe,.16).add(new Y(te.nx*.05,1.35,te.nz*.05)),Q.clone().add(new Y(te.nx*.05,1.35,te.nz*.05)),M)}if(h.wallH>5.2){let M=Ae.clone();M.y+=2.15,M._nx=te.nx,M._nz=te.nz,tf(s,r,o,M,Qe,J,.95,1.2,l()<.18,a,Ie&&te.nx===R.nx&&te.nz===R.nz&&st===1)}}}if(le||u%3!==2){let te=R.mx-Oe+R.nx*.12+(R.axis==="x"?N*.28:0),L=R.mz-Pe+R.nz*.12+(R.axis==="z"?N*.28:0);c.push({x:te,y:W+2.05,z:L,nx:R.nx,nz:R.nz})}let He=(p>=_?d+p*.72:d+p/2)-Oe,dt=(p>=_?f+_/2:f+_*.28)-Pe,$e=A+w+1.15;yt(s,He-.32,A,dt-.32,He+.32,$e,dt+.32,Me("#6E4B3C")),yt(s,He-.38,$e,dt-.38,He+.38,$e+.12,dt+.38,cs)})}function Tg(i,e,t,n,s,r){let o=e.clone().sub(i).cross(t.clone().sub(i)),a=o.length()||1;return o.multiplyScalar(1/a),o.y>.62?n.clone().lerp(r,zr((o.y-.62)/.5,.06,.22)):o.y<-.05?s:n}function Ag(i,e,t,n,s,r,o){i.tri(e,t,n,Tg(e,t,n,s,r,o))}function ls(i,e,t,n,s,r,o=5){let a=t.clone().sub(e),c=a.length()||1;a.multiplyScalar(1/c);let l=Math.abs(a.y)<.9?new Y(0,1,0):new Y(1,0,0),h=a.clone().cross(l).normalize(),u=a.clone().cross(h).normalize();for(let d=0;d<o;d++){let f=2*Math.PI*d/o,p=2*Math.PI*(d+1)/o,_=h.clone().multiplyScalar(Math.cos(f)).addScaledVector(u,Math.sin(f)),g=h.clone().multiplyScalar(Math.cos(p)).addScaledVector(u,Math.sin(p));i.quad(e.clone().addScaledVector(_,n),e.clone().addScaledVector(g,n),t.clone().addScaledVector(g,s),t.clone().addScaledVector(_,s),r)}}function Ah(i,e,t,n,s,r,o,a,c,l){for(let h=0;h<l;h++){let u=(h/Math.max(1,l-1)-.5)*1.15,d=t.clone().multiplyScalar(Math.cos(u)).addScaledVector(n,Math.sin(u)).normalize(),f=e.clone().addScaledVector(d,s*(.72+.28*Math.cos(u)));f.y-=r*(.85+.2*Math.abs(u));let p=new Y(-d.z,0,d.x),_=.045+s*.07,g=e.clone().addScaledVector(p,_);g.y+=.01;let m=e.clone().addScaledVector(p,-_);m.y+=.01,Ag(i,g,f,m,o,a,c)}}function wg(i,e,t,n,s,r,o,a,c,l){let h=new Y(Math.cos(t),0,Math.sin(t)),u=new Y(-Math.sin(t),0,Math.cos(t)),d=e.clone().addScaledVector(h,n*.46);d.y-=s*.22;let f=e.clone().addScaledVector(h,n);f.y-=s,ls(i,e,d,.05,.03,Me("#3b2d24"),4),ls(i,d,f,.03,.012,Me("#3b2d24"),4);let p=l>2?5:3;for(let _=0;_<l;_++){let g=(_+.35)/l,m=e.clone().addScaledVector(h,n*g);m.y-=s*g*g;let v=.12+s*.55*g,S=r*(1.15-.25*g);Ah(i,m,h,u,S,v,o,a,c,p),Ah(i,m.clone().addScaledVector(u,r*.18),h,u,S*.82,v*1.05,o,a,c,Math.max(3,p-1)),Ah(i,m.clone().addScaledVector(u,-r*.18),h,u,S*.82,v*1.05,o,a,c,Math.max(3,p-1))}}function Rg(i,e){let t=Hi(11),n=Me("#263B32"),s=Me("#192923"),r=Me("#E9EEF2"),o=Me("#4a382c"),a=Me("#3b2d24"),c=e==="low",l=0;for(let[h,u,d]of It.trees){if(Ih(h,u)<7.5||An.some(x=>h-Oe>x.minX-1.5&&h-Oe<x.maxX+1.5&&u-Pe>x.minZ-1.5&&u-Pe<x.maxZ+1.5))continue;let f=h-Oe,p=u-Pe,_=Tn(h,u),g=Math.hypot(f,p);if(g>78&&l%2===0||e==="low"&&g>55&&l%2===0)continue;let m=g>48;l++;let v=d===2||d===3,S=({2:5.8,3:7.8,4:9.2,5:11.2}[d]||7)*(.85+.3*t());if(Gr.push({x:f,z:p,r:v?.62:.42}),v){let x=(t()-.5)*.16,A=(t()-.5)*.16,w=new Y(f+x,_+S*.96,p+A);ls(i,new Y(f,_,p),w,.18+t()*.04,.05,o,6);let b=m||e==="low"?5:7,P=m||e==="low"?6:9;for(let E=0;E<b;E++){let y=E/(b-1),I=_+S*(.18+.72*y),R=f+x*y,N=p+A*y,z=S*(.26-.16*y)*(.9+t()*.18),W=E*.61+t()*.4;for(let F=0;F<P;F++){if(t()<.06)continue;let K=W+F/P*Math.PI*2+(t()-.5)*.22,V=z*(.78+t()*.32),ne=V*(.42+.22*(1-y)+t()*.08);wg(i,new Y(R,I+.08,N),K,V,ne,.34+(1-y)*.16,n,s,r,m||e==="low"?2:4)}}}else{let x=_+S*.78;ls(i,new Y(f,_-.04,p),new Y(f,x,p),.22,.07,o,6);let A=e==="low"?6:8;for(let w=0;w<A;w++){let b=w/A*6.28+t()*.4,P=w/Math.max(1,A-1),E=_+S*(.34+.4*P),y=.22-.15*((E-_)/(x-_)),I=new Y(f+Math.cos(b)*(y-.08),E,p+Math.sin(b)*(y-.08)),R=S*(.26+.16*t()),N=new Y(f+R*.82*Math.cos(b),E+R*(.16+t()*.16),p+R*.82*Math.sin(b));ls(i,I,N,.07-.02*P,.028,a,4);let z=e==="low"?2:3;for(let W=0;W<z;W++){let F=b+(W-1)*.48+(t()-.5)*.2,K=.07,V=N.clone().add(new Y(-Math.cos(b)*K,-K*.3,-Math.sin(b)*K)),ne=N.clone().add(new Y(R*.34*Math.cos(F),R*(.1+t()*.14),R*.34*Math.sin(F)));ls(i,V,ne,.026,.012,a,3);let $=F+(t()-.5)*.5,ee=ne.clone().add(new Y(-Math.cos(F)*.06,-.02,-Math.sin(F)*.06)),ue=ne.clone().add(new Y(R*.16*Math.cos($),R*.08,R*.16*Math.sin($)));ls(i,ee,ue,.012,.006,a,3),W!==1&&i.quad(ne.clone().add(new Y(-.06,.01,-.06)),ne.clone().add(new Y(.06,.01,-.06)),ne.clone().add(new Y(.06,.05,.06)),ne.clone().add(new Y(-.06,.05,.06)),r)}}}}return l}function Cg(i){let e=Me("#E9EEF2"),t=Me("#B7C3CF"),n=Me("#B7C3CF"),s=1.35,r=Hi(19);for(let o of It.roads){let a=o.pts,c=[];for(let d=0;d<a.length-1;d++){let f=a[d],p=a[d+1],_=Math.hypot(p[0]-f[0],p[1]-f[1]),g=Math.max(1,Math.round(_/s));for(let m=0;m<g;m++){let v=m/g;c.push([f[0]+(p[0]-f[0])*v,f[1]+(p[1]-f[1])*v,(p[0]-f[0])/_,(p[1]-f[1])/_])}}let l=a[a.length-1],h=a[a.length-2],u=Math.hypot(l[0]-h[0],l[1]-h[1]);c.push([l[0],l[1],(l[0]-h[0])/u,(l[1]-h[1])/u]);for(let d of[-1,1]){let f=c.map(([p,_,g,m],v)=>{let S=-m*d,x=g*d,A=.22*Math.sin(v*.29)+.14*Math.sin(v*.81)+.08*r();return[[3.7,.03],[4.2,.42+A*.5],[4.85,.78+A],[5.55,.36+A*.3],[6.45,.04]].map(([b,P])=>{let E=p+S*b,y=_+x*b;return Ca(E,y,Tn(E,y)+P)})});for(let p=0;p<f.length-1;p++){let _=f[p],g=f[p+1];Math.hypot(c[p][0]-Oe,c[p][1]-Pe)>118&&Math.hypot(c[p+1][0]-Oe,c[p+1][1]-Pe)>118||(i.quad(_[0],g[0],g[1],_[1],t),i.quad(_[1],g[1],g[2],_[2],e),i.quad(_[2],g[2],g[3],_[3],n),i.quad(_[3],g[3],g[4],_[4],Ea))}}}}function Ig(i){let e=Me("#8b949c"),t=Me("#B7C3CF"),n=Me("#E9EEF2"),s=1.6;for(let r of It.roads){let o=r.pts,a=[];for(let c=0;c<o.length-1;c++){let l=o[c],h=o[c+1],u=Math.hypot(h[0]-l[0],h[1]-l[1]),d=Math.max(1,Math.round(u/s));for(let f=0;f<d;f++){let p=f/d;a.push([l[0]+(h[0]-l[0])*p,l[1]+(h[1]-l[1])*p,(h[0]-l[0])/u,(h[1]-l[1])/u])}}for(let c of[-1,1]){let l=a.map(([h,u,d,f])=>{let p=-f*c,_=d*c;return[3.42,3.58,3.78,5.2].map((g,m)=>{let v=h+p*g,S=u+_*g,x=Tn(v,S)+(m===0?.015:m===1?.07:m===2?.11:.08);return Ca(v,S,x)})});for(let h=0;h<l.length-1;h++){if(Math.hypot(a[h][0]-Oe,a[h][1]-Pe)>100)continue;let u=l[h],d=l[h+1];i.quad(u[0],d[0],d[1],u[1],e),i.quad(u[1],d[1],d[2],u[2],Ea),i.quad(u[2],d[2],d[3],u[3],h%3===0?n:t)}}}}function Pg(i,e,t){let n=Me("#4A3A2E"),s=Me("#3d3128"),r=Me("#2a2c30"),o=Math.max(ki[0][1],Pe-115),a=Math.min(ki[ki.length-1][1],Pe+115),c=[];for(let l=o+6;l<a;l+=t==="low"?42:32){let h=Ra(l)+8.6,u=Tn(h,l),d=Ca(h,l,u);for(let p=0;p<6;p++){let _=2*Math.PI*p/6,g=2*Math.PI*(p+1)/6,m=.15;i.quad(d.clone().add(new Y(m*Math.cos(_),0,m*Math.sin(_))),d.clone().add(new Y(m*Math.cos(g),0,m*Math.sin(g))),d.clone().add(new Y(m*.72*Math.cos(g),8.4,m*.72*Math.sin(g))),d.clone().add(new Y(m*.72*Math.cos(_),8.4,m*.72*Math.sin(_))),n)}let f=d.clone().add(new Y(0,7.55,0));i.quad(f.clone().add(new Y(-1.35,0,-.07)),f.clone().add(new Y(1.35,0,-.07)),f.clone().add(new Y(1.35,.12,-.07)),f.clone().add(new Y(-1.35,.12,-.07)),s),i.quad(f.clone().add(new Y(-1.35,.12,-.07)),f.clone().add(new Y(1.35,.12,-.07)),f.clone().add(new Y(1.35,.12,.07)),f.clone().add(new Y(-1.35,.12,.07)),s),Gr.push({x:d.x,z:d.z,r:.32}),c.push(d)}if(t!=="low")for(let l=0;l<c.length-1;l++){let h=c[l],u=c[l+1];for(let d of[-1.05,0,1.05]){let p=null;for(let _=0;_<=6;_++){let g=_/6,m=h.clone().lerp(u,g);if(m.y=h.y+7.62-Math.sin(g*Math.PI)*.55,m.x+=d*.15,p){let v=new Y(.045,.012,0);e.quad(p.clone().add(v),m.clone().add(v),m.clone().sub(v),p.clone().sub(v),r)}p=m}}}}function Lg(i,e,t,n,s,r,o,a=2,c=2){let l=(h,u)=>{let d=[t[0]+(n[0]-t[0])*h,t[1]+(n[1]-t[1])*h,t[2]+(n[2]-t[2])*h],f=[r[0]+(s[0]-r[0])*h,r[1]+(s[1]-r[1])*h,r[2]+(s[2]-r[2])*h];return e(d[0]+(f[0]-d[0])*u,d[1]+(f[1]-d[1])*u,d[2]+(f[2]-d[2])*u)};for(let h=0;h<a;h++)for(let u=0;u<c;u++){let d=h/a,f=(h+1)/a,p=u/c,_=(u+1)/c;i.quad(l(d,p),l(f,p),l(f,_),l(d,_),o)}}function Dg(i,e,t,n){let u=Me("#1c2026"),d=Me("#2c323a"),f=Me("#e4ebf0"),p=Me("#7d8792"),_=Me("#f7fafc"),g=(v,S)=>[.34+Math.sin(S)*v,n+Math.cos(S)*v],m=(v,S,x)=>{for(let A=0;A<32;A++){let w=A/32*Math.PI*2,b=(A+1)/32*Math.PI*2,[P,E]=g(S,w),[y,I]=g(S,b);i.tri(e(v,.34,n),e(v,P,E),e(v,y,I),x)}};for(let v=0;v<32;v++){let S=v/32*Math.PI*2,x=(v+1)/32*Math.PI*2,[A,w]=g(.34,S),[b,P]=g(.34,x);i.quad(e(t-.16,A,w),e(t+.16,A,w),e(t+.16,b,P),e(t-.16,b,P),u)}for(let v of[-1,1]){let S=t+v*.16;m(S,.34,d),m(S+v*.014,.22,f),m(S+v*.024,.105,p),m(S+v*.034,.068,_)}}function Ng(i,e,t,n,s){let r=Math.cos(n),o=Math.sin(n),a=12,c=16,l=-3.15,h=3.15,u=-4.35,d=4.35,f=(p,_)=>{let g=e+p*r-_*o,m=t+p*o+_*r,v=wa(g,m),S=Math.max(v,Bi(v,s,nf(p,_)))+.008;return Ca(g,m,S)};for(let p=0;p<a;p++)for(let _=0;_<c;_++){let g=Bi(l,h,p/a),m=Bi(l,h,(p+1)/a),v=Bi(u,d,_/c),S=Bi(u,d,(_+1)/c);i.quad(f(g,v),f(m,v),f(m,S),f(g,S),Me("#D7E0E8"))}}function Ma(i,e,t,n,s,r,o){let a=t-Oe,c=n-Pe,l=Math.cos(s),h=Math.sin(s),u=($,ee)=>wa(t+$*l-ee*h,n+$*h+ee*l),d=[[-1.12,1.38],[1.12,1.38],[-1.12,-1.38],[1.12,-1.38]],f=-1e9;for(let $=0;$<=6;$++)for(let ee=0;ee<=8;ee++)f=Math.max(f,u(Bi(-1.35,1.35,$/6),Bi(-2.45,2.45,ee/8)));let p=f+.03;Ch.push({x:t,z:n,yaw:s,y:p,c:l,s:h}),Ng(e,t,n,s,p);let _=0,v=p-.34*.96,S=Math.cos(_),x=Math.sin(_),A=($,ee,ue)=>{let _e=ee*S-ue*x,H=ee*x+ue*S;return new Y(a+$*l-H*h,v+_e,c+$*h+H*l)},w=Me(o),b=Me("#2A343E"),P=Me("#e4e7ea"),E=Me("#2a3036"),y=Me("#9a3438"),I=Me("#e2d09a"),R=Me("#171b20"),N=($,ee,ue)=>A($,ee,ue),z=($,ee,ue,_e,H,J=i,ce=2,le=2)=>Lg(J,N,$,ee,ue,_e,H,ce,le),W=($,ee,ue,_e,H,J,ce)=>{z([$,ee,J],[_e,ee,J],[_e,H,J],[$,H,J],ce),z([_e,ee,ue],[$,ee,ue],[$,H,ue],[_e,H,ue],ce),z([$,ee,ue],[$,ee,J],[$,H,J],[$,H,ue],ce),z([_e,ee,J],[_e,ee,ue],[_e,H,ue],[_e,H,J],ce),z([$,H,J],[_e,H,J],[_e,H,ue],[$,H,ue],ce),z([$,ee,ue],[_e,ee,ue],[_e,ee,J],[$,ee,J],ce)},F=[[2.22,.8,.42,.7,.78,.72],[1.78,.9,.4,.76,.84,.8],[1.28,.92,.4,.84,.92,.82],[.62,.92,.4,.9,1.24,.74],[.08,.9,.4,.92,1.46,.7],[-.48,.9,.4,.92,1.48,.7],[-1.02,.91,.4,.9,1.26,.74],[-1.48,.92,.4,.84,1,.8],[-1.92,.9,.4,.8,.94,.78],[-2.22,.84,.42,.76,.88,.74]],K=$=>{let[,ee,ue,_e,H,J]=$;return[[-ee,ue],[-ee,_e],[-J,H],[J,H],[ee,_e],[ee,ue]]},V=($,ee,ue)=>{let _e=$.reduce((H,J)=>H+J[1],0)/$.length;for(let H=0;H<$.length;H++){let J=$[H],ce=$[(H+1)%$.length];i.tri(N(0,_e,ee),N(J[0],J[1],ee),N(ce[0],ce[1],ee),ue)}};for(let $=0;$<F.length-1;$++){let ee=F[$][0],ue=F[$+1][0],_e=K(F[$]),H=K(F[$+1]);for(let J=0;J<_e.length;J++){let ce=(J+1)%_e.length;z([_e[J][0],_e[J][1],ee],[H[J][0],H[J][1],ue],[H[ce][0],H[ce][1],ue],[_e[ce][0],_e[ce][1],ee],w)}}V(K(F[0]),F[0][0],w),V(K(F[F.length-1]),F[F.length-1][0],w),z([-.91,.94,.5],[-.91,.94,-.92],[-.72,1.4,-.92],[-.72,1.4,.5],b,i,2,2),z([.91,.94,-.92],[.91,.94,.5],[.72,1.4,.5],[.72,1.4,-.92],b,i,2,2),z([-.62,.96,.58],[.62,.96,.58],[.52,1.28,.16],[-.52,1.28,.16],b,i,3,2),z([-.56,1.4,-.78],[.56,1.4,-.78],[.62,1.02,-1.42],[-.62,1.02,-1.42],b,i,3,2),W(-.78,.4,2.18,.78,.58,2.4,E),W(-.78,.4,-2.4,.78,.58,-2.18,E),z([-.32,.58,2.235],[.32,.58,2.235],[.32,.74,2.235],[-.32,.74,2.235],R,i,2,1),z([-.74,.58,2.232],[-.42,.58,2.232],[-.42,.74,2.232],[-.74,.74,2.232],I,i,1,1),z([.42,.58,2.232],[.74,.58,2.232],[.74,.74,2.232],[.42,.74,2.232],I,i,1,1),z([-.22,.6,-2.232],[.22,.6,-2.232],[.22,.76,-2.232],[-.22,.76,-2.232],P,i,1,1),z([-.76,.6,-2.232],[-.46,.6,-2.232],[-.46,.78,-2.232],[-.76,.78,-2.232],y,i,1,1),z([.46,.6,-2.232],[.76,.6,-2.232],[.76,.78,-2.232],[.46,.78,-2.232],y,i,1,1);for(let[$,ee]of d)Dg(i,N,$,ee);let ne=($,ee,ue,_e,H,J)=>{let ce=ue+.05,le=J+.05;e.quad(N(-ee*.4,ce,$),N(ee*.4,ce,$),N(H*.4,le,_e),N(-H*.4,le,_e),on),e.quad(N(-ee,ue,$),N(-ee*.4,ce,$),N(-H*.4,le,_e),N(-H,J,_e),on),e.quad(N(ee*.4,ce,$),N(ee,ue,$),N(H,J,_e),N(H*.4,le,_e),on)};ne(1.95,.58,.82,.7,.7,1.1),ne(.7,.62,1.1,.1,.54,1.42),ne(.1,.54,1.42,-.7,.54,1.44),ne(-.7,.54,1.44,-1.2,.6,1.08),hs.push({minX:a-1.25,maxX:a+1.25,minZ:c-2.45,maxZ:c+2.45,minY:v-.05,maxY:v+1.8})}function Sa(i,e){return Ra(i)+e*8.85}function Ug(i,e){let t=Hi(27),n=["#4A5560","#6B3438","#7A6B5C"],s=[],r=[[Sa(208,-1),208],[Sa(226,1),226],[Sa(188,-1),188]];Ma(i,e,r[0][0],208,Math.PI,!0,n[0]),Ma(i,e,r[1][0],226,.05,!0,n[1]),Ma(i,e,r[2][0],188,Math.PI+.04,!1,n[2]);for(let o=Pe-70;o<Pe+70;o+=16+t()*10){let a=t()<.5?-1:1,c=Sa(o,a)+a*t()*.2;An.some(l=>c-Oe>l.minX-1&&c-Oe<l.maxX+1&&o-Pe>l.minZ-1&&o-Pe<l.maxZ+1)||r.some(l=>Math.hypot(l[0]-c,l[1]-o)<8)||(s.push([c,o,a>0?.04:Math.PI+.03,t()<.55,n[t()*3|0]]),r.push([c,o]))}for(let o of s)Ma(i,e,o[0],o[1],o[2],o[3],o[4]);return s.length}function Fg(i){let e=Me("#4a4036"),t=Me("#5a5348"),n=Me("#C8582A"),s=0;for(let r of An){let[o,a,c,l]=r.h,h=o+c/2,u=a+l/2;if(Ih(h,u)>22||Math.hypot(h-Oe,u-Pe)>78)continue;let d=Ph(h,u),f=d.x+(h-d.x)*.28,p=d.z+(u-d.z)*.28,_=Tn(f,p),g=f-Oe,m=p-Pe;yt(i,g-.05,_,m-.05,g+.05,_+1.05,m+.05,e),yt(i,g-.16,_+.95,m-.22,g+.16,_+1.22,m+.22,t),s%4===0&&yt(i,g+.16,_+1.05,m-.02,g+.28,_+1.18,m+.02,n),s++}return s}function Og(i){let e=Me("#6a5846"),t=on,n=0;for(let s=0;s<An.length;s++){let r=An[s];if(Math.hypot((r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2)>70||s%2)continue;let o=rf(r),a=o.mz+o.nz*4.6,c=o.mx+o.nx*4.6,l=Math.min(o.span*.9,8),h=[];for(let u=0;u<=6;u++){let d=u/6,f=o.axis==="x"?o.mx-l/2+l*d:c,p=o.axis==="z"?o.mz-l/2+l*d:a;if(Ih(f,p)<4.2)continue;let _=sf(f,p);yt(i,f-Oe-.05,_-.04,p-Pe-.05,f-Oe+.05,_+.95,p-Pe+.05,e),h.push([f,p,_])}for(let u=0;u<h.length-1;u++){let[d,f,p]=h[u],[_,g,m]=h[u+1];if(!(Math.hypot(_-d,g-f)>2.2))for(let v of[.38,.72]){let S=p+v,x=m+v;i.quad(new Y(d-Oe,S,f-Pe),new Y(_-Oe,x,g-Pe),new Y(_-Oe,x+.06,g-Pe),new Y(d-Oe,S+.06,f-Pe),e),i.quad(new Y(d-Oe,S+.06,f-Pe),new Y(_-Oe,x+.06,g-Pe),new Y(_-Oe,x,g-Pe),new Y(d-Oe,S,f-Pe),e)}}n++}return n}function Bg(i){let e=Me("#6d625c"),t=Me("#d5dee6"),n=Me("#8b9096"),s=Me("#4d555c"),r=[[-92,-70,10,8,7],[-78,-82,8,7,9],[88,-64,12,9,8],[102,-78,9,8,6],[-60,96,11,8,7],[70,98,10,7,8]];for(let[l,h,u,d,f]of r)yt(i,l,-6,h,l+u,-6+f,h+d,e),yt(i,l-.3,-6+f,h-.3,l+u+.3,-6+f+.35,h+d+.3,t);let o=-108,a=42,c=-4;for(let[l,h]of[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]])yt(i,o+l-.12,c,a+h-.12,o+l+.12,c+11,a+h+.12,n);yt(i,o-2.3,c+11,a-2.3,o+2.3,c+15.2,a+2.3,n),yt(i,o-2.5,c+15.2,a-2.5,o+2.5,c+16.4,a+2.5,s),yt(i,o-.4,c+16.4,a-.4,o+.4,c+18.2,a+.4,n)}function zg(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,226,170,0.72)"),t.addColorStop(.18,"rgba(242,179,94,0.38)"),t.addColorStop(.55,"rgba(242,179,94,0.12)"),t.addColorStop(1,"rgba(242,179,94,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new En(i);return n.colorSpace=pt,n}function kg(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(242,179,94,0.55)"),t.addColorStop(.5,"rgba(242,179,94,0.22)"),t.addColorStop(1,"rgba(242,179,94,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new En(i);return n.colorSpace=pt,n}function Hg(i,e,t,n){let s=new Se(Aa.warm),r=zg(),o=kg(),a=(p,_,g,m)=>{let v=new bt,[S,x,A,w]=p;v.setAttribute("position",new ut([S.x,S.y,S.z,x.x,x.y,x.z,A.x,A.y,A.z,S.x,S.y,S.z,A.x,A.y,A.z,w.x,w.y,w.z],3)),i.add(new xt(v,new Vt({color:s,side:zt,fog:!0})));let b=new Ii(new ni({map:r,transparent:!0,depthWrite:!1,depthTest:!1,blending:Qi,fog:!0}));if(b.position.copy(_),b.scale.setScalar(g),i.add(b),m){let P=new xt(new Ks(m.r*2,m.r*2).rotateX(-Math.PI/2),new Vt({map:o,transparent:!0,depthWrite:!1,blending:Qi,fog:!0}));P.position.copy(m.at),i.add(P)}},c=[];for(let p of e){let _=p[0].clone().add(p[2]).multiplyScalar(.5);if(a(p,_.clone().add(new Y(0,0,.28)),3.4,null),c.length<10){let g=new ai(s,1.7,11,1.35);g.position.copy(_).add(new Y(0,.05,.55)),i.add(g),c.push(g)}}t.slice(0,8).forEach((p,_)=>{let g=new Y(p.x-.12,p.y,p.z),m=new Y(p.x+.12,p.y,p.z),v=new Y(p.x+.12,p.y+.28,p.z),S=new Y(p.x-.12,p.y+.28,p.z);a([g,m,v,S],new Y(p.x+p.nx*.28,p.y+.14,p.z+p.nz*.28),2.4,_<4?{at:new Y(p.x+p.nx*1.5,Vr(p.x,p.z)+.05,p.z+p.nz*1.5),r:3.4}:null);let x=new xt(new ts(.1,.36,.22),new Un({color:"#2A2622"}));if(x.position.set(p.x,p.y+.14,p.z),i.add(x),c.length<14){let A=new ai(s,1.45,12,1.35);A.position.set(p.x+p.nx*.7,p.y+.12,p.z+p.nz*.7),i.add(A),c.push(A)}}),t[0]&&(n.porch=[t[0].x,t[0].z]);let l=document.createElement("canvas");l.width=256,l.height=64;let h=l.getContext("2d"),u=h.createLinearGradient(0,64,0,0);u.addColorStop(0,"rgba(201,211,220,0)"),u.addColorStop(.45,"rgba(220,228,236,0.35)"),u.addColorStop(1,"rgba(233,238,242,0)"),h.fillStyle=u,h.fillRect(0,0,256,64);let d=new En(l);d.colorSpace=pt;let f=new Ii(new ni({map:d,transparent:!0,depthWrite:!1,fog:!1,opacity:.85}));f.position.set(120,8,-130),f.scale.set(70,10,1),i.add(f)}function ba(i){return new Un({map:i,vertexColors:!0,side:zt})}function hi(){return new Un({vertexColors:!0,side:zt})}var Ta=null;function of(i){Ta&&(Ta.visible=i!=="low")}function af(i,e,t="medium"){Gr.length=0,hs.length=0,Ch.length=0,Mg(i);let n=new sr,s=new sr,r=new sr,o=new sr,a=new fn,c=new fn,l=new fn,h=new fn,u=new fn,d=new fn,f=new fn,p=new fn,_=new fn,g=new fn,m=[],v=[];Eg(n,s,r,o,c,l,h,m,v),Hg(i,m,v,e);let S=Rg(d,t);Pg(u,_,t);let x=Ug(a,g),A=Fg(u),w=Og(u);Bg(u),Ig(p),Cg(f);let b=(P,E=!0)=>(P.castShadow=E,P.receiveShadow=!0,i.add(P),P);if(n.p.length&&b(n.mesh(ba(mg()))),s.p.length&&b(s.mesh(ba(gg()))),r.p.length&&b(r.mesh(ba(_g()))),o.p.length&&b(o.mesh(ba(xg()))),a.p.length&&b(a.mesh(hi())),b(c.mesh(hi())),b(l.mesh(hi()),!1),b(h.mesh(hi())),b(u.mesh(hi())),b(d.mesh(hi())),b(f.mesh(hi()),!1),b(p.mesh(hi()),!1),b(g.mesh(hi()),!1),_.p.length){let P=_.mesh(new Vt({vertexColors:!0,side:zt,fog:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));Ta=b(P,!1),Ta.visible=t!=="low"}e.worldTris=(n.p.length+s.p.length+r.p.length+o.p.length+a.p.length+c.p.length+l.p.length+h.p.length+u.p.length+d.p.length+f.p.length+p.p.length+g.p.length+_.p.length)/9,e.trees=S,e.cars=x,e.mailboxes=A,e.fences=w}var De=D,Jr=nn,it=i=>document.getElementById(i),Nt=(i,e,t)=>Math.max(e,Math.min(t,i)),fi=(i,e,t)=>i+(e-i)*t,re=window.__A1={ready:!1,state:"loading",errors:[],fps:0,frames:0,kills:0,shots:0,hits:0};{let i=document.createElement("style");i.textContent="#draftTag,html.playing #draftTag{display:none!important}.touch #ammoP{transform:scale(.82);transform-origin:top right}.touch #killsP{transform:scale(.82);transform-origin:top left}",document.head.appendChild(i);let e=document.getElementById("draftTag");e&&(e.hidden=!0)}function Vg(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n.buffer}function Gg(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pi=it("c"),Rn=new Ko({canvas:pi,antialias:!0,powerPreference:"high-performance"});Rn.outputColorSpace=pt;Rn.toneMapping=Ln;Rn.shadowMap.enabled=!0;Rn.shadowMap.type=pa;var Dt=new Jo,gf=new Se(Aa.fog);Dt.fog=new $o(gf,16,92);Dt.background=gf;var ot=new wt(62,16/9,.1,600),Wg=new ua(13226972,9082532,1.32);Dt.add(Wg);var Jt=new os(12964574,.88),Xg=new De(-.62,.26,.64).normalize();Jt.castShadow=!0;Jt.shadow.bias=-6e-4;Jt.shadow.normalBias=.03;var cr=Jt.shadow.camera;cr.left=-28;cr.right=28;cr.top=28;cr.bottom=-28;cr.near=1;cr.far=130;Dt.add(Jt,Jt.target);var _f=new os(10136508,.24);_f.position.set(.4,.22,-.6);Dt.add(_f);{let i=new aa(500,24,12),e=i.attributes.position,t=[],n=new Se("#8a9aab"),s=new Se("#C9D3DC"),r=new Se("#c9c2b6");for(let c=0;c<e.count;c++){let l=e.getY(c)/500,h=Nt(l,0,1),u=s.clone().lerp(n,Math.pow(h,.55));l<.12&&u.lerp(r,(.12-l)/.12*.35),t.push(u.r,u.g,u.b)}i.setAttribute("color",new ut(t,3));let o=new Vt({vertexColors:!0,side:kt,fog:!1,depthWrite:!1}),a=new xt(i,o);a.renderOrder=-10,Dt.add(a),re.sky=a}var us=null;function xf(i){us&&(Dt.remove(us.points),us.points.geometry.dispose());let e=document.createElement("canvas");e.width=e.height=32;let t=e.getContext("2d"),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,0.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32);let s=new En(e);s.colorSpace=pt;let r=new Float32Array(i*3),o=new Float32Array(i),a=Gg(5);for(let u=0;u<i;u++)r[u*3]=(a()-.5)*50,r[u*3+1]=a()*22,r[u*3+2]=(a()-.5)*50,o[u]=.55+a()*.7;let c=new bt;c.setAttribute("position",new Tt(r,3));let l=new rs({size:.085,map:s,transparent:!0,depthWrite:!1,color:15331058,fog:!0,opacity:.9}),h=new js(c,l);h.frustumCulled=!1,Dt.add(h),us={points:h,pos:r,spd:o,count:i}}function qg(i,e){let{pos:t,spd:n,count:s}=us,r=ot.position.x,o=ot.position.y,a=ot.position.z;for(let c=0;c<s;c++){let l=c*3;t[l+1]-=n[c]*i,t[l]+=Math.sin(e*.7+c)*.25*i+.35*i,t[l+2]+=Math.cos(e*.5+c*1.3)*.2*i,t[l+1]<o-8?t[l+1]+=22:t[l+1]>o+14&&(t[l+1]-=22),t[l]<r-25?t[l]+=50:t[l]>r+25&&(t[l]-=50),t[l+2]<a-25?t[l+2]+=50:t[l+2]>a+25&&(t[l+2]-=50)}us.points.geometry.attributes.position.needsUpdate=!0}var or=new De,cf=new De,mi=new Jr,Uh=new Jr,lf=new Jr,di=(i,e,t)=>new De(i,t,-e);function yf(i){let e=[];i.traverse(r=>{r.isSkinnedMesh&&(e.push(r),r.frustumCulled=!1,r.castShadow=!0)});let t={};for(let r of e[0].skeleton.bones)t[r.name]=r;let n={};for(let r in t)n[r]=t[r].quaternion.clone();let s={};for(let r in t){let o=t[r].children.find(a=>a.isBone);o&&(s[r]=o.position.length())}return{root:i,skinned:e,B:t,rest:n,len:s}}function Gh(i){for(let e in i.B)i.B[e].quaternion.copy(i.rest[e])}function Fh(i,e){i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(mi),or.set(0,1,0).applyQuaternion(mi),cf.copy(e).normalize(),Uh.setFromUnitVectors(or,cf).multiply(mi),i.parent.getWorldQuaternion(lf),i.quaternion.copy(lf.invert().multiply(Uh)),i.updateMatrixWorld(!0)}function Bn(i,e,t){let n=i.rig.B[e];n&&Fh(n,t.clone().applyQuaternion(i.group.quaternion))}function wn(i,e,t,n){let s=i.rig.B[e];s&&(s.quaternion.multiply(mi.setFromAxisAngle(t,n)),s.updateMatrixWorld(!0))}function Yg(i,e,t){let n=i.rig.B[e];n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(mi);let s=new De(0,1,0).applyQuaternion(mi),r=new De(0,0,1).applyQuaternion(mi),o=t.clone().addScaledVector(s,-t.dot(s)).normalize(),a=Math.acos(Nt(r.dot(o),-1,1));new De().crossVectors(r,o).dot(s)<0&&(a=-a),n.quaternion.multiply(Uh.setFromAxisAngle(new De(0,1,0),a)),n.updateMatrixWorld(!0)}function hf(i,e,t,n,s){let r=i.rig.B,o=r[e].getWorldPosition(new De),a=i.rig.len[e],c=i.rig.len[t],l=i.group.localToWorld(n.clone()),h=Math.min(l.distanceTo(o),a+c-.001),u=l.clone().sub(o).normalize(),d=(a*a-c*c+h*h)/(2*h),f=Math.sqrt(Math.max(0,a*a-d*d)),p=i.group.localToWorld(s.clone()).sub(o);p.addScaledVector(u,-p.dot(u)).normalize();let _=o.clone().addScaledVector(u,d).addScaledVector(p,f);Fh(r[e],_.clone().sub(o)),Fh(r[t],l.clone().sub(_))}var gi=new De(1,0,0),Oh=new De(0,0,1);function uf(i,e,t,n){for(let s of["index","middle","ring","pinky"])for(let[r,o]of[[1,55],[2,70],[3,45]]){let a=i.rig.B[s+"_0"+r+"_"+e];a&&a.quaternion.multiply(mi.setFromAxisAngle(gi,o*t*Math.PI/180))}for(let s of[2,3]){let r=i.rig.B["thumb_0"+s+"_"+e];r&&r.quaternion.multiply(mi.setFromAxisAngle(gi,25*n*Math.PI/180))}}var Zg=new De(0,0,1),Kg=new De(0,-1,0),$g=new De(1,0,0),Zr=(i,e=0)=>Kg.clone().multiplyScalar(Math.cos(i)).addScaledVector(Zg,Math.sin(i)).addScaledVector($g,e);function vf(i,e,t,n,s){for(let[r,o,a]of[["l",1,0],["r",-1,Math.PI]]){let c=s?.3*t:.36*t+.34*n,l=Math.sin(e+a)*c,h=.06+(s?.25:.5*t+.75*n)*Math.max(0,Math.cos(e+a))+.7*n*Math.max(0,-Math.sin(e+a));Bn(i,"thigh_"+r,Zr(l,o*(s?.08:.03))),Bn(i,"calf_"+r,Zr(l-h,o*.02)),Bn(i,"foot_"+r,di(0,-.95,-.3).add(new De(0,-.35*Math.max(0,-Math.sin(e+a))*(t+n),0)))}}function Jg(i,e,t,n,s){for(let[r,o,a]of[["l",1,0],["r",-1,Math.PI]]){let c=-Math.sin(e+a)*(.28*t+.45*n)+Math.sin(s*1.6)*.015,l=.18+.25*t+1.05*n;Bn(i,"upperarm_"+r,Zr(c,o*.2)),Bn(i,"lowerarm_"+r,Zr(c+l,o*.1)),Bn(i,"hand_"+r,Zr(c+l*.9,o*.06))}}var Lh=["spine_02","spine_03","neck_01","head","clavicle_l","clavicle_r","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r"],Pa=-.18,Dh=new De(0,1,0);function jg(i,e){let t=new Jr().setFromAxisAngle(Dh,-Pa).multiply(new Jr().setFromAxisAngle(gi,-e)),n=new De(0,1.38,0),s=r=>r.clone().sub(n).applyQuaternion(t).add(n);wn(i,"spine_02",Oh,-6*Math.PI/180),wn(i,"spine_03",gi,-e*.35),hf(i,"upperarm_r","lowerarm_r",s(di(-.035,-.5,1.405)),di(-.6,-.1,.9)),Bn(i,"hand_r",di(.02,-1,.03).applyQuaternion(t)),Yg(i,"hand_r",new De(0,1,0).applyQuaternion(t).applyQuaternion(i.group.quaternion)),hf(i,"upperarm_l","lowerarm_l",s(di(.005,-.47,1.385)),di(.7,-.1,.9)),Bn(i,"hand_l",di(-.55,-.8,-.05).applyQuaternion(t)),wn(i,"neck_01",gi,-e*.3),wn(i,"neck_01",Dh,-Pa*.45),wn(i,"head",Dh,-Pa*.4)}function Mf(i){let e=1e9;for(let t of["ball_l","ball_r","foot_l","foot_r"]){let n=i.rig.B[t];n&&(n.getWorldPosition(or),e=Math.min(e,or.y-i.group.position.y))}return i.restMin-e}function Sf(i,e){i.updateMatrixWorld(!0);let t=1e9;for(let n of["ball_l","ball_r","foot_l","foot_r"]){let s=e.B[n];s&&(s.getWorldPosition(or),t=Math.min(t,or.y-i.position.y))}return t}var Qg=new ya,bf=i=>new Promise((e,t)=>Qg.parse(i,"",e,t));async function e4(){if(re.droppedGLB)return re.droppedGLB;if(location.protocol.startsWith("http"))try{let i=await fetch("character/survivor.glb?v=1");if(i.ok)return re.charSource="character/survivor.glb (http)",await i.arrayBuffer()}catch{}if(window.A1_SURVIVOR_GLB_B64)return re.charSource="character/survivor.glb.js (embedded)",Vg(window.A1_SURVIVOR_GLB_B64);throw new Error("Character file missing. Expected character/survivor.glb.js next to index.html.")}var k={group:new tn,rig:null,restMin:0,pos:new De,vel:new De,heading:Math.PI,hp:100,ammo:12,reserve:48,reloadT:0,ph:0,idleT:0,aimT:0,fireCd:0,raiseT:0,speed:0,alive:!0,groundOff:0};Dt.add(k.group);var Da=null,Kr=null;async function Ef(i){let e=await bf(i);k.model&&k.group.remove(k.model),k.model=e.scene,k.group.add(e.scene),k.rig=yf(e.scene),Da=null,Kr=null;let t=0;e.scene.traverse(r=>{if(r.isMesh){t+=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3,r.castShadow=!0;let o=Array.isArray(r.material)?r.material:[r.material];for(let a of o)a.transparent&&a.map&&/hair/i.test(a.name)&&(a.alphaTest=.35,a.transparent=!1,a.depthWrite=!0,a.alphaToCoverage=!0,a.needsUpdate=!0),a.envMapIntensity!==void 0&&(a.envMapIntensity=0)}/^Pistol/i.test(r.name)&&(Da=r),/^HolsterPistol|^HolsterGrip/i.test(r.name)&&(Kr=Kr||r)}),re.playerTris=Math.round(t);let n=k.group.quaternion.clone(),s=k.group.position.clone();k.group.quaternion.identity(),k.group.position.set(0,0,0),Gh(k.rig),k.restMin=Sf(k.group,k.rig),k.group.quaternion.copy(n),k.group.position.copy(s)}var Bh=null,zn=[];async function t4(){Bh=(await bf(await(await fetch("character/zombie.glb?v=1")).arrayBuffer())).scene,Bh.traverse(e=>{if(e.isMesh){let t=e.material,n=new Un({color:t.color});e.material=n}})}function n4(){let i=[];for(let e of It.roads)for(let t=0;t<e.pts.length-1;t++){let n=e.pts[t],s=e.pts[t+1],r=Math.hypot(s[0]-n[0],s[1]-n[1]);for(let o=0;o<r;o+=4){let a=o/r,c=n[0]+(s[0]-n[0])*a-Oe,l=n[1]+(s[1]-n[1])*a-Pe;Math.hypot(c,l)<kr-5&&i.push([c,l])}}return i}var zh=[];function i4(i){let e=Zd(Bh),t=new tn;t.add(e),t.rotation.order="YXZ",Dt.add(t);let n=.94+.05*(i%3);e.scale.setScalar(n);let s=yf(e);e.traverse(o=>{o.isMesh&&(o.material=o.material.clone())});let r={group:t,model:e,rig:s,restMin:0,pos:new De,heading:0,hp:2,ph:Math.random()*6,speed:.5+Math.random()*.35,state:"walk",deadT:0,attackT:0,flinch:0,seed:i,reach:i%2};return r.restMin=Sf(t,s),zn.push(r),r}function jr(i,e,t){i.pos.set(e,Hr(e,t),t),i.hp=2,i.state="walk",i.deadT=0,i.attackT=0,i.flinch=0,i.group.rotation.set(0,0,0),i.group.visible=!0,i.heading=Math.atan2(k.pos.x-e,k.pos.z-t),i.speed=(.26+Math.random()*.12)*s4(),i.model.traverse(n=>{n.isMesh&&(n.material.transparent=!1,n.material.opacity=1)})}function s4(){return 1+.45*Nt(re.kills/6,0,1)}function r4(){return 4+Math.min(4,Math.floor(re.kills/2))}function o4(i){i.waiting=!1;for(let e=0;e<60;e++){let t=zh[Math.random()*zh.length|0],n=Math.hypot(t[0]-k.pos.x,t[1]-k.pos.z);if(n>30&&n<65){jr(i,t[0]+(Math.random()-.5)*3,t[1]+(Math.random()-.5)*3);return}}jr(i,k.pos.x+40,k.pos.z-40)}var Yt={},Na=0,Ua=0,ka=!1,rr=!1,Xr=!1,$r=!1;addEventListener("keydown",i=>{Yt[i.code]=!0,i.code==="KeyR"&&(Xr=!0),i.code==="KeyF"&&g4(),i.code==="KeyG"&&m4(),i.code==="Enter"&&(re.state==="start"||re.state==="over"||re.state==="paused")&&eo(),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{Yt[i.code]=!1});addEventListener("blur",()=>{for(let i in Yt)Yt[i]=!1;ka=!1});pi.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());pi.addEventListener("mousedown",i=>{if(!(Fe.supported&&Fe.recentTouch())&&re.state==="play"){if(!$r&&pi.requestPointerLock)try{let e=pi.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}i.button===0&&(rr=!0),i.button===2&&(ka=!0)}});addEventListener("mouseup",i=>{i.button===2&&(ka=!1)});var Tf=0;addEventListener("mousemove",i=>{!$r||performance.now()-Tf<150||(Na+=Nt(i.movementX||0,-150,150),Ua+=Nt(i.movementY||0,-150,150))});document.addEventListener("pointerlockchange",()=>{$r=document.pointerLockElement===pi,Tf=performance.now(),Na=Ua=0,!$r&&re.state==="play"&&re.everLocked&&Cf(),$r&&(re.everLocked=!0)});addEventListener("dragover",i=>i.preventDefault());addEventListener("drop",async i=>{i.preventDefault();let e=i.dataTransfer.files[0];if(!e||!/\.glb$/i.test(e.name))return;let t=await e.arrayBuffer();try{re.droppedGLB=t,await Ef(t),re.charSource="dropped: "+e.name,ar("Character loaded: "+e.name)}catch{ar("Could not load that .glb")}});var df={};function a4(){let i=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let o of i)if(o&&o.connected){e=o;break}if(re.pad=e?e.id:null,!e)return null;let t=o=>Math.abs(o)<.15?0:(o-Math.sign(o)*.15)/.85,n=o=>e.buttons[o]?e.buttons[o].value>.4||e.buttons[o].pressed:!1,s={mx:t(e.axes[0]||0),my:t(e.axes[1]||0),lx:t(e.axes[2]||0),ly:t(e.axes[3]||0),fire:n(7),aim:n(6),reload:n(2),run:n(4)||n(10),start:n(9)||n(0)},r=o=>s[o]&&!df[o];return s.fireEdge=r("fire"),s.reloadEdge=r("reload"),s.startEdge=r("start"),df={fire:s.fire,reload:s.reload,start:s.start},s}var $t={hpFill:it("hpFill"),hpNum:it("hpNum"),ammo:it("ammoNum"),reserve:it("ammoRes"),kills:it("kills"),elev:it("elev"),reticle:it("reticle"),hit:it("hitmark"),dmg:it("dmg"),reload:it("reloadMsg"),fps:it("fps")},Fa={};function pn(i,e,t){Fa[e]!==t&&(Fa[e]=t,i.textContent=t)}function ar(i){let e=it("toast");e.textContent=i,e.style.opacity=1,clearTimeout(ar.h),ar.h=setTimeout(()=>e.style.opacity=0,2200)}var ds=new Pi(new bt().setFromPoints([new De,new De]),new ss({color:16769952,transparent:!0,opacity:.9,fog:!1}));ds.frustumCulled=!1;ds.visible=!1;Dt.add(ds);function Af(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,i),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new En(t);return r.colorSpace=pt,r}var Vi=new Ii(new ni({map:Af("rgba(255,240,200,1)","rgba(255,160,40,0)"),blending:Qi,depthWrite:!1,fog:!1}));Vi.scale.setScalar(.28);Vi.visible=!1;Dt.add(Vi);var Qr=new ai(16760944,0,5,2);Dt.add(Qr);var Oa=[],c4=new ni({map:Af("rgba(70,10,8,0.95)","rgba(70,10,8,0)"),depthWrite:!1,transparent:!0});for(let i=0;i<16;i++){let e=new Ii(c4.clone());e.visible=!1,Dt.add(e),Oa.push({s:e,t:0,v:new De})}function l4(i){for(let e=0;e<4;e++){let t=Oa.find(n=>!n.s.visible)||Oa[0];t.s.visible=!0,t.t=0,t.s.position.copy(i),t.v.set((Math.random()-.5)*1.2,Math.random()*1.2,(Math.random()-.5)*1.2),t.s.scale.setScalar(.12)}}var qr=0,Yr=0,Ba=0,kh=0,Ne={yaw:0,pitch:-.08,dist:3.4};function wf(i){return i.set(-Math.sin(Ne.yaw)*Math.cos(Ne.pitch),Math.sin(Ne.pitch),-Math.cos(Ne.yaw)*Math.cos(Ne.pitch))}function za(i,e,t,n){let s=0,r=n;for(let[o,a,c,l]of[[i.x,e.x,t.minX,t.maxX],[i.y,e.y,t.minY,t.maxY],[i.z,e.z,t.minZ,t.maxZ]]){if(Math.abs(a)<1e-8){if(o<c||o>l)return 1/0;continue}let h=(c-o)/a,u=(l-o)/a;if(h>u&&([h,u]=[u,h]),s=Math.max(s,h),r=Math.min(r,u),s>r)return 1/0}return s}function h4(i){let e=ot.aspect;return e>=1.3?i:2*Math.atan(Math.tan(i*Math.PI/360)*1.3/e)*180/Math.PI}var u4=.045,d4=.66;function f4(i,e){let t=Ne.pitch-e;return i.set(-Math.sin(Ne.yaw)*Math.cos(t),Math.sin(t),-Math.cos(Ne.yaw)*Math.cos(t))}function Ha(i){let e=k.aimT,t=wf(new De),n=new De(Math.cos(Ne.yaw),0,-Math.sin(Ne.yaw)),s=Fe.supported&&ot.aspect<1,r=k.pos.clone().add(new De(0,fi(1.62,1.5,e),0)).addScaledVector(n,fi(.45,1.35,e)*(s?.56:Fe.supported&&ot.aspect<1.8?fi(1,d4,e):1)),o=fi(3.4,2.5,e);for(let h of An){let u=za(r,t.clone().negate(),h,o);u<o&&(o=Math.max(.6,u-.25))}for(let h of hs){let u=za(r,t.clone().negate(),h,o);u<o&&(o=Math.max(.6,u-.25))}Ne.curDist=o,ot.position.copy(r).addScaledVector(t,-o);let a=Hr(ot.position.x,ot.position.z)+.35;ot.position.y<a&&(ot.position.y=a);let c=s?f4(new De,u4):t;ot.lookAt(ot.position.clone().add(c));let l=h4(fi(62,50,e));Math.abs(ot.fov-l)>.01&&(ot.fov=l,ot.updateProjectionMatrix())}function Rf(){Fe.reset();let i=Ra(219)-2.6,e=219;k.pos.set(i-Oe,Vr(i-Oe,e-Pe),e-Pe),k.hp=100,k.ammo=12,k.reserve=48,k.reloadT=0,k.alive=!0,k.heading=Math.PI,k.speed=0,Ne.yaw=0,Ne.pitch=-.15,re.kills=0,re.shots=0,re.hits=0,re.time=0;let t=[[204.5,181],[211.5,166],[200.5,152],[219,190]];zn.forEach((n,s)=>{if(n.waiting=!1,s<t.length){let[r,o]=t[s];jr(n,r-Oe,o-Pe)}else jr(n,0,0),n.waiting=!0,n.state="dead",n.deadT=6,n.group.visible=!1}),re.opening=zn.map(n=>+n.pos.distanceTo(k.pos).toFixed(1))}function eo(){if(re.ready&&((re.state==="over"||re.state==="start")&&Rf(),re.state="play",it("overlay").classList.add("hidden"),it("pause").classList.add("hidden"),it("over").classList.add("hidden"),pi.requestPointerLock))try{let i=pi.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}function Cf(){re.state="paused",it("pause").classList.remove("hidden")}function p4(){re.state="over",k.alive=!1,document.exitPointerLock&&document.exitPointerLock(),it("overKills").textContent=re.kills,it("overTime").textContent=Math.floor(re.time)+" s",it("over").classList.remove("hidden")}it("startBtn").addEventListener("click",eo);it("resumeBtn").addEventListener("click",eo);it("restartBtn").addEventListener("click",eo);var La=Fe.supported?{low:{pr:1,shadow:0,snow:900},medium:{pr:2,shadow:1024,snow:1600},high:{pr:2,shadow:2048,snow:2600}}:{low:{pr:.75,shadow:0,snow:1200},medium:{pr:1,shadow:1024,snow:2500},high:{pr:1.5,shadow:2048,snow:4e3}},On="medium";try{On=localStorage.getItem("a1q")||"medium"}catch{}function Va(i){On=i;let e=La[i];try{localStorage.setItem("a1q",i)}catch{}Rn.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),Jt.castShadow=e.shadow>0,e.shadow&&(Jt.shadow.mapSize.set(e.shadow,e.shadow),Jt.shadow.map&&(Jt.shadow.map.dispose(),Jt.shadow.map=null)),Rn.shadowMap.enabled=e.shadow>0,Dt.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.needsUpdate=!0)}),us&&xf(e.snow),of(i),Wh(),document.querySelectorAll("[data-q]").forEach(t=>t.classList.toggle("on",t.dataset.q===i)),pn(it("qLabel"),"q","Graphics")}function m4(){let i=["low","medium","high"];Va(i[(i.indexOf(On)+1)%3]),ar("Graphics: "+On)}document.querySelectorAll("[data-q]").forEach(i=>i.addEventListener("click",e=>{e.stopPropagation(),Va(i.dataset.q)}));function g4(){$t.fps.classList.toggle("hidden")}function Wh(){let i=it("game"),e=i.clientWidth,t=i.clientHeight;Rn.setSize(e,t,!1),ot.aspect=e/t,ot.updateProjectionMatrix()}addEventListener("resize",Wh);function _4(){if(k.reloadT>0)return;if(k.ammo<=0){k.reserve>0?Hh():ar("Out of ammo");return}k.ammo--,k.fireCd=.2,k.raiseT=.7,re.shots++;let i=k.aimT>.8?0:.03,e=wf(new De);e.x+=(Math.random()-.5)*i,e.y+=(Math.random()-.5)*i,e.normalize();let t=ot.position.clone().addScaledVector(e,Math.max(0,(Ne.curDist||0)-.3)),n=60,s=null,r=!1;for(let l of An){let h=za(t,e,l,n);h<n&&(n=h)}for(let l of hs){let h=za(t,e,l,n);h<n&&(n=h)}let o=(l,h,u)=>{let d=h.clone().sub(l),f=t.clone().sub(l),p=e.dot(e),_=e.dot(d),g=d.dot(d),m=e.dot(f),v=d.dot(f),S=p*g-_*_,x=S>1e-8?(_*v-g*m)/S:0,A=S>1e-8?(p*v-_*m)/S:0;if(A=Nt(A,0,1),x=(_*A-m)/p,x<0)return 1/0;let w=t.clone().addScaledVector(e,x),b=l.clone().addScaledVector(d,A);return w.distanceTo(b)<u?x:1/0};for(let l of zn){if(l.state==="dead"||!l.group.visible)continue;let h=l.rig.B,u=h.head.getWorldPosition(new De).add(new De(0,.09,0)),d=h.neck_01.getWorldPosition(new De),f=h.pelvis.getWorldPosition(new De),p=h.foot_l.getWorldPosition(new De),_=h.foot_r.getWorldPosition(new De),g=p.add(_).multiplyScalar(.5),m=o(u,u,.15);m<n&&(n=m,s=l,r=!0);let v=o(f,d,.24);v<n&&(n=v,s=l,r=!1);let S=o(g,f,.2);S<n&&(n=S,s=l,r=!1)}let a=t.clone().addScaledVector(e,n);re.lastShot={best:+n.toFixed(2),hit:!!s,yaw:+Ne.yaw.toFixed(4),pitch:+Ne.pitch.toFixed(4),aimT:+k.aimT.toFixed(2)};let c=k.rig.B.hand_r.getWorldPosition(new De).addScaledVector(e,.3).add(new De(0,.04,0));ds.geometry.setFromPoints([c,a]),ds.visible=!0,qr=.06,Vi.position.copy(c),Vi.visible=!0,Vi.material.rotation=Math.random()*6,Qr.position.copy(c).addScaledVector(e,.4),Qr.intensity=2.5,Yr=.06,s&&(re.hits++,l4(a),Ba=.18,$t.hit.classList.toggle("head",r),s.hp-=r?2:1,s.flinch=.25,s.hp<=0&&x4(s)),k.ammo===0&&k.reserve>0&&setTimeout(()=>Hh(),250)}function Hh(){k.reloadT>0||k.ammo===12||k.reserve<=0||(k.reloadT=1.4)}function x4(i){i.state="dead",i.deadT=0,re.kills++,i.fall=Math.random()<.5?-1:1}var ff=performance.now(),Ia=0,Nh=0,y4=0;function If(i,e){for(let n of An){let s=Nt(i.x,n.minX,n.maxX),r=Nt(i.z,n.minZ,n.maxZ),o=i.x-s,a=i.z-r,c=o*o+a*a;if(c<e*e)if(c>1e-8){let l=Math.sqrt(c);i.x=s+o/l*e,i.z=r+a/l*e}else{let l=[[i.x-n.minX,-1,0],[n.maxX-i.x,1,0],[i.z-n.minZ,0,-1],[n.maxZ-i.z,0,1]].sort((h,u)=>h[0]-u[0]);i.x+=l[0][1]*(l[0][0]+e),i.z+=l[0][2]*(l[0][0]+e)}}for(let n of Gr){let s=i.x-n.x,r=i.z-n.z,o=e+n.r,a=s*s+r*r;if(a<o*o&&a>1e-8){let c=Math.sqrt(a);i.x=n.x+s/c*o,i.z=n.z+r/c*o}}for(let n of hs){let s=Nt(i.x,n.minX,n.maxX),r=Nt(i.z,n.minZ,n.maxZ),o=i.x-s,a=i.z-r,c=o*o+a*a;if(c<e*e)if(c>1e-8){let l=Math.sqrt(c);i.x=s+o/l*e,i.z=r+a/l*e}else{let l=[[i.x-n.minX,-1,0],[n.maxX-i.x,1,0],[i.z-n.minZ,0,-1],[n.maxZ-i.z,0,1]].sort((h,u)=>h[0]-u[0]);i.x+=l[0][1]*(l[0][0]+e),i.z+=l[0][2]*(l[0][0]+e)}}let t=Math.hypot(i.x,i.z);t>kr&&(i.x*=kr/t,i.z*=kr/t)}function Vh(i,e,t){let n=(e-i+Math.PI)%(2*Math.PI)-Math.PI;return n<-Math.PI&&(n+=2*Math.PI),i+n*t}function pf(i,e){let t=0,n=0;(Yt.KeyW||Yt.ArrowUp)&&(n-=1),(Yt.KeyS||Yt.ArrowDown)&&(n+=1),(Yt.KeyA||Yt.ArrowLeft)&&(t-=1),(Yt.KeyD||Yt.ArrowRight)&&(t+=1);let s=Yt.ShiftLeft||Yt.ShiftRight,r=ka||Yt.KeyQ||re.forceAim;if(e&&(t+=e.mx,n+=e.my,s=s||e.run,r=r||e.aim,Ne.yaw-=e.lx*2.6*i*(r?.55:1),Ne.pitch-=e.ly*1.8*i*(r?.55:1),e.fireEdge&&(rr=!0),e.reloadEdge&&(Xr=!0)),Fe.supported){t+=Fe.mx,n+=Fe.my,s=s||Fe.run,r=r||Fe.aim;let g=Fe.takeLook(),m=r?.0036:.0055;Ne.yaw-=g.x*m,Ne.pitch-=g.y*m,Fe.fireHeld&&(rr=!0),Fe.takeReload()&&(Xr=!0)}let o=r?.0013:.0022;Ne.yaw-=Na*o,Ne.pitch-=Ua*o,Na=Ua=0,Ne.pitch=Nt(Ne.pitch,-.6,.5);let a=Math.min(1,Math.hypot(t,n)),c=k.reloadT>0,l=a*(r?1.25:s?4.3:1.7);if(k.speed=fi(k.speed,l,1-Math.exp(-i*8)),a>.01){let g=new De(-Math.sin(Ne.yaw),0,-Math.cos(Ne.yaw)),m=new De(Math.cos(Ne.yaw),0,-Math.sin(Ne.yaw)),v=g.multiplyScalar(-n).addScaledVector(m,t).normalize();k.pos.addScaledVector(v,k.speed*i),!r&&k.raiseT<=0&&(k.heading=Vh(k.heading,Math.atan2(v.x,v.z),1-Math.exp(-i*10)))}if(k.aimT=Nt(k.aimT+((r||k.raiseT>0)&&!c?i*7:-i*6),0,1),(r||k.raiseT>0)&&(k.heading=Vh(k.heading,Ne.yaw+Math.PI-.035+Pa*Nt(k.aimT*1.5,0,1),1-Math.exp(-i*18))),If(k.pos,.35),k.pos.y=Vr(k.pos.x,k.pos.z),k.fireCd-=i,k.raiseT-=i,rr&&k.fireCd<=0&&(k.aimT<.5&&(k.raiseT=.7),_4()),rr=!1,Xr&&Hh(),Xr=!1,k.reloadT>0&&(k.reloadT-=i,k.reloadT<=0)){let g=12-k.ammo,m=Math.min(g,k.reserve);k.ammo+=m,k.reserve-=m}let h=Nt(k.speed/1.7,0,1),u=Nt((k.speed-1.7)/2.6,0,1),d=fi(1.35,2.3,u);k.ph+=i*k.speed/d*Math.PI*2,k.idleT+=i;let f=k.group;f.position.copy(k.pos),f.rotation.set(0,k.heading,0),f.updateMatrixWorld(!0);let p=k.rig;if(Gh(p),f.updateMatrixWorld(!0),wn({rig:p,group:f},"spine_01",gi,(5+9*u)*Math.PI/180*h),vf(k,k.ph,h,u,!1),Jg(k,k.ph,h,u,k.idleT),k.aimT>.001){let g=Lh.map(v=>p.B[v]?p.B[v].quaternion.clone():null);for(let v of Lh)p.B[v]&&p.B[v].quaternion.copy(p.rest[v]);f.updateMatrixWorld(!0),jg(k,Ne.pitch);let m=k.aimT*k.aimT*(3-2*k.aimT);Lh.forEach((v,S)=>{if(g[S]){let x=p.B[v].quaternion.clone();p.B[v].quaternion.copy(g[S]).slerp(x,m)}})}uf(k,"r",k.aimT>.3?.9:.45,.4),uf(k,"l",k.aimT>.3?.8:.45,.4),c&&wn(k,"hand_l",gi,Math.sin(k.reloadT*9)*.3),f.updateMatrixWorld(!0);let _=Mf(k);k.groundOff=fi(k.groundOff,_,1-Math.exp(-i*20)),f.position.y=k.pos.y+k.groundOff,Da&&(Da.visible=k.aimT>.35),Kr&&(Kr.visible=k.aimT<=.35)}function mf(i){for(let e of zn){let t=e.group;if(e.state==="dead"){e.deadT+=i;let c=Nt(e.deadT/.6,0,1);if(t.rotation.x=-e.fall*(Math.PI/2)*(c*c)*.97,t.position.y=e.pos.y+.1*c,e.deadT>4){let l=Nt((e.deadT-4)/1.5,0,1);t.position.y=e.pos.y-l*.5}e.deadT>5.5&&(t.visible=!1,e.deadT>8&&(zn.filter(h=>h!==e&&h.state!=="dead"&&!h.waiting).length<r4()?o4(e):(e.waiting=!0,e.deadT=6))),t.updateMatrixWorld(!0);continue}let n=k.pos.x-e.pos.x,s=k.pos.z-e.pos.z,r=Math.hypot(n,s),o=0;if(re.state==="play"&&k.alive&&r>1.05&&e.flinch<=0){let c=e.speed*(r<12?1.25:1);e.pos.x+=n/r*c*i,e.pos.z+=s/r*c*i,o=1,e.heading=Vh(e.heading,Math.atan2(n,s),1-Math.exp(-i*3))}for(let c of zn){if(c===e||c.state==="dead"||c.waiting)continue;let l=e.pos.x-c.pos.x,h=e.pos.z-c.pos.z,u=l*l+h*h;if(u<.64&&u>1e-6){let d=Math.sqrt(u),f=(.8-d)*.5;e.pos.x+=l/d*f,e.pos.z+=h/d*f}}If(e.pos,.3),e.pos.y=Hr(e.pos.x,e.pos.z),k.alive&&r<1.25&&re.state==="play"?(e.attackT+=i,e.attackT>1.2&&(e.attackT=0,k.hp=Math.max(0,k.hp-12),kh=.35,k.hp<=0&&p4())):e.attackT=Math.min(e.attackT,.6),e.flinch-=i,e.ph+=i*e.speed*3.2*(o?1:.3),t.position.copy(e.pos),t.rotation.set(e.flinch>0?-.18:0,e.heading,0),t.updateMatrixWorld(!0);let a=e;Gh(e.rig),t.updateMatrixWorld(!0),wn(a,"spine_02",gi,14*Math.PI/180),wn(a,"spine_01",Oh,Math.sin(e.ph)*.08),vf(a,e.ph,1,0,!0);for(let[c,l]of[["l",1],["r",-1]]){let u=((e.reach+(c==="l"?1:0))%2?.6:.15)+Math.sin(e.ph*.5+l)*.1+(r<3?.4:0);Bn(a,"upperarm_"+c,di(l*.25,-u,-1)),Bn(a,"lowerarm_"+c,di(l*.05,-.5-u,-.6))}wn(a,"neck_01",Oh,.2*Math.sin(e.seed+e.ph*.3)),wn(a,"head",gi,.15),t.updateMatrixWorld(!0),t.position.y=e.pos.y+Mf(e),t.updateMatrixWorld(!0)}}function v4(i){let e=re.state!=="play"&&re.state!=="paused";if(Fe.setVisible(re.state==="play"),Fa.hh!==e){Fa.hh=e;for(let n of["hpP","ammoP","killsP","elevP","reticle","reloadMsg"])it(n).classList.toggle("hidden",e)}$t.hpFill.style.width=k.hp+"%",pn($t.hpNum,"hp",String(Math.ceil(k.hp))),pn($t.ammo,"am",String(k.ammo)),pn($t.reserve,"rs","/ "+k.reserve),pn($t.kills,"k","Zombies down: "+re.kills);let t=Math.round((It.base+It.HREF+k.pos.y)*3.28084);pn($t.elev,"e","AREA 1  |  Elev "+t+" ft"),$t.reticle.classList.toggle("aim",k.aimT>.6),$t.reload.style.opacity=k.reloadT>0?1:k.ammo===0?.9:0,pn($t.reload,"rl",k.reloadT>0?"Reloading":k.reserve+k.ammo===0?"Out of ammo":"Press R to reload"),Ba-=i,$t.hit.style.opacity=Ba>0?1:0,kh-=i,$t.dmg.style.opacity=Math.max(0,kh*2.2)+(k.hp<30?.25:0)}function Pf(i){requestAnimationFrame(Pf);let e=(i-ff)/1e3,t=Math.min(.05,e);ff=i,Ia+=e,Nh++,re.frames++;let n=performance.now();if(Ia>=1&&(re.fps=Math.round(Nh/Ia*10)/10,Nh=0,Ia=0,pn($t.fps,"fps",re.fps+" fps")),!re.ready)return;let s=a4();s&&s.startEdge&&re.state!=="play"&&eo(),re.state==="play"?(y4+=t,re.time+=t,pf(t,s),mf(t)):(re.state==="start"&&(Ne.yaw+=t*.05),pf(t,null),mf(t)),Ha(t),qg(t,i/1e3),v4(t),re.fxHold&&(qr=.08,Yr=.08,Ba=.08,ds.visible=!0,Vi.visible=!0,Qr.intensity=2.5),qr>0&&(qr-=t,qr<=0&&(ds.visible=!1)),Yr>0&&(Yr-=t,Yr<=0&&(Vi.visible=!1,Qr.intensity=0));for(let o of Oa)o.s.visible&&(o.t+=t,o.s.position.addScaledVector(o.v,t),o.v.y-=t*3,o.s.scale.setScalar(.12+o.t*.5),o.s.material.opacity=Math.max(0,1-o.t*2.5),o.t>.4&&(o.s.visible=!1));Jt.position.copy(k.pos).addScaledVector(Xg,60),Jt.target.position.copy(k.pos),Jt.target.updateMatrixWorld();let r=performance.now();re.updMs=fi(re.updMs||0,r-n,.1),Rn.render(Dt,ot),re.calls=Rn.info.render.calls,re.tris=Rn.info.render.triangles,re.player={x:+k.pos.x.toFixed(2),z:+k.pos.z.toFixed(2),hp:k.hp,ammo:k.ammo,reserve:k.reserve,aimT:+k.aimT.toFixed(2)}}re.lookAtZombie=(i=0)=>{let e=zn.filter(s=>s.state!=="dead"&&s.group.visible);e.sort((s,r)=>s.pos.distanceTo(k.pos)-r.pos.distanceTo(k.pos));let t=re._target&&re._target.state!=="dead"?re._target:e[i];if(!t)return!1;let n=t.rig.B.spine_03.getWorldPosition(new De);for(let s=0;s<6;s++){Ha(0);let r=n.clone().sub(ot.position);Ne.yaw=Math.atan2(-r.x,-r.z),Ne.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}return!0};re.placeZombieAhead=(i=9,e=0)=>{let n=zn.filter(c=>c.state!=="dead")[0],s=new De(-Math.sin(Ne.yaw),0,-Math.cos(Ne.yaw)),r=new De(Math.cos(Ne.yaw),0,-Math.sin(Ne.yaw)),o=k.pos.x+s.x*i+r.x*e,a=k.pos.z+s.z*i+r.z*e;return jr(n,o,a),n.speed=.3,re._target=n,!0};re._player=k;re.setHP=i=>{k.hp=i};re._V3=De;re.proj=()=>{let i={},e=pi.clientWidth;for(let t of["pelvis","head","spine_03","hand_r","hand_l","upperarm_r","upperarm_l"]){let n=k.rig.B[t];if(!n)continue;let s=n.getWorldPosition(new De).project(ot);i[t]=[+((s.x+1)/2*100).toFixed(1),+((1-s.y)/2*100).toFixed(1)]}return i.aimT=+k.aimT.toFixed(2),i.heading=+k.heading.toFixed(3),i.yaw=+Ne.yaw.toFixed(3),i};re.camYP=()=>[+Ne.yaw.toFixed(4),+Ne.pitch.toFixed(4)];re.fire=()=>{rr=!0};re.zombieStates=()=>zn.map(i=>({state:i.state,hp:i.hp,d:+i.pos.distanceTo(k.pos).toFixed(1)}));re.setQuality=Va;re.bodyBox=()=>{k.group.updateMatrixWorld(!0),ot.updateMatrixWorld(!0);let i=1e9,e=-1e9,t=1e9,n=-1e9,s=new De;return k.group.traverse(r=>{if(!r.isMesh&&!r.isSkinnedMesh)return;let o=r.geometry.attributes.position,a=Math.max(1,Math.floor(o.count/3e3));for(let c=0;c<o.count;c+=a){r.isSkinnedMesh?r.getVertexPosition(c,s):s.fromBufferAttribute(o,c),s.applyMatrix4(r.matrixWorld).project(ot);let l=(s.x+1)/2*100,h=(1-s.y)/2*100;i=Math.min(i,l),e=Math.max(e,l),t=Math.min(t,h),n=Math.max(n,h)}}),{x0:+i.toFixed(1),x1:+e.toFixed(1),top:+t.toFixed(1),bot:+n.toFixed(1)}};re.bodyBoxX=()=>{k.group.updateMatrixWorld(!0),ot.updateMatrixWorld(!0);let i=[],e=[],t=new De;k.group.traverse(s=>{if(!s.isMesh&&!s.isSkinnedMesh)return;let r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)s.isSkinnedMesh?s.getVertexPosition(o,t):t.fromBufferAttribute(r,o),t.applyMatrix4(s.matrixWorld).project(ot),i.push((t.x+1)/2*100),e.push((1-t.y)/2*100)}),i.sort((s,r)=>s-r),e.sort((s,r)=>s-r);let n=(s,r)=>+s[Math.min(s.length-1,Math.floor(r*s.length))].toFixed(1);return{n:i.length,min:n(i,0),p01:n(i,.001),p1:n(i,.01),p99:n(i,.99),p999:n(i,.999),max:+i[i.length-1].toFixed(1),ymin:n(e,0),ymax:+e[e.length-1].toFixed(1)}};re.meshX=()=>{k.group.updateMatrixWorld(!0);let i=[],e=new De;return k.group.traverse(t=>{if(!t.isMesh&&!t.isSkinnedMesh)return;let n=t.geometry.attributes.position,s=1e9,r=-1e9;for(let o=0;o<n.count;o++){t.isSkinnedMesh?t.getVertexPosition(o,e):e.fromBufferAttribute(n,o),e.applyMatrix4(t.matrixWorld).project(ot);let a=(e.x+1)/2*100;s=Math.min(s,a),r=Math.max(r,a)}i.push([t.name||t.parent.name,n.count,+s.toFixed(1),+r.toFixed(1)])}),i};re.horizon=()=>{let i=ot;return+((1-new De(-Math.sin(Ne.yaw),0,-Math.cos(Ne.yaw)).multiplyScalar(5e3).add(ot.position).project(ot).y)/2*100).toFixed(1)};re.pause=()=>{re.state==="play"&&Cf()};re.touchState=()=>({supported:Fe.supported,mx:Fe.mx,my:Fe.my,run:Fe.run,aim:Fe.aim,fire:Fe.fireHeld});re.setView=(i,e,t,n)=>{k.pos.set(i,Vr(i,e),e),Ne.yaw=t,Ne.pitch=n,Ha(0)};re.worldInfo=()=>({tris:re.worldTris,trees:re.trees,cars:re.cars,mailboxes:re.mailboxes,fences:re.fences,fps:re.fps,calls:re.calls,quality:On});(async function(){try{Wh(),pn(it("loadMsg"),"lm","Building the street"),af(Dt,re,On),zh=n4(),pn(it("loadMsg"),"lm","Loading the survivor"),await Ef(await e4()),await t4();for(let e=0;e<8;e++)i4(e);xf(La[On]?La[On].snow:2500),Va(La[On]?On:"medium"),pn(it("loadMsg"),"lm","Preparing shaders"),Ha(0);try{Rn.compile(Dt,ot)}catch{}Rf(),Ne.yaw=.35,Ne.pitch=-.12,re.ready=!0,re.state="start",it("loading").classList.add("hidden"),it("startPanel").classList.remove("hidden")}catch(e){console.error(e),re.errors.push(String(e&&e.message||e)),pn(it("loadMsg"),"lm","Could not load: "+(e&&e.message))}})();requestAnimationFrame(Pf);})();
