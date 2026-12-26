(()=>{var nf=0,Th=1,sf=2;var Jo=1,rf=2,kn=3,Rn=0,Ut=1,Wt=2,mi=0,ys=1,bs=2,wh=3,Rh=4,of=5,Oi=100,af=101,cf=102,lf=103,hf=104,uf=200,df=201,ff=202,pf=203,$a=204,ja=205,mf=206,gf=207,_f=208,xf=209,yf=210,vf=211,Mf=212,Sf=213,bf=214,Qa=0,ec=1,tc=2,As=3,nc=4,ic=5,sc=6,rc=7,ll=0,Af=1,Ef=2,wn=0,Tf=1,wf=2,Rf=3,Cf=4,If=5,Pf=6,Lf=7,Ch="attached",Df="detached",qu=300,Es=301,Ts=302,oc=303,ac=304,$o=306,zi=1e3,Vn=1001,mr=1002,Ft=1003,hl=1004;var _s=1005;var Xt=1006,ur=1007;var Tn=1008;var Xn=1009,Yu=1010,Zu=1011,gr=1012,ul=1013,ki=1014,yn=1015,Sr=1016,dl=1017,fl=1018,ws=1020,Ku=35902,Ju=1021,$u=1022,an=1023,ju=1024,Qu=1025,vs=1026,Rs=1027,pl=1028,ml=1029,ed=1030,gl=1031;var _l=1033,go=33776,_o=33777,xo=33778,yo=33779,cc=35840,lc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,_c=37810,xc=37811,yc=37812,vc=37813,Mc=37814,Sc=37815,bc=37816,Ac=37817,Ec=37818,Tc=37819,wc=37820,Rc=37821,vo=36492,Cc=36494,Ic=36495,td=36283,Pc=36284,Lc=36285,Dc=36286;var Cs=2300,Is=2301,xa=2302,Ih=2400,Ph=2401,Lh=2402,Nf=2500;var nd=0,jo=1,br=2,Uf=3200,Ff=3201;var xl=0,Of=1,di="",dt="srgb",Ot="srgb-linear",Qo="linear",st="srgb";var ji=7680;var Dh=519,Bf=512,zf=513,kf=514,id=515,Hf=516,Vf=517,Gf=518,Wf=519,Nc=35044;var Nh="300 es",Gn=2e3,Mo=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,dr=Math.PI/180,Ps=180/Math.PI;function vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function yl(i,e){return(i%e+e)%e}function Xf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qf(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function Yf(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function Zf(i,e=1){return e-Math.abs(yl(i,e*2)-e)}function Kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $f(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jf(i,e){return i+Math.random()*(e-i)}function Qf(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(Uh=i);let e=Uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(i){return i*dr}function np(i){return i*Ps}function ip(i){return(i&i-1)===0&&i!==0}function sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sd={DEG2RAD:dr,RAD2DEG:Ps,generateUUID:vn,clamp:Nt,euclideanModulo:yl,mapLinear:Xf,inverseLerp:qf,lerp:fr,damp:Yf,pingpong:Zf,smoothstep:Kf,smootherstep:Jf,randInt:$f,randFloat:jf,randFloatSpread:Qf,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:it,denormalize:xn},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],S=s[4],y=s[7],L=s[2],w=s[5],R=s[8];return r[0]=o*_+a*M+c*L,r[3]=o*m+a*S+c*w,r[6]=o*f+a*y+c*R,r[1]=l*_+h*M+u*L,r[4]=l*m+h*S+u*w,r[7]=l*f+h*y+u*R,r[2]=d*_+p*M+g*L,r[5]=d*m+p*S+g*w,r[8]=d*f+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ya=new Be;function rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=_r("canvas");return i.style.display="block",i}var Fh={};function lr(i){i in Fh||(Fh[i]=!0,console.warn(i))}function cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function lp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var We={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?Qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],zh=[.3127,.329],kh=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Ot]:{primaries:Oh,whitePoint:zh,transfer:Qo,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:Oh,whitePoint:zh,transfer:st,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}});var Qi,Uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=_r("canvas")),Qi.width=e.width,Qi.height=e.height;let n=Qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(va(s[o].image)):r.push(va(s[o]))}else r=va(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,wt=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Xt,o=Tn,a=an,c=Xn,l=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vn(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=qu;wt.DEFAULT_ANISOTROPY=1;var je=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(p+1)/2,L=(f+1)/2,w=(h+d)/4,R=(u+_)/4,F=(g+m)/4;return S>y&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=R/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=F/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*_,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let L=Math.sqrt(S),w=Math.atan2(L,f*M);m=Math.sin(m*w)/L,a=Math.sin(a*w)/L}let y=a*M;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-a*p,e[t+2]=l*g+h*p+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ma=new I,Vh=new Qt,cn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),kr.subVectors(this.max,js),es.subVectors(e.a,js),ts.subVectors(e.b,js),ns.subVectors(e.c,js),oi.subVectors(ts,es),ai.subVectors(ns,ts),Ii.subVectors(es,ns);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ii.z,Ii.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ii.z,0,-Ii.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ii.y,Ii.x,0];return!Sa(t,es,ts,ns,kr)||(t=[1,0,0,0,1,0,0,0,1],!Sa(t,es,ts,ns,kr))?!1:(Hr.crossVectors(oi,ai),t=[Hr.x,Hr.y,Hr.z],Sa(t,es,ts,ns,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Nn=[new I,new I,new I,new I,new I,new I,new I,new I],mn=new I,zr=new cn,es=new I,ts=new I,ns=new I,oi=new I,ai=new I,Ii=new I,js=new I,kr=new I,Hr=new I,Pi=new I;function Sa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fp=new cn,Qs=new I,ba=new I,en=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ba)),this.expandByPoint(Qs.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new I,Aa=new I,Vr=new I,ci=new I,Ea=new I,Gr=new I,Ta=new I,Ls=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Aa.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Aa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=ci.dot(this.direction),c=-ci.dot(Vr),l=ci.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(Vr,d),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ea.subVectors(t,e),Gr.subVectors(n,e),Ta.crossVectors(Ea,Gr);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);let c=a*this.direction.dot(Gr.crossVectors(ci,Gr));if(c<0)return null;let l=a*this.direction.dot(Ea.cross(ci));if(l<0||c+l>o)return null;let h=-a*ci.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,mp)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),li.crossVectors(n,Jt),li.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),li.crossVectors(n,Jt)),li.normalize(),Wr.crossVectors(Jt,li),s[0]=li.x,s[4]=Wr.x,s[8]=Jt.x,s[1]=li.y,s[5]=Wr.y,s[9]=Jt.y,s[2]=li.z,s[6]=Wr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],S=n[7],y=n[11],L=n[15],w=s[0],R=s[4],F=s[8],A=s[12],b=s[1],C=s[5],T=s[9],D=s[13],k=s[2],q=s[6],G=s[10],j=s[14],W=s[3],se=s[7],fe=s[11],Se=s[15];return r[0]=o*w+a*b+c*k+l*W,r[4]=o*R+a*C+c*q+l*se,r[8]=o*F+a*T+c*G+l*fe,r[12]=o*A+a*D+c*j+l*Se,r[1]=h*w+u*b+d*k+p*W,r[5]=h*R+u*C+d*q+p*se,r[9]=h*F+u*T+d*G+p*fe,r[13]=h*A+u*D+d*j+p*Se,r[2]=g*w+_*b+m*k+f*W,r[6]=g*R+_*C+m*q+f*se,r[10]=g*F+_*T+m*G+f*fe,r[14]=g*A+_*D+m*j+f*Se,r[3]=M*w+S*b+y*k+L*W,r[7]=M*R+S*C+y*q+L*se,r[11]=M*F+S*T+y*G+L*fe,r[15]=M*A+S*D+y*j+L*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,S=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,L=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,w=t*M+n*S+s*y+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=M*R,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*R,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*R,e[4]=S*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*R,e[8]=y*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*R,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*f+t*a*f)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*R,e[12]=L*R,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,M=c*l,S=c*h,y=c*u,L=n.x,w=n.y,R=n.z;return s[0]=(1-(_+f))*L,s[1]=(p+y)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+S)*R,s[9]=(m-M)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(a===Gn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,p=(n+s)*h,g,_;if(a===Gn)g=(o+r)*u,_=-2*u;else if(a===Mo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new I,gn=new Ue,pp=new I(0,0,0),mp=new I(1,1,1),li=new I,Wr=new I,Jt=new I,Gh=new Ue,Wh=new Qt,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gp=0,Xh=new I,ss=new Qt,Fn=new Ue,Xr=new I,er=new I,_p=new I,xp=new Qt,qh=new I(1,0,0),Yh=new I(0,1,0),Zh=new I(0,0,1),Kh={type:"added"},yp={type:"removed"},rs={type:"childadded",child:null},wa={type:"childremoved",child:null},mt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Mn,n=new Qt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Be}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Zh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(er,Xr,this.up):Fn.lookAt(Xr,er,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Fn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};mt.DEFAULT_UP=new I(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new I,On=new I,Ra=new I,Bn=new I,os=new I,as=new I,Jh=new I,Ca=new I,Ia=new I,Pa=new I,La=new je,Da=new je,Na=new je,fi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),On.subVectors(n,t),Ra.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(On),c=_n.dot(Ra),l=On.dot(On),h=On.dot(Ra),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return La.setScalar(0),Da.setScalar(0),Na.setScalar(0),La.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(Na,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),On.subVectors(e,t),_n.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;os.subVectors(s,n),as.subVectors(r,n),Ca.subVectors(e,n);let c=os.dot(Ca),l=as.dot(Ca);if(c<=0&&l<=0)return t.copy(n);Ia.subVectors(e,s);let h=os.dot(Ia),u=as.dot(Ia);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(os,o);Pa.subVectors(e,r);let p=os.dot(Pa),g=as.dot(Pa);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(as,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Jh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Jh,a);let f=1/(m+_+d);return o=_*f,a=d*f,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=yl(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ua(o,r,e+1/3),this.g=Ua(o,r,e),this.b=Ua(o,r,e-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return We.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Nt(Dt.r*255,0,255))*65536+Math.round(Nt(Dt.g*255,0,255))*256+Math.round(Nt(Dt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=dt){We.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(qr);let n=fr(hi.h,qr.h,t),s=fr(hi.s,qr.s,t),r=fr(hi.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Me;Me.NAMES=od;var vp=0,Ht=class extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=vn(),this.name="",this.blending=ys,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=ja,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qt=class extends Ht{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new I,Yr=new Le,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}};var Eo=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=0,on=new Ue,Fa=new mt,cs=new I,$t=new cn,tr=new cn,Tt=new I,Mt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?To:Eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors($t.min,tr.min),$t.expandByPoint(Tt),Tt.addVectors($t.max,tr.max),$t.expandByPoint(Tt)):($t.expandByPoint(tr.min),$t.expandByPoint(tr.max))}$t.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(e,l),Tt.add(cs)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new I,c[F]=new I;let l=new I,h=new I,u=new I,d=new Le,p=new Le,g=new Le,_=new I,m=new I;function f(F,A,b){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[F].add(_),a[A].add(_),a[b].add(_),c[F].add(m),c[A].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,A=M.length;F<A;++F){let b=M[F],C=b.start,T=b.count;for(let D=C,k=C+T;D<k;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new I,y=new I,L=new I,w=new I;function R(F){L.fromBufferAttribute(s,F),w.copy(L);let A=a[F];S.copy(A),S.sub(L.multiplyScalar(L.dot(A))).normalize(),y.crossVectors(w,A);let C=y.dot(c[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,C)}for(let F=0,A=M.length;F<A;++F){let b=M[F],C=b.start,T=b.count;for(let D=C,k=C+T;D<k;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Ue,Li=new Ls,Zr=new en,jh=new I,Kr=new I,Jr=new I,$r=new I,Oa=new I,jr=new I,Qh=new I,Qr=new I,pt=class extends mt{constructor(e=new Mt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Oa.fromBufferAttribute(u,e),o?jr.addScaledVector(Oa,h):jr.addScaledVector(Oa.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(Zr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Zr,jh)===null||Li.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&($h.copy(r).invert(),Li.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,L=S;y<L;y+=3){let w=a.getX(y),R=a.getX(y+1),F=a.getX(y+2);s=eo(this,f,e,n,l,h,u,w,R,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=eo(this,o,e,n,l,h,u,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,L=S;y<L;y+=3){let w=y,R=y+1,F=y+2;s=eo(this,f,e,n,l,h,u,w,R,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=m,S=m+1,y=m+2;s=eo(this,o,e,n,l,h,u,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sp(i,e,t,n,s,r,o,a){let c;if(e.side===Ut?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Rn,a),c===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qr);return l<t.near||l>t.far?null:{distance:l,point:Qr.clone(),object:i}}function eo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Kr),i.getVertexPosition(c,Jr),i.getVertexPosition(l,$r);let h=Sp(i,e,t,n,Kr,Jr,$r,Qh);if(h){let u=new I;fi.getBarycoord(Qh,Kr,Jr,$r,u),s&&(h.uv=fi.getInterpolatedAttribute(s,a,c,l,u,new Le)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,c,l,u,new Le)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};fi.getNormal(Kr,Jr,$r,d.normal),h.face=d,h.barycoord=u}return h}var Hi=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,f,M,S,y,L,w,R,F,A){let b=y/R,C=L/F,T=y/2,D=L/2,k=w/2,q=R+1,G=F+1,j=0,W=0,se=new I;for(let fe=0;fe<G;fe++){let Se=fe*C-D;for(let He=0;He<q;He++){let rt=He*b-T;se[_]=rt*M,se[m]=Se*S,se[f]=k,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[f]=w>0?1:-1,h.push(se.x,se.y,se.z),u.push(He/R),u.push(1-fe/F),j+=1}}for(let fe=0;fe<F;fe++)for(let Se=0;Se<R;Se++){let He=d+Se+q*fe,rt=d+Se+q*(fe+1),Z=d+(Se+1)+q*(fe+1),te=d+(Se+1)+q*fe;c.push(He,rt,te),c.push(rt,Z,te),W+=6}a.addGroup(p,W,A),p+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Ap={clone:Ds,merge:kt},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ht{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new I,eu=new Le,tu=new Le,bt=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,hs=1,Bc=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bt(ls,hs,e,t);s.layers=this.layers,this.add(s);let r=new bt(ls,hs,e,t);r.layers=this.layers,this.add(r);let o=new bt(ls,hs,e,t);o.layers=this.layers,this.add(o);let a=new bt(ls,hs,e,t);a.layers=this.layers,this.add(a);let c=new bt(ls,hs,e,t);c.layers=this.layers,this.add(c);let l=new bt(ls,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ro=class extends wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:mi});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Xt),new Bc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ba=new I,wp=new I,Rp=new Be,Hn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ba.subVectors(n,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new en,to=new I,xr=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],M=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+o,d+h,m+g,y+M).normalize(),n[3].setComponents(c-o,d-h,m-g,y-M).normalize(),n[4].setComponents(c-a,d-u,m-_,y-S).normalize(),t===Gn)n[5].setComponents(c+a,d+u,m+_,y+S).normalize();else if(t===Mo)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cp(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ns=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let M=f*d-o;for(let S=0;S<l;S++){let y=S*u-r;g.push(y,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){let S=M+l*f,y=M+l*(f+1),L=M+1+l*(f+1),w=M+1+l*f;p.push(S,y,w),p.push(y,L,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,e1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,R1=`struct PhysicalMaterial {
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
}`,C1=`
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z1=`#if defined( USE_POINTS_UV )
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
#endif`,k1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Hp,bsdfs:Vp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:Kp,color_pars_fragment:Jp,color_pars_vertex:$p,color_vertex:jp,common:Qp,cube_uv_reflection_fragment:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:s1,emissivemap_pars_fragment:r1,colorspace_fragment:o1,colorspace_pars_fragment:a1,envmap_fragment:c1,envmap_common_pars_fragment:l1,envmap_pars_fragment:h1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:S1,envmap_vertex:d1,fog_vertex:f1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:x1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:v1,lights_pars_begin:M1,lights_toon_fragment:b1,lights_toon_pars_fragment:A1,lights_phong_fragment:E1,lights_phong_pars_fragment:T1,lights_physical_fragment:w1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:I1,lights_fragment_end:P1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:U1,map_fragment:F1,map_pars_fragment:O1,map_particle_fragment:B1,map_particle_pars_fragment:z1,metalnessmap_fragment:k1,metalnessmap_pars_fragment:H1,morphinstance_vertex:V1,morphcolor_vertex:G1,morphnormal_vertex:W1,morphtarget_pars_vertex:X1,morphtarget_vertex:q1,normal_fragment_begin:Y1,normal_fragment_maps:Z1,normal_pars_fragment:K1,normal_pars_vertex:J1,normal_vertex:$1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:_0,skinnormal_vertex:x0,specularmap_fragment:y0,specularmap_pars_fragment:v0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:b0,transmission_pars_fragment:A0,uv_pars_fragment:E0,uv_pars_vertex:T0,uv_vertex:w0,worldpos_vertex:R0,background_vert:C0,background_frag:I0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:K0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:em,meshtoon_vert:tm,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:cm},re={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},En={basic:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Me(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:kt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:kt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Me(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:kt([re.points,re.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:kt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:kt([re.common,re.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:kt([re.sprite,re.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:kt([re.common,re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:kt([re.lights,re.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};En.physical={uniforms:kt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var no={r:0,b:0,g:0},Ni=new Mn,lm=new Ue;function hm(i,e,t,n,s,r,o){let a=new Me(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function _(M){let S=!1,y=g(M);y===null?f(a,c):y&&y.isColor&&(f(y,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){let y=g(S);y&&(y.isCubeTexture||y.mapping===$o)?(h===void 0&&(h=new pt(new Hi(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ds(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(S.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(Ni)),h.material.toneMapped=We.getTransfer(y.colorSpace)!==st,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new Ns(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ds(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=We.getTransfer(y.colorSpace)!==st,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,S){M.getRGB(no,ad(i)),n.buffers.color.setClear(no.r,no.g,no.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(a,c)},render:_,addToRenderList:m}}function um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,T,D,k){let q=!1,G=u(D,T,C);r!==G&&(r=G,l(r.object)),q=p(b,D,T,k),q&&g(b,D,T,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(b,C,T,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,T){let D=T.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let q=k[C.id];q===void 0&&(q={},k[C.id]=q);let G=q[D];return G===void 0&&(G=d(c()),q[D]=G),G}function d(b){let C=[],T=[],D=[];for(let k=0;k<t;k++)C[k]=0,T[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:D,object:b,attributes:{},index:null}}function p(b,C,T,D){let k=r.attributes,q=C.attributes,G=0,j=T.getAttributes();for(let W in j)if(j[W].location>=0){let fe=k[W],Se=q[W];if(Se===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(b,C,T,D){let k={},q=C.attributes,G=0,j=T.getAttributes();for(let W in j)if(j[W].location>=0){let fe=q[W];fe===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));let Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),k[W]=Se,G++}r.attributes=k,r.attributesNum=G,r.index=D}function _(){let b=r.newAttributes;for(let C=0,T=b.length;C<T;C++)b[C]=0}function m(b){f(b,0)}function f(b,C){let T=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;T[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),k[b]!==C&&(i.vertexAttribDivisor(b,C),k[b]=C)}function M(){let b=r.newAttributes,C=r.enabledAttributes;for(let T=0,D=C.length;T<D;T++)C[T]!==b[T]&&(i.disableVertexAttribArray(T),C[T]=0)}function S(b,C,T,D,k,q,G){G===!0?i.vertexAttribIPointer(b,C,T,k,q):i.vertexAttribPointer(b,C,T,D,k,q)}function y(b,C,T,D){_();let k=D.attributes,q=T.getAttributes(),G=C.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let se=k[j];if(se===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let fe=se.normalized,Se=se.itemSize,He=e.get(se);if(He===void 0)continue;let rt=He.buffer,Z=He.type,te=He.bytesPerElement,ve=Z===i.INT||Z===i.UNSIGNED_INT||se.gpuType===ul;if(se.isInterleavedBufferAttribute){let ce=se.data,Re=ce.stride,Ne=se.offset;if(ce.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)f(W.location+Ve,ce.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ve=0;Ve<W.locationSize;Ve++)S(W.location+Ve,Se/W.locationSize,Z,fe,Re*te,(Ne+Se/W.locationSize*Ve)*te,ve)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)f(W.location+ce,se.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ce=0;ce<W.locationSize;ce++)S(W.location+ce,Se/W.locationSize,Z,fe,Se*te,Se/W.locationSize*ce*te,ve)}}else if(G!==void 0){let fe=G[j];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}M()}function L(){F();for(let b in n){let C=n[b];for(let T in C){let D=C[T];for(let k in D)h(D[k].object),delete D[k];delete C[T]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let T in C){let D=C[T];for(let k in D)h(D[k].object),delete D[k];delete C[T]}delete n[b.id]}function R(b){for(let C in n){let T=n[C];if(T[b.id]===void 0)continue;let D=T[b.id];for(let k in D)h(D[k].object),delete D[k];delete T[b.id]}}function F(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function dm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yn&&!F)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:L,maxSamples:w}}function pm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,S=M*4,y=f.clippingState||null;c.value=y,y=h(g,d,S,p);for(let L=0;L!==S;++L)y[L]=t[L];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==_;++S,y+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mm(i){let e=new WeakMap;function t(o,a){return a===oc?o.mapping=Es:a===ac&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===ac)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Us=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,nu=[.125,.215,.35,.446,.526,.582],Bi=20,za=new Us,iu=new Me,ka=null,Ha=0,Va=0,Ga=!1,Fi=(1+Math.sqrt(5))/2,us=1/Fi,su=[new I(-Fi,us,0),new I(Fi,us,0),new I(-us,0,Fi),new I(us,0,Fi),new I(0,Fi,-us),new I(0,Fi,us),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ka=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Ha,Va),this._renderer.xr.enabled=Ga,e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Sr,format:an,colorSpace:Ot,depthBuffer:!1},s=ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=_m(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,za)}_sceneToCubeUV(e,t,n,s){let a=new bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(iu),h.toneMapping=wn,h.autoClear=!1;let p=new qt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new pt(new Hi,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(iu),_=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):M===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let S=this._cubeSize;io(s,M*S,f>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;io(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,za)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let f=[],M=0;for(let R=0;R<Bi;++R){let F=R/_,A=Math.exp(-F*F/2);f.push(A),R===0?M+=A:R<m&&(M+=2*A)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],L=3*y*(s>S-xs?s-S+xs:0),w=4*(this._cubeSize-y);io(t,L,w,3*y,2*y),c.setRenderTarget(t),c.render(u,za)}};function gm(i){let e=[],t=[],n=[],s=i,r=i-xs+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xs?c=nu[o-i+xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,F=w>2?0:-1,A=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];M.set(A,_*g*w),S.set(d,m*g*w);let b=[w,w,w,w,w,w];y.set(b,f*g*w)}let L=new Mt;L.setAttribute("position",new vt(M,_)),L.setAttribute("uv",new vt(S,m)),L.setAttribute("faceIndex",new vt(y,f)),e.push(L),s>xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ru(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function io(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _m(i,e,t){let n=new Float32Array(Bi),s=new I(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ou(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function au(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oc||c===ac,h=c===Es||c===Ts;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Co(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Co(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let S=0,y=M.length;S<y;S+=3){let L=M[S+0],w=M[S+1],R=M[S+2];d.push(L,w,w,R,R,L)}}else if(g!==void 0){let M=g.array;_=g.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let L=S+0,w=S+1,R=S+2;d.push(L,w,w,R,R,L)}}else return;let m=new(rd(d)?To:Eo)(d,1);m.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){let n=new WeakMap,s=new je;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*L*4*u),R=new bo(w,y,L,u);R.type=yn,R.needsUpdate=!0;let F=S*4;for(let b=0;b<u;b++){let C=m[b],T=f[b],D=M[b],k=y*L*4*b;for(let q=0;q<C.count;q++){let G=q*F;p===!0&&(s.fromBufferAttribute(C,q),w[k+G+0]=s.x,w[k+G+1]=s.y,w[k+G+2]=s.z,w[k+G+3]=0),g===!0&&(s.fromBufferAttribute(T,q),w[k+G+4]=s.x,w[k+G+5]=s.y,w[k+G+6]=s.z,w[k+G+7]=0),_===!0&&(s.fromBufferAttribute(D,q),w[k+G+8]=s.x,w[k+G+9]=s.y,w[k+G+10]=s.z,w[k+G+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Le(y,L)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Am(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Io=class extends wt{constructor(e,t,n,s,r,o,a,c,l,h=vs){if(h!==vs&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=ki),n===void 0&&h===Rs&&(n=ws),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ft,this.minFilter=c!==void 0?c:Ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ld=new wt,cu=new Io(1,1),hd=new bo,ud=new Oc,dd=new Ro,lu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=hu[e];t===void 0&&(t=new Int32Array(e),hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),Et(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),Et(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Et(t,n)}}function Lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=id,r=cu):r=ld,t.setTexture2D(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dd,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function Wm(i){switch(i){case 5126:return Em;case 35664:return Tm;case 35665:return wm;case 35666:return Rm;case 35674:return Cm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function qm(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ym(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Km(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jm(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function e2(i,e){i.uniform3iv(this.addr,e)}function t2(i,e){i.uniform4iv(this.addr,e)}function n2(i,e){i.uniform1uiv(this.addr,e)}function i2(i,e){i.uniform2uiv(this.addr,e)}function s2(i,e){i.uniform3uiv(this.addr,e)}function r2(i,e){i.uniform4uiv(this.addr,e)}function o2(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ld,r[o])}function a2(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ud,r[o])}function c2(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dd,r[o])}function l2(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function h2(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Km;case 35675:return Jm;case 35676:return $m;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h2(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function pu(i,e){i.seq.push(e),i.map[e.id]=e}function u2(i,e,t){let n=i.name,s=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pu(t,l===void 0?new kc(a,i,e):new Hc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vc(a),pu(t,u)),t=u}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);u2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d2=37297,f2=0;function p2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gu=new Be;function m2(i){We._getMatrix(gu,We.workingColorSpace,i);let e=`mat3( ${gu.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+p2(i.getShaderSource(e),o)}else return s}function g2(i,e){let t=m2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _2(i,e){let t;switch(e){case Tf:t="Linear";break;case wf:t="Reinhard";break;case Rf:t="Cineon";break;case Cf:t="ACESFilmic";break;case Pf:t="AgX";break;case Lf:t="Neutral";break;case If:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new I;function x2(){We.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function v2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function hr(i){return i!==""}function xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(S2,A2)}var b2=new Map;function A2(i,e){let t=ke[e];if(t===void 0){let n=b2.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gc(t)}var E2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(E2,T2)}function T2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function w2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function R2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case $o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function I2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Ef:e="ENVMAP_BLENDING_ADD";break}return e}function P2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=w2(t),l=R2(t),h=C2(t),u=I2(t),d=P2(t),p=y2(t),g=v2(r),_=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hr).join(`
`),f.length>0&&(f+=`
`)):(m=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),f=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?ke.tonemapping_pars_fragment:"",t.toneMapping!==wn?_2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,g2("linearToOutputTexel",t.outputColorSpace),x2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),o=Gc(o),o=xu(o,t),o=yu(o,t),a=Gc(a),a=xu(a,t),a=yu(a,t),o=vu(o),a=vu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+m+o,y=M+f+a,L=mu(s,s.VERTEX_SHADER,S),w=mu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(L).trim(),k=s.getShaderInfoLog(w).trim(),q=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,w);else{let j=_u(s,L,"vertex"),W=_u(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+T+`
`+j+`
`+W)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(D===""||k==="")&&(G=!1);G&&(C.diagnostics={runnable:q,programLog:T,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(L),s.deleteShader(w),F=new Ss(s,_),A=M2(s,_)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,d2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}var D2=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=D2++,this.code=e,this.usedTimes=0}};function N2(i,e,t,n,s,r,o){let a=new Ao,c=new Wc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,b,C,T,D){let k=T.fog,q=D.geometry,G=A.isMeshStandardMaterial?T.environment:null,j=(A.isMeshStandardMaterial?t:e).get(A.envMap||G),W=j&&j.mapping===$o?j.image.height:null,se=g[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=fe!==void 0?fe.length:0,He=0;q.morphAttributes.position!==void 0&&(He=1),q.morphAttributes.normal!==void 0&&(He=2),q.morphAttributes.color!==void 0&&(He=3);let rt,Z,te,ve;if(se){let nt=En[se];rt=nt.vertexShader,Z=nt.fragmentShader}else rt=A.vertexShader,Z=A.fragmentShader,c.update(A),te=c.getVertexShaderID(A),ve=c.getFragmentShaderID(A);let ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,Ve=D.isBatchedMesh===!0,gt=!!A.map,Ze=!!A.matcap,yt=!!j,O=!!A.aoMap,sn=!!A.lightMap,Xe=!!A.bumpMap,qe=!!A.normalMap,Te=!!A.displacementMap,lt=!!A.emissiveMap,Ee=!!A.metalnessMap,E=!!A.roughnessMap,x=A.anisotropy>0,z=A.clearcoat>0,K=A.dispersion>0,$=A.iridescence>0,Y=A.sheen>0,be=A.transmission>0,le=x&&!!A.anisotropyMap,pe=z&&!!A.clearcoatMap,Ke=z&&!!A.clearcoatNormalMap,Q=z&&!!A.clearcoatRoughnessMap,me=$&&!!A.iridescenceMap,we=$&&!!A.iridescenceThicknessMap,Ce=Y&&!!A.sheenColorMap,ge=Y&&!!A.sheenRoughnessMap,Ye=!!A.specularMap,ze=!!A.specularColorMap,ot=!!A.specularIntensityMap,P=be&&!!A.transmissionMap,ae=be&&!!A.thicknessMap,X=!!A.gradientMap,J=!!A.alphaMap,de=A.alphaTest>0,he=!!A.alphaHash,Fe=!!A.extensions,xt=wn;A.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Pt={shaderID:se,shaderType:A.type,shaderName:A.name,vertexShader:rt,fragmentShader:Z,defines:A.defines,customVertexShaderID:te,customFragmentShaderID:ve,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ot,alphaToCoverage:!!A.alphaToCoverage,map:gt,matcap:Ze,envMap:yt,envMapMode:yt&&j.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:sn,bumpMap:Xe,normalMap:qe,displacementMap:d&&Te,emissiveMap:lt,normalMapObjectSpace:qe&&A.normalMapType===Of,normalMapTangentSpace:qe&&A.normalMapType===xl,metalnessMap:Ee,roughnessMap:E,anisotropy:x,anisotropyMap:le,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:Ke,clearcoatRoughnessMap:Q,dispersion:K,iridescence:$,iridescenceMap:me,iridescenceThicknessMap:we,sheen:Y,sheenColorMap:Ce,sheenRoughnessMap:ge,specularMap:Ye,specularColorMap:ze,specularIntensityMap:ot,transmission:be,transmissionMap:P,thicknessMap:ae,gradientMap:X,opaque:A.transparent===!1&&A.blending===ys&&A.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:he,combine:A.combine,mapUv:gt&&_(A.map.channel),aoMapUv:O&&_(A.aoMap.channel),lightMapUv:sn&&_(A.lightMap.channel),bumpMapUv:Xe&&_(A.bumpMap.channel),normalMapUv:qe&&_(A.normalMap.channel),displacementMapUv:Te&&_(A.displacementMap.channel),emissiveMapUv:lt&&_(A.emissiveMap.channel),metalnessMapUv:Ee&&_(A.metalnessMap.channel),roughnessMapUv:E&&_(A.roughnessMap.channel),anisotropyMapUv:le&&_(A.anisotropyMap.channel),clearcoatMapUv:pe&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(A.sheenRoughnessMap.channel),specularMapUv:Ye&&_(A.specularMap.channel),specularColorMapUv:ze&&_(A.specularColorMap.channel),specularIntensityMapUv:ot&&_(A.specularIntensityMap.channel),transmissionMapUv:P&&_(A.transmissionMap.channel),thicknessMapUv:ae&&_(A.thicknessMap.channel),alphaMapUv:J&&_(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||x),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(gt||J),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:gt&&A.map.isVideoTexture===!0&&We.getTransfer(A.map.colorSpace)===st,decodeVideoTextureEmissive:lt&&A.emissiveMap.isVideoTexture===!0&&We.getTransfer(A.emissiveMap.colorSpace)===st,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Wt,flipSided:A.side===Ut,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Fe&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&A.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function f(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)b.push(C),b.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(M(b,A),S(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function M(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function S(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let b=g[A.type],C;if(b){let T=En[b];C=Ap.clone(T.uniforms)}else C=A.uniforms;return C}function L(A,b){let C;for(let T=0,D=h.length;T<D;T++){let k=h[T];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new L2(i,b,A,r),h.push(C)),C}function w(A){if(--A.usedTimes===0){let b=h.indexOf(A);h[b]=h[h.length-1],h.pop(),A.destroy()}}function R(A){c.remove(A)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:L,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:F}}function U2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function a(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||F2),n.length>1&&n.sort(d||Su),s.length>1&&s.sort(d||Su)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function O2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bu,i.set(n,[o])):s>=r.length?(o=new bu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Me};break;case"SpotLight":t={position:new I,direction:new I,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function z2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k2=0;function H2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V2(i){let e=new B2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ue,o=new Ue;function a(l){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,S=0,y=0,L=0,w=0,R=0;l.sort(H2);for(let A=0,b=l.length;A<b;A++){let C=l[A],T=C.color,D=C.intensity,k=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=T.r*D,u+=T.g*D,d+=T.b*D;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],D);R++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=G,p++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(T).multiplyScalar(D),G.distance=k,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;let j=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,j.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=q,y++}_++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(T).multiplyScalar(D),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(D),G.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==M||F.numPointShadows!==S||F.numSpotShadows!==y||F.numSpotMaps!==L||F.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,F.directionalLength=p,F.pointLength=g,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=M,F.numPointShadows=S,F.numSpotShadows=y,F.numSpotMaps=L,F.numLightProbes=R,n.version=k2++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let S=l[f];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Au(i){let e=new V2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Au(i),e.set(s,[a])):r>=o.length?(a=new Au(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qc=class extends Ht{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends Ht{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},W2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`;function q2(i,e,t){let n=new xr,s=new Le,r=new Le,o=new je,a=new qc({depthPacking:Ff}),c=new Yc,l={},h=t.maxTextureSize,u={[Rn]:Ut,[Ut]:Rn,[Wt]:Wt},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:W2,fragmentShader:X2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let f=this.type;this.render=function(w,R,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let A=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),T=i.state;T.setBlending(mi),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let D=f!==kn&&this.type===kn,k=f===kn&&this.type!==kn;for(let q=0,G=w.length;q<G;q++){let j=w[q],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();if(s.multiply(se),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,W.mapSize.y=r.y)),W.map===null||D===!0||k===!0){let Se=this.type!==kn?{minFilter:Ft,magFilter:Ft}:{};W.map!==null&&W.map.dispose(),W.map=new qn(s.x,s.y,Se),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let fe=W.getViewportCount();for(let Se=0;Se<fe;Se++){let He=W.getViewport(Se);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),T.viewport(o),W.updateMatrices(j,Se),n=W.getFrustum(),y(R,F,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&M(W,F),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,C)};function M(w,R){let F=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,F,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,F,p,_,null)}function S(w,R,F,A){let b=null,C=F.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=F.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let T=b.uuid,D=R.uuid,k=l[T];k===void 0&&(k={},l[T]=k);let q=k[D];q===void 0&&(q=b.clone(),k[D]=q,R.addEventListener("dispose",L)),b=q}if(b.visible=R.visible,b.wireframe=R.wireframe,A===kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let T=i.properties.get(b);T.light=F}return b}function y(w,R,F,A,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let q=D.groups;for(let G=0,j=q.length;G<j;G++){let W=q[G],se=k[W.materialIndex];if(se&&se.visible){let fe=S(w,se,A,b);w.onBeforeShadow(i,w,R,F,D,fe,W),i.renderBufferDirect(F,null,D,fe,w,W),w.onAfterShadow(i,w,R,F,D,fe,W)}}}else if(k.visible){let q=S(w,k,A,b);w.onBeforeShadow(i,w,R,F,D,q,null),i.renderBufferDirect(F,null,D,q,w,null),w.onAfterShadow(i,w,R,F,D,q,null)}}let T=w.children;for(let D=0,k=T.length;D<k;D++)y(T[D],R,F,A,b)}function L(w){w.target.removeEventListener("dispose",L);for(let F in l){let A=l[F],b=w.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var Y2={[Qa]:ec,[tc]:sc,[nc]:rc,[As]:ic,[ec]:Qa,[sc]:tc,[rc]:nc,[ic]:As};function Z2(i,e){function t(){let P=!1,ae=new je,X=null,J=new je(0,0,0,0);return{setMask:function(de){X!==de&&!P&&(i.colorMask(de,de,de,de),X=de)},setLocked:function(de){P=de},setClear:function(de,he,Fe,xt,Pt){Pt===!0&&(de*=xt,he*=xt,Fe*=xt),ae.set(de,he,Fe,xt),J.equals(ae)===!1&&(i.clearColor(de,he,Fe,xt),J.copy(ae))},reset:function(){P=!1,X=null,J.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,X=null,J=null,de=null;return{setReversed:function(he){if(ae!==he){let Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let xt=de;de=null,this.setClear(xt)}ae=he},getReversed:function(){return ae},setTest:function(he){he?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(he){X!==he&&!P&&(i.depthMask(he),X=he)},setFunc:function(he){if(ae&&(he=Y2[he]),J!==he){switch(he){case Qa:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=he}},setLocked:function(he){P=he},setClear:function(he){de!==he&&(ae&&(he=1-he),i.clearDepth(he),de=he)},reset:function(){P=!1,X=null,J=null,de=null,ae=!1}}}function s(){let P=!1,ae=null,X=null,J=null,de=null,he=null,Fe=null,xt=null,Pt=null;return{setTest:function(nt){P||(nt?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!P&&(i.stencilMask(nt),ae=nt)},setFunc:function(nt,fn,Ln){(X!==nt||J!==fn||de!==Ln)&&(i.stencilFunc(nt,fn,Ln),X=nt,J=fn,de=Ln)},setOp:function(nt,fn,Ln){(he!==nt||Fe!==fn||xt!==Ln)&&(i.stencilOp(nt,fn,Ln),he=nt,Fe=fn,xt=Ln)},setLocked:function(nt){P=nt},setClear:function(nt){Pt!==nt&&(i.clearStencil(nt),Pt=nt)},reset:function(){P=!1,ae=null,X=null,J=null,de=null,he=null,Fe=null,xt=null,Pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,S=null,y=null,L=null,w=null,R=new Me(0,0,0),F=0,A=!1,b=null,C=null,T=null,D=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let se=null,fe={},Se=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),rt=new je().fromArray(Se),Z=new je().fromArray(He);function te(P,ae,X,J){let de=new Uint8Array(4),he=i.createTexture();i.bindTexture(P,he),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<X;Fe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ae+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return he}let ve={};ve[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(As),Xe(!1),qe(Th),ce(i.CULL_FACE),O(mi);function ce(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ne(P,ae){return u[P]!==ae?(i.bindFramebuffer(P,ae),u[P]=ae,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ve(P,ae){let X=p,J=!1;if(P){X=d.get(ae),X===void 0&&(X=[],d.set(ae,X));let de=P.textures;if(X.length!==de.length||X[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Fe=de.length;he<Fe;he++)X[he]=i.COLOR_ATTACHMENT0+he;X.length=de.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function gt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Ze={[Oi]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Ze[lf]=i.MIN,Ze[hf]=i.MAX;let yt={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(P,ae,X,J,de,he,Fe,xt,Pt,nt){if(P===mi){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),P!==of){if(P!==m||nt!==A){if((f!==Oi||y!==Oi)&&(i.blendEquation(i.FUNC_ADD),f=Oi,y=Oi),nt)switch(P){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,S=null,L=null,w=null,R.set(0,0,0),F=0,m=P,A=nt}return}de=de||ae,he=he||X,Fe=Fe||J,(ae!==f||de!==y)&&(i.blendEquationSeparate(Ze[ae],Ze[de]),f=ae,y=de),(X!==M||J!==S||he!==L||Fe!==w)&&(i.blendFuncSeparate(yt[X],yt[J],yt[he],yt[Fe]),M=X,S=J,L=he,w=Fe),(xt.equals(R)===!1||Pt!==F)&&(i.blendColor(xt.r,xt.g,xt.b,Pt),R.copy(xt),F=Pt),m=P,A=!1}function sn(P,ae){P.side===Wt?Re(i.CULL_FACE):ce(i.CULL_FACE);let X=P.side===Ut;ae&&(X=!X),Xe(X),P.blending===ys&&P.transparent===!1?O(mi):O(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;a.setTest(J),J&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),lt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){b!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),b=P)}function qe(P){P!==nf?(ce(i.CULL_FACE),P!==C&&(P===Th?i.cullFace(i.BACK):P===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),C=P}function Te(P){P!==T&&(G&&i.lineWidth(P),T=P)}function lt(P,ae,X){P?(ce(i.POLYGON_OFFSET_FILL),(D!==ae||k!==X)&&(i.polygonOffset(ae,X),D=ae,k=X)):Re(i.POLYGON_OFFSET_FILL)}function Ee(P){P?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function E(P){P===void 0&&(P=i.TEXTURE0+q-1),se!==P&&(i.activeTexture(P),se=P)}function x(P,ae,X){X===void 0&&(se===null?X=i.TEXTURE0+q-1:X=se);let J=fe[X];J===void 0&&(J={type:void 0,texture:void 0},fe[X]=J),(J.type!==P||J.texture!==ae)&&(se!==X&&(i.activeTexture(X),se=X),i.bindTexture(P,ae||ve[P]),J.type=P,J.texture=ae)}function z(){let P=fe[se];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(P){rt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function ge(P){Z.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Z.copy(P))}function Ye(P,ae){let X=l.get(ae);X===void 0&&(X=new WeakMap,l.set(ae,X));let J=X.get(P);J===void 0&&(J=i.getUniformBlockIndex(ae,P.name),X.set(P,J))}function ze(P,ae){let J=l.get(ae).get(P);c.get(ae)!==J&&(i.uniformBlockBinding(ae,J,P.__bindingPointIndex),c.set(ae,J))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,fe={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,S=null,y=null,L=null,w=null,R=new Me(0,0,0),F=0,A=!1,b=null,C=null,T=null,D=null,k=null,rt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Re,bindFramebuffer:Ne,drawBuffers:Ve,useProgram:gt,setBlending:O,setMaterial:sn,setFlipSided:Xe,setCullFace:qe,setLineWidth:Te,setPolygonOffset:lt,setScissorTest:Ee,activeTexture:E,bindTexture:x,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:$,texImage2D:me,texImage3D:we,updateUBOMapping:Ye,uniformBlockBinding:ze,texStorage2D:Ke,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:be,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Ce,viewport:ge,reset:ot}}function Eu(i,e,t,n){let s=K2(n);switch(t){case Ju:return i*e;case ju:return i*e;case Qu:return i*e*2;case pl:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case ed:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case $u:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case cc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case td:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K2(i){switch(i){case Xn:case Yu:return{byteLength:1,components:1};case gr:case Zu:case Sr:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case ki:case ul:case yn:return{byteLength:4,components:1};case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):_r("canvas")}function _(E,x,z){let K=1,$=Ee(E);if(($.width>z||$.height>z)&&(K=z/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(K*$.width),be=Math.floor(K*$.height);u===void 0&&(u=g(Y,be));let le=x?g(Y,be):u;return le.width=Y,le.height=be,le.getContext("2d").drawImage(E,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+be+")."),le}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,z,K,$=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),x===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){let be=$?Qo:We.getTransfer(K);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=be===st?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(E,x){let z;return E?x===null||x===ki||x===ws?z=i.DEPTH24_STENCIL8:x===yn?z=i.DEPTH32F_STENCIL8:x===gr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ki||x===ws?z=i.DEPTH_COMPONENT24:x===yn?z=i.DEPTH_COMPONENT32F:x===gr&&(z=i.DEPTH_COMPONENT16),z}function L(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==Xt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function w(E){let x=E.target;x.removeEventListener("dispose",w),F(x),x.isVideoTexture&&h.delete(x)}function R(E){let x=E.target;x.removeEventListener("dispose",R),b(x)}function F(E){let x=n.get(E);if(x.__webglInit===void 0)return;let z=E.source,K=d.get(z);if(K){let $=K[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(E),Object.keys(K).length===0&&d.delete(z)}n.remove(E)}function A(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let z=E.source,K=d.get(z);delete K[x.__cacheKey],o.memory.textures--}function b(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let $=0;$<x.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[K][$]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let z=E.textures;for(let K=0,$=z.length;K<$;K++){let Y=n.get(z[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(E)}let C=0;function T(){C=0}function D(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function k(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let z=n.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,E,x);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function G(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Z(z,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function j(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Z(z,E,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function W(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){te(z,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let se={[zi]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},fe={[Ft]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[_s]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[ur]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Se={[Bf]:i.NEVER,[Wf]:i.ALWAYS,[zf]:i.LESS,[id]:i.LEQUAL,[kf]:i.EQUAL,[Gf]:i.GEQUAL,[Hf]:i.GREATER,[Vf]:i.NOTEQUAL};function He(E,x){if(x.type===yn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Xt||x.magFilter===ur||x.magFilter===_s||x.magFilter===Tn||x.minFilter===Xt||x.minFilter===ur||x.minFilter===_s||x.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,se[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,se[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,se[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,fe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,fe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ft||x.minFilter!==_s&&x.minFilter!==Tn||x.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function rt(E,x){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",w));let K=x.source,$=d.get(K);$===void 0&&($={},d.set(K,$));let Y=k(x);if(Y!==E.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[Y].usedTimes++;let be=$[E.__cacheKey];be!==void 0&&($[E.__cacheKey].usedTimes--,be.usedTimes===0&&A(x)),E.__cacheKey=Y,E.__webglTexture=$[Y].texture}return z}function Z(E,x,z){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let $=rt(E,x),Y=x.source;t.bindTexture(K,E.__webglTexture,i.TEXTURE0+z);let be=n.get(Y);if(Y.version!==be.__version||$===!0){t.activeTexture(i.TEXTURE0+z);let le=We.getPrimaries(We.workingColorSpace),pe=x.colorSpace===di?null:We.getPrimaries(x.colorSpace),Ke=x.colorSpace===di||le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Q=_(x.image,!1,s.maxTextureSize);Q=lt(x,Q);let me=r.convert(x.format,x.colorSpace),we=r.convert(x.type),Ce=S(x.internalFormat,me,we,x.colorSpace,x.isVideoTexture);He(K,x);let ge,Ye=x.mipmaps,ze=x.isVideoTexture!==!0,ot=be.__version===void 0||$===!0,P=Y.dataReady,ae=L(x,Q);if(x.isDepthTexture)Ce=y(x.format===Rs,x.type),ot&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Ce,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Ce,Q.width,Q.height,0,me,we,null));else if(x.isDataTexture)if(Ye.length>0){ze&&ot&&t.texStorage2D(i.TEXTURE_2D,ae,Ce,Ye[0].width,Ye[0].height);for(let X=0,J=Ye.length;X<J;X++)ge=Ye[X],ze?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,X,Ce,ge.width,ge.height,0,me,we,ge.data);x.generateMipmaps=!1}else ze?(ot&&t.texStorage2D(i.TEXTURE_2D,ae,Ce,Q.width,Q.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,me,we,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,Q.width,Q.height,0,me,we,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ze&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ce,Ye[0].width,Ye[0].height,Q.depth);for(let X=0,J=Ye.length;X<J;X++)if(ge=Ye[X],x.format!==an)if(me!==null)if(ze){if(P)if(x.layerUpdates.size>0){let de=Eu(ge.width,ge.height,x.format,x.type);for(let he of x.layerUpdates){let Fe=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,he,ge.width,ge.height,1,me,Fe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,Q.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ce,ge.width,ge.height,Q.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,Q.depth,me,we,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Ce,ge.width,ge.height,Q.depth,0,me,we,ge.data)}else{ze&&ot&&t.texStorage2D(i.TEXTURE_2D,ae,Ce,Ye[0].width,Ye[0].height);for(let X=0,J=Ye.length;X<J;X++)ge=Ye[X],x.format!==an?me!==null?ze?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Ce,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,X,Ce,ge.width,ge.height,0,me,we,ge.data)}else if(x.isDataArrayTexture)if(ze){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ce,Q.width,Q.height,Q.depth),P)if(x.layerUpdates.size>0){let X=Eu(Q.width,Q.height,x.format,x.type);for(let J of x.layerUpdates){let de=Q.data.subarray(J*X/Q.data.BYTES_PER_ELEMENT,(J+1)*X/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,me,we,de)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,Q.width,Q.height,Q.depth,0,me,we,Q.data);else if(x.isData3DTexture)ze?(ot&&t.texStorage3D(i.TEXTURE_3D,ae,Ce,Q.width,Q.height,Q.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,Q.width,Q.height,Q.depth,0,me,we,Q.data);else if(x.isFramebufferTexture){if(ot)if(ze)t.texStorage2D(i.TEXTURE_2D,ae,Ce,Q.width,Q.height);else{let X=Q.width,J=Q.height;for(let de=0;de<ae;de++)t.texImage2D(i.TEXTURE_2D,de,Ce,X,J,0,me,we,null),X>>=1,J>>=1}}else if(Ye.length>0){if(ze&&ot){let X=Ee(Ye[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ce,X.width,X.height)}for(let X=0,J=Ye.length;X<J;X++)ge=Ye[X],ze?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,me,we,ge):t.texImage2D(i.TEXTURE_2D,X,Ce,me,we,ge);x.generateMipmaps=!1}else if(ze){if(ot){let X=Ee(Q);t.texStorage2D(i.TEXTURE_2D,ae,Ce,X.width,X.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,Ce,me,we,Q);m(x)&&f(K),be.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function te(E,x,z){if(x.image.length!==6)return;let K=rt(E,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let Y=n.get($);if($.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let be=We.getPrimaries(We.workingColorSpace),le=x.colorSpace===di?null:We.getPrimaries(x.colorSpace),pe=x.colorSpace===di||be===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ke=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Ke&&!Q?me[J]=_(x.image[J],!0,s.maxCubemapSize):me[J]=Q?x.image[J].image:x.image[J],me[J]=lt(x,me[J]);let we=me[0],Ce=r.convert(x.format,x.colorSpace),ge=r.convert(x.type),Ye=S(x.internalFormat,Ce,ge,x.colorSpace),ze=x.isVideoTexture!==!0,ot=Y.__version===void 0||K===!0,P=$.dataReady,ae=L(x,we);He(i.TEXTURE_CUBE_MAP,x);let X;if(Ke){ze&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ye,we.width,we.height);for(let J=0;J<6;J++){X=me[J].mipmaps;for(let de=0;de<X.length;de++){let he=X[de];x.format!==an?Ce!==null?ze?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ce,ge,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Ye,he.width,he.height,0,Ce,ge,he.data)}}}else{if(X=x.mipmaps,ze&&ot){X.length>0&&ae++;let J=Ee(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(Q){ze?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Ce,ge,me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,me[J].width,me[J].height,0,Ce,ge,me[J].data);for(let de=0;de<X.length;de++){let Fe=X[de].image[J].image;ze?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Fe.width,Fe.height,Ce,ge,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Ye,Fe.width,Fe.height,0,Ce,ge,Fe.data)}}else{ze?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ce,ge,me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Ce,ge,me[J]);for(let de=0;de<X.length;de++){let he=X[de];ze?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Ce,ge,he.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Ye,Ce,ge,he.image[J])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,z,K,$,Y){let be=r.convert(z.format,z.colorSpace),le=r.convert(z.type),pe=S(z.internalFormat,be,le,z.colorSpace),Ke=n.get(x),Q=n.get(z);if(Q.__renderTarget=x,!Ke.__hasExternalTextures){let me=Math.max(1,x.width>>Y),we=Math.max(1,x.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Y,pe,me,we,x.depth,0,be,le,null):t.texImage2D($,Y,pe,me,we,0,be,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),qe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,Q.__webglTexture,0,Xe(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,Q.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(E,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let K=x.depthTexture,$=K&&K.isDepthTexture?K.type:null,Y=y(x.stencilBuffer,$),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Xe(x);qe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Y,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,E)}else{let K=x.textures;for(let $=0;$<K.length;$++){let Y=K[$],be=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),pe=S(Y.internalFormat,be,le,Y.colorSpace),Ke=Xe(x);z&&qe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,pe,x.width,x.height):qe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,pe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let $=K.__webglTexture,Y=Xe(x);if(x.depthTexture.format===vs)qe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===Rs)qe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ne(E){let x=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=K}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Re(x.__webglFramebuffer,E)}else if(z){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(x.__webglDepthbuffer[K],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ce(x.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(E,x,z){let K=n.get(E);x!==void 0&&ve(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ne(E)}function gt(E){let x=E.texture,z=n.get(E),K=n.get(x);E.addEventListener("dispose",R);let $=E.textures,Y=E.isWebGLCubeRenderTarget===!0,be=$.length>1;if(be||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let pe=0;pe<x.mipmaps.length;pe++)z.__webglFramebuffer[le][pe]=i.createFramebuffer()}else z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)z.__webglFramebuffer[le]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let le=0,pe=$.length;le<pe;le++){let Ke=n.get($[le]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&qe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let le=0;le<$.length;le++){let pe=$[le];z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[le]);let Ke=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),me=S(pe.internalFormat,Ke,Q,pe.colorSpace,E.isXRRenderTarget===!0),we=Xe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),He(i.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)ve(z.__webglFramebuffer[le][pe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else ve(z.__webglFramebuffer[le],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let le=0,pe=$.length;le<pe;le++){let Ke=$[le],Q=n.get(Ke);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),He(i.TEXTURE_2D,Ke),ve(z.__webglFramebuffer,E,Ke,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(Ke)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),He(le,x),x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)ve(z.__webglFramebuffer[pe],E,x,i.COLOR_ATTACHMENT0,le,pe);else ve(z.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,le,0);m(x)&&f(le),t.unbindTexture()}E.depthBuffer&&Ne(E)}function Ze(E){let x=E.textures;for(let z=0,K=x.length;z<K;z++){let $=x[z];if(m($)){let Y=M(E),be=n.get($).__webglTexture;t.bindTexture(Y,be),f(Y),t.unbindTexture()}}}let yt=[],O=[];function sn(E){if(E.samples>0){if(qe(E)===!1){let x=E.textures,z=E.width,K=E.height,$=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(E),le=x.length>1;if(le)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);let Ke=n.get(x[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,$,i.NEAREST),c===!0&&(yt.length=0,O.length=0,yt.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(yt.push(Y),O.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);let Ke=n.get(x[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Xe(E){return Math.min(s.maxSamples,E.samples)}function qe(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function lt(E,x){let z=E.colorSpace,K=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Ot&&z!==di&&(We.getTransfer(z)===st?(K!==an||$!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=T,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=qe}function $2(i,e){function t(n,s=di){let r,o=We.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===$u)return i.RGB;if(n===an)return i.RGBA;if(n===ju)return i.LUMINANCE;if(n===Qu)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===ed)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===go||n===_o||n===xo||n===yo)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===lc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ac||n===Ec||n===Tc||n===wc||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===td||n===Pc||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zc=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j2={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e3=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:Q2,fragmentShader:e3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,_=new Kc,m=t.getContextAttributes(),f=null,M=null,S=[],y=[],L=new Le,w=null,R=new bt;R.viewport=new je;let F=new bt;F.viewport=new je;let A=[R,F],b=new Zc,C=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=S[Z];return te===void 0&&(te=new pr,S[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=S[Z];return te===void 0&&(te=new pr,S[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=S[Z];return te===void 0&&(te=new pr,S[Z]=te),te.getHandSpace()};function D(Z){let te=y.indexOf(Z.inputSource);if(te===-1)return;let ve=S[te];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<S.length;Z++){let te=y[Z];te!==null&&(y[Z]=null,S[Z].disconnect(te))}C=null,T=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,M=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qn(p.framebufferWidth,p.framebufferHeight,{format:an,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ve=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Rs:vs,ve=m.stencil?ws:ki);let Re={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new qn(d.textureWidth,d.textureHeight,{format:an,type:Xn,depthTexture:new Io(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Z){for(let te=0;te<Z.removed.length;te++){let ve=Z.removed[te],ce=y.indexOf(ve);ce>=0&&(y[ce]=null,S[ce].disconnect(ve))}for(let te=0;te<Z.added.length;te++){let ve=Z.added[te],ce=y.indexOf(ve);if(ce===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=y.length){y.push(ve),ce=Ne;break}else if(y[Ne]===null){y[Ne]=ve,ce=Ne;break}if(ce===-1)break}let Re=S[ce];Re&&Re.connect(ve)}}let G=new I,j=new I;function W(Z,te,ve){G.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);let ce=G.distanceTo(j),Re=te.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,Ve=Re[14]/(Re[10]-1),gt=Re[14]/(Re[10]+1),Ze=(Re[9]+1)/Re[5],yt=(Re[9]-1)/Re[5],O=(Re[8]-1)/Re[0],sn=(Ne[8]+1)/Ne[0],Xe=Ve*O,qe=Ve*sn,Te=ce/(-O+sn),lt=Te*-O;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lt),Z.translateZ(Te),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ee=Ve+Te,E=gt+Te,x=Xe-lt,z=qe+(ce-lt),K=Ze*gt/E*Ee,$=yt*gt/E*Ee;Z.projectionMatrix.makePerspective(x,z,K,$,Ee,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,ve=Z.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),b.near=F.near=R.near=te,b.far=F.far=R.far=ve,(C!==b.near||T!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,T=b.far),R.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,b.layers.mask=R.layers.mask|F.layers.mask;let ce=Z.parent,Re=b.cameras;se(b,ce);for(let Ne=0;Ne<Re.length;Ne++)se(Re[Ne],ce);Re.length===2?W(b,R,F):b.projectionMatrix.copy(R.projectionMatrix),fe(Z,b,ce)};function fe(Z,te,ve){ve===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ps*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Se=null;function He(Z,te){if(h=te.getViewerPose(l||o),g=te,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ce=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,ce=!0);for(let Ne=0;Ne<ve.length;Ne++){let Ve=ve[Ne],gt=null;if(p!==null)gt=p.getViewport(Ve);else{let yt=u.getViewSubImage(d,Ve);gt=yt.viewport,Ne===0&&(e.setRenderTargetTextures(M,yt.colorTexture,d.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(M))}let Ze=A[Ne];Ze===void 0&&(Ze=new bt,Ze.layers.enable(Ne),Ze.viewport=new je,A[Ne]=Ze),Ze.matrix.fromArray(Ve.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ve.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(gt.x,gt.y,gt.width,gt.height),Ne===0&&(b.matrix.copy(Ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ce===!0&&b.cameras.push(Ze)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Ne=u.getDepthInformation(ve[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(e,Ne,s.renderState)}}for(let ve=0;ve<S.length;ve++){let ce=y[ve],Re=S[ve];ce!==null&&Re!==void 0&&Re.update(ce,te,l||o)}Se&&Se(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let rt=new cd;rt.setAnimationLoop(He),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},Ui=new Mn,t3=new Ue;function n3(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ad(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,Ui.copy(y),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(t3.makeRotationFromEuler(Ui)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function l(M,S){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(M,L);let w=e.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function h(M){let S=u();M.__bindingPointIndex=S;let y=i.createBuffer(),L=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,R=y.length;w<R;w++){let F=Array.isArray(y[w])?y[w]:[y[w]];for(let A=0,b=F.length;A<b;A++){let C=F[A];if(p(C,w,A,L)===!0){let T=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],k=0;for(let q=0;q<D.length;q++){let G=D[q],j=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,T+k,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,y,L){let w=M.value,R=S+"_"+y;if(L[R]===void 0)return typeof w=="number"||typeof w=="boolean"?L[R]=w:L[R]=w.clone(),!0;{let F=L[R];if(typeof w=="number"||typeof w=="boolean"){if(F!==w)return L[R]=w,!0}else if(F.equals(w)===!1)return F.copy(w),!0}return!1}function g(M){let S=M.uniforms,y=0,L=16;for(let R=0,F=S.length;R<F;R++){let A=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,C=A.length;b<C;b++){let T=A[b],D=Array.isArray(T.value)?T.value:[T.value];for(let k=0,q=D.length;k<q;k++){let G=D[k],j=_(G),W=y%L,se=W%j.boundary,fe=W+se;y+=se,fe!==0&&L-fe<j.storage&&(y+=L-fe),T.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=y,y+=j.storage}}}let w=y%L;return w>0&&(y+=L-w),M.__size=y,M.__cache={},this}function _(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Po=class{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this.toneMapping=wn,this.toneMappingExposure=1;let y=this,L=!1,w=0,R=0,F=null,A=-1,b=null,C=new je,T=new je,D=null,k=new Me(0),q=0,G=t.width,j=t.height,W=1,se=null,fe=null,Se=new je(0,0,G,j),He=new je(0,0,G,j),rt=!1,Z=new xr,te=!1,ve=!1,ce=new Ue,Re=new Ue,Ne=new I,Ve=new je,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function yt(){return F===null?W:1}let O=n;function sn(v,N){return t.getContext(v,N)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),O===null){let N="webgl2";if(O=sn(N,v),O===null)throw sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Xe,qe,Te,lt,Ee,E,x,z,K,$,Y,be,le,pe,Ke,Q,me,we,Ce,ge,Ye,ze,ot,P;function ae(){Xe=new ym(O),Xe.init(),ze=new $2(O,Xe),qe=new fm(O,Xe,e,ze),Te=new Z2(O,Xe),qe.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),lt=new Sm(O),Ee=new U2,E=new J2(O,Xe,Te,Ee,qe,ze,lt),x=new mm(y),z=new xm(y),K=new Cp(O),ot=new um(O,K),$=new vm(O,K,lt,ot),Y=new Am(O,$,K,lt),Ce=new bm(O,qe,E),Q=new pm(Ee),be=new N2(y,x,z,Xe,qe,ot,Q),le=new n3(y,Ee),pe=new O2,Ke=new G2(Xe),we=new hm(y,x,z,Te,Y,p,c),me=new q2(y,Y,qe),P=new i3(O,lt,qe,Te),ge=new dm(O,Xe,lt),Ye=new Mm(O,Xe,lt),lt.programs=be.programs,y.capabilities=qe,y.extensions=Xe,y.properties=Ee,y.renderLists=pe,y.shadowMap=me,y.state=Te,y.info=lt}ae();let X=new Jc(y,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=Xe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Xe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize(G,j,!1))},this.getSize=function(v){return v.set(G,j)},this.setSize=function(v,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,j=N,t.width=Math.floor(v*W),t.height=Math.floor(N*W),H===!0&&(t.style.width=v+"px",t.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(G*W,j*W).floor()},this.setDrawingBufferSize=function(v,N,H){G=v,j=N,W=H,t.width=Math.floor(v*H),t.height=Math.floor(N*H),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(Se)},this.setViewport=function(v,N,H,V){v.isVector4?Se.set(v.x,v.y,v.z,v.w):Se.set(v,N,H,V),Te.viewport(C.copy(Se).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy(He)},this.setScissor=function(v,N,H,V){v.isVector4?He.set(v.x,v.y,v.z,v.w):He.set(v,N,H,V),Te.scissor(T.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(v){Te.setScissorTest(rt=v)},this.setOpaqueSort=function(v){se=v},this.setTransparentSort=function(v){fe=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(v=!0,N=!0,H=!0){let V=0;if(v){let U=!1;if(F!==null){let ee=F.texture.format;U=ee===_l||ee===gl||ee===ml}if(U){let ee=F.texture.type,ue=ee===Xn||ee===ki||ee===gr||ee===ws||ee===dl||ee===fl,_e=we.getClearColor(),xe=we.getClearAlpha(),Pe=_e.r,Oe=_e.g,ye=_e.b;ue?(g[0]=Pe,g[1]=Oe,g[2]=ye,g[3]=xe,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Pe,_[1]=Oe,_[2]=ye,_[3]=xe,O.clearBufferiv(O.COLOR,0,_))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT),H&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Ke.dispose(),Ee.dispose(),x.dispose(),z.dispose(),Y.dispose(),ot.dispose(),P.dispose(),be.dispose(),X.dispose(),X.removeEventListener("sessionstart",xh),X.removeEventListener("sessionend",yh),Ci.stop()};function J(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let v=lt.autoReset,N=me.enabled,H=me.autoUpdate,V=me.needsUpdate,U=me.type;ae(),lt.autoReset=v,me.enabled=N,me.autoUpdate=H,me.needsUpdate=V,me.type=U}function he(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Fe(v){let N=v.target;N.removeEventListener("dispose",Fe),xt(N)}function xt(v){Pt(v),Ee.remove(v)}function Pt(v){let N=Ee.get(v).programs;N!==void 0&&(N.forEach(function(H){be.releaseProgram(H)}),v.isShaderMaterial&&be.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,H,V,U,ee){N===null&&(N=gt);let ue=U.isMesh&&U.matrixWorld.determinant()<0,_e=Qd(v,N,H,V,U);Te.setMaterial(V,ue);let xe=H.index,Pe=1;if(V.wireframe===!0){if(xe=$.getWireframeAttribute(H),xe===void 0)return;Pe=2}let Oe=H.drawRange,ye=H.attributes.position,Je=Oe.start*Pe,at=(Oe.start+Oe.count)*Pe;ee!==null&&(Je=Math.max(Je,ee.start*Pe),at=Math.min(at,(ee.start+ee.count)*Pe)),xe!==null?(Je=Math.max(Je,0),at=Math.min(at,xe.count)):ye!=null&&(Je=Math.max(Je,0),at=Math.min(at,ye.count));let ht=at-Je;if(ht<0||ht===1/0)return;ot.setup(U,V,_e,H,xe);let Gt,et=ge;if(xe!==null&&(Gt=K.get(xe),et=Ye,et.setIndex(Gt)),U.isMesh)V.wireframe===!0?(Te.setLineWidth(V.wireframeLinewidth*yt()),et.setMode(O.LINES)):et.setMode(O.TRIANGLES);else if(U.isLine){let Ae=V.linewidth;Ae===void 0&&(Ae=1),Te.setLineWidth(Ae*yt()),U.isLineSegments?et.setMode(O.LINES):U.isLineLoop?et.setMode(O.LINE_LOOP):et.setMode(O.LINE_STRIP)}else U.isPoints?et.setMode(O.POINTS):U.isSprite&&et.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)et.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))et.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ae=U._multiDrawStarts,Dn=U._multiDrawCounts,tt=U._multiDrawCount,pn=xe?K.get(xe).bytesPerElement:1,$i=Ee.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<tt;Kt++)$i.setValue(O,"_gl_DrawID",Kt),et.render(Ae[Kt]/pn,Dn[Kt])}else if(U.isInstancedMesh)et.renderInstances(Je,ht,U.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dn=Math.min(H.instanceCount,Ae);et.renderInstances(Je,ht,Dn)}else et.render(Je,ht)};function nt(v,N,H){v.transparent===!0&&v.side===Wt&&v.forceSinglePass===!1?(v.side=Ut,v.needsUpdate=!0,Br(v,N,H),v.side=Rn,v.needsUpdate=!0,Br(v,N,H),v.side=Wt):Br(v,N,H)}this.compile=function(v,N,H=null){H===null&&(H=v),f=Ke.get(H),f.init(N),S.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),v!==H&&v.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let V=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ee=U.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let _e=ee[ue];nt(_e,H,U),V.add(_e)}else nt(ee,H,U),V.add(ee)}),S.pop(),f=null,V},this.compileAsync=function(v,N,H=null){let V=this.compile(v,N,H);return new Promise(U=>{function ee(){if(V.forEach(function(ue){Ee.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){U(v);return}setTimeout(ee,10)}Xe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let fn=null;function Ln(v){fn&&fn(v)}function xh(){Ci.stop()}function yh(){Ci.start()}let Ci=new cd;Ci.setAnimationLoop(Ln),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(v){fn=v,X.setAnimationLoop(v),v===null?Ci.stop():Ci.start()},X.addEventListener("sessionstart",xh),X.addEventListener("sessionend",yh),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,N,F),f=Ke.get(v,S.length),f.init(N),S.push(f),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,te=Q.init(this.clippingPlanes,ve),m=pe.get(v,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){let ee=y.xr.getDepthSensingMesh();ee!==null&&_a(ee,N,-1/0,y.sortObjects)}_a(v,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,fe),Ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ze&&we.addToRenderList(m,v),this.info.render.frame++,te===!0&&Q.beginShadows();let H=f.state.shadowsArray;me.render(H,v,N),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ee=N.cameras;if(U.length>0)for(let ue=0,_e=ee.length;ue<_e;ue++){let xe=ee[ue];Mh(V,U,v,xe)}Ze&&we.render(v);for(let ue=0,_e=ee.length;ue<_e;ue++){let xe=ee[ue];vh(m,v,xe,xe.viewport)}}else U.length>0&&Mh(V,U,v,N),Ze&&we.render(v),vh(m,v,N);F!==null&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(y,v,N),ot.resetDefaultState(),A=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],te===!0&&Q.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function _a(v,N,H,V){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Z.intersectsSprite(v)){V&&Ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Re);let ue=Y.update(v),_e=v.material;_e.visible&&m.push(v,ue,_e,H,Ve.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Z.intersectsObject(v))){let ue=Y.update(v),_e=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ve.copy(v.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ve.copy(ue.boundingSphere.center)),Ve.applyMatrix4(v.matrixWorld).applyMatrix4(Re)),Array.isArray(_e)){let xe=ue.groups;for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++){let ye=xe[Pe],Je=_e[ye.materialIndex];Je&&Je.visible&&m.push(v,ue,Je,H,Ve.z,ye)}}else _e.visible&&m.push(v,ue,_e,H,Ve.z,null)}}let ee=v.children;for(let ue=0,_e=ee.length;ue<_e;ue++)_a(ee[ue],N,H,V)}function vh(v,N,H,V){let U=v.opaque,ee=v.transmissive,ue=v.transparent;f.setupLightsView(H),te===!0&&Q.setGlobalState(y.clippingPlanes,H),V&&Te.viewport(C.copy(V)),U.length>0&&Or(U,N,H),ee.length>0&&Or(ee,N,H),ue.length>0&&Or(ue,N,H),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Mh(v,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new qn(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Sr:Xn,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let ee=f.state.transmissionRenderTarget[V.id],ue=V.viewport||C;ee.setSize(ue.z,ue.w);let _e=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(k),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&we.render(H);let xe=y.toneMapping;y.toneMapping=wn;let Pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),te===!0&&Q.setGlobalState(y.clippingPlanes,V),Or(v,H,V),E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ye=0,Je=N.length;ye<Je;ye++){let at=N[ye],ht=at.object,Gt=at.geometry,et=at.material,Ae=at.group;if(et.side===Wt&&ht.layers.test(V.layers)){let Dn=et.side;et.side=Ut,et.needsUpdate=!0,Sh(ht,H,V,Gt,et,Ae),et.side=Dn,et.needsUpdate=!0,Oe=!0}}Oe===!0&&(E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee))}y.setRenderTarget(_e),y.setClearColor(k,q),Pe!==void 0&&(V.viewport=Pe),y.toneMapping=xe}function Or(v,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ee=v.length;U<ee;U++){let ue=v[U],_e=ue.object,xe=ue.geometry,Pe=V===null?ue.material:V,Oe=ue.group;_e.layers.test(H.layers)&&Sh(_e,N,H,xe,Pe,Oe)}}function Sh(v,N,H,V,U,ee){v.onBeforeRender(y,N,H,V,U,ee),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(y,N,H,V,v,ee),U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=Ut,U.needsUpdate=!0,y.renderBufferDirect(H,N,V,U,v,ee),U.side=Rn,U.needsUpdate=!0,y.renderBufferDirect(H,N,V,U,v,ee),U.side=Wt):y.renderBufferDirect(H,N,V,U,v,ee),v.onAfterRender(y,N,H,V,U,ee)}function Br(v,N,H){N.isScene!==!0&&(N=gt);let V=Ee.get(v),U=f.state.lights,ee=f.state.shadowsArray,ue=U.state.version,_e=be.getParameters(v,U.state,ee,N,H),xe=be.getProgramCacheKey(_e),Pe=V.programs;V.environment=v.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(v.isMeshStandardMaterial?z:x).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",Fe),Pe=new Map,V.programs=Pe);let Oe=Pe.get(xe);if(Oe!==void 0){if(V.currentProgram===Oe&&V.lightsStateVersion===ue)return Ah(v,_e),Oe}else _e.uniforms=be.getUniforms(v),v.onBeforeCompile(_e,y),Oe=be.acquireProgram(_e,xe),Pe.set(xe,Oe),V.uniforms=_e.uniforms;let ye=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ye.clippingPlanes=Q.uniform),Ah(v,_e),V.needsLights=tf(v),V.lightsStateVersion=ue,V.needsLights&&(ye.ambientLightColor.value=U.state.ambient,ye.lightProbe.value=U.state.probe,ye.directionalLights.value=U.state.directional,ye.directionalLightShadows.value=U.state.directionalShadow,ye.spotLights.value=U.state.spot,ye.spotLightShadows.value=U.state.spotShadow,ye.rectAreaLights.value=U.state.rectArea,ye.ltc_1.value=U.state.rectAreaLTC1,ye.ltc_2.value=U.state.rectAreaLTC2,ye.pointLights.value=U.state.point,ye.pointLightShadows.value=U.state.pointShadow,ye.hemisphereLights.value=U.state.hemi,ye.directionalShadowMap.value=U.state.directionalShadowMap,ye.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ye.spotShadowMap.value=U.state.spotShadowMap,ye.spotLightMatrix.value=U.state.spotLightMatrix,ye.spotLightMap.value=U.state.spotLightMap,ye.pointShadowMap.value=U.state.pointShadowMap,ye.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Oe,V.uniformsList=null,Oe}function bh(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Ss.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Ah(v,N){let H=Ee.get(v);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Qd(v,N,H,V,U){N.isScene!==!0&&(N=gt),E.resetTextureUnits();let ee=N.fog,ue=V.isMeshStandardMaterial?N.environment:null,_e=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ot,xe=(V.isMeshStandardMaterial?z:x).get(V.envMap||ue),Pe=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ye=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,ht=wn;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ht=y.toneMapping);let Gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=Gt!==void 0?Gt.length:0,Ae=Ee.get(V),Dn=f.state.lights;if(te===!0&&(ve===!0||v!==b)){let rn=v===b&&V.id===A;Q.setState(V,v,rn)}let tt=!1;V.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Dn.state.version||Ae.outputColorSpace!==_e||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==xe||V.fog===!0&&Ae.fog!==ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Pe||Ae.vertexTangents!==Oe||Ae.morphTargets!==ye||Ae.morphNormals!==Je||Ae.morphColors!==at||Ae.toneMapping!==ht||Ae.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ae.__version=V.version);let pn=Ae.currentProgram;tt===!0&&(pn=Br(V,N,U));let $i=!1,Kt=!1,Js=!1,ut=pn.getUniforms(),An=Ae.uniforms;if(Te.useProgram(pn.program)&&($i=!0,Kt=!0,Js=!0),V.id!==A&&(A=V.id,Kt=!0),$i||b!==v){Te.buffers.depth.getReversed()?(ce.copy(v.projectionMatrix),lp(ce),hp(ce),ut.setValue(O,"projectionMatrix",ce)):ut.setValue(O,"projectionMatrix",v.projectionMatrix),ut.setValue(O,"viewMatrix",v.matrixWorldInverse);let si=ut.map.cameraPosition;si!==void 0&&si.setValue(O,Ne.setFromMatrixPosition(v.matrixWorld)),qe.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(O,"isOrthographic",v.isOrthographicCamera===!0),b!==v&&(b=v,Kt=!0,Js=!0)}if(U.isSkinnedMesh){ut.setOptional(O,U,"bindMatrix"),ut.setOptional(O,U,"bindMatrixInverse");let rn=U.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ut.setValue(O,"boneTexture",rn.boneTexture,E))}U.isBatchedMesh&&(ut.setOptional(O,U,"batchingTexture"),ut.setValue(O,"batchingTexture",U._matricesTexture,E),ut.setOptional(O,U,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",U._indirectTexture,E),ut.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",U._colorsTexture,E));let $s=H.morphAttributes;if(($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0)&&Ce.update(U,H,pn),(Kt||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,ut.setValue(O,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(An.envMap.value=xe,An.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(An.envMapIntensity.value=N.environmentIntensity),Kt&&(ut.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&ef(An,Js),ee&&V.fog===!0&&le.refreshFogUniforms(An,ee),le.refreshMaterialUniforms(An,V,W,j,f.state.transmissionRenderTarget[v.id]),Ss.upload(O,bh(Ae),An,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ss.upload(O,bh(Ae),An,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(O,"center",U.center),ut.setValue(O,"modelViewMatrix",U.modelViewMatrix),ut.setValue(O,"normalMatrix",U.normalMatrix),ut.setValue(O,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let rn=V.uniformsGroups;for(let si=0,ri=rn.length;si<ri;si++){let Eh=rn[si];P.update(Eh,pn),P.bind(Eh,pn)}}return pn}function ef(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function tf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,N,H){Ee.get(v.texture).__webglTexture=N,Ee.get(v.depthTexture).__webglTexture=H;let V=Ee.get(v);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,N){let H=Ee.get(v);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,H=0){F=v,w=N,R=H;let V=!0,U=null,ee=!1,ue=!1;if(v){let xe=Ee.get(v);if(xe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(xe.__webglFramebuffer===void 0)E.setupRenderTarget(v);else if(xe.__hasExternalTextures)E.rebindTextures(v,Ee.get(v.texture).__webglTexture,Ee.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ye=v.depthTexture;if(xe.__boundDepthTexture!==ye){if(ye!==null&&Ee.has(ye)&&(v.width!==ye.image.width||v.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(v)}}let Pe=v.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let Oe=Ee.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?U=Oe[N][H]:U=Oe[N],ee=!0):v.samples>0&&E.useMultisampledRTT(v)===!1?U=Ee.get(v).__webglMultisampledFramebuffer:Array.isArray(Oe)?U=Oe[H]:U=Oe,C.copy(v.viewport),T.copy(v.scissor),D=v.scissorTest}else C.copy(Se).multiplyScalar(W).floor(),T.copy(He).multiplyScalar(W).floor(),D=rt;if(Te.bindFramebuffer(O.FRAMEBUFFER,U)&&V&&Te.drawBuffers(v,U),Te.viewport(C),Te.scissor(T),Te.setScissorTest(D),ee){let xe=Ee.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,H)}else if(ue){let xe=Ee.get(v.texture),Pe=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,H||0,Pe)}A=-1},this.readRenderTargetPixels=function(v,N,H,V,U,ee,ue){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){Te.bindFramebuffer(O.FRAMEBUFFER,_e);try{let xe=v.texture,Pe=xe.format,Oe=xe.type;if(!qe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-V&&H>=0&&H<=v.height-U&&O.readPixels(N,H,V,U,ze.convert(Pe),ze.convert(Oe),ee)}finally{let xe=F!==null?Ee.get(F).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(v,N,H,V,U,ee,ue){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){let xe=v.texture,Pe=xe.format,Oe=xe.type;if(!qe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=v.width-V&&H>=0&&H<=v.height-U){Te.bindFramebuffer(O.FRAMEBUFFER,_e);let ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ye),O.bufferData(O.PIXEL_PACK_BUFFER,ee.byteLength,O.STREAM_READ),O.readPixels(N,H,V,U,ze.convert(Pe),ze.convert(Oe),0);let Je=F!==null?Ee.get(F).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Je);let at=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await cp(O,at,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ee),O.deleteBuffer(ye),O.deleteSync(at),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,N=null,H=0){v.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,v=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(v.image.width*V),ee=Math.floor(v.image.height*V),ue=N!==null?N.x:0,_e=N!==null?N.y:0;E.setTexture2D(v,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,ue,_e,U,ee),Te.unbindTexture()},this.copyTextureToTexture=function(v,N,H=null,V=null,U=0){v.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,v=arguments[1],N=arguments[2],U=arguments[3]||0,H=null);let ee,ue,_e,xe,Pe,Oe,ye,Je,at,ht=v.isCompressedTexture?v.mipmaps[U]:v.image;H!==null?(ee=H.max.x-H.min.x,ue=H.max.y-H.min.y,_e=H.isBox3?H.max.z-H.min.z:1,xe=H.min.x,Pe=H.min.y,Oe=H.isBox3?H.min.z:0):(ee=ht.width,ue=ht.height,_e=ht.depth||1,xe=0,Pe=0,Oe=0),V!==null?(ye=V.x,Je=V.y,at=V.z):(ye=0,Je=0,at=0);let Gt=ze.convert(N.format),et=ze.convert(N.type),Ae;N.isData3DTexture?(E.setTexture3D(N,0),Ae=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ae=O.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ae=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Dn=O.getParameter(O.UNPACK_ROW_LENGTH),tt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),pn=O.getParameter(O.UNPACK_SKIP_PIXELS),$i=O.getParameter(O.UNPACK_SKIP_ROWS),Kt=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ht.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Pe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Oe);let Js=v.isDataArrayTexture||v.isData3DTexture,ut=N.isDataArrayTexture||N.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let An=Ee.get(v),$s=Ee.get(N),rn=Ee.get(An.__renderTarget),si=Ee.get($s.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,rn.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<_e;ri++)Js&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(v).__webglTexture,U,Oe+ri),v.isDepthTexture?(ut&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,U,at+ri),O.blitFramebuffer(xe,Pe,ee,ue,ye,Je,ee,ue,O.DEPTH_BUFFER_BIT,O.NEAREST)):ut?O.copyTexSubImage3D(Ae,U,ye,Je,at+ri,xe,Pe,ee,ue):O.copyTexSubImage2D(Ae,U,ye,Je,at+ri,xe,Pe,ee,ue);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ut?v.isDataTexture||v.isData3DTexture?O.texSubImage3D(Ae,U,ye,Je,at,ee,ue,_e,Gt,et,ht.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ae,U,ye,Je,at,ee,ue,_e,Gt,ht.data):O.texSubImage3D(Ae,U,ye,Je,at,ee,ue,_e,Gt,et,ht):v.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,ye,Je,ee,ue,Gt,et,ht.data):v.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,ye,Je,ht.width,ht.height,Gt,ht.data):O.texSubImage2D(O.TEXTURE_2D,U,ye,Je,ee,ue,Gt,et,ht);O.pixelStorei(O.UNPACK_ROW_LENGTH,Dn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,pn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$i),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt),U===0&&N.generateMipmaps&&O.generateMipmap(Ae),Te.unbindTexture()},this.copyTextureToTexture3D=function(v,N,H=null,V=null,U=0){return v.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,v=arguments[2],N=arguments[3],U=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,N,H,V,U)},this.initRenderTarget=function(v){Ee.get(v).__webglFramebuffer===void 0&&E.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?E.setTextureCube(v,0):v.isData3DTexture?E.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?E.setTexture2DArray(v,0):E.setTexture2D(v,0),Te.unbindTexture()},this.resetState=function(){w=0,R=0,F=null,Te.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Lo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Do=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new I,Vi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gi=class extends Ht{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,nr=new I,fs=new I,ps=new I,ms=new Le,ir=new Le,fd=new Ue,ro=new I,sr=new I,oo=new I,Tu=new Le,Xa=new Le,wu=new Le,Os=class extends mt{constructor(e=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fs(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Vi(n,3,0,!1)),ds.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ao(ro.set(-.5,-.5,0),ps,o,fs,s,r),ao(sr.set(.5,-.5,0),ps,o,fs,s,r),ao(oo.set(.5,.5,0),ps,o,fs,s,r),Tu.set(0,0),Xa.set(1,0),wu.set(1,1);let a=e.ray.intersectTriangle(ro,sr,oo,!1,nr);if(a===null&&(ao(sr.set(-.5,.5,0),ps,o,fs,s,r),Xa.set(0,1),a=e.ray.intersectTriangle(ro,oo,sr,!1,nr),a===null))return;let c=e.ray.origin.distanceTo(nr);c<e.near||c>e.far||t.push({distance:c,point:nr.clone(),uv:fi.getInterpolation(nr,ro,sr,oo,Tu,Xa,wu,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ao(i,e,t,n,s,r){ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*ms.x-s*ms.y,ir.y=s*ms.x+r*ms.y):ir.copy(ms),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(fd)}var Ru=new I,Cu=new je,Iu=new je,s3=new I,Pu=new Ue,co=new I,qa=new en,Lu=new Ue,Ya=new Ls,No=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ch,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingBox.expandByPoint(co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingSphere.expandByPoint(co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(s),e.ray.intersectsSphere(qa)!==!1&&(Lu.copy(s).invert(),Ya.copy(e.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Cu.fromBufferAttribute(s.attributes.skinIndex,e),Iu.fromBufferAttribute(s.attributes.skinWeight,e),Ru.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Iu.getComponent(r);if(o!==0){let a=Cu.getComponent(r);Pu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(s3.copy(Ru).applyMatrix4(Pu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Uo=class extends wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ft,h=Ft,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=new Ue,r3=new Ue,Fo=class i{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:r3;Du.multiplyMatrices(a,t[r]),Du.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Uo(t,e,e,an,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new yr),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Wi=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Ue,Nu=new Ue,lo=[],Uu=new cn,o3=new Ue,rr=new pt,or=new en,Oo=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Uu.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),or.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Nu.multiplyMatrices(n,gs),rr.matrixWorld=Nu,rr.raycast(e,lo);for(let o=0,a=lo.length;o<a;o++){let c=lo[o];c.instanceId=r,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,pl,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xi=class extends Ht{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new I,zo=new I,Fu=new Ue,ar=new Ls,ho=new en,Za=new I,Ou=new I,_i=class extends mt{constructor(e=new Mt,t=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bo.fromBufferAttribute(t,s-1),zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bo.distanceTo(zo);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;Fu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let f=h.getX(_),M=h.getX(_+1),S=uo(this,e,ar,c,f,M);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=uo(this,e,ar,c,_,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let f=uo(this,e,ar,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=uo(this,e,ar,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Bo.fromBufferAttribute(o,s),zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Bo,zo,Za,Ou)>n)return;Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);if(!(c<e.near||c>e.far))return{distance:c,point:Ou.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Bu=new I,zu=new I,ko=class extends _i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bu.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bu.distanceTo(zu);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends _i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qi=class extends Ht{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new Ue,$c=new Ls,fo=new en,po=new I,Bs=class extends mt{constructor(e=new Mt,t=new qi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;ku.copy(s).invert(),$c.copy(e.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,_=p;g<_;g++){let m=l.getX(g);po.fromBufferAttribute(u,m),Hu(po,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)po.fromBufferAttribute(u,g),Hu(po,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,e,t,n,s,r,o){let a=$c.distanceSqToPoint(i);if(a<t){let c=new I;$c.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xi=class extends wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vo=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new Le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Go=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let M=[],S=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let w=L/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-S),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let S=h[f][M+1],y=h[f][M],L=h[f+1][M],w=h[f+1][M+1];(f!==0||o>0)&&p.push(S,y,w),(f!==n-1||c<Math.PI)&&p.push(y,L,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zs=class extends Ht{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends zs{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yi=class extends Ht{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function a3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function c3(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function pd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,a=2*t-n;break;case Lh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,c=2*n-t;break;case Lh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+M*o[l+L]+S*o[c+L]+y*o[u+L];return r}},Qc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},el=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&a3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Is;var Mi=class extends ln{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Cs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends ln{};Wo.prototype.ValueTypeName="color";var Yn=class extends ln{};Yn.prototype.ValueTypeName="number";var tl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zn=class extends ln{InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName="quaternion";Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends ln{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Cs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends ln{};Kn.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],s=Nf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(h3(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=c3(c);c=Vu(c,1,h),l=Vu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Yn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,_){if(p.length!==0){let m=[],f=[];pd(p,m,f,g),m.length!==0&&_.push(new u(d,m,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)p[d[g].morphTargets[_]]=-1;for(let _ in p){let m=[],f=[];for(let M=0;M!==d[g].morphTargets.length;++M){let S=d[g];m.push(S.time),f.push(S.morphTarget===_?1:0)}s.push(new Yn(".morphTargetInfluence["+_+"]",m,f))}c=p.length*o}else{let p=".bones["+t[u].name+"]";n(Kn,p+".position",d,"pos",s),n(Zn,p+".quaternion",d,"rot",s),n(Kn,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function l3(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return Wo;case"quaternion":return Zn;case"bool":case"boolean":return Mi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h3(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l3(i.type);if(i.times===void 0){let t=[],n=[];pd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},u3=new nl,Jn=class{constructor(e){this.manager=e!==void 0?e:u3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={},il=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends Jn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:s});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,_=0,m=new ReadableStream({start(f){M();function M(){u.read().then(({done:S,value:y})=>{if(S)f.close();else{_+=y.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let w=0,R=h.length;w<R;w++){let F=h[w];F.onProgress&&F.onProgress(L)}f.enqueue(y),M()}},S=>{f.error(S)})}}});return new Response(m)}else throw new il(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{pi.add(e,l);let h=zn[e];delete zn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete zn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var sl=class extends Jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=_r("img");function c(){h(),pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var qo=class extends Jn{constructor(e){super(e)}load(e,t,n,s){let r=new wt,o=new sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ks=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ka=new Ue,Gu=new I,Wu=new I,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=class extends Mr{constructor(){super(new bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xu=new Ue,cr=new I,Ja=new I,ol=class extends Mr{constructor(){super(new bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(cr),Ja.copy(n.position),Ja.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ja),n.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},Hs=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},al=class extends Mr{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ko=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(e,c),r.manager.itemStart(e)}};var Ml="\\[\\]\\.:\\/",d3=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",f3="[^"+Ml.replace("\\.","")+"]",p3=/((?:WC+[\/:])*)/.source.replace("WC",Sl),m3=/(WCOD+)?/.source.replace("WCOD",f3),g3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),_3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),x3=new RegExp("^"+p3+m3+g3+_3+"$"),y3=["material","materials","bones","map"],cl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d3,"")}static parseTrackName(e){let t=x3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=cl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function bl(i,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===br||e===jo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===br)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ta=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Il(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Wl(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=bi.extractUrlBase(e);o=bi.resolveURL(l,this.path)}else o=bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new vr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yd){try{o[Ge.KHR_BINARY_GLTF]=new Xl(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:o[u]=new Rl;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new ql(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[u]=new Yl;break;case Ge.KHR_MESH_QUANTIZATION:o[u]=new Zl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function M3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wl=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hs(h),l.distance=u;break;case"spot":l=new Zo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,$n(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Rl=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ot),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},Cl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Il=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},Pl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ll=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Dl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ot)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ul=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(a[0],a[1],a[2],Ot),Promise.all(r)}},Fl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ol=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(a[0],a[1],a[2],Ot),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},Bl=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zl=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},kl=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Hl=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vl=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gl=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},Wl=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==hn.TRIANGLES&&l.mode!==hn.TRIANGLE_STRIP&&l.mode!==hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let _=new Ue,m=new I,f=new Qt,M=new I(1,1,1),S=new Oo(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),S.setMatrixAt(y,_.compose(m,f,M));for(let y in c)if(y==="_COLOR_0"){let L=c[y];S.instanceColor=new Wi(L.array,L.itemSize,L.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);mt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),p.push(S)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},yd="glTF",Ar=12,md={JSON:1313821514,BIN:5130562},Xl=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ar),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ar,r=new DataView(e,Ar),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===md.JSON){let l=new Uint8Array(e,Ar+o,a);this.content=n.decode(l)}else if(c===md.BIN){let l=Ar+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ql=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Jl[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Jl[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Ws[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(p)},a,l,Ot,d)})})}},Yl=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Zl=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},na=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,_=g-l,m=-2*p+3*d,f=p-d,M=1-m,S=f-d+u;for(let y=0;y!==a;y++){let L=o[_+y+a],w=o[_+y+c]*h,R=o[g+y+a],F=o[g+y]*h;r[y]=M*L+S*w+m*R+f*F}return r}},S3=new Qt,Kl=class extends na{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return S3.fromArray(r).normalize().toArray(r),r}},hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gd={9728:Ft,9729:Xt,9984:hl,9985:ur,9986:_s,9987:Tn},_d={33071:Vn,33648:mr,10497:zi},Al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b3={CUBICSPLINE:void 0,LINEAR:Is,STEP:Cs},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A3(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),i.DefaultMaterial}function Yi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E3(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function T3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w3(i){let e,t=i.extensions&&i.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tl(t.attributes):e=i.indices+":"+Tl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tl(i.targets[n]);return e}function Tl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $l(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C3=new Ue,jl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new qo(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Yi(r,a,s),$n(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Al[s.type],a=Ws[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Al[s.type],l=Ws[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(p&&p!==u){let f=Math.floor(d/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,S=t.cache.get(M);S||(_=new l(a,f*p,s.count*p/h),S=new Fs(_,p/h),t.cache.add(M,S)),m=new Vi(S,c,d%p/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),m=new vt(_,c,g);if(s.sparse!==void 0){let f=Al.SCALAR,M=Ws[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,L=new M(o[1],S,s.sparse.count*f),w=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,F=L.length;R<F;R++){let A=L[R];if(m.setX(A,w[R*c]),c>=2&&m.setY(A,w[R*c+1]),c>=3&&m.setZ(A,w[R*c+2]),c>=4&&m.setW(A,w[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=gd[d.magFilter]||Xt,h.minFilter=gd[d.minFilter]||Tn,h.wrapS=_d[d.wrapS]||zi,h.wrapT=_d[d.wrapT]||zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==Xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new wt(_);m.needsUpdate=!0,d(m)}),t.load(bi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),$n(u,o),u.userData.mimeType=o.mimeType||R3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qi,Ht.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xi,Ht.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){let u=s[Ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ot),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let h=r.alphaMode||El.OPAQUE;if(h===El.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===El.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==qt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qt){let u=r.emissiveFactor;a.emissive=new Me().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&o!==qt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),$n(u,r),t.associations.set(u,{materials:e}),r.extensions&&Yi(s,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=w3(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=xd(new Mt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?A3(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],m=o[p],f,M=l[p];if(m.mode===hn.TRIANGLES||m.mode===hn.TRIANGLE_STRIP||m.mode===hn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new No(_,M):new pt(_,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===hn.TRIANGLE_STRIP?f.geometry=bl(f.geometry,jo):m.mode===hn.TRIANGLE_FAN&&(f.geometry=bl(f.geometry,br));else if(m.mode===hn.LINES)f=new ko(_,M);else if(m.mode===hn.LINE_STRIP)f=new _i(_,M);else if(m.mode===hn.LINE_LOOP)f=new Ho(_,M);else if(m.mode===hn.POINTS)f=new Bs(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&T3(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),$n(f,r),m.extensions&&Yi(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Yi(s,u[0],r),u[0];let d=new jt;r.extensions&&Yi(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bt(sd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ue;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],_=p.target,m=_.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],_=u[3],m=u[4],f=[];for(let M=0,S=d.length;M<S;M++){let y=d[M],L=p[M],w=g[M],R=_[M],F=m[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let A=n._createAnimationTracks(y,L,w,R,F);if(A)for(let b=0;b<A.length;b++)f.push(A[b])}return new Xo(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,C3)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new yr:l.length>1?h=new jt:l.length===1?h=l[0]:h=new mt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),$n(h,r),r.extensions&&Yi(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new jt;n.name&&(r.name=s.createUniqueName(n.name)),$n(r,n),n.extensions&&Yi(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Ht||d instanceof wt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ai[r.path]===Ai.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ai[r.path]){case Ai.weights:l=Yn;break;case Ai.rotation:l=Zn;break;case Ai.position:case Ai.scale:l=Kn;break;default:n.itemSize===1?l=Yn:l=Kn;break}let h=s.interpolation!==void 0?b3[s.interpolation]:Is,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+Ai[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$l(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zn?Kl:na;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I3(i,e,t){let n=e.attributes,s=new cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=$l(Ws[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let _=$l(Ws[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new en;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Jl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return We.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),$n(i,e),I3(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?E3(i,e.targets,t):i})}function vd(i){let e=new Map,t=new Map,n=i.clone();return Md(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Md(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Md(i.children[n],e.children[n],t)}var un={CX:206,CZ:215,R:120,HREF:20.94,step:1.9913366336633664,x0:43,z0:47,nx:122,nz:123,grid:[[-11.08,-10.87,-10.68,-10.52,-10.38,-10.22,-10.09,-9.91,-9.75,-9.62,-9.47,-9.31,-9.13,-9.13,-9.12,-9.03,-8.9,-8.77,-8.84,-8.77,-8.68,-8.69,-8.72,-8.69,-8.79,-8.92,-8.96,-9.08,-9.15,-9.32,-9.43,-9.42,-9.59,-9.93,-10.14,-10.38,-10.59,-10.79,-10.98,-11.23,-11.36,-11.49,-11.57,-11.63,-12.01,-12.26,-12.29,-12.35,-12.45,-12.51,-12.51,-12.48,-12.41,-12.35,-12.31,-12.25,-12.25,-12.31,-12.37,-12.54,-12.72,-12.89,-13.01,-13.09,-13.21,-13.19,-13.18,-13.23,-13.28,-13.23,-13.29,-13.66,-13.95,-13.95,-13.9,-14.06,-14.1,-14.09,-14.03,-14.01,-14.04,-14.07,-14.09,-13.98,-14.01,-14.05,-14.05,-14.07,-14.07,-14.06,-14.08,-14.11,-14.15,-14.19,-14.19,-14.17,-14.14,-14.13,-14.1,-14.07,-14.04,-14.02,-13.79,-13.7,-13.67,-13.57,-13.47,-13.37,-13.38,-13.49,-13.49,-13.48,-13.46,-13.44,-13.45,-13.49,-13.43,-13.37,-13.39,-13.24,-12.78,-12.57],[-10.5,-10.29,-10.11,-9.95,-9.77,-9.54,-9.4,-9.24,-9.17,-9.03,-8.79,-8.51,-8.44,-8.5,-8.46,-8.37,-8.26,-8.17,-8.2,-8.13,-8.07,-8.11,-8.09,-8.16,-8.18,-8.26,-8.38,-8.45,-8.61,-8.61,-8.62,-8.64,-8.87,-9.15,-9.54,-9.84,-10.1,-10.3,-10.57,-10.77,-10.91,-11.21,-11.42,-11.41,-11.5,-11.71,-11.83,-11.91,-12.07,-12.21,-12.31,-12.37,-12.4,-12.39,-12.29,-12.2,-12.26,-12.28,-12.31,-12.33,-12.51,-12.67,-12.78,-12.86,-12.97,-12.94,-12.93,-12.99,-13.04,-12.97,-13.01,-13.38,-13.78,-13.85,-13.78,-13.88,-13.93,-13.92,-13.88,-13.81,-13.82,-13.83,-13.87,-13.65,-13.84,-14.06,-14.05,-14.05,-14.06,-14.04,-14.06,-13.96,-13.85,-13.84,-13.84,-13.8,-13.76,-13.76,-13.76,-13.74,-13.69,-13.62,-13.17,-13.21,-13.25,-13.18,-13.17,-13.23,-13.17,-13.32,-13.26,-13.2,-13.16,-13.14,-13.14,-13.22,-13.16,-13.1,-13.13,-13.05,-12.75,-12.54],[-9.94,-9.75,-9.53,-9.31,-9.12,-8.94,-8.82,-8.7,-8.56,-8.4,-8.2,-7.91,-7.83,-7.86,-7.83,-7.77,-7.66,-7.49,-7.53,-7.52,-7.46,-7.47,-7.54,-7.41,-7.35,-7.65,-7.78,-7.87,-7.97,-8.15,-8.08,-8.2,-8.36,-8.66,-9,-9.3,-9.52,-9.7,-9.85,-9.96,-10.16,-10.33,-10.49,-10.67,-10.9,-11.02,-11.02,-11.08,-11.25,-11.41,-11.55,-11.67,-11.94,-12.1,-12.19,-12.15,-12.17,-12.2,-12.22,-12.21,-12.32,-12.46,-12.55,-12.63,-12.71,-12.69,-12.68,-12.75,-12.79,-12.72,-12.78,-13.17,-13.65,-13.7,-13.56,-13.61,-13.67,-13.65,-13.66,-13.45,-13.42,-13.45,-13.72,-13.69,-13.77,-13.97,-14.03,-14.02,-14.03,-14.04,-13.99,-13.49,-13.34,-13.33,-13.36,-13.35,-13.37,-13.37,-13.38,-13.39,-13.35,-13.32,-13.08,-13.05,-13.01,-13.04,-13.11,-13.2,-13.27,-13.29,-13.17,-13.08,-12.96,-12.88,-12.88,-12.97,-12.9,-12.84,-12.87,-12.84,-12.65,-12.47],[-9.34,-9.14,-8.93,-8.68,-8.45,-8.32,-8.26,-8.05,-7.89,-7.72,-7.52,-7.36,-7.38,-7.29,-7.21,-7.12,-6.9,-6.82,-6.97,-6.95,-6.79,-6.85,-6.9,-6.9,-6.9,-7.09,-7.26,-7.4,-7.45,-7.7,-7.86,-7.96,-8.18,-8.35,-8.54,-8.68,-8.77,-8.83,-8.87,-8.84,-8.96,-9.24,-9.37,-9.5,-9.66,-9.85,-9.96,-10.01,-10.23,-10.38,-10.49,-10.55,-10.8,-11.1,-11.25,-11.22,-11.23,-11.5,-11.75,-11.86,-11.96,-12.14,-12.26,-12.38,-12.46,-12.43,-12.44,-12.5,-12.55,-12.49,-12.53,-13.04,-13.31,-13.26,-13.38,-13.35,-13.4,-13.37,-13.44,-13.24,-13.03,-13.11,-13.6,-13.6,-13.55,-13.51,-13.87,-13.99,-13.96,-13.92,-13.22,-12.65,-12.56,-12.47,-12.57,-12.68,-12.73,-12.76,-12.79,-12.79,-12.81,-12.9,-12.96,-13.03,-12.98,-12.92,-13.01,-13.11,-13.25,-13.25,-13.11,-12.99,-12.85,-12.67,-12.64,-12.71,-12.63,-12.59,-12.61,-12.66,-12.55,-12.38],[-8.79,-8.58,-8.36,-8.16,-7.96,-7.78,-7.74,-7.59,-7.33,-7.14,-7.15,-7.08,-7.04,-6.85,-6.74,-6.7,-6.54,-6.43,-6.56,-6.46,-6.27,-6.45,-6.53,-6.57,-6.58,-6.68,-6.86,-7.03,-7.16,-7.4,-7.58,-7.63,-7.58,-7.77,-7.93,-7.98,-7.89,-7.81,-7.86,-7.83,-8.01,-8.12,-8.12,-8.19,-8.25,-8.36,-8.53,-8.66,-8.89,-8.99,-9.21,-9.41,-9.59,-9.69,-9.9,-10.13,-10.28,-10.37,-10.55,-10.7,-10.96,-11.29,-11.78,-12.15,-12.22,-12.18,-12.2,-12.26,-12.3,-12.22,-12.22,-12.69,-13.12,-13.21,-13.27,-13.19,-13.12,-13.09,-13.2,-13.11,-12.71,-12.89,-13.44,-13.09,-12.85,-12.76,-12.63,-12.65,-12.57,-12.46,-12.05,-11.73,-11.74,-11.7,-11.77,-12.07,-12.11,-12.1,-12.07,-12.08,-12.12,-12.2,-12.37,-12.59,-12.89,-12.59,-12.62,-12.65,-13.04,-13.03,-12.89,-12.75,-12.61,-12.41,-12.32,-12.43,-12.38,-12.32,-12.35,-12.34,-12.35,-12.04],[-8.24,-7.98,-7.77,-7.58,-7.42,-7.29,-7.26,-7.12,-6.93,-6.82,-6.79,-6.7,-6.61,-6.48,-6.41,-6.34,-6.3,-6.26,-6.14,-6.1,-6,-6.12,-6.31,-6.33,-6.41,-6.52,-6.68,-6.86,-6.94,-7.23,-7.2,-6.98,-7.13,-7.18,-7.32,-7.32,-7.27,-7.28,-7.27,-7.39,-7.58,-7.68,-7.68,-7.72,-7.75,-7.77,-7.8,-7.87,-7.97,-8.03,-8.2,-8.36,-8.59,-8.75,-8.9,-9.24,-9.4,-9.57,-9.67,-9.87,-10.3,-10.87,-11.49,-11.88,-11.96,-11.94,-11.95,-12.02,-12.03,-11.94,-11.87,-12.28,-12.65,-12.85,-12.82,-12.83,-12.65,-12.63,-12.64,-12.65,-12.35,-12.43,-12.55,-12.16,-11.97,-11.95,-11.74,-11.55,-11.4,-11.31,-11.15,-10.74,-10.83,-10.72,-10.95,-11.3,-11.34,-11.26,-11.16,-11.23,-11.32,-11.42,-11.59,-11.79,-12.1,-12.37,-12.05,-11.97,-12.31,-12.3,-12.16,-12.06,-11.98,-11.9,-11.87,-12.08,-12.11,-12.07,-12.09,-12.1,-12.12,-11.71],[-7.74,-7.44,-7.28,-7.13,-7.02,-6.88,-6.82,-6.67,-6.55,-6.47,-6.45,-6.3,-6.2,-6.15,-6.14,-6.11,-6.05,-5.98,-5.89,-5.92,-5.92,-5.94,-6.1,-6.12,-6.19,-6.35,-6.52,-6.83,-6.95,-7.09,-6.96,-6.97,-6.93,-6.92,-6.94,-6.98,-6.96,-6.97,-6.99,-7.15,-7.31,-7.38,-7.42,-7.45,-7.45,-7.48,-7.5,-7.53,-7.58,-7.62,-7.69,-7.67,-7.63,-7.87,-8.15,-8.72,-8.9,-9,-9.11,-9.32,-9.81,-10.2,-11.26,-11.64,-11.71,-11.69,-11.71,-11.77,-11.75,-11.68,-11.62,-11.9,-12.19,-12.53,-12.55,-12.39,-12.08,-11.79,-11.49,-11.4,-11.14,-11.01,-11.17,-11.09,-10.97,-10.82,-10.62,-10.36,-10.12,-10.16,-10.13,-9.75,-9.95,-9.89,-10.21,-10.46,-10.37,-10.31,-10.24,-10.36,-10.49,-10.62,-10.91,-11.15,-11.17,-11.52,-11.39,-11.18,-11.23,-11.32,-11.11,-11.05,-11.1,-11.26,-11.46,-11.81,-11.84,-11.81,-11.85,-11.82,-11.81,-11.39],[-7.4,-6.99,-6.85,-6.8,-6.67,-6.55,-6.44,-6.35,-6.23,-6.16,-6.1,-6,-5.95,-5.93,-5.93,-5.92,-5.81,-5.75,-5.7,-5.72,-5.72,-5.65,-5.46,-5.26,-5.32,-5.86,-6.38,-6.8,-6.94,-6.92,-6.83,-6.86,-6.87,-6.86,-6.82,-6.84,-6.9,-6.81,-6.81,-6.89,-7.12,-7.15,-7.19,-7.23,-7.25,-7.26,-7.31,-7.31,-7.31,-7.37,-7.42,-7.35,-7.24,-7.4,-7.77,-8.37,-8.59,-8.67,-8.82,-9.06,-9.42,-9.76,-11.03,-11.41,-11.46,-11.44,-11.45,-11.52,-11.46,-11.43,-11.42,-11.48,-11.75,-12.04,-12.01,-11.75,-11.39,-10.87,-10.41,-10.2,-10.02,-9.97,-9.95,-9.87,-9.64,-9.51,-9.52,-9.09,-8.85,-8.92,-9.01,-9.05,-9.19,-9.26,-9.55,-9.59,-9.42,-9.39,-9.34,-9.4,-9.6,-9.63,-9.85,-10.1,-10.17,-10.39,-10.49,-10.51,-10.6,-10.57,-10.43,-10.35,-10.49,-10.69,-11.11,-11.52,-11.55,-11.52,-11.56,-11.57,-11.53,-11.05],[-7.15,-6.63,-6.43,-6.38,-6.33,-6.24,-6.15,-6.1,-6.02,-5.99,-5.91,-5.87,-5.83,-5.84,-5.85,-5.77,-5.69,-5.63,-5.55,-5.55,-5.52,-5.19,-4.91,-4.94,-5.11,-5.61,-6.28,-6.6,-6.75,-6.64,-6.6,-6.68,-6.77,-6.76,-6.75,-6.77,-6.83,-6.75,-6.77,-6.82,-7.04,-6.92,-6.98,-7.08,-7.07,-7.08,-7.15,-7.13,-7.15,-7.2,-7.25,-7.16,-7.11,-7.27,-7.51,-8.07,-8.26,-8.4,-8.57,-8.82,-9.22,-9.99,-10.93,-11.16,-11.21,-11.18,-11.2,-11.26,-11.21,-11.18,-11.08,-11.03,-11.05,-11.08,-11.03,-10.68,-10.32,-9.8,-9.51,-9.27,-8.91,-8.55,-8.55,-8.61,-8.42,-8.48,-8.48,-8.35,-8.19,-8.22,-8.34,-8.57,-8.59,-8.58,-8.72,-8.72,-8.65,-8.74,-8.64,-8.47,-8.45,-8.44,-8.48,-8.65,-8.79,-8.97,-9.07,-9.27,-9.47,-9.79,-9.76,-9.72,-9.93,-10.09,-10.62,-11.2,-11.23,-11.23,-11.28,-11.32,-11.24,-10.75],[-6.95,-6.35,-6.22,-6.07,-6.09,-6.03,-6,-5.94,-5.89,-5.87,-5.82,-5.79,-5.77,-5.77,-5.78,-5.71,-5.63,-5.51,-5.44,-5.43,-5.42,-5.12,-4.86,-5.03,-5.21,-5.48,-6.11,-6.37,-6.44,-6.43,-6.5,-6.59,-6.66,-6.68,-6.66,-6.66,-6.72,-6.76,-6.83,-6.8,-6.93,-6.85,-6.91,-6.95,-6.97,-6.95,-6.99,-7,-7.03,-7.05,-7.06,-7.04,-7.07,-7.2,-7.34,-7.83,-8.02,-8.13,-8.36,-8.61,-9.11,-9.89,-10.75,-10.91,-10.98,-10.93,-10.94,-11,-10.95,-10.9,-10.58,-10.3,-10.07,-9.95,-9.79,-9.5,-9.26,-9.07,-8.97,-8.81,-8.43,-8,-7.95,-7.98,-8.14,-8.16,-8.07,-8.07,-7.98,-7.96,-8,-8.15,-8.11,-8.07,-8.09,-8.11,-8.06,-8.08,-8.16,-8.13,-8.13,-8.07,-7.91,-7.87,-7.89,-7.98,-8.16,-8.26,-8.34,-8.63,-8.82,-8.92,-9.33,-9.61,-10.55,-11,-10.96,-10.94,-11,-11.06,-10.96,-10.45],[-6.59,-6.12,-6.06,-5.91,-5.81,-5.89,-5.9,-5.85,-5.81,-5.8,-5.78,-5.75,-5.73,-5.7,-5.69,-5.66,-5.55,-5.4,-5.27,-5.28,-5.28,-5.14,-4.79,-4.92,-5.08,-5.26,-5.87,-6.28,-6.32,-6.27,-6.39,-6.49,-6.55,-6.57,-6.6,-6.59,-6.62,-6.66,-6.76,-6.76,-6.79,-6.8,-6.79,-6.84,-6.85,-6.84,-6.85,-6.86,-6.91,-6.96,-6.97,-7.05,-7.19,-7.25,-7.28,-7.63,-7.84,-7.92,-8.14,-8.42,-8.96,-9.79,-10.55,-10.66,-10.71,-10.67,-10.68,-10.74,-10.68,-10.63,-10.29,-9.98,-9.77,-9.65,-9.52,-9.34,-9.12,-8.86,-8.67,-8.37,-8.02,-7.77,-7.97,-7.94,-7.95,-7.95,-7.95,-7.94,-7.91,-7.88,-7.98,-8.13,-8.06,-8.04,-8.03,-8.01,-7.97,-7.99,-8.04,-8.05,-8.03,-7.94,-7.76,-7.71,-7.7,-7.77,-8,-8.13,-8.13,-8.18,-8.22,-8.26,-8.26,-9.16,-10.53,-10.74,-10.68,-10.65,-10.71,-10.8,-10.68,-10.43],[-6.17,-6.02,-5.99,-5.87,-5.73,-5.79,-5.82,-5.8,-5.82,-5.79,-5.74,-5.67,-5.63,-5.63,-5.64,-5.61,-5.48,-5.36,-5.2,-5.11,-5.07,-5.01,-4.72,-4.78,-4.89,-4.98,-5.58,-6.07,-6.2,-6.21,-6.31,-6.39,-6.46,-6.47,-6.47,-6.49,-6.5,-6.48,-6.55,-6.58,-6.61,-6.65,-6.69,-6.75,-6.76,-6.77,-6.79,-6.79,-6.82,-6.8,-6.72,-7.01,-7.15,-7.16,-7.21,-7.44,-7.58,-7.65,-7.83,-8.25,-8.87,-9.54,-10.32,-10.43,-10.45,-10.42,-10.43,-10.48,-10.42,-10.35,-10.14,-9.93,-9.74,-9.59,-9.45,-9.33,-9.12,-8.81,-8.47,-8.11,-7.72,-7.48,-7.91,-7.86,-7.79,-7.89,-7.93,-7.88,-7.84,-7.86,-8.01,-8.11,-7.92,-7.92,-7.98,-7.98,-7.96,-7.96,-7.98,-8,-7.97,-7.87,-7.7,-7.69,-7.69,-7.72,-7.9,-8.01,-8.05,-8.09,-8.12,-8.14,-8.19,-9.89,-10.32,-10.44,-10.37,-10.35,-10.43,-10.54,-10.44,-10.35],[-6.01,-5.89,-5.83,-5.81,-5.74,-5.72,-5.71,-5.79,-5.78,-5.71,-5.66,-5.63,-5.6,-5.6,-5.59,-5.56,-5.49,-5.33,-5.13,-4.98,-4.91,-4.9,-4.71,-4.68,-4.74,-4.74,-5.29,-5.86,-6.05,-6.1,-6.15,-6.21,-6.27,-6.26,-6.21,-6.27,-6.31,-6.28,-6.33,-6.4,-6.4,-6.38,-6.41,-6.46,-6.51,-6.57,-6.6,-6.65,-6.66,-6.23,-5.7,-6.85,-7,-7.02,-7.08,-7.3,-7.48,-7.52,-7.64,-8.05,-8.6,-9.25,-10.08,-10.18,-10.2,-10.17,-10.19,-10.24,-10.2,-10.09,-9.98,-9.82,-9.65,-9.52,-9.41,-9.31,-9.12,-8.75,-8.34,-7.93,-7.54,-7.36,-7.81,-7.81,-7.77,-7.85,-7.89,-7.86,-7.87,-7.93,-8.01,-8.04,-7.82,-7.86,-7.91,-7.97,-7.94,-7.93,-7.94,-7.95,-7.93,-7.84,-7.67,-7.68,-7.69,-7.73,-7.77,-7.87,-7.93,-7.99,-8.03,-8.06,-8.14,-9.77,-10.07,-10.15,-10.09,-10.08,-10.15,-10.17,-10.12,-9.85],[-6.07,-5.94,-5.8,-5.79,-5.72,-5.71,-5.56,-5.68,-5.67,-5.64,-5.59,-5.57,-5.53,-5.47,-5.49,-5.54,-5.49,-5.31,-5.1,-4.88,-4.8,-4.79,-4.74,-4.64,-4.67,-4.7,-5.08,-5.66,-5.81,-5.89,-5.97,-6.05,-6.07,-5.95,-5.84,-5.93,-5.94,-5.94,-6.02,-6.19,-6.18,-6.04,-5.99,-6,-6.03,-6.06,-6.1,-6.2,-6.29,-5.82,-5.46,-6.1,-6.63,-6.87,-6.93,-7.12,-7.11,-7.23,-7.55,-7.88,-8.47,-9.04,-9.79,-9.9,-9.95,-9.92,-9.94,-10,-9.96,-9.85,-9.79,-9.7,-9.56,-9.44,-9.36,-9.28,-9.09,-8.7,-8.27,-7.85,-7.43,-7.34,-7.73,-7.73,-7.68,-7.79,-7.85,-7.82,-7.84,-7.88,-7.91,-7.94,-7.8,-7.87,-7.91,-7.93,-7.92,-7.89,-7.89,-7.89,-7.89,-7.82,-7.68,-7.67,-7.67,-7.72,-7.64,-7.76,-7.83,-7.88,-7.94,-8.01,-8.11,-9.59,-9.78,-9.88,-9.81,-9.82,-9.84,-9.84,-9.78,-9.11],[-6.12,-5.9,-5.83,-5.76,-5.7,-5.63,-5.54,-5.57,-5.59,-5.57,-5.5,-5.37,-5.28,-5.24,-5.28,-5.44,-5.5,-5.32,-5.05,-4.79,-4.67,-4.68,-4.71,-4.6,-4.66,-4.7,-4.96,-5.48,-5.61,-5.69,-5.77,-5.89,-5.9,-5.72,-5.56,-5.59,-5.56,-5.59,-5.76,-6.01,-6.01,-5.8,-5.74,-5.75,-5.72,-5.77,-5.84,-5.91,-5.96,-5.67,-5.61,-5.8,-6.39,-6.76,-6.79,-6.75,-6.74,-7.13,-7.53,-7.84,-8.34,-8.91,-9.58,-9.67,-9.7,-9.67,-9.69,-9.75,-9.72,-9.64,-9.6,-9.54,-9.45,-9.37,-9.3,-9.23,-8.94,-8.07,-7.64,-7.25,-7.08,-7.28,-7.62,-7.6,-7.57,-7.64,-7.66,-7.7,-7.71,-7.72,-7.78,-7.87,-7.86,-7.84,-7.83,-7.84,-7.79,-7.8,-7.8,-7.79,-7.82,-7.78,-7.76,-7.77,-7.75,-7.74,-7.52,-7.67,-7.78,-7.84,-7.89,-7.94,-8.11,-9.4,-9.52,-9.6,-9.53,-9.54,-9.58,-9.56,-9.51,-8.73],[-6.06,-5.97,-5.83,-5.75,-5.71,-5.62,-5.55,-5.5,-5.52,-5.45,-5.24,-5.16,-5.14,-5.14,-5.13,-5.17,-5.34,-5.26,-5.03,-4.84,-4.6,-4.6,-4.62,-4.62,-4.67,-4.72,-4.91,-5.36,-5.49,-5.55,-5.64,-5.73,-5.75,-5.63,-5.41,-5.41,-5.4,-5.39,-5.48,-5.89,-5.91,-5.65,-5.6,-5.61,-5.56,-5.54,-5.72,-5.79,-5.8,-5.77,-5.96,-6.13,-6.35,-6.65,-6.68,-6.6,-6.75,-7.12,-7.5,-7.88,-8.26,-8.75,-9.27,-9.44,-9.45,-9.44,-9.44,-9.5,-9.44,-9.4,-9.35,-9.29,-8.86,-8.5,-8.45,-8.43,-8.23,-7.38,-6.97,-6.93,-7.01,-7.14,-7.37,-7.43,-7.45,-7.4,-7.34,-7.33,-7.37,-7.4,-7.58,-7.73,-7.7,-7.67,-7.75,-7.76,-7.64,-7.61,-7.68,-7.69,-7.76,-7.78,-7.77,-7.77,-7.72,-7.68,-7.42,-7.53,-7.67,-7.78,-7.91,-8.1,-8.09,-9.16,-9.27,-9.35,-9.27,-9.27,-9.37,-9.29,-9.24,-8.45],[-6.19,-6.04,-5.9,-5.8,-5.73,-5.63,-5.55,-5.47,-5.45,-5.34,-5.08,-5.03,-5.02,-5.02,-4.98,-4.95,-4.97,-5.11,-5.01,-4.9,-4.75,-4.73,-4.71,-4.68,-4.72,-4.74,-4.85,-5.32,-5.43,-5.47,-5.54,-5.63,-5.64,-5.55,-5.38,-5.38,-5.4,-5.42,-5.5,-5.79,-5.81,-5.55,-5.52,-5.52,-5.49,-5.39,-5.29,-5.67,-5.77,-5.78,-5.95,-6.13,-6.3,-6.55,-6.63,-6.7,-6.92,-7.28,-7.63,-7.98,-8.28,-8.66,-9.04,-9.21,-9.21,-9.19,-9.22,-9.22,-9.11,-9.06,-8.81,-8.66,-8.34,-7.95,-7.79,-7.71,-7.46,-6.94,-6.75,-6.8,-6.9,-7.03,-7.07,-7.27,-7.29,-7.21,-7.15,-7.17,-7.25,-7.25,-7.47,-7.54,-7.48,-7.49,-7.82,-7.82,-7.44,-7.42,-7.51,-7.54,-7.6,-7.64,-7.67,-7.63,-7.66,-7.4,-7.17,-7.17,-7.45,-7.87,-8.35,-8.59,-8.69,-8.98,-9.09,-9.08,-9.01,-9.01,-9.11,-9.06,-9.01,-8.21],[-6.26,-6.13,-5.99,-5.88,-5.76,-5.67,-5.57,-5.44,-5.37,-5.26,-4.99,-4.9,-4.86,-4.78,-4.74,-4.73,-4.78,-4.99,-4.96,-4.87,-4.81,-4.78,-4.75,-4.71,-4.71,-4.77,-4.84,-5.22,-5.32,-5.38,-5.45,-5.53,-5.52,-5.39,-5.28,-5.3,-5.33,-5.37,-5.46,-5.7,-5.71,-5.48,-5.45,-5.43,-5.4,-5.36,-5.34,-5.61,-5.75,-5.79,-5.92,-6.07,-6.26,-6.49,-6.55,-6.55,-6.67,-6.88,-7.15,-7.47,-7.69,-8.32,-8.86,-8.97,-8.97,-8.94,-8.96,-8.96,-8.78,-8.72,-8.39,-8.09,-7.84,-7.58,-7.39,-7.27,-7.11,-6.81,-6.6,-6.73,-6.86,-7,-7.05,-7.16,-7.13,-7,-6.98,-7.06,-7.12,-7.1,-7.36,-7.37,-7.24,-7.39,-7.57,-7.6,-7.4,-7.29,-7.34,-7.28,-7.3,-7.35,-7.36,-7.29,-7.17,-6.97,-6.95,-6.93,-7.24,-7.69,-8.06,-8.04,-8.44,-8.78,-8.87,-8.83,-8.77,-8.78,-8.87,-8.84,-8.78,-8],[-6.33,-6.18,-6.05,-5.95,-5.83,-5.73,-5.6,-5.38,-5.15,-5.04,-4.93,-4.67,-4.58,-4.54,-4.57,-4.68,-4.75,-4.89,-4.86,-4.78,-4.78,-4.78,-4.76,-4.72,-4.69,-4.79,-4.86,-5.11,-5.22,-5.29,-5.35,-5.43,-5.38,-5.26,-5.22,-5.2,-5.15,-5.04,-5.14,-5.6,-5.62,-5.45,-5.44,-5.37,-5.37,-5.39,-5.42,-5.59,-5.64,-5.74,-5.88,-5.99,-6.17,-6.45,-6.47,-6.41,-6.55,-6.7,-6.86,-7.01,-7.35,-8.08,-8.65,-8.72,-8.7,-8.7,-8.72,-8.69,-8.47,-8.45,-8.08,-7.72,-7.46,-7.27,-7.13,-7.02,-6.92,-6.77,-6.68,-6.75,-6.83,-6.92,-6.99,-7.1,-7.02,-6.86,-6.85,-6.9,-6.94,-7,-7.27,-7.24,-7.09,-7.14,-7.18,-7.22,-7.22,-7.17,-7.2,-7.07,-7.1,-7.1,-7.09,-7.09,-7.05,-6.95,-6.75,-6.75,-6.79,-6.92,-7.17,-7.16,-7.99,-8.56,-8.61,-8.6,-8.54,-8.56,-8.65,-8.64,-8.54,-8.09],[-6.34,-6.2,-6.06,-5.95,-5.85,-5.72,-5.49,-5.19,-4.81,-4.65,-4.75,-4.6,-4.29,-4.45,-4.62,-4.68,-4.73,-4.5,-4.55,-4.72,-4.71,-4.74,-4.76,-4.75,-4.76,-4.83,-4.89,-5.04,-5.14,-5.2,-5.26,-5.33,-5.32,-5.27,-5.23,-5.17,-5.09,-5.04,-5.24,-5.54,-5.55,-5.46,-5.45,-5.46,-5.49,-5.49,-5.48,-5.57,-5.7,-5.74,-5.8,-5.85,-5.97,-6.37,-6.38,-6.13,-6.31,-6.49,-6.62,-6.7,-6.94,-7.85,-8.4,-8.48,-8.46,-8.43,-8.45,-8.44,-8.26,-8.15,-7.79,-7.42,-7.16,-7.04,-6.96,-6.87,-6.78,-6.66,-6.62,-6.66,-6.7,-6.74,-6.83,-7.01,-6.91,-6.72,-6.71,-6.75,-6.78,-6.85,-7.1,-7.07,-6.88,-6.92,-6.96,-6.98,-6.98,-7.04,-7.04,-6.9,-6.87,-6.87,-6.88,-6.88,-6.95,-6.83,-6.69,-6.71,-6.71,-6.71,-6.73,-7.04,-7.84,-8.34,-8.39,-8.38,-8.34,-8.34,-8.44,-8.45,-8.34,-8.08],[-6.31,-6.19,-6.04,-5.93,-5.82,-5.61,-5.29,-4.94,-4.59,-4.54,-4.58,-4.66,-4.48,-4.57,-4.65,-4.72,-4.61,-4.26,-4.39,-4.68,-4.73,-4.74,-4.76,-4.78,-4.8,-4.88,-4.93,-5.02,-5.08,-5.12,-5.21,-5.24,-5.23,-5.23,-5.23,-5.2,-5.19,-5.19,-5.29,-5.48,-5.49,-5.41,-5.42,-5.49,-5.51,-5.52,-5.55,-5.62,-5.76,-5.79,-5.84,-5.88,-5.96,-6.29,-6.3,-6,-6.04,-6.24,-6.29,-6.34,-6.75,-7.69,-8.14,-8.23,-8.2,-8.2,-8.22,-8.2,-8.04,-7.88,-7.49,-7.15,-6.94,-6.85,-6.8,-6.74,-6.67,-6.56,-6.51,-6.52,-6.56,-6.58,-6.65,-6.84,-6.78,-6.46,-6.52,-6.55,-6.59,-6.59,-6.89,-6.84,-6.63,-6.7,-6.74,-6.77,-6.81,-6.9,-6.93,-6.83,-6.76,-6.77,-6.78,-6.78,-6.84,-6.77,-6.65,-6.58,-6.57,-6.56,-6.6,-6.91,-7.69,-8.15,-8.21,-8.17,-8.13,-8.15,-8.25,-8.25,-8.12,-7.95],[-6.26,-6.17,-6.09,-5.99,-5.77,-5.39,-5.31,-4.97,-4.64,-4.42,-4.58,-4.66,-4.64,-4.62,-4.7,-4.63,-4.43,-4.4,-4.43,-4.63,-4.73,-4.77,-4.79,-4.84,-4.87,-4.93,-4.98,-5.05,-5.1,-5.15,-5.2,-5.23,-5.13,-5.12,-5.23,-5.23,-5.24,-5.25,-5.33,-5.49,-5.52,-5.45,-5.47,-5.52,-5.55,-5.58,-5.61,-5.68,-5.79,-5.84,-5.88,-5.94,-6.02,-6.25,-6.26,-6.04,-6.01,-6.1,-6.1,-6.18,-6.63,-7.5,-7.89,-7.98,-7.94,-7.94,-7.95,-7.94,-7.81,-7.6,-7.24,-6.95,-6.79,-6.72,-6.66,-6.63,-6.56,-6.49,-6.44,-6.41,-6.4,-6.41,-6.48,-6.68,-6.65,-6.26,-6.28,-6.34,-6.32,-6.33,-6.71,-6.64,-6.32,-6.36,-6.4,-6.42,-6.36,-6.67,-6.8,-6.71,-6.6,-6.63,-6.56,-6.49,-6.62,-6.57,-6.44,-6.44,-6.41,-6.41,-6.47,-6.74,-7.54,-7.98,-8.03,-7.98,-7.94,-7.96,-8.06,-8.02,-7.93,-7.82],[-6.16,-6.04,-6.02,-5.96,-5.74,-5.42,-5.21,-4.92,-4.63,-4.55,-4.51,-4.59,-4.65,-4.64,-4.74,-4.6,-4.48,-4.53,-4.59,-4.67,-4.77,-4.84,-4.88,-4.92,-4.94,-4.97,-5.03,-5.09,-5.12,-5.15,-5.18,-5.24,-5.21,-5.23,-5.27,-5.28,-5.3,-5.32,-5.37,-5.51,-5.54,-5.5,-5.52,-5.58,-5.61,-5.65,-5.7,-5.76,-5.84,-5.89,-5.92,-5.97,-6.02,-6.21,-6.21,-6.02,-6.02,-6.1,-6.07,-6.18,-6.71,-7.42,-7.65,-7.72,-7.68,-7.68,-7.7,-7.67,-7.56,-7.35,-7.05,-6.79,-6.68,-6.64,-6.59,-6.54,-6.48,-6.41,-6.36,-6.36,-6.3,-6.3,-6.39,-6.55,-6.52,-6.26,-6.34,-6.31,-6.31,-6.37,-6.56,-6.54,-6.34,-6.28,-6.33,-6.31,-6.32,-6.59,-6.71,-6.6,-6.31,-6.57,-6.52,-6.33,-6.48,-6.43,-6.31,-6.34,-6.28,-6.33,-6.38,-6.62,-7.44,-7.82,-7.84,-7.79,-7.75,-7.79,-7.88,-7.81,-7.75,-7.67],[-6.21,-5.98,-5.86,-5.78,-5.52,-5.37,-5.14,-4.85,-4.73,-4.55,-4.42,-4.54,-4.56,-4.6,-4.74,-4.77,-4.64,-4.61,-4.66,-4.74,-4.82,-4.91,-4.95,-4.97,-5,-5.05,-5.1,-5.14,-5.16,-5.18,-5.22,-5.27,-5.3,-5.33,-5.35,-5.38,-5.4,-5.41,-5.45,-5.54,-5.59,-5.61,-5.64,-5.68,-5.72,-5.77,-5.82,-5.84,-5.88,-5.93,-5.98,-6.02,-6.04,-6.17,-6.18,-6.05,-6.09,-6.22,-6.21,-6.38,-6.9,-7.28,-7.41,-7.46,-7.42,-7.4,-7.42,-7.43,-7.33,-7.15,-6.87,-6.65,-6.6,-6.56,-6.53,-6.47,-6.39,-6.28,-6.27,-6.38,-6.31,-6.3,-6.36,-6.5,-6.46,-6.3,-6.36,-6.36,-6.4,-6.45,-6.5,-6.49,-6.44,-6.42,-6.47,-6.4,-6.41,-6.57,-6.66,-6.55,-6.47,-6.48,-6.5,-6.47,-6.47,-6.45,-6.45,-6.4,-6.36,-6.37,-6.4,-6.59,-7.34,-7.66,-7.68,-7.6,-7.58,-7.62,-7.74,-7.71,-7.62,-7.53],[-6.16,-5.97,-5.77,-5.58,-5.37,-5.26,-5.06,-4.91,-4.71,-4.41,-4.33,-4.57,-4.55,-4.57,-4.67,-4.79,-4.77,-4.69,-4.74,-4.81,-4.9,-4.98,-5.01,-5.03,-5.06,-5.11,-5.21,-5.25,-5.26,-5.27,-5.3,-5.34,-5.34,-5.36,-5.38,-5.4,-5.43,-5.45,-5.5,-5.61,-5.67,-5.68,-5.72,-5.75,-5.8,-5.84,-5.88,-5.91,-5.93,-5.96,-6.02,-6.08,-6.13,-6.2,-6.23,-6.27,-6.31,-6.39,-6.48,-6.67,-6.93,-7.11,-7.2,-7.19,-7.15,-7.13,-7.15,-7.21,-7.15,-7.02,-6.77,-6.6,-6.53,-6.48,-6.46,-6.42,-6.34,-6.12,-6.18,-6.39,-6.34,-6.34,-6.38,-6.48,-6.42,-6.29,-6.36,-6.4,-6.42,-6.45,-6.5,-6.51,-6.49,-6.49,-6.53,-6.46,-6.47,-6.6,-6.65,-6.54,-6.52,-6.52,-6.56,-6.52,-6.51,-6.51,-6.51,-6.41,-6.39,-6.38,-6.4,-6.56,-7.27,-7.49,-7.51,-7.44,-7.42,-7.46,-7.59,-7.57,-7.48,-7.42],[-6.13,-5.87,-5.66,-5.52,-5.33,-5.19,-5.11,-4.88,-4.56,-4.25,-4.31,-4.58,-4.61,-4.55,-4.54,-4.78,-4.85,-4.8,-4.85,-4.92,-4.95,-5.02,-5.08,-5.13,-5.18,-5.22,-5.26,-5.29,-5.31,-5.34,-5.36,-5.37,-5.37,-5.44,-5.49,-5.52,-5.55,-5.58,-5.62,-5.69,-5.74,-5.77,-5.79,-5.81,-5.85,-5.88,-5.91,-5.94,-5.96,-6.01,-6.06,-6.13,-6.17,-6.24,-6.26,-6.28,-6.36,-6.44,-6.5,-6.61,-6.79,-6.92,-6.95,-6.92,-6.88,-6.87,-6.88,-6.94,-6.96,-6.86,-6.72,-6.61,-6.55,-6.52,-6.51,-6.48,-6.45,-6.39,-6.39,-6.46,-6.45,-6.46,-6.47,-6.49,-6.47,-6.45,-6.44,-6.45,-6.47,-6.49,-6.53,-6.55,-6.54,-6.55,-6.61,-6.53,-6.52,-6.63,-6.67,-6.58,-6.57,-6.61,-6.64,-6.61,-6.59,-6.58,-6.58,-6.49,-6.46,-6.45,-6.45,-6.69,-7.23,-7.34,-7.35,-7.28,-7.27,-7.33,-7.44,-7.41,-7.27,-7.07],[-6.18,-5.84,-5.56,-5.37,-5.31,-5.21,-5.06,-4.66,-4.32,-4.19,-4.36,-4.55,-4.62,-4.63,-4.6,-4.73,-4.86,-4.89,-4.93,-4.94,-5.01,-5.09,-5.13,-5.16,-5.19,-5.22,-5.25,-5.28,-5.31,-5.35,-5.38,-5.4,-5.43,-5.46,-5.49,-5.53,-5.55,-5.58,-5.62,-5.68,-5.72,-5.75,-5.78,-5.81,-5.83,-5.86,-5.89,-5.93,-5.99,-6.01,-6.05,-6.06,-6.15,-6.22,-6.29,-6.35,-6.43,-6.52,-6.61,-6.65,-6.69,-6.71,-6.73,-6.69,-6.65,-6.63,-6.64,-6.69,-6.71,-6.69,-6.63,-6.57,-6.53,-6.53,-6.52,-6.51,-6.5,-6.5,-6.52,-6.51,-6.53,-6.53,-6.54,-6.59,-6.56,-6.56,-6.55,-6.57,-6.6,-6.63,-6.65,-6.66,-6.67,-6.68,-6.7,-6.68,-6.67,-6.71,-6.71,-6.69,-6.67,-6.69,-6.71,-6.7,-6.7,-6.7,-6.7,-6.64,-6.62,-6.61,-6.66,-6.89,-7.12,-7.18,-7.17,-7.13,-7.12,-7.2,-7.28,-7.25,-7.06,-6.74],[-5.7,-5.8,-5.6,-5.36,-5.24,-5.12,-4.83,-4.39,-4.18,-4.33,-4.36,-4.43,-4.63,-4.69,-4.7,-4.75,-4.86,-4.94,-4.98,-5.02,-5.06,-5.08,-5.12,-5.16,-5.2,-5.22,-5.25,-5.29,-5.31,-5.35,-5.38,-5.4,-5.43,-5.46,-5.51,-5.53,-5.56,-5.6,-5.64,-5.68,-5.72,-5.74,-5.77,-5.8,-5.83,-5.87,-5.89,-5.92,-5.96,-6,-6.04,-6.08,-6.13,-6.18,-6.24,-6.28,-6.35,-6.41,-6.47,-6.51,-6.53,-6.54,-6.54,-6.5,-6.46,-6.45,-6.45,-6.49,-6.51,-6.51,-6.53,-6.54,-6.54,-6.56,-6.56,-6.56,-6.58,-6.61,-6.62,-6.6,-6.61,-6.6,-6.63,-6.65,-6.63,-6.61,-6.57,-6.58,-6.59,-6.64,-6.66,-6.68,-6.7,-6.71,-6.72,-6.75,-6.76,-6.77,-6.76,-6.73,-6.74,-6.74,-6.74,-6.75,-6.77,-6.79,-6.79,-6.79,-6.8,-6.81,-6.87,-6.94,-7,-7.04,-7.01,-6.99,-7,-7.07,-7.15,-7.09,-6.92,-6.59],[-5.35,-5.37,-5.27,-5.12,-4.98,-4.83,-4.52,-4.31,-4.2,-4.24,-4.36,-4.45,-4.55,-4.7,-4.77,-4.82,-4.88,-4.98,-5,-5.02,-5.04,-5.09,-5.12,-5.15,-5.18,-5.22,-5.25,-5.29,-5.32,-5.34,-5.38,-5.41,-5.44,-5.46,-5.5,-5.53,-5.58,-5.63,-5.67,-5.7,-5.73,-5.76,-5.8,-5.82,-5.85,-5.89,-5.91,-5.94,-5.98,-6.01,-6.05,-6.09,-6.13,-6.17,-6.22,-6.26,-6.31,-6.34,-6.37,-6.4,-6.4,-6.4,-6.39,-6.35,-6.32,-6.32,-6.32,-6.35,-6.37,-6.37,-6.4,-6.43,-6.45,-6.46,-6.46,-6.48,-6.5,-6.51,-6.52,-6.54,-6.55,-6.55,-6.57,-6.57,-6.59,-6.6,-6.58,-6.59,-6.61,-6.65,-6.68,-6.69,-6.7,-6.69,-6.72,-6.73,-6.75,-6.75,-6.76,-6.77,-6.77,-6.78,-6.78,-6.78,-6.79,-6.8,-6.8,-6.8,-6.8,-6.81,-6.84,-6.89,-6.91,-6.9,-6.87,-6.86,-6.88,-6.96,-7.05,-6.94,-6.78,-6.44],[-5.4,-5.12,-4.9,-4.75,-4.57,-4.37,-4.32,-4.34,-4.29,-4.19,-4.36,-4.5,-4.58,-4.71,-4.82,-4.91,-4.93,-4.96,-4.99,-5,-5.03,-5.08,-5.13,-5.14,-5.13,-5.13,-5.14,-5.16,-5.2,-5.22,-5.25,-5.27,-5.35,-5.4,-5.39,-5.42,-5.49,-5.53,-5.58,-5.61,-5.65,-5.72,-5.76,-5.8,-5.84,-5.88,-5.91,-5.95,-5.99,-6.02,-6.07,-6.11,-6.14,-6.19,-6.23,-6.27,-6.31,-6.33,-6.34,-6.34,-6.32,-6.3,-6.27,-6.23,-6.2,-6.2,-6.2,-6.24,-6.27,-6.29,-6.34,-6.38,-6.4,-6.41,-6.43,-6.43,-6.46,-6.47,-6.49,-6.5,-6.5,-6.51,-6.52,-6.52,-6.53,-6.55,-6.55,-6.56,-6.57,-6.59,-6.61,-6.62,-6.63,-6.63,-6.63,-6.65,-6.65,-6.67,-6.69,-6.71,-6.72,-6.73,-6.74,-6.73,-6.74,-6.74,-6.76,-6.76,-6.78,-6.79,-6.81,-6.8,-6.79,-6.77,-6.76,-6.76,-6.78,-6.86,-6.96,-6.82,-6.62,-6.3],[-5.12,-4.85,-4.56,-4.35,-4.15,-4.16,-4.33,-4.35,-4.35,-4.39,-4.48,-4.56,-4.67,-4.75,-4.85,-4.91,-4.92,-4.95,-4.97,-5,-5.04,-5.06,-5.04,-5.03,-5.03,-5.04,-4.95,-4.91,-4.87,-4.93,-4.96,-5.02,-5.28,-5.36,-5.39,-5.4,-5.44,-5.48,-5.52,-5.56,-5.58,-5.62,-5.67,-5.69,-5.73,-5.77,-5.79,-5.82,-5.86,-5.89,-5.98,-6.01,-6.02,-6.05,-6.1,-6.14,-6.19,-6.22,-6.22,-6.25,-6.24,-6.2,-6.16,-6.12,-6.09,-6.08,-6.1,-6.15,-6.19,-6.24,-6.3,-6.36,-6.39,-6.43,-6.43,-6.44,-6.46,-6.47,-6.5,-6.5,-6.51,-6.51,-6.51,-6.52,-6.52,-6.53,-6.54,-6.55,-6.55,-6.56,-6.58,-6.59,-6.6,-6.6,-6.6,-6.61,-6.61,-6.62,-6.65,-6.66,-6.67,-6.68,-6.69,-6.69,-6.68,-6.69,-6.69,-6.69,-6.68,-6.68,-6.68,-6.7,-6.69,-6.66,-6.64,-6.65,-6.68,-6.77,-6.84,-6.72,-6.49,-6.13],[-4.85,-4.7,-4.48,-4.25,-4,-4.17,-4.35,-4.35,-4.33,-4.44,-4.52,-4.63,-4.68,-4.76,-4.86,-4.89,-4.91,-4.94,-4.97,-5,-4.98,-4.94,-4.94,-4.84,-4.66,-4.47,-4.21,-4.08,-4.17,-4.28,-4.33,-4.42,-5.14,-5.38,-5.32,-5.17,-5.09,-5.17,-5.23,-5.3,-5.37,-5.43,-5.5,-5.56,-5.61,-5.64,-5.67,-5.72,-5.76,-5.82,-5.91,-5.93,-5.9,-5.93,-5.97,-6.01,-6.04,-6.08,-6.1,-6.11,-6.12,-6.08,-6.04,-5.99,-5.98,-5.97,-6,-6.06,-6.12,-6.16,-6.19,-6.28,-6.34,-6.35,-6.35,-6.36,-6.4,-6.43,-6.43,-6.44,-6.48,-6.5,-6.5,-6.52,-6.53,-6.53,-6.54,-6.56,-6.55,-6.54,-6.57,-6.59,-6.6,-6.58,-6.62,-6.63,-6.63,-6.64,-6.66,-6.66,-6.66,-6.67,-6.67,-6.67,-6.67,-6.66,-6.67,-6.66,-6.65,-6.64,-6.63,-6.64,-6.62,-6.57,-6.55,-6.54,-6.58,-6.67,-6.72,-6.64,-6.36,-6],[-4.8,-4.61,-4.45,-4.28,-4.29,-4.42,-4.4,-4.38,-4.37,-4.47,-4.58,-4.66,-4.69,-4.82,-4.85,-4.87,-4.89,-4.93,-4.94,-4.87,-4.86,-4.79,-4.53,-4.19,-3.97,-3.93,-3.9,-3.84,-3.84,-3.96,-4.13,-4.43,-5.2,-5.44,-5.28,-4.94,-4.71,-4.8,-4.86,-4.94,-5.03,-5.09,-5.16,-5.24,-5.32,-5.36,-5.38,-5.46,-5.52,-5.67,-5.86,-5.78,-5.43,-5.38,-5.44,-5.51,-5.63,-5.73,-5.83,-5.9,-5.97,-5.99,-5.92,-5.86,-5.85,-5.86,-5.88,-5.95,-6.02,-6.07,-6.13,-6.17,-6.18,-6.2,-6.19,-6.22,-6.28,-6.32,-6.35,-6.34,-6.36,-6.38,-6.39,-6.4,-6.42,-6.45,-6.46,-6.46,-6.46,-6.47,-6.48,-6.47,-6.46,-6.48,-6.5,-6.53,-6.56,-6.57,-6.6,-6.63,-6.65,-6.67,-6.68,-6.68,-6.68,-6.69,-6.67,-6.68,-6.68,-6.67,-6.65,-6.61,-6.59,-6.5,-6.47,-6.46,-6.51,-6.59,-6.59,-6.54,-6.25,-5.87],[-4.67,-4.63,-4.55,-4.38,-4.52,-4.6,-4.56,-4.49,-4.47,-4.53,-4.64,-4.67,-4.79,-4.8,-4.82,-4.84,-4.89,-4.9,-4.8,-4.79,-4.64,-4.36,-4.08,-3.89,-3.79,-3.78,-3.8,-3.79,-3.81,-3.91,-4.15,-4.69,-5.12,-5.13,-4.87,-4.5,-4.44,-4.51,-4.59,-4.67,-4.74,-4.79,-4.85,-4.93,-4.98,-5.03,-5.07,-5.15,-5.21,-5.39,-5.73,-5.5,-5,-4.81,-4.62,-4.64,-5.02,-5.22,-5.4,-5.56,-5.72,-5.8,-5.77,-5.73,-5.71,-5.72,-5.75,-5.8,-5.84,-5.81,-5.67,-5.61,-5.66,-5.73,-5.79,-5.82,-5.89,-5.96,-6.01,-6.04,-6.09,-6.12,-6.15,-6.17,-6.21,-6.26,-6.3,-6.31,-6.33,-6.36,-6.37,-6.31,-6.27,-6.28,-6.28,-6.29,-6.31,-6.31,-6.37,-6.44,-6.5,-6.56,-6.59,-6.62,-6.63,-6.63,-6.62,-6.61,-6.57,-6.53,-6.55,-6.59,-6.55,-6.47,-6.41,-6.39,-6.43,-6.52,-6.47,-6.44,-6.11,-5.78],[-4.52,-4.52,-4.52,-4.49,-4.48,-4.54,-4.61,-4.61,-4.59,-4.61,-4.66,-4.73,-4.79,-4.78,-4.79,-4.82,-4.85,-4.75,-4.7,-4.55,-4.31,-4.12,-3.94,-3.82,-3.73,-3.72,-3.72,-3.72,-3.74,-3.79,-3.94,-4.44,-4.73,-4.51,-4.18,-4.09,-4.2,-4.28,-4.36,-4.44,-4.5,-4.53,-4.59,-4.64,-4.66,-4.69,-4.74,-4.76,-4.77,-4.84,-4.93,-4.76,-4.7,-4.57,-4.31,-4.25,-4.56,-4.88,-5.1,-5.3,-5.48,-5.57,-5.6,-5.58,-5.56,-5.57,-5.61,-5.6,-5.58,-5.31,-4.93,-4.87,-4.9,-4.94,-4.96,-5,-5.06,-5.1,-5.15,-5.2,-5.24,-5.27,-5.31,-5.34,-5.4,-5.45,-5.5,-5.58,-5.61,-5.71,-5.76,-5.8,-5.88,-5.9,-5.97,-6.02,-6.05,-6.1,-6.13,-6.17,-6.21,-6.28,-6.34,-6.37,-6.39,-6.4,-6.42,-6.39,-6.35,-6.34,-6.36,-6.46,-6.49,-6.42,-6.34,-6.31,-6.34,-6.43,-6.43,-6.37,-6,-5.69],[-4.37,-4.36,-4.39,-4.48,-4.53,-4.51,-4.49,-4.62,-4.63,-4.66,-4.71,-4.76,-4.76,-4.76,-4.77,-4.79,-4.7,-4.67,-4.53,-4.27,-4.08,-3.95,-3.84,-3.75,-3.69,-3.69,-3.64,-3.59,-3.63,-3.67,-3.75,-4.18,-4.31,-4.02,-3.97,-3.95,-3.96,-4.11,-4.22,-4.26,-4.33,-4.32,-4.32,-4.37,-4.38,-4.4,-4.42,-4.4,-4.38,-4.38,-4.36,-4.42,-4.44,-4.31,-4.14,-4.13,-4.44,-4.68,-4.88,-5.07,-5.26,-5.39,-5.44,-5.41,-5.38,-5.39,-5.43,-5.36,-5.29,-4.86,-4.6,-4.52,-4.5,-4.53,-4.55,-4.58,-4.61,-4.65,-4.68,-4.69,-4.69,-4.7,-4.71,-4.72,-4.74,-4.77,-4.8,-4.83,-4.83,-4.87,-4.91,-5.02,-5.15,-5.2,-5.26,-5.34,-5.45,-5.49,-5.48,-5.46,-5.48,-5.54,-5.56,-5.58,-5.62,-5.66,-5.69,-5.72,-5.79,-5.93,-6.12,-6.26,-6.35,-6.38,-6.29,-6.23,-6.26,-6.34,-6.34,-6.29,-5.93,-5.65],[-4.22,-4.28,-4.34,-4.44,-4.5,-4.52,-4.57,-4.61,-4.66,-4.69,-4.76,-4.74,-4.73,-4.74,-4.76,-4.69,-4.61,-4.54,-4.33,-4.13,-3.96,-3.85,-3.76,-3.69,-3.67,-3.66,-3.49,-3.41,-3.53,-3.55,-3.6,-3.88,-3.89,-3.77,-3.9,-3.94,-3.95,-4.1,-4.18,-4.12,-4.18,-4.2,-4.18,-4.18,-4.15,-4.1,-4.2,-4.16,-4.15,-4.19,-4.13,-4.17,-4.17,-4.04,-3.89,-3.95,-4.31,-4.47,-4.64,-4.84,-5.05,-5.19,-5.26,-5.22,-5.2,-5.21,-5.24,-5.14,-5.05,-4.64,-4.28,-3.9,-3.73,-3.74,-3.78,-3.83,-3.88,-3.94,-3.99,-4.06,-4.1,-4.13,-4.17,-4.19,-4.24,-4.29,-4.36,-4.42,-4.44,-4.47,-4.48,-4.48,-4.48,-4.51,-4.57,-4.61,-4.71,-4.69,-4.67,-4.68,-4.73,-4.76,-4.79,-4.84,-4.87,-4.89,-4.9,-4.95,-5.08,-5.32,-5.68,-6.01,-6.19,-6.28,-6.23,-6.16,-6.18,-6.22,-6.25,-6.19,-5.87,-5.64],[-4.15,-4.28,-4.33,-4.39,-4.45,-4.49,-4.54,-4.6,-4.64,-4.65,-4.72,-4.7,-4.7,-4.72,-4.72,-4.58,-4.53,-4.23,-3.98,-3.8,-3.7,-3.62,-3.57,-3.58,-3.58,-3.57,-3.39,-3.37,-3.45,-3.46,-3.48,-3.63,-3.64,-3.75,-3.88,-3.93,-3.99,-4.08,-4.08,-4.01,-4.08,-4.1,-4.07,-4.05,-4.03,-4.02,-4.03,-4.01,-4,-4.01,-3.94,-3.93,-3.91,-3.81,-3.83,-3.95,-4.21,-4.32,-4.47,-4.64,-4.86,-4.98,-5.07,-5.05,-5.02,-5.02,-5.02,-4.92,-4.82,-4.41,-3.86,-3.29,-3.14,-3.15,-3.16,-3.17,-3.18,-3.21,-3.23,-3.27,-3.29,-3.31,-3.32,-3.36,-3.37,-3.39,-3.5,-3.58,-3.64,-3.7,-3.77,-3.86,-3.9,-3.84,-3.84,-3.93,-3.99,-4.02,-4.02,-4.05,-4.09,-4.13,-4.16,-4.22,-4.29,-4.32,-4.26,-4.26,-4.56,-4.84,-5.21,-5.74,-6.05,-6.18,-6.16,-6.08,-6.1,-6.19,-6.16,-6.09,-5.82,-5.67],[-4.11,-4.22,-4.29,-4.37,-4.41,-4.45,-4.5,-4.55,-4.61,-4.68,-4.68,-4.67,-4.68,-4.71,-4.61,-4.53,-4.29,-3.79,-3.59,-3.5,-3.44,-3.41,-3.39,-3.43,-3.4,-3.35,-3.36,-3.35,-3.35,-3.34,-3.42,-3.5,-3.58,-3.7,-3.81,-3.9,-3.96,-4.03,-3.99,-3.89,-4,-4,-3.98,-3.94,-3.91,-3.91,-3.91,-3.91,-3.92,-3.93,-3.88,-3.85,-3.85,-3.83,-3.81,-3.91,-4.14,-4.23,-4.34,-4.49,-4.68,-4.77,-4.85,-4.85,-4.82,-4.82,-4.83,-4.72,-4.58,-4.15,-3.52,-3.05,-2.86,-2.7,-2.65,-2.64,-2.76,-2.78,-2.82,-2.87,-2.86,-2.87,-2.89,-2.92,-2.91,-2.93,-2.99,-3.02,-3.06,-3.08,-3.1,-3.15,-3.23,-3.15,-3.09,-3.13,-3.14,-3.11,-3.1,-3.12,-3.15,-3.14,-3.2,-3.26,-3.4,-3.52,-3.58,-3.62,-4.01,-4.56,-4.98,-5.6,-5.92,-6.05,-6.08,-6.01,-6.02,-6.12,-6.08,-6.02,-5.84,-5.72],[-3.91,-4.05,-4.22,-4.29,-4.3,-4.35,-4.43,-4.49,-4.57,-4.67,-4.64,-4.64,-4.67,-4.68,-4.5,-4.44,-3.97,-3.58,-3.49,-3.29,-3.07,-3.2,-3.35,-3.28,-3.24,-3.24,-3.3,-3.32,-3.32,-3.35,-3.36,-3.41,-3.51,-3.67,-3.82,-3.91,-3.95,-3.97,-4,-3.91,-3.83,-3.88,-3.9,-3.88,-3.85,-3.84,-3.84,-3.84,-3.85,-3.89,-3.92,-3.94,-3.96,-3.98,-4.02,-4.06,-4.09,-4.16,-4.25,-4.36,-4.51,-4.57,-4.66,-4.64,-4.62,-4.64,-4.64,-4.52,-4.34,-3.86,-3.24,-2.81,-2.29,-1.88,-1.8,-1.82,-1.92,-1.95,-1.97,-2.03,-1.99,-2.05,-2.08,-2.11,-2.14,-2.21,-2.32,-2.33,-2.35,-2.36,-2.46,-2.55,-2.64,-2.58,-2.51,-2.54,-2.59,-2.56,-2.52,-2.51,-2.47,-2.47,-2.4,-2.43,-2.57,-2.79,-2.98,-3.22,-3.58,-4.26,-4.83,-5.47,-5.81,-5.94,-5.98,-5.92,-5.95,-6.04,-6.05,-5.96,-5.82,-5.64],[-3.7,-3.98,-4.15,-4.18,-4.19,-4.15,-4.26,-4.45,-4.53,-4.61,-4.59,-4.6,-4.64,-4.59,-4.46,-4.29,-3.7,-3.48,-3.41,-3.03,-2.83,-3.11,-3.33,-3.24,-3.11,-3.15,-3.28,-3.3,-3.27,-3.26,-3.28,-3.35,-3.42,-3.55,-3.69,-3.82,-3.86,-3.91,-3.95,-3.82,-3.6,-3.68,-3.85,-3.83,-3.81,-3.79,-3.78,-3.73,-3.61,-3.72,-3.75,-3.79,-3.88,-3.91,-3.9,-3.83,-3.87,-3.94,-4.02,-4.13,-4.28,-4.36,-4.47,-4.43,-4.43,-4.45,-4.43,-4.32,-4.09,-3.55,-2.97,-2.45,-1.89,-1.62,-1.55,-1.52,-1.51,-1.51,-1.53,-1.54,-1.54,-1.54,-1.52,-1.51,-1.51,-1.54,-1.57,-1.51,-1.58,-1.59,-1.83,-2.06,-1.99,-2.02,-2.17,-2.26,-2.34,-2.35,-2.38,-2.36,-2.25,-2.16,-2.12,-2.14,-2.2,-2.38,-2.6,-2.94,-3.37,-3.98,-4.67,-5.37,-5.74,-5.85,-5.88,-5.84,-5.86,-5.96,-5.96,-5.86,-5.62,-5.47],[-3.62,-3.97,-4.07,-4.11,-4.1,-3.93,-4.21,-4.41,-4.46,-4.56,-4.54,-4.54,-4.58,-4.46,-4.41,-4.09,-3.58,-3.41,-3.34,-2.97,-2.77,-3.09,-3.3,-3.22,-3.11,-3.07,-3.12,-3.24,-3.24,-3.2,-3.19,-3.25,-3.34,-3.43,-3.56,-3.72,-3.81,-3.83,-3.91,-3.75,-3.5,-3.64,-3.81,-3.79,-3.78,-3.75,-3.76,-3.35,-2.83,-2.97,-3.21,-3.41,-3.67,-3.81,-3.76,-3.58,-3.62,-3.76,-3.83,-3.94,-4.09,-4.16,-4.28,-4.25,-4.22,-4.25,-4.23,-4.11,-3.86,-3.33,-2.76,-2.19,-1.76,-1.53,-1.45,-1.41,-1.37,-1.36,-1.35,-1.26,-1.17,-1.19,-1.18,-1.21,-1.25,-1.32,-1.35,-1.27,-1.24,-1.26,-1.55,-1.83,-1.79,-1.84,-1.92,-2,-2.1,-2.15,-2.24,-2.23,-2.12,-1.95,-1.95,-2.03,-2.09,-2.28,-2.49,-2.84,-3.31,-3.8,-4.53,-5.29,-5.67,-5.77,-5.78,-5.76,-5.78,-5.88,-5.83,-5.71,-5.47,-5.35],[-3.78,-3.97,-4.04,-4.09,-4.11,-4.09,-4.21,-4.32,-4.45,-4.46,-4.43,-4.45,-4.48,-4.38,-4.26,-3.78,-3.47,-3.35,-3.29,-3,-2.81,-3.06,-3.28,-3.2,-3.15,-3.09,-3.03,-3.22,-3.2,-3.12,-3.07,-3.06,-3.19,-3.29,-3.4,-3.58,-3.7,-3.74,-3.83,-3.7,-3.61,-3.71,-3.77,-3.73,-3.69,-3.68,-3.69,-3.14,-2.8,-2.7,-2.9,-3.16,-3.43,-3.66,-3.65,-3.46,-3.47,-3.57,-3.66,-3.77,-3.88,-3.96,-4.08,-4.05,-4.02,-4.04,-4.01,-3.88,-3.64,-3.15,-2.63,-2.1,-1.72,-1.54,-1.41,-1.34,-1.27,-1.24,-1.14,-.84,-.72,-.69,-.65,-.68,-.74,-.98,-1.21,-1.22,-1.17,-1.14,-1.42,-1.72,-1.7,-1.66,-1.66,-1.75,-1.86,-1.94,-2.1,-2.1,-1.99,-1.82,-1.95,-2.02,-2.1,-2.25,-2.44,-2.8,-3.3,-3.85,-4.53,-5.25,-5.59,-5.69,-5.69,-5.67,-5.7,-5.78,-5.72,-5.61,-5.37,-5.28],[-3.77,-3.96,-4.02,-4.04,-4.1,-4.12,-4.2,-4.25,-4.39,-4.36,-4.35,-4.42,-4.42,-4.32,-4.15,-3.76,-3.52,-3.4,-3.3,-3.11,-3.1,-3.21,-3.28,-3.24,-3.21,-3.16,-3.21,-3.27,-3.19,-3.1,-3.04,-2.96,-2.97,-3.04,-3.16,-3.41,-3.57,-3.68,-3.71,-3.6,-3.68,-3.71,-3.72,-3.69,-3.67,-3.65,-3.63,-3.31,-2.89,-2.78,-2.83,-2.98,-3.2,-3.46,-3.54,-3.39,-3.43,-3.43,-3.48,-3.54,-3.65,-3.74,-3.88,-3.85,-3.83,-3.84,-3.78,-3.65,-3.43,-2.98,-2.5,-2.03,-1.7,-1.54,-1.39,-1.28,-1.22,-1.16,-.98,-.66,-.58,-.49,-.39,-.32,-.4,-.91,-1.1,-1.15,-1.07,-1.02,-1.26,-1.63,-1.63,-1.64,-1.53,-1.5,-1.63,-1.73,-1.95,-1.96,-1.85,-1.85,-1.98,-2.03,-2.13,-2.29,-2.49,-2.92,-3.34,-3.91,-4.61,-5.19,-5.48,-5.59,-5.59,-5.57,-5.59,-5.7,-5.67,-5.54,-5.32,-5.19],[-3.78,-3.93,-3.95,-3.97,-4.05,-4.08,-4.12,-4.19,-4.3,-4.27,-4.28,-4.35,-4.35,-4.23,-4.11,-3.97,-3.84,-3.71,-3.58,-3.48,-3.42,-3.41,-3.38,-3.37,-3.33,-3.31,-3.28,-3.25,-3.17,-3.09,-3.03,-2.93,-2.93,-2.95,-3.07,-3.29,-3.38,-3.5,-3.56,-3.5,-3.6,-3.64,-3.65,-3.64,-3.66,-3.64,-3.55,-3.48,-3.2,-2.99,-3.01,-3.08,-3.16,-3.29,-3.44,-3.46,-3.47,-3.42,-3.41,-3.4,-3.45,-3.55,-3.66,-3.62,-3.62,-3.65,-3.56,-3.42,-3.2,-2.81,-2.37,-1.95,-1.67,-1.49,-1.24,-1.13,-1.15,-1.09,-.88,-.65,-.54,-.42,-.32,-.24,-.31,-1,-1.09,-1.11,-1.08,-.95,-1.34,-1.61,-1.63,-1.65,-1.62,-1.58,-1.5,-1.56,-1.85,-1.89,-1.84,-2,-1.99,-2.05,-2.18,-2.41,-2.7,-3.17,-3.59,-4.1,-4.66,-5.05,-5.3,-5.5,-5.49,-5.47,-5.49,-5.6,-5.65,-5.53,-5.42,-5.35],[-3.84,-3.89,-3.86,-3.79,-3.87,-3.95,-4.01,-4.13,-4.19,-4.16,-4.19,-4.24,-4.19,-4.09,-3.93,-3.82,-3.72,-3.65,-3.56,-3.48,-3.43,-3.4,-3.38,-3.36,-3.34,-3.32,-3.28,-3.22,-3.13,-3.05,-2.99,-2.92,-2.97,-3,-3.07,-3.19,-3.28,-3.36,-3.41,-3.36,-3.45,-3.53,-3.55,-3.58,-3.59,-3.56,-3.48,-3.43,-3.32,-3.24,-3.19,-3.26,-3.32,-3.32,-3.39,-3.54,-3.45,-3.38,-3.32,-3.27,-3.25,-3.38,-3.44,-3.41,-3.4,-3.44,-3.34,-3.21,-3.01,-2.63,-2.31,-1.9,-1.64,-1.43,-1.11,-.96,-1.06,-.98,-.81,-.67,-.57,-.51,-.5,-.52,-.54,-.89,-1.11,-1.08,-1.09,-1.05,-1.35,-1.56,-1.65,-1.68,-1.74,-1.74,-1.52,-1.58,-1.87,-1.91,-1.93,-2,-2,-2.07,-2.23,-2.53,-2.84,-3.25,-3.68,-4.17,-4.61,-4.95,-5.21,-5.39,-5.37,-5.36,-5.38,-5.49,-5.55,-5.55,-5.52,-5.53],[-3.82,-3.83,-3.72,-3.32,-3.45,-3.81,-3.91,-4.04,-4.05,-4.04,-4.1,-4.16,-4.01,-3.96,-3.68,-3.44,-3.41,-3.42,-3.45,-3.44,-3.43,-3.4,-3.38,-3.34,-3.29,-3.26,-3.2,-3.15,-3.08,-3,-2.95,-3.01,-3.03,-3.09,-3.13,-3.21,-3.24,-3.29,-3.26,-3.24,-3.35,-3.34,-3.46,-3.5,-3.51,-3.5,-3.46,-3.43,-3.41,-3.4,-3.37,-3.29,-2.97,-2.84,-3.17,-3.45,-3.37,-3.26,-3.16,-3.08,-3.04,-3.17,-3.22,-3.19,-3.18,-3.24,-3.12,-2.98,-2.85,-2.46,-2.11,-1.87,-1.63,-1.43,-1.19,-1.07,-1.05,-.96,-.84,-.78,-.78,-.79,-.8,-.81,-.82,-.91,-1.12,-1.1,-1.1,-1.1,-1.35,-1.52,-1.63,-1.69,-1.8,-1.83,-1.81,-1.84,-1.9,-1.91,-1.94,-2.04,-2.05,-2.11,-2.27,-2.54,-2.83,-3.15,-3.57,-4.01,-4.51,-4.93,-5.16,-5.3,-5.28,-5.27,-5.29,-5.39,-5.43,-5.46,-5.5,-5.55],[-3.78,-3.75,-3.64,-3.29,-3.34,-3.7,-3.8,-3.95,-3.95,-3.94,-4.01,-4.04,-3.88,-3.81,-3.55,-3.37,-3.3,-3.35,-3.46,-3.48,-3.48,-3.45,-3.41,-3.38,-3.31,-3.25,-3.18,-3.11,-3.04,-3,-2.96,-2.97,-2.98,-3.02,-3.08,-3.12,-3.14,-3.18,-3.11,-3.15,-3.23,-3.3,-3.37,-3.42,-3.42,-3.43,-3.4,-3.36,-3.33,-3.3,-2.84,-2.71,-2.59,-2.54,-2.49,-2.65,-2.69,-2.68,-2.71,-2.73,-2.84,-2.96,-3.02,-2.98,-2.98,-3.02,-2.9,-2.78,-2.65,-2.31,-2.05,-1.88,-1.64,-1.46,-1.3,-1.17,-1.11,-.99,-.89,-.87,-.86,-.86,-.85,-.84,-.84,-.91,-1.09,-1.08,-1.1,-1.07,-1.23,-1.4,-1.5,-1.55,-1.67,-1.72,-1.76,-1.79,-1.82,-1.89,-1.89,-1.95,-2,-2.05,-2.15,-2.31,-2.53,-2.88,-3.34,-3.81,-4.31,-4.77,-5.09,-5.23,-5.17,-5.16,-5.19,-5.29,-5.32,-5.37,-5.42,-5.46],[-3.67,-3.66,-3.61,-3.55,-3.51,-3.63,-3.67,-3.85,-3.84,-3.85,-3.91,-3.9,-3.77,-3.67,-3.5,-3.4,-3.33,-3.37,-3.45,-3.47,-3.49,-3.46,-3.41,-3.37,-3.3,-3.21,-3.13,-3.03,-2.98,-2.97,-2.92,-2.89,-2.88,-2.89,-2.98,-3.03,-3.06,-3.1,-3.05,-2.97,-2.88,-3.04,-3.21,-3.29,-3.31,-3.3,-3.28,-3.28,-3.38,-3.28,-2.73,-2.54,-2.34,-2.15,-1.91,-2.24,-2.33,-2.36,-2.41,-2.5,-2.63,-2.74,-2.8,-2.76,-2.78,-2.82,-2.71,-2.6,-2.49,-2.35,-2.09,-1.85,-1.61,-1.44,-1.3,-1.2,-1.13,-.97,-.9,-.88,-.87,-.86,-.85,-.84,-.83,-.91,-1.08,-1.05,-1.09,-1.04,-1.13,-1.25,-1.37,-1.43,-1.52,-1.59,-1.63,-1.65,-1.68,-1.72,-1.78,-1.81,-1.77,-1.81,-1.86,-1.99,-2.16,-2.57,-3.08,-3.61,-4.18,-4.73,-4.98,-5.13,-5.07,-5.05,-5.09,-5.19,-5.25,-5.31,-5.37,-5.43],[-3.18,-3.29,-3.43,-3.43,-3.43,-3.52,-3.55,-3.73,-3.72,-3.74,-3.79,-3.73,-3.65,-3.47,-3.32,-3.21,-3.3,-3.39,-3.42,-3.42,-3.39,-3.37,-3.37,-3.33,-3.27,-3.17,-2.96,-2.82,-2.89,-2.89,-2.83,-2.76,-2.77,-2.81,-2.83,-2.88,-2.95,-2.98,-2.93,-2.91,-2.82,-3.01,-3.06,-3.07,-3.13,-3.15,-3.15,-3.25,-3.43,-3.31,-2.61,-2.3,-2.04,-1.79,-1.66,-2.04,-2.15,-2.19,-2.24,-2.31,-2.42,-2.55,-2.59,-2.55,-2.57,-2.62,-2.55,-2.44,-2.36,-2.24,-2.07,-1.84,-1.61,-1.42,-1.29,-1.21,-1.13,-1.01,-.92,-.87,-.84,-.81,-.8,-.79,-.78,-.96,-1.05,-1.03,-1.07,-1.02,-1.08,-1.22,-1.34,-1.35,-1.45,-1.52,-1.56,-1.56,-1.45,-1.4,-1.34,-1.3,-1.45,-1.6,-1.63,-1.87,-2.04,-2.35,-2.81,-3.45,-4.11,-4.7,-4.9,-5.04,-4.97,-4.96,-5,-5.12,-5.2,-5.25,-5.29,-5.35],[-2.51,-2.65,-2.79,-2.92,-3.16,-3.39,-3.48,-3.6,-3.6,-3.6,-3.67,-3.57,-3.51,-3.32,-3.25,-3.15,-3.22,-3.32,-3.31,-3.27,-3.22,-3.25,-3.26,-3.23,-3.2,-3.12,-3,-2.89,-2.85,-2.82,-2.73,-2.59,-2.69,-2.77,-2.74,-2.71,-2.74,-2.74,-2.75,-2.86,-2.9,-2.92,-2.81,-2.75,-2.79,-2.73,-2.59,-2.63,-2.67,-2.66,-2.31,-2.02,-1.78,-1.54,-1.46,-1.9,-2.01,-2.05,-2.08,-2.14,-2.23,-2.36,-2.39,-2.37,-2.37,-2.42,-2.36,-2.3,-2.25,-2.17,-2.04,-1.84,-1.6,-1.42,-1.31,-1.21,-1.11,-1.03,-.91,-.83,-.81,-.79,-.76,-.74,-.75,-.92,-1.07,-1.06,-1.07,-.99,-1.05,-1.14,-1.26,-1.28,-1.38,-1.47,-1.51,-1.46,-.89,-.87,-.96,-1,-1.23,-1.32,-1.39,-1.56,-1.92,-2.18,-2.66,-3.33,-4.02,-4.6,-4.83,-4.92,-4.88,-4.86,-4.92,-5.06,-5.1,-5.05,-4.89,-4.85],[-2.36,-2.44,-2.32,-2.56,-3.07,-3.26,-3.4,-3.46,-3.46,-3.48,-3.53,-3.4,-3.36,-3.15,-3.2,-3.2,-3.14,-3.22,-3.23,-3.22,-3.19,-3.18,-3.15,-3.06,-3.05,-3.01,-2.95,-2.88,-2.79,-2.74,-2.66,-2.51,-2.61,-2.7,-2.68,-2.63,-2.62,-2.6,-2.6,-2.63,-2.69,-2.68,-2.63,-2.55,-2.42,-2.27,-2.12,-2,-2.01,-2.02,-1.94,-1.77,-1.57,-1.45,-1.56,-1.87,-1.9,-1.9,-1.9,-1.93,-2.01,-2.14,-2.18,-2.16,-2.17,-2.21,-2.13,-2.12,-2.08,-2.04,-1.95,-1.81,-1.62,-1.44,-1.3,-1.18,-1.1,-1.04,-.89,-.81,-.8,-.79,-.78,-.77,-.79,-.93,-1.07,-1.07,-1.09,-1.01,-1.03,-1.07,-1.14,-1.23,-1.33,-1.42,-1.49,-1.47,-.99,-.95,-.97,-.96,-1,-1.05,-1.13,-1.2,-1.54,-2.1,-2.51,-3.19,-3.96,-4.55,-4.78,-4.83,-4.78,-4.77,-4.85,-4.93,-4.89,-4.59,-4.34,-4.31],[-2.2,-2.33,-2.4,-2.63,-2.96,-3.08,-3.28,-3.3,-3.31,-3.34,-3.37,-3.25,-3.18,-3.04,-3.1,-3.18,-3.18,-3.2,-3.2,-3.17,-3.1,-3.11,-3.03,-2.92,-2.84,-2.84,-2.77,-2.77,-2.7,-2.65,-2.58,-2.4,-2.34,-2.49,-2.39,-2.49,-2.52,-2.47,-2.35,-2.15,-2.26,-2.31,-2.28,-2.21,-2.13,-1.97,-1.88,-1.82,-1.78,-1.79,-1.78,-1.69,-1.68,-1.72,-1.85,-1.88,-1.82,-1.77,-1.72,-1.74,-1.82,-1.94,-1.97,-1.95,-1.96,-2,-1.9,-1.9,-1.77,-1.81,-1.8,-1.71,-1.57,-1.39,-1.25,-1.18,-1.12,-1.02,-.89,-.84,-.89,-.88,-.87,-.83,-.78,-.96,-.99,-.92,-.93,-.95,-.99,-1.02,-1.12,-1.21,-1.32,-1.42,-1.46,-1.46,-1.18,-1.09,-1.14,-1.19,-1.14,-1.09,-1.04,-1.03,-1.36,-2.02,-2.37,-3.06,-3.88,-4.51,-4.73,-4.76,-4.68,-4.68,-4.78,-4.75,-4.71,-4.38,-4.21,-4.19],[-2.1,-2.22,-2.39,-2.57,-2.79,-2.91,-3.14,-3.15,-3.18,-3.22,-3.23,-3.11,-3.03,-2.9,-2.84,-2.82,-2.76,-2.71,-2.7,-2.72,-2.73,-2.72,-2.72,-2.68,-2.63,-2.61,-2.62,-2.6,-2.53,-2.47,-2.43,-2.32,-2.17,-2.13,-2.17,-2.31,-2.39,-2.29,-1.92,-1.69,-1.65,-1.54,-1.44,-1.48,-1.49,-1.49,-1.46,-1.4,-1.42,-1.53,-1.75,-1.72,-1.68,-1.69,-1.81,-1.78,-1.71,-1.64,-1.57,-1.56,-1.62,-1.74,-1.76,-1.74,-1.75,-1.78,-1.7,-1.67,-1.54,-1.58,-1.6,-1.57,-1.47,-1.36,-1.27,-1.22,-1.17,-1.06,-1.02,-.98,-.98,-.97,-.91,-.84,-.84,-.98,-.96,-.89,-.68,-.69,-.94,-.99,-1.09,-1.19,-1.29,-1.35,-1.33,-1.3,-1.34,-1.39,-1.38,-1.2,-1.09,-1.07,-1.1,-1.15,-1.36,-1.95,-2.27,-2.91,-3.8,-4.42,-4.63,-4.65,-4.59,-4.6,-4.69,-4.64,-4.56,-4.34,-4.21,-4.13],[-2.04,-2.14,-2.3,-2.45,-2.63,-2.76,-2.99,-3,-3.01,-3.07,-3.12,-3.01,-2.89,-2.75,-2.61,-2.48,-2.35,-2.29,-2.24,-2.2,-2.17,-2.14,-2.14,-2.14,-2.15,-2.19,-2.27,-2.31,-2.29,-2.24,-2.18,-2.15,-2.12,-2.08,-2.09,-2.14,-2.13,-1.98,-1.57,-1.24,-1.18,-1.06,-1.03,-1.01,-.99,-.91,-.9,-.88,-.84,-.88,-.95,-1.05,-1.2,-1.26,-1.2,-1.23,-1.24,-1.25,-1.27,-1.31,-1.41,-1.53,-1.55,-1.52,-1.54,-1.58,-1.49,-1.45,-1.33,-1.36,-1.41,-1.43,-1.36,-1.31,-1.26,-1.23,-1.21,-1.19,-1.16,-1.14,-1.11,-1.07,-1.04,-1.03,-1.03,-1.04,-1.02,-.97,-.78,-.66,-.9,-.97,-1.06,-1.15,-1.23,-1.3,-1.31,-1.26,-1.34,-1.36,-1.35,-1.16,-1.17,-1.25,-1.3,-1.36,-1.53,-1.87,-2.21,-2.84,-3.78,-4.33,-4.47,-4.56,-4.5,-4.52,-4.61,-4.62,-4.49,-4.33,-4.23,-4.15],[-2.01,-2.08,-2.21,-2.34,-2.46,-2.58,-2.84,-2.84,-2.88,-2.93,-2.95,-2.83,-2.71,-2.58,-2.46,-2.34,-2.23,-2.17,-2.12,-2.08,-2.05,-2.03,-1.99,-1.99,-1.97,-1.94,-1.86,-1.78,-1.79,-1.81,-1.82,-1.87,-1.93,-1.93,-1.96,-1.97,-1.92,-1.82,-1.46,-1.21,-1.1,-.99,-1.04,-1.04,-1,-.88,-.86,-.84,-.79,-.74,-.73,-.74,-.74,-.75,-.79,-.83,-.88,-.94,-1.01,-1.1,-1.22,-1.33,-1.33,-1.32,-1.33,-1.37,-1.27,-1.22,-1.1,-1.14,-1.26,-1.3,-1.27,-1.22,-1.14,-1.09,-1.08,-1.07,-1.06,-1.06,-1.05,-1.03,-1.05,-1.07,-1.08,-1.07,-1.07,-1.06,-.97,-.78,-.86,-.96,-1.04,-1.11,-1.17,-1.23,-1.32,-1.36,-1.35,-1.33,-1.33,-1.18,-1.26,-1.38,-1.49,-1.56,-1.72,-1.89,-2.2,-2.8,-3.73,-4.23,-4.4,-4.48,-4.41,-4.43,-4.5,-4.46,-4.37,-4.2,-4.12,-4.09],[-1.99,-2.02,-2.09,-2.21,-2.27,-2.42,-2.67,-2.68,-2.72,-2.8,-2.68,-2.64,-2.43,-2.31,-2.22,-2.15,-2.13,-2.07,-2.03,-2.01,-2,-1.99,-1.96,-1.86,-1.86,-1.8,-1.59,-1.42,-1.37,-1.47,-1.58,-1.67,-1.74,-1.78,-1.79,-1.8,-1.79,-1.66,-1.31,-1.1,-1.04,-.98,-.99,-.99,-.92,-.88,-.8,-.63,-.35,-.15,-.2,-.38,-.32,-.18,-.22,-.38,-.46,-.54,-.63,-.83,-1.02,-1.13,-1.12,-1.1,-1.13,-1.15,-1.05,-.99,-.95,-1.05,-1.13,-1.17,-1.04,-.86,-.73,-.64,-.62,-.62,-.61,-.61,-.6,-.49,-.65,-1.07,-1.09,-1.1,-1.1,-1.08,-.98,-.79,-.8,-.95,-.99,-.98,-1.08,-1.17,-1.22,-1.31,-1.34,-1.33,-1.3,-1.25,-1.33,-1.45,-1.57,-1.69,-1.74,-1.92,-2.19,-2.8,-3.7,-4.12,-4.31,-4.37,-4.32,-4.36,-4.41,-4.34,-4.27,-4.14,-4.06,-4.05],[-1.97,-1.99,-2.02,-2.1,-2.18,-2.39,-2.5,-2.52,-2.57,-2.65,-2.49,-2.42,-2.13,-2,-1.87,-1.83,-1.88,-1.75,-1.73,-1.72,-1.77,-1.87,-1.65,-.92,-1.1,-1.56,-1.43,-1.06,-.77,-1.03,-1.46,-1.56,-1.6,-1.63,-1.63,-1.64,-1.62,-1.5,-1.15,-.94,-.86,-.87,-.92,-.89,-.83,-.75,-.52,-0,.36,.59,.35,.05,.16,.42,.49,.29,.12,.07,-0,-.46,-.77,-.89,-.9,-.88,-.91,-.95,-.86,-.86,-.91,-.97,-.98,-.88,-.6,-.42,-.35,-.33,-.33,-.33,-.33,-.32,-.32,-.27,-.29,-.97,-1.12,-1.13,-1.13,-1.11,-.97,-.75,-.77,-.81,-.84,-.83,-1.04,-1.12,-1.2,-1.3,-1.36,-1.34,-1.33,-1.32,-1.39,-1.53,-1.66,-1.79,-1.77,-1.96,-2.13,-2.77,-3.64,-4.01,-4.22,-4.27,-4.23,-4.27,-4.38,-4.23,-4.14,-4.05,-4.06,-4.06],[-1.95,-1.95,-1.92,-1.96,-2.12,-2.28,-2.34,-2.36,-2.43,-2.48,-2.33,-2.18,-1.66,-1.41,-1.33,-1.26,-1.13,-1.06,-1.02,-.85,-.77,-.96,-.7,-.26,-.43,-.96,-1.02,-.64,-.39,-.5,-1.32,-1.44,-1.47,-1.46,-1.45,-1.46,-1.42,-1.33,-1.05,-1.01,-.93,-.84,-.78,-.7,-.68,-.53,-0,.5,.65,.88,.77,.48,.61,.88,.94,.69,.48,.32,.14,-.3,-.55,-.68,-.68,-.68,-.71,-.74,-.65,-.67,-.73,-.79,-.74,-.51,-.29,-.19,-.17,-.21,-.2,-.2,-.2,-.22,-.21,-.14,-.15,-.95,-1.15,-1.17,-1.16,-1.14,-.93,-.73,-.7,-.75,-.79,-.88,-1.08,-1.15,-1.19,-1.29,-1.36,-1.32,-1.32,-1.33,-1.41,-1.55,-1.69,-1.79,-1.84,-1.99,-2.14,-2.79,-3.57,-3.91,-4.14,-4.18,-4.15,-4.18,-4.27,-4.05,-4.01,-3.93,-3.95,-3.98],[-1.94,-1.95,-1.95,-1.97,-2.06,-2.15,-2.17,-2.21,-2.26,-2.24,-2.15,-1.84,-.98,-.62,-.56,-.54,-.44,-.32,-.15,.02,.19,.14,.07,.21,.1,-.13,-.23,-.31,-.3,-.63,-1.12,-1.23,-1.3,-1.3,-1.28,-1.25,-1.22,-1.11,-.87,-.88,-.87,-.78,-.71,-.61,-.39,.03,.51,.68,.74,.99,1.1,.91,1.03,1.19,1.26,1.05,.82,.72,.47,-.1,-.33,-.47,-.47,-.47,-.5,-.51,-.43,-.42,-.42,-.42,-.37,-.26,-.2,-.13,-.11,-.13,-.14,-.13,-.14,-.15,-.12,.08,.17,-.53,-.84,-1.02,-1.01,-.94,-.88,-.68,-.61,-.71,-.82,-.95,-1.09,-1.15,-1.16,-1.28,-1.3,-1.37,-1.34,-1.34,-1.38,-1.53,-1.66,-1.7,-1.83,-2.03,-2.31,-2.83,-3.5,-3.83,-4.05,-4.09,-4.06,-4.09,-4.16,-3.79,-3.91,-3.69,-3.64,-3.58],[-1.93,-1.94,-1.92,-1.88,-1.95,-2,-2.02,-2.06,-2.1,-2.06,-2,-1.52,-.56,-.21,-.12,-.04,.08,.31,.58,.83,1.04,1.18,.91,.71,.66,.52,.11,-.05,-.09,-.36,-.7,-.88,-.99,-1.02,-1,-.99,-.94,-.83,-.73,-.73,-.69,-.63,-.52,-.3,.17,.58,.75,.79,.84,.97,1.14,1.15,1.16,1.3,1.38,1.16,.82,.77,.63,.07,-.14,-.28,-.26,-.25,-.29,-.28,-.21,-.18,-.16,-.13,-.11,-.13,-.12,-.08,-.06,-.08,-.1,-.09,-.08,-.07,-0,.19,.2,-.12,-.5,-.74,-.74,-.67,-.74,-.67,-.67,-.75,-.83,-1,-1.09,-1.14,-1.21,-1.27,-1.32,-1.39,-1.39,-1.45,-1.52,-1.66,-1.8,-1.89,-2.11,-2.32,-2.66,-2.95,-3.4,-3.75,-3.95,-4,-3.97,-4,-4.08,-3.85,-3.82,-3.66,-3.58,-3.51],[-1.98,-1.97,-1.87,-1.75,-1.79,-1.86,-1.87,-1.91,-1.97,-1.95,-1.86,-1.24,-.35,.08,.33,.31,.23,.3,.44,.67,1,1.37,1.14,.9,.9,.84,.53,.38,.28,.13,-.01,-.15,-.23,-.28,-.36,-.47,-.51,-.46,-.25,-.28,-.22,-.11,.03,.23,.76,1.05,1.13,1.1,1.09,1.04,1.1,1.1,1.1,1.11,1.13,1.1,.96,.83,.67,.22,.07,-.07,-.06,-.03,-.06,-.06,.01,.01,.06,.07,.05,.02,-0,.04,.05,-.01,-.03,-.04,-.03,.01,.13,.29,.31,.14,-.21,-.48,-.48,-.5,-.73,-.64,-.62,-.68,-.77,-1,-1.09,-1.14,-1.21,-1.25,-1.32,-1.37,-1.45,-1.55,-1.67,-1.85,-2.05,-2.23,-2.46,-2.68,-2.94,-3.19,-3.46,-3.68,-3.89,-3.91,-3.88,-3.92,-4.01,-3.86,-3.79,-3.71,-3.63,-3.57],[-1.9,-1.76,-1.49,-1.52,-1.6,-1.7,-1.72,-1.75,-1.81,-1.75,-1.67,-.98,-.25,.37,.65,.54,.41,.39,.51,.63,.76,.88,.8,.77,.77,.74,.68,.57,.53,.42,.29,.23,.18,.12,.09,.05,.02,-0,.17,.25,.39,.57,.77,.99,1.42,1.95,2.15,2.04,1.96,1.89,1.73,1.6,1.68,1.54,1.51,1.5,1.43,1.21,.94,.44,.31,.14,.17,.19,.14,.15,.25,.27,.3,.26,.19,.16,.17,.25,.28,.22,.17,.11,.08,.14,.31,.47,.38,.14,-.05,-.21,-.23,-.39,-.7,-.56,-.52,-.53,-.66,-.98,-1.08,-1.14,-1.19,-1.24,-1.3,-1.37,-1.45,-1.57,-1.7,-1.87,-2.07,-2.29,-2.52,-2.74,-2.98,-3.23,-3.47,-3.66,-3.85,-3.81,-3.79,-3.84,-3.9,-3.67,-3.66,-3.56,-3.53,-3.51],[-1.16,-1.08,-1.22,-1.35,-1.44,-1.56,-1.57,-1.61,-1.66,-1.61,-1.52,-.95,-.22,.39,.79,.71,.61,.52,.6,.72,.83,.47,.69,.83,.85,.8,.75,.68,.64,.52,.41,.36,.31,.26,.25,.25,.24,.24,.46,.66,.88,1.2,1.49,1.75,2.08,2.5,2.66,2.72,2.61,2.61,2.58,2.52,2.59,2.69,2.65,2.45,2.2,2,1.34,.68,.56,.34,.38,.39,.35,.39,.49,.69,.93,.91,.81,.76,.74,.72,.77,.79,.75,.63,.65,.52,.54,.66,.56,.56,.36,.31,.28,.13,-.23,-.28,-.41,-.39,-.45,-.62,-.91,-.98,-1.03,-1.06,-1.15,-1.25,-1.35,-1.45,-1.6,-1.79,-1.97,-2.15,-2.39,-2.65,-2.91,-3.17,-3.42,-3.61,-3.76,-3.73,-3.7,-3.76,-3.8,-3.53,-3.58,-3.48,-3.45,-3.43],[-.67,-.81,-1.01,-1.21,-1.32,-1.39,-1.42,-1.45,-1.5,-1.4,-1.35,-.73,-.13,.46,.84,.85,.76,.68,.69,.81,.58,.11,.77,.9,.91,.89,.85,.78,.7,.6,.52,.48,.45,.43,.43,.41,.41,.41,.66,.95,1.26,1.61,1.94,2.21,2.5,2.79,2.96,3.02,2.93,2.84,2.75,2.72,2.92,3.19,3.16,2.72,2.44,2.24,1.53,.83,.73,.55,.58,.59,.54,.64,.73,1.07,1.57,1.73,1.77,1.78,1.78,1.65,1.58,1.61,1.7,1.86,1.87,1.82,1.72,1.71,1.59,1.68,1.54,1.49,1.48,1.37,.59,-.06,-.18,-.25,-.34,-.52,-.66,-.73,-.79,-.84,-.92,-.98,-1.04,-1.04,-1.23,-1.58,-1.8,-1.86,-2.05,-2.28,-2.57,-2.89,-3.18,-3.43,-3.67,-3.64,-3.62,-3.66,-3.72,-3.55,-3.51,-3.44,-3.43,-3.42],[-.54,-.73,-.91,-1.1,-1.2,-1.24,-1.26,-1.3,-1.35,-1.23,-1.15,-.53,-.05,.49,.7,.92,.86,.8,.8,.74,.45,.85,.95,.94,.95,.97,.97,.88,.81,.73,.63,.59,.57,.58,.61,.6,.56,.58,.86,1.13,1.45,1.79,2.08,2.35,2.66,2.93,3.09,3.17,3.09,2.98,2.88,2.89,3.12,3.33,3.19,2.76,2.47,2.26,1.63,.97,.86,.76,.79,.78,.73,.83,.94,1.3,1.78,1.94,2.17,2.27,2.16,2.12,2.04,1.98,2.15,2.08,2.05,2.02,2,1.98,1.93,1.9,1.92,1.93,1.92,1.89,1.41,.18,-.09,-.14,-.27,-.35,-.44,-.49,-.55,-.64,-.66,-.68,-.67,-.58,-.87,-1.21,-1.55,-1.77,-1.92,-2.1,-2.39,-2.71,-3.04,-3.31,-3.59,-3.56,-3.53,-3.59,-3.66,-3.51,-3.46,-3.42,-3.43,-3.47],[-.47,-.63,-.8,-.96,-1.06,-1.09,-1.12,-1.17,-1.2,-1.11,-.97,-.55,-.18,.2,.46,.69,.8,.75,.78,.8,.89,1,.96,.97,.99,1,1.05,1.02,.94,.82,.71,.69,.69,.72,.76,.73,.68,.75,1.06,1.27,1.64,1.98,2.21,2.42,2.72,3.04,3.21,3.35,3.22,3.1,3.02,3.07,3.3,3.37,3.23,2.76,2.49,2.31,1.71,1.12,1.05,.95,.98,.97,.92,1.02,1.15,1.51,1.85,2,2.34,2.42,2.22,2.26,2.32,2.32,2.31,2.21,2.17,2.11,2.13,2.11,2.06,2.03,2.08,2.07,2.06,2.01,1.06,.1,-.05,-.09,-.18,-.26,-.32,-.33,-.34,-.42,-.44,-.43,-.44,-.38,-.71,-1.06,-1.42,-1.76,-1.87,-2.06,-2.36,-2.67,-3.01,-3.28,-3.52,-3.47,-3.46,-3.52,-3.57,-3.44,-3.37,-3.35,-3.35,-3.39],[-.21,-.41,-.63,-.81,-.9,-.94,-.97,-1.02,-1.05,-.98,-.83,-.58,-.34,-.12,.08,.27,.43,.59,.7,.8,.87,.92,.96,.98,1,1.02,1.12,1.11,1.05,.92,.81,.79,.81,.83,.84,.83,.78,.95,1.29,1.44,1.85,2.22,2.37,2.58,2.86,3.16,3.25,3.38,3.35,3.24,3.16,3.25,3.38,3.28,2.99,2.63,2.53,2.35,1.8,1.28,1.22,1.15,1.17,1.16,1.1,1.24,1.35,1.66,1.9,2.04,2.37,2.48,2.28,2.25,2.33,2.42,2.41,2.25,2.22,2.18,2.2,2.17,2.13,2.15,2.25,2.21,2.19,2.08,.3,.01,-.02,-.06,-.13,-.21,-.21,-.22,-.22,-.26,-.31,-.29,-.29,-.29,-.67,-1.06,-1.43,-1.7,-1.81,-1.97,-2.29,-2.64,-2.99,-3.23,-3.44,-3.39,-3.39,-3.45,-3.5,-3.38,-3.28,-3.24,-3.25,-3.29],[.05,-.22,-.5,-.66,-.76,-.79,-.81,-.85,-.86,-.75,-.53,-.07,.26,.48,.62,.74,.84,.89,.95,1.02,1.08,1.17,1.17,1.19,1.27,1.29,1.32,1.24,1.19,1.07,.96,.97,.99,.93,.94,.96,.92,1.21,1.54,1.66,1.98,2.38,2.59,2.82,3.05,3.33,3.29,3.32,3.31,3.31,3.29,3.36,3.34,3.23,2.95,2.67,2.56,2.38,1.89,1.46,1.39,1.34,1.37,1.36,1.3,1.44,1.51,1.7,1.88,2.03,2.23,2.52,2.36,2.25,2.32,2.42,2.4,2.27,2.24,2.23,2.21,2.17,2.14,2.15,2.29,2.26,2.23,1.92,.33,.07,.02,-.02,-.11,-.17,-.16,-.16,-.17,-.21,-.16,-.18,-.16,-.24,-.51,-.7,-.85,-.92,-1.19,-1.55,-1.95,-2.45,-2.97,-3.17,-3.37,-3.32,-3.31,-3.38,-3.43,-3.31,-3.21,-3.18,-3.16,-3.17],[.22,-.09,-.38,-.51,-.64,-.65,-.67,-.71,-.68,-.57,-.27,.41,.9,1.31,1.57,1.72,1.8,1.84,1.88,1.89,1.84,1.82,1.81,1.91,1.86,1.76,1.71,1.62,1.5,1.39,1.41,1.45,1.42,1.35,1.4,1.47,1.44,1.64,1.74,1.84,2.09,2.46,2.74,2.97,3.19,3.34,3.29,3.27,3.27,3.28,3.27,3.28,3.24,3.13,2.95,2.73,2.48,2.21,1.89,1.63,1.54,1.51,1.55,1.53,1.48,1.62,1.73,1.86,1.96,2.06,2.13,2.27,2.29,2.25,2.32,2.34,2.33,2.26,2.28,2.26,2.23,2.19,2.16,2.17,2.28,2.29,2.29,2.07,.76,.34,.14,.01,-.1,-.18,-.13,-.13,-.17,-.15,-.12,-.14,-.14,-.12,-.19,-.26,-.34,-.47,-.81,-1.07,-1.45,-2.21,-2.95,-3.12,-3.28,-3.24,-3.25,-3.31,-3.33,-3.25,-3.18,-3.14,-3.11,-3.11],[.27,.03,-.24,-.38,-.51,-.51,-.52,-.55,-.51,-.41,-.06,.66,1.34,1.9,2.23,2.44,2.47,2.59,2.64,2.59,2.54,2.49,2.44,2.46,2.42,2.35,2.32,2.3,2.23,2.19,2.29,2.32,2.31,2.28,2.45,2.42,2.17,1.93,1.87,1.97,2.21,2.52,2.82,3.06,3.3,3.37,3.26,3.25,3.27,3.35,3.41,3.42,3.34,3.21,3.02,2.79,2.53,2.26,1.99,1.79,1.68,1.69,1.71,1.69,1.65,1.79,1.89,1.96,2.03,2.1,2.16,2.18,2.2,2.23,2.26,2.27,2.28,2.27,2.26,2.26,2.25,2.22,2.18,2.2,2.31,2.33,2.28,2.12,.93,.46,.19,.02,-.06,-.15,-.17,-.15,-.21,-.1,-.08,-.14,-.09,-.07,-.16,-.22,-.29,-.45,-.68,-.89,-1.27,-2.13,-2.93,-3.06,-3.19,-3.16,-3.17,-3.22,-3.19,-3.18,-3.1,-3.05,-3.01,-3.01],[.36,.13,-.11,-.25,-.36,-.37,-.36,-.39,-.3,-.23,.14,.88,1.66,2.24,2.56,2.7,2.8,2.84,2.99,2.87,2.83,2.82,2.81,2.75,2.68,2.63,2.63,2.65,2.64,2.63,2.68,2.8,2.82,2.84,2.92,2.92,2.59,2.08,2.02,2.13,2.28,2.59,2.89,3.12,3.34,3.4,3.23,3.33,3.55,3.84,4.01,4.08,4.08,4,3.86,3.67,3.34,2.85,2.26,1.95,1.85,1.85,1.87,1.85,1.83,1.95,2.02,2.08,2.14,2.2,2.24,2.26,2.28,2.29,2.3,2.3,2.31,2.27,2.23,2.22,2.21,2.21,2.21,2.19,2.19,2.24,2.21,2.06,1.22,.5,.29,.12,-.01,-.11,-.15,-.19,-.24,-.21,-.19,-.23,-.13,-.12,-.16,-.23,-.31,-.42,-.71,-.92,-1.27,-2.18,-2.92,-3,-3.12,-3.08,-3.1,-3.12,-3.09,-3.1,-3.01,-2.97,-2.96,-2.95],[.49,.3,.02,-.08,-.22,-.22,-.21,-.21,-.1,-.03,.31,1.05,1.82,2.35,2.58,2.74,2.89,2.87,2.93,3.02,2.99,2.87,2.87,2.91,2.82,2.76,2.82,2.84,2.7,2.72,2.86,3.01,3.1,3.05,3.11,3.16,2.81,2.28,2.26,2.35,2.43,2.65,2.93,3.16,3.35,3.34,3.29,3.51,3.76,3.97,4.08,4.16,4.18,4.18,4.16,4.12,3.98,3.33,2.42,2.1,2.03,2,2.02,2.02,2,2.13,2.23,2.45,2.62,2.75,2.79,2.85,2.81,2.61,2.47,2.4,2.36,2.32,2.29,2.24,2.21,2.22,2.31,2.3,2.29,2.32,2.19,1.93,1.3,.53,.3,.19,.15,.11,.01,-.22,-.23,-.23,-.22,-.21,-.2,-.24,-.26,-.27,-.3,-.33,-.46,-.8,-1.15,-2.15,-2.91,-2.96,-3.05,-3,-3.02,-3.07,-3.02,-3.02,-2.93,-2.89,-2.85,-2.84],[.64,.43,.17,.07,-.06,-.05,-.06,.01,.1,.15,.61,1.19,1.79,2.33,2.59,2.71,2.85,2.89,2.95,3,3.01,2.88,2.88,3,2.93,2.82,2.84,2.86,2.8,2.88,3.03,3.15,3.17,3.14,3.18,3.24,3.03,2.58,2.55,2.61,2.67,2.83,2.97,3.16,3.27,3.36,3.46,3.69,3.89,4.02,4.11,4.16,4.21,4.22,4.22,4.2,4.09,3.47,2.56,2.25,2.18,2.16,2.18,2.17,2.18,2.33,2.44,2.69,2.83,2.91,2.98,3.11,3.12,2.98,2.88,2.74,2.53,2.39,2.35,2.3,2.24,2.27,2.48,2.48,2.48,2.36,2.14,1.88,1.05,.42,.31,.29,.3,.25,.16,-.22,-.24,-.24,-.18,-.22,-.23,-.27,-.21,-.09,-.1,-.11,-.22,-.73,-1.01,-2.09,-2.86,-2.91,-2.96,-2.93,-2.94,-3.01,-2.92,-2.92,-2.77,-2.64,-2.48,-2.4],[.69,.51,.31,.23,.1,.11,.11,.1,.15,.31,.52,.85,1.68,2.33,2.93,3.06,2.87,2.87,2.89,2.92,2.94,2.93,2.92,3.04,3,2.91,2.89,2.88,2.91,3.01,3.11,3.17,3.21,3.17,3.21,3.3,3.19,2.88,2.83,2.86,2.94,3.06,3.1,3.19,3.3,3.45,3.59,3.8,3.99,4.09,4.15,4.19,4.24,4.27,4.26,4.27,4.19,3.61,2.68,2.41,2.31,2.3,2.32,2.32,2.33,2.49,2.59,2.77,2.87,2.94,2.99,3.17,3.3,3.17,3.02,2.88,2.66,2.47,2.41,2.33,2.26,2.28,2.49,2.56,2.59,2.36,2.16,1.84,.92,.39,.33,.32,.32,.3,.21,-.18,-.2,-.23,-.2,-.15,-.2,-.25,-.19,-.03,.12,-.02,-.23,-.76,-1.04,-2.1,-2.78,-2.85,-2.88,-2.85,-2.87,-2.93,-2.83,-2.8,-2.64,-2.5,-2.36,-2.21],[.65,.6,.45,.38,.25,.26,.26,.23,.27,.43,.54,.67,1.19,2.15,3,3.11,2.99,2.91,2.93,2.95,3,3.15,3.16,3.13,3.05,2.99,2.96,2.96,2.99,3.1,3.17,3.22,3.25,3.22,3.31,3.44,3.32,3.24,3.2,3.19,3.18,3.25,3.29,3.32,3.42,3.55,3.73,3.9,4.07,4.17,4.22,4.26,4.29,4.3,4.31,4.35,4.26,3.66,2.82,2.55,2.45,2.44,2.47,2.47,2.48,2.64,2.66,2.74,2.81,2.88,3.04,3.29,3.29,3.21,3.12,2.99,2.82,2.6,2.54,2.46,2.34,2.34,2.46,2.49,2.5,2.32,2.13,1.85,.92,.43,.37,.35,.36,.34,.24,-.12,-.18,-.17,-.09,-.12,-.18,-.23,-.17,-.02,.09,-.05,-.3,-.74,-1.04,-2.05,-2.71,-2.77,-2.79,-2.76,-2.78,-2.86,-2.74,-2.69,-2.58,-2.43,-2.31,-2.16],[1,.96,.61,.52,.4,.43,.41,.4,.44,.55,.62,.71,1.26,2.27,2.97,3.05,3.02,2.97,2.97,3,3.12,3.24,3.43,3.24,3.15,3.11,3.09,3.09,3.15,3.26,3.36,3.4,3.43,3.42,3.36,3.43,3.47,3.46,3.49,3.5,3.47,3.38,3.4,3.5,3.6,3.72,3.87,4.02,4.19,4.3,4.35,4.36,4.38,4.38,4.41,4.5,4.32,3.73,2.93,2.69,2.58,2.59,2.62,2.6,2.62,2.75,2.85,2.95,2.98,3,3.08,3.29,3.28,3.18,3.11,3.05,2.82,2.65,2.6,2.54,2.41,2.4,2.45,2.44,2.36,2.25,2.1,1.77,1.05,.49,.39,.36,.42,.36,.28,-.03,-.16,-.15,-.1,-.1,-.16,-.21,-.15,-.02,.05,-.08,-.29,-.71,-1.07,-2.05,-2.63,-2.68,-2.68,-2.68,-2.71,-2.79,-2.68,-2.61,-2.49,-2.39,-2.33,-2.18],[1.8,1.52,.79,.67,.55,.58,.57,.56,.6,.67,.7,.74,1.56,2.45,2.91,2.99,2.94,3,3.01,3.1,3.18,3.21,3.29,3.33,3.32,3.28,3.25,3.26,3.24,3.54,3.56,3.59,3.61,3.59,3.56,3.57,3.68,3.74,3.79,3.8,3.78,3.75,3.73,3.78,3.83,3.95,4.09,4.27,4.48,4.58,4.6,4.59,4.59,4.6,4.59,4.56,4.35,3.78,3.08,2.83,2.7,2.71,2.74,2.73,2.77,2.88,2.97,3.07,3.1,3.09,3.14,3.24,3.24,3.17,3.16,3.03,2.82,2.69,2.62,2.56,2.43,2.34,2.29,2.25,2.21,2.11,2.06,1.85,1.01,.56,.5,.42,.49,.41,.29,.01,-.17,-.16,-.16,-.12,-.14,-.18,-.14,-.09,.02,-.12,-.28,-.7,-1.05,-2.02,-2.55,-2.58,-2.58,-2.6,-2.63,-2.73,-2.65,-2.49,-2.32,-2.32,-2.26,-2.17],[2.03,1.61,.98,.82,.69,.72,.73,.71,.87,.87,1.15,1.41,2.48,2.79,2.82,2.86,2.84,2.91,3,3.03,3.05,3.16,3.4,3.55,3.58,3.59,3.59,3.57,3.71,3.91,3.78,3.73,3.8,3.8,3.73,3.73,3.83,3.94,4,3.98,4.02,4.03,4.06,4.12,4.18,4.3,4.48,4.67,4.77,4.89,4.82,4.79,4.79,4.89,4.81,4.69,4.39,3.84,3.17,2.97,2.84,2.84,2.86,2.86,2.9,3.01,3.07,3.16,3.19,3.19,3.18,3.16,3.1,3.06,3.05,2.98,2.87,2.74,2.65,2.55,2.44,2.35,2.26,2.18,2.16,2.07,2.03,1.67,.97,.62,.63,.48,.55,.46,.34,.01,-.18,-.21,-.23,-.23,-.18,-.18,-.19,-.2,-.16,-.22,-.21,-.69,-1.04,-2,-2.44,-2.46,-2.49,-2.5,-2.55,-2.65,-2.5,-2.41,-2.22,-2.23,-2.2,-2.09],[2.18,1.78,1.13,.99,.84,.88,.89,.87,1.02,1.03,1.51,2.24,2.73,2.98,3.16,3.32,3.42,3.58,3.64,3.71,3.87,4.13,4.11,4.11,4.19,4.16,4.02,4.04,4.13,4.26,3.98,3.88,3.91,4,3.97,3.94,4,4.14,4.24,4.24,4.26,4.25,4.27,4.32,4.41,4.53,4.75,4.93,4.89,5.01,5.04,5.01,4.99,5.11,4.93,4.8,4.44,3.88,3.22,3.08,2.96,2.96,2.97,2.95,3.05,3.16,3.22,3.38,3.46,3.49,3.46,3.43,3.49,3.4,3.37,3.31,3.26,3.09,2.85,2.78,2.68,2.56,2.45,2.32,2.18,2.09,2.04,1.62,.97,.62,.47,.46,.46,.45,.31,-.01,-.17,-.22,-.25,-.28,-.31,-.35,-.4,-.46,-.53,-.68,-.93,-1.28,-1.68,-2.15,-2.39,-2.46,-2.43,-2.41,-2.48,-2.57,-2.39,-2.3,-2.22,-2.17,-2.13,-2.09],[2.28,1.94,1.3,1.13,.99,1.02,1.04,1.02,1.14,1.16,1.63,2.34,2.89,3.28,3.54,3.72,3.87,4.01,4.18,4.36,4.49,4.61,4.67,4.67,4.67,4.67,4.66,4.61,4.55,4.38,4.25,4.1,4.05,4.05,4.1,4.27,4.31,4.41,4.44,4.45,4.63,4.55,4.44,4.48,4.57,4.65,4.84,5.01,5.01,5.08,5.1,5.12,5.11,5.03,4.95,4.83,4.48,3.91,3.35,3.29,3.07,3.07,3.08,3.07,3.21,3.32,3.35,3.45,3.54,3.61,3.53,3.5,3.47,3.47,3.46,3.43,3.49,3.46,2.92,2.82,2.8,2.73,2.57,2.37,2.3,2.27,2.1,1.47,.79,.53,.53,.45,.44,.45,.27,-0,-.14,-.2,-.23,-.25,-.26,-.29,-.33,-.38,-.47,-.63,-.89,-1.24,-1.66,-2.07,-2.3,-2.38,-2.33,-2.33,-2.4,-2.49,-2.36,-2.26,-2.19,-2.13,-2.12,-2.12],[2.45,2.14,1.44,1.27,1.12,1.16,1.18,1.16,1.26,1.31,1.79,2.48,3.07,3.53,3.88,4.14,4.34,4.54,4.72,4.8,4.93,5.06,5.11,5.05,5.05,5.12,5.03,5.01,5.01,4.83,4.56,4.56,4.49,4.51,4.6,4.68,4.64,4.7,4.66,4.64,4.7,4.69,4.62,4.62,4.68,4.75,4.92,5.09,5.1,5.13,5.12,5.07,5,4.93,4.93,4.86,4.58,3.96,3.41,3.33,3.21,3.18,3.18,3.16,3.26,3.39,3.43,3.5,3.56,3.57,3.54,3.54,3.5,3.49,3.48,3.54,3.58,3.48,2.93,2.82,2.78,2.71,2.53,2.4,2.29,2.24,2.15,1.45,.75,.61,.6,.51,.49,.51,.38,.2,.17,.07,-.19,-.2,-.21,-.21,-.2,-.21,-.22,-.22,-.27,-.45,-.84,-1.65,-2.08,-2.21,-2.23,-2.23,-2.29,-2.39,-2.25,-2.19,-2.14,-2.1,-2.08,-2.08],[2.61,2.38,1.61,1.47,1.26,1.3,1.31,1.28,1.4,1.46,1.91,2.61,3.23,3.79,4.21,4.6,4.75,4.79,4.94,5,5.11,5.26,5.38,5.29,5.24,5.35,5.31,5.3,5.24,5.13,4.99,4.96,5,4.96,4.87,4.93,5,4.91,4.82,4.73,4.72,4.75,4.74,4.74,4.77,4.81,4.96,5.11,5.16,5.17,4.97,4.76,4.54,4.41,4.45,4.46,4.39,3.88,3.41,3.38,3.29,3.26,3.27,3.25,3.33,3.44,3.5,3.56,3.63,3.62,3.59,3.58,3.52,3.51,3.5,3.51,3.53,3.32,2.9,2.83,2.79,2.72,2.58,2.42,2.28,2.2,2.1,1.36,.73,.6,.56,.54,.51,.53,.62,.64,.62,.51,-.09,-.12,-.16,-.1,-.11,.04,.03,.03,-.14,-.27,-.64,-1.63,-1.96,-2.12,-2.13,-2.15,-2.21,-2.29,-2.13,-2.08,-1.97,-1.87,-1.82,-1.73],[2.67,2.51,1.74,1.62,1.4,1.43,1.43,1.41,1.51,1.61,2.03,2.71,3.37,4,4.43,4.76,4.9,4.94,5.04,5.05,5.17,5.31,5.35,5.33,5.27,5.39,5.43,5.43,5.34,5.33,5.35,5.35,5.44,5.38,5.29,5.27,5.28,5.19,5.04,4.87,4.84,4.87,4.85,4.85,4.83,4.89,5.02,5.08,5.13,5.23,4.92,4.42,3.91,3.72,3.71,3.72,3.72,3.62,3.47,3.38,3.34,3.35,3.35,3.33,3.4,3.48,3.57,3.63,3.7,3.69,3.65,3.62,3.55,3.53,3.52,3.46,3.36,3.17,2.92,2.87,2.78,2.8,2.58,2.39,2.26,2.19,2.07,1.34,.74,.64,.61,.58,.55,.53,.55,.58,.6,.48,.01,-.06,-.11,.01,-.02,.07,.39,.17,-.2,-.25,-.65,-1.63,-1.87,-2.06,-2.05,-2.05,-2.07,-2.13,-2.06,-2.05,-1.94,-1.84,-1.75,-1.37],[2.65,2.55,1.86,1.73,1.54,1.56,1.57,1.54,1.65,1.75,2.14,2.81,3.48,4.1,4.57,4.88,5.12,5.16,5.12,5.11,5.14,5.24,5.2,5.19,5.23,5.43,5.47,5.48,5.38,5.53,5.67,5.75,5.79,5.77,5.67,5.51,5.35,5.31,5.21,5.11,5.08,5.1,5.09,5.09,5.06,5.08,5.16,5.23,5.26,5.22,5.17,4.9,4.28,3.89,3.77,3.75,3.7,3.62,3.52,3.42,3.41,3.44,3.43,3.42,3.44,3.55,3.6,3.65,3.7,3.72,3.69,3.63,3.56,3.5,3.46,3.39,3.26,3.07,2.96,2.95,2.84,2.73,2.52,2.41,2.26,2.16,2.08,1.32,.76,.69,.66,.64,.62,.5,.1,.05,.18,.08,.01,-.04,-.04,.1,.07,.05,.45,.04,-.2,-.28,-.66,-1.55,-1.77,-1.97,-1.95,-1.94,-1.97,-2.06,-1.94,-1.95,-1.87,-1.81,-1.69,-1.16],[2.65,2.55,1.96,1.83,1.67,1.69,1.69,1.65,1.76,1.87,2.25,2.93,3.59,4.2,4.67,4.95,5.11,5.17,5.19,5.22,5.25,5.26,5.14,5.16,5.26,5.45,5.45,5.44,5.34,5.57,5.83,5.89,5.92,5.95,5.98,5.71,5.5,5.5,5.47,5.39,5.35,5.35,5.4,5.38,5.36,5.33,5.31,5.31,5.31,5.35,5.41,5.29,5.18,5.08,5.01,4.93,4.61,4.06,3.62,3.54,3.49,3.51,3.5,3.48,3.53,3.63,3.7,3.69,3.69,3.67,3.62,3.54,3.47,3.42,3.37,3.31,3.21,3.05,2.98,3,2.91,2.87,2.65,2.51,2.32,2.19,2.05,1.41,.88,.77,.7,.7,.67,.53,.09,-.06,-.07,-.1,-.11,-.15,-.11,.02,-.05,-.05,-.16,-.22,-.25,-.31,-.68,-1.48,-1.64,-1.87,-1.85,-1.85,-1.91,-1.97,-1.84,-1.82,-1.74,-1.7,-1.63,-1.38],[2.76,2.67,2.13,1.93,1.78,1.81,1.79,1.77,1.86,1.96,2.34,3.01,3.66,4.27,4.76,4.98,5.12,5.24,5.24,5.24,5.24,5.16,5.14,5.19,5.27,5.39,5.41,5.39,5.33,5.65,5.92,5.93,5.93,5.92,5.93,5.79,5.66,5.62,5.6,5.57,5.5,5.51,5.48,5.46,5.47,5.44,5.42,5.4,5.41,5.45,5.56,5.57,5.5,5.51,5.52,5.53,5.13,4.29,3.71,3.61,3.56,3.58,3.57,3.54,3.6,3.71,3.73,3.72,3.7,3.67,3.62,3.54,3.48,3.43,3.37,3.3,3.2,3.1,3.04,2.92,2.81,2.68,2.56,2.45,2.34,2.29,2.13,1.53,.98,.84,.76,.74,.72,.54,.12,-.06,-.08,-.1,-.12,-.15,-.2,-.21,-.19,-.18,-.26,-.26,-.34,-.44,-.85,-1.47,-1.54,-1.76,-1.73,-1.73,-1.8,-1.86,-1.73,-1.68,-1.67,-1.64,-1.57,-1.42],[2.83,2.75,2.23,2.04,1.89,1.91,1.9,1.89,1.96,2.09,2.42,3.05,3.71,4.31,4.77,4.99,5.07,5.28,5.29,5.29,5.24,5.16,5.15,5.22,5.29,5.3,5.32,5.35,5.36,5.74,5.99,6,5.99,5.98,5.98,5.9,5.87,5.77,5.74,5.67,5.64,5.66,5.69,5.61,5.61,5.61,5.57,5.53,5.5,5.51,5.68,5.7,5.63,5.64,5.63,5.62,5.14,4.26,3.75,3.67,3.62,3.64,3.64,3.61,3.7,3.81,3.86,3.84,3.83,3.78,3.68,3.6,3.59,3.57,3.51,3.33,3.27,3.18,3.01,2.87,2.69,2.55,2.38,2.26,2.29,2.23,2.1,1.63,1.28,1.11,.95,.79,.68,.55,.17,.11,.04,-.02,-.09,-.15,-.2,-.23,-.25,-.26,-.27,-.34,-.47,-.71,-1.09,-1.41,-1.51,-1.66,-1.62,-1.62,-1.69,-1.74,-1.63,-1.59,-1.56,-1.55,-1.55,-1.55],[2.84,2.67,2.29,2.09,1.97,2,2.01,2,2.04,2.18,2.48,3.09,3.73,4.35,4.8,5,5.12,5.36,5.37,5.37,5.26,5.18,5.19,5.23,5.28,5.24,5.24,5.27,5.4,5.8,6.06,6.06,6.13,6.11,6.06,6.04,6.03,5.95,5.94,5.81,5.79,5.94,5.91,5.77,5.77,5.76,5.68,5.62,5.59,5.57,5.62,5.73,5.79,5.72,5.66,5.65,5.08,4.22,3.79,3.75,3.69,3.71,3.7,3.68,3.83,3.88,3.95,4,3.99,4.1,3.83,3.65,3.64,3.62,3.6,3.51,3.38,3.3,3.04,2.83,2.65,2.49,2.3,2.16,2.2,2.15,2.04,1.58,1.38,1.23,.89,.71,.64,.6,.59,.66,.62,.6,.55,.39,.22,.18,.13,.08,.05,-.04,-.22,-.47,-.88,-1.33,-1.43,-1.56,-1.51,-1.51,-1.58,-1.61,-1.52,-1.49,-1.5,-1.5,-1.51,-1.53],[2.65,2.48,2.33,2.14,2.04,2.09,2.11,2.1,2.13,2.27,2.54,3.16,3.78,4.35,4.82,5.01,5.09,5.3,5.47,5.51,5.27,5.22,5.25,5.28,5.26,5.21,5.22,5.26,5.48,5.89,6.14,6.16,6.38,6.33,6.13,6.18,6.15,5.98,6.12,5.92,5.94,6.05,6.08,5.93,5.9,5.86,5.79,5.74,5.71,5.71,5.71,5.71,5.7,5.69,5.71,5.65,5.08,4.2,3.84,3.79,3.76,3.77,3.76,3.74,3.9,3.94,4.03,4.03,4,4.1,3.95,3.67,3.65,3.64,3.6,3.61,3.53,3.41,3.1,2.82,2.62,2.45,2.28,2.16,2.19,2.12,2.03,1.59,1.44,1.28,.86,.66,.72,.73,.76,.77,.68,.91,.85,.71,.44,.37,.35,.39,.43,.38,.3,.24,-.21,-1.12,-1.26,-1.45,-1.4,-1.39,-1.45,-1.46,-1.36,-1.11,-1.01,-.92,-.85,-.84],[2.74,2.55,2.42,2.28,2.14,2.17,2.2,2.2,2.23,2.36,2.6,3.23,3.78,4.27,4.72,4.98,5.13,5.18,5.15,5.18,5.19,5.23,5.27,5.28,5.24,5.21,5.23,5.28,5.54,5.99,6.22,6.22,6.38,6.35,6.19,6.25,6.26,5.99,5.97,6.04,6.09,6.1,6.1,6.07,6.03,5.99,5.95,5.91,5.89,5.87,5.87,5.86,5.81,5.79,5.78,5.71,5.19,4.29,3.9,3.85,3.81,3.83,3.82,3.79,3.93,4.01,4.17,4.12,4.11,4.23,4.08,3.74,3.66,3.64,3.59,3.59,3.51,3.42,3.09,2.86,2.66,2.5,2.34,2.22,2.19,2.17,2.05,1.63,1.48,1.33,.91,.62,.68,.69,.7,.69,.8,1.18,1.18,.71,.53,.44,.43,.49,.5,.46,.29,.27,-.15,-1.01,-1.12,-1.33,-1.27,-1.27,-1.34,-1.32,-1.24,-.99,-.84,-.77,-.71,-.63],[2.79,2.68,2.49,2.38,2.25,2.25,2.27,2.28,2.31,2.42,2.62,3.12,3.54,3.96,4.33,4.45,4.67,4.87,4.95,5.06,5.11,5.18,5.2,5.21,5.19,5.23,5.27,5.33,5.59,6.09,6.29,6.29,6.31,6.32,6.29,6.34,6.45,6.19,6.22,6.24,6.24,6.36,6.32,6.23,6.18,6.14,6.1,6.07,6.05,6.04,6.04,6.02,5.98,5.92,5.9,5.83,5.24,4.33,3.95,3.89,3.86,3.88,3.86,3.84,3.97,4.04,4.15,4.13,4.24,4.23,4.16,3.83,3.66,3.63,3.59,3.55,3.46,3.39,3.04,2.86,2.69,2.57,2.41,2.27,2.17,2.09,2.01,1.62,1.51,1.38,1.02,.64,.67,.64,.63,.63,1.01,1.18,1.07,.69,.61,.51,.51,.57,.62,.43,.31,.29,-.12,-.94,-.98,-1.2,-1.14,-1.14,-1.21,-1.19,-1.1,-.91,-.79,-.72,-.67,-.57],[2.87,2.78,2.58,2.46,2.35,2.31,2.35,2.37,2.38,2.48,2.66,2.98,3.29,3.58,3.85,4.06,4.28,4.5,4.68,4.84,4.99,5.08,5.13,5.17,5.21,5.26,5.31,5.4,5.78,6.25,6.38,6.38,6.4,6.41,6.46,6.48,6.61,6.63,6.63,6.64,6.58,6.59,6.64,6.53,6.48,6.34,6.19,6.16,6.22,6.26,6.18,6.18,6.16,6.02,5.95,5.86,5.3,4.34,4.01,3.93,3.96,3.93,3.92,3.9,4.04,4.07,4.11,4.08,4.16,4.09,3.84,3.65,3.62,3.6,3.59,3.48,3.44,3.35,2.97,2.85,2.71,2.64,2.4,2.22,2.15,2.08,1.99,1.61,1.52,1.43,1.15,.76,.69,.64,.63,.65,.74,.71,.68,.7,.67,.58,.6,.66,.67,.44,.36,.34,-.08,-.81,-.89,-1.07,-1.01,-1.02,-1.09,-1.07,-1,-.83,-.71,-.64,-.59,-.52],[2.92,2.82,2.64,2.54,2.45,2.41,2.43,2.44,2.44,2.55,2.69,3,3.32,3.59,3.85,4.07,4.29,4.51,4.7,4.87,5.02,5.13,5.21,5.3,5.37,5.47,5.6,5.81,6.14,6.45,6.5,6.49,6.5,6.5,6.58,6.68,6.87,6.92,6.96,7,6.96,6.92,6.99,6.99,6.83,6.57,6.35,6.38,6.59,6.76,6.88,6.9,6.76,6.3,6.16,5.96,5.42,4.4,4.07,3.98,3.97,3.98,3.96,3.95,4.06,4.11,4.1,4.06,3.95,3.79,3.61,3.5,3.44,3.4,3.48,3.4,3.33,3.21,2.92,2.78,2.64,2.52,2.37,2.22,2.12,2.07,1.96,1.65,1.55,1.48,1.38,.87,.66,.67,.63,.63,.73,.67,.62,.63,.63,.61,.65,.64,.58,.5,.38,.35,-.05,-.72,-.8,-.94,-.87,-.9,-.97,-.94,-.86,-.73,-.65,-.61,-.46,-.63],[2.88,2.8,2.69,2.6,2.54,2.48,2.51,2.5,2.5,2.68,2.73,3.17,3.72,4.05,4.26,4.44,4.63,4.85,5.07,5.29,5.49,5.66,5.78,5.9,5.99,6.08,6.18,6.31,6.51,6.59,6.57,6.57,6.57,6.6,6.67,6.8,7.08,7.05,7.02,7.05,7.07,7.04,7.05,7.06,6.95,6.69,6.52,6.65,6.87,7.1,7.2,7.18,7.03,6.5,6.28,6.06,5.43,4.42,4.11,4.03,4.02,4.04,4.01,3.97,4.05,4.12,4.15,4.1,4.03,3.92,3.76,3.63,3.53,3.44,3.37,3.28,3.21,3.11,2.96,2.83,2.69,2.56,2.42,2.3,2.18,2.08,1.99,1.73,1.66,1.6,1.48,.92,.67,.65,.65,.62,.61,.67,.6,.56,.5,.5,.48,.52,.5,.39,.36,.3,-.03,-.63,-.69,-.79,-.75,-.76,-.86,-.81,-.74,-.63,-.6,-.49,-.46,-.64],[2.95,2.87,2.75,2.64,2.6,2.55,2.56,2.55,2.56,2.76,2.79,3.21,3.87,4.21,4.36,4.5,4.7,4.94,5.21,5.49,5.78,6.02,6.22,6.39,6.51,6.58,6.63,6.69,6.72,6.72,6.72,6.76,6.75,6.76,6.8,6.92,7.14,7.11,7.08,7.16,7.11,7.05,7.04,7.1,7.05,6.8,6.73,6.93,7.15,7.29,7.24,7.22,7.01,6.53,6.32,6.07,5.4,4.39,4.13,4.03,4.06,4.07,4.04,4.01,4.11,4.18,4.19,4.16,4.11,3.99,3.84,3.69,3.56,3.47,3.35,3.25,3.13,2.98,2.81,2.69,2.64,2.55,2.43,2.33,2.25,2.18,2.08,1.95,1.76,1.68,1.63,1.19,.97,.91,.82,.75,.68,.6,.52,.46,.41,.37,.35,.3,.26,.21,.12,-.02,-.28,-.52,-.64,-.66,-.62,-.64,-.72,-.67,-.6,-.54,-.52,-.44,-.45,-.65],[2.95,2.88,2.8,2.7,2.67,2.6,2.64,2.63,2.63,2.84,2.87,3.22,3.88,4.25,4.39,4.54,4.78,5.05,5.29,5.56,5.83,6.07,6.26,6.42,6.56,6.62,6.67,6.71,6.76,6.8,6.85,6.93,6.98,6.99,6.98,7.05,7.27,7.2,7.14,7.18,7.08,7.05,7.04,7.12,7.11,6.93,6.98,7.19,7.32,7.3,7.22,7.22,6.95,6.48,6.34,6.08,5.31,4.39,4.19,4.1,4.12,4.13,4.1,4.12,4.2,4.27,4.35,4.34,4.43,4.56,4.44,4.02,3.66,3.51,3.36,3.12,3.08,2.87,2.68,2.62,2.56,2.52,2.43,2.35,2.26,2.18,2.18,1.94,1.78,1.71,1.95,1.74,1.55,1.23,1.05,.92,.78,.68,.82,.98,.74,.56,.47,.46,.45,.4,.21,-0,-.23,-.4,-.53,-.52,-.49,-.52,-.6,-.54,-.48,-.46,-.49,-.53,-.51,-.65],[2.97,2.92,2.85,2.75,2.73,2.64,2.69,2.7,2.7,2.8,2.88,3.23,3.79,4.18,4.4,4.62,4.9,5.2,5.45,5.68,5.92,6.11,6.27,6.42,6.54,6.6,6.66,6.74,6.79,6.83,6.88,7,7.07,7.1,7.1,7.15,7.39,7.31,7.22,7.14,7.06,7.04,7.02,7.11,7.14,7.1,7.22,7.34,7.37,7.29,7.23,7.22,6.9,6.5,6.37,6.07,5.26,4.41,4.23,4.18,4.17,4.17,4.15,4.17,4.24,4.33,4.4,4.41,4.49,4.81,4.68,4.2,3.77,3.63,3.46,3.14,2.87,2.58,2.54,2.55,2.51,2.49,2.43,2.38,2.3,2.21,2.1,1.91,1.83,1.78,1.99,1.83,1.55,1.21,1.03,.94,.89,1.05,1.26,1.25,1.07,.93,.78,.75,1.09,1.07,.71,.59,.18,-.23,-.36,-.39,-.36,-.38,-.49,-.44,-.37,-.41,-.46,-.53,-.6,-.64],[2.93,2.88,2.83,2.78,2.72,2.69,2.74,2.76,2.78,2.79,2.87,3.08,3.45,3.85,4.2,4.56,4.89,5.19,5.47,5.73,5.95,6.11,6.22,6.37,6.48,6.54,6.6,6.7,6.8,6.97,7.09,7.13,7.11,7.15,7.12,7.2,7.41,7.31,7.25,7.13,7.07,7.03,7.01,7.03,7.09,7.16,7.33,7.43,7.37,7.32,7.18,7.23,6.89,6.55,6.35,6.06,5.25,4.42,4.28,4.16,4.2,4.21,4.19,4.22,4.28,4.32,4.38,4.43,4.45,4.68,4.78,4.32,3.89,3.74,3.56,3.23,2.91,2.61,2.55,2.54,2.51,2.48,2.43,2.39,2.36,2.28,2.16,1.89,1.75,1.69,1.75,1.63,1.43,1.21,1.09,1,1.17,1.26,1.29,1.31,1.34,1.22,1.08,.99,1.33,1.19,.76,.68,.31,-.09,-.22,-.26,-.23,-.26,-.36,-.28,-.23,-.29,-.39,-.48,-.59,-.65],[2.9,2.87,2.86,2.83,2.76,2.73,2.78,2.81,2.81,2.8,2.88,3.08,3.5,3.91,4.28,4.64,4.95,5.22,5.53,5.79,5.98,6.14,6.22,6.3,6.4,6.47,6.52,6.6,6.8,7.03,7.12,7.18,7.12,7.19,7.17,7.25,7.4,7.29,7.2,7.12,7.07,7.02,6.99,6.96,6.95,6.94,7.05,7.22,7.13,6.99,6.78,6.93,6.77,6.46,6.26,5.97,5.23,4.47,4.33,4.21,4.25,4.27,4.24,4.29,4.36,4.42,4.48,4.52,4.54,4.78,4.65,4.4,4.01,3.86,3.66,3.38,3.05,2.59,2.55,2.52,2.5,2.5,2.47,2.44,2.42,2.37,2.27,1.96,1.81,1.67,1.56,1.47,1.39,1.34,1.32,1.35,1.35,1.33,1.26,1.31,1.38,1.4,1.35,1.25,1.43,1.2,.8,.71,.39,.05,-.12,-.13,-.11,-.14,-.23,-.11,-.09,-.16,-.16,-.16,-.48,-.64],[2.93,2.9,2.89,2.86,2.81,2.77,2.82,2.85,2.84,2.82,2.92,3.16,3.89,4.51,5.01,5.27,5.49,5.63,5.78,5.98,6.03,6.13,6.24,6.29,6.39,6.47,6.56,6.63,6.77,6.96,7.12,7.14,7.1,7.17,7.16,7.24,7.28,7.21,7.13,7.02,7,7,6.97,6.94,6.89,6.86,6.84,6.75,6.61,6.45,6.27,6.06,5.85,5.64,5.37,5.12,4.74,4.44,4.3,4.25,4.29,4.31,4.29,4.35,4.44,4.48,4.5,4.51,4.48,4.51,4.39,4.19,4.08,3.96,3.79,3.63,3.32,2.6,2.54,2.52,2.53,2.65,2.62,2.56,2.53,2.49,2.4,2.11,1.88,1.77,1.71,1.64,1.56,1.51,1.48,1.46,1.41,1.38,1.31,1.32,1.38,1.37,1.4,1.39,1.31,1.26,.87,.82,.48,.19,-.01,-0,.01,-.02,-.1,.01,.05,.06,.02,-.03,-.22,-.34],[2.98,2.94,2.92,2.9,2.87,2.8,2.83,2.88,2.88,2.85,2.97,3.1,3.9,4.66,5.26,5.45,5.54,5.75,6.31,6.28,6.19,6.2,6.24,6.36,6.43,6.5,6.57,6.66,6.77,6.88,6.97,7.02,7.07,7.1,7.14,7.27,7.35,7.23,7.17,6.96,6.95,6.97,6.97,6.93,6.91,6.87,6.82,6.73,6.62,6.49,6.33,6.12,5.89,5.62,5.39,5.11,4.77,4.47,4.32,4.28,4.35,4.36,4.32,4.41,4.52,4.57,4.6,4.63,4.66,4.63,4.43,4.25,4.13,4,3.88,3.76,3.66,3.07,2.72,2.73,2.87,3.03,3.03,2.92,2.82,2.71,2.54,2.29,1.94,1.82,1.77,1.73,1.65,1.58,1.49,1.46,1.41,1.35,1.33,1.3,1.31,1.3,1.31,1.31,1.3,1.28,1.22,1.15,.6,.32,.18,.13,.14,.1,.03,.11,.17,.25,.25,.22,.2,.16],[2.98,2.96,2.96,2.95,2.92,2.85,2.85,2.91,2.9,2.88,2.98,3.09,3.77,4.54,5.05,5.29,5.59,5.82,6.07,6.23,6.18,6.18,6.23,6.38,6.45,6.5,6.56,6.59,6.64,6.78,6.9,6.99,7.08,7.13,7.18,7.27,7.21,7.16,7.06,6.95,6.94,6.98,6.96,6.95,6.99,6.88,6.82,6.75,6.74,6.92,6.87,6.83,6.62,6.34,6.11,5.85,5.31,4.61,4.43,4.35,4.39,4.4,4.36,4.49,4.58,4.68,4.77,4.99,4.98,5.09,4.97,4.81,4.69,4.53,4.47,4.39,4.3,4.15,3.94,3.83,3.76,3.62,3.49,3.3,3.14,2.95,2.79,2.61,2.29,2.14,2.06,1.99,1.89,1.81,1.75,1.71,1.66,1.6,1.56,1.51,1.47,1.44,1.43,1.43,1.43,1.32,1.27,1.16,.54,.46,.26,.23,.26,.21,.15,.22,.29,.41,.42,.38,.34,.3],[3.05,3.08,3.14,3.2,3.01,2.95,2.9,2.93,2.94,2.92,3.01,3.11,3.55,4.19,4.85,5.29,5.61,5.84,5.99,6.15,6.15,6.16,6.22,6.32,6.4,6.52,6.62,6.57,6.59,6.75,6.88,7.01,7.09,7.1,7.14,7.24,7.13,6.95,6.91,6.88,6.89,6.94,6.97,6.91,6.91,6.9,6.84,6.77,6.76,7.08,7.34,7.21,6.85,6.53,6.37,6.21,5.48,4.64,4.49,4.4,4.45,4.47,4.43,4.55,4.66,4.74,4.81,4.89,5.08,5.23,5.21,4.98,4.76,4.66,4.62,4.54,4.41,4.3,4.19,4.07,4.08,3.89,3.74,3.51,3.3,3.13,2.87,2.71,2.56,2.43,2.32,2.26,2.14,2.06,2.13,2.16,2.07,1.89,1.88,1.85,1.84,1.85,1.85,1.82,1.77,1.64,1.51,1.34,.73,.55,.34,.35,.35,.31,.26,.34,.47,.7,.71,.64,.59,.51],[3.54,3.51,3.54,3.49,3.1,3.04,2.93,2.96,2.99,2.98,3.01,3.14,3.39,4.14,4.87,5.31,5.6,5.81,5.97,6.15,6.17,6.2,6.17,6.25,6.34,6.5,6.53,6.55,6.58,6.75,6.87,6.98,7.06,7.07,7.15,7.21,7.11,6.89,6.86,6.83,6.82,6.87,6.89,6.9,6.95,6.94,6.86,6.78,6.77,7.09,7.27,7.18,6.76,6.49,6.39,6.18,5.42,4.65,4.53,4.51,4.52,4.52,4.48,4.61,4.73,4.77,4.85,4.95,5.07,5.18,5.16,4.95,4.76,4.71,4.71,4.55,4.45,4.35,4.26,4.11,4.15,4.05,3.91,3.63,3.39,3.25,2.96,2.71,2.61,2.5,2.43,2.33,2.23,2.22,2.31,2.31,2.24,1.96,1.93,1.96,1.93,1.9,1.93,1.9,1.87,1.76,1.67,1.49,.83,.64,.42,.45,.46,.42,.39,.46,.68,.94,.99,.97,1,.91],[3.75,3.63,3.59,3.57,3.22,3.08,2.99,2.99,3.02,3.03,3.03,3.17,3.27,3.91,4.61,5.14,5.46,5.71,5.92,6.1,6.13,6.17,6.1,6.13,6.19,6.28,6.38,6.48,6.6,6.71,6.82,6.92,7,7.07,7.14,7.22,7.09,6.89,6.84,6.79,6.79,6.84,6.9,6.88,6.97,6.95,6.87,6.79,6.78,7.03,7.08,7.1,6.72,6.45,6.4,6.19,5.39,4.7,4.61,4.56,4.56,4.57,4.53,4.66,4.77,4.8,4.99,5.13,5.05,5.11,5.1,4.91,4.78,4.75,4.73,4.56,4.53,4.45,4.25,4.15,4.08,4.04,3.91,3.65,3.44,3.27,2.98,2.74,2.65,2.56,2.47,2.41,2.38,2.35,2.41,2.42,2.37,2.18,2.12,2.13,2.06,1.92,1.91,1.97,2,1.91,1.76,1.6,.92,.72,.52,.55,.56,.52,.5,.57,.78,1.01,1.06,1.06,1.09,1.15],[3.92,3.68,3.62,3.56,3.33,3.1,3.06,3.02,3.05,3.07,3.07,3.14,3.23,3.53,4.11,4.63,5.04,5.34,5.58,5.76,5.85,5.88,5.93,6.05,6.1,6.15,6.25,6.37,6.5,6.64,6.75,6.86,6.94,7.03,7.13,7.23,7.07,6.93,6.87,6.78,6.76,6.79,6.83,6.83,6.89,6.92,6.88,6.8,6.78,6.87,6.89,7,6.67,6.44,6.41,6.19,5.38,4.81,4.71,4.57,4.62,4.62,4.58,4.75,4.79,4.83,4.89,4.95,4.98,5.02,5.03,4.89,4.81,4.79,4.73,4.68,4.65,4.49,4.29,4.15,4.03,3.98,3.92,3.89,3.76,3.38,2.98,2.77,2.7,2.62,2.56,2.51,2.48,2.43,2.41,2.4,2.46,2.37,2.31,2.29,2.15,1.99,1.93,2.03,2.09,1.92,1.8,1.62,.97,.8,.69,.66,.67,.61,.62,.67,.86,1.02,1.05,1.08,1.14,1.19],[4.11,3.68,3.61,3.61,3.52,3.19,3.12,3.05,3.08,3.1,3.11,3.12,3.26,3.37,3.73,4.12,4.48,4.78,5.05,5.29,5.42,5.5,5.66,5.82,5.91,5.97,6.03,6.15,6.23,6.32,6.43,6.58,6.74,6.88,7.01,7.15,7.04,6.79,6.75,6.71,6.71,6.72,6.75,6.76,6.75,6.77,6.78,6.77,6.68,6.66,6.67,6.69,6.6,6.45,6.39,6.15,5.36,4.83,4.75,4.64,4.68,4.68,4.63,4.73,4.82,4.89,4.94,4.94,4.93,4.94,4.95,4.88,4.83,4.82,4.72,4.73,4.62,4.45,4.3,4.17,4.07,4.01,3.94,3.91,3.87,3.45,3.01,2.81,2.75,2.7,2.66,2.61,2.57,2.54,2.53,2.62,2.65,2.55,2.5,2.4,2.24,2.07,1.96,2.05,2.14,1.95,1.87,1.68,1.03,.89,.8,.76,.76,.71,.71,.78,.9,1,1.03,1.07,1.19,1.28],[4.21,3.7,3.65,3.69,3.63,3.33,3.18,3.12,3.1,3.13,3.15,3.16,3.22,3.37,3.53,3.87,4.2,4.46,4.71,4.98,5.19,5.39,5.75,5.82,5.9,5.95,6.08,6.13,6.16,6.18,6.3,6.53,6.59,6.67,6.81,6.97,6.91,6.63,6.58,6.6,6.63,6.61,6.56,6.54,6.54,6.52,6.5,6.5,6.48,6.47,6.47,6.46,6.44,6.4,6.34,6.11,5.35,4.82,4.73,4.68,4.73,4.73,4.68,4.74,4.82,4.88,4.9,4.91,4.91,4.89,4.86,4.81,4.76,4.72,4.67,4.63,4.56,4.44,4.32,4.2,4.1,4.03,3.97,3.95,3.77,3.44,3.04,2.88,2.82,2.78,2.73,2.69,2.63,2.61,2.59,2.61,2.68,2.71,2.64,2.48,2.32,2.16,2.01,2.05,2.09,1.99,1.9,1.7,1.06,.97,.89,.85,.85,.79,.84,.88,1.04,1.12,1.13,1.13,1.2,1.35],[4.09,3.93,3.72,3.73,3.69,3.51,3.25,3.22,3.14,3.17,3.2,3.22,3.22,3.41,3.61,3.69,3.93,4.21,4.54,4.85,5.13,5.3,5.78,5.84,5.87,6.01,6.16,6.12,6.1,6.13,6.28,6.47,6.47,6.58,6.89,6.92,6.78,6.55,6.52,6.56,6.71,6.69,6.54,6.18,6.12,6.44,6.42,6.42,6.41,6.38,6.38,6.36,6.34,6.31,6.16,5.83,5.22,4.89,4.81,4.74,4.78,4.78,4.75,4.83,4.88,4.98,5.01,5,4.99,4.96,4.96,4.94,4.92,4.88,4.79,4.73,4.66,4.53,4.4,4.26,4.15,4.06,4,3.98,3.81,3.49,3.1,2.93,2.9,2.86,2.82,2.76,2.7,2.68,2.64,2.61,2.63,2.64,2.71,2.55,2.38,2.22,2.05,1.88,1.88,1.84,1.73,1.54,1.09,1.02,.9,.94,.94,.87,.94,.98,1.12,1.18,1.17,1.13,1.17,1.24],[4.08,3.93,3.71,3.72,3.7,3.62,3.4,3.27,3.2,3.19,3.23,3.26,3.27,3.31,3.6,3.6,3.7,3.98,4.31,4.68,5,5.22,5.71,5.89,5.92,6.06,6.24,6.12,6.05,6.07,6.16,6.31,6.38,6.75,6.95,6.82,6.65,6.47,6.48,6.5,6.71,6.56,6.09,5.65,5.67,6.36,6.43,6.42,6.4,6.38,6.34,6.32,6.27,6.2,6,5.63,5.17,4.97,4.88,4.8,4.85,4.84,4.8,4.88,4.95,5.04,5.07,5.07,5.09,5.12,5.15,5.12,5.12,5.1,5.04,5.02,4.99,4.9,4.8,4.69,4.56,4.4,4.2,4.03,3.86,3.6,3.27,2.97,2.95,2.93,2.89,2.83,2.8,2.75,2.72,2.69,2.69,2.69,2.75,2.64,2.46,2.28,2.08,1.86,1.73,1.6,1.46,1.28,1.1,1.03,.99,1.02,1.03,.95,.98,1.07,1.14,1.17,1.18,1.15,1.2,1.16],[4.1,3.9,3.67,3.67,3.65,3.62,3.52,3.32,3.22,3.21,3.25,3.29,3.33,3.34,3.38,3.55,3.58,3.72,3.99,4.34,4.7,5.04,5.65,5.96,5.95,5.93,6.19,6.09,5.89,5.85,5.76,6.06,6.3,6.48,6.6,6.66,6.56,6.39,6.42,6.39,6.69,6.32,5.56,5.12,5.26,6.23,6.45,6.44,6.44,6.44,6.4,6.33,6.29,6.17,5.96,5.62,5.18,4.99,4.91,4.87,4.91,4.88,4.86,4.95,5,5.09,5.12,5.15,5.17,5.22,5.27,5.23,5.21,5.2,5.19,5.22,5.22,5.08,5,4.96,4.83,4.65,4.43,4.17,3.91,3.68,3.35,2.98,2.99,2.98,2.95,2.89,2.86,2.82,2.8,2.76,2.71,2.73,2.84,2.79,2.62,2.41,2.1,1.87,1.77,1.64,1.5,1.34,1.18,1.1,1.08,1.11,1.1,1.03,1.04,1.15,1.17,1.18,1.17,1.16,1.12,1.05],[3.9,3.81,3.61,3.63,3.63,3.62,3.53,3.4,3.32,3.28,3.27,3.31,3.35,3.39,3.39,3.42,3.57,3.64,3.71,3.94,4.31,4.71,5.17,5.51,5.64,5.66,5.86,5.9,5.92,5.77,5.38,5.91,6.34,6.42,6.48,6.52,6.44,6.37,6.36,6.3,6.69,6.06,4.89,4.6,4.9,6.04,6.46,6.46,6.45,6.48,6.45,6.32,6.25,6.12,5.91,5.65,5.26,5.1,4.96,4.93,4.97,4.94,4.9,5.01,5.06,5.12,5.17,5.2,5.26,5.36,5.4,5.33,5.31,5.29,5.26,5.27,5.29,5.2,5.1,5.06,4.98,4.8,4.58,4.26,3.97,3.72,3.43,3.06,3.04,3.07,3.06,2.97,2.91,2.86,2.83,2.79,2.74,2.75,2.86,2.92,2.78,2.66,2.22,1.91,1.79,1.68,1.55,1.41,1.26,1.19,1.16,1.19,1.18,1.1,1.18,1.24,1.3,1.33,1.3,1.24,1.15,1.04],[3.69,3.64,3.57,3.67,3.72,3.67,3.6,3.6,3.52,3.39,3.34,3.32,3.37,3.41,3.43,3.44,3.47,3.58,3.72,3.77,3.89,4.09,4.38,4.75,5.1,5.22,5.39,5.45,5.51,5.37,4.94,5.55,5.9,5.99,6.11,6.11,5.94,5.98,6,6.04,6.2,5.74,4.54,4.44,4.85,5.84,6.34,6.38,6.34,6.34,6.32,6.21,6.1,5.97,5.78,5.6,5.28,5.18,5,5,5.01,4.99,4.95,5.07,5.11,5.15,5.19,5.23,5.37,5.5,5.53,5.42,5.4,5.37,5.32,5.31,5.33,5.24,5.23,5.19,5.12,4.95,4.69,4.36,4.04,3.8,3.54,3.41,3.47,3.51,3.49,3.1,2.99,2.94,2.89,2.85,2.82,2.77,2.73,2.68,2.63,2.56,2.42,2.22,2.14,2.03,1.88,1.67,1.36,1.28,1.24,1.27,1.26,1.16,1.26,1.32,1.4,1.47,1.46,1.34,1.18,1.02],[3.54,3.62,3.78,3.83,3.81,3.8,3.95,4.09,3.93,3.57,3.42,3.4,3.38,3.44,3.46,3.5,3.5,3.52,3.58,3.75,3.91,3.9,3.92,3.99,4.14,4.26,4.4,4.48,4.55,4.56,4.49,4.85,5.03,5.17,5.29,5.22,5.23,5.29,5.34,5.45,5.52,5.28,4.56,4.51,4.87,5.66,6.04,6.07,6.07,6.03,5.95,5.87,5.79,5.74,5.68,5.55,5.27,5.12,5.01,5.05,5.08,5.04,5.01,5.13,5.21,5.26,5.29,5.3,5.46,5.63,5.66,5.52,5.48,5.44,5.39,5.35,5.32,5.28,5.35,5.38,5.45,5.13,4.79,4.43,4.08,3.85,3.64,3.53,3.54,3.45,3.37,3.23,3.12,3.06,3.02,2.98,2.95,2.89,2.82,2.75,2.68,2.63,2.61,2.56,2.49,2.37,2.17,1.84,1.42,1.35,1.32,1.34,1.32,1.24,1.32,1.39,1.46,1.56,1.61,1.6,1.55,1.47],[3.77,3.89,3.88,3.91,4.02,4.17,4.27,4.29,4.22,3.98,3.55,3.46,3.45,3.43,3.48,3.52,3.54,3.57,3.59,3.62,3.68,3.76,3.84,3.93,3.99,4.03,4.08,4.13,4.17,4.19,4.23,4.34,4.41,4.49,4.56,4.52,4.55,4.58,4.63,4.68,4.74,4.73,4.59,4.6,4.83,5.18,5.29,5.31,5.36,5.37,5.38,5.39,5.42,5.41,5.38,5.3,5.15,5.05,5.05,5.1,5.12,5.08,5.04,5.16,5.26,5.31,5.32,5.34,5.43,5.67,5.74,5.6,5.54,5.51,5.47,5.38,5.28,5.28,5.36,5.39,5.46,5.14,4.84,4.47,4.15,3.89,3.68,3.52,3.42,3.38,3.33,3.25,3.18,3.15,3.14,3.1,3.08,3.13,3.06,2.91,2.92,2.93,2.85,2.74,2.64,2.49,2.23,1.88,1.49,1.41,1.39,1.42,1.39,1.29,1.37,1.46,1.53,1.61,1.69,1.75,1.81,1.84],[3.94,3.93,3.99,4.19,4.3,4.33,4.37,4.38,4.34,4.25,4.06,3.67,3.51,3.5,3.48,3.51,3.55,3.6,3.64,3.66,3.68,3.71,3.73,3.78,3.83,3.88,3.93,4,4.05,4.07,4.09,4.22,4.28,4.34,4.41,4.43,4.45,4.47,4.52,4.56,4.6,4.59,4.57,4.61,4.69,4.78,4.84,4.89,4.94,4.97,4.99,5.02,5.07,5.13,5.16,5.19,5.08,5.05,5.11,5.15,5.17,5.12,5.05,5.17,5.27,5.3,5.3,5.31,5.34,5.37,5.38,5.37,5.38,5.34,5.35,5.32,5.29,5.29,5.35,5.39,5.38,5.14,4.86,4.53,4.23,3.99,3.74,3.58,3.47,3.42,3.38,3.31,3.27,3.26,3.23,3.2,3.22,3.33,3.28,3.12,3.13,3.12,2.93,2.77,2.58,2.33,2.06,1.74,1.54,1.41,1.46,1.48,1.46,1.34,1.45,1.52,1.57,1.64,1.71,1.79,1.85,1.92],[3.99,4.07,4.3,4.46,4.51,4.44,4.41,4.43,4.41,4.42,4.39,4.21,3.8,3.58,3.59,3.57,3.56,3.61,3.66,3.69,3.71,3.76,3.79,3.82,3.86,3.89,3.93,3.97,4.01,4.05,4.07,4.12,4.15,4.19,4.23,4.26,4.29,4.33,4.37,4.42,4.47,4.5,4.53,4.56,4.62,4.66,4.7,4.75,4.81,4.85,4.89,4.94,4.99,5.03,5.08,5.07,5.07,5.12,5.15,5.2,5.2,5.14,5.13,5.27,5.38,5.41,5.4,5.37,5.36,5.35,5.34,5.32,5.34,5.32,5.33,5.33,5.3,5.27,5.24,5.22,5.21,5.07,4.83,4.56,4.33,4.08,3.87,3.73,3.6,3.55,3.49,3.46,3.43,3.39,3.36,3.33,3.36,3.4,3.4,3.31,3.34,3.24,3.02,2.91,2.73,2.49,2.18,1.8,1.58,1.47,1.52,1.54,1.51,1.41,1.52,1.59,1.65,1.7,1.76,1.81,1.87,1.94],[4.12,4.34,4.49,4.6,4.65,4.56,4.49,4.47,4.5,4.52,4.54,4.54,4.36,3.99,3.71,3.67,3.67,3.64,3.66,3.7,3.72,3.77,3.81,3.85,3.88,3.93,3.96,3.99,4.04,4.07,4.11,4.15,4.2,4.23,4.27,4.32,4.36,4.4,4.44,4.48,4.51,4.54,4.56,4.58,4.63,4.65,4.68,4.73,4.77,4.81,4.84,4.88,4.93,5,5.04,5.08,5.14,5.17,5.19,5.24,5.22,5.16,5.23,5.35,5.48,5.57,5.56,5.54,5.49,5.43,5.42,5.4,5.37,5.37,5.36,5.31,5.27,5.22,5.16,5.13,5.09,5,4.78,4.55,4.37,4.24,4.01,3.89,3.74,3.67,3.65,3.63,3.6,3.57,3.55,3.51,3.39,3.39,3.37,3.39,3.4,3.31,3.28,3.25,3.2,3.13,2.77,2.01,1.66,1.57,1.58,1.6,1.56,1.49,1.63,1.69,1.8,1.85,1.89,1.87,2.09,2.07],[4.33,4.51,4.6,4.75,4.73,4.71,4.59,4.53,4.54,4.57,4.62,4.63,4.58,4.48,4.27,3.95,3.76,3.73,3.74,3.74,3.74,3.77,3.81,3.85,3.88,3.92,3.97,4,4.04,4.09,4.13,4.16,4.2,4.24,4.29,4.33,4.38,4.42,4.46,4.49,4.52,4.54,4.57,4.6,4.64,4.68,4.72,4.76,4.81,4.86,4.9,4.94,4.99,5.04,5.08,5.12,5.19,5.22,5.24,5.26,5.25,5.2,5.29,5.4,5.52,5.58,5.58,5.59,5.56,5.53,5.51,5.47,5.42,5.4,5.35,5.3,5.28,5.21,5.13,5.09,5.04,4.93,4.71,4.51,4.38,4.28,4.14,4.03,3.86,3.78,3.75,3.73,3.74,3.71,3.68,3.62,3.4,3.38,3.74,3.77,3.58,3.47,3.41,3.31,3.33,3.25,2.89,2.05,1.7,1.61,1.64,1.65,1.62,1.55,1.69,1.75,1.87,1.92,1.97,1.96,2.25,2.25],[4.44,4.53,4.63,4.69,4.75,4.81,4.7,4.56,4.57,4.62,4.67,4.65,4.64,4.61,4.58,4.49,4.31,4.05,3.85,3.83,3.85,3.86,3.82,3.84,3.9,3.95,4,4.04,4.07,4.1,4.14,4.16,4.19,4.23,4.27,4.31,4.33,4.36,4.41,4.43,4.45,4.47,4.54,4.59,4.64,4.69,4.72,4.76,4.82,4.87,4.92,4.96,5.01,5.05,5.1,5.13,5.2,5.25,5.26,5.28,5.27,5.22,5.31,5.41,5.52,5.58,5.61,5.62,5.61,5.6,5.57,5.52,5.48,5.45,5.4,5.33,5.26,5.19,5.12,5.08,5,4.91,4.73,4.54,4.42,4.32,4.32,4.18,3.95,3.86,3.8,3.77,3.79,3.79,3.78,3.67,3.43,3.43,4.03,3.95,3.8,3.64,3.44,3.34,3.32,3.24,2.92,2.04,1.77,1.66,1.7,1.71,1.67,1.61,1.74,1.81,1.92,2,2.02,2.05,2.44,2.44],[4.45,4.54,4.61,4.76,4.91,5.04,4.84,4.57,4.58,4.63,4.66,4.66,4.66,4.65,4.64,4.62,4.59,4.55,4.41,4.23,4.07,3.98,3.92,3.94,3.99,4.05,4.11,4.17,4.2,4.22,4.26,4.27,4.27,4.25,4.32,4.37,4.39,4.41,4.44,4.45,4.46,4.52,4.58,4.61,4.65,4.69,4.71,4.78,4.82,4.89,4.93,4.96,4.99,5.03,5.06,5.12,5.19,5.23,5.26,5.29,5.27,5.22,5.31,5.4,5.53,5.6,5.64,5.66,5.66,5.65,5.62,5.56,5.5,5.45,5.4,5.33,5.28,5.2,5.13,5.08,5,4.89,4.76,4.58,4.46,4.35,4.26,4.16,3.99,3.93,3.88,3.82,3.82,3.82,3.82,3.77,3.7,3.61,3.82,3.75,3.68,3.61,3.54,3.41,3.33,3.26,2.9,2.03,1.82,1.71,1.75,1.75,1.71,1.68,1.79,1.87,1.97,2.03,2.06,2.12,2.54,2.59],[4.68,4.6,4.56,4.72,4.89,5.02,5.02,4.61,4.58,4.62,4.66,4.68,4.67,4.66,4.66,4.66,4.65,4.66,4.64,4.61,4.53,4.35,3.99,4.11,4.35,4.35,4.33,4.33,4.33,4.34,4.35,4.37,4.39,4.36,4.41,4.45,4.46,4.47,4.48,4.49,4.51,4.56,4.63,4.7,4.74,4.77,4.77,4.93,5.02,5.19,5.16,5.15,5.2,5.25,5.31,5.15,5.15,5.19,5.24,5.27,5.26,5.2,5.3,5.38,5.54,5.64,5.68,5.69,5.68,5.68,5.64,5.6,5.55,5.48,5.41,5.36,5.29,5.22,5.15,5.15,5.04,4.89,4.76,4.59,4.51,4.39,4.31,4.25,4.03,4,3.94,3.9,3.9,3.9,3.89,3.85,3.82,3.79,3.84,3.81,3.75,3.68,3.61,3.55,3.27,3.18,2.72,1.95,1.86,1.75,1.79,1.8,1.76,1.73,1.86,1.94,2.02,2.05,2.08,2.13,2.56,2.49]],houses:[[112.57,207.13,15.01,18.01,1],[240.15,178.61,12.01,18.01,0],[276.17,300.19,15.01,15.01,2],[108.07,237.15,21.01,10.51,2],[285.18,190.62,10.51,21.01,1],[268.67,169.61,19.51,10.51,2],[171.11,295.68,18.01,10.51,1],[237.15,115.57,12.01,15.01,0],[282.18,220.64,12.01,13.51,3],[180.11,174.11,15.01,10.51,0],[177.11,219.14,15.01,10.51,2],[279.17,237.15,15.01,10.51,3],[222.14,283.68,16.51,9.01,2],[193.62,117.07,10.51,13.51,4],[237.15,85.55,12.01,12.01,1],[106.57,121.58,10.51,13.51,1],[177.11,247.65,13.51,10.51,0],[276.17,255.16,18.01,7.5,4],[327.2,195.12,12.01,10.51,2],[130.58,306.19,16.51,7.5,2],[166.6,307.69,13.51,9.01,3],[282.18,124.58,9.01,12.01,2],[330.21,208.63,9.01,13.51,3],[174.11,277.67,9.01,12.01,2],[295.68,123.08,9.01,12.01,3],[223.64,295.68,9.01,12.01,4],[267.17,124.58,10.51,10.51,3],[282.18,270.17,12.01,9.01,1],[222.14,312.19,10.51,10.51,0],[168.1,117.07,9.01,12.01,4],[124.58,171.11,12.01,9.01,3],[166.6,226.64,9.01,12.01,3],[123.08,292.68,12.01,9.01,0],[253.66,123.08,10.51,10.51,0],[280.67,283.68,12.01,9.01,4],[141.09,157.6,10.51,9.01,3],[183.11,159.1,10.51,9.01,0],[151.59,118.57,9.01,10.51,1],[123.08,120.07,9.01,10.51,4],[223.64,265.67,9.01,10.51,2],[226.64,222.14,9.01,9.01,0],[181.61,204.13,10.51,9.01,4],[184.61,187.62,7.5,10.51,0],[330.21,225.14,7.5,10.51,0],[181.61,118.57,7.5,10.51,2],[225.14,250.66,9.01,9.01,0],[118.57,258.16,7.5,12.01,1],[226.64,237.15,7.5,10.51,4],[246.15,235.65,7.5,10.51,1],[264.16,204.13,6,12.01,3],[247.65,210.13,12.01,4.5,4],[262.66,280.67,7.5,7.5,0],[156.1,283.68,7.5,7.5,0],[250.66,265.67,6,7.5,4],[243.15,297.18,7.5,6,2],[267.17,265.67,7.5,6,2],[258.16,112.57,7.5,6,4],[186.12,105.07,6,7.5,3],[147.09,177.11,6,6,1],[267.17,114.07,6,6,3],[141.09,286.68,6,6,2],[240.15,256.66,6,6,0]],trees:[[168.85,264.91,5,1],[155.35,303.94,5,2],[183.86,266.42,5,0],[266.42,197.37,5,1],[171.86,174.86,5,1],[167.35,251.41,5,1],[141.84,189.87,5,0],[143.34,128.33,5,2],[201.88,93.81,5,1],[302.44,194.37,5,0],[147.84,255.91,5,1],[192.87,284.43,5,0],[150.84,296.43,5,1],[141.84,110.32,5,2],[144.84,234.9,5,0],[302.44,203.38,5,0],[201.88,86.3,5,0],[125.33,309.94,5,1],[234.9,180.86,5,0],[180.86,95.31,5,0],[116.32,192.87,5,1],[119.32,116.32,5,1],[174.86,167.35,5,0],[264.91,243.9,5,0],[153.85,234.9,5,0],[246.9,279.92,5,0],[231.89,87.8,5,2],[84.8,230.39,5,0],[138.84,227.39,5,2],[173.36,209.38,5,2],[156.85,315.95,5,0],[123.83,137.34,5,2],[107.32,147.84,5,1],[165.85,102.81,5,1],[231.89,128.33,5,2],[266.42,186.87,5,2],[302.44,186.87,5,2],[170.36,86.3,5,0],[84.8,239.4,5,0],[218.39,293.43,5,0],[234.9,189.87,5,0],[198.87,191.37,5,2],[219.89,275.42,5,0],[246.9,272.42,5,2],[149.34,222.89,5,2],[143.34,99.81,5,0],[299.44,245.4,5,2],[258.91,230.39,5,0],[176.36,243.9,5,0],[204.88,110.32,5,2],[197.37,242.4,5,1],[161.35,243.9,5,0],[150.84,111.82,5,1],[158.35,102.81,5,1],[261.91,218.39,5,2],[146.34,212.38,5,0],[215.38,342.96,5,0],[171.86,200.37,5,2],[296.43,164.35,5,2],[305.44,164.35,5,2],[86.3,276.92,5,2],[258.91,194.37,5,0],[174.86,191.37,5,2],[260.41,173.36,5,2],[116.32,293.43,4,0],[258.91,294.93,4,2],[230.39,101.31,4,2],[252.91,102.81,4,1],[269.42,102.81,4,1],[180.86,104.31,4,0],[296.43,300.94,4,1],[263.41,140.34,4,0],[242.4,138.84,4,1],[98.31,152.34,4,1],[135.83,159.85,4,2],[329.45,174.86,4,1],[140.34,173.36,4,2],[120.83,185.37,4,0],[150.84,188.37,4,1],[279.92,188.37,4,1],[159.85,255.91,4,1],[198.87,207.88,4,0],[110.32,210.88,4,1],[324.95,209.38,4,2],[237.9,219.89,4,1],[198.87,221.39,4,0],[131.33,227.39,4,2],[257.41,327.95,4,1],[108.82,230.39,4,0],[248.4,321.95,4,2],[138.84,239.4,4,0],[255.91,321.95,4,2],[272.42,240.9,4,2],[162.85,237.9,4,1],[297.94,293.43,4,0],[150.84,318.95,4,1],[186.87,290.43,4,2],[267.92,234.9,4,0],[162.85,231.89,4,2],[239.4,228.89,4,1],[158.35,228.89,4,1],[138.84,317.45,4,2],[258.91,287.43,4,1],[120.83,287.43,4,1],[279.92,222.89,4,2],[221.39,248.4,4,0],[323.45,219.89,4,1],[191.37,296.43,4,1],[213.88,336.96,4,1],[260.41,336.96,4,1],[246.9,336.96,4,1],[138.84,215.38,4,1],[146.34,249.91,4,2],[243.9,213.88,4,2],[219.89,213.88,4,2],[248.4,249.91,4,2],[171.86,93.81,4,1],[149.34,93.81,4,1],[188.37,93.81,4,1],[299.44,210.88,4,1],[227.39,95.31,4,0],[264.91,251.41,4,1],[273.92,203.38,4,0],[192.87,252.91,4,0],[123.83,198.87,4,0],[131.33,198.87,4,0],[138.84,198.87,4,0],[206.38,101.31,4,2],[237.9,344.46,4,2],[245.4,101.31,4,2],[179.36,198.87,4,0],[192.87,344.46,4,2],[191.37,102.81,4,1],[273.92,195.87,4,2],[186.87,279.92,4,0],[258.91,314.45,4,1],[81.8,195.87,4,2],[129.83,192.87,4,1],[92.31,192.87,4,1],[162.85,299.44,4,2],[252.91,299.44,4,2],[287.43,188.37,4,1],[128.33,108.82,4,0],[174.86,258.91,4,2],[275.42,108.82,4,0],[254.41,110.32,4,2],[117.82,300.94,4,1],[182.36,260.41,4,1],[155.35,182.36,4,2],[165.85,179.36,4,1],[165.85,114.82,4,2],[297.94,116.32,4,1],[182.36,311.44,4,0],[146.34,122.33,4,0],[162.85,273.92,4,1],[137.34,123.83,4,2],[225.89,125.33,4,1],[146.34,263.41,4,2],[140.34,263.41,4,2],[197.37,168.85,4,2],[126.83,164.35,4,2],[98.31,162.85,4,0],[197.37,162.85,4,0],[177.86,161.35,4,1],[150.84,132.83,4,2],[224.39,132.83,4,2],[129.83,158.35,4,0],[108.82,138.84,4,1],[203.38,137.34,4,2],[191.37,267.92,4,2],[251.41,293.43,3,0],[138.84,303.94,3,2],[126.83,303.94,3,2],[92.31,144.84,3,0],[254.41,140.34,3,0],[131.33,267.92,3,2],[162.85,267.92,3,2],[177.86,269.42,3,1],[144.84,135.83,3,0],[218.39,269.42,3,1],[153.85,161.35,3,1],[204.88,131.33,3,0],[239.4,302.44,3,0],[152.34,167.35,3,0],[138.84,167.35,3,0],[162.85,263.41,3,2],[119.32,309.94,3,1],[248.4,171.86,3,0],[266.42,123.83,3,2],[165.85,173.36,3,2],[89.31,171.86,3,0],[155.35,174.86,3,1],[306.94,174.86,3,1],[198.87,176.36,3,0],[261.91,180.86,3,0],[297.94,258.91,3,2],[249.91,258.91,3,2],[150.84,312.94,3,2],[92.31,186.87,3,2],[264.91,110.32,3,2],[170.36,110.32,3,2],[135.83,189.87,3,0],[158.35,189.87,3,0],[228.89,278.42,3,1],[234.9,299.44,3,2],[144.84,299.44,3,2],[168.85,194.37,3,0],[137.34,104.31,3,0],[216.88,314.45,3,1],[153.85,197.37,3,1],[156.85,281.42,3,2],[137.34,252.91,3,0],[78.8,203.38,3,0],[110.32,204.88,3,2],[161.35,96.81,3,2],[107.32,251.41,3,1],[242.4,251.41,3,1],[149.34,284.43,3,0],[254.41,284.43,3,0],[153.85,210.88,3,1],[155.35,251.41,3,1],[176.36,216.88,3,0],[177.86,89.31,3,1],[78.8,225.89,3,0],[219.89,287.43,3,1],[243.9,287.43,3,1],[222.89,330.96,3,2],[227.39,81.8,3,0],[237.9,245.4,3,2],[170.36,245.4,3,2],[297.94,233.4,3,1],[107.32,237.9,3,1],[296.43,239.4,3,0],[149.34,242.4,3,1],[305.44,132.83,2,2],[249.91,132.83,2,2],[131.33,134.33,2,1],[98.31,134.33,2,1],[102.81,134.33,2,1],[209.38,81.8,2,0],[194.37,81.8,2,0],[176.36,84.8,2,1],[198.87,344.46,2,2],[209.38,342.96,2,0],[222.89,86.3,2,0],[207.88,86.3,2,0],[221.39,336.96,2,1],[252.91,336.96,2,1],[236.4,336.96,2,1],[149.34,336.96,2,1],[255.91,333.96,2,0],[243.9,332.46,2,1],[158.35,89.31,2,1],[182.36,89.31,2,1],[273.92,330.96,2,2],[264.91,327.95,2,1],[269.42,326.45,2,2],[194.37,320.45,2,0],[164.35,90.81,2,0],[261.91,323.45,2,1],[198.87,323.45,2,1],[221.39,90.81,2,0],[207.88,90.81,2,0],[287.43,321.95,2,2],[213.88,321.95,2,2],[218.39,321.95,2,2],[279.92,320.45,2,0],[264.91,318.95,2,1],[198.87,317.45,2,2],[288.93,317.45,2,2],[180.86,317.45,2,2],[131.33,317.45,2,2],[126.83,317.45,2,2],[186.87,315.95,2,0],[155.35,92.31,2,2],[162.85,314.45,2,1],[195.87,92.31,2,2],[236.4,312.94,2,2],[267.92,311.44,2,0],[230.39,311.44,2,0],[210.88,311.44,2,0],[155.35,309.94,2,1],[162.85,309.94,2,1],[255.91,309.94,2,1],[296.43,308.44,2,2],[149.34,308.44,2,2],[218.39,306.94,2,0],[171.86,306.94,2,0],[267.92,306.94,2,0],[258.91,306.94,2,0],[213.88,305.44,2,1],[233.4,93.81,2,1],[134.33,305.44,2,1],[143.34,305.44,2,1],[189.87,305.44,2,1],[161.35,305.44,2,1],[254.41,305.44,2,1],[252.91,93.81,2,1],[165.85,303.94,2,2],[149.34,303.94,2,2],[219.89,302.44,2,0],[267.92,302.44,2,0],[258.91,302.44,2,0],[192.87,302.44,2,0],[134.33,300.94,2,1],[213.88,300.94,2,1],[110.32,300.94,2,1],[272.42,300.94,2,1],[165.85,95.31,2,0],[207.88,95.31,2,0],[200.37,299.44,2,2],[221.39,95.31,2,0],[276.92,297.94,2,0],[239.4,297.94,2,0],[156.85,296.43,2,1],[108.82,296.43,2,1],[230.39,296.43,2,1],[291.93,296.43,2,1],[264.91,294.93,2,2],[132.83,294.93,2,2],[236.4,294.93,2,2],[144.84,294.93,2,2],[137.34,293.43,2,0],[177.86,291.93,2,1],[156.85,291.93,2,1],[243.9,291.93,2,1],[194.37,290.43,2,2],[110.32,290.43,2,2],[147.84,290.43,2,2],[152.34,98.31,2,1],[239.4,288.93,2,0],[270.92,288.93,2,0],[126.83,287.43,2,1],[215.38,287.43,2,1],[299.44,287.43,2,1],[155.35,287.43,2,1],[113.32,285.93,2,2],[183.86,285.93,2,2],[212.38,284.43,2,0],[240.9,282.93,2,1],[198.87,99.81,2,0],[173.36,99.81,2,0],[162.85,282.93,2,1],[216.88,282.93,2,1],[221.39,282.93,2,1],[198.87,281.42,2,2],[275.42,99.81,2,0],[221.39,99.81,2,0],[237.9,279.92,2,0],[290.43,279.92,2,0],[294.93,279.92,2,0],[279.92,279.92,2,0],[252.91,279.92,2,0],[324.95,278.42,2,1],[299.44,278.42,2,1],[92.31,278.42,2,1],[176.36,278.42,2,1],[192.87,278.42,2,1],[182.36,276.92,2,2],[170.36,276.92,2,2],[240.9,276.92,2,2],[303.94,275.42,2,0],[107.32,275.42,2,0],[179.36,273.92,2,1],[117.82,273.92,2,1],[122.33,273.92,2,1],[102.81,273.92,2,1],[185.37,273.92,2,1],[239.4,272.42,2,2],[170.36,272.42,2,2],[326.45,272.42,2,2],[149.34,102.81,2,1],[296.43,270.92,2,0],[125.33,270.92,2,0],[279.92,102.81,2,1],[158.35,267.92,2,2],[239.4,267.92,2,2],[234.9,267.92,2,2],[266.42,266.42,2,0],[87.8,266.42,2,0],[171.86,104.31,2,0],[81.8,264.91,2,1],[132.83,104.31,2,0],[248.4,263.41,2,2],[158.35,261.91,2,0],[189.87,261.91,2,0],[266.42,261.91,2,0],[128.33,260.41,2,1],[134.33,260.41,2,1],[302.44,258.91,2,2],[216.88,258.91,2,2],[131.33,257.41,2,0],[332.46,255.91,2,1],[318.95,255.91,2,1],[258.91,105.82,2,2],[197.37,105.82,2,2],[141.84,255.91,2,1],[219.89,255.91,2,1],[198.87,255.91,2,1],[153.85,255.91,2,1],[269.42,255.91,2,1],[326.45,255.91,2,1],[288.93,254.41,2,2],[260.41,254.41,2,2],[213.88,254.41,2,2],[237.9,254.41,2,2],[87.8,254.41,2,2],[272.42,252.91,2,0],[276.92,252.91,2,0],[173.36,252.91,2,0],[77.3,252.91,2,0],[216.88,251.41,2,1],[230.39,107.32,2,1],[237.9,107.32,2,1],[248.4,107.32,2,1],[111.82,251.41,2,1],[101.31,251.41,2,1],[200.37,249.91,2,2],[161.35,249.91,2,2],[195.87,248.4,2,0],[233.4,248.4,2,0],[213.88,248.4,2,0],[75.8,248.4,2,0],[120.83,248.4,2,0],[87.8,248.4,2,0],[134.33,248.4,2,0],[125.33,248.4,2,0],[242.4,246.9,2,1],[164.35,108.82,2,0],[192.87,108.82,2,0],[153.85,246.9,2,1],[140.34,246.9,2,1],[156.85,108.82,2,0],[101.31,246.9,2,1],[182.36,246.9,2,1],[203.38,246.9,2,1],[84.8,245.4,2,2],[143.34,243.9,2,0],[134.33,243.9,2,0],[203.38,242.4,2,1],[182.36,242.4,2,1],[258.91,242.4,2,1],[153.85,240.9,2,2],[135.83,110.32,2,2],[300.94,239.4,2,0],[254.41,239.4,2,0],[281.42,110.32,2,2],[327.95,239.4,2,0],[101.31,239.4,2,0],[203.38,237.9,2,1],[176.36,237.9,2,1],[278.42,237.9,2,1],[263.41,237.9,2,1],[332.46,236.4,2,2],[111.82,236.4,2,2],[198.87,236.4,2,2],[302.44,234.9,2,0],[338.46,234.9,2,0],[101.31,234.9,2,0],[179.36,234.9,2,0],[138.84,233.4,2,1],[122.33,233.4,2,1],[246.9,111.82,2,1],[227.39,111.82,2,1],[233.4,111.82,2,1],[270.92,111.82,2,1],[264.91,230.39,2,0],[302.44,230.39,2,0],[102.81,230.39,2,0],[249.91,228.89,2,1],[150.84,228.89,2,1],[114.82,228.89,2,1],[200.37,228.89,2,1],[192.87,228.89,2,1],[267.92,227.39,2,2],[192.87,113.32,2,0],[165.85,227.39,2,2],[252.91,225.89,2,0],[102.81,225.89,2,0],[171.86,225.89,2,0],[192.87,224.39,2,1],[257.41,224.39,2,1],[263.41,224.39,2,1],[83.3,224.39,2,1],[269.42,222.89,2,2],[246.9,222.89,2,2],[302.44,221.39,2,0],[297.94,221.39,2,0],[126.83,114.82,2,2],[135.83,221.39,2,0],[143.34,221.39,2,0],[128.33,221.39,2,0],[80.3,221.39,2,0],[159.85,114.82,2,2],[135.83,114.82,2,2],[272.42,219.89,2,1],[221.39,114.82,2,2],[75.8,221.39,2,0],[231.89,219.89,2,1],[215.38,219.89,2,1],[197.37,114.82,2,2],[249.91,114.82,2,2],[87.8,218.39,2,2],[267.92,218.39,2,2],[246.9,218.39,2,2],[132.83,218.39,2,2],[72.8,218.39,2,2],[255.91,216.88,2,0],[180.86,216.88,2,0],[185.37,216.88,2,0],[128.33,215.38,2,1],[197.37,215.38,2,1],[170.36,215.38,2,1],[201.88,116.32,2,1],[186.87,116.32,2,1],[140.34,116.32,2,1],[144.84,116.32,2,1],[291.93,213.88,2,2],[236.4,213.88,2,2],[104.31,213.88,2,2],[207.88,116.32,2,1],[260.41,212.38,2,0],[305.44,212.38,2,0],[179.36,212.38,2,0],[131.33,212.38,2,0],[338.46,209.38,2,2],[167.35,209.38,2,2],[192.87,209.38,2,2],[179.36,207.88,2,0],[249.91,207.88,2,0],[149.34,117.82,2,0],[177.86,117.82,2,0],[114.82,206.38,2,1],[296.43,206.38,2,1],[260.41,206.38,2,1],[156.85,203.38,2,0],[264.91,203.38,2,0],[296.43,201.88,2,1],[221.39,200.37,2,2],[257.41,200.37,2,2],[113.32,119.32,2,2],[90.81,200.37,2,2],[110.32,200.37,2,2],[114.82,200.37,2,2],[149.34,198.87,2,0],[245.4,198.87,2,0],[125.33,119.32,2,2],[246.9,119.32,2,2],[95.31,198.87,2,0],[158.35,197.37,2,1],[296.43,197.37,2,1],[144.84,197.37,2,1],[321.95,195.87,2,2],[110.32,195.87,2,2],[306.94,194.37,2,0],[326.45,194.37,2,0],[330.96,194.37,2,0],[147.84,194.37,2,0],[165.85,120.83,2,1],[122.33,192.87,2,1],[206.38,120.83,2,1],[249.91,191.37,2,2],[216.88,191.37,2,2],[228.89,191.37,2,2],[308.44,189.87,2,0],[78.8,191.37,2,2],[257.41,188.37,2,1],[87.8,189.87,2,0],[126.83,188.37,2,1],[182.36,188.37,2,1],[272.42,186.87,2,2],[188.37,186.87,2,2],[116.32,122.33,2,0],[114.82,186.87,2,2],[162.85,186.87,2,2],[131.33,186.87,2,2],[216.88,186.87,2,2],[224.39,185.37,2,0],[260.41,185.37,2,0],[296.43,185.37,2,0],[270.92,122.33,2,0],[95.31,183.86,2,1],[86.3,183.86,2,1],[126.83,183.86,2,1],[140.34,183.86,2,1],[144.84,183.86,2,1],[134.33,183.86,2,1],[174.86,182.36,2,2],[228.89,182.36,2,2],[114.82,182.36,2,2],[308.44,182.36,2,2],[266.42,180.86,2,0],[332.46,179.36,2,0],[326.45,179.36,2,0],[302.44,180.86,2,0],[89.31,180.86,2,0],[119.32,179.36,2,1],[177.86,179.36,2,1],[240.9,179.36,2,1],[245.4,177.86,2,2],[84.8,179.36,2,1],[228.89,177.86,2,2],[234.9,174.86,2,1],[89.31,176.36,2,0],[260.41,123.83,2,2],[177.86,174.86,2,1],[239.4,174.86,2,1],[254.41,173.36,2,2],[288.93,173.36,2,2],[323.45,173.36,2,2],[192.87,171.86,2,0],[182.36,171.86,2,0],[230.39,171.86,2,0],[188.37,171.86,2,0],[278.42,170.36,2,1],[158.35,170.36,2,1],[146.34,170.36,2,1],[266.42,170.36,2,1],[234.9,170.36,2,1],[306.94,170.36,2,1],[206.38,125.33,2,1],[165.85,168.85,2,2],[324.95,168.85,2,2],[284.43,168.85,2,2],[278.42,125.33,2,1],[320.45,168.85,2,2],[207.88,167.35,2,0],[161.35,167.35,2,0],[203.38,167.35,2,0],[180.86,167.35,2,0],[156.85,165.85,2,1],[320.45,164.35,2,2],[134.33,165.85,2,1],[120.83,164.35,2,2],[117.82,126.83,2,0],[159.85,162.85,2,0],[177.86,126.83,2,0],[87.8,161.35,2,1],[105.82,159.85,2,1],[171.86,161.35,2,1],[92.31,159.85,2,2],[201.88,159.85,2,2],[101.31,158.35,2,0],[182.36,158.35,2,0],[141.84,156.85,2,1],[146.34,156.85,2,1],[134.33,128.33,2,2],[111.82,152.34,2,2],[104.31,155.35,2,2],[125.33,155.35,2,2],[180.86,152.34,2,1],[113.32,147.84,2,1],[99.81,146.34,2,2],[224.39,138.84,2,1],[114.82,143.34,2,1],[119.32,143.34,2,1],[281.42,143.34,2,1],[96.81,143.34,2,1],[269.42,141.84,2,2],[249.91,141.84,2,2],[207.88,140.34,2,2],[104.31,141.84,2,2],[275.42,140.34,2,0],[120.83,131.33,2,0],[233.4,140.34,2,0],[291.93,140.34,2,0],[285.93,140.34,2,0],[182.36,131.33,2,0],[308.44,138.84,2,1],[299.44,138.84,2,1],[281.42,138.84,2,1],[116.32,138.84,2,1],[225.89,138.84,2,1],[129.83,138.84,2,1],[248.4,137.34,2,2],[258.91,135.83,2,0],[291.93,135.83,2,0],[159.85,135.83,2,0],[140.34,135.83,2,0],[176.36,132.83,2,2],[237.9,132.83,2,2],[233.4,134.33,2,1]],roads:[{name:"ROAD B",pts:[[302.25,402.25],[302.43,398.48],[311.45,233],[313.98,185.47]]},{name:"ROAD C",pts:[[313.98,185.47],[320.82,185.8],[355.7,187.4],[402.25,189.15]]},{name:"ROAD B",pts:[[313.98,185.47],[315.5,153.5]]},{name:"ROAD B",pts:[[315.5,153.5],[316.27,137.6],[317.45,103.5],[319.07,45.75],[319.27,38.38]]},{name:"ROAD A",pts:[[201.15,402.25],[202.12,377.55],[204.5,332],[204.57,330.62]]},{name:"ROAD A",pts:[[204.57,330.62],[205.55,312.62],[207.07,283.62],[210.18,220.6],[212.47,176.55],[213.65,149.6],[213.7,148.28]]},{name:"ROAD D",pts:[[204.57,330.62],[194.45,330.07],[140.95,327.18],[134.8,326.48],[127.55,325.05],[121.95,323.48],[117.6,321.05],[113.65,318.25],[110.05,314.82],[106.72,311.05],[104.38,307.65],[102.65,303.9],[101.3,299.65],[99.5,290.23],[98.08,280.45],[97,267.43],[96.35,254.18],[96.22,238.5],[97.05,225.22],[98.45,212.55],[100.45,200.47],[101.78,192.18],[103.72,182.7],[105.85,174.4],[107.95,168.47],[110.4,164.15],[112.65,160.53],[115.62,156.95],[117.88,154.65],[120.88,152.2],[125.17,149.25],[129.72,147.22],[135.03,145.55],[140.9,144.65],[149.6,144.55],[172.2,145.85],[186.95,146.62],[201.25,147.68],[213.7,148.28]]},{name:"ROAD D",pts:[[213.7,148.28],[282.6,151.78],[306.62,153.05],[315.5,153.5]]},{name:"ROAD A",pts:[[213.7,148.28],[214.43,129.2],[216.43,90.17],[216.9,77.7],[217.4,69.12],[218.22,47.73]]}],start:[192.68,211.54],base:303.81,source:"USGS 3D Elevation Program (3DEP) standard 1 m bare-earth DEM / house heights assumed (1 storey, 4 m walls)"};var Ad=new URLSearchParams(location.search),Sd=Ad.get("touch"),P3=!!(window.matchMedia&&matchMedia("(any-pointer: coarse)").matches),L3=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,Ie={supported:Sd==="1"?!0:Sd==="0"?!1:P3&&L3,mx:0,my:0,run:!1,aim:!1,fireHeld:!1,_lookX:0,_lookY:0,_reload:!1,_fireEdge:!1,_lastTouch:0,_vis:null,takeLook(){let i={x:this._lookX,y:this._lookY};return this._lookX=this._lookY=0,i},takeReload(){let i=this._reload;return this._reload=!1,i},takeFire(){let i=this._fireEdge;return this._fireEdge=!1,i},recentTouch(){return performance.now()-this._lastTouch<900},reset(){this.mx=this.my=0,this.run=!1,this.aim=!1,this.fireHeld=!1,this._lookX=this._lookY=0,this._ui&&this._ui.sync()},setVisible(i){if(this._vis===i)return;document.documentElement.classList.toggle("playing",i),window.dispatchEvent(new Event("resize"));let e=document.getElementById("touch");e&&e.classList.toggle("hidden",!i||!Ie.supported),i||(this.mx=this.my=0,this.run=!1,this.fireHeld=!1,this._ui&&this._ui.clearAll())}},bd=Ad.get("safe");if(bd){let[i,e,t,n]=bd.split(",").map(r=>parseFloat(r)||0),s=document.documentElement.style;s.setProperty("--sal",i+"px"),s.setProperty("--sat",e+"px"),s.setProperty("--sab",t+"px"),s.setProperty("--sar",n+"px")}if(Ie.supported){document.documentElement.classList.add("touch");let i=T=>document.getElementById(T),e=T=>{T.cancelable&&T.preventDefault()};for(let T of["gesturestart","gesturechange","gestureend"])document.addEventListener(T,e,{passive:!1});document.addEventListener("touchmove",e,{passive:!1}),document.addEventListener("touchstart",T=>{Ie._lastTouch=performance.now(),T.touches.length>1&&T.cancelable&&T.preventDefault()},{passive:!1}),document.addEventListener("touchend",T=>{Ie._lastTouch=performance.now(),T.cancelable&&T.target&&T.target.closest&&!T.target.closest("button")&&T.preventDefault()},{passive:!1}),document.addEventListener("dblclick",e,{passive:!1}),document.addEventListener("selectstart",e),document.addEventListener("contextmenu",e),document.addEventListener("visibilitychange",()=>{document.hidden&&window.__A1&&window.__A1.pause&&window.__A1.pause()});let t=()=>{let T=innerHeight>innerWidth&&Math.min(innerWidth,innerHeight)<600;document.documentElement.classList.toggle("rotate",T),T&&window.__A1&&window.__A1.pause&&window.__A1.pause()};addEventListener("resize",t),addEventListener("orientationchange",t),t();for(let T of["startBtn"]){let D=i(T);D&&D.addEventListener("click",()=>{try{let k=document.documentElement,q=k.requestFullscreen||k.webkitRequestFullscreen;if(q&&!document.fullscreenElement){let G=q.call(k);G&&G.catch&&G.catch(()=>{})}}catch{}})}let n=i("game"),s=i("stick"),r=i("stickKnob"),o=i("stickBase"),a=i("moveZone"),c=i("lookZone"),l=null,h=null,u=null,d={x:0,y:0},p=56,g=T=>{let D=n.getBoundingClientRect();return{x:T.clientX-D.left,y:T.clientY-D.top}},_=()=>{let T=o.getBoundingClientRect(),D=n.getBoundingClientRect();return{x:T.left-D.left+T.width/2,y:T.top-D.top+T.height/2}},m=null,f=T=>{s.style.setProperty("--sx",T.x+"px"),s.style.setProperty("--sy",T.y+"px"),s.classList.add("free")},M=T=>{let D=g(T),k=D.x-d.x,q=D.y-d.y,G=Math.hypot(k,q),j=G>p?p/G:1;k*=j,q*=j,r.style.transform="translate("+k+"px,"+q+"px)";let W=Math.min(1,Math.hypot(k,q)/p),se=.12,fe=W<se?0:(W-se)/(1-se),Se=Math.atan2(q,k);Ie.mx=Math.cos(Se)*fe,Ie.my=Math.sin(Se)*fe,Ie.run=W>.86,s.classList.toggle("run",Ie.run)},S=()=>{l=null,Ie.mx=Ie.my=0,Ie.run=!1,r.style.transform="translate(0,0)",s.classList.remove("free","run"),s.style.removeProperty("--sx"),s.style.removeProperty("--sy")};a.addEventListener("pointerdown",T=>{if(!(T.pointerType==="mouse"||l!==null)){l=T.pointerId;try{a.setPointerCapture(T.pointerId)}catch{}d=g(T),f(d),M(T),T.preventDefault()}}),a.addEventListener("pointermove",T=>{T.pointerId===l&&(M(T),T.preventDefault())});for(let T of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(T,D=>{D.pointerId===l&&S()});let y=i("touch"),L=(T,D)=>["bAim","bShoot","bReload"].some(k=>{let q=i(k).getBoundingClientRect(),G=q.left+q.width/2,j=q.top+q.height/2;return Math.hypot(T-G,D-j)<=q.width/2+8});Ie.onButton=L,y.addEventListener("pointerdown",T=>{if(T.pointerType==="mouse"||h!==null||T.target&&T.target.closest&&T.target.closest(".tbtn"))return;let D=n.getBoundingClientRect();if(!(T.clientX-D.left<D.width/2)&&!L(T.clientX,T.clientY)){h=T.pointerId,u={x:T.clientX,y:T.clientY};try{y.setPointerCapture(T.pointerId)}catch{}T.preventDefault()}}),y.addEventListener("pointermove",T=>{T.pointerId===h&&(Ie._lookX+=T.clientX-u.x,Ie._lookY+=T.clientY-u.y,u={x:T.clientX,y:T.clientY},T.preventDefault())});for(let T of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(T,D=>{D.pointerId===h&&(h=null,u=null)});let w=i("bAim"),R=i("bShoot"),F=i("bReload"),A=(T,D,k)=>{let q=null;T.addEventListener("pointerdown",G=>{if(!(G.pointerType==="mouse"||q!==null)){q=G.pointerId;try{T.setPointerCapture(G.pointerId)}catch{}T.classList.add("down"),D(G),G.preventDefault(),G.stopPropagation()}});for(let G of["pointerup","pointercancel","lostpointercapture"])T.addEventListener(G,j=>{j.pointerId===q&&(q=null,T.classList.remove("down"),k&&k(j))});return()=>{q=null,T.classList.remove("down")}},b=[];b.push(A(w,()=>{Ie.aim=!Ie.aim,C.sync()})),b.push(A(R,()=>{Ie.fireHeld=!0,Ie._fireEdge=!0},()=>{Ie.fireHeld=!1})),b.push(A(F,()=>{Ie._reload=!0}));let C={sync(){w.classList.toggle("on",Ie.aim),w.setAttribute("aria-pressed",Ie.aim?"true":"false"),w.textContent=Ie.aim?"AIM ON":"AIM"},clearAll(){S(),h=null,b.forEach(T=>T())}};Ie._ui=C,C.sync()}var oe=I,Lr=Qt,$e=i=>document.getElementById(i),Rt=(i,e,t)=>Math.max(e,Math.min(t,i)),ei=(i,e,t)=>i+(e-i)*t,ne=window.__A1={ready:!1,state:"loading",errors:[],fps:0,frames:0,kills:0,shots:0,hits:0};function D3(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n.buffer}function pa(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var{CX:Bt,CZ:Ct,step:Ei,x0:dh,z0:fh,nx:jn,nz:Rr,grid:Xs}=un;function nn(i,e){let t=i/Ei-dh,n=e/Ei-fh;t=Rt(t,0,jn-1.001),n=Rt(n,0,Rr-1.001);let s=t|0,r=n|0,o=t-s,a=n-r;return Xs[r][s]*(1-o)*(1-a)+Xs[r][s+1]*o*(1-a)+Xs[r+1][s]*(1-o)*a+Xs[r+1][s+1]*o*a}var Ur=(i,e)=>nn(i+Bt,e+Ct),wi=[];for(let i of un.roads)i.name==="ROAD A"&&wi.push(...i.pts);wi.sort((i,e)=>i[1]-e[1]);function sa(i){for(let e=0;e<wi.length-1;e++){let t=wi[e],n=wi[e+1];if(t[1]<=i&&i<=n[1]){let s=(i-t[1])/Math.max(1e-6,n[1]-t[1]);return t[0]+(n[0]-t[0])*s}}return 210}function N3(i,e){let t=1e9;for(let n of un.roads){let s=n.pts;for(let r=0;r<s.length-1;r++){let o=s[r][0],a=s[r][1],c=s[r+1][0],l=s[r+1][1],h=c-o,u=l-a,d=h*h+u*u||1,p=Rt(((i-o)*h+(e-a)*u)/d,0,1),g=o+h*p-i,_=a+u*p-e;t=Math.min(t,g*g+_*_)}}return Math.sqrt(t)}var Ji=un.houses.map(i=>{let[e,t,n,s]=i,r=[nn(e,t),nn(e+n,t),nn(e,t+s),nn(e+n,t+s)],o=Math.min(...r),a=Math.max(...r),c=Math.min(n,s)/2*.55;return{h:i,minX:e-Bt,maxX:e+n-Bt,minZ:t-Ct,maxZ:t+s-Ct,minY:o-.4,maxY:a+4+c,gmin:o,gmax:a}}),ra=85,ti=$e("c"),bn=new Po({canvas:ti,antialias:!0,powerPreference:"high-performance"});bn.outputColorSpace=dt;bn.toneMapping=wn;bn.shadowMap.enabled=!0;bn.shadowMap.type=Jo;var _t=new Do,Ud=new Me("#C9D3DC");_t.fog=new Lo(Ud,16,105);_t.background=Ud;var Qe=new bt(62,16/9,.1,600),U3=new Yo(13160924,9279654,3);_t.add(U3);var Zt=new Vs(16773340,2),F3=new oe(-.45,.62,.6).normalize();Zt.castShadow=!0;Zt.shadow.bias=-6e-4;Zt.shadow.normalBias=.03;var Ks=Zt.shadow.camera;Ks.left=-24;Ks.right=24;Ks.top=24;Ks.bottom=-24;Ks.near=1;Ks.far=120;_t.add(Zt,Zt.target);{let i=new Go(500,24,12),e=i.attributes.position,t=[],n=new Me("#9DB0C6"),s=new Me("#C9D3DC");for(let a=0;a<e.count;a++){let c=Rt(e.getY(a)/500,0,1),l=s.clone().lerp(n,Math.pow(c,.6));t.push(l.r,l.g,l.b)}i.setAttribute("color",new ft(t,3));let r=new qt({vertexColors:!0,side:Ut,fog:!1,depthWrite:!1}),o=new pt(i,r);o.renderOrder=-10,_t.add(o),ne.sky=o}function O3(){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d"),n=(jn-1)*Ei,s=(Rr-1)*Ei,r=dh*Ei,o=fh*Ei,a=p=>(p-r)/n*2048,c=p=>(p-o)/s*2048,l=2048/n;t.fillStyle="#F3F6F9",t.fillRect(0,0,2048,2048);let h=pa(7);for(let p=0;p<900;p++){let g=h()*2048,_=h()*2048,m=6+h()*40,f=t.createRadialGradient(g,_,0,g,_,m);f.addColorStop(0,"rgba(168,186,206,0.22)"),f.addColorStop(1,"rgba(168,186,206,0)"),t.fillStyle=f,t.fillRect(g-m,_-m,2*m,2*m)}for(let p=0;p<9e3;p++)t.fillStyle=h()<.5?"rgba(255,255,255,0.5)":"rgba(190,204,218,0.25)",t.fillRect(h()*2048,h()*2048,2,2);let u=(p,g,_)=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle=g,t.lineWidth=p*l,t.setLineDash(_||[]);for(let m of un.roads)t.beginPath(),m.pts.forEach((f,M)=>M?t.lineTo(a(f[0]),c(f[1])):t.moveTo(a(f[0]),c(f[1]))),t.stroke()};u(12.2,"#AEBCCC"),u(11,"#E3EAF1"),u(10.5,"#D3DBE3"),u(7.6,"#7C858F"),u(6.4,"#68707A");for(let p of[-2.25,-1.35,1.35,2.25]){t.lineWidth=.32*l,t.strokeStyle="rgba(58,64,73,0.55)";for(let g of un.roads)t.beginPath(),g.pts.forEach((_,m)=>{let f=g.pts[Math.min(m+1,g.pts.length-1)],M=g.pts[Math.max(m-1,0)],S=f[0]-M[0],y=f[1]-M[1],L=Math.hypot(S,y)||1,w=-y/L,R=S/L,F=a(_[0]+w*p),A=c(_[1]+R*p);m?t.lineTo(F,A):t.moveTo(F,A)}),t.stroke()}for(let p=0;p<2500;p++)t.fillStyle="rgba(225,232,239,0.18)",t.fillRect(h()*2048,h()*2048,1+h()*3,1+h()*6);for(let p of Ji)t.fillStyle="rgba(150,165,182,0.35)",t.fillRect(a(p.minX+Bt)-4,c(p.minZ+Ct)-4,(p.maxX-p.minX)*l+8,(p.maxZ-p.minZ)*l+8);let d=new xi(e);return d.flipY=!1,d.colorSpace=dt,d.anisotropy=8,d.generateMipmaps=!0,d}var ih=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let r=0;r<3;r++)this.c.push(s.r,s.g,s.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}mesh(e){let t=new Mt;return t.setAttribute("position",new ft(this.p,3)),t.setAttribute("color",new ft(this.c,3)),t.computeVertexNormals(),t.computeBoundingSphere(),new pt(t,e)}},ie=(i,e,t)=>new oe(i-Bt,t,e-Ct),It=i=>new Me(i);function B3(){let i=[],e=[],t=[];for(let o=0;o<Rr;o++)for(let a=0;a<jn;a++){let c=(dh+a)*Ei,l=(fh+o)*Ei;i.push(c-Bt,Xs[o][a],l-Ct),e.push(a/(jn-1),o/(Rr-1))}for(let o=0;o<Rr-1;o++)for(let a=0;a<jn-1;a++){let c=o*jn+a;t.push(c,c+jn,c+1,c+1,c+jn,c+jn+1)}let n=new Mt;n.setAttribute("position",new ft(i,3)),n.setAttribute("uv",new ft(e,2)),n.setIndex(t),n.computeVertexNormals();let s=new pt(n,new yi({map:O3()}));s.receiveShadow=!0,_t.add(s);let r=new pt(new Vo(600,48).rotateX(-Math.PI/2),new yi({color:"#EEF2F6"}));r.position.y=Math.min(...Xs.flat())-.6,_t.add(r)}var Ed=["#8A8F94","#B7A98C","#8C4B3A","#6F8196","#6B4A3A","#A9A59B"];function z3(i){let e=It("#E9EEF5"),t=It("#F4F7FB"),n=It("#5A5650"),s=It("#1B2530"),r=It("#F2B35E"),o=It("#5A3A28"),a=It("#6E4B3C"),c=pa(3);for(let l of Ji){let[h,u,d,p,g]=l.h,_=It(Ed[g%Ed.length]),m=l.gmin-.35,f=l.gmax+4,M=Math.min(d,p)/2*.55,S=.45,y=[[h,u+p],[h+d,u+p],[h+d,u],[h,u]];for(let T=0;T<4;T++){let[D,k]=y[T],[q,G]=y[(T+1)%4];i.quad(ie(D,k,m),ie(q,G,m),ie(q,G,f),ie(D,k,f),_),i.quad(ie(D,k,m),ie(q,G,m),ie(q,G,m+.55),ie(D,k,m+.55),n)}if(d>=p){let T=u+p/2,D=ie(h-S,T,f+M),k=ie(h+d+S,T,f+M);i.quad(ie(h-S,u+p+S,f-.15),ie(h+d+S,u+p+S,f-.15),k,D,e),i.quad(ie(h+d+S,u-S,f-.15),ie(h-S,u-S,f-.15),D,k,e),i.tri(ie(h,u+p,f),ie(h,u,f),ie(h,T,f+M),_),i.tri(ie(h+d,u,f),ie(h+d,u+p,f),ie(h+d,T,f+M),_),i.quad(ie(h-S,T+.5,f+M-.12),ie(h+d+S,T+.5,f+M-.12),ie(h+d+S,T,f+M+.06),ie(h-S,T,f+M+.06),t)}else{let T=h+d/2,D=ie(T,u+p+S,f+M),k=ie(T,u-S,f+M);i.quad(ie(h-S,u+p+S,f-.15),ie(h-S,u-S,f-.15),k,D,e),i.quad(ie(h+d+S,u-S,f-.15),ie(h+d+S,u+p+S,f-.15),D,k,e),i.tri(ie(h+d,u+p,f),ie(h,u+p,f),ie(T,u+p,f+M),_),i.tri(ie(h,u,f),ie(h+d,u,f),ie(T,u,f+M),_)}let L=u+p+.04,w=u-.04;i.quad(ie(h+d/2-.55,L,m+.35),ie(h+d/2+.55,L,m+.35),ie(h+d/2+.55,L,m+2.3),ie(h+d/2-.55,L,m+2.3),o);for(let T of[.2,.8]){let D=h+d*T,k=c()<.18?r:s;i.quad(ie(D-.6,L,m+1.5),ie(D+.6,L,m+1.5),ie(D+.6,L,m+3),ie(D-.6,L,m+3),k)}for(let T of[.25,.75]){let D=h+d*T;i.quad(ie(D+.6,w,m+1.5),ie(D-.6,w,m+1.5),ie(D-.6,w,m+3),ie(D+.6,w,m+3),s)}let R=u+p/2;i.quad(ie(h-.04,R+.6,m+1.5),ie(h-.04,R-.6,m+1.5),ie(h-.04,R-.6,m+3),ie(h-.04,R+.6,m+3),c()<.15?r:s),i.quad(ie(h+d+.04,R-.6,m+1.5),ie(h+d+.04,R+.6,m+1.5),ie(h+d+.04,R+.6,m+3),ie(h+d+.04,R-.6,m+3),s);let F=h+d/2+(d>=p?d*.25:0),A=u+p/2+(d>=p?0:-p*.2),b=f+M+1.2,C=[[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]];for(let T=0;T<4;T++){let D=C[T],k=C[(T+1)%4];i.quad(ie(F+D[0],A+D[1],f),ie(F+k[0],A+k[1],f),ie(F+k[0],A+k[1],b),ie(F+D[0],A+D[1],b),a)}i.quad(ie(F-.45,A-.45,b),ie(F+.45,A-.45,b),ie(F+.45,A+.45,b),ie(F-.45,A+.45,b),t)}}var ph=[];function k3(i){let e=pa(11),t=It("#2D4A35"),n=It("#36573F"),s=It("#EEF2F8"),r=It("#4B3A30"),o=(l,h,u,d,p,g,_=7)=>{let m=new oe(l,u+p,h);for(let f=0;f<_;f++){let M=2*Math.PI*f/_,S=2*Math.PI*(f+1)/_;i.tri(new oe(l+d*Math.cos(M),u,h+d*Math.sin(M)),m,new oe(l+d*Math.cos(S),u,h+d*Math.sin(S)),g)}},a=(l,h,u,d=5)=>{let p=h.clone().sub(l);p.normalize();let g=Math.abs(p.y)<.9?new oe(0,1,0):new oe(1,0,0),_=p.clone().cross(g).normalize(),m=p.clone().cross(_).normalize();for(let f=0;f<d;f++){let M=2*Math.PI*f/d,S=2*Math.PI*(f+1)/d,y=_.clone().multiplyScalar(Math.cos(M)*u).addScaledVector(m,Math.sin(M)*u),L=_.clone().multiplyScalar(Math.cos(S)*u).addScaledVector(m,Math.sin(S)*u);i.quad(l.clone().add(y),l.clone().add(L),h.clone().addScaledVector(L,.7),h.clone().addScaledVector(y,.7),r)}},c=0;for(let[l,h,u]of un.trees){if(N3(l,h)<7.5||Ji.some(m=>l-Bt>m.minX-1.5&&l-Bt<m.maxX+1.5&&h-Ct>m.minZ-1.5&&h-Ct<m.maxZ+1.5))continue;let d=l-Bt,p=h-Ct,g=nn(l,h);c++;let _=({2:5.5,3:7.5,4:9.5,5:11.5}[u]||7)*(.85+.3*e());if(ph.push({x:d,z:p,r:u===2||u===3?.6:.4}),u===2||u===3){a(new oe(d,g,p),new oe(d,g+_*.35,p),.22);let m=_*.24;for(let f=0;f<4;f++){let M=g+_*(.16+.2*f);o(d,p,M,m*(1-.2*f),_*.38,f%2?n:t),o(d,p,M+_*.09,m*(1-.2*f)*.8,_*.3,s)}}else{a(new oe(d,g,p),new oe(d,g+_*.62,p),.26);for(let m=0;m<5;m++){let f=e()*6.28,M=_*(.3+.1*e()),S=g+_*(.38+.08*m);a(new oe(d,S,p),new oe(d+M*.55*Math.cos(f),S+M*.6,p+M*.55*Math.sin(f)),.11,4)}}}return c}function H3(i){let e=It("#EEF2F7"),t=It("#D5DEE7"),n=It("#C3CEDA"),s=2;for(let r of un.roads){let o=r.pts,a=[];for(let d=0;d<o.length-1;d++){let p=o[d],g=o[d+1],_=Math.hypot(g[0]-p[0],g[1]-p[1]),m=Math.max(1,Math.round(_/s));for(let f=0;f<m;f++){let M=f/m;a.push([p[0]+(g[0]-p[0])*M,p[1]+(g[1]-p[1])*M,(g[0]-p[0])/_,(g[1]-p[1])/_])}}let c=o[o.length-1],l=o[o.length-2],h=Math.hypot(c[0]-l[0],c[1]-l[1]);a.push([c[0],c[1],(c[0]-l[0])/h,(c[1]-l[1])/h]);let u=[[4.05,0],[4.55,.5],[5.05,.56],[6.1,0]];for(let d of[-1,1]){let p=a.map(([g,_,m,f])=>{let M=-f*d,S=m*d;return u.map(([y,L])=>{let w=g+M*y,R=_+S*y;return ie(w,R,nn(w,R)+L-(L===0?.03:0))})});for(let g=0;g<p.length-1;g++){let _=p[g],m=p[g+1];Math.hypot(a[g][0]-Bt,a[g][1]-Ct)>118&&Math.hypot(a[g+1][0]-Bt,a[g+1][1]-Ct)>118||(i.quad(_[0],m[0],m[1],_[1],t),i.quad(_[1],m[1],m[2],_[2],e),i.quad(_[2],m[2],m[3],_[3],n))}}}}function V3(i){let e=It("#D2AE3C"),t=It("#4A3A2E"),n=Math.max(wi[0][1],Ct-115),s=Math.min(wi[wi.length-1][1],Ct+115);for(let r=n;r<s;r+=7){let o=r,a=r+3,c=sa(o),l=sa(a);for(let h of[-.14,.14])i.quad(ie(c+h-.06,o,nn(c,o)+.03),ie(c+h+.06,o,nn(c,o)+.03),ie(l+h+.06,a,nn(l,a)+.03),ie(l+h-.06,a,nn(l,a)+.03),e)}for(let r=n+6;r<s;r+=34){let o=sa(r)+8.6,a=nn(o,r),c=ie(o,r,a);for(let h=0;h<6;h++){let u=2*Math.PI*h/6,d=2*Math.PI*(h+1)/6,p=.15;i.quad(c.clone().add(new oe(p*Math.cos(u),0,p*Math.sin(u))),c.clone().add(new oe(p*Math.cos(d),0,p*Math.sin(d))),c.clone().add(new oe(p*.75*Math.cos(d),8.2,p*.75*Math.sin(d))),c.clone().add(new oe(p*.75*Math.cos(u),8.2,p*.75*Math.sin(u))),t)}let l=c.clone().add(new oe(0,7.4,0));i.quad(l.clone().add(new oe(-1.2,0,-.07)),l.clone().add(new oe(1.2,0,-.07)),l.clone().add(new oe(1.2,.14,-.07)),l.clone().add(new oe(-1.2,.14,-.07)),t),i.quad(l.clone().add(new oe(-1.2,.14,-.07)),l.clone().add(new oe(1.2,.14,-.07)),l.clone().add(new oe(1.2,.14,.07)),l.clone().add(new oe(-1.2,.14,.07)),t),ph.push({x:c.x,z:c.z,r:.3})}}var G3=new Me("#F2B35E");function W3(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,226,170,0.95)"),t.addColorStop(.25,"rgba(242,179,94,0.55)"),t.addColorStop(1,"rgba(242,179,94,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new xi(i);return n.colorSpace=dt,n}function X3(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(242,179,94,0.55)"),t.addColorStop(.5,"rgba(242,179,94,0.22)"),t.addColorStop(1,"rgba(242,179,94,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new xi(i);return n.colorSpace=dt,n}function Td(i,e,t,n){let s=new Mt,[r,o,a,c]=i;s.setAttribute("position",new ft([r.x,r.y,r.z,o.x,o.y,o.z,a.x,a.y,a.z,r.x,r.y,r.z,a.x,a.y,a.z,c.x,c.y,c.z],3));let l=new pt(s,new qt({color:G3,side:Wt,fog:!0}));_t.add(l);let h=new Os(new Gi({map:Fd,transparent:!0,depthWrite:!1,blending:bs,fog:!0}));if(h.position.copy(e),h.scale.setScalar(t),_t.add(h),n){let u=new pt(new Ns(n.r*2,n.r*2).rotateX(-Math.PI/2),new qt({map:Od,transparent:!0,depthWrite:!1,blending:bs,fog:!0}));u.position.copy(n.at),_t.add(u)}}var Fd=null,Od=null;function Ql(i,e){return Ji.find(t=>Math.abs(t.h[0]-i)<.2&&Math.abs(t.h[1]-e)<.2)}function q3(){Fd=W3(),Od=X3();let i=Ql(181.6,204.1);if(i){let[t,n,s,r]=i.h,o=t+s+.06,a=n+r/2,c=i.gmin+1.9;Td([ie(o,a-.16,c),ie(o,a+.16,c),ie(o,a+.16,c+.34),ie(o,a-.16,c+.34)],ie(o+.25,a,c+.17),1.9,{at:ie(o+1.6,a,Ur(o+1.6-Bt,a-Ct)+.04),r:3.2});let l=new pt(new Hi(.08,.42,.4),new yi({color:"#2A2622"}));l.position.copy(ie(o+.02,a,c+.17)),_t.add(l),ne.porch=[o-Bt,a-Ct]}let e=(t,n)=>{if(!t)return;let[s,r,o,a]=t.h,c=s+o*n,l=r+a+.07,h=t.gmin-.35;Td([ie(c-.6,l,h+1.5),ie(c+.6,l,h+1.5),ie(c+.6,l,h+3),ie(c-.6,l,h+3)],ie(c,l+.2,h+2.25),3,null)};e(Ql(184.6,187.6),.5),e(Ql(226.6,222.1),.5)}function Y3(){B3();let i=new ih;z3(i),q3();let e=k3(i);V3(i),H3(i);let t=i.mesh(new yi({vertexColors:!0,side:Wt}));t.castShadow=!0,t.receiveShadow=!0,_t.add(t),ne.worldTris=i.p.length/9,ne.trees=e}var Zi=null;function Bd(i){Zi&&(_t.remove(Zi.points),Zi.points.geometry.dispose());let e=document.createElement("canvas");e.width=e.height=32;let t=e.getContext("2d"),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,0.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32);let s=new xi(e);s.colorSpace=dt;let r=new Float32Array(i*3),o=new Float32Array(i),a=pa(5);for(let u=0;u<i;u++)r[u*3]=(a()-.5)*50,r[u*3+1]=a()*22,r[u*3+2]=(a()-.5)*50,o[u]=.7+a()*.9;let c=new Mt;c.setAttribute("position",new vt(r,3));let l=new qi({size:.07,map:s,transparent:!0,depthWrite:!1,color:16777215,fog:!0}),h=new Bs(c,l);h.frustumCulled=!1,_t.add(h),Zi={points:h,pos:r,spd:o,count:i}}function Z3(i,e){let{pos:t,spd:n,count:s}=Zi,r=Qe.position.x,o=Qe.position.y,a=Qe.position.z;for(let c=0;c<s;c++){let l=c*3;t[l+1]-=n[c]*i,t[l]+=Math.sin(e*.7+c)*.25*i+.35*i,t[l+2]+=Math.cos(e*.5+c*1.3)*.2*i,t[l+1]<o-8?t[l+1]+=22:t[l+1]>o+14&&(t[l+1]-=22),t[l]<r-25?t[l]+=50:t[l]>r+25&&(t[l]-=50),t[l+2]<a-25?t[l+2]+=50:t[l+2]>a+25&&(t[l+2]-=50)}Zi.points.geometry.attributes.position.needsUpdate=!0}var Ys=new oe,wd=new oe,ni=new Lr,sh=new Lr,Rd=new Lr,Qn=(i,e,t)=>new oe(i,t,-e);function zd(i){let e=[];i.traverse(r=>{r.isSkinnedMesh&&(e.push(r),r.frustumCulled=!1,r.castShadow=!0)});let t={};for(let r of e[0].skeleton.bones)t[r.name]=r;let n={};for(let r in t)n[r]=t[r].quaternion.clone();let s={};for(let r in t){let o=t[r].children.find(a=>a.isBone);o&&(s[r]=o.position.length())}return{root:i,skinned:e,B:t,rest:n,len:s}}function mh(i){for(let e in i.B)i.B[e].quaternion.copy(i.rest[e])}function rh(i,e){i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(ni),Ys.set(0,1,0).applyQuaternion(ni),wd.copy(e).normalize(),sh.setFromUnitVectors(Ys,wd).multiply(ni),i.parent.getWorldQuaternion(Rd),i.quaternion.copy(Rd.invert().multiply(sh)),i.updateMatrixWorld(!0)}function In(i,e,t){let n=i.rig.B[e];n&&rh(n,t.clone().applyQuaternion(i.group.quaternion))}function Sn(i,e,t,n){let s=i.rig.B[e];s&&(s.quaternion.multiply(ni.setFromAxisAngle(t,n)),s.updateMatrixWorld(!0))}function K3(i,e,t){let n=i.rig.B[e];n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(ni);let s=new oe(0,1,0).applyQuaternion(ni),r=new oe(0,0,1).applyQuaternion(ni),o=t.clone().addScaledVector(s,-t.dot(s)).normalize(),a=Math.acos(Rt(r.dot(o),-1,1));new oe().crossVectors(r,o).dot(s)<0&&(a=-a),n.quaternion.multiply(sh.setFromAxisAngle(new oe(0,1,0),a)),n.updateMatrixWorld(!0)}function Cd(i,e,t,n,s){let r=i.rig.B,o=r[e].getWorldPosition(new oe),a=i.rig.len[e],c=i.rig.len[t],l=i.group.localToWorld(n.clone()),h=Math.min(l.distanceTo(o),a+c-.001),u=l.clone().sub(o).normalize(),d=(a*a-c*c+h*h)/(2*h),p=Math.sqrt(Math.max(0,a*a-d*d)),g=i.group.localToWorld(s.clone()).sub(o);g.addScaledVector(u,-g.dot(u)).normalize();let _=o.clone().addScaledVector(u,d).addScaledVector(g,p);rh(r[e],_.clone().sub(o)),rh(r[t],l.clone().sub(_))}var ii=new oe(1,0,0),oh=new oe(0,0,1);function Id(i,e,t,n){for(let s of["index","middle","ring","pinky"])for(let[r,o]of[[1,55],[2,70],[3,45]]){let a=i.rig.B[s+"_0"+r+"_"+e];a&&a.quaternion.multiply(ni.setFromAxisAngle(ii,o*t*Math.PI/180))}for(let s of[2,3]){let r=i.rig.B["thumb_0"+s+"_"+e];r&&r.quaternion.multiply(ni.setFromAxisAngle(ii,25*n*Math.PI/180))}}var J3=new oe(0,0,1),$3=new oe(0,-1,0),j3=new oe(1,0,0),Cr=(i,e=0)=>$3.clone().multiplyScalar(Math.cos(i)).addScaledVector(J3,Math.sin(i)).addScaledVector(j3,e);function kd(i,e,t,n,s){for(let[r,o,a]of[["l",1,0],["r",-1,Math.PI]]){let c=s?.3*t:.36*t+.34*n,l=Math.sin(e+a)*c,h=.06+(s?.25:.5*t+.75*n)*Math.max(0,Math.cos(e+a))+.7*n*Math.max(0,-Math.sin(e+a));In(i,"thigh_"+r,Cr(l,o*(s?.08:.03))),In(i,"calf_"+r,Cr(l-h,o*.02)),In(i,"foot_"+r,Qn(0,-.95,-.3).add(new oe(0,-.35*Math.max(0,-Math.sin(e+a))*(t+n),0)))}}function Q3(i,e,t,n,s){for(let[r,o,a]of[["l",1,0],["r",-1,Math.PI]]){let c=-Math.sin(e+a)*(.28*t+.45*n)+Math.sin(s*1.6)*.015,l=.18+.25*t+1.05*n;In(i,"upperarm_"+r,Cr(c,o*.2)),In(i,"lowerarm_"+r,Cr(c+l,o*.1)),In(i,"hand_"+r,Cr(c+l*.9,o*.06))}}var eh=["spine_02","spine_03","neck_01","head","clavicle_l","clavicle_r","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r"],oa=-.18,th=new oe(0,1,0);function eg(i,e){let t=new Lr().setFromAxisAngle(th,-oa).multiply(new Lr().setFromAxisAngle(ii,-e)),n=new oe(0,1.38,0),s=r=>r.clone().sub(n).applyQuaternion(t).add(n);Sn(i,"spine_02",oh,-6*Math.PI/180),Sn(i,"spine_03",ii,-e*.35),Cd(i,"upperarm_r","lowerarm_r",s(Qn(-.035,-.5,1.405)),Qn(-.6,-.1,.9)),In(i,"hand_r",Qn(.02,-1,.03).applyQuaternion(t)),K3(i,"hand_r",new oe(0,1,0).applyQuaternion(t).applyQuaternion(i.group.quaternion)),Cd(i,"upperarm_l","lowerarm_l",s(Qn(.005,-.47,1.385)),Qn(.7,-.1,.9)),In(i,"hand_l",Qn(-.55,-.8,-.05).applyQuaternion(t)),Sn(i,"neck_01",ii,-e*.3),Sn(i,"neck_01",th,-oa*.45),Sn(i,"head",th,-oa*.4)}function Hd(i){let e=1e9;for(let t of["ball_l","ball_r","foot_l","foot_r"]){let n=i.rig.B[t];n&&(n.getWorldPosition(Ys),e=Math.min(e,Ys.y-i.group.position.y))}return i.restMin-e}function Vd(i,e){i.updateMatrixWorld(!0);let t=1e9;for(let n of["ball_l","ball_r","foot_l","foot_r"]){let s=e.B[n];s&&(s.getWorldPosition(Ys),t=Math.min(t,Ys.y-i.position.y))}return t}var tg=new ta,Gd=i=>new Promise((e,t)=>tg.parse(i,"",e,t));async function ng(){if(ne.droppedGLB)return ne.droppedGLB;if(location.protocol.startsWith("http"))try{let i=await fetch("character/survivor.glb?v=1");if(i.ok)return ne.charSource="character/survivor.glb (http)",await i.arrayBuffer()}catch{}if(window.A1_SURVIVOR_GLB_B64)return ne.charSource="character/survivor.glb.js (embedded)",D3(window.A1_SURVIVOR_GLB_B64);throw new Error("Character file missing. Expected character/survivor.glb.js next to index.html.")}var B={group:new jt,rig:null,restMin:0,pos:new oe,vel:new oe,heading:Math.PI,hp:100,ammo:12,reserve:48,reloadT:0,ph:0,idleT:0,aimT:0,fireCd:0,raiseT:0,speed:0,alive:!0,groundOff:0};_t.add(B.group);var ca=null,Ir=null;async function Wd(i){let e=await Gd(i);B.model&&B.group.remove(B.model),B.model=e.scene,B.group.add(e.scene),B.rig=zd(e.scene),ca=null,Ir=null;let t=0;e.scene.traverse(r=>{if(r.isMesh){t+=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3,r.castShadow=!0;let o=Array.isArray(r.material)?r.material:[r.material];for(let a of o)a.transparent&&a.map&&/hair/i.test(a.name)&&(a.alphaTest=.35,a.transparent=!1,a.depthWrite=!0,a.alphaToCoverage=!0,a.needsUpdate=!0),a.envMapIntensity!==void 0&&(a.envMapIntensity=0)}/^Pistol/i.test(r.name)&&(ca=r),/^HolsterPistol|^HolsterGrip/i.test(r.name)&&(Ir=Ir||r)}),ne.playerTris=Math.round(t);let n=B.group.quaternion.clone(),s=B.group.position.clone();B.group.quaternion.identity(),B.group.position.set(0,0,0),mh(B.rig),B.restMin=Vd(B.group,B.rig),B.group.quaternion.copy(n),B.group.position.copy(s)}var ah=null,Pn=[];async function ig(){ah=(await Gd(await(await fetch("character/zombie.glb?v=1")).arrayBuffer())).scene,ah.traverse(e=>{if(e.isMesh){let t=e.material,n=new yi({color:t.color});e.material=n}})}function sg(){let i=[];for(let e of un.roads)for(let t=0;t<e.pts.length-1;t++){let n=e.pts[t],s=e.pts[t+1],r=Math.hypot(s[0]-n[0],s[1]-n[1]);for(let o=0;o<r;o+=4){let a=o/r,c=n[0]+(s[0]-n[0])*a-Bt,l=n[1]+(s[1]-n[1])*a-Ct;Math.hypot(c,l)<ra-5&&i.push([c,l])}}return i}var ch=[];function rg(i){let e=vd(ah),t=new jt;t.add(e),t.rotation.order="YXZ",_t.add(t);let n=.94+.05*(i%3);e.scale.setScalar(n);let s=zd(e);e.traverse(o=>{o.isMesh&&(o.material=o.material.clone())});let r={group:t,model:e,rig:s,restMin:0,pos:new oe,heading:0,hp:2,ph:Math.random()*6,speed:.5+Math.random()*.35,state:"walk",deadT:0,attackT:0,flinch:0,seed:i,reach:i%2};return r.restMin=Vd(t,s),Pn.push(r),r}function Dr(i,e,t){i.pos.set(e,Ur(e,t),t),i.hp=2,i.state="walk",i.deadT=0,i.attackT=0,i.flinch=0,i.group.rotation.set(0,0,0),i.group.visible=!0,i.heading=Math.atan2(B.pos.x-e,B.pos.z-t),i.speed=(.26+Math.random()*.12)*og(),i.model.traverse(n=>{n.isMesh&&(n.material.transparent=!1,n.material.opacity=1)})}function og(){return 1+.45*Rt(ne.kills/6,0,1)}function ag(){return 4+Math.min(4,Math.floor(ne.kills/2))}function cg(i){i.waiting=!1;for(let e=0;e<60;e++){let t=ch[Math.random()*ch.length|0],n=Math.hypot(t[0]-B.pos.x,t[1]-B.pos.z);if(n>30&&n<65){Dr(i,t[0]+(Math.random()-.5)*3,t[1]+(Math.random()-.5)*3);return}}Dr(i,B.pos.x+40,B.pos.z-40)}var Vt={},la=0,ha=0,ma=!1,qs=!1,Er=!1,Pr=!1;addEventListener("keydown",i=>{Vt[i.code]=!0,i.code==="KeyR"&&(Er=!0),i.code==="KeyF"&&xg(),i.code==="KeyG"&&_g(),i.code==="Enter"&&(ne.state==="start"||ne.state==="over"||ne.state==="paused")&&Fr(),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{Vt[i.code]=!1});addEventListener("blur",()=>{for(let i in Vt)Vt[i]=!1;ma=!1});ti.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());ti.addEventListener("mousedown",i=>{if(!(Ie.supported&&Ie.recentTouch())&&ne.state==="play"){if(!Pr&&ti.requestPointerLock)try{let e=ti.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}i.button===0&&(qs=!0),i.button===2&&(ma=!0)}});addEventListener("mouseup",i=>{i.button===2&&(ma=!1)});var Xd=0;addEventListener("mousemove",i=>{!Pr||performance.now()-Xd<150||(la+=Rt(i.movementX||0,-150,150),ha+=Rt(i.movementY||0,-150,150))});document.addEventListener("pointerlockchange",()=>{Pr=document.pointerLockElement===ti,Xd=performance.now(),la=ha=0,!Pr&&ne.state==="play"&&ne.everLocked&&Jd(),Pr&&(ne.everLocked=!0)});addEventListener("dragover",i=>i.preventDefault());addEventListener("drop",async i=>{i.preventDefault();let e=i.dataTransfer.files[0];if(!e||!/\.glb$/i.test(e.name))return;let t=await e.arrayBuffer();try{ne.droppedGLB=t,await Wd(t),ne.charSource="dropped: "+e.name,Zs("Character loaded: "+e.name)}catch{Zs("Could not load that .glb")}});var Pd={};function lg(){let i=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let o of i)if(o&&o.connected){e=o;break}if(ne.pad=e?e.id:null,!e)return null;let t=o=>Math.abs(o)<.15?0:(o-Math.sign(o)*.15)/.85,n=o=>e.buttons[o]?e.buttons[o].value>.4||e.buttons[o].pressed:!1,s={mx:t(e.axes[0]||0),my:t(e.axes[1]||0),lx:t(e.axes[2]||0),ly:t(e.axes[3]||0),fire:n(7),aim:n(6),reload:n(2),run:n(4)||n(10),start:n(9)||n(0)},r=o=>s[o]&&!Pd[o];return s.fireEdge=r("fire"),s.reloadEdge=r("reload"),s.startEdge=r("start"),Pd={fire:s.fire,reload:s.reload,start:s.start},s}var Yt={hpFill:$e("hpFill"),hpNum:$e("hpNum"),ammo:$e("ammoNum"),reserve:$e("ammoRes"),kills:$e("kills"),elev:$e("elev"),reticle:$e("reticle"),hit:$e("hitmark"),dmg:$e("dmg"),reload:$e("reloadMsg"),fps:$e("fps")},ua={};function dn(i,e,t){ua[e]!==t&&(ua[e]=t,i.textContent=t)}function Zs(i){let e=$e("toast");e.textContent=i,e.style.opacity=1,clearTimeout(Zs.h),Zs.h=setTimeout(()=>e.style.opacity=0,2200)}var Ki=new _i(new Mt().setFromPoints([new oe,new oe]),new Xi({color:16769952,transparent:!0,opacity:.9,fog:!1}));Ki.frustumCulled=!1;Ki.visible=!1;_t.add(Ki);function qd(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,i),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new xi(t);return r.colorSpace=dt,r}var Ri=new Os(new Gi({map:qd("rgba(255,240,200,1)","rgba(255,160,40,0)"),blending:bs,depthWrite:!1,fog:!1}));Ri.scale.setScalar(.28);Ri.visible=!1;_t.add(Ri);var Nr=new Hs(16760944,0,5,2);_t.add(Nr);var da=[],hg=new Gi({map:qd("rgba(70,10,8,0.95)","rgba(70,10,8,0)"),depthWrite:!1,transparent:!0});for(let i=0;i<16;i++){let e=new Os(hg.clone());e.visible=!1,_t.add(e),da.push({s:e,t:0,v:new oe})}function ug(i){for(let e=0;e<4;e++){let t=da.find(n=>!n.s.visible)||da[0];t.s.visible=!0,t.t=0,t.s.position.copy(i),t.v.set((Math.random()-.5)*1.2,Math.random()*1.2,(Math.random()-.5)*1.2),t.s.scale.setScalar(.12)}}var Tr=0,wr=0,fa=0,lh=0,De={yaw:0,pitch:-.08,dist:3.4};function Yd(i){return i.set(-Math.sin(De.yaw)*Math.cos(De.pitch),Math.sin(De.pitch),-Math.cos(De.yaw)*Math.cos(De.pitch))}function Zd(i,e,t,n){let s=0,r=n;for(let[o,a,c,l]of[[i.x,e.x,t.minX,t.maxX],[i.y,e.y,t.minY,t.maxY],[i.z,e.z,t.minZ,t.maxZ]]){if(Math.abs(a)<1e-8){if(o<c||o>l)return 1/0;continue}let h=(c-o)/a,u=(l-o)/a;if(h>u&&([h,u]=[u,h]),s=Math.max(s,h),r=Math.min(r,u),s>r)return 1/0}return s}function dg(i){let e=Qe.aspect;return e>=1.3?i:2*Math.atan(Math.tan(i*Math.PI/360)*1.3/e)*180/Math.PI}var fg=.045,pg=.66;function mg(i,e){let t=De.pitch-e;return i.set(-Math.sin(De.yaw)*Math.cos(t),Math.sin(t),-Math.cos(De.yaw)*Math.cos(t))}function gh(i){let e=B.aimT,t=Yd(new oe),n=new oe(Math.cos(De.yaw),0,-Math.sin(De.yaw)),s=Ie.supported&&Qe.aspect<1,r=B.pos.clone().add(new oe(0,ei(1.62,1.5,e),0)).addScaledVector(n,ei(.45,1.35,e)*(s?.56:Ie.supported&&Qe.aspect<1.8?ei(1,pg,e):1)),o=ei(3.4,2.5,e);for(let h of Ji){let u=Zd(r,t.clone().negate(),h,o);u<o&&(o=Math.max(.6,u-.25))}De.curDist=o,Qe.position.copy(r).addScaledVector(t,-o);let a=Ur(Qe.position.x,Qe.position.z)+.35;Qe.position.y<a&&(Qe.position.y=a);let c=s?mg(new oe,fg):t;Qe.lookAt(Qe.position.clone().add(c));let l=dg(ei(62,50,e));Math.abs(Qe.fov-l)>.01&&(Qe.fov=l,Qe.updateProjectionMatrix())}function Kd(){Ie.reset();let i=sa(219)-2.6,e=219;B.pos.set(i-Bt,nn(i,e),e-Ct),B.hp=100,B.ammo=12,B.reserve=48,B.reloadT=0,B.alive=!0,B.heading=Math.PI,B.speed=0,De.yaw=0,De.pitch=-.15,ne.kills=0,ne.shots=0,ne.hits=0,ne.time=0;let t=[[204.5,181],[211.5,166],[200.5,152],[219,190]];Pn.forEach((n,s)=>{if(n.waiting=!1,s<t.length){let[r,o]=t[s];Dr(n,r-Bt,o-Ct)}else Dr(n,0,0),n.waiting=!0,n.state="dead",n.deadT=6,n.group.visible=!1}),ne.opening=Pn.map(n=>+n.pos.distanceTo(B.pos).toFixed(1))}function Fr(){if(ne.ready&&((ne.state==="over"||ne.state==="start")&&Kd(),ne.state="play",$e("overlay").classList.add("hidden"),$e("pause").classList.add("hidden"),$e("over").classList.add("hidden"),ti.requestPointerLock))try{let i=ti.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}function Jd(){ne.state="paused",$e("pause").classList.remove("hidden")}function gg(){ne.state="over",B.alive=!1,document.exitPointerLock&&document.exitPointerLock(),$e("overKills").textContent=ne.kills,$e("overTime").textContent=Math.floor(ne.time)+" s",$e("over").classList.remove("hidden")}$e("startBtn").addEventListener("click",Fr);$e("resumeBtn").addEventListener("click",Fr);$e("restartBtn").addEventListener("click",Fr);var aa=Ie.supported?{low:{pr:1,shadow:0,snow:900},medium:{pr:2,shadow:1024,snow:1600},high:{pr:2,shadow:2048,snow:2600}}:{low:{pr:.75,shadow:0,snow:1200},medium:{pr:1,shadow:1024,snow:2500},high:{pr:1.5,shadow:2048,snow:4e3}},Ti="medium";try{Ti=localStorage.getItem("a1q")||"medium"}catch{}function ga(i){Ti=i;let e=aa[i];try{localStorage.setItem("a1q",i)}catch{}bn.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),Zt.castShadow=e.shadow>0,e.shadow&&(Zt.shadow.mapSize.set(e.shadow,e.shadow),Zt.shadow.map&&(Zt.shadow.map.dispose(),Zt.shadow.map=null)),bn.shadowMap.enabled=e.shadow>0,_t.traverse(t=>{t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.needsUpdate=!0)}),Zi&&Bd(e.snow),_h(),document.querySelectorAll("[data-q]").forEach(t=>t.classList.toggle("on",t.dataset.q===i)),dn($e("qLabel"),"q","Graphics")}function _g(){let i=["low","medium","high"];ga(i[(i.indexOf(Ti)+1)%3]),Zs("Graphics: "+Ti)}document.querySelectorAll("[data-q]").forEach(i=>i.addEventListener("click",e=>{e.stopPropagation(),ga(i.dataset.q)}));function xg(){Yt.fps.classList.toggle("hidden")}function _h(){let i=$e("game"),e=i.clientWidth,t=i.clientHeight;bn.setSize(e,t,!1),Qe.aspect=e/t,Qe.updateProjectionMatrix()}addEventListener("resize",_h);function yg(){if(B.reloadT>0)return;if(B.ammo<=0){B.reserve>0?hh():Zs("Out of ammo");return}B.ammo--,B.fireCd=.2,B.raiseT=.7,ne.shots++;let i=B.aimT>.8?0:.03,e=Yd(new oe);e.x+=(Math.random()-.5)*i,e.y+=(Math.random()-.5)*i,e.normalize();let t=Qe.position.clone().addScaledVector(e,Math.max(0,(De.curDist||0)-.3)),n=60,s=null,r=!1;for(let l of Ji){let h=Zd(t,e,l,n);h<n&&(n=h)}let o=(l,h,u)=>{let d=h.clone().sub(l),p=t.clone().sub(l),g=e.dot(e),_=e.dot(d),m=d.dot(d),f=e.dot(p),M=d.dot(p),S=g*m-_*_,y=S>1e-8?(_*M-m*f)/S:0,L=S>1e-8?(g*M-_*f)/S:0;if(L=Rt(L,0,1),y=(_*L-f)/g,y<0)return 1/0;let w=t.clone().addScaledVector(e,y),R=l.clone().addScaledVector(d,L);return w.distanceTo(R)<u?y:1/0};for(let l of Pn){if(l.state==="dead"||!l.group.visible)continue;let h=l.rig.B,u=h.head.getWorldPosition(new oe).add(new oe(0,.09,0)),d=h.neck_01.getWorldPosition(new oe),p=h.pelvis.getWorldPosition(new oe),g=h.foot_l.getWorldPosition(new oe),_=h.foot_r.getWorldPosition(new oe),m=g.add(_).multiplyScalar(.5),f=o(u,u,.15);f<n&&(n=f,s=l,r=!0);let M=o(p,d,.24);M<n&&(n=M,s=l,r=!1);let S=o(m,p,.2);S<n&&(n=S,s=l,r=!1)}let a=t.clone().addScaledVector(e,n);ne.lastShot={best:+n.toFixed(2),hit:!!s,yaw:+De.yaw.toFixed(4),pitch:+De.pitch.toFixed(4),aimT:+B.aimT.toFixed(2)};let c=B.rig.B.hand_r.getWorldPosition(new oe).addScaledVector(e,.3).add(new oe(0,.04,0));Ki.geometry.setFromPoints([c,a]),Ki.visible=!0,Tr=.06,Ri.position.copy(c),Ri.visible=!0,Ri.material.rotation=Math.random()*6,Nr.position.copy(c).addScaledVector(e,.4),Nr.intensity=2.5,wr=.06,s&&(ne.hits++,ug(a),fa=.18,Yt.hit.classList.toggle("head",r),s.hp-=r?2:1,s.flinch=.25,s.hp<=0&&vg(s)),B.ammo===0&&B.reserve>0&&setTimeout(()=>hh(),250)}function hh(){B.reloadT>0||B.ammo===12||B.reserve<=0||(B.reloadT=1.4)}function vg(i){i.state="dead",i.deadT=0,ne.kills++,i.fall=Math.random()<.5?-1:1}var Ld=performance.now(),ia=0,nh=0,Mg=0;function $d(i,e){for(let n of Ji){let s=Rt(i.x,n.minX,n.maxX),r=Rt(i.z,n.minZ,n.maxZ),o=i.x-s,a=i.z-r,c=o*o+a*a;if(c<e*e)if(c>1e-8){let l=Math.sqrt(c);i.x=s+o/l*e,i.z=r+a/l*e}else{let l=[[i.x-n.minX,-1,0],[n.maxX-i.x,1,0],[i.z-n.minZ,0,-1],[n.maxZ-i.z,0,1]].sort((h,u)=>h[0]-u[0]);i.x+=l[0][1]*(l[0][0]+e),i.z+=l[0][2]*(l[0][0]+e)}}for(let n of ph){let s=i.x-n.x,r=i.z-n.z,o=e+n.r,a=s*s+r*r;if(a<o*o&&a>1e-8){let c=Math.sqrt(a);i.x=n.x+s/c*o,i.z=n.z+r/c*o}}let t=Math.hypot(i.x,i.z);t>ra&&(i.x*=ra/t,i.z*=ra/t)}function uh(i,e,t){let n=(e-i+Math.PI)%(2*Math.PI)-Math.PI;return n<-Math.PI&&(n+=2*Math.PI),i+n*t}function Dd(i,e){let t=0,n=0;(Vt.KeyW||Vt.ArrowUp)&&(n-=1),(Vt.KeyS||Vt.ArrowDown)&&(n+=1),(Vt.KeyA||Vt.ArrowLeft)&&(t-=1),(Vt.KeyD||Vt.ArrowRight)&&(t+=1);let s=Vt.ShiftLeft||Vt.ShiftRight,r=ma||Vt.KeyQ||ne.forceAim;if(e&&(t+=e.mx,n+=e.my,s=s||e.run,r=r||e.aim,De.yaw-=e.lx*2.6*i*(r?.55:1),De.pitch-=e.ly*1.8*i*(r?.55:1),e.fireEdge&&(qs=!0),e.reloadEdge&&(Er=!0)),Ie.supported){t+=Ie.mx,n+=Ie.my,s=s||Ie.run,r=r||Ie.aim;let m=Ie.takeLook(),f=r?.0036:.0055;De.yaw-=m.x*f,De.pitch-=m.y*f,Ie.fireHeld&&(qs=!0),Ie.takeReload()&&(Er=!0)}let o=r?.0013:.0022;De.yaw-=la*o,De.pitch-=ha*o,la=ha=0,De.pitch=Rt(De.pitch,-.6,.5);let a=Math.min(1,Math.hypot(t,n)),c=B.reloadT>0,l=a*(r?1.25:s?4.3:1.7);if(B.speed=ei(B.speed,l,1-Math.exp(-i*8)),a>.01){let m=new oe(-Math.sin(De.yaw),0,-Math.cos(De.yaw)),f=new oe(Math.cos(De.yaw),0,-Math.sin(De.yaw)),M=m.multiplyScalar(-n).addScaledVector(f,t).normalize();B.pos.addScaledVector(M,B.speed*i),!r&&B.raiseT<=0&&(B.heading=uh(B.heading,Math.atan2(M.x,M.z),1-Math.exp(-i*10)))}if(B.aimT=Rt(B.aimT+((r||B.raiseT>0)&&!c?i*7:-i*6),0,1),(r||B.raiseT>0)&&(B.heading=uh(B.heading,De.yaw+Math.PI-.035+oa*Rt(B.aimT*1.5,0,1),1-Math.exp(-i*18))),$d(B.pos,.35),B.pos.y=Ur(B.pos.x,B.pos.z),B.fireCd-=i,B.raiseT-=i,qs&&B.fireCd<=0&&(B.aimT<.5&&(B.raiseT=.7),yg()),qs=!1,Er&&hh(),Er=!1,B.reloadT>0&&(B.reloadT-=i,B.reloadT<=0)){let m=12-B.ammo,f=Math.min(m,B.reserve);B.ammo+=f,B.reserve-=f}let h=Rt(B.speed/1.7,0,1),u=Rt((B.speed-1.7)/2.6,0,1),d=ei(1.35,2.3,u);B.ph+=i*B.speed/d*Math.PI*2,B.idleT+=i;let p=B.group;p.position.copy(B.pos),p.rotation.set(0,B.heading,0),p.updateMatrixWorld(!0);let g=B.rig;if(mh(g),p.updateMatrixWorld(!0),Sn({rig:g,group:p},"spine_01",ii,(5+9*u)*Math.PI/180*h),kd(B,B.ph,h,u,!1),Q3(B,B.ph,h,u,B.idleT),B.aimT>.001){let m=eh.map(M=>g.B[M]?g.B[M].quaternion.clone():null);for(let M of eh)g.B[M]&&g.B[M].quaternion.copy(g.rest[M]);p.updateMatrixWorld(!0),eg(B,De.pitch);let f=B.aimT*B.aimT*(3-2*B.aimT);eh.forEach((M,S)=>{if(m[S]){let y=g.B[M].quaternion.clone();g.B[M].quaternion.copy(m[S]).slerp(y,f)}})}Id(B,"r",B.aimT>.3?.9:.45,.4),Id(B,"l",B.aimT>.3?.8:.45,.4),c&&Sn(B,"hand_l",ii,Math.sin(B.reloadT*9)*.3),p.updateMatrixWorld(!0);let _=Hd(B);B.groundOff=ei(B.groundOff,_,1-Math.exp(-i*20)),p.position.y=B.pos.y+B.groundOff,ca&&(ca.visible=B.aimT>.35),Ir&&(Ir.visible=B.aimT<=.35)}function Nd(i){for(let e of Pn){let t=e.group;if(e.state==="dead"){e.deadT+=i;let c=Rt(e.deadT/.6,0,1);if(t.rotation.x=-e.fall*(Math.PI/2)*(c*c)*.97,t.position.y=e.pos.y+.1*c,e.deadT>4){let l=Rt((e.deadT-4)/1.5,0,1);t.position.y=e.pos.y-l*.5}e.deadT>5.5&&(t.visible=!1,e.deadT>8&&(Pn.filter(h=>h!==e&&h.state!=="dead"&&!h.waiting).length<ag()?cg(e):(e.waiting=!0,e.deadT=6))),t.updateMatrixWorld(!0);continue}let n=B.pos.x-e.pos.x,s=B.pos.z-e.pos.z,r=Math.hypot(n,s),o=0;if(ne.state==="play"&&B.alive&&r>1.05&&e.flinch<=0){let c=e.speed*(r<12?1.25:1);e.pos.x+=n/r*c*i,e.pos.z+=s/r*c*i,o=1,e.heading=uh(e.heading,Math.atan2(n,s),1-Math.exp(-i*3))}for(let c of Pn){if(c===e||c.state==="dead"||c.waiting)continue;let l=e.pos.x-c.pos.x,h=e.pos.z-c.pos.z,u=l*l+h*h;if(u<.64&&u>1e-6){let d=Math.sqrt(u),p=(.8-d)*.5;e.pos.x+=l/d*p,e.pos.z+=h/d*p}}$d(e.pos,.3),e.pos.y=Ur(e.pos.x,e.pos.z),B.alive&&r<1.25&&ne.state==="play"?(e.attackT+=i,e.attackT>1.2&&(e.attackT=0,B.hp=Math.max(0,B.hp-12),lh=.35,B.hp<=0&&gg())):e.attackT=Math.min(e.attackT,.6),e.flinch-=i,e.ph+=i*e.speed*3.2*(o?1:.3),t.position.copy(e.pos),t.rotation.set(e.flinch>0?-.18:0,e.heading,0),t.updateMatrixWorld(!0);let a=e;mh(e.rig),t.updateMatrixWorld(!0),Sn(a,"spine_02",ii,14*Math.PI/180),Sn(a,"spine_01",oh,Math.sin(e.ph)*.08),kd(a,e.ph,1,0,!0);for(let[c,l]of[["l",1],["r",-1]]){let u=((e.reach+(c==="l"?1:0))%2?.6:.15)+Math.sin(e.ph*.5+l)*.1+(r<3?.4:0);In(a,"upperarm_"+c,Qn(l*.25,-u,-1)),In(a,"lowerarm_"+c,Qn(l*.05,-.5-u,-.6))}Sn(a,"neck_01",oh,.2*Math.sin(e.seed+e.ph*.3)),Sn(a,"head",ii,.15),t.updateMatrixWorld(!0),t.position.y=e.pos.y+Hd(e),t.updateMatrixWorld(!0)}}function Sg(i){let e=ne.state!=="play"&&ne.state!=="paused";if(Ie.setVisible(ne.state==="play"),ua.hh!==e){ua.hh=e;for(let n of["hpP","ammoP","killsP","elevP","reticle","reloadMsg"])$e(n).classList.toggle("hidden",e)}Yt.hpFill.style.width=B.hp+"%",dn(Yt.hpNum,"hp",String(Math.ceil(B.hp))),dn(Yt.ammo,"am",String(B.ammo)),dn(Yt.reserve,"rs","/ "+B.reserve),dn(Yt.kills,"k","Zombies down: "+ne.kills);let t=Math.round((un.base+un.HREF+B.pos.y)*3.28084);dn(Yt.elev,"e","AREA 1  |  Elev "+t+" ft"),Yt.reticle.classList.toggle("aim",B.aimT>.6),Yt.reload.style.opacity=B.reloadT>0?1:B.ammo===0?.9:0,dn(Yt.reload,"rl",B.reloadT>0?"Reloading":B.reserve+B.ammo===0?"Out of ammo":"Press R to reload"),fa-=i,Yt.hit.style.opacity=fa>0?1:0,lh-=i,Yt.dmg.style.opacity=Math.max(0,lh*2.2)+(B.hp<30?.25:0)}function jd(i){requestAnimationFrame(jd);let e=(i-Ld)/1e3,t=Math.min(.05,e);Ld=i,ia+=e,nh++,ne.frames++;let n=performance.now();if(ia>=1&&(ne.fps=Math.round(nh/ia*10)/10,nh=0,ia=0,dn(Yt.fps,"fps",ne.fps+" fps")),!ne.ready)return;let s=lg();s&&s.startEdge&&ne.state!=="play"&&Fr(),ne.state==="play"?(Mg+=t,ne.time+=t,Dd(t,s),Nd(t)):(ne.state==="start"&&(De.yaw+=t*.05),Dd(t,null),Nd(t)),gh(t),Z3(t,i/1e3),Sg(t),ne.fxHold&&(Tr=.08,wr=.08,fa=.08,Ki.visible=!0,Ri.visible=!0,Nr.intensity=2.5),Tr>0&&(Tr-=t,Tr<=0&&(Ki.visible=!1)),wr>0&&(wr-=t,wr<=0&&(Ri.visible=!1,Nr.intensity=0));for(let o of da)o.s.visible&&(o.t+=t,o.s.position.addScaledVector(o.v,t),o.v.y-=t*3,o.s.scale.setScalar(.12+o.t*.5),o.s.material.opacity=Math.max(0,1-o.t*2.5),o.t>.4&&(o.s.visible=!1));Zt.position.copy(B.pos).addScaledVector(F3,60),Zt.target.position.copy(B.pos),Zt.target.updateMatrixWorld();let r=performance.now();ne.updMs=ei(ne.updMs||0,r-n,.1),bn.render(_t,Qe),ne.calls=bn.info.render.calls,ne.tris=bn.info.render.triangles,ne.player={x:+B.pos.x.toFixed(2),z:+B.pos.z.toFixed(2),hp:B.hp,ammo:B.ammo,reserve:B.reserve,aimT:+B.aimT.toFixed(2)}}ne.lookAtZombie=(i=0)=>{let e=Pn.filter(s=>s.state!=="dead"&&s.group.visible);e.sort((s,r)=>s.pos.distanceTo(B.pos)-r.pos.distanceTo(B.pos));let t=ne._target&&ne._target.state!=="dead"?ne._target:e[i];if(!t)return!1;let n=t.rig.B.spine_03.getWorldPosition(new oe);for(let s=0;s<6;s++){gh(0);let r=n.clone().sub(Qe.position);De.yaw=Math.atan2(-r.x,-r.z),De.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}return!0};ne.placeZombieAhead=(i=9,e=0)=>{let n=Pn.filter(c=>c.state!=="dead")[0],s=new oe(-Math.sin(De.yaw),0,-Math.cos(De.yaw)),r=new oe(Math.cos(De.yaw),0,-Math.sin(De.yaw)),o=B.pos.x+s.x*i+r.x*e,a=B.pos.z+s.z*i+r.z*e;return Dr(n,o,a),n.speed=.3,ne._target=n,!0};ne._player=B;ne.setHP=i=>{B.hp=i};ne._V3=oe;ne.proj=()=>{let i={},e=ti.clientWidth;for(let t of["pelvis","head","spine_03","hand_r","hand_l","upperarm_r","upperarm_l"]){let n=B.rig.B[t];if(!n)continue;let s=n.getWorldPosition(new oe).project(Qe);i[t]=[+((s.x+1)/2*100).toFixed(1),+((1-s.y)/2*100).toFixed(1)]}return i.aimT=+B.aimT.toFixed(2),i.heading=+B.heading.toFixed(3),i.yaw=+De.yaw.toFixed(3),i};ne.camYP=()=>[+De.yaw.toFixed(4),+De.pitch.toFixed(4)];ne.fire=()=>{qs=!0};ne.zombieStates=()=>Pn.map(i=>({state:i.state,hp:i.hp,d:+i.pos.distanceTo(B.pos).toFixed(1)}));ne.setQuality=ga;ne.bodyBox=()=>{B.group.updateMatrixWorld(!0),Qe.updateMatrixWorld(!0);let i=1e9,e=-1e9,t=1e9,n=-1e9,s=new oe;return B.group.traverse(r=>{if(!r.isMesh&&!r.isSkinnedMesh)return;let o=r.geometry.attributes.position,a=Math.max(1,Math.floor(o.count/3e3));for(let c=0;c<o.count;c+=a){r.isSkinnedMesh?r.getVertexPosition(c,s):s.fromBufferAttribute(o,c),s.applyMatrix4(r.matrixWorld).project(Qe);let l=(s.x+1)/2*100,h=(1-s.y)/2*100;i=Math.min(i,l),e=Math.max(e,l),t=Math.min(t,h),n=Math.max(n,h)}}),{x0:+i.toFixed(1),x1:+e.toFixed(1),top:+t.toFixed(1),bot:+n.toFixed(1)}};ne.bodyBoxX=()=>{B.group.updateMatrixWorld(!0),Qe.updateMatrixWorld(!0);let i=[],e=[],t=new oe;B.group.traverse(s=>{if(!s.isMesh&&!s.isSkinnedMesh)return;let r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)s.isSkinnedMesh?s.getVertexPosition(o,t):t.fromBufferAttribute(r,o),t.applyMatrix4(s.matrixWorld).project(Qe),i.push((t.x+1)/2*100),e.push((1-t.y)/2*100)}),i.sort((s,r)=>s-r),e.sort((s,r)=>s-r);let n=(s,r)=>+s[Math.min(s.length-1,Math.floor(r*s.length))].toFixed(1);return{n:i.length,min:n(i,0),p01:n(i,.001),p1:n(i,.01),p99:n(i,.99),p999:n(i,.999),max:+i[i.length-1].toFixed(1),ymin:n(e,0),ymax:+e[e.length-1].toFixed(1)}};ne.meshX=()=>{B.group.updateMatrixWorld(!0);let i=[],e=new oe;return B.group.traverse(t=>{if(!t.isMesh&&!t.isSkinnedMesh)return;let n=t.geometry.attributes.position,s=1e9,r=-1e9;for(let o=0;o<n.count;o++){t.isSkinnedMesh?t.getVertexPosition(o,e):e.fromBufferAttribute(n,o),e.applyMatrix4(t.matrixWorld).project(Qe);let a=(e.x+1)/2*100;s=Math.min(s,a),r=Math.max(r,a)}i.push([t.name||t.parent.name,n.count,+s.toFixed(1),+r.toFixed(1)])}),i};ne.horizon=()=>{let i=Qe;return+((1-new oe(-Math.sin(De.yaw),0,-Math.cos(De.yaw)).multiplyScalar(5e3).add(Qe.position).project(Qe).y)/2*100).toFixed(1)};ne.pause=()=>{ne.state==="play"&&Jd()};ne.touchState=()=>({supported:Ie.supported,mx:Ie.mx,my:Ie.my,run:Ie.run,aim:Ie.aim,fire:Ie.fireHeld});(async function(){try{_h(),dn($e("loadMsg"),"lm","Building the street"),Y3(),ch=sg(),dn($e("loadMsg"),"lm","Loading the survivor"),await Wd(await ng()),await ig();for(let e=0;e<8;e++)rg(e);Bd(aa[Ti]?aa[Ti].snow:2500),ga(aa[Ti]?Ti:"medium"),dn($e("loadMsg"),"lm","Preparing shaders"),gh(0);try{bn.compile(_t,Qe)}catch{}Kd(),De.yaw=.35,De.pitch=-.12,ne.ready=!0,ne.state="start",$e("loading").classList.add("hidden"),$e("startPanel").classList.remove("hidden")}catch(e){console.error(e),ne.errors.push(String(e&&e.message||e)),dn($e("loadMsg"),"lm","Could not load: "+(e&&e.message))}})();requestAnimationFrame(jd);})();
