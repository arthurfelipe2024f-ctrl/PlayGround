(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const sr="187",Jc=0,Vr=1,Qc=2,ta=1,jl=2,cs=3,dn=0,Xe=1,Me=2,hn=0,Fn=1,ui=2,Wr=3,Xr=4,jc=5,Un=100,th=101,eh=102,ih=103,nh=104,sh=200,ah=201,oh=202,rh=203,tc=204,ec=205,lh=206,ch=207,hh=208,dh=209,uh=210,fh=211,ph=212,mh=213,gh=214,uo=0,fo=1,po=2,ds=3,mo=4,go=5,xo=6,_o=7,ic=0,xh=1,_h=2,Fi=0,ar=1,or=2,rr=3,Sa=4,lr=5,cr=6,hr=7,nc=300,zn=301,us=302,La=303,Ia=304,la=1e3,Ti=1001,vo=1002,ze=1003,vh=1004,bs=1005,Qe=1006,Da=1007,Ki=1008,ai=1009,sc=1010,ac=1011,fs=1012,dr=1013,Ri=1014,vi=1015,je=1016,ur=1017,fr=1018,kn=1020,oc=35902,rc=35899,lc=1021,cc=1022,Ai=1023,ji=1026,Ji=1027,pr=1028,mr=1029,un=1030,gr=1031,xr=1033,ea=33776,ia=33777,na=33778,sa=33779,Mo=35840,yo=35841,So=35842,wo=35843,bo=36196,Eo=37492,To=37496,Ao=37488,Ro=37489,ca=37490,Co=37491,Po=37808,Lo=37809,Io=37810,Do=37811,No=37812,Uo=37813,Oo=37814,Fo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,ha=36285,Zo=36286,Mh=3200,Ko=0,yh=1,Zi="",ni="srgb",da="srgb-linear",ua="linear",re="srgb",Na=7680,Sh=519,wh=512,bh=513,Eh=514,hc=515,Th=516,Ah=517,dc=518,uc=519,fc=35044,Jo=35048,qr="300 es",Mi=2e3,ps=2001;function Rh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function fa(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ch(){const a=fa("canvas");return a.style.display="block",a}const Yr={};function pa(...a){const t="THREE."+a.shift();console.log(t,...a)}function pc(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Ft(...a){a=pc(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function se(...a){a=pc(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function aa(...a){const t=a.join(" ");t in Yr||(Yr[t]=!0,Ft(...a))}function Ph(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Lh={[uo]:uo,[po]:xo,[mo]:mo,[ds]:go,[fo]:fo,[xo]:po,[_o]:_o,[go]:ds};class fn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ua=Math.PI/180,ma=180/Math.PI;function pn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[a&255]+Ve[a>>8&255]+Ve[a>>16&255]+Ve[a>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function te(a,t,e){return Math.max(t,Math.min(e,a))}function Ih(a,t){return(a%t+t)%t}function Oa(a,t,e){return(1-e)*a+e*t}function Dh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function wa(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(a,t){if(t.constructor===Float32Array)return a;const e=wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function gc(a,t){if(t.constructor===Float32Array)return a;const e=wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}const Rr=class Rr{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rr.prototype.isVector2=!0;let Pt=Rr;class qn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(u!==v||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-r;if(m<.9995){const _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,r=Math.sin(r*_)/w,l=l*p+d*r,c=c*p+f*r,h=h*p+g*r,u=u*p+v*r}else{l=l*p+d*r,c=c*p+f*r,h=h*p+g*r,u=u*p+v*r;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=r*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-r*f,t[e+2]=c*g+h*f+r*d-l*u,t[e+3]=h*g-r*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),u=r(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>u){const f=2*Math.sqrt(1+i-r-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>u){const f=2*Math.sqrt(1+r-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,r=this.dot(t);r<0&&(i=-i,n=-n,s=-s,o=-o,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cr=class Cr{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($r.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($r.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-r*h,this.y=i+l*h+r*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cr.prototype.isVector3=!0;let R=Cr;const Fa=new R,$r=new qn,Pr=class Pr{constructor(t,e,i,n,s,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],_=n[1],w=n[4],M=n[7],T=n[2],E=n[5],x=n[8];return s[0]=o*v+r*_+l*T,s[3]=o*m+r*w+l*E,s[6]=o*p+r*M+l*x,s[1]=c*v+h*_+u*T,s[4]=c*m+h*w+u*E,s[7]=c*p+h*M+u*x,s[2]=d*v+f*_+g*T,s[5]=d*m+f*w+g*E,s[8]=d*p+f*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*o-r*c,d=r*l-h*s,f=c*s-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(r*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-r*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pr.prototype.isMatrix3=!0;let zt=Pr;const Ba=new zt,Zr=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kr=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){const a={enabled:!0,workingColorSpace:da,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?ua:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[da]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),a}const jt=Nh();function Bi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Bn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let xn;class Uh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xn===void 0&&(xn=fa("canvas")),xn.width=t.width,xn.height=t.height;const n=xn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=xn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Bi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Oh=0;class _r{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(za(n[o].image)):s.push(za(n[o]))}else s=za(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function za(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Uh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}let Fh=0;const ka=new R;class qe extends fn{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=Ti,n=Ti,s=Qe,o=Ki,r=Ai,l=ai,c=qe.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=pn(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case la:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case la:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=nc;qe.DEFAULT_ANISOTROPY=1;const Lr=class Lr{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(f+1)/2,T=(p+1)/2,E=(h+d)/4,x=(u+v)/4,b=(g+m)/4;return w>M&&w>T?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=E/i,s=x/i):M>T?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=E/n,s=b/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=x/s,n=b/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lr.prototype.isVector4=!0;let ve=Lr;class Bh extends fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new qe({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Bh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xc extends qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zh extends qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ya=class ya{constructor(t,e,i,n,s,o,r,l,c,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,u,d,f,g,v,m)}set(t,e,i,n,s,o,r,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/_n.setFromMatrixColumn(t,0).length(),s=1/_n.setFromMatrixColumn(t,1).length(),o=1/_n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=r*h,v=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-r*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=f*r-g,e[6]=v+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*r,e[4]=-o*u,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*h,e[9]=v-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=r*h,v=r*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=r*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Gh)}lookAt(t,e,i){const n=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Gi.crossVectors(i,ei),Gi.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Gi.crossVectors(i,ei)),Gi.normalize(),Es.crossVectors(ei,Gi),n[0]=Gi.x,n[4]=Es.x,n[8]=ei.x,n[1]=Gi.y,n[5]=Es.y,n[9]=ei.y,n[2]=Gi.z,n[6]=Es.z,n[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],w=i[7],M=i[11],T=i[15],E=n[0],x=n[4],b=n[8],D=n[12],C=n[1],N=n[5],F=n[9],W=n[13],L=n[2],H=n[6],Z=n[10],G=n[14],st=n[3],Y=n[7],et=n[11],it=n[15];return s[0]=o*E+r*C+l*L+c*st,s[4]=o*x+r*N+l*H+c*Y,s[8]=o*b+r*F+l*Z+c*et,s[12]=o*D+r*W+l*G+c*it,s[1]=h*E+u*C+d*L+f*st,s[5]=h*x+u*N+d*H+f*Y,s[9]=h*b+u*F+d*Z+f*et,s[13]=h*D+u*W+d*G+f*it,s[2]=g*E+v*C+m*L+p*st,s[6]=g*x+v*N+m*H+p*Y,s[10]=g*b+v*F+m*Z+p*et,s[14]=g*D+v*W+m*G+p*it,s[3]=_*E+w*C+M*L+T*st,s[7]=_*x+w*N+M*H+T*Y,s[11]=_*b+w*F+M*Z+T*et,s[15]=_*D+w*W+M*G+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15],_=l*f-c*d,w=r*f-c*u,M=r*d-l*u,T=o*f-c*h,E=o*d-l*h,x=o*u-r*h;return e*(v*_-m*w+p*M)-i*(g*_-m*T+p*E)+n*(g*w-v*T+p*x)-s*(g*M-v*E+m*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],r=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-r*c)-i*(s*h-r*l)+n*(s*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=e*r-i*o,w=e*l-n*o,M=e*c-s*o,T=i*l-n*r,E=i*c-s*r,x=n*c-s*l,b=h*v-u*g,D=h*m-d*g,C=h*p-f*g,N=u*m-d*v,F=u*p-f*v,W=d*p-f*m,L=_*W-w*F+M*N+T*C-E*D+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return t[0]=(r*W-l*F+c*N)*H,t[1]=(n*F-i*W-s*N)*H,t[2]=(v*x-m*E+p*T)*H,t[3]=(d*E-u*x-f*T)*H,t[4]=(l*C-o*W-c*D)*H,t[5]=(e*W-n*C+s*D)*H,t[6]=(m*M-g*x-p*w)*H,t[7]=(h*x-d*M+f*w)*H,t[8]=(o*F-r*C+c*b)*H,t[9]=(i*C-e*F-s*b)*H,t[10]=(g*E-v*M+p*_)*H,t[11]=(u*M-h*E-f*_)*H,t[12]=(r*D-o*N-l*b)*H,t[13]=(e*N-i*D+n*b)*H,t[14]=(v*w-g*T-m*_)*H,t[15]=(h*T-u*w+d*_)*H,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,u=r+r,d=s*c,f=s*h,g=s*u,v=o*h,m=o*u,p=r*u,_=l*c,w=l*h,M=l*u,T=i.x,E=i.y,x=i.z;return n[0]=(1-(v+p))*T,n[1]=(f+M)*T,n[2]=(g-w)*T,n[3]=0,n[4]=(f-M)*E,n[5]=(1-(d+p))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(g+w)*x,n[9]=(m-_)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=_n.set(n[0],n[1],n[2]).length();const r=_n.set(n[4],n[5],n[6]).length(),l=_n.set(n[8],n[9],n[10]).length();s<0&&(o=-o),mi.copy(this);const c=1/o,h=1/r,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),i.x=o,i.y=r,i.z=l,this}makePerspective(t,e,i,n,s,o,r=Mi,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(r===Mi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(r===ps)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=Mi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(r===Mi)g=-2/(o-s),v=-(o+s)/(o-s);else if(r===ps)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ya.prototype.isMatrix4=!0;let ie=ya;const _n=new R,mi=new ie,kh=new R(0,0,0),Gh=new R(1,1,1),Gi=new R,Es=new R,ei=new R,Jr=new ie,Qr=new qn;class tn{constructor(t=0,e=0,i=0,n=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jr,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qr.setFromEuler(this),this.setFromQuaternion(Qr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class _c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hh=0;const jr=new R,vn=new qn,Pi=new ie,Ts=new R,Jn=new R,Vh=new R,Wh=new qn,tl=new R(1,0,0),el=new R(0,1,0),il=new R(0,0,1),nl={type:"added"},Xh={type:"removed"},Mn={type:"childadded",child:null},Ga={type:"childremoved",child:null};class fe extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new R,e=new tn,i=new qn,n=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ie},normalMatrix:{value:new zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.multiply(vn),this}rotateOnWorldAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.premultiply(vn),this}rotateX(t){return this.rotateOnAxis(tl,t)}rotateY(t){return this.rotateOnAxis(el,t)}rotateZ(t){return this.rotateOnAxis(il,t)}translateOnAxis(t,e){return jr.copy(t).applyQuaternion(this.quaternion),this.position.add(jr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tl,t)}translateY(t){return this.translateOnAxis(el,t)}translateZ(t){return this.translateOnAxis(il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ts.copy(t):Ts.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Jn,Ts,this.up):Pi.lookAt(Ts,Jn,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),vn.setFromRotationMatrix(Pi),this.quaternion.premultiply(vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}fe.DEFAULT_UP=new R(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ee extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qh={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},As={h:0,s:0,l:0};function Va(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=Ih(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Va(o,s,t+1/3),this.g=Va(o,s,t),this.b=Va(o,s,t-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(t,e=ni){function i(s){s!==void 0&&parseFloat(s)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){const i=vc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return jt.workingToColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(We.copy(this),e);const i=We.r,n=We.g,s=We.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ni){jt.workingToColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(As);const i=Oa(Hi.h,As.h,e),n=Oa(Hi.s,As.s,e),s=Oa(Hi.l,As.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new vt;vt.NAMES=vc;class vr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new vr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yh extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gi=new R,Li=new R,Wa=new R,Ii=new R,yn=new R,Sn=new R,sl=new R,Xa=new R,qa=new R,Ya=new R,$a=new ve,Za=new ve,Ka=new ve;class di{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),gi.subVectors(t,e),n.cross(gi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){gi.subVectors(n,e),Li.subVectors(i,e),Wa.subVectors(t,e);const o=gi.dot(gi),r=gi.dot(Li),l=gi.dot(Wa),c=Li.dot(Li),h=Li.dot(Wa),u=o*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-r*h)*d,g=(o*h-r*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(r,Ii.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return $a.setScalar(0),Za.setScalar(0),Ka.setScalar(0),$a.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,i),Ka.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector($a,s.x),o.addScaledVector(Za,s.y),o.addScaledVector(Ka,s.z),o}static isFrontFacing(t,e,i,n){return gi.subVectors(i,e),Li.subVectors(t,e),gi.cross(Li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),gi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return di.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;yn.subVectors(n,i),Sn.subVectors(s,i),Xa.subVectors(t,i);const l=yn.dot(Xa),c=Sn.dot(Xa);if(l<=0&&c<=0)return e.copy(i);qa.subVectors(t,n);const h=yn.dot(qa),u=Sn.dot(qa);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(yn,o);Ya.subVectors(t,s);const f=yn.dot(Ya),g=Sn.dot(Ya);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(Sn,r);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sl.subVectors(s,n),r=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(sl,r);const p=1/(m+v+d);return o=v*p,r=d*p,e.copy(i).addScaledVector(yn,o).addScaledVector(Sn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class mn{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rs.copy(i.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qn),Cs.subVectors(this.max,Qn),wn.subVectors(t.a,Qn),bn.subVectors(t.b,Qn),En.subVectors(t.c,Qn),Vi.subVectors(bn,wn),Wi.subVectors(En,bn),on.subVectors(wn,En);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-on.z,on.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,on.z,0,-on.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-on.y,on.x,0];return!Ja(e,wn,bn,En,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,wn,bn,En,Cs))?!1:(Ps.crossVectors(Vi,Wi),e=[Ps.x,Ps.y,Ps.z],Ja(e,wn,bn,En,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Di=[new R,new R,new R,new R,new R,new R,new R,new R],xi=new R,Rs=new mn,wn=new R,bn=new R,En=new R,Vi=new R,Wi=new R,on=new R,Qn=new R,Cs=new R,Ps=new R,rn=new R;function Ja(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){rn.fromArray(a,s);const r=n.x*Math.abs(rn.x)+n.y*Math.abs(rn.y)+n.z*Math.abs(rn.z),l=t.dot(rn),c=e.dot(rn),h=i.dot(rn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Te=new R,Ls=new Pt;let $h=0;class fi extends fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?wa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.array)}}class Mc extends fi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class yc extends fi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends fi{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Zh=new mn,jn=new R,Qa=new R;class Yn{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jn.subVectors(t,this.center);const e=jn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(jn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jn.copy(t.center).add(Qa)),this.expandByPoint(jn.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Kh=0;const hi=new ie,ja=new fe,Tn=new R,ii=new mn,ts=new mn,Oe=new R;class Re extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?yc:Mc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(ii.min,ts.min),ii.expandByPoint(Oe),Oe.addVectors(ii.max,ts.max),ii.expandByPoint(Oe)):(ii.expandByPoint(ts.min),ii.expandByPoint(ts.max))}ii.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Oe));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Oe.fromBufferAttribute(r,c),l&&(Tn.fromBufferAttribute(t,c),Oe.add(Tn)),n=Math.max(n,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)r[D]=new R,l[D]=new R;const h=new R,u=new R,d=new R,f=new Pt,g=new Pt,v=new Pt,m=new R,p=new R;function _(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,N),f.fromBufferAttribute(s,D),g.fromBufferAttribute(s,C),v.fromBufferAttribute(s,N),u.sub(h),d.sub(h),g.sub(f),v.sub(f);const F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(F),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),r[D].add(m),r[C].add(m),r[N].add(m),l[D].add(p),l[C].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,C=w.length;D<C;++D){const N=w[D],F=N.start,W=N.count;for(let L=F,H=F+W;L<H;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new R,T=new R,E=new R,x=new R;function b(D){E.fromBufferAttribute(n,D),x.copy(E);const C=r[D];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(x,C);const F=T.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,C=i.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new R,s=new R,o=new R,r=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new fi(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=al(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=al(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function al(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=pn()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}const $e=new R;class ga{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?wa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.data.array)}}const to=new R,Qh=new R,jh=new zt;class $i{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=to.subVectors(i,e).cross(Qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(to),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||jh.getNormalMatrix(t),n=this.coplanarPoint(to).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let td=0;class gn extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=Fn,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Gn extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let An;const es=new R,Rn=new R,Cn=new R,Pn=new Pt,is=new Pt,Sc=new ie,Is=new R,ns=new R,Ds=new R,ol=new Pt,eo=new Pt,rl=new Pt;class ms extends fe{constructor(t=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",An===void 0){An=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jh(e,5);An.setIndex([0,1,2,0,2,3]),An.setAttribute("position",new ga(i,3,0,!1)),An.setAttribute("uv",new ga(i,2,3,!1))}this.geometry=An,this.material=t,this.center=new Pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),Sc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Cn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Ns(Is.set(-.5,-.5,0),Cn,o,Rn,n,s),Ns(ns.set(.5,-.5,0),Cn,o,Rn,n,s),Ns(Ds.set(.5,.5,0),Cn,o,Rn,n,s),ol.set(0,0),eo.set(1,0),rl.set(1,1);let r=t.ray.intersectTriangle(Is,ns,Ds,!1,es);if(r===null&&(Ns(ns.set(-.5,.5,0),Cn,o,Rn,n,s),eo.set(0,1),r=t.ray.intersectTriangle(Is,Ds,ns,!1,es),r===null))return;const l=t.ray.origin.distanceTo(es);l<t.near||l>t.far||e.push({distance:l,point:es.clone(),uv:di.getInterpolation(es,Is,ns,Ds,ol,eo,rl,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Ns(a,t,e,i,n,s){Pn.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(is.x=s*Pn.x-n*Pn.y,is.y=n*Pn.x+s*Pn.y):is.copy(Pn),a.copy(t),a.x+=is.x,a.y+=is.y,a.applyMatrix4(Sc)}const Ni=new R,io=new R,Us=new R,Os=new R;class wc{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){io.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(io);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Us),r=Os.dot(this.direction),l=-Os.dot(Us),c=Os.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-r,d=o*r-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(io).addScaledVector(Us,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);const i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,s){const o=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,p=i.x-o.x,_=i.y-o.y,w=i.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let x,b,D,C,N,F,W,L,H,Z,G,st;if(M>=T&&M>=E?(D=l,F=u,H=g,st=p,l>=0?(x=c,b=h,C=d,N=f,W=v,L=m,Z=_,G=w):(x=h,b=c,C=f,N=d,W=m,L=v,Z=w,G=_)):T>=E?(D=c,F=d,H=v,st=_,c>=0?(x=h,b=l,C=f,N=u,W=m,L=g,Z=w,G=p):(x=l,b=h,C=u,N=f,W=g,L=m,Z=p,G=w)):(D=h,F=f,H=m,st=w,h>=0?(x=l,b=c,C=u,N=d,W=g,L=v,Z=p,G=_):(x=c,b=l,C=d,N=u,W=v,L=g,Z=_,G=p)),D===0)return null;const Y=x/D,et=b/D,it=1/D,Rt=C-Y*F,kt=N-et*F,J=W-Y*H,_t=L-et*H,bt=Z-Y*st,Nt=G-et*st,Mt=bt*_t-Nt*J,Ht=Rt*Nt-kt*bt,be=J*kt-_t*Rt;if(n){if(Mt<0||Ht<0||be<0)return null}else if((Mt<0||Ht<0||be<0)&&(Mt>0||Ht>0||be>0))return null;const Ot=Mt+Ht+be;if(Ot===0)return null;const le=it*(Mt*F+Ht*H+be*st);return(Ot>0?le<0:le>0)?null:this.at(le/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ll=new ie,ln=new wc,Fs=new Yn,cl=new R,Bs=new R,zs=new R,ks=new R,no=new R,Gs=new R,hl=new R,Hs=new R;class U extends fe{constructor(t=new Re,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){Gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&(no.fromBufferAttribute(u,t),o?Gs.addScaledVector(no,h):Gs.addScaledVector(no.sub(e),h))}e.add(Gs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(s),ln.copy(t.ray).recast(t.near),!(Fs.containsPoint(ln.origin)===!1&&(ln.intersectSphere(Fs,cl)===null||ln.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(ll.copy(s).invert(),ln.copy(t.ray).applyMatrix4(ll),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ln)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=w;M<T;M+=3){const E=r.getX(M),x=r.getX(M+1),b=r.getX(M+2);n=Vs(this,p,t,i,c,h,u,E,x,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),w=r.getX(m+1),M=r.getX(m+2);n=Vs(this,o,t,i,c,h,u,_,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=w;M<T;M+=3){const E=M,x=M+1,b=M+2;n=Vs(this,p,t,i,c,h,u,E,x,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,w=m+1,M=m+2;n=Vs(this,o,t,i,c,h,u,_,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function ed(a,t,e,i,n,s,o,r){let l;if(t.side===Xe?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===dn,r),l===null)return null;Hs.copy(r),Hs.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:a}}function Vs(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,Bs),a.getVertexPosition(l,zs),a.getVertexPosition(c,ks);const h=ed(a,t,e,i,Bs,zs,ks,hl);if(h){const u=new R;di.getBarycoord(hl,Bs,zs,ks,u),n&&(h.uv=di.getInterpolatedAttribute(n,r,l,c,u,new Pt)),s&&(h.uv1=di.getInterpolatedAttribute(s,r,l,c,u,new Pt)),o&&(h.normal=di.getInterpolatedAttribute(o,r,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new R,materialIndex:0};di.getNormal(Bs,zs,ks,d.normal),h.face=d,h.barycoord=u}return h}class bc extends qe{constructor(t=null,e=1,i=1,n,s,o,r,l,c=ze,h=ze,u,d){super(null,o,r,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dl extends fi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ln=new ie,ul=new ie,Ws=[],fl=new mn,id=new ie,ss=new U,as=new Yn;class gs extends U{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,id)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),fl.copy(t.boundingBox).applyMatrix4(Ln),this.boundingBox.union(fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),as.copy(t.boundingSphere).applyMatrix4(Ln),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(i),t.ray.intersectsSphere(as)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ln),ul.multiplyMatrices(i,Ln),ss.matrixWorld=ul,ss.raycast(t,Ws);for(let o=0,r=Ws.length;o<r;o++){const l=Ws[o];l.instanceId=s,l.object=this,e.push(l)}Ws.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(n*this.count),n,this.count,pr,vi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=r,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cn=new Yn,nd=new Pt(.5,.5),Xs=new R;class xs{constructor(t=new $i,e=new $i,i=new $i,n=new $i,s=new $i,o=new $i){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){const n=this.planes,s=t.elements,o=s[0],r=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],w=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-o,f-h,p-g,T-_).normalize(),n[1].setComponents(c+o,f+h,p+g,T+_).normalize(),n[2].setComponents(c+r,f+u,p+v,T+w).normalize(),n[3].setComponents(c-r,f-u,p-v,T-w).normalize(),i)n[4].setComponents(l,d,m,M).normalize(),n[5].setComponents(c-l,f-d,p-m,T-M).normalize();else if(n[4].setComponents(c-l,f-d,p-m,T-M).normalize(),e===Mi)n[5].setComponents(c+l,f+d,p+m,T+M).normalize();else if(e===ps)n[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(t){cn.center.set(0,0,0);const e=nd.distanceTo(t.center);return cn.radius=.7071067811865476+e,cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Xs.x=n.normal.x>0?t.max.x:t.min.x,Xs.y=n.normal.y>0?t.max.y:t.min.y,Xs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pl=new ie;class Mr{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];pl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new xs),i[n].setFromProjectionMatrix(pl,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new xs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Mr().copy(this)}}class ba extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xa=new R,_a=new R,ml=new ie,os=new wc,qs=new Yn,so=new R,gl=new R;class yr extends fe{constructor(t=new Re,e=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)xa.fromBufferAttribute(e,n-1),_a.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=xa.distanceTo(_a);t.setAttribute("lineDistance",new oe(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(n),qs.radius+=s,t.ray.intersectsSphere(qs)===!1)return;ml.copy(n).invert(),os.copy(t.ray).applyMatrix4(ml);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),_=h.getX(v+1),w=Ys(this,t,os,l,p,_,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Ys(this,t,os,l,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Ys(this,t,os,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Ys(this,t,os,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Ys(a,t,e,i,n,s,o){const r=a.geometry.attributes.position;if(xa.fromBufferAttribute(r,n),_a.fromBufferAttribute(r,s),e.distanceSqToSegment(xa,_a,so,gl)>i)return;so.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(so);if(!(c<t.near||c>t.far))return{distance:c,point:gl.clone().applyMatrix4(a.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:a}}const xl=new R,_l=new R;class sd extends yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)xl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+xl.distanceTo(_l);t.setAttribute("lineDistance",new oe(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ec extends qe{constructor(t=[],e=zn,i,n,s,o,r,l,c,h){super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _s extends qe{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn extends qe{constructor(t,e,i=Ri,n,s,o,r=ze,l=ze,c,h=ji,u=1){if(h!==ji&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Tc extends Hn{constructor(t,e=Ri,i=zn,n,s,o=ze,r=ze,l,c=ji){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,r,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ac extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class X extends Re{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(v,m,p,_,w,M,T,E,x,b,D){const C=M/x,N=T/b,F=M/2,W=T/2,L=E/2,H=x+1,Z=b+1;let G=0,st=0;const Y=new R;for(let et=0;et<Z;et++){const it=et*N-W;for(let Rt=0;Rt<H;Rt++){const kt=Rt*C-F;Y[v]=kt*_,Y[m]=it*w,Y[p]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Rt/x),u.push(1-et/b),G+=1}}for(let et=0;et<b;et++)for(let it=0;it<x;it++){const Rt=d+it+H*et,kt=d+it+H*(et+1),J=d+(it+1)+H*(et+1),_t=d+(it+1)+H*et;l.push(Rt,kt,_t),l.push(kt,J,_t),st+=6}r.addGroup(f,st,D),f+=st,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new X(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ea extends Re{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new R,h=new Pt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends Re{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function _(){const M=new R,T=new R;let E=0;const x=(e-t)/i;for(let b=0;b<=s;b++){const D=[],C=b/s,N=C*(e-t)+t;for(let F=0;F<=n;F++){const W=F/n,L=W*l+r,H=Math.sin(L),Z=Math.cos(L);T.x=N*H,T.y=-C*i+m,T.z=N*Z,u.push(T.x,T.y,T.z),M.set(H,x,Z).normalize(),d.push(M.x,M.y,M.z),f.push(W,1-C),D.push(g++)}v.push(D)}for(let b=0;b<n;b++)for(let D=0;D<s;D++){const C=v[D][b],N=v[D+1][b],F=v[D+1][b+1],W=v[D][b+1];(t>0||D!==0)&&(h.push(C,N,W),E+=3),(e>0||D!==s-1)&&(h.push(N,F,W),E+=3)}c.addGroup(p,E,0),p+=E}function w(M){const T=g,E=new Pt,x=new R;let b=0;const D=M===!0?t:e,C=M===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;const N=g;for(let F=0;F<=n;F++){const L=F/n*l+r,H=Math.cos(L),Z=Math.sin(L);x.x=D*Z,x.y=m*C,x.z=D*H,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=H*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),g++}for(let F=0;F<n;F++){const W=T+F,L=N+F;M===!0?h.push(L,L+1,W):h.push(L+1,L,W),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bi extends Qt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new bi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends Re{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const w=new R,M=new R,T=new R;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],M),f(e[E+2],T),l(w,M,T,_)}function l(_,w,M,T){const E=T+1,x=[];for(let b=0;b<=E;b++){x[b]=[];const D=_.clone().lerp(M,b/E),C=w.clone().lerp(M,b/E),N=E-b;for(let F=0;F<=N;F++)F===0&&b===E?x[b][F]=D:x[b][F]=D.clone().lerp(C,F/N)}for(let b=0;b<E;b++)for(let D=0;D<2*(E-b)-1;D++){const C=Math.floor(D/2);D%2===0?(d(x[b][C+1]),d(x[b+1][C]),d(x[b][C])):(d(x[b][C+1]),d(x[b+1][C+1]),d(x[b+1][C]))}}function c(_){const w=new R;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(_),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function h(){const _=new R;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];const M=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const w=o[_+0],M=o[_+2],T=o[_+4],E=Math.max(w,M,T),x=Math.min(w,M,T);E>.9&&x<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,w){const M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){const _=new R,w=new R,M=new R,T=new R,E=new Pt,x=new Pt,b=new Pt;for(let D=0,C=0;D<s.length;D+=9,C+=6){_.set(s[D+0],s[D+1],s[D+2]),w.set(s[D+3],s[D+4],s[D+5]),M.set(s[D+6],s[D+7],s[D+8]),E.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),T.copy(_).add(w).add(M).divideScalar(3);const N=m(T);v(E,C+0,_,N),v(x,C+2,w,N),v(b,C+4,M,N)}}function v(_,w,M,T){T<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.detail)}}class wr extends Sr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wr(t.radius,t.detail)}}class Vt extends Re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,u=t/r,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-o;for(let w=0;w<c;w++){const M=w*u-s;g.push(M,-_,0),v.push(0,0,1),m.push(w/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const w=_+c*p,M=_+c*(p+1),T=_+1+c*(p+1),E=_+1+c*p;f.push(w,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qi extends Re{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new R,g=new Pt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,w=_,M=_+i+1,T=_+i+2,E=_+1;r.push(w,M,E),r.push(M,T,E)}}this.setIndex(r),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends Re{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],w=p/i,M=o+w*r,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const D=b/e,C=n+D*s;u.x=-E*Math.cos(C),u.y=T,u.z=E*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(D+x,1-w),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const w=h[p][_+1],M=h[p][_],T=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(w,M,E),(p!==i-1||l<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ta extends Re{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:r},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new R,f=new R,g=new R;for(let v=0;v<=i;v++){const m=o+v/i*r;for(let p=0;p<=n;p++){const _=p/n*s;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){const p=(n+1)*v+m-1,_=(n+1)*(v-1)+m-1,w=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(p,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Vn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(vl(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vl(n[0])){const s=[];for(let o=0,r=n.length;o<r;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ze(a){const t={};for(let e=0;e<a.length;e++){const i=Vn(a[e]);for(const n in i)t[n]=i[n]}return t}function vl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function ad(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Rc(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const vs={clone:Vn,merge:Ze};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vn(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Cc extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ld extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cd extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ms extends fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class hd extends Ms{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ao=new ie,Ml=new R,yl=new R;class br{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ml),yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ao,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,o=n?n.z/s.x:1,r=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),e.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $s=new R,Zs=new qn,Si=new R;class Pc extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($s,Zs,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Zs,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($s,Zs,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Zs,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new R,Sl=new Pt,wl=new Pt;class si extends Pc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Sl,wl),e.subVectors(wl,Sl)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class dd extends br{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ma*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class ud extends Ms{constructor(t,e,i=0,n=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new dd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class fd extends br{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}}class va extends Ms{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Er extends Pc{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pd extends br{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qo extends Ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class md extends Ms{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const In=-90,Dn=1;class jo extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new si(In,Dn,t,e);n.layers=this.layers,this.add(n);const s=new si(In,Dn,t,e);s.layers=this.layers,this.add(s);const o=new si(In,Dn,t,e);o.layers=this.layers,this.add(o);const r=new si(In,Dn,t,e);r.layers=this.layers,this.add(r);const l=new si(In,Dn,t,e);l.layers=this.layers,this.add(l);const c=new si(In,Dn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class gd extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class xd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=_d.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _d(){this._document.hidden===!1&&this.reset()}function bl(a,t,e,i){const n=vd(i);switch(e){case lc:return a*t;case pr:return a*t/n.components*n.byteLength;case mr:return a*t/n.components*n.byteLength;case un:return a*t*2/n.components*n.byteLength;case gr:return a*t*2/n.components*n.byteLength;case cc:return a*t*3/n.components*n.byteLength;case Ai:return a*t*4/n.components*n.byteLength;case xr:return a*t*4/n.components*n.byteLength;case ea:case ia:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case na:case sa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case yo:case wo:return Math.max(a,16)*Math.max(t,8)/4;case Mo:case So:return Math.max(a,8)*Math.max(t,8)/2;case bo:case Eo:case Ao:case Ro:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case To:case ca:case Co:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(a/4)*Math.ceil(t/4)*8;case ha:case Zo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vd(a){switch(a){case ai:case sc:return{byteLength:1,components:1};case fs:case ac:case je:return{byteLength:2,components:1};case ur:case fr:return{byteLength:2,components:4};case Ri:case dr:case vi:return{byteLength:4,components:1};case oc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sr}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sr);function Lc(){let a=null,t=!1,e=null,i=null;function n(s,o){i=a.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Md(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,r),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ou=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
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
}`,lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,du=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,uu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_u=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vu=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Su=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ru=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pu=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ou=`#ifdef USE_MORPHTARGETS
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
#endif`,Fu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_NORMALMAP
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
#endif`,Wu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ju=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,of=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sf=`uniform sampler2D t2D;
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`#include <common>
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
}`,Rf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cf=`#define DISTANCE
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
}`,Pf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Of=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Bf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,zf=`#define MATCAP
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
}`,kf=`#define MATCAP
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
}`,Gf=`#define NORMAL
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
}`,Hf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vf=`#define PHONG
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
}`,Wf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Xf=`#define STANDARD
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
}`,qf=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Yf=`#define TOON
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
}`,$f=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Zf=`uniform float size;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,Qf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,jf=`uniform float rotation;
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
}`,tp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:yd,alphahash_pars_fragment:Sd,alphamap_fragment:wd,alphamap_pars_fragment:bd,alphatest_fragment:Ed,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:Rd,batching_pars_vertex:Cd,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Id,bsdfs:Dd,iridescence_fragment:Nd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Gd,color_pars_vertex:Hd,color_vertex:Vd,common:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:$d,emissivemap_pars_fragment:Zd,colorspace_fragment:Kd,colorspace_pars_fragment:Jd,envmap_fragment:Qd,envmap_common_pars_fragment:jd,envmap_pars_fragment:tu,envmap_pars_vertex:eu,envmap_physical_pars_fragment:uu,envmap_vertex:iu,fog_vertex:nu,fog_pars_vertex:su,fog_fragment:au,fog_pars_fragment:ou,gradientmap_pars_fragment:ru,lightmap_pars_fragment:lu,lights_lambert_fragment:cu,lights_lambert_pars_fragment:hu,lights_pars_begin:du,lights_toon_fragment:fu,lights_toon_pars_fragment:pu,lights_phong_fragment:mu,lights_phong_pars_fragment:gu,lights_physical_fragment:xu,lights_physical_pars_fragment:_u,lights_fragment_begin:vu,lights_fragment_maps:Mu,lights_fragment_end:yu,lightprobes_pars_fragment:Su,logdepthbuf_fragment:wu,logdepthbuf_pars_fragment:bu,logdepthbuf_pars_vertex:Eu,logdepthbuf_vertex:Tu,map_fragment:Au,map_pars_fragment:Ru,map_particle_fragment:Cu,map_particle_pars_fragment:Pu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Iu,morphinstance_vertex:Du,morphcolor_vertex:Nu,morphnormal_vertex:Uu,morphtarget_pars_vertex:Ou,morphtarget_vertex:Fu,normal_fragment_begin:Bu,normal_fragment_maps:zu,normal_pars_fragment:ku,normal_pars_vertex:Gu,normal_vertex:Hu,normalmap_pars_fragment:Vu,clearcoat_normal_fragment_begin:Wu,clearcoat_normal_fragment_maps:Xu,clearcoat_pars_fragment:qu,iridescence_pars_fragment:Yu,opaque_fragment:$u,packing:Zu,premultiplied_alpha_fragment:Ku,project_vertex:Ju,dithering_fragment:Qu,dithering_pars_fragment:ju,roughnessmap_fragment:tf,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:sf,shadowmap_vertex:af,shadowmask_pars_fragment:of,skinbase_vertex:rf,skinning_pars_vertex:lf,skinning_vertex:cf,skinnormal_vertex:hf,specularmap_fragment:df,specularmap_pars_fragment:uf,tonemapping_fragment:ff,tonemapping_pars_fragment:pf,transmission_fragment:mf,transmission_pars_fragment:gf,uv_pars_fragment:xf,uv_pars_vertex:_f,uv_vertex:vf,worldpos_vertex:Mf,background_vert:yf,background_frag:Sf,backgroundCube_vert:wf,backgroundCube_frag:bf,cube_vert:Ef,cube_frag:Tf,depth_vert:Af,depth_frag:Rf,distance_vert:Cf,distance_frag:Pf,equirect_vert:Lf,equirect_frag:If,linedashed_vert:Df,linedashed_frag:Nf,meshbasic_vert:Uf,meshbasic_frag:Of,meshlambert_vert:Ff,meshlambert_frag:Bf,meshmatcap_vert:zf,meshmatcap_frag:kf,meshnormal_vert:Gf,meshnormal_frag:Hf,meshphong_vert:Vf,meshphong_frag:Wf,meshphysical_vert:Xf,meshphysical_frag:qf,meshtoon_vert:Yf,meshtoon_frag:$f,points_vert:Zf,points_frag:Kf,shadow_vert:Jf,shadow_frag:Qf,sprite_vert:jf,sprite_frag:tp},xt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ei={basic:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ze([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ze([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ze([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ze([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ze([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ze([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ze([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ze([xt.lights,xt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ei.physical={uniforms:Ze([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ks={r:0,b:0,g:0},ep=new ie,Ic=new zt;Ic.set(-1,0,0,0,1,0,0,0,1);function ip(a,t,e,i,n,s){const o=new vt(0);let r=n===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){const M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function g(_){let w=!1;const M=f(_);M===null?m(o,r):M&&M.isColor&&(m(M,1),w=!0);const T=a.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function v(_,w){const M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new U(new X(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Vn(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ep.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ic),c.material.toneMapped=jt.getTransfer(M.colorSpace)!==re,(h!==M||u!==M.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=a.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new U(new Vt(2,2),new Ke({name:"BackgroundMaterial",uniforms:Vn(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=a.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(Ks,Rc(a)),e.buffers.color.setClear(Ks.r,Ks.g,Ks.b,w,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),r=w,m(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(_){r=_,m(o,r)},render:g,addToRenderList:v,dispose:p}}function np(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function r(N,F,W,L,H){let Z=!1;const G=u(N,L,W,F);s!==G&&(s=G,c(s.object)),Z=f(N,L,W,H),Z&&g(N,L,W,H),H!==null&&t.update(H,a.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(N,F,W,L),H!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return a.createVertexArray()}function c(N){return a.bindVertexArray(N)}function h(N){return a.deleteVertexArray(N)}function u(N,F,W,L){const H=L.wireframe===!0;let Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);const G=N.isInstancedMesh===!0?N.id:0;let st=Z[G];st===void 0&&(st={},Z[G]=st);let Y=st[W.id];Y===void 0&&(Y={},st[W.id]=Y);let et=Y[H];return et===void 0&&(et=d(l()),Y[H]=et),et}function d(N){const F=[],W=[],L=[];for(let H=0;H<e;H++)F[H]=0,W[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,W,L){const H=s.attributes,Z=F.attributes;let G=0;const st=W.getAttributes();for(const Y in st)if(st[Y].location>=0){const it=H[Y];let Rt=Z[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Rt=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Rt=N.instanceColor)),it===void 0||it.attribute!==Rt||Rt&&it.data!==Rt.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function g(N,F,W,L){const H={},Z=F.attributes;let G=0;const st=W.getAttributes();for(const Y in st)if(st[Y].location>=0){let it=Z[Y];it===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));const Rt={};Rt.attribute=it,it&&it.data&&(Rt.data=it.data),H[Y]=Rt,G++}s.attributes=H,s.attributesNum=G,s.index=L}function v(){const N=s.newAttributes;for(let F=0,W=N.length;F<W;F++)N[F]=0}function m(N){p(N,0)}function p(N,F){const W=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;W[N]=1,L[N]===0&&(a.enableVertexAttribArray(N),L[N]=1),H[N]!==F&&(a.vertexAttribDivisor(N,F),H[N]=F)}function _(){const N=s.newAttributes,F=s.enabledAttributes;for(let W=0,L=F.length;W<L;W++)F[W]!==N[W]&&(a.disableVertexAttribArray(W),F[W]=0)}function w(N,F,W,L,H,Z,G){G===!0?a.vertexAttribIPointer(N,F,W,H,Z):a.vertexAttribPointer(N,F,W,L,H,Z)}function M(N,F,W,L){v();const H=L.attributes,Z=W.getAttributes(),G=F.defaultAttributeValues;for(const st in Z){const Y=Z[st];if(Y.location>=0){let et=H[st];if(et===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(et=N.instanceColor)),et!==void 0){const it=et.normalized,Rt=et.itemSize,kt=t.get(et);if(kt===void 0)continue;const J=kt.buffer,_t=kt.type,bt=kt.bytesPerElement,Nt=_t===a.INT||_t===a.UNSIGNED_INT||et.gpuType===dr;if(et.isInterleavedBufferAttribute){const Mt=et.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,be=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ot=0;Ot<Y.locationSize;Ot++)p(Y.location+Ot,Mt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ot=0;Ot<Y.locationSize;Ot++)m(Y.location+Ot);a.bindBuffer(a.ARRAY_BUFFER,J);for(let Ot=0;Ot<Y.locationSize;Ot++)w(Y.location+Ot,Rt/Y.locationSize,_t,it,Ht*bt,(be+Rt/Y.locationSize*Ot)*bt,Nt)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)p(Y.location+Mt,et.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);a.bindBuffer(a.ARRAY_BUFFER,J);for(let Mt=0;Mt<Y.locationSize;Mt++)w(Y.location+Mt,Rt/Y.locationSize,_t,it,Rt*bt,Rt/Y.locationSize*Mt*bt,Nt)}}else if(G!==void 0){const it=G[st];if(it!==void 0)switch(it.length){case 2:a.vertexAttrib2fv(Y.location,it);break;case 3:a.vertexAttrib3fv(Y.location,it);break;case 4:a.vertexAttrib4fv(Y.location,it);break;default:a.vertexAttrib1fv(Y.location,it)}}}}_()}function T(){D();for(const N in i){const F=i[N];for(const W in F){const L=F[W];for(const H in L){const Z=L[H];for(const G in Z)h(Z[G].object),delete Z[G];delete L[H]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const F=i[N.id];for(const W in F){const L=F[W];for(const H in L){const Z=L[H];for(const G in Z)h(Z[G].object),delete Z[G];delete L[H]}}delete i[N.id]}function x(N){for(const F in i){const W=i[F];for(const L in W){const H=W[L];if(H[N.id]===void 0)continue;const Z=H[N.id];for(const G in Z)h(Z[G].object),delete Z[G];delete H[N.id]}}}function b(N){for(const F in i){const W=i[F],L=N.isInstancedMesh===!0?N.id:0,H=W[L];if(H!==void 0){for(const Z in H){const G=H[Z];for(const st in G)h(G[st].object),delete G[st];delete H[Z]}delete W[L],Object.keys(W).length===0&&delete i[F]}}}function D(){C(),o=!0,s!==n&&(s=n,c(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function sp(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(a.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function r(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r}function ap(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==Ai&&i.convert(x)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(x){const b=x===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ai&&x!==vi&&!b&&i.convert(x)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),w=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=a.getParameter(a.MAX_SAMPLES),E=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:E}}function op(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new $i,r=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=a.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const _=s?0:i,w=_*4;let M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let T=0;T!==w;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(_,r),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Tr extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ec(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new X(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:hn});s.uniforms.tEquirect.value=e;const o=new U(n,s),r=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Qe),new jo(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const El=256,rp=3,lp=20,Dc=256,Nc=16,cp=3,hp=new R,dp=new vt;class Ma{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jo(1,10,null),this._boxMesh=new U(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:o=256,position:r=hp}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(dp));const m=new jo(i,n,h);return m.position.copy(r),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(El,Dh(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===us?this._setSize(t.image.length===0?El:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Tl(t,!1,!1),i=Math.log2(t)-rp;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zn||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Al()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=up(),this._integrationMaterial=fp());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Nc);for(let o=0;o<=i;o++){const r=Ma.lodToRoughness(o,i);if(o>i-cp)s.roughness.value=r,this._renderCube(t,o,this._integrationMaterial);else{const l=r>0?Math.log2(e)+.5*Math.log2(6/(Dc*Math.pow(r,4)))+.5:0;n.roughness.value=r,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pp());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(s,0,i)}}function Tl(a,t,e){return new Tr(a,{minFilter:Ki,generateMipmaps:t,type:je,colorSpace:da,depthBuffer:e})}function ys(a,t,e){return new Ke({name:a,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Xe,blending:hn,depthTest:!1,depthWrite:!1})}function up(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fp(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pp(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Al(){return ys("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rl(){return ys("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mp(a){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===La||f===Ia)if(t.has(d)){const g=t.get(d).texture;return r(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Tr(g.height);return v.fromEquirectangularTexture(a,d),t.set(d,v),d.addEventListener("dispose",c),r(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===La||f===Ia,v=f===zn||f===us;if(g||v){let m=e.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ma(a)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return g&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Ma(a)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function r(d,f){return f===La?d.mapping=zn:f===Ia&&(d.mapping=us),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function gp(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&aa("WebGLRenderer: "+i+" extension not supported."),n}}}function xp(a,t,e,i){const n={},s=new WeakMap,o=new FinalizationRegistry(g=>delete n[g]);function r(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",r),delete n[g.id],o.unregister(g);const v=s.get(g);v&&(t.remove(v),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return n[v.id]!==void 0||(v.addEventListener("dispose",r),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){const v=g.attributes;for(const m in v)t.update(v[m],a.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?yc:Mc,M=new w(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const x=v.array;p=v.version;for(let b=0,D=0;b<_;b+=3){const C=x[b+0],N=x[b+1],F=x[b+2];T[D++]=C,T[D++]=N,T[D++]=N,T[D++]=F,T[D++]=F,T[D++]=C}}else{p=m.version;for(let x=0,b=0;x<_;x+=3){const D=x+0,C=x+1,N=x+2;T[b++]=D,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=D}}M.version=p;const E=s.get(g);E&&t.remove(E),s.set(g,M)}function d(g){const v=s.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return s.get(g)}function f(){for(const g in n){const v=n[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function _p(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(a.drawElementsInstanced(i,d,s,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vp(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Mp(a,t,e){const i=new WeakMap,n=new ve;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let C=function(){b.dispose(),i.delete(r),r.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],w=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let T=r.attributes.position.count*M,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const x=new Float32Array(T*E*4*u),b=new xc(x,T,E,u);b.type=vi,b.needsUpdate=!0;const D=M*4;for(let N=0;N<u;N++){const F=p[N],W=_[N],L=w[N],H=T*E*4*N;for(let Z=0;Z<F.count;Z++){const G=Z*D;g===!0&&(n.fromBufferAttribute(F,Z),x[H+G+0]=n.x,x[H+G+1]=n.y,x[H+G+2]=n.z,x[H+G+3]=0),v===!0&&(n.fromBufferAttribute(W,Z),x[H+G+4]=n.x,x[H+G+5]=n.y,x[H+G+6]=n.z,x[H+G+7]=0),m===!0&&(n.fromBufferAttribute(L,Z),x[H+G+8]=n.x,x[H+G+9]=n.y,x[H+G+10]=n.z,x[H+G+11]=L.itemSize===4?n.w:1)}}d={count:u,texture:b,size:new Pt(T,E)},i.set(r,d),r.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function yp(a,t,e,i,n){let s=new WeakMap;function o(c){const h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,a.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function r(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const Sp={[ar]:"LINEAR_TONE_MAPPING",[or]:"REINHARD_TONE_MAPPING",[rr]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[cr]:"AGX_TONE_MAPPING",[hr]:"NEUTRAL_TONE_MAPPING",[lr]:"CUSTOM_TONE_MAPPING"};function wp(a,t,e,i,n,s){const o=new ti(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const h=new Re;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));const u=new Cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new U(h,u),f=new Er(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,_=null,w=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),r!==null&&r.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<w.length;x++){const b=w[x];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;const E=o.width,x=o.height;w.length>0&&r===null&&(r=new ti(E,x,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new ti(E,x,{type:je,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&w.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Hn(E,x),s===!0&&(c.format=Ji,c.type=kn)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<w.length;D++){const C=w[D];C.setSize&&C.setSize(E,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===Fi&&w.length===0)return!1;if(_=E,E!==null){const x=E.width,b=E.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Fi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=p,m=!0;let x=o,b=r;for(let D=0;D<w.length;D++){const C=w[D];C.enabled!==!1&&(C.render(T,b,x,E),C.needsSwap!==!1&&(x=b,b=b===r?l:r))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,u.defines={},jt.getTransfer(g)===re&&(u.defines.SRGB_TRANSFER="");const D=Sp[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Uc=new qe,Oc=new Hn(1,1),Fc=new Tc(1),Bc=new xc,zc=new zh,kc=new Ec,Cl=[],Pl=[],Ll=new Float32Array(16),Il=new Float32Array(9),Dl=new Float32Array(4);function $n(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Cl[n];if(s===void 0&&(s=new Float32Array(n),Cl[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function Le(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Ie(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function Aa(a,t){let e=Pl[t];e===void 0&&(e=new Int32Array(t),Pl[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function bp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Ep(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;a.uniform2fv(this.addr,t),Ie(e,t)}}function Tp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;a.uniform3fv(this.addr,t),Ie(e,t)}}function Ap(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;a.uniform4fv(this.addr,t),Ie(e,t)}}function Rp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Dl.set(i),a.uniformMatrix2fv(this.addr,!1,Dl),Ie(e,i)}}function Cp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Il.set(i),a.uniformMatrix3fv(this.addr,!1,Il),Ie(e,i)}}function Pp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Ll.set(i),a.uniformMatrix4fv(this.addr,!1,Ll),Ie(e,i)}}function Lp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Ip(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;a.uniform2iv(this.addr,t),Ie(e,t)}}function Dp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;a.uniform3iv(this.addr,t),Ie(e,t)}}function Np(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;a.uniform4iv(this.addr,t),Ie(e,t)}}function Up(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Op(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;a.uniform2uiv(this.addr,t),Ie(e,t)}}function Fp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;a.uniform3uiv(this.addr,t),Ie(e,t)}}function Bp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;a.uniform4uiv(this.addr,t),Ie(e,t)}}function Ra(a){return a.version===0&&(a.compareFunction=uc,a.needsUpdate=!0),a}function zp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?s=Ra(Oc):s=Uc,e.setTexture2D(t||s,n)}function kp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||zc,n)}function Gp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=Ra(Fc):s=kc,e.setTextureCube(t||s,n)}function Hp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Bc,n)}function Vp(a){switch(a){case 5126:return bp;case 35664:return Ep;case 35665:return Tp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Ip;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Up;case 36294:return Op;case 36295:return Fp;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Wp(a,t){a.uniform1fv(this.addr,t)}function Xp(a,t){const e=$n(t,this.size,2);a.uniform2fv(this.addr,e)}function qp(a,t){const e=$n(t,this.size,3);a.uniform3fv(this.addr,e)}function Yp(a,t){const e=$n(t,this.size,4);a.uniform4fv(this.addr,e)}function $p(a,t){const e=$n(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Zp(a,t){const e=$n(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Kp(a,t){const e=$n(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Jp(a,t){a.uniform1iv(this.addr,t)}function Qp(a,t){a.uniform2iv(this.addr,t)}function jp(a,t){a.uniform3iv(this.addr,t)}function tm(a,t){a.uniform4iv(this.addr,t)}function em(a,t){a.uniform1uiv(this.addr,t)}function im(a,t){a.uniform2uiv(this.addr,t)}function nm(a,t){a.uniform3uiv(this.addr,t)}function sm(a,t){a.uniform4uiv(this.addr,t)}function am(a,t,e){const i=this.cache,n=t.length,s=Aa(e,n);Le(i,s)||(a.uniform1iv(this.addr,s),Ie(i,s));let o;this.type===a.SAMPLER_2D_SHADOW?o=Ra(Oc):o=Uc;for(let r=0;r!==n;++r)e.setTexture2D(t[r]||o,s[r])}function om(a,t,e){const i=this.cache,n=t.length,s=Aa(e,n);Le(i,s)||(a.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||zc,s[o])}function rm(a,t,e){const i=this.cache,n=t.length,s=Aa(e,n);Le(i,s)||(a.uniform1iv(this.addr,s),Ie(i,s));let o;this.type===a.SAMPLER_CUBE_SHADOW?o=Ra(Fc):o=kc;for(let r=0;r!==n;++r)e.setTextureCube(t[r]||o,s[r])}function lm(a,t,e){const i=this.cache,n=t.length,s=Aa(e,n);Le(i,s)||(a.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Bc,s[o])}function cm(a){switch(a){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return $p;case 35675:return Zp;case 35676:return Kp;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return im;case 36295:return nm;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return lm}}class hm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}}class dm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}}class um{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function Nl(a,t){a.seq.push(t),a.map[t.id]=t}function fm(a,t,e){const i=a.name,n=i.length;for(oo.lastIndex=0;;){const s=oo.exec(i),o=oo.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Nl(e,c===void 0?new hm(r,a,t):new dm(r,a,t));break}else{let u=e.map[r];u===void 0&&(u=new um(r),Nl(e,u)),e=u}}}class oa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=t.getActiveUniform(e,o),l=t.getUniformLocation(e,r.name);fm(r,l,this)}const n=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Ul(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const pm=37297;let mm=0;function gm(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Ol=new zt;function xm(a){jt._getMatrix(Ol,jt.workingColorSpace,a);const t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(a)){case ua:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Fl(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+gm(a.getShaderSource(t),r)}else return s}function _m(a,t){const e=xm(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vm={[ar]:"Linear",[or]:"Reinhard",[rr]:"Cineon",[Sa]:"ACESFilmic",[cr]:"AgX",[hr]:"Neutral",[lr]:"Custom"};function Mm(a,t){const e=vm[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new R;function ym(){jt.getLuminanceCoefficients(Js);const a=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function wm(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bm(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function hs(a){return a!==""}function Bl(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zl(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function tr(a){return a.replace(Em,Tm)}function Tm(a,t){const e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tr(e)}const Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(a){return a.replace(Am,Rm)}function Rm(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Gl(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Cm={[ta]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function Pm(a){return Cm[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lm={[us]:"ENVMAP_MODE_REFRACTION"};function Im(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":Lm[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Dm={[ic]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function Nm(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":Dm[a.combine]||"ENVMAP_BLENDING_NONE"}function Um(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Pm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Im(e),u=Nm(e),d=Sm(e),f=wm(s),g=n.createProgram();let v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hs).join(`
`),m.length>0&&(m+=`
`)):(v=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),m=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?Mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,_m("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=tr(o),o=Bl(o,e),o=zl(o,e),r=tr(r),r=Bl(r,e),r=zl(r,e),o=kl(o),r=kl(r),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===qr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=p+v+o,w=p+m+r,M=Ul(n,n.VERTEX_SHADER,_),T=Ul(n,n.FRAGMENT_SHADER,w);n.attachShader(g,M),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(C){if(a.debug.checkShaderErrors){const N=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(M)||"",W=n.getShaderInfoLog(T)||"",L=N.trim(),H=F.trim(),Z=W.trim();let G=!0,st=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(G=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,g,M,T);else{const Y=Fl(n,M,"vertex"),et=Fl(n,T,"fragment");se("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+et)}else L!==""?Ft("WebGLProgram: Program Info Log:",L):(H===""||Z==="")&&(st=!1);st&&(C.diagnostics={runnable:G,programLog:L,vertexShader:{log:H,prefix:v},fragmentShader:{log:Z,prefix:m}})}n.deleteShader(M),n.deleteShader(T),x=new oa(n,g),b=bm(n,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(g,pm)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let Om=0;class Fm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Bm(t),e.set(t,i)),i}}class Bm{constructor(t){this.id=Om++,this.code=t,this.usedTimes=0}}function zm(a){return a===un||a===ca||a===ha}function km(a,t,e,i,n,s){const o=new _c,r=new Fm,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,D,C,N,F){const W=C.fog,L=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||H,Z),st=d[x.type];let Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=et!==void 0?et.length:0;let Rt=0;L.morphAttributes.position!==void 0&&(Rt=1),L.morphAttributes.normal!==void 0&&(Rt=2),L.morphAttributes.color!==void 0&&(Rt=3);let kt,J,_t,bt;if(st){const gt=Ei[st];kt=gt.vertexShader,J=gt.fragmentShader}else{kt=x.vertexShader,J=x.fragmentShader;const gt=r.getVertexShaderStage(x),ce=r.getFragmentShaderStage(x);r.update(x,gt,ce),_t=gt.id,bt=ce.id}const Nt=a.getRenderTarget(),Mt=a.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,Ot=!!x.map,le=!!x.matcap,he=!!G,Zt=he&&G.isPMREMTexture===!0,Fe=!!x.aoMap,Ce=!!x.lightMap,Je=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,yi=!!x.displacementMap,De=!!x.emissiveMap,oi=!!x.metalnessMap,ri=!!x.roughnessMap,li=x.anisotropy>0,O=x.clearcoat>0,ci=x.diffuseRoughness>0,pe=x.dispersion>0,me=x.retroreflectivity>0,mt=x.iridescence>0,Pe=x.sheen>0,Ut=x.transmission>0,Bt=li&&!!x.anisotropyMap,A=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,z=O&&!!x.clearcoatRoughnessMap,nt=ci&&!!x.diffuseRoughnessMap,j=mt&&!!x.iridescenceMap,rt=mt&&!!x.iridescenceThicknessMap,ut=Pe&&!!x.sheenColorMap,$=Pe&&!!x.sheenRoughnessMap,K=!!x.specularMap,ct=!!x.specularColorMap,P=!!x.specularIntensityMap,Q=Ut&&!!x.transmissionMap,q=Ut&&!!x.thicknessMap,ht=!!x.gradientMap,ot=!!x.alphaMap,lt=x.alphaTest>0,Lt=!!x.alphaHash,Xt=!!x.extensions;let at=Fi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(at=a.toneMapping);const It=Zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Wt={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:J,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,outputColorSpace:Nt===null?a.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:le,envMap:he,envMapMode:he&&G.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?It.length-1:null,envMapSize:Zt?It[0].width:null,aoMap:Fe,lightMap:Ce,bumpMap:Je,normalMap:xe,displacementMap:yi,emissiveMap:De,normalMapObjectSpace:xe&&x.normalMapType===yh,normalMapTangentSpace:xe&&x.normalMapType===Ko,packedNormalMap:xe&&x.normalMapType===Ko&&zm(x.normalMap.format),metalnessMap:oi,roughnessMap:ri,anisotropy:li,anisotropyMap:Bt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:ci,diffuseRoughnessMap:nt,dispersion:pe,retroreflection:me,iridescence:mt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Pe,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:ct,specularIntensityMap:P,transmission:Ut,transmissionMap:Q,thicknessMap:q,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Fn&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Lt,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:Fe&&f(x.aoMap.channel),lightMapUv:Ce&&f(x.lightMap.channel),bumpMapUv:Je&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:yi&&f(x.displacementMap.channel),emissiveMapUv:De&&f(x.emissiveMap.channel),metalnessMapUv:oi&&f(x.metalnessMap.channel),roughnessMapUv:ri&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||li),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ot||ot),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:at,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===re,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Me,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(a.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const b=d[x.type];let D;if(b){const C=Ei[b];D=vs.clone(C.uniforms)}else D=x.uniforms;return D}function w(x,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Um(a,b,x,n),c.push(D),h.set(b,D)),D}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){r.remove(x)}function E(){r.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function Gm(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Hm(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function Hl(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Vl(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function r(d,f,g,v,m,p){let _=a[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},a[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=p),t++,_}function l(d,f,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);const w=r(d,f,g,v,m,p);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(d,f,g,v,m,p){const _=r(d,f,g,v,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Hm),i.length>1&&i.sort(f||Hl),n.length>1&&n.sort(f||Hl)}function u(){for(let d=t,f=a.length;d<f;d++){const g=a[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function Vm(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new Vl,a.set(i,[o])):n>=s.length?(o=new Vl,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function Wm(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new vt};break;case"SpotLight":e={position:new R,direction:new R,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new R,halfWidth:new R,halfHeight:new R};break}return a[t.id]=e,e}}}function Xm(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let qm=0;function Ym(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function $m(a){const t=new Wm,e=Xm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,s=new ie,o=new ie;function r(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,w=0,M=0,T=0,E=0,x=0,b=0,D=0,C=0;c.sort(Ym);for(let F=0,W=c.length;F<W;F++){const L=c[F],H=L.color,Z=L.intensity,G=L.distance;let st=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===un?st=L.shadow.map.texture:st=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=H.r*Z,u+=H.g*Z,d+=H.b*Z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],Z);C++}else if(L.isSunLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,it=e.get(L);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[g]=it,i.sunShadowMap[g]=st;const Rt=et.getViewportCount();for(let kt=0;kt<Rt;kt++)i.sunShadowMatrix[v+kt]=et.getMatrix(kt),i.sunShadowCascade[v+kt]=et._cascadeData[kt];v+=Rt,g++}i.sun[f]=Y,f++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,it=e.get(L);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=st,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=Y,m++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(H).multiplyScalar(Z),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[_]=Y;const et=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,et.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[_]=et.matrix,L.castShadow){const it=e.get(L);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,i.spotShadow[_]=it,i.spotShadowMap[_]=st,x++}_++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(H).multiplyScalar(Z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=Y,w++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const et=L.shadow,it=e.get(L);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,it.shadowCameraNear=et.camera.near,it.shadowCameraFar=et.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=st,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=Y,p++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(Z),Y.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[M]=Y,M++}}w>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const N=i.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==_||N.rectAreaLength!==w||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==b||N.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=_,N.rectAreaLength=w,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=b,N.numLightProbes=C,i.version=qm++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=0;const p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const M=c[_];if(M.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),d++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:r,setupView:l,state:i}}function Wl(a){const t=new $m(a),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function r(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function Zm(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new Wl(a),t.set(n,[r])):s>=o.length?(r=new Wl(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qm=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],jm=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Xl=new ie,rs=new R,ro=new R;function t0(a,t,e){let i=new xs;const n=new Pt,s=new Pt,o=new ve,r=new ld,l=new cd,c={},h=e.maxTextureSize,u={[dn]:Xe,[Xe]:dn,[Me]:Me},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Km,fragmentShader:Jm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let p=this.type;this.render=function(E,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===jl&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);const D=a.getRenderTarget(),C=a.getActiveCubeFace(),N=a.getActiveMipmapLevel(),F=a.state;F.setBlending(hn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=p!==this.type;W&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=E.length;L<H;L++){const Z=E[L],G=Z.shadow;if(G===void 0){Ft("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const st=G.getFrameExtents();n.multiply(st),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/st.x),n.x=s.x*st.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/st.y),n.y=s.y*st.y,G.mapSize.y=s.y));const Y=a.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||W===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===cs){if(Z.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ti(n.x,n.y,{format:un,type:je,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new Hn(n.x,n.y,vi),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze}else Z.isPointLight?(G.map=new Tr(n.x),G.map.depthTexture=new Tc(n.x,Ri)):(G.map=new ti(n.x,n.y),G.map.depthTexture=new Hn(n.x,n.y,Ri)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=ji,this.type===ta?(G.map.depthTexture.compareFunction=Y?dc:hc,G.map.depthTexture.minFilter=Qe,G.map.depthTexture.magFilter=Qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);const et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);const it=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Rt=0;Rt<et;Rt++){const kt=G.getCamera(Rt);if(Z.isPointLight){const J=G.camera,_t=G.matrix,bt=Z.distance||J.far;bt!==J.far&&(J.far=bt,J.updateProjectionMatrix()),rs.setFromMatrixPosition(Z.matrixWorld),J.position.copy(rs),ro.copy(J.position),ro.add(Qm[Rt]),J.up.copy(jm[Rt]),J.lookAt(ro),J.updateMatrixWorld(),_t.makeTranslation(-rs.x,-rs.y,-rs.z),Xl.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xl,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)a.setRenderTarget(G.map,Rt),a.clear();else{Rt===0&&(a.setRenderTarget(G.map),a.clear());const J=G.getViewport(Rt);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),F.viewport(o)}i=G.getFrustum(Rt),M(x,b,kt,Z,it,this.type)}G.isPointLightShadow!==!0&&this.type===cs&&_(G,b),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(D,C,N)};function _(E,x){const b=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ti(n.x,n.y,{format:un,type:je}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(x,null,b,f,v,null)}function w(E,x,b,D){let C=null;const N=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:r,a.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=C.uuid,W=x.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let H=L[W];H===void 0&&(H=C.clone(),L[W]=H,x.addEventListener("dispose",T)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,D===cs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=a.properties.get(C);F.light=b}return C}function M(E,x,b,D,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===cs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const L=t.update(E),H=E.material;if(Array.isArray(H)){const Z=L.groups;for(let G=0,st=Z.length;G<st;G++){const Y=Z[G],et=H[Y.materialIndex];if(et&&et.visible){const it=w(E,et,D,N);E.onBeforeShadow(a,E,x,b,L,it,Y),a.renderBufferDirect(b,null,L,it,E,Y),E.onAfterShadow(a,E,x,b,L,it,Y)}}}else if(H.visible){const Z=w(E,H,D,N);E.onBeforeShadow(a,E,x,b,L,Z,null),a.renderBufferDirect(b,null,L,Z,E,null),E.onAfterShadow(a,E,x,b,L,Z,null)}}const W=E.children;for(let L=0,H=W.length;L<H;L++)M(W[L],x,b,D,C,N)}function T(E){E.target.removeEventListener("dispose",T);for(const b in c){const D=c[b],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function e0(a,t){function e(){let P=!1;const Q=new ve;let q=null;const ht=new ve(0,0,0,0);return{setMask:function(ot){q!==ot&&!P&&(a.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){P=ot},setClear:function(ot,lt,Lt,Xt,at){at===!0&&(ot*=Xt,lt*=Xt,Lt*=Xt),Q.set(ot,lt,Lt,Xt),ht.equals(Q)===!1&&(a.clearColor(ot,lt,Lt,Xt),ht.copy(Q))},reset:function(){P=!1,q=null,ht.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,q=null,ht=null,ot=null;return{setReversed:function(lt){if(Q!==lt){const Lt=t.get("EXT_clip_control");lt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Q=lt;const Xt=ot;ot=null,this.setClear(Xt)}},getReversed:function(){return Q},setTest:function(lt){lt?Mt(a.DEPTH_TEST):Ht(a.DEPTH_TEST)},setMask:function(lt){q!==lt&&!P&&(a.depthMask(lt),q=lt)},setFunc:function(lt){if(Q&&(lt=Lh[lt]),ht!==lt){switch(lt){case uo:a.depthFunc(a.NEVER);break;case fo:a.depthFunc(a.ALWAYS);break;case po:a.depthFunc(a.LESS);break;case ds:a.depthFunc(a.LEQUAL);break;case mo:a.depthFunc(a.EQUAL);break;case go:a.depthFunc(a.GEQUAL);break;case xo:a.depthFunc(a.GREATER);break;case _o:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ht=lt}},setLocked:function(lt){P=lt},setClear:function(lt){ot!==lt&&(ot=lt,Q&&(lt=1-lt),a.clearDepth(lt))},reset:function(){P=!1,q=null,ht=null,ot=null,Q=!1}}}function n(){let P=!1,Q=null,q=null,ht=null,ot=null,lt=null,Lt=null,Xt=null,at=null;return{setTest:function(It){P||(It?Mt(a.STENCIL_TEST):Ht(a.STENCIL_TEST))},setMask:function(It){Q!==It&&!P&&(a.stencilMask(It),Q=It)},setFunc:function(It,Wt,gt){(q!==It||ht!==Wt||ot!==gt)&&(a.stencilFunc(It,Wt,gt),q=It,ht=Wt,ot=gt)},setOp:function(It,Wt,gt){(lt!==It||Lt!==Wt||Xt!==gt)&&(a.stencilOp(It,Wt,gt),lt=It,Lt=Wt,Xt=gt)},setLocked:function(It){P=It},setClear:function(It){at!==It&&(a.clearStencil(It),at=It)},reset:function(){P=!1,Q=null,q=null,ht=null,ot=null,lt=null,Lt=null,Xt=null,at=null}}}const s=new e,o=new i,r=new n;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,M=null,T=null,E=null,x=null,b=new vt(0,0,0),D=0,C=!1,N=null,F=null,W=null,L=null,H=null;const Z=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,st=0;const Y=a.getParameter(a.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=st>=2);let et=null,it={};const Rt=a.getParameter(a.SCISSOR_BOX),kt=a.getParameter(a.VIEWPORT),J=new ve().fromArray(Rt),_t=new ve().fromArray(kt);function bt(P,Q,q,ht){const ot=new Uint8Array(4),lt=a.createTexture();a.bindTexture(P,lt),a.texParameteri(P,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(P,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Lt=0;Lt<q;Lt++)P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY?a.texImage3D(Q,0,a.RGBA,1,1,ht,0,a.RGBA,a.UNSIGNED_BYTE,ot):a.texImage2D(Q+Lt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ot);return lt}const Nt={};Nt[a.TEXTURE_2D]=bt(a.TEXTURE_2D,a.TEXTURE_2D,1),Nt[a.TEXTURE_CUBE_MAP]=bt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[a.TEXTURE_2D_ARRAY]=bt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Nt[a.TEXTURE_3D]=bt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Mt(a.DEPTH_TEST),o.setFunc(ds),Je(!1),xe(Vr),Mt(a.CULL_FACE),Fe(hn);function Mt(P){h[P]!==!0&&(a.enable(P),h[P]=!0)}function Ht(P){h[P]!==!1&&(a.disable(P),h[P]=!1)}function be(P,Q){return d[P]!==Q?(a.bindFramebuffer(P,Q),d[P]=Q,P===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=Q),P===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ot(P,Q){let q=g,ht=!1;if(P){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));const ot=P.textures;if(q.length!==ot.length||q[0]!==a.COLOR_ATTACHMENT0){for(let lt=0,Lt=ot.length;lt<Lt;lt++)q[lt]=a.COLOR_ATTACHMENT0+lt;q.length=ot.length,ht=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,ht=!0);ht&&a.drawBuffers(q)}function le(P){return v!==P?(a.useProgram(P),v=P,!0):!1}const he={[Un]:a.FUNC_ADD,[th]:a.FUNC_SUBTRACT,[eh]:a.FUNC_REVERSE_SUBTRACT};he[ih]=a.MIN,he[nh]=a.MAX;const Zt={[sh]:a.ZERO,[ah]:a.ONE,[oh]:a.SRC_COLOR,[tc]:a.SRC_ALPHA,[uh]:a.SRC_ALPHA_SATURATE,[hh]:a.DST_COLOR,[lh]:a.DST_ALPHA,[rh]:a.ONE_MINUS_SRC_COLOR,[ec]:a.ONE_MINUS_SRC_ALPHA,[dh]:a.ONE_MINUS_DST_COLOR,[ch]:a.ONE_MINUS_DST_ALPHA,[fh]:a.CONSTANT_COLOR,[ph]:a.ONE_MINUS_CONSTANT_COLOR,[mh]:a.CONSTANT_ALPHA,[gh]:a.ONE_MINUS_CONSTANT_ALPHA};function Fe(P,Q,q,ht,ot,lt,Lt,Xt,at,It){if(P===hn){m===!0&&(Ht(a.BLEND),m=!1);return}if(m===!1&&(Mt(a.BLEND),m=!0),P!==jc){if(P!==p||It!==C){if((_!==Un||T!==Un)&&(a.blendEquation(a.FUNC_ADD),_=Un,T=Un),It)switch(P){case Fn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ui:a.blendFunc(a.ONE,a.ONE);break;case Wr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Xr:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:se("WebGLState: Invalid blending: ",P);break}else switch(P){case Fn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ui:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Wr:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xr:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",P);break}w=null,M=null,E=null,x=null,b.set(0,0,0),D=0,p=P,C=It}return}ot=ot||Q,lt=lt||q,Lt=Lt||ht,(Q!==_||ot!==T)&&(a.blendEquationSeparate(he[Q],he[ot]),_=Q,T=ot),(q!==w||ht!==M||lt!==E||Lt!==x)&&(a.blendFuncSeparate(Zt[q],Zt[ht],Zt[lt],Zt[Lt]),w=q,M=ht,E=lt,x=Lt),(Xt.equals(b)===!1||at!==D)&&(a.blendColor(Xt.r,Xt.g,Xt.b,at),b.copy(Xt),D=at),p=P,C=!1}function Ce(P,Q){P.side===Me?Ht(a.CULL_FACE):Mt(a.CULL_FACE);let q=P.side===Xe;Q&&(q=!q),Je(q),P.blending===Fn&&P.transparent===!1?Fe(hn):Fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const ht=P.stencilWrite;r.setTest(ht),ht&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),De(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Mt(a.SAMPLE_ALPHA_TO_COVERAGE):Ht(a.SAMPLE_ALPHA_TO_COVERAGE)}function Je(P){N!==P&&(P?a.frontFace(a.CW):a.frontFace(a.CCW),N=P)}function xe(P){P!==Jc?(Mt(a.CULL_FACE),P!==F&&(P===Vr?a.cullFace(a.BACK):P===Qc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ht(a.CULL_FACE),F=P}function yi(P){P!==W&&(G&&a.lineWidth(P),W=P)}function De(P,Q,q){P?(Mt(a.POLYGON_OFFSET_FILL),(L!==Q||H!==q)&&(L=Q,H=q,o.getReversed()&&(Q=-Q,q=-q),a.polygonOffset(Q,q))):Ht(a.POLYGON_OFFSET_FILL)}function oi(P){P?Mt(a.SCISSOR_TEST):Ht(a.SCISSOR_TEST)}function ri(P){P===void 0&&(P=a.TEXTURE0+Z-1),et!==P&&(a.activeTexture(P),et=P)}function li(P,Q,q){q===void 0&&(et===null?q=a.TEXTURE0+Z-1:q=et);let ht=it[q];ht===void 0&&(ht={type:void 0,texture:void 0},it[q]=ht),(ht.type!==P||ht.texture!==Q)&&(et!==q&&(a.activeTexture(q),et=q),a.bindTexture(P,Q||Nt[P]),ht.type=P,ht.texture=Q)}function O(){const P=it[et];P!==void 0&&P.type!==void 0&&(a.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ci(){try{a.compressedTexImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function pe(){try{a.compressedTexImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function me(){try{a.texSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function mt(){try{a.texSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function Pe(){try{a.compressedTexSubImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function Ut(){try{a.compressedTexSubImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function Bt(){try{a.texStorage2D(...arguments)}catch(P){se("WebGLState:",P)}}function A(){try{a.texStorage3D(...arguments)}catch(P){se("WebGLState:",P)}}function y(){try{a.texImage2D(...arguments)}catch(P){se("WebGLState:",P)}}function z(){try{a.texImage3D(...arguments)}catch(P){se("WebGLState:",P)}}function nt(P){return u[P]!==void 0?u[P]:a.getParameter(P)}function j(P,Q){u[P]!==Q&&(a.pixelStorei(P,Q),u[P]=Q)}function rt(P){J.equals(P)===!1&&(a.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ut(P){_t.equals(P)===!1&&(a.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function $(P,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let ht=q.get(P);ht===void 0&&(ht=a.getUniformBlockIndex(Q,P.name),a.uniformBlockBinding(Q,ht,ht),q.set(P,ht))}function K(P,Q,q){const ot=c.get(Q).get(P);l[ot]!==q&&(a.bindBufferBase(a.UNIFORM_BUFFER,ot,q),l[ot]=q)}function ct(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,it={},d={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,M=null,T=null,E=null,x=null,b=new vt(0,0,0),D=0,C=!1,N=null,F=null,W=null,L=null,H=null,J.set(0,0,a.canvas.width,a.canvas.height),_t.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Mt,disable:Ht,bindFramebuffer:be,drawBuffers:Ot,useProgram:le,setBlending:Fe,setMaterial:Ce,setFlipSided:Je,setCullFace:xe,setLineWidth:yi,setPolygonOffset:De,setScissorTest:oi,activeTexture:ri,bindTexture:li,unbindTexture:O,compressedTexImage2D:ci,compressedTexImage3D:pe,texImage2D:y,texImage3D:z,pixelStorei:j,getParameter:nt,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Bt,texStorage3D:A,texSubImage2D:me,texSubImage3D:mt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ut,scissor:rt,viewport:ut,reset:ct}}function i0(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return m?new OffscreenCanvas(A,y):fa("canvas")}function _(A,y,z){let nt=1;const j=Bt(A);if((j.width>z||j.height>z)&&(nt=z/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const rt=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);d===void 0&&(d=p(rt,ut));const $=y?p(rt,ut):d;return $.width=rt,$.height=ut,$.getContext("2d").drawImage(A,0,0,rt,ut),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ut+")."),$}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.generateMipmaps}function M(A){a.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?a.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function E(A,y,z,nt,j,rt=!1){if(A!==null){if(a[A]!==void 0)return a[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===a.RED&&(z===a.FLOAT&&($=a.R32F),z===a.HALF_FLOAT&&($=a.R16F),z===a.UNSIGNED_BYTE&&($=a.R8),z===a.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),z===a.SHORT&&ut&&($=ut.R16_SNORM_EXT)),y===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.R8UI),z===a.UNSIGNED_SHORT&&($=a.R16UI),z===a.UNSIGNED_INT&&($=a.R32UI),z===a.BYTE&&($=a.R8I),z===a.SHORT&&($=a.R16I),z===a.INT&&($=a.R32I)),y===a.RG&&(z===a.FLOAT&&($=a.RG32F),z===a.HALF_FLOAT&&($=a.RG16F),z===a.UNSIGNED_BYTE&&($=a.RG8),z===a.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),z===a.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),y===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RG8UI),z===a.UNSIGNED_SHORT&&($=a.RG16UI),z===a.UNSIGNED_INT&&($=a.RG32UI),z===a.BYTE&&($=a.RG8I),z===a.SHORT&&($=a.RG16I),z===a.INT&&($=a.RG32I)),y===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGB8UI),z===a.UNSIGNED_SHORT&&($=a.RGB16UI),z===a.UNSIGNED_INT&&($=a.RGB32UI),z===a.BYTE&&($=a.RGB8I),z===a.SHORT&&($=a.RGB16I),z===a.INT&&($=a.RGB32I)),y===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGBA8UI),z===a.UNSIGNED_SHORT&&($=a.RGBA16UI),z===a.UNSIGNED_INT&&($=a.RGBA32UI),z===a.BYTE&&($=a.RGBA8I),z===a.SHORT&&($=a.RGBA16I),z===a.INT&&($=a.RGBA32I)),y===a.RGB&&(z===a.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),z===a.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),z===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),z===a.UNSIGNED_INT_10F_11F_11F_REV&&($=a.R11F_G11F_B10F)),y===a.RGBA){const K=rt?ua:jt.getTransfer(j);z===a.FLOAT&&($=a.RGBA32F),z===a.HALF_FLOAT&&($=a.RGBA16F),z===a.UNSIGNED_BYTE&&($=K===re?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),z===a.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),z===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,y){let z;return A?y===null||y===Ri||y===kn?z=a.DEPTH24_STENCIL8:y===vi?z=a.DEPTH32F_STENCIL8:y===fs&&(z=a.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===kn?z=a.DEPTH_COMPONENT24:y===vi?z=a.DEPTH_COMPONENT32F:y===fs&&(z=a.DEPTH_COMPONENT16),z}function b(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ze&&A.minFilter!==Qe?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){const y=new WeakRef(A);i.get(A).__ref=y,g.add(y),v.register(A,y,y)}function C(A){const y=i.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function N(A){W(A.target)}function F(A){L(A.target)}function W(A){A.removeEventListener("dispose",N),C(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",F),C(A),st(A)}function H(){for(const A of g){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):W(y))}g.clear(),u.clear()}function Z(A){const y=i.get(A);if(y.__webglInit===void 0)return;const z=A.source,nt=f.get(z);if(nt){const j=nt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(nt).length===0&&f.delete(z)}i.remove(A)}function G(A){const y=i.get(A);a.deleteTexture(y.__webglTexture);const z=A.source,nt=f.get(z);delete nt[y.__cacheKey],o.memory.textures--}function st(A){const y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&W(z),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let rt=0;rt<y.__webglFramebuffer[j].length;rt++)a.deleteFramebuffer(y.__webglFramebuffer[j][rt]);else a.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)a.deleteFramebuffer(y.__webglFramebuffer[j]);else a.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&a.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&a.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&a.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const nt=A.textures;for(let j=0,rt=nt.length;j<rt;j++){const ut=i.get(nt[j]);ut.__webglTexture&&(a.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(nt[j])}i.remove(A)}let Y=0;function et(){Y=0}function it(){return Y}function Rt(A){Y=A}function kt(){const A=Y;return A>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,A}function J(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function _t(A,y){const z=i.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const nt=A.image;if(nt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+y)}function bt(A,y){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ce(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+y)}function Nt(A,y){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ce(z,A,y);return}e.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+y)}function Mt(A,y){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Je(z,A,y);return}e.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+y)}const Ht={[la]:a.REPEAT,[Ti]:a.CLAMP_TO_EDGE,[vo]:a.MIRRORED_REPEAT},be={[ze]:a.NEAREST,[vh]:a.NEAREST_MIPMAP_NEAREST,[bs]:a.NEAREST_MIPMAP_LINEAR,[Qe]:a.LINEAR,[Da]:a.LINEAR_MIPMAP_NEAREST,[Ki]:a.LINEAR_MIPMAP_LINEAR},Ot={[wh]:a.NEVER,[uc]:a.ALWAYS,[bh]:a.LESS,[hc]:a.LEQUAL,[Eh]:a.EQUAL,[dc]:a.GEQUAL,[Th]:a.GREATER,[Ah]:a.NOTEQUAL};function le(A,y){if(y.type===vi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Qe||y.magFilter===Da||y.magFilter===bs||y.magFilter===Ki||y.minFilter===Qe||y.minFilter===Da||y.minFilter===bs||y.minFilter===Ki)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(A,a.TEXTURE_WRAP_S,Ht[y.wrapS]),a.texParameteri(A,a.TEXTURE_WRAP_T,Ht[y.wrapT]),(A===a.TEXTURE_3D||A===a.TEXTURE_2D_ARRAY)&&a.texParameteri(A,a.TEXTURE_WRAP_R,Ht[y.wrapR]),a.texParameteri(A,a.TEXTURE_MAG_FILTER,be[y.magFilter]),a.texParameteri(A,a.TEXTURE_MIN_FILTER,be[y.minFilter]),y.compareFunction&&(a.texParameteri(A,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(A,a.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ze||y.minFilter!==bs&&y.minFilter!==Ki||y.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");a.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function he(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),D(y));const nt=y.source;let j=f.get(nt);j===void 0&&(j={},f.set(nt,j));const rt=J(y);if(rt!==A.__cacheKey){j[rt]===void 0&&(j[rt]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[rt].usedTimes++;const ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&G(y)),A.__cacheKey=rt,A.__webglTexture=j[rt].texture}return z}function Zt(A,y,z){return Math.floor(Math.floor(A/z)/y)}function Fe(A,y,z,nt){const rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,y.width,y.height,z,nt,y.data);else{rt.sort((P,Q)=>P.start-Q.start);let ut=0;for(let P=1;P<rt.length;P++){const Q=rt[ut],q=rt[P],ht=Q.start+Q.count,ot=Zt(q.start,y.width,4),lt=Zt(Q.start,y.width,4);q.start<=ht+1&&ot===lt&&Zt(q.start+q.count-1,y.width,4)===ot?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++ut,rt[ut]=q)}rt.length=ut+1;const $=e.getParameter(a.UNPACK_ROW_LENGTH),K=e.getParameter(a.UNPACK_SKIP_PIXELS),ct=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,y.width);for(let P=0,Q=rt.length;P<Q;P++){const q=rt[P],ht=Math.floor(q.start/4),ot=Math.ceil(q.count/4),lt=ht%y.width,Lt=Math.floor(ht/y.width),Xt=ot,at=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(a.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(a.TEXTURE_2D,0,lt,Lt,Xt,at,z,nt,y.data)}A.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,$),e.pixelStorei(a.UNPACK_SKIP_PIXELS,K),e.pixelStorei(a.UNPACK_SKIP_ROWS,ct)}}function Ce(A,y,z){let nt=a.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=a.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=a.TEXTURE_3D);const j=he(A,y),rt=y.source;e.bindTexture(nt,A.__webglTexture,a.TEXTURE0+z);const ut=i.get(rt);if(rt.version!==ut.__version||j===!0){if(e.activeTexture(a.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const at=jt.getPrimaries(jt.workingColorSpace),It=y.colorSpace===Zi?null:jt.getPrimaries(y.colorSpace),Wt=y.colorSpace===Zi||at===It?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment);let K=_(y.image,!1,n.maxTextureSize);K=Ut(y,K);const ct=s.convert(y.format,y.colorSpace),P=s.convert(y.type);let Q=E(y.internalFormat,ct,P,y.normalized,y.colorSpace,y.isVideoTexture);le(nt,y);let q;const ht=y.mipmaps,ot=y.isVideoTexture!==!0,lt=ut.__version===void 0||j===!0,Lt=rt.dataReady,Xt=b(y,K);if(y.isDepthTexture)Q=x(y.format===Ji,y.type),lt&&(ot?e.texStorage2D(a.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(a.TEXTURE_2D,0,Q,K.width,K.height,0,ct,P,null));else if(y.isDataTexture)if(ht.length>0){ot&&lt&&e.texStorage2D(a.TEXTURE_2D,Xt,Q,ht[0].width,ht[0].height);for(let at=0,It=ht.length;at<It;at++)q=ht[at],ot?Lt&&e.texSubImage2D(a.TEXTURE_2D,at,0,0,q.width,q.height,ct,P,q.data):e.texImage2D(a.TEXTURE_2D,at,Q,q.width,q.height,0,ct,P,q.data);y.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(a.TEXTURE_2D,Xt,Q,K.width,K.height),Lt&&Fe(y,K,ct,P)):e.texImage2D(a.TEXTURE_2D,0,Q,K.width,K.height,0,ct,P,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Xt,Q,ht[0].width,ht[0].height,K.depth);for(let at=0,It=ht.length;at<It;at++)if(q=ht[at],y.format!==Ai)if(ct!==null)if(ot){if(Lt)if(y.layerUpdates.size>0){const Wt=bl(q.width,q.height,y.format,y.type);for(const gt of y.layerUpdates){const ce=q.data.subarray(gt*Wt/q.data.BYTES_PER_ELEMENT,(gt+1)*Wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,at,0,0,gt,q.width,q.height,1,ct,ce)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,K.depth,ct,q.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,at,Q,q.width,q.height,K.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Lt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,K.depth,ct,P,q.data):e.texImage3D(a.TEXTURE_2D_ARRAY,at,Q,q.width,q.height,K.depth,0,ct,P,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(a.TEXTURE_2D,Xt,Q,ht[0].width,ht[0].height);for(let at=0,It=ht.length;at<It;at++)q=ht[at],y.format!==Ai?ct!==null?ot?Lt&&e.compressedTexSubImage2D(a.TEXTURE_2D,at,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(a.TEXTURE_2D,at,Q,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Lt&&e.texSubImage2D(a.TEXTURE_2D,at,0,0,q.width,q.height,ct,P,q.data):e.texImage2D(a.TEXTURE_2D,at,Q,q.width,q.height,0,ct,P,q.data)}else if(y.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Xt,Q,K.width,K.height,K.depth),Lt)if(y.layerUpdates.size>0){const at=bl(K.width,K.height,y.format,y.type);for(const It of y.layerUpdates){const Wt=K.data.subarray(It*at/K.data.BYTES_PER_ELEMENT,(It+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,It,K.width,K.height,1,ct,P,Wt)}y.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,P,K.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ct,P,K.data);else if(y.isData3DTexture)ot?(lt&&e.texStorage3D(a.TEXTURE_3D,Xt,Q,K.width,K.height,K.depth),Lt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,P,K.data)):e.texImage3D(a.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ct,P,K.data);else if(y.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(a.TEXTURE_2D,Xt,Q,K.width,K.height);else{let at=K.width,It=K.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(a.TEXTURE_2D,Wt,Q,at,It,0,ct,P,null),at>>=1,It>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in a){const at=a.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),K.parentNode!==at){at.appendChild(K),u.add(y),at.onpaint=It=>{const Wt=It.changedElements;for(const gt of u)Wt.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,K);else{const Wt=a.RGBA,gt=a.RGBA,ce=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,Wt,gt,ce,K)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ot&&lt){const at=Bt(ht[0]);e.texStorage2D(a.TEXTURE_2D,Xt,Q,at.width,at.height)}for(let at=0,It=ht.length;at<It;at++)q=ht[at],ot?Lt&&e.texSubImage2D(a.TEXTURE_2D,at,0,0,ct,P,q):e.texImage2D(a.TEXTURE_2D,at,Q,ct,P,q);y.generateMipmaps=!1}else if(ot){if(lt){const at=Bt(K);e.texStorage2D(a.TEXTURE_2D,Xt,Q,at.width,at.height)}Lt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,ct,P,K)}else e.texImage2D(a.TEXTURE_2D,0,Q,ct,P,K);w(y)&&y.mipmapsAutoUpdate===!0&&M(nt),ut.__version=rt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Je(A,y,z){if(y.image.length!==6)return;const nt=he(A,y),j=y.source;e.bindTexture(a.TEXTURE_CUBE_MAP,A.__webglTexture,a.TEXTURE0+z);const rt=i.get(j);if(j.version!==rt.__version||nt===!0){e.activeTexture(a.TEXTURE0+z);const ut=jt.getPrimaries(jt.workingColorSpace),$=y.colorSpace===Zi?null:jt.getPrimaries(y.colorSpace),K=y.colorSpace===Zi||ut===$?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ct=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let gt=0;gt<6;gt++)!ct&&!P?Q[gt]=_(y.image[gt],!0,n.maxCubemapSize):Q[gt]=P?y.image[gt].image:y.image[gt],Q[gt]=Ut(y,Q[gt]);const q=Q[0],ht=s.convert(y.format,y.colorSpace),ot=s.convert(y.type);let lt=E(y.internalFormat,ht,ot,y.normalized,y.colorSpace);const Lt=y.isVideoTexture!==!0,Xt=rt.__version===void 0||nt===!0,at=j.dataReady;let It=b(y,q);le(a.TEXTURE_CUBE_MAP,y);let Wt;if(y.isDepthTexture){if(lt=x(y.format===Ji,y.type),Xt)if(Lt)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,lt,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,q.width,q.height,0,ht,ot,null)}else if(ct){Lt&&Xt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,It,lt,q.width,q.height);for(let gt=0;gt<6;gt++){Wt=Q[gt].mipmaps;for(let ce=0;ce<Wt.length;ce++){const Ne=Wt[ce];y.format!==Ai?ht!==null?Lt?at&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Ne.width,Ne.height,ht,Ne.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,lt,Ne.width,Ne.height,0,Ne.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Ne.width,Ne.height,ht,ot,Ne.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,lt,Ne.width,Ne.height,0,ht,ot,Ne.data)}}}else{if(Wt=y.mipmaps,Lt&&Xt){Wt.length>0&&It++;const gt=Bt(Q[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,It,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(P){Lt?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Q[gt].width,Q[gt].height,ht,ot,Q[gt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,Q[gt].width,Q[gt].height,0,ht,ot,Q[gt].data);for(let ce=0;ce<Wt.length;ce++){const zi=Wt[ce].image[gt].image;Lt?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,zi.width,zi.height,ht,ot,zi.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,lt,zi.width,zi.height,0,ht,ot,zi.data)}}else{Lt?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ht,ot,Q[gt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,ht,ot,Q[gt]);for(let ce=0;ce<Wt.length;ce++){const Ne=Wt[ce];Lt?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,ht,ot,Ne.image[gt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,lt,ht,ot,Ne.image[gt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(a.TEXTURE_CUBE_MAP),rt.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function xe(A,y,z,nt,j,rt){const ut=s.convert(z.format,z.colorSpace),$=s.convert(z.type),K=E(z.internalFormat,ut,$,z.normalized,z.colorSpace),ct=i.get(y),P=i.get(z);if(P.__renderTarget=y,!ct.__hasExternalTextures){const Q=Math.max(1,y.width>>rt),q=Math.max(1,y.height>>rt);j===a.TEXTURE_3D||j===a.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,K,Q,q,y.depth,0,ut,$,null):e.texImage2D(j,rt,K,Q,q,0,ut,$,null)}e.bindFramebuffer(a.FRAMEBUFFER,A),mt(y)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,nt,j,P.__webglTexture,0,me(y)):(j===a.TEXTURE_2D||j>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,nt,j,P.__webglTexture,rt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function yi(A,y,z){if(a.bindRenderbuffer(a.RENDERBUFFER,A),y.depthBuffer){const nt=y.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,rt=x(y.stencilBuffer,j),ut=y.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;mt(y)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,me(y),rt,y.width,y.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,me(y),rt,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,rt,y.width,y.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,ut,a.RENDERBUFFER,A)}else{const nt=y.textures;for(let j=0;j<nt.length;j++){const rt=nt[j],ut=s.convert(rt.format,rt.colorSpace),$=s.convert(rt.type),K=E(rt.internalFormat,ut,$,rt.normalized,rt.colorSpace);mt(y)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,me(y),K,y.width,y.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,me(y),K,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,K,y.width,y.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function De(A,y,z){const nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(y.depthTexture);j.__renderTarget=y;const rt=nt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||rt.width!==y.width||rt.height!==y.height)&&(rt.width=y.width,rt.height=y.height,y.depthTexture.needsUpdate=!0),nt?Mt(y.depthTexture,0):_t(y.depthTexture,0);const ut=j.__webglTexture,$=me(y),K=nt?a.TEXTURE_CUBE_MAP_POSITIVE_X+z:a.TEXTURE_2D,ct=y.depthTexture.format===Ji?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(y.depthTexture.format===ji)mt(y)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ct,K,ut,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,ct,K,ut,0);else if(y.depthTexture.format===Ji)mt(y)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ct,K,ut,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,ct,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(A){const y=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const nt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)De(y.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?De(y.__webglFramebuffer[0],A,0):De(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=a.createRenderbuffer(),yi(y.__webglDepthbuffer[nt],A,!1);else{const j=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer[nt];a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=a.createRenderbuffer(),yi(y.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,rt),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,rt)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function ri(A,y,z){const nt=i.get(A);y!==void 0&&xe(nt.__webglFramebuffer,A,A.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&oi(A)}function li(A){const y=A.texture,z=i.get(A),nt=i.get(y);A.addEventListener("dispose",F),D(A);const j=A.textures,rt=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=a.createTexture()),nt.__version=y.version,o.memory.textures++),rt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[$][K]=a.createFramebuffer()}else z.__webglFramebuffer[$]=a.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(ut)for(let $=0,K=j.length;$<K;$++){const ct=i.get(j[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=a.createTexture(),o.memory.textures++)}if(A.samples>0&&mt(A)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){const K=j[$];z.__webglColorRenderbuffer[$]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const ct=s.convert(K.format,K.colorSpace),P=s.convert(K.type),Q=E(K.internalFormat,ct,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=me(A);a.renderbufferStorageMultisample(a.RENDERBUFFER,q,Q,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.RENDERBUFFER,z.__webglColorRenderbuffer[$])}a.bindRenderbuffer(a.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),yi(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(rt){e.bindTexture(a.TEXTURE_CUBE_MAP,nt.__webglTexture),le(a.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)xe(z.__webglFramebuffer[$][K],A,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else xe(z.__webglFramebuffer[$],A,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(y)?M(a.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=j.length;$<K;$++){const ct=j[$],P=i.get(ct);let Q=a.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(Q,P.__webglTexture),le(Q,ct),xe(z.__webglFramebuffer,A,ct,a.COLOR_ATTACHMENT0+$,Q,0),w(ct)&&M(Q)}e.unbindTexture()}else{let $=a.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),le($,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)xe(z.__webglFramebuffer[K],A,y,a.COLOR_ATTACHMENT0,$,K);else xe(z.__webglFramebuffer,A,y,a.COLOR_ATTACHMENT0,$,0);w(y)?M($):y.mipmaps.length>0&&a.texParameteri($,a.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&oi(A)}function O(A){const y=A.textures;for(let z=0,nt=y.length;z<nt;z++){const j=y[z];if(w(j)&&j.mipmapsAutoUpdate===!0){const rt=T(A),ut=i.get(j).__webglTexture;e.bindTexture(rt,ut),M(rt),e.unbindTexture()}}}const ci=[];function pe(A){if(A.samples>0){if(mt(A)===!1){const y=A.textures,z=A.width,nt=A.height;let j=a.COLOR_BUFFER_BIT;const rt=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ut=i.get(A),$=y.length>1;if($)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(a.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,ut.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=a.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=a.STENCIL_BUFFER_BIT)),$){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);const P=i.get(y[ct]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,P,0)}a.blitFramebuffer(0,0,z,nt,0,0,z,nt,j,a.NEAREST),l===!0&&(ci.length=0,ci.push(a.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ci.push(rt),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ci))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(a.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);const P=i.get(y[ct]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,ut.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,P,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(n.maxSamples,A.samples)}function mt(A){const y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(A){const y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ut(A,y){const z=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==da&&z!==Zi&&(jt.getTransfer(z)===re?(nt!==Ai||j!==ai)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",z)),y}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=et,this.getTextureUnits=it,this.setTextureUnits=Rt,this.setTexture2D=_t,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=ri,this.setupRenderTarget=li,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=mt,this.dispose=H}function n0(a,t){function e(i,n=Zi){let s;const o=jt.getTransfer(n);if(i===ai)return a.UNSIGNED_BYTE;if(i===ur)return a.UNSIGNED_SHORT_4_4_4_4;if(i===fr)return a.UNSIGNED_SHORT_5_5_5_1;if(i===oc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===rc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===sc)return a.BYTE;if(i===ac)return a.SHORT;if(i===fs)return a.UNSIGNED_SHORT;if(i===dr)return a.INT;if(i===Ri)return a.UNSIGNED_INT;if(i===vi)return a.FLOAT;if(i===je)return a.HALF_FLOAT;if(i===lc)return a.ALPHA;if(i===cc)return a.RGB;if(i===Ai)return a.RGBA;if(i===ji)return a.DEPTH_COMPONENT;if(i===Ji)return a.DEPTH_STENCIL;if(i===pr)return a.RED;if(i===mr)return a.RED_INTEGER;if(i===un)return a.RG;if(i===gr)return a.RG_INTEGER;if(i===xr)return a.RGBA_INTEGER;if(i===ea||i===ia||i===na||i===sa)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===So||i===wo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===So)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===Eo||i===To||i===Ao||i===Ro||i===ca||i===Co)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bo||i===Eo)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===To)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return s.COMPRESSED_R11_EAC;if(i===Ro)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return s.COMPRESSED_RG11_EAC;if(i===Co)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Po||i===Lo||i===Io||i===Do||i===No||i===Uo||i===Oo||i===Fo||i===Bo||i===zo||i===ko||i===Go||i===Ho||i===Vo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Po)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ko)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===Xo||i===qo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Wo)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yo||i===$o||i===ha||i===Zo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`;class o0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ac(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ke({vertexShader:s0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r0 extends fn{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new o0,p={},_=e.getContextAttributes();let w=null,M=null;const T=[],E=[],x=new Pt;let b=null,D=null;const C=new si;C.viewport=new ve;const N=new si;N.viewport=new ve;const F=[C,N],W=new gd;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=T[J];return _t===void 0&&(_t=new Ha,T[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=T[J];return _t===void 0&&(_t=new Ha,T[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=T[J];return _t===void 0&&(_t=new Ha,T[J]=_t),_t.getHandSpace()};function Z(J){const _t=E.indexOf(J.inputSource);if(_t===-1)return;const bt=T[_t];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||o),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",st);for(let J=0;J<T.length;J++){const _t=E[J];_t!==null&&(E[J]=null,T[J].disconnect(_t))}L=null,H=null,m.reset();for(const J in p)delete p[J];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,M=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){const J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){r=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?Ji:ji,Nt=_.stencil?kn:Ri);const Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ht),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ti(d.textureWidth,d.textureHeight,{format:Ai,type:ai,depthTexture:new Hn(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ti(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),kt.setContext(n),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(J){for(let _t=0;_t<J.removed.length;_t++){const bt=J.removed[_t],Nt=E.indexOf(bt);Nt>=0&&(E[Nt]=null,T[Nt].disconnect(bt))}for(let _t=0;_t<J.added.length;_t++){const bt=J.added[_t];let Nt=E.indexOf(bt);if(Nt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=E.length){E.push(bt),Nt=Ht;break}else if(E[Ht]===null){E[Ht]=bt,Nt=Ht;break}if(Nt===-1)break}const Mt=T[Nt];Mt&&Mt.connect(bt)}}function Y(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let _t=J.near,bt=J.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),W.near=N.near=C.near=_t,W.far=N.far=C.far=bt,(L!==W.near||H!==W.far)&&(n.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,H=W.far),W.layers.mask=J.layers.mask|6,C.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const Nt=J.parent,Mt=W.cameras;Y(W,Nt);for(let Ht=0;Ht<Mt.length;Ht++)Y(Mt[Ht],Nt);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),et(J,W,Nt)};function et(J,_t,bt){bt===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ma*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(J){return p[J]};let it=null;function Rt(J,_t){if(h=_t.getViewerPose(c||o),g=_t,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;bt.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let Ot=0;Ot<bt.length;Ot++){const le=bt[Ot];let he=null;if(f!==null)he=f.getViewport(le);else{const Fe=u.getViewSubImage(d,le);he=Fe.viewport,Ot===0&&(t.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(M))}let Zt=F[Ot];Zt===void 0&&(Zt=new si,Zt.layers.enable(Ot),Zt.viewport=new ve,F[Ot]=Zt),Zt.matrix.fromArray(le.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(le.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(he.x,he.y,he.width,he.height),Ot===0&&(W.matrix.copy(Zt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(Zt)}const Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ot=u.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,n.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<bt.length;Ot++){const le=bt[Ot].camera;if(le){let he=p[le];he||(he=new Ac,p[le]=he);const Zt=u.getCameraImage(le);he.sourceTexture=Zt}}}}for(let bt=0;bt<T.length;bt++){const Nt=E[bt],Mt=T[bt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,_t,c||o)}it&&it(J,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}const kt=new Lc;kt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}}const l0=new ie,Gc=new zt;Gc.set(-1,0,0,0,1,0,0,0,1);function c0(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rc(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(l0.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gc),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function h0(a,t,e,i){let n={},s={};function o(_,w){const M=w.program;i.uniformBlockBinding(_,M,n[_.id])}function r(_,w){let M=n[_.id];M===void 0&&(g(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",m));const T=w.program;i.updateUBOMapping(_,T);const E=t.render.frame;s[_.id]!==E&&(c(_),s[_.id]=E)}function l(_){const w=a.createBuffer(),M=_.__size,T=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,w),a.bufferData(a.UNIFORM_BUFFER,M,T),a.bindBuffer(a.UNIFORM_BUFFER,null),w}function c(_){const w=n[_.id],M=_.uniforms,T=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,w);for(let E=0,x=M.length;E<x;E++){const b=M[E];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],E,D,T);else h(b,E,0,T)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h(_,w,M,T){if(d(_,w,M,T)===!0){const E=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){const C=x[D],N=v(C,!0);u(C,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,E,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function d(_,w,M,T){const E=_.value,x=w+"_"+M;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const b=T[x];let D=!1;for(let C=0;C<E.length;C++)f(E[C],b,C)===!0&&(D=!0);return D}return f(E,T,x)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{const T=w[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){const w=_.uniforms;let M=0;const T=16;for(let x=0,b=w.length;x<b;x++){const D=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,N=D.length;C<N;C++){const F=D[C],W=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(w[x])||Array.isArray(F.value);let H=M;for(let G=0,st=W.length;G<st;G++){const Y=W[G],et=v(Y,L),it=M%T,Rt=it%et.boundary,kt=it+Rt;M+=Rt,kt!==0&&T-kt<et.storage&&(M+=T-kt),G===0&&(H=M),M+=et.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_,w){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const w=_.target;w.removeEventListener("dispose",m),a.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function p(){for(const _ in n)a.deleteBuffer(n[_]);n={},s={}}return{bind:o,update:r,dispose:p}}const d0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function u0(){return wi===null&&(wi=new bc(d0,16,16,un,je),wi.name="DFG_LUT",wi.minFilter=Qe,wi.magFilter=Qe,wi.wrapS=Ti,wi.wrapT=Ti,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class f0{constructor(t={}){const{canvas:e=Ch(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ai}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const v=f,m=new Set([xr,gr,mr]),p=new Set([ai,Ri,fs,kn,ur,fr]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const x=[],b=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,F=null,W=null,L=null,H=null;this._outputColorSpace=ni;let Z=0,G=0,st=null,Y=-1,et=null;const it=new ve,Rt=new ve;let kt=null;const J=new vt(0);let _t=0,bt=e.width,Nt=e.height,Mt=1,Ht=null,be=null;const Ot=new ve(0,0,bt,Nt),le=new ve(0,0,bt,Nt);let he=!1;const Zt=new xs,Fe=new Mr;let Ce=!1,Je=!1;const xe=new ie,yi=new R,De=new ve,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ri=!1;function li(){return st===null?Mt:1}let O=i;function ci(S,I){return e.getContext(S,I)}let pe,me,mt,Pe,Ut,Bt,A,y,z,nt,j,rt,ut,$,K,ct,P,Q,q,ht,ot,lt,Lt;try{const S={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sr}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){const I="webgl2";if(O=ci(I,S),O===null)throw ci(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(S){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),se("WebGLRenderer: "+S.message),S}function Xt(){pe=new gp(O),pe.init(),ot=new n0(O,pe),me=new ap(O,pe,t,ot),mt=new e0(O,pe),me.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),W=O.createFramebuffer(),L=O.createFramebuffer(),H=O.createFramebuffer(),Pe=new vp(O),Ut=new Gm,Bt=new i0(O,pe,mt,Ut,me,ot,Pe),A=new mp(C),y=new Md(O),lt=new np(O,y),z=new xp(O,y,Pe,lt),nt=new yp(O,z,y,lt,Pe),Q=new Mp(O,me,Bt),K=new op(Ut),j=new km(C,A,pe,me,lt,K),rt=new c0(C,Ut),ut=new Vm,$=new Zm(pe),P=new ip(C,A,mt,nt,g,l),ct=new t0(C,nt,me),Lt=new h0(O,Pe,me,mt),q=new sp(O,pe,Pe),ht=new _p(O,pe,Pe),Pe.programs=j.programs,C.capabilities=me,C.extensions=pe,C.properties=Ut,C.renderLists=ut,C.shadowMap=ct,C.state=mt,C.info=Pe}v!==ai&&(D=new wp(v,e.width,e.height,r,n,s));const at=new r0(C,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(S){S!==void 0&&(Mt=S,this.setSize(bt,Nt,!1))},this.getSize=function(S){return S.set(bt,Nt)},this.setSize=function(S,I,V=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=S,Nt=I,e.width=Math.floor(S*Mt),e.height=Math.floor(I*Mt),V===!0&&(e.style.width=S+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(bt*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(S,I,V){bt=S,Nt=I,Mt=V,e.width=Math.floor(S*V),e.height=Math.floor(I*V),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(v===ai){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(Ot)},this.setViewport=function(S,I,V,B){S.isVector4?Ot.set(S.x,S.y,S.z,S.w):Ot.set(S,I,V,B),mt.viewport(it.copy(Ot).multiplyScalar(li()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,I,V,B){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,I,V,B),mt.scissor(Rt.copy(le).multiplyScalar(li()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){mt.setScissorTest(he=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){be=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,V=!0){let B=0;if(S){let k=!1;if(st!==null){const ft=st.texture.format;k=m.has(ft)}if(k){const ft=st.texture.type,St=p.has(ft),dt=P.getClearColor(),yt=P.getClearAlpha(),Ct=dt.r,Gt=dt.g,Kt=dt.b;St?(_[0]=Ct,_[1]=Gt,_[2]=Kt,_[3]=yt,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=Ct,w[1]=Gt,w[2]=Kt,w[3]=yt,O.clearBufferiv(O.COLOR,0,w))}else B|=O.COLOR_BUFFER_BIT}I&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P.dispose(),ut.dispose(),$.dispose(),Bt.dispose(),Ut.dispose(),A.dispose(),nt.dispose(),z.dispose(),lt.dispose(),Lt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",Dr),at.removeEventListener("sessionend",Nr),nn.stop()};function It(S){S.preventDefault(),pa("WebGLRenderer: Context Lost."),N=!0}function Wt(){pa("WebGLRenderer: Context Restored."),N=!1;const S=Pe.autoReset,I=ct.enabled,V=ct.autoUpdate,B=ct.needsUpdate,k=ct.type;Xt(),Pe.autoReset=S,ct.enabled=I,ct.autoUpdate=V,ct.needsUpdate=B,ct.type=k}function gt(S){se("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ce(S){const I=S.target;I.removeEventListener("dispose",ce),Ne(I)}function Ne(S){zi(S),Ut.remove(S)}function zi(S){const I=Ut.get(S).programs;I!==void 0&&(I.forEach(function(V){j.releaseProgram(V)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,V,B,k,ft){I===null&&(I=oi);const St=k.isMesh&&k.matrixWorld.determinantAffine()<0,dt=$c(S,I,V,B,k);mt.setMaterial(B,St);let yt=V.index,Ct=1;if(B.wireframe===!0){if(yt=z.getWireframeAttribute(V),yt===void 0)return;Ct=2}const Gt=V.drawRange,Kt=V.attributes.position;let Et=Gt.start*Ct,Jt=(Gt.start+Gt.count)*Ct;ft!==null&&(Et=Math.max(Et,ft.start*Ct),Jt=Math.min(Jt,(ft.start+ft.count)*Ct)),yt!==null?(Et=Math.max(Et,0),Jt=Math.min(Jt,yt.count)):Kt!=null&&(Et=Math.max(Et,0),Jt=Math.min(Jt,Kt.count));const Ee=Jt-Et;if(Ee<0||Ee===1/0)return;lt.setup(k,B,dt,V,yt);let ue,de=q;if(yt!==null&&(ue=y.get(yt),de=ht,de.setIndex(ue)),k.isMesh)B.wireframe===!0?(mt.setLineWidth(B.wireframeLinewidth*li()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(k.isLine){let Ge=B.linewidth;Ge===void 0&&(Ge=1),mt.setLineWidth(Ge*li()),k.isLineSegments?de.setMode(O.LINES):k.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else k.isPoints?de.setMode(O.POINTS):k.isSprite&&de.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ge=k._multiDrawStarts,Tt=k._multiDrawCounts,Ye=k._multiDrawCount,ae=yt?y.get(yt).bytesPerElement:1,sn=Ut.get(B).currentProgram.getUniforms();for(let He=0;He<Ye;He++)sn.setValue(O,"_gl_DrawID",He),de.render(Ge[He]/ae,Tt[He])}else if(k.isInstancedMesh)de.renderInstances(Et,Ee,k.count);else if(V.isInstancedBufferGeometry){const Ge=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,Ge);de.renderInstances(Et,Ee,Tt)}else de.render(Et,Ee)};function Ir(S,I,V,B){F!==null&&S.isNodeMaterial&&F.setObject(B,S),Ce===!0&&K.setState(S,V,!1),S.transparent===!0&&S.side===Me&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,Kn(S,I,B),S.side=dn,S.needsUpdate=!0,Kn(S,I,B),S.side=Me):Kn(S,I,B)}this.compile=function(S,I,V=null){V===null&&(V=S),F!==null&&F.renderStart(S,I,V),E=$.get(V),E.init(I),b.push(E),V.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),S!==V&&S.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Je=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Je),Ce===!0&&K.setGlobalState(this.clippingPlanes,I),F!==null&&ct.render(E.state.shadowsArray,V,I);const B=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){const dt=ft[St];Ir(dt,V,I,k),B.add(dt)}else Ir(ft,V,I,k),B.add(ft)}),E=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(S,I,V=null){const B=this.compile(S,I,V);return new Promise(k=>{function ft(){if(B.forEach(function(St){const yt=Ut.get(St).currentProgram;(yt===void 0||yt.isReady())&&B.delete(St)}),B.size===0){k(S);return}setTimeout(ft,10)}pe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ca=null;function qc(S){Ca&&Ca(S)}function Dr(){nn.stop()}function Nr(){nn.start()}const nn=new Lc;nn.setAnimationLoop(qc),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(S){Ca=S,at.setAnimationLoop(S),S===null?nn.stop():nn.start()},at.addEventListener("sessionstart",Dr),at.addEventListener("sessionend",Nr),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(S,I);const V=at.enabled===!0&&at.isPresenting===!0,B=D!==null&&(st===null||V)&&D.begin(C,st);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,I,st),E=$.get(S,b.length),E.init(I),E.state.textureUnits=Bt.getTextureUnits(),b.push(E),xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Fe.setFromArrayCamera(I):Zt.setFromProjectionMatrix(xe,Mi,I.reversedDepth),Je=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Je),T=ut.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const St=C.xr.getDepthSensingMesh();St!==null&&Pa(St,I,-1/0,C.sortObjects)}Pa(S,I,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Ht,be),ri=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ri&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&K.beginShadows();const k=E.state.shadowsArray;if(ct.render(k,S,I),Ce===!0&&K.endShadows(),(B&&D.hasRenderPass())===!1){const St=T.opaque,dt=T.transmissive;if(E.setupLights(),I.isArrayCamera){const yt=I.cameras;if(dt.length>0)for(let Ct=0,Gt=yt.length;Ct<Gt;Ct++){const Kt=yt[Ct];Or(St,dt,S,Kt)}ri&&P.render(S);for(let Ct=0,Gt=yt.length;Ct<Gt;Ct++){const Kt=yt[Ct];Ur(T,S,Kt,Kt.viewport)}}else dt.length>0&&Or(St,dt,S,I),ri&&P.render(S),Ur(T,S,I)}st!==null&&G===0&&(Bt.updateMultisampleRenderTarget(st),Bt.updateRenderTargetMipmap(st)),B&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,I),lt.resetDefaultState(),Y=-1,et=null,b.pop(),b.length>0?(E=b[b.length-1],Bt.setTextureUnits(E.state.textureUnits),Ce===!0&&K.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function Pa(S,I,V,B){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){const St=I.isArrayCamera?Fe:Zt;if(!S.frustumCulled||S.intersectsFrustum(St)){B&&De.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xe);const dt=nt.update(S),yt=S.material;yt.visible&&T.push(S,dt,yt,V,De.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const St=I.isArrayCamera?Fe:Zt;if(!S.frustumCulled||S.intersectsFrustum(St)){const dt=nt.update(S),yt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),De.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),De.copy(dt.boundingSphere.center)),De.applyMatrix4(S.matrixWorld).applyMatrix4(xe)),Array.isArray(yt)){const Ct=dt.groups;for(let Gt=0,Kt=Ct.length;Gt<Kt;Gt++){const Et=Ct[Gt],Jt=yt[Et.materialIndex];Jt&&Jt.visible&&T.push(S,dt,Jt,V,De.z,Et,I)}}else yt.visible&&T.push(S,dt,yt,V,De.z,null,I)}}}const ft=S.children;for(let St=0,dt=ft.length;St<dt;St++)Pa(ft[St],I,V,B)}function Ur(S,I,V,B){const{opaque:k,transmissive:ft,transparent:St}=S;E.setupLightsView(V),Ce===!0&&K.setGlobalState(C.clippingPlanes,V),B&&mt.viewport(it.copy(B)),k.length>0&&Ss(k,I,V),ft.length>0&&Ss(ft,I,V),St.length>0&&Ss(St,I,V),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Or(S,I,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Et=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new ti(1,1,{generateMipmaps:!0,type:Et?je:ai,minFilter:Ki,samples:Math.max(4,me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const ft=E.state.transmissionRenderTarget[B.id],St=B.viewport||it;ft.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);const dt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Ct=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(J),_t=C.getClearAlpha(),_t<1&&C.setClearColor(16777215,.5),C.clear(),ri&&P.render(V);const Gt=C.toneMapping;C.toneMapping=Fi;const Kt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),Ce===!0&&K.setGlobalState(C.clippingPlanes,B),Ss(S,V,B),Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Jt=0,Ee=I.length;Jt<Ee;Jt++){const ue=I[Jt],{object:de,geometry:Ge,material:Tt,group:Ye}=ue;if(Tt.side===Me&&de.layers.test(B.layers)){const ae=Tt.side;Tt.side=Xe,Tt.needsUpdate=!0,Fr(de,V,B,Ge,Tt,Ye),Tt.side=ae,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft))}C.setRenderTarget(dt,yt,Ct),C.setClearColor(J,_t),Kt!==void 0&&(B.viewport=Kt),C.toneMapping=Gt}function Ss(S,I,V){const B=I.isScene===!0?I.overrideMaterial:null;for(let k=0,ft=S.length;k<ft;k++){const St=S[k],{object:dt,geometry:yt,group:Ct}=St;let Gt=St.material;Gt.allowOverride===!0&&B!==null&&(Gt=B),dt.layers.test(V.layers)&&Fr(dt,I,V,yt,Gt,Ct)}}function Fr(S,I,V,B,k,ft){F!==null&&k.isNodeMaterial&&F.setObject(S,k),S.onBeforeRender(C,I,V,B,k,ft),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(C,I,V,B,S,ft),k.transparent===!0&&k.side===Me&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,C.renderBufferDirect(V,I,B,k,S,ft),k.side=dn,k.needsUpdate=!0,C.renderBufferDirect(V,I,B,k,S,ft),k.side=Me):C.renderBufferDirect(V,I,B,k,S,ft),S.onAfterRender(C,I,V,B,k,ft)}function Br(S){let I=0;for(const V of S)V.texture!==null&&I++;return I}function Kn(S,I,V){I.isScene!==!0&&(I=oi);const B=Ut.get(S),k=E.state.lights,ft=E.state.shadowsArray,St=k.state.version,dt=j.getParameters(S,k.state,ft,I,V,E.state.lightProbeGridArray),yt=j.getProgramCacheKey(dt);let Ct=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;const Gt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=A.get(S.envMap||B.environment,Gt),B.envMapRotation=B.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",ce),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let Kt=Ct.get(yt);if(Kt!==void 0){if(B.currentProgram===Kt&&B.lightsStateVersion===St)return kr(S,dt),Kt}else dt.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,V,dt),S.onBeforeCompile(dt,C),Kt=j.acquireProgram(dt,yt),Ct.set(yt,Kt),B.uniforms=dt.uniforms;const Et=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=K.uniform),kr(S,dt),B.needsLights=Kc(S),B.lightsStateVersion=St,B.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.sunLights.value=k.state.sun,Et.sunLightShadows.value=k.state.sunShadow,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.sunShadowMatrix.value=k.state.sunShadowMatrix,Et.sunShadowCascade.value=k.state.sunShadowCascade,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Br(E.state.lightProbeGridArray),B.currentProgram=Kt,B.uniformsList=null,Kt}function Yc(S,I,V,B,k){const ft=Ut.get(S),St=ft.currentProgram.id+","+B+","+k;let dt=ft.programVariants.get(St);return dt===void 0?(dt=Kn(S,I,V),ft.programVariants.set(St,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=k),dt}function zr(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=oa.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function kr(S,I){const V=Ut.get(S);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function $c(S,I,V,B,k){I.isScene!==!0&&(I=oi),Bt.resetTextureUnits();const ft=I.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,dt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:jt.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=A.get(B.envMap||St,yt),Gt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Kt=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color;let ue=Fi;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=C.toneMapping);const de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ge=de!==void 0?de.length:0,Tt=Ut.get(B),Ye=E.state.lights;if(Ce===!0&&(Je===!0||S!==et)){const _e=S===et&&B.id===Y;K.setState(B,S,_e)}let ae=!1,sn=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ye.state.version||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==Ct||B.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Gt||Tt.vertexTangents!==Kt||Tt.morphTargets!==Et||Tt.morphNormals!==Jt||Tt.morphColors!==Ee||Tt.morphTargetsCount!==Ge||Tt.numLightProbeGrids!==Br(E.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==ue)&&(sn=!0):(ae=!0,Tt.__version=B.version);let He=Tt.currentProgram;(ae===!0||sn===!0)&&(He=sn===!0?Yc(B,I,k,dt,ue):Kn(B,I,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,He,Tt));let ws=!1,ki=!1,an=!1;const ne=He.getUniforms(),Be=Tt.uniforms;if(mt.useProgram(He.program)&&(ws=!0,ki=!0,an=!0),B.id!==Y&&(Y=B.id,ki=!0),ws||et!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ne.setValue(O,"projectionMatrix",S.projectionMatrix),ne.setValue(O,"viewMatrix",S.matrixWorldInverse);const Ue=ne.map.cameraPosition;Ue!==void 0&&Ue.setValue(O,yi.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&ne.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ne.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),et!==S&&(et=S,ki=!0,an=!0)}if(Tt.needsLights&&(Ye.state.sunShadowMap.length>0&&ne.setValue(O,"sunShadowMap",Ye.state.sunShadowMap,Bt),Ye.state.directionalShadowMap.length>0&&ne.setValue(O,"directionalShadowMap",Ye.state.directionalShadowMap,Bt),Ye.state.spotShadowMap.length>0&&ne.setValue(O,"spotShadowMap",Ye.state.spotShadowMap,Bt),Ye.state.pointShadowMap.length>0&&ne.setValue(O,"pointShadowMap",Ye.state.pointShadowMap,Bt)),k.isSkinnedMesh){ne.setOptional(O,k,"bindMatrix"),ne.setOptional(O,k,"bindMatrixInverse");const _e=k.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ne.setValue(O,"boneTexture",_e.boneTexture,Bt))}k.isBatchedMesh&&(ne.setOptional(O,k,"batchingTexture"),ne.setValue(O,"batchingTexture",k._matricesTexture,Bt),ne.setOptional(O,k,"batchingIdTexture"),ne.setValue(O,"batchingIdTexture",k._indirectTexture,Bt),ne.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&ne.setValue(O,"batchingColorTexture",k._colorsTexture,Bt));const pi=V.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Q.update(k,V,He),(ki||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,ne.setValue(O,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Be.envMapIntensity.value=I.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=u0()),ki){if(ne.setValue(O,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&Zc(Be,an),ft&&B.fog===!0&&rt.refreshFogUniforms(Be,ft),rt.refreshMaterialUniforms(Be,B,Mt,Nt,E.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const _e=M;let Ue=0;for(const Ci of E.state.lightProbeGridArray)Ci.texture!==null&&(_e.textures[Ue]=Ci.texture,_e.min[Ue]=Ci.boundingBox.min,_e.max[Ue]=Ci.boundingBox.max,_e.resolution[Ue]=Ci.resolution,Ue++);for(const Ci in _e)_e[Ci].length=Ue;Be.probesSH.value=_e.textures,Be.probesMin.value=_e.min,Be.probesMax.value=_e.max,Be.probesResolution.value=_e.resolution}oa.upload(O,zr(Tt),Be,Bt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(oa.upload(O,zr(Tt),Be,Bt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ne.setValue(O,"center",k.center),ne.setValue(O,"modelViewMatrix",k.modelViewMatrix),ne.setValue(O,"normalMatrix",k.normalMatrix),ne.setValue(O,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){const _e=B.uniformsGroups;for(let Ue=0,Ci=_e.length;Ue<Ci;Ue++){const Hr=_e[Ue];Lt.update(Hr,He),Lt.bind(Hr,He)}}return He}function Zc(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Kc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(S,I,V){const B=Ut.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(S.texture).__webglTexture=I,Ut.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const V=Ut.get(S);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,V=0){st=S,Z=I,G=V;let B=null,k=!1,ft=!1;if(S){const dt=Ut.get(S);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(S.viewport),Rt.copy(S.scissor),kt=S.scissorTest,mt.viewport(it),mt.scissor(Rt),mt.setScissorTest(kt),Y=-1;return}else if(dt.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(dt.__hasExternalTextures)Bt.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Gt=S.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&Ut.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}const yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);const Ct=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?B=Ct[I][V]:B=Ct[I],k=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?B=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[V]:B=Ct,it.copy(S.viewport),Rt.copy(S.scissor),kt=S.scissorTest}else it.copy(Ot).multiplyScalar(Mt).floor(),Rt.copy(le).multiplyScalar(Mt).floor(),kt=he;if(V!==0&&(B=W),mt.bindFramebuffer(O.FRAMEBUFFER,B)&&mt.drawBuffers(S,B),mt.viewport(it),mt.scissor(Rt),mt.setScissorTest(kt),k){const dt=Ut.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,V)}else if(ft){const dt=I;for(let yt=0;yt<S.textures.length;yt++){const Ct=Ut.get(S.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,V,dt)}}else if(S!==null&&V!==0){const dt=Ut.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,V)}Y=-1};function Gr(S){const I=Ut.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=me.textureFormatReadable(S.format),I.__typeReadable=me.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,V,B,k,ft,St,dt=0){if(!(S&&S.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt){mt.bindFramebuffer(O.FRAMEBUFFER,yt);try{const Ct=S.textures[dt],Gt=Ct.format,Kt=Ct.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);const Et=Gr(Ct);if(Et.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-B&&V>=0&&V<=S.height-k&&O.readPixels(I,V,B,k,ot.convert(Gt),ot.convert(Kt),ft)}finally{const Ct=st!==null?Ut.get(st).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,I,V,B,k,ft,St,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt)if(I>=0&&I<=S.width-B&&V>=0&&V<=S.height-k){mt.bindFramebuffer(O.FRAMEBUFFER,yt);const Ct=S.textures[dt],Gt=Ct.format,Kt=Ct.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);const Et=Gr(Ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Jt),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(I,V,B,k,ot.convert(Gt),ot.convert(Kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ee=st!==null?Ut.get(st).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,Ee);const ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ph(O,ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Jt),O.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,V=0){const B=Math.pow(2,-V),k=Math.floor(S.image.width*B),ft=Math.floor(S.image.height*B),St=I!==null?I.x:0,dt=I!==null?I.y:0;Bt.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,St,dt,k,ft),mt.unbindTexture()},this.copyTextureToTexture=function(S,I,V=null,B=null,k=0,ft=0){let St,dt,yt,Ct,Gt,Kt,Et,Jt,Ee;const ue=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(V!==null)St=V.max.x-V.min.x,dt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Gt=V.min.y,Kt=V.isBox3?V.min.z:0;else{const ne=Math.pow(2,-k);St=Math.floor(ue.width*ne),dt=Math.floor(ue.height*ne),S.isDataArrayTexture?yt=ue.depth:S.isData3DTexture?yt=Math.floor(ue.depth*ne):yt=1,Ct=0,Gt=0,Kt=0}B!==null?(Et=B.x,Jt=B.y,Ee=B.z):(Et=0,Jt=0,Ee=0);const de=ot.convert(I.format),Ge=ot.convert(I.type);let Tt;I.isData3DTexture?(Bt.setTexture3D(I,0),Tt=O.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Bt.setTexture2DArray(I,0),Tt=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(I,0),Tt=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);const Ye=mt.getParameter(O.UNPACK_ROW_LENGTH),ae=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),sn=mt.getParameter(O.UNPACK_SKIP_PIXELS),He=mt.getParameter(O.UNPACK_SKIP_ROWS),ws=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),mt.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);const ki=S.isDataArrayTexture||S.isData3DTexture,an=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const ne=Ut.get(S),Be=Ut.get(I),pi=Ut.get(ne.__renderTarget),_e=Ut.get(Be.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ue=0;Ue<yt;Ue++)ki&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,k,Kt+Ue),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,ft,Ee+Ue)),O.blitFramebuffer(Ct,Gt,Ct+St,Gt+dt,Et,Jt,Et+St,Jt+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Ut.has(S)){const ne=Ut.get(S),Be=Ut.get(I);mt.bindFramebuffer(O.READ_FRAMEBUFFER,L),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let pi=0;pi<yt;pi++)ki?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.__webglTexture,k,Kt+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ne.__webglTexture,k),an?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.__webglTexture,ft,Ee+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,ft),k!==0?O.blitFramebuffer(Ct,Gt,Ct+St,Gt+dt,Et,Jt,Et+St,Jt+dt,O.COLOR_BUFFER_BIT,O.NEAREST):an?O.copyTexSubImage3D(Tt,ft,Et,Jt,Ee+pi,Ct,Gt,St,dt):O.copyTexSubImage2D(Tt,ft,Et,Jt,Ct,Gt,St,dt);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else an?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Tt,ft,Et,Jt,Ee,St,dt,yt,de,Ge,ue.data):I.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,ft,Et,Jt,Ee,St,dt,yt,de,ue.data):O.texSubImage3D(Tt,ft,Et,Jt,Ee,St,dt,yt,de,Ge,ue):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Et,Jt,St,dt,de,Ge,ue.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Et,Jt,ue.width,ue.height,de,ue.data):O.texSubImage2D(O.TEXTURE_2D,ft,Et,Jt,St,dt,de,Ge,ue);mt.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,sn),mt.pixelStorei(O.UNPACK_SKIP_ROWS,He),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,ws),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){Z=0,G=0,st=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const p0=new Er(-1,1,1,-1,0,1);class m0 extends Re{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const g0=new m0;class Ar{constructor(t){this._mesh=new U(g0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,p0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class x0 extends Zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vs.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ar(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ql extends Zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class _0 extends Zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class v0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Pt);this._width=i.width,this._height=i.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new x0(ra),this.copyPass.material.blending=hn,this.timer=new xd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ql!==void 0&&(o instanceof ql?i=!0:o instanceof _0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class M0 extends Zn{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new vt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const y0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Wn extends Zn{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(s,o,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ti(s,o,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ti(s,o,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const r=y0;this.highPassUniforms=vs.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vs.clone(ra.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,premultipliedAlpha:!0,blending:ui,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new ge,this._fsQuad=new Ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Pt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Wn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Wn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const n=[],s=[];for(let o=1;o<t;o+=2){const r=e[o],l=o+1<t?e[o+1]:0,c=r+l;n.push((o*r+(o+1)*l)/c),s.push(c)}return new Ke({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Wn.BlurDirectionX=new Pt(1,0);Wn.BlurDirectionY=new Pt(0,1);const Qs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class S0 extends Zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=vs.clone(Qs.uniforms),this.material=new Cc({name:Qs.name,uniforms:this.uniforms,vertexShader:Qs.vertexShader,fragmentShader:Qs.fragmentShader}),this._fsQuad=new Ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ar?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===or?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const wt=(a,t,e)=>Math.max(t,Math.min(e,a)),Yi=(a,t,e)=>a+(t-a)*e,Yt=(a,t,e,i)=>Yi(a,t,1-Math.exp(-e*i)),Dt=(a=0,t=1)=>a+Math.random()*(t-a),ye=a=>a[Math.floor(Math.random()*a.length)],$t=Math.PI*2;function en(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pt(a,t,e){return t+a()*(e-t)}function Ui(a,t){return t[Math.floor(a()*t.length)]}function Se(a){const t=Math.floor(a);return(t<0?"-$ ":"$ ")+Math.abs(t).toLocaleString("pt-BR")}function Hc(a){const t=Math.floor(a)%24,e=Math.floor(a%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function we(a,t){const e=document.createElement("canvas");return e.width=a,e.height=t,e}class w0{constructor(t){this.dom=t,this.keys=new Set,this.pressedKeys=new Set,this.mouse={dx:0,dy:0,down:!1,right:!1,wheel:0},this.touch={x:0,y:0,lookX:0,lookY:0,active:!1},this.touchActs=new Set,this.touchPressed=new Set,this.isTouch=matchMedia("(pointer: coarse)").matches,this.locked=!1,this.enabled=!0,this.onKey=null,this._bindKeyboard(),this._bindMouse(),this._bindTouch(),this._bindGamepad()}_bindKeyboard(){addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT"||t.target.tagName==="TEXTAREA")||(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||this.pressedKeys.add(t.code),this.keys.add(t.code),this.onKey?.(t.code))}),addEventListener("keyup",t=>{this.keys.delete(t.code)}),addEventListener("blur",()=>{this.keys.clear(),this.mouse.down=!1,this.mouse.right=!1})}_bindMouse(){const t=this.dom;t.addEventListener("mousedown",e=>{this.enabled&&(e.button===0&&(this.mouse.down=!0),e.button===2&&(this.mouse.right=!0),e.button===0&&!this.isTouch&&!this.locked&&this.lockPointer())}),addEventListener("mouseup",e=>{e.button===0&&(this.mouse.down=!1),e.button===2&&(this.mouse.right=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("mousemove",e=>{this.enabled&&(this.locked||this.mouse.down)&&(this.mouse.dx+=e.movementX||0,this.mouse.dy+=e.movementY||0)}),addEventListener("wheel",e=>{this.mouse.wheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,this.locked||(this.mouse.down=!1)})}lockPointer(){if(!this.isTouch)try{this.dom.requestPointerLock?.()}catch{}}unlockPointer(){document.pointerLockElement&&document.exitPointerLock()}_bindTouch(){const t=document.getElementById("joystick"),e=document.getElementById("stick"),i=document.getElementById("touch-look");if(!t||!i)return;let n=null,s=null,o={x:0,y:0};const r=d=>{n=(d.changedTouches?d.changedTouches[0]:d).identifier??"mouse";const g=t.getBoundingClientRect();o={x:g.left+g.width/2,y:g.top+g.height/2},l(d),d.preventDefault()},l=d=>{if(n===null)return;const g=(d.changedTouches?[...d.changedTouches]:[d]).find(w=>(w.identifier??"mouse")===n);if(!g)return;let v=g.clientX-o.x,m=g.clientY-o.y;const p=48,_=Math.hypot(v,m);_>p&&(v*=p/_,m*=p/_),this.touch.x=v/p,this.touch.y=m/p,this.touch.active=!0,e&&(e.style.transform=`translate(calc(-50% + ${v}px), calc(-50% + ${m}px))`),d.preventDefault()},c=()=>{n=null,this.touch.x=0,this.touch.y=0,this.touch.active=!1,e&&(e.style.transform="translate(-50%,-50%)")};t.addEventListener("touchstart",r,{passive:!1}),t.addEventListener("touchmove",l,{passive:!1}),t.addEventListener("touchend",c),t.addEventListener("touchcancel",c),t.addEventListener("mousedown",r),addEventListener("mousemove",d=>{n==="mouse"&&l(d)}),addEventListener("mouseup",()=>{n==="mouse"&&c()});let h=null;i.addEventListener("touchstart",d=>{const f=d.changedTouches[0];s=f.identifier,h={x:f.clientX,y:f.clientY},d.preventDefault()},{passive:!1}),i.addEventListener("touchmove",d=>{const f=[...d.changedTouches].find(g=>g.identifier===s);!f||!h||(this.touch.lookX+=(f.clientX-h.x)*1.6,this.touch.lookY+=(f.clientY-h.y)*1.6,h={x:f.clientX,y:f.clientY},d.preventDefault())},{passive:!1});const u=()=>{s=null,h=null};i.addEventListener("touchend",u),i.addEventListener("touchcancel",u);for(const d of document.querySelectorAll(".tbtn")){const f=d.dataset.act,g=m=>{m.preventDefault(),this.touchActs.has(f)||this.touchPressed.add(f),this.touchActs.add(f),d.classList.add("active")},v=m=>{m.preventDefault(),this.touchActs.delete(f),d.classList.remove("active")};d.addEventListener("touchstart",g,{passive:!1}),d.addEventListener("touchend",v),d.addEventListener("touchcancel",v),d.addEventListener("mousedown",g),d.addEventListener("mouseup",v)}}_bindGamepad(){addEventListener("gamepadconnected",()=>{this.gamepad=!0,this.onGamepad?.()})}get pad(){return(navigator.getGamepads?.()||[])[0]||null}moveAxes(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),t+=this.touch.x,e-=this.touch.y;const i=this.pad;if(i){const s=o=>Math.abs(o)<.16?0:o;t+=s(i.axes[0]||0),e-=s(i.axes[1]||0),i.buttons[14]?.pressed&&(t-=1),i.buttons[15]?.pressed&&(t+=1),i.buttons[12]?.pressed&&(e+=1),i.buttons[13]?.pressed&&(e-=1)}const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}isDown(...t){return t.some(e=>this.keys.has(e))}wasPressed(...t){return t.some(e=>this.pressedKeys.has(e))}touchDown(t){return this.touchActs.has(t)}touchWasPressed(t){return this.touchPressed.has(t)}sprint(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchActs.has("sprint")||(this.pad?.buttons[10]?.pressed??!1)}fire(){return this.mouse.down||this.touchActs.has("shoot")||(this.pad?.buttons[7]?.pressed??!1)}aim(){return this.mouse.right||(this.pad?.buttons[6]?.pressed??!1)}takeLook(){const t=this.pad;let e=this.mouse.dx,i=this.mouse.dy;if(e+=this.touch.lookX,i+=this.touch.lookY,t){const n=Math.abs(t.axes[2]||0)>.18?t.axes[2]:0,s=Math.abs(t.axes[3]||0)>.18?t.axes[3]:0;e+=n*14,i+=s*14}return this.mouse.dx=0,this.mouse.dy=0,this.touch.lookX=0,this.touch.lookY=0,{dx:e,dy:i}}endFrame(){this.pressedKeys.clear(),this.touchPressed.clear(),this.mouse.wheel=0}}function b0(){return matchMedia("(pointer: coarse)").matches||innerWidth<820}class E0{constructor(){this.ctx=null,this.ready=!1,this.masterVol=.6,this.musicVol=.45,this.sfxVol=.7,this.radioOn=!0,this.station=0,this.engineOn=!1,this.sirenOn=!1,this.rainLevel=0,this.wavesLevel=.2,this.windLevel=0,this.cityLevel=.2,this._step=0,this._nextTime=0,this._bpm=100,this._musicGainTarget=0,this._musicGainValue=0,this._lastStepAt=0,this.stations=[{name:"VICE FM",genre:"Synthwave",color:"#ff3d81",bpm:100},{name:"RÁDIO PRAIA",genre:"Latin Groove",color:"#ffb347",bpm:104},{name:"NOVA ONDA",genre:"Chillwave",color:"#2ee6d6",bpm:84},{name:"OFF",genre:"Rádio desligado",color:"#666",bpm:100}]}async init(){if(this.ready)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;if(this.ctx=new t,this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.masterVol,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master),this.ambient=e.createGain(),this.ambient.gain.value=.9,this.ambient.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._impulse(1.9,2.6),this.reverbGain=e.createGain(),this.reverbGain.gain.value=.35,this.reverb.connect(this.reverbGain),this.reverbGain.connect(this.master),this.noiseBuf=this._noiseBuffer(2.5),this._initAmbient(),this._initEngine(),this._initSiren(),this.ready=!0,this._nextTime=e.currentTime+.1}_impulse(t,e){const i=this.ctx,n=i.sampleRate,s=Math.floor(n*t),o=i.createBuffer(2,s,n);for(let r=0;r<2;r++){const l=o.getChannelData(r);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return o}_noiseBuffer(t){const e=this.ctx,i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);for(let o=0;o<i;o++)s[o]=Math.random()*2-1;return n}_loopNoise(){const t=this.ctx.createBufferSource();return t.buffer=this.noiseBuf,t.loop=!0,t.start(),t}_initAmbient(){const t=this.ctx;this.wavesGain=t.createGain(),this.wavesGain.gain.value=.1;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=520,e.Q.value=.4,this._loopNoise().connect(e),e.connect(this.wavesGain),this.wavesGain.connect(this.ambient);const n=t.createOscillator();n.frequency.value=.12;const s=t.createGain();s.gain.value=.06,n.connect(s),s.connect(this.wavesGain.gain),n.start(),this.windGain=t.createGain(),this.windGain.gain.value=0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=700,o.Q.value=.6,this._loopNoise().connect(o),o.connect(this.windGain),this.windGain.connect(this.ambient),this.rainGain=t.createGain(),this.rainGain.gain.value=0;const l=t.createBiquadFilter();l.type="highpass",l.frequency.value=900;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=7e3,this._loopNoise().connect(l),l.connect(c),c.connect(this.rainGain),this.rainGain.connect(this.ambient),this.cityGain=t.createGain(),this.cityGain.gain.value=.05;const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=190,this._loopNoise().connect(u),u.connect(this.cityGain),this.cityGain.connect(this.ambient)}_initEngine(){const t=this.ctx;this.engineGain=t.createGain(),this.engineGain.gain.value=0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=900,e.Q.value=4;const i=t.createOscillator();i.type="sawtooth",i.frequency.value=55;const n=t.createOscillator();n.type="square",n.frequency.value=27;const s=t.createGain();s.gain.value=.4,i.connect(e),n.connect(s),s.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.sfx),i.start(),n.start(),this.engineOsc=i,this.engineOsc2=n,this.engineFilter=e,this.squealGain=t.createGain(),this.squealGain.gain.value=0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1600,o.Q.value=6,this._loopNoise().connect(o),o.connect(this.squealGain),this.squealGain.connect(this.sfx)}_initSiren(){const t=this.ctx;this.sirenGain=t.createGain(),this.sirenGain.gain.value=0;const e=t.createOscillator();e.type="triangle",e.frequency.value=760;const i=t.createOscillator();i.type="square",i.frequency.value=.7;const n=t.createGain();n.gain.value=170,i.connect(n),n.connect(e.frequency),e.connect(this.sirenGain),this.sirenGain.connect(this.sfx),e.start(),i.start()}setVolumes({master:t,music:e,sfx:i}){t!==void 0&&(this.masterVol=t,this.master&&(this.master.gain.value=t)),e!==void 0&&(this.musicVol=e),i!==void 0&&(this.sfxVol=i,this.sfx&&(this.sfx.gain.value=i))}toggleRadio(t){this.radioOn=t}cycleStation(){return this.station=(this.station+1)%4,this.stations[this.station]}setStation(t){return this.station=t%4,this.stations[this.station]}setEngine(t,e=0,i=0,n="car"){if(!this.ready)return;this.engineOn=t;const s=this.ctx.currentTime,o=t?.055+Math.min(.07,Math.abs(e)*.0015):0;if(this.engineGain.gain.setTargetAtTime(o,s,.08),!t){this.squealGain.gain.setTargetAtTime(0,s,.1);return}const l=(n==="boat"?34:n==="heli"?90:n==="bike"?70:48)+Math.abs(e)*(n==="heli"?1.1:1.5)+i*22;this.engineOsc.frequency.setTargetAtTime(l,s,.06),this.engineOsc2.frequency.setTargetAtTime(l*.5,s,.06),this.engineFilter.frequency.setTargetAtTime(420+Math.abs(e)*9+i*300,s,.08)}setSqueal(t){this.ready&&this.squealGain.gain.setTargetAtTime(Math.min(.16,t),this.ctx.currentTime,.08)}setSiren(t){this.ready&&(this.sirenOn=t,this.sirenGain.gain.setTargetAtTime(t?.028:0,this.ctx.currentTime,.2))}setRain(t){this.rainLevel=t,this.ready&&this.rainGain.gain.setTargetAtTime(t*.14,this.ctx.currentTime,.5)}setWaves(t){this.wavesLevel=t,this.ready&&this.wavesGain.gain.setTargetAtTime(.02+t*.18,this.ctx.currentTime,.8)}setWind(t){this.windLevel=t,this.ready&&this.windGain.gain.setTargetAtTime(t*.09,this.ctx.currentTime,.8)}setCity(t){this.cityLevel=t,this.ready&&this.cityGain.gain.setTargetAtTime(.02+t*.09,this.ctx.currentTime,1)}_env(t,e,i,n,s=1){const o=this.ctx.createGain();return o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s,e+i),o.gain.exponentialRampToValueAtTime(1e-4,e+i+n),t.connect(o),o}_noiseBurst(t,e,i,n,s,o=1){const r=this.ctx,l=r.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.5;const c=r.createBiquadFilter();c.type=i,c.frequency.value=n,c.Q.value=o;const h=r.createGain();h.gain.setValueAtTime(s,t),h.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(h),h.connect(this.sfx),l.start(t,Math.random()*1.5),l.stop(t+e+.05)}_tone(t,e,i,n="sine",s=.12,o=this.sfx,r=0){const l=this.ctx,c=l.createOscillator();c.type=n,c.frequency.setValueAtTime(e,t),r&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e+r),t+i);const h=l.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(s,t+.01),h.gain.exponentialRampToValueAtTime(1e-4,t+i),c.connect(h),h.connect(o),c.start(t),c.stop(t+i+.02)}playGunshot(t="pistol"){if(!this.ready)return;const e=this.ctx.currentTime;this._noiseBurst(e,t==="smg"?.11:.2,"lowpass",t==="smg"?3e3:1700,.5),this._tone(e,t==="smg"?180:120,.16,"triangle",.3,this.sfx,-90),this._noiseBurst(e+.02,.25,"highpass",2600,.08)}playPunch(){if(!this.ready)return;const t=this.ctx.currentTime;this._noiseBurst(t,.1,"lowpass",500,.3),this._tone(t,90,.1,"sine",.2,this.sfx,-40)}playFootstep(t=!1){if(!this.ready)return;const e=this.ctx.currentTime;this._noiseBurst(e,.07,"bandpass",t?900:600,t?.05:.035,2)}playHorn(){if(!this.ready)return;const t=this.ctx.currentTime;this._tone(t,330,.5,"square",.05),this._tone(t,415,.5,"square",.04)}playSplash(){if(!this.ready)return;const t=this.ctx.currentTime;this._noiseBurst(t,.5,"bandpass",900,.25,.7),this._noiseBurst(t+.08,.4,"highpass",2e3,.12)}playHit(){if(!this.ready)return;const t=this.ctx.currentTime;this._noiseBurst(t,.12,"lowpass",900,.22),this._tone(t,160,.12,"sawtooth",.12,this.sfx,-80)}playCash(){if(!this.ready)return;const t=this.ctx.currentTime;this._tone(t,1046,.1,"triangle",.12),this._tone(t+.08,1568,.18,"triangle",.1)}playClick(){if(!this.ready)return;const t=this.ctx.currentTime;this._tone(t,620,.05,"sine",.05)}playThunder(){if(!this.ready)return;const t=this.ctx.currentTime;this._noiseBurst(t,2.4,"lowpass",180,.35,.5),this._noiseBurst(t+.3,1.8,"lowpass",90,.25,.5)}playAlert(){if(!this.ready)return;const t=this.ctx.currentTime;this._tone(t,880,.12,"square",.06),this._tone(t+.15,660,.16,"square",.05)}playSuccess(){if(!this.ready)return;const t=this.ctx.currentTime;[523,659,784,1046].forEach((e,i)=>this._tone(t+i*.09,e,.35,"triangle",.1))}playFail(){if(!this.ready)return;const t=this.ctx.currentTime;[330,294,262].forEach((e,i)=>this._tone(t+i*.13,e,.4,"sawtooth",.07))}playDoor(){if(!this.ready)return;const t=this.ctx.currentTime;this._noiseBurst(t,.15,"bandpass",350,.06,2)}playBird(){if(!this.ready)return;const t=this.ctx.currentTime,e=1400+Math.random()*900;this._tone(t,e,.09,"sine",.025,this.sfx,500),this._tone(t+.13,e*1.2,.1,"sine",.02,this.sfx,-300)}playSirenBlip(){if(!this.ready)return;const t=this.ctx.currentTime;this._tone(t,720,.3,"triangle",.04,this.sfx,220)}update(t,{inVehicle:e=!1,onFoot:i=!0}={}){if(!this.ready)return;const n=this.ctx.currentTime,s=this.radioOn&&this.station<3?e?this.musicVol:this.musicVol*.35:0;if(this._musicGainValue+=(s-this._musicGainValue)*Math.min(1,t*2.2),this.music.gain.value=this._musicGainValue,this.station>=3||!this.radioOn)return;this._nextTime<n-1&&(this._nextTime=n+.05);const o=60/this._bpm/4;let r=0;for(;this._nextTime<n+.18&&r++<32;)this._scheduleStep(this._step,this._nextTime,o),this._step=(this._step+1)%64,this._nextTime+=o}_scheduleStep(t,e,i){const n=this.station;n===0?this._synthwave(t,e,i):n===1?this._latin(t,e,i):n===2&&this._chill(t,e,i)}_synthwave(t,e,i){const n=[[220,261.6,329.6],[174.6,220,261.6],[130.8,164.8,196],[196,246.9,293.7]],s=Math.floor(t/16)%4,o=n[s],r=t%16;r%4===0&&this._kick(e),(r===4||r===12)&&this._snare(e),r%2===0&&this._hat(e,.028),r%2===0&&this._bass(e,o[0]/2,i*1.7,.09),r===0&&this._pad(e,o,i*15,.035,"sawtooth");const c=o[[0,1,2,1,2,0,1,2][r%8]]*2;this._pluck(e,c,i*.9,.035)}_latin(t,e,i){const n=[[261.6,329.6,392],[246.9,311.1,370],[220,277.2,329.6],[233.1,293.7,349.2]],s=Math.floor(t/16)%4,o=n[s],r=t%16;[0,3,6,8,10,14].includes(r)&&this._perc(e,180,.09,.1),[4,12].includes(r)&&this._snare(e,.08),r%4===2&&this._hat(e,.02),(r===0||r===8)&&this._bass(e,o[0]/2,i*3,.085),r===0&&this._pad(e,o,i*7,.028,"triangle"),(r===6||r===14)&&this._pluck(e,o[2]*2,i*2,.035,"triangle"),r%4===0&&this._pluck(e,o[1]*2,i*.8,.025,"sine")}_chill(t,e,i){const n=[[174.6,220,261.6,329.6],[146.8,174.6,220,261.6],[196,246.9,293.7,349.2],[130.8,164.8,196,246.9]],s=Math.floor(t/16)%4,o=n[s],r=t%16;r===0&&(this._pad(e,o,i*15,.05,"sine"),this._bass(e,o[0]/2,i*12,.06)),r===8&&this._pluck(e,o[2]*2,i*4,.028,"sine"),r===4&&this._pluck(e,o[3]*2,i*3,.02,"sine"),r===12&&this._hat(e,.012)}_kick(t){const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(45,t+.14);const i=this.ctx.createGain();i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i),i.connect(this.music),e.start(t),e.stop(t+.25)}_snare(t,e=.09){this._noiseBurstTo(t,.16,"bandpass",1900,e,1.2,this.music),this._toneTo(t,190,.1,"triangle",e*.6,this.music)}_hat(t,e=.025){this._noiseBurstTo(t,.045,"highpass",7e3,e,1,this.music)}_perc(t,e,i,n){const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(e,t),s.frequency.exponentialRampToValueAtTime(e*.6,t+i);const o=this.ctx.createGain();o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(.001,t+i),s.connect(o),o.connect(this.music),s.start(t),s.stop(t+i+.02)}_bass(t,e,i,n){const s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=e;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=420;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(n,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(o),o.connect(r),r.connect(this.music),s.start(t),s.stop(t+i+.02)}_pad(t,e,i,n,s="sawtooth"){for(const o of e){const r=this.ctx.createOscillator();r.type=s,r.frequency.value=o,r.detune.value=(Math.random()-.5)*8;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=1400;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(n,t+.35),c.gain.setValueAtTime(n,t+i-.4),c.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(l),l.connect(c),c.connect(this.music),c.connect(this.reverb),r.start(t),r.stop(t+i+.05)}}_pluck(t,e,i,n,s="triangle"){const o=this.ctx.createOscillator();o.type=s,o.frequency.value=e;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(n,t+.008),r.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(r),r.connect(this.music),r.connect(this.reverb),o.start(t),o.stop(t+i+.02)}_noiseBurstTo(t,e,i,n,s,o,r){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type=i,c.frequency.value=n,c.Q.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(s,t),h.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(h),h.connect(r),l.start(t,Math.random()),l.stop(t+e+.02)}_toneTo(t,e,i,n,s,o){const r=this.ctx.createOscillator();r.type=n,r.frequency.value=e;const l=this.ctx.createGain();l.gain.setValueAtTime(s,t),l.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(l),l.connect(o),r.start(t),r.stop(t+i+.02)}}function er(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},o={},r=a[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=r;let c=0;for(let h=0;h<a.length;++h){const u=a[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==a[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0;const u=[];for(let d=0;d<a.length;++d){const f=a[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=a[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Yl(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=Yl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Yl(a){let t,e,i,n=-1,s=0;for(let c=0;c<a.length;++c){const h=a[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),r=new fi(o,e,i);let l=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);r.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(r.gpuType=n),r}function Ae(a,{repeat:t=!0,aniso:e=8}={}){const i=new _s(a);return i.colorSpace=ni,i.wrapS=i.wrapT=t?la:Ti,i.anisotropy=e,i}function Xn(a,t,e,i,n=.06,s=1){const o=en(s),r=a.getImageData(0,0,t,e),l=r.data;for(let c=0;c<l.length;c+=4){const h=(o()-.5)*i;l[c]=Math.max(0,Math.min(255,l[c]+h)),l[c+1]=Math.max(0,Math.min(255,l[c+1]+h)),l[c+2]=Math.max(0,Math.min(255,l[c+2]+h))}a.putImageData(r,0,0),a.globalAlpha=n;for(let c=0;c<140;c++)a.fillStyle=o()>.5?"#fff":"#000",a.fillRect(o()*t,o()*e,1+o()*3,1+o()*2);a.globalAlpha=1}function T0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#26282c",t.fillRect(0,0,256,256),Xn(t,256,256,26,.05,7),t.globalAlpha=.08,t.fillStyle="#111",t.fillRect(44,0,26,256),t.fillRect(186,0,26,256),t.globalAlpha=1,t.fillStyle="rgba(235,232,220,.72)",t.fillRect(9,0,4,256),t.fillRect(243,0,4,256),t.fillStyle="rgba(240,238,228,.75)";for(let e=0;e<256;e+=64)t.fillRect(76,e+8,3,40),t.fillRect(177,e+8,3,40);return t.fillStyle="rgba(240,190,60,.85)",t.fillRect(124,0,3,256),t.fillRect(130,0,3,256),Ae(a)}function A0(){const a=we(256,256),t=a.getContext("2d");t.clearRect(0,0,256,256),t.fillStyle="rgba(238,235,225,.72)";for(let i=0;i<8;i++)t.fillRect(10+i*32,0,16,256);return Ae(a)}function R0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#9a978e",t.fillRect(0,0,256,256),Xn(t,256,256,20,.04,3),t.strokeStyle="rgba(60,58,52,.28)",t.lineWidth=2;for(let e=0;e<=4;e++)t.beginPath(),t.moveTo(e*64,0),t.lineTo(e*64,256),t.stroke(),t.beginPath(),t.moveTo(0,e*64),t.lineTo(256,e*64),t.stroke();return Ae(a)}function C0(){const a=we(256,256),t=a.getContext("2d");return t.fillStyle="#b9b2a4",t.fillRect(0,0,256,256),Xn(t,256,256,16,.03,11),t.strokeStyle="rgba(80,76,66,.3)",t.lineWidth=3,t.strokeRect(0,0,128,128),t.strokeRect(128,128,128,128),t.strokeRect(128,0,128,128),t.strokeRect(0,128,128,128),Ae(a)}function P0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#3f5c34",t.fillRect(0,0,256,256);const e=en(21);for(let i=0;i<2600;i++){const n=e()*256,s=e()*256;t.strokeStyle=e()>.5?"rgba(96,132,66,.55)":"rgba(48,72,38,.55)",t.lineWidth=1,t.beginPath(),t.moveTo(n,s),t.lineTo(n+(e()-.5)*3,s-2-e()*4),t.stroke()}return Ae(a)}function L0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#d8c49a",t.fillRect(0,0,256,256);const e=en(9);for(let i=0;i<2200;i++)t.fillStyle=e()>.5?"rgba(255,246,220,.5)":"rgba(170,148,108,.35)",t.fillRect(e()*256,e()*256,1,1);t.globalAlpha=.12;for(let i=0;i<24;i++){t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath();const n=e()*256;t.moveTo(0,n);for(let s=0;s<=256;s+=32)t.lineTo(s,n+Math.sin(s*.05+i)*5);t.stroke()}return t.globalAlpha=1,Ae(a)}function I0(){const a=we(128,128),t=a.getContext("2d");t.fillStyle="#5c5c58",t.fillRect(0,0,128,128);const e=en(13);for(let i=0;i<1600;i++)t.fillStyle=e()>.5?"rgba(255,255,255,.08)":"rgba(0,0,0,.14)",t.fillRect(e()*128,e()*128,1.5,1.5);return Ae(a)}const D0=[{key:"glass",wall:"#1e3548",wall2:"#2a4a60",win:"#8fd3e8",lit:"#ffe1a0",glass:!0},{key:"deco",wall:"#e6d2b5",wall2:"#d8bf9c",win:"#243447",lit:"#ffd489"},{key:"coral",wall:"#c9745f",wall2:"#b76450",win:"#1e2b38",lit:"#ffcf87"},{key:"concrete",wall:"#8e9196",wall2:"#7c7f84",win:"#232c34",lit:"#ffdf9e"},{key:"favela",wall:"#b65f3f",wall2:"#8e7a52",win:"#2a2320",lit:"#ffd07a"},{key:"industrial",wall:"#6d7274",wall2:"#5a5f61",win:"#1c2226",lit:"#d8f0ff"},{key:"white",wall:"#e9e4d8",wall2:"#d9d2c2",win:"#2a3844",lit:"#ffdda2"},{key:"pink",wall:"#d98fa0",wall2:"#c47b8c",win:"#222f3a",lit:"#ffe0a8"}];function N0(){return D0.map((a,t)=>{const i=we(256,256),n=i.getContext("2d"),s=we(256,256),o=s.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,256,256);const r=en(100+t*17);n.fillStyle=a.wall,n.fillRect(0,0,256,256);const l=n.createLinearGradient(0,0,0,256);l.addColorStop(0,"rgba(255,255,255,.10)"),l.addColorStop(.6,"rgba(0,0,0,.03)"),l.addColorStop(1,"rgba(0,0,0,.16)"),n.fillStyle=l,n.fillRect(0,0,256,256),Xn(n,256,256,16,.035,30+t);const c=a.glass?4:3,h=2,u=256/c,d=256/h;for(let v=0;v<h;v++){for(let m=0;m<c;m++){const p=a.glass?3:14,_=a.glass?4:16,w=m*u+p,M=v*d+_,T=u-p*2,E=d-_*1.7,x=r()<(a.glass?.34:.26),b=n.createLinearGradient(w,M,w+T,M+E);if(a.glass?(b.addColorStop(0,x?"#ffe6b0":"#7fb9cf"),b.addColorStop(.5,x?"#ffcf7a":"#38657c"),b.addColorStop(1,x?"#c98d3d":"#1c3848")):(b.addColorStop(0,x?"#ffdfa4":"#4a5c6b"),b.addColorStop(.55,x?"#e8b464":"#1d2a35"),b.addColorStop(1,x?"#8a6028":"#111a22")),n.fillStyle=b,n.fillRect(w,M,T,E),n.globalAlpha=.18,n.fillStyle="#fff",n.beginPath(),n.moveTo(w,M+E),n.lineTo(w+T*.45,M),n.lineTo(w+T*.7,M),n.lineTo(w+T*.25,M+E),n.fill(),n.globalAlpha=1,n.strokeStyle=a.glass?"rgba(10,20,28,.65)":"rgba(55,45,40,.5)",n.lineWidth=a.glass?2:3,n.strokeRect(w,M,T,E),a.glass?(n.beginPath(),n.moveTo(w+T/2,M),n.lineTo(w+T/2,M+E),n.stroke()):(n.beginPath(),n.moveTo(w,M+E/2),n.lineTo(w+T,M+E/2),n.stroke()),!a.glass&&r()<.5&&(n.fillStyle="rgba(0,0,0,.16)",n.fillRect(w-4,M+E,T+8,6)),x){o.fillStyle=a.lit,o.globalAlpha=.9,o.fillRect(w,M,T,E);const D=o.createRadialGradient(w+T/2,M+E/2,1,w+T/2,M+E/2,T*.8);D.addColorStop(0,"rgba(255,220,160,.55)"),D.addColorStop(1,"rgba(0,0,0,0)"),o.globalAlpha=1,o.fillStyle=D,o.fillRect(w-T*.2,M-E*.2,T*1.4,E*1.4)}}n.fillStyle=a.glass?"rgba(12,22,30,.5)":"rgba(0,0,0,.18)",n.fillRect(0,v*d+d-5,256,5)}n.fillStyle="rgba(255,255,255,.10)",n.fillRect(0,0,256,4);const f=Ae(i),g=Ae(s);return{key:a.key,map:f,emissive:g,lit:a.lit}})}function $l(a,t="#ff3d81",e=""){const i=we(512,160),n=i.getContext("2d");n.clearRect(0,0,512,160),n.strokeStyle=t,n.lineWidth=5,n.shadowColor=t,n.shadowBlur=18,n.strokeRect(14,14,484,132),n.shadowBlur=26,n.fillStyle=t,n.font="900 62px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(a,256,e?66:80),e&&(n.font="700 22px system-ui, sans-serif",n.fillStyle="#ffffff",n.shadowColor="#fff",n.shadowBlur=12,n.fillText(e,256,118)),n.shadowBlur=40,n.globalAlpha=.55,n.fillText(a,256,e?66:80);const s=Ae(i,{repeat:!1});return s.premultiplyAlpha=!1,s}function U0(a,t,e,i){const n=we(512,320),s=n.getContext("2d"),o=s.createLinearGradient(0,0,512,320);return o.addColorStop(0,e),o.addColorStop(1,i),s.fillStyle=o,s.fillRect(0,0,512,320),s.globalAlpha=.3,s.fillStyle="#fff",s.beginPath(),s.arc(410,90,80,0,Math.PI*2),s.fill(),s.globalAlpha=1,s.fillStyle="#fff",s.font="900 56px system-ui,sans-serif",s.textAlign="left",s.fillText(a,34,150),s.font="600 22px system-ui,sans-serif",s.fillStyle="rgba(255,255,255,.85)",s.fillText(t,36,190),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(0,268,512,52),s.fillStyle="#fff",s.font="800 18px system-ui,sans-serif",s.fillText("VICE SHORES · FLÓRIDA",36,301),Ae(n,{repeat:!1})}function O0(a,t,e,i=""){const n=we(512,128),s=n.getContext("2d");return s.fillStyle=t,s.fillRect(0,0,512,128),s.strokeStyle=e,s.lineWidth=5,s.strokeRect(8,8,496,112),s.fillStyle=e,s.font="900 54px system-ui,sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(a,256,i?56:66),i&&(s.font="700 18px system-ui,sans-serif",s.fillStyle="rgba(255,255,255,.75)",s.fillText(i,256,98)),Ae(n,{repeat:!1})}function F0(){const a=we(128,256),t=a.getContext("2d");t.clearRect(0,0,128,256),t.strokeStyle="#2e5a26",t.lineWidth=5,t.beginPath(),t.moveTo(64,250),t.quadraticCurveTo(60,130,64,8),t.stroke();for(let e=0;e<26;e++){const i=e/26,n=245-i*235,s=62*Math.sin(Math.PI*(.15+i*.85));t.strokeStyle=e%2?"#3f7a32":"#2f6328",t.lineWidth=4,t.beginPath(),t.moveTo(64,n),t.quadraticCurveTo(64-s*.5,n-12,64-s,n-26-i*12),t.stroke(),t.beginPath(),t.moveTo(64,n),t.quadraticCurveTo(64+s*.5,n-12,64+s,n-26-i*12),t.stroke()}return Ae(a,{repeat:!1})}function B0(){const a=we(1024,512),t=a.getContext("2d");t.clearRect(0,0,1024,512);const e=en(77);for(let i=0;i<90;i++){const n=e()*1024,s=120+e()*260,o=30+e()*110,r=t.createRadialGradient(n,s,1,n,s,o);r.addColorStop(0,`rgba(255,255,255,${.2+e()*.18})`),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.arc(n,s,o,0,Math.PI*2),t.fill()}return Ae(a,{repeat:!1})}function z0(a="255,255,255"){const t=we(128,128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,64);return i.addColorStop(0,`rgba(${a},1)`),i.addColorStop(.25,`rgba(${a},.55)`),i.addColorStop(1,`rgba(${a},0)`),e.fillStyle=i,e.fillRect(0,0,128,128),Ae(t,{repeat:!1})}function k0(){const a=we(256,256),t=a.getContext("2d"),e=t.createRadialGradient(128,128,8,128,128,126);return e.addColorStop(0,"rgba(255,206,140,.55)"),e.addColorStop(.45,"rgba(255,190,120,.22)"),e.addColorStop(1,"rgba(255,180,110,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),Ae(a,{repeat:!1})}function G0(){const a=we(64,64),t=a.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ae(a,{repeat:!1})}function H0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#6e5641",t.fillRect(0,0,256,256),Xn(t,256,256,18,.04,44),t.strokeStyle="rgba(30,20,14,.4)",t.lineWidth=2;for(let n=0;n<256;n+=32)t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();for(let n=0;n<10;n++)t.beginPath(),t.moveTo(n*32+n%2*16,0),t.lineTo(n*32+n%2*16,256),t.stroke();const e=we(256,256),i=e.getContext("2d");return i.fillStyle="#d9d2c6",i.fillRect(0,0,256,256),Xn(i,256,256,10,.02,46),i.fillStyle="rgba(0,0,0,.12)",i.fillRect(0,210,256,46),{floor:Ae(a),wall:Ae(e)}}function V0(){const a=we(256,256),t=a.getContext("2d");t.fillStyle="#8080ff",t.fillRect(0,0,256,256);const e=en(31);for(let i=0;i<500;i++){const n=e()*256,s=e()*256,o=8+e()*30,r=t.createRadialGradient(n,s,1,n,s,o);r.addColorStop(0,`rgba(${120+e()*60},${120+e()*60},255,.4)`),r.addColorStop(1,"rgba(128,128,255,0)"),t.fillStyle=r,t.beginPath(),t.arc(n,s,o,0,Math.PI*2),t.fill()}return Ae(a)}const At={step:90,min:-990,cols:22,beachStart:909,oceanStart:1020,island1:{x:1255,z:-40,r:78},island2:{x:1430,z:380,r:52},airport:{x:-560,z:1210},spawn:{x:948,z:40,heading:-Math.PI/2}},_i={downtown:{name:"CENTRO FINANCEIRO",color:"#2b3f57"},midtown:{name:"MIDTOWN VICE",color:"#3a4a5c"},beach:{name:"VICE BEACH",color:"#5d4a45"},deco:{name:"OCEAN DRIVE",color:"#6b4b52"},favela:{name:"MORRO DO SOL",color:"#5e4536"},port:{name:"PORTO VICE",color:"#414850"},industrial:{name:"ZONA INDUSTRIAL",color:"#43484a"},residential:{name:"JARDIM TROPICAL",color:"#3f5040"},rural:{name:"INTERIOR",color:"#435239"},airport:{name:"AEROPORTO VICE",color:"#4a4d50"},swamp:{name:"PÂNTANO VERDE",color:"#33452f"},island:{name:"ILHAS TROPICAIS",color:"#3c5345"},park:{name:"PARQUE VICE",color:"#36502f"},beachsand:{name:"PRAIA",color:"#6b5e45"},ocean:{name:"OCEANO ATLÂNTICO",color:"#1a3d5c"}},W0=[["HOTEL VICE","#ff3d81","OCEAN DRIVE"],["PRAIA","#2ee6d6","BAR & GRILL"],["CLUB NEON","#ff3d81","MUSIC · DRINKS"],["BAR DO ZÉ","#ffb347","GELADA"],["BANCO VICE","#ffcf5c","SEU DINHEIRO"],["24 HORAS","#5ce88a","MERCADO"],["MOTEL","#ff3d81","POR HORA"],["TACO LOCO","#ffb347","MEXICANO"],["SUSHI VICE","#2ee6d6","FRESCO"],["GÁS","#ffcf5c","POSTO 24H"],["FARMÁCIA","#5ce88a","SAÚDE"],["ADEGA","#ff3d81","VINHOS"],["BOATE SOL","#ff3d81","OPEN LATE"],["CASSINO","#ffcf5c","FORTUNA"],["PIZZA","#ff9e4a","FORNO A LENHA"],["AÇAÍ","#5ce88a","TROPICAL"],["CHURRASCO","#ff3d81","RODÍZIO"],["VICE SHORES","#2ee6d6","A CIDADE"],["ARMAS VICE","#ffcf5c","LIBERDADE"],["GARAGEM","#2ee6d6","TUNING"],["ACADEMIA","#5ce88a","FORÇA"],["HOSPITAL","#ff4d5e","EMERGÊNCIA"],["POLÍCIA","#4aa8ff","DELEGACIA"],["CASSINO SOL","#ffcf5c","RODADAS"]];class X0{constructor(t,e="medium"){this.scene=t,this.quality=e,this.time=15.2,this.dayCount=1,this.weather="clear",this.rain=0,this.wind=.25,this.fogDensity=.0011,this.rng=en(20260716),this.colliders=[],this.colliderGrid=new Map,this.blocks=[],this.pois=[],this.neonSigns=[],this.lampPools=null,this.sunDir=new R(.6,.5,.3).normalize(),this.sun=null,this.materials={},this.routeLine=null,this._routeKey="",this._buildTextures()}_buildTextures(){this.tex={road:T0(),crosswalk:A0(),sidewalk:R0(),plaza:C0(),grass:P0(),sand:L0(),roof:I0(),frond:F0(),cloud:B0(),glow:z0(),lightPool:k0(),star:G0(),seaNormal:V0(),facades:N0()},this.tex.road.anisotropy=8,this.tex.sidewalk.anisotropy=8,this.tex.sand.repeat.set(1,1),this.tex.grass.repeat.set(1,1),this.facadeMats=this.tex.facades.map(t=>new tt({map:t.map,emissiveMap:t.emissive,emissive:new vt(16764810),emissiveIntensity:0,roughness:.72,metalness:t.key==="glass"?.42:.05})),this.facadeIndex={},this.tex.facades.forEach((t,e)=>{this.facadeIndex[t.key]=e}),this.mat={road:new tt({map:this.tex.road,roughness:.9,metalness:.05}),crosswalk:new tt({map:this.tex.crosswalk,transparent:!0,roughness:.9,depthWrite:!1}),sidewalk:new tt({map:this.tex.sidewalk,roughness:.92}),plaza:new tt({map:this.tex.plaza,roughness:.9}),grass:new tt({map:this.tex.grass,roughness:1}),sand:new tt({map:this.tex.sand,roughness:1}),roof:new tt({map:this.tex.roof,roughness:.95}),white:new tt({color:15263196,roughness:.8}),dark:new tt({color:1777188,roughness:.7}),metal:new tt({color:10133670,roughness:.35,metalness:.85}),rust:new tt({color:9067066,roughness:.9}),glass:new tt({color:9425896,roughness:.1,metalness:.9,transparent:!0,opacity:.55}),lamp:new tt({color:3356220,roughness:.6,metalness:.4}),lampGlow:new tt({color:16773320,emissive:16766602,emissiveIntensity:1.4,roughness:.4}),trunk:new tt({color:8018490,roughness:1}),frond:new tt({map:this.tex.frond,transparent:!0,alphaTest:.35,side:Me,roughness:.9,emissive:1454095,emissiveIntensity:.5}),containerA:new tt({color:11549242,roughness:.8}),containerB:new tt({color:3108751,roughness:.8}),containerC:new tt({color:4160074,roughness:.8}),shopGlass:new tt({color:1054752,emissive:16760432,emissiveIntensity:.55,roughness:.25,metalness:.4}),awning:new tt({color:9318218,roughness:.9})}}async build(t=()=>{}){const e=[["Preparando o céu…",()=>this._buildSky()],["Criando o oceano…",()=>this._buildWater()],["Terraplanagem…",()=>this._buildGround()],["Traçando rodovias…",()=>this._buildRoads()],["Erguendo a metrópole…",()=>this._buildCity()],["Plantando palmeiras…",()=>this._buildNature()],["Iluminando as ruas…",()=>this._buildStreetProps()],["Instalando neon…",()=>this._buildSigns()],["Construindo o porto…",()=>this._buildPort()],["Pavimentando o aeroporto…",()=>this._buildAirport()],["Criando as ilhas…",()=>this._buildIslands()],["Finalizando detalhes…",()=>this._buildExtras()]];for(let i=0;i<e.length;i++){const[n,s]=e[i];t(i/e.length,n),await new Promise(o=>requestAnimationFrame(()=>o())),s()}this._buildMinimapCanvas(),this._buildRoadGraph(),this.update(.016,{camera:null,playerPos:new R(At.spawn.x,0,At.spawn.z)}),t(1,"Pronto")}_addStatic(t,e,{shadow:i=!0,receive:n=!0}={}){if(!t)return null;const s=new U(t,e);return s.castShadow=i,s.receiveShadow=n,this.scene.add(s),s}_mergeAdd(t,e,i){if(!t.length)return null;const n=er(t,!1);return t.forEach(s=>s.dispose()),this._addStatic(n,e,i)}_buildSky(){this.skyUniforms={uTop:{value:new vt(2783958)},uHorizon:{value:new vt(16767400)},uBottom:{value:new vt(1713206)},uSunDir:{value:this.sunDir},uSunColor:{value:new vt(16767392)},uSunGlow:{value:1},uNight:{value:0}};const t=new ke(3600,32,20),e=new Ke({side:Xe,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec3 vDir;
        uniform vec3 uTop, uHorizon, uBottom, uSunColor, uSunDir;
        uniform float uSunGlow, uNight;
        void main(){
          float h = clamp(vDir.y, -0.2, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(clamp(h,0.0,1.0), 0.55));
          col = mix(uBottom, col, smoothstep(-0.12, 0.02, h));
          float sd = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 240.0) * 3.2;
          col += uSunColor * pow(sd, 12.0) * 0.18 * uSunGlow;
          // stars
          vec3 sp = floor(vDir * 380.0);
          float st = fract(sin(dot(sp, vec3(12.9898,78.233,45.164))) * 43758.5453);
          float star = smoothstep(0.9975, 1.0, st) * uNight * smoothstep(0.02, 0.3, h);
          col += vec3(0.9,0.95,1.0) * star * 1.6;
          gl_FragColor = vec4(col, 1.0);
        }`});this.sky=new U(t,e),this.sky.frustumCulled=!1,this.sky.renderOrder=-100,this.scene.add(this.sky);const i=new ke(3e3,32,20,0,$t,0,Math.PI*.52),n=new ge({map:this.tex.cloud,transparent:!0,opacity:.55,side:Xe,depthWrite:!1,fog:!1,color:16777215});this.clouds=new U(i,n),this.clouds.renderOrder=-90,this.clouds.frustumCulled=!1,this.scene.add(this.clouds);const s=new Gn({map:this.tex.glow,color:16769192,transparent:!0,depthWrite:!1,blending:ui,fog:!1});this.sunSprite=new ms(s),this.sunSprite.scale.set(420,420,1),this.sunSprite.renderOrder=-80,this.scene.add(this.sunSprite);const o=new Gn({map:this.tex.glow,color:14674175,transparent:!0,depthWrite:!1,blending:ui,fog:!1});this.moonSprite=new ms(o),this.moonSprite.scale.set(180,180,1),this.moonSprite.renderOrder=-80,this.scene.add(this.moonSprite),this.hemi=new hd(12376319,4866104,1.05),this.scene.add(this.hemi),this.sun=new Qo(16769712,2.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.quality==="high"?4096:this.quality==="low"?1024:2048,this.quality==="high"?4096:this.quality==="low"?1024:2048);const r=this.sun.shadow.camera;r.near=1,r.far=420,r.left=-120,r.right=120,r.top=120,r.bottom=-120,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun),this.scene.add(this.sun.target),this.moon=new Qo(9414911,0),this.scene.add(this.moon),this.scene.fog=new vr(16767400,this.fogDensity),this.scene.background=new vt(659488)}_updateSky(t,e){const i=this.time,n=Math.PI*((i-6)/12),s=Math.sin(n),o=new R(Math.cos(n),s,-.28*Math.cos(n*2)).normalize();this.sunDir.copy(o),this.skyUniforms.uSunDir.value.copy(o);const r=wt(s*1.6+.12,0,1),l=wt(1-Math.abs(s)*3.2,0,1),c=wt(-s*2.2,0,1);this.skyUniforms.uNight.value=c;const h=new vt(2783440),u=new vt(3811946),d=new vt(330266),f=new vt(12575743),g=new vt(16743765),v=new vt(1055283),m=d.clone().lerp(u,wt(l+r*.4,0,1)).lerp(h,r*.85),p=v.clone().lerp(g,wt(l*1.2,0,1)).lerp(f,r*.75);this.skyUniforms.uTop.value.copy(m),this.skyUniforms.uHorizon.value.copy(p),this.skyUniforms.uBottom.value.copy(c>.5?new vt(527382):p.clone().multiplyScalar(.5)),this.skyUniforms.uSunColor.value.setHex(s>0?16767392:10467583),this.skyUniforms.uSunGlow.value=wt(1-Math.abs(s)*2,.1,1),this.sun.position.copy(o).multiplyScalar(180),e&&(this.sun.position.add(e),this.sun.target.position.copy(e)),this.sun.intensity=Math.max(0,s)*2.9+l*.35*(s>-.05?1:0),this.sun.color.setHSL(.09+l*.03,.55-r*.2,.62+r*.12),this.sun.castShadow=this.quality!=="low"&&s>-.02,this.moon.position.copy(o).multiplyScalar(-200).add(e||new R),this.moon.intensity=c*.38,this.hemi.intensity=.18+r*.95+l*.12,this.hemi.color.copy(new vt(12572927).lerp(new vt(16757370),l*.7)),this.hemi.groundColor.setHex(c>.5?3811880:4866104),this.hemi.color.multiplyScalar(1+c*.25),this.sunSprite.position.copy(o).multiplyScalar(2400).add(e||new R),this.sunSprite.material.opacity=wt(s*3+.4,0,1)*(this.weather==="storm"?.35:1),this.sunSprite.material.color.setHex(s>.2?16773832:16751178),this.moonSprite.position.copy(o).multiplyScalar(-2300).add(e||new R),this.moonSprite.material.opacity=c*.9;const _=p.clone().lerp(new vt(6976128),this.rain*.35);this.scene.fog.color.copy(_),this.scene.fog.density=this.fogDensity*(1+this.rain*1.3+(this.weather==="fog"?2.2:0)),this.scene.background.copy(m),this.clouds.material.color.copy(new vt(16777215).lerp(p,.25)).multiplyScalar(.4+r*.8),this.clouds.material.opacity=.28+r*.38-c*.12,this.clouds.rotation.y+=t*.0035,this.clouds.position.copy(e||new R);const w=wt(1-r*1.4,0,1);for(const M of this.facadeMats)M.emissiveIntensity=w*1.15;this.litFactor=w,this.lampPoolMat&&(this.lampPoolMat.opacity=w*.9),this.lampGlowMat&&(this.lampGlowMat.emissiveIntensity=.4+w*2.2)}_buildWater(){const t=new Vt(5200,5200,190,190);t.rotateX(-Math.PI/2),this.waterUniforms={uTime:{value:0},uSunDir:{value:this.sunDir},uSunColor:{value:new vt(16770744)},uDeep:{value:new vt(473682)},uShallow:{value:new vt(2072222)},uFoam:{value:new vt(15400191)},uFog:{value:new vt(12575743)},uFogDensity:{value:this.fogDensity},uShore:{value:At.oceanStart}};const e=new Ke({uniforms:this.waterUniforms,fog:!1,vertexShader:`
        uniform float uTime;
        varying vec3 vWorld; varying vec3 vNormal; varying float vWave;
        void main(){
          vec3 p = position;
          float w1 = sin(p.x*0.028 + uTime*1.15)*0.55;
          float w2 = sin(p.z*0.043 - uTime*0.85)*0.42;
          float w3 = sin((p.x+p.z)*0.09 + uTime*1.8)*0.12;
          p.y += w1 + w2 + w3;
          vWave = w1 + w2;
          vec3 n = normalize(vec3(
            -0.028*0.55*cos(p.x*0.028+uTime*1.15) - 0.09*0.12*cos((p.x+p.z)*0.09+uTime*1.8),
            1.0,
            -0.043*0.42*cos(p.z*0.043-uTime*0.85) - 0.09*0.12*cos((p.x+p.z)*0.09+uTime*1.8)
          ));
          vNormal = n;
          vec4 wp = modelMatrix * vec4(p,1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        uniform float uTime, uFogDensity, uShore;
        uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uFoam, uFog;
        varying vec3 vWorld; varying vec3 vNormal; varying float vWave;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
        }
        void main(){
          // the ocean plane sits under the whole map; never let it swamp the land
          if (vWorld.x < uShore + 2.0) discard;
          vec3 viewDir = normalize(cameraPosition - vWorld);
          vec3 n = normalize(vNormal);
          float fres = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
          vec3 col = mix(uDeep, uShallow, clamp(fres*0.85 + 0.18, 0.0, 1.0));
          // sun reflection
          vec3 h = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(dot(n, h), 0.0), 180.0);
          col += uSunColor * spec * 2.2;
          float sparkle = pow(max(dot(n, h), 0.0), 40.0) * 0.18;
          col += uSunColor * sparkle;
          // shoreline foam
          float shoreDist = vWorld.x - uShore;
          float band = smoothstep(52.0, 2.0, shoreDist) * step(-8.0, shoreDist);
          float n1 = noise(vWorld.xz * 0.10 + vec2(uTime*0.5, 0.0));
          float n2 = noise(vWorld.xz * 0.24 - vec2(0.0, uTime*0.8));
          float foam = band * smoothstep(0.45, 0.85, n1*0.65 + n2*0.5 + sin(vWorld.x*0.3 + uTime*2.0)*0.18);
          col = mix(col, uFoam, foam * 0.85);
          // wave crests
          col += vec3(0.05,0.10,0.10) * smoothstep(0.6, 1.0, vWave);
          // distance fog
          float d = length(cameraPosition - vWorld);
          float fogF = 1.0 - exp(-uFogDensity*uFogDensity*d*d*1.4);
          col = mix(col, uFog, clamp(fogF, 0.0, 0.92));
          gl_FragColor = vec4(col, 1.0);
        }`});this.water=new U(t,e),this.water.position.y=-.42,this.water.receiveShadow=!1,this.water.renderOrder=2,this.scene.add(this.water)}_buildGround(){const t=new Vt(3e3,3400,1,1);t.rotateX(-Math.PI/2);const e=this.tex.grass.clone();e.repeat.set(120,136),e.needsUpdate=!0;const i=this.mat.grass.clone();i.map=e;const n=new U(t,i);n.position.set(-500,0,0),n.receiveShadow=!0,this.scene.add(n);const s=new Vt(130,2400,1,1);s.rotateX(-Math.PI/2);const o=this.tex.sand.clone();o.repeat.set(9,160),o.needsUpdate=!0;const r=this.mat.sand.clone();r.map=o;const l=new U(s,r);l.position.set(At.beachStart+55,.08,0),l.receiveShadow=!0,this.scene.add(l);const c=new Vt(26,2400);c.rotateX(-Math.PI/2);const h=new tt({color:9074260,roughness:.55,metalness:.15}),u=new U(c,h);u.position.set(At.oceanStart-6,.09,0),this.scene.add(u);const d=new Vt(1960,1960);d.rotateX(-Math.PI/2);const f=new tt({color:5526092,roughness:.95}),g=new U(d,f);g.position.set(-45,.03,-45),g.receiveShadow=!0,this.scene.add(g)}_buildRoads(){const t=[],e=[];for(let s=0;s<At.cols;s++)e.push(At.min+s*At.step);this.roadLines=e;const i=e[e.length-1]-e[0]+18;for(const s of e){const o=new Vt(18,i,1,1);o.rotateX(-Math.PI/2),o.translate(s,.12,(e[0]+e[e.length-1])/2);const r=o.attributes.uv;for(let h=0;h<r.count;h++)r.setY(h,r.getY(h)*(i/18));t.push(o);const l=new Vt(18,i,1,1);l.rotateX(-Math.PI/2),l.rotateY(Math.PI/2),l.translate((e[0]+e[e.length-1])/2,.12,s);const c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setY(h,c.getY(h)*(i/18));t.push(l)}this._mergeAdd(t,this.mat.road,{shadow:!1,receive:!0});const n=[];for(let s=0;s<e.length;s++)for(let o=0;o<e.length;o++){if((s+o)%3!==0)continue;const r=e[s],l=e[o];for(const c of[-1,1]){const h=new Vt(18,6);h.rotateX(-Math.PI/2),h.translate(r+c*11,.14,l),n.push(h);const u=new Vt(18,6);u.rotateX(-Math.PI/2),u.rotateY(Math.PI/2),u.translate(r,.14,l+c*11),n.push(u)}}this._mergeAdd(n,this.mat.crosswalk,{shadow:!1,receive:!1}),this.roadSegments=[];for(const s of e)this.roadSegments.push({x1:s,z1:e[0],x2:s,z2:e[e.length-1],w:18}),this.roadSegments.push({x1:e[0],z1:s,x2:e[e.length-1],z2:s,w:18})}_buildCity(){this._definePOIs();const t=this.tex.facades.map(()=>[]),e=[],i=[],n=[],s=[],o=[],r=this.rng,l=this.roadLines,c=At.step-18;for(let h=0;h<At.cols-1;h++)for(let u=0;u<At.cols-1;u++){const d=l[h]+At.step/2,f=l[u]+At.step/2,g=c/2,v={i:h,j:u,x:d,z:f,minX:d-g,maxX:d+g,minZ:f-g,maxZ:f+g,district:this._districtFor(d,f)};this.blocks.push(v);const m=this.pois.find(_=>_.block&&_.block[0]===h&&_.block[1]===u);if(m){this._buildPOIBuilding(m,v,t,e,s),this._slab(v,i,"plaza");continue}if(this._isPark(h,u)){this._slab(v,n,"grass"),v.park=!0;continue}const p=v.district;if(p==="port"||p==="airport"){this._slab(v,i,"plaza");continue}if(p==="favela"){this._slab(v,i,"sidewalk");const _=4+Math.floor(r()*4);for(let w=0;w<_;w++){const M=pt(r,9,16),T=pt(r,9,15),E=pt(r,5,17),x=d+pt(r,-g+M/2+1,g-M/2-1),b=f+pt(r,-g+T/2+1,g-T/2-1);this._makeBuilding(x,b,M,T,E,Ui(r,["favela","favela","coral","concrete"]),t,e,{roofProps:r()<.35})}continue}if(this._slab(v,i,"sidewalk"),p==="downtown"||p==="midtown"){const _=p==="downtown"?r()<.35?1:r()<.6?2:3:2+Math.floor(r()*2),w=this._subdivide(v,_,r);for(const M of w){const T=r()<.6,E=pt(r,15,Math.min(30,M.w-2)),x=pt(r,15,Math.min(30,M.d-2)),b=p==="downtown"?pt(r,45,175):pt(r,24,70),D=T?"glass":Ui(r,["concrete","white","deco","glass"]);this._makeTower(M.x,M.z,E,x,b,D,t,e,s,r)}}else if(p==="deco"||p==="beach"){const w=this._subdivide(v,2,r);for(const M of w){const T=pt(r,18,Math.min(34,M.w-2)),E=pt(r,15,Math.min(26,M.d-2)),x=pt(r,14,42),b=Ui(r,["deco","white","pink","coral"]);this._makeBuilding(M.x,M.z,T,E,x,b,t,e,{shop:!0,roofProps:!0,shopGeos:s})}}else if(p==="industrial"){const _=pt(r,34,62),w=pt(r,28,54),M=pt(r,9,18);this._makeBuilding(d,f,_,w,M,"industrial",t,e,{shop:r()<.4,shopGeos:s})}else if(p==="rural"){if(r()<.55){const _=pt(r,9,14),w=pt(r,9,13),M=pt(r,4,7),T=d+pt(r,-g+16,g-16),E=f+pt(r,-g+16,g-16);this._makeBuilding(T,E,_,w,M,Ui(r,["white","coral","deco"]),t,e,{roofProps:!0})}}else{const _=r()<.5?3:4,w=this._subdivide(v,_,r);for(const M of w){if(r()<.12){this._makePool(M.x,M.z,M.w*.6,M.d*.6,o);continue}const T=pt(r,9,Math.min(15,M.w-2)),E=pt(r,9,Math.min(14,M.d-2)),x=pt(r,4,10),b=Ui(r,["white","coral","deco","pink"]);this._makeBuilding(M.x,M.z,T,E,x,b,t,e,{roofProps:r()<.5})}}}if(this.facadeMeshes=[],t.forEach((h,u)=>{if(!h.length)return;const d=this._mergeAdd(h,this.facadeMats[u],{shadow:!0,receive:!0});d&&this.facadeMeshes.push(d)}),this._mergeAdd(e,this.mat.roof,{shadow:!0,receive:!0}),this._mergeAdd(i,this.mat.sidewalk,{shadow:!1,receive:!0}),this._mergeAdd(n,this.mat.grass,{shadow:!1,receive:!0}),this._mergeAdd(s,this.mat.shopGlass,{shadow:!1,receive:!0}),o.length){const h=new tt({color:2795464,roughness:.1,metalness:.5,transparent:!0,opacity:.85});this._mergeAdd(o,h,{shadow:!1,receive:!0})}}_subdivide(t,e,i){const n=[];if(e<=1)return[{x:t.x+pt(i,-8,8),z:t.z+pt(i,-8,8),w:56,d:56}];if(e===2){const s=i()<.5;for(let o=0;o<2;o++)n.push({x:t.x+(s?o?18:-18:pt(i,-8,8)),z:t.z+(s?pt(i,-8,8):o?18:-18),w:s?34:60,d:s?60:34});return n}for(let s=0;s<e;s++){const o=s%2?17:-17,r=s<2?-17:17;n.push({x:t.x+o+pt(i,-4,4),z:t.z+r+pt(i,-4,4),w:30,d:30})}return n}_slab(t,e,i){const n=At.step-18,s=new Vt(n,n);s.rotateX(-Math.PI/2),s.translate(t.x,.1,t.z);const o=s.attributes.uv;for(let r=0;r<o.count;r++)o.setXY(r,o.getX(r)*(n/18),o.getY(r)*(n/18));e.push(s)}_makeBuilding(t,e,i,n,s,o,r,l,c={}){const h=this.facadeIndex[o]??3;this._addWalls(t,e,i,n,s,.1,h,r[h]),this._addRoof(t,e,i,n,.1+s,l),this._collide(t,e,i,n,s),c.shop&&this._addShopfront(t,e,i,n,c.shopGeos),c.roofProps&&this._addRoofProps(t,e,i,n,s)}_makeTower(t,e,i,n,s,o,r,l,c,h){const u=this.facadeIndex[o]??0,d=r[u];if(s>70&&h()<.7){const g=s*pt(h,.35,.55);this._addWalls(t,e,i,n,g,.1,u,d),this._addRoof(t,e,i,n,.1+g,l);const v=i*pt(h,.55,.8),m=n*pt(h,.55,.8);this._addWalls(t,e,v,m,s-g,.1+g,u,d),this._addRoof(t,e,v,m,.1+s,l),this._collide(t,e,i,n,s),this._addRoofProps(t,e,v,m,s)}else this._addWalls(t,e,i,n,s,.1,u,d),this._addRoof(t,e,i,n,.1+s,l),this._collide(t,e,i,n,s),this._addRoofProps(t,e,i,n,s);this._addShopfront(t,e,i,n,c)}_addWalls(t,e,i,n,s,o,r,l){const u=[{width:i,rotY:0,px:0,pz:n/2},{width:i,rotY:Math.PI,px:0,pz:-n/2},{width:n,rotY:Math.PI/2,px:i/2,pz:0},{width:n,rotY:-Math.PI/2,px:-i/2,pz:0}];for(const d of u){const f=new Vt(d.width,s,1,1),g=f.attributes.uv;for(let v=0;v<g.count;v++)g.setXY(v,g.getX(v)*(d.width/9),g.getY(v)*(s/7.2));f.rotateY(d.rotY),f.translate(t+d.px,o+s/2,e+d.pz),l.push(f)}}_addRoof(t,e,i,n,s,o){const r=new Vt(i,n);r.rotateX(-Math.PI/2);const l=r.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*(i/7),l.getY(c)*(n/7));r.translate(t,s,e),o.push(r)}_addShopfront(t,e,i,n,s){if(!s)return;const o=.1;for(const r of[{width:i,rotY:0,px:0,pz:n/2+.06},{width:i,rotY:Math.PI,px:0,pz:-n/2-.06},{width:n,rotY:Math.PI/2,px:i/2+.06,pz:0},{width:n,rotY:-Math.PI/2,px:-i/2-.06,pz:0}]){const l=new Vt(r.width,3.6);l.rotateY(r.rotY),l.translate(t+r.px,o+1.8,e+r.pz),s.push(l)}}_addRoofProps(t,e,i,n,s){this.roofPropGeos||(this.roofPropGeos={tanks:[],ac:[],antennas:[]});const o=this.rng;if(i>12&&n>12){const r=1+Math.floor(o()*3);for(let l=0;l<r;l++){const c=new X(1.4,1,1.4);c.translate(t+pt(o,-i/3,i/3),s+.6,e+pt(o,-n/3,n/3)),this.roofPropGeos.ac.push(c)}if(o()<.45){const l=new Qt(1.2,1.2,2.4,8);l.translate(t+pt(o,-i/3,i/3),s+1.3,e+pt(o,-n/3,n/3)),this.roofPropGeos.tanks.push(l)}if(o()<.4){const l=new Qt(.08,.12,pt(o,3,8),4);l.translate(t+pt(o,-i/3,i/3),s+3,e+pt(o,-n/3,n/3)),this.roofPropGeos.antennas.push(l)}}}_makePool(t,e,i,n,s){const o=new Vt(i,n);o.rotateX(-Math.PI/2),o.translate(t,.16,e),s.push(o);const r=new Vt(i+5,n+5);r.rotateX(-Math.PI/2),r.translate(t,.12,e)}_collide(t,e,i,n,s){const o={minX:t-i/2,maxX:t+i/2,minZ:e-n/2,maxZ:e+n/2,h:s,x:t,z:e};this.colliders.push(o);const r=Math.floor(o.minX/40),l=Math.floor(o.maxX/40),c=Math.floor(o.minZ/40),h=Math.floor(o.maxZ/40);for(let u=r;u<=l;u++)for(let d=c;d<=h;d++){const f=u+","+d;this.colliderGrid.has(f)||this.colliderGrid.set(f,[]),this.colliderGrid.get(f).push(o)}}collidersNear(t,e,i=6){const n=[],s=Math.floor((t-i)/40),o=Math.floor((t+i)/40),r=Math.floor((e-i)/40),l=Math.floor((e+i)/40);for(let c=s;c<=o;c++)for(let h=r;h<=l;h++){const u=this.colliderGrid.get(c+","+h);if(u)for(const d of u)n.includes(d)||n.push(d)}return n}_districtFor(t,e){return t>1e3?"ocean":t>900?"beachsand":t>700?"deco":t<-1e3?"rural":t>300&&e>380?"favela":t<-650&&e>400?"airport":t>200&&e<-560?"industrial":t<-250&&e<-560?"port":t>-420&&t<260&&e>-420&&e<260?"downtown":t>-600&&t<400&&e>-600&&e<400?"midtown":t<-1e3||t<-600&&e>300?"rural":"residential"}_isPark(t,e){return t===5&&e===15||t===8&&e===16||t===15&&e===4||t===3&&e===6||t===12&&e===18}_definePOIs(){const t=[{id:"safehouse",name:"Apartamento na Praia",type:"apartment",icon:"🏠",block:[20,10],interior:"apartment",color:"#5ce88a",desc:"Seu apartamento. Durma, salve e troque de roupa."},{id:"club",name:"Club Neon",type:"club",icon:"🎧",block:[20,8],interior:"club",color:"#ff3d81",desc:"A balada mais quente de Vice Beach."},{id:"restaurant",name:"Cuban Corner",type:"restaurant",icon:"🍔",block:[20,11],interior:"restaurant",color:"#ffb347",desc:"Comida cubana e café forte."},{id:"hotel",name:"Hotel Vice",type:"hotel",icon:"🏨",block:[20,12],interior:"hotel",color:"#2ee6d6",desc:"Check-in, descanso e vista para o mar."},{id:"bar",name:"Bar do Zé",type:"bar",icon:"🍺",block:[20,13],interior:"bar",color:"#ffcf5c",desc:"Cerveja gelada e conversa fiada."},{id:"clothes",name:"Praia Moda",type:"clothes",icon:"👕",block:[19,9],interior:"clothes",color:"#ff3d81",desc:"Roupas, cortes e tatuagens."},{id:"gunshop",name:"Armas Vice",type:"gunshop",icon:"🔫",block:[7,11],interior:"gunshop",color:"#ff4d5e",desc:"Armamento discreto, sem perguntas."},{id:"bank",name:"Banco Vice",type:"bank",icon:"🏦",block:[11,8],interior:"bank",color:"#ffcf5c",desc:"Depósitos, saques e cofres."},{id:"police",name:"Delegacia Vice",type:"police",icon:"🚓",block:[9,6],interior:null,color:"#4aa8ff",desc:"Melhor não entrar com estrelas."},{id:"hospital",name:"Hospital Vice",type:"hospital",icon:"🏥",block:[10,13],interior:"hospital",color:"#ff4d5e",desc:"Cura ferimentos por um preço."},{id:"supermarket",name:"Mercado Tropical",type:"market",icon:"🛒",block:[5,11],interior:"market",color:"#5ce88a",desc:"Comida, bebida e itens de viagem."},{id:"casino",name:"Cassino Sol",type:"casino",icon:"🎰",block:[14,10],interior:"casino",color:"#ffcf5c",desc:"Tente a sorte no blackjack."},{id:"garage",name:"Garagem Vice",type:"garage",icon:"🔧",block:[14,12],interior:"garage",color:"#2ee6d6",desc:"Pintura, neon e melhorias."},{id:"gym",name:"Academia Ferro",type:"gym",icon:"💪",block:[6,13],interior:"gym",color:"#5ce88a",desc:"Treine para aumentar sua vida."},{id:"dealer",name:"Vice Motors",type:"dealer",icon:"🚗",block:[16,7],interior:"dealer",color:"#ffb347",desc:"Carros novos e usados."},{id:"mansion",name:"Mansão Del Sol",type:"mansion",icon:"🏰",block:[2,16],interior:null,color:"#ff3d81",desc:"O último encontro."},{id:"basketball",name:"Quadra do Parque",type:"activity",icon:"🏀",block:[5,15],interior:null,color:"#ff9e4a",desc:"Basquete de rua."},{id:"pier",name:"Píer de Pesca",type:"activity",icon:"🎣",pos:[1006,460],interior:null,color:"#2ee6d6",desc:"Pesque e venda o que pegar."},{id:"race",name:"Corrida da Praia",type:"activity",icon:"🏁",pos:[938,-420],interior:null,color:"#ffcf5c",desc:"Corrida de rua contra o relógio."},{id:"helipad",name:"Heliponto Vice",type:"activity",icon:"🚁",pos:[940,-760],interior:null,color:"#4aa8ff",desc:"Pegue um helicóptero."},{id:"island",name:"Ilha Coral",type:"island",icon:"🏝️",pos:[1255,-40],interior:null,color:"#5ce88a",desc:"Paraíso particular. Vá de barco."},{id:"airport",name:"Aeroporto Vice",type:"airport",icon:"✈️",pos:[-560,1210],interior:null,color:"#4aa8ff",desc:"Pista, hangares e voos."}],e=this.roadLines;for(const i of t){const n={...i,position:new R};if(i.block){const[s,o]=i.block,r=e[s]+At.step/2,l=e[o]+At.step/2;n.position.set(r,0,l),n.blockCenter={x:r,z:l};let c="w";s<19&&(l>0?c="n":c="s",s<8&&(c="e")),c==="w"?n.door={x:r-24,z:l,heading:-Math.PI/2}:c==="e"?n.door={x:r+24,z:l,heading:Math.PI/2}:c==="n"?n.door={x:r,z:l-24,heading:Math.PI}:n.door={x:r,z:l+24,heading:0},n.facing=c}else n.position.set(i.pos[0],0,i.pos[1]),n.door={x:i.pos[0],z:i.pos[1],heading:0};this.pois.push(n)}}_buildPOIBuilding(t,e,i,n,s){if(["activity","island","airport","mansion","police"].includes(t.type)){t.type==="police"&&(this._makeBuilding(e.x,e.z,40,32,14,"concrete",i,n,{shop:!0,shopGeos:s,roofProps:!0}),this._addSign(t,e,"DELEGACIA","#4aa8ff")),t.type==="mansion"&&(this._makeBuilding(e.x,e.z,38,30,12,"white",i,n,{roofProps:!0}),this._makeBuilding(e.x-18,e.z+18,12,12,5,"white",i,n,{}),this._addSign(t,e,"MANSÃO DEL SOL","#ff3d81"));return}const o={apartment:"white",club:"pink",restaurant:"coral",hotel:"deco",bar:"coral",clothes:"pink",gunshop:"concrete",bank:"glass",hospital:"white",market:"white",casino:"deco",garage:"industrial",gym:"concrete",dealer:"glass"},l={apartment:18,club:12,restaurant:8,hotel:28,bar:9,clothes:8,gunshop:8,bank:34,hospital:22,market:9,casino:16,garage:10,gym:10,dealer:11}[t.type]??10,c=o[t.type]??"white";this._makeBuilding(e.x,e.z,42,34,l,c,i,n,{shop:!0,shopGeos:s,roofProps:!0}),this._addSign(t,e,t.name.toUpperCase(),t.color,!0)}_addSign(t,e,i,n,s=!1){const o=t.facing||"w",r=s?$l(i.replace("APARTAMENTO NA PRAIA","APARTAMENTO"),n,t.type.toUpperCase()):O0(i,"#0c0f18",n,t.type.toUpperCase()),l=new ge({map:r,transparent:!0,side:Me,toneMapped:!1}),c=12,h=3.7,u=new U(new Vt(c,h),l),d=7.5,f=21.4;o==="w"?(u.position.set(e.x-f,d,e.z),u.rotation.y=-Math.PI/2):o==="e"?(u.position.set(e.x+f,d,e.z),u.rotation.y=Math.PI/2):o==="n"?(u.position.set(e.x,d,e.z-f),u.rotation.y=Math.PI):(u.position.set(e.x,d,e.z+f),u.rotation.y=0),this.scene.add(u),this.neonSigns.push({mesh:u,mat:l,base:1})}_buildNature(){const t=this.rng,e=[],i=(u,d,f=1,g=t()*$t)=>{u<-1400||u>1500||Math.hypot(u-At.spawn.x,d-At.spawn.z)<14||e.push({x:u,z:d,s:f,rot:g})};for(let u=-1050;u<1050;u+=pt(t,20,34))i(At.beachStart+pt(t,12,55),u,pt(t,.85,1.3));for(let u=0;u<this.roadLines.length;u+=2){const d=this.roadLines[u];for(let f=-1e3;f<1e3;f+=45)t()<.35&&i(d+(t()>.5?12:-12),f+pt(t,-6,6),pt(t,.8,1.15)),t()<.35&&i(f+pt(t,-6,6),d+(t()>.5?12:-12),pt(t,.8,1.15))}for(const u of this.blocks)if(u.park)for(let d=0;d<26;d++)i(u.x+pt(t,-30,30),u.z+pt(t,-30,30),pt(t,.8,1.35));for(const u of[At.island1,At.island2])for(let d=0;d<18;d++){const f=t()*$t,g=Math.sqrt(t())*u.r*.8;i(u.x+Math.cos(f)*g,u.z+Math.sin(f)*g,pt(t,.9,1.4))}for(let u=0;u<260;u++)i(pt(t,-1450,-1e3),pt(t,-1100,1100),pt(t,.9,1.5));this.palms=e;const n=[],s=[];for(const u of e){const d=7.5*u.s;let f=0,g=0,v=pt(t,-.12,.12);for(let m=0;m<3;m++){const p=new Qt(.18*u.s*(1-m*.12),.24*u.s*(1-m*.08),d/3,6,1);p.rotateZ(v),p.translate(u.x+f,g+d/6,u.z),n.push(p),g+=d/3*Math.cos(v),f+=d/3*Math.sin(-v),v+=pt(t,-.05,.05)}for(let m=0;m<7;m++){const p=m/7*$t+u.rot,_=new Vt(7*u.s,3.4*u.s);_.rotateX(-Math.PI/2+.18),_.rotateZ(-.32-pt(t,0,.15)),_.rotateY(p),_.translate(u.x+f,g-.2,u.z),s.push(_)}}this.palmTrunks=this._mergeAdd(n,this.mat.trunk,{shadow:!0,receive:!0}),this.palmFronds=this._mergeAdd(s,this.mat.frond,{shadow:!0,receive:!1}),this.palmFronds&&(this.palmFronds.castShadow=!1);const o=new bi(2.4,6,5),r=new tt({color:2902570,roughness:1}),l=220,c=new gs(o,r,l),h=new fe;for(let u=0;u<l;u++){const d=pt(t,-1550,-950),f=pt(t,-1400,1400);h.position.set(d,3,f),h.scale.setScalar(pt(t,.7,1.6)),h.rotation.y=t()*$t,h.updateMatrix(),c.setMatrixAt(u,h.matrix)}c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c)}_buildStreetProps(){const t=this.rng,e=[],i=new ge({map:this.tex.lightPool,transparent:!0,opacity:0,blending:ui,depthWrite:!1});this.lampPoolMat=i;const n=[],s=[],o=[],r=[],l=[],c=this.roadLines;for(const v of c)for(let m=-980;m<=890;m+=60)for(const p of[-1,1]){if(t()<.35)continue;const _=v+p*12.2,w=m;if(this._pointBlocked(_,w))continue;e.push(...this._lampGeos(_,w)),t()<.6&&n.push(this._poolGeo(_,w));const M=m,T=v+p*12.2;!this._pointBlocked(M,T)&&t()<.5&&(e.push(...this._lampGeos(M,T)),t()<.5&&n.push(this._poolGeo(M,T)))}this._mergeAdd(e,this.mat.lamp,{shadow:!0,receive:!1});const h=new tt({color:16774096,emissive:16764794,emissiveIntensity:1.6});this.lampGlowMat=h;for(const v of this.lampPositions||[]);const u=[];for(const v of c)for(let m=-980;m<=890;m+=60)for(const p of[-1,1]){const _=v+p*12.2,w=m;if(this._pointBlocked(_,w))continue;const M=new X(1.2,.25,.5);M.translate(_+p*.8,7.1,w),u.push(M)}this._mergeAdd(u,h,{shadow:!1,receive:!1}),this.lampPoolMesh=this._mergeAdd(n,i,{shadow:!1,receive:!1}),this.lampPoolMesh&&(this.lampPoolMesh.renderOrder=5);for(const v of this.blocks){if(v.park)continue;const m=2+Math.floor(t()*3);for(let p=0;p<m;p++){const _=Math.floor(t()*4),w=pt(t,-28,28);let M=v.x,T=v.z;if(_===0?(M=v.x+w,T=v.minZ+3):_===1?(M=v.x+w,T=v.maxZ-3):_===2?(M=v.minX+3,T=v.z+w):(M=v.maxX-3,T=v.z+w),!this._pointBlocked(M,T))if(t()<.5){const E=new X(2.2,.45,.7);E.translate(M,.5,T),s.push(E);const x=new X(.15,.5,.7);x.translate(M-.8,.25,T),s.push(x);const b=new X(.15,.5,.7);b.translate(M+.8,.25,T),s.push(b)}else if(t()<.5){const E=new Qt(.4,.32,1,8);E.translate(M,.6,T),o.push(E)}else{const E=new Qt(.16,.18,.8,6);E.translate(M,.5,T),r.push(E)}}if(t()<.18){const p=v.minX+2.5,_=v.minZ+2.5;l.push(...this._trafficLightGeos(p,_))}}this._mergeAdd(s,new tt({color:7031343,roughness:.9}),{shadow:!0}),this._mergeAdd(o,this.mat.dark,{shadow:!0}),this._mergeAdd(r,new tt({color:11549242,roughness:.6}),{shadow:!0}),this._mergeAdd(l,this.mat.dark,{shadow:!0});const d=[],f=[];for(let v=-1e3;v<1e3;v+=pt(t,18,40)){const m=At.beachStart+pt(t,20,95);if(Math.hypot(m-At.spawn.x,v-At.spawn.z)<16)continue;const p=new bi(2.6,1.2,8);p.translate(m,2.4,v),d.push(p);const _=new Qt(.06,.06,2.2,5);if(_.translate(m,1.1,v),f.push(_),t()<.7){const w=new X(1.6,.18,.7);w.rotateY(t()*$t),w.translate(m+pt(t,-3,3),.4,v+pt(t,-3,3)),d.push(w)}}const g=new tt({color:16735610,roughness:.85,side:Me});this._mergeAdd(d,g,{shadow:!0}),this._mergeAdd(f,this.mat.metal,{shadow:!1});for(let v=-800;v<=800;v+=320){const m=At.beachStart+70;this._lifeguardTower(m,v)}this.roofPropGeos&&(this._mergeAdd(this.roofPropGeos.ac,new tt({color:12172738,roughness:.7}),{shadow:!0}),this._mergeAdd(this.roofPropGeos.tanks,new tt({color:8022613,roughness:.9}),{shadow:!0}),this._mergeAdd(this.roofPropGeos.antennas,this.mat.metal,{shadow:!0}))}_pointBlocked(t,e){const i=this.collidersNear(t,e,1);for(const n of i)if(t>n.minX-.5&&t<n.maxX+.5&&e>n.minZ-.5&&e<n.maxZ+.5)return!0;return!1}_lampGeos(t,e){const i=[],n=new Qt(.12,.16,7,6);n.translate(t,3.6,e),i.push(n);const s=new X(2,.15,.2);s.translate(t+1,7,e),i.push(s);const o=new X(1.2,.3,.5);return o.translate(t+2,7.05,e),i.push(o),i}_poolGeo(t,e){const i=new Vt(11,11);return i.rotateX(-Math.PI/2),i.translate(t,.18,e),i}_trafficLightGeos(t,e){const i=[],n=new Qt(.14,.16,6,6);n.translate(t,3,e),i.push(n);const s=new X(.5,1.5,.5);s.translate(t,5.8,e),i.push(s);const o=new X(5,.18,.18);o.translate(t+2.5,6,e),i.push(o);const r=new X(.4,.5,.4);return r.translate(t+4.8,5.8,e),i.push(r),i}_lifeguardTower(t,e){const i=new ee,n=new tt({color:8376536,roughness:.8}),s=new tt({color:15788250,roughness:.9}),o=new U(new X(5,.5,5),n);o.position.set(t,1.8,e);const r=new U(new X(3.4,2.2,3.4),s);r.position.set(t,3.2,e);const l=new U(new bi(3.4,1.5,4),n);l.position.set(t,5,e),l.rotation.y=Math.PI/4,i.add(o,r,l);for(const[c,h]of[[-2,-2],[2,-2],[-2,2],[2,2]]){const u=new U(new X(.3,2,.3),s);u.position.set(t+c,1,e+h),i.add(u)}i.traverse(c=>{c.castShadow=!0,c.receiveShadow=!0}),this.scene.add(i)}_buildSigns(){const t=this.rng;let e=0;const i=this.blocks.filter(s=>["deco","beach","downtown","midtown"].includes(s.district));for(const s of i){if(t()>.3)continue;if(e++>26)break;const[o,r,l]=Ui(t,W0),c=$l(o,r,l),h=new ge({map:c,transparent:!0,side:Me,toneMapped:!1}),u=new U(new Vt(11,3.4),h),d=Math.floor(t()*4);d===0?(u.position.set(s.x,pt(t,7,16),s.minZ-1),u.rotation.y=Math.PI):d===1?u.position.set(s.x,pt(t,7,16),s.maxZ+1):d===2?(u.position.set(s.minX-1,pt(t,7,16),s.z),u.rotation.y=-Math.PI/2):(u.position.set(s.maxX+1,pt(t,7,16),s.z),u.rotation.y=Math.PI/2),this.scene.add(u),this.neonSigns.push({mesh:u,mat:h,base:1,flicker:t()<.2})}const n=[["VICE SHORES","A CIDADE NÃO DORME","#ff3d81","#2a1b4a"],["PRAIA VICE","SOL O ANO INTEIRO","#ffb347","#8a2b5a"],["NEON NIGHTS","CLUB · BAR · MUSIC","#2ee6d6","#1a2a5a"],["DEL SOL","TEQUILA PREMIUM","#ffcf5c","#7a1f3a"],["CORAL ISLAND","PARAÍSO A 10 MINUTOS","#5ce88a","#1a4a5a"]];for(let s=0;s<5;s++){const[o,r,l,c]=n[s],h=U0(o,r,l,c),u=new ge({map:h,toneMapped:!1}),d=new U(new Vt(18,11),u),f=this.blocks[Math.floor(t()*this.blocks.length)];if(!f||f.park)continue;d.position.set(f.x+pt(t,-10,10),pt(t,14,26),f.z+pt(t,-10,10)),d.rotation.y=t()*$t,this.scene.add(d);const g=this.mat.metal;for(const v of[-6,6]){const m=new U(new Qt(.15,.15,d.position.y,5),g);m.position.set(d.position.x+Math.cos(d.rotation.y)*v,d.position.y/2,d.position.z-Math.sin(d.rotation.y)*v),this.scene.add(m)}}}_buildPort(){const t=this.rng,e=-520,i=-760,n=new U(new Vt(520,210),new tt({color:1194058,roughness:.12,metalness:.5}));n.rotation.x=-Math.PI/2,n.position.set(e,.14,i-175),this.scene.add(n);const s=new U(new X(420,2,120),new tt({color:7039846,roughness:.95}));s.position.set(e,.1,i-80),s.receiveShadow=!0,this.scene.add(s);const o=[this.mat.containerA,this.mat.containerB,this.mat.containerC];for(let d=0;d<55;d++){const m=e+pt(t,-190,190),p=i+pt(t,-70,30),_=Math.floor(t()*3);for(let w=0;w<=_;w++){const M=new U(new X(12,5,6),Ui(t,o));M.position.set(m,2.7+w*5,p),M.castShadow=!0,M.receiveShadow=!0,this.scene.add(M)}this._collide(m,p,12,6,5*(_+1))}for(let d=0;d<4;d++){const f=new ee,g=new tt({color:14197562,roughness:.6,metalness:.4}),v=new tt({color:10132118,roughness:.5,metalness:.5}),m=new U(new X(3,46,3),v);m.position.y=23,f.add(m);const p=new U(new X(46,2.2,2.2),g);p.position.set(12,46,0),f.add(p);const _=new U(new X(5,5,5),g);_.position.set(0,44,0),f.add(_);const w=new U(new X(7,3,3),v);w.position.set(-12,46,0),f.add(w),f.position.set(e-170+d*110,0,i-80),f.traverse(M=>{M.castShadow=!0}),this.scene.add(f),this._collide(e-170+d*110,i-80,4,4,50)}const r=new ee,l=new tt({color:2832970,roughness:.8}),c=new U(new X(120,10,26),l);c.position.y=3,r.add(c);const h=new U(new X(116,2,22),new tt({color:9079424,roughness:.9}));h.position.y=9,r.add(h);const u=new U(new X(16,16,20),new tt({color:14210248,roughness:.8}));u.position.set(-45,17,0),r.add(u);for(let d=0;d<6;d++){const f=new U(new X(14,5,16),Ui(t,o));f.position.set(5+d%3*17,12.5,d<3?-5:5),r.add(f)}r.position.set(e+40,-1,i-205),r.rotation.y=.06,r.traverse(d=>{d.castShadow=!0}),this.scene.add(r);for(let d=0;d<10;d++){const f=this._makeBoatMesh(Ui(t,[16777215,3043226,14178906,2787946]));f.position.set(At.oceanStart+pt(t,20,90),-.1,-700+d*26+pt(t,-4,4)),f.rotation.y=t()*.3,this.scene.add(f)}}_makeBoatMesh(t){const e=new ee,i=new tt({color:t,roughness:.4,metalness:.2}),n=new U(new Qt(2.4,1.6,9,6,1),i);n.rotation.x=Math.PI/2,n.scale.set(1,1,.55),n.position.y=.9,e.add(n);const s=new U(new X(3,.4,7),new tt({color:15262420,roughness:.8}));s.position.y=1.6,e.add(s);const o=new U(new X(2.2,1.8,2.4),new tt({color:15920608,roughness:.7}));return o.position.set(0,2.7,1),e.add(o),e.traverse(r=>{r.castShadow=!0}),e}_buildAirport(){const{x:t,z:e}=At.airport,i=new U(new Vt(90,780),new tt({color:3816510,roughness:.95}));i.rotation.x=-Math.PI/2,i.position.set(t,.2,e),i.receiveShadow=!0,this.scene.add(i);const n=[];for(let p=0;p<20;p++){const _=new Vt(2,16);_.rotateX(-Math.PI/2),_.translate(t,.22,e-360+p*38),n.push(_)}for(let p=0;p<8;p++){const _=new Vt(30,3);_.rotateX(-Math.PI/2),_.translate(t,.22,e+370-p*8),n.push(_)}this._mergeAdd(n,new ge({color:14211280}),{shadow:!1,receive:!1});const s=new U(new Vt(200,30),new tt({color:4606026,roughness:.95}));s.rotation.x=-Math.PI/2,s.position.set(t-130,.18,e-260),s.receiveShadow=!0,this.scene.add(s);const o=new ee,r=new tt({color:15131352,roughness:.7}),l=new tt({color:9423070,roughness:.15,metalness:.6,transparent:!0,opacity:.7}),c=new U(new X(160,16,46),r);c.position.set(t-170,8,e-120),o.add(c);const h=new U(new X(150,5,48),l);h.position.set(t-170,10,e-120),o.add(h);const u=new U(new X(10,32,10),r);u.position.set(t-250,16,e-100),o.add(u);const d=new U(new Qt(9,7,8,8),l);d.position.set(t-250,35,e-100),o.add(d);const f=new U(new bi(11,6,8),new tt({color:4892927,metalness:.6,roughness:.3}));f.position.set(t-250,42,e-100),o.add(f),o.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),this.scene.add(o),this._collide(t-170,e-120,160,46,16),this._collide(t-250,e-100,12,12,40);for(let p=0;p<3;p++){const _=new U(new Qt(18,18,32,12,1,!1,0,Math.PI),new tt({color:10132890,roughness:.8}));_.rotation.z=Math.PI/2,_.rotation.y=Math.PI/2,_.position.set(t-300,9,e-40+p*40),_.castShadow=!0,_.receiveShadow=!0,this.scene.add(_),this._collide(t-300,e-40+p*40,32,32,18)}for(let p=0;p<2;p++){const _=this._makePlaneMesh(p===0?15921386:2781082);_.position.set(t-170,0,e-60+p*100),_.rotation.y=Math.PI/2+.1,this.scene.add(_)}const g=new U(new Qt(16,16,.4,24),new tt({color:2763822,roughness:.9}));g.position.set(t-80,.3,e+80),this.scene.add(g);const v=new U(new Qi(6,8,24),new ge({color:16764764,side:Me}));v.rotation.x=-Math.PI/2,v.position.set(t-80,.52,e+80),this.scene.add(v);const m=new U(new Vt(22,300),new tt({color:2763824,roughness:.95}));m.rotation.x=-Math.PI/2,m.position.set(-560,.12,960),this.scene.add(m)}_makePlaneMesh(t){const e=new ee,i=new tt({color:t,roughness:.4,metalness:.3}),n=new U(new Qt(3.4,3.4,42,10),i);n.rotation.z=Math.PI/2,n.position.y=7,e.add(n);const s=new U(new bi(3.4,8,10),i);s.rotation.z=-Math.PI/2,s.position.set(25,7,0),e.add(s);const o=new U(new X(8,.8,46),i);o.position.set(2,7,0),e.add(o);const r=new U(new X(5,10,.8),i);r.position.set(-18,12,0),e.add(r);const l=new U(new X(4,.6,16),i);l.position.set(-18,14,0),e.add(l);const c=new U(new Qt(1.5,1.5,7,8),this.mat.metal);c.rotation.z=Math.PI/2,c.position.set(6,5,-13),e.add(c);const h=c.clone();return h.position.z=13,e.add(h),e.traverse(u=>{u.castShadow=!0}),e}_buildIslands(){for(const s of[At.island1,At.island2]){const o=new U(new Qt(s.r,s.r+8,2,40),this.mat.sand);o.position.set(s.x,.1,s.z),o.receiveShadow=!0,this.scene.add(o);const r=new U(new Qt(s.r*.62,s.r*.62,2.2,32),this.mat.grass);if(r.position.set(s.x,.25,s.z),r.receiveShadow=!0,this.scene.add(r),s===At.island1){const l=new ee,c=new tt({color:10122832,roughness:.9}),h=new U(new bi(9,6,4),new tt({color:13214282,roughness:.9}));h.position.y=7,h.rotation.y=Math.PI/4,l.add(h);const u=new U(new X(9,5,9),c);u.position.y=2.5,l.add(u),l.position.set(s.x+20,1.2,s.z+10),l.traverse(d=>{d.castShadow=!0}),this.scene.add(l),this._collide(s.x+20,s.z+10,9,9,8)}for(let l=0;l<8;l++){const c=l/8*$t,h=new U(new X(2,.2,.8),new tt({color:16743002,roughness:.8}));h.position.set(s.x+Math.cos(c)*s.r*.75,1.4,s.z+Math.sin(c)*s.r*.75),h.rotation.y=c,this.scene.add(h)}}const t=new tt({color:7035450,roughness:1}),e=new wr(4,0),i=new gs(e,t,60),n=new fe;for(let s=0;s<60;s++){const o=Math.random()*$t,r=90+Math.random()*80;n.position.set(At.island1.x+Math.cos(o)*r,-1+Math.random(),At.island1.z+Math.sin(o)*r),n.scale.setScalar(.6+Math.random()),n.rotation.set(Math.random(),Math.random(),Math.random()),n.updateMatrix(),i.setMatrixAt(s,n.matrix)}this.scene.add(i)}_buildExtras(){const t=this.blocks.find(l=>l.i===5&&l.j===15);if(t){const l=new U(new Vt(26,15),new tt({color:9067066,roughness:.95}));l.rotation.x=-Math.PI/2,l.position.set(t.x,.18,t.z),l.receiveShadow=!0,this.scene.add(l);const c=new ge({color:15788760}),h=new U(new Qi(3,3.2,24),c);h.rotation.x=-Math.PI/2,h.position.set(t.x,.2,t.z),this.scene.add(h);const u=new U(new Vt(26,.2),c);u.rotation.x=-Math.PI/2,u.position.set(t.x,.2,t.z),this.scene.add(u);const d=new U(new Qt(.12,.12,4.2,6),this.mat.metal);d.position.set(t.x+12,2.1,t.z),this.scene.add(d);const f=new U(new X(.15,1.2,1.8),new tt({color:16777215}));f.position.set(t.x+11.7,3.7,t.z),this.scene.add(f);const g=new U(new Ta(.45,.05,6,16),new tt({color:16734762}));g.rotation.x=Math.PI/2,g.position.set(t.x+11,3.4,t.z),this.scene.add(g),this._collide(t.x+12,t.z,1,1,4)}const e=new U(new X(90,.5,8),new tt({color:9071178,roughness:.9}));e.position.set(At.oceanStart+30,.4,460),this.scene.add(e);for(let l=0;l<8;l++){const c=new U(new Qt(.25,.25,3,6),new tt({color:5914664}));c.position.set(At.oceanStart-10+l*12,-1,460),this.scene.add(c)}const i=new U(new Qt(18,18,.4,24),new tt({color:2763822,roughness:.9}));i.position.set(940,.3,-760),this.scene.add(i);const n=new U(new Qi(7,9,24),new ge({color:16764764,side:Me}));n.rotation.x=-Math.PI/2,n.position.set(940,.52,-760),this.scene.add(n);const s=new U(new Vt(20,4),new ge({color:15788760}));s.rotation.x=-Math.PI/2,s.position.set(938,.18,-420),this.scene.add(s);const o=new tt({color:2046508,roughness:.35,metalness:.2});for(let l=0;l<5;l++){const c=new U(new Ea(pt(this.rng,40,90),16),o);c.rotation.x=-Math.PI/2,c.position.set(pt(this.rng,-1550,-1080),.14,pt(this.rng,-900,900)),this.scene.add(c)}const r=new tt({color:3099186,roughness:1});for(let l=0;l<14;l++){const c=new U(new bi(pt(this.rng,60,140),pt(this.rng,30,100),5),r);c.position.set(-1750-Math.random()*300,0,-1e3+l*160),c.rotation.y=Math.random()*$t,this.scene.add(c)}}_buildRoadGraph(){const t=this.roadLines;this.nodes=[],this.nodeIndex=new Map;for(let e=0;e<t.length;e++)for(let i=0;i<t.length;i++){const n={id:e*t.length+i,x:t[e],z:t[i],i:e,j:i,edges:[]};this.nodes.push(n),this.nodeIndex.set(e+","+i,n)}for(const e of this.nodes)for(const[i,n]of[[1,0],[-1,0],[0,1],[0,-1]]){const s=this.nodeIndex.get(e.i+i+","+(e.j+n));s&&e.edges.push(s)}}nearestNode(t,e){let i=null,n=1/0;for(const s of this.nodes){const o=(s.x-t)**2+(s.z-e)**2;o<n&&(n=o,i=s)}return i}findPath(t,e){const i=this.nearestNode(t.x,t.z),n=this.nearestNode(e.x,e.z);if(!i||!n)return[];if(i===n)return[i];const s=[i],o=new Map,r=new Map([[i,0]]),l=new Map([[i,0]]),c=new Set;let h=0;for(;s.length&&h++<3e3;){s.sort((d,f)=>(l.get(d)??1e9)-(l.get(f)??1e9));const u=s.shift();if(u===n){const d=[u];let f=u;for(;o.has(f);)f=o.get(f),d.unshift(f);return d}c.add(u);for(const d of u.edges){if(c.has(d))continue;const f=(r.get(u)??1e9)+1;f<(r.get(d)??1e9)&&(o.set(d,u),r.set(d,f),l.set(d,f+Math.abs(d.i-n.i)+Math.abs(d.j-n.j)),s.includes(d)||s.push(d))}}return[]}setRoute(t,e,i){if(!t||!e)return;const n=`${Math.round(t.x/20)},${Math.round(t.z/20)}>${Math.round(e.x/20)},${Math.round(e.z/20)}`;if(n===this._routeKey)return;this._routeKey=n;const s=this.findPath(t,e);if(!s.length)return;const o=[];o.push(new R(t.x,.55,t.z));for(const l of s)o.push(new R(l.x,.55,l.z));o.push(new R(e.x,.55,e.z));const r=new Re().setFromPoints(o);this.routeLine?(this.routeLine.geometry.dispose(),this.routeLine.geometry=r):(new ge({color:16764764,transparent:!0,opacity:.75,depthWrite:!1}),this.routeLine=new yr(r,new ba({color:16764764,transparent:!0,opacity:.8})),this.routeLine.renderOrder=6,this.scene.add(this.routeLine))}clearRoute(){this.routeLine&&(this.routeLine.geometry.dispose(),this.scene.remove(this.routeLine),this.routeLine=null),this._routeKey=""}_buildMinimapCanvas(){const e=we(2048,2048),i=e.getContext("2d"),n=-1250,s=1550,o=2048/(s-n),r=h=>(h-n)*o,l=h=>(h-n)*o;i.fillStyle="#12324a",i.fillRect(0,0,2048,2048),i.fillStyle="#2c3b2e",i.fillRect(r(-1500),l(-1500),2500*o,3e3*o),i.fillStyle="#b09a6a",i.fillRect(r(At.beachStart),l(-1500),111*o,3e3*o),i.fillStyle="#12324a",i.fillRect(r(At.oceanStart),l(-1500),(s-At.oceanStart)*o,3e3*o);for(const h of this.blocks){const u=_i[h.district]?.color||"#39413c";i.fillStyle=h.park?"#2f4a2a":u,i.fillRect(r(h.minX),l(h.minZ),72*o,72*o)}i.strokeStyle="#0d0f14",i.lineWidth=18*o;for(const h of this.roadSegments)i.beginPath(),i.moveTo(r(h.x1),l(h.z1)),i.lineTo(r(h.x2),l(h.z2)),i.stroke();i.strokeStyle="#6a6d70",i.lineWidth=1.5;for(const h of this.roadSegments)i.beginPath(),i.moveTo(r(h.x1),l(h.z1)),i.lineTo(r(h.x2),l(h.z2)),i.stroke();i.fillStyle="#2a2c2e",i.fillRect(r(-605),l(820),90*o,780*o),i.fillStyle="#d8d8d0";for(let h=0;h<12;h++)i.fillRect(r(-562),l(840+h*60),4*o,22*o);for(const h of[At.island1,At.island2])i.fillStyle="#b09a6a",i.beginPath(),i.arc(r(h.x),l(h.z),(h.r+6)*o,0,$t),i.fill(),i.fillStyle="#2f4a2a",i.beginPath(),i.arc(r(h.x),l(h.z),h.r*.62*o,0,$t),i.fill();i.fillStyle="rgba(255,255,255,.5)",i.font=`700 ${11*o*8}px system-ui`;const c=[["CENTRO",-120,-120],["VICE BEACH",790,-180],["MORRO DO SOL",480,600],["PORTO",-480,-760],["AEROPORTO",-560,1180],["PARQUE",-495,405],["OCEANO",1200,700],["ILHA CORAL",1255,-40]];i.font=`700 ${Math.round(o*26)}px system-ui`,i.fillStyle="rgba(255,255,255,.45)";for(const[h,u,d]of c)i.fillText(h,r(u),l(d));this.mapCanvas=e,this.mapScale=o,this.mapWorldMin=n}groundHeightAt(t,e){if(t>At.oceanStart+4){for(const i of[At.island1,At.island2])if(Math.hypot(t-i.x,e-i.z)<i.r)return 1.15;return-.4}return .12}isWater(t,e){if(t>At.oceanStart+4){for(const i of[At.island1,At.island2])if(Math.hypot(t-i.x,e-i.z)<i.r)return!1;return!0}return!1}districtAt(t,e){return t>At.oceanStart?_i.ocean:t>At.beachStart?_i.beachsand:t>700?_i.deco:t<-1e3?_i.rural:t>300&&e>380?_i.favela:t>200&&e<-560?_i.industrial:t<-250&&e<-560?_i.port:t>-420&&t<260&&e>-420&&e<260?_i.downtown:t>-600&&t<400&&e>-600&&e<400?_i.midtown:_i.residential}randomSidewalk(){for(let t=0;t<60;t++){const e=this.blocks[Math.floor(Math.random()*this.blocks.length)];if(!e)continue;const i=Math.floor(Math.random()*4),n=(Math.random()-.5)*56;let s=e.x,o=e.z;if(i===0?(s+=n,o=e.minZ+3):i===1?(s+=n,o=e.maxZ-3):i===2?(s=e.minX+3,o+=n):(s=e.maxX-3,o+=n),!this._pointBlocked(s,o))return{x:s,z:o}}return{x:930,z:40}}randomRoadPose(){const t=this.roadLines,e=t[Math.floor(Math.random()*t.length)],i=-950+Math.random()*1900;return Math.random()<.5?{x:e+(Math.random()<.5?-4.5:4.5),z:i,heading:Math.random()<.5?0:Math.PI}:{x:i,z:e+(Math.random()<.5?-4.5:4.5),heading:Math.random()<.5?Math.PI/2:-Math.PI/2}}nearPOI(t,e,i=12){let n=null,s=i;for(const o of this.pois){const r=Math.hypot(o.position.x-t,o.position.z-e);r<s&&(s=r,n=o)}return n}poi(t){return this.pois.find(e=>e.id===t)}update(t,{camera:e=null,playerPos:i=null,timeSpeed:n=1}={}){this.time+=t*.012*n,this.time>=24&&(this.time-=24,this.dayCount++),this.waterUniforms.uTime.value+=t,this._updateSky(t,i),this.waterUniforms.uFog.value.copy(this.scene.fog.color),this.waterUniforms.uFogDensity.value=this.scene.fog.density,this.waterUniforms.uSunDir.value.copy(this.sunDir),this.waterUniforms.uSunColor.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*.6);const s=performance.now()*.001;for(let o=0;o<this.neonSigns.length;o++){const r=this.neonSigns[o];if(r.flicker){const l=(Math.sin(s*17+o*3)>.82?.25:1)*(.9+Math.sin(s*2+o)*.1);r.mat.opacity=l}else r.mat.opacity=1}this.palmFronds&&(this.palmFronds.rotation.z=Math.sin(s*1.1)*.0025*(1+this.wind*3),this.palmFronds.rotation.x=Math.cos(s*.8)*.002*(1+this.wind*3)),e&&(this.sky.position.copy(e.position),this.clouds.position.copy(e.position))}setQuality(t){if(this.quality=t,this.sun){this.sun.castShadow=t!=="low";const e=t==="high"?4096:t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}}}const q0=12154959,Y0=15920610,$0=2968163,Z0=15262938,K0=1511951;class J0{constructor(t,e,i){this.scene=t,this.world=e,this.stats=i,this.mode="foot",this.vehicle=null,this.interior=null,this.position=new R(948,.12,40),this.position.set(948,.12,40),this.velocity=new R,this.vy=0,this.heading=-Math.PI/2,this.grounded=!0,this.swimming=!1,this.yaw=-Math.PI/2+Math.PI,this.pitch=-.1,this.camShake=0,this.recoil=0,this.phase=0,this.speedSmooth=0,this.footTimer=0,this.aiming=!1,this.weapon="fists",this.weaponMesh=null,this.fireCd=0,this.punchCd=0,this.hitFlash=0,this.muzzle=null,this.muzzleTime=0,this.blob=null,this.inVehicleVisual=!1,this.phoneOut=!1,this.dead=!1,this._buildMesh(),this._buildMuzzle()}_buildMesh(){const t=new ee,e=(F,W=.7,L=.05)=>new tt({color:F,roughness:W,metalness:L}),i=e(q0,.62),n=e(Y0,.85),s=e($0,.9),o=e(Z0,.55),r=e(K0,.8),l=new tt({color:16764764,roughness:.25,metalness:.9}),c=new U(new X(.56,.72,.32),n);c.position.y=1.28,c.castShadow=!0,t.add(c);const h=new U(new X(.5,.24,.32),s);h.position.y=.88,h.castShadow=!0,t.add(h);const u=new U(new Qt(.08,.09,.1,6),i);u.position.y=1.66,t.add(u);const d=new U(new ke(.185,12,10),i);d.position.y=1.79,d.castShadow=!0,t.add(d);const f=new U(new ke(.192,12,8,0,$t,0,Math.PI*.62),r);f.position.y=1.82,f.scale.set(1,.85,1.05),t.add(f);const g=new U(new X(.3,.065,.05),new tt({color:657932,roughness:.2,metalness:.6}));g.position.set(0,1.79,.17),t.add(g);const v=new U(new Ta(.12,.018,4,12),l);v.rotation.x=Math.PI/2,v.position.set(0,1.55,.06),t.add(v),this.armL=new ee,this.armL.position.set(-.36,1.56,0);const m=new U(new X(.13,.52,.14),i);m.position.y=-.25,m.castShadow=!0,this.armL.add(m);const p=new U(new ke(.075,6,5),i);p.position.y=-.53,this.armL.add(p),t.add(this.armL),this.armR=new ee,this.armR.position.set(.36,1.56,0);const _=new U(new X(.13,.52,.14),n);_.position.y=-.25,_.castShadow=!0,this.armR.add(_);const w=new U(new ke(.075,6,5),i);w.position.y=-.53,this.armR.add(w),t.add(this.armR),this.legL=new ee,this.legL.position.set(-.15,.86,0);const M=new U(new X(.17,.78,.19),s);M.position.y=-.38,M.castShadow=!0,this.legL.add(M);const T=new U(new X(.19,.13,.32),o);T.position.set(0,-.79,.06),T.castShadow=!0,this.legL.add(T),t.add(this.legL),this.legR=new ee,this.legR.position.set(.15,.86,0);const E=new U(new X(.17,.78,.19),s);E.position.y=-.38,E.castShadow=!0,this.legR.add(E);const x=new U(new X(.19,.13,.32),o);x.position.set(0,-.79,.06),x.castShadow=!0,this.legR.add(x),t.add(this.legR),this.weaponMesh=new ee;const b=new U(new X(.08,.1,.32),new tt({color:1711136,roughness:.35,metalness:.8}));b.position.set(0,-.55,.12),this.weaponMesh.add(b);const D=new U(new X(.07,.18,.1),new tt({color:2763308,roughness:.7}));D.position.set(0,-.64,-.03),D.rotation.x=.25,this.weaponMesh.add(D),this.weaponMesh.visible=!1,this.armR.add(this.weaponMesh);const C=this._blobTexture(),N=new ge({map:C,transparent:!0,opacity:.38,depthWrite:!1});this.blob=new U(new Vt(1.5,1.5),N),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=3,t.add(this.blob),this.blob.position.y=.02,this.group=t,this.group.position.copy(this.position),this.group.rotation.y=this.heading,this.scene.add(t),this.torso=c,this.head=d,this.hips=h}_blobTexture(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(0,0,0,.5)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new _s(t)}_buildMuzzle(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,1,32,32,30);i.addColorStop(0,"rgba(255,250,220,1)"),i.addColorStop(.3,"rgba(255,190,80,.9)"),i.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new _s(t),s=new Gn({map:n,blending:ui,transparent:!0,depthWrite:!1});this.muzzle=new ms(s),this.muzzle.scale.set(.8,.8,1),this.muzzle.visible=!1,this.scene.add(this.muzzle)}setWeapon(t){this.weapon=t,this.weaponMesh&&(this.weaponMesh.visible=t!=="fists"),this.muzzle&&(this.muzzle.visible=!1)}get forward(){return new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get right(){return new R(Math.cos(this.yaw),0,-Math.sin(this.yaw))}faceDirection(t,e){Math.abs(t)+Math.abs(e)<.001||(this.heading=Math.atan2(t,e))}teleport(t,e,i,n=this.heading){this.position.set(t,e,i),this.heading=n,this.velocity.set(0,0,0),this.vy=0,this.group&&(this.group.position.copy(this.position),this.group.rotation.y=n)}enterVehicle(t){this.vehicle=t,this.mode="vehicle",this.group.visible=!1,this.blob.visible=!1}exitVehicle(t,e){this.vehicle=null,this.mode="foot",this.group.visible=!0,this.blob.visible=!0,this.teleport(t.x,t.y,t.z,e)}enterInterior(t,e){this.mode="interior",this.interior=e,this.group.visible=!0,this.blob.visible=!0,this.teleport(t.x,.1,t.z,t.heading??0)}exitInterior(t){this.mode="foot",this.interior=null,this.teleport(t.x,t.y??.12,t.z,t.heading??0)}update(t,e,i,n){this.fireCd=Math.max(0,this.fireCd-t),this.punchCd=Math.max(0,this.punchCd-t),this.camShake=Math.max(0,this.camShake-t*2.2),this.recoil=Yt(this.recoil,0,10,t),this.muzzleTime=Math.max(0,this.muzzleTime-t),this.muzzle&&(this.muzzle.visible=this.muzzleTime>0);const s=n.ui.blocking||n.paused,o=s?{dx:0,dy:0}:e.takeLook(),r=n.settings.sensitivity??.0024;this.mode!=="vehicle"&&(this.yaw-=o.dx*r,this.pitch=wt(this.pitch-o.dy*r,-.62,.72)),this.mode==="foot"||this.mode==="interior"?(this._moveFoot(t,e,n,s),this._animate(t,e,n)):this.mode==="vehicle"&&this.vehicle&&(this.group.visible=!1),this._updateCamera(t,i,n),this._updateBlob(),!s&&this.mode==="foot"&&!this.swimming&&(e.fire()&&this.tryShoot(n),e.touchWasPressed("shoot")&&n.mobile&&this.tryShoot(n))}_moveFoot(t,e,i,n){const s=n?{x:0,y:0}:e.moveAxes();this.aiming=!n&&(e.aim()||i.forceAim)&&!this.swimming;const o=this.forward,r=this.right;let l=o.x*s.y+r.x*s.x,c=o.z*s.y+r.z*s.x;const h=Math.hypot(l,c);h>0&&(l/=Math.max(1,h),c/=Math.max(1,h));const u=i.mode==="foot"&&this.world.isWater(this.position.x,this.position.z);this.swimming=u;const d=e.sprint()&&this.stats.energy>4&&!this.aiming;let f=this.aiming?2.2:d?8.4:4.3;this.stats.hunger<12&&(f*=.75),u&&(f=3.1),i.mode==="interior"&&(f=3.4);const g=l*f,v=c*f,m=this.grounded?14:5;if(this.velocity.x=Yt(this.velocity.x,g,m,t),this.velocity.z=Yt(this.velocity.z,v,m,t),this.aiming&&h===0&&(this.velocity.x=Yt(this.velocity.x,0,18,t),this.velocity.z=Yt(this.velocity.z,0,18,t)),this.position.x+=this.velocity.x*t,this.position.z+=this.velocity.z*t,i.mode==="interior"&&this.interior){const _=this.interior;this.position.x=wt(this.position.x,_.minX+.6,_.maxX-.6),this.position.z=wt(this.position.z,_.minZ+.6,_.maxZ-.6),this.position.y=_.baseY+.1}else{this._resolveCollisions();const _=this.world.groundHeightAt(this.position.x,this.position.z);this.swimming?(this.position.y=Yt(this.position.y,-.18+Math.sin(performance.now()*.003)*.06,5,t),this.grounded=!1,this.vy=0,this.stats.energy=Math.max(0,this.stats.energy-t*1.6),Math.random()<t*.6&&i.audio.playSplash()):(e.wasPressed("Space")&&this.grounded&&!n&&(this.vy=5.6,this.grounded=!1,i.audio.playFootstep(!0)),this.vy-=19*t,this.position.y+=this.vy*t,this.position.y<=_+.02&&(this.position.y=_+.02,this.vy=0,this.grounded=!0))}if(this.aiming)this.faceDirection(o.x,o.z);else if(h>.05&&!this.swimming){const _=Math.atan2(this.velocity.x,this.velocity.z);this.heading=this._dampAngle(this.heading,_,14,t)}else if(this.swimming){const _=Math.atan2(this.velocity.x,this.velocity.z);h>.05&&(this.heading=this._dampAngle(this.heading,_,8,t))}const p=Math.hypot(this.velocity.x,this.velocity.z);this.speedSmooth=Yt(this.speedSmooth,p,8,t),p>.8&&this.grounded&&!this.swimming?(this.footTimer-=t*(p>5?1.8:1.1),this.footTimer<=0&&(this.footTimer=.42,i.audio.playFootstep(p>5)),d&&(this.stats.energy=Math.max(0,this.stats.energy-t*2.4))):this.footTimer=Math.min(this.footTimer,.2),this.stats.energy=Math.min(100,this.stats.energy+t*(this.grounded&&p<.5?3.4:.6)),this.stats.hunger=Math.max(0,this.stats.hunger-t*.055),this.group.position.copy(this.position),this.group.rotation.y=this.heading}_dampAngle(t,e,i,n){let s=(e-t+Math.PI)%$t-Math.PI;return s<-Math.PI&&(s+=$t),t+s*(1-Math.exp(-i*n))}_resolveCollisions(){const e=this.world.collidersNear(this.position.x,this.position.z,1.45);for(const i of e){if(this.position.y>i.h)continue;const n=wt(this.position.x,i.minX,i.maxX),s=wt(this.position.z,i.minZ,i.maxZ);let o=this.position.x-n,r=this.position.z-s,l=o*o+r*r;if(l<.45*.45)if(l<1e-6){const c=[[this.position.x-i.minX,-1,0],[i.maxX-this.position.x,1,0],[this.position.z-i.minZ,0,-1],[i.maxZ-this.position.z,0,1]].sort((h,u)=>h[0]-u[0]);this.position.x+=c[0][1]*(c[0][0]+.45),this.position.z+=c[0][2]*(c[0][0]+.45)}else{const c=Math.sqrt(l),h=(.45-c)/c;this.position.x+=o*h,this.position.z+=r*h}}}_animate(t,e,i){const n=Math.hypot(this.velocity.x,this.velocity.z),s=n>5;if(this.swimming){this.phase+=t*7,this.armL.rotation.x=Math.sin(this.phase)*1.4-.4,this.armR.rotation.x=-Math.sin(this.phase)*1.4-.4,this.legL.rotation.x=Math.sin(this.phase)*.5,this.legR.rotation.x=-Math.sin(this.phase)*.5,this.group.position.y+=Math.sin(this.phase*.5)*.02,this.torso.rotation.x=.25;return}if(this.aiming&&this.weapon!=="fists"){this.phase+=t*(n>1?8:2),this.armR.rotation.x=Yi(this.armR.rotation.x,-1.5,t*12),this.armR.rotation.z=Yi(this.armR.rotation.z,-.1,t*10),this.armL.rotation.x=Yi(this.armL.rotation.x,-1.15,t*10),this.armL.rotation.z=Yi(this.armL.rotation.z,.5,t*10),this.armL.rotation.y=Yi(this.armL.rotation.y,-.25,t*10),this.legL.rotation.x=Math.sin(this.phase)*.35*(n/4),this.legR.rotation.x=-Math.sin(this.phase)*.35*(n/4),this.torso.rotation.x=Yi(this.torso.rotation.x,-.05,t*8),this.head.rotation.x=Yi(this.head.rotation.x,.1,t*8);return}if(this.armL.rotation.z=Yt(this.armL.rotation.z,0,10,t),this.armL.rotation.y=Yt(this.armL.rotation.y,0,10,t),this.armR.rotation.z=Yt(this.armR.rotation.z,0,10,t),this.torso.rotation.x=Yt(this.torso.rotation.x,n>5?.12:0,6,t),this.head.rotation.x=Yt(this.head.rotation.x,0,6,t),n>.3){const o=wt(n/8,.3,1);this.phase+=t*(4.5+n*1.35);const r=Math.sin(this.phase)*o*(s?1.05:.65);this.legL.rotation.x=r,this.legR.rotation.x=-r,this.armL.rotation.x=-r*.9,this.armR.rotation.x=r*.9,this.group.position.y=this.position.y+Math.abs(Math.sin(this.phase))*.045*o,this.hips.rotation.y=Math.sin(this.phase)*.06}else{this.phase+=t*1.6;const o=Math.sin(this.phase)*.03;this.legL.rotation.x=Yt(this.legL.rotation.x,0,8,t),this.legR.rotation.x=Yt(this.legR.rotation.x,0,8,t),this.armL.rotation.x=Yt(this.armL.rotation.x,o,6,t),this.armR.rotation.x=Yt(this.armR.rotation.x,-o,6,t),this.hips.rotation.y=Yt(this.hips.rotation.y,0,6,t)}}_updateCamera(t,e,i){if(this.mode==="vehicle")return;const n=new R(this.position.x,this.position.y+1.5,this.position.z),s=this.aiming,o=s?2.5:5.2,r=s?.35:.5,l=Math.cos(this.pitch),c=Math.sin(this.pitch),h=new R(-Math.sin(this.yaw)*l,c,-Math.cos(this.yaw)*l),u=n.clone().addScaledVector(h,-o).add(new R(0,r+o*.12,0));if(s){const g=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw));u.addScaledVector(g,.55)}if(i.mode!=="interior"){const g=this._clampCamera(n,u);u.copy(g)}else if(this.interior){const g=this.interior;u.x=wt(u.x,g.minX+.5,g.maxX-.5),u.z=wt(u.z,g.minZ+.5,g.maxZ-.5),u.y=wt(u.y,g.baseY+.6,g.baseY+4.1)}e.position.lerp(u,wt(t*9,0,1));const d=n.clone().add(new R(-Math.sin(this.yaw)*3,s?0:.2,-Math.cos(this.yaw)*3));this.camShake>0&&(d.x+=(Math.random()-.5)*this.camShake*.3,d.y+=(Math.random()-.5)*this.camShake*.3),e.lookAt(d);const f=s?52:this.speedSmooth>6?74:68;e.fov=Yt(e.fov,f,5,t),e.updateProjectionMatrix(),this.vehicle}_clampCamera(t,e){const i=e.clone().sub(t),n=i.length();if(n<.01)return e;i.normalize();let s=n;const o=this.world.collidersNear((t.x+e.x)/2,(t.z+e.z)/2,n+6);for(const r of o){const l=this._rayBox(t,i,r);l!==null&&l<s&&(s=l)}return s<n?t.clone().addScaledVector(i,Math.max(.6,s-.25)):e}_rayBox(t,e,i){let n=0,s=1e9;const o=[[t.x,e.x,i.minX,i.maxX],[t.y,e.y,0,i.h],[t.z,e.z,i.minZ,i.maxZ]];for(const[r,l,c,h]of o)if(Math.abs(l)<1e-8){if(r<c||r>h)return null}else{let u=(c-r)/l,d=(h-r)/l;if(u>d&&([u,d]=[d,u]),n=Math.max(n,u),s=Math.min(s,d),n>s)return null}return n>0?n:null}_updateBlob(){if(!this.blob)return;const t=this.swimming?.02:.03;this.blob.position.y=t-(this.group.position.y-this.position.y),this.blob.visible=!this.swimming}tryShoot(t){if(t.mode!=="foot"&&t.mode!=="vehicle"||t.mode==="vehicle")return;if(this.weapon==="fists"){if(this.punchCd>0)return;this.punchCd=.38,this.phase=0,t.playerMelee(),this._punchAnim=.18;return}if(this.fireCd>0)return;const e=On[this.weapon];if(!e)return;const i=t.state.ammo[this.weapon]??0;if(i<=0){this.fireCd=.35,t.ui.notify("Sem munição. Compre na Armas Vice.","warn"),t.audio.playClick();return}this.fireCd=e.rate,t.state.ammo[this.weapon]=i-1;const n=new R(this.position.x,this.position.y+1.55,this.position.z),s=new R(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),o=t.mobile||!this.aiming;t.playerShoot(n,s,e,o),this.camShake=Math.max(this.camShake,e.shake),this.recoil=1,this.muzzleTime=.06,this.muzzle&&(this.muzzle.position.copy(n).addScaledVector(s,1.1),this.muzzle.position.y-=.1,this.muzzle.material.opacity=1,this.muzzle.visible=!0),this.armR.rotation.x=-1.6+this.recoil*.25,t.audio.playGunshot(e.sound),t.onGunshot(this.position)}takeDamage(t,e){if(this.dead)return;let i=t;if(this.stats.armor>0){const n=Math.min(this.stats.armor,i*.65);this.stats.armor-=n,i-=n}this.stats.health-=i,this.hitFlash=1,this.camShake=Math.max(this.camShake,.8),e.ui.flashDamage(),e.audio.playHit(),this.stats.health<=0&&(this.stats.health=0,this.dead=!0,e.onPlayerWasted())}heal(t){this.stats.health=Math.min(this.stats.maxHealth,this.stats.health+t)}addArmor(t){this.stats.armor=Math.min(100,this.stats.armor+t)}}const On={fists:{name:"MÃOS",damage:12,rate:.4,range:2.2,sound:"punch"},pistol:{name:"PISTOLA",damage:26,rate:.28,range:120,spread:.012,shake:.5,sound:"pistol"},smg:{name:"SMG",damage:17,rate:.09,range:90,spread:.035,shake:.35,sound:"smg"}},Vc={sedan:{name:"Vice Sedan",kind:"car",maxSpeed:42,accel:15,brake:26,turn:1.55,grip:7.5,length:4.5,width:1.95,height:1.45,mass:1.2,price:12e3,fuelUse:.2},sports:{name:"Comet GT",kind:"car",maxSpeed:60,accel:24,brake:32,turn:1.85,grip:8.5,length:4.4,width:2,height:1.15,mass:1,price:48e3,fuelUse:.32},suv:{name:"Bravado SUV",kind:"car",maxSpeed:38,accel:12,brake:22,turn:1.35,grip:6.5,length:4.9,width:2.1,height:1.85,mass:1.6,price:24e3,fuelUse:.26},truck:{name:"Caminhão de Carga",kind:"car",maxSpeed:27,accel:7,brake:16,turn:.95,grip:5.5,length:7.2,width:2.4,height:3,mass:3.2,price:36e3,fuelUse:.45},motorcycle:{name:"NRG 900",kind:"bike",maxSpeed:54,accel:27,brake:30,turn:2.3,grip:9.5,length:2.2,width:.8,height:1.3,mass:.5,price:18e3,fuelUse:.16},boat:{name:"Lancha Coral",kind:"boat",maxSpeed:32,accel:9,brake:12,turn:1.15,grip:2.6,length:7,width:2.6,height:2.4,mass:1.5,price:3e4,fuelUse:.35},heli:{name:"Maverick",kind:"heli",maxSpeed:42,accel:12,brake:10,turn:1.25,grip:2,length:8,width:2.6,height:2.8,mass:1.4,price:12e4,fuelUse:.5}},ir=new Qt(.36,.36,.26,12);ir.rotateZ(Math.PI/2);const Wc=new Qt(.18,.18,.28,8);Wc.rotateZ(Math.PI/2);const Zl=new tt({color:1315862,roughness:.85}),Kl=new tt({color:13159632,roughness:.3,metalness:.9});function Q0(){return new tt({color:1450540,roughness:.08,metalness:.8,transparent:!0,opacity:.82})}function Nn(a){return new tt({color:a,emissive:a,emissiveIntensity:1.4,roughness:.4})}function j0(a,t=14240330,e={}){const i=Vc[a],n=new ee,s=new tt({color:t,roughness:.35,metalness:.55}),o=new tt({color:1382171,roughness:.6,metalness:.3}),r=Q0(),l=[],c=[];let h=.36;if(i.kind==="car"){const u=i.length,d=i.width,f=i.height,g=new U(new X(d,f*.48,u),s);g.position.y=.55+f*.1,g.castShadow=!0,n.add(g);const v=new U(new X(d*.94,f*.28,u*.3),s);v.position.set(0,.58+f*.28,u*.32),v.castShadow=!0,n.add(v);const m=new U(new X(d*.82,f*.42,u*.42),s);m.position.set(0,.72+f*.45,-u*.04),m.castShadow=!0,n.add(m);const p=new U(new X(d*.84,f*.3,u*.4),r);p.position.set(0,.76+f*.47,-u*.04),n.add(p);const _=new U(new X(d*.8,.08,u*.3),s);_.position.set(0,.95+f*.45,-u*.06),n.add(_);const w=new U(new X(d*.98,.22,.3),o);w.position.set(0,.45,u/2-.05),n.add(w);const M=new U(new X(d*.98,.22,.3),o);M.position.set(0,.45,-u/2+.05),n.add(M);const T=new U(new X(.42,.16,.08),Nn(16774095));T.position.set(-d*.3,.62,u/2-.01),n.add(T);const E=T.clone();E.position.x=d*.3,n.add(E);const x=new U(new X(.38,.14,.06),Nn(16722474));x.position.set(-d*.32,.64,-u/2+.01),n.add(x);const b=x.clone();b.position.x=d*.32,n.add(b);const D=new U(new X(.5,.16,.03),new tt({color:15263968}));D.position.set(0,.4,-u/2-.015),n.add(D);for(const F of[-1,1]){const W=new U(new X(.1,.1,.22),o);W.position.set(F*(d/2+.08),.85+f*.35,u*.12),n.add(W)}if(a==="sports"){const F=new U(new X(d*.9,.06,.35),o);F.position.set(0,.82+f*.5,-u*.46),n.add(F);for(const W of[-1,1]){const L=new U(new X(.06,.2,.1),o);L.position.set(W*d*.3,.72+f*.45,-u*.46),n.add(L)}}if(a==="suv"){const F=new U(new X(d*.7,.08,u*.4),o);F.position.set(0,1+f*.45,-u*.02),n.add(F)}if(a==="truck"){const F=new U(new X(d,f*1.1,u*.55),new tt({color:14210248,roughness:.7}));F.position.set(0,.9+f*.45,-u*.18),F.castShadow=!0,n.add(F)}h=.36;const C=d/2-.12,N=u*.31;for(const[F,W,L]of[[-1,1,!0],[1,1,!0],[-1,-1,!1],[1,-1,!1]]){const H=new ee;H.position.set(F*C,h,W*N);const Z=new U(ir,Zl);Z.castShadow=!0;const G=new U(Wc,Kl);Z.add(G),H.add(Z),n.add(H),l.push(Z),L&&c.push(H)}}else if(i.kind==="bike"){const u=new tt({color:t,roughness:.3,metalness:.7}),d=new U(new X(.4,.4,1.4),u);d.position.y=.72,d.castShadow=!0,n.add(d);const f=new U(new X(.44,.34,.6),u);f.position.set(0,.92,.1),n.add(f);const g=new U(new X(.34,.16,.6),o);g.position.set(0,.92,-.45),n.add(g);const v=new U(new X(.12,.9,.12),Kl);v.position.set(0,.62,.8),v.rotation.x=-.25,n.add(v);const m=new U(new X(.4,.7,.3),new tt({color:2237740}));m.position.set(0,1.35,-.15),n.add(m);const p=new U(new ke(.19,8,6),new tt({color:16727425,metalness:.4,roughness:.3}));p.position.set(0,1.78,-.1),n.add(p),h=.42;for(const M of[.82,-.82]){const T=new ee;T.position.set(0,h,M);const E=new U(ir,Zl);E.scale.set(.6,1.2,1.2),E.castShadow=!0,T.add(E),n.add(T),l.push(E),M>0&&c.push(T)}const _=new U(new X(.2,.14,.06),Nn(16774095));_.position.set(0,.95,.92),n.add(_);const w=new U(new X(.18,.1,.05),Nn(16722474));w.position.set(0,.9,-.92),n.add(w)}else if(i.kind==="boat"){const u=new tt({color:t,roughness:.35,metalness:.2}),d=new U(new Qt(1.5,.9,7,8,1),u);d.rotation.x=Math.PI/2,d.scale.set(1,1,.55),d.position.y=.9,d.castShadow=!0,n.add(d);const f=new U(new bi(1.2,2.6,8),u);f.rotation.x=Math.PI/2,f.scale.set(1,.5,1),f.position.set(0,.85,4.4),n.add(f);const g=new U(new X(2.6,.22,5.6),new tt({color:14208956,roughness:.8}));g.position.y=1.6,n.add(g);const v=new U(new X(2,1.5,2.4),new tt({color:15789024,roughness:.7}));v.position.set(0,2.4,-.4),n.add(v);const m=new U(new X(2.04,.7,2),r);m.position.set(0,2.55,-.4),n.add(m);const p=new U(new X(.8,.9,.6),o);p.position.set(0,1.4,-3.6),n.add(p);const _=new U(new X(.4,.2,.1),Nn(16774095));_.position.set(0,1.8,4.3),n.add(_);const w=new U(new Vt(5,14),new ge({color:13627381,transparent:!0,opacity:0,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.set(0,.15,-8),n.add(w),n.userData.wake=w}else if(i.kind==="heli"){const u=new tt({color:t,roughness:.3,metalness:.6}),d=new U(new ke(1.4,10,8),u);d.scale.set(1,.9,1.7),d.position.y=2.2,d.castShadow=!0,n.add(d);const f=new U(new ke(1.1,10,8),r);f.scale.set(1,.85,1.2),f.position.set(0,2.3,.7),n.add(f);const g=new U(new X(.5,.5,5),u);g.position.set(0,2.2,-4),n.add(g);const v=new U(new X(.15,1.6,.8),u);v.position.set(0,2.9,-6.2),n.add(v);const m=new U(new X(9,.08,.5),o);m.position.set(0,3.4,0),n.add(m);const p=m.clone();p.rotation.y=Math.PI/2,n.add(p),n.userData.rotor=m;const _=new U(new X(.08,2.2,.2),o);_.position.set(.3,2.9,-6.2),n.add(_),n.userData.tailRotor=_;const w=new U(new Qt(.12,.14,.6,6),o);w.position.y=3.15,n.add(w);for(const T of[-1,1]){const E=new U(new X(.12,.12,3.4),o);E.position.set(T*1.1,.25,0),n.add(E);const x=new U(new X(.1,.9,.1),o);x.position.set(T*.9,.7,.8),n.add(x)}const M=new U(new X(.3,.25,.2),Nn(16774095));M.position.set(0,2,1.9),n.add(M)}if(e.police){const u=new U(new X(i.width*1.01,.35,i.length*.55),new tt({color:1780298,roughness:.5}));u.position.y=.78,n.add(u);const d=new U(new X(.9,.16,.3),new tt({color:1119e3,emissive:2228224}));d.position.set(0,1.42,-.1),n.add(d);const f=new U(new X(.4,.14,.28),new tt({color:16719904,emissive:16719904,emissiveIntensity:2}));f.position.set(-.22,1.44,-.1),n.add(f);const g=new U(new X(.4,.14,.28),new tt({color:2117887,emissive:2117887,emissiveIntensity:2}));g.position.set(.22,1.44,-.1),n.add(g),n.userData.policeRed=f,n.userData.policeBlue=g}return n.userData.wheels=l,n.userData.frontWheels=c,n.userData.wheelRadius=h,n.userData.bodyMat=s,n}class Xc{constructor(t,e,i,n,s={}){this.scene=t,this.world=e,this.type=i,this.def=Vc[i],this.color=n,this.mesh=j0(i,n,s),this.scene.add(this.mesh),this.position=new R,this.heading=0,this.speed=0,this.velocity=new R,this.steer=0,this.health=1e3,this.maxHealth=1e3,this.fuel=100,this.occupied=!1,this.driver=null,this.damage=0,this.wheelSpin=0,this.smokeTime=0,this.siren=!1,this.sirenPhase=0,this.police=!!s.police,this.engineOn=!0,this.airborne=!1,this.vy=0,this.altitude=0,this.camYaw=0,this.camPitch=.12,this.camShake=0,this.lastCrash=0,this.headlight=null,this.headlightTarget=null,this._buildHeadlights(),this._buildSmoke(),this.sync(0)}_buildHeadlights(){this.def.kind!=="heli"&&(this.headlight=new ud(16773324,0,70,.55,.45,1.1),this.headlight.position.set(0,.8,this.def.length*.4),this.headlight.target.position.set(0,-1,30),this.mesh.add(this.headlight),this.mesh.add(this.headlight.target))}_buildSmoke(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(80,80,80,.55)"),i.addColorStop(1,"rgba(60,60,60,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new _s(t);this.smokeSprites=[];for(let s=0;s<4;s++){const o=new ms(new Gn({map:n,transparent:!0,depthWrite:!1,opacity:0}));o.scale.set(2.5,2.5,1),this.scene.add(o),this.smokeSprites.push(o)}}place(t,e,i=0,n=null){this.position.set(t,n??(this.def.kind==="boat"?-.1:.12),e),this.heading=i,this.velocity.set(0,0,0),this.speed=0,this.sync(0)}get forward(){return new R(Math.sin(this.heading),0,Math.cos(this.heading))}get right(){return new R(Math.cos(this.heading),0,-Math.sin(this.heading))}get speedKmh(){return Math.abs(this.speed)*3.6}update(t,e,i,n=!1){const s=this.def,o=e||{throttle:0,steer:0,brake:0,handbrake:!1,ascend:0};this.lastCrash=Math.max(0,this.lastCrash-t),this.camShake=Math.max(0,this.camShake-t*2),this.fuel<=0?(o.throttle=0,this.engineOn=!1):this.engineOn=!0,s.kind==="heli"?this._updateHeli(t,o,i,n):s.kind==="boat"?this._updateBoat(t,o,i,n):this._updateCar(t,o,i,n),this.def.kind!=="heli"&&(this._resolveBuildings(i),this._resolveWater()),this._updateDamage(t,i),this._updateLights(t,i),this.sync(t),n&&(this.fuel=Math.max(0,this.fuel-s.fuelUse*t*(.4+Math.abs(this.speed)/s.maxSpeed)),i.audio.setEngine(!0,this.speed,Math.abs(o.throttle),s.kind==="heli"?"heli":s.kind==="boat"?"boat":s.kind==="bike"?"bike":"car"),this.speed>12?i.audio.setSqueal(Math.max(0,Math.abs(this.steer)*Math.abs(this.speed)/s.maxSpeed-.55)):i.audio.setSqueal(0)),this.updateSmoke(t)}_updateCar(t,e,i,n){const s=this.def,o=s.maxSpeed*(this.health<250?.65:1)*(1-this.damage*.15);let r=wt(e.throttle,-1,1);r<0&&(r*=.55);const l=this.forward,c=this.right;let h=this.velocity.dot(l),u=this.velocity.dot(c);const d=Math.abs(h),f=s.accel*(this.engineOn?1:0);if((e.throttle>0||e.throttle<0)&&(h+=f*r*t),e.brake>0){const x=Math.sign(h)*Math.min(Math.abs(h),s.brake*t);h-=x}h-=h*(.35+Math.abs(h)*.012)*t,e.handbrake&&(h-=Math.sign(h)*Math.min(Math.abs(h),8*t)),h=wt(h,-o*.4,o);const g=e.handbrake?s.grip*.12:s.grip;u*=Math.exp(-g*t);const v=wt(e.steer,-1,1);this.steer=Yt(this.steer,v,10,t);const m=wt(d/7,0,1),p=s.turn*(1-wt(d/o,0,1)*.45),_=h>=0?1:-1;this.heading+=this.steer*p*m*_*t*2.2,this.heading=(this.heading+$t)%$t;const w=this.forward,M=this.right;this.velocity.copy(w).multiplyScalar(h).addScaledVector(M,u),this.speed=h,this.position.addScaledVector(this.velocity,t),this.position.y=.12,this.wheelSpin+=h*t/.36;const T=this.mesh,E=-this.steer*m*.06*(s.kind==="bike"?4:1);T.rotation.z=Yt(T.rotation.z,E,8,t),T.rotation.x=Yt(T.rotation.x,-wt(h/o,-1,1)*.015,6,t),T.position.y=.03+Math.sin(this.wheelSpin*.7)*.01*wt(d/20,0,1)}_updateBoat(t,e,i,n){const s=this.def,o=this.world.isWater(this.position.x,this.position.z);let r=wt(e.throttle,-1,1);o||(r*=.2),this.speed+=r*s.accel*t,this.speed-=this.speed*.55*t,e.brake>0&&(this.speed-=Math.sign(this.speed)*Math.min(Math.abs(this.speed),s.brake*t)),this.speed=wt(this.speed,-s.maxSpeed*.3,s.maxSpeed),this.steer=Yt(this.steer,wt(e.steer,-1,1),5,t),this.heading+=this.steer*s.turn*t*wt(Math.abs(this.speed)/8,0,1)*(this.speed>=0?1:-1),this.velocity.copy(this.forward).multiplyScalar(this.speed),this.position.addScaledVector(this.velocity,t),this.position.y=-.28+Math.sin(performance.now()*.002)*.06+Math.abs(this.speed)*.004,this.mesh.rotation.z=Yt(this.mesh.rotation.z,-this.steer*.12,4,t),this.mesh.rotation.x=Yt(this.mesh.rotation.x,Math.sin(performance.now()*.0015)*.02,4,t);const l=this.mesh.userData.wake;l&&(l.material.opacity=wt(Math.abs(this.speed)/12,0,1)*.5,l.scale.setScalar(1+Math.abs(this.speed)*.05)),Math.abs(this.speed)>8&&Math.random()<t*18&&i.spawnWaterSpray(this.position,this.velocity)}_updateHeli(t,e,i,n){const s=this.def,o=wt(e.ascend||0,-1,1);this.vy+=o*14*t,this.vy-=4.5*t,this.vy*=Math.exp(-1.8*t),this.altitude=Math.max(0,this.altitude+this.vy*t);const r=this.forward;let l=0;e.throttle>0?l=s.accel:e.throttle<0&&(l=-s.accel*.6),this.speed+=l*t,this.speed-=this.speed*.7*t,this.speed=wt(this.speed,-s.maxSpeed*.4,s.maxSpeed),this.steer=Yt(this.steer,wt(e.steer,-1,1),4,t),this.heading+=this.steer*s.turn*t*(.4+Math.abs(this.speed)/s.maxSpeed),this.velocity.copy(r).multiplyScalar(this.speed),this.position.addScaledVector(this.velocity,t);const c=this.world.groundHeightAt(this.position.x,this.position.z);this.position.y=c+this.altitude,this.mesh.rotation.z=Yt(this.mesh.rotation.z,-this.steer*.18,4,t),this.mesh.rotation.x=Yt(this.mesh.rotation.x,-this.speed/s.maxSpeed*.18,4,t);const h=this.mesh.userData.rotor,u=this.mesh.userData.tailRotor;h&&(h.rotation.y+=t*28),u&&(u.rotation.x+=t*40),this.altitude<.4&&Math.abs(this.speed)<3&&(this.position.y=c+.05),this.altitude<2&&this.speed>6&&(this.camShake=Math.max(this.camShake,.2)),this.altitude<6&&Math.random()<t*30&&i.spawnDust(this.position,this.altitude<1?2:1)}_resolveBuildings(t){const e=this.def,i=e.length*.42,n=e.width*.52,s=this.forward;for(const o of[i,-i]){const r=this.position.x+s.x*o,l=this.position.z+s.z*o,c=this.world.collidersNear(r,l,n+1);for(const h of c){if(this.position.y>h.h)continue;const u=wt(r,h.minX,h.maxX),d=wt(l,h.minZ,h.maxZ);let f=r-u,g=l-d,v=f*f+g*g;if(v<n*n){let m,p,_;if(v<1e-6){const M=[[r-h.minX,-1,0],[h.maxX-r,1,0],[l-h.minZ,0,-1],[h.maxZ-l,0,1]].sort((T,E)=>T[0]-E[0]);m=M[0][1],p=M[0][2],_=M[0][0]+n}else{const M=Math.sqrt(v);m=f/M,p=g/M,_=n-M}this.position.x+=m*_,this.position.z+=p*_;const w=Math.abs(this.speed);w>3&&this.lastCrash<=0&&(this.lastCrash=.35,this.damage=Math.min(.6,this.damage+w*.006),this.health-=w*7,this.speed*=.25,this.velocity.multiplyScalar(.25),this.camShake=Math.max(this.camShake,wt(w/30,.2,1.2)),t.onVehicleCrash(this,w)),this.speed*=.6}}}}_resolveWater(){if(this.def.kind==="boat"){this.world.isWater(this.position.x,this.position.z)||(this.speed*=.9);return}this.world.isWater(this.position.x,this.position.z)&&(this.speed*=.7,this.health-=4,this.damage=Math.min(.9,this.damage+.002))}_updateDamage(t,e){if(this.health<=0&&!this.exploded&&(this.exploded=!0,e.explodeVehicle(this)),this.health<300&&(this.damage=Math.max(this.damage,.18)),this.health<120&&(this.damage=Math.max(this.damage,.32)),this.health<500&&(this.mesh.rotation.z+=Math.sin(performance.now()*.004)*6e-4),this.police){this.sirenPhase+=t;const i=this.mesh.userData.policeRed,n=this.mesh.userData.policeBlue;if(i&&n){const s=Math.sin(this.sirenPhase*9)>0;i.material.emissiveIntensity=s?3.5:.2,n.material.emissiveIntensity=s?.2:3.5}}}_updateLights(t,e){if(!this.headlight)return;const i=e.world.litFactor??0;this.headlight.intensity=Yt(this.headlight.intensity,i>.2||e.weather?.rain>.3?3.2:0,4,t)}updateSmoke(t){if(!this.smokeSprites)return;this.smokeTime+=t;const e=this.health<400;for(let i=0;i<this.smokeSprites.length;i++){const n=this.smokeSprites[i];if(!e){n.material.opacity=0;continue}const s=(this.smokeTime*.6+i/this.smokeSprites.length)%1,o=this.forward;n.position.set(this.position.x-o.x*this.def.length*.35+(Math.random()-.5)*.4,this.position.y+.8+s*3.5,this.position.z-o.z*this.def.length*.35+(Math.random()-.5)*.4),n.material.opacity=(1-s)*.4,n.scale.setScalar(1+s*3)}}sync(t){this.mesh.position.copy(this.position),this.mesh.rotation.y=this.heading;const e=this.mesh.userData.wheels||[],i=this.mesh.userData.wheelRadius||.36;this.wheelSpin=(this.wheelSpin||0)+this.speed*t/i;for(const o of e)o.rotation.x=this.wheelSpin;const n=this.mesh.userData.frontWheels||[];for(const o of n)o.rotation.y=this.steer*.5;const s=this.mesh.userData.bodyMat;s&&s.color.offsetHSL(0,0,0)}applyDamage(t,e){this.health-=t,this.damage=wt(this.damage+t/2500,0,.9),this.camShake=Math.max(this.camShake,.3),this.health<=0&&!this.exploded&&(this.exploded=!0,e.explodeVehicle(this))}updateCamera(t,e,i,n){const s=this.def,o=i.ui.blocking?{dx:0,dy:0}:n.takeLook(),r=i.settings.sensitivity??.0024;this.camYaw-=o.dx*r,this.camPitch=wt(this.camPitch-o.dy*r,-.35,.8),Math.abs(o.dx)<.5&&(this.camYaw=Yt(this.camYaw,0,Math.abs(this.speed)>3?2.2:.6,t));const l=this.heading+this.camYaw,h=(s.kind==="heli"?14:s.kind==="boat"?11:s.kind==="bike"?6.5:7.4)+wt(Math.abs(this.speed)/s.maxSpeed,0,1)*2.5,u=new R(this.position.x,this.position.y+(s.kind==="heli"?3:1.4),this.position.z),d=Math.cos(this.camPitch),f=Math.sin(this.camPitch),g=new R(-Math.sin(l)*d,f,-Math.cos(l)*d);let v=u.clone().addScaledVector(g,-h).add(new R(0,1.1+h*.08,0));const m=u,p=v,_=p.clone().sub(m),w=_.length();_.normalize();let M=w;const T=this.world.collidersNear((m.x+p.x)/2,(m.z+p.z)/2,w+5);for(const x of T){const b=this._rayBox(m,_,x);b!==null&&b<M&&(M=b)}M<w&&(v=m.clone().addScaledVector(_,Math.max(1.2,M-.4))),e.position.lerp(v,wt(t*6,0,1));const E=u.clone().add(new R(-Math.sin(l)*6,.2,-Math.cos(l)*6));this.camShake>0&&(E.x+=(Math.random()-.5)*this.camShake*.4,E.y+=(Math.random()-.5)*this.camShake*.4),e.lookAt(E),e.fov=Yt(e.fov,66+wt(Math.abs(this.speed)/s.maxSpeed,0,1)*14,4,t),e.updateProjectionMatrix()}_rayBox(t,e,i){let n=0,s=1e9;const o=[[t.x,e.x,i.minX,i.maxX],[t.y,e.y,0,i.h],[t.z,e.z,i.minZ,i.maxZ]];for(const[r,l,c,h]of o)if(Math.abs(l)<1e-8){if(r<c||r>h)return null}else{let u=(c-r)/l,d=(h-r)/l;if(u>d&&([u,d]=[d,u]),n=Math.max(n,u),s=Math.min(s,d),n>s)return null}return n>0?n:null}exitPosition(){const t=this.right,e=1.8+this.def.width*.3;return new R(this.position.x+t.x*e,.12,this.position.z+t.z*e)}destroy(){this.scene.remove(this.mesh);for(const t of this.smokeSprites||[])this.scene.remove(t)}}const tg=[15789540,1842722,13056570,2787994,14725690,12106946,14252698,3099274,4160074,15262936];function eg(a){const t=[],e=[];if(a==="sedan"){const i=new X(1.85,.55,4.2);i.translate(0,.55,0),t.push(i);const n=new X(1.75,.28,1.1);n.translate(0,.82,1.45),t.push(n);const s=new X(1.6,.58,1.9);s.translate(0,1.02,-.15),t.push(s);const o=new X(1.62,.4,1.7);o.translate(0,1.06,-.15),e.push(o);const r=new X(1.55,.1,1.6);r.translate(0,1.3,-.15),t.push(r);for(const[h,u]of[[-.8,1.3],[.8,1.3],[-.8,-1.3],[.8,-1.3]]){const d=new Qt(.34,.34,.22,8);d.rotateZ(Math.PI/2),d.translate(h,.34,u),e.push(d)}const l=new X(.36,.14,.06);l.translate(-.6,.62,2.1),e.push(l);const c=l.clone();c.translate(1.2,0,0),e.push(c)}else if(a==="suv"){const i=new X(2,.85,4.7);i.translate(0,.72,0),t.push(i);const n=new X(1.9,.85,2.9);n.translate(0,1.45,-.2),t.push(n);const s=new X(1.92,.55,2.7);s.translate(0,1.5,-.2),e.push(s);const o=new X(1.86,.12,2.8);o.translate(0,1.9,-.2),t.push(o);for(const[c,h]of[[-.9,1.5],[.9,1.5],[-.9,-1.5],[.9,-1.5]]){const u=new Qt(.42,.42,.26,8);u.rotateZ(Math.PI/2),u.translate(c,.42,h),e.push(u)}const r=new X(.4,.16,.06);r.translate(-.65,.8,2.35),e.push(r);const l=r.clone();l.translate(1.3,0,0),e.push(l)}else{const i=new X(2.1,1.6,5.2);i.translate(0,1,0),t.push(i);const n=new X(2.12,.55,1);n.translate(0,1.45,1.9),e.push(n);for(const[r,l]of[[-.95,1.7],[.95,1.7],[-.95,-1.7],[.95,-1.7]]){const c=new Qt(.4,.4,.26,8);c.rotateZ(Math.PI/2),c.translate(r,.4,l),e.push(c)}const s=new X(.4,.16,.06);s.translate(-.7,.7,2.6),e.push(s);const o=s.clone();o.translate(1.4,0,0),e.push(o)}return{body:er(t,!1),details:er(e,!1)}}class ig{constructor(t,e,i=34){this.scene=t,this.world=e,this.count=i,this.cars=[],this.types=["sedan","suv","van"],this.geos={},this.bodyMat=new tt({roughness:.42,metalness:.45}),this.detailMat=new tt({color:1711652,roughness:.35,metalness:.55}),this.headlightMat=new tt({color:16773312,emissive:16769184,emissiveIntensity:.8}),this.dummy=new fe,this.build()}build(){for(const e of this.types){const i=eg(e);this.geos[e]=i;const n=new gs(i.body,this.bodyMat,74);n.instanceMatrix.setUsage(Jo),n.castShadow=!0,n.receiveShadow=!1,n.frustumCulled=!1,this.scene.add(n);const s=new gs(i.details,this.detailMat,74);s.instanceMatrix.setUsage(Jo),s.frustumCulled=!1,this.scene.add(s),this[e]={body:n,det:s};for(let o=0;o<74;o++)this.dummy.position.set(0,-1e3,0),this.dummy.scale.setScalar(.001),this.dummy.updateMatrix(),n.setMatrixAt(o,this.dummy.matrix),s.setMatrixAt(o,this.dummy.matrix)}}spawnNear(t,e=null){const i=e||{};let n=null;for(let c=0;c<12;c++){const h=this.world.randomRoadPose(),u=Math.hypot(h.x-t.x,h.z-t.z);if(!(u<70||u>280)){n=h;break}}n||(n=this.world.randomRoadPose()),i.type=ye(this.types),i.color=new vt(ye(tg)),i.speed=Dt(7,13),i.position=new R(n.x,.12,n.z);const s=this.world.nearestNode(n.x,n.z);let o=null;const r=new R(Math.sin(n.heading),0,Math.cos(n.heading));let l=-2;for(const c of s.edges){const u=new R(c.x-s.x,0,c.z-s.z).normalize().dot(r);u>l&&(l=u,o=c)}return i.node=s,i.target=o||s.edges[0],i.heading=n.heading,i.honk=0,i.stuck=0,i.slot=e?.slot??this._freeSlot(i.type),i.slot<0&&(i.slot=0),i.active=!0,i}_freeSlot(t){const e=new Set(this.cars.filter(i=>i.type===t).map(i=>i.slot));for(let i=0;i<this.count+4;i++)if(!e.has(i))return i;return-1}setCount(t){this.count=wt(t,4,70),this.cars.length=0;for(const e of this.types)for(const i of[this[e].body,this[e].det])i.count=this.count+4}update(t,e){const i=e.player.position;for(;this.cars.length<this.count;)this.cars.push(this.spawnNear(i));for(;this.cars.length>this.count;){const s=this.cars.pop();this._hide(s)}const n=e.player.vehicle;for(const s of this.cars){if(!s.active)continue;const o=Math.hypot(s.position.x-i.x,s.position.z-i.z);if(o>340){Object.assign(s,this.spawnNear(i,s));continue}const r=s.target.x,l=s.target.z,c=r-s.position.x,h=l-s.position.z,u=Math.hypot(c,h);let f=(Math.atan2(c,h)-s.heading+Math.PI)%$t-Math.PI;f<-Math.PI&&(f+=$t),s.heading+=wt(f,-1,1)*t*2.2,s.heading=(s.heading+$t)%$t;let g=s.speed;u<18&&(g*=.55);const v=new R(Math.sin(s.heading),0,Math.cos(s.heading));let m=!1;if(n&&n.position.distanceTo(s.position)<13&&n.position.clone().sub(s.position).dot(v)>4&&(m=!0),e.player.mode==="foot"){const T=new R(i.x-s.position.x,0,i.z-s.position.z);T.length()<9&&T.dot(v)>3&&(m=!0)}for(const T of e.pedestrians.list){if(T.down)continue;const E=T.position.x-s.position.x,x=T.position.z-s.position.z;if(Math.hypot(E,x)<10&&E*v.x+x*v.z>4){m=!0;break}}s.stuck=m?s.stuck+t:0,s.stuck>2.4&&Math.random()<t*1.5&&(e.audio.playHorn(),s.stuck=0);const p=m?0:g;s.currentSpeed=Yt(s.currentSpeed??s.speed,p,2.5,t),s.position.x+=Math.sin(s.heading)*s.currentSpeed*t,s.position.z+=Math.cos(s.heading)*s.currentSpeed*t;const _=new R(Math.cos(s.heading),0,-Math.sin(s.heading)),w=s.position.x+_.x*3.2,M=s.position.z+_.z*3.2;if(s.renderX=w,s.renderZ=M,u<7){const T=s.node;s.node=s.target;const E=s.node.edges.filter(x=>x!==T);s.target=E.length?ye(E):s.node.edges[0]||s.node,Math.random()<.18&&(s.speed=Dt(6,15))}if(n&&o<(s.type==="van"?3.6:3.1)){const T=new R(s.position.x-n.position.x,0,s.position.z-n.position.z).normalize();s.position.addScaledVector(T,1.2),s.bumped||(s.bumped=!0,e.onTrafficBump(s,n),setTimeout(()=>{s.bumped=!1},1e3))}this._write(s)}for(const s of this.types)this[s].body.instanceMatrix.needsUpdate=!0,this[s].det.instanceMatrix.needsUpdate=!0,this[s].body.instanceColor.needsUpdate=!0}_write(t){const e=this[t.type];e&&(this.dummy.position.set(t.renderX??t.position.x,.12,t.renderZ??t.position.z),this.dummy.rotation.set(0,t.heading,0),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),e.body.setMatrixAt(t.slot,this.dummy.matrix),e.det.setMatrixAt(t.slot,this.dummy.matrix),e.body.setColorAt(t.slot,t.color))}_hide(t){const e=this[t.type];e&&(this.dummy.position.set(0,-1e3,0),this.dummy.scale.setScalar(.001),this.dummy.updateMatrix(),e.body.setMatrixAt(t.slot,this.dummy.matrix),e.det.setMatrixAt(t.slot,this.dummy.matrix),t.active=!1)}remove(t){this._hide(t);const e=this.cars.indexOf(t);e>=0&&this.cars.splice(e,1)}nearestCar(t,e=6){let i=null,n=e;for(const s of this.cars){if(!s.active)continue;const o=Math.hypot(s.position.x-t.x,s.position.z-t.z);o<n&&(n=o,i=s)}return i}carsNear(t,e){const i=[];for(const n of this.cars)n.active&&Math.hypot(n.position.x-t.x,n.position.z-t.z)<e&&i.push(n);return i}}const ng=[14726284,13208930,10118208,7030060,1578e4,12089938],sg=[16777215,16735610,3073750,2781082,16764764,2237998,14210248,8010378,4160074,16752202],ag=[2968163,1842722,12102026,4869720,15262938,3811872,2775674],og=[1511951,3810328,7031338,14207136,9050650,2763306],rg=["Rafa","Bianca","Zeca","Lola","Tuca","Nanda","Dudu","Carla","Igor","Sofia","Mauro","Juju","Beto","Nina","Caio","Vivi","Dênis","Rita","Léo","Paula","Tati","Rui","Cacá","Malu","Bia","Zé","Lu","Gui","Sandra","Tião"],lg=["turista","vendedor de água","músico de rua","garçom","salva-vidas","motorista de app","personal trainer","cabelereira","estudante","fotógrafo","vendedor de açaí","barman","dançarina","policial de folga","comerciante","entregador"],Oi={greet:["E aí, beleza?","Boa! Tudo certo?","Opa, cuidado aí na rua.","Fala, mano.","Oi! Tudo bem?","Mais um dia lindo em Vice Shores, né?","Tá procurando alguma coisa?","Relaxa, eu não vi nada."],night:["A noite aqui é outra história…","Depois das dez essa cidade vira um filme.","Cuidado com o que faz depois do escuro.","Já viu o neon da Ocean Drive à noite? É outro mundo."],rain:["Essa chuva não para mais…","Tempestade chegando, melhor se abrigar.","Quando chove assim, o mar fica furioso.","Sorte que o bar do Zé tá aberto."],beach:["Já foi na praia hoje? A água tá morna.","Cuidado com o sol, tá queimando.","A maré tá subindo rápido.","Vi um cara de jet ski quase bater no píer."],downtown:["O trânsito tá um caos hoje.","Essa cidade não para nunca.","Todo mundo correndo atrás de dinheiro.","Já viu os preços dos apartamentos? Assustador."],favela:["Aqui a gente se vira, né?","Cuidado com quem você olha.","O morro tem suas regras.","Se precisar de algo, pergunta pro Rafa."],flee:["Corre!","Sai daqui!","A polícia vem aí!","Ele tá armado!","Meu Deus!"],cop:["A polícia tá atrás de você!","Você tá com estrelas, hein?","Melhor se entregar."]};class cg{constructor(t,e,i=36){this.scene=t,this.world=e,this.count=i,this.list=[],this.parts={},this.dummy=new fe,this.matrix=new ie,this.local=new ie,this.build()}build(){const e={head:new ke(.17,8,6),hair:new ke(.178,8,6,0,$t,0,Math.PI*.56),torso:new X(.42,.58,.25),arm:new X(.11,.5,.12).translate(0,-.25,0),leg:new X(.14,.76,.16).translate(0,-.38,0)},i=new tt({roughness:.85});for(const[n,s]of Object.entries(e)){const o=new gs(s,i,80);o.instanceMatrix.setUsage(Jo),o.castShadow=!0,o.frustumCulled=!1,o.count=80,this.scene.add(o),this.parts[n]=o}this.parts.hair.material=new tt({roughness:.9}),this.dummy.position.set(0,-1e3,0),this.dummy.updateMatrix();for(const n of Object.values(this.parts))for(let s=0;s<80;s++)n.setMatrixAt(s,this.dummy.matrix)}setCount(t){this.count=wt(t,4,70)}spawnNear(t,e=null){let i=e,n=null;for(let r=0;r<20;r++){const l=this.world.randomSidewalk(),c=Math.hypot(l.x-t.x,l.z-t.z);if(!(c<12||c>190)&&!this.world.isWater(l.x,l.z)){n=l;break}}n||(n={x:930,z:40});const s=this.world.districtAt(n.x,n.z),o=i||{slot:this._freeSlot()};return o.slot<0&&(o.slot=0),o.position=new R(n.x,.12,n.z),o.home={x:n.x,z:n.z},o.heading=Dt(0,$t),o.target=this._pickTarget(o),o.speed=Dt(1.1,1.9),o.phase=Dt(0,$t),o.mode="walk",o.timer=0,o.down=!1,o.dead=!1,o.downTime=0,o.skin=new vt(ye(ng)),o.shirt=new vt(ye(sg)),o.pants=new vt(ye(ag)),o.hairColor=new vt(ye(og)),o.name=ye(rg),o.job=ye(lg),o.district=s.name,o.flee=0,o.talked=0,o.greetCd=Dt(2,14),o.active=!0,o.downRot=0,o}_freeSlot(){const t=new Set(this.list.map(e=>e.slot));for(let e=0;e<80;e++)if(!t.has(e))return e;return 0}_pickTarget(t){for(let e=0;e<12;e++){const i=this.world.randomSidewalk(),n=Math.hypot(i.x-t.position.x,i.z-t.position.z);if(!(n<8||n>55)&&!this.world.isWater(i.x,i.z))return{x:i.x,z:i.z}}return{x:t.position.x+Dt(-8,8),z:t.position.z+Dt(-8,8)}}update(t,e){const i=e.player.position;for(;this.list.length<this.count;)this.list.push(this.spawnNear(i));for(;this.list.length>this.count;){const n=this.list.pop();this._hide(n)}for(const n of this.list){if(!n.active)continue;const s=Math.hypot(n.position.x-i.x,n.position.z-i.z);if(s>240&&!n.dead){Object.assign(n,this.spawnNear(i,n));continue}if(n.greetCd-=t,n.down){n.downTime+=t,n.downRot=Yt(n.downRot,Math.PI/2,6,t),!n.dead&&n.downTime>6&&(n.down=!1,n.downTime=0,n.downRot=0,n.mode="walk",n.target=this._pickTarget(n)),this._write(n,t);continue}if(n.flee>0){n.flee-=t;const h=new R(n.position.x-i.x,0,n.position.z-i.z);h.lengthSq()<.01&&h.set(1,0,0),h.normalize(),n.target={x:n.position.x+h.x*25,z:n.position.z+h.z*25},n.speed=4.6}const o=n.target.x-n.position.x,r=n.target.z-n.position.z;if(Math.hypot(o,r)<1.6)n.timer-=t,n.speed=0,n.timer<=0&&(n.target=this._pickTarget(n),n.speed=Dt(1.1,1.9),n.timer=Dt(1,5)),n.flee<=0&&(n.mode="idle");else{const h=Math.atan2(o,r);n.heading=this._dampAngle(n.heading,h,5,t);const u=Math.sin(n.heading)*n.speed,d=Math.cos(n.heading)*n.speed;n.position.x+=u*t,n.position.z+=d*t,n.phase+=t*(2.6+n.speed*1.6),n.mode="walk"}if(s<4.2&&n.greetCd<=0&&e.mode==="foot"&&!e.ui.blocking&&n.flee<=0&&(n.greetCd=Dt(16,40),Math.random()<.7)){n.heading=Math.atan2(i.x-n.position.x,i.z-n.position.z);const h=this._contextLine(n,e);e.ui.speech(n.name,h,2.8)}const c=this.world.collidersNear(n.position.x,n.position.z,.6);for(const h of c)if(n.position.x>h.minX-.3&&n.position.x<h.maxX+.3&&n.position.z>h.minZ-.3&&n.position.z<h.maxZ+.3){n.target=this._pickTarget(n),n.position.x-=Math.sin(n.heading)*.2,n.position.z-=Math.cos(n.heading)*.2;break}this._write(n,t)}for(const[n,s]of Object.entries(this.parts))s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}_dampAngle(t,e,i,n){let s=(e-t+Math.PI)%$t-Math.PI;return s<-Math.PI&&(s+=$t),t+s*(1-Math.exp(-i*n))}_contextLine(t,e){const i=e.weather;if(e.state.wanted>0&&Math.random()<.5)return ye(Oi.cop);if(t.flee>0)return ye(Oi.flee);if(i.rain>.35)return ye(Oi.rain);const n=e.world.time;if(n>21||n<5)return Math.random()<.7?ye(Oi.night):ye(Oi.greet);const s=t.district;return s.includes("PRAIA")||s.includes("OCEAN")?ye(Oi.beach):s.includes("CENTRO")||s.includes("MIDTOWN")?ye(Oi.downtown):s.includes("MORRO")?ye(Oi.favela):ye(Oi.greet)}_write(t,e){const i=t.down?0:Math.abs(Math.sin(t.phase))*.035,n=new ie;n.makeTranslation(t.position.x,t.position.y+i,t.position.z),n.multiply(new ie().makeRotationY(t.heading)),t.down&&n.multiply(new ie().makeRotationX(t.downRot));const s=t.down?0:Math.sin(t.phase)*(t.mode==="walk"?.55:.05),o=t.down?0:Math.sin(t.phase)*(t.mode==="walk"?.45:.03),r=[["head",0,1.62,0,0,0,0,t.skin],["hair",0,1.66,0,0,0,0,t.hairColor],["torso",0,1.2,0,0,0,0,t.shirt],["arm",-.27,1.44,0,o,0,0,t.shirt],["arm",.27,1.44,0,-o,0,0,t.shirt],["leg",-.13,.82,0,-s,0,0,t.pants],["leg",.13,.82,0,s,0,0,t.pants]],l=["head","hair","torso","arm","arm","leg","leg"];for(let c=0;c<r.length;c++){const[h,u,d,f,g,v,m,p]=r[c];this.dummy.position.set(u,d,f),this.dummy.rotation.set(g,v,m),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.local.copy(this.dummy.matrix);const _=new ie().multiplyMatrices(n,this.local),w=this.parts[l[c]];w.setMatrixAt(t.slot,_),w.setColorAt(t.slot,p)}}_hide(t){this.dummy.position.set(0,-1e3,0),this.dummy.scale.setScalar(.001),this.dummy.updateMatrix();for(const e of Object.values(this.parts))e.setMatrixAt(t.slot,this.dummy.matrix);t.active=!1}nearest(t,e=3){let i=null,n=e;for(const s of this.list){if(!s.active||s.dead)continue;const o=Math.hypot(s.position.x-t.x,s.position.z-t.z);o<n&&(n=o,i=s)}return i}nearby(t,e=30){return this.list.filter(i=>i.active&&!i.dead&&Math.hypot(i.position.x-t.x,i.position.z-t.z)<e)}panic(t,e=22){for(const i of this.list)!i.active||i.down||Math.hypot(i.position.x-t.x,i.position.z-t.z)<e&&(i.flee=Dt(3,8),i.speed=4.6)}hit(t,e,i,n=!1){!t||t.down||(t.down=!0,t.downTime=0,t.downRot=0,t.dead=n,t.flee=0,e&&(t.position.x+=e.x*.3,t.position.z+=e.z*.3),this.panic(t.position,18),i.spawnBlood(t.position))}interact(t,e){if(!t)return;t.talked++,t.heading=Math.atan2(e.player.position.x-t.position.x,e.player.position.z-t.position.z);const i=t.talked>1?this._contextLine(t,e):`${this._contextLine(t,e)} (${t.name}, ${t.job})`;e.ui.speech(t.name,i,3.6),e.audio.playClick()}nearestToRay(t,e,i=80){let n=null,s=i;for(const o of this.list){if(!o.active||o.down)continue;const r=this._raySphere(t,e,o.position.clone().setY(o.position.y+1.1),.6);r!==null&&r<s&&(s=r,n=o)}return n?{ped:n,dist:s}:null}_raySphere(t,e,i,n){const s=i.clone().sub(t),o=s.dot(e);if(o<0)return null;const r=s.lengthSq()-o*o;return r>n*n?null:o-Math.sqrt(Math.max(0,n*n-r))}}const hg=2771578,dg=1778227;function ug(){const a=new ee,t=new tt({color:13208930,roughness:.7}),e=new tt({color:hg,roughness:.8}),i=new tt({color:dg,roughness:.9}),n=new tt({color:1316378,roughness:.6}),s=new U(new X(.46,.62,.26),e);s.position.y=1.22,s.castShadow=!0,a.add(s);const o=new U(new X(.48,.3,.28),n);o.position.y=1.28,a.add(o);const r=new U(new ke(.17,8,6),t);r.position.y=1.68,r.castShadow=!0,a.add(r);const l=new U(new Qt(.2,.2,.09,8),n);l.position.y=1.84,a.add(l);const c=new U(new X(.26,.03,.18),n);c.position.set(0,1.81,.17),a.add(c);const h=new ee;h.position.set(-.3,1.44,0);const u=new U(new X(.12,.5,.13),e);u.position.y=-.25,h.add(u),a.add(h);const d=new ee;d.position.set(.3,1.44,0);const f=new U(new X(.12,.5,.13),e);f.position.y=-.25,d.add(f),a.add(d);const g=new U(new X(.07,.1,.3),n);g.position.set(0,-.52,.12),d.add(g);const v=new ee;v.position.set(-.13,.84,0);const m=new U(new X(.15,.78,.18),i);m.position.y=-.39,v.add(m),a.add(v);const p=new ee;p.position.set(.13,.84,0);const _=new U(new X(.15,.78,.18),i);return _.position.y=-.39,p.add(_),a.add(p),a.userData={armL:h,armR:d,legL:v,legR:p},a.visible=!1,a}class fg{constructor(t,e,i){this.scene=t,this.world=e,this.game=i,this.cars=[],this.officers=[],this.bustTimer=0,this.busting=!1,this.sirenOn=!1,this.copPool=[];for(let n=0;n<8;n++){const s=ug();this.scene.add(s),this.copPool.push(s)}this.deployCd=0}wantedLevel(){return this.game.state.wanted}update(t){const e=this.game,i=this.wantedLevel(),n=e.player,s=n.position;if(this.deployCd=Math.max(0,this.deployCd-t),i===0){this.bustTimer=0,this.busting=!1;for(const h of this.cars)h.leaveTimer=(h.leaveTimer||0)+t,h.leaveTimer>12&&this.removeCar(h);this.cars=this.cars.filter(h=>!h.removed);for(const h of this.officers)h.leaveTimer=(h.leaveTimer||0)+t,h.leaveTimer>10&&this.removeOfficer(h);this.officers=this.officers.filter(h=>!h.removed),this._updateOfficers(t),this._updateSiren();return}const o=wt(i,1,4);this.cars.filter(h=>!h.removed&&!h.wrecked).length<o&&this.cars.length<6&&this.spawnCar();const l=wt(i+1,1,6);this.officers.filter(h=>!h.removed&&!h.down).length<l&&this.deployCd<=0&&(this.spawnOfficerNear(),this.deployCd=.8);for(const h of this.cars)h.removed||this._updateCar(t,h);if(this._updateOfficers(t),n.mode==="foot"&&i<=2){let h=!1;for(const d of this.officers)d.removed||d.down||Math.hypot(d.position.x-s.x,d.position.z-s.z)<9&&(h=!0);const u=Math.hypot(n.velocity.x,n.velocity.z);h&&u<1.4?(this.bustTimer+=t,!this.busting&&this.bustTimer>1.2&&(this.busting=!0,e.ui.bigHint("A POLÍCIA ESTÁ TE CERCANDO","Pare de correr ou fuja!",2.4),e.audio.playAlert()),this.bustTimer>4.2&&(this.bustTimer=0,this.busting=!1,e.onBusted())):(this.bustTimer=Math.max(0,this.bustTimer-t*2),this.busting=!1)}else this.bustTimer=0,this.busting=!1;this._updateSiren()}spawnCar(){const t=this.game.player.position;let e=null;for(let n=0;n<20;n++){const s=this.world.randomRoadPose(),o=Math.hypot(s.x-t.x,s.z-t.z);if(!(o<90||o>220)){e=s;break}}e||(e=this.world.randomRoadPose());const i=new Xc(this.scene,this.world,"sedan",ye([15789540,1316636]),{police:!0});return i.place(e.x,e.z,e.heading),i.policeCar=!0,i.leaveTimer=0,i.ai={throttle:0,steer:0,brake:0},i.deployed=!1,i.speed=0,this.cars.push(i),this.game.audio.playSirenBlip(),i}spawnOfficerNear(){const t=this.game.player.position;let e=null;for(const s of this.cars){if(s.removed||s.wrecked)continue;if(Math.hypot(s.position.x-t.x,s.position.z-t.z)<40&&!s.deployed){e=s.exitPosition(),s.deployed=!0;break}}if(!e)for(let s=0;s<15;s++){const o=Math.random()*$t,r=45+Math.random()*40,l=t.x+Math.cos(o)*r,c=t.z+Math.sin(o)*r;if(!this.world.isWater(l,c)&&!this.world.collidersNear(l,c,1).length){e=new R(l,.12,c);break}}if(!e)return;const i=this.copPool.find(s=>!s.userData.used);if(!i)return;i.userData.used=!0,i.visible=!0,i.position.set(e.x,.12,e.z);const n={mesh:i,position:new R(e.x,.12,e.z),heading:0,phase:0,health:100,down:!1,downTime:0,fireCd:Dt(.5,1.5),removed:!1,speed:0,leaveTimer:0,target:null};this.officers.push(n)}removeCar(t){t.removed=!0,t.destroy()}removeOfficer(t){t.removed=!0,t.mesh.visible=!1,t.mesh.userData.used=!1}_updateCar(t,e){const i=this.game,n=i.player,s=n.mode==="vehicle"&&n.vehicle?n.vehicle.position:n.position,o=s.x-e.position.x,r=s.z-e.position.z,l=Math.hypot(o,r);let h=(Math.atan2(o,r)-e.heading+Math.PI)%$t-Math.PI;h<-Math.PI&&(h+=$t);const u=wt(h*2.2,-1,1);let d=1,f=0;l<14?(d=-.25,f=1):l<26&&(d=.35,f=.2),Math.abs(h)>.9&&e.speed>16&&(f=.6,d=.2),e.stuck=e.stuck||0,Math.abs(e.speed)<.8&&d>0?e.stuck+=t:e.stuck=Math.max(0,e.stuck-t*2),e.stuck>2.2&&(d=-1,f=0,e.stuck=0);const g={throttle:d,steer:u,brake:f,handbrake:!1,ascend:0};e.update(t,g,i,!1),n.vehicle&&l<4&&(!e.ramCd||e.ramCd<=0)&&(e.ramCd=1.2,i.onPoliceRam(e,n.vehicle)),e.ramCd=Math.max(0,(e.ramCd||0)-t),e.health<=0&&!e.wrecked&&(e.wrecked=!0,e.leaveTimer=0)}_updateOfficers(t){const e=this.game,i=e.player,n=i.position;for(const s of this.officers){if(s.removed)continue;const o=s.mesh;if(s.down){s.downTime+=t,o.rotation.x=Yt(o.rotation.x,Math.PI/2,5,t),s.health>0&&s.downTime>8&&(s.down=!1,s.downTime=0,s.health=60),s.health<=0&&s.downTime>20&&this.removeOfficer(s);continue}const r=n.x-s.position.x,l=n.z-s.position.z,c=Math.hypot(r,l),h=Math.atan2(r,l);s.heading=this._dampAngle(s.heading,h,8,t);let u=!1;c>9?(s.position.x+=Math.sin(s.heading)*4.2*t,s.position.z+=Math.cos(s.heading)*4.2*t,s.phase+=t*9,u=!0):s.phase+=t*1.5;const d=this.world.collidersNear(s.position.x,s.position.z,.5);for(const g of d){const v=wt(s.position.x,g.minX,g.maxX),m=wt(s.position.z,g.minZ,g.maxZ),p=s.position.x-v,_=s.position.z-m;p*p+_*_<.36&&(s.position.x+=(p||.1)*.3,s.position.z+=(_||.1)*.3)}if(s.fireCd-=t,c<34&&s.fireCd<=0&&!e.player.dead){s.fireCd=Dt(.9,1.7),s.aimTime=.3;const g=new R(s.position.x,1.5,s.position.z),v=new R(n.x-s.position.x,n.y+1.2-1.5,n.z-s.position.z).normalize();e.spawnTracer(g,g.clone().addScaledVector(v,25),16764764),e.audio.playGunshot("pistol"),Math.random()<.55&&(i.mode==="vehicle"&&i.vehicle?(i.vehicle.applyDamage(Dt(10,22),e),e.audio.playHit()):i.takeDamage(Dt(5,11),e))}o.position.copy(s.position),o.rotation.y=s.heading;const f=u?Math.sin(s.phase)*.6:0;o.userData.legL.rotation.x=f,o.userData.legR.rotation.x=-f,o.userData.armL.rotation.x=-f*.7,c<30?o.userData.armR.rotation.x=Yt(o.userData.armR.rotation.x,-1.5,10,t):o.userData.armR.rotation.x=f*.7}this.officers=this.officers.filter(s=>!s.removed)}_dampAngle(t,e,i,n){let s=(e-t+Math.PI)%$t-Math.PI;return s<-Math.PI&&(s+=$t),t+s*(1-Math.exp(-i*n))}_updateSiren(){let t=!1;const e=this.game.player.position;for(const i of this.cars)i.removed||Math.hypot(i.position.x-e.x,i.position.z-e.z)<120&&(t=!0);t!==this.sirenOn&&(this.sirenOn=t,this.game.audio.setSiren(t))}hitScan(t,e,i){let n=null,s=i;for(const o of this.officers){if(o.removed||o.down)continue;const l=o.position.clone().setY(1.1).clone().sub(t),c=l.dot(e);if(c<0||c>s)continue;l.lengthSq()-c*c<.5*.5&&(s=c,n=o)}return n?{officer:n,dist:s}:null}damageOfficer(t,e,i){t.down||(t.health-=e,t.health<=0&&(t.down=!0,t.downTime=0,t.mesh.rotation.x=0,i.spawnBlood(t.position),i.state.wanted=Math.min(5,i.state.wanted+1),i.ui.notify("Policial abatido. O nível de procurado aumentou.","bad")))}hitByCar(t,e=2.2){for(const i of this.officers)if(!(i.removed||i.down)&&Math.hypot(i.position.x-t.x,i.position.z-t.z)<e)return i.down=!0,i.downTime=0,i.health=0,!0;return!1}clear(){for(const t of this.cars)this.removeCar(t);this.cars=[];for(const t of this.officers)this.removeOfficer(t);this.officers=[],this.sirenOn=!1,this.game.audio.setSiren(!1)}}function pg(a=9054778){const t=new ee,e=new tt({color:10118208,roughness:.75}),i=new tt({color:a,roughness:.85}),n=new tt({color:1711138,roughness:.9}),s=new tt({color:1053206,roughness:.6}),o=new U(new X(.5,.64,.28),i);o.position.y=1.22,o.castShadow=!0,t.add(o);const r=new U(new ke(.17,8,6),e);r.position.y=1.68,t.add(r);const l=new U(new X(.36,.09,.36),s);l.position.y=1.72,t.add(l);const c=new ee;c.position.set(-.32,1.44,0);const h=new U(new X(.12,.5,.13),i);h.position.y=-.25,c.add(h),t.add(c);const u=new ee;u.position.set(.32,1.44,0);const d=new U(new X(.12,.5,.13),i);d.position.y=-.25,u.add(d);const f=new U(new X(.07,.1,.32),s);f.position.set(0,-.52,.14),u.add(f),t.add(u);const g=new ee;g.position.set(-.14,.84,0);const v=new U(new X(.15,.78,.18),n);v.position.y=-.39,g.add(v),t.add(g);const m=new ee;m.position.set(.14,.84,0);const p=new U(new X(.15,.78,.18),n);return p.position.y=-.39,m.add(p),t.add(m),t.userData={armL:c,armR:u,legL:g,legR:m},t.visible=!1,t}class mg{constructor(t,e,i){this.scene=t,this.world=e,this.game=i,this.list=[],this.pool=[];for(let n=0;n<8;n++){const s=pg();this.scene.add(s),this.pool.push(s)}}spawn(t,e,i={}){const n=this.pool.find(o=>!o.userData.used);if(!n)return null;n.userData.used=!0,n.visible=!0,n.rotation.set(0,0,0);const s={mesh:n,position:new R(t,.12,e),heading:Dt(0,$t),health:i.health??90,maxHealth:i.health??90,phase:Dt(0,$t),fireCd:Dt(.8,2),down:!1,downTime:0,removed:!1,mission:i.mission||null,speed:i.speed??3.2,range:i.range??26,accuracy:i.accuracy??.5,name:i.name||"Capanga"};return n.position.copy(s.position),this.list.push(s),s}clear(){for(const t of this.list)this._release(t);this.list=[]}_release(t){t.removed=!0,t.mesh.visible=!1,t.mesh.userData.used=!1}update(t){const e=this.game,i=e.player,n=i.position;for(const s of this.list){if(s.removed)continue;if(s.down){s.downTime+=t,s.mesh.rotation.x=Yt(s.mesh.rotation.x,Math.PI/2,6,t),s.health>0&&s.downTime>7&&(s.down=!1,s.downTime=0,s.health=s.maxHealth*.6,s.mesh.rotation.x=0),s.health<=0&&s.downTime>12&&this._release(s);continue}const o=n.x-s.position.x,r=n.z-s.position.z,l=Math.hypot(o,r),c=Math.atan2(o,r);s.heading=this._dampAngle(s.heading,c,7,t);let h=!1;l>10&&l<60?(s.position.x+=Math.sin(s.heading)*s.speed*t,s.position.z+=Math.cos(s.heading)*s.speed*t,s.phase+=t*8,h=!0):s.phase+=t*1.5;const u=this.world.collidersNear(s.position.x,s.position.z,.5);for(const f of u)s.position.x>f.minX-.3&&s.position.x<f.maxX+.3&&s.position.z>f.minZ-.3&&s.position.z<f.maxZ+.3&&(s.position.x-=Math.sin(s.heading)*.4,s.position.z-=Math.cos(s.heading)*.4);if(s.fireCd-=t,l<s.range&&s.fireCd<=0&&!i.dead){s.fireCd=Dt(1,2.1);const f=new R(s.position.x,1.5,s.position.z),g=new R(n.x-s.position.x,n.y+1.1-1.5,n.z-s.position.z).normalize();e.spawnTracer(f,f.clone().addScaledVector(g,22),16747082),e.audio.playGunshot("pistol"),Math.random()<s.accuracy&&(i.mode==="vehicle"&&i.vehicle?i.vehicle.applyDamage(Dt(8,18),e):i.takeDamage(Dt(5,12),e))}s.mesh.position.copy(s.position),s.mesh.rotation.y=s.heading;const d=h?Math.sin(s.phase)*.6:0;s.mesh.userData.legL.rotation.x=d,s.mesh.userData.legR.rotation.x=-d,s.mesh.userData.armL.rotation.x=-d*.7,l<30&&(s.mesh.userData.armR.rotation.x=Yt(s.mesh.userData.armR.rotation.x,-1.5,10,t))}this.list=this.list.filter(s=>!s.removed)}_dampAngle(t,e,i,n){let s=(e-t+Math.PI)%$t-Math.PI;return s<-Math.PI&&(s+=$t),t+s*(1-Math.exp(-i*n))}hitScan(t,e,i=80){let n=null,s=i;for(const o of this.list){if(o.down||o.removed)continue;const l=o.position.clone().setY(1.1).clone().sub(t),c=l.dot(e);if(c<0||c>s)continue;l.lengthSq()-c*c<.55*.55&&(s=c,n=o)}return n?{enemy:n,dist:s}:null}damage(t,e,i){t.down||(t.health-=e,i.spawnBlood(t.position),t.health<=0&&(t.down=!0,t.downTime=0,t.mesh.rotation.x=0,i.onEnemyKilled(t)))}aliveCount(){return this.list.filter(t=>!t.removed&&!t.down).length}nearest(t,e=40){let i=null,n=e;for(const s of this.list){if(s.removed||s.down)continue;const o=Math.hypot(s.position.x-t.x,s.position.z-t.z);o<n&&(n=o,i=s)}return i}}const Jl={apartment:{wall:14998733,accent:16727425,floor:9069895,name:"SEU APARTAMENTO"},club:{wall:1577503,accent:16727425,floor:2103336,name:"CLUB NEON"},gunshop:{wall:2763824,accent:16731486,floor:3816512,name:"ARMAS VICE"},clothes:{wall:15920354,accent:16735642,floor:14207152,name:"PRAIA MODA"},bank:{wall:15262938,accent:16764764,floor:13617336,name:"BANCO VICE"},hospital:{wall:15266036,accent:4892927,floor:13687004,name:"HOSPITAL VICE"},market:{wall:15789798,accent:6088842,floor:13157560,name:"MERCADO TROPICAL"},casino:{wall:2757664,accent:16764764,floor:3807784,name:"CASSINO SOL"},garage:{wall:4869714,accent:3073750,floor:3817026,name:"GARAGEM VICE"},gym:{wall:3817028,accent:6088842,floor:3027510,name:"ACADEMIA FERRO"},dealer:{wall:1976886,accent:16757575,floor:2766402,name:"VICE MOTORS"},restaurant:{wall:6965812,accent:16757575,floor:4863012,name:"CUBAN CORNER"},hotel:{wall:14207144,accent:16764764,floor:9071178,name:"HOTEL VICE"},bar:{wall:4862502,accent:16757575,floor:3810844,name:"BAR DO ZÉ"}};class gg{constructor(t,e,i){this.scene=t,this.world=e,this.game=i,this.map={},this.current=null,this.nearStation=null,this.textures=H0(),this.textures.floor.repeat.set(8,6),this.textures.floor.needsUpdate=!0,this.textures.wall.repeat.set(6,1),this.clerks=[],this.buildAll()}buildAll(){Object.keys(Jl).forEach((e,i)=>{const n=-500-i*40,s=new ee;s.position.set(0,n,0),s.visible=!1,this.scene.add(s);const o=Jl[e],l={id:e,group:s,baseY:n,bounds:{minX:-17,maxX:17,minZ:-12,maxZ:12,baseY:n},theme:o,stations:[],clerks:[],neon:[]};this._buildRoom(l),this._buildTheme(l),this._buildClerk(l),this._addStation(l,0,10.5,"Sair","🚪","exit"),this.map[e]=l})}_mat(t,e={}){return new tt({color:t,roughness:e.rough??.8,metalness:e.metal??.05,emissive:e.emissive??0,emissiveIntensity:e.ei??0})}_box(t,e,i,n,s,o,r,l,c={}){const h=new U(new X(e,i,n),this._mat(l,c));return h.position.set(s,o,r),h.castShadow=!!c.shadow,h.receiveShadow=!0,t.group.add(h),h}_buildRoom(t){const e=t.theme,i=new tt({map:this.textures.floor,roughness:.55,metalness:.1});t.id==="club"&&(i.emissive=new vt(1182230));const n=new U(new Vt(34,24),i);n.rotation.x=-Math.PI/2,n.position.y=.01,n.receiveShadow=!0,t.group.add(n);const s=this._mat(2237482,{rough:.9}),o=new U(new Vt(34,24),s);o.rotation.x=Math.PI/2,o.position.y=4.4,t.group.add(o);const r=this._mat(e.wall,{rough:.85}),l=new U(new X(34,4.4,.4),r);l.position.set(0,2.2,-12),t.group.add(l);const c=new U(new X(.4,4.4,24),r);c.position.set(-17,2.2,0),t.group.add(c);const h=new U(new X(.4,4.4,24),r);h.position.set(17,2.2,0),t.group.add(h);const u=new U(new X(14,4.4,.4),r);u.position.set(-10,2.2,12),t.group.add(u);const d=new U(new X(14,4.4,.4),r);d.position.set(10,2.2,12),t.group.add(d);const f=new U(new X(6,1.4,.4),r);f.position.set(0,3.7,12),t.group.add(f);const g=this._mat(2763824,{metal:.6,rough:.4});for(const E of[-1,1]){const x=new U(new X(.25,3,.5),g);x.position.set(E*3,1.5,12),t.group.add(x)}const v=new tt({color:9425896,transparent:!0,opacity:.25,roughness:.05,metalness:.8});for(const E of[-1,1]){const x=new U(new X(2.8,3,.08),v);x.position.set(E*1.5,1.5,12),t.group.add(x)}const m=this._mat(2762274,{rough:.7});for(const[E,x,b,D]of[[34,.12,0,-11.8],[.12,24,-16.8,0],[.12,24,16.8,0]]){const C=new U(new X(E,.3,x),m);C.position.set(b,.15,D),t.group.add(C)}const p=new tt({color:16773848,emissive:16770744,emissiveIntensity:2.2});for(const E of[-8,8]){const x=new U(new X(12,.08,.4),p);x.position.set(E,4.3,-2),t.group.add(x)}const _=new md(16773340,.55);t.group.add(_);const w=new va(16767400,1.2,30,1.4);w.position.set(-6,3.6,2),t.group.add(w);const M=new va(e.accent,1,26,1.6);M.position.set(8,3.2,-6),t.group.add(M);const T=this._sign(e.name,"#"+new vt(e.accent).getHexString());T.position.set(0,3.3,-11.7),t.group.add(T)}_sign(t,e){const i=document.createElement("canvas");i.width=512,i.height=128;const n=i.getContext("2d");n.clearRect(0,0,512,128),n.font="900 46px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor=e,n.shadowBlur=24,n.fillStyle=e,n.fillText(t,256,64);const s=new _s(i),o=new ge({map:s,transparent:!0,toneMapped:!1,side:Me});return new U(new Vt(13,3.2),o)}_stationMesh(t,e,i){const n=new ee,s=new U(new Qi(.55,.75,24),new ge({color:i,transparent:!0,opacity:.8,side:Me}));s.rotation.x=-Math.PI/2,s.position.y=.04,n.add(s);const o=new U(new Ea(.55,24),new ge({color:i,transparent:!0,opacity:.15,side:Me}));return o.rotation.x=-Math.PI/2,o.position.y=.03,n.add(o),n.position.set(t,.02,e),n.userData.ring=s,n}_addStation(t,e,i,n,s,o,r=0){const l=t.theme.accent,c=this._stationMesh(e,i,l);t.group.add(c),t.stations.push({x:e,z:i,label:n,icon:s,action:o,price:r,mesh:c,id:t.id})}_buildClerk(t){const e=t.theme,i=new ee,n=this._mat(13208930,{rough:.7}),s=this._mat(e.accent===16727425?15920610:e.accent,{rough:.8}),o=this._mat(2237998,{rough:.9}),r=new U(new X(.44,.6,.25),s);r.position.y=1.2,i.add(r);const l=new U(new ke(.17,8,6),n);l.position.y=1.66,i.add(l);const c=new U(new ke(.18,8,6,0,$t,0,Math.PI*.55),this._mat(2365970));c.position.y=1.7,i.add(c);const h=new U(new X(.14,.74,.17),o);h.position.set(-.12,.48,0),i.add(h);const u=h.clone();u.position.x=.12,i.add(u);const d=new U(new X(.11,.5,.12),s);d.position.set(-.28,1.2,0),i.add(d);const f=d.clone();f.position.x=.28,i.add(f),i.traverse(v=>{v.castShadow=!0}),i.position.set(Dt(-4,4),0,-7.5),t.group.add(i),t.clerks.push({mesh:i,phase:Dt(0,$t),base:i.position.clone()});const g=this._sign("ATENDIMENTO","#"+new vt(e.accent).getHexString());g.position.set(i.position.x,2.7,-9.5),g.scale.set(.45,.45,.45),t.group.add(g)}_buildTheme(t){t.theme;const e=t.id,i=6965810;if(e==="apartment")this._box(t,4,.5,6,-6,.35,-2,3816e3),this._box(t,3.6,.4,5.6,-6,.75,-2,15788764),this._box(t,1.8,.5,1.1,-6,.95,-4.2,16735610),this._box(t,5,1.6,1.4,-6,.8,1.6,4869720),this._box(t,4.6,.5,1.2,-6,1.7,1.8,5922408),this._box(t,4,2.2,.3,5,1.6,-7,1711138),this._box(t,6,.5,1.2,5,.5,-6.6,i),this._box(t,3,1.4,2,6,.7,2,14207144),this._addStation(t,-6,-5.4,"Dormir e salvar","🛏️","sleep"),this._addStation(t,6,2,"Trocar de roupa","👕","wardrobe"),this._addStation(t,5,-5.2,"Assistir TV","📺","tv"),this._addStation(t,0,6,"Cofre pessoal","💰","safe");else if(e==="club"){const n=new tt({color:1182230,emissive:16727425,emissiveIntensity:.25,roughness:.2,metalness:.4}),s=new U(new Vt(14,10),n);s.rotation.x=-Math.PI/2,s.position.set(0,.03,1),t.group.add(s);for(let o=0;o<8;o++){const r=o%2?3073750:16727425,l=new U(new Vt(1.4,1.4),new ge({color:r,transparent:!0,opacity:.55}));l.rotation.x=-Math.PI/2,l.position.set(-6+o%4*4,.05,-2+Math.floor(o/4)*5),t.group.add(l)}this._box(t,10,1.2,1.4,8,.7,-9,2759204),this._box(t,10,.12,1.6,8,1.35,-9,16764764,{metal:.6,rough:.3});for(let o=0;o<5;o++)this._box(t,.5,.9,.5,4+o*2,.5,-7.6,3811892);this._box(t,5,1.2,1.4,0,.7,-10.5,1710626),this._box(t,1.2,1.2,.4,-1,1.6,-10.5,3073750,{emissive:3073750,ei:1.5}),this._box(t,1.2,1.2,.4,1,1.6,-10.5,16727425,{emissive:16727425,ei:1.5}),this._addStation(t,8,-7.4,"Pedir drink — $40","🍸","drink",40),this._addStation(t,0,-9,"Dançar","🕺","dance"),this._addStation(t,-8,4,"Mesa VIP","🪑","vip",120)}else if(e==="gunshop"){this._box(t,10,1.1,1.4,0,.65,-8,2763824),this._box(t,10,.12,1.5,0,1.25,-8,5922402,{metal:.8,rough:.3});for(let n=0;n<6;n++){const s=this._box(t,.12,.5,.7,-3+n*1.2,1.55,-8,1711136,{metal:.8,rough:.3});s.rotation.z=.15}this._box(t,6,2.4,.4,8,1.4,-11.6,3807774),this._addStation(t,-2,-6.6,"Comprar Pistola — $800","🔫","buyPistol",800),this._addStation(t,1.5,-6.6,"Comprar SMG — $2.500","🔫","buySmg",2500),this._addStation(t,5,-6.6,"Munição — $150","📦","buyAmmo",150),this._addStation(t,8,-6.6,"Colete — $500","🛡️","buyArmor",500)}else if(e==="clothes"){for(let n=0;n<4;n++){this._box(t,6,2.6,.5,-9+n*6,1.4,-10,15262422);for(let s=0;s<4;s++){const o=[16735610,3073750,16764764,2781082][s];this._box(t,1,1.4,.2,-11+n*6+s*1.4,1.6,-9.7,o)}}this._box(t,5,1.1,1.2,0,.6,-2,14207152),this._addStation(t,0,0,"Comprar roupa — $250","👕","clothes",250),this._addStation(t,-6,2,"Corte de cabelo — $100","💈","haircut",100),this._addStation(t,6,2,"Tatuagem — $400","🖋️","tattoo",400)}else if(e==="bank"){this._box(t,14,1.2,1.6,0,.7,-8,14209216),this._box(t,14,.12,1.7,0,1.35,-8,16764764,{metal:.7,rough:.25});for(let n=0;n<3;n++)this._box(t,.5,2.2,.5,-10+n*10,1.1,-11.5,16764764,{metal:.7,rough:.3});this._box(t,5,3.4,.6,11,1.7,-11.5,9079440,{metal:.9,rough:.2}),this._box(t,.9,.9,.2,9.2,1.7,-11.15,16764764,{metal:.8,rough:.3}),this._addStation(t,-5,-6.4,"Depositar $500","💳","deposit",500),this._addStation(t,0,-6.4,"Sacar $500","💵","withdraw",500),this._addStation(t,11,-8.5,"Assaltar o cofre","🔓","robBank")}else if(e==="hospital"){for(let n=0;n<3;n++)this._box(t,2,.5,4,-10+n*4,.5,-6,15266036),this._box(t,2.2,.2,4.2,-10+n*4,.8,-6,13625584);this._box(t,8,1.1,1.2,8,.6,-8,14215408),this._box(t,6,2.2,.3,8,1.6,-11.6,4892927,{emissive:4892927,ei:.4}),this._addStation(t,8,-6.4,"Tratamento completo — $250","🏥","heal",250),this._addStation(t,-10,-3,"Descansar","🛏️","rest")}else if(e==="market"){for(let n=0;n<5;n++){this._box(t,1.4,2.4,9,-12+n*6,1.2,-3,14210248);for(let s=0;s<5;s++){const o=[16735610,16764764,6088842,4892927,16757575][s];this._box(t,1,.4,.8,-12+n*6,1.4+s*.35,-6+s%3*2.5,o)}}this._box(t,7,1.1,1.2,8,.6,4,13157560),this._addStation(t,8,6,"Comprar comida — $30","🍔","food",30),this._addStation(t,2,6,"Comprar bebida — $15","🥤","drink",15),this._addStation(t,-4,6,"Comprar kit médico — $120","💊","medkit",120)}else if(e==="casino"){const n=new U(new Vt(30,20),new tt({color:3806244,roughness:.9}));n.rotation.x=-Math.PI/2,n.position.y=.02,t.group.add(n);for(let s=0;s<2;s++){const o=new U(new Qt(3.2,3.4,.9,16),new tt({color:2775610,roughness:.8}));o.position.set(-8+s*12,.55,-2),t.group.add(o);const r=new U(new Qt(3.3,3.3,.1,16),new tt({color:1731130,roughness:.4}));r.position.set(-8+s*12,1.05,-2),t.group.add(r)}for(let s=0;s<6;s++)this._box(t,2,2.4,1,-14+s*5.2,1.2,-10.5,2757664,{emissive:16764764,ei:.25}),this._box(t,1.4,.8,.1,-14+s*5.2,1.7,-9.95,16764764,{emissive:16764764,ei:1.2});this._addStation(t,-8,1.6,"Mesa de Blackjack — $100","🃏","blackjack",100),this._addStation(t,4,1.6,"Caça-níqueis — $50","🎰","slots",50)}else if(e==="garage"){this._box(t,12,.5,6,0,.3,-2,2764338),this._box(t,1.5,2.4,1.5,-6,1.2,-2,9080466,{metal:.8}),this._box(t,1.5,2.4,1.5,6,1.2,-2,9080466,{metal:.8});for(let n=0;n<4;n++)this._box(t,3,1.6,.4,-8+n*5,1.2,-11.5,4869714);this._addStation(t,-6,1.5,"Pintar veículo — $300","🎨","paint",300),this._addStation(t,0,1.5,"Reparar veículo — $500","🔧","repair",500),this._addStation(t,6,1.5,"Neon underglow — $800","💡","neon",800)}else if(e==="gym"){for(let n=0;n<3;n++)this._box(t,3,.5,1.2,-9+n*6,.6,-4,3027510),this._box(t,.2,1.4,.2,-9.8+n*6,1,-4,9080466),this._box(t,.2,1.4,.2,-8.2+n*6,1,-4,9080466);for(let n=0;n<4;n++)this._box(t,1.4,.3,3,6+n%2*3,.4,-8+Math.floor(n/2)*4,1974822);this._addStation(t,-9,-1.5,"Treinar — $50","💪","gym",50),this._addStation(t,0,-1.5,"Luta — $80","🥊","fight",80)}else if(e==="dealer"){this._box(t,8,.4,6,0,.2,-2,2766402);const n=new ee,s=new U(new X(3.6,.8,7),new tt({color:16735610,roughness:.25,metalness:.7}));s.position.y=1,n.add(s);const o=new U(new X(3,.7,3.4),new tt({color:16735610,roughness:.25,metalness:.7}));o.position.set(0,1.6,-.4),n.add(o),n.position.set(0,.4,-2),n.rotation.y=Math.PI/2,t.group.add(n),this._addStation(t,0,2.4,"Comprar Comet GT — $48.000","🚗","buyCar",48e3),this._addStation(t,-7,2.4,"Comprar SUV — $24.000","🚙","buySuv",24e3),this._addStation(t,7,2.4,"Comprar Moto — $18.000","🏍️","buyBike",18e3)}else if(e==="restaurant"){for(let n=0;n<4;n++){const s=-10+n%2*7,o=-4+Math.floor(n/2)*6;this._box(t,2.4,.15,2.4,s,.8,o,14207144),this._box(t,.2,.8,.2,s,.4,o,4863012);for(const r of[-1,1])this._box(t,.7,.9,.7,s+r*1.6,.45,o,9067066)}this._box(t,10,1.1,1.4,8,.6,-8,4863012),this._addStation(t,8,-6.4,"Prato cubano — $45","🍛","food",45),this._addStation(t,-8,2,"Mesa para dois","🍽️","dine",80)}else if(e==="hotel")this._box(t,12,1.2,1.6,0,.7,-8,9071178),this._box(t,12,.12,1.7,0,1.35,-8,16764764,{metal:.7,rough:.25}),this._box(t,8,.5,6,-8,.35,2,5917242),this._box(t,7,.4,5.6,-8,.75,2,15788764),this._box(t,3,1.8,1,-8,1.6,-.6,16764764),this._addStation(t,0,-6.4,"Alugar quarto — $120","🔑","hotelRoom",120),this._addStation(t,8,2,"Bar do hotel","🍸","drink",35);else if(e==="bar"){this._box(t,12,1.2,1.6,0,.7,-9,3810844),this._box(t,12,.12,1.7,0,1.35,-9,6965810);for(let n=0;n<5;n++)this._box(t,.5,.9,.5,-4+n*2,.5,-7.6,2759700);for(let n=0;n<4;n++)this._box(t,2.2,.15,2.2,-8+n*5,.8,2,4862502),this._box(t,.2,.8,.2,-8+n*5,.4,2,2759700);this._addStation(t,-3,-6.4,"Cerveja — $25","🍺","drink",25),this._addStation(t,3,-6.4,"Petisco — $35","🍟","food",35),this._addStation(t,-8,4,"Jogar sinuca","🎱","pool")}}enter(t,e){const i=this.map[t];return i?(this.current&&this.leave(!1),this.current=i,i.group.visible=!0,e.mode="interior",e.player.enterInterior({x:0,z:6,heading:Math.PI},i.bounds),e.player.position.y=i.baseY+.1,e.player.group.position.y=i.baseY+.1,e.player.yaw=0,e.player.pitch=0,e.camera.position.set(0,i.baseY+2.6,11.5),e.ui.setInteriorTitle(i.theme.name),e.ui.speech(i.theme.name,this._enterLine(t),3),e.audio.playDoor(),t==="club"?e.audio.setStation(0):t==="bar"&&e.audio.setStation(1),!0):!1}_enterLine(t){return{apartment:"Casa, doce casa. A cidade pode esperar.",club:"A batida não para até o sol nascer.",gunshop:"Escolha com calma. Sem pressa.",clothes:"Novidades da praia chegaram hoje.",bank:"Bem-vindo ao Banco Vice. Seu dinheiro em boas mãos.",hospital:"Respire fundo, vamos cuidar de você.",market:"Tudo fresco, direto do produtor.",casino:"A sorte sorri para quem ousa.",garage:"Seu carro merece respeito.",gym:"Sem dor, sem ganho.",dealer:"Os melhores motores da Flórida.",restaurant:"Sente-se. O café está fresquinho.",hotel:"Bem-vindo ao Hotel Vice. Vista para o mar.",bar:"Gelada? Claro que sim."}[t]||"Bem-vindo."}leave(t=!0){if(!this.current)return;const e=this.game;if(this.current.group.visible=!1,this.current=null,this.nearStation=null,e.ui.setInteriorTitle(null),t){const i=e.lastDoorPOI;if(i){const n=i.door||{x:i.position.x,z:i.position.z,heading:0};e.player.exitInterior({x:n.x,z:n.z,y:.12,heading:n.heading})}else e.player.exitInterior({x:930,z:40,y:.12,heading:-Math.PI/2});e.mode="foot",e.audio.playDoor()}}update(t,e){if(!this.current)return;const i=this.current;for(const r of i.clerks)r.phase+=t*1.6,r.mesh.position.y=Math.sin(r.phase)*.015,r.mesh.rotation.y=Math.sin(r.phase*.3)*.12;for(const r of i.neon||[])r.material.opacity=.7+Math.sin(performance.now()*.003)*.3;const n=e.player.position;let s=null,o=2.6;for(const r of i.stations){const l=Math.hypot(n.x-r.x,n.z-i.baseY*0-r.z),c=r.mesh.userData.ring;c&&(c.material.opacity=.5+Math.sin(performance.now()*.003+r.x)*.25),l<o&&(o=l,s=r)}this.nearStation=s,e.ui.setInteractHint(s?`${s.icon} ${s.label}`:null,s?"E":null)}use(t){const e=this.nearStation;e&&t.interiorAction(e,this.current)}stationById(t,e){return this.map[t]?.stations.find(n=>n.action===e)}}const js={clear:{label:"CÉU LIMPO",rain:0,wind:.22,fog:.0015,temp:30,dur:[100,190]},cloudy:{label:"NUBLADO",rain:0,wind:.35,fog:.002,temp:27,dur:[80,150]},rain:{label:"CHUVA",rain:.55,wind:.5,fog:.0028,temp:24,dur:[70,140]},storm:{label:"TEMPESTADE",rain:1,wind:.85,fog:.0038,temp:22,dur:[60,110]},fog:{label:"NEVOEIRO",rain:.05,wind:.15,fog:.0055,temp:23,dur:[60,100]},hurricane:{label:"FURACÃO TROPICAL",rain:1,wind:1.4,fog:.0045,temp:21,dur:[45,70]}};class xg{constructor(t,e,i){this.scene=t,this.world=e,this.audio=i,this.type="clear",this.target=js.clear,this.rain=0,this.wind=.22,this.fog=.0015,this.temp=30,this.timer=120,this.flash=0,this.lightningTimer=Dt(8,18),this.buildRain(),this.buildLightning(),this.lastNotified=""}buildRain(){this.dropCount=1500;const t=new Re,e=new Float32Array(this.dropCount*6),i=new Float32Array(this.dropCount);for(let n=0;n<this.dropCount;n++){const s=Dt(-70,70),o=Dt(0,60),r=Dt(-70,70);e[n*6]=s,e[n*6+1]=o,e[n*6+2]=r,e[n*6+3]=s,e[n*6+4]=o-1.6,e[n*6+5]=r,i[n]=Dt(38,62)}t.setAttribute("position",new fi(e,3)),this.rainSpeeds=i,this.rainMat=new ba({color:11192541,transparent:!0,opacity:0,depthWrite:!1}),this.rainMesh=new sd(t,this.rainMat),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,this.scene.add(this.rainMesh),this.rainPositions=e}buildLightning(){this.lightningLight=new Qo(14215423,0),this.scene.add(this.lightningLight)}setType(t,e=!1){js[t]&&(this.type=t,this.target=js[t],this.timer=Dt(this.target.dur[0],this.target.dur[1]),e||(this.lastNotified=t))}update(t,e){const i=e.player.position;if(this.timer-=t,this.timer<=0){const o=["clear","clear","cloudy","rain","storm","fog"];Math.random()<.07&&o.push("hurricane");const r=ye(o);this.setType(r),e.ui.notify(`Clima: ${js[r].label.toLowerCase()}`,r==="hurricane"?"bad":r==="storm"?"warn":"")}this.rain=Yt(this.rain,this.target.rain,.4,t),this.wind=Yt(this.wind,this.target.wind,.4,t),this.fog=Yt(this.fog,this.target.fog,.4,t);const n=this.world.time,s=this.target.temp+Math.sin((n-6)/24*$t)*4-(n<6||n>20?3:0);if(this.temp=Yt(this.temp,s,.2,t),this.world.rain=this.rain,this.world.wind=this.wind,this.world.fogDensity=this.fog,this.audio.setRain(this.rain),this.audio.setWind(this.wind),Math.abs(i.x-this.world.constructor?.oceanStart),this.audio.setWaves(wt(1-Math.abs(i.x-1020)/500,.08,1)),this.rainMesh.visible=this.rain>.03,this.rainMesh.visible){this.rainMat.opacity=wt(this.rain*.55,0,.6);const o=this.rainPositions,r=this.wind*6,l=this.wind*2;for(let c=0;c<this.dropCount;c++){const h=c*6,u=this.rainSpeeds[c]*t;if(o[h+1]-=u,o[h+4]-=u,o[h]+=r*t,o[h+3]+=r*t,o[h+2]+=l*t,o[h+5]+=l*t,o[h+1]<-3){const d=i.x+Dt(-70,70),f=i.z+Dt(-70,70),g=i.y+Dt(25,55);o[h]=d,o[h+1]=g,o[h+2]=f,o[h+3]=d-r*.03,o[h+4]=g-1.8,o[h+5]=f-l*.03}if(Math.abs(o[h]-i.x)>80){const d=i.x+Dt(-70,70);o[h]=d,o[h+3]=d}if(Math.abs(o[h+2]-i.z)>80){const d=i.z+Dt(-70,70);o[h+2]=d,o[h+5]=d}}this.rainMesh.geometry.attributes.position.needsUpdate=!0}(this.type==="storm"||this.type==="hurricane")&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.lightningTimer=Dt(4,14),this.flash=1,this.lightningLight.position.set(i.x+Dt(-100,100),120,i.z+Dt(-100,100)),this.audio.playThunder(),e.ui.flashScreen())),this.flash>0?(this.flash=Math.max(0,this.flash-t*5),this.lightningLight.intensity=this.flash*6,this.world.flash=this.flash):(this.lightningLight.intensity=0,this.world.flash=0)}get label(){return this.target.label}get isStorm(){return this.type==="storm"||this.type==="hurricane"}}class _g{constructor(t){this.game=t,this.scene=t.scene,this.world=t.world,this.index=-1,this.mission=null,this.step=0,this.killed=0,this.spawned=!1,this.finished=!1,this.waitTimer=0,this.completed=[],this.started=!1,this.job=null,this.hintCd=0,this.beacon=this._makeBeacon(16764764),this.jobBeacon=this._makeBeacon(3073750),this.jobBeacon.group.visible=!1,this.defs=this._defs()}_defs(){return[{id:"first",title:"PRIMEIROS PASSOS",code:"RAFA · O BAR DO ZÉ",reward:600,intro:"Rafa mandou recado: apareça no Bar do Zé. Mas primeiro passe no Club Neon para pegar o envelope.",steps:[{type:"goto",poi:"club",radius:13,text:"Vá até o Club Neon, na Ocean Drive"},{type:"goto",poi:"bar",radius:12,text:"Encontre Rafa no Bar do Zé",line:'Rafa: "Demorou, hein? Pega esse carro e leva o pacote pro morro. Sem perguntas."'},{type:"drive",text:"Entre em qualquer veículo (E perto de um carro)"}]},{id:"delivery",title:"ENTREGA NO MORRO",code:"RAFA · ENTREGA",reward:1400,intro:"O pacote precisa chegar inteiro no Morro do Sol. Vá dirigindo e não chame atenção.",steps:[{type:"goto",pos:[520,560],radius:17,requireVehicle:!0,text:"Leve o pacote até o Morro do Sol (de carro)"},{type:"goto",pos:[560,620],radius:11,requireFoot:!0,text:"Desça do carro e entregue o pacote"}]},{id:"casino",title:"PROBLEMA NO CASSINO",code:"RAFA · CASSINO SOL",reward:3200,intro:"A turma do Cassino Sol parou de pagar a proteção. Vá até lá e resolva o assunto.",steps:[{type:"goto",poi:"casino",radius:14,text:"Vá até o Cassino Sol"},{type:"kill",poi:"casino",count:4,radius:14,text:"Elimine os capangas do cassino",spawn:{health:95,speed:3.3,range:30,accuracy:.45}},{type:"goto",poi:"bar",radius:12,text:"Volte ao Bar do Zé para receber",line:'Rafa: "Trabalho limpo. O cassino agora é nosso. Pega tua parte."'}]},{id:"final",title:"O ÚLTIMO ENCONTRO",code:"RAFA · MANSÃO DEL SOL",reward:15e3,intro:"O chefão da Mansão Del Sol quer te ver. É a última chance de acertar as contas — e a mais perigosa.",steps:[{type:"goto",poi:"mansion",radius:15,text:"Vá até a Mansão Del Sol"},{type:"kill",poi:"mansion",count:6,radius:16,text:"Acabe com a segurança da mansão",spawn:{health:120,speed:3.6,range:32,accuracy:.55}},{type:"goto",poi:"safehouse",radius:12,text:"Volte para casa e desapareça por um tempo",line:'Você: "Acabou. Vice Shores é minha agora."'}]}]}_makeBeacon(t){const e=new ee,i=new U(new Qt(2.4,2.4,26,20,1,!0),new ge({color:t,transparent:!0,opacity:.085,depthWrite:!1,side:Me,blending:ui}));i.position.y=13,e.add(i);const n=new U(new Qt(.55,.55,24,12,1,!0),new ge({color:t,transparent:!0,opacity:.22,depthWrite:!1,side:Me,blending:ui}));n.position.y=12,e.add(n);const s=new U(new Qi(2.6,3.3,40),new ge({color:t,transparent:!0,opacity:.75,depthWrite:!1,side:Me}));s.rotation.x=-Math.PI/2,s.position.y=.15,e.add(s);const o=s.clone();o.scale.setScalar(1.7),o.material=s.material.clone(),o.material.opacity=.25,e.add(o);const r=new va(t,1.4,22,2);return r.position.y=2,e.add(r),e.visible=!1,this.scene.add(e),{group:e,cyl:i,inner:n,ring:s,ring2:o,color:t}}_setBeacon(t,e,i=!0){t.group.visible=i,e&&t.group.position.set(e.x,.1,e.z)}_stepPos(t){if(!t)return null;if(t.poi){const e=this.world.poi(t.poi);if(e){const i=e.door||e.position;return t.type==="kill"?new R(i.x,.12,i.z):new R(i.x,.12,i.z)}}if(t.pos){const e=this.world.nearestNode(t.pos[0],t.pos[1]);return new R(e?e.x:t.pos[0],.12,e?e.z:t.pos[1])}return null}start(t){t>=this.defs.length||(this.index=t,this.mission=this.defs[t],this.step=0,this.killed=0,this.spawned=!1,this.finished=!1,this.waitTimer=0,this.started=!0,this.hintCd=0,this.game.enemies.clear(),this.game.ui.showMissionIntro(this.mission.title,this.mission.intro),this.game.ui.speech(this.mission.code.split("·")[0].trim(),this.mission.intro,5),this.game.audio.playAlert(),this._enterStep())}_enterStep(){const t=this.mission?.steps[this.step];if(!t)return;this.killed=0,this.spawned=!1;const e=this._stepPos(t);if(t.type==="kill"&&this._spawnWave(e,t),t.line){const[i,...n]=t.line.split(":");this.game.ui.speech(i.trim(),n.join(":").trim(),4.5)}this._setBeacon(this.beacon,e,!0)}_spawnWave(t,e){if(!t)return;const i=e.count||3,n=this.game.player.position.distanceTo(t)<28,s=e.spawn||{};for(let o=0;o<i;o++){let r=null;for(let c=0;c<40;c++){const h=Dt(0,$t),u=Dt(7,19),d=t.x+Math.cos(h)*u,f=t.z+Math.sin(h)*u;if(!this.world.isWater(d,f)&&!this.world.collidersNear(d,f,1.4).length){r={x:d,z:f};break}}r||(r={x:t.x+Dt(-8,8),z:t.z+Dt(-8,8)});const l=this.game.enemies.spawn(r.x,r.z,{health:s.health??90,speed:s.speed??3.2,range:s.range??28,accuracy:s.accuracy??.45,mission:this.mission.id,name:"Capanga"});l&&(l.mission=this.mission.id)}this.spawned=!0,n&&this.game.ui.notify("Os capangas estão armados. Cuidado.","warn")}onEnemyKilled(t){const e=this.mission?.steps[this.step];!e||e.type!=="kill"||t.mission&&t.mission!==this.mission.id||(this.killed++,this.killed>=e.count&&this._advance())}_advance(){this.step++,this.step>=this.mission.steps.length?this._complete():(this.game.audio.playSuccess(),this._enterStep())}_complete(){const t=this.mission;this.finished=!0,this.started=!1,this.completed.push(t.id),this.game.state.money+=t.reward,this.game.state.bank+=Math.floor(t.reward*.25),this.game.ui.showBanner(t.title,Se(t.reward)),this.game.ui.notify(`Missão concluída! ${Se(t.reward)} em dinheiro.`,"money"),this.game.audio.playSuccess(),this.game.saveGame(!0),this._setBeacon(this.beacon,null,!1),this.world.clearRoute(),this.waitTimer=6,this.mission=null}get active(){return this.started&&!!this.mission}objective(){const t=this.mission?.steps[this.step];if(!t)return null;let e=t.text;return t.type==="kill"&&(e=`${t.text} (${this.killed}/${t.count})`),{title:this.mission.title,text:e,step:t}}target(){return this.active?this._stepPos(this.mission.steps[this.step]):null}distance(){const t=this.target();if(!t)return 0;const e=this.game.player.position;return Math.hypot(t.x-e.x,t.z-e.z)}startDelivery(){if(this.job)return this.game.ui.notify("Você já tem um trabalho ativo.","warn"),!1;const t=this.world.pois.filter(n=>n.door&&n.id!=="mansion"&&n.type!=="island"),e=ye(t),i=e.door;return this.job={kind:"delivery",title:"ENTREGA VICE",text:`Entregue o pacote em ${e.name}`,target:new R(i.x,.12,i.z),radius:9,time:190,maxTime:190,reward:480},this.game.ui.notify("Trabalho iniciado: entrega em "+e.name+".","mission"),this.game.audio.playAlert(),this._setBeacon(this.jobBeacon,this.job.target,!0),!0}startRace(){if(this.job)return this.game.ui.notify("Você já tem um trabalho ativo.","warn"),!1;const t=[];for(let e=0;e<3;e++){const i=this.world.randomRoadPose();t.push(new R(i.x,.12,i.z))}return this.job={kind:"race",title:"CORRIDA DA PRAIA",text:"Passe pelo checkpoint 1 de 3",target:t[0],checkpoints:t,cp:0,radius:18,time:130,maxTime:130,reward:1800,needVehicle:!0},this.game.ui.notify("Corrida iniciada! Passe por 3 checkpoints antes do tempo acabar.","mission"),this.game.audio.playAlert(),this._setBeacon(this.jobBeacon,this.job.target,!0),!0}get jobActive(){return!!this.job}jobInfo(){return this.job?{title:this.job.title,text:this.job.text,time:this.job.time,dist:Math.hypot(this.job.target.x-this.game.player.position.x,this.job.target.z-this.game.player.position.z),accent:"#2ee6d6"}:null}_completeJob(t){const e=this.job;e&&(t?(this.game.state.money+=e.reward,this.game.ui.showBanner(e.title,Se(e.reward)),this.game.ui.notify(`Trabalho concluído! +${Se(e.reward)}`,"money"),this.game.audio.playSuccess()):(this.game.ui.notify("Trabalho falhou. Tente de novo pelo celular.","bad"),this.game.audio.playFail()),this.job=null,this._setBeacon(this.jobBeacon,null,!1))}update(t){this.hintCd=Math.max(0,this.hintCd-t);const e=performance.now()*.001;for(const n of[this.beacon,this.jobBeacon])n.group.visible&&(n.ring.rotation.z=e*.8,n.ring2.rotation.z=-e*.5,n.cyl.material.opacity=.06+Math.sin(e*2)*.025,n.group.position.y=.1+Math.sin(e*1.7)*.05);if(this.finished){this.waitTimer-=t,this.waitTimer<=0&&this.index<this.defs.length-1&&(this.finished=!1,this.start(this.index+1));return}if(this.active){const n=this.mission.steps[this.step],s=this._stepPos(n),o=this.game.player.position,r=s?Math.hypot(s.x-o.x,s.z-o.z):0;s&&n.type!=="drive"&&!this.job&&this.world.setRoute(o,s,this.scene),n.type==="goto"?r<(n.radius??12)&&(n.requireVehicle&&this.game.player.mode!=="vehicle"?this.hintCd<=0&&(this.game.ui.notify("Pegue um veículo para fazer a entrega.","warn"),this.hintCd=5):n.requireFoot&&this.game.player.mode!=="foot"?this.hintCd<=0&&(this.game.ui.notify("Saia do veículo para entregar o pacote.","warn"),this.hintCd=5):this._advance()):n.type==="drive"&&(this.game.player.mode==="vehicle"?this._advance():r===0&&this.hintCd<=0&&(this.game.ui.notify("Aproxime-se de um carro e pressione E.","warn"),this.hintCd=6))}const i=this.job;if(i){if(i.time-=t,i.time<=0)this._completeJob(!1);else{const n=this.game.player.position,s=Math.hypot(i.target.x-n.x,i.target.z-n.z);i.kind==="race"?s<i.radius&&this.game.player.mode==="vehicle"&&(i.cp++,this.game.audio.playClick(),i.cp>=i.checkpoints.length?this._completeJob(!0):(i.target=i.checkpoints[i.cp],i.text=`Passe pelo checkpoint ${i.cp+1} de ${i.checkpoints.length}`,this._setBeacon(this.jobBeacon,i.target,!0),this.game.ui.notify(`Checkpoint ${i.cp}/${i.checkpoints.length} • ${Math.ceil(i.time)}s restantes`,"mission"))):s<i.radius&&this._completeJob(!0)}this.job&&this.game.world.setRoute(this.game.player.position,this.job.target,this.scene)}}clear(){this.started=!1,this.mission=null,this._setBeacon(this.beacon,null,!1),this._setBeacon(this.jobBeacon,null,!1),this.world.clearRoute(),this.game.enemies.clear()}restore(t){if(!t){this.start(0);return}const e=wt(t.index??0,0,this.defs.length-1);this.completed=t.completed||[],this.start(e),this.step=wt(t.step??0,0,(this.mission?.steps.length??1)-1),this._enterStep()}journalHTML(){const t=this.defs.map((i,n)=>{const s=this.completed.includes(i.id),o=this.active&&this.index===n,r=s?"CONCLUÍDA":o?"EM ANDAMENTO":"BLOQUEADA",l=s?"done":o?"current":"locked";let c="";return o&&(c=`<div class="j-obj">▸ ${this.objective().text}</div>`),`<div class="j-row ${l}">
        <div class="j-top"><b>${String(n+1).padStart(2,"0")} · ${i.title}</b><span>${r}</span></div>
        <div class="j-desc">${i.intro}</div>${c}
      </div>`}).join(""),e=this.job?`<div class="j-row current"><div class="j-top"><b>TRABALHO · ${this.job.title}</b><span>ATIVO</span></div><div class="j-obj">▸ ${this.job.text} · ${Math.ceil(this.job.time)}s</div></div>`:"";return`<h2>DIÁRIO DE MISSÕES</h2><div class="j-sub">História de Vice Shores · ${this.completed.length}/${this.defs.length} concluídas</div>${t}${e}`}}class vg{constructor(t,e){this.scene=t,this.world=e,this.map=e?.tex?.glow||null,this.parts=[],this.pool=[],this.tracers=[],this.lights=[];for(let i=0;i<160;i++){const n=new Gn({map:this.map,transparent:!0,depthWrite:!1,blending:ui,opacity:0}),s=new ms(n);s.visible=!1,s.frustumCulled=!1,this.scene.add(s),this.pool.push(s)}for(let i=0;i<20;i++){const n=new Re;n.setAttribute("position",new fi(new Float32Array(6),3));const s=new ba({transparent:!0,opacity:0,depthWrite:!1}),o=new yr(n,s);o.frustumCulled=!1,o.visible=!1,this.scene.add(o),this.tracers.push({line:o,life:0,max:.09})}}_get(){const t=this.pool.pop();return t?(t.visible=!0,t):null}_release(t){t.sprite.visible=!1,t.sprite.material.opacity=0,this.pool.push(t.sprite)}spawn(t,e={}){const i=e.count??8;for(let n=0;n<i;n++){const s=this._get();if(!s)return;const o=e.color??16777215;s.material.color.setHex(o),s.material.blending=e.normal?Fn:ui;const r=(e.size??.3)*Dt(.65,1.35);s.scale.set(r,r,1),s.position.copy(t),e.spread&&(s.position.x+=Dt(-e.spread,e.spread),s.position.y+=Dt(-e.spread*.4,e.spread*.8),s.position.z+=Dt(-e.spread,e.spread));const l=e.speed??2,c=Dt(0,Math.PI*2),h=(e.up??.5)*l,u=new R(Math.cos(c)*Dt(.2,1)*l,h+Dt(0,.5)*l,Math.sin(c)*Dt(.2,1)*l);this.parts.push({sprite:s,vel:u,life:(e.life??.6)*Dt(.7,1.2),max:e.life??.6,gravity:e.gravity??0,baseOpacity:e.opacity??.85,shrink:e.shrink!==!1,baseSize:r})}}spawnBlood(t){this.spawn(t.clone().setY(t.y+1.15),{count:10,color:11539486,size:.24,speed:2.4,gravity:9,life:.65,normal:!0,spread:.18,opacity:.9})}spawnSparks(t,e=16764764){this.spawn(t,{count:5,color:e,size:.16,speed:5,gravity:6,life:.22,spread:.1})}spawnWaterSpray(t,e){const i=t.clone();e&&i.addScaledVector(e,-.04),this.spawn(i,{count:6,color:13627381,size:.5,speed:2.2,gravity:5,life:.7,opacity:.55,normal:!0})}spawnDust(t,e=1){this.spawn(t,{count:6*e,color:12100994,size:.7,speed:1.8,gravity:-1,life:1.1,opacity:.32,normal:!0})}spawnTracer(t,e,i=16770720){const n=this.tracers.find(o=>o.life<=0)||this.tracers[0],s=n.line.geometry.attributes.position.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=e.y,s[5]=e.z,n.line.geometry.attributes.position.needsUpdate=!0,n.line.material.color.setHex(i),n.line.material.opacity=.9,n.line.visible=!0,n.life=.09,n.max=.09}explosion(t){this.spawn(t,{count:26,color:16747050,size:1.5,speed:7,gravity:3,life:.8,opacity:.9,spread:.7}),this.spawn(t,{count:18,color:16766042,size:1,speed:5,gravity:2,life:.55,opacity:.9,spread:.5}),this.spawn(t.clone().setY(t.y+1),{count:18,color:2763306,size:2.2,speed:3,gravity:-1.2,life:1.8,opacity:.5,normal:!0,spread:1});const e=new va(16752704,8,45,2);e.position.copy(t).setY(t.y+2),this.scene.add(e),this.lights.push({light:e,life:.5,max:.5})}update(t){for(let e=this.parts.length-1;e>=0;e--){const i=this.parts[e];if(i.life-=t,i.life<=0){this._release(i),this.parts.splice(e,1);continue}i.vel.y-=i.gravity*t,i.sprite.position.addScaledVector(i.vel,t);const n=wt(i.life/i.max,0,1);if(i.sprite.material.opacity=n*i.baseOpacity,i.shrink){const s=i.baseSize*(.45+n*.8);i.sprite.scale.set(s,s,1)}}for(const e of this.tracers)e.life<=0||(e.life-=t,e.line.material.opacity=wt(e.life/e.max,0,1)*.9,e.life<=0&&(e.line.visible=!1));for(let e=this.lights.length-1;e>=0;e--){const i=this.lights[e];i.life-=t,i.light.intensity=wt(i.life/i.max,0,1)*9,i.life<=0&&(this.scene.remove(i.light),i.light.dispose?.(),this.lights.splice(e,1))}}}class Mg{constructor(t){this.game=t,this.$=e=>document.getElementById(e),this.hud=this.$("hud"),this.menu=this.$("menu"),this.loading=this.$("loading"),this.phone=this.$("phone"),this.mapOverlay=this.$("map-overlay"),this.pause=this.$("pause"),this.journal=this.$("journal"),this.blocking=!1,this._cache={},this._speechTimer=0,this._bigTimer=0,this._bannerTimer=0,this._radioTimer=0,this._interiorTitle=null,this._buildWanted(),this._buildFlashes(),this._bindTabs()}_buildWanted(){this.wantedEl=this.$("wanted"),this.wantedEl.innerHTML="",this.wantedStars=[];for(let t=0;t<5;t++){const e=document.createElement("span");e.className="star",e.textContent="★",this.wantedEl.appendChild(e),this.wantedStars.push(e)}}_buildFlashes(){this.damageFlash=document.createElement("div"),this.damageFlash.id="damage-flash",this.screenFlash=document.createElement("div"),this.screenFlash.id="screen-flash",document.getElementById("app").appendChild(this.damageFlash),document.getElementById("app").appendChild(this.screenFlash)}_bindTabs(){for(const t of document.querySelectorAll(".ptab"))t.addEventListener("click",()=>this.showPauseTab(t.dataset.tab))}showPauseTab(t){for(const e of document.querySelectorAll(".ptab"))e.classList.toggle("active",e.dataset.tab===t);for(const e of["main","settings","audio","controls"])this.$("ptab-"+e)?.classList.toggle("hidden",e!==t)}showLoading(t){this.loading?.classList.toggle("hidden",!t)}setLoading(t,e){const i=this.$("load-fill");i&&(i.style.width=Math.round(wt(t,0,1)*100)+"%"),e&&(this.$("load-text").textContent=e)}showMenu(t){this.menu?.classList.toggle("hidden",!t)}showHUD(t){this.hud?.classList.toggle("hidden",!t)}showPhone(t){this.phone?.classList.toggle("hidden",!t)}showMap(t){this.mapOverlay?.classList.toggle("hidden",!t)}showPause(t){this.pause?.classList.toggle("hidden",!t)}setJournalVisible(t){this.journal?.classList.toggle("hidden",!t)}notify(t,e=""){const i=this.$("notifications");if(!i)return;const n=document.createElement("div");for(n.className="notif "+e,n.textContent=t,i.appendChild(n);i.children.length>5;)i.removeChild(i.firstChild);setTimeout(()=>n.classList.add("out"),3400),setTimeout(()=>n.remove(),3950)}speech(t,e,i=3.4){const n=this.$("subtitle");if(!n)return;n.innerHTML=`<span class="speaker">${t}</span>${e}`,n.classList.remove("hidden");const s=Date.now()+Math.random();this._speechTimer=s,setTimeout(()=>{this._speechTimer===s&&n.classList.add("hidden")},i*1e3)}bigHint(t,e,i=3){const n=this.$("big-message");if(!n)return;n.innerHTML=`<h2>${t}</h2>${e?`<p>${e}</p>`:""}`,n.classList.remove("hidden");const s=Date.now()+Math.random();this._bigTimer=s,setTimeout(()=>{this._bigTimer===s&&n.classList.add("hidden")},i*1e3)}showBanner(t,e){const i=this.$("mission-banner");if(!i)return;i.querySelector(".mb-title").textContent=t,i.querySelector(".mb-reward").textContent=e?"+ "+e:"",i.classList.remove("hidden");const n=Date.now()+Math.random();this._bannerTimer=n,setTimeout(()=>{this._bannerTimer===n&&i.classList.add("hidden")},3600)}showMissionIntro(t,e){this.bigHint(t,e,4.2)}radioToast(t){const e=this.$("radio-toast");if(!e)return;e.textContent=t,e.classList.remove("hidden");const i=Date.now()+Math.random();this._radioTimer=i,setTimeout(()=>{this._radioTimer===i&&e.classList.add("hidden")},2600)}setInteractHint(t,e="E"){const i=this.$("interact-hint");if(!i)return;if(!t){i.classList.add("hidden");return}i.classList.remove("hidden");const n=i.querySelector("kbd");n&&(n.textContent=e||"E");const s=this.$("interact-text");s&&(s.textContent=t)}setInteriorTitle(t){this._interiorTitle=t;const e=this.$("district-badge");e&&t&&(e.textContent="INTERIOR")}flashDamage(){this.damageFlash.style.transition="none",this.damageFlash.style.opacity=".85",requestAnimationFrame(()=>{this.damageFlash.style.transition="opacity .5s ease",this.damageFlash.style.opacity="0"})}flashScreen(){this.screenFlash.style.transition="none",this.screenFlash.style.opacity=".8",requestAnimationFrame(()=>{this.screenFlash.style.transition="opacity .45s ease",this.screenFlash.style.opacity="0"})}fadeOut(t,e=450){const i=this.$("fade");if(!i){t?.();return}i.style.transition=`opacity ${e}ms ease`,i.classList.add("on"),setTimeout(()=>t?.(),e)}fadeIn(t=500){const e=this.$("fade");e&&(e.style.transition=`opacity ${t}ms ease`,e.classList.remove("on"))}updateHUD(t,e){const i=t.player,n=t.state,s=i.stats,o=Hc(t.world.time);if(this._set("clock",o),this._set("weather-label",t.weather.label),this._set("district-name",this._interiorTitle||t.world.districtAt(i.position.x,i.position.z).name),this._set("district-badge",this._interiorTitle?"INTERIOR":t.world.districtAt(i.position.x,i.position.z).name),this._set("money",Se(n.money)),this._set("bank","Banco: "+Se(n.bank)),this._set("phone-time",o),n.wanted>0){this.wantedEl.classList.remove("hidden");for(let f=0;f<this.wantedStars.length;f++){const g=f<n.wanted;this.wantedStars[f].classList.toggle("on",g),this.wantedStars[f].classList.toggle("flash",g&&f===n.wanted-1)}}else this.wantedEl.classList.add("hidden");this._bar("bar-health",s.health/s.maxHealth*100),this._bar("bar-armor",s.armor),this._bar("bar-hunger",s.hunger),this._bar("bar-energy",s.energy);const r=t.weaponDef();this._set("weapon-name",r.name);const l=n.ammo[i.weapon]??0;i.weapon==="fists"?this._set("weapon-ammo","—"):this._set("weapon-ammo",`${l} / ${n.reserve[i.weapon]??0}`);const c=this.$("weapon-panel");c&&(c.style.display=i.mode==="vehicle"?"none":"");const h=this.$("crosshair");h&&h.classList.toggle("hidden",!(i.mode==="foot"&&i.aiming&&i.weapon!=="fists"));const u=this.$("speedo");if(i.mode==="vehicle"&&i.vehicle){u?.classList.remove("hidden"),this._set("speed-num",Math.round(i.vehicle.speedKmh));const f=this.$("speed-fill");f&&(f.style.width=wt(i.vehicle.speedKmh/200*100,0,100)+"%"),this._set("fuel-pct",Math.round(i.vehicle.fuel)+"%"),this._set("veh-name",i.vehicle.def.name.toUpperCase())}else u?.classList.add("hidden");const d=this.$("mission-panel");if(d){const f=t.missions.jobInfo(),g=t.missions.objective();if(f)d.classList.remove("hidden"),this._set("mission-title","TRABALHO · "+f.title),this._set("mission-objective",f.text),this._set("mission-dist",`${Math.round(f.dist)} m · ${Math.ceil(f.time)}s restantes`),d.style.borderLeftColor="#2ee6d6";else if(g){d.classList.remove("hidden"),this._set("mission-title",g.title),this._set("mission-objective",g.text);const v=t.missions.distance();this._set("mission-dist",v>0?`~${Math.round(v)} m até o objetivo`:""),d.style.borderLeftColor=""}else d.classList.add("hidden")}}_set(t,e){if(this._cache[t]===e)return;this._cache[t]=e;const i=document.getElementById(t);i&&(i.textContent=e)}_bar(t,e){const i=wt(e,0,100);if(this._cache[t]===i)return;this._cache[t]=i;const n=document.getElementById(t);n&&(n.style.width=i+"%")}drawMinimap(t){const e=this.$("minimap");if(!e||!t.world.mapCanvas)return;const i=e.getContext("2d"),n=e.width,s=e.height,o=t.world.mapCanvas,r=t.world.mapWorldMin,l=t.world.mapScale,c=t.player.position,u=380*l;let d=(c.x-r)*l-u/2,f=(c.z-r)*l-u/2;d=wt(d,0,o.width-u),f=wt(f,0,o.height-u),i.clearRect(0,0,n,s),i.drawImage(o,d,f,u,u,0,0,n,s),i.fillStyle="rgba(4,8,16,.28)",i.fillRect(0,0,n,s);const g=(p,_)=>({x:((p-r)*l-d)/u*n,y:((_-r)*l-f)/u*s});i.fillStyle="#ff4d5e";for(const p of t.police.officers){if(p.removed)continue;const _=g(p.position.x,p.position.z);_.x<0||_.y<0||_.x>n||_.y>s||(i.beginPath(),i.arc(_.x,_.y,4,0,Math.PI*2),i.fill())}for(const p of t.world.pois){const _=g(p.position.x,p.position.z);_.x<4||_.y<4||_.x>n-4||_.y>s-4||(i.fillStyle=p.color||"#2ee6d6",i.beginPath(),i.arc(_.x,_.y,3.2,0,Math.PI*2),i.fill())}const v=t.missions.job;if(v){const p=g(v.target.x,v.target.z);i.strokeStyle="#2ee6d6",i.lineWidth=3,i.beginPath(),i.arc(p.x,p.y,9,0,Math.PI*2),i.stroke()}const m=t.missions.target();if(m){const p=g(m.x,m.z);i.strokeStyle="#ffcf5c",i.lineWidth=3,i.beginPath(),i.arc(p.x,p.y,9,0,Math.PI*2),i.stroke()}this._playerArrow(i,n/2,s/2,t.player.mode==="vehicle"&&t.player.vehicle?t.player.vehicle.heading:t.player.heading)}_playerArrow(t,e,i,n){t.save(),t.translate(e,i),t.rotate(Math.PI-n),t.fillStyle="#fff",t.strokeStyle="rgba(0,0,0,.7)",t.lineWidth=2,t.beginPath(),t.moveTo(0,-11),t.lineTo(7,8),t.lineTo(0,4),t.lineTo(-7,8),t.closePath(),t.fill(),t.stroke(),t.restore()}drawBigMap(t){const e=this.$("bigmap");if(!e||!t.world.mapCanvas)return;const i=e.getContext("2d"),n=e.width,s=e.height,o=t.world.mapCanvas,r=t.world.mapWorldMin;i.clearRect(0,0,n,s),i.drawImage(o,0,0,n,s);const l=(d,f)=>({x:(d-r)/2800*n,y:(f-r)/2800*s});for(const d of t.world.pois){const f=l(d.position.x,d.position.z);i.fillStyle=d.color||"#2ee6d6",i.beginPath(),i.arc(f.x,f.y,7,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,255,255,.8)",i.font="600 15px system-ui",i.fillText(d.name,f.x+11,f.y+5)}for(const d of t.police.officers){if(d.removed)continue;const f=l(d.position.x,d.position.z);i.fillStyle="#ff4d5e",i.beginPath(),i.arc(f.x,f.y,6,0,Math.PI*2),i.fill()}const c=t.missions.job;if(c){const d=l(c.target.x,c.target.z);i.strokeStyle="#2ee6d6",i.lineWidth=5,i.beginPath(),i.arc(d.x,d.y,18,0,Math.PI*2),i.stroke()}const h=t.missions.target();if(h){const d=l(h.x,h.z);i.strokeStyle="#ffcf5c",i.lineWidth=5,i.beginPath(),i.arc(d.x,d.y,20,0,Math.PI*2),i.stroke(),i.fillStyle="#ffcf5c",i.beginPath(),i.arc(d.x,d.y,6,0,Math.PI*2),i.fill()}const u=l(t.player.position.x,t.player.position.z);this._playerArrow(i,u.x,u.y,t.player.mode==="vehicle"&&t.player.vehicle?t.player.vehicle.heading:t.player.heading)}openPhoneApp(t,e){const i=this.$("phone-app-view"),n=this.$("phone-home");if(i){if(!t){i.classList.remove("open"),n?.classList.remove("hidden"),i.innerHTML="";return}n?.classList.add("hidden"),i.classList.add("open"),i.innerHTML=this._phoneHTML(t,e)}}_phoneHTML(t,e){const i=e.state;if(t==="map")return`<h3>🗺️ MAPA</h3>
        <p style="opacity:.7">Navegue pela cidade, veja lojas, missões e a delegacia.</p>
        <button class="mini" data-phone-action="open-map">Abrir mapa completo</button>`;if(t==="bank")return`<h3>💳 BANCO VICE</h3>
        <div class="row"><span>Dinheiro em mãos</span><b>${Se(i.money)}</b></div>
        <div class="row"><span>Conta bancária</span><b>${Se(i.bank)}</b></div>
        <div class="row"><span>Procurado</span><b>${i.wanted} estrela(s)</b></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
          <button class="mini" data-phone-action="deposit:500">Depositar $500</button>
          <button class="mini" data-phone-action="deposit:all">Depositar tudo</button>
          <button class="mini" data-phone-action="withdraw:500">Sacar $500</button>
          <button class="mini" data-phone-action="withdraw:all">Sacar tudo</button>
        </div>`;if(t==="music")return`<h3>🎵 RÁDIO</h3>
        <div class="row"><span>Rádio</span><b>${e.audio.radioOn?"LIGADO":"DESLIGADO"}</b></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">
          ${e.audio.stations.map((n,s)=>`<button class="mini" data-phone-action="radio:${s}">${n.name} — ${n.genre}</button>`).join("")}
          <button class="mini" data-phone-action="radio-toggle">${e.audio.radioOn?"Desligar rádio":"Ligar rádio"}</button>
        </div>`;if(t==="jobs"){const n=e.missions.job;return`<h3>💼 TRABALHOS</h3>
        ${n?`<div class="row"><span>Ativo</span><b>${n.title} · ${Math.ceil(n.time)}s</b></div>`:'<p style="opacity:.65">Nenhum trabalho ativo.</p>'}
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">
          <button class="mini" data-phone-action="job:delivery">Entrega Vice — $480</button>
          <button class="mini" data-phone-action="job:race">Corrida da Praia — $1.800</button>
        </div>
        <p style="opacity:.5;font-size:10px;margin-top:10px">Dirija até o marcador antes do tempo acabar.</p>`}if(t==="messages"){const n=e.missions.objective();return`<h3>💬 MENSAGENS</h3>
        <div class="msg-bubble">${e.missions.active?`Rafa: ${n?n.text:"Me chama quando terminar."}`:"Rafa: A cidade é sua. Aparece no bar quando quiser."}<small>Rafa · agora</small></div>
        <div class="msg-bubble me">Tô indo. <small>você · agora</small></div>
        <div class="row"><span>Bianca</span><b>Vista a praia hoje?</b></div>
        <div class="row"><span>Zeca</span><b>O cassino tá pagando bem…</b></div>`}return t==="contacts"?`<h3>👤 CONTATOS</h3>
        <div class="row"><span>Rafa</span><b>Chefe</b></div>
        <div class="row"><span>Bianca</span><b>Praia</b></div>
        <div class="row"><span>Zeca</span><b>Bar do Zé</b></div>
        <div class="row"><span>Tuca</span><b>Mecânico</b></div>
        <div class="row"><span>Delegacia Vice</span><b>911</b></div>
        <p style="opacity:.5;font-size:10px;margin-top:10px">Ligações e mensagens são ambiente. Missões aparecem no diário (Tab).</p>`:t==="camera"?`<h3>📷 CÂMERA</h3>
        <div class="camera-view"><canvas id="photo-preview" width="320" height="190" style="width:100%;height:100%"></canvas></div>
        <button class="mini" data-phone-action="snap">Tirar foto</button>
        <div class="gallery" style="margin-top:10px">${(e.photos||[]).map(s=>`<img src="${s}" alt="foto">`).join("")}</div>`:t==="settings"?`<h3>⚙️ AJUSTES</h3>
        <div class="row"><span>Qualidade</span><b>${e.settings.quality.toUpperCase()}</b></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
          ${["low","medium","high"].map(n=>`<button class="mini" data-phone-action="quality:${n}">${n.toUpperCase()}</button>`).join("")}
          <button class="mini" data-phone-action="open-settings">Mais ajustes</button>
          <button class="mini" data-phone-action="save">Salvar jogo</button>
        </div>`:'<h3>VICE OS</h3><p style="opacity:.6">Escolha um aplicativo.</p>'}showJournal(t){const e=this.$("journal-content");e&&(e.innerHTML=t),this.setJournalVisible(!0)}}const lo="vice-shores-save-v1",Ql="vice-shores-settings-v1",co={pistol:12,smg:30},qi=[15920610,16735610,3073750,16764764,2237998,8010378,4160074,16752202];function ls(){return{money:2500,bank:12e3,wanted:0,heat:0,ammo:{pistol:12,smg:0},reserve:{pistol:36,smg:0},owned:{pistol:!0,smg:!1}}}function ho(){return{health:100,maxHealth:100,armor:0,hunger:100,energy:100}}class yg{constructor(){this.canvas=document.getElementById("game-canvas"),this.mobile=b0(),this.settings=this._loadSettings(),this.state=ls(),this.stats=ho(),this.photos=[],this.vehicles=[],this.started=!1,this.paused=!1,this.menuMode=!0,this.elapsed=0,this.lastCrime=-999,this.lastShotCrime=-999,this.autoReloadCd=0,this.respawning=!1,this.hudTimer=0,this.mapTimer=0,this.nearVehicle=null,this.nearTrafficCar=null,this.nearPOI=null,this.menuAngle=0,this.lastTime=performance.now(),this.missionHintCd=0,this.scene=new Yh,this.scene.background=new vt(659488),this.camera=new si(68,innerWidth/innerHeight,.2,4600),this.renderer=new f0({canvas:this.canvas,antialias:!this.mobile,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.mobile?1.5:2)),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jl,this.renderer.toneMapping=Sa,this.renderer.toneMappingExposure=1.05,this.ui=new Mg(this),this.input=new w0(this.canvas),this.audio=new E0,this.effects=null,this._setupComposer(),this._bindUI(),this._bindResize(),this._emitStartup()}_emitStartup(){this.ui.setLoading(.02,"Iniciando Vice Shores…")}_loadSettings(){const t={quality:this.mobile?"low":"medium",draw:70,shadows:!this.mobile,bloom:!this.mobile,traffic:this.mobile?18:30,peds:this.mobile?20:32,cine:!1,vol:60,music:45,sfx:70,radio:!0,sensitivity:.0024};try{const e=localStorage.getItem(Ql);if(e)return{...t,...JSON.parse(e)}}catch{}return t}_saveSettings(){try{localStorage.setItem(Ql,JSON.stringify(this.settings))}catch{}}_setupComposer(){this.composer=new v0(this.renderer),this.renderPass=new M0(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new Wn(new Pt(innerWidth,innerHeight),.5,.42,.86),this.composer.addPass(this.bloomPass),this.outputPass=new S0,this.composer.addPass(this.outputPass),this.useBloom=!1}_refreshBloom(){this.useBloom=!!this.settings.bloom&&this.settings.quality!=="low",this.bloomPass.enabled=this.useBloom}async init(){this.ui.applySettings?.(),this.world=new X0(this.scene,this.settings.quality),this.camera.far=600+this.settings.draw*8,this.camera.updateProjectionMatrix(),await this.world.build((t,e)=>this.ui.setLoading(t*.86,e)),this.ui.setLoading(.88,"Dando vida à cidade…"),await new Promise(t=>requestAnimationFrame(t)),this.player=new J0(this.scene,this.world,this.stats),this.weather=new xg(this.scene,this.world,this.audio),this.traffic=new ig(this.scene,this.world,Math.min(34,this.settings.traffic)),this.pedestrians=new cg(this.scene,this.world,Math.min(70,this.settings.peds)),this.police=new fg(this.scene,this.world,this),this.enemies=new mg(this.scene,this.world,this),this.interiors=new gg(this.scene,this.world,this),this.missions=new _g(this),this.effects=new vg(this.scene,this.world),this._buildDoorMarkers(),this._spawnStarterVehicles(),this._applyQuality(!0),this._syncSettingsUI(),this._enableContinue(),this.ui.setLoading(1,"Pronto"),this.ui.showLoading(!1),this.ui.showMenu(!0),this.ui.showHUD(!1),this.menuFocus=new R(At.spawn.x,1.2,At.spawn.z),this.camera.position.set(At.spawn.x+26,12,At.spawn.z+22),this.camera.lookAt(At.spawn.x-12,3,At.spawn.z-6),this.ready=!0,requestAnimationFrame(t=>this._loop(t))}_buildDoorMarkers(){const t=new Qi(1,1.35,24);for(const e of this.world.pois){if(!e.interior)continue;const i=new ge({color:e.color?new vt(e.color):new vt(16764764),transparent:!0,opacity:.42,side:Me,depthWrite:!1}),n=new U(t,i);n.rotation.x=-Math.PI/2;const s=e.door||e.position;n.position.set(s.x,.14,s.z),this.scene.add(n)}}_spawnStarterVehicles(){for(const e of this.vehicles)e.destroy();this.vehicles.length=0;const t=At.spawn;this.spawnVehicle("sedan",t.x-14,t.z+10,-Math.PI/2,2787994),this.spawnVehicle("boat",1046,455,Math.PI*.9,15789540)}spawnVehicle(t,e,i,n=0,s=14240330,o={}){const r=new Xc(this.scene,this.world,t,s,o);return r.place(e,i,n),this.vehicles.push(r),r}removeVehicle(t){const e=this.vehicles.indexOf(t);e>=0&&this.vehicles.splice(e,1),t.destroy()}_bindUI(){const t=e=>document.getElementById(e);t("btn-play")?.addEventListener("click",()=>this.play(!1)),t("btn-continue")?.addEventListener("click",()=>this.play(!0)),t("btn-menu-settings")?.addEventListener("click",()=>this.openPause("settings",!0)),t("btn-menu-controls")?.addEventListener("click",()=>this.openPause("controls",!0)),t("btn-menu-credits")?.addEventListener("click",()=>{this.ui.bigHint("VICE SHORES","Projeto original de mundo aberto. Three.js + Vite, 100% procedural.© 2026",5)}),t("btn-pause")?.addEventListener("click",()=>this.openPause("main")),t("btn-resume")?.addEventListener("click",()=>this.closePause()),t("btn-pause-close")?.addEventListener("click",()=>this.closePause()),t("btn-save")?.addEventListener("click",()=>{this.saveGame(),this.updatePauseStats()}),t("btn-load")?.addEventListener("click",()=>{if(!this.started){this.play(!0);return}this.loadGame(),this.closePause()}),t("btn-quit")?.addEventListener("click",()=>this.quitToMenu()),t("btn-phone")?.addEventListener("click",()=>this.togglePhone()),t("btn-map")?.addEventListener("click",()=>this.toggleMap()),t("phone-close")?.addEventListener("click",()=>this.togglePhone(!1)),t("map-close")?.addEventListener("click",()=>this.toggleMap(!1)),document.getElementById("journal-close")?.addEventListener("click",()=>this.toggleJournal(!1));for(const e of document.querySelectorAll("#phone-home .app"))e.addEventListener("click",()=>this.ui.openPhoneApp(e.dataset.app,this));t("phone-app-view")?.addEventListener("click",e=>{const i=e.target.closest("[data-phone-action]");i&&this._phoneAction(i.dataset.phoneAction)});for(const e of document.querySelectorAll('.tbtn[data-act="phone"], .tbtn[data-act="map"]')){const i=e.dataset.act,n=s=>{s.preventDefault(),i==="phone"?this.togglePhone():this.toggleMap()};e.addEventListener("click",n)}t("set-quality")?.addEventListener("change",e=>{this.settings.quality=e.target.value,this._applyQuality(),this._saveSettings()}),t("set-draw")?.addEventListener("input",e=>{this.settings.draw=+e.target.value;const i=t("set-draw-val");i&&(i.textContent=e.target.value+"%"),this._applyDraw(),this._saveSettings()}),t("set-shadows")?.addEventListener("change",e=>{this.settings.shadows=e.target.checked,this._applyQuality(),this._saveSettings()}),t("set-bloom")?.addEventListener("change",e=>{this.settings.bloom=e.target.checked,this._refreshBloom(),this._saveSettings()}),t("set-traffic")?.addEventListener("input",e=>{this.settings.traffic=+e.target.value;const i=t("set-traffic-val");i&&(i.textContent=e.target.value),this.traffic?.setCount(Math.min(34,+e.target.value)),this._saveSettings()}),t("set-peds")?.addEventListener("input",e=>{this.settings.peds=+e.target.value;const i=t("set-peds-val");i&&(i.textContent=e.target.value),this.pedestrians?.setCount(+e.target.value),this._saveSettings()}),t("set-cine")?.addEventListener("change",e=>{this.settings.cine=e.target.checked,document.getElementById("cinematic-bars")?.classList.toggle("on",this.settings.cine&&this.started&&!this.ui.blocking),this._saveSettings()}),t("set-vol")?.addEventListener("input",e=>{this.settings.vol=+e.target.value;const i=t("set-vol-val");i&&(i.textContent=e.target.value),this.audio.setVolumes({master:+e.target.value/100}),this._saveSettings()}),t("set-music")?.addEventListener("input",e=>{this.settings.music=+e.target.value;const i=t("set-music-val");i&&(i.textContent=e.target.value),this.audio.setVolumes({music:+e.target.value/100}),this._saveSettings()}),t("set-sfx")?.addEventListener("input",e=>{this.settings.sfx=+e.target.value;const i=t("set-sfx-val");i&&(i.textContent=e.target.value),this.audio.setVolumes({sfx:+e.target.value/100}),this._saveSettings()}),t("set-radio")?.addEventListener("change",e=>{this.settings.radio=e.target.checked,this.audio.toggleRadio(e.target.checked),this._saveSettings()}),this.input.onKey=e=>this._hotkey(e),this.canvas.addEventListener("mousedown",()=>{this.started&&!this.paused&&!this.ui.blocking&&this.input.lockPointer()})}_syncSettingsUI(){const t=this.settings,e=i=>document.getElementById(i);if(e("set-quality")&&(e("set-quality").value=t.quality),e("set-draw")){e("set-draw").value=t.draw;const i=e("set-draw-val");i&&(i.textContent=t.draw+"%")}if(e("set-shadows")&&(e("set-shadows").checked=t.shadows),e("set-bloom")&&(e("set-bloom").checked=t.bloom),e("set-traffic")){e("set-traffic").value=t.traffic;const i=e("set-traffic-val");i&&(i.textContent=t.traffic)}if(e("set-peds")){e("set-peds").value=t.peds;const i=e("set-peds-val");i&&(i.textContent=t.peds)}if(e("set-cine")&&(e("set-cine").checked=t.cine),e("set-vol")){e("set-vol").value=t.vol;const i=e("set-vol-val");i&&(i.textContent=t.vol)}if(e("set-music")){e("set-music").value=t.music;const i=e("set-music-val");i&&(i.textContent=t.music)}if(e("set-sfx")){e("set-sfx").value=t.sfx;const i=e("set-sfx-val");i&&(i.textContent=t.sfx)}e("set-radio")&&(e("set-radio").checked=t.radio),this._refreshBloom()}_applyDraw(){this.camera&&(this.camera.far=600+this.settings.draw*8,this.camera.updateProjectionMatrix())}_applyQuality(t=!1){if(!this.world)return;const e=this.settings.quality;this.world.setQuality(e);const i=e==="low"?1:e==="high"?Math.min(devicePixelRatio||1,2):Math.min(devicePixelRatio||1,1.5);this.renderer.setPixelRatio(this.mobile&&e==="high"?Math.min(i,1.75):i),this.renderer.setSize(innerWidth,innerHeight),this.composer.setSize(innerWidth,innerHeight),this.world.sun&&(this.world.sun.castShadow=this.settings.shadows&&e!=="low"),this.renderer.shadowMap.enabled=!!this.settings.shadows,t||this.scene.traverse(n=>{if(n.material){const s=Array.isArray(n.material)?n.material:[n.material];for(const o of s)o.needsUpdate=!0}}),this._refreshBloom(),this._applyDraw()}_bindResize(){addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.settings.quality==="high"?2:this.settings.quality==="medium"?1.5:1)),this.renderer.setSize(innerWidth,innerHeight),this.composer.setSize(innerWidth,innerHeight)})}async play(t){if(this.ready){try{await this.audio.init()}catch{}this.audio.setVolumes({master:this.settings.vol/100,music:this.settings.music/100,sfx:this.settings.sfx/100}),this.audio.toggleRadio(this.settings.radio),this.audio.setStation(this.settings.radio?0:3),this.ui.showMenu(!1),this.ui.showHUD(!0),this.started=!0,this.menuMode=!1,this.paused=!1,this.ui.blocking=!1,this.ui.showPause(!1),this.ui.setJournalVisible(!1),t&&this._hasSave()?this.loadGame():t||this.newGame(),this.mobile&&document.getElementById("mobile-controls")?.classList.remove("hidden"),document.getElementById("cinematic-bars")?.classList.toggle("on",this.settings.cine),this.mobile||this.input.lockPointer(),this.ui.notify("Bem-vindo a Vice Shores. Tab abre o diário de missões.","mission")}}newGame(){this.state=ls(),Object.assign(this.stats,ho()),this.player.dead=!1,this.player.swimming=!1,this.player.setWeapon("fists"),(this.player.mode==="vehicle"||this.player.mode==="interior")&&(this.player.vehicle=null,this.player.interior=null,this.player.mode="foot",this.player.group.visible=!0),this.mode="foot",this.police.clear(),this.enemies.clear(),this.missions.clear(),this.missions.completed=[],this.world.time=15.6,this.world.dayCount=1,this.world.clearRoute(),this._teleportSpawn(),this._spawnStarterVehicles(),this.photos=[],this.lastCrime=-999,this.elapsed=0,this._snapCamera(),this.missions.start(0),this.audio.playAlert(),this.updatePauseStats()}_teleportSpawn(){const t=At.spawn;this.player.teleport(t.x,.14,t.z,t.heading),this.player.yaw=t.heading+Math.PI,this.player.pitch=-.08,this.player.heading=t.heading,this.player.velocity.set(0,0,0)}_snapCamera(){const t=this.player,e=new R(t.position.x,t.position.y+1.5,t.position.z),i=Math.cos(t.pitch),n=Math.sin(t.pitch),s=new R(-Math.sin(t.yaw)*i,n,-Math.cos(t.yaw)*i);this.camera.position.copy(e).addScaledVector(s,-5.2).add(new R(0,1.1,0)),this.camera.lookAt(e.clone().add(new R(-Math.sin(t.yaw)*3,.2,-Math.cos(t.yaw)*3)))}quitToMenu(){this.started&&this.saveGame(!0),this.started=!1,this.menuMode=!0,this.paused=!1,this.ui.blocking=!1,this.ui.showPause(!1),this.ui.showHUD(!1),this.ui.showMenu(!0),this.ui.showPhone(!1),this.ui.showMap(!1),this.ui.setJournalVisible(!1),this.audio.setEngine(!1,0,0,"car"),this.audio.setSiren(!1),this.input.unlockPointer(),this.audio.setStation(3),this._enableContinue()}openPause(t="main",e=!1){!this.started&&!e||(this._pauseFromMenu=e&&!this.started,this.paused=!0,this.ui.showPause(!0),this.ui.showPauseTab(t),this.updatePauseStats(),this.input.unlockPointer(),e&&this.ui.showMenu(!1))}closePause(){if(this.ui.showPause(!1),this._pauseFromMenu){this._pauseFromMenu=!1,this.paused=!1,this.started||this.ui.showMenu(!0);return}if(!this.started){this.ui.showMenu(!0);return}this.paused=!1,this.ui.blocking=!1,this.mobile||this.input.lockPointer()}updatePauseStats(){const t=document.getElementById("pause-stats");if(!t||!this.started)return;const e=this.missions?.objective(),i=this.missions?.jobInfo();t.innerHTML=`
      <div>Dinheiro: <b>${Se(this.state.money)}</b> · Banco: <b>${Se(this.state.bank)}</b></div>
      <div>Dia ${this.world?.dayCount??1} · ${Hc(this.world?.time??0)} · ${this.world?.districtAt(this.player.position.x,this.player.position.z).name??""}</div>
      <div>Missão: <b>${i?i.title:e?e.text:"nenhuma"}</b></div>
      <div>Veículos na garagem: <b>${this.vehicles.length}</b> · Procurado: <b>${this.state.wanted}★</b></div>`}_hotkey(t){if(!this.started)return;const e=!this.ui.phone?.classList.contains("hidden"),i=!this.ui.mapOverlay?.classList.contains("hidden"),n=!this.ui.journal?.classList.contains("hidden");if(t==="Escape"){if(e){this.togglePhone(!1);return}if(i){this.toggleMap(!1);return}if(n){this.toggleJournal(!1);return}this.paused?this.closePause():this.openPause("main");return}if(!this.paused){if(t==="KeyP"){this.togglePhone();return}if(t==="KeyM"){this.toggleMap();return}if(t==="Tab"){this.toggleJournal();return}if(!this.ui.blocking){if(t==="KeyE"){this.interact();return}if(t==="KeyF"){this.toggleVehicle();return}if(t==="KeyQ"){this.cycleRadio();return}if(t==="KeyR"){this.reloadWeapon(!0);return}if(t==="Digit1"){this.switchWeapon("fists");return}if(t==="Digit2"){this.switchWeapon("pistol");return}if(t==="Digit3"){this.switchWeapon("smg");return}if(t==="KeyH"&&this.player.mode==="vehicle"){this.audio.playHorn();return}t==="Space"&&this.player.mode==="vehicle"&&this.player.vehicle?.def.kind}}}setBlocking(t){this.ui.blocking=t,t?this.input.unlockPointer():this.started&&!this.paused&&!this.mobile&&this.input.lockPointer(),document.getElementById("cinematic-bars")?.classList.toggle("on",this.settings.cine&&!t&&this.started)}togglePhone(t){if(!this.started||this.paused)return;const e=t===void 0?this.ui.phone.classList.contains("hidden"):t;this.ui.showPhone(e),this.ui.openPhoneApp(null,this),this.setBlocking(e),this.audio.playClick()}toggleMap(t){if(!this.started||this.paused)return;const e=t===void 0?this.ui.mapOverlay.classList.contains("hidden"):t;this.ui.showMap(e),this.setBlocking(e),e&&this.ui.drawBigMap(this),this.audio.playClick()}toggleJournal(t){if(!this.started||this.paused)return;const e=t===void 0?this.ui.journal.classList.contains("hidden"):t;e?this.ui.showJournal(this.missions.journalHTML()):this.ui.setJournalVisible(!1),this.setBlocking(e),this.audio.playClick()}cycleRadio(){const t=this.audio.cycleStation();this.settings.radio=this.audio.station<3,this.audio.toggleRadio(this.settings.radio),this.ui.radioToast(`📻 ${t.name} · ${t.genre}`),this._saveSettings()}_phoneAction(t){const[e,i]=t.split(":");if(e==="open-map"){this.togglePhone(!1),this.toggleMap(!0);return}if(e==="open-settings"){this.togglePhone(!1),this.openPause("settings");return}if(e==="save"){this.saveGame(),this.ui.openPhoneApp("settings",this);return}if(e==="snap"){this.snapPhoto(),this.ui.openPhoneApp("camera",this),this._drawPhotoPreview();return}if(e==="quality"){this.settings.quality=i,this._applyQuality(),this._saveSettings(),this._syncSettingsUI(),this.ui.openPhoneApp("settings",this);return}if(e==="radio"){const n=+i,s=this.audio.setStation(n);this.settings.radio=n<3,this.audio.toggleRadio(n<3),this.ui.radioToast(`📻 ${s.name}`),this.ui.openPhoneApp("music",this),this._saveSettings();return}if(e==="radio-toggle"){this.settings.radio=!this.settings.radio,this.audio.toggleRadio(this.settings.radio),this.ui.openPhoneApp("music",this),this._saveSettings();return}if(e==="deposit"||e==="withdraw"){const n=i==="all"?1/0:+i;if(e==="deposit"){const s=Math.min(this.state.money,n);s<=0?this.ui.notify("Sem dinheiro em mãos.","warn"):(this.state.money-=s,this.state.bank+=s,this.audio.playCash(),this.ui.notify(`Depositado ${Se(s)}`,"money"))}else{const s=Math.min(this.state.bank,n);s<=0?this.ui.notify("Saldo bancário insuficiente.","warn"):(this.state.bank-=s,this.state.money+=s,this.audio.playCash(),this.ui.notify(`Sacado ${Se(s)}`,"money"))}this.ui.openPhoneApp("bank",this);return}if(e==="job"){(i==="delivery"?this.missions.startDelivery():this.missions.startRace())&&this.togglePhone(!1);return}}_drawPhotoPreview(){const t=document.getElementById("photo-preview");if(!t||!this.photos[0])return;const e=t.getContext("2d"),i=new Image;i.onload=()=>e.drawImage(i,0,0,t.width,t.height),i.src=this.photos[0]}snapPhoto(){try{this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera);const t=this.canvas.toDataURL("image/jpeg",.55);this.photos.unshift(t),this.photos=this.photos.slice(0,6),this.audio.playClick(),this.ui.notify("Foto salva na galeria.","mission")}catch{this.ui.notify("Não foi possível capturar a foto.","warn")}}weaponDef(){return On[this.player.weapon]||On.fists}switchWeapon(t){if(On[t]){if(t!=="fists"&&!this.state.owned[t]){this.ui.notify("Você não tem essa arma. Compre na Armas Vice.","warn"),this.audio.playClick();return}this.player.setWeapon(t),this.audio.playClick(),this.ui.notify("Arma: "+On[t].name,"")}}reloadWeapon(t=!1){const e=this.player.weapon;if(e==="fists")return;const i=co[e]||12,n=this.state.ammo[e]??0,s=this.state.reserve[e]??0;if(n>=i){t&&this.ui.notify("Carregador cheio.","");return}if(s<=0){t&&this.ui.notify("Sem munição reserva.","warn");return}const o=Math.min(i-n,s);this.state.ammo[e]=n+o,this.state.reserve[e]=s-o,this.audio.playClick(),this.autoReloadCd=.7}commitCrime(t=1){this.state.wanted=wt(this.state.wanted+t,0,5),this.lastCrime=this.elapsed,t>0&&this.audio.playAlert()}onGunshot(t){this.pedestrians.panic(t,34),this.elapsed-this.lastShotCrime>7&&(this.lastShotCrime=this.elapsed,this.commitCrime(1)),this.police.officers.some(i=>!i.removed&&Math.hypot(i.position.x-t.x,i.position.z-t.z)<38)&&this.commitCrime(1)}playerMelee(){const t=this.player,e=new R(t.position.x,t.position.y+1.2,t.position.z),i=new R(-Math.sin(t.yaw),0,-Math.cos(t.yaw));let n=null,s=2.6;for(const o of this.enemies.list){if(o.down||o.removed)continue;const r=o.position.distanceTo(t.position);r<s&&new R(o.position.x-e.x,0,o.position.z-e.z).normalize().dot(i)>.25&&(s=r,n={type:"enemy",e:o})}if(!n){const o=this.pedestrians.nearest(t.position,2.4);o&&(n={type:"ped",ped:o})}n?.type==="enemy"?(this.enemies.damage(n.e,On.fists.damage,this),this.effects.spawnSparks(n.e.position.clone().setY(1.2),16764764),this.audio.playPunch()):n?.type==="ped"?(this.pedestrians.hit(n.ped,i,this,!1),this.audio.playPunch(),this.commitCrime(1)):this.audio.playPunch()}playerShoot(t,e,i,n){const s=e.clone().normalize();if(n){const u=this._aimAssist(t,s,i.range);u&&s.copy(u).sub(t).normalize()}i.spread&&(s.x+=Dt(-i.spread,i.spread),s.y+=Dt(-i.spread*.5,i.spread*.5),s.z+=Dt(-i.spread,i.spread),s.normalize());let o=null;const r=this.enemies.hitScan(t,s,i.range);r&&(o={dist:r.dist,kind:"enemy",target:r.enemy});const l=this.police.hitScan(t,s,i.range);l&&(!o||l.dist<o.dist)&&(o={dist:l.dist,kind:"police",target:l.officer});const c=this.pedestrians.nearestToRay(t,s,i.range);c&&(!o||c.dist<o.dist)&&(o={dist:c.dist,kind:"ped",target:c.ped});for(const u of this.vehicles){const f=u.position.clone().setY(u.position.y+1).clone().sub(t),g=f.dot(s);if(g<0||g>(o?o.dist:i.range))continue;if(f.lengthSq()-g*g<2.1*2.1){o={dist:g,kind:"vehicle",target:u};break}}for(const u of this.police.cars){if(u.removed)continue;const d=u.position.clone().setY(u.position.y+1).sub(t),f=d.dot(s);if(f<0||f>(o?o.dist:i.range))continue;if(d.lengthSq()-f*f<2.2*2.2){o={dist:f,kind:"policeCar",target:u};break}}const h=o?t.clone().addScaledVector(s,o.dist):t.clone().addScaledVector(s,i.range);if(this.effects.spawnTracer(t,h,16770720),o)if(o.kind==="enemy")this.enemies.damage(o.target,i.damage,this),this.effects.spawnBlood(h.clone().setY(h.y-.2)),this.ui.notify("","");else if(o.kind==="police")this.police.damageOfficer(o.target,i.damage,this),this.effects.spawnBlood(h);else if(o.kind==="ped"){const u=i.damage>16||Math.random()<.5;this.pedestrians.hit(o.target,s,this,u),this.commitCrime(1)}else o.kind==="vehicle"?(o.target.applyDamage(i.damage,this),this.effects.spawnSparks(h)):o.kind==="policeCar"&&(o.target.applyDamage(i.damage,this),this.effects.spawnSparks(h),o.target.health<=0&&this.commitCrime(1));else this.world.isWater(h.x,h.z)?this.effects.spawnWaterSpray(h,s.clone().negate()):this.effects.spawnSparks(h,16777215)}_aimAssist(t,e,i){const n=Math.min(46,i);let s=null,o=.18;const r=l=>{const c=l.clone().sub(t),h=c.length();if(h>n)return;c.normalize();const u=c.dot(e),f=Math.acos(wt(u,-1,1))+h/n*.05;u>.9&&f<o&&(o=f,s=l.clone())};for(const l of this.enemies.list)l.down||l.removed||r(l.position.clone().setY(l.position.y+1.1));for(const l of this.police.officers)l.removed||l.down||r(l.position.clone().setY(1.1));for(const l of this.pedestrians.list)l.down||r(l.position.clone().setY(1.05));return s}onEnemyKilled(t){this.ui.notify("Capanga abatido.",""),this.audio.playHit(),this.missions.onEnemyKilled(t),t.mission||this.commitCrime(1),this.state.money+=40}onVehicleCrash(t,e){e>8&&(this.effects.spawnSparks(t.position.clone().setY(1),16764764),this.audio.playHit(),t===this.player.vehicle&&(this.player.camShake=Math.max(this.player.camShake,.5)))}onTrafficBump(t,e){this.audio.playHit(),this.effects.spawnSparks(e.position.clone().setY(.9),16764764),e.applyDamage(12,this)}onPoliceRam(t,e){this.audio.playHit(),this.effects.spawnSparks(e.position.clone().setY(1),16747082),e.applyDamage(30,this),this.player.camShake=Math.max(this.player.camShake,.6)}spawnTracer(t,e,i){this.effects.spawnTracer(t,e,i)}spawnWaterSpray(t,e){this.effects.spawnWaterSpray(t,e)}spawnDust(t,e){this.effects.spawnDust(t,e)}spawnBlood(t){this.effects.spawnBlood(t)}explodeVehicle(t){this.effects.explosion(t.position.clone()),this.audio.playThunder();const e=t.position.clone();if(this.player.vehicle===t&&this.player.mode==="vehicle"){const i=t.exitPosition();this.player.exitVehicle(i,t.heading),this.mode="foot",this.player.takeDamage(45,this)}for(const i of this.enemies.list)!i.removed&&!i.down&&i.position.distanceTo(e)<8&&this.enemies.damage(i,80,this);for(const i of this.police.officers)!i.removed&&!i.down&&i.position.distanceTo(e)<7&&this.police.damageOfficer(i,90,this);this.pedestrians.panic(e,30),this.removeVehicle(t),this.commitCrime(1)}onPlayerWasted(){this.respawning||(this.respawning=!0,this.audio.playFail(),this.ui.bigHint("APAGADO","A cidade não perdoa. Você acordou no hospital.",4),this.ui.fadeOut(()=>{const e=this.world.poi("hospital")?.door||{x:-315,z:315};this.police.clear(),this.enemies.clear(),this.player.vehicle&&(this.player.vehicle.occupied=!1,this.player.vehicle=null,this.player.mode="foot",this.player.group.visible=!0),this.player.dead=!1,Object.assign(this.stats,{health:this.stats.maxHealth,armor:0,hunger:Math.max(35,this.stats.hunger),energy:100}),this.player.teleport(e.x,.14,e.z,0),this.player.yaw=Math.PI,this.state.wanted=0,this.state.money=Math.max(0,Math.floor(this.state.money*.9)),this.mode="foot",this._snapCamera(),this.missions.active&&this.missions.mission.steps[this.missions.step].type==="kill"&&this.missions._enterStep(),this.ui.fadeIn(),this.ui.notify("Conta do hospital: "+Se(Math.floor(this.state.money/.9*.1)),"bad"),this.respawning=!1},1300))}onBusted(){this.respawning||(this.respawning=!0,this.audio.playFail(),this.ui.bigHint("DETIDO","A polícia te levou para a delegacia.",4),this.ui.fadeOut(()=>{const e=this.world.poi("police")?.door||{x:0,z:0};this.player.vehicle&&(this.player.vehicle.occupied=!1,this.player.vehicle=null,this.player.mode="foot",this.player.group.visible=!0),this.police.clear(),this.state.wanted=0,this.state.money=Math.max(0,this.state.money-Math.floor(this.state.money*.08)),this.stats.health=Math.max(45,this.stats.health),this.player.teleport(e.x,.14,e.z,0),this.player.yaw=Math.PI,this.mode="foot",this._snapCamera(),this.ui.fadeIn(),this.respawning=!1},1200))}toggleVehicle(){if(this.player.mode==="vehicle"&&this.player.vehicle){this.exitVehicle();return}if(this.player.mode==="foot"){if(this.nearVehicle){this.enterVehicle(this.nearVehicle);return}if(this.nearTrafficCar){this.carjack(this.nearTrafficCar);return}this.ui.notify("Nenhum veículo por perto.","warn")}}enterVehicle(t){!t||t.occupied||(t.occupied=!0,t.driver=this.player,this.player.enterVehicle(t),this.mode="vehicle",t.camYaw=0,this.audio.playDoor(),this.ui.notify(`Entrou no ${t.def.name}.`,""))}exitVehicle(){const t=this.player.vehicle;if(!t)return;let e=t.exitPosition();if(this.world.isWater(e.x,e.z)&&t.def.kind!=="boat"){const i=t.right;e=new R(t.position.x-i.x*2,.14,t.position.z-i.z*2)}t.occupied=!1,t.driver=null,this.player.exitVehicle(e,t.heading),this.mode="foot",this.audio.setEngine(!1,0,0,"car"),this.audio.setSqueal(0),this.audio.playDoor()}carjack(t){const i={sedan:"sedan",suv:"suv",van:"truck"}[t.type]||"sedan",n=this.spawnVehicle(i,t.position.x,t.position.z,t.heading,t.color.getHex());this.traffic.remove(t),this.enterVehicle(n),this.ui.notify("Carro tomado. Ninguém viu nada… provavelmente.","warn"),this.commitCrime(1)}vehicleControls(){const t=this.input,e=t.moveAxes(),n=this.player.vehicle?.def.kind==="heli";return{throttle:e.y,steer:e.x,brake:t.isDown("Space")&&!n?1:0,handbrake:t.isDown("Space")&&!n,ascend:n?(t.isDown("Space")?1:0)-(t.isDown("ControlLeft")||t.isDown("ControlRight")?1:0):0}}_computeNearby(){if(this.nearVehicle=null,this.nearTrafficCar=null,this.nearPOI=null,!this.player||this.player.mode!=="foot")return;const t=this.player.position;let e=5.2;for(const s of this.vehicles){if(s.occupied||s.removed)continue;const o=Math.hypot(s.position.x-t.x,s.position.z-t.z);o<e&&(e=o,this.nearVehicle=s)}if(!this.nearVehicle){const s=this.traffic.nearestCar(t,5.5);s&&(this.nearTrafficCar=s)}let i=null,n=7.5;for(const s of this.world.pois){const o=s.door||s.position,r=Math.hypot(o.x-t.x,o.z-t.z);r<n&&(n=r,i=s)}this.nearPOI=i}interact(){if(this.player.mode==="interior"){this.interiors.use(this);return}if(this.player.mode==="vehicle"){this.exitVehicle();return}if(this._computeNearby(),this.nearVehicle){this.enterVehicle(this.nearVehicle);return}if(this.nearTrafficCar){this.carjack(this.nearTrafficCar);return}if(this.nearPOI){this._poiAction(this.nearPOI);return}const t=this.pedestrians.nearest(this.player.position,3.4);if(t){this.pedestrians.interact(t,this);return}this.ui.notify("Nada para interagir aqui.","")}_poiAction(t){if(t.interior){this.lastDoorPOI=t,this.interiors.enter(t.interior,this),this.mode="interior",this.ui.setInteractHint(null);return}if(t.id==="pier"){this._fish();return}if(t.id==="race"){this.missions.startRace();return}if(t.id==="helipad"){const e=this.spawnVehicle("heli",t.position.x+8,t.position.z,Math.PI/2,2787994);this.enterVehicle(e),this.ui.notify("Maverick liberado. Espaço sobe, Ctrl desce.","mission");return}if(t.id==="basketball"){this.stats.energy=Math.max(0,this.stats.energy-12),this.stats.health=Math.min(this.stats.maxHealth,this.stats.health+2),this.audio.playPunch(),this.ui.notify("Você mandou uma enterrada. A energia desceu um pouco.","");return}if(t.id==="police"){this.ui.notify(this.state.wanted>0?"Melhor não entrar aí com estrelas.":"A delegacia está fechada para visitas.",this.state.wanted>0?"warn":"");return}if(t.id==="mansion"){this.ui.notify("A Mansão Del Sol está sob vigilância. Siga a história.","");return}if(t.id==="airport"){this.ui.notify("Aeroporto Vice — voos cancelados nesta versão.","");return}if(t.id==="island"){this.ui.notify("Ilha Coral: chegue de barco ou helicóptero.","");return}this.ui.notify(t.desc||t.name,"")}_fish(){this._fishing||(this._fishing=!0,this.audio.playClick(),this.ui.notify("Você lançou a linha…",""),setTimeout(()=>{this.audio.playSplash();const t=Math.random();if(t<.18)this.ui.notify("Fisgou uma bota velha.","warn");else if(t<.5){const e=40+Math.floor(Math.random()*80);this.state.money+=e,this.ui.notify(`Pescou um peixe! +${Se(e)}`,"money"),this.audio.playCash()}else{const e=120+Math.floor(Math.random()*260);this.state.money+=e,this.ui.notify(`Peixe raro! +${Se(e)}`,"money"),this.audio.playCash()}this._fishing=!1},2400))}interiorAction(t,e){const i=t.price||0,n=(o=1)=>{const r=Math.round(i*o);return this.state.money<r?(this.ui.notify("Dinheiro insuficiente.","warn"),this.audio.playFail(),!1):(this.state.money-=r,!0)},s=()=>{const o=this.lastDoorPOI?.door||this.player.position;let r=null,l=1e9;for(const c of this.vehicles){const h=Math.hypot(c.position.x-o.x,c.position.z-o.z);h<l&&(l=h,r=c)}return r};switch(t.action){case"exit":this.interiors.leave(),this.mode="foot";break;case"sleep":this._sleep(!1);break;case"wardrobe":{const o=qi[Math.floor(Math.random()*qi.length)];this.player.torso.material.color.setHex(o);const r=this.player.armR.children[0];r?.material&&r.material.color.setHex(o),this.ui.notify("Roupa trocada.",""),this.audio.playClick();break}case"tv":this.ui.notify("Você assistiu a um clássico de ação. O tempo passou.",""),this.world.time=(this.world.time+.35)%24;break;case"safe":if(this.state.money<=0)this.ui.notify("Nada para guardar.","warn");else{const o=this.state.money;this.state.bank+=o,this.state.money=0,this.audio.playCash(),this.ui.notify(`Cofre: ${Se(o)} depositados.`,"money")}break;case"drink":if(!n())break;this.stats.energy=Math.min(100,this.stats.energy+22),this.stats.hunger=Math.min(100,this.stats.hunger+6),this.audio.playCash(),this.ui.notify("Bebida gelada. Energia recuperada.","");break;case"dance":this.stats.energy=Math.max(0,this.stats.energy-8),this.world.time=(this.world.time+.18)%24,this.ui.notify("A batida tomou conta. Você dançou um pouco.","");break;case"vip":if(!n())break;this.stats.energy=100,this.world.time=(this.world.time+.25)%24,this.audio.playCash(),this.ui.notify("Mesa VIP liberada.","money");break;case"buyPistol":if(this.state.owned.pistol){this.ui.notify("Você já tem uma pistola.","");break}if(!n())break;this.state.owned.pistol=!0,this.state.ammo.pistol=co.pistol,this.state.reserve.pistol+=36,this.player.setWeapon("pistol"),this.audio.playCash(),this.ui.notify("Pistola comprada.","money");break;case"buySmg":if(this.state.owned.smg){this.ui.notify("Você já tem uma SMG.","");break}if(!n())break;this.state.owned.smg=!0,this.state.ammo.smg=co.smg,this.state.reserve.smg+=60,this.player.setWeapon("smg"),this.audio.playCash(),this.ui.notify("SMG comprada.","money");break;case"buyAmmo":if(!n())break;this.state.reserve.pistol+=36,this.state.reserve.smg+=60,this.audio.playCash(),this.ui.notify("Munição comprada.","money");break;case"buyArmor":if(!n())break;this.player.addArmor(50),this.audio.playCash(),this.ui.notify("Colete equipado.","money");break;case"clothes":if(!n())break;this._wardrobeRandom(),this.audio.playCash(),this.ui.notify("Roupa nova.","money");break;case"haircut":if(!n())break;this.audio.playCash(),this.ui.notify("Corte de cabelo feito.","money");break;case"tattoo":if(!n())break;this.stats.maxHealth=Math.min(150,this.stats.maxHealth+5),this.stats.health=this.stats.maxHealth,this.audio.playCash(),this.ui.notify("Tatuagem nova. +5 vida máxima.","money");break;case"deposit":if(!n())break;this.state.bank+=t.price,this.audio.playCash(),this.ui.notify(`Depositado ${Se(t.price)}.`,"money");break;case"withdraw":if(this.state.bank<t.price){this.ui.notify("Saldo insuficiente.","warn");break}this.state.bank-=t.price,this.state.money+=t.price,this.audio.playCash(),this.ui.notify(`Sacado ${Se(t.price)}.`,"money");break;case"robBank":{if(this.state.wanted>=1){this.ui.notify("O cofre já está travado. A polícia está por perto.","warn");break}const o=2200+Math.floor(Math.random()*3800);this.state.money+=o,this.commitCrime(3),this.audio.playCash(),this.audio.playAlert(),this.ui.notify(`Cofre arrombado! +${Se(o)}. A polícia foi acionada!`,"bad"),this.interiors.leave(),this.mode="foot";break}case"heal":if(!n())break;this.stats.health=this.stats.maxHealth,this.audio.playCash(),this.ui.notify("Tratamento completo.","money");break;case"rest":this.stats.health=Math.min(this.stats.maxHealth,this.stats.health+45),this.world.time=(this.world.time+1.2)%24,this.ui.notify("Você descansou um pouco.","");break;case"food":if(!n())break;this.stats.hunger=Math.min(100,this.stats.hunger+38),this.stats.health=Math.min(this.stats.maxHealth,this.stats.health+4),this.audio.playCash(),this.ui.notify("Comida boa. Fome recuperada.","money");break;case"medkit":if(!n())break;this.stats.health=Math.min(this.stats.maxHealth,this.stats.health+55),this.audio.playCash(),this.ui.notify("Kit médico usado.","money");break;case"blackjack":{if(!n())break;if(Math.random()<.45){const r=t.price*2;this.state.money+=r,this.ui.notify(`Blackjack! Você ganhou ${Se(r)}.`,"money"),this.audio.playCash()}else this.ui.notify("Estourou. A casa levou.","warn");break}case"slots":{if(!n())break;const o=Math.random();o<.55?this.ui.notify("Nada. Tente outra vez.","warn"):o<.85?(this.state.money+=100,this.ui.notify("Prêmio pequeno: +$100.","money"),this.audio.playCash()):o<.97?(this.state.money+=400,this.ui.notify("Prêmio médio: +$400.","money"),this.audio.playCash()):(this.state.money+=2500,this.ui.notify("JACKPOT! +$2.500","money"),this.audio.playSuccess());break}case"paint":{if(!n())break;const o=s();if(!o){this.ui.notify("Nenhum veículo seu por perto.","warn"),this.state.money+=t.price;break}const r=qi[Math.floor(Math.random()*qi.length)];o.mesh.userData.bodyMat?.color.setHex(r),o.color=r,this.audio.playCash(),this.ui.notify("Veículo pintado.","money");break}case"repair":{if(!n())break;const o=s();if(!o){this.ui.notify("Nenhum veículo seu por perto.","warn"),this.state.money+=t.price;break}o.health=o.maxHealth,o.damage=0,o.exploded=!1,this.audio.playCash(),this.ui.notify("Veículo reparado.","money");break}case"neon":{if(!n())break;const o=s();if(!o){this.ui.notify("Nenhum veículo seu por perto.","warn"),this.state.money+=t.price;break}if(!o.mesh.userData.neon){const r=new U(new Vt(o.def.width*1.5,o.def.length*.92),new ge({color:3073750,transparent:!0,opacity:.4,blending:ui,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.08,o.mesh.add(r),o.mesh.userData.neon=r}o.mesh.userData.neon.material.color.setHex([3073750,16727425,16764764][Math.floor(Math.random()*3)]),this.audio.playCash(),this.ui.notify("Neon underglow instalado.","money");break}case"gym":if(!n())break;this.stats.maxHealth=Math.min(150,this.stats.maxHealth+5),this.stats.health=this.stats.maxHealth,this.stats.energy=Math.max(0,this.stats.energy-20),this.audio.playCash(),this.ui.notify("Treino concluído. +5 vida máxima.","money");break;case"fight":{if(!n())break;Math.random()<.65?(this.state.money+=160,this.stats.energy=Math.max(0,this.stats.energy-25),this.ui.notify("Você venceu a luta! +$160","money"),this.audio.playSuccess()):(this.stats.health=Math.max(10,this.stats.health-22),this.ui.notify("Levou uma surra. Menos vida, mais humildade.","bad"),this.audio.playHit());break}case"buyCar":case"buySuv":case"buyBike":{if(!n())break;const o=this.world.poi("dealer"),r=o?.door||{x:0,z:0},l=t.action==="buyCar"?"sports":t.action==="buySuv"?"suv":"motorcycle",c=qi[Math.floor(Math.random()*qi.length)],h=this.spawnVehicle(l,r.x+(o?.facing==="e"?7:0),r.z+(o?.facing==="s"?7:0),0,c);this.audio.playCash(),this.ui.notify(`${h.def.name} entregue na porta.`,"money");break}case"hotelRoom":if(!n())break;this._sleep(!1);break;case"dine":if(!n())break;this.stats.hunger=Math.min(100,this.stats.hunger+55),this.stats.energy=Math.min(100,this.stats.energy+15),this.audio.playCash(),this.ui.notify("Prato cubano impecável.","money");break;case"pool":if(!n())break;Math.random()<.5?(this.state.money+=180,this.ui.notify("Sinuca ganha! +$180","money"),this.audio.playCash()):this.ui.notify("Bola na caçapa errada. Perdeu a aposta.","warn");break;default:this.ui.notify(t.label,"");break}this.hudTimer=0}_wardrobeRandom(){const t=qi[Math.floor(Math.random()*qi.length)];this.player.torso.material.color.setHex(t);const e=this.player.armR.children[0];e?.material&&e.material.color.setHex(t)}_sleep(t){this.world.time=7,this.world.dayCount++,this.stats.health=this.stats.maxHealth,this.stats.energy=100,this.stats.hunger=Math.max(30,this.stats.hunger-12),this.audio.playSuccess(),this.ui.fadeOut(()=>{this.ui.fadeIn(),this.ui.notify(`Dia ${this.world.dayCount}. Você acordou descansado.`,"mission")},500),this.saveGame(!0)}_hasSave(){try{return!!localStorage.getItem(lo)}catch{return!1}}_enableContinue(){const t=document.getElementById("btn-continue");t&&(t.disabled=!this._hasSave())}saveGame(t=!1){if(this.started)try{this.player.mode==="vehicle"&&this.exitVehicle(),this.player.mode==="interior"&&(this.interiors.leave(),this.mode="foot");const e={v:1,stats:{...this.stats},money:this.state.money,bank:this.state.bank,wanted:this.state.wanted,ammo:{...this.state.ammo},reserve:{...this.state.reserve},owned:{...this.state.owned},weapon:this.player.weapon,pos:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,heading:this.player.heading,yaw:this.player.yaw},worldTime:this.world.time,dayCount:this.world.dayCount,mission:{index:this.missions.index,step:this.missions.step,completed:[...this.missions.completed]},savedAt:Date.now()};localStorage.setItem(lo,JSON.stringify(e)),this._enableContinue(),t||this.ui.notify("Jogo salvo.","mission")}catch{t||this.ui.notify("Falha ao salvar.","bad")}}loadGame(){let t;try{t=JSON.parse(localStorage.getItem(lo)||"null")}catch{t=null}if(!t){this.newGame(),this.ui.notify("Nenhum save encontrado. Começando um novo jogo.","warn");return}this.player.mode==="vehicle"&&(this.player.vehicle=null,this.player.mode="foot",this.player.group.visible=!0),this.player.mode==="interior"&&(this.interiors.leave(!1),this.player.mode="foot"),this.police.clear(),this.enemies.clear(),this.missions.clear(),Object.assign(this.stats,ho(),t.stats||{}),this.state.money=t.money??2500,this.state.bank=t.bank??12e3,this.state.wanted=t.wanted??0,this.state.ammo={...ls().ammo,...t.ammo||{}},this.state.reserve={...ls().reserve,...t.reserve||{}},this.state.owned={...ls().owned,...t.owned||{}},this.player.setWeapon(t.weapon||"fists");const e=t.pos||{x:At.spawn.x,z:At.spawn.z,heading:At.spawn.heading,yaw:Math.PI/2};this.player.teleport(e.x,e.y??.14,e.z,e.heading??0),this.player.yaw=e.yaw??Math.PI/2,this.world.time=t.worldTime??17.4,this.world.dayCount=t.dayCount??1,this.world.clearRoute(),this.mode="foot",this.player.dead=!1,this.state.heat=0,this.lastCrime=-999,this._snapCamera(),this.missions.restore(t.mission),this.ui.fadeIn(300),this.ui.notify(`Save carregado · Dia ${this.world.dayCount} · ${Se(this.state.money)}`,"mission"),this.audio.playSuccess(),this.updatePauseStats()}_loop(t){const e=Math.min(.05,Math.max(0,(t-this.lastTime)/1e3));this.lastTime=t,this._frame(e),requestAnimationFrame(i=>this._loop(i))}_frame(t){if(!this.ready)return;this.started&&!this.paused&&!this.ui.blocking&&!this.menuMode?this._update(t):this.started?this.world.update(0,{camera:this.camera,playerPos:this.player.position,timeSpeed:0}):this._menuUpdate(t),this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.input.endFrame()}_menuUpdate(t){if(!this.world||!this.player)return;this.menuAngle+=t*.08;const e=46,i=At.spawn.x+Math.cos(this.menuAngle)*e,n=At.spawn.z+Math.sin(this.menuAngle)*e*.7;this.camera.position.lerp(new R(i,13+Math.sin(this.menuAngle*.7)*3,n),Math.min(1,t*.5)),this.camera.lookAt(At.spawn.x-10,4+Math.sin(this.menuAngle*.5)*2,At.spawn.z-10),this.world.update(t*.4,{camera:this.camera,playerPos:this.player.position,timeSpeed:.4}),this.traffic?.update(t*.5,this),this.pedestrians?.update(t*.5,this),this.weather?.update(t*.4,this),this.effects?.update(t)}_update(t){if(this.elapsed+=t,this.mode=this.player.mode,this.autoReloadCd=Math.max(0,this.autoReloadCd-t),this.audio.setCity(wt(1-Math.hypot(this.player.position.x-900,this.player.position.z)/1500,.1,1)),this.player.mode==="vehicle"&&this.player.vehicle){const e=this.player.vehicle;e.update(t,this.vehicleControls(),this,!0),e.updateCamera(t,this.camera,this,this.input),this.player.position.copy(e.position),this.player.update(t,this.input,this.camera,this),this._vehicleHits(e,t),e.def.kind!=="heli"&&this._checkSpeedCamera(e)}else this.player.dead||this.player.update(t,this.input,this.camera,this);this.world.update(t,{camera:this.camera,playerPos:this.player.position,timeSpeed:1}),this.traffic.update(t,this),this.pedestrians.update(t,this),this.police.update(t),this.enemies.update(t),this.weather.update(t,this),this.effects.update(t),this.player.mode==="interior"&&this.interiors.update(t,this),this.missions.update(t),this._updateCrime(t),this._updateHunger(t),this._autoReload(t);for(const e of this.vehicles)e===this.player.vehicle||e.removed||e.update(t,{throttle:0,steer:0,brake:1,handbrake:!0,ascend:0},this,!1);this._updateInteractHint(),this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.09,this.ui.updateHUD(this,t),this.updatePauseStats()),this.mapTimer-=t,this.mapTimer<=0&&(this.mapTimer=.12,this.ui.drawMinimap(this),this.ui.mapOverlay.classList.contains("hidden")||this.ui.drawBigMap(this)),this.audio.update(t,{inVehicle:this.player.mode==="vehicle",onFoot:this.player.mode==="foot"})}_vehicleHits(t,e){if(!(Math.abs(t.speed)<4)){for(const i of this.pedestrians.list)if(!(i.down||!i.active)&&Math.hypot(i.position.x-t.position.x,i.position.z-t.position.z)<1.7){const n=new R(t.velocity.x,0,t.velocity.z).normalize();this.pedestrians.hit(i,n,this,Math.abs(t.speed)>15),this.audio.playHit(),t.speed*=.72,this.commitCrime(1)}t.ramCd===void 0&&(t.ramCd=0),t.ramCd=Math.max(0,t.ramCd-e),t.ramCd<=0&&this.police.hitByCar(t.position,2.4)&&(t.ramCd=.6,this.commitCrime(2),this.audio.playHit())}}_checkSpeedCamera(t){}_updateCrime(t){this.state.wanted<=0||this.elapsed-this.lastCrime>26&&(this.state.wanted=Math.max(0,this.state.wanted-1),this.lastCrime=this.elapsed-12,this.state.wanted===0?(this.ui.notify("Você não é mais procurado.","mission"),this.police.clear()):this.ui.notify("A polícia está perdendo seu rastro.",""))}_updateHunger(t){this.player.dead||(this.player.mode!=="foot"&&(this.stats.hunger=Math.max(0,this.stats.hunger-t*.04)),this.stats.hunger<=0&&(this.stats.health=Math.max(0,this.stats.health-t*1.1),this.stats.health<=0&&!this.player.dead&&(this.player.dead=!0,this.onPlayerWasted())))}_autoReload(t){const e=this.player.weapon;if(e==="fists")return;(this.state.ammo[e]??0)<=0&&(this.state.reserve[e]??0)>0&&this.autoReloadCd<=0&&this.reloadWeapon(!1)}_updateInteractHint(){if(this.player.mode!=="interior"){if(this.player.mode==="vehicle"){this.ui.setInteractHint("Sair do veículo","F");return}if(this._computeNearby(),this.nearVehicle)this.ui.setInteractHint(`Entrar no ${this.nearVehicle.def.name}`,"E");else if(this.nearTrafficCar)this.ui.setInteractHint("Tomar o carro","E");else if(this.nearPOI){const t=this.nearPOI;let e=t.name;t.interior?e=`Entrar em ${t.name}`:t.id==="pier"?e="Pescar no píer":t.id==="race"?e="Começar a Corrida da Praia":t.id==="helipad"?e="Pegar o helicóptero":t.id==="basketball"&&(e="Jogar basquete"),this.ui.setInteractHint(e,"E")}else{const t=this.pedestrians.nearest(this.player.position,3.4);t?this.ui.setInteractHint(`Conversar com ${t.name}`,"E"):this.ui.setInteractHint(null)}}}}const nr=new yg;window.__VICE=nr;window.__viceReady=nr.init().then(()=>nr).catch(a=>{console.error("[VICE SHORES] Falha ao iniciar:",a);const t=document.getElementById("load-text");t&&(t.textContent="Erro ao construir a cidade: "+(a?.message||a));const e=document.getElementById("load-fill");throw e&&(e.style.background="#ff4d5e"),a});
