(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const il="170",Ks={ROTATE:0,DOLLY:1,PAN:2},qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,kl=1,Bd=2,Mu=1,wu=2,xi=3,Hi=0,_n=1,Me=2,wi=0,$s=1,En=2,Gl=3,Hl=4,kd=5,ss=100,Gd=101,Hd=102,Vd=103,Wd=104,Xd=200,Yd=201,qd=202,Zd=203,ac=204,cc=205,jd=206,Kd=207,$d=208,Jd=209,Qd=210,tf=211,ef=212,nf=213,sf=214,lc=0,hc=1,uc=2,io=3,dc=4,fc=5,pc=6,mc=7,yu=0,of=1,rf=2,Bi=0,Su=1,bu=2,Eu=3,sl=4,af=5,Tu=6,Au=7,Cu=300,so=301,oo=302,gc=303,vc=304,aa=306,fs=1e3,$n=1001,xc=1002,Un=1003,cf=1004,ar=1005,Hn=1006,xa=1007,rs=1008,Ei=1009,Pu=1010,Ru=1011,Yo=1012,ol=1013,ps=1014,Jn=1015,yi=1016,rl=1017,al=1018,ro=1020,Iu=35902,Lu=1021,Du=1022,Vn=1023,Uu=1024,zu=1025,Js=1026,ao=1027,cl=1028,ll=1029,Nu=1030,hl=1031,ul=1033,Gr=33776,Hr=33777,Vr=33778,Wr=33779,_c=35840,Mc=35841,wc=35842,yc=35843,Sc=36196,bc=37492,Ec=37496,Tc=37808,Ac=37809,Cc=37810,Pc=37811,Rc=37812,Ic=37813,Lc=37814,Dc=37815,Uc=37816,zc=37817,Nc=37818,Fc=37819,Oc=37820,Bc=37821,Xr=36492,kc=36494,Gc=36495,Fu=36283,Hc=36284,Vc=36285,Wc=36286,lf=3200,hf=3201,Ou=0,uf=1,si="",ke="srgb",fo="srgb-linear",ca="linear",Te="srgb",Cs=7680,Vl=519,df=512,ff=513,pf=514,Bu=515,mf=516,gf=517,vf=518,xf=519,Xc=35044,Wl="300 es",_i=2e3,jr=2001;class Ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yr=Math.PI/180,Yc=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function _f(i,t){return(i%t+t)%t}function _a(i,t,e){return(1-e)*i+e*t}function oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Mf={DEG2RAD:Yr};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,o,r,a,c,l){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],w=s[1],x=s[4],_=s[7],z=s[2],E=s[5],C=s[8];return o[0]=r*v+a*w+c*z,o[3]=r*m+a*x+c*E,o[6]=r*f+a*_+c*C,o[1]=l*v+h*w+u*z,o[4]=l*m+h*x+u*E,o[7]=l*f+h*_+u*C,o[2]=d*v+p*w+g*z,o[5]=d*m+p*x+g*E,o[8]=d*f+p*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,p=l*o-r*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new de;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){const i=Kr("canvas");return i.style.display="block",i}const Xl={};function Fo(i){i in Xl||(Xl[i]=!0,console.warn(i))}function yf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Sf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ve={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Yl=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Zl=[.3127,.329],jl=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[fo]:{primaries:Yl,whitePoint:Zl,transfer:ca,toXYZ:jl,fromXYZ:Kl,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Yl,whitePoint:Zl,transfer:Te,toXYZ:jl,fromXYZ:Kl,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});let Ps;class Ef{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=Kr("canvas")),Ps.width=t.width,Ps.height=t.height;const n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=bi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tf=0;class Gu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(wa(s[r].image)):o.push(wa(s[r]))}else o=wa(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Af=0;class dn extends Ms{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=$n,s=$n,o=Hn,r=rs,a=Vn,c=Ei,l=dn.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Si(),this.name="",this.source=new Gu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Cu;dn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(p+1)/2,z=(f+1)/2,E=(h+d)/4,C=(u+v)/4,I=(g+m)/4;return x>_&&x>z?x<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(x),s=E/n,o=C/n):_>z?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=E/s,o=I/s):z<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(z),n=C/o,s=I/o),this.set(n,s,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],p=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==g){let m=1-a;const f=c*d+l*p+h*g+u*v,w=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const z=Math.sqrt(x),E=Math.atan2(z,f*w);m=Math.sin(m*E)/z,a=Math.sin(a*E)/z}const _=a*w;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=z,l*=z,h*=z,u*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),p=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,n=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new b,$l=new Vi;class ws{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Yn):Yn.fromBufferAttribute(o,r),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),lr.subVectors(this.max,wo),Rs.subVectors(t.a,wo),Is.subVectors(t.b,wo),Ls.subVectors(t.c,wo),Ii.subVectors(Is,Rs),Li.subVectors(Ls,Is),Ki.subVectors(Rs,Ls);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return!Sa(e,Rs,Is,Ls,lr)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,Rs,Is,Ls,lr))?!1:(hr.crossVectors(Ii,Li),e=[hr.x,hr.y,hr.z],Sa(e,Rs,Is,Ls,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new b,new b,new b,new b,new b,new b,new b,new b],Yn=new b,cr=new ws,Rs=new b,Is=new b,Ls=new b,Ii=new b,Li=new b,Ki=new b,wo=new b,lr=new b,hr=new b,$i=new b;function Sa(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){$i.fromArray(i,o);const a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Rf=new ws,yo=new b,ba=new b;class ys{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);const e=yo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(ba)),this.expandByPoint(yo.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new b,Ea=new b,ur=new b,Di=new b,Ta=new b,dr=new b,Aa=new b;class Qo{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ea.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Ea);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ur),a=Di.dot(this.direction),c=-Di.dot(ur),l=Di.lengthSq(),h=Math.abs(1-r*r);let u,d,p,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),p=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(ur,d),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const n=pi.dot(this.direction),s=pi.dot(pi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,o){Ta.subVectors(e,t),dr.subVectors(n,t),Aa.crossVectors(Ta,dr);let r=this.direction.dot(Aa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Di.subVectors(this.origin,t);const c=a*this.direction.dot(dr.crossVectors(Di,dr));if(c<0)return null;const l=a*this.direction.dot(Ta.cross(Di));if(l<0||c+l>r)return null;const h=-a*Di.dot(Aa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m)}set(t,e,n,s,o,r,a,c,l,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),o=1/Ds.setFromMatrixColumn(t,1).length(),r=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+p*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,p=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,p=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,p=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Lf)}lookAt(t,e,n){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ui.crossVectors(n,Pn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ui.crossVectors(n,Pn)),Ui.normalize(),fr.crossVectors(Pn,Ui),s[0]=Ui.x,s[4]=fr.x,s[8]=Pn.x,s[1]=Ui.y,s[5]=fr.y,s[9]=Pn.y,s[2]=Ui.z,s[6]=fr.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],w=n[3],x=n[7],_=n[11],z=n[15],E=s[0],C=s[4],I=s[8],y=s[12],M=s[1],T=s[5],R=s[9],N=s[13],W=s[2],B=s[6],D=s[10],k=s[14],F=s[3],L=s[7],V=s[11],H=s[15];return o[0]=r*E+a*M+c*W+l*F,o[4]=r*C+a*T+c*B+l*L,o[8]=r*I+a*R+c*D+l*V,o[12]=r*y+a*N+c*k+l*H,o[1]=h*E+u*M+d*W+p*F,o[5]=h*C+u*T+d*B+p*L,o[9]=h*I+u*R+d*D+p*V,o[13]=h*y+u*N+d*k+p*H,o[2]=g*E+v*M+m*W+f*F,o[6]=g*C+v*T+m*B+f*L,o[10]=g*I+v*R+m*D+f*V,o[14]=g*y+v*N+m*k+f*H,o[3]=w*E+x*M+_*W+z*F,o[7]=w*C+x*T+_*B+z*L,o[11]=w*I+x*R+_*D+z*V,o[15]=w*y+x*N+_*k+z*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*p-n*c*p)+v*(+e*c*p-e*l*d+o*r*d-s*r*p+s*l*h-o*c*h)+m*(+e*l*u-e*a*p-o*r*u+n*r*p+o*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],w=u*m*l-v*d*l+v*c*p-a*m*p-u*c*f+a*d*f,x=g*d*l-h*m*l-g*c*p+r*m*p+h*c*f-r*d*f,_=h*v*l-g*u*l+g*a*p-r*v*p-h*a*f+r*u*f,z=g*u*c-h*v*c-g*a*d+r*v*d+h*a*m-r*u*m,E=e*w+n*x+s*_+o*z;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=w*C,t[1]=(v*d*o-u*m*o-v*s*p+n*m*p+u*s*f-n*d*f)*C,t[2]=(a*m*o-v*c*o+v*s*l-n*m*l-a*s*f+n*c*f)*C,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*p-n*c*p)*C,t[4]=x*C,t[5]=(h*m*o-g*d*o+g*s*p-e*m*p-h*s*f+e*d*f)*C,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*f-e*c*f)*C,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*p+e*c*p)*C,t[8]=_*C,t[9]=(g*u*o-h*v*o-g*n*p+e*v*p+h*n*f-e*u*f)*C,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*f+e*a*f)*C,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*p-e*a*p)*C,t[12]=z*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*m-e*a*m)*C,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,p=o*h,g=o*u,v=r*h,m=r*u,f=a*u,w=c*l,x=c*h,_=c*u,z=n.x,E=n.y,C=n.z;return s[0]=(1-(v+f))*z,s[1]=(p+_)*z,s[2]=(g-x)*z,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(d+f))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+x)*C,s[9]=(m-w)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ds.set(s[0],s[1],s[2]).length();const r=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);const l=1/o,h=1/r,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=_i){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(a===_i)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===jr)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=_i){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*l,p=(n+s)*h;let g,v;if(a===_i)g=(r+o)*u,v=-2*u;else if(a===jr)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ds=new b,qn=new ye,If=new b(0,0,0),Lf=new b(1,1,1),Ui=new b,fr=new b,Pn=new b,Jl=new ye,Ql=new Vi;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Df=0;const th=new b,Us=new Vi,mi=new ye,pr=new b,So=new b,Uf=new b,zf=new Vi,eh=new b(1,0,0),nh=new b(0,1,0),ih=new b(0,0,1),sh={type:"added"},Nf={type:"removed"},zs={type:"childadded",child:null},Ca={type:"childremoved",child:null};class _e extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new b,e=new hi,n=new Vi,s=new b(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new de}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(So,pr,this.up):mi.lookAt(pr,So,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(mi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new b(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new b,gi=new b,Pa=new b,vi=new b,Ns=new b,Fs=new b,oh=new b,Ra=new b,Ia=new b,La=new b,Da=new Ie,Ua=new Ie,za=new Ie;class Gn{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Zn.subVectors(s,e),gi.subVectors(n,e),Pa.subVectors(t,e);const r=Zn.dot(Zn),a=Zn.dot(gi),c=Zn.dot(Pa),l=gi.dot(gi),h=gi.dot(Pa),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,vi.x),c.addScaledVector(r,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Da.setScalar(0),Ua.setScalar(0),za.setScalar(0),Da.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),za.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Da,o.x),r.addScaledVector(Ua,o.y),r.addScaledVector(za,o.z),r}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),gi.subVectors(t,e),Zn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Zn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ns.subVectors(s,n),Fs.subVectors(o,n),Ra.subVectors(t,n);const c=Ns.dot(Ra),l=Fs.dot(Ra);if(c<=0&&l<=0)return e.copy(n);Ia.subVectors(t,s);const h=Ns.dot(Ia),u=Fs.dot(Ia);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ns,r);La.subVectors(t,o);const p=Ns.dot(La),g=Fs.dot(La);if(g>=0&&p<=g)return e.copy(o);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fs,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return oh.subVectors(o,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(oh,a);const f=1/(m+v+d);return r=v*f,a=d*f,e.copy(n).addScaledVector(Ns,r).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Na(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=_f(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Na(r,o,t+1/3),this.g=Na(r,o,t),this.b=Na(r,o,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ve.fromWorkingColorSpace(un.copy(this),t),Math.round(sn(un.r*255,0,255))*65536+Math.round(sn(un.g*255,0,255))*256+Math.round(sn(un.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(un.copy(this),e);const n=un.r,s=un.g,o=un.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ke){ve.fromWorkingColorSpace(un.copy(this),t);const e=un.r,n=un.g,s=un.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(mr);const n=_a(zi.h,mr.h,e),s=_a(zi.s,mr.s,e),o=_a(zi.l,mr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Ct;Ct.NAMES=Vu;let Ff=0;class Zi extends Ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Si(),this.name="",this.blending=$s,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ee extends Zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new b,gr=new ct;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class Wu extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xu extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Of=0;const On=new ye,Fa=new _e,Os=new b,Rn=new ws,bo=new ws,en=new b;class we extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Xu:Wu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new de().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,bo.min),Rn.expandByPoint(en),en.addVectors(Rn.max,bo.max),Rn.expandByPoint(en)):(Rn.expandByPoint(bo.min),Rn.expandByPoint(bo.max))}Rn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)en.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(en));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),en.add(Os)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new b,c[I]=new b;const l=new b,h=new b,u=new b,d=new ct,p=new ct,g=new ct,v=new b,m=new b;function f(I,y,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,I),p.fromBufferAttribute(o,y),g.fromBufferAttribute(o,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[I].add(v),a[y].add(v),a[M].add(v),c[I].add(m),c[y].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,y=w.length;I<y;++I){const M=w[I],T=M.start,R=M.count;for(let N=T,W=T+R;N<W;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new b,_=new b,z=new b,E=new b;function C(I){z.fromBufferAttribute(s,I),E.copy(z);const y=a[I];x.copy(y),x.sub(z.multiplyScalar(z.dot(y))).normalize(),_.crossVectors(E,y);const T=_.dot(c[I])<0?-1:1;r.setXYZW(I,x.x,x.y,x.z,T)}for(let I=0,y=w.length;I<y;++I){const M=w[I],T=M.start,R=M.count;for(let N=T,W=T+R;N<W;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new b,o=new b,r=new b,a=new b,c=new b,l=new b,h=new b,u=new b;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new ye,Ji=new Qo,vr=new ys,ah=new b,xr=new b,_r=new b,Mr=new b,Oa=new b,wr=new b,ch=new b,yr=new b;class A extends _e{constructor(t=new we,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){wr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Oa.fromBufferAttribute(u,t),r?wr.addScaledVector(Oa,h):wr.addScaledVector(Oa.sub(e),h))}e.add(wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(o),Ji.copy(t.ray).recast(t.near),!(vr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(vr,ah)===null||Ji.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(o).invert(),Ji.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,z=x;_<z;_+=3){const E=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);s=Sr(this,f,t,n,l,h,u,E,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const w=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Sr(this,r,t,n,l,h,u,w,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,z=x;_<z;_+=3){const E=_,C=_+1,I=_+2;s=Sr(this,f,t,n,l,h,u,E,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const w=m,x=m+1,_=m+2;s=Sr(this,r,t,n,l,h,u,w,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Bf(i,t,e,n,s,o,r,a){let c;if(t.side===_n?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Hi,a),c===null)return null;yr.copy(a),yr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:i}}function Sr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,xr),i.getVertexPosition(c,_r),i.getVertexPosition(l,Mr);const h=Bf(i,t,e,n,xr,_r,Mr,ch);if(h){const u=new b;Gn.getBarycoord(ch,xr,_r,Mr,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,c,l,u,new ct)),o&&(h.uv1=Gn.getInterpolatedAttribute(o,a,c,l,u,new ct)),r&&(h.normal=Gn.getInterpolatedAttribute(r,a,c,l,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new b,materialIndex:0};Gn.getNormal(xr,_r,Mr,d.normal),h.face=d,h.barycoord=u}return h}class Rt extends we{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,m,f,w,x,_,z,E,C,I,y){const M=_/C,T=z/I,R=_/2,N=z/2,W=E/2,B=C+1,D=I+1;let k=0,F=0;const L=new b;for(let V=0;V<D;V++){const H=V*T-N;for(let st=0;st<B;st++){const wt=st*M-R;L[v]=wt*w,L[m]=H*x,L[f]=W,l.push(L.x,L.y,L.z),L[v]=0,L[m]=0,L[f]=E>0?1:-1,h.push(L.x,L.y,L.z),u.push(st/C),u.push(1-V/I),k+=1}}for(let V=0;V<I;V++)for(let H=0;H<C;H++){const st=d+H+B*V,wt=d+H+B*(V+1),$=d+(H+1)+B*(V+1),rt=d+(H+1)+B*V;c.push(st,wt,rt),c.push(wt,$,rt),F+=6}a.addGroup(p,F,y),p+=F,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function co(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=co(i[e]);for(const s in n)t[s]=n[s]}return t}function kf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const qo={clone:co,merge:gn};var Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends Zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qu extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new b,lh=new ct,hh=new ct;class In extends qu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yc*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,lh,hh),e.subVectors(hh,lh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bs=-90,ks=1;class Vf extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Bs,ks,t,e);s.layers=this.layers,this.add(s);const o=new In(Bs,ks,t,e);o.layers=this.layers,this.add(o);const r=new In(Bs,ks,t,e);r.layers=this.layers,this.add(r);const a=new In(Bs,ks,t,e);a.layers=this.layers,this.add(a);const c=new In(Bs,ks,t,e);c.layers=this.layers,this.add(c);const l=new In(Bs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zu extends dn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:so,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wf extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),o=new qe({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:wi});o.uniforms.tEquirect.value=e;const r=new A(s,o),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Hn),new Vf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Ba=new b,Xf=new b,Yf=new de;class Fi{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ba.subVectors(n,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yf.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new ys,br=new b;class fl{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,o=new Fi,r=new Fi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],w=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-o,d-l,m-p,_-f).normalize(),n[1].setComponents(c+o,d+l,m+p,_+f).normalize(),n[2].setComponents(c+r,d+h,m+g,_+w).normalize(),n[3].setComponents(c-r,d-h,m-g,_-w).normalize(),n[4].setComponents(c-a,d-u,m-v,_-x).normalize(),e===_i)n[5].setComponents(c+a,d+u,m+v,_+x).normalize();else if(e===jr)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ju(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function qf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class rn extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const w=f*d-r;for(let x=0;x<l;x++){const _=x*u-o;g.push(_,-w,0),v.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){const x=w+l*f,_=w+l*(f+1),z=w+1+l*(f+1),E=w+1+l*f;p.push(x,_,E),p.push(_,z,E)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,Mm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Zf,alphahash_pars_fragment:jf,alphamap_fragment:Kf,alphamap_pars_fragment:$f,alphatest_fragment:Jf,alphatest_pars_fragment:Qf,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:op,bsdfs:rp,iridescence_fragment:ap,bumpmap_pars_fragment:cp,clipping_planes_fragment:lp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:dp,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:vp,cube_uv_reflection_fragment:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:Mp,displacementmap_vertex:wp,emissivemap_fragment:yp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Ep,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Cp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:kp,envmap_vertex:Rp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Up,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:Yp,lights_fragment_begin:qp,lights_fragment_maps:Zp,lights_fragment_end:jp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:Qp,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:o0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:c0,morphtarget_pars_vertex:l0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:d0,normal_pars_fragment:f0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:M0,opaque_fragment:w0,packing:y0,premultiplied_alpha_fragment:S0,project_vertex:b0,dithering_fragment:E0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:R0,shadowmap_vertex:I0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:U0,skinning_vertex:z0,skinnormal_vertex:N0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:k0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:V0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:Y0,background_vert:q0,background_frag:Z0,backgroundCube_vert:j0,backgroundCube_frag:K0,cube_vert:$0,cube_frag:J0,depth_vert:Q0,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:om,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:vm,meshphysical_frag:xm,meshtoon_vert:_m,meshtoon_frag:Mm,points_vert:wm,points_frag:ym,shadow_vert:Sm,shadow_frag:bm,sprite_vert:Em,sprite_frag:Tm},Gt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ii={basic:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:gn([Gt.points,Gt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:gn([Gt.common,Gt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:gn([Gt.sprite,Gt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:gn([Gt.lights,Gt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ii.physical={uniforms:gn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Er={r:0,b:0,g:0},ts=new hi,Am=new ye;function Cm(i,t,e,n,s,o,r){const a=new Ct(0);let c=o===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function v(w){let x=!1;const _=g(w);_===null?f(a,c):_&&_.isColor&&(f(_,1),x=!0);const z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===aa)?(h===void 0&&(h=new A(new Rt(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:co(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(ts)),h.material.toneMapped=ve.getTransfer(_.colorSpace)!==Te,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new A(new rn(2,2),new qe({name:"BackgroundMaterial",uniforms:co(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ve.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(Er,Yu(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:v,addToRenderList:m}}function Pm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(M,T,R,N,W){let B=!1;const D=u(N,R,T);o!==D&&(o=D,l(o.object)),B=p(M,N,R,W),B&&g(M,N,R,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(M,T,R,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,R){const N=R.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let B=W[T.id];B===void 0&&(B={},W[T.id]=B);let D=B[N];return D===void 0&&(D=d(c()),B[N]=D),D}function d(M){const T=[],R=[],N=[];for(let W=0;W<e;W++)T[W]=0,R[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,T,R,N){const W=o.attributes,B=T.attributes;let D=0;const k=R.getAttributes();for(const F in k)if(k[F].location>=0){const V=W[F];let H=B[F];if(H===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;D++}return o.attributesNum!==D||o.index!==N}function g(M,T,R,N){const W={},B=T.attributes;let D=0;const k=R.getAttributes();for(const F in k)if(k[F].location>=0){let V=B[F];V===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const H={};H.attribute=V,V&&V.data&&(H.data=V.data),W[F]=H,D++}o.attributes=W,o.attributesNum=D,o.index=N}function v(){const M=o.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function m(M){f(M,0)}function f(M,T){const R=o.newAttributes,N=o.enabledAttributes,W=o.attributeDivisors;R[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),W[M]!==T&&(i.vertexAttribDivisor(M,T),W[M]=T)}function w(){const M=o.newAttributes,T=o.enabledAttributes;for(let R=0,N=T.length;R<N;R++)T[R]!==M[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function x(M,T,R,N,W,B,D){D===!0?i.vertexAttribIPointer(M,T,R,W,B):i.vertexAttribPointer(M,T,R,N,W,B)}function _(M,T,R,N){v();const W=N.attributes,B=R.getAttributes(),D=T.defaultAttributeValues;for(const k in B){const F=B[k];if(F.location>=0){let L=W[k];if(L===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(L=M.instanceColor)),L!==void 0){const V=L.normalized,H=L.itemSize,st=t.get(L);if(st===void 0)continue;const wt=st.buffer,$=st.type,rt=st.bytesPerElement,Et=$===i.INT||$===i.UNSIGNED_INT||L.gpuType===ol;if(L.isInterleavedBufferAttribute){const Y=L.data,ot=Y.stride,ft=L.offset;if(Y.isInstancedInterleavedBuffer){for(let mt=0;mt<F.locationSize;mt++)f(F.location+mt,Y.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let mt=0;mt<F.locationSize;mt++)x(F.location+mt,H/F.locationSize,$,V,ot*rt,(ft+H/F.locationSize*mt)*rt,Et)}else{if(L.isInstancedBufferAttribute){for(let Y=0;Y<F.locationSize;Y++)f(F.location+Y,L.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Y=0;Y<F.locationSize;Y++)m(F.location+Y);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let Y=0;Y<F.locationSize;Y++)x(F.location+Y,H/F.locationSize,$,V,H*rt,H/F.locationSize*Y*rt,Et)}}else if(D!==void 0){const V=D[k];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(F.location,V);break;case 3:i.vertexAttrib3fv(F.location,V);break;case 4:i.vertexAttrib4fv(F.location,V);break;default:i.vertexAttrib1fv(F.location,V)}}}}w()}function z(){I();for(const M in n){const T=n[M];for(const R in T){const N=T[R];for(const W in N)h(N[W].object),delete N[W];delete T[R]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const R in T){const N=T[R];for(const W in N)h(N[W].object),delete N[W];delete T[R]}delete n[M.id]}function C(M){for(const T in n){const R=n[T];if(R[M.id]===void 0)continue;const N=R[M.id];for(const W in N)h(N[W].object),delete N[W];delete R[M.id]}}function I(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:z,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Rm(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Im(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:z,maxSamples:E}}function Lm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Fi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const w=o?0:n,x=w*4;let _=f.clippingState||null;c.value=_,_=h(g,d,x,p);for(let z=0;z!==x;++z)_[z]=e[z];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const f=p+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,_=p;x!==v;++x,_+=4)r.copy(u[x]).applyMatrix4(w,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Dm(i){let t=new WeakMap;function e(r,a){return a===gc?r.mapping=so:a===vc&&(r.mapping=oo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===gc||a===vc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Wf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class pl extends qu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zs=4,uh=[.125,.215,.35,.446,.526,.582],os=20,ka=new pl,dh=new Ct;let Ga=null,Ha=0,Va=0,Wa=!1;const is=(1+Math.sqrt(5))/2,Gs=1/is,fh=[new b(-is,Gs,0),new b(is,Gs,0),new b(-Gs,0,is),new b(Gs,0,is),new b(0,is,-Gs),new b(0,is,Gs),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Ha,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===so||t.mapping===oo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:yi,format:Vn,colorSpace:fo,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(o)),this._blurMaterial=zm(o,t,e)}return s}_compileMaterial(t){const e=new A(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,s){const a=new In(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=Bi,h.autoClear=!1;const p=new Ee({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new A(new Rt,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(dh),v=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const x=this._cubeSize;Tr(s,w*x,f>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===so||t.mapping===oo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new A(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=fh[(s-o-1)%fh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new A(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*os-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):os;m>os&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);const f=[];let w=0;for(let C=0;C<os;++C){const I=C/v,y=Math.exp(-I*I/2);f.push(y),C===0?w+=y:C<m&&(w+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[s],z=3*_*(s>x-Zs?s-x+Zs:0),E=4*(this._cubeSize-_);Tr(e,z,E,3*_,2*_),c.setRenderTarget(e),c.render(u,ka)}}function Um(i){const t=[],e=[],n=[];let s=i;const o=i-Zs+1+uh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Zs?c=uh[r-i+Zs-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,I=E>2?0:-1,y=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];w.set(y,v*g*E),x.set(d,m*g*E);const M=[E,E,E,E,E,E];_.set(M,f*g*E)}const z=new we;z.setAttribute("position",new Ve(w,v)),z.setAttribute("uv",new Ve(x,m)),z.setAttribute("faceIndex",new Ve(_,f)),t.push(z),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){const n=new Qn(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zm(i,t,e){const n=new Float32Array(os),s=new b(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function mh(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function gh(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function Nm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===gc||c===vc,h=c===so||c===oo;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new qc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new qc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Fm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const w=p.array;v=p.version;for(let x=0,_=w.length;x<_;x+=3){const z=w[x+0],E=w[x+1],C=w[x+2];d.push(z,E,E,C,C,z)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,_=w.length/3-1;x<_;x+=3){const z=x+0,E=x+1,C=x+2;d.push(z,E,E,C,C,z)}}else return;const m=new(ku(d)?Xu:Wu)(d,1);m.version=v;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bm(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,p){i.drawElements(n,p,o,d*r),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,o,d*r,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function km(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t,e){const n=new WeakMap,s=new Ie;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let z=a.attributes.position.count*_,E=1;z>t.maxTextureSize&&(E=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);const C=new Float32Array(z*E*4*u),I=new Hu(C,z,E,u);I.type=Jn,I.needsUpdate=!0;const y=_*4;for(let T=0;T<u;T++){const R=f[T],N=w[T],W=x[T],B=z*E*4*T;for(let D=0;D<R.count;D++){const k=D*y;g===!0&&(s.fromBufferAttribute(R,D),C[B+k+0]=s.x,C[B+k+1]=s.y,C[B+k+2]=s.z,C[B+k+3]=0),v===!0&&(s.fromBufferAttribute(N,D),C[B+k+4]=s.x,C[B+k+5]=s.y,C[B+k+6]=s.z,C[B+k+7]=0),m===!0&&(s.fromBufferAttribute(W,D),C[B+k+8]=s.x,C[B+k+9]=s.y,C[B+k+10]=s.z,C[B+k+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ct(z,E)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function Hm(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Ku extends dn{constructor(t,e,n,s,o,r,a,c,l,h=Js){if(h!==Js&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=ps),n===void 0&&h===ao&&(n=ro),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $u=new dn,vh=new Ku(1,1),Ju=new Hu,Qu=new Pf,td=new Zu,xh=[],_h=[],Mh=new Float32Array(16),wh=new Float32Array(9),yh=new Float32Array(4);function po(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=xh[s];if(o===void 0&&(o=new Float32Array(s),xh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Qe(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Qe(e,n)}}function jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),Qe(e,n)}}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=Bu,o=vh):o=$u,e.setTexture2D(t||o,s)}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qu,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||td,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function cg(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return Ym;case 35674:return qm;case 35675:return Zm;case 35676:return jm;case 5124:case 35670:return Km;case 35667:case 35671:return $m;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){const e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){const e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){const e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){const e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){const e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){const e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gg(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function _g(i,t){i.uniform4iv(this.addr,t)}function Mg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){const n=this.cache,s=t.length,o=la(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||$u,o[r])}function Eg(i,t,e){const n=this.cache,s=t.length,o=la(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Qu,o[r])}function Tg(i,t,e){const n=this.cache,s=t.length,o=la(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||td,o[r])}function Ag(i,t,e){const n=this.cache,s=t.length,o=la(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ju,o[r])}function Cg(i){switch(i){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return Mg;case 36294:return wg;case 36295:return yg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}}class Ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const o=Xa.exec(n),r=Xa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Sh(e,l===void 0?new Pg(a,i,t):new Rg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ig(a),Sh(e,u)),e=u}}}class qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Lg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dg=37297;let Ug=0;function zg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Eh=new de;function Ng(i){ve._getMatrix(Eh,ve.workingColorSpace,i);const t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+zg(i.getShaderSource(t),r)}else return s}function Fg(i,t){const e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Og(i,t){let e;switch(t){case Su:e="Linear";break;case bu:e="Reinhard";break;case Eu:e="Cineon";break;case sl:e="ACESFilmic";break;case Tu:e="AgX";break;case Au:e="Neutral";break;case af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new b;function Bg(){ve.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Oo(i){return i!==""}function Ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Vg,Xg)}const Wg=new Map;function Xg(i,t){let e=fe[t];if(e===void 0){const n=Wg.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(i){return i.replace(Yg,qg)}function qg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case so:case oo:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oo:t="ENVMAP_MODE_REFRACTION";break}return t}function $g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yu:t="ENVMAP_BLENDING_MULTIPLY";break;case of:t="ENVMAP_BLENDING_MIX";break;case rf:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Zg(e),l=jg(e),h=Kg(e),u=$g(e),d=Jg(e),p=kg(e),g=Gg(o),v=s.createProgram();let m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),f.length>0&&(f+=`
`)):(m=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),f=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),r=Zc(r),r=Ah(r,e),r=Ch(r,e),a=Zc(a),a=Ah(a,e),a=Ch(a,e),r=Ph(r),a=Ph(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=w+m+r,_=w+f+a,z=bh(s,s.VERTEX_SHADER,x),E=bh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,z),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(T){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(z).trim(),W=s.getShaderInfoLog(E).trim();let B=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,z,E);else{const k=Th(s,z,"vertex"),F=Th(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+k+`
`+F)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(N===""||W==="")&&(D=!1);D&&(T.diagnostics={runnable:B,programLog:R,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(z),s.deleteShader(E),I=new qr(s,v),y=Hg(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Dg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=E,this}let tv=0;class ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new nv(t),e.set(t,n)),n}}class nv{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}}function iv(i,t,e,n,s,o,r){const a=new dl,c=new ev,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,T,R,N){const W=R.fog,B=N.geometry,D=y.isMeshStandardMaterial?R.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),F=k&&k.mapping===aa?k.image.height:null,L=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,H=V!==void 0?V.length:0;let st=0;B.morphAttributes.position!==void 0&&(st=1),B.morphAttributes.normal!==void 0&&(st=2),B.morphAttributes.color!==void 0&&(st=3);let wt,$,rt,Et;if(L){const pe=ii[L];wt=pe.vertexShader,$=pe.fragmentShader}else wt=y.vertexShader,$=y.fragmentShader,c.update(y),rt=c.getVertexShaderID(y),Et=c.getFragmentShaderID(y);const Y=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),ft=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,yt=!!y.map,tt=!!y.matcap,gt=!!k,S=!!y.aoMap,Z=!!y.lightMap,G=!!y.bumpMap,X=!!y.normalMap,K=!!y.displacementMap,Tt=!!y.emissiveMap,St=!!y.metalnessMap,O=!!y.roughnessMap,P=y.anisotropy>0,J=y.clearcoat>0,at=y.dispersion>0,dt=y.iridescence>0,vt=y.sheen>0,Wt=y.transmission>0,Ot=P&&!!y.anisotropyMap,Vt=J&&!!y.clearcoatMap,ue=J&&!!y.clearcoatNormalMap,It=J&&!!y.clearcoatRoughnessMap,xt=dt&&!!y.iridescenceMap,bt=dt&&!!y.iridescenceThicknessMap,Lt=vt&&!!y.sheenColorMap,Pt=vt&&!!y.sheenRoughnessMap,Ht=!!y.specularMap,kt=!!y.specularColorMap,se=!!y.specularIntensityMap,j=Wt&&!!y.transmissionMap,Dt=Wt&&!!y.thicknessMap,ht=!!y.gradientMap,_t=!!y.alphaMap,zt=y.alphaTest>0,Ft=!!y.alphaHash,Yt=!!y.extensions;let xe=Bi;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ue={shaderID:L,shaderType:y.type,shaderName:y.name,vertexShader:wt,fragmentShader:$,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:ft,instancingColor:ft&&N.instanceColor!==null,instancingMorph:ft&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fo,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:tt,envMap:gt,envMapMode:gt&&k.mapping,envMapCubeUVHeight:F,aoMap:S,lightMap:Z,bumpMap:G,normalMap:X,displacementMap:d&&K,emissiveMap:Tt,normalMapObjectSpace:X&&y.normalMapType===uf,normalMapTangentSpace:X&&y.normalMapType===Ou,metalnessMap:St,roughnessMap:O,anisotropy:P,anisotropyMap:Ot,clearcoat:J,clearcoatMap:Vt,clearcoatNormalMap:ue,clearcoatRoughnessMap:It,dispersion:at,iridescence:dt,iridescenceMap:xt,iridescenceThicknessMap:bt,sheen:vt,sheenColorMap:Lt,sheenRoughnessMap:Pt,specularMap:Ht,specularColorMap:kt,specularIntensityMap:se,transmission:Wt,transmissionMap:j,thicknessMap:Dt,gradientMap:ht,opaque:y.transparent===!1&&y.blending===$s&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:zt,alphaHash:Ft,combine:y.combine,mapUv:yt&&v(y.map.channel),aoMapUv:S&&v(y.aoMap.channel),lightMapUv:Z&&v(y.lightMap.channel),bumpMapUv:G&&v(y.bumpMap.channel),normalMapUv:X&&v(y.normalMap.channel),displacementMapUv:K&&v(y.displacementMap.channel),emissiveMapUv:Tt&&v(y.emissiveMap.channel),metalnessMapUv:St&&v(y.metalnessMap.channel),roughnessMapUv:O&&v(y.roughnessMap.channel),anisotropyMapUv:Ot&&v(y.anisotropyMap.channel),clearcoatMapUv:Vt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(y.sheenRoughnessMap.channel),specularMapUv:Ht&&v(y.specularMap.channel),specularColorMapUv:kt&&v(y.specularColorMap.channel),specularIntensityMapUv:se&&v(y.specularIntensityMap.channel),transmissionMapUv:j&&v(y.transmissionMap.channel),thicknessMapUv:Dt&&v(y.thicknessMap.channel),alphaMapUv:_t&&v(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(X||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(yt||_t),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ot,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:Tt&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Me,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function f(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(w(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const M=g[y.type];let T;if(M){const R=ii[M];T=qo.clone(R.uniforms)}else T=y.uniforms;return T}function z(y,M){let T;for(let R=0,N=h.length;R<N;R++){const W=h[R];if(W.cacheKey===M){T=W,++T.usedTimes;break}}return T===void 0&&(T=new Qg(i,M,y,o),h.push(T)),T}function E(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:z,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function sv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){const f=r(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,v,m){const f=r(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(d||Ih),s.length>1&&s.sort(d||Ih)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function rv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Lh,i.set(n,[r])):s>=o.length?(r=new Lh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new Ct};break;case"SpotLight":e={position:new b,direction:new b,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new b,halfWidth:new b,halfHeight:new b};break}return i[t.id]=e,e}}}function cv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lv=0;function hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function uv(i){const t=new av,e=cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);const s=new b,o=new ye,r=new ye;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,x=0,_=0,z=0,E=0,C=0;l.sort(hv);for(let y=0,M=l.length;y<M;y++){const T=l[y],R=T.color,N=T.intensity,W=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],N);C++}else if(T.isDirectionalLight){const D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const k=T.shadow,F=e.get(T);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=T.shadow.matrix,w++}n.directional[p]=D,p++}else if(T.isSpotLight){const D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(R).multiplyScalar(N),D.distance=W,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[v]=D;const k=T.shadow;if(T.map&&(n.spotLightMap[z]=T.map,z++,k.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[v]=k.matrix,T.castShadow){const F=e.get(T);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=B,_++}v++}else if(T.isRectAreaLight){const D=t.get(T);D.color.copy(R).multiplyScalar(N),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=D,m++}else if(T.isPointLight){const D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){const k=T.shadow,F=e.get(T);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=D,g++}else if(T.isHemisphereLight){const D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(N),D.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[f]=D,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==w||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==z||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+z-E,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=w,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=z,I.numLightProbes=C,n.version=lv++)}function c(l,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){const x=l[f];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Dh(i){const t=new uv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function dv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Dh(i),t.set(s,[a])):o>=r.length?(a=new Dh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class fv extends Zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pv extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`;function vv(i,t,e){let n=new fl;const s=new ct,o=new ct,r=new Ie,a=new fv({depthPacking:hf}),c=new pv,l={},h=e.maxTextureSize,u={[Hi]:_n,[_n]:Hi,[Me]:Me},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new A(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let f=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(wi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const N=f!==xi&&this.type===xi,W=f===xi&&this.type!==xi;for(let B=0,D=E.length;B<D;B++){const k=E[B],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const L=F.getFrameExtents();if(s.multiply(L),o.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/L.x),s.x=o.x*L.x,F.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/L.y),s.y=o.y*L.y,F.mapSize.y=o.y)),F.map===null||N===!0||W===!0){const H=this.type!==xi?{minFilter:Un,magFilter:Un}:{};F.map!==null&&F.map.dispose(),F.map=new Qn(s.x,s.y,H),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const V=F.getViewportCount();for(let H=0;H<V;H++){const st=F.getViewport(H);r.set(o.x*st.x,o.y*st.y,o.x*st.z,o.y*st.w),R.viewport(r),F.updateMatrices(k,H),n=F.getFrustum(),_(C,I,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===xi&&w(F,I),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,T)};function w(E,C){const I=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,I,p,v,null)}function x(E,C,I,y){let M=null;const T=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const R=M.uuid,N=C.uuid;let W=l[R];W===void 0&&(W={},l[R]=W);let B=W[N];B===void 0&&(B=M.clone(),W[N]=B,C.addEventListener("dispose",z)),M=B}if(M.visible=C.visible,M.wireframe=C.wireframe,y===xi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=i.properties.get(M);R.light=I}return M}function _(E,C,I,y,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===xi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const N=t.update(E),W=E.material;if(Array.isArray(W)){const B=N.groups;for(let D=0,k=B.length;D<k;D++){const F=B[D],L=W[F.materialIndex];if(L&&L.visible){const V=x(E,L,y,M);E.onBeforeShadow(i,E,C,I,N,V,F),i.renderBufferDirect(I,null,N,V,E,F),E.onAfterShadow(i,E,C,I,N,V,F)}}}else if(W.visible){const B=x(E,W,y,M);E.onBeforeShadow(i,E,C,I,N,B,null),i.renderBufferDirect(I,null,N,B,E,null),E.onAfterShadow(i,E,C,I,N,B,null)}}const R=E.children;for(let N=0,W=R.length;N<W;N++)_(R[N],C,I,y,M)}function z(E){E.target.removeEventListener("dispose",z);for(const I in l){const y=l[I],M=E.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const xv={[lc]:hc,[uc]:pc,[dc]:mc,[io]:fc,[hc]:lc,[pc]:uc,[mc]:dc,[fc]:io};function _v(i,t){function e(){let j=!1;const Dt=new Ie;let ht=null;const _t=new Ie(0,0,0,0);return{setMask:function(zt){ht!==zt&&!j&&(i.colorMask(zt,zt,zt,zt),ht=zt)},setLocked:function(zt){j=zt},setClear:function(zt,Ft,Yt,xe,Ue){Ue===!0&&(zt*=xe,Ft*=xe,Yt*=xe),Dt.set(zt,Ft,Yt,xe),_t.equals(Dt)===!1&&(i.clearColor(zt,Ft,Yt,xe),_t.copy(Dt))},reset:function(){j=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let j=!1,Dt=!1,ht=null,_t=null,zt=null;return{setReversed:function(Ft){if(Dt!==Ft){const Yt=t.get("EXT_clip_control");Dt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const xe=zt;zt=null,this.setClear(xe)}Dt=Ft},getReversed:function(){return Dt},setTest:function(Ft){Ft?Y(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ft){ht!==Ft&&!j&&(i.depthMask(Ft),ht=Ft)},setFunc:function(Ft){if(Dt&&(Ft=xv[Ft]),_t!==Ft){switch(Ft){case lc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ft}},setLocked:function(Ft){j=Ft},setClear:function(Ft){zt!==Ft&&(Dt&&(Ft=1-Ft),i.clearDepth(Ft),zt=Ft)},reset:function(){j=!1,ht=null,_t=null,zt=null,Dt=!1}}}function s(){let j=!1,Dt=null,ht=null,_t=null,zt=null,Ft=null,Yt=null,xe=null,Ue=null;return{setTest:function(pe){j||(pe?Y(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(pe){Dt!==pe&&!j&&(i.stencilMask(pe),Dt=pe)},setFunc:function(pe,tn,An){(ht!==pe||_t!==tn||zt!==An)&&(i.stencilFunc(pe,tn,An),ht=pe,_t=tn,zt=An)},setOp:function(pe,tn,An){(Ft!==pe||Yt!==tn||xe!==An)&&(i.stencilOp(pe,tn,An),Ft=pe,Yt=tn,xe=An)},setLocked:function(pe){j=pe},setClear:function(pe){Ue!==pe&&(i.clearStencil(pe),Ue=pe)},reset:function(){j=!1,Dt=null,ht=null,_t=null,zt=null,Ft=null,Yt=null,xe=null,Ue=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,x=null,_=null,z=null,E=null,C=new Ct(0,0,0),I=0,y=!1,M=null,T=null,R=null,N=null,W=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,k=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=k>=2);let L=null,V={};const H=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),wt=new Ie().fromArray(H),$=new Ie().fromArray(st);function rt(j,Dt,ht,_t){const zt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(j,Ft),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ht;Yt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Dt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ft}const Et={};Et[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),r.setFunc(io),G(!1),X(kl),Y(i.CULL_FACE),S(wi);function Y(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function ot(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function ft(j,Dt){return u[j]!==Dt?(i.bindFramebuffer(j,Dt),u[j]=Dt,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Dt),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function mt(j,Dt){let ht=p,_t=!1;if(j){ht=d.get(Dt),ht===void 0&&(ht=[],d.set(Dt,ht));const zt=j.textures;if(ht.length!==zt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,Yt=zt.length;Ft<Yt;Ft++)ht[Ft]=i.COLOR_ATTACHMENT0+Ft;ht.length=zt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function yt(j){return g!==j?(i.useProgram(j),g=j,!0):!1}const tt={[ss]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};tt[Vd]=i.MIN,tt[Wd]=i.MAX;const gt={[Xd]:i.ZERO,[Yd]:i.ONE,[qd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function S(j,Dt,ht,_t,zt,Ft,Yt,xe,Ue,pe){if(j===wi){v===!0&&(ot(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),j!==kd){if(j!==m||pe!==y){if((f!==ss||_!==ss)&&(i.blendEquation(i.FUNC_ADD),f=ss,_=ss),pe)switch(j){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}w=null,x=null,z=null,E=null,C.set(0,0,0),I=0,m=j,y=pe}return}zt=zt||Dt,Ft=Ft||ht,Yt=Yt||_t,(Dt!==f||zt!==_)&&(i.blendEquationSeparate(tt[Dt],tt[zt]),f=Dt,_=zt),(ht!==w||_t!==x||Ft!==z||Yt!==E)&&(i.blendFuncSeparate(gt[ht],gt[_t],gt[Ft],gt[Yt]),w=ht,x=_t,z=Ft,E=Yt),(xe.equals(C)===!1||Ue!==I)&&(i.blendColor(xe.r,xe.g,xe.b,Ue),C.copy(xe),I=Ue),m=j,y=!1}function Z(j,Dt){j.side===Me?ot(i.CULL_FACE):Y(i.CULL_FACE);let ht=j.side===_n;Dt&&(ht=!ht),G(ht),j.blending===$s&&j.transparent===!1?S(wi):S(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),o.setMask(j.colorWrite);const _t=j.stencilWrite;a.setTest(_t),_t&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Tt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(j){M!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),M=j)}function X(j){j!==Od?(Y(i.CULL_FACE),j!==T&&(j===kl?i.cullFace(i.BACK):j===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),T=j}function K(j){j!==R&&(D&&i.lineWidth(j),R=j)}function Tt(j,Dt,ht){j?(Y(i.POLYGON_OFFSET_FILL),(N!==Dt||W!==ht)&&(i.polygonOffset(Dt,ht),N=Dt,W=ht)):ot(i.POLYGON_OFFSET_FILL)}function St(j){j?Y(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function O(j){j===void 0&&(j=i.TEXTURE0+B-1),L!==j&&(i.activeTexture(j),L=j)}function P(j,Dt,ht){ht===void 0&&(L===null?ht=i.TEXTURE0+B-1:ht=L);let _t=V[ht];_t===void 0&&(_t={type:void 0,texture:void 0},V[ht]=_t),(_t.type!==j||_t.texture!==Dt)&&(L!==ht&&(i.activeTexture(ht),L=ht),i.bindTexture(j,Dt||Et[j]),_t.type=j,_t.texture=Dt)}function J(){const j=V[L];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function vt(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Lt(j){wt.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),wt.copy(j))}function Pt(j){$.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),$.copy(j))}function Ht(j,Dt){let ht=l.get(Dt);ht===void 0&&(ht=new WeakMap,l.set(Dt,ht));let _t=ht.get(j);_t===void 0&&(_t=i.getUniformBlockIndex(Dt,j.name),ht.set(j,_t))}function kt(j,Dt){const _t=l.get(Dt).get(j);c.get(Dt)!==_t&&(i.uniformBlockBinding(Dt,_t,j.__bindingPointIndex),c.set(Dt,_t))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,V={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,x=null,_=null,z=null,E=null,C=new Ct(0,0,0),I=0,y=!1,M=null,T=null,R=null,N=null,W=null,wt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Y,disable:ot,bindFramebuffer:ft,drawBuffers:mt,useProgram:yt,setBlending:S,setMaterial:Z,setFlipSided:G,setCullFace:X,setLineWidth:K,setPolygonOffset:Tt,setScissorTest:St,activeTexture:O,bindTexture:P,unbindTexture:J,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:xt,texImage3D:bt,updateUBOMapping:Ht,uniformBlockBinding:kt,texStorage2D:ue,texStorage3D:It,texSubImage2D:vt,texSubImage3D:Wt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Vt,scissor:Lt,viewport:Pt,reset:se}}function Uh(i,t,e,n){const s=Mv(n);switch(e){case Lu:return i*t;case Uu:return i*t;case zu:return i*t*2;case cl:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case Du:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case yc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xr:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mv(i){switch(i){case Ei:case Pu:return{byteLength:1,components:1};case Yo:case Ru:case yi:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case ps:case ol:case Jn:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,P){return p?new OffscreenCanvas(O,P):Kr("canvas")}function v(O,P,J){let at=1;const dt=St(O);if((dt.width>J||dt.height>J)&&(at=J/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const vt=Math.floor(at*dt.width),Wt=Math.floor(at*dt.height);u===void 0&&(u=g(vt,Wt));const Ot=P?g(vt,Wt):u;return Ot.width=vt,Ot.height=Wt,Ot.getContext("2d").drawImage(O,0,0,vt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+vt+"x"+Wt+")."),Ot}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(O,P,J,at,dt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let vt=P;if(P===i.RED&&(J===i.FLOAT&&(vt=i.R32F),J===i.HALF_FLOAT&&(vt=i.R16F),J===i.UNSIGNED_BYTE&&(vt=i.R8)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.R8UI),J===i.UNSIGNED_SHORT&&(vt=i.R16UI),J===i.UNSIGNED_INT&&(vt=i.R32UI),J===i.BYTE&&(vt=i.R8I),J===i.SHORT&&(vt=i.R16I),J===i.INT&&(vt=i.R32I)),P===i.RG&&(J===i.FLOAT&&(vt=i.RG32F),J===i.HALF_FLOAT&&(vt=i.RG16F),J===i.UNSIGNED_BYTE&&(vt=i.RG8)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RG8UI),J===i.UNSIGNED_SHORT&&(vt=i.RG16UI),J===i.UNSIGNED_INT&&(vt=i.RG32UI),J===i.BYTE&&(vt=i.RG8I),J===i.SHORT&&(vt=i.RG16I),J===i.INT&&(vt=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),J===i.UNSIGNED_INT&&(vt=i.RGB32UI),J===i.BYTE&&(vt=i.RGB8I),J===i.SHORT&&(vt=i.RGB16I),J===i.INT&&(vt=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),J===i.UNSIGNED_INT&&(vt=i.RGBA32UI),J===i.BYTE&&(vt=i.RGBA8I),J===i.SHORT&&(vt=i.RGBA16I),J===i.INT&&(vt=i.RGBA32I)),P===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),P===i.RGBA){const Wt=dt?ca:ve.getTransfer(at);J===i.FLOAT&&(vt=i.RGBA32F),J===i.HALF_FLOAT&&(vt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(vt=Wt===Te?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function _(O,P){let J;return O?P===null||P===ps||P===ro?J=i.DEPTH24_STENCIL8:P===Jn?J=i.DEPTH32F_STENCIL8:P===Yo&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ps||P===ro?J=i.DEPTH_COMPONENT24:P===Jn?J=i.DEPTH_COMPONENT32F:P===Yo&&(J=i.DEPTH_COMPONENT16),J}function z(O,P){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Un&&O.minFilter!==Hn?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function E(O){const P=O.target;P.removeEventListener("dispose",E),I(P),P.isVideoTexture&&h.delete(P)}function C(O){const P=O.target;P.removeEventListener("dispose",C),M(P)}function I(O){const P=n.get(O);if(P.__webglInit===void 0)return;const J=O.source,at=d.get(J);if(at){const dt=at[P.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&y(O),Object.keys(at).length===0&&d.delete(J)}n.remove(O)}function y(O){const P=n.get(O);i.deleteTexture(P.__webglTexture);const J=O.source,at=d.get(J);delete at[P.__cacheKey],r.memory.textures--}function M(O){const P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let dt=0;dt<P.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(P.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)i.deleteFramebuffer(P.__webglFramebuffer[at]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=O.textures;for(let at=0,dt=J.length;at<dt;at++){const vt=n.get(J[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(J[at])}n.remove(O)}let T=0;function R(){T=0}function N(){const O=T;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),T+=1,O}function W(O){const P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function B(O,P){const J=n.get(O);if(O.isVideoTexture&&K(O),O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){const at=O.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(J,O,P);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function D(O,P){const J=n.get(O);if(O.version>0&&J.__version!==O.version){$(J,O,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function k(O,P){const J=n.get(O);if(O.version>0&&J.__version!==O.version){$(J,O,P);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function F(O,P){const J=n.get(O);if(O.version>0&&J.__version!==O.version){rt(J,O,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}const L={[fs]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},V={[Un]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},H={[df]:i.NEVER,[xf]:i.ALWAYS,[ff]:i.LESS,[Bu]:i.LEQUAL,[pf]:i.EQUAL,[vf]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function st(O,P){if(P.type===Jn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Hn||P.magFilter===xa||P.magFilter===ar||P.magFilter===rs||P.minFilter===Hn||P.minFilter===xa||P.minFilter===ar||P.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,L[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,L[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,L[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,V[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,V[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,H[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Un||P.minFilter!==ar&&P.minFilter!==rs||P.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function wt(O,P){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",E));const at=P.source;let dt=d.get(at);dt===void 0&&(dt={},d.set(at,dt));const vt=W(P);if(vt!==O.__cacheKey){dt[vt]===void 0&&(dt[vt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),dt[vt].usedTimes++;const Wt=dt[O.__cacheKey];Wt!==void 0&&(dt[O.__cacheKey].usedTimes--,Wt.usedTimes===0&&y(P)),O.__cacheKey=vt,O.__webglTexture=dt[vt].texture}return J}function $(O,P,J){let at=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=i.TEXTURE_3D);const dt=wt(O,P),vt=P.source;e.bindTexture(at,O.__webglTexture,i.TEXTURE0+J);const Wt=n.get(vt);if(vt.version!==Wt.__version||dt===!0){e.activeTexture(i.TEXTURE0+J);const Ot=ve.getPrimaries(ve.workingColorSpace),Vt=P.colorSpace===si?null:ve.getPrimaries(P.colorSpace),ue=P.colorSpace===si||Ot===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let It=v(P.image,!1,s.maxTextureSize);It=Tt(P,It);const xt=o.convert(P.format,P.colorSpace),bt=o.convert(P.type);let Lt=x(P.internalFormat,xt,bt,P.colorSpace,P.isVideoTexture);st(at,P);let Pt;const Ht=P.mipmaps,kt=P.isVideoTexture!==!0,se=Wt.__version===void 0||dt===!0,j=vt.dataReady,Dt=z(P,It);if(P.isDepthTexture)Lt=_(P.format===ao,P.type),se&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Lt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,xt,bt,null));else if(P.isDataTexture)if(Ht.length>0){kt&&se&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,Ht[0].width,Ht[0].height);for(let ht=0,_t=Ht.length;ht<_t;ht++)Pt=Ht[ht],kt?j&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Pt.width,Pt.height,xt,bt,Pt.data):e.texImage2D(i.TEXTURE_2D,ht,Lt,Pt.width,Pt.height,0,xt,bt,Pt.data);P.generateMipmaps=!1}else kt?(se&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,It.width,It.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,xt,bt,It.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,xt,bt,It.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){kt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Lt,Ht[0].width,Ht[0].height,It.depth);for(let ht=0,_t=Ht.length;ht<_t;ht++)if(Pt=Ht[ht],P.format!==Vn)if(xt!==null)if(kt){if(j)if(P.layerUpdates.size>0){const zt=Uh(Pt.width,Pt.height,P.format,P.type);for(const Ft of P.layerUpdates){const Yt=Pt.data.subarray(Ft*zt/Pt.data.BYTES_PER_ELEMENT,(Ft+1)*zt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ft,Pt.width,Pt.height,1,xt,Yt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Pt.width,Pt.height,It.depth,xt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Lt,Pt.width,Pt.height,It.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Pt.width,Pt.height,It.depth,xt,bt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Lt,Pt.width,Pt.height,It.depth,0,xt,bt,Pt.data)}else{kt&&se&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,Ht[0].width,Ht[0].height);for(let ht=0,_t=Ht.length;ht<_t;ht++)Pt=Ht[ht],P.format!==Vn?xt!==null?kt?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Pt.width,Pt.height,xt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Lt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?j&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Pt.width,Pt.height,xt,bt,Pt.data):e.texImage2D(i.TEXTURE_2D,ht,Lt,Pt.width,Pt.height,0,xt,bt,Pt.data)}else if(P.isDataArrayTexture)if(kt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Lt,It.width,It.height,It.depth),j)if(P.layerUpdates.size>0){const ht=Uh(It.width,It.height,P.format,P.type);for(const _t of P.layerUpdates){const zt=It.data.subarray(_t*ht/It.data.BYTES_PER_ELEMENT,(_t+1)*ht/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,It.width,It.height,1,xt,bt,zt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,xt,bt,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,It.width,It.height,It.depth,0,xt,bt,It.data);else if(P.isData3DTexture)kt?(se&&e.texStorage3D(i.TEXTURE_3D,Dt,Lt,It.width,It.height,It.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,xt,bt,It.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,It.width,It.height,It.depth,0,xt,bt,It.data);else if(P.isFramebufferTexture){if(se)if(kt)e.texStorage2D(i.TEXTURE_2D,Dt,Lt,It.width,It.height);else{let ht=It.width,_t=It.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Lt,ht,_t,0,xt,bt,null),ht>>=1,_t>>=1}}else if(Ht.length>0){if(kt&&se){const ht=St(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Lt,ht.width,ht.height)}for(let ht=0,_t=Ht.length;ht<_t;ht++)Pt=Ht[ht],kt?j&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,bt,Pt):e.texImage2D(i.TEXTURE_2D,ht,Lt,xt,bt,Pt);P.generateMipmaps=!1}else if(kt){if(se){const ht=St(It);e.texStorage2D(i.TEXTURE_2D,Dt,Lt,ht.width,ht.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,bt,It)}else e.texImage2D(i.TEXTURE_2D,0,Lt,xt,bt,It);m(P)&&f(at),Wt.__version=vt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function rt(O,P,J){if(P.image.length!==6)return;const at=wt(O,P),dt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+J);const vt=n.get(dt);if(dt.version!==vt.__version||at===!0){e.activeTexture(i.TEXTURE0+J);const Wt=ve.getPrimaries(ve.workingColorSpace),Ot=P.colorSpace===si?null:ve.getPrimaries(P.colorSpace),Vt=P.colorSpace===si||Wt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const ue=P.isCompressedTexture||P.image[0].isCompressedTexture,It=P.image[0]&&P.image[0].isDataTexture,xt=[];for(let _t=0;_t<6;_t++)!ue&&!It?xt[_t]=v(P.image[_t],!0,s.maxCubemapSize):xt[_t]=It?P.image[_t].image:P.image[_t],xt[_t]=Tt(P,xt[_t]);const bt=xt[0],Lt=o.convert(P.format,P.colorSpace),Pt=o.convert(P.type),Ht=x(P.internalFormat,Lt,Pt,P.colorSpace),kt=P.isVideoTexture!==!0,se=vt.__version===void 0||at===!0,j=dt.dataReady;let Dt=z(P,bt);st(i.TEXTURE_CUBE_MAP,P);let ht;if(ue){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ht,bt.width,bt.height);for(let _t=0;_t<6;_t++){ht=xt[_t].mipmaps;for(let zt=0;zt<ht.length;zt++){const Ft=ht[zt];P.format!==Vn?Lt!==null?kt?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Ft.width,Ft.height,Lt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Ht,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Ft.width,Ft.height,Lt,Pt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Ht,Ft.width,Ft.height,0,Lt,Pt,Ft.data)}}}else{if(ht=P.mipmaps,kt&&se){ht.length>0&&Dt++;const _t=St(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ht,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(It){kt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,xt[_t].width,xt[_t].height,Lt,Pt,xt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ht,xt[_t].width,xt[_t].height,0,Lt,Pt,xt[_t].data);for(let zt=0;zt<ht.length;zt++){const Yt=ht[zt].image[_t].image;kt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Yt.width,Yt.height,Lt,Pt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Ht,Yt.width,Yt.height,0,Lt,Pt,Yt.data)}}else{kt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Lt,Pt,xt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ht,Lt,Pt,xt[_t]);for(let zt=0;zt<ht.length;zt++){const Ft=ht[zt];kt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Lt,Pt,Ft.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Ht,Lt,Pt,Ft.image[_t])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),vt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function Et(O,P,J,at,dt,vt){const Wt=o.convert(J.format,J.colorSpace),Ot=o.convert(J.type),Vt=x(J.internalFormat,Wt,Ot,J.colorSpace),ue=n.get(P),It=n.get(J);if(It.__renderTarget=P,!ue.__hasExternalTextures){const xt=Math.max(1,P.width>>vt),bt=Math.max(1,P.height>>vt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,vt,Vt,xt,bt,P.depth,0,Wt,Ot,null):e.texImage2D(dt,vt,Vt,xt,bt,0,Wt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,It.__webglTexture,0,G(P)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,It.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(O,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){const at=P.depthTexture,dt=at&&at.isDepthTexture?at.type:null,vt=_(P.stencilBuffer,dt),Wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=G(P);X(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,vt,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,vt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,O)}else{const at=P.textures;for(let dt=0;dt<at.length;dt++){const vt=at[dt],Wt=o.convert(vt.format,vt.colorSpace),Ot=o.convert(vt.type),Vt=x(vt.internalFormat,Wt,Ot,vt.colorSpace),ue=G(P);J&&X(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Vt,P.width,P.height):X(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Vt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);const dt=at.__webglTexture,vt=G(P);if(P.depthTexture.format===Js)X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(P.depthTexture.format===ao)X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ft(O){const P=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){const at=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){const dt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),P.__depthDisposeCallback=dt}P.__boundDepthTexture=at}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ot(P.__webglFramebuffer,O)}else if(J){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=i.createRenderbuffer(),Y(P.__webglDepthbuffer[at],O,!1);else{const dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=P.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,vt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Y(P.__webglDepthbuffer,O,!1);else{const at=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(O,P,J){const at=n.get(O);P!==void 0&&Et(at.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ft(O)}function yt(O){const P=O.texture,J=n.get(O),at=n.get(P);O.addEventListener("dispose",C);const dt=O.textures,vt=O.isWebGLCubeRenderTarget===!0,Wt=dt.length>1;if(Wt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=P.version,r.memory.textures++),vt){J.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Ot]=[];for(let Vt=0;Vt<P.mipmaps.length;Vt++)J.__webglFramebuffer[Ot][Vt]=i.createFramebuffer()}else J.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ot=0;Ot<P.mipmaps.length;Ot++)J.__webglFramebuffer[Ot]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let Ot=0,Vt=dt.length;Ot<Vt;Ot++){const ue=n.get(dt[Ot]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&X(O)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ot=0;Ot<dt.length;Ot++){const Vt=dt[Ot];J.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ot]);const ue=o.convert(Vt.format,Vt.colorSpace),It=o.convert(Vt.type),xt=x(Vt.internalFormat,ue,It,Vt.colorSpace,O.isXRRenderTarget===!0),bt=G(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,xt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(J.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),st(i.TEXTURE_CUBE_MAP,P);for(let Ot=0;Ot<6;Ot++)if(P.mipmaps&&P.mipmaps.length>0)for(let Vt=0;Vt<P.mipmaps.length;Vt++)Et(J.__webglFramebuffer[Ot][Vt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Vt);else Et(J.__webglFramebuffer[Ot],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);m(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Ot=0,Vt=dt.length;Ot<Vt;Ot++){const ue=dt[Ot],It=n.get(ue);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),st(i.TEXTURE_2D,ue),Et(J.__webglFramebuffer,O,ue,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),m(ue)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ot=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,at.__webglTexture),st(Ot,P),P.mipmaps&&P.mipmaps.length>0)for(let Vt=0;Vt<P.mipmaps.length;Vt++)Et(J.__webglFramebuffer[Vt],O,P,i.COLOR_ATTACHMENT0,Ot,Vt);else Et(J.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,Ot,0);m(P)&&f(Ot),e.unbindTexture()}O.depthBuffer&&ft(O)}function tt(O){const P=O.textures;for(let J=0,at=P.length;J<at;J++){const dt=P[J];if(m(dt)){const vt=w(O),Wt=n.get(dt).__webglTexture;e.bindTexture(vt,Wt),f(vt),e.unbindTexture()}}}const gt=[],S=[];function Z(O){if(O.samples>0){if(X(O)===!1){const P=O.textures,J=O.width,at=O.height;let dt=i.COLOR_BUFFER_BIT;const vt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(O),Ot=P.length>1;if(Ot)for(let Vt=0;Vt<P.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Vt=0;Vt<P.length;Vt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Vt]);const ue=n.get(P[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,J,at,0,0,J,at,dt,i.NEAREST),c===!0&&(gt.length=0,S.length=0,gt.push(i.COLOR_ATTACHMENT0+Vt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(gt.push(vt),S.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Vt=0;Vt<P.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Vt]);const ue=n.get(P[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function G(O){return Math.min(s.maxSamples,O.samples)}function X(O){const P=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function K(O){const P=r.render.frame;h.get(O)!==P&&(h.set(O,P),O.update())}function Tt(O,P){const J=O.colorSpace,at=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==fo&&J!==si&&(ve.getTransfer(J)===Te?(at!==Vn||dt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function St(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=mt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=X}function yv(i,t){function e(n,s=si){let o;const r=ve.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.BYTE;if(n===Ru)return i.SHORT;if(n===Yo)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Vn)return i.RGBA;if(n===Uu)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Gr||n===Hr||n===Vr||n===Wr)if(r===Te)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Gr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Gr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Mc||n===wc||n===yc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===_c)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===Ec)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Sc||n===bc)return r===Te?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ec)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Cc||n===Pc||n===Rc||n===Ic||n===Lc||n===Dc||n===Uc||n===zc||n===Nc||n===Fc||n===Oc||n===Bc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Tc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===kc||n===Gc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Xr)return r===Te?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Hc||n===Vc||n===Wc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Xr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Sv extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xt extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bv={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new dn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qe({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cv extends Ms{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const v=new Av,m=e.getContextAttributes();let f=null,w=null;const x=[],_=[],z=new ct;let E=null;const C=new In;C.viewport=new Ie;const I=new In;I.viewport=new Ie;const y=[C,I],M=new Sv;let T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=x[$];return rt===void 0&&(rt=new Ya,x[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=x[$];return rt===void 0&&(rt=new Ya,x[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=x[$];return rt===void 0&&(rt=new Ya,x[$]=rt),rt.getHandSpace()};function N($){const rt=_.indexOf($.inputSource);if(rt===-1)return;const Et=x[rt];Et!==void 0&&(Et.update($.inputSource,$.frame,l||r),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",B);for(let $=0;$<x.length;$++){const rt=_[$];rt!==null&&(_[$]=null,x[$].disconnect(rt))}T=null,R=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",W),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Et=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?ao:Js,Et=m.stencil?ro:ps);const ot={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Qn(d.textureWidth,d.textureHeight,{format:Vn,type:Ei,depthTexture:new Ku(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B($){for(let rt=0;rt<$.removed.length;rt++){const Et=$.removed[rt],Y=_.indexOf(Et);Y>=0&&(_[Y]=null,x[Y].disconnect(Et))}for(let rt=0;rt<$.added.length;rt++){const Et=$.added[rt];let Y=_.indexOf(Et);if(Y===-1){for(let ft=0;ft<x.length;ft++)if(ft>=_.length){_.push(Et),Y=ft;break}else if(_[ft]===null){_[ft]=Et,Y=ft;break}if(Y===-1)break}const ot=x[Y];ot&&ot.connect(Et)}}const D=new b,k=new b;function F($,rt,Et){D.setFromMatrixPosition(rt.matrixWorld),k.setFromMatrixPosition(Et.matrixWorld);const Y=D.distanceTo(k),ot=rt.projectionMatrix.elements,ft=Et.projectionMatrix.elements,mt=ot[14]/(ot[10]-1),yt=ot[14]/(ot[10]+1),tt=(ot[9]+1)/ot[5],gt=(ot[9]-1)/ot[5],S=(ot[8]-1)/ot[0],Z=(ft[8]+1)/ft[0],G=mt*S,X=mt*Z,K=Y/(-S+Z),Tt=K*-S;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(K),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ot[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const St=mt+K,O=yt+K,P=G-Tt,J=X+(Y-Tt),at=tt*yt/O*St,dt=gt*yt/O*St;$.projectionMatrix.makePerspective(P,J,at,dt,St,O),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function L($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,Et=$.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=I.near=C.near=rt,M.far=I.far=C.far=Et,(T!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,R=M.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const Y=$.parent,ot=M.cameras;L(M,Y);for(let ft=0;ft<ot.length;ft++)L(ot[ft],Y);ot.length===2?F(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),V($,M,Y)};function V($,rt,Et){Et===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let H=null;function st($,rt){if(h=rt.getViewerPose(l||r),g=rt,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Y=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,Y=!0);for(let ft=0;ft<Et.length;ft++){const mt=Et[ft];let yt=null;if(p!==null)yt=p.getViewport(mt);else{const gt=u.getViewSubImage(d,mt);yt=gt.viewport,ft===0&&(t.setRenderTargetTextures(w,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(w))}let tt=y[ft];tt===void 0&&(tt=new In,tt.layers.enable(ft),tt.viewport=new Ie,y[ft]=tt),tt.matrix.fromArray(mt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(mt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(yt.x,yt.y,yt.width,yt.height),ft===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Y===!0&&M.cameras.push(tt)}const ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){const ft=u.getDepthInformation(Et[0]);ft&&ft.isValid&&ft.texture&&v.init(t,ft,s.renderState)}}for(let Et=0;Et<x.length;Et++){const Y=_[Et],ot=x[Et];Y!==null&&ot!==void 0&&ot.update(Y,rt,l||r)}H&&H($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const wt=new ju;wt.setAnimationLoop(st),this.setAnimationLoop=function($){H=$},this.dispose=function(){}}}const es=new hi,Pv=new ye;function Rv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Yu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,x,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),v(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===_n&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===_n&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=t.get(f),x=w.envMap,_=w.envMapRotation;x&&(m.envMap.value=x,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(es)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===_n&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,x){const _=x.program;n.uniformBlockBinding(w,_)}function l(w,x){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));const z=x.program;n.updateUBOMapping(w,z);const E=t.render.frame;o[w.id]!==E&&(d(w),o[w.id]=E)}function h(w){const x=u();w.__bindingPointIndex=x;const _=i.createBuffer(),z=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,z,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=s[w.id],_=w.uniforms,z=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,C=_.length;E<C;E++){const I=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,M=I.length;y<M;y++){const T=I[y];if(p(T,E,y,z)===!0){const R=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let W=0;for(let B=0;B<N.length;B++){const D=N[B],k=v(D);typeof D=="number"||typeof D=="boolean"?(T.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,R+W,T.__data)):D.isMatrix3?(T.__data[0]=D.elements[0],T.__data[1]=D.elements[1],T.__data[2]=D.elements[2],T.__data[3]=0,T.__data[4]=D.elements[3],T.__data[5]=D.elements[4],T.__data[6]=D.elements[5],T.__data[7]=0,T.__data[8]=D.elements[6],T.__data[9]=D.elements[7],T.__data[10]=D.elements[8],T.__data[11]=0):(D.toArray(T.__data,W),W+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,x,_,z){const E=w.value,C=x+"_"+_;if(z[C]===void 0)return typeof E=="number"||typeof E=="boolean"?z[C]=E:z[C]=E.clone(),!0;{const I=z[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return z[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(w){const x=w.uniforms;let _=0;const z=16;for(let C=0,I=x.length;C<I;C++){const y=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,T=y.length;M<T;M++){const R=y[M],N=Array.isArray(R.value)?R.value:[R.value];for(let W=0,B=N.length;W<B;W++){const D=N[W],k=v(D),F=_%z,L=F%k.boundary,V=F+L;_+=L,V!==0&&z-V<k.storage&&(_+=z-V),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=k.storage}}}const E=_%z;return E>0&&(_+=z-E),w.__size=_,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:f}}class Lv{constructor(t={}){const{canvas:e=wf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Bi,this.toneMappingExposure=1;const _=this;let z=!1,E=0,C=0,I=null,y=-1,M=null;const T=new Ie,R=new Ie;let N=null;const W=new Ct(0);let B=0,D=e.width,k=e.height,F=1,L=null,V=null;const H=new Ie(0,0,D,k),st=new Ie(0,0,D,k);let wt=!1;const $=new fl;let rt=!1,Et=!1;const Y=new ye,ot=new ye,ft=new b,mt=new Ie,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function gt(){return I===null?F:1}let S=n;function Z(U,nt){return e.getContext(U,nt)}try{const U={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),S===null){const nt="webgl2";if(S=Z(nt,U),S===null)throw Z(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let G,X,K,Tt,St,O,P,J,at,dt,vt,Wt,Ot,Vt,ue,It,xt,bt,Lt,Pt,Ht,kt,se,j;function Dt(){G=new Fm(S),G.init(),kt=new yv(S,G),X=new Im(S,G,t,kt),K=new _v(S,G),X.reverseDepthBuffer&&d&&K.buffers.depth.setReversed(!0),Tt=new km(S),St=new sv,O=new wv(S,G,K,St,X,kt,Tt),P=new Dm(_),J=new Nm(_),at=new qf(S),se=new Pm(S,at),dt=new Om(S,at,Tt,se),vt=new Hm(S,dt,at,Tt),Lt=new Gm(S,X,O),It=new Lm(St),Wt=new iv(_,P,J,G,X,se,It),Ot=new Rv(_,St),Vt=new rv,ue=new dv(G),bt=new Cm(_,P,J,K,vt,p,c),xt=new vv(_,vt,X),j=new Iv(S,Tt,X,K),Pt=new Rm(S,G,Tt),Ht=new Bm(S,G,Tt),Tt.programs=Wt.programs,_.capabilities=X,_.extensions=G,_.properties=St,_.renderLists=Vt,_.shadowMap=xt,_.state=K,_.info=Tt}Dt();const ht=new Cv(_,S);this.xr=ht,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const U=G.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=G.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(U){U!==void 0&&(F=U,this.setSize(D,k,!1))},this.getSize=function(U){return U.set(D,k)},this.setSize=function(U,nt,pt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,k=nt,e.width=Math.floor(U*F),e.height=Math.floor(nt*F),pt===!0&&(e.style.width=U+"px",e.style.height=nt+"px"),this.setViewport(0,0,U,nt)},this.getDrawingBufferSize=function(U){return U.set(D*F,k*F).floor()},this.setDrawingBufferSize=function(U,nt,pt){D=U,k=nt,F=pt,e.width=Math.floor(U*pt),e.height=Math.floor(nt*pt),this.setViewport(0,0,U,nt)},this.getCurrentViewport=function(U){return U.copy(T)},this.getViewport=function(U){return U.copy(H)},this.setViewport=function(U,nt,pt,ut){U.isVector4?H.set(U.x,U.y,U.z,U.w):H.set(U,nt,pt,ut),K.viewport(T.copy(H).multiplyScalar(F).round())},this.getScissor=function(U){return U.copy(st)},this.setScissor=function(U,nt,pt,ut){U.isVector4?st.set(U.x,U.y,U.z,U.w):st.set(U,nt,pt,ut),K.scissor(R.copy(st).multiplyScalar(F).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(U){K.setScissorTest(wt=U)},this.setOpaqueSort=function(U){L=U},this.setTransparentSort=function(U){V=U},this.getClearColor=function(U){return U.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(U=!0,nt=!0,pt=!0){let ut=0;if(U){let et=!1;if(I!==null){const Nt=I.texture.format;et=Nt===ul||Nt===hl||Nt===ll}if(et){const Nt=I.texture.type,Bt=Nt===Ei||Nt===ps||Nt===Yo||Nt===ro||Nt===rl||Nt===al,Zt=bt.getClearColor(),Kt=bt.getClearAlpha(),re=Zt.r,he=Zt.g,$t=Zt.b;Bt?(g[0]=re,g[1]=he,g[2]=$t,g[3]=Kt,S.clearBufferuiv(S.COLOR,0,g)):(v[0]=re,v[1]=he,v[2]=$t,v[3]=Kt,S.clearBufferiv(S.COLOR,0,v))}else ut|=S.COLOR_BUFFER_BIT}nt&&(ut|=S.DEPTH_BUFFER_BIT),pt&&(ut|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Vt.dispose(),ue.dispose(),St.dispose(),P.dispose(),J.dispose(),vt.dispose(),se.dispose(),j.dispose(),Wt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ji),ht.removeEventListener("sessionend",Ts),Mn.stop()};function _t(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const U=Tt.autoReset,nt=xt.enabled,pt=xt.autoUpdate,ut=xt.needsUpdate,et=xt.type;Dt(),Tt.autoReset=U,xt.enabled=nt,xt.autoUpdate=pt,xt.needsUpdate=ut,xt.type=et}function Ft(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Yt(U){const nt=U.target;nt.removeEventListener("dispose",Yt),xe(nt)}function xe(U){Ue(U),St.remove(U)}function Ue(U){const nt=St.get(U).programs;nt!==void 0&&(nt.forEach(function(pt){Wt.releaseProgram(pt)}),U.isShaderMaterial&&Wt.releaseShaderCache(U))}this.renderBufferDirect=function(U,nt,pt,ut,et,Nt){nt===null&&(nt=yt);const Bt=et.isMesh&&et.matrixWorld.determinant()<0,Zt=Mo(U,nt,pt,ut,et);K.setMaterial(ut,Bt);let Kt=pt.index,re=1;if(ut.wireframe===!0){if(Kt=dt.getWireframeAttribute(pt),Kt===void 0)return;re=2}const he=pt.drawRange,$t=pt.attributes.position;let ge=he.start*re,Ce=(he.start+he.count)*re;Nt!==null&&(ge=Math.max(ge,Nt.start*re),Ce=Math.min(Ce,(Nt.start+Nt.count)*re)),Kt!==null?(ge=Math.max(ge,0),Ce=Math.min(Ce,Kt.count)):$t!=null&&(ge=Math.max(ge,0),Ce=Math.min(Ce,$t.count));const Le=Ce-ge;if(Le<0||Le===1/0)return;se.setup(et,ut,Zt,pt,Kt);let an,it=Pt;if(Kt!==null&&(an=at.get(Kt),it=Ht,it.setIndex(an)),et.isMesh)ut.wireframe===!0?(K.setLineWidth(ut.wireframeLinewidth*gt()),it.setMode(S.LINES)):it.setMode(S.TRIANGLES);else if(et.isLine){let Q=ut.linewidth;Q===void 0&&(Q=1),K.setLineWidth(Q*gt()),et.isLineSegments?it.setMode(S.LINES):et.isLineLoop?it.setMode(S.LINE_LOOP):it.setMode(S.LINE_STRIP)}else et.isPoints?it.setMode(S.POINTS):et.isSprite&&it.setMode(S.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)it.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))it.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Q=et._multiDrawStarts,Ut=et._multiDrawCounts,jt=et._multiDrawCount,qt=Kt?at.get(Kt).bytesPerElement:1,ne=St.get(ut).currentProgram.getUniforms();for(let oe=0;oe<jt;oe++)ne.setValue(S,"_gl_DrawID",oe),it.render(Q[oe]/qt,Ut[oe])}else if(et.isInstancedMesh)it.renderInstances(ge,Le,et.count);else if(pt.isInstancedBufferGeometry){const Q=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Ut=Math.min(pt.instanceCount,Q);it.renderInstances(ge,Le,Ut)}else it.render(ge,Le)};function pe(U,nt,pt){U.transparent===!0&&U.side===Me&&U.forceSinglePass===!1?(U.side=_n,U.needsUpdate=!0,Fn(U,nt,pt),U.side=Hi,U.needsUpdate=!0,Fn(U,nt,pt),U.side=Me):Fn(U,nt,pt)}this.compile=function(U,nt,pt=null){pt===null&&(pt=U),f=ue.get(pt),f.init(nt),x.push(f),pt.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(f.pushLight(et),et.castShadow&&f.pushShadow(et))}),U!==pt&&U.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(f.pushLight(et),et.castShadow&&f.pushShadow(et))}),f.setupLights();const ut=new Set;return U.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let Bt=0;Bt<Nt.length;Bt++){const Zt=Nt[Bt];pe(Zt,pt,et),ut.add(Zt)}else pe(Nt,pt,et),ut.add(Nt)}),x.pop(),f=null,ut},this.compileAsync=function(U,nt,pt=null){const ut=this.compile(U,nt,pt);return new Promise(et=>{function Nt(){if(ut.forEach(function(Bt){St.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){et(U);return}setTimeout(Nt,10)}G.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let tn=null;function An(U){tn&&tn(U)}function ji(){Mn.stop()}function Ts(){Mn.start()}const Mn=new ju;Mn.setAnimationLoop(An),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(U){tn=U,ht.setAnimationLoop(U),U===null?Mn.stop():Mn.start()},ht.addEventListener("sessionstart",ji),ht.addEventListener("sessionend",Ts),this.render=function(U,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(nt),nt=ht.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,nt,I),f=ue.get(U,x.length),f.init(nt),x.push(f),ot.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$.setFromProjectionMatrix(ot),Et=this.localClippingEnabled,rt=It.init(this.clippingPlanes,Et),m=Vt.get(U,w.length),m.init(),w.push(m),ht.enabled===!0&&ht.isPresenting===!0){const Nt=_.xr.getDepthSensingMesh();Nt!==null&&He(Nt,nt,-1/0,_.sortObjects)}He(U,nt,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(L,V),tt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,tt&&bt.addToRenderList(m,U),this.info.render.frame++,rt===!0&&It.beginShadows();const pt=f.state.shadowsArray;xt.render(pt,U,nt),rt===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=m.opaque,et=m.transmissive;if(f.setupLights(),nt.isArrayCamera){const Nt=nt.cameras;if(et.length>0)for(let Bt=0,Zt=Nt.length;Bt<Zt;Bt++){const Kt=Nt[Bt];or(ut,et,U,Kt)}tt&&bt.render(U);for(let Bt=0,Zt=Nt.length;Bt<Zt;Bt++){const Kt=Nt[Bt];sr(m,U,Kt,Kt.viewport)}}else et.length>0&&or(ut,et,U,nt),tt&&bt.render(U),sr(m,U,nt);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),U.isScene===!0&&U.onAfterRender(_,U,nt),se.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],rt===!0&&It.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function He(U,nt,pt,ut){if(U.visible===!1)return;if(U.layers.test(nt.layers)){if(U.isGroup)pt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(nt);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||$.intersectsSprite(U)){ut&&mt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ot);const Bt=vt.update(U),Zt=U.material;Zt.visible&&m.push(U,Bt,Zt,pt,mt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||$.intersectsObject(U))){const Bt=vt.update(U),Zt=U.material;if(ut&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),mt.copy(U.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),mt.copy(Bt.boundingSphere.center)),mt.applyMatrix4(U.matrixWorld).applyMatrix4(ot)),Array.isArray(Zt)){const Kt=Bt.groups;for(let re=0,he=Kt.length;re<he;re++){const $t=Kt[re],ge=Zt[$t.materialIndex];ge&&ge.visible&&m.push(U,Bt,ge,pt,mt.z,$t)}}else Zt.visible&&m.push(U,Bt,Zt,pt,mt.z,null)}}const Nt=U.children;for(let Bt=0,Zt=Nt.length;Bt<Zt;Bt++)He(Nt[Bt],nt,pt,ut)}function sr(U,nt,pt,ut){const et=U.opaque,Nt=U.transmissive,Bt=U.transparent;f.setupLightsView(pt),rt===!0&&It.setGlobalState(_.clippingPlanes,pt),ut&&K.viewport(T.copy(ut)),et.length>0&&Pi(et,nt,pt),Nt.length>0&&Pi(Nt,nt,pt),Bt.length>0&&Pi(Bt,nt,pt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function or(U,nt,pt,ut){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ut.id]===void 0&&(f.state.transmissionRenderTarget[ut.id]=new Qn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?yi:Ei,minFilter:rs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const Nt=f.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||T;Nt.setSize(Bt.z,Bt.w);const Zt=_.getRenderTarget();_.setRenderTarget(Nt),_.getClearColor(W),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),tt&&bt.render(pt);const Kt=_.toneMapping;_.toneMapping=Bi;const re=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),f.setupLightsView(ut),rt===!0&&It.setGlobalState(_.clippingPlanes,ut),Pi(U,pt,ut),O.updateMultisampleRenderTarget(Nt),O.updateRenderTargetMipmap(Nt),G.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let $t=0,ge=nt.length;$t<ge;$t++){const Ce=nt[$t],Le=Ce.object,an=Ce.geometry,it=Ce.material,Q=Ce.group;if(it.side===Me&&Le.layers.test(ut.layers)){const Ut=it.side;it.side=_n,it.needsUpdate=!0,xo(Le,pt,ut,an,it,Q),it.side=Ut,it.needsUpdate=!0,he=!0}}he===!0&&(O.updateMultisampleRenderTarget(Nt),O.updateRenderTargetMipmap(Nt))}_.setRenderTarget(Zt),_.setClearColor(W,B),re!==void 0&&(ut.viewport=re),_.toneMapping=Kt}function Pi(U,nt,pt){const ut=nt.isScene===!0?nt.overrideMaterial:null;for(let et=0,Nt=U.length;et<Nt;et++){const Bt=U[et],Zt=Bt.object,Kt=Bt.geometry,re=ut===null?Bt.material:ut,he=Bt.group;Zt.layers.test(pt.layers)&&xo(Zt,nt,pt,Kt,re,he)}}function xo(U,nt,pt,ut,et,Nt){U.onBeforeRender(_,nt,pt,ut,et,Nt),U.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),et.onBeforeRender(_,nt,pt,ut,U,Nt),et.transparent===!0&&et.side===Me&&et.forceSinglePass===!1?(et.side=_n,et.needsUpdate=!0,_.renderBufferDirect(pt,nt,ut,et,U,Nt),et.side=Hi,et.needsUpdate=!0,_.renderBufferDirect(pt,nt,ut,et,U,Nt),et.side=Me):_.renderBufferDirect(pt,nt,ut,et,U,Nt),U.onAfterRender(_,nt,pt,ut,et,Nt)}function Fn(U,nt,pt){nt.isScene!==!0&&(nt=yt);const ut=St.get(U),et=f.state.lights,Nt=f.state.shadowsArray,Bt=et.state.version,Zt=Wt.getParameters(U,et.state,Nt,nt,pt),Kt=Wt.getProgramCacheKey(Zt);let re=ut.programs;ut.environment=U.isMeshStandardMaterial?nt.environment:null,ut.fog=nt.fog,ut.envMap=(U.isMeshStandardMaterial?J:P).get(U.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&U.envMap===null?nt.environmentRotation:U.envMapRotation,re===void 0&&(U.addEventListener("dispose",Yt),re=new Map,ut.programs=re);let he=re.get(Kt);if(he!==void 0){if(ut.currentProgram===he&&ut.lightsStateVersion===Bt)return _o(U,Zt),he}else Zt.uniforms=Wt.getUniforms(U),U.onBeforeCompile(Zt,_),he=Wt.acquireProgram(Zt,Kt),re.set(Kt,he),ut.uniforms=Zt.uniforms;const $t=ut.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&($t.clippingPlanes=It.uniform),_o(U,Zt),ut.needsLights=rr(U),ut.lightsStateVersion=Bt,ut.needsLights&&($t.ambientLightColor.value=et.state.ambient,$t.lightProbe.value=et.state.probe,$t.directionalLights.value=et.state.directional,$t.directionalLightShadows.value=et.state.directionalShadow,$t.spotLights.value=et.state.spot,$t.spotLightShadows.value=et.state.spotShadow,$t.rectAreaLights.value=et.state.rectArea,$t.ltc_1.value=et.state.rectAreaLTC1,$t.ltc_2.value=et.state.rectAreaLTC2,$t.pointLights.value=et.state.point,$t.pointLightShadows.value=et.state.pointShadow,$t.hemisphereLights.value=et.state.hemi,$t.directionalShadowMap.value=et.state.directionalShadowMap,$t.directionalShadowMatrix.value=et.state.directionalShadowMatrix,$t.spotShadowMap.value=et.state.spotShadowMap,$t.spotLightMatrix.value=et.state.spotLightMatrix,$t.spotLightMap.value=et.state.spotLightMap,$t.pointShadowMap.value=et.state.pointShadowMap,$t.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=he,ut.uniformsList=null,he}function Ri(U){if(U.uniformsList===null){const nt=U.currentProgram.getUniforms();U.uniformsList=qr.seqWithValue(nt.seq,U.uniforms)}return U.uniformsList}function _o(U,nt){const pt=St.get(U);pt.outputColorSpace=nt.outputColorSpace,pt.batching=nt.batching,pt.batchingColor=nt.batchingColor,pt.instancing=nt.instancing,pt.instancingColor=nt.instancingColor,pt.instancingMorph=nt.instancingMorph,pt.skinning=nt.skinning,pt.morphTargets=nt.morphTargets,pt.morphNormals=nt.morphNormals,pt.morphColors=nt.morphColors,pt.morphTargetsCount=nt.morphTargetsCount,pt.numClippingPlanes=nt.numClippingPlanes,pt.numIntersection=nt.numClipIntersection,pt.vertexAlphas=nt.vertexAlphas,pt.vertexTangents=nt.vertexTangents,pt.toneMapping=nt.toneMapping}function Mo(U,nt,pt,ut,et){nt.isScene!==!0&&(nt=yt),O.resetTextureUnits();const Nt=nt.fog,Bt=ut.isMeshStandardMaterial?nt.environment:null,Zt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fo,Kt=(ut.isMeshStandardMaterial?J:P).get(ut.envMap||Bt),re=ut.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,he=!!pt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!pt.morphAttributes.position,ge=!!pt.morphAttributes.normal,Ce=!!pt.morphAttributes.color;let Le=Bi;ut.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Le=_.toneMapping);const an=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,it=an!==void 0?an.length:0,Q=St.get(ut),Ut=f.state.lights;if(rt===!0&&(Et===!0||U!==M)){const Ze=U===M&&ut.id===y;It.setState(ut,U,Ze)}let jt=!1;ut.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==Ut.state.version||Q.outputColorSpace!==Zt||et.isBatchedMesh&&Q.batching===!1||!et.isBatchedMesh&&Q.batching===!0||et.isBatchedMesh&&Q.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Q.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Q.instancing===!1||!et.isInstancedMesh&&Q.instancing===!0||et.isSkinnedMesh&&Q.skinning===!1||!et.isSkinnedMesh&&Q.skinning===!0||et.isInstancedMesh&&Q.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Q.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Q.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Q.instancingMorph===!1&&et.morphTexture!==null||Q.envMap!==Kt||ut.fog===!0&&Q.fog!==Nt||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==It.numPlanes||Q.numIntersection!==It.numIntersection)||Q.vertexAlphas!==re||Q.vertexTangents!==he||Q.morphTargets!==$t||Q.morphNormals!==ge||Q.morphColors!==Ce||Q.toneMapping!==Le||Q.morphTargetsCount!==it)&&(jt=!0):(jt=!0,Q.__version=ut.version);let qt=Q.currentProgram;jt===!0&&(qt=Fn(ut,nt,et));let ne=!1,oe=!1,ae=!1;const ie=qt.getUniforms(),Ne=Q.uniforms;if(K.useProgram(qt.program)&&(ne=!0,oe=!0,ae=!0),ut.id!==y&&(y=ut.id,oe=!0),ne||M!==U){K.buffers.depth.getReversed()?(Y.copy(U.projectionMatrix),Sf(Y),bf(Y),ie.setValue(S,"projectionMatrix",Y)):ie.setValue(S,"projectionMatrix",U.projectionMatrix),ie.setValue(S,"viewMatrix",U.matrixWorldInverse);const Cn=ie.map.cameraPosition;Cn!==void 0&&Cn.setValue(S,ft.setFromMatrixPosition(U.matrixWorld)),X.logarithmicDepthBuffer&&ie.setValue(S,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ie.setValue(S,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,oe=!0,ae=!0)}if(et.isSkinnedMesh){ie.setOptional(S,et,"bindMatrix"),ie.setOptional(S,et,"bindMatrixInverse");const Ze=et.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ie.setValue(S,"boneTexture",Ze.boneTexture,O))}et.isBatchedMesh&&(ie.setOptional(S,et,"batchingTexture"),ie.setValue(S,"batchingTexture",et._matricesTexture,O),ie.setOptional(S,et,"batchingIdTexture"),ie.setValue(S,"batchingIdTexture",et._indirectTexture,O),ie.setOptional(S,et,"batchingColorTexture"),et._colorsTexture!==null&&ie.setValue(S,"batchingColorTexture",et._colorsTexture,O));const ln=pt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Lt.update(et,pt,qt),(oe||Q.receiveShadow!==et.receiveShadow)&&(Q.receiveShadow=et.receiveShadow,ie.setValue(S,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Ne.envMap.value=Kt,Ne.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&nt.environment!==null&&(Ne.envMapIntensity.value=nt.environmentIntensity),oe&&(ie.setValue(S,"toneMappingExposure",_.toneMappingExposure),Q.needsLights&&As(Ne,ae),Nt&&ut.fog===!0&&Ot.refreshFogUniforms(Ne,Nt),Ot.refreshMaterialUniforms(Ne,ut,F,k,f.state.transmissionRenderTarget[U.id]),qr.upload(S,Ri(Q),Ne,O)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(qr.upload(S,Ri(Q),Ne,O),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ie.setValue(S,"center",et.center),ie.setValue(S,"modelViewMatrix",et.modelViewMatrix),ie.setValue(S,"normalMatrix",et.normalMatrix),ie.setValue(S,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Ze=ut.uniformsGroups;for(let Cn=0,Xn=Ze.length;Cn<Xn;Cn++){const Bl=Ze[Cn];j.update(Bl,qt),j.bind(Bl,qt)}}return qt}function As(U,nt){U.ambientLightColor.needsUpdate=nt,U.lightProbe.needsUpdate=nt,U.directionalLights.needsUpdate=nt,U.directionalLightShadows.needsUpdate=nt,U.pointLights.needsUpdate=nt,U.pointLightShadows.needsUpdate=nt,U.spotLights.needsUpdate=nt,U.spotLightShadows.needsUpdate=nt,U.rectAreaLights.needsUpdate=nt,U.hemisphereLights.needsUpdate=nt}function rr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(U,nt,pt){St.get(U.texture).__webglTexture=nt,St.get(U.depthTexture).__webglTexture=pt;const ut=St.get(U);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=pt===void 0,ut.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,nt){const pt=St.get(U);pt.__webglFramebuffer=nt,pt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(U,nt=0,pt=0){I=U,E=nt,C=pt;let ut=!0,et=null,Nt=!1,Bt=!1;if(U){const Kt=St.get(U);if(Kt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(S.FRAMEBUFFER,null),ut=!1;else if(Kt.__webglFramebuffer===void 0)O.setupRenderTarget(U);else if(Kt.__hasExternalTextures)O.rebindTextures(U,St.get(U.texture).__webglTexture,St.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const $t=U.depthTexture;if(Kt.__boundDepthTexture!==$t){if($t!==null&&St.has($t)&&(U.width!==$t.image.width||U.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(U)}}const re=U.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Bt=!0);const he=St.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(he[nt])?et=he[nt][pt]:et=he[nt],Nt=!0):U.samples>0&&O.useMultisampledRTT(U)===!1?et=St.get(U).__webglMultisampledFramebuffer:Array.isArray(he)?et=he[pt]:et=he,T.copy(U.viewport),R.copy(U.scissor),N=U.scissorTest}else T.copy(H).multiplyScalar(F).floor(),R.copy(st).multiplyScalar(F).floor(),N=wt;if(K.bindFramebuffer(S.FRAMEBUFFER,et)&&ut&&K.drawBuffers(U,et),K.viewport(T),K.scissor(R),K.setScissorTest(N),Nt){const Kt=St.get(U.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Kt.__webglTexture,pt)}else if(Bt){const Kt=St.get(U.texture),re=nt||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Kt.__webglTexture,pt||0,re)}y=-1},this.readRenderTargetPixels=function(U,nt,pt,ut,et,Nt,Bt){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){K.bindFramebuffer(S.FRAMEBUFFER,Zt);try{const Kt=U.texture,re=Kt.format,he=Kt.type;if(!X.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=U.width-ut&&pt>=0&&pt<=U.height-et&&S.readPixels(nt,pt,ut,et,kt.convert(re),kt.convert(he),Nt)}finally{const Kt=I!==null?St.get(I).__webglFramebuffer:null;K.bindFramebuffer(S.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(U,nt,pt,ut,et,Nt,Bt){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Bt!==void 0&&(Zt=Zt[Bt]),Zt){const Kt=U.texture,re=Kt.format,he=Kt.type;if(!X.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(nt>=0&&nt<=U.width-ut&&pt>=0&&pt<=U.height-et){K.bindFramebuffer(S.FRAMEBUFFER,Zt);const $t=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.bufferData(S.PIXEL_PACK_BUFFER,Nt.byteLength,S.STREAM_READ),S.readPixels(nt,pt,ut,et,kt.convert(re),kt.convert(he),0);const ge=I!==null?St.get(I).__webglFramebuffer:null;K.bindFramebuffer(S.FRAMEBUFFER,ge);const Ce=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await yf(S,Ce,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Nt),S.deleteBuffer($t),S.deleteSync(Ce),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,nt=null,pt=0){U.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),nt=arguments[0]||null,U=arguments[1]);const ut=Math.pow(2,-pt),et=Math.floor(U.image.width*ut),Nt=Math.floor(U.image.height*ut),Bt=nt!==null?nt.x:0,Zt=nt!==null?nt.y:0;O.setTexture2D(U,0),S.copyTexSubImage2D(S.TEXTURE_2D,pt,0,0,Bt,Zt,et,Nt),K.unbindTexture()},this.copyTextureToTexture=function(U,nt,pt=null,ut=null,et=0){U.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,U=arguments[1],nt=arguments[2],et=arguments[3]||0,pt=null);let Nt,Bt,Zt,Kt,re,he,$t,ge,Ce;const Le=U.isCompressedTexture?U.mipmaps[et]:U.image;pt!==null?(Nt=pt.max.x-pt.min.x,Bt=pt.max.y-pt.min.y,Zt=pt.isBox3?pt.max.z-pt.min.z:1,Kt=pt.min.x,re=pt.min.y,he=pt.isBox3?pt.min.z:0):(Nt=Le.width,Bt=Le.height,Zt=Le.depth||1,Kt=0,re=0,he=0),ut!==null?($t=ut.x,ge=ut.y,Ce=ut.z):($t=0,ge=0,Ce=0);const an=kt.convert(nt.format),it=kt.convert(nt.type);let Q;nt.isData3DTexture?(O.setTexture3D(nt,0),Q=S.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(O.setTexture2DArray(nt,0),Q=S.TEXTURE_2D_ARRAY):(O.setTexture2D(nt,0),Q=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,nt.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,nt.unpackAlignment);const Ut=S.getParameter(S.UNPACK_ROW_LENGTH),jt=S.getParameter(S.UNPACK_IMAGE_HEIGHT),qt=S.getParameter(S.UNPACK_SKIP_PIXELS),ne=S.getParameter(S.UNPACK_SKIP_ROWS),oe=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Le.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Le.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Kt),S.pixelStorei(S.UNPACK_SKIP_ROWS,re),S.pixelStorei(S.UNPACK_SKIP_IMAGES,he);const ae=U.isDataArrayTexture||U.isData3DTexture,ie=nt.isDataArrayTexture||nt.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const Ne=St.get(U),ln=St.get(nt),Ze=St.get(Ne.__renderTarget),Cn=St.get(ln.__renderTarget);K.bindFramebuffer(S.READ_FRAMEBUFFER,Ze.__webglFramebuffer),K.bindFramebuffer(S.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let Xn=0;Xn<Zt;Xn++)ae&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,St.get(U).__webglTexture,et,he+Xn),U.isDepthTexture?(ie&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,St.get(nt).__webglTexture,et,Ce+Xn),S.blitFramebuffer(Kt,re,Nt,Bt,$t,ge,Nt,Bt,S.DEPTH_BUFFER_BIT,S.NEAREST)):ie?S.copyTexSubImage3D(Q,et,$t,ge,Ce+Xn,Kt,re,Nt,Bt):S.copyTexSubImage2D(Q,et,$t,ge,Ce+Xn,Kt,re,Nt,Bt);K.bindFramebuffer(S.READ_FRAMEBUFFER,null),K.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else ie?U.isDataTexture||U.isData3DTexture?S.texSubImage3D(Q,et,$t,ge,Ce,Nt,Bt,Zt,an,it,Le.data):nt.isCompressedArrayTexture?S.compressedTexSubImage3D(Q,et,$t,ge,Ce,Nt,Bt,Zt,an,Le.data):S.texSubImage3D(Q,et,$t,ge,Ce,Nt,Bt,Zt,an,it,Le):U.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,et,$t,ge,Nt,Bt,an,it,Le.data):U.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,et,$t,ge,Le.width,Le.height,an,Le.data):S.texSubImage2D(S.TEXTURE_2D,et,$t,ge,Nt,Bt,an,it,Le);S.pixelStorei(S.UNPACK_ROW_LENGTH,Ut),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,jt),S.pixelStorei(S.UNPACK_SKIP_PIXELS,qt),S.pixelStorei(S.UNPACK_SKIP_ROWS,ne),S.pixelStorei(S.UNPACK_SKIP_IMAGES,oe),et===0&&nt.generateMipmaps&&S.generateMipmap(Q),K.unbindTexture()},this.copyTextureToTexture3D=function(U,nt,pt=null,ut=null,et=0){return U.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pt=arguments[0]||null,ut=arguments[1]||null,U=arguments[2],nt=arguments[3],et=arguments[4]||0),Fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,nt,pt,ut,et)},this.initRenderTarget=function(U){St.get(U).__webglFramebuffer===void 0&&O.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?O.setTextureCube(U,0):U.isData3DTexture?O.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?O.setTexture2DArray(U,0):O.setTexture2D(U,0),K.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,K.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}class gl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new gl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ed extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new b;class $r{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ha extends Zi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hs;const Eo=new b,Vs=new b,Ws=new b,Xs=new ct,To=new ct,nd=new ye,Cr=new b,Ao=new b,Pr=new b,zh=new ct,qa=new ct,Nh=new ct;class vl extends _e{constructor(t=new ha){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dv(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new $r(n,3,0,!1)),Hs.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Rr(Cr.set(-.5,-.5,0),Ws,r,Vs,s,o),Rr(Ao.set(.5,-.5,0),Ws,r,Vs,s,o),Rr(Pr.set(.5,.5,0),Ws,r,Vs,s,o),zh.set(0,0),qa.set(1,0),Nh.set(1,1);let a=t.ray.intersectTriangle(Cr,Ao,Pr,!1,Eo);if(a===null&&(Rr(Ao.set(-.5,.5,0),Ws,r,Vs,s,o),qa.set(0,1),a=t.ray.intersectTriangle(Cr,Pr,Ao,!1,Eo),a===null))return;const c=t.ray.origin.distanceTo(Eo);c<t.near||c>t.far||e.push({distance:c,point:Eo.clone(),uv:Gn.getInterpolation(Eo,Cr,Ao,Pr,zh,qa,Nh,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(i,t,e,n,s,o){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=o*Xs.x-s*Xs.y,To.y=s*Xs.x+o*Xs.y):To.copy(Xs),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(nd)}class id extends dn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Un,h=Un,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fh extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ys=new ye,Oh=new ye,Ir=[],Bh=new ws,Uv=new ye,Co=new A,Po=new ys;class Ln extends A{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Bh.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Bh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Po.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ys),Oh.multiplyMatrices(n,Ys),Co.matrixWorld=Oh,Co.raycast(t,Ir);for(let r=0,a=Ir.length;r<a;r++){const c=Ir[r];c.instanceId=o,c.object=this,e.push(c)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new id(new Float32Array(s*this.count),s,this.count,cl,Jn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sd extends Zi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jr=new b,Qr=new b,kh=new ye,Ro=new Qo,Lr=new ys,Za=new b,Gh=new b;class zv extends _e{constructor(t=new we,e=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Jr.fromBufferAttribute(e,s-1),Qr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Jr.distanceTo(Qr);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=o,t.ray.intersectsSphere(Lr)===!1)return;kh.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(kh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=l){const f=h.getX(v),w=h.getX(v+1),x=Dr(this,t,Ro,c,f,w);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Dr(this,t,Ro,c,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=l){const f=Dr(this,t,Ro,c,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Dr(this,t,Ro,c,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Dr(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Jr.fromBufferAttribute(r,s),Qr.fromBufferAttribute(r,o),e.distanceSqToSegment(Jr,Qr,Za,Gh)>n)return;Za.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Za);if(!(c<t.near||c>t.far))return{distance:c,point:Gh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Ss extends Zi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hh=new ye,jc=new Qo,Ur=new ys,zr=new b;class bs extends _e{constructor(t=new we,e=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=o,t.ray.intersectsSphere(Ur)===!1)return;Hh.copy(s).invert(),jc.copy(t.ray).applyMatrix4(Hh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=d,v=p;g<v;g++){const m=l.getX(g);zr.fromBufferAttribute(u,m),Vh(zr,m,c,s,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,v=p;g<v;g++)zr.fromBufferAttribute(u,g),Vh(zr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Vh(i,t,e,n,s,o,r){const a=jc.distanceSqToPoint(i);if(a<e){const c=new b;jc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class zn extends dn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,p=(r-h)/d;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new ct:new b);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new b,s=[],o=[],r=[],a=new b,c=new ye;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new b)}o[0]=new b,r[0]=new b;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(sn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(sn(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xl extends ui{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nv extends xl{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,p=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,p*=h,s(r,a,d,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Nr=new b,ja=new _l,Ka=new _l,$a=new _l;class yn extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new b){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Nr.subVectors(s[0],s[1]).add(s[0]),l=Nr);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Nr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Ka.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),$a.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ja.calc(c),Ka.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new b().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Fv(i,t){const e=1-i;return e*e*t}function Ov(i,t){return 2*(1-i)*i*t}function Bv(i,t){return i*i*t}function Go(i,t,e,n){return Fv(i,t)+Ov(i,e)+Bv(i,n)}function kv(i,t){const e=1-i;return e*e*e*t}function Gv(i,t){const e=1-i;return 3*e*e*i*t}function Hv(i,t){return 3*(1-i)*i*i*t}function Vv(i,t){return i*i*i*t}function Ho(i,t,e,n,s){return kv(i,t)+Gv(i,e)+Hv(i,n)+Vv(i,s)}class od extends ui{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ho(t,s.x,o.x,r.x,a.x),Ho(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wv extends ui{constructor(t=new b,e=new b,n=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new b){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ho(t,s.x,o.x,r.x,a.x),Ho(t,s.y,o.y,r.y,a.y),Ho(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rd extends ui{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xv extends ui{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends ui{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Go(t,s.x,o.x,r.x),Go(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vo extends ui{constructor(t=new b,e=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new b){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Go(t,s.x,o.x,r.x),Go(t,s.y,o.y,r.y),Go(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Wh(a,c.x,l.x,h.x,u.x),Wh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var ta=Object.freeze({__proto__:null,ArcCurve:Nv,CatmullRomCurve3:yn,CubicBezierCurve:od,CubicBezierCurve3:Wv,EllipseCurve:xl,LineCurve:rd,LineCurve3:Xv,QuadraticBezierCurve:ad,QuadraticBezierCurve3:Vo,SplineCurve:cd});class Yv extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ta[s.type]().fromJSON(s))}return this}}class ea extends Yv{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rd(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ad(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new od(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new cd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new xl(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wi extends we{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new b,d=new ct,p=new b,g=new b,v=new b;let m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*s,_=Math.sin(x),z=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*z,r.push(u.x,u.y,u.z),d.x=w/e,d.y=E/(t.length-1),a.push(d.x,d.y);const C=c[3*E+0]*_,I=c[3*E+1],y=c[3*E+0]*z;l.push(C,I,y)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const _=x+w*t.length,z=_,E=_+t.length,C=_+t.length+1,I=_+1;o.push(z,E,I),o.push(C,I,E)}this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.points,t.segments,t.phiStart,t.phiLength)}}class Ml extends Wi{constructor(t=1,e=1,n=4,s=8){const o=new ea;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ml(t.radius,t.length,t.capSegments,t.radialSegments)}}class mo extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new b,h=new ct;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mt extends we{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function w(){const _=new b,z=new b;let E=0;const C=(e-t)/n;for(let I=0;I<=o;I++){const y=[],M=I/o,T=M*(e-t)+t;for(let R=0;R<=s;R++){const N=R/s,W=N*c+a,B=Math.sin(W),D=Math.cos(W);z.x=T*B,z.y=-M*n+m,z.z=T*D,u.push(z.x,z.y,z.z),_.set(B,C,D).normalize(),d.push(_.x,_.y,_.z),p.push(N,1-M),y.push(g++)}v.push(y)}for(let I=0;I<s;I++)for(let y=0;y<o;y++){const M=v[y][I],T=v[y+1][I],R=v[y+1][I+1],N=v[y][I+1];(t>0||y!==0)&&(h.push(M,T,N),E+=3),(e>0||y!==o-1)&&(h.push(T,R,N),E+=3)}l.addGroup(f,E,0),f+=E}function x(_){const z=g,E=new ct,C=new b;let I=0;const y=_===!0?t:e,M=_===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const T=g;for(let R=0;R<=s;R++){const W=R/s*c+a,B=Math.cos(W),D=Math.sin(W);C.x=y*D,C.y=m*M,C.z=y*B,u.push(C.x,C.y,C.z),d.push(0,M,0),E.x=B*.5+.5,E.y=D*.5*M+.5,p.push(E.x,E.y),g++}for(let R=0;R<s;R++){const N=z+R,W=T+R;_===!0?h.push(W,W+1,N):h.push(W+1,W,N),I+=3}l.addGroup(f,I,_===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fn extends Mt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tr extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(o.slice(),3)),this.setAttribute("uv",new le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new b,_=new b,z=new b;for(let E=0;E<e.length;E+=3)p(e[E+0],x),p(e[E+1],_),p(e[E+2],z),c(x,_,z,w)}function c(w,x,_,z){const E=z+1,C=[];for(let I=0;I<=E;I++){C[I]=[];const y=w.clone().lerp(_,I/E),M=x.clone().lerp(_,I/E),T=E-I;for(let R=0;R<=T;R++)R===0&&I===E?C[I][R]=y:C[I][R]=y.clone().lerp(M,R/T)}for(let I=0;I<E;I++)for(let y=0;y<2*(E-I)-1;y++){const M=Math.floor(y/2);y%2===0?(d(C[I][M+1]),d(C[I+1][M]),d(C[I][M])):(d(C[I][M+1]),d(C[I+1][M+1]),d(C[I+1][M]))}}function l(w){const x=new b;for(let _=0;_<o.length;_+=3)x.x=o[_+0],x.y=o[_+1],x.z=o[_+2],x.normalize().multiplyScalar(w),o[_+0]=x.x,o[_+1]=x.y,o[_+2]=x.z}function h(){const w=new b;for(let x=0;x<o.length;x+=3){w.x=o[x+0],w.y=o[x+1],w.z=o[x+2];const _=m(w)/2/Math.PI+.5,z=f(w)/Math.PI+.5;r.push(_,1-z)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const x=r[w+0],_=r[w+2],z=r[w+4],E=Math.max(x,_,z),C=Math.min(x,_,z);E>.9&&C<.1&&(x<.2&&(r[w+0]+=1),_<.2&&(r[w+2]+=1),z<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function p(w,x){const _=w*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const w=new b,x=new b,_=new b,z=new b,E=new ct,C=new ct,I=new ct;for(let y=0,M=0;y<o.length;y+=9,M+=6){w.set(o[y+0],o[y+1],o[y+2]),x.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),E.set(r[M+0],r[M+1]),C.set(r[M+2],r[M+3]),I.set(r[M+4],r[M+5]),z.copy(w).add(x).add(_).divideScalar(3);const T=m(z);v(E,M+0,w,T),v(C,M+2,x,T),v(I,M+4,_,T)}}function v(w,x,_,z){z<0&&w.x===1&&(r[x]=w.x-1),_.x===0&&_.z===0&&(r[x]=z/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.vertices,t.indices,t.radius,t.details)}}class Sn extends tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sn(t.radius,t.detail)}}class Es extends ea{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ea().fromJSON(s))}return this}}const qv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=ld(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,p;if(n&&(o=Jv(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Zo(o,r,e,a,c,p,0),r}};function ld(i,t,e,n,s){let o,r;if(s===l1(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Xh(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Xh(o,i[o],i[o+1],r);return r&&ua(r,r.next)&&(Ko(r),r=r.next),r}function ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ua(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&i1(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?jv(i,n,s,o):Zv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Kv(ms(i),t,e),Zo(i,t,e,n,s,o,2)):r===2&&$v(i,t,e,n,s,o):Zo(ms(i),t,e,n,s,o,1);break}}}function Zv(i){const t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&js(s,a,o,c,r,l,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jv(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ge(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Kc(p,g,t,e,n),w=Kc(v,m,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=f&&_&&_.z<=w;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&js(a,h,c,u,l,d,x.x,x.y)&&Ge(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&js(a,h,c,u,l,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&js(a,h,c,u,l,d,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&js(a,h,c,u,l,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kv(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!ua(s,o)&&hd(s,n,n.next,o)&&jo(s,o)&&jo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ko(n),Ko(n.next),n=i=o),n=n.next}while(n!==i);return ms(n)}function $v(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&r1(r,a)){let c=ud(r,a);r=ms(r,r.next),c=ms(c,c.next),Zo(r,t,e,n,s,o,0),Zo(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Jv(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=ld(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(o1(l));for(s.sort(Qv),o=0;o<s.length;o++)e=t1(s[o],e);return e}function Qv(i,t){return i.x-t.x}function t1(i,t){const e=e1(i,t);if(!e)return t;const n=ud(e,i);return ms(n,n.next),ms(e,e.next)}function e1(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&js(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),jo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&n1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function n1(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function i1(i,t,e,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s1(s)}function s1(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function js(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function r1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(jo(i,t)&&jo(t,i)&&c1(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||ua(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ua(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){const s=Or(Ge(i,t,e)),o=Or(Ge(i,t,n)),r=Or(Ge(e,n,i)),a=Or(Ge(e,n,t));return!!(s!==o&&r!==a||s===0&&Fr(i,e,t)||o===0&&Fr(i,n,t)||r===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function c1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){const e=new $c(i.i,i.x,i.y),n=new $c(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Xh(i,t,e,n){const s=new $c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l1(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class ki{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return ki.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Yh(t),qh(n,t);let r=t.length;e.forEach(Yh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,qh(n,e[c]);const a=qv.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Yh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vn extends we{constructor(t=new Es([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:h1;let x,_=!1,z,E,C,I;f&&(x=f.getSpacedPoints(h),_=!0,d=!1,z=f.computeFrenetFrames(h,!1),E=new b,C=new b,I=new b),d||(m=0,p=0,g=0,v=0);const y=a.extractPoints(l);let M=y.shape;const T=y.holes;if(!ki.isClockWise(M)){M=M.reverse();for(let tt=0,gt=T.length;tt<gt;tt++){const S=T[tt];ki.isClockWise(S)&&(T[tt]=S.reverse())}}const N=ki.triangulateShape(M,T),W=M;for(let tt=0,gt=T.length;tt<gt;tt++){const S=T[tt];M=M.concat(S)}function B(tt,gt,S){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(gt,S)}const D=M.length,k=N.length;function F(tt,gt,S){let Z,G,X;const K=tt.x-gt.x,Tt=tt.y-gt.y,St=S.x-tt.x,O=S.y-tt.y,P=K*K+Tt*Tt,J=K*O-Tt*St;if(Math.abs(J)>Number.EPSILON){const at=Math.sqrt(P),dt=Math.sqrt(St*St+O*O),vt=gt.x-Tt/at,Wt=gt.y+K/at,Ot=S.x-O/dt,Vt=S.y+St/dt,ue=((Ot-vt)*O-(Vt-Wt)*St)/(K*O-Tt*St);Z=vt+K*ue-tt.x,G=Wt+Tt*ue-tt.y;const It=Z*Z+G*G;if(It<=2)return new ct(Z,G);X=Math.sqrt(It/2)}else{let at=!1;K>Number.EPSILON?St>Number.EPSILON&&(at=!0):K<-Number.EPSILON?St<-Number.EPSILON&&(at=!0):Math.sign(Tt)===Math.sign(O)&&(at=!0),at?(Z=-Tt,G=K,X=Math.sqrt(P)):(Z=K,G=Tt,X=Math.sqrt(P/2))}return new ct(Z/X,G/X)}const L=[];for(let tt=0,gt=W.length,S=gt-1,Z=tt+1;tt<gt;tt++,S++,Z++)S===gt&&(S=0),Z===gt&&(Z=0),L[tt]=F(W[tt],W[S],W[Z]);const V=[];let H,st=L.concat();for(let tt=0,gt=T.length;tt<gt;tt++){const S=T[tt];H=[];for(let Z=0,G=S.length,X=G-1,K=Z+1;Z<G;Z++,X++,K++)X===G&&(X=0),K===G&&(K=0),H[Z]=F(S[Z],S[X],S[K]);V.push(H),st=st.concat(H)}for(let tt=0;tt<m;tt++){const gt=tt/m,S=p*Math.cos(gt*Math.PI/2),Z=g*Math.sin(gt*Math.PI/2)+v;for(let G=0,X=W.length;G<X;G++){const K=B(W[G],L[G],Z);Y(K.x,K.y,-S)}for(let G=0,X=T.length;G<X;G++){const K=T[G];H=V[G];for(let Tt=0,St=K.length;Tt<St;Tt++){const O=B(K[Tt],H[Tt],Z);Y(O.x,O.y,-S)}}}const wt=g+v;for(let tt=0;tt<D;tt++){const gt=d?B(M[tt],st[tt],wt):M[tt];_?(C.copy(z.normals[0]).multiplyScalar(gt.x),E.copy(z.binormals[0]).multiplyScalar(gt.y),I.copy(x[0]).add(C).add(E),Y(I.x,I.y,I.z)):Y(gt.x,gt.y,0)}for(let tt=1;tt<=h;tt++)for(let gt=0;gt<D;gt++){const S=d?B(M[gt],st[gt],wt):M[gt];_?(C.copy(z.normals[tt]).multiplyScalar(S.x),E.copy(z.binormals[tt]).multiplyScalar(S.y),I.copy(x[tt]).add(C).add(E),Y(I.x,I.y,I.z)):Y(S.x,S.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const gt=tt/m,S=p*Math.cos(gt*Math.PI/2),Z=g*Math.sin(gt*Math.PI/2)+v;for(let G=0,X=W.length;G<X;G++){const K=B(W[G],L[G],Z);Y(K.x,K.y,u+S)}for(let G=0,X=T.length;G<X;G++){const K=T[G];H=V[G];for(let Tt=0,St=K.length;Tt<St;Tt++){const O=B(K[Tt],H[Tt],Z);_?Y(O.x,O.y+x[h-1].y,x[h-1].x+S):Y(O.x,O.y,u+S)}}}$(),rt();function $(){const tt=s.length/3;if(d){let gt=0,S=D*gt;for(let Z=0;Z<k;Z++){const G=N[Z];ot(G[2]+S,G[1]+S,G[0]+S)}gt=h+m*2,S=D*gt;for(let Z=0;Z<k;Z++){const G=N[Z];ot(G[0]+S,G[1]+S,G[2]+S)}}else{for(let gt=0;gt<k;gt++){const S=N[gt];ot(S[2],S[1],S[0])}for(let gt=0;gt<k;gt++){const S=N[gt];ot(S[0]+D*h,S[1]+D*h,S[2]+D*h)}}n.addGroup(tt,s.length/3-tt,0)}function rt(){const tt=s.length/3;let gt=0;Et(W,gt),gt+=W.length;for(let S=0,Z=T.length;S<Z;S++){const G=T[S];Et(G,gt),gt+=G.length}n.addGroup(tt,s.length/3-tt,1)}function Et(tt,gt){let S=tt.length;for(;--S>=0;){const Z=S;let G=S-1;G<0&&(G=tt.length-1);for(let X=0,K=h+m*2;X<K;X++){const Tt=D*X,St=D*(X+1),O=gt+Z+Tt,P=gt+G+Tt,J=gt+G+St,at=gt+Z+St;ft(O,P,J,at)}}}function Y(tt,gt,S){c.push(tt),c.push(gt),c.push(S)}function ot(tt,gt,S){mt(tt),mt(gt),mt(S);const Z=s.length/3,G=w.generateTopUV(n,s,Z-3,Z-2,Z-1);yt(G[0]),yt(G[1]),yt(G[2])}function ft(tt,gt,S,Z){mt(tt),mt(gt),mt(Z),mt(gt),mt(S),mt(Z);const G=s.length/3,X=w.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);yt(X[0]),yt(X[1]),yt(X[3]),yt(X[1]),yt(X[2]),yt(X[3])}function mt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function yt(tt){o.push(tt.x),o.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return u1(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ta[s.type]().fromJSON(s)),new vn(n,t.options)}}const h1={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ct(o,r),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ct(r,1-c),new ct(l,1-u),new ct(d,1-g),new ct(v,1-f)]:[new ct(a,1-c),new ct(h,1-u),new ct(p,1-g),new ct(m,1-f)]}};function u1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wl extends tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wl(t.radius,t.detail)}}class yl extends tr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yl(t.radius,t.detail)}}class Sl extends we{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,p=new b,g=new ct;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const f=o+m/n*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let f=0;f<n;f++){const w=f+m,x=w,_=w+n+1,z=w+n+2,E=w+1;a.push(x,_,E),a.push(_,z,E)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bl extends we{constructor(t=new Es([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(r,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let p=d.shape;const g=d.holes;ki.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const w=g[m];ki.isClockWise(w)===!0&&(g[m]=w.reverse())}const v=ki.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const w=g[m];p=p.concat(w)}for(let m=0,f=p.length;m<f;m++){const w=p[m];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let m=0,f=v.length;m<f;m++){const w=v[m],x=w[0]+u,_=w[1]+u,z=w[2]+u;n.push(x,_,z),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return d1(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new bl(n,t.curveSegments)}}function d1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Jt extends we{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new b,d=new b,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const w=[],x=f/n;let _=0;f===0&&r===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let z=0;z<=e;z++){const E=z/e;u.x=-t*Math.cos(s+E*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(s+E*o)*Math.sin(r+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-x),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){const x=h[f][w+1],_=h[f][w],z=h[f+1][w],E=h[f+1][w+1];(f!==0||r>0)&&p.push(x,_,E),(f!==n-1||c<Math.PI)&&p.push(_,z,E)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends we{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new b,u=new b,d=new b;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;r.push(v,m,w),r.push(m,f,w)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class bn extends we{constructor(t=new Vo(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new b,c=new b,l=new ct;let h=new b;const u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function v(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),w(),f()}function m(x){h=t.getPointAt(x/e,h);const _=r.normals[x],z=r.binormals[x];for(let E=0;E<=s;E++){const C=E/s*Math.PI*2,I=Math.sin(C),y=-Math.cos(C);c.x=y*_.x+I*z.x,c.y=y*_.y+I*z.y,c.z=y*_.z+I*z.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const z=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),C=(s+1)*x+_,I=(s+1)*(x-1)+_;g.push(z,E,I),g.push(E,C,I)}}function w(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new bn(new ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class f1 extends qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class lt extends Zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class El extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class p1 extends El{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new ye,Zh=new b,jh=new b;class dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kh=new ye,Io=new b,Qa=new b;class m1 extends dd{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Io.setFromMatrixPosition(t.matrixWorld),n.position.copy(Io),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),Kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh)}}class Ke extends El{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new m1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class g1 extends dd{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v1 extends El{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new g1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$h(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$h();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $h(){return performance.now()}const Jh=new ye;class x1{constructor(t,e,n=0,s=1/0){this.ray=new Qo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(t,e=!0,n=[]){return Jc(t,this,n,e),n.sort(Qh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Jc(t[s],this,n,e);return n.sort(Qh),n}}function Qh(i,t){return i.distance-t.distance}function Jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Jc(o[r],t,e,!0)}}class tu{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(sn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _1 extends Ms{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);const pd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class go{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const M1=new pl(-1,1,1,-1,0,1);class w1 extends we{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const y1=new w1;class Tl{constructor(t){this._mesh=new A(y1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class S1 extends go{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qo.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Tl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class eu extends go{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class b1 extends go{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class E1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new S1(pd),this.copyPass.material.blending=wi,this.clock=new fd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}eu!==void 0&&(r instanceof eu?n=!0:r instanceof b1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class T1 extends go{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ct}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const A1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class lo extends go{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new Ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(o,r,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Qn(o,r,{type:yi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Qn(o,r,{type:yi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}const a=A1;this.highPassUniforms=qo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=pd;this.copyUniforms=qo.clone(h.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:En,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ct,this.oldClearAlpha=1,this.basic=new Ee,this.fsQuad=new Tl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=lo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=lo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}lo.BlurDirectionX=new ct(1,0);lo.BlurDirectionY=new ct(0,1);const C1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class P1 extends go{constructor(){super();const t=C1;this.uniforms=qo.clone(t.uniforms),this.material=new f1({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Tl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Au&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function We(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bo(i,t,e=0){let n=i*374761393+t*668265263+e*1442695041|0;return n=n^n>>>13|0,n=Math.imul(n,1274126177),((n^n>>>16)>>>0)/4294967296}function Br(i,t,e,n,s=0){const o=(i%e+e)%e,r=(t%n+n)%n;return Bo(o,r,s)}function na(i){return i*i*i*(i*(i*6-15)+10)}function to(i,t,e){return i+(t-i)*e}function ce(i,t,e){return i<t?t:i>e?e:i}function Lo(i,t,e){const n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)}function At(i,t,e){return i*(1-e)+t*e}function md(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),o=na(i-n),r=na(t-s),a=Bo(n,s,e),c=Bo(n+1,s,e),l=Bo(n,s+1,e),h=Bo(n+1,s+1,e);return to(to(a,c,o),to(l,h,o),r)}function R1(i,t,e,n,s=0){const o=Math.floor(i),r=Math.floor(t),a=na(i-o),c=na(t-r),l=Br(o,r,e,n,s),h=Br(o+1,r,e,n,s),u=Br(o,r+1,e,n,s),d=Br(o+1,r+1,e,n,s);return to(to(l,h,a),to(u,d,a),c)}function Mi(i,t,e=5,n=2.02,s=.5,o=0){let r=0,a=.5,c=1,l=0;for(let h=0;h<e;h++)r+=a*md(i*c,t*c,o+h*31),l+=a,c*=n,a*=s;return r/l}function Dn(i,t,e=4,n=5,s=.5,o=0){let r=0,a=.5,c=e,l=0;for(let h=0;h<n;h++)r+=a*R1(i*c,t*c,c,c,o+h*53),l+=a,c*=2,a*=s;return r/l}function I1(i,t,e=4,n=0){let s=0,o=.5,r=1,a=0;for(let c=0;c<e;c++){const l=md(i*r,t*r,n+c*47),h=1-Math.abs(l*2-1);s+=o*h*h,a+=o,r*=2.08,o*=.5}return s/a}function L1(i,t,e=5,n=.35,s=0){const o=Mi(i+1.7,t+9.2,3,2,.5,s+11)-.5,r=Mi(i+8.3,t+2.8,3,2,.5,s+29)-.5;return Mi(i+n*o,t+n*r,e,2.02,.5,s)}function Tn(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function $e(i,{color:t=!1,repeat:e=1,clampEdge:n=!1}={}){const s=new zn(i);return s.wrapS=n?$n:fs,s.wrapT=n?$n:fs,s.repeat.set(e,e),s.anisotropy=8,s.colorSpace=t?ke:si,s.needsUpdate=!0,s}function vo(i,t,e=3){const n=Tn(t,t),s=n.getContext("2d"),o=s.createImageData(t,t),r=o.data,a=(c,l)=>i[(l+t)%t*t+(c+t)%t];for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=a(l-1,c-1),u=a(l,c-1),d=a(l+1,c-1),p=a(l-1,c),g=a(l+1,c),v=a(l-1,c+1),m=a(l,c+1),f=a(l+1,c+1),w=(d+2*g+f-(h+2*p+v))*e,x=(v+2*m+f-(h+2*u+d))*e,_=1,z=1/Math.sqrt(w*w+x*x+_*_),E=(c*t+l)*4;r[E]=Math.round((-w*z*.5+.5)*255),r[E+1]=Math.round((-x*z*.5+.5)*255),r[E+2]=Math.round((_*z*.5+.5)*255),r[E+3]=255}return s.putImageData(o,0,0),n}function D1(){const t=Tn(512),e=Tn(512),n=t.getContext("2d"),s=e.getContext("2d"),o=n.createImageData(512,512),r=s.createImageData(512,512),a=new Float32Array(512*512),c=We(4109);for(let l=0;l<512;l++){const h=l/512;for(let u=0;u<512;u++){const d=u/512,p=l*512+u,g=p*4,v=Dn(d,h,4,4,.5,13),m=Dn(d,h,32,3,.55,77),f=c(),w=(v-.5)*.9,x=.5+.5*Math.sin((h*9+d*1+w)*Math.PI*2),_=Math.pow(x,1.15),z=_*.18+v*.42+m*.4;a[p]=z;let E=232+(v-.5)*20+(_-.5)*7+(m-.5)*14,C=216+(v-.5)*18+(_-.5)*6+(m-.5)*13,I=186+(v-.5)*16+(_-.5)*5+(m-.5)*12;f>.992?(E+=20,C+=18,I+=16):f<.014&&(E-=24,C-=22,I-=20),o.data[g]=ce(E,0,255),o.data[g+1]=ce(C,0,255),o.data[g+2]=ce(I,0,255),o.data[g+3]=255;const y=f>.985?95:ce(202+(m-.5)*40-_*10,130,244);r.data[g]=y,r.data[g+1]=y,r.data[g+2]=y,r.data[g+3]=255}}return n.putImageData(o,0,0),s.putImageData(r,0,0),{map:$e(t,{color:!0}),normalMap:$e(vo(a,512,1.05)),roughnessMap:$e(e)}}function U1(){const t=Tn(512),e=Tn(512),n=t.getContext("2d"),s=e.getContext("2d"),o=n.createImageData(512,512),r=s.createImageData(512,512),a=new Float32Array(512*512);for(let c=0;c<512;c++){const l=c/512;for(let h=0;h<512;h++){const u=h/512,d=c*512+h,p=d*4,g=Dn(u,l,4,5,.52,203),v=Dn(u,l,12,4,.55,317),m=.5+.5*Math.sin((l*8+g*1.9)*Math.PI*2),f=Math.pow(1-Math.abs(Dn(u,l,8,4,.5,419)*2-1),6),w=ce(g*.5+v*.25+m*.25-f*.35,0,1);a[d]=w;const x=gd(.45,.85,g);let _=At(92,134,w)+x*14-f*46,z=At(89,126,w)+x*10-f*44,E=At(86,118,w)+x*2-f*40;const C=ce((v-.58)*2.2*g,0,.45);_=At(_,78,C),z=At(z,96,C),E=At(E,58,C),o.data[p]=ce(_,0,255),o.data[p+1]=ce(z,0,255),o.data[p+2]=ce(E,0,255),o.data[p+3]=255;const I=ce(165+(1-w)*65+f*25,115,250);r.data[p]=I,r.data[p+1]=I,r.data[p+2]=I,r.data[p+3]=255}}return n.putImageData(o,0,0),s.putImageData(r,0,0),{map:$e(t,{color:!0}),normalMap:$e(vo(a,512,4.8)),roughnessMap:$e(e)}}function gd(i,t,e){const n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)}function z1(){const t=Tn(512),e=t.getContext("2d"),n=e.createImageData(512,512),s=new Float32Array(512*512),o=We(9907);for(let r=0;r<512;r++){const a=r/512;for(let c=0;c<512;c++){const l=c/512,h=r*512+c,u=h*4,d=Dn(l,a,4,4,.5,521),p=Dn(l,a,16,3,.55,613),g=d*.55+p*.45;s[h]=g;const v=At(48,92,d)+(p-.5)*28,m=At(84,134,d)+(p-.5)*34,f=At(34,56,d)+(p-.5)*18;n.data[u]=ce(v,0,255),n.data[u+1]=ce(m,0,255),n.data[u+2]=ce(f,0,255),n.data[u+3]=255}}e.putImageData(n,0,0);for(let r=0;r<6500;r++){const a=o()*512,c=o()*512,l=4+o()*9,h=(o()-.5)*1.4-Math.PI/2,u=o();e.strokeStyle=u>.72?`rgba(130, 165, 68, ${.35+o()*.35})`:u>.25?`rgba(68, 118, 44, ${.3+o()*.4})`:`rgba(42, 74, 30, ${.35+o()*.3})`,e.lineWidth=.8+o()*1.1,e.beginPath(),e.moveTo(a,c),e.lineTo(a+Math.cos(h)*l,c+Math.sin(h)*l),e.stroke()}return{map:$e(t,{color:!0}),normalMap:$e(vo(s,512,3))}}function nu({baseColor:i=[148,114,82],plankCount:t=8,seed:e=881}={}){const s=Tn(512),o=Tn(512),r=s.getContext("2d"),a=o.getContext("2d"),c=r.createImageData(512,512),l=a.createImageData(512,512),h=new Float32Array(512*512),u=We(e),d=Array.from({length:t},()=>(u()-.5)*28),p=Array.from({length:t},()=>u()*10);for(let g=0;g<512;g++){const v=g/512,m=v*t,f=Math.floor(m)%t,w=m-Math.floor(m),x=w<.045||w>.955?1:0,_=Math.min(w,1-w)*18,z=ce(_,0,1);for(let E=0;E<512;E++){const C=E/512,I=g*512+E,y=I*4,M=Dn(C+p[f],v*.25+f*.37,4,3,.5,e+f*7),T=Dn(C*.5+p[f],v*8+f*.7,4,3,.5,e+173),R=Dn(C*2,v*16,8,2,.5,e+101),N=.5+.5*Math.sin((w*4.5+(M-.5)*1.1)*Math.PI*2),W=Dn(C,v,4,3,.5,e+211),B=x?.05:ce((N*.18+T*.36+R*.26+M*.2)*z,.12,1);h[I]=B;const D=d[f]*.85+(T-.5)*20+(N-.5)*9+(R-.5)*10+(W-.5)*14,k=gd(.55,.92,W)*.24;let F=i[0]+D,L=i[1]+D*.9,V=i[2]+D*.78;F=At(F,166,k),L=At(L,156,k),V=At(V,142,k),x&&(F*=.32,L*=.3,V*=.28),c.data[y]=ce(F,0,255),c.data[y+1]=ce(L,0,255),c.data[y+2]=ce(V,0,255),c.data[y+3]=255;const H=x?245:ce(185+(1-T)*34+k*40,145,240);l.data[y]=H,l.data[y+1]=H,l.data[y+2]=H,l.data[y+3]=255}}return r.putImageData(c,0,0),a.putImageData(l,0,0),{map:$e(s,{color:!0}),normalMap:$e(vo(h,512,1.9)),roughnessMap:$e(o)}}function N1(){const t=Tn(256),e=t.getContext("2d"),n=e.createImageData(256,256),s=new Float32Array(256*256);for(let o=0;o<256;o++){const r=o/256;for(let a=0;a<256;a++){const c=a/256,l=o*256+a,h=l*4,u=Dn(c,r,4,4,.5,1301),d=Dn(c,r*.25,16,3,.5,1409),p=Math.sin((r*20+Math.sin(c*Math.PI*2)*.15+u*.4)*Math.PI*2),g=Math.pow(ce(p*.5+.5,0,1),3.2),v=ce(.35+g*.45+d*.2,0,1);s[l]=v;const m=At(106,152,g*.6+u*.4)+(d-.5)*18,f=At(94,134,g*.6+u*.4)+(d-.5)*16,w=At(80,112,g*.6+u*.4)+(d-.5)*14;n.data[h]=ce(m,0,255),n.data[h+1]=ce(f,0,255),n.data[h+2]=ce(w,0,255),n.data[h+3]=255}}return e.putImageData(n,0,0),{map:$e(t,{color:!0}),normalMap:$e(vo(s,256,4.5))}}function F1(){const t=Tn(512),e=t.getContext("2d"),n=We(3371);e.fillStyle="#735837",e.fillRect(0,0,512,512);const s=new Float32Array(512*512),o=9;for(let a=0;a<o;a++){const c=a/o*512,l=512/o*1.45,h=e.createLinearGradient(0,c,0,c+l*.35);h.addColorStop(0,"rgba(30,20,10,0.65)"),h.addColorStop(1,"rgba(30,20,10,0)"),e.fillStyle=h,e.fillRect(0,c,512,l*.35);for(let u=0;u<650;u++){const d=n()*512,p=c+n()*14,g=(n()-.5)*14,v=l*(.7+n()*.45),m=n(),f=Math.round(At(122,188,m)),w=Math.round(At(92,146,m)),x=Math.round(At(50,84,m));e.strokeStyle=`rgb(${f},${w},${x})`,e.lineWidth=1.1+n()*1.8,e.beginPath(),e.moveTo(d,p),e.quadraticCurveTo(d+g*.4,p+v*.5,d+g,p+v),e.stroke()}}const r=e.getImageData(0,0,512,512).data;for(let a=0;a<512*512;a++)s[a]=(r[a*4]*.5+r[a*4+1]*.4+r[a*4+2]*.1)/255;return{map:$e(t,{color:!0}),normalMap:$e(vo(s,512,3.8))}}function O1(){const e=Tn(512,1024),n=e.getContext("2d"),s=We(7727);n.clearRect(0,0,512,1024);const o=512*.5;for(let c=0;c<42;c++){const l=c/41,h=1024*(.97-l*.94),u=Math.sin(Math.pow(l,.72)*Math.PI)*.94+.08*(1-l),d=512*.48*u,p=(1-l*.48)*14.5+4.5;for(const g of[-1,1]){const v=.88+s()*.2,m=d*v,f=-m*(.42+l*.62)+(s()-.5)*10,w=o+g*m*(.95-l*.22),x=h+f,_=o+g*m*.48,z=h+f*.22-4,E=(s()-.5)*18,C=ce(42+E+l*14,24,98),I=ce(96+E*1.1+l*12,62,152),y=ce(28+l*8,16,62),M=ce(C+38+s()*14,0,175),T=ce(I+34+s()*10,0,190),R=ce(y+8,0,82),N=n.createLinearGradient(o,h,w,x);N.addColorStop(0,`rgb(${Math.round(C)},${Math.round(I)},${Math.round(y)})`),N.addColorStop(.68,`rgb(${Math.round(At(C,M,.72))},${Math.round(At(I,T,.72))},${Math.round(At(y,R,.72))})`),N.addColorStop(1,`rgb(${Math.round(M)},${Math.round(T)},${Math.round(R)})`),n.fillStyle=N,n.beginPath(),n.moveTo(o,h+p*.55),n.quadraticCurveTo(_,z+p*.52,w,x),n.quadraticCurveTo(_,z-p*.32,o,h-p*.45),n.closePath(),n.fill(),n.strokeStyle="rgba(148, 182, 82, 0.34)",n.lineWidth=1.1,n.beginPath(),n.moveTo(o,h),n.quadraticCurveTo(_,z+1,w,x),n.stroke()}}const r=n.createLinearGradient(o,1024,o,0);return r.addColorStop(0,"#8d9242"),r.addColorStop(.5,"#7e9938"),r.addColorStop(1,"#9ab246"),n.strokeStyle=r,n.lineWidth=9,n.lineCap="round",n.beginPath(),n.moveTo(o,1024*.99),n.lineTo(o,1024*.03),n.stroke(),$e(e,{color:!0,clampEdge:!0})}function B1(){const t=Tn(256),e=t.getContext("2d");e.clearRect(0,0,256,256);const n=e.createLinearGradient(256*.5,256*.96,256*.5,256*.06);n.addColorStop(0,"#1f5422"),n.addColorStop(.55,"#3b7f2f"),n.addColorStop(1,"#68a13b"),e.fillStyle=n,e.beginPath(),e.moveTo(256*.5,256*.96),e.bezierCurveTo(256*.08,256*.72,256*.05,256*.25,256*.5,256*.05),e.bezierCurveTo(256*.95,256*.25,256*.92,256*.72,256*.5,256*.96),e.fill(),e.strokeStyle="rgba(130, 178, 72, 0.45)",e.lineWidth=3,e.beginPath(),e.moveTo(256*.5,256*.95),e.lineTo(256*.5,256*.08),e.stroke(),e.lineWidth=1.4;for(let s=1;s<=7;s++){const o=s/8,r=256*(.88-o*.7),a=Math.sin(o*Math.PI)*256*.36;for(const c of[-1,1])e.beginPath(),e.moveTo(256*.5,r),e.quadraticCurveTo(256*.5+c*a*.5,r-10,256*.5+c*a,r-22),e.stroke()}return $e(t,{color:!0,clampEdge:!0})}function k1(i="rgba(255,255,255,1)",t="rgba(255,235,190,0.45)",e="rgba(255,180,100,0)"){const s=Tn(128),o=s.getContext("2d"),r=o.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,i),r.addColorStop(.32,t),r.addColorStop(1,e),o.fillStyle=r,o.fillRect(0,0,128,128),$e(s,{color:!0,clampEdge:!0})}function G1(){const t=Tn(256),e=t.getContext("2d");e.fillStyle="#f6efe2",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=2)e.fillStyle=n%4===0?"rgba(218,204,182,0.22)":"rgba(255,252,246,0.22)",e.fillRect(n,0,1,256),e.fillRect(0,n,256,1);return $e(t,{color:!0,repeat:2})}const Kn=190,H1=256,q={cabana:new b(-6.8,0,6.2),campfire:new b(3.6,0,9.4),dinner:new b(-10.2,0,12.2),photoStation:new b(12.8,0,9.8),sunflowerField:new b(14.8,0,-2.5),pierStart:new b(-1.4,0,15.6),pierEnd:new b(-4.4,0,33.6),boat:new b(2.8,0,27.6),overlook:new b(-10.8,0,-10.2),clockTower:new b(-1.2,0,-2.5),ferrisWheel:new b(25.8,0,5.8),villa:new b(20.5,0,19.5),sunsetPlain:new b(-24.8,0,2.8),sunsetBench:new b(-21.8,0,7.6),loveSwing:new b(-27.2,0,.2),starlightPlain:new b(3.2,0,-21),sandbarTip:new b(29,0,8.5),beachSpawn:new b(.35,0,12.65),pierSpawn:new b(-3.34,1.08,27.24)};function ze(i,t,e,n,s,o,r=0){const a=i-e,c=t-n,l=Math.cos(r),h=Math.sin(r),u=(a*l+c*h)/s,d=(-a*h+c*l)/o;return Math.exp(-(u*u+d*d))}function vd(i,t,e,n,s,o){const r=s-e,a=o-n,c=i-e,l=t-n,h=r*r+a*a,u=h>0?ce((c*r+l*a)/h,0,1):0,d=e+r*u,p=n+a*u;return{dist:Math.hypot(i-d,t-p),t:u}}const Zr=[new b(8.2,0,9),new b(9.4,0,4.6),new b(8.4,0,-1.2),new b(5.6,0,-6.8),new b(.8,0,-10.4),new b(-5.2,0,-11.6),new b(-9.4,0,-10.8),new b(-10.8,0,-10.2)];function tc(i,t){let e=999;for(let n=0;n<Zr.length-1;n++){const s=Zr[n],o=Zr[n+1],r=vd(i,t,s.x,s.z,o.x,o.z).dist;r<e&&(e=r)}return e}function te(i,t){const e=i+(Mi(i*.032+3.1,t*.032-2.4,3,2,.5,19)-.5)*9.5,n=t+(Mi(i*.032-7.3,t*.032+4.8,3,2,.5,53)-.5)*9.5,s=Math.hypot(e*.94,n*1.06),r=-13.5+Math.exp(-(s*s)/(58*58))*8.2,a=ze(e,n,-2.5,-2.5,28.5,23,.22)*8.6,c=ze(e,n,-16.5,8.2,13.5,11.2,-.35)*6,l=ze(e,n,15.2,3.6,14.5,10.2,.3)*5.2,h=ze(i,t,24.5,7.2,11.2,4.4,-.22)*4.9,u=ze(e,n,1.8,21.2,16.5,10.8,.08)*7.8,d=ze(e,n,-11.5,-13.2,14,10.5,-.28)*7.8,p=I1(i*.065+1.2,t*.065-2.1,4,83)*2.8*ze(e,n,-12.5,-14.2,14,11),g=ze(e,n,11.2,-9.8,11.2,9.2,.3)*4.2,v=(L1(i*.045,t*.045,4,.45,127)-.48)*1.9,m=(Mi(i*.14,t*.14,3,2,.5,211)-.5)*.32;let f=r+a+c+l+h+d+p+g-u;const w=Lo(-6,3,f);f+=(v+m)*(.28+.72*w);const x=ze(i,t,18,26,14,9,.5)*3.1,_=ze(i,t,-24,24,11,8.5,-.4)*2.7,z=ze(i,t,34,-10,12,9,.2)*2.9,E=1-Lo(-1.5,1,f);f+=(x+_+z)*E;const C=ze(i,t,-1.2,8.8,11.8,6.2,.08);f=At(f,1.48,C*.78);const I=ze(i,t,q.cabana.x,q.cabana.z,6.8,5.8,.15);f=At(f,1.72,I*.94);const y=ze(i,t,q.campfire.x,q.campfire.z,5.6,5.2);f=At(f,1.24,y*.94);const M=ze(i,t,q.dinner.x,q.dinner.z,4.2,3.8);f=At(f,1.28,M*.92);const T=ze(i,t,q.photoStation.x,q.photoStation.z,4.2,3.8);f=At(f,1.32,T*.92);const R=ze(i,t,q.sunflowerField.x,q.sunflowerField.z,7.6,6.2,-.2);f=At(f,2.75,R*.72);const N=ze(i,t,q.ferrisWheel.x,q.ferrisWheel.z,6.2,5.2,-.15);f=At(f,1.38,N*.92);const W=ze(i,t,q.sunsetPlain.x,q.sunsetPlain.z,10.6,8.8,.15);f=At(f,2.75,W*.96);const B=ze(i,t,q.sunsetPlain.x,q.sunsetPlain.z,6.8,5.8,.15);f=At(f,2.75,B*.92);const D=ze(i,t,q.starlightPlain.x,q.starlightPlain.z,10.5,8.4,-.1);f=At(f,2.95,D*.96);const k=ze(i,t,q.starlightPlain.x,q.starlightPlain.z,6.6,5.4,-.1);f=At(f,2.95,k*.92);const F=ze(i,t,q.clockTower.x,q.clockTower.z,6.2,5.8);f=At(f,3.25,F*.94);const L=ze(i,t,q.overlook.x,q.overlook.z,5.8,5.2);f=At(f,7.6,L*.95);const V=ze(i,t,q.overlook.x-1.2,q.overlook.z-3,4.4,3);f=At(f,7.45,V*.85);const H=vd(i,t,q.pierStart.x,q.pierStart.z,q.pierEnd.x,q.pierEnd.z);if(H.dist<6.5){const $=(1-Lo(1.8,6.5,H.dist))*.72,rt=At(.65,-2.55,H.t);f=At(f,Math.min(f,rt+.35),$*Lo(0,.35,H.t+.1))}const st=Math.hypot(i,t),wt=1-Lo(75,Kn*.88,st);return f=At(-14.5,f,wt),f<-.5&&(f+=(Mi(i*.09,t*.09,2,2,.5,909)-.5)*.35),f}function Wo(i,t,e=.25){const n=te(i-e,t),s=te(i+e,t),o=te(i,t-e),r=te(i,t+e);return new b(n-s,2*e,o-r).normalize()}function V1(){const i=H1,t=new Float32Array(i*i*4),e=Kn*2;for(let s=0;s<i;s++){const r=(s/(i-1)-.5)*e;for(let a=0;a<i;a++){const l=(a/(i-1)-.5)*e,h=te(l,r),u=Wo(l,r,.5),d=(s*i+a)*4;t[d]=h,t[d+1]=u.x,t[d+2]=u.y,t[d+3]=u.z}}const n=new id(t,i,i,Vn,Jn);return n.magFilter=Hn,n.minFilter=Hn,n.wrapS=$n,n.wrapT=$n,n.needsUpdate=!0,n}function W1(i){const e=new rn(Kn*2,Kn*2,230,230);e.rotateX(-Math.PI/2);const n=e.attributes.position;for(let c=0;c<n.count;c++){const l=n.getX(c)/Kn,h=n.getZ(c)/Kn,u=Math.sign(l)*Math.pow(Math.abs(l),1.48)*Kn,d=Math.sign(h)*Math.pow(Math.abs(h),1.48)*Kn,p=te(u,d);n.setXYZ(c,u,p,d)}e.computeVertexNormals();const s={uSandMap:{value:i.sand.map},uSandNormal:{value:i.sand.normalMap},uGrassMap:{value:i.grass.map},uRockMap:{value:i.rock.map},uTime:{value:0},uSunIntensity:{value:1},uSunDir:{value:new b(-.7,.35,-.5).normalize()}},o=new lt({color:16777215,roughness:.92,metalness:0,normalMap:i.sand.normalMap,normalScale:new ct(.18,.18)}),r=e.attributes.uv;for(let c=0;c<n.count;c++)r.setXY(c,n.getX(c)*.22,n.getZ(c)*.22);r.needsUpdate=!0,o.onBeforeCompile=c=>{Object.assign(c.uniforms,s),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        uniform sampler2D uSandMap;
        uniform sampler2D uGrassMap;
        uniform sampler2D uRockMap;
        uniform float uTime;
        uniform float uSunIntensity;
        uniform vec3 uSunDir;

        float tHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float tNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x),
            mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        // Crisp animated sunlight caustics on shallow submerged seabed
        float causticPattern(vec2 p, float t) {
          vec2 a = p * 0.42 + vec2(t * 0.14, t * 0.08);
          vec2 b = p * 0.56 - vec2(t * 0.11, -t * 0.13);
          float n1 = abs(tNoise(a) * 2.0 - 1.0);
          float n2 = abs(tNoise(b) * 2.0 - 1.0);
          float c = pow(1.0 - min(n1, n2), 3.6);
          return c;
        }`).replace("#include <map_fragment>",`
        vec2 sandUV = vWorldPos.xz * 0.16;
        vec2 sandUV2 = vWorldPos.xz * 0.043 + vec2(0.37, 0.71);
        vec3 sandCol = mix(
          texture2D(uSandMap, sandUV).rgb,
          texture2D(uSandMap, sandUV2).rgb,
          0.35
        );

        vec2 grassUV = vWorldPos.xz * 0.13;
        vec2 grassUV2 = vWorldPos.xz * 0.037 + vec2(0.19, 0.53);
        vec3 grassCol = mix(
          texture2D(uGrassMap, grassUV).rgb,
          texture2D(uGrassMap, grassUV2).rgb,
          0.38
        );

        // Triplanar rock projection so cliff faces never smear vertically
        vec3 an = pow(abs(vWorldNorm), vec3(4.0));
        an /= max(dot(an, vec3(1.0)), 0.0001);
        vec3 rockX = texture2D(uRockMap, vWorldPos.zy * 0.14).rgb;
        vec3 rockY = texture2D(uRockMap, vWorldPos.xz * 0.14).rgb;
        vec3 rockZ = texture2D(uRockMap, vWorldPos.xy * 0.14).rgb;
        vec3 rockCol = rockX * an.x + rockY * an.y + rockZ * an.z;

        float h = vWorldPos.y;
        float slope = 1.0 - clamp(vWorldNorm.y, 0.0, 1.0);
        float macroNoise = (tNoise(vWorldPos.xz * 0.09) - 0.5) * 0.95;

        // Elevation-based lush tropical grass transition above sandy beach
        float grassMask = smoothstep(1.55, 2.85, h + macroNoise) * (1.0 - smoothstep(0.24, 0.48, slope));

        // Darker sun-warmed coastal soil & moss tint right at higher ridge
        float ridgeMoss = smoothstep(4.5, 9.0, h);
        grassCol = mix(grassCol, grassCol * vec3(0.76, 0.92, 0.72), ridgeMoss * 0.55);

        // Slight dry golden olive tint near beach scrub boundary
        float scrubEdge = smoothstep(1.25, 2.2, h + macroNoise) * (1.0 - smoothstep(2.3, 3.6, h + macroNoise));
        grassCol = mix(grassCol, grassCol * vec3(1.16, 1.06, 0.80), scrubEdge * 0.45);

        // Coastal granite cliffs on steep slopes & rocky shoreline outcrops
        float rockMask = smoothstep(0.28, 0.48, slope + (tNoise(vWorldPos.xz * 0.25) - 0.5) * 0.08);
        // Dark mossy wet base along rocky shorelines
        float shoreRockDark = 1.0 - smoothstep(-0.3, 1.4, h);
        rockCol *= mix(1.0, 0.52, shoreRockDark * 0.65);

        // Combine sand -> grass -> cliff rock
        vec3 baseCol = mix(sandCol, grassCol, grassMask);
        baseCol = mix(baseCol, rockCol, rockMask);

        // Wet darkened wave-wash sand band (smoothly tracking wave height)
        float swash = sin(uTime * 1.15 + tNoise(vWorldPos.xz * 0.08) * 3.0) * 0.16;
        float wetMask = 1.0 - smoothstep(0.12 + swash, 0.92 + swash * 0.5, h);
        baseCol *= mix(1.0, 0.58, wetMask * (1.0 - rockMask * 0.45));

        // Submerged seabed color: warm pale coral sand with animated turquoise caustics
        if (h < 0.25) {
          float depth = clamp(-h, 0.0, 12.0);
          vec3 submergedTint = mix(vec3(0.92, 0.98, 0.95), vec3(0.18, 0.54, 0.62), smoothstep(0.0, 5.5, depth));
          baseCol *= submergedTint;
          float caust = causticPattern(vWorldPos.xz, uTime);
          float caustFade = smoothstep(-0.05, 0.65, depth) * (1.0 - smoothstep(3.0, 7.2, depth));
          baseCol += vec3(0.24, 0.42, 0.40) * caust * caustFade * clamp(uSunIntensity, 0.0, 1.2);
        }

        // Subtle warm ambient occlusion in crevices & lower ridge bowls
        float ao = mix(0.86, 1.0, smoothstep(-1.0, 4.0, h) * 0.5 + 0.5);
        diffuseColor.rgb = baseCol * ao;
        `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float hR = vWorldPos.y;
        float wetR = 1.0 - smoothstep(0.05, 0.88, hR);
        float grassR = smoothstep(1.55, 2.85, hR) * (1.0 - smoothstep(0.24, 0.48, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0)));
        roughnessFactor = mix(0.89, 0.97, grassR);
        roughnessFactor = mix(roughnessFactor, 0.14, wetR);
        `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Fade sand ripple normal out on grass & steep cliff rock so hills never look corduroyed
        float nSlope = 1.0 - clamp(vWorldNorm.y, 0.0, 1.0);
        float sandOnly = (1.0 - smoothstep(1.5, 2.4, vWorldPos.y)) * (1.0 - smoothstep(0.14, 0.30, nSlope));
        normal = normalize(mix(nonPerturbedNormal, normal, sandOnly * 0.65));
        `)};const a=new A(e,o);return a.receiveShadow=!0,a.castShadow=!0,a.name="IslandTerrain",{mesh:a,uniforms:s,heightmap:V1()}}function X1(){const i={uTime:{value:0},uSunDir:{value:new b(-.78,.19,-.58).normalize()},uMoonDir:{value:new b(.45,.36,-.82).normalize()},uZenithColor:{value:new Ct("#2764a6")},uMidColor:{value:new Ct("#6ba6cf")},uHorizonColor:{value:new Ct("#ffd09e")},uSunColor:{value:new Ct("#ffdfb0")},uCloudLight:{value:new Ct("#fff1dc")},uCloudShade:{value:new Ct("#8094b0")},uCloudDensity:{value:.46},uStarAmount:{value:0},uMoonAmount:{value:0},uSunDiscIntensity:{value:1}},t=new qe({uniforms:i,side:_n,depthWrite:!1,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorldDir;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uMoonDir;
      uniform vec3 uZenithColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uCloudLight;
      uniform vec3 uCloudShade;
      uniform float uCloudDensity;
      uniform float uStarAmount;
      uniform float uMoonAmount;
      uniform float uSunDiscIntensity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float hash3(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += a * noise2(p);
          p = rot * p * 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float elev = clamp(dir.y, -0.25, 1.0);
        float hT = clamp(dir.y, 0.0, 1.0);

        // Multi-stop smooth atmospheric gradient
        vec3 sky = mix(uHorizonColor, uMidColor, pow(hT, 0.42));
        sky = mix(sky, uZenithColor, pow(hT, 1.15));

        // Subtle warm Mie scattering haze around the sun direction
        float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
        float sunGlowWide = pow(sunCos, 6.0) * 0.42;
        float sunGlowTight = pow(sunCos, 64.0) * 0.85;
        float horizonBoost = exp(-abs(dir.y) * 5.2);
        sky += uSunColor * (sunGlowWide * (0.45 + horizonBoost * 0.85) + sunGlowTight) * uSunDiscIntensity;

        // Crisp glowing solar disc
        float sunDisc = smoothstep(0.99905, 0.99962, dot(dir, normalize(uSunDir)));
        sky += uSunColor * sunDisc * 4.5 * uSunDiscIntensity;

        // Moon disc + gentle silvery halo at dusk/night
        if (uMoonAmount > 0.01) {
          vec3 md = normalize(uMoonDir);
          float moonCos = max(dot(dir, md), 0.0);
          float moonHalo = pow(moonCos, 16.0) * 0.25 + pow(moonCos, 90.0) * 0.45;
          float moonDisc = smoothstep(0.99925, 0.99952, dot(dir, md));
          float moonCrater = 0.88 + 0.12 * noise2(dir.xy * 110.0);
          sky += vec3(0.66, 0.78, 0.98) * moonHalo * uMoonAmount;
          sky += vec3(0.95, 0.97, 1.0) * moonDisc * moonCrater * 2.4 * uMoonAmount;
        }

        // Twinkling starfield + subtle diagonal Milky Way band
        if (uStarAmount > 0.01 && dir.y > 0.01) {
          float starFade = smoothstep(0.02, 0.28, dir.y) * uStarAmount;
          vec3 sp = dir * 185.0;
          vec3 cell = floor(sp);
          vec3 local = fract(sp) - 0.5;
          float rnd = hash3(cell);
          if (rnd > 0.968) {
            float d = length(local);
            float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + rnd * 4.0) + rnd * 90.0);
            float star = smoothstep(0.24, 0.02, d) * pow((rnd - 0.968) / 0.032, 0.65);
            vec3 starCol = mix(vec3(0.82, 0.89, 1.0), vec3(1.0, 0.92, 0.78), hash3(cell + 17.0));
            sky += starCol * star * twinkle * starFade * 1.9;
          }
          // Soft Milky Way glow
          float mwDist = abs(dot(dir, normalize(vec3(0.42, 0.32, 0.85))));
          float mwBand = exp(-mwDist * mwDist * 18.0);
          float mwDust = fbm(dir.xz * 4.5 + dir.y * 2.2);
          sky += vec3(0.32, 0.42, 0.64) * mwBand * mwDust * 0.22 * starFade;
        }

        // Volumetric-feeling layered tropical clouds projected onto high curved dome
        if (dir.y > 0.018 && uCloudDensity > 0.01) {
          vec2 cUV = dir.xz / (dir.y + 0.14);
          float wind = uTime * 0.012;
          float nLow = fbm(cUV * 1.18 + vec2(wind, -wind * 0.45));
          float nDetail = fbm(cUV * 2.8 + vec2(wind * 1.4 + 3.2, wind * 0.3));
          float clouds = smoothstep(1.0 - uCloudDensity - 0.14, 1.0 - uCloudDensity + 0.34, nLow * 0.76 + nDetail * 0.28);

          // High wispy cirrus streaks
          float cirrus = smoothstep(0.54, 0.88, fbm(cUV * vec2(1.9, 0.7) + vec2(wind * 0.6, 4.1)));
          clouds = clamp(clouds + cirrus * 0.26 * (1.0 - clouds), 0.0, 1.0);

          // Directional lighting on cloud edges (silver/gold rim toward sun)
          float litShift = fbm((cUV + normalize(uSunDir.xz + 0.001) * 0.18) * 1.18 + vec2(wind, -wind * 0.45));
          float selfLit = clamp((nLow - litShift) * 2.8 + 0.52, 0.0, 1.0);
          float rim = pow(sunCos, 6.0) * 0.65 * (1.0 - clouds * 0.35) * uSunDiscIntensity;
          vec3 cCol = mix(uCloudShade, uCloudLight, selfLit) + uSunColor * rim;

          float horizonFade = smoothstep(0.018, 0.22, dir.y);
          sky = mix(sky, cCol, clouds * horizonFade * 0.86);
        }

        // Below horizon mirror gently into calm distant ocean haze so reflections never cut harshly
        if (dir.y < 0.0) {
          vec3 belowCol = mix(uHorizonColor * 0.85, uZenithColor * 0.35, clamp(-dir.y * 3.0, 0.0, 1.0));
          sky = mix(sky, belowCol, smoothstep(0.0, -0.18, dir.y));
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),e=new A(new Jt(520,48,32),t);return e.name="SkyDome",e.frustumCulled=!1,{mesh:e,uniforms:i}}function Y1(i){const s=[],o=[],r=[];for(let d=0;d<=140;d++){const p=d/140,g=Math.pow(p,2.25)*500;for(let v=0;v<=128;v++){const m=v/128*Math.PI*2,f=Math.cos(m)*g,w=Math.sin(m)*g;s.push(f,0,w),o.push(f/(Kn*2)+.5,w/(Kn*2)+.5)}}const a=129;for(let d=0;d<140;d++)for(let p=0;p<128;p++){const g=d*a+p,v=g+a;r.push(g,g+1,v),r.push(g+1,v+1,v)}const c=new we;c.setAttribute("position",new le(s,3)),c.setAttribute("uv",new le(o,2)),c.setIndex(r);const l={uTime:{value:0},uHeightmap:{value:i},uWorldSpan:{value:Kn*2},uSunDir:{value:new b(-.78,.19,-.58).normalize()},uSunColor:{value:new Ct("#ffdfb0")},uSkyHorizon:{value:new Ct("#ffd09e")},uSkyZenith:{value:new Ct("#2764a6")},uShallowColor:{value:new Ct("#4ae6d9")},uMidColor:{value:new Ct("#0c9cb4")},uDeepColor:{value:new Ct("#0a2f59")},uFogColor:{value:new Ct("#e8c7a3")},uFogDensity:{value:.0028},uSunIntensity:{value:1},uMoonAmount:{value:0},uBiolumAmount:{value:0}},h=new qe({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime;
      uniform sampler2D uHeightmap;
      uniform float uWorldSpan;
      varying vec3 vWorldPos;
      varying float vDepth;
      varying float vWaveCrest;

      vec3 gerstner(vec2 pos, vec2 dir, float amp, float freq, float speed, float steep, float t, inout float crestOut) {
        float phase = dot(pos, dir) * freq + t * speed;
        float s = sin(phase);
        float c = cos(phase);
        crestOut += smoothstep(0.35, 1.0, s) * amp;
        return vec3(dir.x * c * steep * amp, s * amp, dir.y * c * steep * amp);
      }

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec2 hUV = wp.xz / uWorldSpan + 0.5;
        float bedH = -14.5;
        if (hUV.x >= 0.0 && hUV.x <= 1.0 && hUV.y >= 0.0 && hUV.y <= 1.0) {
          bedH = texture2D(uHeightmap, hUV).r;
        }
        float depth = max(0.0, -bedH);
        // Dampen swell gracefully inside crystal shallows right near shore
        float waveScale = smoothstep(0.15, 5.5, depth) * 0.78 + 0.22;

        float crest = 0.0;
        vec3 disp = vec3(0.0);
        disp += gerstner(wp.xz, normalize(vec2(0.82, -0.57)), 0.14 * waveScale, 0.26, 1.05, 0.75, uTime, crest);
        disp += gerstner(wp.xz, normalize(vec2(-0.42, 0.91)), 0.095 * waveScale, 0.41, 1.38, 0.65, uTime, crest);
        disp += gerstner(wp.xz, normalize(vec2(0.95, 0.30)), 0.055 * waveScale, 0.72, 1.92, 0.55, uTime, crest);
        disp += gerstner(wp.xz, normalize(vec2(-0.84, -0.54)), 0.035 * waveScale, 1.15, 2.35, 0.45, uTime, crest);

        // Gentle lapping tide surge right on the shoreline
        float tide = sin(uTime * 0.85) * 0.04;
        wp.xyz += disp;
        wp.y += tide;

        vWorldPos = wp.xyz;
        vDepth = -bedH + disp.y + tide;
        vWaveCrest = crest;

        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uHeightmap;
      uniform float uWorldSpan;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSkyZenith;
      uniform vec3 uShallowColor;
      uniform vec3 uMidColor;
      uniform vec3 uDeepColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uSunIntensity;
      uniform float uMoonAmount;
      uniform float uBiolumAmount;

      varying vec3 vWorldPos;
      varying float vDepth;
      varying float vWaveCrest;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise2(p);
          p = rot * p * 2.03;
          a *= 0.5;
        }
        return v;
      }

      float waveHeightDetail(vec2 p, float t) {
        float w1 = fbm(p * 0.24 + vec2(t * 0.22, -t * 0.14));
        float w2 = fbm(p * 0.52 - vec2(t * 0.30, t * 0.24));
        float w3 = noise2(p * 1.45 + vec2(t * 0.55, -t * 0.42));
        return w1 * 0.54 + w2 * 0.32 + w3 * 0.14;
      }

      void main() {
        vec2 hUV = vWorldPos.xz / uWorldSpan + 0.5;
        float bedH = -14.5;
        if (hUV.x >= 0.0 && hUV.x <= 1.0 && hUV.y >= 0.0 && hUV.y <= 1.0) {
          bedH = texture2D(uHeightmap, hUV).r;
        }
        float depth = max(0.0, vWorldPos.y - bedH);
        if (vWorldPos.y < bedH - 0.06) discard;

        // Crisp procedural multi-scale animated water normal via finite differences
        float eps = 0.18;
        float hC = waveHeightDetail(vWorldPos.xz, uTime);
        float hX = waveHeightDetail(vWorldPos.xz + vec2(eps, 0.0), uTime);
        float hZ = waveHeightDetail(vWorldPos.xz + vec2(0.0, eps), uTime);
        float distCam = length(cameraPosition - vWorldPos);
        float normalFade = mix(1.0, 0.32, smoothstep(40.0, 260.0, distCam));
        vec3 normal = normalize(vec3((hC - hX) * 1.95 * normalFade, 1.0, (hC - hZ) * 1.95 * normalFade));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunD = normalize(uSunDir);

        // Beer-Lambert depth absorption -> crystal aqua -> luminous Maldivian turquoise -> sapphire
        float tShallow = smoothstep(0.0, 2.2, depth);
        float tDeep = smoothstep(1.8, 10.5, depth);
        vec3 waterCol = mix(uShallowColor, uMidColor, tShallow);
        waterCol = mix(waterCol, uDeepColor, tDeep);

        // Subtle shimmering variation across coral reef shelves (kept calm at night)
        float reefPatch = fbm(vWorldPos.xz * 0.055 + 4.2);
        waterCol = mix(waterCol, uShallowColor * 0.92, reefPatch * 0.16 * (1.0 - tDeep) * (0.28 + 0.72 * uSunIntensity));

        // Backlit subsurface scattering glow through sunlit wave crests
        float sss = pow(clamp(dot(viewDir, -sunD + normal * 0.55), 0.0, 1.0), 4.0);
        float sssCrest = sss * (0.28 + vWaveCrest * 2.5) * uSunIntensity;
        waterCol += vec3(0.08, 0.65, 0.60) * sssCrest * 0.55;

        // Schlick Fresnel sky & horizon reflection
        float ndotv = max(dot(normal, viewDir), 0.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - ndotv, 4.4);
        vec3 reflDir = reflect(-viewDir, normal);
        float reflY = clamp(reflDir.y, 0.0, 1.0);
        vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(reflY, 0.52));

        vec3 col = mix(waterCol, skyRefl, clamp(fresnel * 0.88, 0.0, 0.92));

        // Crisp sparkling sunlight glitter path (plus gentle moonlight shimmer at night)
        vec3 halfVec = normalize(sunD + viewDir);
        float specBroad = pow(max(dot(normal, halfVec), 0.0), 90.0) * 0.72;
        float specTight = pow(max(dot(normal, halfVec), 0.0), 520.0) * 3.6;
        col += uSunColor * (specBroad + specTight) * uSunIntensity * (1.0 - 0.15 * tShallow);

        if (uMoonAmount > 0.01) {
          vec3 moonD = normalize(vec3(0.45, 0.36, -0.82));
          vec3 mHalf = normalize(moonD + viewDir);
          float mSpec = pow(max(dot(normal, mHalf), 0.0), 120.0) * 0.28 + pow(max(dot(normal, mHalf), 0.0), 460.0) * 0.95;
          col += vec3(0.75, 0.86, 1.0) * mSpec * uMoonAmount;
        }

        // Organic broken lacy white shoreline foam (soft & frothy, never a sharp neon outline!)
        float foamBreak = fbm(vWorldPos.xz * 0.42 - vec2(uTime * 0.12, uTime * 0.08));
        float fineFoam = noise2(vWorldPos.xz * 2.1 + vec2(uTime * 0.28, -uTime * 0.20));
        float waveBand = sin(depth * 5.8 - uTime * 2.0 + foamBreak * 5.2);
        float shoreEdge = (1.0 - smoothstep(0.0, 0.34, depth)) * smoothstep(0.28, 0.78, foamBreak * 0.7 + fineFoam * 0.45);
        float surfLines = smoothstep(0.66, 0.95, waveBand) * (1.0 - smoothstep(0.28, 1.85, depth)) * smoothstep(0.35, 0.85, foamBreak);
        float laceFoam = clamp((shoreEdge * 0.72 + surfLines * 0.44) * (0.45 + 0.55 * fineFoam), 0.0, 1.0);

        // Very faint whitecaps only on sunlit offshore swells
        float whitecap = smoothstep(0.14, 0.22, vWaveCrest) * smoothstep(0.62, 0.88, foamBreak) * smoothstep(5.0, 14.0, depth) * 0.22 * clamp(uSunIntensity, 0.0, 1.0);
        float foam = clamp(laceFoam + whitecap, 0.0, 1.0);

        vec3 foamCol = mix(vec3(0.95, 0.98, 1.0), uSunColor, 0.14) * (0.14 + 0.84 * clamp(uSunIntensity * 0.95 + uMoonAmount * 0.16, 0.14, 1.08));
        col = mix(col, foamCol, foam * 0.72);

        // Delicate dreamy bioluminescent shimmer softly lapping the night shore (no hard neon ring!)
        if (uBiolumAmount > 0.01) {
          float bioMask = clamp((shoreEdge * 0.85 + surfLines * 0.55) * smoothstep(0.45, 0.92, foamBreak), 0.0, 1.0);
          float shimmer = 0.45 + 0.55 * sin(uTime * 1.9 + vWorldPos.x * 0.9 - vWorldPos.z * 0.7);
          col += vec3(0.06, 0.76, 0.95) * bioMask * shimmer * uBiolumAmount * 0.42;
        }

        // Smooth shoreline transparency so submerged golden sand, caustics & pier pilings read clearly!
        float alpha = smoothstep(0.0, 0.65, depth) * 0.62 + smoothstep(0.6, 4.5, depth) * 0.34;
        alpha = clamp(max(alpha, foam * 0.65), 0.0, 0.98);
        alpha *= smoothstep(0.0, 0.12, depth + 0.02);

        // Exponential distance fog matching atmospheric sky horizon
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * distCam * distCam);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `}),u=new A(c,h);return u.name="TropicalOcean",u.renderOrder=2,{mesh:u,uniforms:l}}function q1(i=3.8,t=1.65,e=1.55){const s=[],o=[],r=[];for(let c=0;c<=12;c++){const l=c/12,h=l*i,u=Math.sin(l*Math.PI*.85)*i*.24-Math.pow(l,2.05)*e,d=t*.2*Math.sin(Math.pow(l,.7)*Math.PI),p=t*.5;s.push(-p,u-d,h),s.push(0,u,h),s.push(p,u-d,h),o.push(0,l),o.push(.5,l),o.push(1,l)}for(let c=0;c<12;c++){const l=c*3,h=l+3;r.push(l,l+1,h),r.push(l+1,h+1,h),r.push(l+1,l+2,h+1),r.push(l+2,h+2,h+1)}const a=new we;return a.setAttribute("position",new le(s,3)),a.setAttribute("uv",new le(o,2)),a.setIndex(r),a.computeVertexNormals(),a}function Z1(i,t,e,n,s,o=.25){const r=[];for(let m=0;m<=9;m++){const f=m/9,w=Math.pow(f,1.45),x=Math.sin(f*Math.PI)*o;r.push(new b(n*w+x*-Math.sign(s||1)*.5,f*i,s*w+x*Math.sign(n||1)*.5))}const c=new yn(r),l=16,h=9,u=new bn(c,l,1,h,!1),d=u.attributes.position,p=u.attributes.uv,g=new b,v=new b;for(let m=0;m<=l;m++){const f=m/l;c.getPointAt(f,v);const w=Math.pow(Math.max(0,1-f*4.5),2.2)*t*.65,x=At(t,e,Math.pow(f,.72))+w;for(let _=0;_<=h;_++){const z=m*(h+1)+_;g.fromBufferAttribute(d,z).sub(v).multiplyScalar(x).add(v),d.setXYZ(z,g.x,g.y,g.z),p.setXY(z,_/h,f*(i*.62))}}return u.computeVertexNormals(),{geo:u,tip:c.getPointAt(1),tangent:c.getTangentAt(1)}}function iu(i,t,e,n,s,o,r){const a=te(i,t),c=new Xt;c.position.set(i,a-.32,t);const l=(6.8+o()*3.8)*e,h=Math.cos(n)*s*e,u=Math.sin(n)*s*e,{geo:d,tip:p}=Z1(l,.34*e,.135*e,h,u,(o()-.5)*.6*e),g=new A(d,r.bark);g.castShadow=!0,g.receiveShadow=!0,c.add(g);const v=new Xt;v.position.copy(p),v.userData.swayPhase=o()*Math.PI*2,v.userData.swaySpeed=.8+o()*.45,v.userData.swayAmp=.028+o()*.018;const m=new A(new Jt(.24*e,7,6),r.coconutDark);m.scale.set(1,1.35,1),v.add(m);const f=3+Math.floor(o()*4);for(let _=0;_<f;_++){const z=_/f*Math.PI*2+o()*.5,E=new A(new Jt(.14*e,7,6),o()>.4?r.coconut:r.coconutDark);E.scale.set(.95,1.15,.95),E.position.set(Math.cos(z)*.24*e,-.18*e-o()*.1*e,Math.sin(z)*.24*e),E.castShadow=!0,v.add(E)}const w=[{count:6,pitchBase:-.22,pitchVar:.14,lenScale:1.02,mat:r.frondOld},{count:6,pitchBase:.22,pitchVar:.16,lenScale:.96,mat:r.frondFresh},{count:4,pitchBase:.68,pitchVar:.16,lenScale:.72,mat:r.frondYoung}],x=o()*Math.PI*2;return w.forEach((_,z)=>{for(let E=0;E<_.count;E++){const C=x+z*.52+E/_.count*Math.PI*2+(o()-.5)*.28,I=_.pitchBase+(o()-.5)*_.pitchVar,y=new Xt;y.rotation.order="YXZ",y.rotation.y=C,y.rotation.x=-I,y.rotation.z=(o()-.5)*.22;const M=new A(r.frondGeo,_.mat),T=e*_.lenScale*(.9+o()*.2);M.scale.set(T*(.92+o()*.18),T,T),M.castShadow=!0,M.receiveShadow=!0,y.add(M),v.add(y)}}),c.add(v),{group:c,crown:v}}function j1(i,t=1,e=.62){const n=new wl(t,3),s=n.attributes.position,o=new b,r=i*1.37;for(let a=0;a<s.count;a++){o.fromBufferAttribute(s,a);const c=Mi(o.x*1.15+r,o.z*1.15-r,3,2,.5,i),l=Mi(o.y*1.6+r*.5,o.x*1.6+o.z*.8,3,2,.5,i+17),h=.72+c*.42+(l-.5)*.24;o.multiplyScalar(h),o.y*=e,o.y<-t*.28&&(o.y*=.55),s.setXYZ(a,o.x,o.y,o.z)}return n.computeVertexNormals(),n}function K1(){const i=new rn(.95,1.35,3,6);i.translate(0,.65,0);const t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getY(e),o=ce(s/1.35,0,1),r=Math.sin(o*Math.PI*.78)*.34,a=Math.abs(n)*.22;t.setZ(e,r+a),t.setY(e,s-Math.pow(o,2.3)*.28)}return i.computeVertexNormals(),i}function $1(i){const t=new Xt;t.name="FloraAndRocks";const e=We(2027),n=new lt({map:i.bark.map,normalMap:i.bark.normalMap,normalScale:new ct(1.15,1.15),roughness:.94,metalness:0}),s=q1(4.15,1.75,1.78),o=S=>new lt({map:i.palmFrond,color:S,alphaTest:.36,side:Me,roughness:.62,metalness:0}),r={bark:n,frondGeo:s,frondOld:o("#9ab062"),frondFresh:o("#8cb858"),frondYoung:o("#b3d46a"),coconut:new lt({color:"#6b4729",roughness:.85}),coconutDark:new lt({color:"#4c5f2c",roughness:.8})},a=[{x:-15.4,z:10.6,s:1.16,a:.85,l:3.1},{x:-15.8,z:7.4,s:.94,a:1.12,l:2.3},{x:-18.5,z:10.6,s:1.06,a:1.25,l:2.8},{x:-10.6,z:2,s:1.18,a:1.95,l:2.2},{x:9.8,z:10.4,s:1.14,a:1.95,l:3.2},{x:16.4,z:10.2,s:.96,a:1.55,l:2.6},{x:18.2,z:6.2,s:1.05,a:1.5,l:2.4},{x:7.4,z:1.2,s:1.1,a:.5,l:1.8},{x:10.8,z:-8.6,s:1.05,a:.2,l:2},{x:20.6,z:-5.4,s:.95,a:.45,l:2.4},{x:-17.2,z:-9.6,s:1.12,a:2.4,l:2.7},{x:-14.8,z:-15.4,s:1.02,a:-2.1,l:2.4},{x:-7.6,z:-16.2,s:1.15,a:-1.5,l:2.6},{x:-1.8,z:-15.6,s:.96,a:-1.1,l:2.1},{x:5.8,z:-13.8,s:1.04,a:-.8,l:2.2}],c=[],l=[];for(const S of a){const{group:Z,crown:G}=iu(S.x,S.z,S.s,S.a,S.l,e,r);t.add(Z),c.push(G),l.push(new ct(S.x,S.z))}let h=0;for(;l.length<44&&h<550;){h++;const S=e()*Math.PI*2,Z=4.5+e()*22.5,G=Math.cos(S)*Z-1.5,X=Math.sin(S)*Z-1.5,K=te(G,X);if(K<1.35||K>9.4||Wo(G,X).y<.72||Math.hypot(G-q.cabana.x,X-q.cabana.z)<5.6||Math.hypot(G-q.campfire.x,X-q.campfire.z)<4.5||Math.hypot(G-q.dinner.x,X-q.dinner.z)<4.5||Math.hypot(G-q.photoStation.x,X-q.photoStation.z)<4.5||Math.hypot(G-q.sunflowerField.x,X-q.sunflowerField.z)<6.8||Math.hypot(G-q.ferrisWheel.x,X-q.ferrisWheel.z)<6.6||Math.hypot(G-q.sunsetPlain.x,X-q.sunsetPlain.z)<8.6||Math.hypot(G-q.sunsetBench.x,X-q.sunsetBench.z)<5.6||Math.hypot(G-q.loveSwing.x,X-q.loveSwing.z)<6||Math.hypot(G-q.starlightPlain.x,X-q.starlightPlain.z)<8.4||Math.hypot(G-q.clockTower.x,X-q.clockTower.z)<7.2||G>-5.5&&G<6&&X>-2.5&&X<10.5||Math.hypot(G-q.overlook.x,X-q.overlook.z)<4.5||tc(G,X)<2.2)continue;let St=!1;for(const vt of l)if(Math.hypot(G-vt.x,X-vt.y)<3.6){St=!0;break}if(St)continue;const O=Math.atan2(X,G)+(e()-.5)*.85,P=.78+e()*.42,J=1.6+e()*1.9,{group:at,crown:dt}=iu(G,X,P,O,J,e,r);t.add(at),c.push(dt),l.push(new ct(G,X))}const u=new lt({map:i.rock.map,normalMap:i.rock.normalMap,normalScale:new ct(1.4,1.4),roughnessMap:i.rock.roughnessMap,roughness:.88,metalness:.02}),d=new lt({map:i.rock.map,normalMap:i.rock.normalMap,normalScale:new ct(1.4,1.4),color:"#8f8b84",roughness:.36,metalness:.04}),p=Array.from({length:6},(S,Z)=>j1(300+Z*29,1,.58+Z%3*.14)),g=[{x:-19.2,z:12.6,s:2.3},{x:-21.4,z:10.5,s:1.65},{x:-17.6,z:14,s:1.3},{x:-33.2,z:7.2,s:2.2},{x:-34,z:1.4,s:1.75},{x:-18.5,z:-13,s:2.9},{x:-15.6,z:-17.6,s:2.6},{x:-11,z:-19.2,s:2.4},{x:-19.4,z:-6.2,s:2.2},{x:18.8,z:-4.2,s:1.9},{x:17.6,z:-6.8,s:1.35},{x:13,z:-14.2,s:2.2},{x:-25.8,z:16.5,s:2.1},{x:26.8,z:-2,s:1.5},{x:11.4,z:19.2,s:1.1}];for(const S of g){const Z=p[Math.floor(e()*p.length)],G=te(S.x,S.z),X=new A(Z,G<.7?d:u);X.position.set(S.x,G-S.s*.14,S.z),X.scale.set(S.s*(.9+e()*.45),S.s*(.7+e()*.35),S.s*(.85+e()*.4)),X.rotation.set((e()-.5)*.3,e()*Math.PI*2,(e()-.5)*.3),X.castShadow=!0,X.receiveShadow=!0,t.add(X);for(let K=0;K<2;K++){const Tt=e()*Math.PI*2,St=S.s*(.9+e()*.65),O=S.x+Math.cos(Tt)*St,P=S.z+Math.sin(Tt)*St,J=te(O,P),at=S.s*(.28+e()*.25),dt=new A(p[Math.floor(e()*p.length)],J<.65?d:u);dt.position.set(O,J-at*.15,P),dt.scale.set(at*(.9+e()*.4),at*.7,at*(.9+e()*.4)),dt.rotation.y=e()*Math.PI*2,dt.castShadow=!0,dt.receiveShadow=!0,t.add(dt)}}const v=K1(),m=new lt({map:i.broadleaf,alphaTest:.35,side:Me,roughness:.65,metalness:0}),f=[];for(let S=0;S<420;S++){const Z=e()*Math.PI*2,G=2.5+e()*23,X=Math.cos(Z)*G-1.5,K=Math.sin(Z)*G-1.5,Tt=te(X,K);Tt<1.95||Tt>9.9||Wo(X,K).y<.75||Math.hypot(X-q.cabana.x,K-q.cabana.z)<4.5||Math.hypot(X-q.campfire.x,K-q.campfire.z)<4.2||Math.hypot(X-q.dinner.x,K-q.dinner.z)<3.8||Math.hypot(X-q.photoStation.x,K-q.photoStation.z)<4||Math.hypot(X-q.sunflowerField.x,K-q.sunflowerField.z)<6.4||Math.hypot(X-q.ferrisWheel.x,K-q.ferrisWheel.z)<6.2||Math.hypot(X-q.sunsetPlain.x,K-q.sunsetPlain.z)<7.8||Math.hypot(X-q.starlightPlain.x,K-q.starlightPlain.z)<7.4||Math.hypot(X-q.clockTower.x,K-q.clockTower.z)<6||Math.hypot(X-q.overlook.x,K-q.overlook.z)<5.6||Math.hypot(X-(q.overlook.x+2.2),K-(q.overlook.z+5.8))<4.6||tc(X,K)<1.65||f.push({x:X,y:Tt,z:K,s:.65+e()*.85})}const w=7,x=new Ln(v,m,f.length*w);x.castShadow=!0,x.receiveShadow=!0;const _=new _e,z=new Ct;let E=0;for(const S of f)for(let Z=0;Z<w;Z++){_.position.set(S.x+(e()-.5)*.45,S.y-.06,S.z+(e()-.5)*.45),_.rotation.set(.32+e()*.52,Z/w*Math.PI*2+e()*.45,(e()-.5)*.25);const G=S.s*(.72+e()*.48);_.scale.set(G,G*(.85+e()*.3),G),_.updateMatrix(),x.setMatrixAt(E,_.matrix);const X=.72+e()*.42;z.setRGB(X*(.85+e()*.22),X*(.98+e()*.14),X*.76),x.setColorAt(E,z),E++}x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),t.add(x);const C=new Sn(.11,0),I=new lt({color:16777215,roughness:.55}),y=f.filter(()=>e()>.62);if(y.length>0){const S=new Ln(C,I,y.length*3),Z=["#fff6ee","#ffd9c2","#ff8e88","#ffe48f"];let G=0;for(const X of y)for(let K=0;K<3;K++){_.position.set(X.x+(e()-.5)*.85,X.y+.42*X.s+e()*.25,X.z+(e()-.5)*.85),_.rotation.set(e(),e()*Math.PI,e());const Tt=.6+e()*.65;_.scale.set(Tt,Tt*.65,Tt),_.updateMatrix(),S.setMatrixAt(G,_.matrix),z.set(Z[Math.floor(e()*Z.length)]),S.setColorAt(G,z),G++}S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),t.add(S)}const M=new rn(.08,.55,1,3);M.translate(0,.275,0);const T=M.attributes.position;for(let S=0;S<T.count;S++){const G=T.getY(S)/.55;T.setX(S,T.getX(S)*(1-G*.85)),T.setZ(S,Math.pow(G,2)*.14)}M.computeVertexNormals();const R=new lt({color:"#88ae4d",side:Me,roughness:.78}),N=1600,W=[];let B=0;for(;W.length<N&&B<6500;){B++;const S=e()*Math.PI*2,Z=2+e()*25,G=Math.cos(S)*Z-1,X=Math.sin(S)*Z-1,K=te(G,X);K<2.05||K>9.4||Wo(G,X).y<.78||tc(G,X)<1.35||Math.hypot(G-q.cabana.x,X-q.cabana.z)<4.4||Math.hypot(G-q.campfire.x,X-q.campfire.z)<4||Math.hypot(G-q.dinner.x,X-q.dinner.z)<3.8||Math.hypot(G-q.photoStation.x,X-q.photoStation.z)<3.8||Math.hypot(G-q.sunsetPlain.x,X-q.sunsetPlain.z)<7.2||Math.hypot(G-q.starlightPlain.x,X-q.starlightPlain.z)<6.8||Math.hypot(G-q.overlook.x,X-q.overlook.z)<4.2||W.push({x:G,y:K,z:X})}const D=new Ln(M,R,W.length);D.receiveShadow=!0,W.forEach((S,Z)=>{_.position.set(S.x,S.y-.04,S.z),_.rotation.set((e()-.5)*.25,e()*Math.PI*2,(e()-.5)*.2);const G=.7+e()*.9;_.scale.set(G,G*(.75+e()*.55),G),_.updateMatrix(),D.setMatrixAt(Z,_.matrix);const X=J1(1.3,2.3,S.y);z.setRGB(At(.76,.44,X)+e()*.14,At(.72,.64,X)+e()*.14,At(.42,.24,X)+e()*.08),D.setColorAt(Z,z)}),D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),t.add(D);const k=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#b8ad9d",roughness:.92}),F=[{x:-17.6,z:13.8,ry:-.65,len:2,r:.1}];for(const S of F){const Z=te(S.x,S.z);if(Z<.25||Z>1.55)continue;const G=new A(new Mt(S.r*.65,S.r,S.len,8),k);G.position.set(S.x,Z+S.r*.12,S.z),G.rotation.set(Math.PI/2,0,S.ry),G.castShadow=!0,G.receiveShadow=!0,t.add(G)}const L=new Jt(.11,7,5),V=new lt({color:"#f7eee2",roughness:.35,metalness:.05}),H=[];for(let S=0;S<180;S++){const Z=e()*Math.PI*2,G=10+e()*22,X=Math.cos(Z)*G+2,K=Math.sin(Z)*G+4,Tt=te(X,K);Tt>.25&&Tt<1.15&&H.push({x:X,y:Tt,z:K})}if(H.length>0){const S=new Ln(L,V,H.length);H.forEach((Z,G)=>{_.position.set(Z.x,Z.y+.015,Z.z),_.rotation.set(0,e()*Math.PI*2,0);const X=.6+e()*.9;_.scale.set(X,X*.36,X*1.15),_.updateMatrix(),S.setMatrixAt(G,_.matrix);const K=e();z.set(K>.72?"#f7c9b8":K>.35?"#fbf4ea":"#e8dec8"),S.setColorAt(G,z)}),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),t.add(S)}const st=[],wt=new Ee({color:"#faf6ef",side:Me}),$=new we;$.setAttribute("position",new le([0,0,.14,0,0,-.14,.65,.08,-.06],3));for(let S=0;S<7;S++){const Z=new Xt,G=new A($,wt),X=new A($,wt);X.scale.x=-1,Z.add(G,X);const K={group:Z,lWing:G,rWing:X,cx:(e()-.5)*18,cz:(e()-.5)*16+4,rx:14+e()*18,rz:11+e()*15,height:15+e()*11,speed:.18+e()*.12,phase:e()*Math.PI*2,flapSpeed:3.5+e()*1.8};Z.scale.setScalar(.85+e()*.4),t.add(Z),st.push(K)}const rt=64,Et=new we,Y=new Float32Array(rt*3),ot=new Float32Array(rt*3),ft=new Float32Array(rt);let mt=0;for(let S=0;S<300&&mt<rt;S++){const Z=e()*Math.PI*2,G=2+e()*18,X=Math.cos(Z)*G-1,K=Math.sin(Z)*G-.5,Tt=te(X,K);Tt<1.2||Tt>10.2||(Y[mt*3]=X,Y[mt*3+1]=Tt+.9+e()*2.2,Y[mt*3+2]=K,ot[mt*3]=X,ot[mt*3+1]=Y[mt*3+1],ot[mt*3+2]=K,ft[mt]=e()*Math.PI*2,mt++)}Et.setAttribute("position",new Ve(ot,3));const yt=new Ss({map:i.glow,color:"#ffe68c",size:.48,transparent:!0,opacity:0,blending:En,depthWrite:!1}),tt=new bs(Et,yt);tt.name="Fireflies",t.add(tt);function gt(S,Z=0){for(const X of c){const K=X.userData;X.rotation.z=Math.sin(S*K.swaySpeed+K.swayPhase)*K.swayAmp,X.rotation.x=Math.cos(S*K.swaySpeed*.72+K.swayPhase*1.3)*K.swayAmp*.7}const G=Z<.85;for(const X of st){if(X.group.visible=G,!G)continue;const K=S*X.speed+X.phase,Tt=X.cx+Math.cos(K)*X.rx,St=X.cz+Math.sin(K*1)*X.rz+Math.sin(K*2)*3.5,O=X.height+Math.sin(K*1.7)*1.8,P=X.cx+Math.cos(K+.04)*X.rx,J=X.cz+Math.sin(K+.04)*X.rz+Math.sin((K+.04)*2)*3.5;X.group.position.set(Tt,O,St),X.group.lookAt(P,O,J);const at=Math.sin(S*.6+X.phase)>.2?.12:1,dt=Math.sin(S*X.flapSpeed+X.phase)*.48*at+.08;X.lWing.rotation.z=dt,X.rWing.rotation.z=-dt}if(yt.opacity=ce((Z-.18)*1.15,0,.92),yt.opacity>.01){const X=Et.attributes.position;for(let K=0;K<mt;K++){const Tt=ft[K];X.setXYZ(K,Y[K*3]+Math.sin(S*.45+Tt)*.85,Y[K*3+1]+Math.sin(S*.72+Tt*1.7)*.45,Y[K*3+2]+Math.cos(S*.4+Tt*1.2)*.85)}X.needsUpdate=!0,yt.size=.42+Math.sin(S*2.8)*.06}}return{root:t,palmPositions:l,update:gt}}function J1(i,t,e){const n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Do(i,t){const e=new Xt,n=new A(new Mt(.11,.13,.06,8),t),s=new A(new Mt(.085,.075,.22,8),i);s.position.y=.14;const o=new A(new fn(.14,.1,8),t);return o.position.y=.28,e.add(n,s,o),e}function Q1(i){const t=new Xt;t.name="IslandLandmarks";const e=We(8087),n=new lt({map:i.wood.map,normalMap:i.wood.normalMap,normalScale:new ct(1,1),roughnessMap:i.wood.roughnessMap,roughness:.85}),s=new lt({map:i.woodDark.map,normalMap:i.woodDark.normalMap,normalScale:new ct(1.1,1.1),roughness:.86}),o=new lt({map:i.thatch.map,normalMap:i.thatch.normalMap,normalScale:new ct(1.3,1.3),roughness:.96,side:Me}),r=new lt({map:i.linen,color:"#faf4ea",roughness:.88,side:Me,transparent:!0,opacity:.86}),a=new lt({color:"#c4ab7d",roughness:.95}),c=new lt({color:"#3b332b",roughness:.45,metalness:.72}),l=new lt({color:"#ffecd0",emissive:"#ffaa44",emissiveIntensity:.25,roughness:.18,metalness:.05}),h=new lt({color:"#fff4dc",emissive:"#ffb85e",emissiveIntensity:.2,roughness:.2}),u=[],d=new Xt,p=q.pierStart,g=q.pierEnd,v=new b().subVectors(g,p),m=v.length(),f=Math.atan2(v.x,v.z),w=1.05,x=2.65;d.position.set(p.x,0,p.z),d.rotation.y=f;const _=4.85,z=m+_,E=Math.floor(z/.34),C=new Rt(x,.11,.29);for(let it=0;it<=E;it++){const Q=-_+it*(z/E),Ut=new A(C,n);Ut.position.set((e()-.5)*.04,w-.055+(e()-.5)*.012,Q),Ut.castShadow=!0,Ut.receiveShadow=!0,d.add(Ut)}for(const it of[-x*.43,x*.43]){const Q=new A(new Rt(.16,.22,z+.2),s);Q.position.set(it,w-.2,(m-_)*.5),Q.castShadow=!0,d.add(Q)}const I=new A(new Rt(4.4,.12,3.6),n);I.position.set(0,w-.06,m+1.4),I.castShadow=!0,I.receiveShadow=!0,d.add(I);const y=6,M=[],T=[];for(let it=0;it<=y;it++){const Q=it/y*(m+.1),Ut=it===y,jt=x*.48;for(const qt of[-1,1]){const ne=qt*jt,oe=p.x+Math.sin(f)*Q+Math.cos(f)*ne,ae=p.z+Math.cos(f)*Q-Math.sin(f)*ne,ie=te(oe,ae),Ne=w+(it%2===0||Ut?1.02:.72),ln=Math.max(2,Ne-(ie-.8)),Ze=new A(new Mt(.125,.145,ln,9),s);if(Ze.position.set(ne,Ne-ln*.5,Q),Ze.castShadow=!0,Ze.receiveShadow=!0,d.add(Ze),it%2===0||Ut){const Cn=new b(ne,Ne-.15,Q);if(qt<0?M.push(Cn):T.push(Cn),it===2||it===4||Ut){const Xn=Do(l,c);Xn.position.set(ne,Ne,Q),d.add(Xn)}}}}const R=(it,Q)=>{for(let Ut=0;Ut<it.length-1;Ut++){const jt=it[Ut],qt=it[Ut+1],ne=new b().addVectors(jt,qt).multiplyScalar(.5);ne.y-=.24;const oe=new Vo(jt,ne,qt),ae=new A(new bn(oe,12,.028,6,!1),a);ae.castShadow=!0,Q.add(ae)}};R(M,d),R(T,d);for(const it of[-1.95,1.95]){const Q=new A(new Mt(.135,.15,5.2,9),s);Q.position.set(it,w-1.75,m+2.95),Q.castShadow=!0,d.add(Q)}const N=new Ke("#ffaa4f",.4,18,1.7);N.position.set(0,w+1.65,m+.5),d.add(N),u.push({light:N,base:14,flicker:.06,phase:.4});for(const it of[-x*.48,x*.48]){const Q=-_+.1,Ut=p.x+Math.sin(f)*Q+Math.cos(f)*it,jt=p.z+Math.cos(f)*Q-Math.sin(f)*it,qt=te(Ut,jt),ne=w+1.05,oe=Math.max(2,ne-(qt-.8)),ae=new A(new Mt(.125,.145,oe,9),s);ae.position.set(it,ne-oe*.5,Q),ae.castShadow=!0,d.add(ae);const ie=Do(l,c);ie.position.set(it,ne,Q),d.add(ie)}for(let it=0;it<3;it++){const Q=new A(new Rt(x+.3,.12,.46),n);Q.position.set(0,w-.04-it*.04,-_-.28-it*.42),Q.receiveShadow=!0,d.add(Q)}for(const it of[-2.35,-4.1])for(const Q of[-1,1]){const Ut=Q*(x*.46),jt=p.x+Math.sin(f)*it+Math.cos(f)*Ut,qt=p.z+Math.cos(f)*it-Math.sin(f)*Ut,ne=te(jt,qt),oe=Math.max(1.8,w-(ne-.8)),ae=new A(new Mt(.115,.13,oe,8),s);ae.position.set(Ut,w-.12-oe*.5,it),ae.castShadow=!0,d.add(ae)}t.add(d);const W=q.cabana,B=te(W.x,W.z),D=new Xt;D.position.set(W.x,B,W.z),D.rotation.y=.24;const k=5.4,F=4.6,L=.52,V=new A(new Rt(k,.18,F),n);V.position.y=L,V.castShadow=!0,V.receiveShadow=!0,D.add(V);for(const it of[-2.4,2.4])for(const Q of[-2,2]){const Ut=new A(new Mt(.11,.13,1.2,8),s);Ut.position.set(it,L-.65,Q),D.add(Ut);const jt=new A(new Mt(.11,.135,3.05,9),s);jt.position.set(it,L+1.52,Q),jt.castShadow=!0,D.add(jt)}const H=new A(new Rt(2.8,.16,.52),n);H.position.set(0,L*.45,F*.5+.24),H.castShadow=!0,H.receiveShadow=!0,D.add(H);const st=new Rt(k+.35,.16,.16),wt=new Rt(.16,.16,F+.35);for(const it of[-2,2]){const Q=new A(st,s);Q.position.set(0,L+3,it),Q.castShadow=!0,D.add(Q)}for(const it of[-2.4,2.4]){const Q=new A(wt,s);Q.position.set(it,L+3,0),Q.castShadow=!0,D.add(Q)}const $=new A(new fn(4.65,1.85,4),o);$.scale.set(1.06,1,.94),$.rotation.y=Math.PI/4,$.position.y=L+3.82,$.castShadow=!0,$.receiveShadow=!0,D.add($);const rt=new A(new fn(2.1,.92,4),o);rt.scale.set(1.06,1,.94),rt.rotation.y=Math.PI/4,rt.position.y=L+4.46,rt.castShadow=!0,D.add(rt);const Et=new rn(1.15,2.75,6,12),Y=[],ot=[{x:-1.85,z:2,ry:.08,p:0},{x:1.85,z:2,ry:-.08,p:1.3},{x:-2.4,z:1.45,ry:Math.PI/2-.1,p:2.1},{x:2.4,z:1.45,ry:-Math.PI/2+.1,p:3.4},{x:-1.85,z:-2,ry:Math.PI,p:4.1},{x:1.85,z:-2,ry:Math.PI,p:5}];for(const it of ot){const Q=new A(Et.clone(),r);Q.position.set(it.x,L+1.56,it.z),Q.rotation.y=it.ry,Q.userData.basePos=new Float32Array(Q.geometry.attributes.position.array),Q.userData.phase=it.p,D.add(Q),Y.push(Q)}const ft=new A(new Rt(3.4,.03,2.5),new lt({color:"#d7c5a6",roughness:.98}));ft.position.set(0,L+.1,-.25),ft.receiveShadow=!0,D.add(ft);const mt=new A(new Rt(2.65,.28,1.85),new lt({map:i.linen,color:"#f3ece0",roughness:.92}));mt.position.set(0,L+.28,-.78),mt.castShadow=!0,mt.receiveShadow=!0,D.add(mt);const yt=["#e08970","#f7ece0","#d6a66a","#df9b86","#f2e8da"],tt=new Rt(.56,.24,.34);for(let it=0;it<5;it++){const Q=new A(tt,new lt({color:yt[it],roughness:.88}));Q.position.set(-.92+it*.46,L+.54,-1.42+it%2*.12),Q.rotation.set(-.32,(e()-.5)*.28,(e()-.5)*.15),Q.castShadow=!0,D.add(Q)}const gt=new A(new Rt(1.15,.08,.65),s);gt.position.set(0,L+.42,.72),gt.castShadow=!0,gt.receiveShadow=!0,D.add(gt);for(const it of[-.46,.46])for(const Q of[-.22,.22]){const Ut=new A(new Mt(.03,.03,.32,6),s);Ut.position.set(it,L+.24,.72+Q),D.add(Ut)}const S=Do(l,c);S.scale.setScalar(.85),S.position.set(0,L+.46,.72),D.add(S);const Z=new A(new Mt(.015,.015,1.05,5),c);Z.position.set(0,L+2.75,-.1),D.add(Z);const G=new A(new Jt(.24,12,10),l);G.scale.set(1.15,.82,1.15),G.position.set(0,L+2.18,-.1),D.add(G);const X=new Ke("#ffaa52",.5,14,1.6);X.position.set(0,L+2.05,-.1),D.add(X),u.push({light:X,base:18,flicker:.08,phase:1.7}),t.add(D);const K=q.campfire,Tt=te(K.x,K.z),St=new Xt;St.position.set(K.x,Tt,K.z);const O=new lt({map:i.rock.map,normalMap:i.rock.normalMap,color:"#6b6560",roughness:.92});for(let it=0;it<12;it++){const Q=it/12*Math.PI*2,Ut=new A(new Sn(.2+e()*.06,1),O);Ut.scale.set(1.2,.65,1),Ut.position.set(Math.cos(Q)*.72,.08,Math.sin(Q)*.72),Ut.rotation.y=Q,Ut.castShadow=!0,Ut.receiveShadow=!0,St.add(Ut)}const P=new A(new Mt(.62,.68,.08,12),new lt({color:"#26211e",roughness:1}));P.position.y=.04,St.add(P);const J=new lt({color:"#3b2b20",roughness:.96});for(let it=0;it<5;it++){const Q=it/5*Math.PI*2+.2,Ut=new A(new Mt(.06,.08,.95,7),J);Ut.position.set(Math.cos(Q)*.14,.18,Math.sin(Q)*.14),Ut.rotation.set(.45,Q+Math.PI/2,.35),Ut.castShadow=!0,St.add(Ut)}const at={uTime:{value:0},uIntensity:{value:1}},dt=new qe({uniforms:at,transparent:!0,depthWrite:!1,blending:En,side:Me,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float sway = pow(uv.y, 1.5);
        p.x += sin(uTime * 6.5 + position.y * 5.0) * 0.12 * sway;
        p.z += cos(uTime * 5.2 + position.y * 4.0) * 0.09 * sway;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 uv = vUv;
        float x = (uv.x - 0.5) * 2.0;
        float shape = smoothstep(1.0, 0.0, abs(x) / max(0.06, 1.0 - pow(uv.y, 0.85)));
        float flicker = n(vec2(uv.x * 3.5, uv.y * 3.0 - uTime * 4.8));
        float core = shape * (0.45 + 0.75 * flicker) * (1.0 - smoothstep(0.55, 1.0, uv.y));
        vec3 col = mix(vec3(1.0, 0.25, 0.04), vec3(1.0, 0.78, 0.22), smoothstep(0.1, 0.72, core));
        col = mix(col, vec3(1.0, 0.98, 0.82), smoothstep(0.7, 1.0, core) * (1.0 - uv.y));
        gl_FragColor = vec4(col * 1.45 * uIntensity, clamp(core * 1.35, 0.0, 1.0));
      }
    `});for(let it=0;it<3;it++){const Q=new A(new rn(.92,1.25,4,8),dt);Q.position.y=.65,Q.rotation.y=it/3*Math.PI,St.add(Q)}const vt=26,Wt=new Float32Array(vt*3),Ot=Array.from({length:vt},()=>({offset:e(),speed:.28+e()*.26,radius:.08+e()*.34,angle:e()*Math.PI*2})),Vt=new we;Vt.setAttribute("position",new Ve(Wt,3));const ue=new Ss({map:i.glow,color:"#ff9f43",size:.16,transparent:!0,opacity:.9,blending:En,depthWrite:!1});St.add(new bs(Vt,ue));const It=new Ke("#ff7b2e",12,18,1.65);It.position.y=.95,St.add(It);const xt=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#a3927d",roughness:.92}),bt=[],Lt=[];[-.55,Math.PI-.65].forEach((it,Q)=>{const Ut=Math.cos(it)*2.15,jt=Math.sin(it)*2.15,qt=new A(new Mt(.18,.22,2.25,10),xt);qt.position.set(Ut,.2,jt),qt.rotation.z=Math.PI/2,qt.rotation.y=-it+Math.PI/2,qt.castShadow=!0,qt.receiveShadow=!0,St.add(qt);const ne=new _e;ne.position.set(Ut,.4,jt),St.add(ne);const oe=Math.atan2(-Ut,-jt),ae=new A(new Mt(.55,.55,2.4,8),new Ee({visible:!1}));ae.position.set(Ut,.35,jt),ae.rotation.z=Math.PI/2,ae.rotation.y=-it+Math.PI/2,ae.userData.interact={type:Q===0?"campfireBench0":"campfireBench1",label:"Click to sit by the campfire together 🔥"},St.add(ae),Lt.push(ae),bt.push({anchor:ne,yaw:oe})}),t.add(St);const Pt=[new b(-4.2,0,8.8),new b(1.55,0,11.75),new b(4.2,0,12.2),new b(6.8,0,9.6),new b(5.6,0,6.2)],Ht=[];for(const it of Pt){const Q=te(it.x,it.z),Ut=2.65,jt=new A(new Mt(.055,.07,Ut+1.4,7),s);jt.position.set(it.x,Q+Ut*.5-.65,it.z),jt.castShadow=!0,t.add(jt),Ht.push(new b(it.x,Q+Ut-.08,it.z))}const kt=new Ee({color:"#1c1816"}),se=new Jt(.055,7,6);for(let it=0;it<Ht.length-1;it++){const Q=Ht[it],Ut=Ht[it+1],jt=new b().addVectors(Q,Ut).multiplyScalar(.5);jt.y-=.42;const qt=new Vo(Q,jt,Ut),ne=new A(new bn(qt,14,.012,4,!1),kt);t.add(ne);for(let oe=1;oe<=6;oe++){const ae=qt.getPointAt(oe/7),ie=new A(se,h);ie.position.set(ae.x,ae.y-.07,ae.z),t.add(ie)}}const j=new yn(Zr.map(it=>new b(it.x,te(it.x,it.z),it.z))),Dt=new lt({map:i.rock.map,normalMap:i.rock.normalMap,color:"#d4c9b8",roughness:.9}),ht=new b(0,1,0),_t=32;for(let it=0;it<=_t;it++){const Q=j.getPointAt(it/_t),Ut=te(Q.x,Q.z),jt=Wo(Q.x,Q.z),qt=new A(new Mt(.46+e()*.14,.56+e()*.16,.24,7),Dt);if(qt.position.set(Q.x+(e()-.5)*.14,Ut-.05,Q.z+(e()-.5)*.14),qt.quaternion.setFromUnitVectors(ht,jt),qt.rotateY(e()*Math.PI*2),qt.receiveShadow=!0,t.add(qt),it>0&&it<_t&&it%6===0){const ne=j.getTangentAt(it/_t),oe=Q.x-ne.z*.96,ae=Q.z+ne.x*.96,ie=te(oe,ae),Ne=new A(new Mt(.055,.07,1.35,6),s);Ne.position.set(oe,ie+.3,ae),Ne.castShadow=!0,t.add(Ne);const ln=Do(l,c);ln.scale.setScalar(.75),ln.position.set(oe,ie+.96,ae),t.add(ln)}}const zt=q.overlook,Ft=te(zt.x,zt.z)+.72,Yt=new Xt;Yt.position.set(zt.x,Ft,zt.z),Yt.rotation.y=.34;const xe=new A(new Rt(5.2,.18,4.2),n);xe.castShadow=!0,xe.receiveShadow=!0,Yt.add(xe);for(const it of[-2.3,2.3])for(const Q of[-1.8,1.8]){const Ut=new A(new Mt(.11,.13,4.6,8),s);Ut.position.set(it,-2.35,Q),Yt.add(Ut)}const Ue=[new b(-2.4,.98,-1.9),new b(-2.4,.98,1.9),new b(0,.98,1.9),new b(2.4,.98,1.9),new b(2.4,.98,-1.9)];for(const it of Ue){const Q=new A(new Mt(.08,.09,1.05,7),s);Q.position.set(it.x,.48,it.z),Q.castShadow=!0,Yt.add(Q)}R(Ue,Yt);for(const it of[-2.4,2.4]){const Q=Do(l,c);Q.position.set(it,1.02,1.9),Yt.add(Q)}const pe=new A(new Rt(2.1,.1,.54),n);pe.position.set(0,.52,-1.15),pe.castShadow=!0,Yt.add(pe);const tn=new A(new Rt(2.1,.44,.08),n);tn.position.set(0,.86,-1.4),tn.rotation.x=-.15,Yt.add(tn);for(const it of[-.88,.88]){const Q=new A(new Rt(.1,.52,.46),s);Q.position.set(it,.26,-1.15),Yt.add(Q)}const An=new _e;An.position.set(0,.57,-1.12),Yt.add(An);const ji=new A(new Rt(2.3,1.3,1.1),new Ee({visible:!1}));ji.position.set(0,.72,-1.15),ji.userData.interact={type:"overlookBench",label:"Click to sit at the Cliffside Overlook 🏔"},Yt.add(ji);const Ts=new Ke("#ffaa55",.35,11,1.6);Ts.position.set(0,1.6,1.2),Yt.add(Ts),u.push({light:Ts,base:10,flicker:.05,phase:2.9}),t.add(Yt);const Mn=q.boat,He=new Xt;He.position.set(Mn.x,.04,Mn.z),He.rotation.y=.65;const sr=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#c9a37a",roughness:.62,side:Me}),or=new lt({color:"#1b6d7c",roughness:.52}),Pi=(it=1,Q=1)=>{const Ut=new Es;return Ut.moveTo(0,-2.05*Q),Ut.quadraticCurveTo(.84*it,-.82*Q,.78*it,.5*Q),Ut.quadraticCurveTo(.58*it,1.52*Q,0,1.98*Q),Ut.quadraticCurveTo(-.58*it,1.52*Q,-.78*it,.5*Q),Ut.quadraticCurveTo(-.84*it,-.82*Q,0,-2.05*Q),Ut},xo=Pi(1,1),Fn=new ea;Fn.moveTo(0,-1.78),Fn.quadraticCurveTo(.71,-.72,.66,.45),Fn.quadraticCurveTo(.49,1.32,0,1.72),Fn.quadraticCurveTo(-.49,1.32,-.66,.45),Fn.quadraticCurveTo(-.71,-.72,0,-1.78),xo.holes.push(Fn);const Ri=new A(new vn(xo,{depth:.56,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:2}),sr);Ri.rotation.x=Math.PI/2,Ri.position.y=.4,Ri.castShadow=!0,Ri.receiveShadow=!0,He.add(Ri);const _o=Pi(1.03,1.015);_o.holes.push(Fn);const Mo=new A(new vn(_o,{depth:.055,bevelEnabled:!1}),or);Mo.rotation.x=Math.PI/2,Mo.position.y=.445,He.add(Mo);const As=new A(new vn(Pi(.86,.87),{depth:.12,bevelEnabled:!1}),s);As.rotation.x=Math.PI/2,As.position.y=-.02,As.receiveShadow=!0,He.add(As);for(const[it,Q]of[[-.68,1.12],[.22,1.24],[1.02,.88]]){const Ut=new A(new Rt(Q,.045,.24),n);Ut.position.set(0,.25,it),Ut.castShadow=!0,Ut.receiveShadow=!0,He.add(Ut)}for(const it of[-.34,.34]){const Q=new A(new Mt(.018,.022,2.05,6),n);Q.rotation.x=Math.PI/2,Q.position.set(it,.31,.08),Q.rotation.z=it*.14,He.add(Q);const Ut=new A(new Rt(.11,.018,.36),n);Ut.position.set(it*1.15,.31,-.92),Ut.rotation.y=it*.14,He.add(Ut)}const rr=new b(p.x+Math.sin(f)*(m*.72)+Math.cos(f)*(x*.48),w+.35,p.z+Math.cos(f)*(m*.72)-Math.sin(f)*(x*.48)),U=new b(Mn.x-1.15,.44,Mn.z-1.45),nt=new b().addVectors(rr,U).multiplyScalar(.5);nt.y=.22;const pt=new Vo(rr,nt,U);t.add(new A(new bn(pt,14,.024,5,!1),a));const ut=new A(new Jt(2.1,10,8),new Ee({visible:!1}));ut.position.set(0,.5,0),ut.userData.interact={type:"boat",label:"Click to sail the Rowboat"},He.add(ut);const et=new A(new Jt(1.15,8,6),new Ee({visible:!1}));et.position.set(0,.65,0),et.userData.interact={type:"campfire",label:"Click to stoke the Campfire"},St.add(et);let Nt=!1,Bt=0,Zt=1;function Kt(it){Nt=it}function re(){return Zt=Zt>1.2?1:2.1,Zt>1.2}function he(){return He.position.clone()}function $t(){return He.rotation.y}t.add(He);const ge=new lt({color:"#4f6d5c",roughness:.96,metalness:0}),Ce=[{x:-128,z:-98,r:22,h:14.5},{x:-158,z:-76,r:14,h:9.2},{x:118,z:-135,r:30,h:18},{x:162,z:-18,r:19,h:11},{x:-145,z:75,r:15,h:8.5},{x:96,z:148,r:20,h:10.5}];for(const it of Ce){const Q=new fn(it.r,it.h,16,4),Ut=Q.attributes.position;for(let qt=0;qt<Ut.count;qt++){const ne=Ut.getY(qt),oe=At(1,.5,Math.max(0,ne/it.h+.5)),ae=Math.atan2(Ut.getZ(qt),Ut.getX(qt)),ie=1+Math.sin(ae*3+it.x)*.24+Math.cos(ae*5+it.z)*.12;Ut.setX(qt,Ut.getX(qt)*ie*(1.15-.15*oe)),Ut.setZ(qt,Ut.getZ(qt)*ie),ne>it.h*.12&&Ut.setY(qt,ne-Math.sin(ae*2)*1.4)}Q.computeVertexNormals();const jt=new A(Q,ge);jt.position.set(it.x,it.h*.24-1.6,it.z),jt.scale.set(1.25,.85,.9),t.add(jt)}function Le(it,Q=0){const Ut=.22+Q*2.85;l.emissiveIntensity=Ut*1.35,h.emissiveIntensity=Ut*1.55;for(const qt of u){const ne=1+Math.sin(it*5.2+qt.phase)*qt.flicker+Math.sin(it*9.7+qt.phase)*qt.flicker*.5;qt.light.intensity=At(.3,qt.base,Math.pow(Q,.8))*ne}at.uTime.value=it,at.uIntensity.value=At(.72,1.35,Q)*Zt,It.intensity=At(5,22,Q)*Zt*(.88+Math.sin(it*8.3)*.08+Math.cos(it*13.7)*.05);const jt=Vt.attributes.position;for(let qt=0;qt<vt;qt++){const ne=Ot[qt],oe=(it*ne.speed+ne.offset)%1,ae=it*1.5+ne.angle+oe*3;jt.setXYZ(qt,Math.cos(ae)*ne.radius*(1+oe*1.4),.38+oe*2.35,Math.sin(ae)*ne.radius*(1+oe*1.4))}jt.needsUpdate=!0;for(const qt of Y){const ne=qt.userData.basePos,oe=qt.geometry.attributes.position,ae=qt.userData.phase;for(let ie=0;ie<oe.count;ie++){const Ne=ne[ie*3+1],ln=Math.max(0,(1.375-Ne)/2.75),Ze=Math.sin(it*1.65+Ne*1.8+ae)*.16*ln*ln,Cn=Math.cos(it*.95+ne[ie*3]*2+ae)*.09*ln;oe.setZ(ie,ne[ie*3+2]+Ze+Cn)}oe.needsUpdate=!0}if(Nt){Bt+=.0032;const qt=11.5,ne=9,oe=9.5+Math.cos(Bt)*qt,ae=34.5+Math.sin(Bt)*ne,ie=9.5+Math.cos(Bt+.02)*qt,Ne=34.5+Math.sin(Bt+.02)*ne;He.position.set(oe,.09+Math.sin(it*1.15)*.1,ae),He.rotation.y=Math.atan2(ie-oe,Ne-ae)}else He.position.set(Mn.x,.07+Math.sin(it*1.05+.3)*.09,Mn.z),He.rotation.y=.65;He.rotation.z=Math.sin(it*.92+1.1)*.042,He.rotation.x=Math.cos(it*.78+.4)*.032}const an=new b;return{root:t,hitMeshes:[ut,et,ji,...Lt],setBoatSailing:Kt,isBoatSailing:()=>Nt,getBoatWorldPos:he,getBoatHeading:$t,getOverlookBenchWorld:()=>(t.updateWorldMatrix(!0,!0),An.getWorldPosition(an),{pos:an.clone(),yaw:.34}),getCampfireBenchesWorld:()=>(t.updateWorldMatrix(!0,!0),bt.map(it=>{const Q=new b;return it.anchor.getWorldPosition(Q),{pos:Q,yaw:it.yaw}})),toggleFireBoost:re,update:Le}}const be={golden:{label:"Golden Hour",sunDir:new b(-.76,.28,-.58).normalize(),sunColor:"#ffe0b3",sunIntensity:3.1,hemiSky:"#8fc5e8",hemiGround:"#826b4e",hemiIntensity:1.05,zenith:"#2160a8",mid:"#6baad6",horizon:"#ffd29e",cloudLight:"#fff4e3",cloudShade:"#889db6",cloudDensity:.45,shallow:"#3be2d5",waterMid:"#0a9cb8",waterDeep:"#093461",fogColor:"#edd0ad",fogDensity:.0029,exposure:1.05,starAmount:0,moonAmount:0,sunDisc:1,nightAmount:.08,biolum:0,bloomStrength:.22},sunset:{label:"Sunset",sunDir:new b(-.84,.085,-.53).normalize(),sunColor:"#ff9659",sunIntensity:2.75,hemiSky:"#806aa8",hemiGround:"#593b32",hemiIntensity:.72,zenith:"#242f6e",mid:"#9c5c85",horizon:"#ff9e68",cloudLight:"#ffc194",cloudShade:"#5d476c",cloudDensity:.54,shallow:"#2abfb8",waterMid:"#1c6c91",waterDeep:"#10244a",fogColor:"#d98f70",fogDensity:.0034,exposure:1.02,starAmount:.28,moonAmount:.22,sunDisc:1.35,nightAmount:.58,biolum:.05,bloomStrength:.34},twilight:{label:"Blue Hour",sunDir:new b(-.86,-.04,-.51).normalize(),sunColor:"#d47f7e",sunIntensity:.55,hemiSky:"#435899",hemiGround:"#242838",hemiIntensity:.62,zenith:"#0c193f",mid:"#2c4178",horizon:"#c97c88",cloudLight:"#d1929e",cloudShade:"#2d375c",cloudDensity:.44,shallow:"#17758a",waterMid:"#103b66",waterDeep:"#091938",fogColor:"#4c4e75",fogDensity:.0036,exposure:1.12,starAmount:.72,moonAmount:.75,sunDisc:.25,nightAmount:.88,biolum:.38,bloomStrength:.42},night:{label:"Starry Night",sunDir:new b(.45,.36,-.82).normalize(),sunColor:"#c2d8f8",sunIntensity:1.25,hemiSky:"#2e4a82",hemiGround:"#1a2538",hemiIntensity:.72,zenith:"#030816",mid:"#0c1c3f",horizon:"#203a68",cloudLight:"#405b8e",cloudShade:"#101d38",cloudDensity:.28,shallow:"#12647a",waterMid:"#072c4e",waterDeep:"#04142c",fogColor:"#15284a",fogDensity:.0031,exposure:1.25,starAmount:1,moonAmount:1,sunDisc:0,nightAmount:1,biolum:.9,bloomStrength:.46}};function tx(i,t,e){const s=new Float32Array(5400),o=new Float32Array(1800*3),r=new Float32Array(1800),a=new we;a.setAttribute("position",new Ve(s,3)),a.setAttribute("color",new Ve(o,3)),a.setAttribute("size",new Ve(r,1));const c=new qe({uniforms:{uMap:{value:t}},transparent:!0,depthWrite:!1,blending:En,vertexColors:!0,vertexShader:`
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (420.0 / max(1.0, -mv.z));
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying vec3 vColor;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        if (t.a < 0.02) discard;
        gl_FragColor = vec4(vColor * t.rgb * 1.65, t.a);
      }
    `}),l=new bs(a,c);l.frustumCulled=!1,i.add(l);const h=new Ke("#ffd6a0",0,140,1.4);h.position.set(0,26,18),i.add(h);const u=Array.from({length:1800},()=>({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1,size:1,rocket:!1})),d=[["#ffd87a","#ff9f5a","#fff5d6"],["#ff8fa3","#ffd2b3","#ffeef2"],["#75f5ea","#a6d8ff","#f0ffff"],["#d9a7ff","#ffd6a5","#fff8ee"]];let p=0,g=!1,v=.25,m=0;function f(){for(let I=0;I<1800;I++){const y=(p+I)%1800;if(!u[y].active)return p=(y+1)%1800,u[y]}const C=u[p];return p=(p+1)%1800,C}function w(){const C=f(),I=(Math.random()-.5)*48-6,y=-26-Math.random()*22;C.active=!0,C.rocket=!0,C.x=I,C.y=4,C.z=y,C.vx=(Math.random()-.5)*3.5,C.vy=24+Math.random()*9,C.vz=(Math.random()-.5)*2.5,C.life=0,C.maxLife=.85+Math.random()*.35,C.r=1,C.g=.9,C.b=.68,C.size=2.2}function x(C,I,y,M=!1){m+=1;const T=M||m%3===0,R=T?["#ff7aa2","#ffd1c2","#fff0f5"]:d[Math.floor(Math.random()*d.length)],N=new Ct(R[0]),W=new Ct(R[1]);if(T)for(let D=0;D<96;D++){const k=f(),F=D/96*Math.PI*2,L=16*Math.pow(Math.sin(F),3)*.52,V=(13*Math.cos(F)-5*Math.cos(2*F)-2*Math.cos(3*F)-Math.cos(4*F))*.52;k.active=!0,k.rocket=!1,k.x=C,k.y=I,k.z=y,k.vx=L*(1.2+Math.random()*.14),k.vy=V*(1.2+Math.random()*.14)+1.8,k.vz=(Math.random()-.5)*1.4,k.life=0,k.maxLife=2.4+Math.random()*.6;const H=D%3===0?W:N;k.r=H.r,k.g=H.g,k.b=H.b,k.size=2.1+Math.random()*.9}else{const B=115+Math.floor(Math.random()*60);for(let D=0;D<B;D++){const k=f(),F=Math.random()*Math.PI*2,L=Math.acos(2*Math.random()-1),V=(8.5+Math.random()*12)*(.85+Math.random()*.35);k.active=!0,k.rocket=!1,k.x=C,k.y=I,k.z=y,k.vx=Math.sin(L)*Math.cos(F)*V,k.vy=Math.cos(L)*V,k.vz=Math.sin(L)*Math.sin(F)*V,k.life=0,k.maxLife=1.85+Math.random()*1.1;const H=D%3===0?W:N;k.r=H.r,k.g=H.g,k.b=H.b,k.size=1.65+Math.random()*1.35}}h.position.set(C,I,y),h.color.copy(N),h.intensity=78,e&&e()}function _(){x(-14,34,-26,!0),x(4,37,-30,!0),x(20,32,-24,!0)}function z(C){g=C,C&&(w(),w(),v=.7)}function E(C){g&&(v-=C,v<=0&&(w(),Math.random()>.6&&w(),v=.85+Math.random()*1.15)),h.intensity*=Math.pow(.08,C);const I=a.attributes.position.array,y=a.attributes.color.array,M=a.attributes.size.array;for(let T=0;T<1800;T++){const R=u[T];if(!R.active){I[T*3+1]=-999,M[T]=0;continue}if(R.life+=C,R.rocket){if(R.vy-=5.8*C,R.x+=R.vx*C,R.y+=R.vy*C,R.z+=R.vz*C,Math.random()<.55){const B=f();B.active=!0,B.rocket=!1,B.x=R.x,B.y=R.y,B.z=R.z,B.vx=(Math.random()-.5)*.8,B.vy=-1.2,B.vz=(Math.random()-.5)*.8,B.life=0,B.maxLife=.35,B.r=1,B.g=.78,B.b=.45,B.size=.7}(R.life>=R.maxLife||R.vy<2.2)&&(R.active=!1,x(R.x,R.y,R.z))}else{const B=Math.pow(.42,C);R.vx*=B,R.vy=R.vy*B-4.2*C,R.vz*=B,R.x+=R.vx*C,R.y+=R.vy*C,R.z+=R.vz*C,(R.life>=R.maxLife||R.y<.2)&&(R.active=!1)}const N=R.active?ce(1-R.life/R.maxLife,0,1):0,W=R.rocket?1:.78+.22*Math.sin(R.life*28+T);I[T*3]=R.x,I[T*3+1]=R.y,I[T*3+2]=R.z,y[T*3]=R.r*N*W,y[T*3+1]=R.g*N*W,y[T*3+2]=R.b*N*W,M[T]=R.size*(R.rocket?1:N*.85+.15)}a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0,a.attributes.size.needsUpdate=!0}return{setEnabled:z,isEnabled:()=>g,update:E,burstNow:w,launchHeartSalvo:_}}function ex({renderer:i,scene:t,sky:e,ocean:n,terrain:s,sunLight:o,hemiLight:r,bloomPass:a}){const c=new qc(i);c.compileEquirectangularShader();const l=new ed,h=new A(new Jt(40,24,16),e.mesh.material);l.add(h);const u={sunDir:be.sunset.sunDir.clone(),sunColor:new Ct(be.sunset.sunColor),sunIntensity:be.sunset.sunIntensity,hemiSky:new Ct(be.sunset.hemiSky),hemiGround:new Ct(be.sunset.hemiGround),hemiIntensity:be.sunset.hemiIntensity,zenith:new Ct(be.sunset.zenith),mid:new Ct(be.sunset.mid),horizon:new Ct(be.sunset.horizon),cloudLight:new Ct(be.sunset.cloudLight),cloudShade:new Ct(be.sunset.cloudShade),cloudDensity:be.sunset.cloudDensity,shallow:new Ct(be.sunset.shallow),waterMid:new Ct(be.sunset.waterMid),waterDeep:new Ct(be.sunset.waterDeep),fogColor:new Ct(be.sunset.fogColor),fogDensity:be.sunset.fogDensity,exposure:be.sunset.exposure,starAmount:be.sunset.starAmount,moonAmount:be.sunset.moonAmount,sunDisc:be.sunset.sunDisc,nightAmount:be.sunset.nightAmount,biolum:be.sunset.biolum,bloomStrength:be.sunset.bloomStrength};let d="sunset",p=!1,g=.25;const v=["golden","sunset","twilight","night"];let m=null,f=-10,w=!0;function x(){o.position.copy(u.sunDir).multiplyScalar(75),o.color.copy(u.sunColor),o.intensity=u.sunIntensity,r.color.copy(u.hemiSky),r.groundColor.copy(u.hemiGround),r.intensity=u.hemiIntensity,e.uniforms.uSunDir.value.copy(u.sunDir),e.uniforms.uZenithColor.value.copy(u.zenith),e.uniforms.uMidColor.value.copy(u.mid),e.uniforms.uHorizonColor.value.copy(u.horizon),e.uniforms.uSunColor.value.copy(u.sunColor),e.uniforms.uCloudLight.value.copy(u.cloudLight),e.uniforms.uCloudShade.value.copy(u.cloudShade),e.uniforms.uCloudDensity.value=u.cloudDensity,e.uniforms.uStarAmount.value=u.starAmount,e.uniforms.uMoonAmount.value=u.moonAmount,e.uniforms.uSunDiscIntensity.value=u.sunDisc,n.uniforms.uSunDir.value.copy(u.sunDir),n.uniforms.uSunColor.value.copy(u.sunColor),n.uniforms.uSkyHorizon.value.copy(u.horizon),n.uniforms.uSkyZenith.value.copy(u.zenith),n.uniforms.uShallowColor.value.copy(u.shallow),n.uniforms.uMidColor.value.copy(u.waterMid),n.uniforms.uDeepColor.value.copy(u.waterDeep),n.uniforms.uFogColor.value.copy(u.fogColor),n.uniforms.uFogDensity.value=u.fogDensity,n.uniforms.uSunIntensity.value=ce(u.sunIntensity/3,0,1.2),n.uniforms.uMoonAmount.value=u.moonAmount,n.uniforms.uBiolumAmount.value=u.biolum,s.uniforms.uSunDir.value.copy(u.sunDir),s.uniforms.uSunIntensity.value=ce(u.sunIntensity/2.8,.05,1.2),t.fog.color.copy(u.fogColor),t.fog.density=u.fogDensity,i.toneMappingExposure=u.exposure,a&&(a.strength=u.bloomStrength)}function _(){const I=c.fromScene(l,.035);m&&m.dispose(),m=I,t.environment=I.texture}function z(I){if(!be[I])return;d=I,p=!1;const y=v.indexOf(I);y>=0&&(g=y/v.length),w=!0}function E(I){if(p=I,I){const y=v.indexOf(d);g=Math.max(0,y)/v.length,w=!0}}function C(I,y){if(p){g=(g+I*.028)%1;const T=g*v.length,R=Math.floor(T)%v.length,N=(R+1)%v.length,W=T-Math.floor(T),B=W*W*(3-2*W),D=be[v[R]],k=be[v[N]];u.sunDir.lerpVectors(D.sunDir,k.sunDir,B).normalize(),u.sunColor.lerpColors(new Ct(D.sunColor),new Ct(k.sunColor),B),u.sunIntensity=At(D.sunIntensity,k.sunIntensity,B),u.hemiSky.lerpColors(new Ct(D.hemiSky),new Ct(k.hemiSky),B),u.hemiGround.lerpColors(new Ct(D.hemiGround),new Ct(k.hemiGround),B),u.hemiIntensity=At(D.hemiIntensity,k.hemiIntensity,B),u.zenith.lerpColors(new Ct(D.zenith),new Ct(k.zenith),B),u.mid.lerpColors(new Ct(D.mid),new Ct(k.mid),B),u.horizon.lerpColors(new Ct(D.horizon),new Ct(k.horizon),B),u.cloudLight.lerpColors(new Ct(D.cloudLight),new Ct(k.cloudLight),B),u.cloudShade.lerpColors(new Ct(D.cloudShade),new Ct(k.cloudShade),B),u.cloudDensity=At(D.cloudDensity,k.cloudDensity,B),u.shallow.lerpColors(new Ct(D.shallow),new Ct(k.shallow),B),u.waterMid.lerpColors(new Ct(D.waterMid),new Ct(k.waterMid),B),u.waterDeep.lerpColors(new Ct(D.waterDeep),new Ct(k.waterDeep),B),u.fogColor.lerpColors(new Ct(D.fogColor),new Ct(k.fogColor),B),u.fogDensity=At(D.fogDensity,k.fogDensity,B),u.exposure=At(D.exposure,k.exposure,B),u.starAmount=At(D.starAmount,k.starAmount,B),u.moonAmount=At(D.moonAmount,k.moonAmount,B),u.sunDisc=At(D.sunDisc,k.sunDisc,B),u.nightAmount=At(D.nightAmount,k.nightAmount,B),u.biolum=At(D.biolum,k.biolum,B),u.bloomStrength=At(D.bloomStrength,k.bloomStrength,B),d=v[R],w=!0}else{const T=be[d],R=1-Math.exp(-I*2.4);u.sunDir.lerp(T.sunDir,R).normalize(),u.sunColor.lerp(new Ct(T.sunColor),R),u.sunIntensity=At(u.sunIntensity,T.sunIntensity,R),u.hemiSky.lerp(new Ct(T.hemiSky),R),u.hemiGround.lerp(new Ct(T.hemiGround),R),u.hemiIntensity=At(u.hemiIntensity,T.hemiIntensity,R),u.zenith.lerp(new Ct(T.zenith),R),u.mid.lerp(new Ct(T.mid),R),u.horizon.lerp(new Ct(T.horizon),R),u.cloudLight.lerp(new Ct(T.cloudLight),R),u.cloudShade.lerp(new Ct(T.cloudShade),R),u.cloudDensity=At(u.cloudDensity,T.cloudDensity,R),u.shallow.lerp(new Ct(T.shallow),R),u.waterMid.lerp(new Ct(T.waterMid),R),u.waterDeep.lerp(new Ct(T.waterDeep),R),u.fogColor.lerp(new Ct(T.fogColor),R),u.fogDensity=At(u.fogDensity,T.fogDensity,R),u.exposure=At(u.exposure,T.exposure,R),u.starAmount=At(u.starAmount,T.starAmount,R),u.moonAmount=At(u.moonAmount,T.moonAmount,R),u.sunDisc=At(u.sunDisc,T.sunDisc,R),u.nightAmount=At(u.nightAmount,T.nightAmount,R),u.biolum=At(u.biolum,T.biolum,R),u.bloomStrength=At(u.bloomStrength,T.bloomStrength,R)}x();const M=Math.abs(u.nightAmount-be[d].nightAmount)+Math.abs(u.sunIntensity-be[d].sunIntensity);return w&&y-f>(p?.6:.35)&&(_(),f=y,!p&&M<.015&&(w=!1)),u.nightAmount}return x(),_(),{setMood:z,setTimeLapse:E,isTimeLapse:()=>p,update:C,getMood:()=>d}}const su={type:"change"},Al={type:"start"},xd={type:"end"},kr=new Qo,ou=new Fi,nx=Math.cos(70*Mf.DEG2RAD),je=new b,wn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ec=1e-6;class ix extends _1{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.enabled=!0,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:qs.ROTATE,TWO:qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new Vi,this._lastTargetPosition=new b,this._quat=new Vi().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tu,this._sphericalDelta=new tu,this._scale=1,this._panOffset=new b,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new b,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ox.bind(this),this._onPointerDown=sx.bind(this),this._onPointerUp=rx.bind(this),this._onContextMenu=fx.bind(this),this._onMouseWheel=lx.bind(this),this._onKeyDown=hx.bind(this),this._onTouchStart=ux.bind(this),this._onTouchMove=dx.bind(this),this._onMouseDown=ax.bind(this),this._onMouseMove=cx.bind(this),this._interceptControlDown=px.bind(this),this._interceptControlUp=mx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(su),this.update(),this.state=Re.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=je.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new b(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(kr.origin.copy(this.object.position),kr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kr.direction))<nx?this.object.lookAt(this.target):(ou.setFromNormalAndCoplanarPoint(this.object.up,this.target),kr.intersectPlane(ou,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ec||this._lastTargetPosition.distanceToSquared(this.target)>ec?(this.dispatchEvent(su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let o=je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function sx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ox(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function rx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xd),this.state=Re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ax(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case Ks.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case Ks.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Al)}function cx(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Al),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xd))}function hx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function ux(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case qs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Al)}function dx(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function fx(i){this.enabled!==!1&&i.preventDefault()}function px(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const nc={hero:{label:"Lagoon",pos:new b(31.5,16.5,72),target:new b(1.5,13,-1)},clockTower:{label:"Clocktower",pos:new b(9.4,18.2,41.2),target:new b(-.6,17.5,-2.5)},villa:{label:"Villa",pos:new b(24.5,6.2,33.5),target:new b(20.5,2.8,19.5)},ferris:{label:"Ferris",pos:new b(39.8,11.4,31),target:new b(25.4,8.2,5.8)},sunsetPlain:{label:"Sunset Plain",pos:new b(-34.5,11.2,16.5),target:new b(-24.8,2.8,2.8)},sunsetBench:{label:"Sunset Bench",pos:new b(-19.5,4.9,9.2),target:new b(-26.8,3.6,4.4)},loveSwing:{label:"Love Swing",pos:new b(-25.8,5.2,4.8),target:new b(-27.8,4.1,-.4)},starlightPlain:{label:"Tulip Garden",pos:new b(10.6,7.6,-31.8),target:new b(3.2,3.8,-21)},dinner:{label:"Dinner",pos:new b(-4.2,3.2,18.8),target:new b(-10.2,2,12.2)},photos:{label:"Photos",pos:new b(14.8,3.1,15.8),target:new b(12.8,2.7,9.8)},sunflowers:{label:"Sunflowers",pos:new b(21.2,5.2,7.6),target:new b(14.2,3.2,-2.5)},pier:{label:"Pier",pos:new b(10.5,4.8,40.5),target:new b(-2.6,2.6,15)},cabana:{label:"Cabana",pos:new b(-1.2,3.6,15.6),target:new b(-6.8,2.9,6.2)},overlook:{label:"Overlook",pos:new b(-12.4,13.8,-12.6),target:new b(2.5,1.5,18)},aerial:{label:"Aerial",pos:new b(28,50,66),target:new b(5,1.5,3)}};function Uo(i,t){let e=te(i,t);const n=q.pierStart,s=q.pierEnd,o=s.x-n.x,r=s.z-n.z,a=Math.hypot(o,r),c=o/a,l=r/a,h=i-n.x,u=t-n.z,d=h*c+u*l,p=Math.abs(-h*l+u*c),g=d>a-.5?2.4:1.55;return d>-6.6&&d<a+3.2&&p<g&&(e=Math.max(e,1.08)),Math.hypot(i-q.cabana.x,t-q.cabana.z)<2.95&&(e=Math.max(e,te(q.cabana.x,q.cabana.z)+.56)),Math.hypot(i-q.overlook.x,t-q.overlook.z)<2.85&&(e=Math.max(e,te(q.overlook.x,q.overlook.z)+.78)),Math.hypot(i-q.villa.x,t-q.villa.z)<5.2&&(e=Math.max(e,1.38)),i>14.2&&i<21&&t>9.5&&t<17.5&&(e=Math.max(e,1.2)),Math.hypot(i-q.ferrisWheel.x,t-q.ferrisWheel.z)<4.5&&(e=Math.max(e,te(q.ferrisWheel.x,q.ferrisWheel.z)+.42)),Math.hypot(i-q.clockTower.x,t-q.clockTower.z)<4.7&&(e=Math.max(e,te(q.clockTower.x,q.clockTower.z)+.42)),e}function gx(i,t,e){const n=new ix(i,t);n.enableDamping=!0,n.dampingFactor=.055,n.maxPolarAngle=Math.PI*.488,n.minPolarAngle=.12,n.minDistance=4.2,n.maxDistance=145,n.autoRotate=!0,n.autoRotateSpeed=.25,i.position.copy(nc.hero.pos),n.target.copy(nc.hero.target),n.update();let s="orbit",o=null;const r={},a=new b;let c=0,l=.22,h=!1,u=0,d=0,p=!1,g=1;const v={x:0,y:0};let m=null,f=null,w=[];function x(L,V,H,st,wt){const $=L-H,rt=V-st,Et=Math.hypot($,rt);if(Et<wt&&Et>1e-4){const Y=wt/Et;return[H+$*Y,st+rt*Y]}return[L,V]}function _(L,V,H,st,wt,$){if(L>H&&L<st&&V>wt&&V<$){const rt=L-H,Et=st-L,Y=V-wt,ot=$-V,ft=Math.min(rt,Et,Y,ot);return ft===rt?[H,V]:ft===Et?[st,V]:ft===Y?[L,wt]:[L,$]}return[L,V]}function z(L,V,H,st,wt,$,rt){const Et=wt-H,Y=$-st,ot=Et*Et+Y*Y,ft=ot>0?ce(((L-H)*Et+(V-st)*Y)/ot,0,1):0;return x(L,V,H+Et*ft,st+Y*ft,rt)}function E(L,V){for(let st=0;st<2;st++){for(const G of w)[L,V]=x(L,V,G.x,G.y,.78);[L,V]=x(L,V,q.clockTower.x,q.clockTower.z,3.65),[L,V]=x(L,V,q.campfire.x,q.campfire.z,1.48);for(const G of[-.55,Math.PI-.65]){const X=q.campfire.x+Math.cos(G)*2.15,K=q.campfire.z+Math.sin(G)*2.15;[L,V]=x(L,V,X,K,.78)}[L,V]=x(L,V,q.dinner.x,q.dinner.z,1.45),[L,V]=z(L,V,q.photoStation.x-2.3,q.photoStation.z+.6,q.photoStation.x+2.3,q.photoStation.z-.6,.62),[L,V]=x(L,V,q.sunsetBench.x,q.sunsetBench.z,1.18);const wt=Math.atan2(-.84,-.53);for(const G of[-1.65,1.65]){const X=q.loveSwing.x+Math.cos(wt)*G,K=q.loveSwing.z-Math.sin(wt)*G;[L,V]=x(L,V,X,K,.75)}[L,V]=x(L,V,-20.2,-4.6,.92);for(const G of[-1.55,1.55]){const X=-22.2+Math.cos(.65)*G,K=-3.8-Math.sin(.65)*G;[L,V]=x(L,V,X,K,.45)}const $=q.cabana;for(const[G,X]of[[-2.2,-1.8],[2.2,-1.8],[-2.2,1.8],[2.2,1.8]])[L,V]=x(L,V,$.x+G,$.z+X,.52);[L,V]=_(L,V,$.x-1.6,$.x+1.6,$.z-2.1,$.z-.25),[L,V]=x(L,V,q.ferrisWheel.x,q.ferrisWheel.z,1.85),[L,V]=_(L,V,16.4,24.8,15.2,23),[L,V]=x(L,V,q.overlook.x-.35,q.overlook.z-1.05,1),[L,V]=x(L,V,q.starlightPlain.x,q.starlightPlain.z-1.6,1.15);const rt=q.pierStart,Et=q.pierEnd,Y=Et.x-rt.x,ot=Et.z-rt.z,ft=Math.hypot(Y,ot),mt=Y/ft,yt=ot/ft,tt=L-rt.x,gt=V-rt.z,S=tt*mt+gt*yt,Z=-tt*yt+gt*mt;if(S>-4.2&&S<ft+2.9&&Math.abs(Z)<3.4){const G=(S>ft-.5?2.1:1.18)-.078;if(Math.abs(Z)>G&&Math.abs(Z)<G+1.4){const X=Math.sign(Z)*G;L=rt.x+mt*S-yt*X,V=rt.z+yt*S+mt*X}}}return[L,V]}const C=()=>{n.autoRotate=!1,o=null};n.addEventListener("start",C);function I(L){const V=nc[L];V&&(s==="walk"&&y("orbit"),n.autoRotate=!1,o={startPos:i.position.clone(),endPos:V.pos.clone(),startTarget:n.target.clone(),endTarget:V.target.clone(),t:0,duration:1.35})}function y(L,V=null){if(L===s)return s;if(s=L,o=null,s==="walk"){n.enabled=!1;const H=q.pierSpawn;e?a.set(e.position.x,Uo(e.position.x,e.position.z),e.position.z):a.set(H.x,Uo(H.x,H.z),H.z),V!==null?c=V:a.z>14?c=Math.atan2(q.pierEnd.x-q.pierStart.x,q.pierEnd.z-q.pierStart.z):c=Math.atan2(a.x-q.cabana.x,a.z-q.cabana.z)-.1,l=.22,m=null,f=null}else{n.enabled=!0;const H=new b(0,0,-1).applyQuaternion(i.quaternion);n.target.copy(i.position).addScaledVector(H,10),n.target.y=Math.max(.8,n.target.y),n.update(),p=!1}return s}const M=L=>{const V=L.key.toLowerCase();r[V]=!0},T=L=>{const V=L.key.toLowerCase();r[V]=!1},R=L=>{s==="walk"&&(L.target.closest(".hud, .joystick, .photo-modal, .builder-panel")||(h=!0,u=L.clientX,d=L.clientY))},N=L=>{if(s!=="walk")return;if([...document.querySelectorAll(".photo-modal, .welcome-veil")].some(H=>!H.classList.contains("hidden"))||L.target.closest(".hud, .joystick, .photo-modal, .welcome-veil")){m=null,f=null;return}if(L.pointerType==="touch"){if(!h)return;const H=L.clientX-u,st=L.clientY-d;u=L.clientX,d=L.clientY,c-=H*.0042,l=ce(l+st*.0038,-.55,.72);return}if(m!==null&&f!==null){const H=ce(L.clientX-m,-60,60),st=ce(L.clientY-f,-60,60);c-=H*.0034,l=ce(l+st*.0028,-.45,.78)}m=L.clientX,f=L.clientY},W=()=>{h=!1};window.addEventListener("keydown",M),window.addEventListener("keyup",T),window.addEventListener("pointerdown",R),window.addEventListener("pointermove",N),window.addEventListener("pointerup",W);const B=new b,D=new b,k=new b;function F(L){if(s==="orbit"){if(o){o.t+=L/o.duration;const yt=o.t>=1?1:1-Math.pow(1-o.t,3);i.position.lerpVectors(o.startPos,o.endPos,yt),n.target.lerpVectors(o.startTarget,o.endTarget,yt),o.t>=1&&(o=null)}n.update();return}let V=0,H=0;(r.w||r.arrowup)&&(V+=1),(r.s||r.arrowdown)&&(V-=1),(r.d||r.arrowright)&&(H+=1),(r.a||r.arrowleft)&&(H-=1),V+=-v.y,H+=v.x,g=r.shift?1.65:1;const st=5*g;B.set(-Math.sin(c),0,-Math.cos(c)),D.set(Math.cos(c),0,-Math.sin(c)),k.set(0,0,0),k.addScaledVector(B,V),k.addScaledVector(D,H),k.lengthSq()>1&&k.normalize();let wt=a.x+k.x*st*L,$=a.z+k.z*st*L;[wt,$]=E(wt,$),Uo(wt,$)>-.45&&Math.hypot(wt,$)<42&&(a.x=wt,a.z=$);const Et=Math.max(Uo(a.x,a.z),-.35);if(a.y+=(Et-a.y)*Math.min(1,L*11),p=k.lengthSq()>.04,e&&(e.position.copy(a),p)){let tt=Math.atan2(k.x,k.z)-e.rotation.y;for(;tt>Math.PI;)tt-=Math.PI*2;for(;tt<-Math.PI;)tt+=Math.PI*2;e.rotation.y+=tt*Math.min(1,L*9)}const Y=4.6,ot=a.x+Math.sin(c)*Y*Math.cos(l),ft=a.z+Math.cos(c)*Y*Math.cos(l),mt=Math.max(Uo(ot,ft)+.9,a.y+1.85+Math.sin(l)*Y*.85);i.position.lerp(new b(ot,mt,ft),Math.min(1,L*10)),i.lookAt(a.x,a.y+1.38,a.z)}return{orbit:n,setMode:y,getMode:()=>s,getWalkStatus:()=>({moving:s==="walk"&&p,speedFactor:g}),goToViewpoint:I,cancelGlide:()=>{o=null},setObstacles:L=>{w=Array.isArray(L)?L:[]},setJoystick:(L,V)=>{v.x=L,v.y=V},update:F}}const ic="./audio/until-i-found-you.mp3";function vx(){let i=null,t=null,e=null,n=null,s=null,o=null,r=null,a=null,c=!1,l=!0,h=null,u=0,d=0,p=0,g=null,v=fetch(ic).then(Y=>{if(!Y.ok)throw new Error(`HTTP ${Y.status} loading ${ic}`);return Y.arrayBuffer()}).then(Y=>(g=Y,i&&c&&l&&!m&&!f&&D(),Y)).catch(Y=>(console.error("[audio] Failed to fetch song:",Y),null)),m=null,f=null,w=null,x=!1,_=0,z=0,E=!0,C=!1,I=null;const y=[[261.63,329.63,392,493.88,587.33],[220,261.63,329.63,392,493.88],[174.61,220,261.63,329.63,392],[196,246.94,293.66,329.63,440]],M=[0,2,1,3,4,2,3,1];function T(){return!c||!l||!E?1e-4:Math.min(.92,.72+p)}function R(){if(!i)return;const Y=c&&l&&E;if(e&&e.gain.setTargetAtTime(Y?.065:.28,i.currentTime,.55),n&&n.gain.setTargetAtTime(Y?.014:.05,i.currentTime,.55),a){const ot=!E&&l;a.gain.setTargetAtTime(ot?.85:1e-4,i.currentTime,.35)}}function N(){if(I)return I;const Y=document.createElement("audio");return Y.id="bgSong",Y.src=ic,Y.loop=!0,Y.preload="auto",Y.setAttribute("playsinline",""),Y.style.display="none",Y.volume=.58,Y.addEventListener("error",()=>{var ot,ft;console.error("[audio] DOM <audio> fallback error:",(ot=Y.error)==null?void 0:ot.code,(ft=Y.error)==null?void 0:ft.message),E=!1,R()}),document.body.appendChild(Y),I=Y,Y}function W(){C=!0;const Y=N();if(Y.volume=Math.min(.82,.58+p),c&&l){const ot=Y.play();ot&&typeof ot.catch=="function"&&ot.catch(ft=>{console.error("[audio] DOM <audio> play() rejected:",ft==null?void 0:ft.name,ft==null?void 0:ft.message)})}}function B(){if(!i||!m||!r||!c||!l||x&&w)return;const Y=i.createBufferSource();Y.buffer=m,Y.loop=!0,Y.connect(r);const ot=z%m.duration;_=i.currentTime,w=Y,x=!0,r.gain.cancelScheduledValues(i.currentTime),r.gain.setValueAtTime(Math.max(1e-4,r.gain.value),i.currentTime),r.gain.linearRampToValueAtTime(T(),i.currentTime+1.4),Y.start(0,ot)}function D(){if(C){W();return}if(m){B();return}f||!i||(f=(g?Promise.resolve(g):v).then(Y=>{if(!Y)throw new Error("Empty audio buffer");const ot=Y.slice(0);return new Promise((ft,mt)=>{const yt=i.decodeAudioData(ot,ft,mt);yt&&typeof yt.then=="function"&&yt.then(ft,mt)})}).then(Y=>{m=Y,g=null,E=!0,R(),c&&l&&(i.state==="suspended"&&i.resume().catch(()=>{}),B())}).catch(Y=>{console.error("[audio] Web Audio decodeAudioData failed, trying DOM <audio>:",Y),W()}))}function k(){if(E){if(C){const Y=N();Y.volume=Math.min(.82,.58+p),c&&l?Y.paused&&Y.play().catch(ot=>console.error("[audio] DOM play() rejected:",ot)):Y.paused||Y.pause();return}if(c&&l)i&&i.state==="suspended"&&i.resume().catch(()=>{}),m?B():D();else if(i&&r&&x){const Y=i.currentTime;r.gain.cancelScheduledValues(Y),r.gain.setTargetAtTime(1e-4,Y,.14);const ot=w;z=m?(z+Math.max(0,Y-_))%m.duration:0,x=!1,w=null,setTimeout(()=>{if(ot)try{ot.stop(),ot.disconnect()}catch{}},420)}}}function F(Y,ot=5){const ft=Y.sampleRate*ot,mt=Y.createBuffer(1,ft,Y.sampleRate),yt=mt.getChannelData(0);let tt=0,gt=0,S=0;for(let Z=0;Z<ft;Z++){const G=Math.random()*2-1;tt=.997*tt+G*.029,gt=.985*gt+G*.032,S=.95*S+G*.048,yt[Z]=(tt+gt+S+G*.02)*.85}return mt}function L(Y,ot,ft=2.8,mt=.036,yt=!1){if(!i||!t||!c||!yt&&(!l||E))return;const tt=i.currentTime,gt=i.createOscillator(),S=i.createOscillator();gt.type="sine",S.type="triangle",gt.frequency.setValueAtTime(Y,tt),S.frequency.setValueAtTime(Y*2,tt);const Z=i.createBiquadFilter();Z.type="lowpass",Z.frequency.setValueAtTime(1450,tt),Z.frequency.exponentialRampToValueAtTime(420,tt+ft);const G=i.createGain();G.gain.setValueAtTime(1e-4,tt),G.gain.linearRampToValueAtTime(mt,tt+.035),G.gain.exponentialRampToValueAtTime(1e-4,tt+ft);const X=i.createGain();X.gain.value=.14,gt.connect(Z),S.connect(X),X.connect(Z),Z.connect(G),G.connect(yt?t:a),ot&&!yt&&G.connect(ot),gt.start(tt),S.start(tt),gt.stop(tt+ft+.1),S.stop(tt+ft+.1)}function V(){if(i)return;const Y=window.AudioContext||window.webkitAudioContext;if(!Y){W();return}i=new Y,t=i.createGain(),t.gain.value=.001,t.connect(i.destination),r=i.createGain(),r.gain.value=1e-4,r.connect(t),h=F(i,5);const ot=i.createBufferSource();ot.buffer=h,ot.loop=!0;const ft=i.createBiquadFilter();ft.type="lowpass",ft.frequency.value=290,e=i.createGain(),e.gain.value=E&&l?.065:.28;const mt=i.createOscillator();mt.type="sine",mt.frequency.value=.125;const yt=i.createGain();yt.gain.value=150,mt.connect(yt),yt.connect(ft.frequency);const tt=i.createOscillator();tt.type="sine",tt.frequency.value=.125;const gt=i.createGain();gt.gain.value=.025,tt.connect(gt),gt.connect(e.gain),ot.connect(ft),ft.connect(e),e.connect(t),ot.start(),mt.start(),tt.start();const S=i.createBufferSource();S.buffer=h,S.loop=!0;const Z=i.createBiquadFilter();Z.type="bandpass",Z.frequency.value=720,Z.Q.value=.7,n=i.createGain(),n.gain.value=E&&l?.014:.05,S.connect(Z),Z.connect(n),n.connect(t),S.start();const G=i.createBufferSource();G.buffer=h,G.loop=!0;const X=i.createBiquadFilter();X.type="bandpass",X.frequency.value=180,X.Q.value=.9,s=i.createGain(),s.gain.value=.015,G.connect(X),X.connect(s),s.connect(t),G.start();const K=i.createOscillator();K.type="sine",K.frequency.value=4150;const Tt=i.createOscillator();Tt.frequency.value=16;const St=i.createGain();St.gain.value=.0025,o=i.createGain(),o.gain.value=0,Tt.connect(St),St.connect(o.gain),K.connect(o),o.connect(t),K.start(),Tt.start(),a=i.createGain(),a.gain.value=!E&&l?.85:1e-4,a.connect(t);const O=i.createDelay(1);O.delayTime.value=.42;const P=i.createGain();P.gain.value=.36;const J=i.createBiquadFilter();J.type="lowpass",J.frequency.value=1400,O.connect(J),J.connect(P),P.connect(O),J.connect(a),setInterval(()=>{if(!i||!c||!l||E||i.state!=="running")return;const dt=y[u%y.length];d===0&&L(dt[0]*.5,O,4.8,.048);const vt=M[d%M.length],Wt=dt[vt]*(d===4?2:1);L(Wt,O,3,d===4?.042:.036),d+=1,d>=8&&(d=0,u=(u+1)%y.length)},680);const at=()=>{i&&c&&i.state==="suspended"&&i.resume().catch(()=>{})};window.addEventListener("pointerdown",at,{passive:!0}),window.addEventListener("keydown",at,{passive:!0})}function H(Y){return c=Y,Y?(V(),i&&(i.state==="suspended"&&i.resume().catch(()=>{}),t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(.78,i.currentTime,.35),R()),k()):(k(),i&&t&&(t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(1e-4,i.currentTime,.22))),c}function st(Y){return l=Y,Y&&!c?(H(!0),l):(R(),k(),l)}function wt(Y=0){p=Math.max(0,Math.min(.18,Y)),!(!c||!l||!E)&&(C&&I?I.volume=Math.min(.82,.58+p):i&&r&&x&&r.gain.setTargetAtTime(T(),i.currentTime,.65))}function $(Y,ot){if(!i||!c)return;const ft=c&&l&&E;if(s){const mt=ft?.045:.14,yt=Math.max(0,1-Y/18)*mt;s.gain.setTargetAtTime(yt,i.currentTime,.2)}if(o){const mt=ft?.004:.012;o.gain.setTargetAtTime(ot>.55?mt:0,i.currentTime,.5)}}function rt(){if(!i||!c||!h)return;const Y=i.currentTime,ot=i.createBufferSource();ot.buffer=h;const ft=i.createBiquadFilter();ft.type="lowpass",ft.frequency.setValueAtTime(1e3,Y),ft.frequency.exponentialRampToValueAtTime(110,Y+.85);const mt=i.createGain(),yt=l&&E?.14:.24;mt.gain.setValueAtTime(yt,Y),mt.gain.exponentialRampToValueAtTime(.001,Y+.9),ot.connect(ft),ft.connect(mt),mt.connect(t),ot.start(Y),ot.stop(Y+.95)}function Et(){!i||!c||[523.25,659.25,783.99,1046.5].forEach((Y,ot)=>{setTimeout(()=>L(Y,null,2.4,.032,!0),ot*105)})}return{setEnabled:H,isEnabled:()=>c,setMusicEnabled:st,isMusicEnabled:()=>l,setMomentBoost:wt,hasSong:()=>E,update:$,playFireworkBurst:rt,playWishChime:Et}}function xx(i){const t=new Xt;t.name="SkyMessage";const e=2200,n=480,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.clearRect(0,0,e,n),o.textAlign="center",o.textBaseline="middle",o.font='italic 600 124px "Cormorant Garamond", Georgia, serif',o.shadowColor="rgba(42, 24, 18, 0.55)",o.shadowBlur=18,o.fillStyle="#fff5df",o.fillText("Happy New Year Loviieee",e/2,n*.44),o.shadowColor="rgba(255, 185, 95, 0.95)",o.shadowBlur=32,o.fillStyle="#fff8ec",o.fillText("Happy New Year Loviieee",e/2,n*.44),o.shadowColor="rgba(38, 22, 16, 0.5)",o.shadowBlur=12,o.font='500 40px "Inter", Arial, sans-serif',o.fillStyle="rgba(255, 242, 212, 0.96)",o.fillText("2027  ·  JUST THE TWO OF US  ✦",e/2,n*.78);const r=new zn(s);r.colorSpace=ke,r.anisotropy=8;const a=new Ee({map:r,transparent:!0,depthWrite:!1,side:Me,opacity:.98}),c=new A(new rn(52,11.4),a);t.add(c);const l=46,h=new Float32Array(l*3),u=We(20271);for(let m=0;m<l;m++)h[m*3]=(u()-.5)*40,h[m*3+1]=(u()-.5)*9.5,h[m*3+2]=(u()-.5)*2.5;const d=new we;d.setAttribute("position",new Ve(h,3));const p=new Ss({map:i,color:"#ffe8a8",size:1.05,transparent:!0,opacity:.8,blending:En,depthWrite:!1}),g=new bs(d,p);t.add(g),t.position.set(1.5,35.8,-23);function v(m,f,w=0){t.lookAt(f.position.x,t.position.y,f.position.z),t.position.y=35.8+Math.sin(m*.55)*.45,a.opacity=At(.86,1,w),p.opacity=At(.28,.92,w)*(.82+.18*Math.sin(m*2.4)),p.size=At(.65,1.25,w)}return{group:t,update:v}}function _x(i,t,e){const n=document.createElement("canvas");n.width=512,n.height=600;const s=n.getContext("2d");s.fillStyle="#faf5ea",s.fillRect(0,0,n.width,n.height);const o=28,r=n.width-o*2,a=446,c=s.createLinearGradient(0,o,0,o+a);c.addColorStop(0,e[0]),c.addColorStop(.55,e[1]),c.addColorStop(1,e[2]),s.fillStyle=c,s.fillRect(o,o,r,a);const l=s.createRadialGradient(n.width/2,o+a*.52,8,n.width/2,o+a*.52,110);return l.addColorStop(0,"rgba(255,250,232,0.95)"),l.addColorStop(.38,"rgba(255,214,155,0.45)"),l.addColorStop(1,"rgba(255,200,150,0)"),s.fillStyle=l,s.fillRect(o,o,r,a),s.fillStyle=e[3],s.fillRect(o,o+a*.68,r,a*.32),s.fillStyle="rgba(20, 18, 32, 0.55)",s.font="72px Georgia, serif",s.textAlign="center",s.fillText("♡",n.width/2,o+a*.44),s.fillStyle="#47392e",s.font='italic 600 34px "Cormorant Garamond", Georgia, serif',s.fillText(i,n.width/2,o+a+54),s.fillStyle="#8b7765",s.font='400 18px "Inter", Arial, sans-serif',s.fillText(t,n.width/2,o+a+86),n}function Mx(i,t){const e=new Xt;e.name="PhotoStation";const n=q.photoStation,s=te(n.x,n.z);e.position.set(n.x,s,n.z),e.rotation.y=.28;const o=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#c29c72",roughness:.84}),r=new lt({map:i.woodDark.map,normalMap:i.woodDark.normalMap,roughness:.86}),a=new lt({color:"#cbb388",roughness:.95}),c=new lt({color:"#fff4d8",emissive:"#ffb85a",emissiveIntensity:.3,roughness:.2}),l=4.6,h=2.65;for(const x of[-l/2,l/2]){const _=new A(new Mt(.085,.1,h+1.8,8),r);_.position.set(x,h*.5-.75,0),_.castShadow=!0,e.add(_)}const u=new A(new Rt(l+.6,.16,.16),r);u.position.set(0,h,0),u.castShadow=!0,e.add(u);for(let x=0;x<9;x++){const _=At(-l/2+.25,l/2-.25,x/8),z=new A(new Jt(.048,6,5),c);z.position.set(_,h-.14-Math.sin(x/8*Math.PI)*.12,.08),e.add(z)}const d=new Ke("#ffca80",.4,9,1.5);d.position.set(0,h-.35,1.25),e.add(d);const p=[{title:"Snow Queen",img:"./photos/polaroid-1.jpg",sub:"Winter magic",pal:["#3e5c8f","#d98c84","#ffc794","#1f5e75"]},{title:"My Rose",img:"./photos/polaroid-2.jpg",sub:"Always radiant",pal:["#2e467a","#a15a85","#ffab70","#184261"]},{title:"Mountain Cutie",img:"./photos/polaroid-3.jpg",sub:"Favorite smile",pal:["#3882b8","#7ac1de","#ffe588","#3c7a48"]},{title:"Misty Mornings",img:"./photos/polaroid-4.jpg",sub:"Hello 2027 ♡",pal:["#0f1f44","#2c4175","#87729e","#0d3654"]}],g=[],v=[];for(let x=0;x<4;x++){const _=p[x],z=_x(_.title,_.sub,_.pal),E=new zn(z);E.colorSpace=ke,E.anisotropy=4;const C=new Xt,I=-1.62+x*1.08,y=1.48+(x%2===0?.1:-.06);C.position.set(I,y,.04),C.rotation.z=x%2===0?-.055:.05;const M=new A(new Rt(.94,1.1,.04),o);M.castShadow=!0,C.add(M);const T=new lt({map:E,roughness:.45}),R=new A(new rn(.88,1.03),T);R.position.z=.025,R.userData.photoIndex=x,C.add(R),v.push(R);const N=new A(new Mt(.009,.009,h-y-.5,4),a);N.position.set(I,y+.55+(h-y-.5)*.5,.02),e.add(N);const W=new A(new Rt(.06,.12,.08),r);W.position.set(0,.56,.02),C.add(W),e.add(C);const B={index:x,title:_.title,sub:_.sub,dataUrl:_.img,pal:_.pal,tex:E,faceMat:T,group:C};m(B,_.img,_.title),g.push(B)}for(const x of[-l/2,l/2]){const _=new A(new Jt(.11,8,6),new lt({color:"#3b2413",roughness:.9}));_.position.set(x,h+.15,.08),e.add(_);const z=new A(new Be(.15,.065,5,10),new lt({color:"#f7c12a",roughness:.6}));z.position.set(x,h+.15,.08),e.add(z)}function m(x,_,z){const E=new Image;E.onload=()=>{var L;const C=document.createElement("canvas");C.width=512,C.height=600;const I=C.getContext("2d");I.fillStyle="#faf5ea",I.fillRect(0,0,C.width,C.height);const y=26,M=C.width-y*2,T=450,R=E.width/E.height,N=M/T;let W=0,B=0,D=E.width,k=E.height;R>N?(D=E.height*N,W=(E.width-D)/2):(k=E.width/N,B=(E.height-k)/2),I.drawImage(E,W,B,D,k,y,y,M,T),I.fillStyle="#47392e",I.font='italic 600 32px "Cormorant Garamond", Georgia, serif',I.textAlign="center",I.fillText(z||x.title,C.width/2,y+T+56);const F=new zn(C);F.colorSpace=ke,F.anisotropy=4,(L=x.faceMat.map)==null||L.dispose(),x.faceMat.map=F,x.faceMat.needsUpdate=!0,x.tex=F,x.dataUrl=_,x.title=z||x.title,x.sub="Memory saved ♡"},E.src=_}function f(){return g}function w(x,_=0){c.emissiveIntensity=.25+_*3.2,d.intensity=At(.4,7.5,_),g.forEach((z,E)=>{z.group.rotation.z=(E%2===0?-.05:.048)+Math.sin(x*1.15+E*1.4)*.022})}return{root:e,clickableMeshes:v,getSlots:f,update:w,onSelectPhoto:t}}function wx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256);const n=256/2,s=256/2;for(let c=0;c<2;c++)for(let h=0;h<16;h++){const u=h/16*Math.PI*2+c*(Math.PI/16);e.save(),e.translate(n,s),e.rotate(u);const d=e.createLinearGradient(0,-12,0,-122);d.addColorStop(0,c===0?"#cc7a08":"#e09612"),d.addColorStop(.55,c===0?"#f7bd1e":"#ffd53d"),d.addColorStop(1,"#ffe473"),e.fillStyle=d,e.beginPath(),e.moveTo(0,-32),e.quadraticCurveTo(18,-78,0,-124),e.quadraticCurveTo(-18,-78,0,-32),e.fill(),e.restore()}const o=e.createRadialGradient(n,s,4,n,s,48);o.addColorStop(0,"#2a180b"),o.addColorStop(.75,"#472811"),o.addColorStop(1,"#633916"),e.fillStyle=o,e.beginPath(),e.arc(n,s,46,0,Math.PI*2),e.fill();const r=We(4411);for(let c=0;c<140;c++){const l=12+r()*32,h=r()*Math.PI*2;e.fillStyle=r()>.5?"rgba(218, 165, 58, 0.55)":"rgba(92, 54, 20, 0.7)",e.beginPath(),e.arc(n+Math.cos(h)*l,s+Math.sin(h)*l,1.8,0,Math.PI*2),e.fill()}const a=new zn(t);return a.colorSpace=ke,a.anisotropy=4,a}function yx(){const i=new Xt;i.name="SunflowerField";const t=q.sunflowerField,e=We(7733),n=148,s=[];for(let z=0;z<500&&s.length<n;z++){const E=e()*Math.PI*2,C=Math.sqrt(e())*6.4,I=t.x+Math.cos(E)*C*1.12,y=t.z+Math.sin(E)*C*.88,M=te(I,y);M<1.45||M>4.6||s.push({x:I,y:M,z:y,height:1.15+e()*.75,scale:.75+e()*.45,phase:e()*Math.PI*2})}const o=new lt({color:"#3b7329",roughness:.82}),r=new Mt(.025,.042,1,5);r.translate(0,.5,0);const a=document.createElement("canvas");a.width=128,a.height=128;const c=a.getContext("2d");c.clearRect(0,0,128,128);const l=c.createLinearGradient(64,120,64,12);l.addColorStop(0,"#2c5c1e"),l.addColorStop(1,"#589639"),c.fillStyle=l,c.beginPath(),c.moveTo(64,122),c.bezierCurveTo(10,96,12,34,64,10),c.bezierCurveTo(116,34,118,96,64,122),c.fill();const h=new zn(a);h.colorSpace=ke;const u=new rn(.36,.44,1,2);u.translate(0,.22,0);const d=new lt({map:h,alphaTest:.35,side:Me,roughness:.78}),p=wx(),g=new rn(.95,.95),v=new lt({map:p,alphaTest:.35,side:Me,roughness:.58}),m=new Ln(r,o,s.length),f=new Ln(u,d,s.length*2),w=new Ln(g,v,s.length);m.castShadow=!0,w.castShadow=!0;const x=new _e;s.forEach((z,E)=>{x.position.set(z.x,z.y-.08,z.z),x.rotation.set(0,0,0),x.scale.set(1,z.height,1),x.updateMatrix(),m.setMatrixAt(E,x.matrix);for(let C=0;C<2;C++)x.position.set(z.x,z.y+z.height*(.35+C*.28),z.z),x.rotation.set(.72,C*Math.PI+z.phase,0),x.scale.setScalar(z.scale),x.updateMatrix(),f.setMatrixAt(E*2+C,x.matrix);x.position.set(z.x,z.y+z.height-.06,z.z),x.rotation.set(-.28,-.35+(e()-.5)*.55,0),x.scale.setScalar(z.scale),x.updateMatrix(),w.setMatrixAt(E,x.matrix)}),m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,i.add(m,f,w);function _(z){for(let E=0;E<s.length;E++){const C=s[E],I=Math.sin(z*1.45+C.phase+C.x*.3)*.08;x.position.set(C.x+I*.5,C.y+C.height-.06,C.z),x.rotation.set(-.28+I*.5,-.35+Math.sin(C.phase)*.25,I),x.scale.setScalar(C.scale),x.updateMatrix(),w.setMatrixAt(E,x.matrix)}w.instanceMatrix.needsUpdate=!0}return{root:i,update:_}}function ns(i,t,e=2.8,n=1.4){const s=new Es;return s.moveTo(-i+n,-t),s.lineTo(i-e,-t),s.quadraticCurveTo(i+.6,-t*.55,i+1.1,0),s.quadraticCurveTo(i+.6,t*.55,i-e,t),s.lineTo(-i+n,t),s.quadraticCurveTo(-i-.1,t*.85,-i,t*.45),s.lineTo(-i,-t*.45),s.quadraticCurveTo(-i-.1,-t*.85,-i+n,-t),s}function Sx(){const i=new Xt;i.name="LuxuryCruiseYacht";const t=new lt({color:"#f6f7f9",roughness:.18,metalness:.16}),e=new lt({color:"#dce2e8",roughness:.25,metalness:.22}),n=new lt({color:"#102642",roughness:.28,metalness:.28}),s=new lt({color:"#b58a5e",roughness:.78}),o=new lt({color:"#e2e6eb",roughness:.2,metalness:.88}),r=new lt({color:"#142638",emissive:"#ffcf86",emissiveIntensity:.08,roughness:.06,metalness:.9}),a=new lt({color:"#ffecd0",emissive:"#ffb95e",emissiveIntensity:.22,roughness:.18}),c=new Es;c.moveTo(12.2,0),c.quadraticCurveTo(7.8,2.55,.2,2.92),c.lineTo(-9.2,2.68),c.quadraticCurveTo(-10.6,2.52,-10.8,1.4),c.lineTo(-10.8,-1.4),c.quadraticCurveTo(-10.6,-2.52,-9.2,-2.68),c.lineTo(.2,-2.92),c.quadraticCurveTo(7.8,-2.55,12.2,0);const l=new A(new vn(c,{depth:2.55,bevelEnabled:!0,bevelThickness:.26,bevelSize:.22,bevelSegments:4}),t);l.rotation.x=Math.PI/2,l.position.y=2.05,l.castShadow=!0,l.receiveShadow=!0,i.add(l);const h=new A(new vn(c,{depth:.45,bevelEnabled:!1}),n);h.rotation.x=Math.PI/2,h.position.y=.62,h.scale.set(1.015,1.015,1),i.add(h);const u=new lt({color:"#142638",emissive:"#ffbe66",emissiveIntensity:.4,roughness:.12});for(const S of[-1,1])for(let Z=0;Z<6;Z++){const G=-7.6+Z*2.15,X=S*(2.92+Math.sin(Z*.48)*.18),K=new A(new Mt(.24,.24,.18,12),u);K.rotation.x=Math.PI/2,K.scale.set(1.75,1,.85),K.position.set(G,1.38,X),i.add(K)}const d=ns(9.4,2.32,3.2,1),p=new A(new vn(d,{depth:.08,bevelEnabled:!1}),s);p.rotation.x=Math.PI/2,p.position.set(-.6,2.32,0),p.receiveShadow=!0,i.add(p);const g=[];for(let S=0;S<=14;S++){const G=(S/14-.5)*Math.PI,X=5.2+Math.cos(G)*6.35,K=Math.sin(G)*2.42,Tt=new b(X,2.98,K);if(g.push(Tt),S%2===0){const St=new A(new Mt(.024,.024,.72,6),o);St.position.set(X,2.62,K),i.add(St)}}const v=new yn(g);i.add(new A(new bn(v,28,.032,6,!1),o));const m=new A(new vn(ns(1.4,2.2,.4,.9),{depth:.16,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2}),s);m.rotation.x=Math.PI/2,m.position.set(-10.8,.56,0),i.add(m);const f=ns(6.8,2.28,2.2,.9),w=new A(new vn(f,{depth:1.55,bevelEnabled:!0,bevelThickness:.16,bevelSize:.14,bevelSegments:4}),t);w.rotation.x=Math.PI/2,w.position.set(-1.6,3.85,0),w.castShadow=!0,i.add(w);const x=ns(6.88,2.48,2.15,.85),_=new A(new vn(x,{depth:.72,bevelEnabled:!1}),r);_.rotation.x=Math.PI/2,_.position.set(-1.58,3.48,0),i.add(_);for(const S of[-1,1])for(let Z=0;Z<6;Z++){const G=new A(new Mt(.042,.042,.76,6),t);G.position.set(-6+Z*2.05,3.12,S*2.5),G.rotation.z=-.18,i.add(G)}const z=ns(5,1.92,1.8,.8),E=new A(new vn(z,{depth:1.32,bevelEnabled:!0,bevelThickness:.16,bevelSize:.14,bevelSegments:4}),t);E.rotation.x=Math.PI/2,E.position.set(-.9,5.25,0),E.castShadow=!0,i.add(E);const C=ns(5.06,2.12,1.72,.75),I=new A(new vn(C,{depth:.56,bevelEnabled:!1}),r);I.rotation.x=Math.PI/2,I.position.set(-.88,4.92,0),i.add(I);for(const S of[-1,1]){const Z=new yn([new b(-4.2,5.2,S*1.7),new b(-5.8,4.2,S*2.1),new b(-6.9,2.4,S*2.3)]);i.add(new A(new bn(Z,14,.26,8,!1),e))}const y=new A(new vn(ns(3.6,1.75,1.3,.8),{depth:.18,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3}),t);y.rotation.x=Math.PI/2,y.position.set(-.8,6.28,0),i.add(y);const M=new lt({color:"#f7ece0",roughness:.88});for(const S of[-.65,.65]){const Z=new A(new Ml(.24,1.1,4,8),M);Z.rotation.z=Math.PI/2,Z.scale.set(1,1,1.3),Z.position.set(-2.3,5.58,S),i.add(Z)}const T=new yn([new b(-1.4,6.2,-1.35),new b(-2.3,7.65,-.7),new b(-2.5,7.85,0),new b(-2.3,7.65,.7),new b(-1.4,6.2,1.35)]);i.add(new A(new bn(T,22,.14,8,!1),t));for(const S of[-.62,.62]){const Z=new A(new Jt(.28,12,10),t);Z.position.set(-2.32,7.98,S),i.add(Z)}const R=new A(new Mt(.05,.08,1.9,8),o);R.position.set(-2.55,8.72,0),R.rotation.z=.22,i.add(R);const N=new A(new Jt(.14,8,6),new Ee({color:"#fff3cc"}));N.position.set(-2.75,9.65,0),i.add(N);const W=new A(new Jt(.11,6,5),new Ee({color:"#ff4242"}));W.position.set(2.2,4.95,-2.05),i.add(W);const B=new A(new Jt(.11,6,5),new Ee({color:"#38ff90"}));B.position.set(2.2,4.95,2.05),i.add(B);const D=new rn(28,8.5);D.rotateX(-Math.PI/2);const k=document.createElement("canvas");k.width=256,k.height=128;const F=k.getContext("2d"),L=F.createLinearGradient(256,64,0,64);L.addColorStop(0,"rgba(255,255,255,0.72)"),L.addColorStop(.5,"rgba(220,248,255,0.34)"),L.addColorStop(1,"rgba(220,248,255,0)"),F.fillStyle=L,F.beginPath(),F.moveTo(256,52),F.lineTo(0,6),F.lineTo(0,122),F.lineTo(256,76),F.closePath(),F.fill();const V=new zn(k),H=new Ee({map:V,transparent:!0,opacity:.72,depthWrite:!1}),st=new A(D,H);st.position.set(-24,.14,0),i.add(st);const wt=new A(new Rt(23,9.5,6.2),new Ee({visible:!1}));wt.position.set(0,4.4,0),wt.userData.interact={type:"cruise",label:"Click to board the Cruise Yacht 🚢"},i.add(wt);const $=new _e;$.position.set(7.65,2.32,0),i.add($);const rt=new A(new Mt(.11,.1,.28,8),a);rt.position.set(8.65,2.46,.72),i.add(rt);const Et=new b;let Y=1,ot=0;function ft(S){Y=S?1.85:1}function mt(){return $.getWorldPosition(Et),Et.clone()}function yt(){return i.position.clone()}function tt(){return i.rotation.y}function gt(S,Z=0){ot+=.016*Y;const G=ot*.028+Math.PI-.14,X=44,K=46,Tt=Math.cos(G)*X,St=Math.sin(G)*K+2,O=Math.cos(G+.01)*X,P=Math.sin(G+.01)*K+2;i.position.set(Tt,.08+Math.sin(S*.9)*.12,St),i.rotation.y=-Math.atan2(P-St,O-Tt),i.rotation.x=Math.sin(S*.75)*.018,i.rotation.z=Math.cos(S*.65)*.012,r.emissiveIntensity=At(.06,1.45,Z),a.emissiveIntensity=At(.22,2.35,Z),u.emissiveIntensity=At(.32,2.4,Z),H.opacity=At(.68,.28,Z)}return gt(0,0),{group:i,hitMesh:wt,getWorldPos:yt,getDeckMountWorldPos:mt,getHeading:tt,setFastCruise:ft,update:gt}}function bx(i){const t=new Xt;t.name="CandlelitDinner";const e=q.dinner,n=te(e.x,e.z);t.position.set(e.x,n,e.z),t.rotation.y=.25;const s=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#c49d70",roughness:.82}),o=new lt({map:i.linen,color:"#fdf8ef",roughness:.88}),r=new lt({color:"#e68c7a",roughness:.85}),a=new lt({color:"#ffffff",roughness:.2}),c=new lt({color:"#e8f5fa",roughness:.08,metalness:.15,transparent:!0,opacity:.72}),l=new lt({color:"#fff3d4",emissive:"#ffab42",emissiveIntensity:1.5}),h=new lt({color:"#d8dde2",roughness:.22,metalness:.9}),u=new A(new Mt(2.1,2.15,.08,24),new lt({color:"#dbcab0",roughness:.98}));u.position.y=-.025,u.receiveShadow=!0,t.add(u);const d=new A(new Mt(.86,.98,.88,20),o);d.position.y=.37,d.castShadow=!0,d.receiveShadow=!0,t.add(d);const p=[];for(const H of[-1,1]){const st=new Xt;st.position.set(H*1.28,0,0),st.rotation.y=H<0?Math.PI/2:-Math.PI/2;const wt=new A(new Rt(.48,.06,.46),s);wt.position.y=.46,wt.castShadow=!0,st.add(wt);const $=new A(new Rt(.42,.05,.4),r);$.position.y=.51,st.add($);const rt=new _e;rt.position.set(0,.535,.04),st.add(rt),p.push(rt);const Et=new A(new Rt(.46,.46,.06),s);Et.position.set(0,.74,-.2),Et.castShadow=!0,st.add(Et);for(const mt of[-.19,.19])for(const yt of[-.18,.18]){const tt=new A(new Mt(.026,.022,.46,6),s);tt.position.set(mt,.23,yt),st.add(tt)}t.add(st);const Y=new A(new Mt(.145,.11,.025,16),a);Y.position.set(H*.5,.83,0),t.add(Y);const ot=new A(new Rt(.1,.02,.16),r);ot.position.set(H*.5,.848,0),t.add(ot);const ft=new A(new Mt(.042,.015,.18,10),c);ft.position.set(H*.36,.91,.2),t.add(ft)}const g=new A(new Mt(.11,.085,.18,12),h);g.position.set(0,.9,-.34),t.add(g);const v=new A(new Mt(.032,.048,.28,10),new lt({color:"#1b3d25",roughness:.2}));v.position.set(0,.98,-.34),v.rotation.z=.2,t.add(v);const m=new A(new Mt(.075,.06,.16,10),a);m.position.set(0,.89,.02),t.add(m);const f=["#e0475c","#ffd138","#ff8c9b","#fff5eb"];for(let H=0;H<6;H++){const st=H/6*Math.PI*2,wt=new A(new Jt(.055,7,5),new lt({color:f[H%f.length],roughness:.6}));wt.position.set(Math.cos(st)*.07,1.02+H%2*.03,.02+Math.sin(st)*.07),t.add(wt)}const w=[];for(const[H,st,wt]of[[-.18,.08,.18],[.18,.04,.14],[.02,.22,.12]]){const $=new A(new Mt(.022,.026,wt,8),o);$.position.set(H,.81+wt*.5,st),t.add($);const rt=new A(new Jt(.03,6,5),l);rt.scale.set(.7,1.65,.7),rt.position.set(H,.81+wt+.035,st),t.add(rt),w.push(rt)}const x=new Ke("#ff9f43",3.5,11,1.6);x.position.set(0,1.35,.1),t.add(x);const _=new mo(.055,6);_.rotateX(-Math.PI/2);const z=new lt({color:"#d9485f",roughness:.85,side:Me}),E=68,C=new Ln(_,z,E),I=new _e,y=We(9112);for(let H=0;H<E;H++){const st=H/E*Math.PI*2,wt=16*Math.pow(Math.sin(st),3)*.155+(y()-.5)*.28,$=-(13*Math.cos(st)-5*Math.cos(2*st)-2*Math.cos(3*st)-Math.cos(4*st))*.155+(y()-.5)*.28;I.position.set(wt,.05,$),I.rotation.set(0,y()*Math.PI*2,0);const rt=.75+y()*.8;I.scale.set(rt,1,rt*1.25),I.updateMatrix(),C.setMatrixAt(H,I.matrix)}C.instanceMatrix.needsUpdate=!0,t.add(C);for(const[H,st]of[[-1.75,1.75],[1.75,1.75],[-1.75,-1.75],[1.75,-1.75]]){const wt=new A(new Mt(.08,.08,.22,8),l);wt.position.set(H,.12,st),t.add(wt)}const M=48,T=new Float32Array(M*3),R=Array.from({length:M},()=>new b),N=new we;N.setAttribute("position",new Ve(T,3));const W=new Ss({color:"#ffe49e",size:.14,transparent:!0,opacity:0,blending:En,depthWrite:!1}),B=new bs(N,W);t.add(B);let D=0;function k(){D=2.2;const H=N.attributes.position.array;for(let st=0;st<M;st++)H[st*3]=(Math.random()-.5)*.5,H[st*3+1]=1.05,H[st*3+2]=(Math.random()-.5)*.5,R[st].set((Math.random()-.5)*1.6,1.8+Math.random()*2.2,(Math.random()-.5)*1.6);N.attributes.position.needsUpdate=!0}const F=new A(new Mt(1.4,1.4,1.3,10),new Ee({visible:!1}));F.position.set(0,.75,0),F.userData.interact={type:"dinner",label:"Click to sit for Candlelit Dinner & Toast 🥂"},t.add(F);function L(H,st=0){const wt=1+Math.sin(H*9.5)*.1+Math.cos(H*15.2)*.05;if(x.intensity=At(1.4,14,st)*(D>0?1.8:1)*wt,w.forEach(($,rt)=>{$.scale.set(.7,1.55+Math.sin(H*10+rt*2.1)*.22,.7)}),D>0){D-=.016,W.opacity=Math.max(0,D/2.2);const $=N.attributes.position.array;for(let rt=0;rt<M;rt++)R[rt].y-=2.4*.016,$[rt*3]+=R[rt].x*.016,$[rt*3+1]+=R[rt].y*.016,$[rt*3+2]+=R[rt].z*.016;N.attributes.position.needsUpdate=!0}else W.opacity=0}function V(){t.updateWorldMatrix(!0,!0);const H=new b,st=new b;p[0].getWorldPosition(H),p[1].getWorldPosition(st);const wt=Math.atan2(st.x-H.x,st.z-H.z),$=Math.atan2(H.x-st.x,H.z-st.z);return H.y-=.76,st.y-=.76,{himPos:H,himYaw:wt,herPos:st,herYaw:$}}return{root:t,hitMesh:F,getSeatAnchorsWorld:V,triggerToast:k,update:L}}function Ti(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Xi(i,{color:t=!1,rx:e=1,ry:n=1}={}){const s=new zn(i);return s.wrapS=fs,s.wrapT=fs,s.repeat.set(e,n),s.anisotropy=8,s.colorSpace=t?ke:si,s.needsUpdate=!0,s}function Cl(i=256,t=1.6,e=1){const n=Ti(i),s=n.getContext("2d"),o=s.createImageData(i,i),r=new Float32Array(i*i),a=We(7103);for(let l=0;l<i;l++)for(let h=0;h<i;h++){const u=Math.sin(h/i*Math.PI*2*32*e),d=Math.sin(l/i*Math.PI*2*32*e),p=h+l&2?d:u;r[l*i+h]=.5+p*.3+(a()-.5)*.14}const c=(l,h)=>r[(h+i)%i*i+(l+i)%i];for(let l=0;l<i;l++)for(let h=0;h<i;h++){const u=(c(h+1,l)-c(h-1,l))*t,d=(c(h,l+1)-c(h,l-1))*t,p=1/Math.sqrt(u*u+d*d+1),g=(l*i+h)*4;o.data[g]=Math.round((-u*p*.5+.5)*255),o.data[g+1]=Math.round((-d*p*.5+.5)*255),o.data[g+2]=Math.round((p*.5+.5)*255),o.data[g+3]=255}return s.putImageData(o,0,0),Xi(n)}function Ex(){const t=Ti(512),e=t.getContext("2d"),n=We(4821),s=e.createLinearGradient(0,0,0,512);s.addColorStop(0,"#ec7b6e"),s.addColorStop(.55,"#f49385"),s.addColorStop(.92,"#f9aba0"),s.addColorStop(1,"#fff3e8"),e.fillStyle=s,e.fillRect(0,0,512,512);for(let o=0;o<512;o+=3)e.fillStyle=o%6===0?"rgba(255,244,236,0.08)":"rgba(180,68,58,0.05)",e.fillRect(0,o,512,1);for(let o=0;o<512;o+=4)e.fillStyle="rgba(255,246,240,0.06)",e.fillRect(o,0,1,512);for(let o=0;o<64;o++){const r=n()*512,a=40+n()*402,c=6+n()*5;e.fillStyle="rgba(116, 152, 92, 0.55)",e.beginPath(),e.ellipse(r-c*1.1,a+c*.4,c*.7,c*.32,-.5,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(r+c*1,a-c*.3,c*.65,c*.3,.45,0,Math.PI*2),e.fill(),e.fillStyle=n()>.3?"rgba(255, 248, 236, 0.88)":"rgba(255, 232, 224, 0.85)";for(let l=0;l<5;l++){const h=l/5*Math.PI*2+n()*.2;e.beginPath(),e.ellipse(r+Math.cos(h)*c*.72,a+Math.sin(h)*c*.72,c*.46,c*.32,h,0,Math.PI*2),e.fill()}e.fillStyle="#f2be42",e.beginPath(),e.arc(r,a,c*.28,0,Math.PI*2),e.fill()}e.fillStyle="rgba(255, 248, 238, 0.92)";for(let o=0;o<=512;o+=24)e.beginPath(),e.arc(o,490,13,Math.PI,0,!0),e.fill();return e.fillStyle="rgba(235, 198, 128, 0.65)",e.fillRect(0,476,512,3),e.fillRect(0,468,512,2),{map:Xi(t,{color:!0}),normalMap:Cl(256,1.8,1)}}function Tx(){const t=Ti(512),e=t.getContext("2d"),n=We(8391),s=e.createLinearGradient(0,0,0,512);s.addColorStop(0,"#f8f2e7"),s.addColorStop(1,"#ede3d2"),e.fillStyle=s,e.fillRect(0,0,512,512);for(let r=0;r<512;r+=6)e.fillStyle=r%12===0?"rgba(130, 154, 178, 0.14)":"rgba(255, 255, 255, 0.14)",e.fillRect(r,0,2,512);for(let r=0;r<512;r+=3)e.fillStyle=`rgba(182, 168, 146, ${.04+n()*.05})`,e.fillRect(0,r,512,1);const o=512*.5;e.fillStyle="rgba(210, 198, 180, 0.35)",e.fillRect(o-10,0,20,512),e.strokeStyle="rgba(175, 160, 140, 0.45)",e.lineWidth=2,e.strokeRect(o-10,0,20,512);for(let r=0;r<5;r++){const a=88+r*76;e.fillStyle="#735339",e.beginPath(),e.arc(o,a,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#9c7856",e.beginPath(),e.arc(o-2,a-2,3,0,Math.PI*2),e.fill()}return e.strokeStyle="rgba(122, 108, 92, 0.68)",e.lineWidth=3.2,e.strokeRect(o+42,132,66,68),e.beginPath(),e.moveTo(o+42,148),e.lineTo(o+108,148),e.stroke(),{map:Xi(t,{color:!0}),normalMap:Cl(256,2,1.2)}}function Ax(){const t=Ti(256),e=t.getContext("2d");e.fillStyle="#1f3752",e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,255,255,0.06)",e.lineWidth=1.5;for(let n=-256;n<256*2;n+=5)e.beginPath(),e.moveTo(n,0),e.lineTo(n+256,256),e.stroke();e.strokeStyle="rgba(8, 18, 32, 0.14)";for(let n=-256;n<256*2;n+=8)e.beginPath(),e.moveTo(n,0),e.lineTo(n+256,256),e.stroke();return{map:Xi(t,{color:!0}),normalMap:Cl(128,1.5,2)}}function ru(i="#231612",t="#573626"){const n=Ti(256),s=Ti(256),o=n.getContext("2d"),r=s.getContext("2d"),a=We(9912);o.fillStyle=i,o.fillRect(0,0,256,256),r.fillStyle="#777777",r.fillRect(0,0,256,256);for(let l=0;l<420;l++){const h=a()*256,u=.9+a()*2.1,d=a();o.strokeStyle=d>.78?t:d>.35?"rgba(48, 30, 22, 0.65)":"rgba(18, 10, 8, 0.75)",o.lineWidth=u,o.beginPath(),o.moveTo(h,0),o.bezierCurveTo(h+(a()-.5)*14,256*.33,h+(a()-.5)*14,256*.66,h+(a()-.5)*10,256),o.stroke();const p=Math.round(80+d*140);r.strokeStyle=`rgb(${p},${p},${p})`,r.lineWidth=u,r.beginPath(),r.moveTo(h,0),r.lineTo(h+(a()-.5)*6,256),r.stroke()}const c=o.createLinearGradient(0,256*.25,0,256*.58);return c.addColorStop(0,"rgba(255, 220, 185, 0)"),c.addColorStop(.5,"rgba(255, 220, 185, 0.14)"),c.addColorStop(1,"rgba(255, 220, 185, 0)"),o.fillStyle=c,o.fillRect(0,256*.25,256,256*.33),{map:Xi(n,{color:!0}),bumpMap:Xi(s)}}function au(i="#dfa884",t="#c88c67"){const n=Ti(256),s=n.getContext("2d"),o=s.createRadialGradient(256*.5,256*.45,20,256*.5,256*.5,256*.6);o.addColorStop(0,i),o.addColorStop(1,t),s.fillStyle=o,s.fillRect(0,0,256,256);const r=We(3117);for(let a=0;a<650;a++)s.fillStyle=r()>.5?"rgba(255,232,216,0.05)":"rgba(165,98,74,0.045)",s.fillRect(r()*256,r()*256,3,3);return Xi(n,{color:!0})}function Bn(i="happy",t=!1){const e=Ti(512),n=e.getContext("2d");n.clearRect(0,0,512,512);const s=i==="love"||i==="hug"?.58:.36;for(const r of[144,368]){const a=n.createRadialGradient(r,306,6,r,306,48);a.addColorStop(0,`rgba(236, 108, 106, ${s})`),a.addColorStop(1,"rgba(236, 108, 106, 0)"),n.fillStyle=a,n.beginPath(),n.ellipse(r,306,52,32,0,0,Math.PI*2),n.fill()}n.strokeStyle="#2c1a14",n.lineWidth=t?9:13,n.lineCap="round";const o=i==="celebrate"||i==="wave"?-18:i==="love"||i==="hug"?-6:0;if(n.beginPath(),n.moveTo(132,190+o),n.quadraticCurveTo(174,170+o,214,188+o),n.stroke(),n.beginPath(),n.moveTo(298,188+o),n.quadraticCurveTo(338,170+o,378,190+o),n.stroke(),i==="love"||i==="hug"||i==="blink")n.strokeStyle="#21130e",n.lineWidth=12,n.beginPath(),n.arc(174,250,26,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.beginPath(),n.arc(338,250,26,Math.PI*1.12,Math.PI*1.88),n.stroke(),t&&(n.lineWidth=6,n.beginPath(),n.moveTo(148,240),n.lineTo(134,226),n.stroke(),n.beginPath(),n.moveTo(364,240),n.lineTo(378,226),n.stroke());else for(const r of[174,338]){n.fillStyle="#fffcf9",n.beginPath(),n.ellipse(r,248,26,28,0,0,Math.PI*2),n.fill();const a=n.createLinearGradient(r,222,r,274);if(a.addColorStop(0,"#2e1a12"),a.addColorStop(.65,"#593524"),a.addColorStop(1,"#8c5a37"),n.fillStyle=a,n.beginPath(),n.ellipse(r,248,19,22,0,0,Math.PI*2),n.fill(),n.fillStyle="#120b09",n.beginPath(),n.arc(r,248,10,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(r+7,238,6.5,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(r-6,256,3.2,0,Math.PI*2),n.fill(),n.strokeStyle="#1c100c",n.lineWidth=t?10:7,n.beginPath(),n.arc(r,250,26,Math.PI*1.08,Math.PI*1.92),n.stroke(),t){const c=r<256?-1:1;n.lineWidth=6,n.beginPath(),n.moveTo(r+c*24,240),n.lineTo(r+c*36,226),n.stroke()}}if(n.fillStyle="rgba(148, 92, 68, 0.34)",n.beginPath(),n.ellipse(256,294,10,7,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255, 235, 218, 0.45)",n.beginPath(),n.arc(253,286,5,0,Math.PI*2),n.fill(),i==="celebrate")n.fillStyle="#c44d59",n.beginPath(),n.arc(256,344,40,0,Math.PI,!1),n.closePath(),n.fill(),n.fillStyle="#fff9f5",n.fillRect(224,344,64,12),n.strokeStyle="#6b282b",n.lineWidth=8,n.beginPath(),n.arc(256,344,40,0,Math.PI,!1),n.closePath(),n.stroke();else{const r=i==="love"||i==="hug"||i==="wave"?42:30;n.strokeStyle=t?"#c45660":"#7a3c35",n.lineWidth=t?12:9.5,n.lineCap="round",n.beginPath(),n.moveTo(210,342),n.quadraticCurveTo(256,342+r,302,342),n.stroke(),t&&(n.fillStyle="rgba(255, 230, 224, 0.45)",n.beginPath(),n.ellipse(256,342+r*.62,16,5,0,0,Math.PI*2),n.fill())}return Xi(e,{color:!0,rx:1,ry:1})}function cu({isHer:i,sharedTex:t}){const e=new Xt,n=new lt({map:i?t.skinHer:t.skinHim,roughness:.62,metalness:.02}),s=new lt({map:i?t.hairHer.map:t.hairHim.map,bumpMap:i?t.hairHer.bumpMap:t.hairHim.bumpMap,bumpScale:.014,roughness:.72,metalness:0,side:Me}),o=new lt({color:"#ebc165",roughness:.25,metalness:.85}),r=new lt({color:"#7a4d2c",roughness:.68}),a=new lt({map:t.dress.map,normalMap:t.dress.normalMap,normalScale:new ct(.45,.45),roughness:.82,side:Me}),c=new lt({map:t.shirt.map,normalMap:t.shirt.normalMap,normalScale:new ct(.5,.5),roughness:.86,side:Me}),l=new lt({map:t.pants.map,normalMap:t.pants.normalMap,normalScale:new ct(.5,.5),roughness:.85}),h=T=>{const R=new Xt;R.position.set(T,.84,0);const N=new Xt;if(N.position.set(0,-.39,0),R.add(N),i){const B=new A(new Mt(.064,.052,.39,12),n);B.position.y=-.195,B.castShadow=!0,R.add(B);const D=new A(new Jt(.052,10,8),n);N.add(D);const k=new A(new Mt(.051,.036,.39,12),n);k.position.y=-.195,k.castShadow=!0,N.add(k);const F=new A(new Rt(.088,.022,.175),r);F.position.set(0,-.43,.048),N.add(F);const L=new A(new Be(.044,.01,6,12,Math.PI),r);L.position.set(0,-.41,.055),N.add(L)}else{const B=new A(new Mt(.084,.072,.4,12),l);B.position.y=-.2,B.castShadow=!0,R.add(B);const D=new A(new Jt(.07,10,8),l);N.add(D);const k=new A(new Mt(.072,.066,.3,12),l);k.position.y=-.15,k.castShadow=!0,N.add(k);const F=new A(new Be(.068,.016,8,14),l);F.rotation.x=Math.PI/2,F.position.y=-.29,N.add(F);const L=new A(new Mt(.046,.042,.1,10),n);L.position.y=-.35,N.add(L);const V=new A(new Jt(.06,10,8),r);V.scale.set(.88,.45,1.55),V.position.set(0,-.42,.052),N.add(V)}const W=new A(new Jt(.05,10,8),n);return W.scale.set(.82,.5,1.45),W.position.set(0,-.4,.048),N.add(W),R.userData.knee=N,R},u=h(-.105),d=h(.105);e.add(u,d);let p=null,g=null,v=null;if(i){const T=new Mt(.132,.41,.76,32,12,!0),R=T.attributes.position;for(let F=0;F<R.count;F++){const L=R.getX(F),V=R.getY(F),H=R.getZ(F),st=Math.atan2(H,L),wt=Math.max(0,(.38-V)/.76),$=1+Math.sin(st*10)*.065*wt;R.setXYZ(F,L*$,V,H*$)}T.computeVertexNormals(),p=new A(T,a),p.position.y=.74,p.castShadow=!0,p.userData.basePos=new Float32Array(T.attributes.position.array),e.add(p);const N=new A(new Mt(.142,.122,.35,18),a);N.scale.set(1.06,1,.84),N.position.y=1.15,N.castShadow=!0,e.add(N);const W=new A(new Be(.134,.02,8,22),o);W.rotation.x=Math.PI/2,W.scale.set(1.04,.86,1),W.position.y=1.02,e.add(W);const B=new A(new Jt(.032,8,6),o);B.scale.set(1.5,.75,.7),B.position.set(0,1.02,.12),e.add(B);const D=new A(new Be(.078,.005,6,18,Math.PI),o);D.position.set(0,1.36,.045),D.rotation.x=.55,D.rotation.z=Math.PI,e.add(D);const k=new A(new Jt(.016,8,6),o);k.position.set(0,1.3,.11),e.add(k)}else{const T=new Mt(.192,.158,.52,20);T.rotateY(Math.PI);const R=new A(T,c);R.scale.set(1.08,1,.74),R.position.y=1.16,R.castShadow=!0,e.add(R);for(const k of[-1,1]){const F=new A(new Rt(.095,.038,.08),c);F.position.set(k*.068,1.42,.065),F.rotation.set(.32,k*.35,k*-.25),e.add(F)}const N=new Mt(.165,.188,.18,24,4,!0);N.rotateY(Math.PI),N.scale(1.06,1,.75),v=new A(N,c),v.position.y=.89,v.userData.basePos=new Float32Array(N.attributes.position.array),e.add(v);const W=new A(new Mt(.144,.148,.13,18),l);W.scale.set(1.03,1,.7),W.position.y=.84,e.add(W);const B=new A(new Be(.158,.018,8,22),r);B.rotation.x=Math.PI/2,B.scale.set(1.06,.76,1),B.position.y=.9,e.add(B);const D=new A(new Rt(.055,.04,.025),o);D.position.set(0,.9,.128),e.add(D)}const m=(T,R)=>{const N=new Xt;if(N.position.set(T*(i?.172:.22),i?1.28:1.35,0),i){const k=new A(new Jt(.068,12,10),a);k.scale.set(1.08,1.15,.95),k.position.y=-.02,N.add(k)}else{const k=new A(new Jt(.056,12,10),c);N.add(k);const F=new A(new Mt(.056,.049,.21,12),c);F.position.y=-.105,N.add(F);const L=new A(new Be(.05,.01,6,12),c);L.rotation.x=Math.PI/2,L.position.y=-.21,N.add(L)}const W=i?.48:.54,B=new A(new Mt(.036,.027,W,10),n);if(B.position.y=-W*.5,B.castShadow=!0,N.add(B),i&&!R){const k=new A(new Be(.033,.006,6,12),o);k.rotation.x=Math.PI/2,k.position.y=-W+.065,N.add(k)}else if(!i&&T<0){const k=new A(new Be(.033,.009,6,12),r);k.rotation.x=Math.PI/2,k.position.y=-W+.075,N.add(k);const F=new A(new Mt(.022,.022,.014,10),o);F.rotation.x=Math.PI/2,F.position.set(0,-W+.075,.034),N.add(F)}const D=new A(new Jt(.036,10,8),n);return D.scale.set(.88,1.12,.78),D.position.y=-W,N.add(D),R&&(N.rotation.z=T*.14),N},f=m(-1,i),w=m(1,!i);e.add(f,w);const x=i?1.54:1.63,_=new A(new Mt(.045,.055,.15,12),n);_.position.y=x-.14,e.add(_);const z=new Xt;z.position.set(0,x,0);const E=new A(new Jt(i?.128:.135,22,18),n);E.scale.set(.96,1.07,.96),E.castShadow=!0,z.add(E);for(const T of[-1,1]){const R=new A(new Jt(.028,8,6),n);if(R.scale.set(.55,.95,.8),R.position.set(T*(i?.12:.128),-.01,-.01),z.add(R),i){const N=new A(new Jt(.012,8,6),new lt({color:"#fff8ef",roughness:.18,metalness:.25}));N.position.set(T*.125,-.036,0),z.add(N)}}const C=new Ee({map:i?t.facesHer.happy:t.facesHim.happy,transparent:!0,depthWrite:!1}),I=new A(new Jt(i?.131:.138,20,14,Math.PI*.18,Math.PI*.64,Math.PI*.25,Math.PI*.54),C);I.scale.set(.96,1.07,.985),z.add(I);const y=(T,R,N,W=8,B=12)=>{const D=new yn(T.map(st=>new b(st[0],st[1],st[2]))),k=new bn(D,B,1,W,!1),F=k.attributes.position,L=new b,V=new b;for(let st=0;st<=B;st++){const wt=st/B;D.getPointAt(wt,L);const $=R*(1-wt)+N*wt;for(let rt=0;rt<=W;rt++){const Et=st*(W+1)+rt;V.fromBufferAttribute(F,Et).sub(L).multiplyScalar($).add(L),F.setXYZ(Et,V.x,V.y,V.z)}}k.computeVertexNormals();const H=new A(k,s);return H.castShadow=!0,H};let M=null;if(i){const T=new A(new Jt(.142,24,18),s);T.scale.set(1.01,1.07,1.02),T.position.set(0,.022,-.024),z.add(T);for(const D of[-1,1]){const k=y([[D*.008,.148,.055],[D*.068,.125,.098],[D*.118,.045,.088],[D*.128,-.055,.042],[D*.112,-.15,.012]],.042,.02,8,14);z.add(k);const F=y([[D*.02,.145,.032],[D*.095,.105,.065],[D*.132,.005,.02],[D*.122,-.12,-.045]],.038,.022,8,10);z.add(F)}M=new Xt,M.position.set(0,.055,-.075);const R=[{x:-.095,r0:.052,r1:.025,len:.44,zWave:-.03},{x:-.048,r0:.058,r1:.028,len:.49,zWave:-.042},{x:0,r0:.062,r1:.03,len:.51,zWave:-.048},{x:.048,r0:.058,r1:.028,len:.49,zWave:-.042},{x:.095,r0:.052,r1:.025,len:.44,zWave:-.03}];for(const D of R){const k=y([[D.x*.72,.07,.015],[D.x*.92,-D.len*.22,D.zWave*.5],[D.x*1.02,-D.len*.55,D.zWave*.85],[D.x*1.08,-D.len*.82,D.zWave*.7],[D.x*1.04,-D.len,D.zWave*1.05]],D.r0,D.r1,12,16);M.add(k)}z.add(M),g=M;const N=new Xt;N.position.set(-.128,.074,.074),N.rotation.set(.16,-.45,.24);const W=new lt({color:"#fff8ec",roughness:.45});for(let D=0;D<5;D++){const k=D/5*Math.PI*2,F=new A(new Jt(.022,7,5),W);F.scale.set(1.3,.45,.8),F.position.set(Math.cos(k)*.022,Math.sin(k)*.022,0),F.rotation.z=k,N.add(F)}const B=new A(new Jt(.014,7,5),o);B.position.z=.008,N.add(B),z.add(N)}else{const T=new A(new Jt(.144,24,18),s);T.scale.set(1.01,1.05,1.03),T.position.set(0,.024,-.025),z.add(T);for(const N of[-1,1]){const W=y([[N*.118,.065,.035],[N*.126,.01,.025],[N*.122,-.042,.018]],.022,.011,6,6);z.add(W)}[[[-.085,.105,.055],[-.02,.158,.082],[.055,.152,.072],[.112,.102,.032]],[[-.092,.118,.025],[-.015,.172,.045],[.062,.165,.038],[.118,.112,.005]],[[-.082,.128,-.018],[0,.175,-.005],[.07,.162,-.012],[.12,.105,-.03]],[[-.068,.108,.082],[.005,.138,.105],[.075,.125,.088]]].forEach((N,W)=>{z.add(y(N,W===3?.034:.044,.024,8,10))})}return e.add(z),{group:e,leftLeg:u,rightLeg:d,leftArm:f,rightArm:w,head:z,faceMat:C,clothSkirt:p,clothHair:g,shirtHem:v}}function Cx(){const i=new Xt;i.name="CoupleAvatars";const t={dress:Ex(),shirt:Tx(),pants:Ax(),hairHer:ru("#21130e","#693d28"),hairHim:ru("#1c1310","#4f3324"),skinHer:au("#e3ae8c","#cb916c"),skinHim:au("#d49a76","#b87d59"),facesHer:{happy:Bn("happy",!0),love:Bn("love",!0),wave:Bn("wave",!0),hug:Bn("hug",!0),celebrate:Bn("celebrate",!0),blink:Bn("blink",!0)},facesHim:{happy:Bn("happy",!1),love:Bn("love",!1),wave:Bn("wave",!1),hug:Bn("hug",!1),celebrate:Bn("celebrate",!1),blink:Bn("blink",!1)}},e=cu({isHer:!1,sharedTex:t}),n=cu({isHer:!0,sharedTex:t});e.group.position.set(-.27,0,0),n.group.position.set(.27,0,.01),i.add(e.group,n.group);const s=Ti(64),o=s.getContext("2d");o.font="48px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle="#ff4d79",o.fillText("♥",32,34);const r=new zn(s),a=14,c=new Float32Array(a*3),l=Array.from({length:a},(M,T)=>T/a),h=new we;h.setAttribute("position",new Ve(c,3));const u=new Ss({map:r,size:.56,transparent:!0,opacity:0,depthWrite:!1}),d=new bs(h,u);i.add(d);const p=q.beachSpawn;i.position.set(p.x,te(p.x,p.z)+.04,p.z),i.rotation.y=Math.atan2(q.cabana.x-p.x,q.cabana.z-p.z)-.25;let g="stand",v="happy",m=!1,f=0,w=0;function x(M){g=M||"stand"}function _(M){t.facesHer[M]&&(v=M)}function z(M,T=null,R=0,N=null,W=0,B=0,D=0,k=null){m=M,M&&T&&N?(i.position.set(0,0,0),i.rotation.set(0,0,0),n.group.position.copy(T),k?n.group.quaternion.copy(k):n.group.rotation.set(0,R,0),e.group.position.copy(N),e.group.rotation.set(0,W,0),f=B,w=D,d.position.set((T.x+N.x)*.5,(T.y+N.y)*.5+.35,(T.z+N.z)*.5)):M||(e.group.position.set(-.27,0,0),e.group.rotation.set(0,0,0),n.group.position.set(.27,0,.01),n.group.rotation.set(0,0,0),d.position.set(0,0,0),f=0,w=0)}function E(M,T,R,N){return M+(T-M)*(1-Math.exp(-R*N))}function C(M,T,R,N,W,B){M.rotation.x=E(M.rotation.x,T,W,B),M.rotation.y=E(M.rotation.y,R,W,B),M.rotation.z=E(M.rotation.z,N,W,B)}function I(M,T,R,N,W,B){if(!M)return;const D=M.userData.basePos,k=M.geometry.attributes.position;for(let F=0;F<k.count;F++){const L=D[F*3],V=D[F*3+1],H=D[F*3+2],st=Math.max(0,(.38-V)/.76),wt=Math.sin(T*3.1+L*7.5+H*6+N)*R*st*st,$=Math.cos(T*1.45+V*5+N)*R*.65*st;k.setXYZ(F,L+$*.55,V,H+wt+W*st*st)}k.needsUpdate=!0,M.geometry.computeVertexNormals()}function y(M,T=!1,R=1,N=0,W=.016){const B=Math.min(Math.max(W,.004),.05),D=M%4.1,k=v!=="love"&&v!=="hug"&&(D>3.94||D>1.72&&D<1.8&&Math.sin(M*.25)>.7);e.faceMat.map=k?t.facesHim.blink:t.facesHim[v]||t.facesHim.happy,n.faceMat.map=k?t.facesHer.blink:t.facesHer[v]||t.facesHer.happy;const F=m?Math.abs(w)*.85:0,L=(T?.092:.048)+N*.055+F*.06,V=m?-w*.24:T?-.145*R:-.04-N*.085;if(I(n.clothSkirt,M,L,.2,V),I(e.shirtHem,M,L*.52,2,V*.45),n.clothHair){const at=Math.max(-.22,Math.min(.45,-V*2.1))+Math.sin(M*2.7)*(.042+N*.05),dt=Math.cos(M*1.95)*(.036+N*.04);n.clothHair.rotation.x=E(n.clothHair.rotation.x,at,9,B),n.clothHair.rotation.z=E(n.clothHair.rotation.z,dt,9,B)}const H=v==="love"||v==="hug"||g==="sitLean"||g==="sitDinner"||g==="swingHer";if(u.opacity=E(u.opacity,H?.86:0,5.5,B),u.opacity>.02){const at=h.attributes.position.array;for(let dt=0;dt<a;dt++){const vt=(M*.42+l[dt])%1;at[dt*3]=Math.sin(M*1.9+dt*1.7)*.72,at[dt*3+1]=1.72+vt*1.25,at[dt*3+2]=Math.cos(M*1.5+dt*2.3)*.36-.16}h.attributes.position.needsUpdate=!0}let st=-.27,wt=.27,$=0,rt=0,Et=0,Y=0,ot=0,ft=0,mt=0,yt=0,tt=0,gt=0,S=0,Z=0,G=[0,0,-.05],X=[0,0,.14],K=[0,0,-.14],Tt=[0,0,.05],St=[0,Math.sin(M*.65)*.14+.06,0],O=[0,-Math.sin(M*.55)*.14-.06,0];const P=Math.sin(M*1.95)*.012;if(g==="swingHer"){const at=Math.max(-.55,Math.min(.65,f*.72+w*.16));tt=-1.42+at*.25,gt=-1.42+at*.25,S=.92-at*.78,Z=.92-at*.78,K=[-.62,0,-.32],Tt=[-.62,0,.32],O=[-.08+f*.15,Math.sin(M*1.2)*.12,.08];const dt=Math.max(0,Math.sin((f<0?1:0)*Math.PI*.5+Math.max(0,-f)*2.2));ot=-.14*dt,ft=.14*dt,mt=.18*dt,yt=.08,G=[-.82-.58*dt,0,-.12],X=[-.82-.58*dt,0,.12],Et=.14*dt,St=[.06,0,-.05]}else if(g==="sitDinner"){ot=-1.42,ft=-1.42,mt=1.42,yt=1.42,tt=-1.38,gt=-1.38,S=1.38,Z=1.38;const at=Math.sin(M*1.1)*.03;G=[-.88,.15,-.08],X=[-.95,-.15,.08],K=[-.95,.15,-.08],Tt=[-.88,-.15,.08],Et=.08+P*.5,Y=.08+P*.5,St=[.06,at,-.05],O=[.06,-at,.06]}else if(g==="sitLean"){st=-.22,wt=.2,$=-.76+P*.4,rt=-.75+P*.4,ot=-1.4,ft=-1.4,mt=1.4,yt=1.4,tt=-1.36,gt=-1.36,S=1.36,Z=1.36,G=[-.46,0,-.08],X=[.22,0,.72],K=[-.44,0,-.14],Tt=[-.42,0,.08];const at=Math.sin(M*.95)*.03;St=[.04,.05,-.14+at*.5],O=[.05,-.08,.24+at]}else if(g==="sit")ot=-1.35,ft=-1.35,mt=1.32,yt=1.32,tt=-1.32,gt=-1.32,S=1.3,Z=1.3,G=[-.38,0,-.04],X=[-.12,0,.14],K=[-.12,0,-.14],Tt=[-.38,0,.04],$=-.36+P*.8,rt=-.34+P*.8;else{const at=T?.44*R:.025,dt=T?8.4*R:1.4,vt=Math.sin(M*dt),Wt=Math.cos(M*dt);ot=vt*at,ft=-vt*at,mt=T?Math.max(0,Wt)*.52*R:.02,yt=T?Math.max(0,-Wt)*.52*R:.02,tt=-vt*at*.92,gt=vt*at*.92,S=T?Math.max(0,-Wt)*.48*R:.02,Z=T?Math.max(0,Wt)*.48*R:.02,G=[-vt*at*.72,0,-.04],X=[T?vt*.08:0,0,.14],Tt=[vt*at*.72,0,.04],K=[T?-vt*.08:0,0,-.14],Et=T?.055*R:0,Y=T?.048*R:0;const Ot=v==="celebrate"?Math.abs(Math.sin(M*6.5))*.095:T?Math.abs(vt)*.048:P;$=Ot,rt=Ot*.95}if(!m&&g!=="sitLean"&&g!=="sitDinner")if(v==="wave")Tt=[0,0,2.38+Math.sin(M*7.5)*.28],G=[0,0,-2.38-Math.cos(M*7)*.28],O=[0,-.12,.06],St=[0,.12,-.06];else if(v==="celebrate")Tt=[0,0,2.68+Math.sin(M*8)*.16],G=[0,0,-2.68-Math.sin(M*8)*.16];else if(v==="hug"){st=-.17,wt=.17;const at=Math.sin(M*1.8)*.04;G=[-.82-at,0,.62],X=[-.82-at,0,-.62],K=[-.82-at,0,.62],Tt=[-.82-at,0,-.62];const dt=Math.sin(M*1.4)*.04;St=[.06,.14,-.18+dt],O=[.06,-.14,.18+dt]}else v==="love"&&(St[2]=-.12+Math.sin(M*1.3)*.04,O[2]=.12-Math.sin(M*1.3)*.04);const J=10.5;m?e.group.rotation.x=E(e.group.rotation.x,Et,J,B):(e.group.position.x=E(e.group.position.x,st,J,B),n.group.position.x=E(n.group.position.x,wt,J,B),e.group.position.y=E(e.group.position.y,$,J,B),n.group.position.y=E(n.group.position.y,rt,J,B),e.group.rotation.x=E(e.group.rotation.x,Et,J,B),n.group.rotation.x=E(n.group.rotation.x,Y,J,B)),e.leftLeg.rotation.x=E(e.leftLeg.rotation.x,ot,J,B),e.rightLeg.rotation.x=E(e.rightLeg.rotation.x,ft,J,B),e.leftLeg.userData.knee.rotation.x=E(e.leftLeg.userData.knee.rotation.x,mt,J,B),e.rightLeg.userData.knee.rotation.x=E(e.rightLeg.userData.knee.rotation.x,yt,J,B),n.leftLeg.rotation.x=E(n.leftLeg.rotation.x,tt,J,B),n.rightLeg.rotation.x=E(n.rightLeg.rotation.x,gt,J,B),n.leftLeg.userData.knee.rotation.x=E(n.leftLeg.userData.knee.rotation.x,S,J,B),n.rightLeg.userData.knee.rotation.x=E(n.rightLeg.userData.knee.rotation.x,Z,J,B),C(e.leftArm,G[0],G[1],G[2],J,B),C(e.rightArm,X[0],X[1],X[2],J,B),C(n.leftArm,K[0],K[1],K[2],J,B),C(n.rightArm,Tt[0],Tt[1],Tt[2],J,B),C(e.head,St[0],St[1],St[2],8.5,B),C(n.head,O[0],O[1],O[2],8.5,B)}return{root:i,setPose:x,setEmotion:_,setSplitWorld:z,getEmotion:()=>v,update:y}}function Px(i){const t=new Xt;t.name="FloatingSkyLanterns";const e=42,n=We(20279),s=new Mt(.32,.24,.68,10,1,!0),o=new Ee({color:"#ffc670",transparent:!0,opacity:.92,side:Me}),r=new mo(.32,10);r.rotateX(-Math.PI/2);const a=new Ee({color:"#ffad4d",transparent:!0,opacity:.9}),c=new ha({map:i,color:"#ffba5c",transparent:!0,opacity:.78,blending:En,depthWrite:!1}),l=[];for(let g=0;g<e;g++){const v=new Xt,m=new A(s,o),f=new A(r,a);f.position.y=.34;const w=new vl(c);w.scale.set(2.3,2.3,1),w.position.y=-.05,v.add(m,f,w);const x={group:v,baseX:(n()-.5)*58,baseZ:(n()-.5)*34-8,y:3+n()*38,speed:1.1+n()*1.15,phase:n()*Math.PI*2,swayAmp:.6+n()*1.1,scale:.75+n()*.55};v.scale.setScalar(x.scale),v.visible=!1,t.add(v),l.push(x)}let h=!1,u=0;function d(g){h=g,g&&l.forEach((v,m)=>{v.y=3.5+m/e*34,v.group.visible=!0})}function p(g,v){if(u+=((h?1:0)-u)*Math.min(1,g*1.6),u<.02){t.visible=!1;return}t.visible=!0,o.opacity=.92*u,a.opacity=.9*u,c.opacity=.78*u;for(const f of l){f.y+=f.speed*g,f.y>46&&(f.y=2.8);const w=Math.sin(v*.42+f.phase)*f.swayAmp,x=Math.cos(v*.36+f.phase*1.4)*f.swayAmp*.8;f.group.position.set(f.baseX+w,f.y,f.baseZ+x),f.group.rotation.y=Math.sin(v*.3+f.phase)*.4,f.group.rotation.z=Math.sin(v*.7+f.phase)*.08}}return{group:t,setEnabled:d,isEnabled:()=>h,update:p}}const Rx=[{id:0,place:"Lagoon Shoreline",title:"My Favorite Place",text:"Every moment with you feels like our own private paradise, Loviieee. Thank you for turning ordinary days into memories I want to keep forever."},{id:1,place:"Candlelit Dinner Beach",title:"A Thousand Sunsets",text:"Here is to a thousand more dinners, laughs, late-night talks, and golden sunsets side by side. I still fall for you a little more every day."},{id:2,place:"Overwater Pier Tip",title:"Wherever We Go",text:"No matter how far the ocean stretches or where life takes us in 2027, holding your hand means I am already home."},{id:3,place:"Sunflower Meadow",title:"Pure Sunshine",text:"I planted this whole field of sunflowers here because you bring that exact warmth, brightness, and happiness into my life every single day."},{id:4,place:"Cliffside Overlook",title:"Forever Starts With Us",text:"Happy New Year 2027, Loviieee! My biggest wish tonight is simple: more adventures, more smiles, and every new year ahead with you."}];function Ix(i){const t=new Xt;t.name="MessageBottles";const e=Rx.map(d=>({...d})),n=new lt({color:"#9ee8de",emissive:"#6ad9cf",emissiveIntensity:.35,roughness:.14,metalness:.08,transparent:!0,opacity:.82}),s=new lt({color:"#b88858",roughness:.92}),o=new lt({color:"#f7ead0",emissive:"#ffce80",emissiveIntensity:.45,roughness:.85}),r=new ha({map:i,color:"#ffe08a",transparent:!0,opacity:.85,blending:En,depthWrite:!1}),a=[{x:-3.2,z:13.6,yOverride:null},{x:-12.6,z:13.4,yOverride:null},{x:-4.2,z:34.4,yOverride:1.08},{x:12.2,z:4.4,yOverride:null},{x:-9.8,z:-9.1,yOverride:te(q.overlook.x,q.overlook.z)+.84}],c=[],l=[],h=[];a.forEach((d,p)=>{const g=new Xt,v=d.yOverride!==null?d.yOverride:te(d.x,d.z);g.position.set(d.x,v+.18,d.z),g.rotation.z=p%2===0?.32:-.25,g.rotation.y=p*1.1;const m=new A(new Mt(.11,.125,.34,12),n),f=new A(new Mt(.045,.095,.16,10),n);f.position.y=.24;const w=new A(new Mt(.042,.038,.08,8),s);w.position.y=.34;const x=new A(new Mt(.038,.038,.22,8),o);x.position.set(.01,0,0),x.rotation.z=.2;const _=new A(new Jt(.55,8,6),new Ee({visible:!1}));_.userData.noteIndex=p,c.push(_);const z=new vl(r.clone());z.scale.set(.85,.85,1),z.position.y=.55,l.push({sprite:z,phase:p*1.3}),g.add(m,f,w,x,_,z),t.add(g),h.push(g)});function u(d,p=0){n.emissiveIntensity=At(.28,.95,p),l.forEach((g,v)=>{const m=.65+.35*Math.sin(d*3+g.phase);g.sprite.scale.setScalar(At(.65,1.15,p)*(.85+.25*m)),g.sprite.position.y=.55+Math.sin(d*2.2+g.phase)*.1,g.sprite.material.opacity=At(.55,.95,p)*m,h[v].rotation.z=(v%2===0?.28:-.22)+Math.sin(d*1.6+v)*.04})}return{root:t,clickableMeshes:c,getNotes:()=>e,update:u}}function Lx(i){const t=new Xt;t.name="OverwaterVilla";const e=q.villa,n=1.25;t.position.set(e.x,0,e.z),t.rotation.y=-.32;const s=new lt({color:"#f6f4ef",roughness:.42}),o=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#c49d72",roughness:.82}),r=new lt({map:i.woodDark.map,normalMap:i.woodDark.normalMap,roughness:.85}),a=new lt({color:"#c8f0f7",roughness:.08,metalness:.15,transparent:!0,opacity:.34}),c=new lt({color:"#203b52",emissive:"#ffbc6b",emissiveIntensity:.14,roughness:.1,metalness:.45,transparent:!0,opacity:.36}),l=new lt({color:"#2b241f",roughness:.45,metalness:.55}),h=new lt({color:"#fff3d4",emissive:"#ffaa44",emissiveIntensity:1.5}),u=new A(new Rt(9.8,.26,8.6),o);u.position.y=n,u.castShadow=!0,u.receiveShadow=!0,t.add(u);for(const F of[-4.4,0,4.4])for(const L of[-3.8,0,3.8]){const V=new A(new Mt(.16,.18,5.2,9),r);V.position.set(F,n-2.6,L),t.add(V)}const d=new A(new Rt(7.6,3.2,.35),s);d.position.set(-.2,n+1.72,-3.72),d.castShadow=!0,d.receiveShadow=!0,t.add(d);for(const F of[-3.82,3.42]){const L=new A(new Rt(.36,3.2,4.2),s);L.position.set(F,n+1.72,-1.8),L.castShadow=!0,L.receiveShadow=!0,t.add(L)}const p=new A(new Rt(6.9,2.9,.1),o);p.position.set(-.2,n+1.65,-3.48),t.add(p);const g=new A(new Rt(2.8,.42,2.15),r);g.position.set(-.2,n+.34,-2.05),t.add(g);const v=new A(new Rt(2.65,.32,2),new lt({color:"#fbf5ea",roughness:.92}));v.position.set(-.2,n+.68,-2.05),t.add(v);for(const F of[-.85,.45]){const L=new A(new Rt(.68,.2,.42),new lt({color:"#e69b88",roughness:.88}));L.position.set(F,n+.92,-2.72),t.add(L)}for(const F of[-2.05,1.65]){const L=new A(new Rt(.55,.52,.5),r);L.position.set(F,n+.4,-2.9),t.add(L);const V=new A(new Mt(.14,.18,.28,10),h);V.position.set(F,n+.82,-2.9),t.add(V)}const m=new A(new Rt(6.88,2.9,.06),c);m.position.set(-.2,n+1.58,.26),t.add(m);for(const F of[n+.15,n+3.04]){const L=new A(new Rt(7.05,.1,.14),l);L.position.set(-.2,F,.26),t.add(L)}for(const F of[-3.6,-1.9,-.2,1.5,3.2]){const L=new A(new Rt(.085,2.95,.12),l);L.position.set(F,n+1.58,.26),t.add(L)}const f=new A(new Rt(8.9,.28,5.6),r);f.position.set(-.2,n+3.35,-1.5),f.castShadow=!0,t.add(f);const w=new A(new Rt(9.05,.14,5.75),s);w.position.set(-.2,n+3.52,-1.5),t.add(w);const x={uTime:{value:0},uNight:{value:0}},_=new qe({uniforms:x,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uNight;
      varying vec2 vUv;
      void main() {
        float w1 = sin(vUv.x * 16.0 + uTime * 2.2) * cos(vUv.y * 12.0 - uTime * 1.8);
        float w2 = sin((vUv.x + vUv.y) * 24.0 - uTime * 2.8);
        float shimmer = 0.5 + 0.5 * (w1 * 0.6 + w2 * 0.4);
        vec3 base = mix(vec3(0.08, 0.72, 0.82), vec3(0.28, 0.96, 0.98), shimmer * 0.65);
        vec3 col = base * mix(1.0, 1.45, uNight);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),z=new A(new Rt(5.2,.24,3.1),s);z.position.set(1.25,n+.18,2.35),t.add(z);const E=new A(new rn(4.85,2.75),_);E.rotation.x=-Math.PI/2,E.position.set(1.25,n+.315,2.35),t.add(E);const C=new A(new Rt(9.6,.88,.06),a);C.position.set(0,n+.56,4.24),t.add(C);const I=new lt({color:"#f7eee2",roughness:.9});for(const F of[-3.35,-2.1]){const L=new A(new Rt(.85,.22,1.95),r);L.position.set(F,n+.25,2.2),L.castShadow=!0,t.add(L);const V=new A(new Rt(.76,.09,1.82),I);V.position.set(F,n+.39,2.2),t.add(V)}const y=new A(new Mt(.035,.04,2.4,7),r);y.position.set(-2.75,n+1.32,1.9),t.add(y);const M=new A(new fn(1.45,.52,8),I);M.position.set(-2.75,n+2.55,1.9),M.castShadow=!0,t.add(M);const T=new Ke("#ffbd70",.8,16,1.5);T.position.set(0,n+2.6,1.6),t.add(T);const R=new yn([new b(e.x-1.5,n-.05,e.z-3.6),new b(17.8,n-.12,13.8),new b(15.2,te(15.2,10.6)+.08,10.6)]),N=new Xt,W=18;for(let F=0;F<=W;F++){const L=R.getPointAt(F/W),V=R.getTangentAt(F/W),H=new A(new Rt(1.75,.12,.52),o);if(H.position.copy(L),H.rotation.y=Math.atan2(V.x,V.z),H.castShadow=!0,H.receiveShadow=!0,N.add(H),F%5===0){const st=new A(new Mt(.09,.11,3.8,7),r);st.position.set(L.x,L.y-1.9,L.z),N.add(st)}}const B=new Xt;B.add(t,N);function D(F,L=0){x.uTime.value=F,x.uNight.value=L,c.emissiveIntensity=At(.04,.28,L),c.opacity=At(.28,.42,L),h.emissiveIntensity=At(.4,3.2,L),T.intensity=At(.8,22,L)}const k=new A(new Rt(9.8,4.2,8.6),new Ee({visible:!1}));return k.position.set(0,n+1.8,0),k.userData.interact={type:"villa",label:"Click to visit Overwater Villa"},t.add(k),{root:B,hitMesh:k,update:D}}function Dx(i){const t=new Xt;t.name="FerrisWheel";const e=q.ferrisWheel,n=te(e.x,e.z);t.position.set(e.x,n,e.z),t.rotation.y=-.38;const s=new lt({color:"#f7f4ee",roughness:.28,metalness:.35}),o=new lt({color:"#e6b85c",roughness:.24,metalness:.78}),r=new lt({color:"#3b424c",roughness:.42,metalness:.7}),a=new lt({map:i.wood.map,normalMap:i.wood.normalMap,color:"#c29c72",roughness:.82}),c=new lt({color:"#d4f1fa",roughness:.08,metalness:.35,transparent:!0,opacity:.28,side:Me}),l=new lt({color:"#fff4d4",emissive:"#ffb85e",emissiveIntensity:.45,roughness:.16}),h=new lt({color:"#ffdbe2",emissive:"#ff8da6",emissiveIntensity:.4,roughness:.16}),u=new A(new Mt(4.5,4.9,.9,28),new lt({color:"#cfc5b4",roughness:.88}));u.position.y=-.25,u.receiveShadow=!0,t.add(u);const d=new A(new Mt(4,4.2,.35,28),a);d.position.y=.26,d.receiveShadow=!0,t.add(d);const p=new A(new Be(4.05,.04,6,32),o);p.rotation.x=Math.PI/2,p.position.y=1.15,t.add(p);for(let B=0;B<12;B++){const D=B/12*Math.PI*2,k=new A(new Mt(.04,.045,.88,6),s);k.position.set(Math.cos(D)*4.05,.72,Math.sin(D)*4.05),t.add(k)}const g=8.8,v=6.35;for(const B of[-1.28,1.28]){for(const D of[-1,1]){const k=new b(0,g,B),F=new b(D*3.25,.38,B),L=new b().subVectors(k,F),V=new A(new Mt(.14,.22,L.length(),10),s);V.position.addVectors(k,F).multiplyScalar(.5),V.quaternion.setFromUnitVectors(new b(0,1,0),L.clone().normalize()),V.castShadow=!0,t.add(V);const H=new A(new Mt(.32,.38,.26,8),r);H.position.set(D*3.25,.42,B),t.add(H)}for(const D of[.28,.56,.8]){const k=At(.45,g,D),F=At(6.4,.4,D),L=new A(new Mt(.055,.055,F,6),s);L.rotation.z=Math.PI/2,L.position.set(0,k,B),t.add(L)}}const m=new Xt;m.position.set(0,g,0);for(const B of[-.72,.72]){const D=new A(new Be(v,.12,10,56),s);D.position.z=B,D.castShadow=!0,m.add(D);const k=new A(new Be(v*.86,.06,8,48),o);k.position.z=B,m.add(k);const F=new A(new Be(v*.62,.065,8,40),o);F.position.z=B,m.add(F)}const f=new A(new Mt(.82,.82,2.9,20),o);f.rotation.x=Math.PI/2,m.add(f);for(const B of[-1.46,1.46]){const D=new A(new Jt(.68,16,12),l);D.scale.set(1,1,.35),D.position.z=B,m.add(D)}const w=[new ct(.01,-.52),new ct(.45,-.49),new ct(.68,-.32),new ct(.75,-.05),new ct(.72,.02)],x=new Wi(w,20),_=[new ct(.76,.56),new ct(.62,.72),new ct(.32,.82),new ct(.01,.85)],z=new Wi(_,20),E=["#f6ede0","#f4b5aa","#ffe09c","#c2e8e6"],C=[],I=12,y=new Jt(.11,7,6);for(let B=0;B<I;B++){const D=B/I*Math.PI*2,k=(B+1)/I*Math.PI*2,F=Math.cos(D)*v,L=Math.sin(D)*v;for(const yt of[-.72,.72]){const tt=new A(new Mt(.036,.045,v,6),s);tt.position.set(F*.5,L*.5,yt),tt.rotation.z=D-Math.PI/2,m.add(tt);const gt=new b(Math.cos(D)*v*.86,Math.sin(D)*v*.86,yt),S=new b(Math.cos(k)*v,Math.sin(k)*v,yt),Z=new b().subVectors(S,gt),G=new A(new Mt(.022,.022,Z.length(),4),o);G.position.addVectors(gt,S).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new b(0,1,0),Z.clone().normalize()),m.add(G)}const V=new A(new Mt(.045,.045,1.48,6),s);V.rotation.x=Math.PI/2,V.position.set(F,L,0),m.add(V);for(let yt=0;yt<3;yt++){const tt=D+yt*(Math.PI*2/(I*3));for(const gt of[-.84,.84]){const S=(B+yt)%2===0?l:h,Z=new A(y,S);Z.position.set(Math.cos(tt)*v,Math.sin(tt)*v,gt),m.add(Z)}}const H=new Xt;H.position.set(F,L,0);const st=new A(new Mt(.032,.032,.42,6),r);st.position.y=-.18,H.add(st);const wt=new Xt;wt.position.y=-1.06;const $=new lt({color:E[B%E.length],roughness:.34,metalness:.14}),rt=new A(x,$);rt.castShadow=!0,wt.add(rt);const Et=new A(new Be(.75,.035,8,24),o);Et.rotation.x=Math.PI/2,Et.position.y=-.02,wt.add(Et);const Y=new A(new Mt(.73,.72,.62,20,1,!0),c);Y.position.y=.28,wt.add(Y);const ot=new A(z,$);ot.castShadow=!0,wt.add(ot);const ft=new A(new Jt(.11,8,6),l);ft.position.y=.54,wt.add(ft);const mt=new A(new Rt(.95,.08,.34),a);mt.position.set(0,-.16,-.16),wt.add(mt),H.add(wt),m.add(H),C.push(H)}t.add(m);const M=new Ke("#ffc880",1.2,26,1.45);M.position.set(0,g,2.5),t.add(M);const T=new A(new Mt(v+.6,v+.6,2.2,20),new Ee({visible:!1}));T.rotation.x=Math.PI/2,T.position.set(0,g,0),T.userData.interact={type:"ferris",label:"Click to ride the Ferris Wheel 🎡"},t.add(T);function R(B,D=0){m.rotation.z=B*.125;for(const F of C)F.rotation.z=-m.rotation.z+Math.sin(B*1.4)*.02;const k=.85+.25*Math.sin(B*3.8);l.emissiveIntensity=At(.4,3.4,D)*k,h.emissiveIntensity=At(.35,3.1,D)*(1.1-k*.25),M.intensity=At(1,26,D)}const N=new b;function W(B=0){return C[B%C.length].getWorldPosition(N),N.clone()}return{root:t,hitMesh:T,getGondolaWorldPos:W,update:R}}function Ux(i){const t=[],e=new sd({color:"#fff8e8",transparent:!0,opacity:.9,blending:En});for(let s=0;s<3;s++){const o=new we,r=new Float32Array(6);o.setAttribute("position",new Ve(r,3));const a=new zv(o,e.clone());a.frustumCulled=!1,a.visible=!1,i.add(a),t.push({line:a,geo:o,active:!1,timer:1.5+s*2.4,life:0,maxLife:.9,sx:0,sy:0,sz:0,vx:0,vy:0,vz:0})}function n(s,o=0){const r=o>.48;for(const a of t){if(!a.active){if(a.line.visible=!1,!r)continue;a.timer-=s,a.timer<=0&&(a.active=!0,a.life=0,a.maxLife=.72+Math.random()*.35,a.sx=-45+Math.random()*90,a.sy=42+Math.random()*26,a.sz=-75-Math.random()*45,a.vx=(Math.random()>.5?1:-1)*(48+Math.random()*28),a.vy=-18-Math.random()*14,a.vz=(Math.random()-.5)*14,a.line.visible=!0);continue}a.life+=s;const c=a.life/a.maxLife;if(c>=1){a.active=!1,a.timer=2.8+Math.random()*5.2,a.line.visible=!1;continue}const l=a.sx+a.vx*a.life,h=a.sy+a.vy*a.life,u=a.sz+a.vz*a.life,d=.22,p=a.geo.attributes.position.array;p[0]=l,p[1]=h,p[2]=u,p[3]=l-a.vx*d,p[4]=h-a.vy*d,p[5]=u-a.vz*d,a.geo.attributes.position.needsUpdate=!0,a.line.material.opacity=Math.sin(c*Math.PI)*o*.95}}return{update:n}}function zx(){const i=new Xt,t=new lt({color:"#6b8fa8",roughness:.22,metalness:.25}),e=new lt({color:"#cfe0eb",roughness:.28,metalness:.15}),n=new A(new Jt(.28,12,10),t);n.scale.set(.85,.92,3.6),i.add(n);const s=new A(new Jt(.24,10,8),e);s.scale.set(.75,.55,2.8),s.position.set(0,-.11,.1),i.add(s);const o=new A(new fn(.095,.42,8),t);o.rotation.x=Math.PI/2,o.position.set(0,-.04,1.12),i.add(o);const r=new A(new fn(.14,.42,4),t);r.scale.set(.32,1,1.2),r.position.set(0,.34,-.1),r.rotation.x=-.45,i.add(r);for(const a of[-1,1]){const c=new A(new Rt(.42,.045,.22),t);c.position.set(a*.2,0,-1.05),c.rotation.y=a*-.45,i.add(c);const l=new A(new Rt(.34,.04,.16),t);l.position.set(a*.28,-.08,.36),l.rotation.y=a*-.5,l.rotation.z=a*-.25,i.add(l)}return i}function Nx(){const i=new Xt;i.name="DolphinPod";const t=new Sl(.35,.58,20);t.rotateX(-Math.PI/2);const e=[];for(let s=0;s<3;s++){const o=zx();o.scale.setScalar(.95+(s===1?.18:0));const r=new Ee({color:"#e8fcff",transparent:!0,opacity:0,side:Me,depthWrite:!1}),a=new A(t,r);i.add(o,a),e.push({mesh:o,splash:a,phaseOffset:s*.19,radialOffset:(s-1)*1.9})}function n(s){for(const r of e){const a=(s/5.4+r.phaseOffset)%1,c=a<.38,l=a/.38,h=8.2+Math.sin(s*.18)*3.8+r.radialOffset*.85,u=26.8+Math.cos(s*.14)*3.2+r.radialOffset*.55,d=(l-.5)*6.5,p=h+Math.cos(.45)*d,g=u+Math.sin(.45)*d,v=c?Math.sin(l*Math.PI)*2.55-.45:-2.2;r.mesh.visible=c||v>-1,r.mesh.position.set(p,v,g);const m=c?Math.cos(l*Math.PI)*.92:0;r.mesh.rotation.order="YXZ",r.mesh.rotation.y=Math.PI/2-.45,r.mesh.rotation.x=-m;const f=Math.abs(l-.06),w=Math.abs(l-.94),x=Math.min(f,w);if(c&&x<.12){const _=1-x/.12;r.splash.position.set(p,.12,g),r.splash.scale.setScalar(.8+(1-_)*2.6),r.splash.material.opacity=_*.72}else r.splash.material.opacity=0}}return{root:i,update:n}}function Fx(i){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d");e.fillStyle="#5c412c",e.fillRect(0,0,t.width,t.height),e.strokeStyle="#d4b48a",e.lineWidth=8,e.strokeRect(10,10,t.width-20,t.height-20),e.fillStyle="#fff5e2",e.font='italic 600 48px "Cormorant Garamond", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText((i||"Our Spot ♡").slice(0,22),t.width/2,t.height/2);const n=new zn(t);return n.colorSpace=ke,n}function lu(i,t="#ff8da6",e="Our Spot ♡"){const n=new Xt,s=new Ct(t),o=new lt({color:"#9c7552",roughness:.85}),r=new lt({color:"#5c412c",roughness:.88}),a=new lt({color:"#f8f3ea",roughness:.55}),c=new lt({color:s,roughness:.55}),l=new lt({color:"#fff5e0",emissive:s,emissiveIntensity:1.5,roughness:.2});if(i==="arch"){const h=new A(new Be(1.55,.1,8,28,Math.PI),a);h.position.y=1.65,h.castShadow=!0,n.add(h);for(const u of[-1.55,1.55]){const d=new A(new Mt(.1,.12,1.75,8),a);d.position.set(u,.85,0),d.castShadow=!0,n.add(d)}for(let u=0;u<=14;u++){const d=u/14*Math.PI,p=new A(new Sn(.19+u%2*.05,0),u%3===0?a:c);p.position.set(Math.cos(d)*1.55,1.65+Math.sin(d)*1.55,(u%2===0?1:-1)*.08),n.add(p)}}else if(i==="swing"){for(const g of[-1.35,1.35])for(const v of[-.75,.75]){const m=new A(new Mt(.06,.08,2.75,7),o);m.position.set(g,1.25,v*.5),m.rotation.x=v>0?-.28:.28,m.castShadow=!0,n.add(m)}const h=new A(new Mt(.07,.07,3.05,8),r);h.rotation.z=Math.PI/2,h.position.y=2.48,h.castShadow=!0,n.add(h);const u=new A(new Rt(1.55,.1,.56),o);u.position.y=.72,u.castShadow=!0,n.add(u);const d=new A(new Rt(1.42,.08,.48),c);d.position.y=.8,n.add(d);const p=new lt({color:"#cbb388",roughness:.95});for(const g of[-.68,.68]){const v=new A(new Mt(.02,.02,1.76,5),p);v.position.set(g,1.6,0),n.add(v)}}else if(i==="heart"){const h=new Es;h.moveTo(0,-.5),h.bezierCurveTo(.85,.05,.95,.85,.45,.95),h.bezierCurveTo(.15,1,0,.72,0,.62),h.bezierCurveTo(0,.72,-.15,1,-.45,.95),h.bezierCurveTo(-.95,.85,-.85,.05,0,-.5);const u=new A(new Mt(.62,.76,.48,16),a);u.position.y=.24,n.add(u);const d=new A(new vn(h,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3}),l);d.position.set(0,1.25,-.13),d.scale.setScalar(1.1),n.add(d);const p=new Ke(s,5,8,1.6);p.position.set(0,1.7,.2),n.add(p)}else if(i==="candles"){for(let u=0;u<14;u++){const d=u/14*Math.PI*2,p=16*Math.pow(Math.sin(d),3)*.095,g=-(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))*.095,v=new A(new Mt(.05,.06,.16,7),a);v.position.set(p,.08,g),n.add(v);const m=new A(new Jt(.045,6,5),l);m.position.set(p,.21,g),n.add(m)}const h=new Ke(s,5.5,9,1.6);h.position.set(0,.65,0),n.add(h)}else if(i==="picnic"){const h=new A(new Rt(2.4,.04,2),c);h.position.y=.025,h.receiveShadow=!0,n.add(h);const u=new A(new Rt(2.15,.045,1.75),a);u.position.y=.028,n.add(u);const d=new A(new Rt(.54,.34,.38),o);d.position.set(-.55,.21,-.42),d.castShadow=!0,n.add(d);for(const[p,g,v]of[[.55,-.5,.2],[.65,.35,-.35]]){const m=new A(new Rt(.45,.14,.38),c);m.position.set(p,.11,g),m.rotation.y=v,m.castShadow=!0,n.add(m)}}else if(i==="lantern"){const h=new A(new Mt(.055,.08,2.1,7),r);h.position.y=1.02,h.castShadow=!0,n.add(h);const u=new A(new Mt(.14,.12,.34,8),l);u.position.y=2.22,n.add(u);const d=new A(new fn(.22,.14,8),r);d.position.y=2.45,n.add(d);const p=new Ke(s,6,10,1.6);p.position.y=2.2,n.add(p)}else if(i==="flowers"){const h=new lt({color:"#3b7c32",roughness:.85});for(let u=0;u<9;u++){const d=u/9*Math.PI*2,p=u===0?0:.45+u%2*.28,g=new A(new Jt(.22,7,5),h);g.scale.set(1.2,.45,1.2),g.position.set(Math.cos(d)*p,.09,Math.sin(d)*p),n.add(g);const v=new A(new Sn(.14,0),u%3===0?a:c);v.position.set(Math.cos(d)*p,.26+u%2*.08,Math.sin(d)*p),n.add(v)}}else if(i==="sunflower"){const h=new lt({color:"#3f782b",roughness:.82}),u=new lt({color:"#3d2410",roughness:.9});for(const[d,p,g]of[[0,0,1.55],[-.42,.24,1.25],[.44,-.18,1.38]]){const v=new A(new Mt(.03,.045,g,6),h);v.position.set(d,g*.5,p),n.add(v);const m=new A(new Be(.22,.09,6,12),c);m.position.set(d,g,p),n.add(m);const f=new A(new Jt(.16,8,6),u);f.position.set(d,g,p),n.add(f)}}else if(i==="bench"){const h=new A(new Rt(1.75,.08,.52),o);h.position.y=.48,h.castShadow=!0,n.add(h);const u=new A(new Rt(1.75,.44,.08),o);u.position.set(0,.8,-.22),u.rotation.x=-.15,u.castShadow=!0,n.add(u);for(const d of[-.72,.72]){const p=new A(new Rt(.1,.48,.46),r);p.position.set(d,.24,0),n.add(p)}}else if(i==="campfire"){const h=new lt({color:"#6b645f",roughness:.92});for(let p=0;p<9;p++){const g=p/9*Math.PI*2,v=new A(new Sn(.16,0),h);v.position.set(Math.cos(g)*.52,.08,Math.sin(g)*.52),n.add(v)}const u=new A(new fn(.28,.78,7),l);u.position.y=.42,n.add(u);const d=new Ke("#ff8838",7.5,11,1.6);d.position.y=.75,n.add(d)}else if(i==="tree"){const h=new A(new Mt(.09,.17,3.2,8),o);h.position.y=1.55,h.rotation.z=-.08,h.castShadow=!0,n.add(h);for(let u=0;u<7;u++){const d=u/7*Math.PI*2,p=new A(new Rt(.28,.04,1.65),c);p.position.set(Math.cos(d)*.72+.12,3.05,Math.sin(d)*.72),p.rotation.y=-d+Math.PI/2,p.rotation.x=.42,p.castShadow=!0,n.add(p)}}else if(i==="sign"){const h=new A(new Mt(.06,.075,1.65,7),r);h.position.y=.8,h.castShadow=!0,n.add(h);const u=Fx(e),d=new A(new Rt(1.72,.64,.08),new lt({map:u,roughness:.72}));d.position.y=1.55,d.castShadow=!0,n.add(d)}return n}function Ox(i,t,e){const n=new Xt;n.name="CreativeCreations",i.add(n);const s=new Xt;s.name="CreativePlainMarkers";const o=new lt({color:"#6b4f36",roughness:.88}),r=new lt({color:"#fff3d4",emissive:"#ffce7a",emissiveIntensity:.6}),a=[{c:q.sunsetPlain,rx:6.4,rz:5.4},{c:q.starlightPlain,rx:6.2,rz:5}];for(const v of a)for(const[m,f]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const w=v.c.x+m*v.rx,x=v.c.z+f*v.rz,_=te(w,x),z=new A(new Mt(.055,.07,1.15,6),o);z.position.set(w,_+.42,x),z.castShadow=!0,s.add(z);const E=new A(new Jt(.09,8,6),r);E.position.set(w,_+1.04,x),s.add(E)}i.add(s);const c=-22.2,l=-3.8,h=lu("arch","#f26d85");h.position.set(c,te(c,l),l),h.rotation.y=.65,n.add(h);const u=-20.2,d=-4.6,p=lu("heart","#ff7b9c");p.position.set(u,te(u,d),d),p.rotation.y=.65,p.scale.setScalar(.88),n.add(p);function g(v=0){r.emissiveIntensity=At(.45,2.8,v)}return{update:g}}function Bx(i,t,e){const n=new Xt;n.name="MasterpieceMagic",i.add(n);const s=We(202755),o=16,r=[],a=new lt({color:"#ffe8ee",emissive:"#ff9eb5",emissiveIntensity:.45,roughness:.6,side:Me}),c=new Ee({color:"#ffeaad"}),l=new ha({map:t,color:"#ffbc6b",transparent:!0,opacity:.55,blending:En,depthWrite:!1}),h=new fn(.14,.22,4);h.rotateX(Math.PI/2);for(let F=0;F<o;F++){const L=new Xt;for(let Et=0;Et<6;Et++){const Y=Et/6*Math.PI*2,ot=new A(h,a);ot.position.set(Math.cos(Y)*.14,.08,Math.sin(Y)*.14),ot.rotation.y=-Y+Math.PI/2,ot.rotation.x=-.5,L.add(ot)}const V=new A(new Jt(.065,7,6),c);V.position.y=.14,L.add(V);const H=new vl(l);H.scale.set(1.15,1.15,1),H.position.y=.12,L.add(H);const st=F/o*Math.PI*1.45-.15,wt=16+(s()-.5)*9,$=Math.cos(st)*wt+3.5,rt=14+Math.sin(st)*14+s()*5;L.position.set($,.09,rt),n.add(L),r.push({group:L,bx:$,bz:rt,phase:s()*Math.PI*2,drift:.4+s()*.45})}const u=[{x:q.ferrisWheel.x,z:q.ferrisWheel.z+8.5,sx:14,sz:18,color:"#ffc982",baseOp:.36},{x:q.villa.x,z:q.villa.z+5.8,sx:14,sz:11,color:"#6beeff",baseOp:.34},{x:q.dinner.x,z:q.dinner.z+4.2,sx:7,sz:7,color:"#ffae66",baseOp:.25},{x:q.campfire.x,z:q.campfire.z+6.5,sx:9,sz:8,color:"#ff964f",baseOp:.28},{x:q.pierEnd.x,z:q.pierEnd.z+1.5,sx:7.5,sz:9,color:"#ffc078",baseOp:.25}],d=[],p=new rn(1,1);p.rotateX(-Math.PI/2);for(const F of u){const L=new Ee({map:t,color:F.color,transparent:!0,opacity:F.baseOp,blending:En,depthWrite:!1}),V=new A(p,L);V.position.set(F.x,.14,F.z),V.scale.set(F.sx,1,F.sz),V.renderOrder=3,n.add(V),d.push({mat:L,baseOp:F.baseOp,phase:s()*6.28})}const g=q.villa,v=new Xt;v.position.set(g.x,0,g.z),v.rotation.y=-.32;const m=new lt({color:"#e6eaee",roughness:.18,metalness:.9});for(const F of[3.55,4.15]){const L=new A(new Mt(.032,.032,2.3,6),m);L.position.set(F,.45,4.18),v.add(L)}for(let F=0;F<4;F++){const L=new A(new Mt(.022,.022,.62,6),m);L.rotation.z=Math.PI/2,L.position.set(3.85,-.1+F*.36,4.18),v.add(L)}const f=new Ee({color:"#ff6f8c",side:Me}),w=new mo(.075,6);w.rotateX(-Math.PI/2);const x=[];for(let F=0;F<16;F++){const L=new A(w,f),V=1.25+(s()-.5)*4.2,H=2.35+(s()-.5)*2.1;L.position.set(V,1.58,H),v.add(L),x.push({mesh:L,px:V,pz:H,ph:s()*6.28})}n.add(v);const _=["#ffe478","#ff9fb4","#fff5ea","#ffd096"],z=new Sn(.11,0),E=new lt({color:"#ffffff",roughness:.65}),C=[];for(const F of[{c:q.sunsetPlain,rx:6.5,rz:5.5},{c:q.starlightPlain,rx:6.3,rz:5.1}])for(let L=0;L<36;L++){const V=L/36*Math.PI*2,H=F.c.x+Math.cos(V)*(F.rx+(s()-.5)*.6),st=F.c.z+Math.sin(V)*(F.rz+(s()-.5)*.6);C.push({x:H,y:te(H,st),z:st})}const I=new Ln(z,E,C.length),y=new _e,M=new Ct;C.forEach((F,L)=>{y.position.set(F.x,F.y+.08,F.z),y.scale.set(.85+s()*.7,.55+s()*.4,.85+s()*.7),y.rotation.y=s()*Math.PI,y.updateMatrix(),I.setMatrixAt(L,y.matrix),M.set(_[L%_.length]),I.setColorAt(L,M)}),I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),n.add(I);const T=34,R=new Float32Array(T*3),N=Array.from({length:T},(F,L)=>({life:L/T,side:L%2===0?1:-1,spd:.9+s()*.6})),W=new we;W.setAttribute("position",new Ve(R,3));const B=new Ss({map:t,color:"#e6f8ff",size:.95,transparent:!0,opacity:.62,depthWrite:!1}),D=new bs(W,B);e&&e.add(D);function k(F,L=0){a.emissiveIntensity=At(.28,1.35,L),l.opacity=At(.18,.72,L);for(const H of r)H.group.position.set(H.bx+Math.sin(F*.35+H.phase)*H.drift,.09+Math.sin(F*1.15+H.phase)*.055,H.bz+Math.cos(F*.28+H.phase)*H.drift),H.group.rotation.y=F*.14+H.phase;for(const H of d){const st=.85+.15*Math.sin(F*2.1+H.phase);H.mat.opacity=H.baseOp*At(.12,1,L)*st}for(const H of x)H.mesh.position.x=H.px+Math.sin(F*.45+H.ph)*.22,H.mesh.position.z=H.pz+Math.cos(F*.38+H.ph)*.16,H.mesh.rotation.y=F*.2+H.ph;const V=W.attributes.position.array;for(let H=0;H<T;H++){const st=N[H],wt=(F*st.spd+st.life)%1;V[H*3]=11.4-wt*5.2,V[H*3+1]=.18+Math.sin(wt*Math.PI)*1.05,V[H*3+2]=st.side*(.45+wt*2.65)}W.attributes.position.needsUpdate=!0,B.opacity=At(.55,.2,L)}return{root:n,update:k}}function kx(i){const t=Math.sin(i),e=16*t*t*t,n=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i);return new ct(e,n)}function hu(i,t,e,n,s=1.15){const r=[],a=[0];let c=0;for(let h=0;h<=480;h++){const u=h/480*Math.PI*2,d=kx(u),p=d.x*i,g=e+d.y*t,v=Math.min(1,Math.abs(p)/(16*i)),m=n-s*Math.pow(v,1.55),f=new b(p,g,m);r.push(f),h>0&&(c+=f.distanceTo(r[h-1]),a.push(c))}function l(h){const u=(h%1+1)%1*c;let d=0,p=480;for(;d<p;){const w=d+p>>1;a[w]<u?d=w+1:p=w}const g=Math.max(0,d-1),v=d,m=Math.max(1e-5,a[v]-a[g]),f=(u-a[g])/m;return new b().lerpVectors(r[g],r[v],f)}return{rawPts:r,totalLength:c,pointAtFraction:l}}function Gx(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=512/2,s=512/2,o=e.createRadialGradient(n,s,18,n,s,248);o.addColorStop(0,"#fffaf0"),o.addColorStop(.68,"#f5e7cb"),o.addColorStop(.92,"#dec596"),o.addColorStop(1,"#b58d52"),e.fillStyle=o,e.beginPath(),e.arc(n,s,250,0,Math.PI*2),e.fill(),e.strokeStyle="#3d2817",e.lineWidth=7,e.beginPath(),e.arc(n,s,232,0,Math.PI*2),e.stroke(),e.strokeStyle="#a37939",e.lineWidth=3,e.beginPath(),e.arc(n,s,218,0,Math.PI*2),e.stroke(),e.strokeStyle="#3d2817",e.lineWidth=3,e.beginPath(),e.arc(n,s,148,0,Math.PI*2),e.stroke(),e.save(),e.translate(n,s);for(let c=0;c<12;c++)e.rotate(Math.PI*2/12),e.fillStyle=c%3===0?"rgba(184, 134, 58, 0.32)":"rgba(184, 134, 58, 0.14)",e.beginPath(),e.moveTo(0,-18),e.lineTo(10,-56),e.lineTo(0,-124),e.lineTo(-10,-56),e.closePath(),e.fill();e.restore();for(let c=0;c<60;c++){const l=c/60*Math.PI*2-Math.PI/2,h=c%5===0,u=h?202:208,d=217;e.strokeStyle=h?"#23160c":"#6e5235",e.lineWidth=h?5:2,e.beginPath(),e.moveTo(n+Math.cos(l)*u,s+Math.sin(l)*u),e.lineTo(n+Math.cos(l)*d,s+Math.sin(l)*d),e.stroke()}const r=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];e.fillStyle="#24170c",e.font='bold 38px "Cormorant Garamond", Georgia, serif',e.textAlign="center",e.textBaseline="middle";for(let c=0;c<12;c++){const l=c/12*Math.PI*2-Math.PI/2,h=n+Math.cos(l)*174,u=s+Math.sin(l)*174;e.save(),e.translate(h,u),e.rotate(l+Math.PI/2),e.fillText(r[c],0,2),e.restore()}e.fillStyle="#7d562c",e.font='italic 600 22px "Cormorant Garamond", Georgia, serif',e.fillText("Loviieee · 2027",n,s+78);const a=new zn(t);return a.colorSpace=ke,a.anisotropy=8,a}const Hx=[{title:"Our Beginning",img:"./photos/heart-1.jpg",pal:["#364d7c","#c97c85","#ffd09c"]},{title:"Always Lifting You",img:"./photos/heart-2.jpg",pal:["#2f5a87","#e08e7c","#ffe2a8"]},{title:"Cutest Pout",img:"./photos/heart-3.jpg",pal:["#5e3c6b","#d17b7e","#ffbf87"]},{title:"My Safe Place",img:"./photos/heart-4.jpg",pal:["#1e4866","#4a91a6","#ffdca8"]},{title:"Golden Hours",img:"./photos/heart-5.jpg",pal:["#4c2f59","#b85b7c","#ffc09f"]},{title:"Forever Us",img:"./photos/heart-6.jpg",pal:["#223866","#7a6899","#ffc7b2"]},{title:"Hand in Hand",img:"./photos/heart-7.jpg",pal:["#3b6e8c","#c9888e","#ffe4b5"]},{title:"Starlit Nights",img:"./photos/heart-8.jpg",pal:["#14244a","#3b538c","#b58fa6"]},{title:"My Favorite Person",img:"./photos/heart-9.jpg",pal:["#663c63","#cf7a89","#ffd4a3"]},{title:"Always Silly",img:"./photos/heart-10.jpg",pal:["#234f6e","#6da1a8","#ffdfa3"]},{title:"Best Laughs",img:"./photos/heart-11.jpg",pal:["#293366","#8f5f8c","#ffb98f"]},{title:"I Love You ♡",img:"./photos/heart-12.jpg",pal:["#542642","#bf5e78","#ffd0ad"]}];function Vx(i,t,e){const n=document.createElement("canvas");n.width=512,n.height=580;const s=n.getContext("2d");s.fillStyle="#fcf6ea",s.fillRect(0,0,n.width,n.height),s.strokeStyle="rgba(186, 140, 68, 0.55)",s.lineWidth=4,s.strokeRect(14,14,n.width-28,n.height-28);const o=28,r=n.width-o*2,a=428,c=s.createLinearGradient(0,o,0,o+a);c.addColorStop(0,e[0]),c.addColorStop(.54,e[1]),c.addColorStop(1,e[2]),s.fillStyle=c,s.fillRect(o,o,r,a);const l=s.createRadialGradient(n.width/2,o+a*.48,10,n.width/2,o+a*.48,155);l.addColorStop(0,"rgba(255,248,224,0.88)"),l.addColorStop(.42,"rgba(255,212,155,0.34)"),l.addColorStop(1,"rgba(255,200,150,0)"),s.fillStyle=l,s.fillRect(o,o,r,a),s.fillStyle="rgba(255,250,235,0.85)";for(let h=0;h<6;h++){const u=o+44+(h*89+i*37)%(r-88),d=o+36+(h*61+i*29)%150;s.beginPath(),s.arc(u,d,2.2+h%2*1.4,0,Math.PI*2),s.fill()}return s.fillStyle="rgba(255, 250, 240, 0.92)",s.font="84px Georgia, serif",s.textAlign="center",s.fillText("♡",n.width/2,o+a*.5),s.fillStyle="rgba(255, 248, 232, 0.92)",s.font='600 22px "Inter", Arial, sans-serif',s.fillText(`PHOTO ${i+1}`,n.width/2,o+a*.68),s.fillStyle="rgba(255, 244, 224, 0.8)",s.font='400 18px "Inter", Arial, sans-serif',s.fillText("Click to add our picture",n.width/2,o+a*.77),s.fillStyle="#402e20",s.font='italic 600 36px "Cormorant Garamond", Georgia, serif',s.fillText(t,n.width/2,o+a+58),s.fillStyle="#9c7d52",s.font='500 16px "Inter", Arial, sans-serif',s.fillText(`HEART FRAME ${i+1} · 2027`,n.width/2,o+a+90),n}function Wx(){const i=[new ct(2.65,0),new ct(2.55,.35),new ct(2.15,.95),new ct(1.62,1.65),new ct(1.12,2.35),new ct(.55,2.95),new ct(.18,3.45),new ct(.05,3.62)];return new Wi(i,16)}function Xx(i,t){var Vt,ue,It;const e=new Xt;e.name="ClockTowerAndHeart";const n=q.clockTower,s=te(n.x,n.z);e.position.set(n.x,s,n.z),e.rotation.y=.24;const o=new lt({color:"#f3e9d6",roughness:.78,metalness:.02}),r=new lt({color:"#cdbda4",map:(Vt=i.rock)==null?void 0:Vt.map,roughness:.88}),a=new lt({map:(ue=i.woodDark)==null?void 0:ue.map,normalMap:(It=i.woodDark)==null?void 0:It.normalMap,color:"#6b4d34",roughness:.78}),c=new lt({color:"#e5be6c",metalness:.78,roughness:.28,emissive:"#8c5f1f",emissiveIntensity:.14}),l=new lt({color:"#4f8c80",metalness:.42,roughness:.46}),h=new lt({color:"#ffe6b0",emissive:"#ffad4a",emissiveIntensity:.65,roughness:.22}),u=new lt({color:"#fff6de",emissive:"#ffc462",emissiveIntensity:.65,roughness:.18}),d=new lt({color:"#f7d585",emissive:"#ffba59",emissiveIntensity:.36,metalness:.72,roughness:.24}),p=new A(new Mt(4.65,5.15,.95,8),r);p.position.y=-.05,p.rotation.y=Math.PI/8,p.receiveShadow=!0,p.castShadow=!0,e.add(p);const g=new A(new Mt(3.35,3.65,.85,8),r);g.position.y=.72,g.rotation.y=Math.PI/8,g.receiveShadow=!0,g.castShadow=!0,e.add(g);const v=new A(new Mt(3.48,3.48,.16,8),o);v.position.y=1.15,v.rotation.y=Math.PI/8,e.add(v);for(let xt=0;xt<3;xt++){const bt=new A(new Rt(2.6-xt*.2,.22,.55),r);bt.position.set(0,.28+xt*.24,4.15-xt*.45),bt.receiveShadow=!0,e.add(bt)}for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2+Math.PI/8,Lt=Math.cos(bt)*4.35,Pt=Math.sin(bt)*4.35,Ht=new A(new Mt(.11,.14,.9,8),r);Ht.position.set(Lt,.82,Pt),Ht.castShadow=!0,e.add(Ht);const kt=new A(new Jt(.13,10,8),u);kt.position.set(Lt,1.32,Pt),e.add(kt)}const m=new A(new Mt(2.38,2.7,3.15,8),o);m.position.y=2.75,m.rotation.y=Math.PI/8,m.castShadow=!0,m.receiveShadow=!0,e.add(m);const f=new A(new Rt(1.42,1.9,.28),r);f.position.set(0,2.15,2.48),e.add(f);const w=new A(new Rt(1.06,1.65,.12),a);w.position.set(0,2.02,2.61),e.add(w);const x=new A(new Mt(.53,.53,.12,16,1,!1,0,Math.PI),a);x.rotation.z=Math.PI/2,x.rotation.x=Math.PI/2,x.position.set(0,2.84,2.61),e.add(x);const _=new A(new Mt(.95,1.05,.22,8,1,!1,-Math.PI*.5,Math.PI),l);_.rotation.z=Math.PI/2,_.position.set(0,3.22,2.78),_.scale.set(.42,1,.85),e.add(_);for(const xt of[-.95,.95]){const bt=new A(new Jt(.11,8,8),u);bt.position.set(xt,2.62,2.68),e.add(bt)}const z=new A(new Mt(2.68,2.52,.42,8),r);z.position.y=4.38,z.rotation.y=Math.PI/8,z.castShadow=!0,e.add(z);const E=new A(new Be(2.48,.06,8,24),c);E.rotation.x=Math.PI/2,E.position.y=4.58,e.add(E);const C=new A(new Mt(1.92,2.34,5.2,8),o);C.position.y=7.05,C.rotation.y=Math.PI/8,C.castShadow=!0,C.receiveShadow=!0,e.add(C);for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2+Math.PI/8,Lt=new A(new Mt(.12,.16,8.5,6),r);Lt.position.set(Math.cos(bt)*2.26,5.45,Math.sin(bt)*2.26),Lt.castShadow=!0,e.add(Lt)}const I=[0,Math.PI/2,Math.PI,-Math.PI/2];I.forEach((xt,bt)=>{const Lt=new Xt;Lt.rotation.y=xt;const Pt=new A(new Rt(.76,1.95,.2),r);Pt.position.set(0,7.1,2.04),Lt.add(Pt);const Ht=new A(new Rt(.48,1.65,.12),h);Ht.position.set(0,7.1,2.13),Lt.add(Ht);const kt=new A(new Mt(.24,.24,.12,12,1,!1,0,Math.PI),h);kt.rotation.z=Math.PI/2,kt.rotation.x=Math.PI/2,kt.position.set(0,7.92,2.13),Lt.add(kt);const se=new A(new Rt(.045,1.85,.16),a);se.position.set(0,7.18,2.16),Lt.add(se);const j=new A(new Rt(.54,.045,.16),a);if(j.position.set(0,7.05,2.16),Lt.add(j),bt!==0){const Dt=new A(new Rt(.68,1.25,.18),r);Dt.position.set(0,2.85,2.4),Lt.add(Dt);const ht=new A(new Rt(.42,.98,.12),h);ht.position.set(0,2.85,2.48),Lt.add(ht)}e.add(Lt)});const y=new A(new Mt(2.75,1.98,.72,8),r);y.position.y=9.92,y.rotation.y=Math.PI/8,y.castShadow=!0,e.add(y);const M=new A(new Mt(2.92,2.84,.24,8),o);M.position.y=10.34,M.rotation.y=Math.PI/8,e.add(M);const T=new A(new Be(2.74,.07,8,8),c);T.rotation.x=Math.PI/2,T.rotation.z=Math.PI/8,T.position.y=10.95,e.add(T);for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2+Math.PI/8,Lt=new A(new Mt(.06,.08,.58,6),r);Lt.position.set(Math.cos(bt)*2.74,10.68,Math.sin(bt)*2.74),e.add(Lt);const Pt=new A(new Jt(.11,8,8),u);Pt.position.set(Math.cos(bt)*2.74,11.08,Math.sin(bt)*2.74),e.add(Pt)}const R=new A(new Mt(2.26,2.34,3.65,8),o);R.position.y=12.22,R.rotation.y=Math.PI/8,R.castShadow=!0,e.add(R);for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2+Math.PI/8,Lt=new A(new Mt(.12,.13,3.7,8),r);Lt.position.set(Math.cos(bt)*2.32,12.22,Math.sin(bt)*2.32),e.add(Lt)}const N=Gx(),W=new lt({map:N,emissive:"#ffdca0",emissiveMap:N,emissiveIntensity:.42,roughness:.35}),B=new lt({color:"#1b110b",metalness:.65,roughness:.32}),D=new lt({color:"#d93d4a",emissive:"#8f1b24",emissiveIntensity:.3,roughness:.3}),k=[],F=1.44;I.forEach(xt=>{const bt=new Xt;bt.rotation.y=xt,bt.position.set(0,12.24,0);const Lt=new A(new Be(F,.14,12,32),c);Lt.position.z=2.16,bt.add(Lt);const Pt=new A(new Be(F+.16,.045,8,32),a);Pt.position.z=2.14,bt.add(Pt);const Ht=new A(new mo(F-.04,36),W);Ht.position.z=2.165,bt.add(Ht);const kt=new Xt;kt.position.z=2.21;const se=new A(new Rt(.11,.72,.04),B);se.position.y=.28;const j=new A(new fn(.08,.22,4),B);j.position.y=.72,kt.add(se,j),bt.add(kt);const Dt=new Xt;Dt.position.z=2.235;const ht=new A(new Rt(.075,1.04,.036),B);ht.position.y=.42;const _t=new A(new fn(.06,.2,4),B);_t.position.y=1.02,Dt.add(ht,_t),bt.add(Dt);const zt=new Xt;zt.position.z=2.26;const Ft=new A(new Rt(.032,1.24,.024),D);Ft.position.y=.44,zt.add(Ft),bt.add(zt);const Yt=new A(new Jt(.095,10,8),c);Yt.position.z=2.27,bt.add(Yt),e.add(bt),k.push({hourPivot:kt,minPivot:Dt,secPivot:zt})});const L=new A(new Mt(2.58,2.38,.42,8),r);L.position.y=14.22,L.rotation.y=Math.PI/8,L.castShadow=!0,e.add(L);const V=new A(new Mt(1.96,2.15,.28,8),o);V.position.y=14.52,V.rotation.y=Math.PI/8,e.add(V);for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2+Math.PI/8,Lt=new A(new Mt(.095,.115,2.25,8),a);Lt.position.set(Math.cos(bt)*1.68,15.72,Math.sin(bt)*1.68),Lt.castShadow=!0,e.add(Lt)}const H=new A(new Mt(2.05,1.92,.3,8),r);H.position.y=16.92,H.rotation.y=Math.PI/8,e.add(H);const st=new Xt;st.position.y=16.65;const wt=[new ct(.06,0),new ct(.28,-.1),new ct(.42,-.42),new ct(.55,-.92),new ct(.76,-1.2),new ct(.68,-1.22)],$=new A(new Wi(wt,18),c);st.add($);const rt=new A(new Jt(.11,8,8),c);rt.position.y=-1.24,st.add(rt),e.add(st);const Et=new A(Wx(),l);Et.position.y=16.98,Et.scale.set(.92,.94,.92),Et.castShadow=!0,e.add(Et);for(let xt=0;xt<8;xt++){const bt=xt/8*Math.PI*2,Lt=new yn([new b(Math.cos(bt)*2.42,17,Math.sin(bt)*2.42),new b(Math.cos(bt)*1.54,18.5,Math.sin(bt)*1.54),new b(Math.cos(bt)*.2,20.22,Math.sin(bt)*.2)]),Pt=new A(new bn(Lt,12,.045,5,!1),c);e.add(Pt)}const Y=new A(new Mt(.035,.14,1.95,8),c);Y.position.y=21.1,e.add(Y);const ot=new A(new Jt(.24,12,10),c);ot.position.y=20.42,e.add(ot);const ft=new lt({color:"#fff6d6",emissive:"#ffc966",emissiveIntensity:1.4,metalness:.4,roughness:.2}),mt=new Xt;mt.position.y=22.25;for(let xt=0;xt<4;xt++){const bt=new A(new yl(.28,0),ft);bt.scale.set(.32,2.1,.32),bt.rotation.z=xt*Math.PI/4,mt.add(bt)}e.add(mt);const yt=new Ke("#ffd082",1.8,28,1.35);yt.position.set(0,12.6,6.8),e.add(yt);const tt=new Ke("#ffbd62",2.4,18,1.4);tt.position.set(0,15.8,0),e.add(tt);const gt=new Ke("#ffc878",2.2,18,1.4);gt.position.set(0,3.8,4.6),e.add(gt);const S=14.9,Z=hu(.77,.67,S,2.25,1.35),G=hu(.68,.59,S+.12,2.18,1.25),X=new yn(Z.rawPts.slice(0,-1),!0),K=new yn(G.rawPts.slice(0,-1),!0),Tt=new A(new bn(X,160,.18,10,!0),d),St=new A(new bn(K,140,.095,8,!0),d);e.add(Tt,St);for(const xt of[-1,1]){const bt=new yn([new b(0,S-11.39,2.25),new b(xt*1.45,2.15,2.65),new b(xt*2.55,.85,2.45)]);e.add(new A(new bn(bt,16,.09,6,!1),c))}const O=new Jt(.115,7,6),P=[],J=64;for(let xt=0;xt<J;xt++){const bt=xt/J,Lt=Z.pointAtFraction(bt),Pt=G.pointAtFraction(bt),Ht=new A(O,u);if(Ht.position.copy(Lt).add(new b(0,0,.14)),e.add(Ht),P.push(Ht),xt%4===0){const kt=new b().lerpVectors(Lt,Pt,.5),se=Lt.distanceTo(Pt),j=new A(new Mt(.03,.03,se,5),c);j.position.copy(kt),j.quaternion.setFromUnitVectors(new b(0,1,0),Lt.clone().sub(Pt).normalize()),e.add(j)}}const at=[],dt=[],vt=[.068,.145,.222,.298,.372,.436,.564,.628,.702,.778,.855,.932];for(let xt=0;xt<12;xt++){const bt=vt[xt],Lt=Z.pointAtFraction(bt),Pt=G.pointAtFraction(bt),Ht=new b().lerpVectors(Lt,Pt,.35),kt=Hx[xt],se=kt.title,j=Vx(xt,se,kt.pal),Dt=new zn(j);Dt.colorSpace=ke,Dt.anisotropy=8;const ht=new Xt;ht.position.set(Ht.x,Ht.y,Ht.z+.36),ht.rotation.y=Ht.x/11*.14,ht.rotation.z=-(Ht.x/11)*.04;const _t=new A(new Rt(2.86,3.24,.16),a);_t.castShadow=!0,ht.add(_t);const zt=new A(new Rt(2.96,3.34,.08),c);zt.position.z=.045,ht.add(zt);const Ft=new lt({map:Dt,emissive:"#fff4df",emissiveMap:Dt,emissiveIntensity:.22,roughness:.36,metalness:.05}),Yt=new A(new rn(2.64,3),Ft);Yt.position.z=.095,Yt.userData.heartPhotoIndex=xt,ht.add(Yt),dt.push(Yt);const xe=new A(new Jt(.12,8,8),u);xe.position.set(0,1.7,.11),ht.add(xe),e.add(ht);const Ue={index:xt,title:se,dataUrl:kt.img,pal:kt.pal,tex:Dt,faceMat:Ft,group:ht,baseY:Ht.y};Wt(Ue,kt.img,se),at.push(Ue)}function Wt(xt,bt,Lt){const Pt=new Image;Pt.onload=()=>{var tn;const Ht=document.createElement("canvas");Ht.width=512,Ht.height=580;const kt=Ht.getContext("2d");kt.fillStyle="#fcf6ea",kt.fillRect(0,0,Ht.width,Ht.height),kt.strokeStyle="rgba(186, 140, 68, 0.55)",kt.lineWidth=4,kt.strokeRect(14,14,Ht.width-28,Ht.height-28);const se=26,j=Ht.width-se*2,Dt=438,ht=Pt.width/Pt.height,_t=j/Dt;let zt=0,Ft=0,Yt=Pt.width,xe=Pt.height;ht>_t?(Yt=Pt.height*_t,zt=(Pt.width-Yt)/2):(xe=Pt.width/_t,Ft=(Pt.height-xe)/2),kt.drawImage(Pt,zt,Ft,Yt,xe,se,se,j,Dt);const Ue=Lt||xt.title;kt.fillStyle="#3b2b1d",kt.font='italic 600 34px "Cormorant Garamond", Georgia, serif',kt.textAlign="center",kt.fillText(Ue,Ht.width/2,se+Dt+56);const pe=new zn(Ht);pe.colorSpace=ke,pe.anisotropy=8,(tn=xt.faceMat.map)==null||tn.dispose(),xt.faceMat.map=pe,xt.faceMat.emissiveMap=pe,xt.faceMat.needsUpdate=!0,xt.tex=pe,xt.dataUrl=bt,xt.title=Ue},Pt.src=bt}function Ot(xt,bt=0){const Lt=new Date,Pt=Lt.getSeconds()+Lt.getMilliseconds()/1e3,Ht=Lt.getMinutes()+Pt/60,se=-((Lt.getHours()%12+Ht/60)/12)*Math.PI*2,j=-(Ht/60)*Math.PI*2,Dt=-(Pt/60)*Math.PI*2;for(const _t of k)_t.hourPivot.rotation.z=se,_t.minPivot.rotation.z=j,_t.secPivot.rotation.z=Dt;st.rotation.z=Math.sin(xt*.9)*.08,mt.rotation.y=xt*.45,ft.emissiveIntensity=At(.85,2.5,bt)*(.9+.1*Math.sin(xt*3.1)),W.emissiveIntensity=At(.22,.48,bt),h.emissiveIntensity=At(.35,1.75,bt),d.emissiveIntensity=At(.22,1.05,bt)*(.92+.08*Math.sin(xt*1.4)),u.emissiveIntensity=At(.45,2.85,bt),yt.intensity=At(1.1,4.2,bt),tt.intensity=At(1,5.8,bt),gt.intensity=At(.9,5.2,bt);const ht=At(.14,.56,bt);for(let _t=0;_t<at.length;_t++){const zt=at[_t];zt.faceMat.emissiveIntensity=ht,zt.group.position.y=zt.baseY+Math.sin(xt*.85+_t*.55)*.06}for(let _t=0;_t<P.length;_t++){const zt=.86+.22*Math.sin(xt*2.5+_t*.65);P[_t].scale.setScalar(zt)}}return{root:e,clickableMeshes:dt,getSlots:()=>at,update:Ot,onSelectHeartPhoto:t}}const ia=Math.atan2(-.84,-.53);function Yx(i){var mt,yt,tt,gt,S;const t=new Xt;t.name="LoveSwing";const e=q.loveSwing,n=te(e.x,e.z);t.position.set(e.x,n,e.z),t.rotation.y=ia;const s=new lt({map:(mt=i.wood)==null?void 0:mt.map,normalMap:(yt=i.wood)==null?void 0:yt.normalMap,color:"#b08458",roughness:.84}),o=new lt({map:(tt=i.woodDark)==null?void 0:tt.map,normalMap:(gt=i.woodDark)==null?void 0:gt.normalMap,color:"#6a4b32",roughness:.88}),r=new lt({color:"#cbb388",roughness:.96}),a=new lt({map:i.linen,color:"#fde8df",roughness:.88}),c=new lt({color:"#f27c98",roughness:.65}),l=new lt({color:"#4c8044",roughness:.78}),h=new lt({color:"#fff3eb",roughness:.55}),u=new lt({color:"#f47c99",roughness:.55}),d=new lt({color:"#fff6de",emissive:"#ffbe66",emissiveIntensity:.6,roughness:.18}),p=new lt({color:"#3b322a",metalness:.72,roughness:.42}),g=new Mt(2.6,2.8,.16,20),v=new A(g,new lt({color:"#d8cbb7",map:(S=i.rock)==null?void 0:S.map,roughness:.9}));v.position.y=-.02,v.receiveShadow=!0,t.add(v);const m=2.95,f=1.65;for(const Z of[-f,f]){for(const X of[-.95,.95]){const Tt=new A(new Mt(.075,.1,3.25,10),o);Tt.position.set(Z,m*.5-.08,X*.52),Tt.rotation.x=X>0?-.31:.31,Tt.castShadow=!0,Tt.receiveShadow=!0,t.add(Tt)}const G=new A(new Mt(.052,.055,1.35,8),s);G.rotation.x=Math.PI/2,G.position.set(Z,1.25,0),G.castShadow=!0,t.add(G)}const w=new A(new Mt(.095,.095,f*2+.95,12),o);w.rotation.z=Math.PI/2,w.position.y=m,w.castShadow=!0,t.add(w);const x=We(4207);for(let Z=0;Z<=18;Z++){const G=Z/18,X=At(-f-.25,f+.25,G),K=Math.sin(G*Math.PI)*.14,Tt=new A(new Sn(.14+x()*.05,0),l);if(Tt.position.set(X,m+.06-K*.4+(x()-.5)*.08,(x()-.5)*.2),Tt.scale.set(1.2,.72,.9),t.add(Tt),Z%2===0){const St=new A(new Sn(.1+x()*.035,0),Z%4===0?h:u);St.position.set(X+(x()-.5)*.12,m+.12-K*.35,.13+(x()-.5)*.08),t.add(St)}if(Z%2===1&&Z<18){const St=new A(new Jt(.052,7,6),d);St.position.set(X,m-.16-K*.65,.06),t.add(St)}}for(const Z of[-f,f])for(let G=0;G<5;G++){const X=.55+G*.52,K=At(.86,.15,G/5),Tt=new A(new Sn(.11,0),l);if(Tt.position.set(Z+(Z>0?-.05:.05),X,K),t.add(Tt),G%2===1){const St=new A(new Sn(.085,0),u);St.position.set(Z+(Z>0?-.1:.1),X+.06,K+.08),t.add(St)}}const _=new A(new Mt(.04,.055,2.25,8),p);_.position.set(f+.85,1,.65),_.castShadow=!0,t.add(_);const z=new A(new Be(.28,.03,6,14,Math.PI),p);z.position.set(f+.57,2.1,.65),t.add(z);const E=new A(new Mt(.11,.095,.28,8),d);E.position.set(f+.3,1.85,.65),t.add(E);const C=new A(new fn(.16,.11,8),p);C.position.set(f+.3,2.04,.65),t.add(C);const I=new Ke("#ffbd6a",1.4,14,1.4);I.position.set(f+.3,1.82,.8),t.add(I);const y=new Xt;y.position.set(0,m-.04,0);const M=2.06;for(const Z of[-.72,.72]){const G=new A(new Be(.085,.02,6,14),p);G.rotation.y=Math.PI/2,G.position.set(Z,0,0),y.add(G);for(const X of[-.14,.14]){const K=new A(new Mt(.02,.02,M+.04,6),r);K.position.set(Z,-M*.5,X*.65),K.rotation.x=X>0?-.1:.1,K.castShadow=!0,y.add(K)}}const T=-M,R=new A(new Rt(1.56,.11,.62),s);R.position.set(0,T,0),R.castShadow=!0,R.receiveShadow=!0,y.add(R);const N=new A(new Rt(1.42,.1,.52),a);N.position.set(0,T+.09,.02),y.add(N);const W=new A(new Rt(1.52,.42,.08),s);W.position.set(0,T+.34,-.27),W.rotation.x=-.16,W.castShadow=!0,y.add(W);for(const Z of[-.74,.74]){const G=new A(new Mt(.036,.036,.56,8),o);G.rotation.x=Math.PI/2,G.position.set(Z,T+.28,0),y.add(G)}const B=new A(new Rt(.32,.26,.12),c);B.position.set(-.46,T+.22,-.16),B.rotation.set(-.22,.18,.08),y.add(B);const D=new _e;D.position.set(.06,T+.14-.76,.06),y.add(D),t.add(y);const k=new _e;k.position.set(-.04,.06,-.94),t.add(k);const F=new A(new Rt(3.6,3.2,2.2),new Ee({visible:!1}));F.position.y=1.5,F.userData.interact={type:"swing",label:"Click to swing in the sunset breeze 🌸"},t.add(F);let L=!1,V=.04,H=0,st=0;const wt=new b,$=new Vi,rt=new b;function Et(Z){L=Z,Z?(st=.56,H=.85):st=0}function Y(){st=Math.min(.84,st+.26),Math.abs(H)<.6?H=V<=0?1.05:-1.05:H+=Math.sign(H)*.45}function ot(){st=Math.max(.22,st-.22)}function ft(Z,G,X=0){if(L){const K=.46+st*.22,Tt=4.6;H+=-Tt*Math.sin(V)*Z,Math.hypot(V,H/Math.sqrt(Tt))<K&&V<-.1&&H>0&&(H+=1.4*Z),H*=Math.pow(.86,Z),V+=H*Z,V=Math.max(-.78,Math.min(.78,V))}else H=(Math.sin(G*1.15)*.055-V)*3,V+=H*Z;y.rotation.x=-V,d.emissiveIntensity=At(.45,2.8,X),I.intensity=At(.8,5.2,X)}return{root:t,hitMesh:F,setOccupied:Et,pushStronger:Y,easeDown:ot,getHerSeatWorld:()=>(y.updateWorldMatrix(!0,!0),D.getWorldPosition(wt),wt),getHerSeatQuat:()=>(y.updateWorldMatrix(!0,!0),D.getWorldQuaternion($),$),getHimPushWorld:()=>(k.getWorldPosition(rt),rt),getSwingAngle:()=>V,getSwingVel:()=>H,getFacingYaw:()=>ia,update:ft}}function qx(i){var I,y,M,T;const t=new Xt;t.name="SunsetBench";const e=q.sunsetBench,n=te(e.x,e.z);t.position.set(e.x,n,e.z),t.rotation.y=ia;const s=new lt({map:(I=i.wood)==null?void 0:I.map,normalMap:(y=i.wood)==null?void 0:y.normalMap,color:"#b88c60",roughness:.82}),o=new lt({map:(M=i.woodDark)==null?void 0:M.map,normalMap:(T=i.woodDark)==null?void 0:T.normalMap,color:"#63462e",roughness:.86}),r=new lt({map:i.linen,color:"#fbf0e4",roughness:.9}),a=new lt({color:"#f28c88",roughness:.84}),c=new lt({color:"#f7d288",roughness:.84}),l=new lt({color:"#fff4d8",emissive:"#ffb85e",emissiveIntensity:.65,roughness:.2}),h=new lt({color:"#3b322a",metalness:.72,roughness:.42}),u=new A(new Mt(2.15,2.32,.22,20),o);u.position.y=.02,u.receiveShadow=!0,u.castShadow=!0,t.add(u);const d=new Xt;d.position.set(0,.13,-.2);for(const R of[-.98,.98]){for(const B of[-.26,.26]){const D=new A(new Mt(.055,.065,.48,8),o);D.position.set(R,.24,B),D.castShadow=!0,d.add(D)}const N=new A(new Mt(.045,.05,.34,8),o);N.position.set(R,.6,.24),d.add(N);const W=new A(new Rt(.11,.06,.64),s);W.position.set(R,.76,-.02),W.castShadow=!0,d.add(W)}const p=new A(new Rt(2.18,.09,.64),s);p.position.y=.46,p.castShadow=!0,p.receiveShadow=!0,d.add(p);const g=new A(new Rt(1.94,.11,.56),r);g.position.set(0,.55,.02),g.receiveShadow=!0,d.add(g);const v=new Xt;v.position.set(0,.54,-.27),v.rotation.x=-.2;for(let R=0;R<4;R++){const N=new A(new Rt(2.12,.095,.055),s);N.position.y=.14+R*.125,N.castShadow=!0,v.add(N)}const m=new A(new Rt(2.22,.09,.085),o);m.position.y=.62,m.castShadow=!0,v.add(m);for(const R of[-.98,.98]){const N=new A(new Mt(.048,.055,.66,8),o);N.position.set(R,.3,0),v.add(N)}d.add(v);for(const[R,N,W]of[[-.78,a,.16],[.78,c,-.16]]){const B=new A(new Rt(.32,.28,.12),N);B.position.set(R,.72,-.16),B.rotation.set(-.22,R>0?-.2:.2,W),B.castShadow=!0,d.add(B)}t.add(d);for(const R of[-1.52,1.52]){const N=new A(new Mt(.16,.19,.16,8),h);N.position.set(R,.16,.18),t.add(N);const W=new A(new Mt(.11,.1,.32,8),l);W.position.set(R,.38,.18),t.add(W);const B=new A(new fn(.17,.11,8),h);B.position.set(R,.58,.18),t.add(B)}const f=new lt({color:"#f27894",roughness:.65}),w=new lt({color:"#45743f",roughness:.8});for(let R=0;R<8;R++){const N=R<4?-1:1,W=N*(1.75+R%2*.38),B=-.35+(R%4-1.5)*.42,D=new A(new Sn(.24,0),w);if(D.position.set(W,.14,B),D.scale.set(1.2,.72,1),t.add(D),R%2===0){const k=new A(new Sn(.1,0),f);k.position.set(W+N*.06,.28,B+.08),t.add(k)}}const x=new Ke("#ffbd72",1.2,12,1.5);x.position.set(0,1.15,.8),t.add(x);const _=new _e;_.position.set(0,.735,-.18),t.add(_);const z=new A(new Rt(2.8,1.8,1.5),new Ee({visible:!1}));z.position.y=.85,z.userData.interact={type:"bench",label:"Click to sit & enjoy the sunset together 🌅"},t.add(z);const E=new b;function C(R,N=0){l.emissiveIntensity=At(.45,2.9,N)*(.92+.08*Math.sin(R*2.8)),x.intensity=At(.65,4.4,N)}return{root:t,hitMesh:z,getSitAnchorWorld:()=>(_.getWorldPosition(E),E),getFacingYaw:()=>ia,update:C}}function Zx(){const t=new Xt;t.name="DriftingPetals";const e=new Jt(.052,6,4);e.scale(1.4,.2,.85);const s=["#ffb5c5","#ffd8c9","#ffe8a8","#ff94b0"].map(c=>new lt({color:c,roughness:.55,side:Me})),o=We(20279),r=[];for(let c=0;c<56;c++){const l=new A(e,s[c%s.length]),h=-28+o()*44,u=-6+o()*22,d=1.2+o()*6.5;l.position.set(h,d,u),t.add(l),r.push({mesh:l,x:h,z:u,baseY:d,speedX:.35+o()*.48,fallSpeed:.16+o()*.14,phase:o()*Math.PI*2,spin:.9+o()*1.6})}function a(c,l){for(const h of r)h.x+=h.speedX*c,h.z+=Math.sin(l*.65+h.phase)*.22*c,h.baseY-=h.fallSpeed*c,(h.baseY<.7||h.x>20)&&(h.x=-30+h.phase*7.3%16,h.baseY=6.2+h.phase*3.1%3.5),h.mesh.position.set(h.x,h.baseY+Math.sin(l*1.8+h.phase)*.18,h.z),h.mesh.rotation.set(l*h.spin,l*h.spin*.7+h.phase,Math.sin(l*2.1+h.phase)*.8)}return{group:t,update:a}}function jx(){const i=new Xt;i.name="Butterflies";const t=new Es;t.moveTo(0,0),t.quadraticCurveTo(.09,.1,.14,.03),t.quadraticCurveTo(.11,-.02,.06,-.02),t.quadraticCurveTo(.1,-.08,.05,-.1),t.quadraticCurveTo(.01,-.07,0,0);const e=new bl(t,8),n=["#ffd86e","#ffa8c2","#fff0b8","#ffbb7a"],s=We(7721),o=[q.sunflowerField,q.loveSwing,q.sunsetPlain,q.sunsetBench],r=[];for(let c=0;c<16;c++){const l=o[c%o.length],h=te(l.x,l.z),u=new Ee({color:n[c%n.length],side:Me,transparent:!0,opacity:.92}),d=new Xt,p=new A(e,u),g=new A(e,u);g.rotation.y=Math.PI,d.add(p,g),i.add(d),r.push({group:d,wl:p,wr:g,mat:u,cx:l.x+(s()-.5)*4.5,cz:l.z+(s()-.5)*4.5,baseY:h+1+s()*1.4,rad:.8+s()*1.6,speed:.55+s()*.55,flap:11+s()*5,phase:s()*Math.PI*2})}function a(c,l=0){const h=Math.max(0,1-l*1.15);if(i.visible=h>.04,!!i.visible)for(const u of r){const d=c*u.speed+u.phase,p=u.cx+Math.cos(d)*u.rad,g=u.cz+Math.sin(d*1.3)*u.rad*.8,v=u.baseY+Math.sin(c*2.1+u.phase)*.35;u.group.position.set(p,v,g),u.group.rotation.y=-d;const m=Math.sin(c*u.flap+u.phase)*1.05;u.wl.rotation.z=m,u.wr.rotation.z=-m,u.mat.opacity=.9*h}}return{root:i,update:a}}function Kx(i){var Et,Y;const t=new Xt;t.name="TulipGarden";const e=q.starlightPlain,n=te(e.x,e.z);t.position.set(e.x,n,e.z);const s=We(20274),o=[new ct(.015,0),new ct(.068,.03),new ct(.115,.11),new ct(.125,.21),new ct(.095,.3),new ct(.062,.32)],r=new Wi(o,10),a=new Mt(.012,.016,.56,5);a.translate(0,.28,0);const c=new rn(.11,.42,1,4),l=c.attributes.position;for(let ot=0;ot<l.count;ot++){const mt=(l.getY(ot)+.21)/.42,yt=Math.sin(mt*Math.PI*.92);l.setX(ot,l.getX(ot)*(.25+yt*.85)),l.setZ(ot,Math.pow(mt,1.8)*.14)}c.translate(0,.21,0),c.computeVertexNormals();const h=new lt({color:"#3b7338",roughness:.78}),u=new lt({color:"#458240",roughness:.72,side:Me}),d=new lt({color:"#ffffff",roughness:.42,metalness:.04}),p=["#ff5c8a","#ff8eb0","#fff4e4","#ff9b71","#ffd166","#c79bf2","#e63963"],g=[];for(let ot=-4;ot<=4;ot++)for(let ft=-10;ft<=10;ft++){const mt=ft*.62+(s()-.5)*.16,yt=ot*.96+Math.sin(mt*.42)*.45+(s()-.5)*.14;Math.abs(mt)<1.35||Math.hypot(mt,yt+1.2)<2.2||Math.hypot(mt*.78,yt*.95)>5.8||g.push({lx:mt,lz:yt,scale:.82+s()*.42,phase:s()*Math.PI*2,yaw:s()*Math.PI*2,colorIdx:Math.abs(ot+4)%p.length})}const v=g.length,m=new Ln(a,h,v),f=new Ln(c,u,v),w=new Ln(c,u,v),x=new Ln(r,d,v);x.castShadow=!1,m.receiveShadow=!0;const _=new Ct,z=g.map(ot=>te(e.x+ot.lx,e.z+ot.lz)-n);g.forEach((ot,ft)=>{_.set(p[ot.colorIdx]),x.setColorAt(ft,_)}),x.instanceColor&&(x.instanceColor.needsUpdate=!0),t.add(m,f,w,x);const E=new lt({map:(Et=i.rock)==null?void 0:Et.map,color:"#e5dac6",roughness:.88});for(let ot=0;ot<9;ot++){const ft=-4.2+ot*1.02,mt=Math.sin(ft*.45)*.28,yt=te(e.x+mt,e.z+ft)-n,tt=new A(new Mt(.46,.52,.14,7),E);tt.position.set(mt,yt+.02,ft),tt.rotation.y=ot*.7,tt.receiveShadow=!0,t.add(tt)}const C=new lt({color:"#fff5dc",emissive:"#ffc46a",emissiveIntensity:.7,roughness:.2}),I=new lt({color:"#3b322a",metalness:.7,roughness:.42});for(const[ot,ft]of[[-1.7,-3.2],[1.7,-3.2],[-1.7,2.8],[1.7,2.8]]){const mt=te(e.x+ot,e.z+ft)-n,yt=new A(new Mt(.045,.06,.95,7),I);yt.position.set(ot,mt+.4,ft),yt.castShadow=!0,t.add(yt);const tt=new A(new Jt(.11,8,8),C);tt.position.set(ot,mt+.94,ft),t.add(tt)}const y=new Ke("#ffd08a",1.4,16,1.4);y.position.set(0,1.8,-.5),t.add(y);const M=new lt({map:(Y=i.wood)==null?void 0:Y.map,color:"#c2996d",roughness:.82}),T=new lt({color:"#faf3e6",roughness:.72}),R=new lt({map:i.linen,color:"#ffe5ea",roughness:.88}),N=new Xt,W=0,B=-1.6,D=te(e.x+W,e.z+B)-n;N.position.set(W,D,B),N.rotation.y=.08+Math.PI;const k=new A(new Mt(1.75,1.85,.14,16),E);k.position.y=.02,k.receiveShadow=!0,N.add(k);const F=new A(new Rt(2.05,.08,.56),M);F.position.set(0,.52,-.05),F.castShadow=!0,N.add(F);const L=new A(new Rt(1.88,.1,.48),R);L.position.set(0,.6,-.03),N.add(L);const V=new A(new Rt(2.05,.46,.07),T);V.position.set(0,.9,-.31),V.rotation.x=-.16,V.castShadow=!0,N.add(V);for(const ot of[-.92,.92]){const ft=new A(new Rt(.1,.52,.48),T);ft.position.set(ot,.26,-.05),N.add(ft);const mt=new A(new Rt(.1,.06,.54),M);mt.position.set(ot,.78,-.05),N.add(mt)}const H=new _e;H.position.set(0,.65,.02),N.add(H);const st=new A(new Rt(2.4,1.5,1.2),new Ee({visible:!1}));st.position.set(0,.75,-.05),st.userData.interact={type:"tulipBench",label:"Click to sit in the Tulip Garden 🌷"},N.add(st),t.add(N);const wt=new _e,$=new b;function rt(ot,ft=0){C.emissiveIntensity=At(.35,2.8,ft)*(.94+.06*Math.sin(ot*2.5)),y.intensity=At(.5,4.2,ft);for(let mt=0;mt<v;mt++){const yt=g[mt],tt=Math.sin(ot*1.45+yt.phase+yt.lx*.4)*.08,gt=Math.cos(ot*1.2+yt.phase+yt.lz*.35)*.06;wt.position.set(yt.lx,z[mt]-.04,yt.lz),wt.rotation.set(gt,yt.yaw,tt),wt.scale.setScalar(yt.scale),wt.updateMatrix(),m.setMatrixAt(mt,wt.matrix),wt.scale.setScalar(yt.scale*.95),wt.rotation.set(.36+gt*.4,yt.yaw,tt*.4),wt.updateMatrix(),f.setMatrixAt(mt,wt.matrix),wt.rotation.set(.36-gt*.4,yt.yaw+Math.PI*.92,tt*.4),wt.updateMatrix(),w.setMatrixAt(mt,wt.matrix);const S=.53*yt.scale;wt.position.set(yt.lx-Math.sin(tt)*S,z[mt]-.04+S*Math.cos(tt)*Math.cos(gt),yt.lz+Math.sin(gt)*S),wt.rotation.set(gt*1.1,yt.yaw,tt*1.1),wt.scale.setScalar(yt.scale),wt.updateMatrix(),x.setMatrixAt(mt,wt.matrix)}m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0}return{root:t,hitMesh:st,getBenchWorld:()=>(t.updateWorldMatrix(!0,!0),H.getWorldPosition($),{pos:$.clone(),yaw:.08+Math.PI}),getCount:()=>v,update:rt}}const ri=document.getElementById("scene"),$x=document.getElementById("loader"),di=new Lv({canvas:ri,antialias:!0,powerPreference:"high-performance"});di.setPixelRatio(Math.min(window.devicePixelRatio||1,2));di.setSize(window.innerWidth,window.innerHeight);di.shadowMap.enabled=!0;di.shadowMap.type=wu;di.toneMapping=sl;di.toneMappingExposure=1.05;di.outputColorSpace=ke;const Se=new ed;Se.fog=new gl("#edd0ad",.0029);const Oe=new In(48,window.innerWidth/window.innerHeight,.15,780),pn={sand:D1(),rock:U1(),grass:z1(),wood:nu({baseColor:[152,118,86],plankCount:8,seed:881}),woodDark:nu({baseColor:[94,70,48],plankCount:6,seed:947}),bark:N1(),thatch:F1(),palmFrond:O1(),broadleaf:B1(),linen:G1(),glow:k1()},Wn=new v1("#ffe0b3",3.1);Wn.castShadow=!0;Wn.shadow.mapSize.set(2048,2048);Wn.shadow.camera.near=10;Wn.shadow.camera.far=165;const da=46;Wn.shadow.camera.left=-da;Wn.shadow.camera.right=da;Wn.shadow.camera.top=da;Wn.shadow.camera.bottom=-da;Wn.shadow.bias=-5e-4;Wn.shadow.normalBias=.03;Se.add(Wn);const _d=new p1("#8fc5e8","#826b4e",1.05);Se.add(_d);const Pl=X1();Se.add(Pl.mesh);const fa=W1(pn);Se.add(fa.mesh);const Rl=Y1(fa.heightmap);Se.add(Rl.mesh);const Il=$1(pn);Se.add(Il.root);const Fe=Q1(pn);Se.add(Fe.root);const Qt=Cx();Se.add(Qt.root);const Md=xx(pn.glow);Se.add(Md.group);const wd=yx();Se.add(wd.root);const nn=Sx();Se.add(nn.group);const ho=bx(pn);Se.add(ho.root);let gs=()=>{};const pa=Mx(pn,i=>gs(i,"beach"));Se.add(pa.root);const ma=Xx(pn,i=>gs(i,"heart"));Se.add(ma.root);const Yi=Px(pn.glow);Se.add(Yi.group);const ga=Ix(pn.glow);Se.add(ga.root);const Ll=Lx(pn);Se.add(Ll.root);const er=Dx(pn);Se.add(er.root);const Jx=Ux(Se),yd=Nx();Se.add(yd.root);const Qx=Ox(Se),t_=Bx(Se,pn.glow,nn.group),Xe=Yx(pn);Se.add(Xe.root);const vs=qx(pn);Se.add(vs.root);const Sd=Zx();Se.add(Sd.group);const bd=jx();Se.add(bd.root);const nr=Kx(pn);Se.add(nr.root);const ir=new E1(di);ir.addPass(new T1(Se,Oe));const Dl=new lo(new ct(window.innerWidth,window.innerHeight),.22,.52,.94);ir.addPass(Dl);ir.addPass(new P1);const ci=ex({renderer:di,scene:Se,sky:Pl,ocean:Rl,terrain:fa,sunLight:Wn,hemiLight:_d,bloomPass:Dl}),cn=vx(),qi=tx(Se,pn.glow,()=>cn.playFireworkBurst()),ee=gx(Oe,ri,Qt.root);ee.setObstacles(Il.palmPositions);const Qc=document.getElementById("welcomeVeil"),e_=document.getElementById("enterIslandBtn"),sc=document.getElementById("toastBanner"),n_=document.getElementById("hubBtn"),De=document.getElementById("hubModal"),i_=document.getElementById("hubClose"),zo=document.getElementById("hoverTip"),kn=document.getElementById("rideBanner"),ti=document.getElementById("rideLabel"),tl=document.getElementById("ridePushBtn"),el=document.getElementById("rideToastBtn"),sa=document.getElementById("rideCloseBtn"),oa=document.getElementById("rideOverviewBtn"),ei=document.getElementById("exitRideBtn"),Xo=document.getElementById("proximityPrompt"),s_=document.getElementById("proximityIcon"),o_=document.getElementById("proximityText"),nl=document.getElementById("modeBtn"),r_=document.getElementById("modeLabel"),as=document.getElementById("lanternsBtn"),cs=document.getElementById("lapseBtn"),a_=document.getElementById("walkHint"),uo=document.getElementById("joystick"),Ed=document.getElementById("joyKnob"),ls=document.getElementById("fireworksBtn"),Gi=document.getElementById("audioBtn"),va=document.getElementById("audioIcon"),uu=document.getElementById("countdownText"),c_=document.getElementById("celebrateBtn"),du=document.getElementById("countdownOverlay"),fu=document.getElementById("countdownBig"),hs=document.getElementById("letterModal"),l_=document.getElementById("letterClose"),$o=[...document.querySelectorAll("#moodGroup .chip")],Oi=[...document.querySelectorAll("#viewGroup .chip")],Td=[...document.querySelectorAll("#emotionsBar .emo-btn")];function ni(i){Qt.setEmotion(i),Td.forEach(t=>t.classList.toggle("active",t.dataset.emo===i))}Td.forEach(i=>i.addEventListener("click",()=>ni(i.dataset.emo)));const eo=document.getElementById("noteModal"),h_=document.getElementById("noteClose"),u_=document.getElementById("notePlace"),d_=document.getElementById("noteTitle"),f_=document.getElementById("noteBody");function Ad(i){const t=ga.getNotes()[i];t&&(u_.textContent=t.place,d_.textContent=t.title,f_.textContent=t.text,eo.classList.remove("hidden"))}h_.addEventListener("click",()=>eo.classList.add("hidden"));eo.addEventListener("click",i=>{i.target===eo&&eo.classList.add("hidden")});l_.addEventListener("click",()=>hs.classList.add("hidden"));hs.addEventListener("click",i=>{i.target===hs&&hs.classList.add("hidden")});let me=null,xn=null;const Cd=Math.atan2(q.pierEnd.x-q.pierStart.x,q.pierEnd.z-q.pierStart.z);function Ul(){Qt.setPose("stand"),Qt.root.scale.setScalar(1);const i=q.pierSpawn;Qt.root.position.set(i.x,i.y,i.z),Qt.root.rotation.y=Cd+Math.PI}Ul();function p_(){Ul()}function m_(){if(me==="cruise")return nn.getDeckMountWorldPos();if(me==="boat")return Fe.getBoatWorldPos();if(me==="ferris"){const i=er.getGondolaWorldPos(0);return new b(i.x,i.y-.85,i.z)}return null}function jn(i,t=!1){if(ee.cancelGlide(),ee.orbit.autoRotate=!1,ee.orbit.enabled=!0,i==="dinner"){const e=q.dinner,n=te(e.x,e.z);t?(ee.orbit.target.set(e.x,n+.9,e.z),Oe.position.set(e.x+2.4,n+3.4,e.z+6.2)):(ee.orbit.target.set(e.x,n+.95,e.z),Oe.position.set(e.x+.85,n+2.15,e.z+4.35)),xn=null}else if(i==="tulipBench"){const e=nr.getBenchWorld(),n=Math.sin(e.yaw),s=Math.cos(e.yaw),o=Math.cos(e.yaw),r=-Math.sin(e.yaw);ee.orbit.target.set(e.pos.x+n*(t?3.5:4.2),e.pos.y+.85,e.pos.z+s*(t?3.5:4.2)),Oe.position.set(e.pos.x-n*(t?6.2:3.8)+o*(t?4.8:2.1),e.pos.y+(t?3.8:2.15),e.pos.z-s*(t?6.2:3.8)+r*(t?4.8:2.1)),xn=null}else if(i==="overlookBench"){const e=Fe.getOverlookBenchWorld(),n=Math.sin(e.yaw),s=Math.cos(e.yaw),o=Math.cos(e.yaw),r=-Math.sin(e.yaw);ee.orbit.target.set(e.pos.x+n*(t?3:9),e.pos.y+.9,e.pos.z+s*(t?3:9)),Oe.position.set(e.pos.x-n*(t?5:3.2)+o*(t?3.5:.7),e.pos.y+(t?3.4:1.75),e.pos.z-s*(t?5:3.2)+r*(t?3.5:.7)),xn=null}else if(i==="campfireBench0"||i==="campfireBench1"){const e=Fe.getCampfireBenchesWorld()[i==="campfireBench0"?0:1],n=Math.sin(e.yaw),s=Math.cos(e.yaw),o=Math.cos(e.yaw),r=-Math.sin(e.yaw);ee.orbit.target.set(q.campfire.x,e.pos.y+.65,q.campfire.z),Oe.position.set(e.pos.x-n*(t?5.4:3.4)+o*(t?3.2:1.1),e.pos.y+(t?3.2:1.75),e.pos.z-s*(t?5.4:3.4)+r*(t?3.2:1.1)),xn=null}else if(i==="bench"){const e=vs.getSitAnchorWorld(),n=vs.getFacingYaw(),s=Math.sin(n),o=Math.cos(n),r=Math.cos(n),a=-Math.sin(n);t?(ee.orbit.target.set(e.x+s*1.4,e.y+.9,e.z+o*1.4),Oe.position.set(e.x-s*5.8+r*3.8,e.y+3.4,e.z-o*5.8+a*3.8)):(ee.orbit.target.set(e.x+s*7.5,e.y+1,e.z+o*7.5),Oe.position.set(e.x-s*3.9+r*.8,e.y+1.95,e.z-o*3.9+a*.8)),xn=null}else if(i==="swing"){const e=Xe.root.position,n=Xe.getFacingYaw(),s=Math.sin(n),o=Math.cos(n),r=Math.cos(n),a=-Math.sin(n),c=t?-9:-5.6;ee.orbit.target.set(e.x+s*.4,e.y+1.5,e.z+o*.4),Oe.position.set(e.x-s*(t?2.4:1.1)+r*c,e.y+(t?3.2:2.15),e.z-o*(t?2.4:1.1)+a*c),xn=null}else if(i==="cruise"){const e=nn.getDeckMountWorldPos(),n=nn.getHeading(),s=t?34:10.5,o=t?13.5:4.2,r=Math.cos(n),a=-Math.sin(n),c=Math.sin(n),l=Math.cos(n),h=e.x*c+e.z*l>=0?1:-1;ee.orbit.target.set(e.x-r*1.4,e.y+1.15,e.z-a*1.4),Oe.position.set(ee.orbit.target.x+r*s*(t?-.35:.62)+c*h*s*.85,ee.orbit.target.y+o,ee.orbit.target.z+a*s*(t?-.35:.62)+l*h*s*.85),xn=e.clone()}else if(i==="boat"){const e=Fe.getBoatWorldPos(),n=Fe.getBoatHeading(),s=t?18:5.8,o=t?8.5:2.55;ee.orbit.target.set(e.x,e.y+.85,e.z),Oe.position.set(e.x-Math.sin(n)*s,e.y+o,e.z-Math.cos(n)*s),xn=e.clone()}else if(i==="ferris"){const e=er.getGondolaWorldPos(0),n=t?24:7.8,s=t?7:1.65;ee.orbit.target.set(e.x,e.y-.55,e.z),Oe.position.set(e.x+n*.65,e.y+s,e.z+n*.85),xn=new b(e.x,e.y-.85,e.z)}ee.orbit.update()}function Ae(i){on&&Nn(!1,!1),ee.getMode()==="walk"&&Ci("orbit"),me=i,Xo.classList.add("hidden"),ee.orbit.enabled=!0,tl.classList.add("hidden"),el.classList.add("hidden"),sa.classList.remove("hidden"),oa.classList.remove("hidden"),ei.textContent="Exit (Esc)",Xe.setOccupied(i==="swing"),i!=="swing"&&i!=="dinner"&&Qt.setSplitWorld(!1);const t=new Set(["bench","swing","dinner","tulipBench","overlookBench","campfireBench0","campfireBench1"]);if(cn.setMomentBoost(t.has(i)?.11:0),i==="dinner"){Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("sitDinner"),Qt.root.scale.setScalar(1),ni("love");const e=ho.getSeatAnchorsWorld();Qt.setSplitWorld(!0,e.herPos,e.herYaw,e.himPos,e.himYaw,0,0,null),ho.triggerToast(),ti.textContent="Candlelit Dinner for Two 🥂",el.classList.remove("hidden"),ei.textContent="Stand Up (Esc)",kn.classList.remove("hidden"),jn("dinner",!1),ai("Cheers to 2027 together, Loviieee 🥂",3600)}else if(i==="tulipBench"){Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("sitLean"),Qt.root.scale.setScalar(1),ni("love");const e=nr.getBenchWorld();Qt.root.position.copy(e.pos),Qt.root.rotation.y=e.yaw,ti.textContent="Tulip Garden Bench 🌷",ei.textContent="Stand Up (Esc)",kn.classList.remove("hidden"),jn("tulipBench",!1),ai("Our secret tulip garden on North Plain 🌷",3500)}else if(i==="overlookBench"){Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("sitLean"),Qt.root.scale.setScalar(1),ni("love");const e=Fe.getOverlookBenchWorld();Qt.root.position.copy(e.pos),Qt.root.rotation.y=e.yaw,ti.textContent="Cliffside Overlook Bench 🏔",ei.textContent="Stand Up (Esc)",kn.classList.remove("hidden"),jn("overlookBench",!1)}else if(i==="campfireBench0"||i==="campfireBench1"){Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("sitLean"),Qt.root.scale.setScalar(1),ni("love");const e=Fe.getCampfireBenchesWorld()[i==="campfireBench0"?0:1];Qt.root.position.copy(e.pos),Qt.root.rotation.y=e.yaw,ti.textContent="Cozy Campfire Bench 🔥",ei.textContent="Stand Up (Esc)",kn.classList.remove("hidden"),jn(i,!1)}else if(i==="bench"){Fe.setBoatSailing(!1),nn.setFastCruise(!1),ci.setMood("sunset"),cs.classList.remove("active"),$o.forEach(n=>n.classList.toggle("active",n.dataset.mood==="sunset")),Qt.setPose("sitLean"),Qt.root.scale.setScalar(1),ni("love");const e=vs.getSitAnchorWorld();Qt.root.position.set(e.x,e.y,e.z),Qt.root.rotation.y=vs.getFacingYaw(),ti.textContent="Enjoying the Sunset Together 🌅",ei.textContent="Stand Up (Esc)",kn.classList.remove("hidden"),jn("bench",!1),ai("Just us & the sunset, Loviieee ♡",4e3)}else i==="swing"?(Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("swingHer"),Qt.root.scale.setScalar(1),ni("love"),Qt.setSplitWorld(!0,Xe.getHerSeatWorld(),Xe.getFacingYaw(),Xe.getHimPushWorld(),Xe.getFacingYaw(),Xe.getSwingAngle(),Xe.getSwingVel(),Xe.getHerSeatQuat()),ti.textContent="Love Swing Breeze 🌸",tl.classList.remove("hidden"),ei.textContent="Step Off (Esc)",kn.classList.remove("hidden"),jn("swing",!1),ai("Higher into the sunset breeze! Tap Push Higher ✨",4e3)):i==="cruise"?(Fe.setBoatSailing(!1),nn.setFastCruise(!0),Qt.setPose("stand"),Qt.root.scale.setScalar(1),ti.textContent="Cruise Yacht Ride 🚢",kn.classList.remove("hidden"),jn("cruise",!1),Oi.forEach(e=>e.classList.toggle("active",e.dataset.view==="cruise"))):i==="ferris"?(Fe.setBoatSailing(!1),nn.setFastCruise(!1),Qt.setPose("sit"),Qt.root.scale.setScalar(.66),ni("love"),ti.textContent="Ferris Wheel Ride 🎡",kn.classList.remove("hidden"),jn("ferris",!1),Oi.forEach(e=>e.classList.toggle("active",e.dataset.view==="ferris"))):i==="boat"?(nn.setFastCruise(!1),Fe.setBoatSailing(!0),Qt.setPose("sit"),Qt.root.scale.setScalar(.88),ti.textContent="Rowboat Sail 🚣",kn.classList.remove("hidden"),jn("boat",!1),Oi.forEach(e=>e.classList.toggle("active",e.dataset.view==="pier"))):(nn.setFastCruise(!1),Fe.setBoatSailing(!1),xn=null,p_(),kn.classList.add("hidden"),ee.goToViewpoint("hero"),Oi.forEach(e=>e.classList.toggle("active",e.dataset.view==="hero")))}tl.addEventListener("click",()=>{me==="swing"&&(Xe.pushStronger(),cn.playWishChime())});el.addEventListener("click",()=>{ho.triggerToast(),cn.playWishChime()});sa.addEventListener("click",()=>{me&&jn(me,!1)});oa.addEventListener("click",()=>{me&&jn(me,!0)});ei.addEventListener("click",()=>{on?Nn(!1):Ae(null)});let us=null;Xo.addEventListener("click",()=>{us&&Ae(us)});n_.addEventListener("click",()=>De.classList.toggle("hidden"));i_.addEventListener("click",()=>De.classList.add("hidden"));De.addEventListener("click",i=>{i.target===De&&De.classList.add("hidden")});let pu=null;function ai(i,t=3400){sc.textContent=i,sc.classList.remove("hidden"),clearTimeout(pu),pu=setTimeout(()=>sc.classList.add("hidden"),t)}e_.addEventListener("click",()=>{Qc.classList.add("fade-out"),setTimeout(()=>Qc.classList.add("hidden"),950);const i=cn.setEnabled(!0);Gi.classList.toggle("active",i),Ai(Gi,i),va.textContent=i?"🔊":"🔇",Ul(),Ci("walk",Cd),ai("Now playing: Until I Found You ♪ — walk up the pier into our island ♡",4800)});function Pd(){on&&Nn(!1,!1),ee.getMode()==="walk"&&Ci("orbit"),me&&Ae(null),ee.goToViewpoint("hero"),qi.setEnabled(!0),ls.classList.add("active"),Ai(ls,!0),qi.launchHeartSalvo(),Yi.setEnabled(!0),as.classList.add("active"),Ai(as,!0),ni("love"),cn.setMomentBoost(.14),cn.playWishChime(),ai("Make a wish for 2027, Loviieee… ✨",4200)}let on=!1,ko=0;const g_=new yn([new b(31.5,16.5,72),new b(9.4,18.2,41.2),new b(24.5,6.2,33.5),new b(39.8,12.2,28),new b(22.5,6.5,7),new b(10.6,7.6,-31.8),new b(-12.4,14,-12.6),new b(-34.5,10.2,14.5),new b(-4.5,3.8,19.5),new b(31.5,16.5,72)],!0),v_=new yn([new b(1.5,13,-1),new b(-.6,17.5,-2.5),new b(20.5,2.8,19.5),new b(25.4,8.2,5.8),new b(14.2,3.2,-2.5),new b(3.2,3.8,-21),new b(2.5,2,14),new b(-24.8,2.8,2.8),new b(-10.2,2,12.2),new b(1.5,13,-1)],!0),Rd=document.getElementById("hubStartTour");function Nn(i,t=!0){on!==i&&(on=i,Rd.textContent=i?"⏹ Stop Cinematic Drone Tour":"🎥 Start Cinematic Drone Tour",i?(ee.getMode()==="walk"&&Ci("orbit"),me&&Ae(null),ee.cancelGlide(),ee.orbit.enabled=!1,ko=0,ti.textContent="Cinematic Drone Tour 🎥",sa.classList.add("hidden"),oa.classList.add("hidden"),ei.textContent="Stop Tour (Esc)",kn.classList.remove("hidden"),t&&ai("Enjoy the tour — press Esc, Stop Tour, or drag to exit",3800)):(ee.orbit.enabled=!0,ee.orbit.update(),sa.classList.remove("hidden"),oa.classList.remove("hidden"),ei.textContent="Exit (Esc)",kn.classList.add("hidden"),t&&ai("Drone tour stopped — explore freely",2400)))}document.getElementById("hubMakeWish").addEventListener("click",()=>{De.classList.add("hidden"),Pd()});document.getElementById("hubSitBench").addEventListener("click",()=>{De.classList.add("hidden"),Ae("bench")});document.getElementById("hubLoveSwing").addEventListener("click",()=>{De.classList.add("hidden"),Ae("swing")});document.getElementById("hubVisitClock").addEventListener("click",()=>{De.classList.add("hidden"),on&&Nn(!1,!1),ee.getMode()==="walk"&&Ci("orbit"),me&&Ae(null),Oi.forEach(i=>i.classList.toggle("active",i.dataset.view==="clockTower")),ee.goToViewpoint("clockTower")});Rd.addEventListener("click",()=>{De.classList.add("hidden"),Nn(!on)});const Id=document.getElementById("hubToggleMusic");function x_(){Id.textContent=cn.isMusicEnabled()?'🎵 Pause "Until I Found You"':'🎵 Play "Until I Found You"'}Id.addEventListener("click",()=>{const i=cn.setMusicEnabled(!cn.isMusicEnabled());cn.isEnabled()&&(Gi.classList.add("active"),Ai(Gi,!0),va.textContent="🔊"),x_(),ai(i?'Playing "Until I Found You" ♪':'"Until I Found You" paused — ocean breeze stays on',2600)});document.getElementById("hubRideCruise").addEventListener("click",()=>{De.classList.add("hidden"),Ae("cruise")});document.getElementById("hubRideFerris").addEventListener("click",()=>{De.classList.add("hidden"),Ae("ferris")});document.getElementById("hubSailBoat").addEventListener("click",()=>{De.classList.add("hidden"),Ae("boat")});document.getElementById("hubToastDinner").addEventListener("click",()=>{De.classList.add("hidden"),Ae("dinner")});document.getElementById("hubCampfireBench").addEventListener("click",()=>{De.classList.add("hidden"),Ae("campfireBench0")});document.getElementById("hubOverlookBench").addEventListener("click",()=>{De.classList.add("hidden"),Ae("overlookBench")});document.getElementById("hubTulipGarden").addEventListener("click",()=>{De.classList.add("hidden"),Ae("tulipBench")});document.getElementById("hubRelaxVilla").addEventListener("click",()=>{De.classList.add("hidden"),on&&Nn(!1,!1),me&&Ae(null),Qt.setPose("stand"),Qt.root.scale.setScalar(1),Qt.root.position.set(q.villa.x-2.2,1.38,q.villa.z+1.8),Qt.root.rotation.y=-.35,ee.goToViewpoint("villa")});document.getElementById("hubBoostFire").addEventListener("click",()=>{Fe.toggleFireBoost(),De.classList.add("hidden")});document.getElementById("hubCelebrate").addEventListener("click",()=>{De.classList.add("hidden"),Fl()});document.getElementById("hubEditHeartPhotos").addEventListener("click",()=>{De.classList.add("hidden"),gs(0,"heart")});document.getElementById("hubEditPhotos").addEventListener("click",()=>{De.classList.add("hidden"),gs(0,"beach")});for(let i=0;i<5;i++)document.getElementById(`hubNote${i}`).addEventListener("click",()=>{De.classList.add("hidden"),Ad(i)});document.getElementById("hubEditLetter").addEventListener("click",()=>{De.classList.add("hidden"),hs.classList.remove("hidden")});const ds=document.getElementById("photoModal"),__=document.getElementById("photoClose"),Ld=[...document.querySelectorAll("#photoCollectionSwitch .chip")],oc=document.getElementById("photoTabs"),M_=document.getElementById("photoModalSub"),mu=document.getElementById("photoPreview"),w_=document.getElementById("photoCaptionDisplay"),y_=document.getElementById("photoPrevBtn"),S_=document.getElementById("photoNextBtn");let li="heart",xs=0;function Dd(){return li==="heart"?ma:pa}function b_(){const i=Dd().getSlots();oc.classList.toggle("beach-tabs",li!=="heart"),oc.innerHTML="",i.forEach((t,e)=>{const n=document.createElement("button");n.type="button",n.className="chip"+(e===xs?" active":""),n.textContent=li==="heart"?`#${e+1}`:`Frame ${e+1}`,n.addEventListener("click",()=>_s(e,li)),oc.appendChild(n)})}function _s(i=0,t=li){li=t;const e=Dd().getSlots();xs=(i%e.length+e.length)%e.length,Ld.forEach(s=>s.classList.toggle("active",s.dataset.collection===t)),M_.textContent=t==="heart"?"12 framed memories forming our Clocktower Heart Wreath ♡":"4 solo memories hanging on our Beach Polaroid Station ♡",b_();const n=e[xs];n&&(mu.src=n.dataUrl,mu.alt=n.title,w_.textContent=n.title)}gs=(i=0,t="heart")=>{_s(i,t),ds.classList.remove("hidden")};Ld.forEach(i=>{i.addEventListener("click",()=>_s(0,i.dataset.collection))});y_.addEventListener("click",()=>_s(xs-1,li));S_.addEventListener("click",()=>_s(xs+1,li));__.addEventListener("click",()=>ds.classList.add("hidden"));ds.addEventListener("click",i=>{i.target===ds&&ds.classList.add("hidden")});const ra=new x1,no=new ct,Ud=[...ma.clickableMeshes,...pa.clickableMeshes,...ga.clickableMeshes,...Fe.hitMeshes,Xe.hitMesh,vs.hitMesh,nr.hitMesh,nn.hitMesh,er.hitMesh,Ll.hitMesh,ho.hitMesh];let zl=0,Nl=0,Jo=!1;ri.addEventListener("pointermove",i=>{var n;if(on&&Jo&&Math.hypot(i.clientX-zl,i.clientY-Nl)>10){Jo=!1,Nn(!1);return}const t=ri.getBoundingClientRect();no.x=(i.clientX-t.left)/t.width*2-1,no.y=-((i.clientY-t.top)/t.height)*2+1,ra.setFromCamera(no,Oe);const e=ra.intersectObjects(Ud,!1);if(e.length>0&&!me){const s=e[0].object;let o="";if(s.userData.heartPhotoIndex!==void 0?o=`Click to view Heart Photo #${s.userData.heartPhotoIndex+1} 💝`:s.userData.photoIndex!==void 0?o=`Click to view Polaroid #${s.userData.photoIndex+1} 📷`:s.userData.noteIndex!==void 0?o="Click to open Message in a Bottle 🍾":(n=s.userData.interact)!=null&&n.label&&(o=s.userData.interact.label),o){zo.textContent=o,zo.style.left=`${i.clientX}px`,zo.style.top=`${i.clientY}px`,zo.classList.remove("hidden"),ri.style.cursor="pointer";return}}zo.classList.add("hidden"),ri.style.cursor="grab"});ri.addEventListener("pointerdown",i=>{zl=i.clientX,Nl=i.clientY,Jo=!0});ri.addEventListener("wheel",()=>{on&&Nn(!1)},{passive:!0});window.addEventListener("pointerup",()=>{Jo=!1});ri.addEventListener("pointerup",i=>{if(Jo=!1,Math.hypot(i.clientX-zl,i.clientY-Nl)>6)return;const t=ri.getBoundingClientRect();no.x=(i.clientX-t.left)/t.width*2-1,no.y=-((i.clientY-t.top)/t.height)*2+1,ra.setFromCamera(no,Oe);const e=ra.intersectObjects(Ud,!1);if(e.length>0){const n=e[0].object;if(n.userData.heartPhotoIndex!==void 0)gs(n.userData.heartPhotoIndex,"heart");else if(n.userData.photoIndex!==void 0)gs(n.userData.photoIndex,"beach");else if(n.userData.noteIndex!==void 0)Ad(n.userData.noteIndex);else if(n.userData.interact){const s=n.userData.interact.type;s==="cruise"?Ae("cruise"):s==="swing"?Ae("swing"):s==="bench"?Ae("bench"):s==="ferris"?Ae("ferris"):s==="boat"?Ae("boat"):s==="villa"?(me&&Ae(null),Qt.setPose("stand"),Qt.root.scale.setScalar(1),Qt.root.position.set(q.villa.x-2.2,1.38,q.villa.z+1.8),ee.goToViewpoint("villa")):s==="dinner"?Ae("dinner"):s==="overlookBench"?Ae("overlookBench"):s==="tulipBench"?Ae("tulipBench"):s==="campfireBench0"||s==="campfireBench1"?Ae(s):s==="campfire"&&Fe.toggleFireBoost()}}});function E_(){return window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window}function Ai(i,t){i&&i.setAttribute("aria-pressed",String(!!t))}function Ci(i,t=null){const e=i||(ee.getMode()==="orbit"?"walk":"orbit");e==="walk"&&on&&Nn(!1,!1),ee.setMode(e,t);const n=e==="walk";r_.textContent=n?"Overview":"Walk",nl.classList.toggle("active",n),Ai(nl,n),a_.classList.toggle("hidden",!n),uo.classList.toggle("hidden",!(n&&E_()))}nl.addEventListener("click",()=>Ci());as.addEventListener("click",()=>{const i=!Yi.isEnabled();Yi.setEnabled(i),as.classList.toggle("active",i),Ai(as,i)});const T_=new Date("2027-01-01T00:00:00").getTime();let rc=!1,gu=!1;function Fl(){if(rc)return;rc=!0,on&&Nn(!1,!1),ee.getMode()==="walk"&&Ci("orbit"),ee.goToViewpoint("hero"),Oi.forEach(e=>e.classList.toggle("active",e.dataset.view==="hero"));let i=5;fu.textContent=String(i),du.classList.remove("hidden");const t=setInterval(()=>{i-=1,i>0?fu.textContent=String(i):(clearInterval(t),du.classList.add("hidden"),ci.setMood("night"),cs.classList.remove("active"),$o.forEach(e=>e.classList.toggle("active",e.dataset.mood==="night")),qi.setEnabled(!0),ls.classList.add("active"),Yi.setEnabled(!0),as.classList.add("active"),ni("celebrate"),cn.setMomentBoost(.14),setTimeout(()=>{hs.classList.remove("hidden"),rc=!1},1400))},950)}c_.addEventListener("click",Fl);function zd(){const i=T_-Date.now();if(i<=0){uu.textContent="Happy New Year 2027! 🥂",!gu&&i>-5e3&&(gu=!0,Fl());return}const t=Math.floor(i/36e5),e=Math.floor(i%36e5/6e4),n=Math.floor(i%6e4/1e3),s=o=>String(o).padStart(2,"0");uu.textContent=`${s(t)}:${s(e)}:${s(n)} to 2027`}zd();setInterval(zd,1e3);cs.addEventListener("click",()=>{const i=!ci.isTimeLapse();ci.setTimeLapse(i),cs.classList.toggle("active",i),Ai(cs,i)});ls.addEventListener("click",()=>{const i=!qi.isEnabled();qi.setEnabled(i),ls.classList.toggle("active",i),Ai(ls,i)});Gi.addEventListener("click",()=>{const i=!cn.isEnabled(),t=cn.setEnabled(i);Gi.classList.toggle("active",t),Ai(Gi,t),va.textContent=t?"🔊":"🔇"});$o.forEach(i=>{i.addEventListener("click",()=>{$o.forEach(t=>t.classList.remove("active")),i.classList.add("active"),cs.classList.remove("active"),ci.setMood(i.dataset.mood)})});const vu=document.querySelector('#viewGroup .chip[data-view="hero"]');vu&&vu.classList.add("active");Oi.forEach(i=>{i.addEventListener("click",()=>{if(on&&Nn(!1,!1),ee.getMode()==="walk"&&Ci("orbit"),i.dataset.view==="cruise"){Ae("cruise");return}me&&Ae(null),Oi.forEach(t=>t.classList.remove("active")),i.classList.add("active"),ee.goToViewpoint(i.dataset.view)})});window.addEventListener("keydown",i=>{const t=i.key.toLowerCase();if(!ds.classList.contains("hidden")){if(t==="arrowleft"){_s(xs-1,li);return}if(t==="arrowright"){_s(xs+1,li);return}}if(t==="escape"){ds.classList.add("hidden"),eo.classList.add("hidden"),hs.classList.add("hidden"),De.classList.add("hidden"),on&&Nn(!1),me&&Ae(null);return}if(t==="enter"&&us&&ee.getMode()==="walk"&&!me){Ae(us);return}if(t==="e")Ci();else if(t==="h")De.classList.toggle("hidden");else if(t==="p")Nn(!on);else if(t==="g")Pd();else if(t==="v")document.body.classList.toggle("ui-hidden")&&ai("Clean photo mode — press V to show UI",2400);else if(t==="l"){const e=!Yi.isEnabled();Yi.setEnabled(e),as.classList.toggle("active",e)}else if(t==="t"){const e=!ci.isTimeLapse();ci.setTimeLapse(e),cs.classList.toggle("active",e)}else if(t==="f"){const e=!qi.isEnabled();qi.setEnabled(e),ls.classList.toggle("active",e)}else if(t==="m"){const e=cn.setEnabled(!cn.isEnabled());Gi.classList.toggle("active",e),va.textContent=e?"🔊":"🔇"}});let Ol=null;const No=32;uo.addEventListener("touchstart",i=>{i.preventDefault(),i.changedTouches.length&&(Ol=i.changedTouches[0].identifier)},{passive:!1});uo.addEventListener("touchmove",i=>{i.preventDefault();const t=uo.getBoundingClientRect(),e=t.left+t.width/2,n=t.top+t.height/2;for(const s of i.changedTouches)if(s.identifier===Ol){let o=s.clientX-e,r=s.clientY-n;const a=Math.hypot(o,r);a>No&&(o=o/a*No,r=r/a*No),Ed.style.transform=`translate(calc(-50% + ${o}px), calc(-50% + ${r}px))`,ee.setJoystick(o/No,r/No)}},{passive:!1});const Nd=()=>{Ol=null,Ed.style.transform="translate(-50%, -50%)",ee.setJoystick(0,0)};uo.addEventListener("touchend",Nd);uo.addEventListener("touchcancel",Nd);window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;Oe.aspect=i/t,Oe.updateProjectionMatrix(),di.setSize(i,t),ir.setSize(i,t),Dl.setSize(i,t)});const xu=new fd;let _u=!0;function Fd(){requestAnimationFrame(Fd);const i=Math.min(xu.getDelta(),.05),t=xu.elapsedTime;Pl.uniforms.uTime.value=t,Rl.uniforms.uTime.value=t,fa.uniforms.uTime.value=t;const e=ci.update(i,t);if(Il.update(t,e),Fe.update(t,e),Md.update(t,Oe,e),pa.update(t,e),ma.update(t,e),wd.update(t),nn.update(t,e),ho.update(t,e),Yi.update(i,t),ga.update(t,e),Ll.update(t,e),er.update(t,e),Qx.update(e),t_.update(t,e),Xe.update(i,t,e),vs.update(t,e),nr.update(t,e),Sd.update(i,t),bd.update(t,e),Jx.update(i,e),yd.update(t),qi.update(i),on)ko=(ko+i*.022)%1,Oe.position.lerp(g_.getPointAt(ko),.08),ee.orbit.target.lerp(v_.getPointAt(ko),.08),Oe.lookAt(ee.orbit.target);else if(me==="swing")Qt.setSplitWorld(!0,Xe.getHerSeatWorld(),Xe.getFacingYaw(),Xe.getHimPushWorld(),Xe.getFacingYaw(),Xe.getSwingAngle(),Xe.getSwingVel(),Xe.getHerSeatQuat());else if(me&&me!=="bench"&&me!=="dinner"&&me!=="overlookBench"&&me!=="tulipBench"&&me!=="campfireBench0"&&me!=="campfireBench1"){const r=m_();if(r){if(me==="cruise"?(Qt.root.position.copy(r),Qt.root.rotation.y=nn.getHeading()+Math.PI/2):me==="boat"?(Qt.root.position.set(r.x,r.y+.08,r.z),Qt.root.rotation.y=Fe.getBoatHeading()):me==="ferris"&&(Qt.root.position.set(r.x,r.y-.62,r.z-.08),Qt.root.rotation.y=-.38),xn){const a=r.x-xn.x,c=r.y-xn.y,l=r.z-xn.z;Oe.position.x+=a,Oe.position.y+=c,Oe.position.z+=l,ee.orbit.target.x+=a,ee.orbit.target.y+=c,ee.orbit.target.z+=l}xn=r.clone()}}on||ee.update(i);const n=ee.getWalkStatus(),s=me==="cruise"?1.35:me==="boat"?.55:me==="ferris"?.35:me==="swing"?.45:me==="bench"?.22:0;if(Qt.update(t,n.moving,n.speedFactor,s,i),ee.getMode()==="walk"&&!me&&!on){const r=Qt.root.position.x,a=Qt.root.position.z,c=[{key:"bench",dist:Math.hypot(r-q.sunsetBench.x,a-q.sunsetBench.z),max:6,icon:"🌅",text:"Sit & Enjoy the Sunset Together"},{key:"swing",dist:Math.hypot(r-q.loveSwing.x,a-q.loveSwing.z),max:6,icon:"🌸",text:"Swing Together in the Breeze"},{key:"dinner",dist:Math.hypot(r-q.dinner.x,a-q.dinner.z),max:4.8,icon:"🥂",text:"Sit for Candlelit Dinner Together"},{key:"overlookBench",dist:Math.hypot(r-q.overlook.x,a-q.overlook.z),max:4.6,icon:"🏔",text:"Sit at the Cliffside Overlook Bench"},{key:"tulipBench",dist:Math.hypot(r-q.starlightPlain.x,a-(q.starlightPlain.z-1.6)),max:5.5,icon:"🌷",text:"Sit in the Tulip Garden Together"},...Fe.getCampfireBenchesWorld().map((l,h)=>({key:h===0?"campfireBench0":"campfireBench1",dist:Math.hypot(r-l.pos.x,a-l.pos.z),max:3.4,icon:"🔥",text:"Sit by the Campfire Together"}))].filter(l=>l.dist<l.max).sort((l,h)=>l.dist-h.dist);c.length>0?(us=c[0].key,s_.textContent=c[0].icon,o_.textContent=c[0].text,Xo.classList.remove("hidden")):(us=null,Xo.classList.add("hidden"))}else us=null,Xo.classList.add("hidden");if(ci.isTimeLapse()){const r=ci.getMood();$o.forEach(a=>a.classList.toggle("active",a.dataset.mood===r))}const o=Oe.position.distanceTo(q.campfire);cn.update(o,e),ir.render(),_u&&(_u=!1,setTimeout(()=>{$x.classList.add("done"),Qc.classList.remove("hidden")},260))}Fd();
