(()=>{var ac="170";var pd=0,Xc=1,md=2;var su=1,oc=2,Hn=3,An=0,Bt=1,$n=2,di=0,ds=1,Yc=2,Zc=3,Jc=4,gd=5,Ri=100,vd=101,xd=102,yd=103,_d=104,bd=200,Md=201,Sd=202,Ed=203,No=204,zo=205,wd=206,Td=207,Ad=208,Rd=209,Cd=210,Ld=211,Pd=212,Id=213,Dd=214,ko=0,Fo=1,Oo=2,gs=3,Bo=4,Vo=5,Ho=6,Go=7,ru=0,Ud=1,Nd=2,fi=0,zd=1,kd=2,Fd=3,lc=4,Od=5,Bd=6,Vd=7;var au=300,vs=301,xs=302,$o=303,qo=304,Ra=306,Wo=1e3,Pi=1001,Xo=1002,xn=1003,Hd=1004;var Sr=1005;var Tn=1006,to=1007;var Ii=1008;var Yn=1009,ou=1010,lu=1011,Qs=1012,cc=1013,Di=1014,qn=1015,ur=1016,hc=1017,uc=1018,ys=1020,cu=35902,hu=1021,uu=1022,vn=1023,du=1024,fu=1025,fs=1026,_s=1027,pu=1028,dc=1029,mu=1030,fc=1031;var pc=1033,Yr=33776,Zr=33777,Jr=33778,jr=33779,Yo=35840,Zo=35841,Jo=35842,jo=35843,Ko=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,Kr=36492,ml=36494,gl=36495,gu=36283,vl=36284,xl=36285,yl=36286;var Qr=2300,_l=2301,no=2302,jc=2400,Kc=2401,Qc=2402;var Gd=3200,$d=3201;var vu=0,qd=1,ui="",Jt="srgb",As="srgb-linear",Ca="linear",ct="srgb";var Zi=7680;var eh=519,Wd=512,Xd=513,Yd=514,xu=515,Zd=516,Jd=517,jd=518,Kd=519,th=35044;var nh="300 es",Wn=2e3,ea=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,Xs=Math.PI/180,er=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Ut(s,e,t){return Math.max(e,Math.min(t,s))}function mc(s,e){return(s%e+e)%e}function Qd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ef(s,e,t){return s!==e?(t-s)/(e-s):0}function Ys(s,e,t){return(1-t)*s+t*e}function tf(s,e,t,n){return Ys(s,e,1-Math.exp(-t*n))}function nf(s,e=1){return e-Math.abs(mc(s,e*2)-e)}function sf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function rf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function af(s,e){return s+Math.floor(Math.random()*(e-s+1))}function of(s,e){return s+Math.random()*(e-s)}function lf(s){return s*(.5-Math.random())}function cf(s){s!==void 0&&(ih=s);let e=ih+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hf(s){return s*Xs}function uf(s){return s*er}function df(s){return(s&s-1)===0&&s!==0}function ff(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mf(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yu={DEG2RAD:Xs,RAD2DEG:er,generateUUID:Fi,clamp:Ut,euclideanModulo:mc,mapLinear:Qd,inverseLerp:ef,lerp:Ys,damp:tf,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:af,randFloat:of,randFloatSpread:lf,seededRandom:cf,degToRad:hf,radToDeg:uf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:Gt,denormalize:cs},se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],b=i[4],x=i[7],D=i[2],T=i[5],R=i[8];return r[0]=a*v+o*_+l*D,r[3]=a*m+o*b+l*T,r[6]=a*p+o*x+l*R,r[1]=c*v+h*_+u*D,r[4]=c*m+h*b+u*T,r[7]=c*p+h*x+u*R,r[2]=d*v+f*_+g*D,r[5]=d*m+f*b+g*T,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(io.makeScale(e,t)),this}rotate(e){return this.premultiply(io.makeRotation(-e)),this}translate(e,t){return this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},io=new Xe;function _u(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gf(){let s=ta("canvas");return s.style.display="block",s}var sh={};function qs(s){s in sh||(sh[s]=!0,console.warn(s))}function vf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xf(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yf(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rh=[.64,.33,.3,.6,.15,.06],ah=[.2126,.7152,.0722],oh=[.3127,.329],lh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[As]:{primaries:rh,whitePoint:oh,transfer:Ca,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:rh,whitePoint:oh,transfer:ct,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Ji,bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=ta("canvas")),Ji.width=e.width,Ji.height=e.height;let n=Ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_f=0,na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(so(i[a].image)):r.push(so(i[a]))}else r=so(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function so(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,sn=class s extends pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pi,i=Pi,r=Tn,a=Ii,o=vn,l=Yn,c=s.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Fi(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wo:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wo:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=au;sn.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(f+1)/2,D=(p+1)/2,T=(h+d)/4,R=(u+v)/4,P=(g+m)/4;return b>x&&b>D?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=R/n):x>D?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=P/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=R/r,i=P/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let D=Math.sqrt(b),T=Math.atan2(D,p*_);m=Math.sin(m*T)/D,o=Math.sin(o*T)/D}let x=o*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new L,hh=new yn,Jn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),wr.subVectors(this.max,Bs),ji.subVectors(e.a,Bs),Ki.subVectors(e.b,Bs),Qi.subVectors(e.c,Bs),ri.subVectors(Ki,ji),ai.subVectors(Qi,Ki),bi.subVectors(ji,Qi);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-bi.z,bi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!ao(t,ji,Ki,Qi,wr)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,ji,Ki,Qi,wr))?!1:(Tr.crossVectors(ri,ai),t=[Tr.x,Tr.y,Tr.z],ao(t,ji,Ki,Qi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,Er=new Jn,ji=new L,Ki=new L,Qi=new L,ri=new L,ai=new L,bi=new L,Bs=new L,wr=new L,Tr=new L,Mi=new L;function ao(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Mi.fromArray(s,r);let o=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mf=new Jn,Vs=new L,oo=new L,tr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(oo)),this.expandByPoint(Vs.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new L,lo=new L,Ar=new L,oi=new L,co=new L,Rr=new L,ho=new L,sa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lo.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(lo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=oi.dot(this.direction),l=-oi.dot(Ar),c=oi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lo).addScaledVector(Ar,d),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,r){co.subVectors(t,e),Rr.subVectors(n,e),ho.crossVectors(co,Rr);let a=this.direction.dot(ho),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);let l=o*this.direction.dot(Rr.crossVectors(oi,Rr));if(l<0)return null;let c=o*this.direction.dot(co.cross(oi));if(c<0||l+c>a)return null;let h=-o*oi.dot(ho);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sf,e,Ef)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),li.crossVectors(n,tn),li.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),li.crossVectors(n,tn)),li.normalize(),Cr.crossVectors(tn,li),i[0]=li.x,i[4]=Cr.x,i[8]=tn.x,i[1]=li.y,i[5]=Cr.y,i[9]=tn.y,i[2]=li.z,i[6]=Cr.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],b=n[7],x=n[11],D=n[15],T=i[0],R=i[4],P=i[8],S=i[12],y=i[1],C=i[5],I=i[9],U=i[13],F=i[2],G=i[6],O=i[10],j=i[14],V=i[3],ae=i[7],Y=i[11],_e=i[15];return r[0]=a*T+o*y+l*F+c*V,r[4]=a*R+o*C+l*G+c*ae,r[8]=a*P+o*I+l*O+c*Y,r[12]=a*S+o*U+l*j+c*_e,r[1]=h*T+u*y+d*F+f*V,r[5]=h*R+u*C+d*G+f*ae,r[9]=h*P+u*I+d*O+f*Y,r[13]=h*S+u*U+d*j+f*_e,r[2]=g*T+v*y+m*F+p*V,r[6]=g*R+v*C+m*G+p*ae,r[10]=g*P+v*I+m*O+p*Y,r[14]=g*S+v*U+m*j+p*_e,r[3]=_*T+b*y+x*F+D*V,r[7]=_*R+b*C+x*G+D*ae,r[11]=_*P+b*I+x*O+D*Y,r[15]=_*S+b*U+x*j+D*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,b=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,D=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=t*_+n*b+i*x+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=_*R,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*R,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*R,e[4]=b*R,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=D*R,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,b=l*h,x=l*u,D=n.x,T=n.y,R=n.z;return i[0]=(1-(v+p))*D,i[1]=(f+x)*D,i[2]=(g-b)*D,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(d+p))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+b)*R,i[9]=(m-_)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=es.set(i[0],i[1],i[2]).length(),a=es.set(i[4],i[5],i[6]).length(),o=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);let c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Wn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===Wn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ea)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,g,v;if(o===Wn)g=(a+r)*u,v=-2*u;else if(o===ea)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new L,mn=new yt,Sf=new L(0,0,0),Ef=new L(1,1,1),li=new L,Cr=new L,tn=new L,uh=new yt,dh=new yn,Rn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wf=0,fh=new L,ts=new yn,On=new yt,Lr=new L,Hs=new L,Tf=new L,Af=new yn,ph=new L(1,0,0),mh=new L(0,1,0),gh=new L(0,0,1),vh={type:"added"},Rf={type:"removed"},ns={type:"childadded",child:null},uo={type:"childremoved",child:null},qt=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Rn,n=new yn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Xe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Hs,Lr,this.up):On.lookAt(Lr,Hs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(On),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new L(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new L,Bn=new L,fo=new L,Vn=new L,is=new L,ss=new L,xh=new L,po=new L,mo=new L,go=new L,vo=new ht,xo=new ht,yo=new ht,Ci=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gn.subVectors(i,t),Bn.subVectors(n,t),fo.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Bn),l=gn.dot(fo),c=Bn.dot(Bn),h=Bn.dot(fo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return vo.setScalar(0),xo.setScalar(0),yo.setScalar(0),vo.fromBufferAttribute(e,t),xo.fromBufferAttribute(e,n),yo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Bn.subVectors(e,t),gn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;is.subVectors(i,n),ss.subVectors(r,n),po.subVectors(e,n);let l=is.dot(po),c=ss.dot(po);if(l<=0&&c<=0)return t.copy(n);mo.subVectors(e,i);let h=is.dot(mo),u=ss.dot(mo);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(is,a);go.subVectors(e,r);let f=is.dot(go),g=ss.dot(go);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ss,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xh.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(xh,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function _o(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=mc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_o(a,r,e+1/3),this.g=_o(a,r,e),this.b=_o(a,r,e-1/3)}return it.toWorkingColorSpace(this,i),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return it.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ut(Ot.r*255,0,255))*65536+Math.round(Ut(Ot.g*255,0,255))*256+Math.round(Ut(Ot.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Jt){it.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Pr);let n=Ys(ci.h,Pr.h,t),i=Ys(ci.s,Pr.s,t),r=Ys(ci.l,Pr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new $e;$e.NAMES=bu;var Cf=0,Ui=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Fi(),this.name="",this.blending=ds,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=zo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new L,Ir=new se,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var ra=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lf=0,on=new yt,bo=new qt,rs=new L,nn=new Jn,Gs=new Jn,Dt=new L,Wt=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?aa:ra)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(nn.min,Gs.min),nn.expandByPoint(Dt),Dt.addVectors(nn.max,Gs.max),nn.expandByPoint(Dt)):(nn.expandByPoint(Gs.min),nn.expandByPoint(Gs.max))}nn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),Dt.add(rs)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new se,f=new se,g=new se,v=new L,m=new L;function p(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[S].add(v),o[y].add(v),l[P].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,S=_.length;P<S;++P){let y=_[P],C=y.start,I=y.count;for(let U=C,F=C+I;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new L,x=new L,D=new L,T=new L;function R(P){D.fromBufferAttribute(i,P),T.copy(D);let S=o[P];b.copy(S),b.sub(D.multiplyScalar(D.dot(S))).normalize(),x.crossVectors(T,S);let C=x.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,C)}for(let P=0,S=_.length;P<S;++P){let y=_[P],C=y.start,I=y.count;for(let U=C,F=C+I;U<F;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new yt,Si=new sa,Dr=new tr,_h=new L,Ur=new L,Nr=new L,zr=new L,Mo=new L,kr=new L,bh=new L,Fr=new L,Be=class extends qt{constructor(e=new Wt,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,e),a?kr.addScaledVector(Mo,h):kr.addScaledVector(Mo.sub(t),h))}t.add(kr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Dr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Dr,_h)===null||Si.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(yh.copy(r).invert(),Si.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,D=b;x<D;x+=3){let T=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);i=Or(this,p,e,n,c,h,u,T,R,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);i=Or(this,a,e,n,c,h,u,_,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,D=b;x<D;x+=3){let T=x,R=x+1,P=x+2;i=Or(this,p,e,n,c,h,u,T,R,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,b=m+1,x=m+2;i=Or(this,a,e,n,c,h,u,_,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Pf(s,e,t,n,i,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===An,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Fr);return c<t.near||c>t.far?null:{distance:c,point:Fr.clone(),object:s}}function Or(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ur),s.getVertexPosition(l,Nr),s.getVertexPosition(c,zr);let h=Pf(s,e,t,n,Ur,Nr,zr,bh);if(h){let u=new L;Ci.getBarycoord(bh,Ur,Nr,zr,u),i&&(h.uv=Ci.getInterpolatedAttribute(i,o,l,c,u,new se)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,u,new se)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ci.getNormal(Ur,Nr,zr,d.normal),h.face=d,h.barycoord=u}return h}var rn=class s extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(v,m,p,_,b,x,D,T,R,P,S){let y=x/R,C=D/P,I=x/2,U=D/2,F=T/2,G=R+1,O=P+1,j=0,V=0,ae=new L;for(let Y=0;Y<O;Y++){let _e=Y*C-U;for(let Se=0;Se<G;Se++){let Oe=Se*y-I;ae[v]=Oe*_,ae[m]=_e*b,ae[p]=F,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[p]=T>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Se/R),u.push(1-Y/P),j+=1}}for(let Y=0;Y<P;Y++)for(let _e=0;_e<R;_e++){let Se=d+_e+G*Y,Oe=d+_e+G*(Y+1),q=d+(_e+1)+G*(Y+1),ie=d+(_e+1)+G*Y;l.push(Se,Oe,ie),l.push(Oe,q,ie),V+=6}o.addGroup(f,V,S),f+=V,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=bs(s[t]);for(let i in n)e[i]=n[i]}return e}function If(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Mu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Df={clone:bs,merge:$t},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},oa=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new L,Mh=new se,Sh=new se,Nt=class extends oa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,Sh),t.subVectors(Sh,Mh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,El=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(as,os,e,t);i.layers=this.layers,this.add(i);let r=new Nt(as,os,e,t);r.layers=this.layers,this.add(r);let a=new Nt(as,os,e,t);a.layers=this.layers,this.add(a);let o=new Nt(as,os,e,t);o.layers=this.layers,this.add(o);let l=new Nt(as,os,e,t);l.layers=this.layers,this.add(l);let c=new Nt(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},la=class extends sn{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vs,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:di});r.uniforms.tEquirect.value=t;let a=new Be(i,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tn),new El(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},So=new L,zf=new L,kf=new Xe,Gn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=So.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(So),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kf.getNormalMatrix(e),i=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new tr,Br=new L,ir=class{constructor(e=new Gn,t=new Gn,n=new Gn,i=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],b=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+h,m+g,x+_).normalize(),n[3].setComponents(l-a,d-h,m-g,x-_).normalize(),n[4].setComponents(l-o,d-u,m-v,x-b).normalize(),t===Wn)n[5].setComponents(l+o,d+u,m+v,x+b).normalize();else if(t===ea)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Br.x=i.normal.x>0?e.max.x:e.min.x,Br.y=i.normal.y>0?e.max.y:e.min.y,Br.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Su(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ff(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ln=class s extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let b=0;b<c;b++){let x=b*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,x=_+c*(p+1),D=_+1+c*(p+1),T=_+1+c*p;f.push(b,x,T),f.push(x,D,T)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,og=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:$f,aomap_fragment:qf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:jf,iridescence_fragment:Kf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:ep,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:yp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:bp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:Ep,fog_pars_fragment:wp,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Lp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:Bp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:$p,map_fragment:qp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:jp,morphcolor_vertex:Kp,morphnormal_vertex:Qp,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:bm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:Em,skinning_pars_vertex:wm,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Dm,uv_pars_fragment:Um,uv_pars_vertex:Nm,uv_vertex:zm,worldpos_vertex:km,background_vert:Fm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Gm,depth_vert:$m,depth_frag:qm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:Ym,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:jm,meshbasic_vert:Km,meshbasic_frag:Qm,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:ag,meshphong_frag:og,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:vg},fe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},wn={basic:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:$t([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:$t([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:$t([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:$t([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:$t([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:$t([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:$t([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:$t([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:$t([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:$t([fe.lights,fe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};wn.physical={uniforms:$t([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Vr={r:0,b:0,g:0},wi=new Rn,xg=new yt;function yg(s,e,t,n,i,r,a){let o=new $e(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function v(_){let b=!1,x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),b=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,b){let x=g(b);x&&(x.isCubeTexture||x.mapping===Ra)?(h===void 0&&(h=new Be(new rn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:bs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(b.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(wi)),h.material.toneMapped=it.getTransfer(x.colorSpace)!==ct,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new Ln(2,2),new Cn({name:"BackgroundMaterial",uniforms:bs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=it.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(Vr,Mu(s)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function _g(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(y,C,I,U,F){let G=!1,O=u(U,I,C);r!==O&&(r=O,c(r.object)),G=f(y,U,I,F),G&&g(y,U,I,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(y,C,I,U),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,C,I){let U=I.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let G=F[C.id];G===void 0&&(G={},F[C.id]=G);let O=G[U];return O===void 0&&(O=d(l()),G[U]=O),O}function d(y){let C=[],I=[],U=[];for(let F=0;F<t;F++)C[F]=0,I[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,C,I,U){let F=r.attributes,G=C.attributes,O=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let Y=F[V],_e=G[V];if(_e===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),Y===void 0||Y.attribute!==_e||_e&&Y.data!==_e.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(y,C,I,U){let F={},G=C.attributes,O=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let Y=G[V];Y===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));let _e={};_e.attribute=Y,Y&&Y.data&&(_e.data=Y.data),F[V]=_e,O++}r.attributes=F,r.attributesNum=O,r.index=U}function v(){let y=r.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let I=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;I[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),F[y]!==C&&(s.vertexAttribDivisor(y,C),F[y]=C)}function _(){let y=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==y[I]&&(s.disableVertexAttribArray(I),C[I]=0)}function b(y,C,I,U,F,G,O){O===!0?s.vertexAttribIPointer(y,C,I,F,G):s.vertexAttribPointer(y,C,I,U,F,G)}function x(y,C,I,U){v();let F=U.attributes,G=I.getAttributes(),O=C.defaultAttributeValues;for(let j in G){let V=G[j];if(V.location>=0){let ae=F[j];if(ae===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){let Y=ae.normalized,_e=ae.itemSize,Se=e.get(ae);if(Se===void 0)continue;let Oe=Se.buffer,q=Se.type,ie=Se.bytesPerElement,we=q===s.INT||q===s.UNSIGNED_INT||ae.gpuType===cc;if(ae.isInterleavedBufferAttribute){let he=ae.data,De=he.stride,ze=ae.offset;if(he.isInstancedInterleavedBuffer){for(let Ne=0;Ne<V.locationSize;Ne++)p(V.location+Ne,he.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)m(V.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let Ne=0;Ne<V.locationSize;Ne++)b(V.location+Ne,_e/V.locationSize,q,Y,De*ie,(ze+_e/V.locationSize*Ne)*ie,we)}else{if(ae.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)p(V.location+he,ae.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let he=0;he<V.locationSize;he++)m(V.location+he);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let he=0;he<V.locationSize;he++)b(V.location+he,_e/V.locationSize,q,Y,_e*ie,_e/V.locationSize*he*ie,we)}}else if(O!==void 0){let Y=O[j];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(V.location,Y);break;case 3:s.vertexAttrib3fv(V.location,Y);break;case 4:s.vertexAttrib4fv(V.location,Y);break;default:s.vertexAttrib1fv(V.location,Y)}}}}_()}function D(){P();for(let y in n){let C=n[y];for(let I in C){let U=C[I];for(let F in U)h(U[F].object),delete U[F];delete C[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let I in C){let U=C[I];for(let F in U)h(U[F].object),delete U[F];delete C[I]}delete n[y.id]}function R(y){for(let C in n){let I=n[C];if(I[y.id]===void 0)continue;let U=I[y.id];for(let F in U)h(U[F].object),delete U[F];delete I[y.id]}}function P(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function bg(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==vn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qn&&!P)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function Sg(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Gn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,b=_*4,x=p.clippingState||null;l.value=x,x=h(g,d,b,f);for(let D=0;D!==b;++D)x[D]=t[D];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Eg(s){let e=new WeakMap;function t(a,o){return o===$o?a.mapping=vs:o===qo&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$o||o===qo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ca=class extends oa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hs=4,Eh=[.125,.215,.35,.446,.526,.582],Li=20,Eo=new ca,wh=new $e,wo=null,To=0,Ao=0,Ro=!1,Ai=(1+Math.sqrt(5))/2,ls=1/Ai,Th=[new L(-Ai,ls,0),new L(Ai,ls,0),new L(-ls,0,Ai),new L(ls,0,Ai),new L(0,Ai,-ls),new L(0,Ai,ls),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,To,Ao),this._renderer.xr.enabled=Ro,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ur,format:vn,colorSpace:As,depthBuffer:!1},i=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(r)),this._blurMaterial=Tg(r,e,t)}return i}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,i){let o=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wh),h.toneMapping=fi,h.autoClear=!1;let f=new mi({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Be(new rn,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(wh),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;Hr(i,_*b,p>2?b:0,b,b),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===vs||e.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Hr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Th[(i-r-1)%Th.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let p=[],_=0;for(let R=0;R<Li;++R){let P=R/v,S=Math.exp(-P*P/2);p.push(S),R===0?_+=S:R<m&&(_+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let x=this._sizeLods[i],D=3*x*(i>b-hs?i-b+hs:0),T=4*(this._cubeSize-x);Hr(t,D,T,3*x,2*x),l.setRenderTarget(t),l.render(u,Eo)}};function wg(s){let e=[],t=[],n=[],i=s,r=s-hs+1+Eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-hs?l=Eh[a-s+hs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),b=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,P=T>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(S,v*g*T),b.set(d,m*g*T);let y=[T,T,T,T,T,T];x.set(y,p*g*T)}let D=new Wt;D.setAttribute("position",new jt(_,v)),D.setAttribute("uv",new jt(b,m)),D.setAttribute("faceIndex",new jt(x,p)),e.push(D),i>hs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(s,e,t){let n=new Zn(s,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Tg(s,e,t){let n=new Float32Array(Li),i=new L(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Rh(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ch(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function Ag(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===$o||l===qo,h=l===vs||l===xs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ms(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ms(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Rg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cg(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let b=0,x=_.length;b<x;b+=3){let D=_[b+0],T=_[b+1],R=_[b+2];d.push(D,T,T,R,R,D)}}else if(g!==void 0){let _=g.array;v=g.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let D=b+0,T=b+1,R=b+2;d.push(D,T,T,R,R,D)}}else return;let m=new(_u(d)?aa:ra)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Lg(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ig(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*D*4*u),R=new ia(T,x,D,u);R.type=qn,R.needsUpdate=!0;let P=b*4;for(let y=0;y<u;y++){let C=m[y],I=p[y],U=_[y],F=x*D*4*y;for(let G=0;G<C.count;G++){let O=G*P;f===!0&&(i.fromBufferAttribute(C,G),T[F+O+0]=i.x,T[F+O+1]=i.y,T[F+O+2]=i.z,T[F+O+3]=0),g===!0&&(i.fromBufferAttribute(I,G),T[F+O+4]=i.x,T[F+O+5]=i.y,T[F+O+6]=i.z,T[F+O+7]=0),v===!0&&(i.fromBufferAttribute(U,G),T[F+O+8]=i.x,T[F+O+9]=i.y,T[F+O+10]=i.z,T[F+O+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new se(x,D)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Dg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ha=class extends sn{constructor(e,t,n,i,r,a,o,l,c,h=fs){if(h!==fs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Di),n===void 0&&h===_s&&(n=ys),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eu=new sn,Lh=new ha(1,1),wu=new ia,Tu=new Sl,Au=new la,Ph=[],Ih=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function Rs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ph[i];if(r===void 0&&(r=new Float32Array(i),Ph[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function La(s,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ug(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ng(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function Fg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Nh.set(n),s.uniformMatrix2fv(this.addr,!1,Nh),Lt(t,n)}}function Og(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Uh.set(n),s.uniformMatrix3fv(this.addr,!1,Uh),Lt(t,n)}}function Bg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Dh.set(n),s.uniformMatrix4fv(this.addr,!1,Dh),Lt(t,n)}}function Vg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function Gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function $g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function qg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function Xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function Zg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lh.compareFunction=xu,r=Lh):r=Eu,t.setTexture2D(e||r,i)}function Jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tu,i)}function jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Au,i)}function Kg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wu,i)}function Qg(s){switch(s){case 5126:return Ug;case 35664:return Ng;case 35665:return zg;case 35666:return kg;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return $g;case 5125:return qg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function e0(s,e){s.uniform1fv(this.addr,e)}function t0(s,e){let t=Rs(e,this.size,2);s.uniform2fv(this.addr,t)}function n0(s,e){let t=Rs(e,this.size,3);s.uniform3fv(this.addr,t)}function i0(s,e){let t=Rs(e,this.size,4);s.uniform4fv(this.addr,t)}function s0(s,e){let t=Rs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function r0(s,e){let t=Rs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function a0(s,e){let t=Rs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function o0(s,e){s.uniform1iv(this.addr,e)}function l0(s,e){s.uniform2iv(this.addr,e)}function c0(s,e){s.uniform3iv(this.addr,e)}function h0(s,e){s.uniform4iv(this.addr,e)}function u0(s,e){s.uniform1uiv(this.addr,e)}function d0(s,e){s.uniform2uiv(this.addr,e)}function f0(s,e){s.uniform3uiv(this.addr,e)}function p0(s,e){s.uniform4uiv(this.addr,e)}function m0(s,e,t){let n=this.cache,i=e.length,r=La(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Eu,r[a])}function g0(s,e,t){let n=this.cache,i=e.length,r=La(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Tu,r[a])}function v0(s,e,t){let n=this.cache,i=e.length,r=La(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Au,r[a])}function x0(s,e,t){let n=this.cache,i=e.length,r=La(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wu,r[a])}function y0(s){switch(s){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qg(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y0(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Co=/(\w+)(\])?(\[|\.)?/g;function zh(s,e){s.seq.push(e),s.map[e.id]=e}function _0(s,e,t){let n=s.name,i=n.length;for(Co.lastIndex=0;;){let r=Co.exec(n),a=Co.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){zh(t,c===void 0?new Tl(o,s,e):new Al(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Rl(o),zh(t,u)),t=u}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);_0(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function kh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var b0=37297,M0=0;function S0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fh=new Xe;function E0(s){it._getMatrix(Fh,it.workingColorSpace,s);let e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case Ca:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Oh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+S0(s.getShaderSource(e),a)}else return i}function w0(s,e){let t=E0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T0(s,e){let t;switch(e){case zd:t="Linear";break;case kd:t="Reinhard";break;case Fd:t="Cineon";break;case lc:t="ACESFilmic";break;case Bd:t="AgX";break;case Vd:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gr=new L;function A0(){it.getLuminanceCoefficients(Gr);let s=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function C0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ws(s){return s!==""}function Bh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(P0,D0)}var I0=new Map;function D0(s,e){let t=Ze[e];if(t===void 0){let n=I0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(s){return s.replace(U0,N0)}function N0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function k0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vs:case xs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function O0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case Ud:e="ENVMAP_BLENDING_MIX";break;case Nd:e="ENVMAP_BLENDING_ADD";break}return e}function B0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function V0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=z0(t),c=k0(t),h=F0(t),u=O0(t),d=B0(t),f=R0(t),g=C0(r),v=i.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==fi?T0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),A0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),a=Cl(a),a=Bh(a,t),a=Vh(a,t),o=Cl(o),o=Bh(o,t),o=Vh(o,t),a=Hh(a),o=Hh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+m+a,x=_+p+o,D=kh(i,i.VERTEX_SHADER,b),T=kh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,D),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(C){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(D).trim(),F=i.getShaderInfoLog(T).trim(),G=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,D,T);else{let j=Oh(i,D,"vertex"),V=Oh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(O=!1);O&&(C.diagnostics={runnable:G,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(D),i.deleteShader(T),P=new ms(i,v),S=L0(i,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,b0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}var H0=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=H0++,this.code=e,this.usedTimes=0}};function G0(s,e,t,n,i,r,a){let o=new nr,l=new Ll,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,I,U){let F=I.fog,G=U.geometry,O=S.isMeshStandardMaterial?I.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),V=j&&j.mapping===Ra?j.image.height:null,ae=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=Y!==void 0?Y.length:0,Se=0;G.morphAttributes.position!==void 0&&(Se=1),G.morphAttributes.normal!==void 0&&(Se=2),G.morphAttributes.color!==void 0&&(Se=3);let Oe,q,ie,we;if(ae){let lt=wn[ae];Oe=lt.vertexShader,q=lt.fragmentShader}else Oe=S.vertexShader,q=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),we=l.getFragmentShaderID(S);let he=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,Qe=!!S.map,K=!!S.matcap,X=!!j,A=!!S.aoMap,Re=!!S.lightMap,ne=!!S.bumpMap,ge=!!S.normalMap,de=!!S.displacementMap,ke=!!S.emissiveMap,be=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,B=S.clearcoat>0,Z=S.dispersion>0,ee=S.iridescence>0,J=S.sheen>0,Ce=S.transmission>0,pe=M&&!!S.anisotropyMap,Me=B&&!!S.clearcoatMap,et=B&&!!S.clearcoatNormalMap,le=B&&!!S.clearcoatRoughnessMap,Te=ee&&!!S.iridescenceMap,Fe=ee&&!!S.iridescenceThicknessMap,Ve=J&&!!S.sheenColorMap,Ae=J&&!!S.sheenRoughnessMap,nt=!!S.specularMap,Ye=!!S.specularColorMap,dt=!!S.specularIntensityMap,N=Ce&&!!S.transmissionMap,me=Ce&&!!S.thicknessMap,W=!!S.gradientMap,Q=!!S.alphaMap,ye=S.alphaTest>0,ve=!!S.alphaHash,qe=!!S.extensions,Mt=fi;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let kt={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:Oe,fragmentShader:q,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:we,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:As,alphaToCoverage:!!S.alphaToCoverage,map:Qe,matcap:K,envMap:X,envMapMode:X&&j.mapping,envMapCubeUVHeight:V,aoMap:A,lightMap:Re,bumpMap:ne,normalMap:ge,displacementMap:d&&de,emissiveMap:ke,normalMapObjectSpace:ge&&S.normalMapType===qd,normalMapTangentSpace:ge&&S.normalMapType===vu,metalnessMap:be,roughnessMap:w,anisotropy:M,anisotropyMap:pe,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:et,clearcoatRoughnessMap:le,dispersion:Z,iridescence:ee,iridescenceMap:Te,iridescenceThicknessMap:Fe,sheen:J,sheenColorMap:Ve,sheenRoughnessMap:Ae,specularMap:nt,specularColorMap:Ye,specularIntensityMap:dt,transmission:Ce,transmissionMap:N,thicknessMap:me,gradientMap:W,opaque:S.transparent===!1&&S.blending===ds&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:ve,combine:S.combine,mapUv:Qe&&v(S.map.channel),aoMapUv:A&&v(S.aoMap.channel),lightMapUv:Re&&v(S.lightMap.channel),bumpMapUv:ne&&v(S.bumpMap.channel),normalMapUv:ge&&v(S.normalMap.channel),displacementMapUv:de&&v(S.displacementMap.channel),emissiveMapUv:ke&&v(S.emissiveMap.channel),metalnessMapUv:be&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:pe&&v(S.anisotropyMap.channel),clearcoatMapUv:Me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(S.sheenRoughnessMap.channel),specularMapUv:nt&&v(S.specularMap.channel),specularColorMapUv:Ye&&v(S.specularColorMap.channel),specularIntensityMapUv:dt&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:me&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ge||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Qe||Q),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Qe&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:ke&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$n,flipSided:S.side===Bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(y,S),b(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let y=g[S.type],C;if(y){let I=wn[y];C=Df.clone(I.uniforms)}else C=S.uniforms;return C}function D(S,y){let C;for(let I=0,U=h.length;I<U;I++){let F=h[I];if(F.cacheKey===y){C=F,++C.usedTimes;break}}return C===void 0&&(C=new V0(s,y,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function $0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function q0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function $h(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||q0),n.length>1&&n.sort(d||$h),i.length>1&&i.sort(d||$h)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function W0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new qh,s.set(n,[a])):i>=r.length?(a=new qh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function X0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new $e};break;case"SpotLight":t={position:new L,direction:new L,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Y0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Z0=0;function J0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j0(s){let e=new X0,t=Y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new yt,a=new yt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,b=0,x=0,D=0,T=0,R=0;c.sort(J0);for(let S=0,y=c.length;S<y;S++){let C=c[S],I=C.color,U=C.intensity,F=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],U);R++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,V=t.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=O,f++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(U),O.distance=F,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[v]=O;let j=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,j.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,x++}v++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let j=C.shadow,V=t.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==D||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=D,P.numLightProbes=R,n.version=Z0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let b=c[p];if(b.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(b.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wh(s){let e=new j0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function K0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Wh(s),e.set(i,[o])):r>=a.length?(o=new Wh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Il=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function tv(s,e,t){let n=new ir,i=new se,r=new se,a=new ht,o=new Il({depthPacking:$d}),l=new Dl,c={},h=t.maxTextureSize,u={[An]:Bt,[Bt]:An,[$n]:$n},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Q0,fragmentShader:ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(di),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Hn&&this.type===Hn,F=p===Hn&&this.type!==Hn;for(let G=0,O=T.length;G<O;G++){let j=T[G],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ae=V.getFrameExtents();if(i.multiply(ae),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ae.x),i.x=r.x*ae.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ae.y),i.y=r.y*ae.y,V.mapSize.y=r.y)),V.map===null||U===!0||F===!0){let _e=this.type!==Hn?{minFilter:xn,magFilter:xn}:{};V.map!==null&&V.map.dispose(),V.map=new Zn(i.x,i.y,_e),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let Y=V.getViewportCount();for(let _e=0;_e<Y;_e++){let Se=V.getViewport(_e);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),I.viewport(a),V.updateMatrices(j,_e),n=V.getFrustum(),x(R,P,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Hn&&_(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,C)};function _(T,R){let P=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,P,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,P,f,v,null)}function b(T,R,P,S){let y=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let I=y.uuid,U=R.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let G=F[U];G===void 0&&(G=y.clone(),F[U]=G,R.addEventListener("dispose",D)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,S===Hn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=s.properties.get(y);I.light=P}return y}function x(T,R,P,S,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let U=e.update(T),F=T.material;if(Array.isArray(F)){let G=U.groups;for(let O=0,j=G.length;O<j;O++){let V=G[O],ae=F[V.materialIndex];if(ae&&ae.visible){let Y=b(T,ae,S,y);T.onBeforeShadow(s,T,R,P,U,Y,V),s.renderBufferDirect(P,null,U,Y,T,V),T.onAfterShadow(s,T,R,P,U,Y,V)}}}else if(F.visible){let G=b(T,F,S,y);T.onBeforeShadow(s,T,R,P,U,G,null),s.renderBufferDirect(P,null,U,G,T,null),T.onAfterShadow(s,T,R,P,U,G,null)}}let I=T.children;for(let U=0,F=I.length;U<F;U++)x(I[U],R,P,S,y)}function D(T){T.target.removeEventListener("dispose",D);for(let P in c){let S=c[P],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var nv={[ko]:Fo,[Oo]:Ho,[Bo]:Go,[gs]:Vo,[Fo]:ko,[Ho]:Oo,[Go]:Bo,[Vo]:gs};function iv(s,e){function t(){let N=!1,me=new ht,W=null,Q=new ht(0,0,0,0);return{setMask:function(ye){W!==ye&&!N&&(s.colorMask(ye,ye,ye,ye),W=ye)},setLocked:function(ye){N=ye},setClear:function(ye,ve,qe,Mt,kt){kt===!0&&(ye*=Mt,ve*=Mt,qe*=Mt),me.set(ye,ve,qe,Mt),Q.equals(me)===!1&&(s.clearColor(ye,ve,qe,Mt),Q.copy(me))},reset:function(){N=!1,W=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,W=null,Q=null,ye=null;return{setReversed:function(ve){if(me!==ve){let qe=e.get("EXT_clip_control");me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Mt=ye;ye=null,this.setClear(Mt)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?he(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(ve){W!==ve&&!N&&(s.depthMask(ve),W=ve)},setFunc:function(ve){if(me&&(ve=nv[ve]),Q!==ve){switch(ve){case ko:s.depthFunc(s.NEVER);break;case Fo:s.depthFunc(s.ALWAYS);break;case Oo:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case Bo:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case Ho:s.depthFunc(s.GREATER);break;case Go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ve}},setLocked:function(ve){N=ve},setClear:function(ve){ye!==ve&&(me&&(ve=1-ve),s.clearDepth(ve),ye=ve)},reset:function(){N=!1,W=null,Q=null,ye=null,me=!1}}}function i(){let N=!1,me=null,W=null,Q=null,ye=null,ve=null,qe=null,Mt=null,kt=null;return{setTest:function(lt){N||(lt?he(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(lt){me!==lt&&!N&&(s.stencilMask(lt),me=lt)},setFunc:function(lt,dn,Nn){(W!==lt||Q!==dn||ye!==Nn)&&(s.stencilFunc(lt,dn,Nn),W=lt,Q=dn,ye=Nn)},setOp:function(lt,dn,Nn){(ve!==lt||qe!==dn||Mt!==Nn)&&(s.stencilOp(lt,dn,Nn),ve=lt,qe=dn,Mt=Nn)},setLocked:function(lt){N=lt},setClear:function(lt){kt!==lt&&(s.clearStencil(lt),kt=lt)},reset:function(){N=!1,me=null,W=null,Q=null,ye=null,ve=null,qe=null,Mt=null,kt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,x=null,D=null,T=null,R=new $e(0,0,0),P=0,S=!1,y=null,C=null,I=null,U=null,F=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=j>=2);let ae=null,Y={},_e=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),Oe=new ht().fromArray(_e),q=new ht().fromArray(Se);function ie(N,me,W,Q){let ye=new Uint8Array(4),ve=s.createTexture();s.bindTexture(N,ve),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<W;qe++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(me+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return ve}let we={};we[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(gs),ne(!1),ge(Xc),he(s.CULL_FACE),A(di);function he(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function De(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ze(N,me){return u[N]!==me?(s.bindFramebuffer(N,me),u[N]=me,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=me),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Ne(N,me){let W=f,Q=!1;if(N){W=d.get(me),W===void 0&&(W=[],d.set(me,W));let ye=N.textures;if(W.length!==ye.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,qe=ye.length;ve<qe;ve++)W[ve]=s.COLOR_ATTACHMENT0+ve;W.length=ye.length,Q=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Q=!0);Q&&s.drawBuffers(W)}function Qe(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let K={[Ri]:s.FUNC_ADD,[vd]:s.FUNC_SUBTRACT,[xd]:s.FUNC_REVERSE_SUBTRACT};K[yd]=s.MIN,K[_d]=s.MAX;let X={[bd]:s.ZERO,[Md]:s.ONE,[Sd]:s.SRC_COLOR,[No]:s.SRC_ALPHA,[Cd]:s.SRC_ALPHA_SATURATE,[Ad]:s.DST_COLOR,[wd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[zo]:s.ONE_MINUS_SRC_ALPHA,[Rd]:s.ONE_MINUS_DST_COLOR,[Td]:s.ONE_MINUS_DST_ALPHA,[Ld]:s.CONSTANT_COLOR,[Pd]:s.ONE_MINUS_CONSTANT_COLOR,[Id]:s.CONSTANT_ALPHA,[Dd]:s.ONE_MINUS_CONSTANT_ALPHA};function A(N,me,W,Q,ye,ve,qe,Mt,kt,lt){if(N===di){v===!0&&(De(s.BLEND),v=!1);return}if(v===!1&&(he(s.BLEND),v=!0),N!==gd){if(N!==m||lt!==S){if((p!==Ri||x!==Ri)&&(s.blendEquation(s.FUNC_ADD),p=Ri,x=Ri),lt)switch(N){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yc:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,b=null,D=null,T=null,R.set(0,0,0),P=0,m=N,S=lt}return}ye=ye||me,ve=ve||W,qe=qe||Q,(me!==p||ye!==x)&&(s.blendEquationSeparate(K[me],K[ye]),p=me,x=ye),(W!==_||Q!==b||ve!==D||qe!==T)&&(s.blendFuncSeparate(X[W],X[Q],X[ve],X[qe]),_=W,b=Q,D=ve,T=qe),(Mt.equals(R)===!1||kt!==P)&&(s.blendColor(Mt.r,Mt.g,Mt.b,kt),R.copy(Mt),P=kt),m=N,S=!1}function Re(N,me){N.side===$n?De(s.CULL_FACE):he(s.CULL_FACE);let W=N.side===Bt;me&&(W=!W),ne(W),N.blending===ds&&N.transparent===!1?A(di):A(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function ge(N){N!==pd?(he(s.CULL_FACE),N!==C&&(N===Xc?s.cullFace(s.BACK):N===md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),C=N}function de(N){N!==I&&(O&&s.lineWidth(N),I=N)}function ke(N,me,W){N?(he(s.POLYGON_OFFSET_FILL),(U!==me||F!==W)&&(s.polygonOffset(me,W),U=me,F=W)):De(s.POLYGON_OFFSET_FILL)}function be(N){N?he(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function w(N){N===void 0&&(N=s.TEXTURE0+G-1),ae!==N&&(s.activeTexture(N),ae=N)}function M(N,me,W){W===void 0&&(ae===null?W=s.TEXTURE0+G-1:W=ae);let Q=Y[W];Q===void 0&&(Q={type:void 0,texture:void 0},Y[W]=Q),(Q.type!==N||Q.texture!==me)&&(ae!==W&&(s.activeTexture(W),ae=W),s.bindTexture(N,me||we[N]),Q.type=N,Q.texture=me)}function B(){let N=Y[ae];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(N){Oe.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Oe.copy(N))}function Ae(N){q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function nt(N,me){let W=c.get(me);W===void 0&&(W=new WeakMap,c.set(me,W));let Q=W.get(N);Q===void 0&&(Q=s.getUniformBlockIndex(me,N.name),W.set(N,Q))}function Ye(N,me){let Q=c.get(me).get(N);l.get(me)!==Q&&(s.uniformBlockBinding(me,Q,N.__bindingPointIndex),l.set(me,Q))}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ae=null,Y={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,x=null,D=null,T=null,R=new $e(0,0,0),P=0,S=!1,y=null,C=null,I=null,U=null,F=null,Oe.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:De,bindFramebuffer:ze,drawBuffers:Ne,useProgram:Qe,setBlending:A,setMaterial:Re,setFlipSided:ne,setCullFace:ge,setLineWidth:de,setPolygonOffset:ke,setScissorTest:be,activeTexture:w,bindTexture:M,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:Te,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:Ye,texStorage2D:et,texStorage3D:le,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:Ve,viewport:Ae,reset:dt}}function Xh(s,e,t,n){let i=sv(n);switch(t){case hu:return s*e;case du:return s*e;case fu:return s*e*2;case pu:return s*e/i.components*i.byteLength;case dc:return s*e/i.components*i.byteLength;case mu:return s*e*2/i.components*i.byteLength;case fc:return s*e*2/i.components*i.byteLength;case uu:return s*e*3/i.components*i.byteLength;case vn:return s*e*4/i.components*i.byteLength;case pc:return s*e*4/i.components*i.byteLength;case Yr:case Zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jr:case jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(s,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(s,8)*Math.max(e,8)/2;case Ko:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Kr:case ml:case gl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gu:case vl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case xl:case yl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sv(s){switch(s){case Yn:case ou:return{byteLength:1,components:1};case Qs:case lu:case ur:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Di:case cc:case qn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function rv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):ta("canvas")}function v(w,M,B){let Z=1,ee=be(w);if((ee.width>B||ee.height>B)&&(Z=B/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let J=Math.floor(Z*ee.width),Ce=Math.floor(Z*ee.height);u===void 0&&(u=g(J,Ce));let pe=M?g(J,Ce):u;return pe.width=J,pe.height=Ce,pe.getContext("2d").drawImage(w,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Ce+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(w,M,B,Z,ee=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=M;if(M===s.RED&&(B===s.FLOAT&&(J=s.R32F),B===s.HALF_FLOAT&&(J=s.R16F),B===s.UNSIGNED_BYTE&&(J=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.R8UI),B===s.UNSIGNED_SHORT&&(J=s.R16UI),B===s.UNSIGNED_INT&&(J=s.R32UI),B===s.BYTE&&(J=s.R8I),B===s.SHORT&&(J=s.R16I),B===s.INT&&(J=s.R32I)),M===s.RG&&(B===s.FLOAT&&(J=s.RG32F),B===s.HALF_FLOAT&&(J=s.RG16F),B===s.UNSIGNED_BYTE&&(J=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RG8UI),B===s.UNSIGNED_SHORT&&(J=s.RG16UI),B===s.UNSIGNED_INT&&(J=s.RG32UI),B===s.BYTE&&(J=s.RG8I),B===s.SHORT&&(J=s.RG16I),B===s.INT&&(J=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGB8UI),B===s.UNSIGNED_SHORT&&(J=s.RGB16UI),B===s.UNSIGNED_INT&&(J=s.RGB32UI),B===s.BYTE&&(J=s.RGB8I),B===s.SHORT&&(J=s.RGB16I),B===s.INT&&(J=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),B===s.UNSIGNED_INT&&(J=s.RGBA32UI),B===s.BYTE&&(J=s.RGBA8I),B===s.SHORT&&(J=s.RGBA16I),B===s.INT&&(J=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),M===s.RGBA){let Ce=ee?Ca:it.getTransfer(Z);B===s.FLOAT&&(J=s.RGBA32F),B===s.HALF_FLOAT&&(J=s.RGBA16F),B===s.UNSIGNED_BYTE&&(J=Ce===ct?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(w,M){let B;return w?M===null||M===Di||M===ys?B=s.DEPTH24_STENCIL8:M===qn?B=s.DEPTH32F_STENCIL8:M===Qs&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===ys?B=s.DEPTH_COMPONENT24:M===qn?B=s.DEPTH_COMPONENT32F:M===Qs&&(B=s.DEPTH_COMPONENT16),B}function D(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==xn&&w.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){let M=w.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function R(w){let M=w.target;M.removeEventListener("dispose",R),y(M)}function P(w){let M=n.get(w);if(M.__webglInit===void 0)return;let B=w.source,Z=d.get(B);if(Z){let ee=Z[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(w),Object.keys(Z).length===0&&d.delete(B)}n.remove(w)}function S(w){let M=n.get(w);s.deleteTexture(M.__webglTexture);let B=w.source,Z=d.get(B);delete Z[M.__cacheKey],a.memory.textures--}function y(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ee=0;ee<M.__webglFramebuffer[Z].length;ee++)s.deleteFramebuffer(M.__webglFramebuffer[Z][ee]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=w.textures;for(let Z=0,ee=B.length;Z<ee;Z++){let J=n.get(B[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(w)}let C=0;function I(){C=0}function U(){let w=C;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),C+=1,w}function F(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function G(w,M){let B=n.get(w);if(w.isVideoTexture&&de(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,w,M);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function O(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){q(B,w,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function j(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){q(B,w,M);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function V(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){ie(B,w,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}let ae={[Wo]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[Xo]:s.MIRRORED_REPEAT},Y={[xn]:s.NEAREST,[Hd]:s.NEAREST_MIPMAP_NEAREST,[Sr]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[Ii]:s.LINEAR_MIPMAP_LINEAR},_e={[Wd]:s.NEVER,[Kd]:s.ALWAYS,[Xd]:s.LESS,[xu]:s.LEQUAL,[Yd]:s.EQUAL,[jd]:s.GEQUAL,[Zd]:s.GREATER,[Jd]:s.NOTEQUAL};function Se(w,M){if(M.type===qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Tn||M.magFilter===to||M.magFilter===Sr||M.magFilter===Ii||M.minFilter===Tn||M.minFilter===to||M.minFilter===Sr||M.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ae[M.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ae[M.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ae[M.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,Y[M.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==Sr&&M.minFilter!==Ii||M.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Oe(w,M){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));let Z=M.source,ee=d.get(Z);ee===void 0&&(ee={},d.set(Z,ee));let J=F(M);if(J!==w.__cacheKey){ee[J]===void 0&&(ee[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[J].usedTimes++;let Ce=ee[w.__cacheKey];Ce!==void 0&&(ee[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(M)),w.__cacheKey=J,w.__webglTexture=ee[J].texture}return B}function q(w,M,B){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);let ee=Oe(w,M),J=M.source;t.bindTexture(Z,w.__webglTexture,s.TEXTURE0+B);let Ce=n.get(J);if(J.version!==Ce.__version||ee===!0){t.activeTexture(s.TEXTURE0+B);let pe=it.getPrimaries(it.workingColorSpace),Me=M.colorSpace===ui?null:it.getPrimaries(M.colorSpace),et=M.colorSpace===ui||pe===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let le=v(M.image,!1,i.maxTextureSize);le=ke(M,le);let Te=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),Ve=b(M.internalFormat,Te,Fe,M.colorSpace,M.isVideoTexture);Se(Z,M);let Ae,nt=M.mipmaps,Ye=M.isVideoTexture!==!0,dt=Ce.__version===void 0||ee===!0,N=J.dataReady,me=D(M,le);if(M.isDepthTexture)Ve=x(M.format===_s,M.type),dt&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,Ve,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Ve,le.width,le.height,0,Te,Fe,null));else if(M.isDataTexture)if(nt.length>0){Ye&&dt&&t.texStorage2D(s.TEXTURE_2D,me,Ve,nt[0].width,nt[0].height);for(let W=0,Q=nt.length;W<Q;W++)Ae=nt[W],Ye?N&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,Ae.width,Ae.height,Te,Fe,Ae.data):t.texImage2D(s.TEXTURE_2D,W,Ve,Ae.width,Ae.height,0,Te,Fe,Ae.data);M.generateMipmaps=!1}else Ye?(dt&&t.texStorage2D(s.TEXTURE_2D,me,Ve,le.width,le.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Te,Fe,le.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,le.width,le.height,0,Te,Fe,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Ve,nt[0].width,nt[0].height,le.depth);for(let W=0,Q=nt.length;W<Q;W++)if(Ae=nt[W],M.format!==vn)if(Te!==null)if(Ye){if(N)if(M.layerUpdates.size>0){let ye=Xh(Ae.width,Ae.height,M.format,M.type);for(let ve of M.layerUpdates){let qe=Ae.data.subarray(ve*ye/Ae.data.BYTES_PER_ELEMENT,(ve+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ve,Ae.width,Ae.height,1,Te,qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ae.width,Ae.height,le.depth,Te,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ve,Ae.width,Ae.height,le.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ae.width,Ae.height,le.depth,Te,Fe,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,Ve,Ae.width,Ae.height,le.depth,0,Te,Fe,Ae.data)}else{Ye&&dt&&t.texStorage2D(s.TEXTURE_2D,me,Ve,nt[0].width,nt[0].height);for(let W=0,Q=nt.length;W<Q;W++)Ae=nt[W],M.format!==vn?Te!==null?Ye?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,W,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,Ae.width,Ae.height,Te,Fe,Ae.data):t.texImage2D(s.TEXTURE_2D,W,Ve,Ae.width,Ae.height,0,Te,Fe,Ae.data)}else if(M.isDataArrayTexture)if(Ye){if(dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Ve,le.width,le.height,le.depth),N)if(M.layerUpdates.size>0){let W=Xh(le.width,le.height,M.format,M.type);for(let Q of M.layerUpdates){let ye=le.data.subarray(Q*W/le.data.BYTES_PER_ELEMENT,(Q+1)*W/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,le.width,le.height,1,Te,Fe,ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,Fe,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,le.width,le.height,le.depth,0,Te,Fe,le.data);else if(M.isData3DTexture)Ye?(dt&&t.texStorage3D(s.TEXTURE_3D,me,Ve,le.width,le.height,le.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,Fe,le.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,le.width,le.height,le.depth,0,Te,Fe,le.data);else if(M.isFramebufferTexture){if(dt)if(Ye)t.texStorage2D(s.TEXTURE_2D,me,Ve,le.width,le.height);else{let W=le.width,Q=le.height;for(let ye=0;ye<me;ye++)t.texImage2D(s.TEXTURE_2D,ye,Ve,W,Q,0,Te,Fe,null),W>>=1,Q>>=1}}else if(nt.length>0){if(Ye&&dt){let W=be(nt[0]);t.texStorage2D(s.TEXTURE_2D,me,Ve,W.width,W.height)}for(let W=0,Q=nt.length;W<Q;W++)Ae=nt[W],Ye?N&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,Te,Fe,Ae):t.texImage2D(s.TEXTURE_2D,W,Ve,Te,Fe,Ae);M.generateMipmaps=!1}else if(Ye){if(dt){let W=be(le);t.texStorage2D(s.TEXTURE_2D,me,Ve,W.width,W.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Fe,le)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Te,Fe,le);m(M)&&p(Z),Ce.__version=J.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ie(w,M,B){if(M.image.length!==6)return;let Z=Oe(w,M),ee=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+B);let J=n.get(ee);if(ee.version!==J.__version||Z===!0){t.activeTexture(s.TEXTURE0+B);let Ce=it.getPrimaries(it.workingColorSpace),pe=M.colorSpace===ui?null:it.getPrimaries(M.colorSpace),Me=M.colorSpace===ui||Ce===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let et=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let Q=0;Q<6;Q++)!et&&!le?Te[Q]=v(M.image[Q],!0,i.maxCubemapSize):Te[Q]=le?M.image[Q].image:M.image[Q],Te[Q]=ke(M,Te[Q]);let Fe=Te[0],Ve=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),nt=b(M.internalFormat,Ve,Ae,M.colorSpace),Ye=M.isVideoTexture!==!0,dt=J.__version===void 0||Z===!0,N=ee.dataReady,me=D(M,Fe);Se(s.TEXTURE_CUBE_MAP,M);let W;if(et){Ye&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,me,nt,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){W=Te[Q].mipmaps;for(let ye=0;ye<W.length;ye++){let ve=W[ye];M.format!==vn?Ve!==null?Ye?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,ve.width,ve.height,Ve,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,nt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,ve.width,ve.height,Ve,Ae,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,nt,ve.width,ve.height,0,Ve,Ae,ve.data)}}}else{if(W=M.mipmaps,Ye&&dt){W.length>0&&me++;let Q=be(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,me,nt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(le){Ye?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te[Q].width,Te[Q].height,Ve,Ae,Te[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,Te[Q].width,Te[Q].height,0,Ve,Ae,Te[Q].data);for(let ye=0;ye<W.length;ye++){let qe=W[ye].image[Q].image;Ye?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,qe.width,qe.height,Ve,Ae,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,nt,qe.width,qe.height,0,Ve,Ae,qe.data)}}else{Ye?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ve,Ae,Te[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,Ve,Ae,Te[Q]);for(let ye=0;ye<W.length;ye++){let ve=W[ye];Ye?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ve,Ae,ve.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,nt,Ve,Ae,ve.image[Q])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),J.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function we(w,M,B,Z,ee,J){let Ce=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),Me=b(B.internalFormat,Ce,pe,B.colorSpace),et=n.get(M),le=n.get(B);if(le.__renderTarget=M,!et.__hasExternalTextures){let Te=Math.max(1,M.width>>J),Fe=Math.max(1,M.height>>J);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,Me,Te,Fe,M.depth,0,Ce,pe,null):t.texImage2D(ee,J,Me,Te,Fe,0,Ce,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ge(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,ee,le.__webglTexture,0,ne(M)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,ee,le.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(w,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),M.depthBuffer){let Z=M.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,J=x(M.stencilBuffer,ee),Ce=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=ne(M);ge(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,J,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,w)}else{let Z=M.textures;for(let ee=0;ee<Z.length;ee++){let J=Z[ee],Ce=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),Me=b(J.internalFormat,Ce,pe,J.colorSpace),et=ne(M);B&&ge(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,et,Me,M.width,M.height):ge(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et,Me,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Me,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let ee=Z.__webglTexture,J=ne(M);if(M.depthTexture.format===fs)ge(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(M.depthTexture.format===_s)ge(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ze(w){let M=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Z}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");De(M.__webglFramebuffer,w)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),he(M.__webglDepthbuffer[Z],w,!1);else{let ee=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),he(M.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(w,M,B){let Z=n.get(w);M!==void 0&&we(Z.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ze(w)}function Qe(w){let M=w.texture,B=n.get(w),Z=n.get(M);w.addEventListener("dispose",R);let ee=w.textures,J=w.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let Me=0;Me<M.mipmaps.length;Me++)B.__webglFramebuffer[pe][Me]=s.createFramebuffer()}else B.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)B.__webglFramebuffer[pe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let pe=0,Me=ee.length;pe<Me;pe++){let et=n.get(ee[pe]);et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&ge(w)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let Me=ee[pe];B.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let et=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),Te=b(Me.internalFormat,et,le,Me.colorSpace,w.isXRRenderTarget===!0),Fe=ne(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Te,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),he(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Se(s.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)we(B.__webglFramebuffer[pe][Me],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else we(B.__webglFramebuffer[pe],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,Me=ee.length;pe<Me;pe++){let et=ee[pe],le=n.get(et);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),Se(s.TEXTURE_2D,et),we(B.__webglFramebuffer,w,et,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,0),m(et)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),Se(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)we(B.__webglFramebuffer[Me],w,M,s.COLOR_ATTACHMENT0,pe,Me);else we(B.__webglFramebuffer,w,M,s.COLOR_ATTACHMENT0,pe,0);m(M)&&p(pe),t.unbindTexture()}w.depthBuffer&&ze(w)}function K(w){let M=w.textures;for(let B=0,Z=M.length;B<Z;B++){let ee=M[B];if(m(ee)){let J=_(w),Ce=n.get(ee).__webglTexture;t.bindTexture(J,Ce),p(J),t.unbindTexture()}}}let X=[],A=[];function Re(w){if(w.samples>0){if(ge(w)===!1){let M=w.textures,B=w.width,Z=w.height,ee=s.COLOR_BUFFER_BIT,J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(w),pe=M.length>1;if(pe)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let et=n.get(M[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,ee,s.NEAREST),l===!0&&(X.length=0,A.length=0,X.push(s.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(X.push(J),A.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let et=n.get(M[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,et,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ne(w){return Math.min(i.maxSamples,w.samples)}function ge(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function ke(w,M){let B=w.colorSpace,Z=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==As&&B!==ui&&(it.getTransfer(B)===ct?(Z!==vn||ee!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function be(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Ne,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ge}function av(s,e){function t(n,i=ui){let r,a=it.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return s.BYTE;if(n===lu)return s.SHORT;if(n===Qs)return s.UNSIGNED_SHORT;if(n===cc)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===ur)return s.HALF_FLOAT;if(n===hu)return s.ALPHA;if(n===uu)return s.RGB;if(n===vn)return s.RGBA;if(n===du)return s.LUMINANCE;if(n===fu)return s.LUMINANCE_ALPHA;if(n===fs)return s.DEPTH_COMPONENT;if(n===_s)return s.DEPTH_STENCIL;if(n===pu)return s.RED;if(n===dc)return s.RED_INTEGER;if(n===mu)return s.RG;if(n===fc)return s.RG_INTEGER;if(n===pc)return s.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===jr)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===Qo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===vl||n===xl||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ul=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new sn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends pi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new Nl,m=t.getContextAttributes(),p=null,_=null,b=[],x=[],D=new se,T=null,R=new Nt;R.viewport=new ht;let P=new Nt;P.viewport=new ht;let S=[R,P],y=new Ul,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=b[q];return ie===void 0&&(ie=new Zs,b[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=b[q];return ie===void 0&&(ie=new Zs,b[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=b[q];return ie===void 0&&(ie=new Zs,b[q]=ie),ie.getHandSpace()};function U(q){let ie=x.indexOf(q.inputSource);if(ie===-1)return;let we=b[ie];we!==void 0&&(we.update(q.inputSource,q.frame,c||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",G);for(let q=0;q<b.length;q++){let ie=x[q];ie!==null&&(x[q]=null,b[q].disconnect(ie))}C=null,I=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Zn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,we=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?_s:fs,we=m.stencil?ys:Di);let De={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Zn(d.textureWidth,d.textureHeight,{format:vn,type:Yn,depthTexture:new ha(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(q){for(let ie=0;ie<q.removed.length;ie++){let we=q.removed[ie],he=x.indexOf(we);he>=0&&(x[he]=null,b[he].disconnect(we))}for(let ie=0;ie<q.added.length;ie++){let we=q.added[ie],he=x.indexOf(we);if(he===-1){for(let ze=0;ze<b.length;ze++)if(ze>=x.length){x.push(we),he=ze;break}else if(x[ze]===null){x[ze]=we,he=ze;break}if(he===-1)break}let De=b[he];De&&De.connect(we)}}let O=new L,j=new L;function V(q,ie,we){O.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(we.matrixWorld);let he=O.distanceTo(j),De=ie.projectionMatrix.elements,ze=we.projectionMatrix.elements,Ne=De[14]/(De[10]-1),Qe=De[14]/(De[10]+1),K=(De[9]+1)/De[5],X=(De[9]-1)/De[5],A=(De[8]-1)/De[0],Re=(ze[8]+1)/ze[0],ne=Ne*A,ge=Ne*Re,de=he/(-A+Re),ke=de*-A;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ke),q.translateZ(de),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let be=Ne+de,w=Qe+de,M=ne-ke,B=ge+(he-ke),Z=K*Qe/w*be,ee=X*Qe/w*be;q.projectionMatrix.makePerspective(M,B,Z,ee,be,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ie=q.near,we=q.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(we=v.depthFar)),y.near=P.near=R.near=ie,y.far=P.far=R.far=we,(C!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,I=y.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;let he=q.parent,De=y.cameras;ae(y,he);for(let ze=0;ze<De.length;ze++)ae(De[ze],he);De.length===2?V(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),Y(q,y,he)};function Y(q,ie,we){we===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=er*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let _e=null;function Se(q,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let he=!1;we.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let ze=0;ze<we.length;ze++){let Ne=we[ze],Qe=null;if(f!==null)Qe=f.getViewport(Ne);else{let X=u.getViewSubImage(d,Ne);Qe=X.viewport,ze===0&&(e.setRenderTargetTextures(_,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(_))}let K=S[ze];K===void 0&&(K=new Nt,K.layers.enable(ze),K.viewport=new ht,S[ze]=K),K.matrix.fromArray(Ne.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ne.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ze===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(K)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")){let ze=u.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&v.init(e,ze,i.renderState)}}for(let we=0;we<b.length;we++){let he=x[we],De=b[we];he!==null&&De!==void 0&&De.update(he,ie,c||a)}_e&&_e(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Oe=new Su;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}},Ti=new Rn,hv=new yt;function uv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,x=_.envMapRotation;b&&(m.envMap.value=b,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(Ti)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let x=b.program;n.uniformBlockBinding(_,x)}function c(_,b){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));let D=b.program;n.updateUBOMapping(_,D);let T=e.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let b=u();_.__bindingPointIndex=b;let x=s.createBuffer(),D=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,D,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=i[_.id],x=_.uniforms,D=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,R=x.length;T<R;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,y=P.length;S<y;S++){let C=P[S];if(f(C,T,S,D)===!0){let I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],F=0;for(let G=0;G<U.length;G++){let O=U[G],j=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,I+F,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,b,x,D){let T=_.value,R=b+"_"+x;if(D[R]===void 0)return typeof T=="number"||typeof T=="boolean"?D[R]=T:D[R]=T.clone(),!0;{let P=D[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return D[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(_){let b=_.uniforms,x=0,D=16;for(let R=0,P=b.length;R<P;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,C=S.length;y<C;y++){let I=S[y],U=Array.isArray(I.value)?I.value:[I.value];for(let F=0,G=U.length;F<G;F++){let O=U[F],j=v(O),V=x%D,ae=V%j.boundary,Y=V+ae;x+=ae,Y!==0&&D-Y<j.storage&&(x+=D-Y),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=j.storage}}}let T=x%D;return T>0&&(x+=D-T),_.__size=x,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ua=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=fi,this.toneMappingExposure=1;let x=this,D=!1,T=0,R=0,P=null,S=-1,y=null,C=new ht,I=new ht,U=null,F=new $e(0),G=0,O=t.width,j=t.height,V=1,ae=null,Y=null,_e=new ht(0,0,O,j),Se=new ht(0,0,O,j),Oe=!1,q=new ir,ie=!1,we=!1,he=new yt,De=new yt,ze=new L,Ne=new ht,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function X(){return P===null?V:1}let A=n;function Re(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),A===null){let z="webgl2";if(A=Re(z,E),A===null)throw Re(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,ge,de,ke,be,w,M,B,Z,ee,J,Ce,pe,Me,et,le,Te,Fe,Ve,Ae,nt,Ye,dt,N;function me(){ne=new Rg(A),ne.init(),Ye=new av(A,ne),ge=new Mg(A,ne,e,Ye),de=new iv(A,ne),ge.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),ke=new Pg(A),be=new $0,w=new rv(A,ne,de,be,ge,Ye,ke),M=new Eg(x),B=new Ag(x),Z=new Ff(A),dt=new _g(A,Z),ee=new Cg(A,Z,ke,dt),J=new Dg(A,ee,Z,ke),Ve=new Ig(A,ge,w),le=new Sg(be),Ce=new G0(x,M,B,ne,ge,dt,le),pe=new uv(x,be),Me=new W0,et=new K0(ne),Fe=new yg(x,M,B,de,J,f,l),Te=new tv(x,J,ge),N=new dv(A,ke,ge,de),Ae=new bg(A,ne,ke),nt=new Lg(A,ne,ke),ke.programs=Ce.programs,x.capabilities=ge,x.extensions=ne,x.properties=be,x.renderLists=Me,x.shadowMap=Te,x.state=de,x.info=ke}me();let W=new zl(x,A);this.xr=W,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(O,j,!1))},this.getSize=function(E){return E.set(O,j)},this.setSize=function(E,z,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,j=z,t.width=Math.floor(E*V),t.height=Math.floor(z*V),H===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(O*V,j*V).floor()},this.setDrawingBufferSize=function(E,z,H){O=E,j=z,V=H,t.width=Math.floor(E*H),t.height=Math.floor(z*H),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,z,H,$){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,z,H,$),de.viewport(C.copy(_e).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,z,H,$){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,z,H,$),de.scissor(I.copy(Se).multiplyScalar(V).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){de.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,z=!0,H=!0){let $=0;if(E){let k=!1;if(P!==null){let ue=P.texture.format;k=ue===pc||ue===fc||ue===dc}if(k){let ue=P.texture.type,xe=ue===Yn||ue===Di||ue===Qs||ue===ys||ue===hc||ue===uc,Le=Fe.getClearColor(),Pe=Fe.getClearAlpha(),Ge=Le.r,We=Le.g,Ie=Le.b;xe?(g[0]=Ge,g[1]=We,g[2]=Ie,g[3]=Pe,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Ge,v[1]=We,v[2]=Ie,v[3]=Pe,A.clearBufferiv(A.COLOR,0,v))}else $|=A.COLOR_BUFFER_BIT}z&&($|=A.DEPTH_BUFFER_BIT),H&&($|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),et.dispose(),be.dispose(),M.dispose(),B.dispose(),J.dispose(),dt.dispose(),N.dispose(),Ce.dispose(),W.dispose(),W.removeEventListener("sessionstart",Oc),W.removeEventListener("sessionend",Bc),_i.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let E=ke.autoReset,z=Te.enabled,H=Te.autoUpdate,$=Te.needsUpdate,k=Te.type;me(),ke.autoReset=E,Te.enabled=z,Te.autoUpdate=H,Te.needsUpdate=$,Te.type=k}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){let z=E.target;z.removeEventListener("dispose",qe),Mt(z)}function Mt(E){kt(E),be.remove(E)}function kt(E){let z=be.get(E).programs;z!==void 0&&(z.forEach(function(H){Ce.releaseProgram(H)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,H,$,k,ue){z===null&&(z=Qe);let xe=k.isMesh&&k.matrixWorld.determinant()<0,Le=ud(E,z,H,$,k);de.setMaterial($,xe);let Pe=H.index,Ge=1;if($.wireframe===!0){if(Pe=ee.getWireframeAttribute(H),Pe===void 0)return;Ge=2}let We=H.drawRange,Ie=H.attributes.position,st=We.start*Ge,ft=(We.start+We.count)*Ge;ue!==null&&(st=Math.max(st,ue.start*Ge),ft=Math.min(ft,(ue.start+ue.count)*Ge)),Pe!==null?(st=Math.max(st,0),ft=Math.min(ft,Pe.count)):Ie!=null&&(st=Math.max(st,0),ft=Math.min(ft,Ie.count));let mt=ft-st;if(mt<0||mt===1/0)return;dt.setup(k,$,Le,H,Pe);let Zt,rt=Ae;if(Pe!==null&&(Zt=Z.get(Pe),rt=nt,rt.setIndex(Zt)),k.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*X()),rt.setMode(A.LINES)):rt.setMode(A.TRIANGLES);else if(k.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),de.setLineWidth(Ue*X()),k.isLineSegments?rt.setMode(A.LINES):k.isLineLoop?rt.setMode(A.LINE_LOOP):rt.setMode(A.LINE_STRIP)}else k.isPoints?rt.setMode(A.POINTS):k.isSprite&&rt.setMode(A.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,zn=k._multiDrawCounts,at=k._multiDrawCount,fn=Pe?Z.get(Pe).bytesPerElement:1,Yi=be.get($).currentProgram.getUniforms();for(let en=0;en<at;en++)Yi.setValue(A,"_gl_DrawID",en),rt.render(Ue[en]/fn,zn[en])}else if(k.isInstancedMesh)rt.renderInstances(st,mt,k.count);else if(H.isInstancedBufferGeometry){let Ue=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,zn=Math.min(H.instanceCount,Ue);rt.renderInstances(st,mt,zn)}else rt.render(st,mt)};function lt(E,z,H){E.transparent===!0&&E.side===$n&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,Mr(E,z,H),E.side=An,E.needsUpdate=!0,Mr(E,z,H),E.side=$n):Mr(E,z,H)}this.compile=function(E,z,H=null){H===null&&(H=E),p=et.get(H),p.init(z),b.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==H&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let $=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ue=k.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){let Le=ue[xe];lt(Le,H,k),$.add(Le)}else lt(ue,H,k),$.add(ue)}),b.pop(),p=null,$},this.compileAsync=function(E,z,H=null){let $=this.compile(E,z,H);return new Promise(k=>{function ue(){if($.forEach(function(xe){be.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){k(E);return}setTimeout(ue,10)}ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let dn=null;function Nn(E){dn&&dn(E)}function Oc(){_i.stop()}function Bc(){_i.start()}let _i=new Su;_i.setAnimationLoop(Nn),typeof self!="undefined"&&_i.setContext(self),this.setAnimationLoop=function(E){dn=E,W.setAnimationLoop(E),E===null?_i.stop():_i.start()},W.addEventListener("sessionstart",Oc),W.addEventListener("sessionend",Bc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(z),z=W.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,P),p=et.get(E,b.length),p.init(z),b.push(p),De.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q.setFromProjectionMatrix(De),we=this.localClippingEnabled,ie=le.init(this.clippingPlanes,we),m=Me.get(E,_.length),m.init(),_.push(m),W.enabled===!0&&W.isPresenting===!0){let ue=x.xr.getDepthSensingMesh();ue!==null&&eo(ue,z,-1/0,x.sortObjects)}eo(E,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ae,Y),K=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,K&&Fe.addToRenderList(m,E),this.info.render.frame++,ie===!0&&le.beginShadows();let H=p.state.shadowsArray;Te.render(H,E,z),ie===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ue=z.cameras;if(k.length>0)for(let xe=0,Le=ue.length;xe<Le;xe++){let Pe=ue[xe];Hc($,k,E,Pe)}K&&Fe.render(E);for(let xe=0,Le=ue.length;xe<Le;xe++){let Pe=ue[xe];Vc(m,E,Pe,Pe.viewport)}}else k.length>0&&Hc($,k,E,z),K&&Fe.render(E),Vc(m,E,z);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,z),dt.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ie===!0&&le.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function eo(E,z,H,$){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){$&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(De);let xe=J.update(E),Le=E.material;Le.visible&&m.push(E,xe,Le,H,Ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){let xe=J.update(E),Le=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ne.copy(xe.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(De)),Array.isArray(Le)){let Pe=xe.groups;for(let Ge=0,We=Pe.length;Ge<We;Ge++){let Ie=Pe[Ge],st=Le[Ie.materialIndex];st&&st.visible&&m.push(E,xe,st,H,Ne.z,Ie)}}else Le.visible&&m.push(E,xe,Le,H,Ne.z,null)}}let ue=E.children;for(let xe=0,Le=ue.length;xe<Le;xe++)eo(ue[xe],z,H,$)}function Vc(E,z,H,$){let k=E.opaque,ue=E.transmissive,xe=E.transparent;p.setupLightsView(H),ie===!0&&le.setGlobalState(x.clippingPlanes,H),$&&de.viewport(C.copy($)),k.length>0&&br(k,z,H),ue.length>0&&br(ue,z,H),xe.length>0&&br(xe,z,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Hc(E,z,H,$){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Zn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?ur:Yn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ue=p.state.transmissionRenderTarget[$.id],xe=$.viewport||C;ue.setSize(xe.z,xe.w);let Le=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(F),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),K&&Fe.render(H);let Pe=x.toneMapping;x.toneMapping=fi;let Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ie===!0&&le.setGlobalState(x.clippingPlanes,$),br(E,H,$),w.updateMultisampleRenderTarget(ue),w.updateRenderTargetMipmap(ue),ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ie=0,st=z.length;Ie<st;Ie++){let ft=z[Ie],mt=ft.object,Zt=ft.geometry,rt=ft.material,Ue=ft.group;if(rt.side===$n&&mt.layers.test($.layers)){let zn=rt.side;rt.side=Bt,rt.needsUpdate=!0,Gc(mt,H,$,Zt,rt,Ue),rt.side=zn,rt.needsUpdate=!0,We=!0}}We===!0&&(w.updateMultisampleRenderTarget(ue),w.updateRenderTargetMipmap(ue))}x.setRenderTarget(Le),x.setClearColor(F,G),Ge!==void 0&&($.viewport=Ge),x.toneMapping=Pe}function br(E,z,H){let $=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ue=E.length;k<ue;k++){let xe=E[k],Le=xe.object,Pe=xe.geometry,Ge=$===null?xe.material:$,We=xe.group;Le.layers.test(H.layers)&&Gc(Le,z,H,Pe,Ge,We)}}function Gc(E,z,H,$,k,ue){E.onBeforeRender(x,z,H,$,k,ue),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,z,H,$,E,ue),k.transparent===!0&&k.side===$n&&k.forceSinglePass===!1?(k.side=Bt,k.needsUpdate=!0,x.renderBufferDirect(H,z,$,k,E,ue),k.side=An,k.needsUpdate=!0,x.renderBufferDirect(H,z,$,k,E,ue),k.side=$n):x.renderBufferDirect(H,z,$,k,E,ue),E.onAfterRender(x,z,H,$,k,ue)}function Mr(E,z,H){z.isScene!==!0&&(z=Qe);let $=be.get(E),k=p.state.lights,ue=p.state.shadowsArray,xe=k.state.version,Le=Ce.getParameters(E,k.state,ue,z,H),Pe=Ce.getProgramCacheKey(Le),Ge=$.programs;$.environment=E.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(E.isMeshStandardMaterial?B:M).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",qe),Ge=new Map,$.programs=Ge);let We=Ge.get(Pe);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===xe)return qc(E,Le),We}else Le.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Le,x),We=Ce.acquireProgram(Le,Pe),Ge.set(Pe,We),$.uniforms=Le.uniforms;let Ie=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=le.uniform),qc(E,Le),$.needsLights=fd(E),$.lightsStateVersion=xe,$.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function $c(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ms.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function qc(E,z){let H=be.get(E);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function ud(E,z,H,$,k){z.isScene!==!0&&(z=Qe),w.resetTextureUnits();let ue=z.fog,xe=$.isMeshStandardMaterial?z.environment:null,Le=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:As,Pe=($.isMeshStandardMaterial?B:M).get($.envMap||xe),Ge=$.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,We=!!H.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!H.morphAttributes.position,st=!!H.morphAttributes.normal,ft=!!H.morphAttributes.color,mt=fi;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=x.toneMapping);let Zt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,rt=Zt!==void 0?Zt.length:0,Ue=be.get($),zn=p.state.lights;if(ie===!0&&(we===!0||E!==y)){let an=E===y&&$.id===S;le.setState($,E,an)}let at=!1;$.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==zn.state.version||Ue.outputColorSpace!==Le||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Pe||$.fog===!0&&Ue.fog!==ue||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==Ge||Ue.vertexTangents!==We||Ue.morphTargets!==Ie||Ue.morphNormals!==st||Ue.morphColors!==ft||Ue.toneMapping!==mt||Ue.morphTargetsCount!==rt)&&(at=!0):(at=!0,Ue.__version=$.version);let fn=Ue.currentProgram;at===!0&&(fn=Mr($,z,k));let Yi=!1,en=!1,Fs=!1,gt=fn.getUniforms(),En=Ue.uniforms;if(de.useProgram(fn.program)&&(Yi=!0,en=!0,Fs=!0),$.id!==S&&(S=$.id,en=!0),Yi||y!==E){de.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),xf(he),yf(he),gt.setValue(A,"projectionMatrix",he)):gt.setValue(A,"projectionMatrix",E.projectionMatrix),gt.setValue(A,"viewMatrix",E.matrixWorldInverse);let ii=gt.map.cameraPosition;ii!==void 0&&ii.setValue(A,ze.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&gt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&gt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,en=!0,Fs=!0)}if(k.isSkinnedMesh){gt.setOptional(A,k,"bindMatrix"),gt.setOptional(A,k,"bindMatrixInverse");let an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),gt.setValue(A,"boneTexture",an.boneTexture,w))}k.isBatchedMesh&&(gt.setOptional(A,k,"batchingTexture"),gt.setValue(A,"batchingTexture",k._matricesTexture,w),gt.setOptional(A,k,"batchingIdTexture"),gt.setValue(A,"batchingIdTexture",k._indirectTexture,w),gt.setOptional(A,k,"batchingColorTexture"),k._colorsTexture!==null&&gt.setValue(A,"batchingColorTexture",k._colorsTexture,w));let Os=H.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&Ve.update(k,H,fn),(en||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,gt.setValue(A,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(En.envMap.value=Pe,En.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),en&&(gt.setValue(A,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&dd(En,Fs),ue&&$.fog===!0&&pe.refreshFogUniforms(En,ue),pe.refreshMaterialUniforms(En,$,V,j,p.state.transmissionRenderTarget[E.id]),ms.upload(A,$c(Ue),En,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ms.upload(A,$c(Ue),En,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&gt.setValue(A,"center",k.center),gt.setValue(A,"modelViewMatrix",k.modelViewMatrix),gt.setValue(A,"normalMatrix",k.normalMatrix),gt.setValue(A,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let an=$.uniformsGroups;for(let ii=0,si=an.length;ii<si;ii++){let Wc=an[ii];N.update(Wc,fn),N.bind(Wc,fn)}}return fn}function dd(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function fd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,H){be.get(E.texture).__webglTexture=z,be.get(E.depthTexture).__webglTexture=H;let $=be.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=H===void 0,$.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let H=be.get(E);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,H=0){P=E,T=z,R=H;let $=!0,k=null,ue=!1,xe=!1;if(E){let Pe=be.get(E);if(Pe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(A.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Pe.__hasExternalTextures)w.rebindTextures(E,be.get(E.texture).__webglTexture,be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&be.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(xe=!0);let We=be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[z])?k=We[z][H]:k=We[z],ue=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?k=be.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?k=We[H]:k=We,C.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else C.copy(_e).multiplyScalar(V).floor(),I.copy(Se).multiplyScalar(V).floor(),U=Oe;if(de.bindFramebuffer(A.FRAMEBUFFER,k)&&$&&de.drawBuffers(E,k),de.viewport(C),de.scissor(I),de.setScissorTest(U),ue){let Pe=be.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,H)}else if(xe){let Pe=be.get(E.texture),Ge=z||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pe.__webglTexture,H||0,Ge)}S=-1},this.readRenderTargetPixels=function(E,z,H,$,k,ue,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Le=Le[xe]),Le){de.bindFramebuffer(A.FRAMEBUFFER,Le);try{let Pe=E.texture,Ge=Pe.format,We=Pe.type;if(!ge.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-$&&H>=0&&H<=E.height-k&&A.readPixels(z,H,$,k,Ye.convert(Ge),Ye.convert(We),ue)}finally{let Pe=P!==null?be.get(P).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,z,H,$,k,ue,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Le=Le[xe]),Le){let Pe=E.texture,Ge=Pe.format,We=Pe.type;if(!ge.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-$&&H>=0&&H<=E.height-k){de.bindFramebuffer(A.FRAMEBUFFER,Le);let Ie=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ie),A.bufferData(A.PIXEL_PACK_BUFFER,ue.byteLength,A.STREAM_READ),A.readPixels(z,H,$,k,Ye.convert(Ge),Ye.convert(We),0);let st=P!==null?be.get(P).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,st);let ft=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await vf(A,ft,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ie),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ue),A.deleteBuffer(Ie),A.deleteSync(ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,H=0){E.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-H),k=Math.floor(E.image.width*$),ue=Math.floor(E.image.height*$),xe=z!==null?z.x:0,Le=z!==null?z.y:0;w.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,xe,Le,k,ue),de.unbindTexture()},this.copyTextureToTexture=function(E,z,H=null,$=null,k=0){E.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],z=arguments[2],k=arguments[3]||0,H=null);let ue,xe,Le,Pe,Ge,We,Ie,st,ft,mt=E.isCompressedTexture?E.mipmaps[k]:E.image;H!==null?(ue=H.max.x-H.min.x,xe=H.max.y-H.min.y,Le=H.isBox3?H.max.z-H.min.z:1,Pe=H.min.x,Ge=H.min.y,We=H.isBox3?H.min.z:0):(ue=mt.width,xe=mt.height,Le=mt.depth||1,Pe=0,Ge=0,We=0),$!==null?(Ie=$.x,st=$.y,ft=$.z):(Ie=0,st=0,ft=0);let Zt=Ye.convert(z.format),rt=Ye.convert(z.type),Ue;z.isData3DTexture?(w.setTexture3D(z,0),Ue=A.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(w.setTexture2DArray(z,0),Ue=A.TEXTURE_2D_ARRAY):(w.setTexture2D(z,0),Ue=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,z.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,z.unpackAlignment);let zn=A.getParameter(A.UNPACK_ROW_LENGTH),at=A.getParameter(A.UNPACK_IMAGE_HEIGHT),fn=A.getParameter(A.UNPACK_SKIP_PIXELS),Yi=A.getParameter(A.UNPACK_SKIP_ROWS),en=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,mt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,mt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Pe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,We);let Fs=E.isDataArrayTexture||E.isData3DTexture,gt=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let En=be.get(E),Os=be.get(z),an=be.get(En.__renderTarget),ii=be.get(Os.__renderTarget);de.bindFramebuffer(A.READ_FRAMEBUFFER,an.__webglFramebuffer),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Le;si++)Fs&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(E).__webglTexture,k,We+si),E.isDepthTexture?(gt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(z).__webglTexture,k,ft+si),A.blitFramebuffer(Pe,Ge,ue,xe,Ie,st,ue,xe,A.DEPTH_BUFFER_BIT,A.NEAREST)):gt?A.copyTexSubImage3D(Ue,k,Ie,st,ft+si,Pe,Ge,ue,xe):A.copyTexSubImage2D(Ue,k,Ie,st,ft+si,Pe,Ge,ue,xe);de.bindFramebuffer(A.READ_FRAMEBUFFER,null),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else gt?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Ue,k,Ie,st,ft,ue,xe,Le,Zt,rt,mt.data):z.isCompressedArrayTexture?A.compressedTexSubImage3D(Ue,k,Ie,st,ft,ue,xe,Le,Zt,mt.data):A.texSubImage3D(Ue,k,Ie,st,ft,ue,xe,Le,Zt,rt,mt):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,k,Ie,st,ue,xe,Zt,rt,mt.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,k,Ie,st,mt.width,mt.height,Zt,mt.data):A.texSubImage2D(A.TEXTURE_2D,k,Ie,st,ue,xe,Zt,rt,mt);A.pixelStorei(A.UNPACK_ROW_LENGTH,zn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,at),A.pixelStorei(A.UNPACK_SKIP_PIXELS,fn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Yi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,en),k===0&&z.generateMipmaps&&A.generateMipmap(Ue),de.unbindTexture()},this.copyTextureToTexture3D=function(E,z,H=null,$=null,k=0){return E.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,$=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,H,$,k)},this.initRenderTarget=function(E){be.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,de.reset(),dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var da=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var fa=class extends sn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new se:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],a=[],o=new L,l=new yt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ut(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ut(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends ln{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kl=class extends sr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var $r=new L,Lo=new vc,Po=new vc,Io=new vc,Fl=class extends ln{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:($r.subVectors(i[0],i[1]).add(i[0]),c=$r);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:($r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Lo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Po.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Io.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Po.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Io.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Lo.calc(l),Po.calc(l),Io.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yh(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function fv(s,e){let t=1-s;return t*t*e}function pv(s,e){return 2*(1-s)*s*e}function mv(s,e){return s*s*e}function Js(s,e,t,n){return fv(s,e)+pv(s,t)+mv(s,n)}function gv(s,e){let t=1-s;return t*t*t*e}function vv(s,e){let t=1-s;return 3*t*t*s*e}function xv(s,e){return 3*(1-s)*s*s*e}function yv(s,e){return s*s*s*e}function js(s,e,t,n,i){return gv(s,e)+vv(s,t)+xv(s,n)+yv(s,i)}var pa=class extends ln{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,i.x,r.x,a.x,o.x),js(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends ln{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,i.x,r.x,a.x,o.x),js(e,i.y,r.y,a.y,o.y),js(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends ln{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends ln{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,i.x,r.x,a.x),Js(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,i.x,r.x,a.x),Js(e,i.y,r.y,a.y),Js(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Yh(o,l.x,c.x,h.x,u.x),Yh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Fl,CubicBezierCurve:pa,CubicBezierCurve3:Ol,EllipseCurve:sr,LineCurve:ma,LineCurve3:Bl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:Vl,SplineCurve:va}),Gl=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Hl[i.type]().fromJSON(i))}return this}},xa=class extends Gl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ga(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new pa(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new sr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ya=class s extends Wt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ut(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,d=new se,f=new L,g=new L,v=new L,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let b=n+_*h*i,x=Math.sin(b),D=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*D,a.push(u.x,u.y,u.z),d.x=_/t,d.y=T/(e.length-1),o.push(d.x,d.y);let R=l[3*T+0]*x,P=l[3*T+1],S=l[3*T+0]*D;c.push(R,P,S)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let x=b+_*e.length,D=x,T=x+e.length,R=x+e.length+1,P=x+1;r.push(D,T,P),r.push(R,P,T)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var rr=class s extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gi=class s extends Wt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function _(){let x=new L,D=new L,T=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],y=P/r,C=y*(t-e)+e;for(let I=0;I<=i;I++){let U=I/i,F=U*l+o,G=Math.sin(F),O=Math.cos(F);D.x=C*G,D.y=-y*n+m,D.z=C*O,u.push(D.x,D.y,D.z),x.set(G,R,O).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-y),S.push(g++)}v.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){let y=v[S][P],C=v[S+1][P],I=v[S+1][P+1],U=v[S][P+1];(e>0||S!==0)&&(h.push(y,C,U),T+=3),(t>0||S!==r-1)&&(h.push(C,I,U),T+=3)}c.addGroup(p,T,0),p+=T}function b(x){let D=g,T=new se,R=new L,P=0,S=x===!0?e:t,y=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=i;I++){let F=I/i*l+o,G=Math.cos(F),O=Math.sin(F);R.x=S*O,R.y=m*y,R.z=S*G,u.push(R.x,R.y,R.z),d.push(0,y,0),T.x=G*.5+.5,T.y=O*.5*y+.5,f.push(T.x,T.y),g++}for(let I=0;I<i;I++){let U=D+I,F=C+I;x===!0?h.push(F,F+1,U):h.push(F+1,F,U),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jn=class s extends gi{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$l=class s extends Wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new L,x=new L,D=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],b),f(t[T+1],x),f(t[T+2],D),l(b,x,D,_)}function l(_,b,x,D){let T=D+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let S=_.clone().lerp(x,P/T),y=b.clone().lerp(x,P/T),C=T-P;for(let I=0;I<=C;I++)I===0&&P===T?R[P][I]=S:R[P][I]=S.clone().lerp(y,I/C)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let y=Math.floor(S/2);S%2===0?(d(R[P][y+1]),d(R[P+1][y]),d(R[P][y])):(d(R[P][y+1]),d(R[P+1][y+1]),d(R[P+1][y]))}}function c(_){let b=new L;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let _=new L;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=m(_)/2/Math.PI+.5,D=p(_)/Math.PI+.5;a.push(x,1-D)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],x=a[_+2],D=a[_+4],T=Math.max(b,x,D),R=Math.min(b,x,D);T>.9&&R<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),D<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){let _=new L,b=new L,x=new L,D=new L,T=new se,R=new se,P=new se;for(let S=0,y=0;S<r.length;S+=9,y+=6){_.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),D.copy(_).add(b).add(x).divideScalar(3);let C=m(D);v(T,y+0,_,C),v(R,y+2,b,C),v(P,y+4,x,C)}}function v(_,b,x,D){D<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},_a=class s extends $l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Es=class extends xa{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new xa().fromJSON(i))}return this}},_v={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ru(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=wv(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ar(r,a,t,o,l,f,0),a}};function Ru(s,e,t,n,i){let r,a;if(i===zv(s,e,t,n)>0)for(r=e;r<t;r+=n)a=Zh(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=Zh(r,s[r],s[r+1],a);return a&&Pa(a,a.next)&&(lr(a),a=a.next),a}function Ni(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Pa(t,t.next)||_t(t.prev,t,t.next)===0)){if(lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Lv(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Mv(s,n,i,r):bv(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),lr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Sv(Ni(s),e,t),ar(s,e,t,n,i,r,2)):a===2&&Ev(s,e,t,n,i,r):ar(Ni(s),e,t,n,i,r,1);break}}}function bv(s){let e=s.prev,t=s,n=s.next;if(_t(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&us(i,o,r,l,a,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mv(s,e,t,n){let i=s.prev,r=s,a=s.next;if(_t(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=ql(f,g,e,t,n),_=ql(v,m,e,t,n),b=s.prevZ,x=s.nextZ;for(;b&&b.z>=p&&x&&x.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&us(o,h,l,u,c,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&us(o,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&us(o,h,l,u,c,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&us(o,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sv(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Pa(i,r)&&Cu(i,n,n.next,r)&&or(i,r)&&or(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),lr(n),lr(n.next),n=s=r),n=n.next}while(n!==s);return Ni(n)}function Ev(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dv(a,o)){let l=Lu(a,o);a=Ni(a,a.next),l=Ni(l,l.next),ar(a,e,t,n,i,r,0),ar(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function wv(s,e,t,n){let i=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Ru(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Iv(c));for(i.sort(Tv),r=0;r<i.length;r++)t=Av(i[r],t);return t}function Tv(s,e){return s.x-e.x}function Av(s,e){let t=Rv(s,e);if(!t)return e;let n=Lu(t,s);return Ni(n,n.next),Ni(t,t.next)}function Rv(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&us(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),or(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Cv(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Cv(s,e){return _t(s.prev,s,e.prev)<0&&_t(e.next,s,s.next)<0}function Lv(s,e,t,n){let i=s;do i.z===0&&(i.z=ql(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Pv(i)}function Pv(s){let e,t,n,i,r,a,o,l,c=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(a>1);return s}function ql(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Iv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function us(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Dv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Uv(s,e)&&(or(s,e)&&or(e,s)&&Nv(s,e)&&(_t(s.prev,s,e.prev)||_t(s,e.prev,e))||Pa(s,e)&&_t(s.prev,s,s.next)>0&&_t(e.prev,e,e.next)>0)}function _t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Pa(s,e){return s.x===e.x&&s.y===e.y}function Cu(s,e,t,n){let i=Wr(_t(s,e,t)),r=Wr(_t(s,e,n)),a=Wr(_t(t,n,s)),o=Wr(_t(t,n,e));return!!(i!==r&&a!==o||i===0&&qr(s,t,e)||r===0&&qr(s,n,e)||a===0&&qr(t,s,n)||o===0&&qr(t,e,n))}function qr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Wr(s){return s>0?1:s<0?-1:0}function Uv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function or(s,e){return _t(s.prev,s,s.next)<0?_t(s,e,s.next)>=0&&_t(s,s.prev,e)>=0:_t(s,e,s.prev)<0||_t(s,s.next,e)<0}function Nv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Lu(s,e){let t=new Wl(s.i,s.x,s.y),n=new Wl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zh(s,e,t,n){let i=new Wl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zv(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ks=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Jh(e),jh(n,e);let a=e.length;t.forEach(Jh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,jh(n,t[l]);let o=_v.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var cr=class s extends Wt{constructor(e=new Es([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:kv,b,x=!1,D,T,R,P;p&&(b=p.getSpacedPoints(h),x=!0,d=!1,D=p.computeFrenetFrames(h,!1),T=new L,R=new L,P=new L),d||(m=0,f=0,g=0,v=0);let S=o.extractPoints(c),y=S.shape,C=S.holes;if(!Ks.isClockWise(y)){y=y.reverse();for(let K=0,X=C.length;K<X;K++){let A=C[K];Ks.isClockWise(A)&&(C[K]=A.reverse())}}let U=Ks.triangulateShape(y,C),F=y;for(let K=0,X=C.length;K<X;K++){let A=C[K];y=y.concat(A)}function G(K,X,A){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(X,A)}let O=y.length,j=U.length;function V(K,X,A){let Re,ne,ge,de=K.x-X.x,ke=K.y-X.y,be=A.x-K.x,w=A.y-K.y,M=de*de+ke*ke,B=de*w-ke*be;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(M),ee=Math.sqrt(be*be+w*w),J=X.x-ke/Z,Ce=X.y+de/Z,pe=A.x-w/ee,Me=A.y+be/ee,et=((pe-J)*w-(Me-Ce)*be)/(de*w-ke*be);Re=J+de*et-K.x,ne=Ce+ke*et-K.y;let le=Re*Re+ne*ne;if(le<=2)return new se(Re,ne);ge=Math.sqrt(le/2)}else{let Z=!1;de>Number.EPSILON?be>Number.EPSILON&&(Z=!0):de<-Number.EPSILON?be<-Number.EPSILON&&(Z=!0):Math.sign(ke)===Math.sign(w)&&(Z=!0),Z?(Re=-ke,ne=de,ge=Math.sqrt(M)):(Re=de,ne=ke,ge=Math.sqrt(M/2))}return new se(Re/ge,ne/ge)}let ae=[];for(let K=0,X=F.length,A=X-1,Re=K+1;K<X;K++,A++,Re++)A===X&&(A=0),Re===X&&(Re=0),ae[K]=V(F[K],F[A],F[Re]);let Y=[],_e,Se=ae.concat();for(let K=0,X=C.length;K<X;K++){let A=C[K];_e=[];for(let Re=0,ne=A.length,ge=ne-1,de=Re+1;Re<ne;Re++,ge++,de++)ge===ne&&(ge=0),de===ne&&(de=0),_e[Re]=V(A[Re],A[ge],A[de]);Y.push(_e),Se=Se.concat(_e)}for(let K=0;K<m;K++){let X=K/m,A=f*Math.cos(X*Math.PI/2),Re=g*Math.sin(X*Math.PI/2)+v;for(let ne=0,ge=F.length;ne<ge;ne++){let de=G(F[ne],ae[ne],Re);he(de.x,de.y,-A)}for(let ne=0,ge=C.length;ne<ge;ne++){let de=C[ne];_e=Y[ne];for(let ke=0,be=de.length;ke<be;ke++){let w=G(de[ke],_e[ke],Re);he(w.x,w.y,-A)}}}let Oe=g+v;for(let K=0;K<O;K++){let X=d?G(y[K],Se[K],Oe):y[K];x?(R.copy(D.normals[0]).multiplyScalar(X.x),T.copy(D.binormals[0]).multiplyScalar(X.y),P.copy(b[0]).add(R).add(T),he(P.x,P.y,P.z)):he(X.x,X.y,0)}for(let K=1;K<=h;K++)for(let X=0;X<O;X++){let A=d?G(y[X],Se[X],Oe):y[X];x?(R.copy(D.normals[K]).multiplyScalar(A.x),T.copy(D.binormals[K]).multiplyScalar(A.y),P.copy(b[K]).add(R).add(T),he(P.x,P.y,P.z)):he(A.x,A.y,u/h*K)}for(let K=m-1;K>=0;K--){let X=K/m,A=f*Math.cos(X*Math.PI/2),Re=g*Math.sin(X*Math.PI/2)+v;for(let ne=0,ge=F.length;ne<ge;ne++){let de=G(F[ne],ae[ne],Re);he(de.x,de.y,u+A)}for(let ne=0,ge=C.length;ne<ge;ne++){let de=C[ne];_e=Y[ne];for(let ke=0,be=de.length;ke<be;ke++){let w=G(de[ke],_e[ke],Re);x?he(w.x,w.y+b[h-1].y,b[h-1].x+A):he(w.x,w.y,u+A)}}}q(),ie();function q(){let K=i.length/3;if(d){let X=0,A=O*X;for(let Re=0;Re<j;Re++){let ne=U[Re];De(ne[2]+A,ne[1]+A,ne[0]+A)}X=h+m*2,A=O*X;for(let Re=0;Re<j;Re++){let ne=U[Re];De(ne[0]+A,ne[1]+A,ne[2]+A)}}else{for(let X=0;X<j;X++){let A=U[X];De(A[2],A[1],A[0])}for(let X=0;X<j;X++){let A=U[X];De(A[0]+O*h,A[1]+O*h,A[2]+O*h)}}n.addGroup(K,i.length/3-K,0)}function ie(){let K=i.length/3,X=0;we(F,X),X+=F.length;for(let A=0,Re=C.length;A<Re;A++){let ne=C[A];we(ne,X),X+=ne.length}n.addGroup(K,i.length/3-K,1)}function we(K,X){let A=K.length;for(;--A>=0;){let Re=A,ne=A-1;ne<0&&(ne=K.length-1);for(let ge=0,de=h+m*2;ge<de;ge++){let ke=O*ge,be=O*(ge+1),w=X+Re+ke,M=X+ne+ke,B=X+ne+be,Z=X+Re+be;ze(w,M,B,Z)}}}function he(K,X,A){l.push(K),l.push(X),l.push(A)}function De(K,X,A){Ne(K),Ne(X),Ne(A);let Re=i.length/3,ne=_.generateTopUV(n,i,Re-3,Re-2,Re-1);Qe(ne[0]),Qe(ne[1]),Qe(ne[2])}function ze(K,X,A,Re){Ne(K),Ne(X),Ne(Re),Ne(X),Ne(A),Ne(Re);let ne=i.length/3,ge=_.generateSideWallUV(n,i,ne-6,ne-3,ne-2,ne-1);Qe(ge[0]),Qe(ge[1]),Qe(ge[3]),Qe(ge[1]),Qe(ge[2]),Qe(ge[3])}function Ne(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function Qe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Hl[i.type]().fromJSON(i)),new s(n,e.options)}},kv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-g),new se(v,1-p)]:[new se(o,1-l),new se(h,1-u),new se(f,1-g),new se(m,1-p)]}};function Fv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class s extends Wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let v=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zt=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ov(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ws=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends ws{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,o=2*t-n;break;case Qc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=e,l=2*n-t;break;case Qc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+_*a[c+D]+b*a[l+D]+x*a[u+D];return r}},Yl=class extends ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Zl=class extends ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Ov(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===no,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=_l;var zi=class extends _n{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Qr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends _n{};Jl.prototype.ValueTypeName="color";var jl=class extends _n{};jl.prototype.ValueTypeName="number";var Kl=class extends ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends _n{InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Qr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends _n{};Ql.prototype.ValueTypeName="vector";var ec=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Bv=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:Bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Do=new yt,Kh=new L,Qh=new L,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eu=new yt,$s=new L,Uo=new L,nc=class extends Ea{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),Uo.copy(n.position),Uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uo),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}},Ts=class extends hr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ic=class extends Ea{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=tu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function tu(){return performance.now()}var xc="\\[\\]\\.:\\/",Vv=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",Hv="[^"+xc.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",yc),$v=/(WCOD+)?/.source.replace("WCOD",Hv),qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),Xv=new RegExp("^"+Gv+$v+qv+Wv+"$"),Yv=["material","materials","bones","map"],sc=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(e){let t=Xv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=sc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var nu=new yt,Aa=class{constructor(e,t,n=0,i=1/0){this.ray=new sa(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nu),this}intersectObject(e,t=!0,n=[]){return rc(e,this,n,t),n.sort(iu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)rc(e[i],this,n,t);return n.sort(iu),n}};function iu(s,e){return s.distance-e.distance}function rc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)rc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);var je=(s,e=document)=>e.querySelector(s),Pt=(s,e=document)=>[...e.querySelectorAll(s)],Xt=(s,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${s}"/></svg>`,Iu={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},bc='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path class="talk-w1" d="M16.5 6.5a3.5 3.5 0 0 1 0 4"/><path class="talk-w2" d="M19 4.5a7 7 0 0 1 0 8"/></svg>';function Zv(){if(je("#i-play"))return;let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.innerHTML=Object.entries(Iu).map(([t,n])=>`<symbol id="i-${t}" viewBox="0 0 24 24">${n}</symbol>`).join(""),document.body.prepend(e)}function Jv(){let s=(e,t)=>Pt(e).forEach(n=>{let i=n.querySelector("svg");i&&(i.outerHTML=Xt(t))});Pt("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=bc}),s(".nci-prev, #nc-prev","prev"),s(".nci-next, #nc-next","next"),s(".nci-stop, #nc-stop","stop"),s(".narr-text-btn","text"),s(".gear-btn","gear"),Pt(".nci-toggle, #nc-toggle").forEach(e=>{Pt("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",Xt("pause","i-pause")+Xt("play","i-play"))}),Pt("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var jv={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function Pu(s){for(let e of[...s.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",i="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=jv[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(i="forward",t=t.slice(0,a.index)),!n&&!i)continue;let o=document.createElement("span");o.innerHTML=(n?Xt(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),i){let c=document.createElement("span");c.innerHTML=(t?" ":"")+Xt(i),l.push(...c.childNodes)}e.replaceWith(...l)}}function _c(s){if(s.nodeType!==1&&(s=s.parentElement),!s)return;let e=s.closest("button");e&&Pu(e),s.querySelectorAll&&s.querySelectorAll("button").forEach(Pu)}function Du(s,e){Zv(),Jv(),_c(document.body),new MutationObserver(I=>{for(let U of I)U.type==="characterData"?_c(U.target):U.addedNodes.forEach(F=>{(F.nodeType===1||F.parentElement&&F.parentElement.closest("button"))&&_c(F)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=je("#side-nav"),i=je("#nav-tabs"),r=je("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${bc}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${Xt("more")}</button></div>`),i.setAttribute("aria-label","Sections de la formation"),i.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${Xt("close")}</button></div><p class="nd-title">${e.title||""}</p>`),i.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.png" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let I=je(`.tabs button[data-tab="${e.machine}"] .ico`);return I?I.innerHTML:Xt("gear")})(),o=(()=>{let I=je(`.tabs button[data-tab="${e.practice}"] .ico`);return I?I.innerHTML:Xt("gamepad")})(),l=(()=>{let I=je('.tabs button[data-tab="home"] .ico');return I?I.innerHTML:""})(),c=I=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Iu[I]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${bc}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${Xt("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${Xt("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${Xt("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${Xt("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${Xt("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${Xt("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(je(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=je("#m-sheet"),u=je("#ab-more"),d=je("#narr-dock"),f=je("#nc-inline"),g=f?{parent:f.parentNode,next:f.nextSibling}:null,v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,m=()=>{let I=je(".menu-main");I&&s.mode==="menu"&&I.scrollTo({top:0,behavior:v()?"auto":"smooth"})},p=I=>{t.classList.toggle("nav-open",I),r.setAttribute("aria-expanded",String(I)),I&&(i.tabIndex=-1,i.focus({preventScroll:!0}))},_=I=>{let U=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",I),h.hidden=!I,u.setAttribute("aria-expanded",String(I)),I?(b(),h.tabIndex=-1,h.focus({preventScroll:!0})):U&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(s.setNavOpen){let I=s.setNavOpen.bind(s);s.setNavOpen=U=>{I(U),p(U)}}function b(){let I=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==I&&t.classList.toggle("phone-ui",I);let U=je(".tabs button[data-tab].active"),F=je(".ab-sec",n),G=je(".ab-kicker",n);if(U){let X=(je(".step-n",U)||{}).textContent||"",A=[...U.childNodes].filter(ge=>ge.nodeType===3).map(ge=>ge.textContent).join("").trim(),Re=Pt(".tabs button[data-tab] .step-n").filter(ge=>/\d/.test(ge.textContent)).length;F.textContent!==A&&(F.textContent=A);let ne=X?`\xC9tape ${X} sur ${Re}`:e.kicker;G.textContent!==ne&&(G.textContent=ne)}else s.currentTab==="help"&&F.textContent!=="Outils et r\xE9glages"&&(F.textContent="Outils et r\xE9glages",G.textContent=e.kicker);let O=Pt(".tabs button[data-tab]").filter(X=>X.dataset.tab!=="home"),j=O.length?Math.round(100*O.filter(X=>X.classList.contains("visited")).length/O.length):0,V=je(".ab-prog",n);V.getAttribute("aria-valuenow")!==String(j)&&(V.setAttribute("aria-valuenow",String(j)),V.firstElementChild.style.width=`${j}%`);let ae=U?U.dataset.tab:s.currentTab,Y=ae==="home"||ae===e.machine||ae==="help"?ae:e.practiceTabs.includes(ae)?e.practice:"cours";Pt("#m-tabbar [data-tb]").forEach(X=>{let A=X.dataset.tb===Y;X.classList.contains("on")!==A&&(X.classList.toggle("on",A),A?X.setAttribute("aria-current","page"):X.removeAttribute("aria-current"))});let _e=je("#voice-btn"),Se=_e?!_e.classList.contains("off"):!1;Pt(".ab-voice").forEach(X=>{X.classList.contains("off")===Se&&(X.classList.toggle("off",!Se),X.setAttribute("aria-pressed",String(Se)))}),Pt(".ms-voice").forEach(X=>{X.getAttribute("aria-checked")!==String(Se)&&X.setAttribute("aria-checked",String(Se))});let Oe=je("#mode-badge"),q=Oe?/Individuel/.test(Oe.textContent):!1,ie=q?"Individuel":"En classe",we=q?"L'\xE9l\xE8ve ouvre les \xE9tapes dans l'ordre.":"Toutes les \xE9tapes sont ouvertes.";Pt(".ms-mode .ms-val").forEach(X=>{X.textContent!==ie&&(X.textContent=ie)}),Pt(".ms-mode .ms-mode-sub").forEach(X=>{X.textContent!==we&&(X.textContent=we)});let he=je("#menu .tt-pct");he&&Pt(".ms-pct").forEach(X=>{X.innerHTML!==he.innerHTML&&(X.innerHTML=he.innerHTML)});let De=je("#menu .tt-a-down"),ze=je("#menu .tt-a-up");Pt(".ms-a-down").forEach(X=>{De&&X.disabled!==De.disabled&&(X.disabled=De.disabled)}),Pt(".ms-a-up").forEach(X=>{ze&&X.disabled!==ze.disabled&&(X.disabled=ze.disabled)});let Ne=!1,Qe=je(".menu-main"),K=je("#menu");if(I&&s.mode==="menu"&&K&&!K.classList.contains("hidden")&&Qe){let X=je(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");X&&X.offsetParent!==null&&(Ne=X.getBoundingClientRect().bottom>Qe.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Ne&&t.classList.toggle("ab-top",Ne),x(I)}function x(I){if(!f)return;let U=s.mode==="menu"&&!je("#menu").classList.contains("hidden"),F=I?je(".ab-actions",n):U?g.parent:d,G=!f.classList.contains("hidden");d.classList.contains("on")!==(F===d&&G)&&d.classList.toggle("on",F===d&&G),f.parentNode!==F&&(F===g.parent?F.insertBefore(f,g.next):F.insertBefore(f,F.firstChild));let O=f.classList.contains("paused");if(Pt(".voice-btn, .ab-voice").forEach(j=>{let V=G&&!O;j.classList.contains("speaking")!==V&&j.classList.toggle("speaking",V)}),F===d&&G){let j="",V=je("#xp-right");if(s.mode==="explore"&&V&&V.offsetParent!==null){let ae=V.getBoundingClientRect(),Y=d.getBoundingClientRect();ae.width>0&&ae.top<Y.bottom+6&&ae.left<Y.right+6&&ae.right>Y.left-6&&(j=`${Math.round(innerWidth-ae.left+12)}px`)}d.style.right!==j&&(d.style.right=j)}}let D=0,T=()=>{D||(D=requestAnimationFrame(()=>{D=0,b()}))},R=new MutationObserver(T);R.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let P=je("#menu .top-tools");P&&R.observe(P,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",T);let S=je(".menu-main");S&&S.addEventListener("scroll",T,{passive:!0}),Pt("[data-nav-close]").forEach(I=>I.addEventListener("click",()=>s.setNavOpen?s.setNavOpen(!1):p(!1))),u.addEventListener("click",I=>{I.stopPropagation(),p(!1),_(!t.classList.contains("sheet-open"))}),je("#m-scrim").addEventListener("click",()=>{s.setNavOpen?s.setNavOpen(!1):p(!1),_(!1)}),Pt("[data-sheet-close]",h).forEach(I=>I.addEventListener("click",()=>_(!1))),document.addEventListener("keydown",I=>{I.key==="Escape"&&t.classList.contains("sheet-open")&&(I.stopPropagation(),_(!1))},!0),je(".ab-title",n).addEventListener("click",m),Pt("#m-tabbar [data-tb]").forEach(I=>I.addEventListener("click",U=>{U.stopPropagation(),_(!1);let F=I.dataset.tb;if(F==="cours"){let G=!t.classList.contains("nav-open");s.setNavOpen?s.setNavOpen(G):p(G);return}if(s.setNavOpen?s.setNavOpen(!1):p(!1),F===s.currentTab&&s.mode==="menu"){m();return}s.selectTab(F)}));let y=(I,U,F)=>{let G=null,O=0;U.style.touchAction="none",U.addEventListener("pointerdown",V=>{V.target.closest("button")||V.button>0||(G=V.clientY,O=0,I.style.transition="none",U.setPointerCapture(V.pointerId))}),U.addEventListener("pointermove",V=>{G!=null&&(O=Math.max(0,V.clientY-G),I.style.transform=`translateY(${O}px)`)});let j=()=>{G!=null&&(G=null,I.style.transition="",I.style.transform="",O>70&&F())};U.addEventListener("pointerup",j),U.addEventListener("pointercancel",j)},C=()=>s.setNavOpen?s.setNavOpen(!1):p(!1);if(y(h,je(".ms-grip",h),()=>_(!1)),y(h,je(".ms-head",h),()=>_(!1)),y(i,je(".nd-grip",i),C),y(i,je(".nd-head",i),C),S&&e.slide){let I=null,U=null;S.addEventListener("touchstart",G=>{U=G.target.closest(".sec-slide");let O=G.touches.length===1?G.touches[0].clientX:-1;I=U&&O>24&&O<innerWidth-24&&!G.target.closest("button, a, input, select")?{x:O,y:G.touches[0].clientY,dir:null}:null},{passive:!0}),S.addEventListener("touchmove",G=>{if(!I||G.touches.length!==1)return;let O=G.touches[0].clientX-I.x,j=G.touches[0].clientY-I.y;!I.dir&&Math.hypot(O,j)>8&&(I.dir=Math.abs(O)>Math.abs(j)?"x":"y"),!(I.dir!=="x"||v())&&(U.style.transition="none",U.style.transform=`translateX(${O}px)`)},{passive:!0});let F=G=>{if(!I)return;let O=G.changedTouches&&G.changedTouches[0],j=O?O.clientX-I.x:0,V=O?O.clientY-I.y:0;I=null,U.style.transition=v()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",U.style.transform="",Math.abs(j)>=50&&Math.abs(j)>=1.5*Math.abs(V)&&e.slide(j<0?1:-1)};S.addEventListener("touchend",F,{passive:!0}),S.addEventListener("touchcancel",F,{passive:!0})}return b(),{sync:b,setSheet:_}}var Ia=class extends Ss{constructor(){super();let e=new rn;e.deleteAttribute("uv");let t=new zt({side:Bt}),n=new zt,i=new Ts(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Be(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Be(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Be(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Be(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Be(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Be(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Be(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Be(e,Ls(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Be(e,Ls(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Be(e,Ls(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Be(e,Ls(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Be(e,Ls(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Be(e,Ls(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ls(s){let e=new mi;return e.color.setScalar(s),e}var Da="0.3.0";var re={yel:14723085,dark:3027511,grey:5988712,steel:10133670,rod:14672870,tire:1842721,glass:10470614,red:13643823,orange:16747034,black:1316376,seat:3356476,light:16052704};var At={px:.9,py:2.2,len:2.85,a0:-35.4*Math.PI/180,a1:48*Math.PI/180},Pn=1.65,Oi=1.12,dr=.8,Bi=class{constructor(e){this.parts={},this.wheels=[],this.root=new bt,e.add(this.root),this.rear=new bt,this.root.add(this.rear),this.front=new bt,this.root.add(this.front),this.state={lift:.08,curl:.25,steer:0},this.buildRear(),this.buildFront(),this.buildArm(),this.buildBucket(),this.buildLinkage(),this.buildSteering(),this.beaconOn=!0,this.update(this.state,0)}mat(e,t={}){var n,i,r,a,o;return new zt({color:e,roughness:(n=t.roughness)!=null?n:.62,metalness:(i=t.metalness)!=null?i:.15,transparent:!!t.transparent,opacity:(r=t.opacity)!=null?r:1,emissive:(a=t.emissive)!=null?a:0,side:t.side||An,depthWrite:(o=t.depthWrite)!=null?o:!0})}reg(e,...t){e&&(this.parts[e]=this.parts[e]||[]).push(...t)}add(e,t,n,i,r=0,a=0,o=0,l={}){let c=new Be(e,this.mat(t,l));return c.position.set(r,a,o),c.castShadow=l.shadow!==!1,c.receiveShadow=!0,i.add(c),this.reg(n,c),c}box(e,t,n,i,r,a,o,l,c,h){return this.add(new rn(e,t,n),i,r,a,o,l,c,h)}cyl(e,t,n,i,r,a,o,l,c="y",h={}){var d;let u=this.add(new gi((d=h.r2)!=null?d:e,e,t,h.seg||20),n,i,r,a,o,l,h);return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u}plate(e,t,n,i,r,a,o={}){let l=new Es(e.map(([h,u])=>new se(h,u))),c=new cr(l,{depth:t,bevelEnabled:!1});return c.translate(0,0,-t/2),this.add(c,n,i,r,0,0,a,o)}strip(e,t,n,i,r,a,o){let l=t[0]-e[0],c=t[1]-e[1],h=Math.hypot(l,c),u=this.box(h+.02,i,n,r,a,o,(e[0]+t[0])/2,(e[1]+t[1])/2,0);return u.rotation.z=Math.atan2(c,l),u}cylinder(e,t,n,i,r,a=re.yel){let o=new bt;r.add(o);let l=n*.92,c=n*.92,h=this.cyl(e,l,a,i,o,0,l/2,0),u=this.cyl(t,c,re.rod,i,o,0,0,0,"y",{metalness:.7,roughness:.28}),d=this.cyl(e*.9,e*1.6,re.dark,i,o,0,0,0,"z"),f=this.cyl(t*1.3,e*1.4,re.dark,i,o,0,0,0,"z"),g=new L(0,1,0),v=new L;return{g:o,set(m,p){v.set(p.x-m.x,p.y-m.y,p.z-m.z);let _=v.length();v.normalize(),o.position.copy(m),o.quaternion.setFromUnitVectors(g,v),u.position.y=_-c/2,f.position.y=_,d.rotation.set(Math.PI/2,0,0),f.rotation.set(Math.PI/2,0,0)}}}wheel(e,t,n){let i=new bt;i.position.set(t,dr,n),e.add(i),this.wheels.push(i);let r=[],a=.31;for(let c=0;c<=12;c++){let h=-Math.PI/2+c/12*Math.PI;r.push(new se(.62+Math.cos(h)*.18,Math.sin(h)*a))}r.unshift(new se(.45,-a)),r.push(new se(.45,a));let o=this.add(new ya(r,40),re.tire,"roues",i,0,0,0,{roughness:.92});o.rotation.x=Math.PI/2;for(let c=0;c<22;c++){let h=c/22*Math.PI*2;for(let u of[-1,1]){let d=this.box(.16,.06,.3,re.tire,"roues",i,Math.cos(h)*.79,Math.sin(h)*.79,u*.15,{roughness:.95,shadow:!1});d.rotation.z=h+Math.PI/2,d.rotation.y=u*.45}}let l=Math.sign(n);this.cyl(.45,.5,re.yel,"roues",i,0,0,0,"z"),this.cyl(.2,.52,re.dark,"roues",i,0,0,l*.02,"z");for(let c=0;c<10;c++){let h=c/10*Math.PI*2;this.cyl(.025,.06,re.steel,"roues",i,Math.cos(h)*.3,Math.sin(h)*.3,l*.26,"z",{metalness:.6})}return i}buildRear(){let e=this.rear;for(let h of[-.45,.45])this.plate([[-3.15,.55],[-.15,.75],[-.15,1.35],[-3.15,1.15]],.1,re.yel,"chassisAr",e,h);this.box(.9,.12,1,re.dark,"chassisAr",e,-.55,1.36,0);let t=this.plate([[-3.12,1.1],[-1.4,1.2],[-1.4,2.05],[-1.6,2.28],[-2.95,2.25],[-3.12,2.05]],1.56,re.yel,"capot",e,0);for(let h of[-.79,.79])for(let u=0;u<5;u++)this.box(1.1,.025,.02,re.dark,"capot",e,-2.35,1.42+u*.13,h);this.box(.04,.7,1.2,re.dark,"capot",e,-3.13,1.65,0);for(let h=0;h<6;h++)this.box(.05,.03,1.1,re.grey,"capot",e,-3.15,1.38+h*.11,0);this.plate([[-3.42,.42],[-3.05,.42],[-3.05,1.35],[-3.25,1.4],[-3.42,1.25]],2.1,re.dark,"contrepoids",e,0,{roughness:.75}),this.box(.05,.12,.3,re.red,"contrepoids",e,-3.44,1.05,-.85),this.box(.05,.12,.3,re.red,"contrepoids",e,-3.44,1.05,.85),this.box(.1,.14,.2,re.black,"alarmeRecul",e,-3.47,.62,.45),this.cyl(.05,.02,re.grey,"alarmeRecul",e,-3.53,.62,.45,"x"),this.cyl(.07,.75,re.black,"echappement",e,-2.55,2.62,.38,"y",{metalness:.4}),this.cyl(.12,.35,re.dark,"echappement",e,-2.05,2.42,-.38),this.cyl(.14,.05,re.black,"echappement",e,-2.05,2.62,-.38);for(let h of[-1,1]){this.box(1.7,.05,.72,re.yel,"chassisAr",e,-Pn,1.78,h*Oi),this.box(.05,.45,.72,re.yel,"chassisAr",e,-Pn-.85,1.55,h*Oi),this.cyl(.02,1.2,re.yel,"marchepied",e,-2.3,2.38,h*.72,"x");for(let u of[-2.85,-1.75])this.cyl(.02,.12,re.yel,"marchepied",e,u,2.32,h*.72)}let n=new bt;n.position.set(-Pn,dr,0),e.add(n),this.rearAxle=n,this.cyl(.17,2,re.dark,"essieuAr",n,0,0,0,"z"),this.box(.5,.42,.55,re.dark,"essieuAr",n,0,.02,0),this.cyl(.11,.9,re.grey,"essieuAr",e,-Pn,1.12,0,"x",{metalness:.5}),this.wheel(n,0,-Oi).position.y=0,this.wheel(n,0,Oi).position.y=0;let i=new bt;e.add(i),this.box(1.5,.12,1.5,re.dark,"cabine",i,-.82,1.44,0);let r=[[-1.5,-.7],[-1.5,.7],[-.14,-.7],[-.14,.7]];for(let[h,u]of r)this.box(.09,1.95,.09,re.dark,"cabine",i,h,2.47,u);this.box(.07,1.9,.07,re.dark,"cabine",i,-.92,2.47,-.7),this.box(1.62,.14,1.6,re.yel,"cabine",i,-.82,3.5,0),this.box(1.48,.06,1.48,re.dark,"cabine",i,-.82,3.42,0);let a={transparent:!0,opacity:.32,roughness:.1,metalness:.1,depthWrite:!1,shadow:!1};this.box(.02,1.85,1.36,re.glass,"cabine",i,-.12,2.47,0,a),this.box(.02,1.85,1.36,re.glass,"cabine",i,-1.52,2.47,0,a),this.box(1.34,1.85,.02,re.glass,"cabine",i,-.82,2.47,.7,a),this.box(1.34,1.85,.02,re.glass,"cabine",i,-.82,2.47,-.7,a),this.box(.04,.04,.3,re.dark,"cabine",i,-.55,2.4,-.73),this.box(.5,.12,.5,re.seat,"cabine",i,-1,1.98,0),this.box(.12,.72,.5,re.seat,"cabine",i,-1.25,2.38,0).rotation.z=-.15,this.box(.04,.04,.42,re.red,"cabine",i,-.82,2.08,0);let o=this.cyl(.04,.7,re.black,"cabine",i,-.42,2.12,0);o.rotation.z=.5;let l=this.add(new ba(.19,.025,8,24),re.black,"cabine",i,-.58,2.42,0);l.rotation.set(0,Math.PI/2,0),l.rotateX(-.55),this.box(.5,.5,.2,re.dark,"cabine",i,-.95,1.75,.5);let c=this.cyl(.02,.18,re.black,"cabine",i,-.82,2.08,.52);c.rotation.z=.1;for(let h=0;h<3;h++)this.box(.42,.04,.2,re.dark,"marchepied",e,-.62,.42+h*.36,-.98);for(let h of[-.85,-.38])this.box(.04,1.1,.04,re.dark,"marchepied",e,h,.88,-.98);this.cyl(.02,1.1,re.yel,"marchepied",i,-1.55,2.45,-.75),this.cyl(.02,1.1,re.yel,"marchepied",i,-.08,2.45,-.78);for(let h of[-1,1]){let u=this.cyl(.015,.5,re.black,"retros",i,-.08,3.1,h*.95,"z");this.box(.04,.32,.2,re.black,"retros",i,-.02,2.95,h*1.22),this.box(.01,.28,.17,12572386,"retros",i,.005,2.95,h*1.22,{metalness:.8,roughness:.1})}for(let h of[-1,1])this.box(.12,.12,.2,re.black,"phares",i,-.05,3.5,h*.6),this.box(.01,.09,.16,re.light,"phares",i,.015,3.5,h*.6,{emissive:6710869}),this.box(.12,.12,.2,re.black,"phares",i,-1.6,3.5,h*.6),this.box(.01,.09,.16,re.light,"phares",i,-1.665,3.5,h*.6,{emissive:6710869}),this.box(.05,.12,.2,re.light,"phares",e,-3.15,2,h*.62,{emissive:4473907});this.cyl(.09,.05,re.black,"gyrophare",i,-.95,3.6,-.45),this.beacon=this.cyl(.075,.15,re.orange,"gyrophare",i,-.95,3.7,-.45,"y",{transparent:!0,opacity:.9}),this.beaconLight=new Ts(16747050,0,6),this.beaconLight.position.set(-.95,3.85,-.45),i.add(this.beaconLight),this.cyl(.035,.85,re.red,"barreArt",e,-.62,1.22,-.53,"x");for(let h of[-1,-.24])this.cyl(.05,.08,re.red,"barreArt",e,h,1.22,-.53,"z");for(let h of[.78,1.38])this.box(.34,.08,.6,re.yel,"articulation",e,-.08,h,0)}buildFront(){let e=this.front;for(let t of[-.45,.45])this.plate([[.05,.78],[2.25,.72],[2.45,.95],[2.4,1.45],[1.35,1.5],[1.2,2.55],[.7,2.95],[.45,2.95],[.45,1.5],[.05,1.4]],.1,re.yel,"chassisAv",e,t);this.box(.3,.1,.9,re.yel,"chassisAv",e,2.35,1.42,0),this.box(.3,.2,.9,re.yel,"chassisAv",e,.6,2.85,0),this.box(1.6,.08,.8,re.dark,"chassisAv",e,1.2,.8,0);for(let t of[.86,1.3])this.box(.34,.08,.5,re.yel,"articulation",e,.12,t,0);for(let t of[.82,1.34])this.cyl(.1,.24,re.steel,"articulation",e,0,t,0,"y",{metalness:.6});this.cyl(.18,2,re.dark,"chassisAv",e,Pn,dr,0,"z"),this.box(.55,.5,.6,re.dark,"chassisAv",e,Pn,dr,0),this.wheel(e,Pn,-Oi),this.wheel(e,Pn,Oi);for(let t of[-1,1]){let n=this.box(1.3,.05,.72,re.yel,"chassisAv",e,Pn-.1,1.74,t*Oi);n.rotation.z=-.1,this.box(.4,.05,.16,re.yel,"chassisAv",e,Pn-.3,1.6,t*.6)}for(let t of[-1,1])this.box(.3,.3,.12,re.yel,"chassisAv",e,1.95,1,t*.56)}buildArm(){let e=this.armG=new bt;e.position.set(At.px,At.py,0),this.front.add(e);let t=At.len;for(let n of[-1,1])this.plate([[-.18,-.2],[.4,-.24],[1.55,-.3],[t-.2,-.18],[t+.12,-.08],[t+.12,.1],[t-.2,.16],[1.55,.32],[.4,.22],[-.18,.2]],.12,re.yel,"bras",e,n*.62),this.cyl(.11,.16,re.steel,"bras",e,0,0,n*.62,"z",{metalness:.6});this.cyl(.13,1.12,re.yel,"bras",e,1.6,.05,0,"z");for(let n of[-1,1])this.box(.3,.42,.12,re.yel,"timonerie",e,1.6,.3,n*.12)}buildBucket(){let e=this.bucketG=new bt;this.front.add(e);let t=3,n=[[.7,1.05],[.36,.95],[.18,.62],[.12,.2],[.14,-.15],[.32,-.45],[1.52,-.52]];for(let r=0;r<n.length-1;r++)this.strip(n[r],n[r+1],t,.035,re.yel,"godet",e);let i=[[.7,1.05],[.36,.95],[.18,.62],[.12,.2],[.14,-.15],[.32,-.45],[1.52,-.52],[1.6,-.48],[.9,.95]];for(let r of[-1,1])this.plate(i,.04,re.yel,"godet",e,r*(t/2));for(let r of[-.9,0,.9])this.strip([.08,-.2],[.12,.62],.08,.1,re.yel,"godet",e);this.strip([1.36,-.545],[1.68,-.53],t-.04,.04,re.grey,"lame",e);for(let r=0;r<8;r++){let a=-1.31+r*.3742857142857143,o=this.add(new jn(.07,.36,4),re.grey,"dents",e,1.82,-.52,a,{metalness:.4});o.rotation.z=-Math.PI/2,o.scale.set(1,1,.55),this.box(.18,.06,.1,re.grey,"dents",e,1.62,-.5,a)}this.box(.08,1.1,1.36,re.dark,"attache",e,.04,.38,0);for(let r of[-1,1])this.box(.18,.2,.08,re.dark,"attache",e,0,0,r*.62),this.box(.18,.2,.08,re.dark,"attache",e,.12,.8,r*.12),this.cyl(.04,.2,re.red,"attache",e,.02,-.1,r*.4,"z");this.cyl(.07,1.4,re.steel,"attache",e,0,0,0,"z",{metalness:.6}),this.cyl(.06,.4,re.steel,"attache",e,.14,.8,0,"z",{metalness:.6}),this.K=new se(.14,.8),this.heapMat=this.mat(9076072,{roughness:1}),this.heapGeo=[],this.heap=new Be(new Wt,this.heapMat),this.heap.castShadow=!0,this.heap.visible=!1,e.add(this.heap)}setFill(e){let t=this.heap;if(t.visible=e>.01,!t.visible)return;let n=Math.max(1,Math.min(25,Math.round(e*20)));if(!this.heapGeo[n]){let i=Math.min(1,n/20),r=Math.max(0,n/20-.8)*1.6,a=-.47+1.15*i,o=d=>1.62-.92*(d+.5)/1.55,l=d=>d<-.15?.32-(d+.45)*.6:.2,c=[[l(-.44),-.44],[1.55,-.5],[o(a),a],[(o(a)+l(a))/2,a+r],[l(a),a]],h=new Es(c.map(([d,f])=>new se(d,f))),u=new cr(h,{depth:2.84,bevelEnabled:!1});u.translate(0,0,-1.42),this.heapGeo[n]=u}t.geometry=this.heapGeo[n]}static bucketPoint(e,t,n,i){let r=At.a0+(At.a1-At.a0)*Math.max(0,Math.min(1,e)),a=At.px+At.len*Math.cos(r),o=At.py+At.len*Math.sin(r),l=Math.cos(t),c=Math.sin(t);return{x:a+n*l-i*c,y:o+n*c+i*l}}roll(e){for(let t of this.wheels)t.rotation.z-=e/dr}buildLinkage(){let e=this.front;this.crank=new bt,e.add(this.crank),this.r1=.55,this.r2=.62,this.box(this.r1+this.r2+.2,.22,.14,re.yel,"timonerie",this.crank,(this.r1-this.r2)/2,0,0),this.cyl(.08,.3,re.steel,"timonerie",this.crank,0,0,0,"z",{metalness:.6}),this.link=this.box(1,.13,.12,re.yel,"timonerie",e,0,0,0),this.liftCyl=[-1,1].map(t=>({s:t,c:this.cylinder(.11,.06,1.25,"verinLevage",e)})),this.tiltCyl=this.cylinder(.12,.065,1.2,"verinCavage",e),this.Lk=null}buildSteering(){this.steerCyl=[-1,1].map(e=>({s:e,c:this.cylinder(.08,.045,.95,"verinsDir",this.root)}))}armPoint(e,t){let n=this.armG.rotation.z;return new se(At.px+e*Math.cos(n)-t*Math.sin(n),At.py+e*Math.sin(n)+t*Math.cos(n))}update(e,t=0){this.state=e;let n=Math.max(0,Math.min(1,e.lift)),i=At.a0+(At.a1-At.a0)*n;this.armG.rotation.z=i;let r=this.armPoint(At.len,0);this.bucketG.position.set(r.x,r.y,0),this.bucketG.rotation.z=e.curl;let a=this.armPoint(1.6,.38),o=Math.cos(e.curl),l=Math.sin(e.curl),c=new se(r.x+this.K.x*o-this.K.y*l,r.y+this.K.x*l+this.K.y*o);if(this.Lk===null){let _=Math.atan2(c.y-a.y,c.x-a.x)-1.1;this.Lk=Math.hypot(a.x+this.r1*Math.cos(_)-c.x,a.y+this.r1*Math.sin(_)-c.y),this.phi=_}let h=Math.hypot(c.x-a.x,c.y-a.y),u=this.r1,d=this.Lk,f=this.phi;if(h<u+d&&h>Math.abs(u-d)){let _=Math.atan2(c.y-a.y,c.x-a.x),b=Math.acos((u*u+h*h-d*d)/(2*u*h)),x=_-b,D=_+b,T=R=>Math.abs(Math.atan2(Math.sin(R-this.phi),Math.cos(R-this.phi)));f=T(x)<=T(D)?x:D}this.phi=f,this.crank.position.set(a.x,a.y,0),this.crank.rotation.z=f;let g=new se(a.x+u*Math.cos(f),a.y+u*Math.sin(f)),v=new L(a.x-this.r2*Math.cos(f),a.y-this.r2*Math.sin(f),0);this.link.position.set((g.x+c.x)/2,(g.y+c.y)/2,0),this.link.scale.x=Math.hypot(c.x-g.x,c.y-g.y),this.link.rotation.z=Math.atan2(c.y-g.y,c.x-g.x),this.tiltCyl.set(new L(.6,2.9,0),v);for(let{s:_,c:b}of this.liftCyl){let x=this.armPoint(1.2,-.28);b.set(new L(1.95,1,_*.62),new L(x.x,x.y,_*.62))}this.front.rotation.y=e.steer;let m=(_,b,x)=>new L(_*Math.cos(e.steer)+x*Math.sin(e.steer),b,-_*Math.sin(e.steer)+x*Math.cos(e.steer));for(let{s:_,c:b}of this.steerCyl)b.set(new L(-.85,1.05,_*.52),m(.55,1.05,_*.6));let p=this.beaconOn&&Math.floor(t*3)%2===0;this.beacon.material.emissive.setHex(p?16738816:0),this.beaconLight.intensity=p?2.5:0}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let i of n){let r=i.material;if(!r||!r.emissive)continue;r.userData.base===void 0&&(r.userData.base=r.emissive.getHex());let a=e&&e!=="chargeur"&&t===e;r.emissive.setHex(a?2850768:r.userData.base),r.emissiveIntensity=a?.6:1}}bounds(e){let t=new Jn;return(e==="chargeur"?[this.root]:this.parts[e]||[]).forEach(i=>t.expandByObject(i)),t}partCenter(e){let t=this.bounds(e);return t.isEmpty()?new L(0,1.8,0):t.getCenter(new L)}partSize(e){let t=this.bounds(e);return t.isEmpty()?6:t.getSize(new L).length()}};var In=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"S\xE9curit\xE9",icon:"securite",goal:"Reconna\xEEtre les risques",min:45,lead:"Objectif : reconna\xEEtre les risques li\xE9s au chargeur sur roues et appliquer les r\xE8gles de pr\xE9vention.",voice:"\xC9tape 1 : la s\xE9curit\xE9. Objectif : reconna\xEEtre les risques li\xE9s au chargeur sur roues, et appliquer les r\xE8gles de pr\xE9vention. Chaque vignette pr\xE9sente un risque, puis les r\xE8gles. Regardez l'image : elle montre la situation."},{tab:"discover",n:2,title:"Le chargeur",icon:"chargeur",goal:"Conna\xEEtre ses pi\xE8ces",min:30,lead:"Objectif : nommer les pi\xE8ces essentielles du chargeur sur roues et savoir \xE0 quoi elles servent.",voice:"\xC9tape 2 : le chargeur. Objectif : nommer les pi\xE8ces du chargeur sur roues, et savoir \xE0 quoi elles servent. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le chargeur. Les boutons sous la vue font bouger le bras, le godet et l'articulation."},{tab:"tech",n:3,title:"Techniques de travail",icon:"godet",goal:"Travailler avec m\xE9thode",min:45,lead:"Objectif : appliquer les m\xE9thodes de travail s\xE9curitaires avec le godet, les fourches et le bras de manutention.",voice:"\xC9tape 3 : les techniques de travail. Objectif : appliquer les m\xE9thodes de travail s\xE9curitaires avec le godet, les fourches et le bras de manutention. Chaque vignette pr\xE9sente une t\xE2che courante et la bonne m\xE9thode."},{tab:"stab",n:4,title:"Stabilit\xE9 et charge",icon:"balance",goal:"Respecter la charge nominale",min:30,lead:"Objectif : expliquer la charge de basculement et la charge nominale, et reconna\xEEtre ce qui r\xE9duit la stabilit\xE9.",voice:"\xC9tape 4 : la stabilit\xE9 et la charge nominale. Objectif : expliquer la charge de basculement et la charge nominale, et reconna\xEEtre ce qui r\xE9duit la stabilit\xE9. Changez les r\xE9glages des sch\xE9mas et observez le r\xE9sultat."},{tab:"dash",n:5,title:"Poste de conduite",icon:"tableau",goal:"Lire les voyants et les commandes",min:30,lead:"Objectif : reconna\xEEtre les voyants, les interrupteurs et les commandes du poste de conduite, et savoir quoi faire quand un voyant s'allume.",voice:"\xC9tape 5 : le poste de conduite. Objectif : reconna\xEEtre les voyants, les interrupteurs et les commandes, et savoir quoi faire quand un voyant s'allume. Touchez un symbole pour lire sa fonction."},{tab:"synth",n:6,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",min:25,lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 6 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les dix r\xE8gles d'or. V\xE9rifiez si vous \xEAtes pr\xEAt, et voyez la suite : la pratique sur un vrai chargeur, avec votre formateur."},{tab:"ex",n:7,title:"V\xE9rification journali\xE8re",icon:"inspection",practice:!0,goal:"Inspecter avant le quart",min:15,lead:"Objectif : faire le tour du chargeur avant le quart de travail et reconna\xEEtre une d\xE9fectuosit\xE9.",voice:"La v\xE9rification journali\xE8re. Avant chaque quart de travail, faites le tour du chargeur. Pour chaque point, lisez le constat et d\xE9cidez s'il est conforme ou d\xE9fectueux. Un chargeur d\xE9fectueux ne doit pas \xEAtre utilis\xE9."},{tab:"drive",n:8,title:"Conduite libre",icon:"conduite",practice:!0,goal:"Pratiquer le cycle de chargement",min:30,lead:"Objectif : pratiquer au simulateur le cycle de travail : remplir le godet au tas, le transporter bas, le vider dans le camion.",voice:"La conduite libre. Dans la cour, remplissez le godet au tas de gravier. Transportez la charge avec le godet bas. Videz le godet dans la benne du camion ou dans l'aire de d\xE9p\xF4t. Le tableau \xC9quilibre montre la stabilit\xE9 du chargeur. Le simulateur ne remplace pas la pratique sur un vrai chargeur, avec votre formateur."}],Mc=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais conduit de chargeur sur roues.",student:!0,path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 conduit un chargeur ou une autre machine lourde.",student:!0,path:"Chaque \xE9tape commence par son quiz. Si vous manquez des questions, consultez les vignettes de l'\xE9tape, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"Je conduis un chargeur depuis plusieurs ann\xE9es.",student:!1,path:"Faites d'abord le quiz de r\xE9vision sur toute la mati\xE8re. Ensuite, revoyez les \xE9tapes o\xF9 vous avez fait des erreurs.",start:"Faire le quiz de r\xE9vision"},{id:"enseignant",t:"Je suis formateur",d:"J'anime la formation en classe.",student:!1,path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],Sc=s=>Mc.find(e=>e.id===s)||null,Uu=6,Vi=s=>In.find(e=>e.tab===s),Nu="Bienvenue dans la formation sur la conduite s\xE9curitaire du chargeur sur roues. Le chargeur est lourd, articul\xE9, et son godet peut lever plusieurs tonnes. La formation pr\xE9sente les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du chargeur, les techniques de travail, la stabilit\xE9, le poste de conduite et la v\xE9rification journali\xE8re. Elle vous pr\xE9pare \xE0 la pratique sur un vrai chargeur, avec votre formateur.",zu=[{t:"Formation et manuel de l'op\xE9rateur",w:"Formation",ill:"manuel",d:"Un op\xE9rateur qui ne conna\xEEt pas la machine fait des **erreurs de commande**. Chaque mod\xE8le a ses commandes et ses limites.",p:["L'employeur doit vous **former** et vous **superviser** avant de vous confier le chargeur (LSST, art. 51).","Lisez le **manuel de l'op\xE9rateur** du mod\xE8le que vous conduisez. Il doit rester dans la cabine.","Avant le travail, essayez **toutes les commandes** dans un endroit d\xE9gag\xE9.","Suivez aussi les **r\xE8gles de votre employeur** et du chantier. Vous devez prot\xE9ger votre sant\xE9 et celle des autres (LSST, art. 49)."],img:"Le manuel de l'op\xE9rateur reste dans la cabine. Il donne les commandes, les limites et l'entretien du mod\xE8le."},{t:"Messages de s\xE9curit\xE9",w:"Symboles",ill:"symboles",d:"Les autocollants de la machine montrent les **dangers** \xE0 des endroits pr\xE9cis : articulation, ventilateur, pi\xE8ces chaudes, syst\xE8me sous pression. Le **mot-indicateur** donne le niveau du danger (ISO 3864-2 ; ANSI Z535.4).",p:["**DANGER** (rouge) : danger qui cause la mort ou une blessure grave si vous ne l'\xE9vitez pas.","**AVERTISSEMENT** (orange) : danger qui **peut** causer la mort ou une blessure grave.","**ATTENTION** (jaune) : danger qui peut causer une blessure mineure ou mod\xE9r\xE9e.","**AVIS** (bleu) : risque de dommage \xE0 la machine. Ce message ne signale pas de danger pour une personne.","Gardez les autocollants **propres et lisibles**. Remplacez un autocollant ab\xEEm\xE9 ou manquant."],img:"Les mots-indicateurs, du plus grave au moins grave : DANGER, AVERTISSEMENT, ATTENTION. AVIS signale seulement un risque de dommage \xE0 la machine."},{t:"\xC9quipements de protection",w:"\xC9PI",ill:"epi",d:"Hors de la cabine, l'op\xE9rateur est un **pi\xE9ton** sur le chantier. Il peut tomber, recevoir un objet ou \xEAtre heurt\xE9 par un v\xE9hicule.",p:["Portez les **\xE9quipements de protection** exig\xE9s sur le site : casque, bottes de s\xE9curit\xE9, v\xEAtement haute visibilit\xE9.","Selon la t\xE2che, ajoutez des **lunettes**, des **gants** et des **protecteurs auditifs**.","Ne portez pas de v\xEAtements amples ni de bijoux : ils peuvent s'accrocher aux commandes ou aux poign\xE9es."],img:"\xC9quipement de base sur un chantier : casque, v\xEAtement haute visibilit\xE9, bottes de s\xE9curit\xE9. Ajoutez lunettes, gants et protecteurs auditifs selon la t\xE2che."},{t:"Monter et descendre de la cabine",w:"3 points",ill:"troisPoints",d:"Les **chutes** en montant ou en descendant de la machine sont fr\xE9quentes. Un saut de la derni\xE8re marche peut blesser une cheville ou un genou.",p:["Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.","**Faites face** \xE0 la machine. Utilisez les **marches** et les **mains courantes**.","**Ne sautez jamais.** Ne tenez pas d'objet dans les mains : passez-le avant de monter.","Gardez les marches **propres** : enlevez la boue, la glace et l'huile.","Ne vous tenez jamais au volant ni \xE0 un levier de commande pour monter."],img:"Trois points d'appui, le corps face \xE0 la machine. La main ne tient jamais le volant ni un levier."},{t:"D\xE9marrage et ceinture",w:"Ceinture",ill:"ceinture",d:"Un chargeur d\xE9marr\xE9 hors du poste de conduite peut **avancer** et \xE9craser une personne.",p:["D\xE9marrez le moteur **seulement assis** dans le si\xE8ge de l'op\xE9rateur.","Bouclez la **ceinture de s\xE9curit\xE9** avant de d\xE9marrer. Gardez-la boucl\xE9e pendant tout le travail.","Avant de d\xE9marrer, v\xE9rifiez que **personne** n'est pr\xE8s de la machine. **Klaxonnez.**","V\xE9rifiez que le **frein de stationnement** est serr\xE9 et que le **s\xE9lecteur de marche** est au **point mort**.","Par temps froid, laissez le moteur et l'huile hydraulique **se r\xE9chauffer** avant un travail lourd."],img:"Ceinture boucl\xE9e, s\xE9lecteur de marche au point mort, frein de stationnement serr\xE9 : la machine est pr\xEAte \xE0 d\xE9marrer."},{t:"Cabine ROPS et FOPS",w:"Renversement",ill:"rops",d:"Si le chargeur se renverse, l'op\xE9rateur qui **saute** de la cabine peut \xEAtre **\xE9cras\xE9** par la machine.",p:["La cabine **ROPS** prot\xE8ge l'op\xE9rateur si la machine se renverse (ISO 3471).","La cabine **FOPS** prot\xE8ge l'op\xE9rateur contre la chute d'objets (ISO 3449).","La cabine vous prot\xE8ge seulement si vous **bouclez la ceinture**.","Si la machine se renverse : **ne sautez pas**. Tenez fermement le volant et penchez-vous \xE0 l'oppos\xE9 du point de chute.","Ne percez pas, ne soudez pas et ne modifiez pas la cabine : elle perd sa r\xE9sistance."],img:"La cabine ROPS garde un espace de survie autour du si\xE8ge. La ceinture garde l'op\xE9rateur dans cet espace."},{t:"Pi\xE9tons et angles morts",w:"Pi\xE9tons",ill:"angleMort",d:"Le godet, la cabine et le capot cachent de **grandes zones** autour du chargeur. En marche arri\xE8re, l'op\xE9rateur voit mal un pi\xE9ton.",p:["Gardez les **pi\xE9tons** hors du rayon d'action. Si une personne entre dans la zone, **arr\xEAtez**.","Avant de reculer, regardez **derri\xE8re vous** et dans les **r\xE9troviseurs**. V\xE9rifiez l'**alarme de recul**.","Si vous ne voyez pas bien, utilisez un **signaleur**. Gardez le contact visuel avec lui.","Gardez les vitres, les r\xE9troviseurs et la cam\xE9ra **propres**.","Ne transportez **jamais de passager**. Ne levez jamais une personne dans le godet."],img:"Vue de dessus : zones que l'op\xE9rateur ne voit pas (en rouge) autour du chargeur. Le recul est la man\u0153uvre la plus risqu\xE9e."},{t:"Articulation centrale",w:"Articulation",ill:"articulation",d:"Quand le chargeur tourne, les deux ch\xE2ssis se rapprochent. Une personne dans l'**articulation centrale** est **\xE9cras\xE9e**.",p:["Ne vous tenez **jamais** entre les ch\xE2ssis avant et arri\xE8re quand le moteur tourne.","Pour l'entretien, le remorquage ou le transport, installez la **barre de verrouillage de l'articulation**.","Avant de d\xE9placer la machine, **retirez** la barre et rangez-la. Sinon, vous ne pouvez pas tourner."],img:"Vue de dessus : en virage, l'espace entre les ch\xE2ssis se ferme. La barre de verrouillage emp\xEAche ce mouvement pendant l'entretien."},{t:"Lignes \xE9lectriques et terrain",w:"\xC9lectricit\xE9",ill:"ligne",d:"Un godet lev\xE9 pr\xE8s d'une **ligne \xE9lectrique** peut cr\xE9er un arc. Le courant passe dans la machine et dans le sol autour.",p:["Respectez la **distance d'approche minimale** : **3 m** sous 125\xA0000 V, **5 m** jusqu'\xE0 250\xA0000 V, **8 m** jusqu'\xE0 550\xA0000 V, **12 m** au-dessus (Code de s\xE9curit\xE9 pour les travaux de construction, art. 5.2.1).","Ces distances s'appliquent aux chantiers de construction. Ailleurs (carri\xE8re, d\xE9neigement, ferme), respectez les **m\xEAmes distances**.","Avant de creuser, faites localiser les **conduites souterraines** (Info-Excavation). Restez loin du **bord d'une excavation** : le sol peut s'affaisser.","Si la machine touche une ligne : **restez dans la cabine**. \xC9loignez les personnes. Appelez ou faites appeler le **911** et **Hydro-Qu\xE9bec**.","S'il y a un feu, **sautez** loin de la machine, **pieds joints**. Ne touchez jamais la machine et le sol en m\xEAme temps.","Ensuite, \xE9loignez-vous \xE0 **petits sauts**, pieds joints, sur au moins **10 m**. Ne revenez pas avant l'accord d'Hydro-Qu\xE9bec."],img:"Le godet lev\xE9 reste \xE0 3 m ou plus d'une ligne de moins de 125\xA0000 V. Plus la tension est haute, plus la distance est grande."},{t:"Pentes et renversement",w:"Pentes",ill:"pente",d:"En **travers d'une pente** ou avec le godet lev\xE9, le chargeur peut **se renverser** sur le c\xF4t\xE9. Si le **c\xF4t\xE9 lourd** est en bas, la machine peut aussi basculer vers le bas.",p:["Montez et descendez les pentes **en ligne droite**. Ne roulez pas en travers d'une pente.","Gardez toujours le **c\xF4t\xE9 lourd** de la machine du c\xF4t\xE9 du haut de la pente.","**Godet charg\xE9** : le godet est le c\xF4t\xE9 lourd. Montez en **marche avant**. Descendez en **marche arri\xE8re**.","**Godet vide** : l'arri\xE8re est le c\xF4t\xE9 lourd. Montez en **marche arri\xE8re**. Descendez en **marche avant**.","Gardez le godet **bas**. Ne tournez pas dans une pente. Adaptez la **vitesse** au terrain.","En descente, ne mettez **jamais** le s\xE9lecteur de marche au **point mort** : vous perdez le frein moteur."],img:"Le c\xF4t\xE9 lourd reste du c\xF4t\xE9 du haut. Godet charg\xE9 : le godet est en haut. Godet vide : l'arri\xE8re est en haut."},{t:"Hydraulique, chaleur et incendie",w:"Hydraulique",ill:"hydraulique",d:"Un jet d'huile sous pression peut **percer la peau**. Les pi\xE8ces du moteur sont **assez chaudes** pour enflammer l'huile, le carburant ou les d\xE9bris.",p:["Ne cherchez **jamais une fuite avec la main**. Utilisez un **carton** ou une planche.","Si de l'huile entre sous la peau, allez **imm\xE9diatement** \xE0 l'urgence.","Avant de travailler sur l'hydraulique, abaissez le godet au sol et **rel\xE2chez la pression** selon le manuel.","Faites le plein **moteur arr\xEAt\xE9**. Ne fumez pas. Gardez un **extincteur** dans la machine.","Enlevez les **d\xE9bris** (paille, papier, huile) autour du moteur et de l'\xE9chappement."],img:"Pour chercher une fuite, passez un carton pr\xE8s des raccords. La main reste loin du jet."},{t:"Stationnement et arr\xEAt",w:"Stationnement",ill:"stationnement",d:"Un chargeur laiss\xE9 en marche ou le godet lev\xE9 peut **bouger** ou **descendre** quand une personne est proche.",p:["Stationnez sur un sol **plat et ferme**, loin de la circulation. Si la machine est en pente, placez des **cales** sous les roues, du c\xF4t\xE9 du bas.","**D\xE9posez le godet \xE0 plat au sol.** Mettez le s\xE9lecteur de marche au **point mort**. Serrez le **frein de stationnement**.","Un geste involontaire sur un levier peut faire bouger le bras. **Verrouillez les commandes hydrauliques.**","Laissez tourner le moteur au ralenti quelques minutes, puis arr\xEAtez-le. Retirez la **cl\xE9**.","Ne quittez pas la cabine moteur en marche, sauf si la proc\xE9dure du site le permet.","Descendez avec 3 points d'appui."],img:"Godet \xE0 plat au sol, frein serr\xE9, commandes verrouill\xE9es, moteur arr\xEAt\xE9, cl\xE9 retir\xE9e : la machine ne peut pas bouger."},{t:"Entretien, graissage et cadenassage",w:"Entretien",ill:"entretien",d:"Un godet qui descend ou une machine qui d\xE9marre pendant l'entretien **\xE9crase** le travailleur.",p:["Avant l'entretien, appliquez la proc\xE9dure de **cadenassage** de l'employeur (RSST, art. 188.1 \xE0 188.13).","**D\xE9posez le godet au sol.** Ne travaillez jamais sous un godet lev\xE9 et non bloqu\xE9.","Installez la **barre de verrouillage de l'articulation**.","Graissez les articulations selon le **manuel**. Pompez jusqu'\xE0 ce que la **graisse propre** sorte : la vieille graisse sale est pouss\xE9e dehors.","Ne modifiez pas la machine sans l'accord du **fabricant** : la stabilit\xE9 peut changer."],img:"Godet au sol, barre d'articulation en place, cl\xE9 retir\xE9e et cadenas pos\xE9 : la machine est s\xE9curitaire pour l'entretien."}],ku=[{t:"Position de transport",w:"Transport",ill:"transport",d:"Un godet lev\xE9 **cache la route** et monte le **centre de gravit\xE9**. Le chargeur devient moins stable.",p:["Pendant les d\xE9placements, gardez le godet **bas** : juste assez haut pour franchir les obstacles (environ **40 cm**).","**Cavez** le godet (roulez-le vers l'arri\xE8re) pour garder le mat\xE9riau.","Roulez \xE0 une vitesse adapt\xE9e au terrain. Ralentissez avant les virages.","Si la charge cache la vue, roulez en **marche arri\xE8re** ou utilisez un signaleur."],img:"Godet bas et cav\xE9 : bonne visibilit\xE9, centre de gravit\xE9 bas, mat\xE9riau retenu dans le godet."},{t:"Chargement au tas",w:"Au tas",ill:"tas",d:"Si les roues **patinent**, les pneus s'usent vite et la machine perd le contr\xF4le. Un godet mal rempli double les voyages.",p:["Approchez le tas **en ligne droite**, le godet **\xE0 plat** et proche du sol.","Entrez dans le tas \xE0 vitesse r\xE9duite. Quand la machine ralentit, **levez** le bras un peu.","**Cavez** le godet par petits coups pour le remplir. Ne faites pas patiner les roues.","Reculez en ligne droite, le godet cav\xE9, puis abaissez-le en position de transport."],img:"Le godet entre \xE0 plat dans le tas. Le bras monte et le godet se cave pendant que la machine avance lentement."},{t:"Creusage et nivellement",w:"Nivellement",ill:"nivellement",d:"Un godet trop inclin\xE9 **pique dans le sol** et arr\xEAte la machine d'un coup. Le choc fatigue la machine et l'op\xE9rateur.",p:["Pour **creuser**, inclinez l\xE9g\xE8rement le godet vers l'avant. Avancez lentement.","Gardez une coupe **\xE0 niveau** : levez ou abaissez le bras par petits mouvements.","Pour **niveler**, reculez avec le godet **\xE0 plat** sur le sol (position de flottement si la machine en a une).","N'utilisez pas le godet pour **frapper** le sol ou un objet."],img:"Pour niveler, le godet repose \xE0 plat. La machine recule et le bord du godet lisse le sol."},{t:"Chargement d'un camion",w:"Camion",ill:"camion",d:"Un godet qui passe au-dessus de la **cabine du camion** peut \xE9chapper du mat\xE9riau sur le chauffeur.",p:["Placez le camion **de c\xF4t\xE9**. Faites un cycle en **V** : reculez du tas, tournez, puis avancez vers le camion.","Ne passez **jamais** le godet au-dessus de la cabine du camion ni au-dessus d'une personne.","Le chauffeur reste **dans sa cabine** ou hors de la zone de chargement.","Levez le godet **avant** d'arriver au camion. Videz au **centre** de la benne, lentement.","Reculez avant d'abaisser le godet."],img:"Cycle en V vu de dessus : le chargeur va du tas au camion en deux lignes courtes. Le godet ne passe pas au-dessus de la cabine du camion."},{t:"Front de taille et surplomb",w:"Surplomb",ill:"surplomb",d:"Si vous creusez au **pied d'un tas**, le haut forme un **surplomb**. Le mat\xE9riau peut tomber sur le godet et la cabine.",p:["Ne creusez **jamais sous un surplomb**.","Faites tomber le mat\xE9riau en surplomb **\xE0 partir du haut**, avec le godet lev\xE9, en restant \xE0 distance.","Gardez la hauteur du tas **sous la hauteur** que le godet peut atteindre."],img:"Le tas creus\xE9 \xE0 la base forme un surplomb au-dessus de la machine. Le mat\xE9riau peut tomber sur la cabine."},{t:"Travail avec des fourches",w:"Fourches",ill:"fourches",d:"Une charge loin du talon des fourches ou lev\xE9e haut **r\xE9duit la stabilit\xE9**. Une fourche us\xE9e peut **casser**.",p:["Placez la charge **contre le talon** des fourches. \xC9cartez les fourches le plus possible pour la largeur de la charge.","**Inclinez** les fourches vers l'arri\xE8re pour rouler. Gardez la charge **basse**.","Respectez la **charge nominale** des fourches indiqu\xE9e par le fabricant.","V\xE9rifiez les fourches : fissures, talon tordu, lame us\xE9e. Une lame us\xE9e de **10 %** de son \xE9paisseur est retir\xE9e du service.","Ne r\xE9parez jamais une fourche par **soudage**."],img:"Charge contre le talon, fourches inclin\xE9es vers l'arri\xE8re, charge basse : la charge reste stable."},{t:"Bras de manutention",w:"Bras",ill:"bras",d:"Un petit mouvement pr\xE8s de la machine devient un **grand mouvement** au bout du bras. Une charge suspendue **balance**.",p:["Utilisez seulement un bras **homologu\xE9** par le fabricant, avec sa **table de charge**.","V\xE9rifiez le **verrouillage** de l'outil : pressez-le contre le sol avant le travail.","Utilisez des **\xE9lingues** et des crochets avec linguet en bon \xE9tat.","D\xE9placez la charge **lentement**, le plus **bas** possible. Guidez-la avec un **c\xE2ble guide**.","Ne passez **jamais** une charge au-dessus d'une personne. Ne tirez pas une charge de c\xF4t\xE9.","Si le vent fait balancer la charge, **ne levez pas**."],img:"Bras de manutention : la charge pend loin devant les roues avant. Le c\xE2ble guide contr\xF4le la rotation \xE0 distance."},{t:"Signaux du signaleur",w:"Signaux",ill:"signaux",d:"Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. Le godet peut frapper le signaleur.",p:["Une **seule personne** donne les signaux. Elle reste dans votre champ de vision.","Avant le travail, convenez des **signaux** avec le signaleur.","**Toute personne** peut donner le signal d'**arr\xEAt**. Arr\xEAtez imm\xE9diatement.","Si vous perdez le signaleur de vue ou si un signal n'est pas clair : **arr\xEAtez**."],img:"Signaux de bras courants. Touchez un signal pour lire sa description."},{t:"Fin de quart et ravitaillement",w:"Fin de quart",ill:"plein",d:"Un r\xE9servoir \xE0 moiti\xE9 vide **condense** de l'eau pendant la nuit. L'eau dans le carburant ab\xEEme le syst\xE8me d'injection.",p:["Faites le **plein** \xE0 la fin du quart, moteur arr\xEAt\xE9. Ne fumez pas.","Nettoyez les marches, les vitres et les feux.","Notez les **d\xE9fectuosit\xE9s** dans le registre et avisez votre superviseur.","Stationnez selon la proc\xE9dure : godet au sol, frein serr\xE9, cl\xE9 retir\xE9e."],img:"Plein \xE0 la fin du quart : le r\xE9servoir plein laisse peu d'air, donc peu d'eau de condensation."}],fr=[{id:"stop",t:"Arr\xEAt",d:"Bras tendu sur le c\xF4t\xE9, paume vers le bas. Le bras bouge de l'avant \xE0 l'arri\xE8re."},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les deux bras tendus sur les c\xF4t\xE9s, paumes vers le bas. Les bras bougent de l'avant \xE0 l'arri\xE8re, vite."},{id:"lever",t:"Lever le godet",d:"Avant-bras vertical, index vers le haut. La main fait de petits cercles."},{id:"baisser",t:"Abaisser le godet",d:"Bras vers le bas, index vers le bas. La main fait de petits cercles."},{id:"avancer",t:"Avancer vers moi",d:"Les deux bras devant, paumes vers soi. Les avant-bras se replient vers le corps plusieurs fois."},{id:"reculer",t:"Reculer, s'\xE9loigner",d:"Les deux bras devant, paumes vers l'ext\xE9rieur. Les avant-bras poussent vers l'avant plusieurs fois."},{id:"distance",t:"Distance restante",d:"Les deux mains devant, paumes face \xE0 face. L'\xE9cart des mains montre la distance qui reste."},{id:"fin",t:"Fin du travail",d:"Les deux mains jointes devant la poitrine."}],pr=["Vue d'ensemble","Ch\xE2ssis et roues","\xC9quipement de travail","Cabine et s\xE9curit\xE9"],ot=[{id:"chargeur",g:0,s:!0,n:"Chargeur sur roues",d:"Machine articul\xE9e qui creuse, ramasse, transporte et charge des mat\xE9riaux avec un godet. Le mod\xE8le pr\xE9sent\xE9 p\xE8se environ 18 t.",r:"Le poids et la taille de la machine cachent de grandes zones. Gardez les pi\xE9tons hors du rayon d'action."},{id:"chassisAv",g:1,s:!0,n:"Ch\xE2ssis avant",d:"Le ch\xE2ssis avant porte l'essieu avant, le bras de levage, les v\xE9rins et le godet.",r:"Le ch\xE2ssis avant pivote pour tourner. Restez hors de sa trajectoire.",anim:"steer"},{id:"chassisAr",g:1,s:!1,n:"Ch\xE2ssis arri\xE8re",d:"Le ch\xE2ssis arri\xE8re porte la cabine, le moteur, la transmission, le r\xE9servoir et le contrepoids.",r:"Le moteur et l'\xE9chappement sont chauds. Enlevez les d\xE9bris qui peuvent prendre feu."},{id:"articulation",g:1,s:!0,n:"Articulation centrale",d:"Deux axes verticaux relient le ch\xE2ssis avant au ch\xE2ssis arri\xE8re. Le chargeur tourne en pliant au centre, jusqu'\xE0 environ 40\xB0 de chaque c\xF4t\xE9.",r:"Zone d'\xE9crasement. Ne vous tenez jamais entre les ch\xE2ssis quand le moteur tourne.",anim:"steer"},{id:"verinsDir",g:1,s:!0,n:"V\xE9rins de direction",d:"Deux v\xE9rins hydrauliques, un de chaque c\xF4t\xE9 de l'articulation, plient le chargeur quand l'op\xE9rateur tourne le volant.",r:"Les v\xE9rins bougent d\xE8s que quelqu'un tourne le volant, moteur en marche. Installez la barre de verrouillage pour l'entretien.",anim:"steer"},{id:"barreArt",g:1,s:!0,n:"Barre de verrouillage de l'articulation",d:"La barre rouge relie les deux ch\xE2ssis. Elle emp\xEAche l'articulation de bouger.",r:"Installez-la pour l'entretien, le remorquage et le transport. Retirez-la et rangez-la avant de conduire."},{id:"essieuAr",g:1,s:!1,n:"Essieu arri\xE8re oscillant",d:"L'essieu arri\xE8re pivote autour d'un axe central. Les 4 roues restent au sol sur un terrain in\xE9gal.",r:"L'essieu qui oscille ne prot\xE8ge pas contre le renversement. En travers d'une pente, la machine peut basculer."},{id:"roues",g:1,s:!0,n:"Roues et pneus",d:"Quatre grandes roues motrices avec des pneus \xE0 crampons. La pression des pneus change la stabilit\xE9.",r:"V\xE9rifiez la pression et l'\xE9tat des pneus chaque jour. Ne soudez pas et ne chauffez pas une jante si le pneu est mont\xE9 : le pneu peut exploser. Faites gonfler le pneu dans une cage, par une personne form\xE9e. Pendant le gonflage, tenez-vous \xE0 c\xF4t\xE9 de la bande de roulement, jamais devant la jante."},{id:"contrepoids",g:1,s:!0,n:"Contrepoids",d:"Masse de fonte \xE0 l'arri\xE8re. Il \xE9quilibre le poids du godet charg\xE9 devant l'essieu avant.",r:"Ne retirez jamais le contrepoids. N'ajoutez pas de poids sans l'accord du fabricant."},{id:"capot",g:1,s:!1,n:"Capot du moteur",d:"Le capot prot\xE8ge le moteur, le radiateur et le filtre \xE0 air. Des portes donnent acc\xE8s aux points de v\xE9rification.",r:"Arr\xEAtez le moteur avant d'ouvrir le capot. Le ventilateur peut tourner et les pi\xE8ces sont chaudes."},{id:"bras",g:2,s:!0,n:"Bras de levage",d:"Le bras de levage relie le ch\xE2ssis avant au godet. Il monte et descend le godet.",r:"Ne passez jamais sous le bras lev\xE9. Pour l'entretien, d\xE9posez le godet au sol ou bloquez le bras avec le support du fabricant.",anim:"lift"},{id:"verinLevage",g:2,s:!0,n:"V\xE9rins de levage",d:"Deux v\xE9rins hydrauliques poussent le bras de levage vers le haut. Le poids du bras le fait descendre.",r:"Si la pression baisse, le bras descend. Ne vous placez jamais sous un godet lev\xE9.",anim:"lift"},{id:"verinCavage",g:2,s:!0,n:"V\xE9rin de cavage",d:"Le v\xE9rin de cavage fait pivoter le godet : il le cave (vers l'arri\xE8re) ou le d\xE9verse (vers l'avant).",r:"Un godet lev\xE9 et trop cav\xE9 peut verser le mat\xE9riau vers la cabine.",anim:"curl"},{id:"timonerie",g:2,s:!1,n:"Timonerie en Z",d:"Le levier et la biellette transmettent la force du v\xE9rin de cavage au godet. Cette timonerie donne une grande force d'arrachement.",r:"Points d'\xE9crasement entre le levier, la biellette et le godet. Gardez les mains loin pendant les essais.",anim:"curl"},{id:"attache",g:2,s:!0,n:"Attache rapide",d:"L'attache rapide permet de changer d'outil : godet, fourches, bras de manutention.",r:"V\xE9rifiez que les axes sont verrouill\xE9s. Pressez l'outil contre le sol avant le travail."},{id:"godet",g:2,s:!0,n:"Godet",d:"Le godet ramasse, transporte et d\xE9verse le mat\xE9riau. Sa capacit\xE9 est donn\xE9e en m\xE8tres cubes.",r:"Un godet plus gros que pr\xE9vu d\xE9passe la charge nominale. Utilisez le godet pr\xE9vu pour le mat\xE9riau.",anim:"curl"},{id:"lame",g:2,s:!1,n:"Lame d'usure",d:"La lame boulonn\xE9e sous le bord du godet s'use \xE0 la place du godet.",r:"Remplacez la lame us\xE9e. Cadenassez la machine et d\xE9posez le godet avant le travail."},{id:"dents",g:2,s:!1,n:"Dents",d:"Les dents p\xE9n\xE8trent les mat\xE9riaux durs ou compact\xE9s.",r:"Une dent cass\xE9e ou une goupille manquante peut tomber dans le mat\xE9riau. V\xE9rifiez les dents chaque jour."},{id:"cabine",g:3,s:!0,n:"Cabine ROPS et FOPS",d:"La cabine prot\xE8ge l'op\xE9rateur contre le renversement (ROPS) et contre la chute d'objets (FOPS). Elle a 2 sorties : la porte et une sortie de secours.",r:"Bouclez la ceinture. Ne percez pas et ne modifiez pas la cabine."},{id:"marchepied",g:3,s:!0,n:"Marches et mains courantes",d:"Les marches et les mains courantes servent \xE0 monter et \xE0 descendre avec 3 points d'appui.",r:"Faites face \xE0 la machine. Gardez les marches propres. Ne sautez jamais."},{id:"retros",g:3,s:!0,n:"R\xE9troviseurs",d:"Les r\xE9troviseurs montrent les c\xF4t\xE9s et l'arri\xE8re de la machine.",r:"R\xE9glez et nettoyez les r\xE9troviseurs avant le quart. Regardez aussi derri\xE8re vous avant de reculer."},{id:"phares",g:3,s:!1,n:"Phares de travail",d:"Les phares \xE9clairent la zone de travail \xE0 l'avant et \xE0 l'arri\xE8re.",r:"Allumez les phares par faible lumi\xE8re. Gardez les lentilles propres."},{id:"gyrophare",g:3,s:!0,n:"Gyrophare",d:"Le gyrophare signale la machine aux pi\xE9tons et aux autres v\xE9hicules.",r:"Allumez le gyrophare pendant le travail, selon les r\xE8gles du site."},{id:"alarmeRecul",g:3,s:!0,n:"Alarme de recul",d:"L'alarme sonne quand le s\xE9lecteur de marche est en marche arri\xE8re.",r:"V\xE9rifiez qu'elle sonne avant le quart. Elle ne remplace pas votre regard vers l'arri\xE8re."},{id:"echappement",g:3,s:!1,n:"\xC9chappement et pr\xE9filtre \xE0 air",d:"Le tuyau d'\xE9chappement sort les gaz du moteur. Le pr\xE9filtre retient les grosses poussi\xE8res avant le filtre \xE0 air.",r:"Le tuyau est tr\xE8s chaud. Videz le pr\xE9filtre selon le manuel."}],Fu=["Voyants d'alerte","T\xE9moins et interrupteurs","Commandes"],Hi=[{id:"huileMoteur",g:0,c:"rouge",n:"Pression d'huile du moteur",d:"La pression d'huile du moteur est trop basse.",act:"Arr\xEAtez la machine en lieu s\xFBr et arr\xEAtez le moteur imm\xE9diatement. Avisez le m\xE9canicien."},{id:"tempMoteur",g:0,c:"rouge",n:"Temp\xE9rature du moteur",d:"Le liquide de refroidissement est trop chaud.",act:"Arr\xEAtez le travail. Laissez le moteur au ralenti pour le refroidir, puis arr\xEAtez-le. N'ouvrez pas le bouchon du radiateur chaud."},{id:"freinPression",g:0,c:"rouge",n:"Pression de freinage",d:"La pression dans le circuit de freinage est trop basse. Les freins peuvent ne pas fonctionner.",act:"Arr\xEAtez la machine imm\xE9diatement, en lieu s\xFBr. Serrez le frein de stationnement. Ne conduisez pas."},{id:"directionSecours",g:0,c:"rouge",n:"Direction de secours",d:"La pompe de direction principale ne donne plus de pression. La pompe de secours est en marche.",act:"Arr\xEAtez la machine en lieu s\xFBr. La direction de secours fonctionne seulement pour un temps court."},{id:"alarme",g:0,c:"rouge",n:"Alarme centrale",d:"Un d\xE9faut grave est d\xE9tect\xE9. Le panneau d'information donne le code.",act:"Arr\xEAtez la machine en lieu s\xFBr. Lisez le message et suivez le manuel."},{id:"batterie",g:0,c:"jaune",n:"Charge de la batterie",d:"L'alternateur ne charge plus la batterie.",act:"Terminez la t\xE2che en cours. Avisez le m\xE9canicien. La machine peut s'arr\xEAter quand la batterie est vide."},{id:"filtreAir",g:0,c:"jaune",n:"Filtre \xE0 air colmat\xE9",d:"Le filtre \xE0 air du moteur est bouch\xE9.",act:"Faites nettoyer ou remplacer le filtre selon le manuel."},{id:"tempTrans",g:0,c:"jaune",n:"Temp\xE9rature de la transmission",d:"L'huile de la transmission est trop chaude.",act:"R\xE9duisez la charge de travail. Si le voyant reste allum\xE9, arr\xEAtez et avisez le m\xE9canicien."},{id:"hydro",g:0,c:"jaune",n:"Huile hydraulique",d:"Le niveau d'huile hydraulique est bas, ou l'huile est trop chaude.",act:"Arr\xEAtez le travail. V\xE9rifiez le niveau, moteur arr\xEAt\xE9 et godet au sol. Cherchez une fuite avec un carton."},{id:"carburant",g:0,c:"jaune",n:"R\xE9serve de carburant",d:"Il reste peu de carburant.",act:"Faites le plein d\xE8s que possible, moteur arr\xEAt\xE9. Une panne s\xE8che peut faire entrer de l'air dans le circuit."},{id:"freinStat",g:1,c:"rouge",n:"Frein de stationnement serr\xE9",d:"Le frein de stationnement est serr\xE9.",act:"Desserrez le frein seulement quand vous \xEAtes pr\xEAt \xE0 partir. Ne roulez jamais frein serr\xE9."},{id:"prechauffage",g:1,c:"jaune",n:"Pr\xE9chauffage du moteur",d:"Les bougies de pr\xE9chauffage chauffent le moteur froid.",act:"Attendez que le t\xE9moin s'\xE9teigne, puis d\xE9marrez."},{id:"ceinture",g:1,c:"rouge",n:"Ceinture de s\xE9curit\xE9",d:"La ceinture de l'op\xE9rateur n'est pas boucl\xE9e.",act:"Bouclez la ceinture avant de conduire."},{id:"clignotants",g:1,c:"vert",n:"Clignotants",d:"Les clignotants sont en marche.",act:"Signalez vos virages sur la route et sur le chantier."},{id:"phareRoute",g:1,c:"bleu",n:"Feux de route",d:"Les feux de route sont allum\xE9s.",act:"Passez aux feux de croisement devant un autre v\xE9hicule."},{id:"pharesTravail",g:1,c:"vert",n:"Phares de travail",d:"Interrupteur des phares de travail avant et arri\xE8re.",act:"Allumez-les par faible lumi\xE8re. \xC9teignez-les sur la route."},{id:"gyro",g:1,c:"jaune",n:"Gyrophare",d:"Interrupteur du gyrophare.",act:"Allumez le gyrophare pendant le travail, selon les r\xE8gles du site."},{id:"essuie",g:1,c:"vert",n:"Essuie-glace",d:"Interrupteur de l'essuie-glace et du lave-glace.",act:"Gardez les vitres propres pour bien voir autour de la machine."},{id:"suspension",g:1,c:"vert",n:"Suspension de confort",d:"Amortit les mouvements du bras pendant les d\xE9placements. Le godet charg\xE9 balance moins.",act:"Activez-la pour rouler. D\xE9sactivez-la pour un travail pr\xE9cis pr\xE8s du sol."},{id:"flottement",g:1,c:"vert",n:"Position de flottement",d:"Le bras suit le sol sous son propre poids. Les v\xE9rins de levage ne poussent plus et ne retiennent plus.",act:"Utilisez-la pour niveler en marche arri\xE8re. Ne l'utilisez jamais avec le godet lev\xE9."},{id:"retourCreusage",g:1,c:"vert",n:"Retour au creusage",d:"Le godet revient seul \xE0 plat, pr\xEAt \xE0 entrer dans le tas.",act:"V\xE9rifiez la position du godet avant d'entrer dans le tas."},{id:"verrouHydro",g:1,c:"jaune",n:"Verrouillage des commandes hydrauliques",d:"Les leviers de commande du bras et du godet sont verrouill\xE9s.",act:"Verrouillez les commandes pour rouler sur la route et avant de quitter le si\xE8ge."},{id:"levage",g:2,c:"cmd",n:"Levier de levage",d:"Quatre positions : lever, neutre, abaisser, flottement.",act:"Le levier revient au neutre quand vous le rel\xE2chez, sauf en position de flottement."},{id:"cavage",g:2,c:"cmd",n:"Levier de cavage",d:"Trois positions : caver (vers l'arri\xE8re), neutre, d\xE9verser (vers l'avant).",act:"D\xE9versez lentement. Un godet lev\xE9 et trop cav\xE9 peut verser le mat\xE9riau vers la cabine."},{id:"kickdown",g:2,c:"cmd",n:"Bouton de r\xE9trogradation",d:"Un bouton sur le levier fait descendre la transmission au 1er rapport, pour plus de force dans le tas.",act:"Utilisez-le \xE0 l'entr\xE9e du tas, \xE0 basse vitesse."},{id:"avar",g:2,c:"cmd",n:"S\xE9lecteur de marche",d:"Choisit le sens de marche : marche avant (F), point mort (N), marche arri\xE8re (R).",act:"Ralentissez avant de changer de sens. Mettez le s\xE9lecteur au point mort pour d\xE9marrer et pour stationner."},{id:"klaxon",g:2,c:"cmd",n:"Klaxon",d:"Avertit les personnes autour de la machine.",act:"Klaxonnez avant de d\xE9marrer et avant de bouger pr\xE8s des pi\xE9tons."},{id:"cle",g:2,c:"cmd",n:"Cl\xE9 de contact",d:"Positions : arr\xEAt (0), contact (I), d\xE9marrage (II).",act:"Au contact, tous les voyants s'allument quelques secondes : c'est le test des voyants."}],Ou=s=>`${s.n}. ${s.d} ${s.act}`,Kn={masse:18724,baseLigne:13586,baseBraq:11682,godet:3.1},Ua=[{id:"godet",n:"Godet",pct:50,d:"50 % de la charge de basculement, articulation compl\xE8te (ISO 14397-1)."},{id:"fourche",n:"Fourches, sol ferme et plat",pct:80,d:"80 % de la charge de basculement, articulation compl\xE8te (ISO 14397-1 et EN 474-3, selon la fiche technique)."},{id:"fourche2",n:"Fourches, terrain accident\xE9",pct:60,d:"60 % de la charge de basculement, articulation compl\xE8te (ISO 14397-1 et EN 474-3, selon la fiche technique)."}],Ec=[{t:"Charge de basculement",d:"La **charge de basculement** est la charge, au bout de l'outil, qui soul\xE8ve les roues arri\xE8re du sol. La machine pivote alors sur l'**essieu avant**. Le fabricant la mesure avec la machine en ligne droite et avec l'**articulation compl\xE8te**."},{t:"Charge nominale",d:"La **charge nominale** est la charge permise au travail. Elle est une fraction de la charge de basculement : **50 %** pour un godet. Le reste est une **marge** pour les bosses, les freinages et les virages."},{t:"Ce qui r\xE9duit la stabilit\xE9",d:"Un **virage** (le contrepoids se rapproche de la ligne de basculement), un **godet lev\xE9** (le centre de gravit\xE9 monte), une **pente**, un **sol mou ou accident\xE9**, une **vitesse** trop grande et un outil plus lourd que pr\xE9vu."}],Bu=[{n:"Neige mouill\xE9e",v:.6},{n:"Terre",v:1.6},{n:"Pierre concass\xE9e",v:1.7},{n:"Gravier",v:1.8},{n:"Sable mouill\xE9",v:2.1}],Vu=["Le godet plein p\xE8se : **volume du godet \xD7 densit\xE9 du mat\xE9riau**. Comparez ce poids \xE0 la **charge nominale** du godet.","Le m\xEAme godet peut \xEAtre permis avec un mat\xE9riau et trop lourd avec un autre. Si le mat\xE9riau est lourd, remplissez moins le godet ou utilisez un godet plus petit."],Hu="La charge de basculement est la charge qui soul\xE8ve les roues arri\xE8re du sol. La charge nominale d'un godet est la moiti\xE9 de la charge de basculement, avec l'articulation compl\xE8te. Un virage, un godet lev\xE9, une pente ou un sol mou r\xE9duisent la stabilit\xE9. Pour conna\xEEtre le poids du godet plein, multipliez le volume du godet par la densit\xE9 du mat\xE9riau. Comparez ce poids \xE0 la charge nominale.",Gu=[{s:"theory",q:"Qui doit vous former et vous superviser avant que vous conduisiez un chargeur ?",a:["L'employeur qui vous confie la machine","Le fabricant, \xE0 la livraison de la machine","Le concessionnaire qui vend la machine","Un op\xE9rateur d'exp\xE9rience, \xE0 votre choix"],c:0,e:"La loi oblige l'employeur \xE0 former et \xE0 superviser le travailleur (LSST, art. 51). Le fabricant et le concessionnaire donnent de l'information. Ils ne remplacent pas l'employeur."},{s:"theory",q:"Quel mot-indicateur signale le danger le plus grave ?",a:["DANGER","AVERTISSEMENT","ATTENTION","AVIS"],c:0,e:"DANGER : le danger cause la mort ou une blessure grave si vous ne l'\xE9vitez pas. AVERTISSEMENT : il peut la causer. ATTENTION : blessure mineure ou mod\xE9r\xE9e."},{s:"theory",q:"Un autocollant AVIS est sur le capot. Que signale-t-il ?",a:["Un risque de dommage \xE0 la machine","Un risque de blessure mineure ou mod\xE9r\xE9e","Un risque de blessure grave","Un danger de mort imm\xE9diat"],c:0,e:"AVIS signale seulement un risque de dommage \xE0 la machine. Pour une blessure mineure ou mod\xE9r\xE9e, le mot-indicateur est ATTENTION."},{s:"theory",q:"Comment descendre de la cabine ?",a:["Face \xE0 la machine, avec 3 points d'appui","Dos \xE0 la machine, la main sur la rampe","Face \xE0 la machine, la main sur le volant","Dos \xE0 la machine, en sautant la derni\xE8re marche"],c:0,e:"Face \xE0 la machine, vous gardez 3 points d'appui sur les marches et les mains courantes. Le volant peut tourner sous votre main. Un saut blesse souvent une cheville ou un genou."},{s:"theory",q:"Le chargeur commence \xE0 se renverser. Que faites-vous ?",a:["Je reste attach\xE9 et je tiens le volant","Je saute du c\xF4t\xE9 du haut, loin de la machine","Je d\xE9tache la ceinture pour sortir vite","J'ouvre la porte et je saute du c\xF4t\xE9 du bas"],c:0,e:"La cabine ROPS garde un espace de survie autour du si\xE8ge. La ceinture vous garde dans cet espace. Une personne qui saute peut \xEAtre \xE9cras\xE9e par la machine."},{s:"theory",q:"Contre quel risque la cabine FOPS prot\xE8ge-t-elle ?",a:["La chute d'objets sur la cabine","Le renversement de la machine","Le bruit et la poussi\xE8re du moteur","Le choc avec un autre v\xE9hicule"],c:0,e:"FOPS : protection contre la chute d'objets (ISO 3449). ROPS : protection en cas de renversement (ISO 3471). Une m\xEAme cabine a souvent les deux."},{s:"theory",q:"Pourquoi ne jamais se tenir entre les ch\xE2ssis avant et arri\xE8re, moteur en marche ?",a:["L'articulation se ferme en virage et \xE9crase la personne","Le moteur et l'\xE9chappement y sont assez chauds pour br\xFBler","Le contrepoids peut tomber pendant le travail","Un flexible hydraulique y \xE9clate souvent"],c:0,e:"En virage, les deux ch\xE2ssis se rapprochent : l'espace se ferme en une seconde. Pour l'entretien, installez la barre de verrouillage de l'articulation."},{s:"theory",q:"Quelle distance minimale garder d'une ligne \xE9lectrique de moins de 125\xA0000 V ?",a:["3 m","1,5 m","2 m","5 m"],c:0,e:"3 m sous 125\xA0000 V (Code de s\xE9curit\xE9 pour les travaux de construction, art. 5.2.1). Au-dessus, la distance est de 5 m, 8 m ou 12 m selon la tension."},{s:"theory",q:"Le bras touche une ligne \xE9lectrique. Il n'y a pas de feu. Que faites-vous ?",a:["Je reste dans la cabine et je fais appeler Hydro-Qu\xE9bec","Je descends vite par les marches et je m'\xE9loigne en courant","Je saute de la cabine et je cours loin de la machine","Je baisse le bras et je sors voir la ligne"],c:0,e:"Dans la cabine, vous \xEAtes prot\xE9g\xE9. Le sol autour de la machine est sous tension. Restez assis, \xE9loignez les personnes et faites appeler le 911 et Hydro-Qu\xE9bec."},{s:"theory",q:"Apr\xE8s un contact avec une ligne, la machine prend feu. Comment vous \xE9loigner ?",a:["Sauter pieds joints, puis faire de petits sauts","Descendre par les marches, puis courir","Sauter pieds joints, puis marcher \xE0 grands pas","Descendre par les marches, puis ramper"],c:0,e:"Le sol autour de la machine est sous tension. \xC0 grands pas, vos pieds touchent deux points de tension diff\xE9rente et le courant passe dans votre corps. Faites de petits sauts sur au moins 10 m."},{s:"theory",q:"Le godet est charg\xE9. Comment descendre une pente ?",a:["En marche arri\xE8re, godet bas, du c\xF4t\xE9 du haut","En marche avant, godet bas, du c\xF4t\xE9 du bas","En marche avant, godet lev\xE9 pour mieux voir","En marche arri\xE8re, en diagonale dans la pente"],c:0,e:"Charg\xE9, le godet est le c\xF4t\xE9 lourd : il reste du c\xF4t\xE9 du haut. Montez en marche avant et descendez en marche arri\xE8re, en ligne droite."},{s:"theory",q:"Le godet est vide. Comment monter une pente ?",a:["En marche arri\xE8re : l'arri\xE8re reste en haut","En marche avant : le godet reste en haut","En marche avant, godet lev\xE9 pour voir loin","En marche arri\xE8re, en diagonale dans la pente"],c:0,e:"Godet vide, le contrepoids rend l'arri\xE8re plus lourd. Gardez le c\xF4t\xE9 lourd du c\xF4t\xE9 du haut : montez en marche arri\xE8re, descendez en marche avant."},{s:"theory",q:"Comment chercher une fuite d'huile hydraulique ?",a:["Avec un carton pass\xE9 pr\xE8s des raccords","Avec la main, prot\xE9g\xE9e par un gant \xE9pais","Avec un chiffon serr\xE9 autour du raccord","De pr\xE8s, avec le moteur au ralenti"],c:0,e:"Un jet fin d'huile sous pression traverse un gant et la peau. Le carton montre la fuite sans danger. Si l'huile entre sous la peau, allez \xE0 l'urgence."},{s:"theory",q:"Avant de quitter le chargeur, o\xF9 placer le godet ?",a:["\xC0 plat au sol","Lev\xE9 \xE0 environ 40 cm","Cav\xE9, \xE0 mi-hauteur","Appuy\xE9 contre le tas"],c:0,e:"Un godet au sol ne peut pas descendre sur une personne. Serrez aussi le frein, verrouillez les commandes, arr\xEAtez le moteur et retirez la cl\xE9."},{s:"theory",q:"Vous devez stationner dans une pente l\xE9g\xE8re. Que faites-vous de plus ?",a:["Je place des cales sous les roues, du c\xF4t\xE9 du bas","Je laisse le s\xE9lecteur de marche en marche avant","Je laisse le godet lev\xE9 pour le voir de loin","Je laisse le moteur tourner pour garder les freins"],c:0,e:"En pente, le frein de stationnement peut ne pas suffire. Les cales emp\xEAchent la machine de rouler. D\xE9posez aussi le godet au sol."},{s:"theory",q:"En descente, pourquoi ne pas mettre le s\xE9lecteur de marche au point mort ?",a:["Le frein moteur ne retient plus la machine","La direction devient lourde et r\xE9pond lentement","Le godet descend seul vers le sol","La transmission chauffe et se bloque"],c:0,e:"Au point mort, seul le frein de service retient la machine. La vitesse augmente vite et les freins peuvent chauffer."},{s:"theory",q:"Un pi\xE9ton entre dans votre rayon d'action. Que faites-vous ?",a:["J'arr\xEAte jusqu'\xE0 ce qu'il sorte de la zone","Je klaxonne et je continue lentement pr\xE8s de lui","Je continue : il voit le gyrophare","Je recule pour garder la distance"],c:0,e:"Le chargeur a de grands angles morts. Un pi\xE9ton peut dispara\xEEtre de votre vue en une seconde. Arr\xEAtez tant qu'une personne est dans la zone."},{s:"theory",q:"Avant l'entretien du chargeur, que faut-il faire ?",a:["Godet au sol, barre d'articulation, cadenassage","Godet lev\xE9 et retenu par le levier, cl\xE9 retir\xE9e","Moteur au ralenti, frein de stationnement serr\xE9","Godet au sol et cl\xE9 retir\xE9e, sans cadenas"],c:0,e:"Le cadenassage emp\xEAche un d\xE9marrage impr\xE9vu (RSST, art. 188.1 \xE0 188.13). La barre emp\xEAche l'articulation de se fermer. Un levier ne retient pas un godet lev\xE9."},{s:"tech",q:"\xC0 quelle hauteur transporter un godet charg\xE9 ?",a:["Bas, juste assez pour franchir les obstacles","\xC0 mi-hauteur, pour mieux voir les roues","\xC0 la hauteur de la cabine, pour voir loin","Au ras du sol, pour baisser le centre de gravit\xE9"],c:0,e:"Un godet bas, \xE0 environ 40 cm, garde le centre de gravit\xE9 bas et laisse voir la route. Au ras du sol, il accroche les obstacles."},{s:"tech",q:"Comment entrer dans un tas de mat\xE9riau ?",a:["En ligne droite, godet \xE0 plat, \xE0 vitesse r\xE9duite","En ligne droite, godet cav\xE9, \xE0 pleine vitesse","En l\xE9ger virage, godet \xE0 plat, \xE0 vitesse r\xE9duite","En ligne droite, godet lev\xE9 \xE0 mi-hauteur"],c:0,e:"En ligne droite, la machine reste stable et pousse avec toute sa force. Le godet \xE0 plat entre dans le tas. La vitesse r\xE9duite \xE9vite le choc et le patinage."},{s:"tech",q:"Pendant le chargement d'un camion, o\xF9 reste le chauffeur ?",a:["Dans sa cabine ou hors de la zone de chargement","\xC0 c\xF4t\xE9 de la benne, pour guider le chargeur","Derri\xE8re le camion, en contact visuel avec vous","Sur le marchepied, pour surveiller la charge"],c:0,e:"Du mat\xE9riau peut tomber du godet. Le godet ne passe jamais au-dessus d'une personne ni de la cabine du camion."},{s:"tech",q:"Le godet charg\xE9 cache la vue devant vous. Que faites-vous ?",a:["Je roule en marche arri\xE8re ou avec un signaleur","Je l\xE8ve le godet pour voir sous la charge","Je roule en marche avant, tr\xE8s lentement","Je klaxonne souvent et je roule en avant"],c:0,e:"Un godet lev\xE9 rend la machine instable. En marche arri\xE8re, vous voyez le chemin. Sinon, un signaleur vous guide."},{s:"tech",q:"Le tas forme un surplomb au-dessus de la machine. Que faites-vous ?",a:["Je fais tomber le surplomb \xE0 partir du haut","Je creuse vite sous le surplomb et je recule","Je continue : la cabine FOPS me prot\xE8ge","Je creuse le c\xF4t\xE9 du tas, sous le surplomb"],c:0,e:"Le surplomb peut tomber d'un coup et ensevelir la machine. La cabine FOPS prot\xE8ge contre des objets qui tombent, pas contre une grande masse de mat\xE9riau."},{s:"tech",q:"Quand faut-il retirer une fourche du service ?",a:["Quand la lame a perdu 10 % de son \xE9paisseur","Quand la lame a perdu 25 % de son \xE9paisseur","Quand une fissure d\xE9passe 10 mm de long","Quand la pointe est us\xE9e de plus de 10 mm"],c:0,e:"Une lame us\xE9e de 10 % perd une grande partie de sa r\xE9sistance. Une fissure, m\xEAme petite, retire aussi la fourche du service. Ne la r\xE9parez jamais par soudage."},{s:"tech",q:"Une charge suspendue au bras de manutention balance au vent. Que faites-vous ?",a:["Je ne l\xE8ve pas, ou je d\xE9pose la charge","Je l\xE8ve plus haut pour passer vite","Je guide la charge avec la main","Je roule plus vite pour finir"],c:0,e:"Une charge qui balance d\xE9place le centre de gravit\xE9 et peut frapper une personne. Guidez une charge avec un c\xE2ble guide, jamais avec la main."},{s:"tech",q:"Vous perdez le signaleur de vue. Que faites-vous ?",a:["J'arr\xEAte la man\u0153uvre","Je continue au ralenti","Je klaxonne et je continue","Je suis le dernier signal"],c:0,e:"Sans contact visuel, vous ne savez pas o\xF9 est le signaleur. Il peut \xEAtre dans votre angle mort. Arr\xEAtez jusqu'\xE0 ce que vous le voyiez."},{s:"tech",q:"Pourquoi faire le plein \xE0 la fin du quart ?",a:["Pour limiter l'eau de condensation","Pour garder le carburant chaud la nuit","Pour \xE9viter le gel du filtre \xE0 air","Pour v\xE9rifier le niveau moteur chaud"],c:0,e:"Un r\xE9servoir plein contient peu d'air humide : il se forme moins d'eau pendant la nuit. L'eau ab\xEEme le syst\xE8me d'injection."},{s:"stab",q:"Qu'est-ce que la charge de basculement ?",a:["La charge qui soul\xE8ve les roues arri\xE8re du sol","La charge maximale permise pendant le travail","La charge qui fait patiner les roues avant","La charge qui arr\xEAte le bras en position haute"],c:0,e:"\xC0 la charge de basculement, la machine pivote sur l'essieu avant. La charge permise au travail est la charge nominale, plus petite."},{s:"stab",q:"Pour un godet, la charge nominale est \xE9gale \xE0 quel pourcentage de la charge de basculement (articulation compl\xE8te) ?",a:["50 %","60 %","80 %","100 %"],c:0,e:"Godet : 50 % (ISO 14397-1). Fourches : 80 % sur sol ferme et plat, 60 % sur terrain accident\xE9, selon la fiche technique."},{s:"stab",q:"Pourquoi la charge de basculement baisse-t-elle quand le chargeur est articul\xE9 ?",a:["Le contrepoids se rapproche de la ligne de basculement","Le godet s'\xE9loigne de l'essieu avant et p\xE8se plus","Les pneus du c\xF4t\xE9 int\xE9rieur s'\xE9crasent sous le poids","Le bras de levage monte moins haut en virage"],c:0,e:"En virage, le ch\xE2ssis arri\xE8re pivote : le contrepoids est moins loin de la ligne de basculement. Il \xE9quilibre donc moins bien la charge."},{s:"stab",q:"Pourquoi un godet charg\xE9 lev\xE9 haut est-il dangereux en d\xE9placement ?",a:["Le centre de gravit\xE9 monte et la marge diminue","Le godet cache la vue, sans autre effet","Le poids du godet augmente avec la hauteur","Les v\xE9rins de levage perdent leur pression"],c:0,e:"Plus le centre de gravit\xE9 est haut, plus une petite pente ou un virage peut renverser la machine sur le c\xF4t\xE9."},{s:"stab",q:"L'essieu arri\xE8re oscille. Sur quelle ligne la machine bascule-t-elle sur le c\xF4t\xE9 ?",a:["De la roue avant du c\xF4t\xE9 bas \xE0 l'axe de l'essieu arri\xE8re","De la roue avant \xE0 la roue arri\xE8re du c\xF4t\xE9 bas","De l'articulation centrale \xE0 la roue arri\xE8re du c\xF4t\xE9 bas","Du godet \xE0 l'axe de l'essieu arri\xE8re"],c:0,e:"L'essieu arri\xE8re pivote autour de son axe : il ne retient pas la machine sur le c\xF4t\xE9. La ligne de basculement est plus proche du centre. La marge est plus petite qu'elle ne para\xEEt."},{s:"stab",q:"Que faut-il faire sur un terrain accident\xE9 ?",a:["R\xE9duire la charge et la vitesse","Gonfler les pneus au maximum","Lever le godet pour mieux voir","Garder la charge du sol plat"],c:0,e:"Les charges nominales sont donn\xE9es pour un sol ferme et plat. Les bosses font bouger la charge : r\xE9duisez la charge et la vitesse."},{s:"stab",q:"Godet de 3,1 m\xB3, charge nominale de 5 841 kg. Quel mat\xE9riau d\xE9passe la charge nominale si le godet est plein ?",a:["Le sable mouill\xE9 (2,1 t/m\xB3)","Le gravier (1,8 t/m\xB3)","La pierre concass\xE9e (1,7 t/m\xB3)","La terre (1,6 t/m\xB3)"],c:0,e:"Poids = volume \xD7 densit\xE9. Sable mouill\xE9 : 3,1 \xD7 2,1 = 6,5 t, plus que 5 841 kg. Gravier : 3,1 \xD7 1,8 = 5,6 t, permis."},{s:"stab",q:"Vous passez du gravier au sable mouill\xE9 avec le m\xEAme godet. Que faites-vous ?",a:["Je remplis moins le godet : le sable est plus lourd","Je garde le m\xEAme remplissage : le volume est \xE9gal","Je cave plus le godet pour retenir le sable","Je roule plus lentement, godet plein comme avant"],c:0,e:"M\xEAme volume, mat\xE9riau plus dense : le godet plein est plus lourd. 3,1 m\xB3 de sable mouill\xE9 p\xE8sent environ 6,5 t, plus que la charge nominale. Rouler lentement ne corrige pas une surcharge."},{s:"dash",q:"Un voyant rouge s'allume pendant le travail. Que faites-vous ?",a:["J'arr\xEAte la machine en lieu s\xFBr et j'avise","Je finis la t\xE2che, puis j'avise le m\xE9canicien","Je note le code et je finis le quart","Je r\xE9duis la vitesse et je continue"],c:0,e:"Rouge : arr\xEAt imm\xE9diat, en lieu s\xFBr. Jaune : corrigez bient\xF4t. Vert ou bleu : fonction en marche."},{s:"dash",q:"\xC0 quoi sert la position de flottement ?",a:["Laisser le godet suivre le sol pour niveler","Abaisser le bras plus vite vers le sol","Garder le bras en haut sans pression","Amortir le bras pendant les d\xE9placements"],c:0,e:"En flottement, les v\xE9rins ne poussent plus et ne retiennent plus : le bras suit le sol sous son poids. Avec le godet lev\xE9, le bras descend seul. L'amortissement du bras, c'est la suspension de confort."},{s:"dash",q:"Au contact, tous les voyants s'allument quelques secondes. Pourquoi ?",a:["C'est le test des voyants","La machine a plusieurs d\xE9fauts","La batterie est trop faible","Le pr\xE9chauffage est en marche"],c:0,e:"Si un voyant ne s'allume pas au test, l'ampoule ou le capteur est d\xE9fectueux. Il ne vous avertira pas d'un probl\xE8me : avisez le m\xE9canicien."},{s:"dash",q:"Quand verrouiller les commandes hydrauliques ?",a:["Pour rouler sur la route et avant de quitter le si\xE8ge","Pendant le chargement au tas, pour plus de force","Pendant le nivellement, pour garder le godet \xE0 plat","Seulement pendant le remorquage de la machine"],c:0,e:"Commandes verrouill\xE9es : un geste involontaire ne fait pas bouger le bras ni le godet."},{s:"dash",q:"Le voyant de pression de freinage s'allume. Que faites-vous ?",a:["J'arr\xEAte en lieu s\xFBr et je serre le frein de stationnement","Je roule lentement jusqu'au garage, puis j'avise","Je pompe la p\xE9dale de frein et je continue le travail","Je freine avec le godet au sol et je continue le travail"],c:0,e:"Les freins peuvent ne plus fonctionner. Arr\xEAtez pendant que la pression permet encore de freiner. Ne conduisez pas la machine."},{s:"dash",q:"Le voyant de direction de secours s'allume en d\xE9placement. Que faites-vous ?",a:["J'arr\xEAte la machine en lieu s\xFBr, sans attendre","Je continue : la pompe de secours suffit","Je finis le voyage, puis j'avise le m\xE9canicien","Je tourne plus lentement et je continue"],c:0,e:"La pompe de secours fonctionne seulement un temps court. Ensuite, la direction devient tr\xE8s dure. Arr\xEAtez en lieu s\xFBr."},{s:"discover",q:"Quelle pi\xE8ce relie le ch\xE2ssis avant au ch\xE2ssis arri\xE8re ?",a:["L'articulation centrale","L'essieu arri\xE8re oscillant","La timonerie en Z","L'attache rapide"],c:0,e:"Le chargeur tourne en pliant \xE0 l'articulation centrale. L'essieu oscillant est sous le ch\xE2ssis arri\xE8re."},{s:"discover",q:"Quelle pi\xE8ce fait pivoter le godet ?",a:["Le v\xE9rin de cavage","Les v\xE9rins de levage","Les v\xE9rins de direction","L'attache rapide"],c:0,e:"Le v\xE9rin de cavage, par la timonerie en Z, cave ou d\xE9verse le godet. Les v\xE9rins de levage montent et descendent le bras."},{s:"discover",q:"Quelle pi\xE8ce emp\xEAche l'articulation de bouger pendant l'entretien ?",a:["La barre de verrouillage de l'articulation","Le frein de stationnement serr\xE9","Le verrouillage des commandes hydrauliques","Les cales plac\xE9es sous les roues"],c:0,e:"La barre rouge relie les deux ch\xE2ssis. Le verrouillage des commandes bloque le bras et le godet, pas la direction. Retirez la barre avant de conduire."},{s:"discover",q:"\xC0 quoi sert le contrepoids ?",a:["\xC9quilibrer le godet charg\xE9 devant l'essieu avant","Prot\xE9ger le moteur et le radiateur contre les chocs arri\xE8re","Augmenter l'adh\xE9rence des roues avant","Baisser le centre de gravit\xE9 de la cabine"],c:0,e:"Le contrepoids \xE9quilibre la charge de l'autre c\xF4t\xE9 de l'essieu avant. Ne le retirez jamais et n'ajoutez pas de poids sans l'accord du fabricant."},{s:"discover",q:"Pourquoi l'essieu arri\xE8re oscille-t-il ?",a:["Pour garder les 4 roues au sol sur un sol in\xE9gal","Pour emp\xEAcher le renversement dans une pente","Pour r\xE9duire le rayon de braquage du chargeur","Pour amortir les chocs du godet charg\xE9"],c:0,e:"L'oscillation garde l'adh\xE9rence des 4 roues. Elle ne prot\xE8ge pas contre le renversement : en pente, elle r\xE9duit m\xEAme la marge sur le c\xF4t\xE9."},{s:"discover",q:"Une jante est fissur\xE9e, pneu mont\xE9. Un coll\xE8gue veut la souder. Que faites-vous ?",a:["Je l'arr\xEAte : le pneu peut exploser","Je le laisse souder, pneu d\xE9gonfl\xE9 \xE0 moiti\xE9","Je le laisse souder avec un \xE9cran facial","Je le laisse souder si le pneu est froid"],c:0,e:"La chaleur augmente la pression et peut enflammer les gaz dans le pneu. Le pneu peut exploser. Faites d\xE9monter le pneu par une personne form\xE9e."},{s:"discover",q:"Pendant le gonflage d'un pneu, o\xF9 devez-vous vous tenir ?",a:["\xC0 c\xF4t\xE9 de la bande de roulement","Devant la jante, pr\xE8s du manom\xE8tre","Accroupi pr\xE8s de la valve","Devant le flanc du pneu, \xE0 1 m"],c:0,e:"Si la jante ou le pneu c\xE8de, les pi\xE8ces partent vers l'ext\xE9rieur, devant le flanc. Faites le gonflage dans une cage. Restez \xE0 c\xF4t\xE9 de la bande de roulement."}],wc="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",Na=[{r:"Faites la v\xE9rification journali\xE8re avant chaque quart",art:"manuel"},{r:"Montez et descendez avec 3 points d'appui, sans sauter",art:"troisPoints"},{r:"Bouclez la ceinture avant de d\xE9marrer",art:"ceinture"},{r:"Gardez les pi\xE9tons hors du rayon d'action",art:"angleMort"},{r:"Ne vous tenez jamais dans l'articulation centrale",art:"articulation"},{r:"Roulez avec le godet bas",art:"transport"},{r:"En pente, roulez en ligne droite, le c\xF4t\xE9 lourd du c\xF4t\xE9 du haut",art:"pente"},{r:"Respectez la charge nominale de l'outil",art:"fourches"},{r:"Restez \xE0 3 m ou plus des lignes \xE9lectriques, plus loin si la tension d\xE9passe 125\xA0000 V",art:"ligne"},{r:"Au stationnement : godet au sol, frein serr\xE9, commandes verrouill\xE9es, cl\xE9 retir\xE9e",art:"stationnement"}].map((s,e)=>({...s,v:`R\xE8gle ${e+1}. ${s.r}.`})),$u=[{s:"Je reconnais les risques du chargeur et les r\xE8gles de pr\xE9vention.",tab:"theory"},{s:"Je nomme les pi\xE8ces essentielles du chargeur et leur fonction.",tab:"discover"},{s:"Je connais les m\xE9thodes de travail avec le godet, les fourches et le bras.",tab:"tech"},{s:"J'explique la charge de basculement et la charge nominale.",tab:"stab"},{s:"Je sais quoi faire quand un voyant rouge ou jaune s'allume.",tab:"dash"},{s:"Je fais la v\xE9rification journali\xE8re sans oublier de point.",tab:"ex"},{s:"Je transporte la charge avec le godet bas et je vide le godet au-dessus de la benne.",tab:"drive"}],qu=[{t:"V\xE9rification journali\xE8re",d:"L'exercice de la section Pratique, puis sur un vrai chargeur."},{t:"Conduite libre",d:"Au simulateur : le cycle de chargement, du tas au camion."},{t:"Pratique supervis\xE9e",d:"Sur un vrai chargeur, avec votre formateur, dans une zone d\xE9gag\xE9e."},{t:"\xC9valuation",d:"Le formateur \xE9value l'inspection, les man\u0153uvres et le stationnement."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les machines de son milieu."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur et les changements de machine."}],Dn=[{k:"tour",t:"Tour de la machine",ok:"Aucune personne ni objet sous la machine ou autour.",bad:"Une flaque d'huile fra\xEEche est sous le ch\xE2ssis avant."},{k:"pneus",t:"Pneus et roues",ok:"Pression correcte, aucune coupure, tous les \xE9crous en place. Aucune fissure ni soudure sur les jantes.",bad:"Un pneu avant a une coupure profonde sur le flanc."},{k:"godet",t:"Godet, lame et dents",ok:"Lame boulonn\xE9e, dents et goupilles en place.",bad:"Une dent manque et sa goupille est absente."},{k:"attache",t:"Attache rapide",ok:"Les deux axes de verrouillage sont sortis et engag\xE9s.",bad:"Un axe de verrouillage n'est pas engag\xE9 dans l'outil."},{k:"hydro",t:"V\xE9rins et flexibles",ok:"Aucune fuite, flexibles sans usure ni pli.",bad:"Un flexible du v\xE9rin de cavage est us\xE9 jusqu'\xE0 la tresse d'acier."},{k:"articulation",t:"Articulation et barre de verrouillage",ok:"Axes graiss\xE9s. La barre est rang\xE9e.",bad:"La barre de verrouillage est encore install\xE9e entre les ch\xE2ssis."},{k:"niveaux",t:"Niveaux",ok:"Huile moteur, liquide de refroidissement et huile hydraulique au bon niveau.",bad:"Le niveau d'huile hydraulique est sous le rep\xE8re minimal."},{k:"radiateur",t:"Radiateur et filtre \xE0 air",ok:"Radiateur propre, indicateur du filtre \xE0 air au vert.",bad:"Le radiateur est bouch\xE9 par de la paille et de la poussi\xE8re."},{k:"acces",t:"Marches et mains courantes",ok:"Marches propres, mains courantes solides.",bad:"Une marche est couverte de glace et de boue."},{k:"cabine",t:"Cabine, vitres et r\xE9troviseurs",ok:"Vitres propres, r\xE9troviseurs r\xE9gl\xE9s, extincteur charg\xE9.",bad:"Le r\xE9troviseur gauche est cass\xE9."},{k:"ceinture",t:"Ceinture de s\xE9curit\xE9",ok:"La ceinture se boucle et se r\xE9tracte bien.",bad:"La sangle de la ceinture est coup\xE9e."},{k:"voyants",t:"Voyants et instruments",ok:"Au contact, tous les voyants s'allument. Moteur en marche, ils s'\xE9teignent.",bad:"Le voyant de pression de freinage reste allum\xE9, moteur en marche."},{k:"feux",t:"Klaxon, feux et gyrophare",ok:"Le klaxon, les phares et le gyrophare fonctionnent.",bad:"Le gyrophare ne s'allume pas."},{k:"recul",t:"Alarme de recul",ok:"L'alarme sonne en marche arri\xE8re.",bad:"L'alarme ne sonne pas en marche arri\xE8re."},{k:"freins",t:"Freins et direction",ok:"Les freins de service et de stationnement retiennent la machine. La direction r\xE9pond.",bad:"La machine avance lentement, frein de stationnement serr\xE9."},{k:"commandes",t:"Bras et godet",ok:"Le bras et le godet bougent sans \xE0-coup. Le verrouillage des commandes fonctionne.",bad:"Le godet lev\xE9 descend seul, levier au neutre."}],Tc=["Avant de rouler, bouclez la **ceinture**. Desserrez le **frein de stationnement**, puis choisissez le sens de marche.","Approchez le tas **en ligne droite**, le godet **\xE0 plat** au sol, \xE0 basse vitesse.","Dans le tas, **cavez** le godet par petits coups pour le remplir. Le godet trop \xE0 plat laisse d\xE9border le mat\xE9riau.","Transportez la charge avec le godet **bas**, \xE0 environ 40 cm du sol : le centre de gravit\xE9 reste bas et vous voyez devant.","Levez le godet **seulement pr\xE8s du camion**, chargeur arr\xEAt\xE9 ou \xE0 tr\xE8s basse vitesse. Ne freinez pas brusquement avec le godet lev\xE9.","Ralentissez **avant** le virage. Un virage rapide avec le godet lev\xE9 peut renverser le chargeur sur le c\xF4t\xE9.","Arr\xEAtez le chargeur avant de **changer de sens de marche**. En marche arri\xE8re, regardez derri\xE8re vous."],Wu=[["W ou \u2191","G\xE2chette droite (RT)","Acc\xE9l\xE9rateur"],["S, \u2193 ou Espace","G\xE2chette gauche (LT)","Frein de service"],["A, D ou \u2190, \u2192","Manche gauche","Direction : articulation vers la gauche ou vers la droite"],["E \xB7 X \xB7 Q","Bouton sup\xE9rieur droit (RB) : un cran vers l'avant \xB7 bouton sup\xE9rieur gauche (LB) : un cran vers l'arri\xE8re","S\xE9lecteur de marche : marche avant \xB7 point mort \xB7 marche arri\xE8re"],["1 \xB7 2","Pav\xE9 directionnel \u2193 \xB7 \u2191","Rapport 1 (7 km/h au plus) \xB7 rapport 2 (13 km/h au plus)"],["R \xB7 F","Manche droit : tirer \xB7 pousser","Lever \xB7 abaisser le bras"],["T \xB7 G","Manche droit : \xE0 gauche \xB7 \xE0 droite","Caver \xB7 d\xE9verser le godet"],["P","Bouton X","Frein de stationnement"],["B","Bouton B","Ceinture"],["H","Bouton A","Klaxon"],["C","Bouton Y","Vue : arri\xE8re, cabine, dessus"],["Tab","Bouton Menu \u2630","Aide-m\xE9moire des commandes"],["\xC9chap","Bouton Affichage \u29C9","Quitter la conduite"]];var Ke=s=>document.querySelector(s),bn=s=>[...document.querySelectorAll(s)],Qn=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gi=s=>Qn(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),$i=(s,e,t)=>Math.max(e,Math.min(t,s)),Ac=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Xu=["Le chargeur sur roues creuse, ramasse, transporte et charge des mat\xE9riaux : gravier, sable, terre, neige, pierre concass\xE9e.","Le mod\xE8le pr\xE9sent\xE9 est un **chargeur articul\xE9 d'environ 18 t**, avec un godet de **3,1 m\xB3**. Le **ch\xE2ssis avant** porte le bras et le godet. Le **ch\xE2ssis arri\xE8re** porte la cabine, le moteur et le contrepoids.","Le chargeur fait **3 mouvements de travail** : le **levage** du bras, le **cavage** du godet (vers l'arri\xE8re ou vers l'avant) et l'**articulation** pour tourner.","Les boutons sous la vue font bouger le bras, le godet et l'articulation. Observez les v\xE9rins pendant le mouvement."],Kv=s=>`${s.n}. ${s.d} ${s.r}`,za=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:.9,pitch:.3,dist:13,target:new L(.3,1.7,0)},this.cam={yaw:.9,pitch:.3,dist:13,target:new L(.3,1.7,0)},this.anim=null,this.pose={lift:.08,curl:.25,steer:0},this.hold=null,this.buildList(),this.bindPointer(),Ke("#xp-side").addEventListener("click",n=>{let i=n.target.closest("[data-act]");i&&(i.dataset.act==="xp-prev"&&this.step(-1),i.dataset.act==="xp-next"&&this.step(1),i.dataset.act==="xq-start"&&this.startQuiz())}),Ke("#xp-foot").addEventListener("click",n=>{let i=n.target.closest("[data-act]");i&&i.dataset.act==="xp-prev"&&this.step(-1),i&&i.dataset.act==="xp-next"&&this.step(1)}),bn("#xp-view [data-view]").forEach(n=>n.addEventListener("click",i=>{i.stopPropagation(),this.setView(n.dataset.view)})),bn("#xp-moves [data-mv]").forEach(n=>{let i=()=>{this.hold=null,n.classList.remove("on")};n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.anim=null,this.hold=n.dataset.mv,n.classList.add("on");try{n.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,i)});let t=Ke('#xp-moves [data-act="xp-pose"]');t&&t.addEventListener("click",n=>{n.stopPropagation(),this.anim=null,this.pose={lift:.08,curl:.25,steer:0}})}buildList(){let e=ot.filter(i=>i.s).length;this.ref=new Map;let t=0;pr.forEach((i,r)=>ot.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${Qn(Vi("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le chargeur.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${ot.length}</small></button></div>`;pr.forEach((i,r)=>{let a=ot.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${Qn(i)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${Qn(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Ke("#xp-list").innerHTML=n,Ke("#xp-list").addEventListener("click",i=>{let r=i.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=i.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Ke("#xp-list").classList.toggle("only-key",e==="key"),bn(".xp-filter [data-filter]").forEach(n=>{let i=n.dataset.filter===e;n.classList.toggle("on",i),n.setAttribute("aria-pressed",String(i))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return pr.forEach((t,n)=>ot.forEach((i,r)=>{i.g===n&&(this.filter!=="key"||i.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=ot.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Ke("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${ot.length} en tout`,Ke("#xp-bar").style.width=`${t/e.length*100}%`,bn(".xp-sec").forEach(r=>{let a=ot.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),i=n.indexOf(this.idx);Ke("#xp-count").textContent=i>=0?`${i+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return ot.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.showScreen(null),Ke("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,ot.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Ke("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Ke("#xp-label").style.display="none",t.machine.highlight(null),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.userZoom=!1,this.app.machine.highlight(null),Object.assign(this.orbit,{yaw:.9,pitch:.3,dist:13}),this.orbit.target.set(.3,1.7,0),Ke("#xp-label").style.display="none",bn(".xp-detail").forEach(e=>e.remove()),bn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.viewMode="iso",this.syncViewBtns(),this.fillSheet())}select(e){this.hideLabel=!1,this.userZoom=!1;let t=ot.length;this.idx=(e+t)%t;let n=ot[this.idx],i=this.app.machine;this.anim=n.anim?{kind:n.anim,t:0}:null,n.anim||(this.pose={lift:.08,curl:.25,steer:0}),i.update(this.pose,0),i.highlight(n.id);let r=i.partSize(n.id);this.orbit.target.copy(i.partCenter(n.id)),this.orbit.dist=$i(r*1.5,2.6,16),n.id==="chargeur"&&(this.orbit.target.set(.3,1.7,0),this.orbit.dist=13),["barreArt","marchepied"].includes(n.id)&&(this.orbit.yaw=3.4,this.orbit.pitch=.2),["articulation","verinsDir"].includes(n.id)&&(this.orbit.yaw=2.6,this.orbit.pitch=.75,this.orbit.dist=Math.max(this.orbit.dist,6)),(n.id==="alarmeRecul"||n.id==="contrepoids"||n.id==="echappement")&&(this.orbit.yaw=-1.9,this.orbit.pitch=.3),Ke("#xp-label").textContent=n.n,bn(".xp-detail").forEach(o=>o.remove()),bn(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let a=Ke(".xp-item.active");if(this.catalog()){this.syncProgress(),this.viewMode=r<2.2?"proche":this.viewMode&&this.viewMode!=="proche"?this.viewMode:"iso",this.applyView(),this.fillSheet(),a&&requestAnimationFrame(()=>a.scrollIntoView({block:"nearest"}));return}if(a){let o=document.createElement("div");o.className="xp-detail",o.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${Gi(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Gi(n.r)}</p></div>`,a.after(o),requestAnimationFrame(()=>{a.scrollIntoView({block:"nearest"}),o.scrollIntoView({block:"nearest"})})}this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(Kv(ot[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Ke(`.xp-item[data-part="${ot.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Ke("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.applyView()}applyView(){this.userZoom=!1;let e={iso:[.9,.3],cote:[0,.08],gauche:[Math.PI,.08],face:[Math.PI/2,.1],arriere:[-Math.PI/2,.15],dessus:[1e-4,1.3]};if(this.viewMode!=="proche"){let[t,n]=e[this.viewMode]||e.iso;this.orbit.yaw=t,this.orbit.pitch=n,this.idx<0||ot[this.idx].id==="chargeur"?(this.orbit.dist=13,this.orbit.target.set(.3,1.7,0)):this.orbit.dist=Math.max(this.orbit.dist,7)}else this.idx>=0&&(this.orbit.pitch=.2,this.orbit.dist=$i(this.app.machine.partSize(ot[this.idx].id)*1.6,2.2,7));this.syncViewBtns()}syncViewBtns(){bn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}centerInFrame(e,t,n){let i=Ke("#xp-view");if(!i)return;let r=i.getBoundingClientRect();if(r.height<40)return;let a=i.querySelector(".xv-views"),o=i.querySelector(".xv-hint"),l=a?a.getBoundingClientRect().bottom-r.top+6:0,c=o?r.bottom-o.getBoundingClientRect().top+4:0,h=Ke("#xp-moves"),u=h&&h.getClientRects().length?h.getBoundingClientRect():null;u&&u.top<r.bottom&&u.top>r.top+r.height*.4&&u.left<r.right&&u.right>r.left&&(c=Math.max(c,r.bottom-u.top+6));let d=1-2*l/r.height,f=-1+2*c/r.height,g=this.lastBox,v=new L,m=9,p=-9,_=9,b=-9;for(let C=0;C<8;C++){if(v.set(C&1?g.max.x:g.min.x,C&2?g.max.y:g.min.y,C&4?g.max.z:g.min.z).project(e),v.z>1)return;m=Math.min(m,v.x),p=Math.max(p,v.x),_=Math.min(_,v.y),b=Math.max(b,v.y)}let x=(m+p)/2,D=(_+b)/2-(f+d)/2,T=Math.tan(yu.degToRad(e.fov)/2),R=new L().setFromMatrixColumn(e.matrixWorld,0),P=new L().setFromMatrixColumn(e.matrixWorld,1),S=Math.min(1,n*1.5);if(this.frameAdj.addScaledVector(R,x*t*T*e.aspect*S).addScaledVector(P,D*t*T*S),this.frameAdj.length()>4&&this.frameAdj.setLength(4),this.userZoom)return;let y=Math.max((p-m)/2,(b-_)/(d-f))/.8;Number.isFinite(y)&&y>.05&&(this.fitScale=$i((this.fitScale||1)*(1+(y-1)*S*.6),Math.min(1,1.2/Math.max(.1,this.cam.dist)),3))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e){this.layoutKey&&(Ke("#xp-moves").removeAttribute("style"),this.layoutKey=null);return}let t=window.innerWidth,n=window.innerHeight,i=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+i,l=$i(t*.19,290,380),c=o+l+i,h=t-c-i,u=Math.round(h*.6),d=h-u-i,f=Math.round((n-3*i)*.74),g=(v,m,p,_,b)=>Object.assign(Ke(v).style,{left:`${m}px`,top:`${p}px`,width:`${_}px`,height:`${b}px`});g("#xp-right",o,i,l,n-2*i),g("#xp-sheet",c,i,d,f),g("#xp-view",c+d+i,i,u,f),g("#xp-foot",c,2*i+f,h,n-3*i-f),Object.assign(Ke("#xp-moves").style,{left:`${c+d+i+u/2}px`,top:`${i+f-10}px`,bottom:"auto",transform:"translate(-50%, -100%)",maxWidth:`${u-20}px`})}fillSheet(){let e=Ke("#xp-sheet"),t=Ke("#xp-foot"),n=ot[this.idx],i=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${Qn(Ke("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le chargeur sur roues articul\xE9</h2>${Xu.slice(0,2).map(r=>`<p>${Gi(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Xu.slice(2).map(r=>`<p>${Gi(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le chargeur.</p></div>${i}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${Qn(pr[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${Qn(n.n)}</h2><h4>Fonction</h4><p>${Gi(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Gi(n.r)}</p></div>${i}</div>`}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Ac(ot.filter(n=>n.s&&n.id!=="chargeur")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let i=Math.round(e.good/e.pool.length*100);i>=80&&this.app.progressSet("partsQuiz"),Ke("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${i>=80?"good":"bad"}">${i>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${i} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Ke("#xq-again").onclick=()=>this.startQuiz(),Ke("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(ot.indexOf(t)),Ke("#xp-label").style.display="none",this.hideLabel=!0;let n=Ac([t,...Ac(ot.filter(i=>i!==t&&i.id!=="chargeur")).slice(0,3)]);Ke("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(i=>`<button data-xq="${ot.indexOf(i)}">${Qn(i.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,bn("#xq-body [data-xq]").forEach(i=>i.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+i.dataset.xq===ot.indexOf(t);r&&e.good++,bn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===ot.indexOf(t)&&a.classList.add("right")}),r||i.classList.add("wrong"),Ke("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Ke("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${Qn(t.n)}.</b>`} ${Gi(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Ke("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}bindPointer(){let e=this.app.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{this.app.mode==="explore"&&(t={x:n.clientX,y:n.clientY,moved:0})}),window.addEventListener("pointermove",n=>{if(!t||this.app.mode!=="explore")return;let i=n.clientX-t.x,r=n.clientY-t.y;t.moved+=Math.abs(i)+Math.abs(r),t.x=n.clientX,t.y=n.clientY,this.orbit.yaw-=i*.006,this.orbit.pitch=$i(this.orbit.pitch+r*.005,-.6,1.35)}),window.addEventListener("pointerup",n=>{t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(n),t=null}),e.addEventListener("wheel",n=>{this.app.mode==="explore"&&(this.orbit.dist=$i(this.orbit.dist*(n.deltaY>0?1.1:.9),1.5,30),this.userZoom=!0)},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Ke("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},i=new se((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(i.x)>1||Math.abs(i.y)>1)return;let r=new Aa;r.setFromCamera(i,t.camera);let a=[],o=new Map;for(let[u,d]of Object.entries(t.machine.parts))for(let f of d)a.push(f),o.set(f,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=ot.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!ot[h].s&&this.setFilter("all"),this.select(h),this.say())}animate(e){let t=this.pose,n={lift:[0,1],curl:[-.85,.7],steer:[-.7,.7]};if(this.hold){let[i,r]={up:["lift",1],down:["lift",-1],curlIn:["curl",1],curlOut:["curl",-1],left:["steer",1],right:["steer",-1]}[this.hold],a={lift:.28,curl:.7,steer:.45}[i];t[i]=$i(t[i]+r*a*e,n[i][0],n[i][1])}else if(this.anim){let i=this.anim;i.t+=e;let r=(Math.sin(i.t*.9-Math.PI/2)+1)/2;i.kind==="lift"&&(t.lift=.08+.85*r,t.curl=.25+.2*r),i.kind==="curl"&&(t.lift=.45,t.curl=.55-1.3*r),i.kind==="steer"&&(t.steer=Math.sin(i.t*.7)*.68)}this.app.machine.update(t,this.app.clock.elapsedTime)}update(e){this.animate(e);let t=this.cam,n=this.orbit,i=this.snap?1:Math.min(1,e*4);this.snap0=this.snap,this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*i,t.pitch+=(n.pitch-t.pitch)*i,t.dist+=(n.dist-t.dist)*i,t.target.lerp(n.target,i);let a=this.app.camera;this.layoutCatalog();let o=document.body.classList.contains("xp-catalog"),l=this.frameAdj||(this.frameAdj=new L),c=t.dist;if(o){let _=this.idx<0?"chargeur":ot[this.idx].id,b=this.app.machine.bounds(_);this.lastBox=b.isEmpty()?null:b,this.frameId!==`${_}|${this.viewMode}`&&(this.frameId=`${_}|${this.viewMode}`,this.fitScale=1,l.set(0,0,0)),!this.userZoom&&this.fitScale&&(c*=this.fitScale);let x=Ke("#xp-view").getBoundingClientRect();x.height>0&&(a.aspect=x.width/x.height),a.updateProjectionMatrix()}else l.set(0,0,0),this.lastBox=null,this.fitScale=1,this.frameId=null;let h=t.target.clone().add(l);a.position.set(h.x+Math.sin(t.yaw)*Math.cos(t.pitch)*c,Math.max(.3,h.y+Math.sin(t.pitch)*c),h.z+Math.cos(t.yaw)*Math.cos(t.pitch)*c),a.lookAt(h),a.updateMatrixWorld(),o&&this.lastBox&&this.centerInFrame(a,c,this.snap0?1:Math.min(1,e*4));let u=Ke("#xp-label");if(this.idx<0||this.hideLabel){u.style.display="none";return}let d=this.app.machine,f=ot[this.idx].id,g=d.bounds(f);if(g.isEmpty())return;let v=g.getCenter(new L);a.updateMatrixWorld();let m=new L(v.x,g.max.y,v.z).project(a),p=document.body.classList.contains("xp-catalog")?Ke("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};u.style.left=`${p.left+(m.x*.5+.5)*p.width}px`,u.style.top=`${p.top+(-m.y*.5+.5)*p.height}px`,u.style.display=m.z<1&&Math.abs(m.x)<.98&&Math.abs(m.y)<.98?"block":"none"}};var ei=1.7,Qv=Math.tan(36*Math.PI/180),ka=class{constructor(e,{cx:t,cz:n,size:i,n:r,color:a,floor:o,init:l}){if(Object.assign(this,{cx:t,cz:n,size:i,n:r}),this.cell=i/r,this.h=new Float32Array((r+1)*(r+1)),l)for(let h=0;h<=r;h++)for(let u=0;u<=r;u++)this.h[h*(r+1)+u]=l(this.x(u)-t,this.z(h)-n);this.initial=this.h.slice();let c=new Ln(i,i,r,r);c.rotateX(-Math.PI/2),this.geo=c,this.cFloor=new $e(o),this.cMat=new $e(a),c.setAttribute("color",new jt(new Float32Array(c.attributes.position.count*3),3)),this.mesh=new Be(c,new zt({color:16777215,vertexColors:!0,roughness:1})),this.mesh.position.set(t,0,n),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0,e.add(this.mesh),this.dirty=!0,this.active=0,this.sync()}x(e){return this.cx-this.size/2+e*this.cell}z(e){return this.cz-this.size/2+e*this.cell}reset(){this.h.set(this.initial),this.dirty=!0,this.sync()}inside(e,t,n=0){let i=this.size/2-n;return Math.abs(e-this.cx)<i&&Math.abs(t-this.cz)<i}height(e,t){let n=this.n,i=(e-this.cx+this.size/2)/this.cell,r=(t-this.cz+this.size/2)/this.cell;if(i<0||r<0||i>n||r>n)return 0;let a=Math.min(n-1,Math.floor(i)),o=Math.min(n-1,Math.floor(r)),l=i-a,c=r-o,h=this.h,u=n+1;return(h[o*u+a]*(1-l)+h[o*u+a+1]*l)*(1-c)+(h[(o+1)*u+a]*(1-l)+h[(o+1)*u+a+1]*l)*c}volume(){let e=0;for(let t of this.h)e+=t;return e*this.cell*this.cell}take(e,t,n){let i=this.n+1,r=this.cell*this.cell,a=[],o=0;for(let h=0;h<=this.n;h++)for(let u=0;u<=this.n;u++){let d=h*i+u,f=this.h[d]-t;f>0&&e(this.x(u),this.z(h))&&(a.push([d,f]),o+=f*r)}if(o<=0||n<=0)return 0;let l=Math.min(n,o),c=l/o;for(let[h,u]of a)this.h[h]-=u*c;return this.dirty=!0,this.active=90,l}add(e,t,n,i=.7){let r=this.n+1,a=this.cell*this.cell,o=[],l=0;for(let c=0;c<=this.n;c++){let h=this.z(c)-t;if(!(Math.abs(h)>i))for(let u=0;u<=this.n;u++){let d=this.x(u)-e;if(Math.abs(d)>i)continue;let f=1-(d*d+h*h)/(i*i);f>0&&u>0&&c>0&&u<this.n&&c<this.n&&(o.push([c*r+u,f]),l+=f)}}if(!l)return!1;for(let[c,h]of o)this.h[c]+=n*h/l/a;return this.dirty=!0,this.active=120,!0}relax(){if(this.active<=0)return;this.active--;let e=this.n,t=e+1,n=this.h,i=Qv*this.cell,r=0;for(let a=0;a<2;a++)for(let o=1;o<e;o++)for(let l=1;l<e;l++){let c=o*t+l;for(let h of[1,t,-1,-t]){let u=n[c]-n[c+h];if(u>i){let d=(u-i)*.25;n[c]-=d,n[c+h]+=d,r+=d}}}r>1e-4?this.dirty=!0:this.active=0}sync(){if(!this.dirty)return;this.dirty=!1;let e=this.geo.attributes.position,t=this.n,n=t+1,i=this.geo.attributes.color,r=new $e;for(let a=0;a<=t;a++)for(let o=0;o<=t;o++){let l=a*n+o,c=this.h[l];e.setY(l,Math.max(.012,c)),r.copy(this.cFloor).lerp(this.cMat,Math.min(1,c/.12)),i.setXYZ(l,r.r,r.g,r.b)}e.needsUpdate=!0,i.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}},Un=class{constructor(e,t,n,i,r,a){Object.assign(this,{cx:e,cz:t,hx:n,hz:i,ang:r,top:a})}local(e,t){let n=e-this.cx,i=t-this.cz,r=Math.cos(this.ang),a=Math.sin(this.ang);return[n*r-i*a,n*a+i*r]}contains(e,t,n=0){let[i,r]=this.local(e,t);return Math.abs(i)<this.hx+n&&Math.abs(r)<this.hz+n}},Fa=class{constructor(e){this.g=new bt,this.g.visible=!1,e.add(this.g);let t=this.g,n=(d,f={})=>{var g,v;return new zt({color:d,roughness:(g=f.r)!=null?g:.9,metalness:(v=f.m)!=null?v:0})},i=(d,f,g,v,m,p,_,b=t)=>{let x=new Be(new rn(d,f,g),v);return x.position.set(m,p,_),x.castShadow=!0,x.receiveShadow=!0,b.add(x),x},r=new Be(new Ln(140,140),n(11774876,{r:1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);let a=n(15921902,{r:.8}),o=(d,f,g,v)=>{let m=new Be(new Ln(g,v),a);m.rotation.x=-Math.PI/2,m.position.set(d,.01,f),t.add(m)};o(-5,-2.2,10,.12),o(-5,2.2,10,.12),o(-10,0,.12,4.5),this.pile=new ka(t,{cx:23,cz:0,size:18,n:72,color:9405812,floor:11774876,init:(d,f)=>{let g=Math.hypot(d,f*1.15),v=Math.max(0,1-g/6.2);return Math.min(2.9,3.6*v)+(v>0?.05*Math.sin(d*3.1)*Math.sin(f*2.7):0)}}),this.zone=new ka(t,{cx:8,cz:-17,size:9,n:36,color:9405812,floor:10459275,init:()=>0});let l=n(13223613,{r:.95});for(let d=0;d<6;d++)i(1.5,.75,.75,l,8-3.75+d*1.5,.375,-21.9);for(let d of[3.1,12.9])for(let f=0;f<3;f++)i(.75,.75,1.5,l,d,.375,-20.5+f*1.5);o(8,-12.6,9.6,.15),this.zoneBox=new Un(8,-17.3,4.4,4.4,0,0),this.blocks=[new Un(8,-21.9,4.6,.4,0,.75),new Un(3.1,-19,.4,2.3,0,.75),new Un(12.9,-19,.4,2.3,0,.75)],this.truck=this.buildTruck(n,i),this.cones=[];let c=n(16738835,{r:.6}),h=n(16777215,{r:.6});for(let[d,f]of[[4,-4.5],[8,-4.5],[12,-4.5],[4,4.5],[8,4.5],[12,4.5],[-2,9],[-2,-9]]){let g=new bt;g.position.set(d,0,f),t.add(g);let v=new Be(new jn(.19,.7,16),c);v.position.y=.35,v.castShadow=!0,g.add(v);let m=new Be(new gi(.1,.13,.1,16),h);m.position.y=.42,g.add(m);let p=new Be(new rn(.42,.04,.42),c);p.position.y=.02,g.add(p),this.cones.push({g,x:d,z:f,down:!1,x0:d,z0:f})}let u=n(2847641,{r:.6});i(.12,2.2,.12,u,2.6,1.1,-12.8),i(1.4,.6,.06,n(1986925),2.6,2.3,-12.8)}buildTruck(e,t){let n=new bt;this.g.add(n);let i=10,r=15;n.position.set(i,0,r);let a=e(14210250,{r:.7}),o=e(3027511,{r:.7}),l=e(11874860,{r:.6}),c=e(9417668,{r:.2});t(9.2,.35,1,o,.9,.95,0,n);let h=e(1842721,{r:.95});for(let d of[-2,-.6,4.6])for(let f of[-1,1]){let g=new Be(new gi(.55,.55,.4,20),h);g.rotation.x=Math.PI/2,g.position.set(d,.55,f*1.05),g.castShadow=!0,n.add(g)}t(5.6,.12,2.5,l,-.9,1.29,0,n),t(5.6,1.15,.1,l,-.9,1.9,-1.25,n),t(5.6,1.15,.1,l,-.9,1.9,1.25,n),t(.1,1.15,2.5,l,-3.7,1.9,0,n),t(.12,1.5,2.5,l,1.9,2.05,0,n),t(.9,.12,2.5,l,2.35,2.75,0,n),t(1.9,1.9,2.4,a,3.6,2.05,0,n),t(.05,.8,2,c,4.56,2.45,0,n),t(1.2,.7,.05,c,3.6,2.45,1.21,n),t(1.2,.7,.05,c,3.6,2.45,-1.21,n);let u=new Be(new rn(5.3,1,2.3),e(9405812,{r:1}));return u.position.set(-.9,1.35,0),u.visible=!1,u.castShadow=!0,n.add(u),{g:n,load:u,X:i,Z:r,vol:0,cap:9,bed:new Un(i-.9,r,2.7,1.15,0,1.35),obstacles:[new Un(i-.9,r,2.85,1.3,0,2.5),new Un(i+3.6,r,1.05,1.3,0,3),new Un(i+2.35,r,.5,1.3,0,2.85)]}}setTruckLoad(e){let t=this.truck;t.vol=e;let n=Math.min(1.25,e/(5.3*2.3));t.load.visible=e>.02,t.load.scale.y=Math.max(.02,n),t.load.position.y=1.35+t.load.scale.y/2}reset(){this.pile.reset(),this.zone.reset(),this.setTruckLoad(0),this.truck.leave=0;for(let e of this.cones)e.down=!1,e.x=e.x0,e.z=e.z0,e.g.position.set(e.x0,0,e.z0),e.g.rotation.set(0,0,0)}update(e=0){let t=this.truck;t.leave>0&&(t.leave-=e,t.leave<=0&&(t.leave=0,this.setTruckLoad(0)));for(let n of[this.pile,this.zone])n.relax(),n.sync()}};var qi=1.65,Rc=9.81,Lc=Math.PI/180,Cc=40*Lc,ex=[0,7,13],Yu=Kn.godet,Ps=[1.75,-.52],tx=[.32,-.45],nx=[.14,-.15],Zu=[.85,.05],ix=1.25,sx=.55,rx=-At.a0/(At.a1-At.a0),ax=Bi.bucketPoint(rx,0,...Zu).x-qi,Is=(s,e,t)=>Math.max(e,Math.min(t,s));var Oa=class{constructor(e){this.yard=e,this.reset()}reset(){this.x=-4.5,this.z=0,this.psi=0,this.gamma=0,this.v=0,this.gear="N",this.range=1,this.park=!0,this.belt=!1,this.lift=.06,this.curl=.2,this.load=0,this.delivered={truck:0,zone:0,spilt:0},this.stab={front:0,side:0},this.tip=null,this.events=[],this.contact=null,this.dist=0,this.aLong=0,this.aLat=0,this.pileDepth=0,this.joint()}joint(){let e=Math.cos(this.psi),t=Math.sin(this.psi);this.jx=this.x+qi*e,this.jz=this.z-qi*t}frontPt(e,t){let n=this.psi+this.gamma,i=Math.cos(n),r=Math.sin(n);return[this.jx+e*i+t*r,this.jz-e*r+t*i]}rearPt(e,t){let n=Math.cos(this.psi),i=Math.sin(this.psi);return[this.jx+e*n+t*i,this.jz-e*i+t*n]}bucket(e,t,n=this.lift,i=this.curl){return Bi.bucketPoint(n,i,e,t)}bucketLow(e,t){return Math.min(...[Ps,tx,nx].map(n=>this.bucket(n[0],n[1],e,t).y))}edgeHeight(){return this.bucket(...Ps).y}carryHeight(){return Math.max(0,this.bucketLow(this.lift,this.curl))}heldMax(e=this.curl){return Yu*1.15*Is((e+.45)/.7,0,1)}loadMass(){return this.load*ei*1e3}say(e,t,n="warn"){this.events.push({id:e,text:t,level:n})}step(e,t){var P;if(this.tip){this.tip.t+=e;return}let n=this.yard,i=t.lift>0?.18:.27,r=.65,a=Is(this.lift+t.lift*i*e,0,1),o=Is(this.curl+t.curl*r*e,-.85,.7),l=(o-this.curl)/e;(this.bucketLow(a,this.curl)>-.03||a>this.lift)&&(this.lift=a),(this.bucketLow(this.lift,o)>-.03||this.bucketLow(this.lift,o)>this.bucketLow(this.lift,this.curl))&&(this.curl=o);let c=34*Lc,h=Is(this.gamma+t.steer*c*e,-Cc,Cc),u=(h-this.gamma)/e,d=this.gear==="AV"?1:this.gear==="AR"?-1:0,f=ex[this.range]/3.6,g=0;if(d&&!this.park){let S=t.throttle;if(this.v*d<-.05)g=d*2.2*(.3+.7*S);else{let y=d*(.42+S*(f-.42)),C=y-this.v;g=Math.sign(C)*Math.min(Math.abs(C)*1.6,C*d>0?1.4*(.35+.65*S):.8)}}let v=d?.1:.25,m=t.brake*3.8+(this.park?5:0),p=this.v>0?this.pileDepth*(this.load>=this.heldMax()-.02?1.4:.45):0,_=v+m+p;if(Math.abs(this.v)>.001){let S=Math.sign(this.v),y=this.v+g*e;y-=S*_*e,Math.sign(y)!==S&&Math.abs(g)<_&&(y=0),this.v=y}else this.v=Math.abs(g)>_?Math.sign(g)*(Math.abs(g)-_)*e:0;let b=-(this.v-((P=this.vPrev)!=null?P:this.v))/e*Math.sign(this.v||1);this.vPrev=this.v;let x=Math.cos(h),D=(this.v*Math.sin(h)+qi*u)/(qi*x+qi),T=[this.x,this.z,this.psi,this.gamma];this.x+=this.v*Math.cos(this.psi)*e,this.z-=this.v*Math.sin(this.psi)*e,this.psi+=D*e,this.gamma=h,this.joint();let R=this.collide();R&&([this.x,this.z,this.psi,this.gamma]=T,this.joint(),Math.abs(this.v)>.7&&this.say("hit-"+R,{truck:"Contact avec le camion. Reculez, puis approchez lentement, en ligne droite.",block:"Contact avec les blocs de b\xE9ton. Reculez et reprenez l'approche.",pile:"Les roues avant montent sur le tas. Ne montez pas sur le tas : reculez."}[R],"bad"),this.v=0),this.contact=R,this.dist+=this.v*e,this.aLong=R?0:Is(b,0,6),this.aLat=this.v*D,this.scoop(e,l),this.spill(e),this.stability()}collide(){let e=this.yard,t=e.truck,n=this.carryHeight(),i=[[-3.5,-1.25],[-3.5,1.25],[-1.7,-1.45],[-1.7,1.45],[0,-1.3],[0,1.3],[1.65,-1.45],[1.65,1.45]].map(([o,l])=>o<=0?this.rearPt(o,l):this.frontPt(o,l)),r=this.bucket(...Ps).x,a=[[r,-1.5],[r,0],[r,1.5],[r-1.2,-1.5],[r-1.2,1.5]].map(([o,l])=>this.frontPt(o,l));for(let o of t.obstacles)if(i.some(([l,c])=>o.contains(l,c))||n<o.top&&a.some(([l,c])=>o.contains(l,c)))return"truck";for(let o of e.blocks)if(i.some(([l,c])=>o.contains(l,c))||n<o.top&&a.some(([l,c])=>o.contains(l,c)))return"block";for(let o of[-1.12,1.12]){let[l,c]=this.frontPt(1.65+.6*Math.sign(this.v||1),o);if(e.pile.height(l,c)>.75&&this.v>0)return"pile"}for(let o of e.cones){if(o.down)continue;if([...i,...a].some(([c,h])=>Math.hypot(c-o.x,h-o.z)<.45)||this.insideMachine(o.x,o.z)){o.down=!0;let c=Math.atan2(o.z-this.jz,o.x-this.jx);o.g.rotation.set(Math.sin(c)*1.4,0,-Math.cos(c)*1.4),o.g.position.y=.18,this.say("cone","C\xF4ne renvers\xE9. Gardez une distance avec les obstacles. Regardez dans la direction de la marche.","bad")}}return null}insideMachine(e,t){let n=(l,c,h)=>{let u=l-this.jx,d=c-this.jz,f=Math.cos(h),g=Math.sin(h);return[u*f-d*g,u*g+d*f]},[i,r]=n(e,t,this.psi);if(i>-3.5&&i<0&&Math.abs(r)<1.3)return!0;let[a,o]=n(e,t,this.psi+this.gamma);return a>0&&a<this.bucket(...Ps).x&&Math.abs(o)<1.5}scoop(e,t){let n=this.yard.pile,i=this.bucket(...Ps),r=i.y,a=0,o=this.heldMax()-this.load;for(let g=-3;g<=3;g++){let[v,m]=this.frontPt(i.x+.15,g*.43);a+=Is(n.height(v,m)-r,0,1.3)}if(a/=7,this.pileDepth=a,this.inPile=a>.05,!this.inPile)return;let l=Math.max(0,this.v)+Math.max(0,t)*.9;if(o<=.01){this.v>.2&&this.say("full",this.load>Yu*.95?"Le godet est plein. Cavez le godet, levez-le un peu, puis reculez.":"Le mat\xE9riau d\xE9borde : le godet est trop \xE0 plat. Cavez le godet pour le remplir.","info");return}if(l<=0)return;let c=Math.min(o,a*2.9*l*e),h=this.psi+this.gamma,u=Math.cos(h),d=Math.sin(h),f=(g,v)=>{let m=g-this.jx,p=v-this.jz,_=m*u-p*d,b=m*d+p*u;return _>i.x-.9&&_<i.x+.7&&Math.abs(b)<1.5};this.load+=n.take(f,r+.02,c)}spill(e){let t=this.heldMax();if(this.load<=t+1e-4){this.pouring=0;return}let n=Math.min(this.load-t,1.8*e);this.load-=n,this.pouring=n/e;let i=this.bucket(...Ps),[r,a]=this.frontPt(i.x+.25,0);this.pourAt=[r,i.y,a];let o=this.yard,l=o.truck;if(l.bed.contains(r,a,.2)&&i.y>2.2){let c=Math.max(0,l.cap*1.15-l.vol),h=Math.min(n,c);o.setTruckLoad(l.vol+h),this.delivered.truck+=h*ei,h<n&&(this.delivered.spilt+=(n-h)*ei),l.vol>=l.cap&&!(l.leave>0)&&(l.leave=4,this.say("truck-full","La benne est pleine. Le camion part, puis un camion vide le remplace.","good")),this.pourInto="truck"}else l.obstacles.some(c=>c.contains(r,a,.3))?(this.delivered.spilt+=n*ei,this.pourInto="spill",this.say("spill-truck","Le mat\xE9riau tombe \xE0 c\xF4t\xE9 de la benne. Centrez le godet au-dessus de la benne avant de d\xE9verser.","bad")):o.zone.inside(r,a,.8)?(o.zone.add(r,a,n),this.delivered.zone+=n*ei,this.pourInto="zone"):o.pile.inside(r,a,.8)?(o.pile.add(r,a,n),this.pourInto="pile",this.inPile||this.say("spill-pile","Le mat\xE9riau retombe sur le tas.","info")):(this.delivered.spilt+=n*ei,this.pourInto="spill",(this.v!==0||this.load>.3)&&this.say("spill","Mat\xE9riau renvers\xE9 hors de l'aire de d\xE9p\xF4t. Gardez le godet cav\xE9 pendant le transport.","bad"))}stability(){let e=this.loadMass(),t=Kn.masse,n=this.bucket(...Zu),i=Kn.baseLigne+(Kn.baseBraq-Kn.baseLigne)*Math.abs(this.gamma)/Cc,r=n.x-qi,a=(t*ix+e*Math.max(.5,n.y))/(t+e),o=this.v>.1?Math.max(0,this.aLong)*(t+e)*a:0,l=(e*Rc*r+o)/(i*Rc*ax),c=Math.abs(this.aLat)*a/(Rc*sx),h=.12;this.stab.front+=(l-this.stab.front)*h,this.stab.side+=(c-this.stab.side)*h,this.cgH=a,this.stab.side>=1?this.tip={kind:"side",t:0,dir:Math.sign(this.aLat)}:this.stab.front>=1&&(this.tip={kind:"front",t:0,dir:1})}kmh(){return this.v*3.6}articulationDeg(){return this.gamma/Lc}};var ox=/xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;function lx(s){return!s||/pupitre/i.test(s.id)?!1:s.mapping==="standard"||ox.test(s.id)}var Ju=new Map,Wi=(s,e)=>({pressed:!!s,value:e==null?s?1:0:e,touched:!!s});function cx(s){if(!s||s.mapping==="standard")return s;let e=r=>s.buttons[r]||Wi(!1),t=r=>s.axes[r]||0,n,i;if(s.axes.length>=6){let r=s.index+"|"+s.id,a=Ju.get(r)||{};Ju.set(r,a);let o=d=>{let f=t(d);return f!==0&&(a[d]=!0),a[d]?Math.min(1,Math.max(0,(f+1)/2)):0},l=o(2),c=o(5),h=t(6),u=t(7);n=[e(0),e(1),e(2),e(3),e(4),e(5),Wi(l>.1,l),Wi(c>.1,c),e(6),e(7),e(9),e(10),Wi(u<-.5||e(11).pressed),Wi(u>.5||e(12).pressed),Wi(h<-.5||e(13).pressed),Wi(h>.5||e(14).pressed),e(8)],i=[t(0),t(1),t(3),t(4)]}else n=Array.from({length:17},(r,a)=>e(a)),i=[t(0),t(1),t(2),t(3)];return{id:s.id,index:s.index,connected:s.connected,mapping:"standard",buttons:n,axes:i,original:s}}function ju(s){let e=[...navigator.getGamepads?navigator.getGamepads():[]].filter(n=>n&&n.connected&&n!==s&&!/pupitre/i.test(n.id)),t=e.find(n=>n.mapping==="standard")||e.find(n=>lx(n))||e[0];return t?cx(t):null}var Ku={KeyE:"gear-AV",KeyX:"gear-N",KeyQ:"gear-AR",Digit1:"range-1",Digit2:"range-2",Numpad1:"range-1",Numpad2:"range-2",KeyP:"park",KeyB:"belt",KeyC:"camera",KeyH:"horn",Tab:"help",Escape:"quit",KeyM:"mute"},Qu={0:"horn",1:"belt",2:"park",3:"camera",4:"gear-down",5:"gear-up",8:"quit",9:"help",12:"range-2",13:"range-1"},Ba=class{constructor(){this.keys=new Set,this.hold={},this.handlers=[],this.padPrev=[],this.active=!1,this.lastDevice="clavier",addEventListener("keydown",e=>{this.active&&(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault(),!e.repeat&&Ku[e.code]&&this.fire(Ku[e.code]),this.keys.add(e.code),this.lastDevice="clavier"))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}onAction(e){this.handlers.push(e)}fire(e){for(let t of this.handlers)t(e)}reset(){this.keys.clear(),this.hold={}}pad(){var r,a;let e=ju();if(!e)return null;let t=e.buttons.map(o=>!!(o&&o.pressed));t.forEach((o,l)=>{o&&!this.padPrev[l]&&Qu[l]&&this.fire(Qu[l])}),this.padPrev=t;let n=o=>{let l=Math.abs(o||0);return l<.15?0:Math.sign(o)*((l-.15)/.85)**1.6},i={steer:-n(e.axes[0]),throttle:(((r=e.buttons[7])==null?void 0:r.value)||0)**1.4,brake:((a=e.buttons[6])==null?void 0:a.value)||0,lift:n(e.axes[3]),curl:-n(e.axes[2])};return(Object.values(i).some(o=>Math.abs(o)>.05)||t.some(Boolean))&&(this.lastDevice="manette"),i}get(){let e=this.keys,t=this.hold,n=(...a)=>a.some(o=>e.has(o)),i={throttle:n("KeyW","ArrowUp")||t.thr?1:0,brake:n("KeyS","ArrowDown","Space")||t.brake?1:0,steer:(n("KeyA","ArrowLeft")||t.left?1:0)-(n("KeyD","ArrowRight")||t.right?1:0),lift:(n("KeyR","PageUp")||t.up?1:0)-(n("KeyF","PageDown")||t.down?1:0),curl:(n("KeyT")||t.in?1:0)-(n("KeyG")||t.out?1:0)},r=this.active?this.pad():null;if(r&&(i.throttle=Math.max(i.throttle,r.throttle),i.brake=Math.max(i.brake,r.brake),i.steer||(i.steer=r.steer),i.lift||(i.lift=r.lift),i.curl||(i.curl=r.curl)),!this.active)for(let a in i)i[a]=0;return i}bindHolds(e){e.querySelectorAll("[data-hold]").forEach(t=>{let n=t.dataset.hold,i=()=>{this.hold[n]=!1,t.classList.remove("on")};t.addEventListener("pointerdown",r=>{r.preventDefault(),this.hold[n]=!0,t.classList.add("on"),this.lastDevice=r.pointerType==="touch"?"tactile":"souris";try{t.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,i);t.addEventListener("contextmenu",r=>r.preventDefault())})}};var Je=s=>document.querySelector(s),ed=s=>[...document.querySelectorAll(s)],Va=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),vi=(s,e=1)=>s.toLocaleString("fr-CA",{minimumFractionDigits:e,maximumFractionDigits:e}),Pc=1/120,Ic=[["chase","Arri\xE8re"],["cab","Cabine"],["top","Dessus"]],hx={AV:"Marche avant",N:"Point mort",AR:"Marche arri\xE8re"},Ha=class{constructor(e){this.app=e,this.yard=new Fa(e.scene),this.sim=new Oa(this.yard),this.input=new Ba,this.cam=0,this.msgT={},this.acc=0,this.time=0,this.camState=null,this.grains=[],this.input.onAction(r=>this.action(r)),Je("#drive").addEventListener("click",r=>{let a=r.target.closest("[data-dact]");a&&this.action(a.dataset.dact)}),this.input.bindHolds(Je("#dr-pad"));let t=Wu.map(([r,a,o])=>`<tr><td>${r.split(/(, | ou | · )/).map(l=>/^(, | ou | · )$/.test(l)?Va(l):`<kbd>${Va(l)}</kbd>`).join("")}</td><td>${Va(a)}</td><td>${Va(o)}</td></tr>`).join(""),n="<tr><th>Clavier</th><th>Manette</th><th>Action</th></tr>";Je("#dr-help-t").innerHTML=n+t;let i=Je("#drive-keys");i&&(i.innerHTML=n+t)}start(){let e=this.app;e.closeQuizInvite&&e.closeQuizInvite(),e.mode==="explore"&&e.explorer.exit(null),e.narrator.stop(),e.mode="drive",e.showScreen(null),Je("#drive").classList.remove("hidden"),e.site.visible=!1,this.yard.g.visible=!0,this.restart(),this.input.active=!0,this.input.reset(),this.camState=null,this.say("start","Bouclez la ceinture (B). Desserrez le frein de stationnement (P). Choisissez la marche avant (E).","info",0)}exit(){let e=this.app,t=e.machine;this.input.active=!1,Je("#drive").classList.add("hidden"),Je("#dr-msgs").innerHTML="",this.yard.g.visible=!1,e.site.visible=!0,t.root.position.set(0,0,0),t.root.rotation.set(0,0,0),t.setFill(0),t.update({lift:.08,curl:.25,steer:0},0),e.camera.up.set(0,1,0),e.camera.fov=45,e.camera.near=.05,e.camera.updateProjectionMatrix(),this.clearGrains(),e.backToMenu("drive")}restart(){this.sim.reset(),this.yard.reset(),this.time=0,this.acc=0,this.msgT={},this.doneSaid=!1,Je("#dr-over").classList.add("hidden"),Je("#dr-msgs").innerHTML="",this.app.machine.root.rotation.set(0,0,0),this.app.machine.root.rotation.order="YXZ",this.clearGrains(),this.camState=null,this.sync(0)}action(e){let t=this.sim;if(this.app.mode==="drive")switch(e){case"gear-AV":case"gear-N":case"gear-AR":this.setGear(e.slice(5));break;case"gear-up":this.setGear(t.gear==="AR"?"N":"AV");break;case"gear-down":this.setGear(t.gear==="AV"?"N":"AR");break;case"range-1":case"range-2":t.range=+e.slice(6),this.say("range",`Rapport ${t.range} : ${t.range===1?7:13} km/h au plus.`,"info",1);break;case"park":t.park=!t.park,t.park&&Math.abs(t.v)>1&&this.say("park-moving","Le frein de stationnement ne sert pas \xE0 freiner en marche. Utilisez le frein de service.","bad");break;case"belt":t.belt=!t.belt;break;case"camera":this.cam=(this.cam+1)%Ic.length,this.camState=null;break;case"horn":this.beep(330,.35,.18);break;case"help":Je("#dr-help").classList.toggle("hidden");break;case"restart":this.restart();break;case"quit":Je("#dr-help").classList.contains("hidden")?this.exit():Je("#dr-help").classList.add("hidden");break;case"mute":this.muted=!this.muted;break;default:break}}setGear(e){let t=this.sim;e!==t.gear&&e!=="N"&&t.gear!=="N"&&Math.abs(t.v)>.3&&this.say("reverse-moving","Arr\xEAtez le chargeur avant de changer de sens de marche.","bad"),t.gear=e,e==="AR"&&this.say("reverse","Marche arri\xE8re : regardez derri\xE8re vous et dans les r\xE9troviseurs. L'alarme de recul sonne.","info",30)}say(e,t,n="warn",i=7){let r=this.time;if(this.msgT[e]!==void 0&&r-this.msgT[e]<i)return;this.msgT[e]=r;let a=Je("#dr-msgs"),o=document.createElement("div");for(o.className=`dr-msg m-${n}`,o.textContent=t,a.prepend(o);a.children.length>3;)a.lastChild.remove();setTimeout(()=>{o.classList.add("out"),setTimeout(()=>o.remove(),600)},n==="info"?6e3:7500)}update(e){let t=this.sim;this.acc+=e;let n=0,i=this.input.get();for(;this.acc>=Pc&&n<12;){let r=t.dist;t.step(Pc,i),this.app.machine.roll(t.dist-r),this.acc-=Pc,n++}n>=12&&(this.acc=0),t.tip||(this.time+=e),this.yard.update(e);for(let r of t.events.splice(0))this.say(r.id,r.text,r.level);!this.doneSaid&&t.delivered.truck>=5&&(this.doneSaid=!0,this.app.progressSet("drive"),this.say("done","Objectif atteint : plus de 5 t dans le camion. Continuez, ou quittez la conduite (\xC9chap).","good",0)),this.rules(i,e),this.sync(e),this.updateGrains(e),this.sound(e),this.camera(e)}rules(e,t){let n=this.sim,i=Math.abs(n.kmh());n.tip||(e.throttle>.2&&(n.park?this.say("park","Le frein de stationnement est serr\xE9. Desserrez-le (P).","warn"):n.gear==="N"&&this.say("neutral","Le s\xE9lecteur de marche est au point mort. Choisissez la marche avant (E) ou la marche arri\xE8re (Q).","warn")),i>1&&!n.belt&&this.say("belt","Bouclez la ceinture (B). En cas de renversement, elle vous garde dans la cabine.","bad",12),this.raisedT=i>3.5&&n.carryHeight()>1?(this.raisedT||0)+t:0,this.raisedT>1.2&&this.say("raised","Godet lev\xE9 pendant le d\xE9placement. Abaissez le godet \xE0 environ 40 cm du sol : le chargeur reste stable et vous voyez devant.","warn",10),n.stab.side>.6&&this.say("turn-fast","Virage trop rapide : ralentissez avant de tourner, surtout avec le godet charg\xE9.","bad",5),n.stab.front>.75&&this.say("front","Le chargeur est pr\xE8s de basculer vers l'avant. Abaissez le godet et freinez doucement.","bad",5),n.v<-.3&&!this.backOk&&(this.backOk=!0,this.say("back-look","En marche arri\xE8re, regardez derri\xE8re vous.","info",30)),n.v>0&&(this.backOk=!1))}sync(e){let t=this.sim,n=this.app.machine;n.update({lift:t.lift,curl:t.curl,steer:t.gamma},this.app.clock.elapsedTime),n.setFill(t.load/3.1),this.pose(e);let i=t.kmh();Je("#dr-v").textContent=vi(Math.abs(i),0);let r=Je("#dr-gear");r.textContent=t.gear,r.title=hx[t.gear],r.className="dr-gear g-"+t.gear,Je("#dr-range").textContent=String(t.range),Je("#dr-park").classList.toggle("lit",t.park),Je("#dr-belt").classList.toggle("on",t.belt),Je("#dr-belt").classList.toggle("bad",!t.belt);let a=t.articulationDeg();Je("#dr-art").textContent=Math.abs(a)<1?"droit":`${vi(Math.abs(a),0)}\xB0 ${a>0?"\xE0 gauche":"\xE0 droite"}`,Je("#dr-art-front").setAttribute("transform",`rotate(${(-a).toFixed(1)})`);let o=t.carryHeight();Je("#dr-h").textContent=`${vi(o)} m`;let l=Je("#dr-hbar");l.style.height=`${Math.min(100,o/4.3*100)}%`,l.classList.toggle("warn",o>1),Je("#dr-curl").textContent=t.curl>.35?"cav\xE9":t.curl>-.15?"\xE0 plat":"d\xE9vers\xE9";let c=t.load*ei;Je("#dr-load").textContent=t.load<.05?"vide":`${vi(t.load)} m\xB3 \xB7 ${vi(c)} t`;let h=(f,g)=>{let v=Math.max(0,Math.min(1.2,g)),m=Je("#"+f);m.style.width=`${Math.min(100,v*100)}%`,m.className=v>=.85?"bad":v>=.6?"warn":"good",Je(`#${f}-t`).textContent=`${Math.round(v*100)} %`};h("eq-front",t.stab.front),h("eq-side",t.stab.side);let u=t.delivered;Je("#dr-truck").textContent=`${vi(u.truck)} t`,Je("#dr-zone").textContent=`${vi(u.zone)} t`,Je("#dr-spilt").textContent=`${vi(u.spilt)} t`;let d=Math.floor(this.time);Je("#dr-time").textContent=`${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}`,Je("#dr-cam").textContent=Ic[this.cam][1],ed('#dr-pad [data-dact^="gear-"]').forEach(f=>f.classList.toggle("on",f.dataset.dact==="gear-"+t.gear)),ed('#dr-pad [data-dact^="range-"]').forEach(f=>f.classList.toggle("on",f.dataset.dact==="range-"+t.range)),Je("#dr-pad .dp-park").classList.toggle("on",t.park),Je("#dr-pad .dp-belt").classList.toggle("on",t.belt)}pose(e){let t=this.sim,n=this.app.machine.root;n.rotation.order="YXZ";let i=0,r=0,a=null;if(t.tip){let l=Math.min(1,t.tip.t/1.4),c=l*l;t.tip.kind==="side"?(i=t.tip.dir*c*1.45,a=new L(0,0,t.tip.dir*1.4)):(r=-c*.32,a=new L(1.65,0,0)),t.tip.t>1.6&&Je("#dr-over").classList.contains("hidden")&&this.over(t.tip.kind)}let o=new yn().setFromAxisAngle(new L(0,1,0),t.psi);if(n.rotation.set(i,t.psi,r),n.position.set(t.jx,0,t.jz),a){let l=new yn().setFromEuler(n.rotation),c=a.clone().applyQuaternion(o),h=a.clone().applyQuaternion(l);n.position.add(c.sub(h))}}over(e){let t={side:["Le chargeur se renverse sur le c\xF4t\xE9","La vitesse en virage \xE9tait trop grande pour la hauteur de la charge. Avec le godet lev\xE9 et charg\xE9, le centre de gravit\xE9 monte : le chargeur se renverse plus facilement. Ralentissez avant le virage. Transportez la charge avec le godet bas. Si le chargeur se renverse, restez dans la cabine, ceinture boucl\xE9e."],front:["Le chargeur bascule vers l'avant","Les roues arri\xE8re quittent le sol. La charge \xE9tait trop loin devant, ou le freinage trop brusque avec le godet lev\xE9. Gardez la charge pr\xE8s de la machine et basse. Freinez doucement."]}[e];Je("#dr-over-t").textContent=t[0],Je("#dr-over-p").textContent=t[1]+(this.sim.belt?"":" Votre ceinture n'\xE9tait pas boucl\xE9e : l'op\xE9rateur peut \xEAtre \xE9ject\xE9 et \xE9cras\xE9 par la cabine."),Je("#dr-over").classList.remove("hidden")}updateGrains(e){let t=this.sim,n=this.app.scene;if(t.pouring>.05&&t.pourAt){this.grainMat=this.grainMat||new zt({color:9405812,roughness:1}),this.grainGeo=this.grainGeo||new _a(.09,0);let r=Math.min(6,Math.ceil(t.pouring*3));for(let a=0;a<r&&this.grains.length<160;a++){let o=new Be(this.grainGeo,this.grainMat),[l,c,h]=t.pourAt,u=t.psi+t.gamma,d=(Math.random()-.5)*2.6;o.position.set(l+Math.sin(u)*d+(Math.random()-.5)*.3,c,h+Math.cos(u)*d+(Math.random()-.5)*.3),o.userData.v=-Math.random()*.5,o.scale.setScalar(.6+Math.random()*.9),n.add(o),this.grains.push(o)}}let i=this.yard.truck;for(let r=this.grains.length-1;r>=0;r--){let a=this.grains[r];a.userData.v-=9.81*e,a.position.y+=a.userData.v*e;let o=i.bed.contains(a.position.x,a.position.z)?1.4+i.load.scale.y:Math.max(this.yard.pile.height(a.position.x,a.position.z),this.yard.zone.height(a.position.x,a.position.z));a.position.y<o&&(n.remove(a),this.grains.splice(r,1))}}clearGrains(){for(let e of this.grains)this.app.scene.remove(e);this.grains=[]}beep(e,t,n=.12){if(!this.muted)try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext);let i=this.ac.createOscillator(),r=this.ac.createGain(),a=this.ac.currentTime;i.type="square",i.frequency.value=e,r.gain.setValueAtTime(n,a),r.gain.exponentialRampToValueAtTime(.001,a+t),i.connect(r).connect(this.ac.destination),i.start(a),i.stop(a+t+.02)}catch{}}sound(e){let t=this.sim;t.gear==="AR"&&!t.park&&!t.tip?(this.bk=(this.bk||0)+e,this.bk>.9&&(this.bk=0,this.beep(1250,.45,.05))):this.bk=.8}camera(e){let t=this.sim,n=this.app.camera,i=Ic[this.cam][0],r=a=>new L(Math.cos(a),0,-Math.sin(a));if(n.aspect!==innerWidth/innerHeight&&(n.aspect=innerWidth/innerHeight),i==="cab"){let a=this.app.machine.root;a.updateMatrixWorld();let o=new L(-1.12,3.02,0).applyMatrix4(a.matrixWorld),l=new L(8,.9,0).applyMatrix4(a.matrixWorld);n.up.set(0,1,0),n.fov=70,n.near=.05,n.position.copy(o),n.lookAt(l)}else if(i==="chase"){let a=this.camState||(this.camState={psi:t.psi}),o=t.psi-a.psi;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;a.psi+=o*Math.min(1,e*2.5);let l=r(a.psi),c=new L(t.jx,1.6,t.jz).addScaledVector(l,2.5);n.up.set(0,1,0),n.fov=55,n.near=.1,n.position.set(t.jx,6.2,t.jz).addScaledVector(l,-12.5),n.lookAt(c)}else{let a=this.camState||(this.camState={psi:t.psi}),o=t.psi-a.psi;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;a.psi+=o*Math.min(1,e*2);let l=r(a.psi);n.fov=50,n.near=.5,n.position.set(t.jx,40,t.jz).addScaledVector(l,7),n.up.copy(l),n.lookAt(t.jx+l.x*7,0,t.jz+l.z*7)}n.updateProjectionMatrix()}};var Ga=7,ux=40,Dc=.28,td=30,dx=Math.PI/180,$a={lift:.08,curl:.25,steer:0},fx=s=>s<=0?0:s>=1?1:s*s*(3-2*s),px=[{key:"lift",d:9,keys:[[0,0],[3.5,.75],[5.5,.75],[9,0]]},{key:"curl",d:9,keys:[[0,0],[2,.4],[3.5,.4],[6,-.75],[7.2,-.75],[9,0]]},{key:"steer",d:9,keys:[[0,0],[2.5,.6],[4,.6],[6.5,-.6],[7.5,-.6],[9,0]]},{key:"beacon",d:6}];function mx(s,e){for(let t=1;t<s.length;t++){let[n,i]=s[t-1],[r,a]=s[t];if(e<=r)return i+(a-i)*fx((e-n)/(r-n))}return s[s.length-1][1]}var qa=class{constructor(e){this.app=e,this.cam=new Nt(td,1,.1,80),this.cam.layers.set(Ga),this.angle=2.2,this.next=3,this.move=null,this.order=[0,2,1,3],this.n=0,this.ready=!1,this.failed=!1,this.time=0}el(){return document.getElementById("home-3d")}fig(){return this.el().closest(".home-fig")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&!document.hidden&&!(e.vr&&e.vr.active)}setup(){let e=this.app;e.machine.root.traverse(o=>o.layers.enable(Ga)),e.scene.traverse(o=>{o.isLight&&o.layers.enable(Ga)});let n=document.createElement("canvas");n.width=n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(0,0,0,.42)"),r.addColorStop(.55,"rgba(0,0,0,.18)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let a=new fa(n);this.shadow=new Be(new Ln(1,1),new mi({map:a,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.layers.set(Ga),e.scene.add(this.shadow),this.ready=!0}measure(){let e=this.app.machine;e.update($a,0),e.root.updateMatrixWorld(!0);let t=e.bounds("chargeur");t.min.y=Math.max(0,t.min.y);let n=t.getCenter(new L),i=t.getSize(new L);this.center=n,this.size=i,this.radius=Math.max(1.4,Math.hypot(i.x,i.z)/2),this.height=i.y}update(e){if(!this.active())return this.posed&&this.restore(),!1;let t=this.app,n=t.renderer;try{this.ready||this.setup(),this.center||this.measure();let i=t.settings.reduceMotion||window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(i||(this.angle+=e*(Math.PI*2/ux)),this.animate(i?0:e),this.posed=!0,this.acc=(this.acc||0)+e,this.acc<1/30&&this.fig().classList.contains("live"))return!0;this.acc=0;let r=this.el(),a=r.getBoundingClientRect(),o=n.getPixelRatio(),l=Math.max(40,Math.round(a.width)),c=Math.max(40,Math.round(a.height));if(c>innerHeight||l>innerWidth)return!0;(r.width!==Math.round(l*o)||r.height!==Math.round(c*o))&&(r.width=Math.round(l*o),r.height=Math.round(c*o));let h=this.cam;h.aspect=l/c;let u=Math.tan(td*dx/2),d=u*Math.min(1,h.aspect),f=Math.max(this.radius,this.height*.55),g=f/d*1.02+f*.25,v=this.center;h.position.set(v.x+Math.sin(this.angle)*Math.cos(Dc)*g,v.y+Math.sin(Dc)*g,v.z+Math.cos(this.angle)*Math.cos(Dc)*g),h.lookAt(v.x,v.y-.1,v.z),h.updateProjectionMatrix();let m=t.machine.root;this.shadow.position.set(m.position.x+v.x*.6,.005,m.position.z),this.shadow.scale.set(this.size.x*1.25,this.size.z*1.7,1);let p=t.scene,_=p.background,b=p.fog;p.background=null,p.fog=null;let x=n.getClearColor(new $e),D=n.getClearAlpha(),T=n.shadowMap.enabled;n.shadowMap.enabled=!1,n.setClearColor(this.paper(),1),n.setViewport(0,0,l,c),n.setScissor(0,0,l,c),n.setScissorTest(!0),n.clear(),n.render(p,h),n.setScissorTest(!1),n.setViewport(0,0,innerWidth,innerHeight),n.setClearColor(x,D),n.shadowMap.enabled=T,p.background=_,p.fog=b;let R=r.getContext("2d"),P=Math.round(c*o),S=Math.round(l*o);R.drawImage(n.domElement,0,n.domElement.height-P,S,P,0,0,S,P),this.fig().classList.add("live")}catch(i){return console.warn("Accueil 3D indisponible",i),this.failed=!0,this.el()&&this.fig().classList.remove("live"),!1}return!0}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let i=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new $e(`rgb(${Math.round(i[0])},${Math.round(i[1])},${Math.round(i[2])})`),this.paperC}animate(e){if(!e){this.apply({...$a},!1);return}this.time+=e,this.move||(this.next-=e,this.next<=0&&(this.move={m:px[this.order[this.n++%this.order.length]],t:0}));let t={...$a},n=!1;if(this.move){let{m:i}=this.move;this.move.t+=e;let r=this.move.t;i.key==="beacon"?n=!0:t[i.key]+=mx(i.keys,r),r>=i.d&&(this.move=null,this.next=5+Math.random()*5)}this.apply(t,n)}apply(e,t){let n=this.app.machine;this.beaconSaved===void 0&&(this.beaconSaved=n.beaconOn),n.beaconOn=t,n.update(e,this.time)}restore(){let e=this.app.machine;this.posed=!1,this.move=null,this.next=3,this.beaconSaved!==void 0&&(e.beaconOn=this.beaconSaved,this.beaconSaved=void 0),this.app.mode==="menu"&&e.update({...$a},0)}};function mr(s){return String(s||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function Wa(s){return s.replace(/\s*\((?:RSST|LSST|CSA|ISO|ANSI|EN \d|Code de sécurité|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function Xa(s){let e=Wa(mr(s)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var gx=1.1;var nd="assets/voix/";function Uc(s){if(!/^fr/i.test(s.lang))return-1;let e=0;return/natural|neural|online/i.test(s.name)?e+=20:/google/i.test(s.name)&&(e+=10),/fr[-_]CA/i.test(s.lang)&&(e+=5),s.localService&&(e+=1),e}var Ya=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let i=this.synth.getVoices().filter(r=>Uc(r)>=0).sort((r,a)=>Uc(a)-Uc(r));this.voice=i[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[Xa(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return mr(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=Xa(t);if(this.recordings[n]){let i=new Audio;i.preload="auto",i.src=nd+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=mr(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>mr(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},i=Xa(e);if(this.audio&&this.recordings[i]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=nd+i+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,i=Wa(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[Wa(e)],r=()=>{if(this.current!==n)return;let a=i.shift();if(!a||!a.trim()){i.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=gx*this.rate,o.onend=()=>i.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Ds="\xA0",id="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",vx=[[/(\S) :(?=\s|$)/g,`$1${Ds}:`],[/« /g,`\xAB${Ds}`],[/ »/g,`${Ds}\xBB`],[new RegExp(`(\\d) (?=${id}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ds}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Ds}${id}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ds}$2`]];function xx(s){let e=s;for(let[t,n]of vx)e=e.replace(t,n);return e}var sd=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function Za(s){if(s.nodeType===3){let t=s.parentNode;if(!t||sd.has(t.nodeName))return;let n=s.nodeValue;if(!/[:«»\d]/.test(n))return;let i=xx(n);i!==n&&(s.nodeValue=i);return}if(s.nodeType!==1||sd.has(s.nodeName))return;let e=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())Za(t)}function rd(s=document.body){Za(s),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?Za(n.target):n.addedNodes.forEach(Za)}).observe(s,{childList:!0,subtree:!0,characterData:!0})}var te="#23272b",Ht="#5a6068",hn="#e8b10c",yx="#c99608",vr="#cfd2d4",Mn="#fbfaf7",xr="#cdb48c",Ns="#e4dfd5",He="#da3a42",cn="#2e7d32",vt="#2b7399",yr="#1e516d",_x="#78b9d9",_r="#e8c4a0",zs="#ff8a1f",Xi="#cfe4ef",ce=s=>Math.round(s*100)/100,ti=Math.PI/180;function Ee(s,e,t,{size:n=7.5,fill:i=te,anchor:r="start",weight:a=600,upper:o=!0,ls:l=.04}={}){return`<text x="${ce(s)}" y="${ce(e)}" fill="${i}" stroke="none" font-size="${n}" font-weight="${a}" letter-spacing="${l}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function ad(s,e,t,n,i=te,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=s-o*r,h=e-l*r,u=-l*r*.36,d=o*r*.36;return`<path d="M${ce(s)} ${ce(e)} L${ce(c+u)} ${ce(h+d)} L${ce(c-u)} ${ce(h-d)} Z" fill="${i}" stroke="none"/>`}function Vt(s,e,t,n,{c:i=vt,w:r=1.2,s:a=4.5,both:o=!1,dash:l=""}={}){let c=Math.hypot(t-s,n-e),h=(t-s)/c,u=(n-e)/c,d=a*.8,f=o?s+h*d:s,g=o?e+u*d:e;return`<path d="M${ce(f)} ${ce(g)} L${ce(t-h*d)} ${ce(n-u*d)}" stroke="${i}" stroke-width="${r}"${l?` stroke-dasharray="${l}"`:""}/>`+ad(t,n,t-s,n-e,i,a)+(o?ad(s,e,s-t,e-n,i,a):"")}function Kt(s,e,t,{d:n=5,step:i=4}={}){let r="";for(let a=s+n;a<=e;a+=i)r+=`M${ce(a)} ${ce(t)} l${-n} ${n}`;return`<path d="${r}" stroke="${te}" stroke-width=".5"/><path d="M${s} ${ce(t)} H${e}" stroke="${te}" stroke-width="1.4"/>`}var Ja=(s,e,t=1)=>`<g transform="translate(${s} ${e}) scale(${t})"><circle r="7" fill="${cn}" stroke="none"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,ja=(s,e,t=1)=>`<g transform="translate(${s} ${e}) scale(${t})"><circle r="7" fill="${He}" stroke="none"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,St=(s,e="0 0 240 160")=>`<svg class="th-svg" viewBox="${e}" fill="none" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`,Et=(s,e,t=1,n="")=>`<path d="M${s.map(i=>`${ce(i[0])} ${ce(i[1])}`).join(" L")} Z" fill="${e}" stroke="${te}" stroke-width="${t}"${n}/>`,Rt=(s,e=te,t=1,n="")=>`<path d="M${s.map(i=>`${ce(i[0])} ${ce(i[1])}`).join(" L")}" stroke="${e}" stroke-width="${t}"${n}/>`,gr=(s,e,t=1)=>`<g transform="translate(${s} ${e}) scale(${t})"><path d="M0 -8 L9 7 L-9 7 Z" fill="${hn}" stroke="${te}" stroke-width="1.2"/><path d="M0 -3 V2.5" stroke="${te}" stroke-width="1.8"/><circle cx="0" cy="4.8" r="1" fill="${te}" stroke="none"/></g>`;function Us(s,e,t=24,{vest:n=!0,pose:i="stand",helmet:r=hn}={}){let a=t/24,o=(h,u)=>`${ce(s+h*a)} ${ce(e-u*a)}`,l=i==="wave"?`M${o(-3,15)} L${o(-7,22)} M${o(3,15)} L${o(6,9)}`:i==="walk"?`M${o(-3,15)} L${o(-6,9)} M${o(3,15)} L${o(6,10)}`:`M${o(-3,15)} L${o(-4.5,8)} M${o(3,15)} L${o(4.5,8)}`,c=i==="walk"?`M${o(-1,9)} L${o(-4,0)} M${o(1,9)} L${o(4,0)}`:`M${o(-1.5,9)} L${o(-2,0)} M${o(1.5,9)} L${o(2,0)}`;return`<g stroke-width="${ce(1.6*a)}"><path d="${c}" stroke="${yr}" stroke-width="${ce(2.4*a)}"/><path d="${l}" stroke="${n?zs:Ht}" stroke-width="${ce(2*a)}"/><path d="M${o(-3.2,16.5)} L${o(3.2,16.5)} L${o(2.4,8.5)} L${o(-2.4,8.5)} Z" fill="${n?zs:Ht}" stroke="${te}" stroke-width="${ce(.7*a)}"/>`+(n?`<path d="M${o(-2.8,12)} L${o(2.8,12)}" stroke="#f3f3f0" stroke-width="${ce(1*a)}"/>`:"")+`<circle cx="${ce(s)}" cy="${ce(e-19.5*a)}" r="${ce(2.6*a)}" fill="${_r}" stroke="${te}" stroke-width="${ce(.6*a)}"/><path d="M${o(-3.2,20.6)} Q${o(0,25.5)} ${o(3.2,20.6)} Z" fill="${r}" stroke="${te}" stroke-width="${ce(.6*a)}"/></g>`}var Sn={px:1,py:2.25,len:3,a0:-37,a1:45};function bx(s){return Sn.a0+(Sn.a1-Sn.a0)*s}function Qt(s={}){let{x:e=120,y:t=140,s:n=16,dir:i=1,lift:r=.05,curl:a=8,load:o=!1,tool:l="godet",tilt:c=0,body:h=hn}=s,u=Math.cos(c*ti),d=Math.sin(c*ti),f=(Se,Oe)=>{let q=Se*u-Oe*d,ie=Se*d+Oe*u;return[e+i*q*n,t-ie*n]},g=Se=>Se.map(([Oe,q])=>f(Oe,q)),v=Se=>ce(Se*n/16),m="";m+=Et(g([[-3.62,.55],[-3.62,1.75],[-3.35,1.95],[-3.25,2.2],[-1.35,2.3],[-1.3,1.4],[-.25,1.35],[-.25,.85],[-1,.75],[-2.3,.75],[-3,.55]]),h,v(1)),m+=Et(g([[-3.62,.55],[-3.62,1.35],[-3.3,1.35],[-3.3,.55]]),Ht,v(.8)),m+=Rt(g([[-3.1,1.55],[-1.6,1.6]]),te,v(.5))+Rt(g([[-3.1,1.85],[-1.6,1.9]]),te,v(.5)),m+=Rt(g([[-2.9,2.27],[-2.9,3.05]]),te,v(1.6))+Rt(g([[-2.3,2.28],[-2.3,2.8]]),te,v(2.2)),m+=Et(g([[-1.55,1.42],[-1.45,3.35],[-.2,3.35],[-.05,1.42]]),Xi,v(1)),m+=Et(g([[-1.62,3.35],[-1.62,3.52],[0,3.52],[0,3.35]]),h,v(1)),m+=Rt(g([[-.85,1.45],[-.82,3.33]]),te,v(1.3)),m+=Et(g([[-1.05,3.52],[-1.05,3.72],[-.85,3.72],[-.85,3.52]]),"#f08a1a",v(.7)),m+=Rt(g([[-.2,3.1],[.25,3.1],[.3,2.85]]),te,v(1)),m+=Rt(g([[-1.25,1.35],[-1.25,.65]]),te,v(1))+Rt(g([[-1.35,1],[-1.1,1]]),te,v(1))+Rt(g([[-1.35,.68],[-1.1,.68]]),te,v(1)),m+=Et(g([[-.2,.95],[2.35,1],[2.45,1.45],[1.35,1.5],[1.25,2.45],[.75,2.45],[.6,1.5],[-.2,1.4]]),h,v(1));let p=Se=>{let[Oe,q]=f(Se,.8);return`<circle cx="${ce(Oe)}" cy="${ce(q)}" r="${ce(.8*n)}" fill="#3a3f45" stroke="${te}" stroke-width="${v(1)}"/><circle cx="${ce(Oe)}" cy="${ce(q)}" r="${ce(.45*n)}" fill="${h}" stroke="${te}" stroke-width="${v(.8)}"/><circle cx="${ce(Oe)}" cy="${ce(q)}" r="${ce(.12*n)}" fill="${Ht}" stroke="none"/>`};m+=p(-1.65)+p(1.65),m+=Rt(g([[-2.55,1.1],[-2.45,1.75],[-.85,1.75]]),te,v(.8)),m+=Rt(g([[.75,1.55],[.95,1.8],[2.4,1.8],[2.55,1.55]]),te,v(.8));let _=bx(r)*ti,b=Math.cos(_),x=Math.sin(_),D=[Sn.px,Sn.py],T=[Sn.px+Sn.len*b,Sn.py+Sn.len*x],R=-x,P=b,S=(Se,Oe=0)=>[D[0]+Se*b+Oe*R,D[1]+Se*x+Oe*P];m+=Et(g([S(-.15,.18),S(1.6,.26),S(Sn.len+.1,.12),S(Sn.len+.1,-.12),S(1.6,-.2),S(-.15,-.18)]),h,v(1));let y=[1.9,1.15],C=S(1.25,-.2);m+=Rt(g([y,[y[0]+(C[0]-y[0])*.55,y[1]+(C[1]-y[1])*.55]]),te,v(4.2))+Rt(g([y,C]),vr,v(2))+Rt(g([y,[y[0]+(C[0]-y[0])*.55,y[1]+(C[1]-y[1])*.55]]),Ht,v(3));let I=S(1.95,.32),U=(a-8)*ti*.9+_*.15,F=[I[0]+Math.cos(1.9+U)*.55,I[1]+Math.sin(1.9+U)*.55],G=[I[0]-Math.cos(1.9+U)*.5,I[1]-Math.sin(1.9+U)*.5],O=[1.05,2.6];m+=Rt(g([O,[O[0]+(F[0]-O[0])*.55,O[1]+(F[1]-O[1])*.55]]),Ht,v(3.4))+Rt(g([O,F]),vr,v(1.6)),m+=Rt(g([F,G]),h,v(3.2))+Rt(g([F,G]),te,v(.6));let j=a*ti,V=Math.cos(j),ae=Math.sin(j),Y=(Se,Oe)=>{let q=Se*1.2,ie=Oe*1.2;return[T[0]+q*V-ie*ae,T[1]+q*ae+ie*V]},_e=Y(.15,.55);if(m+=Rt(g([G,_e]),te,v(1.8)),l==="godet")o&&(m+=Et(g([Y(.05,.62),Y(.45,.95),Y(.9,.7),Y(1.3,.2),Y(1.2,-.3)]),xr,v(.7))),m+=Et(g([Y(.05,.8),Y(.32,.88),Y(.3,.74),Y(-.12,.35),Y(-.16,-.1),Y(.02,-.38),Y(1.3,-.44),Y(1.38,-.36),Y(1.18,-.33),Y(.12,-.26),Y(0,-.05),Y(.02,.35),Y(.2,.62)]),h,v(1)),m+=Rt(g([Y(1.22,-.43),Y(1.42,-.42)]),te,v(1.4));else if(l==="fourches")m+=Et(g([Y(-.05,1),Y(.12,1),Y(.12,-.35),Y(-.05,-.35)]),Ht,v(.8)),m+=Et(g([Y(.05,-.35),Y(1.4,-.35),Y(1.4,-.26),Y(.12,-.26),Y(.12,.6),Y(.05,.6)]),te,v(.6)),o&&(m+=Et(g([Y(.15,-.25),Y(1.35,-.25),Y(1.35,.75),Y(.15,.75)]),"#d8bc8a",v(.8)));else if(l==="bras"){let Se=Y(2.6,.9);m+=Et(g([Y(-.05,.9),Y(.15,.9),Y(2.6,.98),Y(2.6,.82),Y(.15,-.3),Y(-.05,-.3)]),h,v(.9)),s.hook=f(Se[0],Se[1])}return s.bucketTip=f(...Y(1.38,-.4)),s.pin=f(T[0],T[1]),`<g class="loader">${m}</g>`}function Ka(s={}){let{x:e=120,y:t=80,s:n=9,rot:i=0,art:r=0,body:a=hn,bucket:o=!0}=s,l=i*ti,c=r*ti,h=(v,m,p)=>{let _=v,b=m;if(p){let x=Math.cos(c),D=Math.sin(c);[_,b]=[v*x-m*D,v*D+m*x]}return[e+(_*Math.cos(l)-b*Math.sin(l))*n,t-(_*Math.sin(l)+b*Math.cos(l))*n]},u=(v,m,p,_,b,x,D=.9)=>Et([h(v,p,x),h(m,p,x),h(m,_,x),h(v,_,x)],b,D),d="";d+=u(-2.45,-.85,.82,1.42,"#3a3f45",!1)+u(-2.45,-.85,-1.42,-.82,"#3a3f45",!1),d+=u(.85,2.45,.82,1.42,"#3a3f45",!0)+u(.85,2.45,-1.42,-.82,"#3a3f45",!0),d+=u(-3.62,-.15,-.8,.8,a,!1),d+=u(-3.62,-3.3,-.95,.95,Ht,!1),d+=u(-1.55,-.1,-.78,.78,Xi,!1),d+=u(-.25,2.4,-.55,.55,a,!0),d+=u(1,3.3,.45,.72,a,!0)+u(1,3.3,-.72,-.45,a,!0),o&&(d+=u(3.1,4.45,-1.5,1.5,a,!0,1.1)+Et([h(4.45,-1.5,!0),h(4.45,1.5,!0)],"none",1.8));let[f,g]=h(0,0,!1);return d+=`<circle cx="${ce(f)}" cy="${ce(g)}" r="${ce(.16*n)}" fill="${te}" stroke="none"/>`,s.T=h,`<g class="loader-top">${d}</g>`}function Mx(s,e,t,n,i=xr){return`<path d="M${s} ${e} Q${s+t*.25} ${e-n*.9} ${s+t*.5} ${e-n} Q${s+t*.8} ${e-n*.9} ${s+t} ${e} Z" fill="${i}" stroke="${te}" stroke-width="1"/>`}function od(s,e,t,n=te){return Ee(s,e,t,{size:6.5,fill:n})}var xi={manuel:()=>St(`${Kt(8,232,140)}${Qt({x:92,y:140,s:14})}
    <g transform="translate(160 26)"><rect width="62" height="80" fill="${Mn}" stroke="${te}" stroke-width="1.3"/><rect x="0" y="0" width="62" height="18" fill="${yr}" stroke="${te}"/>${Ee(31,8,"Manuel de",{size:5,fill:"#fff",anchor:"middle"})}${Ee(31,15,"l'op\xE9rateur",{size:5,fill:"#fff",anchor:"middle"})}
    ${[28,36,44,52,60,68].map(s=>`<path d="M8 ${s} H54" stroke="${Ht}" stroke-width="1.2"/>`).join("")}</g>
    ${Vt(158,70,112,92,{c:vt,w:1.2,dash:"3 2"})}${od(160,118,"Toujours dans")}${od(160,126,"la cabine")}`),symboles:()=>{let s=(t,n,i,r,a,o=!0)=>`<g transform="translate(${t} ${n})"><rect width="200" height="32" fill="${Mn}" stroke="${te}" stroke-width="1.2"/><rect width="200" height="14" fill="${r}" stroke="${te}" stroke-width="1.2"/>${o?gr(14,7.5,.58):""}${Ee(100,10.6,i,{size:8.6,fill:a,anchor:"middle",weight:800})}<path d="M12 21 H120 M12 27 H96" stroke="${Ht}" stroke-width="1.5"/>${e(168,29)}</g>`,e=(t,n)=>`<g transform="translate(${t-120} ${n-140})">${Qt({x:120,y:140,s:2.9,lift:.1})}</g>`;return St(`${s(20,4,"DANGER",He,"#fff")}${s(20,43,"AVERTISSEMENT","#f08a1a",te)}${s(20,82,"ATTENTION",hn,te)}${s(20,121,"AVIS",vt,"#fff",!1)}`)},epi:()=>{let s=(e,t,n,i)=>`<g transform="translate(${e} ${t})"><rect x="-22" y="-22" width="44" height="44" fill="${Mn}" stroke="${te}"/>${i}${Ee(0,32,n,{size:6,anchor:"middle"})}</g>`;return St(`${Us(120,132,92)}
      ${s(36,34,"Casque",`<path d="M-13 6 Q-13 -12 0 -12 Q13 -12 13 6 Z M-17 6 H17" fill="${hn}" stroke="${te}" stroke-width="1.2"/>`)}
      ${s(36,104,"Bottes",`<path d="M-10 -12 V6 H12 V0 Q12 -3 4 -4 V-12 Z" fill="${Ht}" stroke="${te}" stroke-width="1.2"/><path d="M-10 6 H12" stroke="${te}" stroke-width="3"/>`)}
      ${s(204,34,"Lunettes",`<circle cx="-7" cy="0" r="6" fill="${Xi}" stroke="${te}" stroke-width="1.2"/><circle cx="7" cy="0" r="6" fill="${Xi}" stroke="${te}" stroke-width="1.2"/><path d="M-1 0 H1" stroke="${te}"/>`)}
      ${s(204,104,"Protecteurs",`<path d="M-12 6 Q-12 -14 0 -14 Q12 -14 12 6" stroke="${te}" stroke-width="2"/><rect x="-16" y="-2" width="8" height="12" rx="3" fill="${He}" stroke="${te}"/><rect x="8" y="-2" width="8" height="12" rx="3" fill="${He}" stroke="${te}"/>`)}`)},troisPoints:()=>St(`${Kt(8,232,148)}<rect x="140" y="20" width="80" height="128" fill="${hn}" stroke="${te}" stroke-width="1.2"/><rect x="150" y="26" width="60" height="50" fill="${Xi}" stroke="${te}"/>
      <path d="M134 44 V120 M126 44 H140" stroke="${te}" stroke-width="2.4"/>
      ${[86,108,130].map(e=>`<path d="M114 ${e} H140" stroke="${te}" stroke-width="3"/>`).join("")}
      <g stroke-linecap="round"><path d="M102 106 L114 108" stroke="${yr}" stroke-width="5"/><path d="M102 106 L106 130 L116 130" stroke="${yr}" stroke-width="5"/>
      <path d="M100 106 L98 80" stroke="${zs}" stroke-width="9"/><path d="M100 84 L132 60 M98 88 L132 92" stroke="${zs}" stroke-width="3.5"/>
      <circle cx="97" cy="70" r="6.5" fill="${_r}" stroke="${te}"/><path d="M89 69 Q96 56 105 67 Z" fill="${hn}" stroke="${te}"/></g>
      ${[[132,60],[132,92],[116,130]].map(([e,t],n)=>`<circle cx="${e}" cy="${t}" r="7" fill="none" stroke="${cn}" stroke-width="2"/>${Ee(e+9,t-6,String(n+1),{size:8,fill:cn,weight:800})}`).join("")}
      ${ja(40,40)}${Ee(52,43,"Ne sautez pas",{size:6.5})}<path d="M30 60 Q46 70 40 100" stroke="${He}" stroke-width="1.2" stroke-dasharray="3 2"/>${Us(40,140,30,{pose:"wave"})}`),ceinture:()=>St(`<rect x="60" y="14" width="120" height="132" fill="${Mn}" stroke="${te}" stroke-width="1.2"/>
    <path d="M94 40 Q90 22 120 22 Q150 22 146 40 L150 98 L90 98 Z" fill="#3c4148" stroke="${te}" stroke-width="1.2"/><path d="M84 98 H156 L152 126 H88 Z" fill="#3c4148" stroke="${te}" stroke-width="1.2"/>
    <path d="M90 104 Q120 116 150 104" stroke="${He}" stroke-width="6"/><rect x="113" y="104" width="14" height="9" fill="${vr}" stroke="${te}"/>
    ${Ja(206,34)}${Ee(206,52,"Ceinture",{size:6,anchor:"middle"})}
    <g transform="translate(26 70)"><rect x="-14" y="-24" width="28" height="48" fill="${Mn}" stroke="${te}"/>${Ee(0,-12,"F",{size:8,anchor:"middle",weight:800})}${Ee(0,3,"N",{size:9,anchor:"middle",weight:800,fill:vt})}${Ee(0,18,"R",{size:8,anchor:"middle",weight:800})}<rect x="-9" y="-6" width="18" height="12" fill="none" stroke="${vt}" stroke-width="1.6"/></g>${Ee(26,104,"Point mort",{size:6,anchor:"middle"})}
    <g transform="translate(210 100)"><circle r="12" fill="${Mn}" stroke="${He}" stroke-width="2"/>${Ee(0,4,"P",{size:11,anchor:"middle",weight:800,fill:He})}</g>${Ee(210,124,"Frein serr\xE9",{size:6,anchor:"middle"})}`),rops:()=>St(`${Kt(8,232,140)}
      <g transform="translate(150 96) rotate(-72) scale(.78)">
        <rect x="-50" y="-10" width="100" height="30" fill="${hn}" stroke="${te}" stroke-width="1.2"/>
        <rect x="-26" y="-58" width="52" height="48" fill="${Xi}" stroke="${te}" stroke-width="2.4"/><rect x="-30" y="-62" width="60" height="6" fill="${hn}" stroke="${te}"/>
        <rect x="-8" y="-32" width="16" height="20" fill="#3c4148" stroke="${te}"/><circle cx="0" cy="-38" r="5" fill="${_r}" stroke="${te}"/><path d="M-8 -24 L8 -16" stroke="${He}" stroke-width="2.5"/>
        <circle cx="-38" cy="24" r="14" fill="#3a3f45" stroke="${te}"/><circle cx="38" cy="24" r="14" fill="#3a3f45" stroke="${te}"/>
      </g>
      ${Ja(206,30)}${Ee(206,50,"Ceinture boucl\xE9e",{size:6,anchor:"middle"})}${Ee(206,58,"dans la cabine",{size:6,anchor:"middle"})}
      ${Us(40,140,26,{pose:"walk"})}${ja(40,98)}${Ee(40,82,"Ne sautez pas",{size:6,anchor:"middle"})}`),angleMort:()=>{let s={x:120,y:80,s:10.5,rot:0},e=Ka(s),t=s.T,n=i=>Et(i.map(([r,a])=>t(r,a,!1)),"rgba(218,58,66,.22)",.6,' stroke-dasharray="3 2"');return St(`<rect x="2" y="2" width="236" height="156" fill="${Ns}" stroke="none"/>
      ${n([[-3.62,-1.2],[-10.5,-3.6],[-10.5,3.6],[-3.62,1.2]])}${n([[4.5,-.7],[10.5,-1.8],[10.5,1.8],[4.5,.7]])}
      ${n([[-1.6,.8],[-3.4,5.5],[-6.2,5.5]])}${n([[-1.6,-.8],[-3.4,-5.5],[-6.2,-5.5]])}
      ${e}${Us(26,92,18,{pose:"walk"})}${Ee(14,118,"Pi\xE9ton cach\xE9",{size:6,fill:He})}
      ${Vt(70,128,40,128,{c:He})}${Ee(74,131,"Marche arri\xE8re",{size:6,fill:He})}`)},articulation:()=>{let s=Ka({x:70,y:86,s:7.5,rot:90,art:0}),e=Ka({x:178,y:86,s:7.5,rot:90,art:38});return St(`<rect x="2" y="2" width="236" height="156" fill="${Ns}" stroke="none"/>${s}${e}
      ${Ee(70,152,"En ligne droite",{size:6.5,anchor:"middle"})}${Ee(178,152,"En virage",{size:6.5,anchor:"middle"})}
      <circle cx="171" cy="88" r="11" fill="rgba(218,58,66,.18)" stroke="${He}" stroke-width="1.2" stroke-dasharray="3 2"/>${gr(200,50,.9)}${Ee(200,66,"\xC9crasement",{size:5.6,fill:He,anchor:"middle"})}
      <path d="M78 86 H92" stroke="${He}" stroke-width="3"/>${Ee(96,80,"Barre de",{size:5.5,fill:He})}${Ee(96,87,"verrouillage",{size:5.5,fill:He})}`)},ligne:()=>{let s={x:108,y:140,s:14,lift:.85,curl:20},e=Qt(s),t=s.pin[1]-18;return St(`${Kt(8,160,140)}<path d="M160 140 L178 140 L182 152" stroke="${te}" stroke-width="1.4"/><path d="M182 152 H232" stroke="${te}" stroke-width="1.4"/>${Ee(188,150,"Excavation",{size:5.5})}
      <path d="M8 18 H232" stroke="${te}" stroke-width="1.4"/><path d="M226 10 V140" stroke="${Ht}" stroke-width="3"/>
      ${e}${Vt(150,20,150,t,{c:He,both:!0,s:4})}${Ee(156,(20+t)/2+3,"3 m ou plus",{size:7,fill:He,weight:800})}
      ${gr(40,34,1)}${Ee(52,37,"< 125 000 V",{size:6.5})}`)},pente:()=>{let e=-12*ti,t=112,n=(i,r,a)=>{let o=h=>i+h*Math.cos(e),l=h=>r+h*Math.sin(e),c=a?{x:o(56),y:l(56),s:7.2,tilt:12,lift:.08,curl:14,load:!0}:{x:o(56),y:l(56),s:7.2,tilt:-12,dir:-1,lift:.08,curl:14};return`<path d="M${i} ${r} L${ce(o(t))} ${ce(l(t))} L${ce(o(t))} ${r} Z" fill="${Ns}" stroke="${te}" stroke-width="1.1"/>${Qt(c)}
        ${Ee(i+2,r-96,a?"Godet charg\xE9":"Godet vide",{size:6.6,weight:800})}
        ${Ee(i+2,r-87,a?"Godet du c\xF4t\xE9 du haut":"Arri\xE8re du c\xF4t\xE9 du haut",{size:5.4,fill:cn})}
        ${Ee(i+2,r-79,a?"Mont\xE9e : marche avant":"Mont\xE9e : marche arri\xE8re",{size:5.4,fill:cn})}
        ${Ee(i+2,r-71,a?"Descente : marche arri\xE8re":"Descente : marche avant",{size:5.4,fill:cn})}`};return St(`${n(4,150,!0)}${n(124,150,!1)}<path d="M120 46 V150" stroke="${Ht}" stroke-width=".6" stroke-dasharray="2 2"/>`,"0 40 240 116")},hydraulique:()=>St(`<rect x="10" y="60" width="120" height="16" fill="${Ht}" stroke="${te}" stroke-width="1.2"/><rect x="130" y="64" width="70" height="8" fill="${vr}" stroke="${te}"/>
    <path d="M40 60 Q40 30 80 26 H130" stroke="${te}" stroke-width="4"/><rect x="72" y="20" width="12" height="12" fill="${vr}" stroke="${te}"/>
    <path d="M84 24 L140 8" stroke="${_x}" stroke-width="0.8" stroke-dasharray="2 1.5"/>
    <rect x="128" y="2" width="44" height="56" fill="#d9b98a" stroke="${te}" transform="rotate(10 150 30)"/>${Ee(150,100,"Carton",{size:6.5,anchor:"middle"})}
    <path d="M60 120 q8 -10 16 0 q8 10 16 0" stroke="${te}" stroke-width="1"/>${ja(76,136)}${Ee(92,139,"Jamais la main",{size:6.5,fill:He})}
    ${gr(206,126,1.1)}${Ee(160,154,"Pi\xE8ces chaudes",{size:6,fill:te})}`),stationnement:()=>St(`${Kt(8,232,140)}${Qt({x:110,y:140,s:15,lift:0,curl:0})}
    ${Ja(30,24)}${Ee(42,22,"Godet \xE0 plat au sol",{size:6.2,upper:!0})}${Ee(42,30,"Frein serr\xE9 \xB7 point mort",{size:6.2})}${Ee(42,38,"Commandes verrouill\xE9es",{size:6.2})}${Ee(42,46,"Moteur arr\xEAt\xE9 \xB7 cl\xE9 retir\xE9e",{size:6.2})}
    <g transform="translate(206 40)"><circle r="12" fill="${Mn}" stroke="${He}" stroke-width="2"/>${Ee(0,4,"P",{size:11,anchor:"middle",weight:800,fill:He})}</g>`),entretien:()=>St(`${Kt(8,232,140)}${Qt({x:104,y:140,s:14,lift:0,curl:0})}
    <path d="M100 116 H112" stroke="${He}" stroke-width="4"/>${Ee(84,104,"Barre d'articulation",{size:5.6,fill:He})}
    <g transform="translate(206 40)"><rect x="-10" y="-4" width="20" height="16" fill="${He}" stroke="${te}"/><path d="M-6 -4 V-10 Q0 -17 6 -10 V-4" stroke="${te}" stroke-width="2.2"/></g>${Ee(206,66,"Cadenassage",{size:6,anchor:"middle"})}
    ${Us(36,140,30,{vest:!0})}`),transport:()=>St(`${Kt(8,232,140)}${Qt({x:96,y:140,s:15,lift:.1,curl:30,load:!0})}
    ${Vt(180,130,180,140,{c:vt,both:!0,s:3})}${Ee(186,134,"environ 40 cm",{size:6.2,fill:vt})}${Vt(30,70,70,70,{c:cn})}${Ee(30,62,"Bonne visibilit\xE9",{size:6.2,fill:cn})}`),tas:()=>St(`${Kt(8,232,140)}${Mx(150,140,100,70)}${Qt({x:70,y:140,s:13,lift:.12,curl:2})}${Vt(20,60,60,60,{c:vt})}${Ee(20,52,"Ligne droite, lentement",{size:6.2,fill:vt})}`),nivellement:()=>St(`${Kt(8,232,140)}<path d="M8 140 Q30 130 50 140 Q70 132 90 140" fill="${xr}" stroke="${te}"/>${Qt({x:158,y:140,s:13,lift:0,curl:-4,dir:-1})}
    ${Vt(200,60,230,60,{c:vt})}${Ee(230,52,"Marche arri\xE8re, godet \xE0 plat",{size:6.2,fill:vt,anchor:"end"})}`),camion:()=>{let s=Ka({x:120,y:112,s:6.5,rot:90});return St(`<rect x="2" y="2" width="236" height="156" fill="${Ns}" stroke="none"/>
      <ellipse cx="120" cy="22" rx="46" ry="16" fill="${xr}" stroke="${te}"/>${Ee(120,25,"Tas",{size:6.5,anchor:"middle"})}
      <rect x="168" y="70" width="58" height="22" fill="#b9c2c9" stroke="${te}"/><rect x="168" y="94" width="58" height="18" fill="#d9dde0" stroke="${te}"/>${Ee(197,84,"Benne",{size:6,anchor:"middle"})}${Ee(197,106,"Cabine du camion",{size:5.2,anchor:"middle"})}
      ${s}
      ${Vt(120,78,120,44,{c:vt,w:1.5,dash:"4 2"})}${Vt(118,82,158,80,{c:vt,w:1.5,dash:"4 2"})}${Ee(60,74,"Cycle en V",{size:7,fill:vt,weight:800})}
      ${ja(214,128)}${Ee(232,150,"Jamais au-dessus de la cabine",{size:5.8,fill:He,anchor:"end"})}`)},surplomb:()=>St(`${Kt(8,232,140)}<path d="M150 140 L140 80 Q150 40 190 38 L232 38 V140 Z" fill="${xr}" stroke="${te}" stroke-width="1.2"/><path d="M150 140 Q176 112 150 82" fill="${Ns}" stroke="${te}" stroke-dasharray="3 2"/>
    ${Qt({x:84,y:140,s:13,lift:.05,curl:0})}${gr(130,44,1.2)}<path d="M150 58 L132 72 M160 56 L150 78" stroke="${He}" stroke-width="1.2" stroke-dasharray="2 2"/>${Ee(12,22,"Surplomb : ne creusez pas dessous",{size:6.2,fill:He})}`),fourches:()=>St(`${Kt(8,232,140)}${Qt({x:88,y:140,s:14,lift:.12,curl:10,tool:"fourches",load:!0})}${Ja(206,34)}
    ${Ee(150,60,"Charge contre le talon",{size:6,fill:cn})}${Ee(150,68,"Fourches inclin\xE9es",{size:6,fill:cn})}${Ee(150,76,"Charge basse",{size:6,fill:cn})}`),bras:()=>{let s={x:64,y:140,s:12,lift:.6,curl:0,tool:"bras"},e=Qt(s),[t,n]=s.hook;return St(`${Kt(8,232,140)}${e}<path d="M${ce(t)} ${ce(n)} V${ce(n+40)}" stroke="${te}" stroke-width="1"/><path d="M${ce(t-3)} ${ce(n+40)} q3 6 6 0" stroke="${te}" stroke-width="1.4"/>
      <path d="M${ce(t-10)} ${ce(n+58)} L${ce(t)} ${ce(n+44)} L${ce(t+10)} ${ce(n+58)}" stroke="${te}"/><rect x="${ce(t-22)}" y="${ce(n+58)}" width="44" height="12" fill="${Ht}" stroke="${te}"/>
      <path d="M${ce(t+22)} ${ce(n+64)} Q${ce(t+40)} ${ce(n+70)} ${ce(t+46)} 120" stroke="${vt}" stroke-width="1" stroke-dasharray="3 2"/>${Us(t+50,140,22)}${Ee(t+26,154,"C\xE2ble guide",{size:5.8,fill:vt})}`)},signaux:()=>St(`${[0,1,2,3].map(s=>`<g transform="translate(${8+s*58} 20) scale(.5)">${Nc(ld[s])}</g>`).join("")}${[4,5,6,7].map(s=>`<g transform="translate(${8+(s-4)*58} 86) scale(.5)">${Nc(ld[s])}</g>`).join("")}`),plein:()=>St(`${Kt(8,232,140)}${Qt({x:128,y:140,s:14,lift:0,curl:0})}
    <rect x="12" y="84" width="26" height="56" fill="${He}" stroke="${te}"/><path d="M38 96 Q60 90 70 108" stroke="${te}" stroke-width="2.2"/>${Ee(25,78,"Carburant",{size:6,anchor:"middle"})}
    <g transform="translate(206 30)"><circle r="12" fill="${Mn}" stroke="${He}" stroke-width="2"/><path d="M-6 0 H6" stroke="${te}" stroke-width="3"/><path d="M-8.5 -8.5 L8.5 8.5" stroke="${He}" stroke-width="2"/></g>${Ee(206,54,"Ne fumez pas",{size:6,anchor:"middle"})}`)},ld=["stop","urgence","lever","baisser","avancer","reculer","distance","fin"];function Nc(s){let e=(a,o=7,l=zs)=>`<path d="${a}" stroke="${l}" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round"/>`,t=(a,o)=>`<circle cx="${a}" cy="${o}" r="4" fill="${_r}" stroke="${te}"/>`,n=`<path d="M44 82 L41 124 M56 82 L59 124" stroke="${yr}" stroke-width="9" stroke-linecap="round"/><path d="M36 40 H64 L61 84 H39 Z" fill="${zs}" stroke="${te}" stroke-width="1.2"/><path d="M38 62 H62" stroke="#f3f3f0" stroke-width="3"/><circle cx="50" cy="26" r="9" fill="${_r}" stroke="${te}"/><path d="M39 24 Q50 8 61 24 Z" fill="${hn}" stroke="${te}"/>`,i=(a,o,l,c)=>Vt(a,o,l,c,{c:vt,w:2,s:7,both:!0}),r={stop:e("M64 44 L96 46")+t(96,46)+e("M36 44 L30 80")+t(30,80)+i(84,34,84,58),urgence:e("M64 44 L96 46")+t(96,46)+e("M36 44 L4 46")+t(4,46)+i(84,34,84,58)+i(16,34,16,58),lever:e("M64 44 L78 50 L78 20")+t(78,18)+e("M36 44 L30 80")+t(30,80)+`<circle cx="78" cy="8" r="6" stroke="${vt}" stroke-width="2"/>`,baisser:e("M64 44 L74 92")+t(74,94)+e("M36 44 L30 80")+t(30,80)+`<circle cx="76" cy="108" r="6" stroke="${vt}" stroke-width="2"/>`,avancer:e("M64 44 L74 66 L66 52")+t(66,50)+e("M36 44 L26 66 L34 52")+t(34,50)+Vt(90,50,74,50,{c:vt,w:2,s:7})+Vt(10,50,26,50,{c:vt,w:2,s:7}),reculer:e("M64 44 L74 66 L86 60")+t(88,59)+e("M36 44 L26 66 L14 60")+t(12,59)+Vt(80,76,96,76,{c:vt,w:2,s:7})+Vt(20,76,4,76,{c:vt,w:2,s:7}),distance:e("M64 44 L72 66 L72 54")+t(72,52)+e("M36 44 L28 66 L28 54")+t(28,52)+Vt(34,40,66,40,{c:vt,w:2,s:6,both:!0}),fin:e("M64 44 L66 62 L52 58")+e("M36 44 L34 62 L48 58")+t(50,58)};return n+(r[s]||"")}var zc=s=>`<svg class="th-svg sig-svg" viewBox="0 0 100 130" fill="none" stroke-linejoin="round">${Nc(s)}</svg>`,ut=s=>`<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s}</g>`,Sx={huileMoteur:ut('<path d="M8 28 H30 L38 20 L44 22 L36 34 H8 Z"/><path d="M14 28 V22 H24 V28"/><path d="M42 30 q2 4 0 6 q-2 -2 0 -6" fill="currentColor"/>'),tempMoteur:ut('<path d="M24 6 V26"/><circle cx="24" cy="30" r="5"/><path d="M24 12 H30 M24 18 H30"/><path d="M8 40 q4 -4 8 0 q4 4 8 0 q4 -4 8 0 q4 4 8 0"/>'),freinPression:ut('<circle cx="24" cy="24" r="12"/><path d="M10 12 Q4 24 10 36 M38 12 Q44 24 38 36"/><path d="M24 17 V26"/><circle cx="24" cy="31" r="1.2" fill="currentColor"/>'),directionSecours:ut('<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="4"/><path d="M8 24 H20 M28 24 H40 M24 28 V40"/>'),alarme:ut('<path d="M24 6 L44 40 H4 Z"/><path d="M24 18 V30"/><circle cx="24" cy="35" r="1.4" fill="currentColor"/>'),batterie:ut('<rect x="6" y="14" width="36" height="24" rx="2"/><path d="M12 14 V10 H18 V14 M30 14 V10 H36 V14"/><path d="M12 26 H18 M30 26 H36 M33 23 V29"/>'),filtreAir:ut('<path d="M10 10 H38 V38 H10 Z"/><path d="M14 16 H34 M14 22 H34 M14 28 H34 M14 34 H34"/><path d="M6 6 L42 42"/>'),tempTrans:ut('<circle cx="18" cy="24" r="10"/><circle cx="18" cy="24" r="3"/><path d="M18 10 V14 M18 34 V38 M4 24 H8 M28 24 H30"/><path d="M38 8 V28"/><circle cx="38" cy="32" r="4"/>'),hydro:ut('<path d="M14 10 H34 V38 H14 Z"/><path d="M14 22 H34"/><path d="M24 26 q-5 6 0 9 q5 -3 0 -9" fill="currentColor"/>'),carburant:ut('<rect x="8" y="10" width="18" height="30" rx="1.5"/><path d="M8 20 H26"/><path d="M26 16 L34 22 V34 Q34 38 38 38 Q42 38 42 34 V16"/>'),freinStat:ut('<circle cx="24" cy="24" r="12"/><path d="M10 12 Q4 24 10 36 M38 12 Q44 24 38 36"/><path d="M20 31 V17 H26 Q30 17 30 21 Q30 25 26 25 H20"/>'),prechauffage:ut('<path d="M8 16 q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0"/><path d="M8 26 q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0"/><path d="M14 36 H34"/>'),ceinture:ut('<circle cx="22" cy="10" r="4"/><path d="M14 40 V24 Q14 18 22 18 Q30 18 30 24 V40"/><path d="M14 20 L32 36"/><rect x="28" y="32" width="8" height="6"/>'),clignotants:ut('<path d="M4 24 L14 14 V20 H20 V28 H14 V34 Z"/><path d="M44 24 L34 14 V20 H28 V28 H34 V34 Z"/>'),phareRoute:ut('<path d="M22 12 Q8 12 8 24 Q8 36 22 36 Z"/><path d="M28 14 H42 M28 20 H42 M28 26 H42 M28 32 H42"/>'),pharesTravail:ut('<path d="M10 14 L22 10 V34 L10 30 Z"/><path d="M28 12 L42 8 M28 22 H44 M28 32 L42 36"/>'),gyro:ut('<path d="M16 34 V22 Q16 14 24 14 Q32 14 32 22 V34"/><path d="M12 38 H36"/><path d="M24 4 V8 M10 10 L13 13 M38 10 L35 13 M6 22 H10 M38 22 H42"/>'),essuie:ut('<path d="M6 30 Q24 6 42 30 Z"/><path d="M24 30 L14 14"/><path d="M20 38 l0 4 M28 38 l0 4"/>'),suspension:ut('<path d="M6 36 H42"/><path d="M14 36 V24 H34 V36"/><path d="M10 14 q4 -4 8 0 q4 4 8 0 q4 -4 8 0 q4 4 8 0"/>'),flottement:ut('<path d="M4 38 H44"/><path d="M8 30 L22 18 L30 24"/><path d="M30 24 L40 26 L38 34 L28 34 Z"/><path d="M14 10 V4 M10 8 L14 4 L18 8"/><path d="M14 18 V24 M10 20 L14 24 L18 20"/>'),retourCreusage:ut('<path d="M4 38 H44"/><path d="M8 26 L22 22"/><path d="M22 22 L36 26 L34 36 L22 36 Z"/><path d="M38 10 A10 10 0 1 0 28 18"/><path d="M38 4 V10 H32"/>'),verrouHydro:ut('<rect x="10" y="22" width="20" height="18" rx="1.5"/><path d="M14 22 V16 Q14 10 20 10 Q26 10 26 16 V22"/><path d="M34 10 L42 18 M34 30 V18 H42"/>'),levage:ut('<rect x="18" y="26" width="12" height="16" rx="2"/><path d="M24 26 V12"/><circle cx="24" cy="9" r="4"/><path d="M8 10 L4 14 L8 18 M40 10 L44 14 L40 18"/><path d="M6 14 H12 M36 14 H42"/>'),cavage:ut('<path d="M8 30 L22 26 L36 30 L34 40 L20 40 Z"/><path d="M28 6 A12 12 0 0 1 40 18"/><path d="M40 10 V18 H32"/>'),kickdown:ut('<circle cx="24" cy="24" r="16"/><path d="M24 14 V30"/><path d="M18 24 L24 30 L30 24"/><path d="M18 34 H30"/>'),avar:ut('<path d="M14 6 V42 M34 6 V42"/><path d="M8 12 L14 6 L20 12 M28 36 L34 42 L40 36"/>'),klaxon:ut('<path d="M8 18 H16 L30 8 V40 L16 30 H8 Z"/><path d="M36 16 Q40 24 36 32 M40 12 Q46 24 40 36"/>'),cle:ut('<circle cx="16" cy="24" r="8"/><path d="M24 24 H42 M36 24 V30 M42 24 V30"/>')},Qa=(s,e="")=>`<svg class="sym-svg${e?" "+e:""}" viewBox="0 0 48 48" aria-hidden="true">${Sx[s]||""}</svg>`;function cd({load:s,tip:e,rated:t}){let n=Math.min(1.35,s/e),i=n>=1,r=i?6:n>.85?(n-.85)*12:0,a={x:108,y:132,s:14,lift:.3,curl:20,load:s>0,tilt:-r},o=Qt(a),l=108+1.65*14,c=34,h=172,u=(d,f)=>ce(Math.min(1,d/(e*1.2))*h);return`<svg class="th-svg stab-svg" viewBox="0 0 240 178" fill="none" stroke-linejoin="round" stroke-linecap="round">${Kt(8,232,140)}${o}
    <path d="M${ce(l)} 140 l-5 8 h10 Z" fill="${He}" stroke="none"/>${Ee(ce(l+8),152,"Ligne de basculement : essieu avant",{size:5,fill:He})}
    ${Vt(a.pin[0],a.pin[1]+12,a.pin[0],a.pin[1]+12+6+24*Math.min(1.3,n),{c:He,w:2.2,s:6})}
    <g transform="translate(${c} 156)"><rect width="${h}" height="9" fill="${Mn}" stroke="${te}" stroke-width=".8"/><rect width="${u(s)}" height="9" fill="${s>e?He:s>t?"#f08a1a":cn}" stroke="none"/>
    <path d="M${u(t)} -3 V12" stroke="${te}" stroke-width="1.4"/><path d="M${u(e)} -3 V12" stroke="${He}" stroke-width="1.4"/>${Ee(u(t),17,"nominale",{size:5,anchor:"middle"})}${Ee(u(e),17,"basculement",{size:5,anchor:"middle",fill:He})}</g>
    ${i?`${Ee(130,20,"Les roues arri\xE8re quittent le sol",{size:7,fill:He,anchor:"middle",weight:800})}`:""}</svg>`}function hd({height:s,slope:e}){let a=1.25+s*1.15,o=e*ti,l=(b,x)=>{let D=b*Math.cos(o)+x*Math.sin(o),T=-b*Math.sin(o)+x*Math.cos(o);return[120+D*26,140-T*26]},c=.45,h=.95,u=1.12+.3,d=l(0,a),f=l(u*(1-c),h*c),g=l(0,h),v=l(u,0),m=(f[0]-d[0])/26,p=d[0]>=f[0],_=Et([l(-5,0),l(5,0),l(5,-.5),l(-5,-.5)],Ns,1);return _+=Et([l(-1.12-.3,0),l(-1.12+.3,0),l(-1.12+.3,1.6),l(-1.12-.3,1.6)],"#3a3f45",1)+Et([l(1.12-.3,0),l(1.12+.3,0),l(1.12+.3,1.6),l(1.12-.3,1.6)],"#3a3f45",1),_=Et([l(-1.5,.3+s*3.4),l(1.5,.3+s*3.4),l(1.5,1.1+s*3.4),l(-1.5,1.1+s*3.4)],yx,1)+_,_+=Et([l(-.8,.9),l(.8,.9),l(.8,2.3),l(-.8,2.3)],hn,1)+Et([l(-.75,2.3),l(.75,2.3),l(.7,3.4),l(-.7,3.4)],Xi,1),_+=`<circle cx="${ce(d[0])}" cy="${ce(d[1])}" r="5" fill="${Mn}" stroke="${te}" stroke-width="1.2"/><path d="M${ce(d[0]-5)} ${ce(d[1])} H${ce(d[0]+5)} M${ce(d[0])} ${ce(d[1]-5)} V${ce(d[1]+5)}" stroke="${te}"/>`,_+=`<path d="M${ce(d[0])} ${ce(d[1]+6)} V148" stroke="${p?He:vt}" stroke-width="1.4" stroke-dasharray="3 2"/>`,_+=`<path d="M${ce(g[0])} ${ce(g[1])} L${ce(v[0])} ${ce(v[1])}" stroke="${He}" stroke-width="1.3" stroke-dasharray="4 2"/>`,_+=`<circle cx="${ce(g[0])}" cy="${ce(g[1])}" r="2.2" fill="${He}" stroke="none"/><circle cx="${ce(f[0])}" cy="${ce(f[1])}" r="2.6" fill="${Mn}" stroke="${He}" stroke-width="1.2"/>`,_+=`<path d="M${ce(f[0])} ${ce(f[1])} V150" stroke="${He}" stroke-width="1"/>`,{margin:m,tips:p,svg:`<svg class="th-svg stab-svg" viewBox="0 0 240 178" fill="none" stroke-linejoin="round" stroke-linecap="round">${_}
    ${Ee(8,14,"Vue arri\xE8re \xB7 sch\xE9ma de principe",{size:6,fill:Ht})}${Ee(8,22,"Tirets rouges : ligne de basculement (roue avant \xE0 axe de l'essieu arri\xE8re)",{size:5,fill:He,upper:!1})}${p?Ee(120,30,"La machine bascule sur le c\xF4t\xE9",{size:7,fill:He,anchor:"middle",weight:800}):""}</svg>`}}var oe=s=>document.querySelector(s),wt=s=>[...document.querySelectorAll(s)],tt=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ni=s=>tt(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Yt=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e};var ks=s=>`${Math.round(s).toLocaleString("fr-CA")} kg`,It={get(s,e){try{let t=localStorage.getItem("chargeur-"+s);return t===null?e:JSON.parse(t)}catch{return e}},set(s,e){try{localStorage.setItem("chargeur-"+s,JSON.stringify(e))}catch{}}},Ex=s=>[s.t+".",s.d,...s.p].join(" "),kc=s=>s==="home"?Nu:s==="stab"?`${Vi(s).voice} ${Hu}`:(Vi(s)||{}).voice,yi=[.8,.9,1,1.15,1.3,1.5,1.75],wx={rouge:"Rouge",jaune:"Jaune",vert:"Vert",bleu:"Bleu",cmd:"Commande"},un={theory:{slides:zu,quiz:"quiz-theory",key:"theoryRead"},tech:{slides:ku,quiz:"quiz-tech",key:"techRead"}},Fc=class{constructor(){this.settings=Object.assign({quality:"high",scale:"auto",narrSlides:!1,student:!1},It.get("settings",{})),this.store=It,this.mode="menu",this.progress=It.get("progress",{})||{},this.read={theory:It.get("theoryRead",{})||{},tech:It.get("techRead",{})||{}},this.deckIdx={theory:0,tech:0},this.clock=new Ta,this.initRenderer(),this.buildSite(),this.machine=new Bi(this.scene),this.narrator=new Ya,this.narrator.setEnabled(!0),this.explorer=new za(this),this.home3d=new qa(this),this.drive=new Ha(this),this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.phone=Du(this,{kicker:"Chargeur sur roues",title:"Conduite s\xE9curitaire du chargeur sur roues",machine:"discover",machineLabel:"Le chargeur",practice:"ex",practiceTabs:["ex","drive"],slide:e=>{let t=this.currentTab;this.mode==="menu"&&un[t]&&(this.deckUser=!0,this.showSlide(t,this.deckIdx[t]+e))}}),this.applyLook(),oe("#loading").classList.add("hidden"),this.syncNav(),this.loop()}initRenderer(){let e=this.renderer=new ua({antialias:!0,preserveDrawingBuffer:/[?&]capture/.test(location.search)});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=oc,e.outputColorSpace=Jt,e.toneMapping=lc,e.toneMappingExposure=1.05,oe("#app").appendChild(e.domElement);let t=this.scene=new Ss;t.background=new $e(13621730),t.fog=new da(13621730,40,110);let n=new Ms(e);t.environment=n.fromScene(new Ia,.04).texture,t.environmentIntensity=.6,t.add(new Sa(16777215,9077880,1));let i=new wa(16777215,1.7);i.position.set(9,18,7),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-12,right:12,top:10,bottom:-10,near:1,far:50}),i.shadow.bias=-6e-4,t.add(i),this.camera=new Nt(45,innerWidth/innerHeight,.05,200),this.camera.position.set(9,4,9),this.camera.lookAt(0,1.6,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()})}buildSite(){let e=this.site=new bt;this.scene.add(e);let t=new Be(new rr(60,48),new zt({color:11117204,roughness:.95}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let n=new Be(new rr(9,40),new zt({color:10195844,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=.005,n.receiveShadow=!0,e.add(n);let i=new Be(new jn(4.2,2.6,28,1,!1),new zt({color:9209207,roughness:1,flatShading:!0}));i.position.set(10.5,1.3,-6),i.scale.set(1,1,.8),i.castShadow=!0,i.receiveShadow=!0,e.add(i);let r=(a,o)=>{let l=new Be(new jn(.16,.5,14),new zt({color:16738835,roughness:.6}));l.position.set(a,.25,o),l.castShadow=!0,e.add(l)};r(-6.5,4),r(-6.5,-4),r(6.5,5)}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.mode==="explore"?this.explorer.update(e):this.mode==="drive"?this.drive.update(e):this.mode!=="shot"&&(this.home3d.update(e)||this.machine.update(this.machine.state,t),this.idleCamera(t)),this.render()}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=oe("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(14673644,1),e.clear(),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=.8+e*.05;this.camera.position.set(Math.sin(t)*11,4.2,Math.cos(t)*11),this.camera.lookAt(.4,1.6,0)}showScreen(e){wt(".screen").forEach(t=>t.classList.add("hidden")),e&&oe(e).classList.remove("hidden"),this.syncNav()}syncNav(){let e=this.mode==="drive";document.body.classList.toggle("with-nav",!e),document.body.classList.toggle("in-play",e),document.body.classList.toggle("driving",e),document.body.classList.remove("demo")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:oe("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=In.findIndex(r=>r.tab===e),i=In.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(i){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${i.n}, ${i.title} : ${this.stepReq(i.tab).text}.`);return}}if(this.setNavOpen(!1),this.closeQuizInvite(),e==="discover"){wt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,this.mode!=="explore"&&this.explorer.start(null),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,wt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),wt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=oe(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),un[e]&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Vi(e);this.stepsSeen=this.stepsSeen||It.get("stepsSeen",{}),t&&t.n&&(this.stepsSeen[e]=!0,It.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(kc(e))}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=oe("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=oe("#nav-toggle .nt-cur"),t=oe(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=i=>un[i].slides.every(r=>this.read[i][r.t]);return e==="theory"?{done:n("theory")&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de s\xE9curit\xE9"}:e==="discover"?{done:this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="tech"?{done:n("tech")&&!!t.techQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz des techniques"}:e==="stab"?{done:!!t.stabQuiz,text:"r\xE9ussir le quiz de stabilit\xE9"}:e==="dash"?{done:!!t.dashQuiz,text:"r\xE9ussir le quiz du poste de conduite"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:e==="ex"?{done:!!t.inspection,text:"r\xE9ussir la v\xE9rification journali\xE8re"}:e==="drive"?{done:!!t.drive,text:"charger le camion au simulateur"}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;let t=In.findIndex(n=>n.tab===e);return t<0?!0:In.slice(1,t).every(n=>this.stepReq(n.tab).done)}progressSet(e){e&&(this.progress[e]=!0,It.set("progress",this.progress),this.syncSteps())}syncSteps(){for(let e of In){let t=oe(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=e.n&&e.tab!=="home"&&(this.settings.student?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let i=oe(`#course-path li[data-step="${e.tab}"]`);i&&(i.classList.toggle("done",!!n),i.classList.toggle("visited",!!n),i.classList.toggle("locked",!this.unlocked(e.tab)))}document.body.classList.toggle("student",!!this.settings.student)}flash(e){let t=oe("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=oe("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){wt(".app-version").forEach(n=>{n.textContent=`v${Da}`});let e=n=>`<svg class="sec-ico" aria-hidden="true"><use href="#ic-${n}"/></svg>`;oe("#level-row").innerHTML=Mc.map(n=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${n.id}"><b>${tt(n.t)}</b><span>${tt(n.d)}</span></button>`).join(""),document.querySelectorAll("#level-row [data-level]").forEach(n=>n.addEventListener("click",()=>this.setLevel(n.dataset.level))),this.syncLevel(),oe("#home-fig").innerHTML=`<div class="home-stage"><img src="assets/chargeur.png?v=${Da}" alt="Le chargeur sur roues articul\xE9 de la formation, godet au sol"><canvas id="home-3d" aria-hidden="true"></canvas></div><figcaption>Le chargeur de la formation : ch\xE2ssis avant et arri\xE8re reli\xE9s par l'articulation centrale.</figcaption>`;let t=In.reduce((n,i)=>n+(i.min||0),0);oe("#home-dur").textContent=`Dur\xE9e : environ ${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} en classe`,oe("#course-path").innerHTML=In.filter(n=>n.tab!=="home").map(n=>`<li data-step="${n.tab}"${n.practice?' class="practice"':""}><button data-goto="${n.tab}">${e(n.icon)}${n.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${n.practice?"":n.n+". "}${n.title}</span><span class="p-goal">${n.goal} \xB7 ${n.min} min</span></button></li>`).join("");for(let n of In){let i=oe(`#tab-${n.tab} .sec-head`);if(!i)continue;let r=n.practice?"":`<span class="step-num" aria-hidden="true">${String(n.n).padStart(2,"0")}</span>`,a=n.practice?"":`\xC9tape ${n.n} sur ${Uu}`,o=un[n.tab]?`<div class="sec-tools"><button class="sec-reset" data-reset="${n.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>`:"";i.classList.toggle("teal",!!n.n&&n.n%2===0),i.classList.toggle("slim",!!n.practice),i.innerHTML=`${e(n.icon)}${r}<div>${a?`<span class="kicker">${a}</span>`:""}<h2 class="tab-title">${n.title}</h2><p class="lead">${n.lead}</p></div>${o}`}wt("[data-reset]").forEach(n=>n.addEventListener("click",()=>this.resetDeck(n.dataset.reset)));for(let n of Object.keys(un))this.buildDeck(n);this.buildStab(),this.buildDash(),this.buildEx(),this.buildDrive(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildDeck(e){let t=un[e],n=this.read[e];oe("#"+e).innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${t.slides.map((i,r)=>`<button class="sec-thumb${n[i.t]?" read":""}" role="tab" data-slide="${r}" title="${tt(i.t)}">
        <span class="th-mini">${xi[i.ill]?xi[i.ill]():""}</span><span class="th-word">${tt(i.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="${t.quiz}" data-from="${e}" title="Quiz de l'\xE9tape"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide"></div>
      <div class="deck-nav"><button data-deck-step="-1" aria-label="Vignette pr\xE9c\xE9dente">\u25C0 Pr\xE9c\xE9dente</button><span class="deck-count"></span><button data-deck-step="1" class="primary" aria-label="Vignette suivante">Suivante \u25B6</button></div>
    </div>`,wt(`#${e} .sec-thumb[data-slide]`).forEach(i=>i.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,+i.dataset.slide)})),wt(`#${e} [data-deck-step]`).forEach(i=>i.addEventListener("click",()=>{this.deckUser=!0,this.showSlide(e,this.deckIdx[e]+ +i.dataset.deckStep)})),this.showSlide(e,0,!0)}resetDeck(e){this.read[e]={},It.set(un[e].key,{}),wt(`#${e} .sec-thumb[data-slide]`).forEach(t=>t.classList.remove("read")),this.showSlide(e,this.deckIdx[e])}showSlide(e,t,n=!1){let i=un[e].slides,r=i.length;t=(t+r)%r,this.deckIdx[e]=t;let a=i[t],o=oe(`#${e} .sec-slide`),l=a.ill==="signaux";o.classList.toggle("sig-slide",l),o.innerHTML=`${l?this.signalsHTML():`<figure class="th-fig">${xi[a.ill]?xi[a.ill]():""}${a.img?`<figcaption>${tt(a.img)}</figcaption>`:""}</figure>`}
      <div class="sec-text"><h3>${tt(a.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${ni(a.d)}</span></p><ul>${a.p.map(h=>`<li>${ni(h)}</li>`).join("")}</ul></div>`,wt(`#${e} .sec-thumb[data-slide]`).forEach(h=>{let u=+h.dataset.slide===t;h.classList.toggle("on",u),h.setAttribute("aria-selected",String(u))});let c=oe(`#${e} .deck-count`);c&&(c.textContent=`${t+1} / ${r}`),l&&this.bindSignals(o),n||this.markRead(e,a),requestAnimationFrame(()=>this.fitSlideText()),this.deckUser&&!n&&this.speakPage(Ex(a))}fitSlideText(){for(let e of wt(".sec-slide .sec-text")){if(e.offsetParent===null)continue;if(innerWidth<=1e3){e.style.fontSize="";continue}let t=1.25;for(e.style.fontSize=t+"em";e.scrollHeight>e.clientHeight+1&&t>.68;)t-=.03,e.style.fontSize=t.toFixed(2)+"em"}}markRead(e,t){let n=un[e],i=this.read[e],r=n.slides.every(o=>i[o.t]);i[t.t]=!0,It.set(n.key,i);let a=oe(`#${e} .sec-thumb[data-slide="${n.slides.indexOf(t)}"]`);a&&a.classList.add("read"),this.settings.student&&this.syncSteps(),!r&&n.slides.every(o=>i[o.t])&&this.inviteQuiz(oe(`#${e} .sec-slide .th-fig`)||oe(`#${e} .sec-slide`),n.quiz,e)}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let i=document.createElement("div");i.className="quiz-invite",i.setAttribute("role","dialog"),i.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${tt(wc)}</p>
      <div class="qi-acts"><button class="primary" data-act="${t}" data-from="${n}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,i.addEventListener("click",r=>{let a=r.target.closest("[data-act]");if(a&&a.dataset.act==="xq-start"){this.closeQuizInvite(),this.explorer.startQuiz();return}(a||r.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(i),this.speakPage(wc)}closeQuizInvite(){wt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}signalsHTML(){return`<div class="th-fig sig-fig"><div class="sig-grid">${fr.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${tt(e.d)}"><span class="gold-pic">${zc(e.id)}</span><span class="gold-r">${tt(e.t)}</span></button>`).join("")}
      <button class="gold sig sig-quiz" data-act="quiz-signals" data-from="tech"><span class="gold-pic"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="gold-r">Quiz des signaux</span></button></div><p class="sig-desc">Touchez un signal pour lire sa description.</p></div>`}bindSignals(e){e.querySelectorAll("[data-sig]").forEach(t=>t.addEventListener("click",()=>{e.querySelectorAll("[data-sig]").forEach(i=>i.classList.toggle("on",i===t));let n=fr.find(i=>i.id===t.dataset.sig);e.querySelector(".sig-desc").innerHTML=`<b>${tt(n.t)} :</b> ${tt(n.d)}`,this.speakPage(`${n.t}. ${n.d}`)}))}buildStab(){let e=Kn;oe("#stab").innerHTML=`<div class="stab-text">${Ec.map(i=>`<div class="stab-card"><h3>${tt(i.t)}</h3><p>${ni(i.d)}</p></div>`).join("")}</div>
      <div class="stab-lab">
        <div class="stab-panel">
          <h3>1. Charge nominale : vue de c\xF4t\xE9</h3>
          <p class="note">Exemple : chargeur de ${ks(e.masse)} avec un godet de ${String(e.godet).replace(".",",")} m\xB3 (fiche technique type). Choisissez l'outil et l'articulation, puis augmentez la charge.</p>
          <div class="stab-ctl">
            <label>Outil <select id="st-tool">${Ua.map(i=>`<option value="${i.id}">${tt(i.n)}</option>`).join("")}</select></label>
            <label>Articulation <select id="st-art"><option value="ligne">Machine droite</option><option value="braq" selected>Compl\xE8te (40\xB0)</option></select></label>
            <label class="st-range">Charge dans l'outil <span><input type="range" id="st-load" min="0" max="${Math.round(e.baseLigne*1.15/100)*100}" step="100" value="4000"><b id="st-load-t"></b></span></label>
          </div>
          <div class="stab-fig" id="st-side"></div>
          <div class="stab-out" id="st-side-out"></div>
        </div>
        <div class="stab-panel">
          <h3>2. Stabilit\xE9 sur le c\xF4t\xE9 : vue arri\xE8re</h3>
          <p class="note">Sch\xE9ma de principe. L'essieu arri\xE8re oscille : la machine bascule sur une ligne entre la roue avant du c\xF4t\xE9 bas et l'axe de l'essieu arri\xE8re. Levez le godet et augmentez la pente transversale.</p>
          <div class="stab-ctl">
            <label class="st-range">Hauteur du godet <span><input type="range" id="st-h" min="0" max="1" step="0.05" value="0.1"><b id="st-h-t"></b></span></label>
            <label class="st-range">Pente transversale <span><input type="range" id="st-sl" min="0" max="35" step="1" value="5"><b id="st-sl-t"></b></span></label>
          </div>
          <div class="stab-fig" id="st-rear"></div>
          <div class="stab-out" id="st-rear-out"></div>
        </div>
      </div>
      ${this.weightHTML()}
      <div class="stab-foot"><button class="primary" data-act="quiz-stab" data-from="stab">Quiz de stabilit\xE9 \u25B6</button><p class="note">Les valeurs r\xE9elles de charge de basculement et de charge nominale sont sur la fiche technique et dans le manuel de votre machine. Elles changent avec l'outil, les pneus, le lest et les options.</p></div>`;let t=()=>{let i=Ua.find(u=>u.id===oe("#st-tool").value),r=oe("#st-art").value,a=r==="ligne"?e.baseLigne:e.baseBraq,o=a*i.pct/100,l=+oe("#st-load").value;oe("#st-load-t").textContent=ks(l),oe("#st-side").innerHTML=cd({load:l,tip:a,rated:o});let c=l>a?"bad":l>o?"warn":"good",h={good:"\u2714 Charge permise : elle respecte la charge nominale.",warn:"\u26A0 Charge trop lourde : elle d\xE9passe la charge nominale. La marge de s\xE9curit\xE9 est perdue.",bad:"\u2716 Les roues arri\xE8re quittent le sol : la machine bascule vers l'avant."}[c];oe("#st-side-out").innerHTML=`<div class="calc-key"><span>Charge de basculement (${r==="ligne"?"machine droite":"articulation compl\xE8te"})</span><b>${ks(a)}</b></div>
        <div class="calc-key"><span>Charge nominale : ${i.pct} % (${tt(i.n.toLowerCase())})</span><b>${ks(o)}</b></div>
        <p class="${c==="good"?"good":c==="warn"?"warn-t":"bad"}"><b>${h}</b></p><p class="note">${tt(i.d)}</p>`},n=()=>{let i=+oe("#st-h").value,r=+oe("#st-sl").value;oe("#st-h-t").textContent=i<.2?"bas":i<.6?"mi-hauteur":"haut",oe("#st-sl-t").textContent=`${r}\xB0`;let a=hd({height:i,slope:r});oe("#st-rear").innerHTML=a.svg,oe("#st-rear-out").innerHTML=a.tips?'<p class="bad"><b>\u2716 Le centre de gravit\xE9 passe au-del\xE0 de la ligne de basculement : la machine se renverse.</b></p>':a.margin<.35?'<p class="warn-t"><b>\u26A0 Marge tr\xE8s faible : abaissez le godet et sortez de la pente.</b></p>':`<p class="good"><b>\u2714 Le centre de gravit\xE9 reste en de\xE7\xE0 de la ligne de basculement.</b> ${i>=.6?"Le godet haut monte le centre de gravit\xE9 : la marge diminue vite dans une pente.":""}</p>`};oe("#stab").addEventListener("input",i=>{i.target.closest(".stab-panel")&&(t(),n())}),oe("#stab").addEventListener("change",()=>{t(),n()}),t(),n()}weightHTML(){let e=Kn,t=e.baseBraq*Ua[0].pct/100,n=String(e.godet).replace(".",","),i=Bu.map(r=>{let a=Math.round(e.godet*r.v*10)*100,o=a<=t;return`<div class="calc-key"><span>${tt(r.n)} : ${n} m\xB3 \xD7 ${String(r.v).replace(".",",")} t/m\xB3</span><b class="${o?"good":"bad"}">${ks(a)} ${o?"\u2714 permis":"\u2716 trop lourd"}</b></div>`}).join("");return`<div class="stab-panel stab-weight" style="margin-top:14px"><h3>3. Poids du godet plein</h3>${Vu.map(r=>`<p>${ni(r)}</p>`).join("")}
      <p class="note">Exemple : godet de ${n} m\xB3. Charge nominale du godet, articulation compl\xE8te : ${ks(t)}. Densit\xE9s moyennes : la densit\xE9 r\xE9elle change avec l'humidit\xE9.</p>
      <div class="stab-out">${i}</div></div>`}buildDash(){oe("#dash").innerHTML=`<div class="dash-wrap">
      <div class="dash-left">
        <div class="dash-legend"><span class="lg rouge">Rouge : arr\xEAtez la machine en lieu s\xFBr</span><span class="lg jaune">Jaune : attention, corrigez bient\xF4t</span><span class="lg vert">Vert ou bleu : fonction en marche</span></div>
        ${Fu.map((t,n)=>`<h3 class="dash-h">${tt(t)}</h3><div class="sym-grid">${Hi.filter(i=>i.g===n).map(i=>`<button class="sym-btn c-${i.c}" data-sym="${i.id}" title="${tt(i.n)}">${Qa(i.id)}<span>${tt(i.n)}</span></button>`).join("")}</div>`).join("")}
      </div>
      <aside class="dash-detail" id="dash-detail" aria-live="polite"></aside>
    </div>
    <div class="stab-foot"><button class="primary" data-act="quiz-dash" data-from="dash">Quiz du poste de conduite \u25B6</button><p class="note">Les symboles dessin\xE9s ici s'inspirent de la norme ISO 6405. Leur forme, leur couleur et leur place changent selon le fabricant : v\xE9rifiez dans le manuel de votre machine.</p></div>`;let e=t=>{let n=Hi.find(i=>i.id===t);return wt("#dash [data-sym]").forEach(i=>i.classList.toggle("on",i.dataset.sym===t)),oe("#dash-detail").innerHTML=`<div class="dd-pic c-${n.c}">${Qa(n.id)}</div><span class="dd-col c-${n.c}">${wx[n.c]}</span><h3>${tt(n.n)}</h3><p>${ni(n.d)}</p><p class="dd-act"><b>Quoi faire :</b> ${ni(n.act)}</p>`,n};oe("#dash").addEventListener("click",t=>{let n=t.target.closest("[data-sym]");n&&this.speakPage(Ou(e(n.dataset.sym)))}),e(Hi[0].id)}buildEx(){oe("#ex-body").innerHTML=`<div class="ex-intro">
      <figure class="th-fig ex-fig">${xi.manuel()}</figure>
      <div><h3>Le tour du chargeur</h3>
      <p>Avant chaque quart, faites le tour du chargeur, moteur arr\xEAt\xE9, godet au sol. Ensuite, v\xE9rifiez les instruments et les commandes, moteur en marche. Notez les d\xE9fectuosit\xE9s dans le registre et avisez votre superviseur.</p>
      <p>L'exercice pr\xE9sente ${Dn.length} points. Une d\xE9fectuosit\xE9 peut \xEAtre cach\xE9e dans un point, ou aucune. Lisez chaque constat et d\xE9cidez.</p>
      <p class="note">La liste du fabricant (manuel de l'op\xE9rateur) reste la r\xE9f\xE9rence. Elle peut contenir d'autres points.</p>
      <button class="primary big" data-act="inspection">Commencer la v\xE9rification \u25B6</button></div></div>
      <h3 class="synth-h">Les points de la v\xE9rification</h3>
      <ol class="insp-points">${Dn.map(e=>`<li><b>${tt(e.t)}</b> <span>${tt(e.ok)}</span></li>`).join("")}</ol>`}startInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.75?Math.floor(Math.random()*Dn.length):-1;this.insp={defect:e,ans:{}},oe("#insp-result").classList.add("hidden"),oe("#insp-submit").textContent="Valider la v\xE9rification \u25B6",oe("#insp-submit").onclick=()=>this.submitInspection(),oe("#insp-list").innerHTML=`<div class="insp-grid">${Dn.map((t,n)=>`<div class="insp-card" data-i="${n}"><b>${n+1}. ${tt(t.t)}</b><p>${tt(n===e?t.bad:t.ok)}</p>
      <div class="insp-btns"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 D\xE9fectueux</button></div></div>`).join("")}</div>`,wt("#insp-list .insp-card").forEach(t=>t.addEventListener("click",n=>{let i=n.target.closest("[data-v]");i&&(this.insp.ans[t.dataset.i]=i.dataset.v,t.querySelectorAll("[data-v]").forEach(r=>r.classList.toggle("on",r===i)),t.classList.toggle("marked-bad",i.dataset.v==="bad"))}))}submitInspection(){let e=this.insp,t=Dn.filter((o,l)=>!e.ans[l]).length,n=oe("#insp-result");if(n.classList.remove("hidden"),t){n.innerHTML=`<b class="bad">V\xE9rification incompl\xE8te :</b> ${t} point(s) \xE0 v\xE9rifier.`;return}let i=Dn.filter((o,l)=>l!==e.defect&&e.ans[l]==="bad").length,r=e.defect>=0&&e.ans[e.defect]==="bad";wt("#insp-list .insp-card").forEach(o=>{let l=+o.dataset.i;o.classList.toggle("truth-bad",l===e.defect),o.classList.toggle("truth-ok",l!==e.defect)});let a;e.defect<0?a=i?`<b class="warn-t">Le chargeur \xE9tait conforme.</b> ${i} point(s) signal\xE9(s) \xE0 tort. Relisez les constats encadr\xE9s.`:'<b class="good">\u2714 V\xE9rification juste : le chargeur est conforme.</b>':r?a=`<b class="good">\u2714 D\xE9fectuosit\xE9 d\xE9tect\xE9e : ${tt(Dn[e.defect].t)}.</b> Notez-la dans le registre et avisez votre superviseur. Le chargeur reste arr\xEAt\xE9 jusqu'\xE0 la r\xE9paration.${i?` (${i} autre(s) point(s) signal\xE9(s) \xE0 tort.)`:""}`:a=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e : ${tt(Dn[e.defect].t)}.</b> ${tt(Dn[e.defect].bad)} Ce chargeur ne devait pas \xEAtre utilis\xE9.`,n.innerHTML=a,(e.defect<0?!i:r)&&this.progressSet("inspection"),oe("#insp-submit").textContent="Recommencer \u25B6",oe("#insp-submit").onclick=()=>this.startInspection(),n.scrollIntoView({block:"nearest"})}buildDrive(){oe("#drive-body").innerHTML=`<div class="ex-top">
      <div id="ex-free"><button class="card vcard free-card" data-act="drive-start">
        <span class="vcard-pic"><img class="vcard-img" src="assets/conduite.jpg?v=${Da}" alt="Le chargeur dans la cour : le tas de gravier devant, le camion \xE0 droite, l'aire de d\xE9p\xF4t \xE0 gauche" loading="lazy"></span>
        <span class="free-txt"><span class="free-kick">Simulateur</span><h3>Conduite libre</h3>
        <span class="free-d">Dans la cour : un tas de gravier, un camion \xE0 benne, une aire de d\xE9p\xF4t et des c\xF4nes. Remplissez le godet au tas. Videz-le dans la benne ou dans l'aire de d\xE9p\xF4t. Le tableau \xC9quilibre montre la stabilit\xE9 du chargeur.</span>
        <span class="free-go">Prendre les commandes \u25B6</span></span></button></div>
      <div class="ex-welcome"><h3>Avant de prendre les commandes</h3>
        <ul class="rules-list drive-rules">${Tc.map(e=>`<li>${ni(e)}</li>`).join("")}</ul>
        <p class="note">Le simulateur montre les principes. Il ne remplace pas la pratique sur un vrai chargeur, avec votre formateur. Les commandes de votre machine peuvent \xEAtre diff\xE9rentes : lisez son manuel.</p></div>
    </div>
    <h3 class="synth-h">Commandes</h3>
    <div class="drive-keys-wrap"><table class="keys drive-keys">${oe("#drive-keys").innerHTML}</table>
    <p class="note">\xC0 l'\xE9cran : les boutons du bas fonctionnent \xE0 la souris et au toucher (maintenez le bouton). Manette : disposition Xbox standard. Sur t\xE9l\xE9phone, tournez l'appareil \xE0 l'horizontale.</p></div>`}buildSynth(){oe("#gold-grid").innerHTML=Na.map((t,n)=>`<button class="gold" data-gold="${n}"><span class="gold-pic">${xi[t.art]?xi[t.art]():""}</span><span class="gold-n">${n+1}</span><span class="gold-r">${tt(t.r)}</span></button>`).join(""),wt("#gold-grid .gold").forEach(t=>t.addEventListener("click",()=>{wt("#gold-grid .gold").forEach(n=>n.classList.toggle("on",n===t)),this.speakPage(Na[+t.dataset.gold].v)}));let e=It.get("ready",{})||{};oe("#ready-list").innerHTML=$u.map((t,n)=>`<li><button class="ready${e[n]?" yes":""}" data-ready="${n}" aria-pressed="${!!e[n]}"><span class="box"></span>${tt(t.s)}</button><button class="ready-back" data-goto-step="${t.tab}">Revoir</button></li>`).join(""),wt("#ready-list .ready").forEach(t=>t.addEventListener("click",()=>{let n=+t.dataset.ready;e[n]=!e[n],t.classList.toggle("yes",e[n]),t.setAttribute("aria-pressed",String(e[n])),It.set("ready",e)})),wt("#ready-list [data-goto-step]").forEach(t=>t.addEventListener("click",()=>this.selectTab(t.dataset.gotoStep))),oe("#next-path").innerHTML=qu.map(t=>`<li><b>${tt(t.t)}</b><span>${tt(t.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",i=>{let r=i.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=i.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=i.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest("#xp-moves")&&this.uiAct(o.dataset.act,o)}),addEventListener("keydown",i=>{if(i.target.closest&&i.target.closest("input, select, textarea"))return;if(i.key==="Escape"){this.setNavOpen(!1),this.closeNarrSheet();return}if(i.key!=="ArrowLeft"&&i.key!=="ArrowRight")return;let r=i.key==="ArrowLeft"?-1:1;if(this.mode==="explore"&&!this.explorer.quiz){this.explorer.step(r);return}this.mode==="menu"&&un[this.currentTab]&&(this.deckUser=!0,this.showSlide(this.currentTab,this.deckIdx[this.currentTab]+r))}),oe("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),oe("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),oe("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=oe("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let i=e.querySelector(".nci-rate");i&&(i.style.display="none")}let t=this.settings,n=()=>It.set("settings",t);oe("#opt-scale").value=t.scale,oe("#opt-scale").onchange=i=>{t.scale=i.target.value,this.applyLook(),n()},oe("#opt-quality").value=t.quality,oe("#opt-quality").onchange=i=>{t.quality=i.target.value,this.renderer.shadowMap.enabled=t.quality!=="low",n()},oe("#opt-narr-slides").checked=t.narrSlides,oe("#opt-narr-slides").onchange=i=>{t.narrSlides=i.target.checked,this.syncVoiceBtn(),n()},wt('input[name="opt-mode"]').forEach(i=>{i.checked=i.value==="student"==!!t.student,i.onchange=()=>{t.student=i.value==="student",n(),this.syncMode()}}),oe("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",this.syncMode(),oe("#insp-cancel").onclick=()=>this.backToMenu("ex"),oe("#narr-sheet").addEventListener("click",i=>{i.target.id==="narr-sheet"&&this.closeNarrSheet()}),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn())}syncMode(){let e=oe("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=e.speaking,n=this.mode==="menu";oe("#narr-ctl").classList.toggle("hidden",!t||n),oe("#narr-ctl").classList.toggle("paused",!!e.paused);let i=oe("#nc-inline");i&&(i.classList.toggle("hidden",!t),i.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((i,r)=>`<path class="c${r}" d="${i}"/>`).join("")}</svg>`;wt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier","theme-sae");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=oe("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),oe("#menu .tt-a-down").disabled=e<=yi[0]+.001,oe("#menu .tt-a-up").disabled=e>=yi[yi.length-1]-.001)}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=yi.find(o=>o>t+.001))!=null?r:yi[yi.length-1]):e<0&&(n=String((a=[...yi].reverse().find(o=>o<t-.001))!=null?a:yi[0])),this.settings.scale=n,It.set("settings",this.settings);let i=oe("#opt-scale");i&&([...i.options].some(o=>o.value===n)||i.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),i.value=n),this.applyLook(),this.fitSlideText()}setLevel(e){let t=Sc(e);t&&(this.settings.level=e,this.settings.student=!!t.student,It.set("settings",this.settings),document.querySelectorAll('input[name="opt-mode"]').forEach(n=>{n.checked=n.value==="student"===this.settings.student}),this.syncMode(),this.syncLevel())}syncLevel(){let e=this.settings.level,t=Sc(e);document.querySelectorAll("#level-row [data-level]").forEach(n=>{let i=n.dataset.level===e;n.classList.toggle("on",i),n.setAttribute("aria-checked",String(i))}),oe("#level-path").textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous.",oe("#level-go").textContent=t?t.start:"Commencer l'\xE9tape 1"}levelGo(){this.settings.level||this.setLevel("decouvre");let e=this.settings.level;e==="connais"?this.startQuiz("theory","theory"):e==="experimente"?this.startQuiz("review","synth"):this.selectTab("theory")}narrSheet(){let e=this.mode==="explore"?"discover":this.currentTab||"home",t=Vi(e)||{},n=[],i=kc(e);return i&&n.push({h:t.title||"Accueil",p:[i]}),un[e]&&un[e].slides.forEach(r=>n.push({h:r.t,p:[r.d,...r.p]})),e==="discover"&&ot.forEach(r=>n.push({h:r.n,p:[r.d,r.r]})),e==="stab"&&Ec.forEach(r=>n.push({h:r.t,p:[r.d]})),e==="dash"&&Hi.forEach(r=>n.push({h:r.n,p:[r.d,r.act]})),e==="synth"&&n.push({h:"Les 10 r\xE8gles d'or",p:Na.map(r=>r.v)}),e==="drive"&&n.push({h:"Avant de prendre les commandes",p:Tc}),{title:t.n&&!t.practice?`${t.n}. ${t.title}`:t.title||"Accueil",sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet();oe("#ns-sub").textContent=e;let n=t.length?t.map(o=>`<section class="ns-sec"><h3>${tt(o.h)}</h3>${o.p.map(l=>`<p>${ni(l)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",i=oe("#ns-body"),r=n.replace(/<[^>]+>/g,"").length,a=innerWidth>800;i.className="ns-body",i.innerHTML=`<div class="ns-flow">${n}</div>`,i.querySelector(".ns-flow").style.columnCount=a?r>2600?"3":r>900?"2":"1":"1",oe("#narr-sheet").classList.remove("hidden"),i.scrollTop=0,oe("#narr-sheet .ns-close").focus()}closeNarrSheet(){oe("#narr-sheet").classList.add("hidden")}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){let n=t.dataset.from;switch(e){case"quiz-theory":case"quiz-tech":case"quiz-stab":case"quiz-dash":case"quiz-review":case"quiz-signals":this.startQuiz(e.slice(5),n);break;case"inspection":this.startInspection();break;case"drive-start":this.drive.start();break;case"level-go":this.levelGo();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"voice":this.settings.narrSlides=!this.settings.narrSlides,It.set("settings",this.settings),oe("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),this.settings.narrSlides?this.speakPage(kc(this.currentTab||"home")):this.narrator.stop();break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});break;case"mode-toggle":this.settings.student=!this.settings.student,It.set("settings",this.settings),wt('input[name="opt-mode"]').forEach(i=>{i.checked=i.value==="student"===this.settings.student}),this.syncMode();break;case"reset-progress":this.progress={},It.set("progress",{}),this.stepsSeen={},It.set("stepsSeen",{}),this.syncSteps(),this.flash("Progression effac\xE9e.");break;default:break}}quizBase(e){let t=()=>fr.map(r=>({q:"Quel est ce signal ?",svg:zc(r.id),a:[r.t,...Yt(fr.filter(a=>a!==r)).slice(0,3).map(a=>a.t)],c:0,e:r.d})),n=()=>Hi.filter(r=>r.c!=="cmd").map(r=>({q:"Que signale ce symbole ?",svg:Qa(r.id,"quiz-sym c-"+r.c),a:[r.n,...Yt(Hi.filter(a=>a!==r&&a.c!=="cmd")).slice(0,3).map(a=>a.n)],c:0,e:`${r.d} ${r.act}`})),i=r=>Gu.filter(a=>a.s===r);return e==="theory"?Yt(i("theory")).slice(0,10):e==="tech"?[...Yt(i("tech")),...Yt(t()).slice(0,3)]:e==="signals"?t():e==="stab"?i("stab"):e==="dash"?[...i("dash"),...Yt(n()).slice(0,5)]:[...Yt(i("theory")).slice(0,3),...Yt(i("discover")).slice(0,2),...Yt(i("tech")).slice(0,2),...Yt(i("stab")).slice(0,2),...Yt(i("dash")).slice(0,1),...Yt(n()).slice(0,1),...Yt(t()).slice(0,1)]}startQuiz(e,t){this.closeQuizInvite(),this.quizFrom=t||this.currentTab,this.quizKind=e;let n=Yt(this.quizBase(e)).slice(0,12).map(i=>({...i,order:Yt(i.a.map((r,a)=>a))}));this.quiz={qs:n,i:0,good:0},this.mode==="explore"&&this.explorer.exit(null),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=oe("#quiz-body");if(e.i>=e.qs.length){let i=Math.round(e.good/e.qs.length*100),r=i>=80;r&&this.progressSet({theory:"theoryQuiz",tech:"techQuiz",stab:"stabQuiz",dash:"dashQuiz",review:"review",signals:"signalsQuiz"}[this.quizKind]),t.innerHTML=`<h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${i} %).</p>
        <p>${r?"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu de gauche.":"Revoyez ensemble les points manqu\xE9s. Ensuite, refaites le quiz."}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,oe("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),oe("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${tt(n.q)}</div>
      <div class="quiz-a">${n.order.map(i=>`<button data-k="${i}">${tt(n.a[i])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,oe("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(i=>i.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+i.dataset.k,a=r===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||i.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),oe("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${ni(n.e)}</div>`,oe("#qz-next").classList.remove("hidden")})),oe("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.mode="menu",this.showScreen("#menu"),this.selectTab(e)}};addEventListener("DOMContentLoaded",()=>{try{window.app=new Fc,rd()}catch(s){console.error(s),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+s.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
