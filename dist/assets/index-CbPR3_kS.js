(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jr="180",rd=0,Cc=1,cd=2,th=1,eh=2,ii=3,Si=0,pn=1,Te=2,vi=0,ys=1,Vi=2,Rc=3,Pc=4,ld=5,Oi=100,hd=101,dd=102,ud=103,fd=104,pd=200,md=201,gd=202,xd=203,nr=204,ir=205,_d=206,vd=207,Md=208,yd=209,wd=210,Sd=211,bd=212,Ed=213,Td=214,sr=0,ar=1,or=2,Ts=3,rr=4,cr=5,lr=6,hr=7,nh=0,Ad=1,Cd=2,Mi=0,Rd=1,Pd=2,Id=3,ih=4,Ld=5,Dd=6,Ud=7,sh=300,As=301,Cs=302,Ja=303,dr=304,co=306,Qa=1e3,ki=1001,ur=1002,An=1003,Nd=1004,da=1005,qn=1006,_o=1007,Hi=1008,jn=1009,ah=1010,oh=1011,Qs=1012,Qr=1013,Wi=1014,$n=1015,ca=1016,tc=1017,ec=1018,ta=1020,rh=35902,ch=35899,lh=1021,hh=1022,On=1023,ea=1026,na=1027,nc=1028,ic=1029,dh=1030,sc=1031,ac=1033,Wa=33776,Xa=33777,qa=33778,$a=33779,fr=35840,pr=35841,mr=35842,gr=35843,xr=36196,_r=37492,vr=37496,Mr=37808,yr=37809,wr=37810,Sr=37811,br=37812,Er=37813,Tr=37814,Ar=37815,Cr=37816,Rr=37817,Pr=37818,Ir=37819,Lr=37820,Dr=37821,Ur=36492,Nr=36494,Fr=36495,zr=36283,Or=36284,Br=36285,kr=36286,Fd=3200,zd=3201,uh=0,Od=1,_i="",xn="srgb",Rs="srgb-linear",to="linear",_e="srgb",ts=7680,Ic=519,Bd=512,kd=513,Hd=514,fh=515,Gd=516,Vd=517,Wd=518,Xd=519,Hr=35044,qd=35048,Lc="300 es",Yn=2e3,eo=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vo=Math.PI/180,Gr=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function Mo(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class te{constructor(t=0,e=0){te.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const p=a[o+0],u=a[o+1],x=a[o+2],g=a[o+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=u,t[e+2]=x,t[e+3]=g;return}if(d!==g||c!==p||l!==u||h!==x){let m=1-r;const f=c*p+l*u+h*x+d*g,y=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const b=Math.sqrt(w),S=Math.atan2(b,f*y);m=Math.sin(m*S)/b,r=Math.sin(r*S)/b}const M=r*y;if(c=c*m+p*M,l=l*m+u*M,h=h*m+x*M,d=d*m+g*M,m===1-r){const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=a[o],p=a[o+1],u=a[o+2],x=a[o+3];return t[e]=r*x+h*d+c*u-l*p,t[e+1]=c*x+h*p+l*d-r*u,t[e+2]=l*x+h*u+r*p-c*d,t[e+3]=h*x-r*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(s/2),d=r(a/2),p=c(n/2),u=c(s/2),x=c(a/2);switch(o){case"XYZ":this._x=p*h*d+l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d-p*u*x;break;case"YXZ":this._x=p*h*d+l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d+p*u*x;break;case"ZXY":this._x=p*h*d-l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d-p*u*x;break;case"ZYX":this._x=p*h*d-l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d+p*u*x;break;case"YZX":this._x=p*h*d+l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d-p*u*x;break;case"XZY":this._x=p*h*d-l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d+p*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+r+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(a-l)*u,this._z=(o-s)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(a+l)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(a-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(o-s)/u,this._x=(a+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*r+s*l-a*c,this._y=s*h+o*c+a*r-n*l,this._z=a*h+o*l+n*c-s*r,this._w=o*h-n*r-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const c=1-r*r;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,c=t.w,l=2*(o*s-r*n),h=2*(r*e-a*s),d=2*(a*n-o*e);return this.x=e+c*l+o*d-r*h,this.y=n+c*h+r*l-a*d,this.z=s+c*d+a*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,c=e.z;return this.x=s*c-a*r,this.y=a*o-n*c,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new N,Dc=new Yi;class ne{constructor(t,e,n,s,a,o,r,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,c,l)}set(t,e,n,s,a,o,r,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],x=n[8],g=s[0],m=s[3],f=s[6],y=s[1],w=s[4],M=s[7],b=s[2],S=s[5],E=s[8];return a[0]=o*g+r*y+c*b,a[3]=o*m+r*w+c*S,a[6]=o*f+r*M+c*E,a[1]=l*g+h*y+d*b,a[4]=l*m+h*w+d*S,a[7]=l*f+h*M+d*E,a[2]=p*g+u*y+x*b,a[5]=p*m+u*w+x*S,a[8]=p*f+u*M+x*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*r*l-n*a*h+n*r*c+s*a*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=h*o-r*l,p=r*c-h*a,u=l*a-o*c,x=e*d+n*p+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=d*g,t[1]=(s*l-h*n)*g,t[2]=(r*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*a-r*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*o+l*r)+o+t,-s*l,s*c,-s*(-l*o+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new ne;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){const i=no("canvas");return i.style.display="block",i}const Uc={};function ia(i){i in Uc||(Uc[i]=!0,console.warn(i))}function jd(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Nc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){const i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===_e&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:t,whitePoint:n,transfer:to,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const ue=Zd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class Kd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=no("canvas")),es.width=t.width,es.height=t.height;const s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=ai(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jd=0;class oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(So(s[o].image)):a.push(So(s[o]))}else a=So(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qd=0;const bo=new N;class cn extends Us{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=ki,s=ki,a=qn,o=Hi,r=On,c=jn,l=cn.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=yi(),this.name="",this.source=new oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qa:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qa:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=sh;cn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,M=(u+1)/2,b=(f+1)/2,S=(h+p)/4,E=(d+g)/4,R=(x+m)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=S/n,a=E/n):M>b?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=S/s,a=R/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=E/a,s=R/a),this.set(n,s,a,e),this}let y=Math.sqrt((m-x)*(m-x)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(d-g)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tu extends Us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:n.depth},a=new cn(s);this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new oc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mh extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class eu extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(a,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),fa.subVectors(this.max,zs),ns.subVectors(t.a,zs),is.subVectors(t.b,zs),ss.subVectors(t.c,zs),li.subVectors(is,ns),hi.subVectors(ss,is),Ri.subVectors(ns,ss);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ri.z,Ri.y,li.z,0,-li.x,hi.z,0,-hi.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ri.y,Ri.x,0];return!Eo(e,ns,is,ss,fa)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,ns,is,ss,fa))?!1:(pa.crossVectors(li,hi),e=[pa.x,pa.y,pa.z],Eo(e,ns,is,ss,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,ua=new ji,ns=new N,is=new N,ss=new N,li=new N,hi=new N,Ri=new N,zs=new N,fa=new N,pa=new N,Pi=new N;function Eo(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Pi.fromArray(i,a);const r=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const nu=new ji,Os=new N,To=new N;class Zi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nu.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(To)),this.expandByPoint(Os.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new N,Ao=new N,ma=new N,di=new N,Co=new N,ga=new N,Ro=new N;class rc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ao.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Ao);const a=t.distanceTo(e)*.5,o=-this.direction.dot(ma),r=di.dot(this.direction),c=-di.dot(ma),l=di.lengthSq(),h=Math.abs(1-o*o);let d,p,u,x;if(h>0)if(d=o*c-r,p=o*r-c,x=a*h,d>=0)if(p>=-x)if(p<=x){const g=1/h;d*=g,p*=g,u=d*(d+o*p+2*r)+p*(o*d+p+2*c)+l}else p=a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*c)+l;else p=-a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-o*a+r)),p=d>0?-a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-a,-c),a),u=p*(p+2*c)+l):(d=Math.max(0,-(o*a+r)),p=d>0?a:Math.min(Math.max(-a,-c),a),u=-d*d+p*(p+2*c)+l);else p=o>0?-a:a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ao).addScaledVector(ma,p),u}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,c=n+o;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(a=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(a=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,a){Co.subVectors(e,t),ga.subVectors(n,t),Ro.crossVectors(Co,ga);let o=this.direction.dot(Ro),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;di.subVectors(this.origin,t);const c=r*this.direction.dot(ga.crossVectors(di,ga));if(c<0)return null;const l=r*this.direction.dot(Co.cross(di));if(l<0||c+l>o)return null;const h=-r*di.dot(Ro);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,a,o,r,c,l,h,d,p,u,x,g,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,c,l,h,d,p,u,x,g,m)}set(t,e,n,s,a,o,r,c,l,h,d,p,u,x,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),a=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const p=o*h,u=o*d,x=r*h,g=r*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+x*l,e[5]=p-g*l,e[9]=-r*c,e[2]=g-p*l,e[6]=x+u*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,u=c*d,x=l*h,g=l*d;e[0]=p+g*r,e[4]=x*r-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=u*r-x,e[6]=g+p*r,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,u=c*d,x=l*h,g=l*d;e[0]=p-g*r,e[4]=-o*d,e[8]=x+u*r,e[1]=u+x*r,e[5]=o*h,e[9]=g-p*r,e[2]=-o*l,e[6]=r,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,u=o*d,x=r*h,g=r*d;e[0]=c*h,e[4]=x*l-u,e[8]=p*l+g,e[1]=c*d,e[5]=g*l+p,e[9]=u*l-x,e[2]=-l,e[6]=r*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,u=o*l,x=r*c,g=r*l;e[0]=c*h,e[4]=g-p*d,e[8]=x*d+u,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-l*h,e[6]=u*d+x,e[10]=p-g*d}else if(t.order==="XZY"){const p=o*c,u=o*l,x=r*c,g=r*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+g,e[5]=o*h,e[9]=u*d-x,e[2]=x*d-u,e[6]=r*h,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ui.crossVectors(n,wn),ui.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ui.crossVectors(n,wn)),ui.normalize(),xa.crossVectors(wn,ui),s[0]=ui.x,s[4]=xa.x,s[8]=wn.x,s[1]=ui.y,s[5]=xa.y,s[9]=wn.y,s[2]=ui.z,s[6]=xa.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],x=n[2],g=n[6],m=n[10],f=n[14],y=n[3],w=n[7],M=n[11],b=n[15],S=s[0],E=s[4],R=s[8],_=s[12],v=s[1],C=s[5],P=s[9],U=s[13],F=s[2],H=s[6],G=s[10],K=s[14],W=s[3],q=s[7],Q=s[11],et=s[15];return a[0]=o*S+r*v+c*F+l*W,a[4]=o*E+r*C+c*H+l*q,a[8]=o*R+r*P+c*G+l*Q,a[12]=o*_+r*U+c*K+l*et,a[1]=h*S+d*v+p*F+u*W,a[5]=h*E+d*C+p*H+u*q,a[9]=h*R+d*P+p*G+u*Q,a[13]=h*_+d*U+p*K+u*et,a[2]=x*S+g*v+m*F+f*W,a[6]=x*E+g*C+m*H+f*q,a[10]=x*R+g*P+m*G+f*Q,a[14]=x*_+g*U+m*K+f*et,a[3]=y*S+w*v+M*F+b*W,a[7]=y*E+w*C+M*H+b*q,a[11]=y*R+w*P+M*G+b*Q,a[15]=y*_+w*U+M*K+b*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+a*c*d-s*l*d-a*r*p+n*l*p+s*r*u-n*c*u)+g*(+e*c*u-e*l*p+a*o*p-s*o*u+s*l*h-a*c*h)+m*(+e*l*d-e*r*u-a*o*d+n*o*u+a*r*h-n*l*h)+f*(-s*r*h-e*c*d+e*r*p+s*o*d-n*o*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],x=t[12],g=t[13],m=t[14],f=t[15],y=d*m*l-g*p*l+g*c*u-r*m*u-d*c*f+r*p*f,w=x*p*l-h*m*l-x*c*u+o*m*u+h*c*f-o*p*f,M=h*g*l-x*d*l+x*r*u-o*g*u-h*r*f+o*d*f,b=x*d*c-h*g*c-x*r*p+o*g*p+h*r*m-o*d*m,S=e*y+n*w+s*M+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=y*E,t[1]=(g*p*a-d*m*a-g*s*u+n*m*u+d*s*f-n*p*f)*E,t[2]=(r*m*a-g*c*a+g*s*l-n*m*l-r*s*f+n*c*f)*E,t[3]=(d*c*a-r*p*a-d*s*l+n*p*l+r*s*u-n*c*u)*E,t[4]=w*E,t[5]=(h*m*a-x*p*a+x*s*u-e*m*u-h*s*f+e*p*f)*E,t[6]=(x*c*a-o*m*a-x*s*l+e*m*l+o*s*f-e*c*f)*E,t[7]=(o*p*a-h*c*a+h*s*l-e*p*l-o*s*u+e*c*u)*E,t[8]=M*E,t[9]=(x*d*a-h*g*a-x*n*u+e*g*u+h*n*f-e*d*f)*E,t[10]=(o*g*a-x*r*a+x*n*l-e*g*l-o*n*f+e*r*f)*E,t[11]=(h*r*a-o*d*a-h*n*l+e*d*l+o*n*u-e*r*u)*E,t[12]=b*E,t[13]=(h*g*s-x*d*s+x*n*p-e*g*p-h*n*m+e*d*m)*E,t[14]=(x*r*s-o*g*s-x*n*c+e*g*c+o*n*m-e*r*m)*E,t[15]=(o*d*s-h*r*s+h*n*c-e*d*c-o*n*p+e*r*p)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,c=t.z,l=a*o,h=a*r;return this.set(l*o+n,l*r-s*c,l*c+s*r,0,l*r+s*c,h*r+n,h*c-s*o,0,l*c-s*r,h*c+s*o,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,c=e._w,l=a+a,h=o+o,d=r+r,p=a*l,u=a*h,x=a*d,g=o*h,m=o*d,f=r*d,y=c*l,w=c*h,M=c*d,b=n.x,S=n.y,E=n.z;return s[0]=(1-(g+f))*b,s[1]=(u+M)*b,s[2]=(x-w)*b,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(p+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(x+w)*E,s[9]=(m-y)*E,s[10]=(1-(p+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),r=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const l=1/a,h=1/o,d=1/r;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=Yn,c=!1){const l=this.elements,h=2*a/(e-t),d=2*a/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s);let x,g;if(c)x=a/(o-a),g=o*a/(o-a);else if(r===Yn)x=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===eo)x=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=Yn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s);let x,g;if(c)x=1/(o-a),g=o/(o-a);else if(r===Yn)x=-2/(o-a),g=-(o+a)/(o-a);else if(r===eo)x=-1/(o-a),g=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new N,Nn=new fe,iu=new N(0,0,0),su=new N(1,1,1),ui=new N,xa=new N,wn=new N,zc=new fe,Oc=new Yi;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let au=0;const Bc=new N,os=new Yi,ti=new fe,_a=new N,Bs=new N,ou=new N,ru=new Yi,kc=new N(1,0,0),Hc=new N(0,1,0),Gc=new N(0,0,1),Vc={type:"added"},cu={type:"removed"},rs={type:"childadded",child:null},Po={type:"childremoved",child:null};class Le extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new N,e=new Dn,n=new Yi,s=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ne}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Bs,_a,this.up):ti.lookAt(_a,Bs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ti),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vc),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cu),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vc),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(a(t.materials,this.material[c]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(a(t.animations,c))}}if(e){const r=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),x=o(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Le.DEFAULT_UP=new N(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new N,ei=new N,Io=new N,ni=new N,cs=new N,ls=new N,Wc=new N,Lo=new N,Do=new N,Uo=new N,No=new ye,Fo=new ye,zo=new ye;class Ln{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Fn.subVectors(s,e),ei.subVectors(n,e),Io.subVectors(t,e);const o=Fn.dot(Fn),r=Fn.dot(ei),c=Fn.dot(Io),l=ei.dot(ei),h=ei.dot(Io),d=o*l-r*r;if(d===0)return a.set(0,0,0),null;const p=1/d,u=(l*c-r*h)*p,x=(o*h-r*c)*p;return a.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,a,o,r,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(r,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,a,o){return No.setScalar(0),Fo.setScalar(0),zo.setScalar(0),No.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,n),zo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(No,a.x),o.addScaledVector(Fo,a.y),o.addScaledVector(zo,a.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ei.subVectors(t,e),Fn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;cs.subVectors(s,n),ls.subVectors(a,n),Lo.subVectors(t,n);const c=cs.dot(Lo),l=ls.dot(Lo);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,s);const h=cs.dot(Do),d=ls.dot(Do);if(h>=0&&d<=h)return e.copy(s);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(cs,o);Uo.subVectors(t,a);const u=cs.dot(Uo),x=ls.dot(Uo);if(x>=0&&u<=x)return e.copy(a);const g=u*l-c*x;if(g<=0&&l>=0&&x<=0)return r=l/(l-x),e.copy(n).addScaledVector(ls,r);const m=h*x-u*d;if(m<=0&&d-h>=0&&u-x>=0)return Wc.subVectors(a,s),r=(d-h)/(d-h+(u-x)),e.copy(s).addScaledVector(Wc,r);const f=1/(m+g+p);return o=g*f,r=p*f,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},va={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=$d(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Oo(o,a,t+1/3),this.g=Oo(o,a,t),this.b=Oo(o,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ue.workingToColorSpace(an.copy(this),t),Math.round(he(an.r*255,0,255))*65536+Math.round(he(an.g*255,0,255))*256+Math.round(he(an.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,a=an.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let c,l;const h=(r+o)/2;if(r===o)c=0,l=0;else{const d=o-r;switch(l=h<=.5?d/(o+r):d/(2-o-r),o){case n:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-n)/d+2;break;case a:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=xn){ue.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(va);const n=Mo(fi.h,va.h,e),s=Mo(fi.s,va.s,e),a=Mo(fi.l,va.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new pt;pt.NAMES=xh;let lu=0;class Ti extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=ys,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nr,this.blendDst=ir,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nr&&(n.blendSrc=this.blendSrc),this.blendDst!==ir&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const c=a[r];delete c.metadata,o.push(c)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ze extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new N,Ma=new te;let hu=0;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hr,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),a=ve(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hr&&(t.usage=this.usage),t}}class _h extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vh extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let du=0;const Pn=new fe,Bo=new Le,hs=new N,Sn=new ji,ks=new ji,Ye=new N;class Ne extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?vh:_h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ne().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];ks.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(Sn.min,ks.min),Sn.expandByPoint(Ye),Ye.addVectors(Sn.max,ks.max),Sn.expandByPoint(Ye)):(Sn.expandByPoint(ks.min),Sn.expandByPoint(ks.max))}Sn.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)Ye.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)Ye.fromBufferAttribute(r,l),c&&(hs.fromBufferAttribute(t,l),Ye.add(hs)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let R=0;R<n.count;R++)r[R]=new N,c[R]=new N;const l=new N,h=new N,d=new N,p=new te,u=new te,x=new te,g=new N,m=new N;function f(R,_,v){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,v),p.fromBufferAttribute(a,R),u.fromBufferAttribute(a,_),x.fromBufferAttribute(a,v),h.sub(l),d.sub(l),u.sub(p),x.sub(p);const C=1/(u.x*x.y-x.x*u.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(C),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-x.x).multiplyScalar(C),r[R].add(g),r[_].add(g),r[v].add(g),c[R].add(m),c[_].add(m),c[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,_=y.length;R<_;++R){const v=y[R],C=v.start,P=v.count;for(let U=C,F=C+P;U<F;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const w=new N,M=new N,b=new N,S=new N;function E(R){b.fromBufferAttribute(s,R),S.copy(b);const _=r[R];w.copy(_),w.sub(b.multiplyScalar(b.dot(_))).normalize(),M.crossVectors(S,_);const C=M.dot(c[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,C)}for(let R=0,_=y.length;R<_;++R){const v=y[R],C=v.start,P=v.count;for(let U=C,F=C+P;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const s=new N,a=new N,o=new N,r=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let p=0,u=t.count;p<u;p+=3){const x=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),r.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),r.add(h),c.add(h),l.add(h),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,a),d.subVectors(s,a),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,d=r.normalized,p=new l.constructor(c.length*h);let u=0,x=0;for(let g=0,m=c.length;g<m;g++){r.isInterleavedBufferAttribute?u=c[g]*r.data.stride+r.offset:u=c[g]*h;for(let f=0;f<h;f++)p[x++]=l[u++]}return new ln(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=t(c,n);e.setAttribute(r,l)}const a=this.morphAttributes;for(const r in a){const c=[],l=a[r];for(let h=0,d=l.length;h<d;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xc=new fe,Ii=new rc,ya=new Zi,qc=new N,wa=new N,Sa=new N,ba=new N,ko=new N,Ea=new N,$c=new N,Ta=new N;class I extends Le{constructor(t=new Ne,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Ea.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=r[c],d=a[c];h!==0&&(ko.fromBufferAttribute(d,t),o?Ea.addScaledVector(ko,h):Ea.addScaledVector(ko.sub(e),h))}e.add(Ea)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(a),Ii.copy(t.ray).recast(t.near),!(ya.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(ya,qc)===null||Ii.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(a).invert(),Ii.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,p=a.groups,u=a.drawRange;if(r!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],f=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(r.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,b=w;M<b;M+=3){const S=r.getX(M),E=r.getX(M+1),R=r.getX(M+2);s=Aa(this,f,t,n,l,h,d,S,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,u.start),g=Math.min(r.count,u.start+u.count);for(let m=x,f=g;m<f;m+=3){const y=r.getX(m),w=r.getX(m+1),M=r.getX(m+2);s=Aa(this,o,t,n,l,h,d,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],f=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,b=w;M<b;M+=3){const S=M,E=M+1,R=M+2;s=Aa(this,f,t,n,l,h,d,S,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=x,f=g;m<f;m+=3){const y=m,w=m+1,M=m+2;s=Aa(this,o,t,n,l,h,d,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function uu(i,t,e,n,s,a,o,r){let c;if(t.side===pn?c=n.intersectTriangle(o,a,s,!0,r):c=n.intersectTriangle(s,a,o,t.side===Si,r),c===null)return null;Ta.copy(r),Ta.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ta);return l<e.near||l>e.far?null:{distance:l,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,a,o,r,c,l){i.getVertexPosition(r,wa),i.getVertexPosition(c,Sa),i.getVertexPosition(l,ba);const h=uu(i,t,e,n,wa,Sa,ba,$c);if(h){const d=new N;Ln.getBarycoord($c,wa,Sa,ba,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,r,c,l,d,new te)),a&&(h.uv1=Ln.getInterpolatedAttribute(a,r,c,l,d,new te)),o&&(h.normal=Ln.getInterpolatedAttribute(o,r,c,l,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:r,b:c,c:l,normal:new N,materialIndex:0};Ln.getNormal(wa,Sa,ba,p.normal),h.face=p,h.barycoord=d}return h}class Y extends Ne{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const c=[],l=[],h=[],d=[];let p=0,u=0;x("z","y","x",-1,-1,n,e,t,o,a,0),x("z","y","x",1,-1,n,e,-t,o,a,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,a,4),x("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function x(g,m,f,y,w,M,b,S,E,R,_){const v=M/E,C=b/R,P=M/2,U=b/2,F=S/2,H=E+1,G=R+1;let K=0,W=0;const q=new N;for(let Q=0;Q<G;Q++){const et=Q*C-U;for(let it=0;it<H;it++){const kt=it*v-P;q[g]=kt*y,q[m]=et*w,q[f]=F,l.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[f]=S>0?1:-1,h.push(q.x,q.y,q.z),d.push(it/E),d.push(1-Q/R),K+=1}}for(let Q=0;Q<R;Q++)for(let et=0;et<E;et++){const it=p+et+H*Q,kt=p+et+H*(Q+1),gt=p+(et+1)+H*(Q+1),wt=p+(et+1)+H*Q;c.push(it,kt,wt),c.push(kt,gt,wt),W+=6}r.addGroup(u,W,_),u+=W,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Y(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function fu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const pu={clone:Ps,merge:fn};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yh extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new N,Yc=new te,jc=new te;class En extends yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,jc),e.subVectors(jc,Yc)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;a+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,us=1;class xu extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(ds,us,t,e);s.layers=this.layers,this.add(s);const a=new En(ds,us,t,e);a.layers=this.layers,this.add(a);const o=new En(ds,us,t,e);o.layers=this.layers,this.add(o);const r=new En(ds,us,t,e);r.layers=this.layers,this.add(r);const c=new En(ds,us,t,e);c.layers=this.layers,this.add(c);const l=new En(ds,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class wh extends cn{constructor(t=[],e=As,n,s,a,o,r,c,l,h){super(t,e,n,s,a,o,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _u extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y(5,5,5),a=new Zn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:vi});a.uniforms.tEquirect.value=e;const o=new I(s,a),r=e.minFilter;return e.minFilter===Hi&&(e.minFilter=qn),new xu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}class qt extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vu={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,x=.005;l.inputState.pinching&&p>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new cc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sh extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hr,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new N;class io{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),a=ve(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ya extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const Hs=new N,ps=new N,ms=new N,gs=new te,Gs=new te,bh=new fe,Ca=new N,Vs=new N,Ra=new N,Zc=new te,Go=new te,Kc=new te;class Vo extends Le{constructor(t=new Ya){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mu(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new io(n,3,0,!1)),fs.setAttribute("uv",new io(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new te(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;Pa(Ca.set(-.5,-.5,0),ms,o,ps,s,a),Pa(Vs.set(.5,-.5,0),ms,o,ps,s,a),Pa(Ra.set(.5,.5,0),ms,o,ps,s,a),Zc.set(0,0),Go.set(1,0),Kc.set(1,1);let r=t.ray.intersectTriangle(Ca,Vs,Ra,!1,Hs);if(r===null&&(Pa(Vs.set(-.5,.5,0),ms,o,ps,s,a),Go.set(0,1),r=t.ray.intersectTriangle(Ca,Ra,Vs,!1,Hs),r===null))return;const c=t.ray.origin.distanceTo(Hs);c<t.near||c>t.far||e.push({distance:c,point:Hs.clone(),uv:Ln.getInterpolation(Hs,Ca,Vs,Ra,Zc,Go,Kc,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pa(i,t,e,n,s,a){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gs.x=a*gs.x-s*gs.y,Gs.y=s*gs.x+a*gs.y):Gs.copy(gs),i.copy(t),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(bh)}class yu extends cn{constructor(t=null,e=1,n=1,s,a,o,r,c,l=An,h=An,d,p){super(null,o,r,c,l,h,s,a,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jc extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new fe,Qc=new fe,Ia=[],tl=new ji,wu=new fe,Ws=new I,Xs=new Zi;class sa extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),tl.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(tl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Xs.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,xs),Qc.multiplyMatrices(n,xs),Ws.matrixWorld=Qc,Ws.raycast(t,Ia);for(let o=0,r=Ia.length;o<r;o++){const c=Ia[o];c.instanceId=a,c.object=this,e.push(c)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yu(new Float32Array(s*this.count),s,this.count,nc,$n));const a=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const r=this.geometry.morphTargetsRelative?1:1-o,c=s*t;a[c]=r,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wo=new N,Su=new N,bu=new ne;class Fi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bu.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Zi,Eu=new te(.5,.5),La=new N;class lc{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,a=new Fi,o=new Fi){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,a=t.elements,o=a[0],r=a[1],c=a[2],l=a[3],h=a[4],d=a[5],p=a[6],u=a[7],x=a[8],g=a[9],m=a[10],f=a[11],y=a[12],w=a[13],M=a[14],b=a[15];if(s[0].setComponents(l-o,u-h,f-x,b-y).normalize(),s[1].setComponents(l+o,u+h,f+x,b+y).normalize(),s[2].setComponents(l+r,u+d,f+g,b+w).normalize(),s[3].setComponents(l-r,u-d,f-g,b-w).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,u-p,f-m,b-M).normalize();else if(s[4].setComponents(l-c,u-p,f-m,b-M).normalize(),e===Yn)s[5].setComponents(l+c,u+p,f+m,b+M).normalize();else if(e===eo)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=Eu.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Eh extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const so=new N,ao=new N,el=new fe,qs=new rc,Da=new Zi,Xo=new N,nl=new N;class Tu extends Le{constructor(t=new Ne,e=new Eh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)so.fromBufferAttribute(e,s-1),ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=so.distanceTo(ao);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=a,t.ray.intersectsSphere(Da)===!1)return;el.copy(s).invert(),qs.copy(t.ray).applyMatrix4(el);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=u,m=x-1;g<m;g+=l){const f=h.getX(g),y=h.getX(g+1),w=Ua(this,t,qs,c,f,y,g);w&&e.push(w)}if(this.isLineLoop){const g=h.getX(x-1),m=h.getX(u),f=Ua(this,t,qs,c,g,m,x-1);f&&e.push(f)}}else{const u=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=u,m=x-1;g<m;g+=l){const f=Ua(this,t,qs,c,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){const g=Ua(this,t,qs,c,x-1,u,x-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ua(i,t,e,n,s,a,o){const r=i.geometry.attributes.position;if(so.fromBufferAttribute(r,s),ao.fromBufferAttribute(r,a),e.distanceSqToSegment(so,ao,Xo,nl)>n)return;Xo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Xo);if(!(l<t.near||l>t.far))return{distance:l,point:nl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const il=new N,sl=new N;class Au extends Tu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)il.fromBufferAttribute(e,s),sl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+il.distanceTo(sl);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class aa extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new fe,Vr=new rc,Na=new Zi,Fa=new N;class oo extends Le{constructor(t=new Ne,e=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=a,t.ray.intersectsSphere(Na)===!1)return;al.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(al);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let x=p,g=u;x<g;x++){const m=l.getX(x);Fa.fromBufferAttribute(d,m),ol(Fa,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=p,g=u;x<g;x++)Fa.fromBufferAttribute(d,x),ol(Fa,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function ol(i,t,e,n,s,a,o){const r=Vr.distanceSqToPoint(i);if(r<e){const c=new N;Vr.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cu extends cn{constructor(t,e,n,s,a,o,r,c,l){super(t,e,n,s,a,o,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Th extends cn{constructor(t,e,n=Wi,s,a,o,r=An,c=An,l,h=ea,d=1){if(h!==ea&&h!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:d};super(p,s,a,o,r,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ah extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hc extends Ne{constructor(t=1,e=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const o=[],r=[],c=[],l=[],h=e/2,d=Math.PI/2*t,p=e,u=2*d+p,x=n*2+a,g=s+1,m=new N,f=new N;for(let y=0;y<=x;y++){let w=0,M=0,b=0,S=0;if(y<=n){const _=y/n,v=_*Math.PI/2;M=-h-t*Math.cos(v),b=t*Math.sin(v),S=-t*Math.cos(v),w=_*d}else if(y<=n+a){const _=(y-n)/a;M=-h+_*e,b=t,S=0,w=d+_*p}else{const _=(y-n-a)/n,v=_*Math.PI/2;M=h+t*Math.sin(v),b=t*Math.cos(v),S=t*Math.sin(v),w=d+p+_*d}const E=Math.max(0,Math.min(1,w/u));let R=0;y===0?R=.5/s:y===x&&(R=-.5/s);for(let _=0;_<=s;_++){const v=_/s,C=v*Math.PI*2,P=Math.sin(C),U=Math.cos(C);f.x=-b*U,f.y=M,f.z=b*P,r.push(f.x,f.y,f.z),m.set(-b*U,S,b*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(v+R,E)}if(y>0){const _=(y-1)*g;for(let v=0;v<s;v++){const C=_+v,P=_+v+1,U=y*g+v,F=y*g+v+1;o.push(C,P,U),o.push(P,F,U)}}}this.setIndex(o),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ki extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],c=[],l=new N,h=new te;o.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),r.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ot extends Ne{constructor(t=1,e=1,n=1,s=32,a=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],p=[],u=[];let x=0;const g=[],m=n/2;let f=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(u,2));function y(){const M=new N,b=new N;let S=0;const E=(e-t)/n;for(let R=0;R<=a;R++){const _=[],v=R/a,C=v*(e-t)+t;for(let P=0;P<=s;P++){const U=P/s,F=U*c+r,H=Math.sin(F),G=Math.cos(F);b.x=C*H,b.y=-v*n+m,b.z=C*G,d.push(b.x,b.y,b.z),M.set(H,E,G).normalize(),p.push(M.x,M.y,M.z),u.push(U,1-v),_.push(x++)}g.push(_)}for(let R=0;R<s;R++)for(let _=0;_<a;_++){const v=g[_][R],C=g[_+1][R],P=g[_+1][R+1],U=g[_][R+1];(t>0||_!==0)&&(h.push(v,C,U),S+=3),(e>0||_!==a-1)&&(h.push(C,P,U),S+=3)}l.addGroup(f,S,0),f+=S}function w(M){const b=x,S=new te,E=new N;let R=0;const _=M===!0?t:e,v=M===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*v,0),p.push(0,v,0),u.push(.5,.5),x++;const C=x;for(let P=0;P<=s;P++){const F=P/s*c+r,H=Math.cos(F),G=Math.sin(F);E.x=_*G,E.y=m*v,E.z=_*H,d.push(E.x,E.y,E.z),p.push(0,v,0),S.x=H*.5+.5,S.y=G*.5*v+.5,u.push(S.x,S.y),x++}for(let P=0;P<s;P++){const U=b+P,F=C+P;M===!0?h.push(F,F+1,U):h.push(F+1,F,U),R+=3}l.addGroup(f,R,M===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kn extends Ot{constructor(t=1,e=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gt extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),c=Math.floor(s),l=r+1,h=c+1,d=t/r,p=e/c,u=[],x=[],g=[],m=[];for(let f=0;f<h;f++){const y=f*p-o;for(let w=0;w<l;w++){const M=w*d-a;x.push(M,-y,0),g.push(0,0,1),m.push(w/r),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<r;y++){const w=y+l*f,M=y+l*(f+1),b=y+1+l*(f+1),S=y+1+l*f;u.push(w,M,S),u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.widthSegments,t.heightSegments)}}class bi extends Ne{constructor(t=.5,e=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],c=[],l=[],h=[];let d=t;const p=(e-t)/s,u=new N,x=new te;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const f=a+m/n*o;u.x=d*Math.cos(f),u.y=d*Math.sin(f),c.push(u.x,u.y,u.z),l.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,h.push(x.x,x.y)}d+=p}for(let g=0;g<s;g++){const m=g*(n+1);for(let f=0;f<n;f++){const y=f+m,w=y,M=y+n+1,b=y+n+2,S=y+1;r.push(w,M,S),r.push(M,b,S)}}this.setIndex(r),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class De extends Ne{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+r,Math.PI);let l=0;const h=[],d=new N,p=new N,u=[],x=[],g=[],m=[];for(let f=0;f<=n;f++){const y=[],w=f/n;let M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const S=b/e;d.x=-t*Math.cos(s+S*a)*Math.sin(o+w*r),d.y=t*Math.cos(o+w*r),d.z=t*Math.sin(s+S*a)*Math.sin(o+w*r),x.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(S+M,1-w),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const w=h[f][y+1],M=h[f][y],b=h[f+1][y],S=h[f+1][y+1];(f!==0||o>0)&&u.push(w,M,S),(f!==n-1||c<Math.PI)&&u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dc extends Ne{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const o=[],r=[],c=[],l=[],h=new N,d=new N,p=new N;for(let u=0;u<=n;u++)for(let x=0;x<=s;x++){const g=x/s*a,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=s;x++){const g=(s+1)*u+x-1,m=(s+1)*(u-1)+x-1,f=(s+1)*(u-1)+x,y=(s+1)*u+x;o.push(g,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class O extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ru extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class lo extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ch extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qo=new fe,rl=new N,cl=new N;class Rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rl.setFromMatrixPosition(t.matrixWorld),e.position.copy(rl),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ll=new fe,$s=new N,$o=new N;class Iu extends Rh{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),$o.copy(n.position),$o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($o),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),ll.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,n.coordinateSystem,n.reversedDepth)}}class Lu extends lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ph extends yh{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Du extends Rh{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hl extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ih extends lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Uu extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function dl(i,t,e,n){const s=Nu(n);switch(e){case lh:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case dh:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pr:case gr:return Math.max(i,16)*Math.max(t,8)/4;case fr:case mr:return Math.max(i,8)*Math.max(t,8)/2;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case br:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Er:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ar:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ur:case Nr:case Fr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zr:case Or:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Br:case kr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nu(i){switch(i){case jn:case ah:return{byteLength:1,components:1};case Qs:case oh:case ca:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Wi:case Qr:case $n:return{byteLength:4,components:1};case rh:case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lh(){let i=null,t=!1,e=null,n=null;function s(a,o){e(a,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Fu(i){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),r.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,r),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,x)=>u.start-x.start);let p=0;for(let u=1;u<d.length;u++){const x=d[p],g=d[u];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,d[p]=g)}d.length=p+1;for(let u=0,x=d.length;u<x;u++){const g=d[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(i.deleteBuffer(c.buffer),t.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:a,update:o}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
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
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Ff=`struct PhysicalMaterial {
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
}`,zf=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,Xp=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,h0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:zu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:ku,alphatest_fragment:Hu,alphatest_pars_fragment:Gu,aomap_fragment:Vu,aomap_pars_fragment:Wu,batching_pars_vertex:Xu,batching_vertex:qu,begin_vertex:$u,beginnormal_vertex:Yu,bsdfs:ju,iridescence_fragment:Zu,bumpmap_pars_fragment:Ku,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:af,color_vertex:of,common:rf,cube_uv_reflection_fragment:cf,defaultnormal_vertex:lf,displacementmap_pars_vertex:hf,displacementmap_vertex:df,emissivemap_fragment:uf,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:xf,envmap_pars_fragment:_f,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:yf,fog_pars_vertex:wf,fog_fragment:Sf,fog_pars_fragment:bf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:If,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:zf,lights_fragment_maps:Of,lights_fragment_end:Bf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Vf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:$f,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Zf,morphcolor_vertex:Kf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:lp,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:Mp,shadowmap_vertex:yp,shadowmask_pars_fragment:wp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:zp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:kp,cube_vert:Hp,cube_frag:Gp,depth_vert:Vp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:$p,equirect_frag:Yp,linedashed_vert:jp,linedashed_frag:Zp,meshbasic_vert:Kp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:r0,meshphysical_frag:c0,meshtoon_vert:l0,meshtoon_frag:h0,points_vert:d0,points_frag:u0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},xt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Vn={basic:{uniforms:fn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new pt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fn([xt.points,xt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fn([xt.common,xt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fn([xt.sprite,xt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:fn([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:fn([xt.lights,xt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Vn.physical={uniforms:fn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const za={r:0,b:0,g:0},Di=new Dn,x0=new fe;function _0(i,t,e,n,s,a,o){const r=new pt(0);let c=a===!0?0:1,l,h,d=null,p=0,u=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function g(w){let M=!1;const b=x(w);b===null?f(r,c):b&&b.isColor&&(f(b,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){const b=x(M);b&&(b.isCubeTexture||b.mapping===co)?(h===void 0&&(h=new I(new Y(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ps(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(M.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(Di)),h.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,(d!==b||p!==b.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new I(new Gt(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ps(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,M){w.getRGB(za,Mh(i)),n.buffers.color.setClear(za.r,za.g,za.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,M=1){r.set(w),c=M,f(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(r,c)},render:g,addToRenderList:m,dispose:y}}function v0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let a=s,o=!1;function r(v,C,P,U,F){let H=!1;const G=d(U,P,C);a!==G&&(a=G,l(a.object)),H=u(v,U,P,F),H&&x(v,U,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(v,C,P,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,C,P){const U=P.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let H=F[C.id];H===void 0&&(H={},F[C.id]=H);let G=H[U];return G===void 0&&(G=p(c()),H[U]=G),G}function p(v){const C=[],P=[],U=[];for(let F=0;F<e;F++)C[F]=0,P[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:v,attributes:{},index:null}}function u(v,C,P,U){const F=a.attributes,H=C.attributes;let G=0;const K=P.getAttributes();for(const W in K)if(K[W].location>=0){const Q=F[W];let et=H[W];if(et===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(et=v.instanceColor)),Q===void 0||Q.attribute!==et||et&&Q.data!==et.data)return!0;G++}return a.attributesNum!==G||a.index!==U}function x(v,C,P,U){const F={},H=C.attributes;let G=0;const K=P.getAttributes();for(const W in K)if(K[W].location>=0){let Q=H[W];Q===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor));const et={};et.attribute=Q,Q&&Q.data&&(et.data=Q.data),F[W]=et,G++}a.attributes=F,a.attributesNum=G,a.index=U}function g(){const v=a.newAttributes;for(let C=0,P=v.length;C<P;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const P=a.newAttributes,U=a.enabledAttributes,F=a.attributeDivisors;P[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),F[v]!==C&&(i.vertexAttribDivisor(v,C),F[v]=C)}function y(){const v=a.newAttributes,C=a.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==v[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function w(v,C,P,U,F,H,G){G===!0?i.vertexAttribIPointer(v,C,P,F,H):i.vertexAttribPointer(v,C,P,U,F,H)}function M(v,C,P,U){g();const F=U.attributes,H=P.getAttributes(),G=C.defaultAttributeValues;for(const K in H){const W=H[K];if(W.location>=0){let q=F[K];if(q===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),q!==void 0){const Q=q.normalized,et=q.itemSize,it=t.get(q);if(it===void 0)continue;const kt=it.buffer,gt=it.type,wt=it.bytesPerElement,Z=gt===i.INT||gt===i.UNSIGNED_INT||q.gpuType===Qr;if(q.isInterleavedBufferAttribute){const nt=q.data,ut=nt.stride,Ct=q.offset;if(nt.isInstancedInterleavedBuffer){for(let St=0;St<W.locationSize;St++)f(W.location+St,nt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<W.locationSize;St++)m(W.location+St);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let St=0;St<W.locationSize;St++)w(W.location+St,et/W.locationSize,gt,Q,ut*wt,(Ct+et/W.locationSize*St)*wt,Z)}else{if(q.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)f(W.location+nt,q.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let nt=0;nt<W.locationSize;nt++)w(W.location+nt,et/W.locationSize,gt,Q,et*wt,et/W.locationSize*nt*wt,Z)}}else if(G!==void 0){const Q=G[K];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(W.location,Q);break;case 3:i.vertexAttrib3fv(W.location,Q);break;case 4:i.vertexAttrib4fv(W.location,Q);break;default:i.vertexAttrib1fv(W.location,Q)}}}}y()}function b(){R();for(const v in n){const C=n[v];for(const P in C){const U=C[P];for(const F in U)h(U[F].object),delete U[F];delete C[P]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const P in C){const U=C[P];for(const F in U)h(U[F].object),delete U[F];delete C[P]}delete n[v.id]}function E(v){for(const C in n){const P=n[C];if(P[v.id]===void 0)continue;const U=P[v.id];for(const F in U)h(U[F].object),delete U[F];delete P[v.id]}}function R(){_(),o=!0,a!==s&&(a=s,l(a.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:R,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function M0(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function r(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let x=0;x<d;x++)u+=h[x];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function y0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==On&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const R=E===ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$n&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:b,maxSamples:S}}function w0(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new Fi,r=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){const x=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||a&&!m)a?h(null):l();else{const y=a?0:n,w=y*4;let M=f.clippingState||null;c.value=M,M=h(x,p,w,u);for(let b=0;b!==w;++b)M[b]=e[b];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,x){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const f=u+g*4,y=p.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,M=u;w!==g;++w,M+=4)o.copy(d[w]).applyMatrix4(y,r),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function S0(i){let t=new WeakMap;function e(o,r){return r===Ja?o.mapping=As:r===dr&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ja||r===dr)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _u(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const vs=4,ul=[.125,.215,.35,.446,.526,.582],Bi=20,Yo=new Ph,fl=new pt;let jo=null,Zo=0,Ko=0,Jo=!1;const zi=(1+Math.sqrt(5))/2,_s=1/zi,pl=[new N(-zi,_s,0),new N(zi,_s,0),new N(-_s,0,zi),new N(_s,0,zi),new N(0,zi,-_s),new N(0,zi,_s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],b0=new N;class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,a={}){const{size:o=256,position:r=b0}=a;jo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Zo,Ko),this._renderer.xr.enabled=Jo,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:ca,format:On,colorSpace:Rs,depthBuffer:!1},s=gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(a)),this._blurMaterial=T0(a,t,e)}return s}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s,a){const c=new En(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(fl),d.toneMapping=Mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new Ze({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new I(new Y,g);let f=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,f=!0):(g.color.copy(fl),f=!0);for(let w=0;w<6;w++){const M=w%3;M===0?(c.up.set(0,l[w],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[w],a.y,a.z)):M===1?(c.up.set(0,0,l[w]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[w],a.z)):(c.up.set(0,l[w],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[w]));const b=this._cubeSize;Oa(s,M*b,w>2?b:0,b,b),d.setRenderTarget(s),f&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=p,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=pl[(s-a-1)%pl.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",a),this._halfBlur(o,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new I(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[n]-1,x=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*Bi-1),g=a/x,m=isFinite(a)?1+Math.floor(h*g):Bi;m>Bi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const f=[];let y=0;for(let E=0;E<Bi;++E){const R=E/g,_=Math.exp(-R*R/2);f.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;const M=this._sizeLods[s],b=3*M*(s>w-vs?s-w+vs:0),S=4*(this._cubeSize-M);Oa(e,b,S,3*M,2*M),c.setRenderTarget(e),c.render(d,Yo)}}function E0(i){const t=[],e=[],n=[];let s=i;const a=i-vs+1+ul.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let c=1/r;o>i-vs?c=ul[o-i+vs-1]:o===0&&(c=0),n.push(c);const l=1/(r-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,x=6,g=3,m=2,f=1,y=new Float32Array(g*x*u),w=new Float32Array(m*x*u),M=new Float32Array(f*x*u);for(let S=0;S<u;S++){const E=S%3*2/3-1,R=S>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(_,g*x*S),w.set(p,m*x*S);const v=[S,S,S,S,S,S];M.set(v,f*x*S)}const b=new Ne;b.setAttribute("position",new ln(y,g)),b.setAttribute("uv",new ln(w,m)),b.setAttribute("faceIndex",new ln(M,f)),t.push(b),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gl(i,t,e){const n=new Xi(i,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T0(i,t,e){const n=new Float32Array(Bi),s=new N(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function xl(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function _l(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function A0(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===Ja||c===dr,h=c===As||c===Cs;if(l||h){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new ml(i)),d=l?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ml(i)),d=l?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function s(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function a(r){const c=r.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R0(i,t,e,n){const s={},a=new WeakMap;function o(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const u=a.get(p);u&&(t.remove(u),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const u in p)t.update(p[u],i.ARRAY_BUFFER)}function l(d){const p=[],u=d.index,x=d.attributes.position;let g=0;if(u!==null){const y=u.array;g=u.version;for(let w=0,M=y.length;w<M;w+=3){const b=y[w+0],S=y[w+1],E=y[w+2];p.push(b,S,S,E,E,b)}}else if(x!==void 0){const y=x.array;g=x.version;for(let w=0,M=y.length/3-1;w<M;w+=3){const b=w+0,S=w+1,E=w+2;p.push(b,S,S,E,E,b)}}else return;const m=new(ph(p)?vh:_h)(p,1);m.version=g;const f=a.get(d);f&&t.remove(f),a.set(d,m)}function h(d){const p=a.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return a.get(d)}return{get:r,update:c,getWireframeAttribute:h}}function P0(i,t,e){let n;function s(p){n=p}let a,o;function r(p){a=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,a,p*o),e.update(u,n,1)}function l(p,u,x){x!==0&&(i.drawElementsInstanced(n,u,a,p*o,x),e.update(u,n,x))}function h(p,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,p,0,x);let m=0;for(let f=0;f<x;f++)m+=u[f];e.update(m,n,1)}function d(p,u,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,u[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,a,p,0,g,0,x);let f=0;for(let y=0;y<x;y++)f+=u[y]*g[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function I0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,t,e){const n=new WeakMap,s=new ye;function a(o,r,c){const l=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let v=function(){R.dispose(),n.delete(r),r.removeEventListener("dispose",v)};var u=v;p!==void 0&&p.texture.dispose();const x=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],w=r.morphAttributes.color||[];let M=0;x===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let b=r.attributes.position.count*M,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*S*4*d),R=new mh(E,b,S,d);R.type=$n,R.needsUpdate=!0;const _=M*4;for(let C=0;C<d;C++){const P=f[C],U=y[C],F=w[C],H=b*S*4*C;for(let G=0;G<P.count;G++){const K=G*_;x===!0&&(s.fromBufferAttribute(P,G),E[H+K+0]=s.x,E[H+K+1]=s.y,E[H+K+2]=s.z,E[H+K+3]=0),g===!0&&(s.fromBufferAttribute(U,G),E[H+K+4]=s.x,E[H+K+5]=s.y,E[H+K+6]=s.z,E[H+K+7]=0),m===!0&&(s.fromBufferAttribute(F,G),E[H+K+8]=s.x,E[H+K+9]=s.y,E[H+K+10]=s.z,E[H+K+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new te(b,S)},n.set(r,p),r.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=r.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function D0(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}const Dh=new cn,vl=new Th(1,1),Uh=new mh,Nh=new eu,Fh=new wh,Ml=[],yl=[],wl=new Float32Array(16),Sl=new Float32Array(9),bl=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Ml[s];if(a===void 0&&(a=new Float32Array(s),Ml[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ho(i,t){let e=yl[t];e===void 0&&(e=new Int32Array(t),yl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function O0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;bl.set(n),i.uniformMatrix2fv(this.addr,!1,bl),qe(e,n)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Sl.set(n),i.uniformMatrix3fv(this.addr,!1,Sl),qe(e,n)}}function k0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;wl.set(n),i.uniformMatrix4fv(this.addr,!1,wl),qe(e,n)}}function H0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function X0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function j0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(vl.compareFunction=fh,a=vl):a=Dh,e.setTexture2D(t||a,s)}function Z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function K0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fh,s)}function J0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return z0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return $0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}function tm(i,t){i.uniform1fv(this.addr,t)}function em(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function nm(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function im(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function sm(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function am(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function om(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rm(i,t){i.uniform1iv(this.addr,t)}function cm(i,t){i.uniform2iv(this.addr,t)}function lm(i,t){i.uniform3iv(this.addr,t)}function hm(i,t){i.uniform4iv(this.addr,t)}function dm(i,t){i.uniform1uiv(this.addr,t)}function um(i,t){i.uniform2uiv(this.addr,t)}function fm(i,t){i.uniform3uiv(this.addr,t)}function pm(i,t){i.uniform4uiv(this.addr,t)}function mm(i,t,e){const n=this.cache,s=t.length,a=ho(e,s);Xe(n,a)||(i.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dh,a[o])}function gm(i,t,e){const n=this.cache,s=t.length,a=ho(e,s);Xe(n,a)||(i.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nh,a[o])}function xm(i,t,e){const n=this.cache,s=t.length,a=ho(e,s);Xe(n,a)||(i.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fh,a[o])}function _m(i,t,e){const n=this.cache,s=t.length,a=ho(e,s);Xe(n,a)||(i.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uh,a[o])}function vm(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return am;case 35676:return om;case 5124:case 35670:return rm;case 35667:case 35671:return cm;case 35668:case 35672:return lm;case 35669:case 35673:return hm;case 5125:return dm;case 36294:return um;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}}class Mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}}class ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vm(e.type)}}class wm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function El(i,t){i.seq.push(t),i.map[t.id]=t}function Sm(i,t,e){const n=i.name,s=n.length;for(Qo.lastIndex=0;;){const a=Qo.exec(n),o=Qo.lastIndex;let r=a[1];const c=a[2]==="]",l=a[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===s){El(e,l===void 0?new Mm(r,i,t):new ym(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new wm(r),El(e,d)),e=d}}}class ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);Sm(a,o,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Tl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bm=37297;let Em=0;function Tm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Al=new ne;function Am(i){ue._getMatrix(Al,ue.workingColorSpace,i);const t=`mat3( ${Al.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+Tm(i.getShaderSource(t),r)}else return a}function Cm(i,t){const e=Am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rm(i,t){let e;switch(t){case Rd:e="Linear";break;case Pd:e="Reinhard";break;case Id:e="Cineon";break;case ih:e="ACESFilmic";break;case Dd:e="AgX";break;case Ud:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ba=new N;function Pm(){ue.getLuminanceCoefficients(Ba);const i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Im(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Lm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function js(i){return i!==""}function Rl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wr(i){return i.replace(Um,Fm)}const Nm=new Map;function Fm(i,t){let e=se[t];if(e===void 0){const n=Nm.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wr(e)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(i){return i.replace(zm,Om)}function Om(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ll(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Gm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function Vm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wm(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const c=Bm(e),l=km(e),h=Hm(e),d=Gm(e),p=Vm(e),u=Im(e),x=Lm(a),g=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),f.length>0&&(f+=`
`)):(m=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),f=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?se.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Cm("linearToOutputTexel",e.outputColorSpace),Pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Wr(o),o=Rl(o,e),o=Pl(o,e),r=Wr(r),r=Rl(r,e),r=Pl(r,e),o=Il(o),r=Il(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=y+m+o,M=y+f+r,b=Tl(s,s.VERTEX_SHADER,w),S=Tl(s,s.FRAGMENT_SHADER,M);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",H=P.trim(),G=U.trim(),K=F.trim();let W=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,S);else{const Q=Cl(s,b,"vertex"),et=Cl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+et)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||K==="")&&(q=!1);q&&(C.diagnostics={runnable:W,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:f}})}s.deleteShader(b),s.deleteShader(S),R=new ja(s,g),_=Dm(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,bm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Em++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}let Xm=0;class qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $m(t),e.set(t,n)),n}}class $m{constructor(t){this.id=Xm++,this.code=t,this.usedTimes=0}}function Ym(i,t,e,n,s,a,o){const r=new gh,c=new qm,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,C,P,U){const F=P.fog,H=U.geometry,G=_.isMeshStandardMaterial?P.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),W=K&&K.mapping===co?K.image.height:null,q=x[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=Q!==void 0?Q.length:0;let it=0;H.morphAttributes.position!==void 0&&(it=1),H.morphAttributes.normal!==void 0&&(it=2),H.morphAttributes.color!==void 0&&(it=3);let kt,gt,wt,Z;if(q){const pe=Vn[q];kt=pe.vertexShader,gt=pe.fragmentShader}else kt=_.vertexShader,gt=_.fragmentShader,c.update(_),wt=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);const nt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,oe=!!_.map,Ge=!!_.matcap,D=!!K,Ae=!!_.aoMap,Qt=!!_.lightMap,$t=!!_.bumpMap,Pt=!!_.normalMap,Ce=!!_.displacementMap,It=!!_.emissiveMap,ie=!!_.metalnessMap,$e=!!_.roughnessMap,Fe=_.anisotropy>0,L=_.clearcoat>0,T=_.dispersion>0,V=_.iridescence>0,tt=_.sheen>0,ot=_.transmission>0,J=Fe&&!!_.anisotropyMap,zt=L&&!!_.clearcoatMap,dt=L&&!!_.clearcoatNormalMap,Lt=L&&!!_.clearcoatRoughnessMap,Ut=V&&!!_.iridescenceMap,lt=V&&!!_.iridescenceThicknessMap,Mt=tt&&!!_.sheenColorMap,Xt=tt&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,_t=!!_.specularColorMap,ee=!!_.specularIntensityMap,z=ot&&!!_.transmissionMap,ht=ot&&!!_.thicknessMap,ft=!!_.gradientMap,Et=!!_.alphaMap,rt=_.alphaTest>0,st=!!_.alphaHash,Rt=!!_.extensions;let Jt=Mi;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const be={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:gt,defines:_.defines,customVertexShaderID:wt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Rs,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:Ge,envMap:D,envMapMode:D&&K.mapping,envMapCubeUVHeight:W,aoMap:Ae,lightMap:Qt,bumpMap:$t,normalMap:Pt,displacementMap:p&&Ce,emissiveMap:It,normalMapObjectSpace:Pt&&_.normalMapType===Od,normalMapTangentSpace:Pt&&_.normalMapType===uh,metalnessMap:ie,roughnessMap:$e,anisotropy:Fe,anisotropyMap:J,clearcoat:L,clearcoatMap:zt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Lt,dispersion:T,iridescence:V,iridescenceMap:Ut,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:Mt,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:_t,specularIntensityMap:ee,transmission:ot,transmissionMap:z,thicknessMap:ht,gradientMap:ft,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:rt,alphaHash:st,combine:_.combine,mapUv:oe&&g(_.map.channel),aoMapUv:Ae&&g(_.aoMap.channel),lightMapUv:Qt&&g(_.lightMap.channel),bumpMapUv:$t&&g(_.bumpMap.channel),normalMapUv:Pt&&g(_.normalMap.channel),displacementMapUv:Ce&&g(_.displacementMap.channel),emissiveMapUv:It&&g(_.emissiveMap.channel),metalnessMapUv:ie&&g(_.metalnessMap.channel),roughnessMapUv:$e&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:zt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&g(_.sheenRoughnessMap.channel),specularMapUv:Nt&&g(_.specularMap.channel),specularColorMapUv:_t&&g(_.specularColorMap.channel),specularIntensityMapUv:ee&&g(_.specularIntensityMap.channel),transmissionMapUv:z&&g(_.transmissionMap.channel),thicknessMapUv:ht&&g(_.thicknessMap.channel),alphaMapUv:Et&&g(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Pt||Fe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(oe||Et),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:it,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Te,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function f(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(y(v,_),w(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function y(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function w(_,v){r.disableAll(),v.supportsVertexTextures&&r.enable(0),v.instancing&&r.enable(1),v.instancingColor&&r.enable(2),v.instancingMorph&&r.enable(3),v.matcap&&r.enable(4),v.envMap&&r.enable(5),v.normalMapObjectSpace&&r.enable(6),v.normalMapTangentSpace&&r.enable(7),v.clearcoat&&r.enable(8),v.iridescence&&r.enable(9),v.alphaTest&&r.enable(10),v.vertexColors&&r.enable(11),v.vertexAlphas&&r.enable(12),v.vertexUv1s&&r.enable(13),v.vertexUv2s&&r.enable(14),v.vertexUv3s&&r.enable(15),v.vertexTangents&&r.enable(16),v.anisotropy&&r.enable(17),v.alphaHash&&r.enable(18),v.batching&&r.enable(19),v.dispersion&&r.enable(20),v.batchingColor&&r.enable(21),v.gradientMap&&r.enable(22),_.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),_.push(r.mask)}function M(_){const v=x[_.type];let C;if(v){const P=Vn[v];C=pu.clone(P.uniforms)}else C=_.uniforms;return C}function b(_,v){let C;for(let P=0,U=h.length;P<U;P++){const F=h[P];if(F.cacheKey===v){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Wm(i,v,_,a),h.push(C)),C}function S(_){if(--_.usedTimes===0){const v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function E(_){c.remove(_)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function jm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,c){i.get(o)[r]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ul(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,u,x,g,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=g,f.group=m),t++,f}function r(d,p,u,x,g,m){const f=o(d,p,u,x,g,m);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function c(d,p,u,x,g,m){const f=o(d,p,u,x,g,m);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||Zm),n.length>1&&n.sort(p||Dl),s.length>1&&s.sort(p||Dl)}function h(){for(let d=t,p=i.length;d<p;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:r,unshift:c,finish:h,sort:l}}function Km(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Ul,i.set(n,[o])):s>=a.length?(o=new Ul,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new pt};break;case"SpotLight":e={position:new N,direction:new N,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Qm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tg=0;function eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ng(i){const t=new Jm,e=Qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,a=new fe,o=new fe;function r(l){let h=0,d=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,x=0,g=0,m=0,f=0,y=0,w=0,M=0,b=0,S=0,E=0;l.sort(eg);for(let _=0,v=l.length;_<v;_++){const C=l[_],P=C.color,U=C.intensity,F=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*U,d+=P.g*U,p+=P.b*U;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],U);E++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=C.shadow.matrix,y++}n.directional[u]=G,u++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(P).multiplyScalar(U),G.distance=F,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[g]=G;const K=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,K.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[g]=K.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=H,M++}g++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(P).multiplyScalar(U),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const K=C.shadow,W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=G,x++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(U),G.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==u||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==w||R.numSpotShadows!==M||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=u,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=w,R.numSpotShadows=M,R.numSpotMaps=b,R.numLightProbes=E,n.version=tg++)}function c(l,h){let d=0,p=0,u=0,x=0,g=0;const m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const w=l[f];if(w.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(w.isSpotLight){const M=n.spot[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(w.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),a.copy(w.matrixWorld),a.premultiply(m),o.extractRotation(a),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:r,setupView:c,state:n}}function Nl(i){const t=new ng(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:a,pushShadow:o}}function ig(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Nl(i),t.set(s,[r])):a>=o.length?(r=new Nl(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`;function og(i,t,e){let n=new lc;const s=new te,a=new te,o=new ye,r=new Ru({depthPacking:zd}),c=new Pu,l={},h=e.maxTextureSize,d={[Si]:pn,[pn]:Si,[Te]:Te},p=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:sg,fragmentShader:ag}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const x=new Ne;x.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new I(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let f=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const _=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=f!==ii&&this.type===ii,F=f===ii&&this.type!==ii;for(let H=0,G=S.length;H<G;H++){const K=S[H],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const q=W.getFrameExtents();if(s.multiply(q),a.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/q.x),s.x=a.x*q.x,W.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/q.y),s.y=a.y*q.y,W.mapSize.y=a.y)),W.map===null||U===!0||F===!0){const et=this.type!==ii?{minFilter:An,magFilter:An}:{};W.map!==null&&W.map.dispose(),W.map=new Xi(s.x,s.y,et),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Q=W.getViewportCount();for(let et=0;et<Q;et++){const it=W.getViewport(et);o.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),P.viewport(o),W.updateMatrices(K,et),n=W.getFrustum(),M(E,R,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===ii&&y(W,R),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(_,v,C)};function y(S,E){const R=t.update(g);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xi(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,p,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,u,g,null)}function w(S,E,R,_){let v=null;const C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?c:r,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=v.uuid,U=E.uuid;let F=l[P];F===void 0&&(F={},l[P]=F);let H=F[U];H===void 0&&(H=v.clone(),F[U]=H,E.addEventListener("dispose",b)),v=H}if(v.visible=E.visible,v.wireframe=E.wireframe,_===ii?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:d[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const P=i.properties.get(v);P.light=R}return v}function M(S,E,R,_,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const U=t.update(S),F=S.material;if(Array.isArray(F)){const H=U.groups;for(let G=0,K=H.length;G<K;G++){const W=H[G],q=F[W.materialIndex];if(q&&q.visible){const Q=w(S,q,_,v);S.onBeforeShadow(i,S,E,R,U,Q,W),i.renderBufferDirect(R,null,U,Q,S,W),S.onAfterShadow(i,S,E,R,U,Q,W)}}}else if(F.visible){const H=w(S,F,_,v);S.onBeforeShadow(i,S,E,R,U,H,null),i.renderBufferDirect(R,null,U,H,S,null),S.onAfterShadow(i,S,E,R,U,H,null)}}const P=S.children;for(let U=0,F=P.length;U<F;U++)M(P[U],E,R,_,v)}function b(S){S.target.removeEventListener("dispose",b);for(const R in l){const _=l[R],v=S.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const rg={[sr]:ar,[or]:lr,[rr]:hr,[Ts]:cr,[ar]:sr,[lr]:or,[hr]:rr,[cr]:Ts};function cg(i,t){function e(){let z=!1;const ht=new ye;let ft=null;const Et=new ye(0,0,0,0);return{setMask:function(rt){ft!==rt&&!z&&(i.colorMask(rt,rt,rt,rt),ft=rt)},setLocked:function(rt){z=rt},setClear:function(rt,st,Rt,Jt,be){be===!0&&(rt*=Jt,st*=Jt,Rt*=Jt),ht.set(rt,st,Rt,Jt),Et.equals(ht)===!1&&(i.clearColor(rt,st,Rt,Jt),Et.copy(ht))},reset:function(){z=!1,ft=null,Et.set(-1,0,0,0)}}}function n(){let z=!1,ht=!1,ft=null,Et=null,rt=null;return{setReversed:function(st){if(ht!==st){const Rt=t.get("EXT_clip_control");st?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ht=st;const Jt=rt;rt=null,this.setClear(Jt)}},getReversed:function(){return ht},setTest:function(st){st?nt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(st){ft!==st&&!z&&(i.depthMask(st),ft=st)},setFunc:function(st){if(ht&&(st=rg[st]),Et!==st){switch(st){case sr:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case or:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case rr:i.depthFunc(i.EQUAL);break;case cr:i.depthFunc(i.GEQUAL);break;case lr:i.depthFunc(i.GREATER);break;case hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=st}},setLocked:function(st){z=st},setClear:function(st){rt!==st&&(ht&&(st=1-st),i.clearDepth(st),rt=st)},reset:function(){z=!1,ft=null,Et=null,rt=null,ht=!1}}}function s(){let z=!1,ht=null,ft=null,Et=null,rt=null,st=null,Rt=null,Jt=null,be=null;return{setTest:function(pe){z||(pe?nt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!z&&(i.stencilMask(pe),ht=pe)},setFunc:function(pe,Kn,Gn){(ft!==pe||Et!==Kn||rt!==Gn)&&(i.stencilFunc(pe,Kn,Gn),ft=pe,Et=Kn,rt=Gn)},setOp:function(pe,Kn,Gn){(st!==pe||Rt!==Kn||Jt!==Gn)&&(i.stencilOp(pe,Kn,Gn),st=pe,Rt=Kn,Jt=Gn)},setLocked:function(pe){z=pe},setClear:function(pe){be!==pe&&(i.clearStencil(pe),be=pe)},reset:function(){z=!1,ht=null,ft=null,Et=null,rt=null,st=null,Rt=null,Jt=null,be=null}}}const a=new e,o=new n,r=new s,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,u=[],x=null,g=!1,m=null,f=null,y=null,w=null,M=null,b=null,S=null,E=new pt(0,0,0),R=0,_=!1,v=null,C=null,P=null,U=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let q=null,Q={};const et=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),kt=new ye().fromArray(et),gt=new ye().fromArray(it);function wt(z,ht,ft,Et){const rt=new Uint8Array(4),st=i.createTexture();i.bindTexture(z,st),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ft;Rt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ht+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return st}const Z={};Z[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Ts),$t(!1),Pt(Cc),nt(i.CULL_FACE),Ae(vi);function nt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ut(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ct(z,ht){return d[z]!==ht?(i.bindFramebuffer(z,ht),d[z]=ht,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function St(z,ht){let ft=u,Et=!1;if(z){ft=p.get(ht),ft===void 0&&(ft=[],p.set(ht,ft));const rt=z.textures;if(ft.length!==rt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Rt=rt.length;st<Rt;st++)ft[st]=i.COLOR_ATTACHMENT0+st;ft.length=rt.length,Et=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Et=!0);Et&&i.drawBuffers(ft)}function oe(z){return x!==z?(i.useProgram(z),x=z,!0):!1}const Ge={[Oi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Ge[ud]=i.MIN,Ge[fd]=i.MAX;const D={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[nr]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[_d]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[ir]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[bd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(z,ht,ft,Et,rt,st,Rt,Jt,be,pe){if(z===vi){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),z!==ld){if(z!==m||pe!==_){if((f!==Oi||M!==Oi)&&(i.blendEquation(i.FUNC_ADD),f=Oi,M=Oi),pe)switch(z){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,w=null,b=null,S=null,E.set(0,0,0),R=0,m=z,_=pe}return}rt=rt||ht,st=st||ft,Rt=Rt||Et,(ht!==f||rt!==M)&&(i.blendEquationSeparate(Ge[ht],Ge[rt]),f=ht,M=rt),(ft!==y||Et!==w||st!==b||Rt!==S)&&(i.blendFuncSeparate(D[ft],D[Et],D[st],D[Rt]),y=ft,w=Et,b=st,S=Rt),(Jt.equals(E)===!1||be!==R)&&(i.blendColor(Jt.r,Jt.g,Jt.b,be),E.copy(Jt),R=be),m=z,_=!1}function Qt(z,ht){z.side===Te?ut(i.CULL_FACE):nt(i.CULL_FACE);let ft=z.side===pn;ht&&(ft=!ft),$t(ft),z.blending===ys&&z.transparent===!1?Ae(vi):Ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),a.setMask(z.colorWrite);const Et=z.stencilWrite;r.setTest(Et),Et&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),It(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function Pt(z){z!==rd?(nt(i.CULL_FACE),z!==C&&(z===Cc?i.cullFace(i.BACK):z===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),C=z}function Ce(z){z!==P&&(G&&i.lineWidth(z),P=z)}function It(z,ht,ft){z?(nt(i.POLYGON_OFFSET_FILL),(U!==ht||F!==ft)&&(i.polygonOffset(ht,ft),U=ht,F=ft)):ut(i.POLYGON_OFFSET_FILL)}function ie(z){z?nt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function $e(z){z===void 0&&(z=i.TEXTURE0+H-1),q!==z&&(i.activeTexture(z),q=z)}function Fe(z,ht,ft){ft===void 0&&(q===null?ft=i.TEXTURE0+H-1:ft=q);let Et=Q[ft];Et===void 0&&(Et={type:void 0,texture:void 0},Q[ft]=Et),(Et.type!==z||Et.texture!==ht)&&(q!==ft&&(i.activeTexture(ft),q=ft),i.bindTexture(z,ht||Z[z]),Et.type=z,Et.texture=ht)}function L(){const z=Q[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){kt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),kt.copy(z))}function Xt(z){gt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),gt.copy(z))}function Nt(z,ht){let ft=l.get(ht);ft===void 0&&(ft=new WeakMap,l.set(ht,ft));let Et=ft.get(z);Et===void 0&&(Et=i.getUniformBlockIndex(ht,z.name),ft.set(z,Et))}function _t(z,ht){const Et=l.get(ht).get(z);c.get(ht)!==Et&&(i.uniformBlockBinding(ht,Et,z.__bindingPointIndex),c.set(ht,Et))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,Q={},d={},p=new WeakMap,u=[],x=null,g=!1,m=null,f=null,y=null,w=null,M=null,b=null,S=null,E=new pt(0,0,0),R=0,_=!1,v=null,C=null,P=null,U=null,F=null,kt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:nt,disable:ut,bindFramebuffer:Ct,drawBuffers:St,useProgram:oe,setBlending:Ae,setMaterial:Qt,setFlipSided:$t,setCullFace:Pt,setLineWidth:Ce,setPolygonOffset:It,setScissorTest:ie,activeTexture:$e,bindTexture:Fe,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Ut,texImage3D:lt,updateUBOMapping:Nt,uniformBlockBinding:_t,texStorage2D:dt,texStorage3D:Lt,texSubImage2D:tt,texSubImage3D:ot,compressedTexSubImage2D:J,compressedTexSubImage3D:zt,scissor:Mt,viewport:Xt,reset:ee}}function lg(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,h=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return u?new OffscreenCanvas(L,T):no("canvas")}function g(L,T,V){let tt=1;const ot=Fe(L);if((ot.width>V||ot.height>V)&&(tt=V/Math.max(ot.width,ot.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(tt*ot.width),zt=Math.floor(tt*ot.height);d===void 0&&(d=x(J,zt));const dt=T?x(J,zt):d;return dt.width=J,dt.height=zt,dt.getContext("2d").drawImage(L,0,0,J,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+zt+")."),dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,T,V,tt,ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){const zt=ot?to:ue.getTransfer(tt);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=zt===_e?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(L,T){let V;return L?T===null||T===Wi||T===ta?V=i.DEPTH24_STENCIL8:T===$n?V=i.DEPTH32F_STENCIL8:T===Qs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===ta?V=i.DEPTH_COMPONENT24:T===$n?V=i.DEPTH_COMPONENT32F:T===Qs&&(V=i.DEPTH_COMPONENT16),V}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){const T=L.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function E(L){const T=L.target;T.removeEventListener("dispose",E),v(T)}function R(L){const T=n.get(L);if(T.__webglInit===void 0)return;const V=L.source,tt=p.get(V);if(tt){const ot=tt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(L),Object.keys(tt).length===0&&p.delete(V)}n.remove(L)}function _(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const V=L.source,tt=p.get(V);delete tt[T.__cacheKey],o.memory.textures--}function v(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ot=0;ot<T.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=L.textures;for(let tt=0,ot=V.length;tt<ot;tt++){const J=n.get(V[tt]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[tt])}n.remove(L)}let C=0;function P(){C=0}function U(){const L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function F(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function H(L,T){const V=n.get(L);if(L.isVideoTexture&&ie(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function G(L,T){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Z(V,L,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function K(L,T){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Z(V,L,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function W(L,T){const V=n.get(L);if(L.version>0&&V.__version!==L.version){nt(V,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const q={[Qa]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},Q={[An]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},et={[Bd]:i.NEVER,[Xd]:i.ALWAYS,[kd]:i.LESS,[fh]:i.LEQUAL,[Hd]:i.EQUAL,[Wd]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function it(L,T){if(T.type===$n&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===_o||T.magFilter===da||T.magFilter===Hi||T.minFilter===qn||T.minFilter===_o||T.minFilter===da||T.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Q[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==da&&T.minFilter!==Hi||T.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function kt(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));const tt=T.source;let ot=p.get(tt);ot===void 0&&(ot={},p.set(tt,ot));const J=F(T);if(J!==L.__cacheKey){ot[J]===void 0&&(ot[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ot[J].usedTimes++;const zt=ot[L.__cacheKey];zt!==void 0&&(ot[L.__cacheKey].usedTimes--,zt.usedTimes===0&&_(T)),L.__cacheKey=J,L.__webglTexture=ot[J].texture}return V}function gt(L,T,V){return Math.floor(Math.floor(L/V)/T)}function wt(L,T,V,tt){const J=L.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,tt,T.data);else{J.sort((lt,Mt)=>lt.start-Mt.start);let zt=0;for(let lt=1;lt<J.length;lt++){const Mt=J[zt],Xt=J[lt],Nt=Mt.start+Mt.count,_t=gt(Xt.start,T.width,4),ee=gt(Mt.start,T.width,4);Xt.start<=Nt+1&&_t===ee&&gt(Xt.start+Xt.count-1,T.width,4)===_t?Mt.count=Math.max(Mt.count,Xt.start+Xt.count-Mt.start):(++zt,J[zt]=Xt)}J.length=zt+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let lt=0,Mt=J.length;lt<Mt;lt++){const Xt=J[lt],Nt=Math.floor(Xt.start/4),_t=Math.ceil(Xt.count/4),ee=Nt%T.width,z=Math.floor(Nt/T.width),ht=_t,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,ee,z,ht,ft,V,tt,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function Z(L,T,V){let tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=i.TEXTURE_3D);const ot=kt(L,T),J=T.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+V);const zt=n.get(J);if(J.version!==zt.__version||ot===!0){e.activeTexture(i.TEXTURE0+V);const dt=ue.getPrimaries(ue.workingColorSpace),Lt=T.colorSpace===_i?null:ue.getPrimaries(T.colorSpace),Ut=T.colorSpace===_i||dt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let lt=g(T.image,!1,s.maxTextureSize);lt=$e(T,lt);const Mt=a.convert(T.format,T.colorSpace),Xt=a.convert(T.type);let Nt=w(T.internalFormat,Mt,Xt,T.colorSpace,T.isVideoTexture);it(tt,T);let _t;const ee=T.mipmaps,z=T.isVideoTexture!==!0,ht=zt.__version===void 0||ot===!0,ft=J.dataReady,Et=b(T,lt);if(T.isDepthTexture)Nt=M(T.format===na,T.type),ht&&(z?e.texStorage2D(i.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,Mt,Xt,null));else if(T.isDataTexture)if(ee.length>0){z&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,Nt,ee[0].width,ee[0].height);for(let rt=0,st=ee.length;rt<st;rt++)_t=ee[rt],z?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,Xt,_t.data):e.texImage2D(i.TEXTURE_2D,rt,Nt,_t.width,_t.height,0,Mt,Xt,_t.data);T.generateMipmaps=!1}else z?(ht&&e.texStorage2D(i.TEXTURE_2D,Et,Nt,lt.width,lt.height),ft&&wt(T,lt,Mt,Xt)):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,Mt,Xt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Nt,ee[0].width,ee[0].height,lt.depth);for(let rt=0,st=ee.length;rt<st;rt++)if(_t=ee[rt],T.format!==On)if(Mt!==null)if(z){if(ft)if(T.layerUpdates.size>0){const Rt=dl(_t.width,_t.height,T.format,T.type);for(const Jt of T.layerUpdates){const be=_t.data.subarray(Jt*Rt/_t.data.BYTES_PER_ELEMENT,(Jt+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Jt,_t.width,_t.height,1,Mt,be)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,lt.depth,Mt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Nt,_t.width,_t.height,lt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,lt.depth,Mt,Xt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Nt,_t.width,_t.height,lt.depth,0,Mt,Xt,_t.data)}else{z&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,Nt,ee[0].width,ee[0].height);for(let rt=0,st=ee.length;rt<st;rt++)_t=ee[rt],T.format!==On?Mt!==null?z?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,Xt,_t.data):e.texImage2D(i.TEXTURE_2D,rt,Nt,_t.width,_t.height,0,Mt,Xt,_t.data)}else if(T.isDataArrayTexture)if(z){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Nt,lt.width,lt.height,lt.depth),ft)if(T.layerUpdates.size>0){const rt=dl(lt.width,lt.height,T.format,T.type);for(const st of T.layerUpdates){const Rt=lt.data.subarray(st*rt/lt.data.BYTES_PER_ELEMENT,(st+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,Mt,Xt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Xt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,Mt,Xt,lt.data);else if(T.isData3DTexture)z?(ht&&e.texStorage3D(i.TEXTURE_3D,Et,Nt,lt.width,lt.height,lt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Xt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,Mt,Xt,lt.data);else if(T.isFramebufferTexture){if(ht)if(z)e.texStorage2D(i.TEXTURE_2D,Et,Nt,lt.width,lt.height);else{let rt=lt.width,st=lt.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Nt,rt,st,0,Mt,Xt,null),rt>>=1,st>>=1}}else if(ee.length>0){if(z&&ht){const rt=Fe(ee[0]);e.texStorage2D(i.TEXTURE_2D,Et,Nt,rt.width,rt.height)}for(let rt=0,st=ee.length;rt<st;rt++)_t=ee[rt],z?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Mt,Xt,_t):e.texImage2D(i.TEXTURE_2D,rt,Nt,Mt,Xt,_t);T.generateMipmaps=!1}else if(z){if(ht){const rt=Fe(lt);e.texStorage2D(i.TEXTURE_2D,Et,Nt,rt.width,rt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Xt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Mt,Xt,lt);m(T)&&f(tt),zt.__version=J.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function nt(L,T,V){if(T.image.length!==6)return;const tt=kt(L,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const J=n.get(ot);if(ot.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const zt=ue.getPrimaries(ue.workingColorSpace),dt=T.colorSpace===_i?null:ue.getPrimaries(T.colorSpace),Lt=T.colorSpace===_i||zt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,Mt=[];for(let st=0;st<6;st++)!Ut&&!lt?Mt[st]=g(T.image[st],!0,s.maxCubemapSize):Mt[st]=lt?T.image[st].image:T.image[st],Mt[st]=$e(T,Mt[st]);const Xt=Mt[0],Nt=a.convert(T.format,T.colorSpace),_t=a.convert(T.type),ee=w(T.internalFormat,Nt,_t,T.colorSpace),z=T.isVideoTexture!==!0,ht=J.__version===void 0||tt===!0,ft=ot.dataReady;let Et=b(T,Xt);it(i.TEXTURE_CUBE_MAP,T);let rt;if(Ut){z&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ee,Xt.width,Xt.height);for(let st=0;st<6;st++){rt=Mt[st].mipmaps;for(let Rt=0;Rt<rt.length;Rt++){const Jt=rt[Rt];T.format!==On?Nt!==null?z?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Jt.width,Jt.height,Nt,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,ee,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Jt.width,Jt.height,Nt,_t,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,ee,Jt.width,Jt.height,0,Nt,_t,Jt.data)}}}else{if(rt=T.mipmaps,z&&ht){rt.length>0&&Et++;const st=Fe(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ee,st.width,st.height)}for(let st=0;st<6;st++)if(lt){z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Mt[st].width,Mt[st].height,Nt,_t,Mt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,Mt[st].width,Mt[st].height,0,Nt,_t,Mt[st].data);for(let Rt=0;Rt<rt.length;Rt++){const be=rt[Rt].image[st].image;z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,be.width,be.height,Nt,_t,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,ee,be.width,be.height,0,Nt,_t,be.data)}}else{z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Nt,_t,Mt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,Nt,_t,Mt[st]);for(let Rt=0;Rt<rt.length;Rt++){const Jt=rt[Rt];z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Nt,_t,Jt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,ee,Nt,_t,Jt.image[st])}}}m(T)&&f(i.TEXTURE_CUBE_MAP),J.__version=ot.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ut(L,T,V,tt,ot,J){const zt=a.convert(V.format,V.colorSpace),dt=a.convert(V.type),Lt=w(V.internalFormat,zt,dt,V.colorSpace),Ut=n.get(T),lt=n.get(V);if(lt.__renderTarget=T,!Ut.__hasExternalTextures){const Mt=Math.max(1,T.width>>J),Xt=Math.max(1,T.height>>J);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,Lt,Mt,Xt,T.depth,0,zt,dt,null):e.texImage2D(ot,J,Lt,Mt,Xt,0,zt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),It(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ot,lt.__webglTexture,0,Ce(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ot,lt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(L,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const tt=T.depthTexture,ot=tt&&tt.isDepthTexture?tt.type:null,J=M(T.stencilBuffer,ot),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Ce(T);It(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,J,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,L)}else{const tt=T.textures;for(let ot=0;ot<tt.length;ot++){const J=tt[ot],zt=a.convert(J.format,J.colorSpace),dt=a.convert(J.type),Lt=w(J.internalFormat,zt,dt,J.colorSpace),Ut=Ce(T);V&&It(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Lt,T.width,T.height):It(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(T.depthTexture);tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const ot=tt.__webglTexture,J=Ce(T);if(T.depthTexture.format===ea)It(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===na)It(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function oe(L){const T=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",ot)};tt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=tt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const tt=L.texture.mipmaps;tt&&tt.length>0?St(T.__webglFramebuffer[0],L):St(T.__webglFramebuffer,L)}else if(V){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ct(T.__webglDepthbuffer[tt],L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}else{const tt=L.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ct(T.__webglDepthbuffer,L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(L,T,V){const tt=n.get(L);T!==void 0&&ut(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&oe(L)}function D(L){const T=L.texture,V=n.get(L),tt=n.get(T);L.addEventListener("dispose",E);const ot=L.textures,J=L.isWebGLCubeRenderTarget===!0,zt=ot.length>1;if(zt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=T.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)V.__webglFramebuffer[dt][Lt]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(zt)for(let dt=0,Lt=ot.length;dt<Lt;dt++){const Ut=n.get(ot[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&It(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){const Lt=ot[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Ut=a.convert(Lt.format,Lt.colorSpace),lt=a.convert(Lt.type),Mt=w(Lt.internalFormat,Ut,lt,Lt.colorSpace,L.isXRRenderTarget===!0),Xt=Ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Mt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),it(i.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)ut(V.__webglFramebuffer[dt][Lt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Lt);else ut(V.__webglFramebuffer[dt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let dt=0,Lt=ot.length;dt<Lt;dt++){const Ut=ot[dt],lt=n.get(Ut);let Mt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),it(Mt,Ut),ut(V.__webglFramebuffer,L,Ut,i.COLOR_ATTACHMENT0+dt,Mt,0),m(Ut)&&f(Mt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),it(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Lt=0;Lt<T.mipmaps.length;Lt++)ut(V.__webglFramebuffer[Lt],L,T,i.COLOR_ATTACHMENT0,dt,Lt);else ut(V.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,dt,0);m(T)&&f(dt),e.unbindTexture()}L.depthBuffer&&oe(L)}function Ae(L){const T=L.textures;for(let V=0,tt=T.length;V<tt;V++){const ot=T[V];if(m(ot)){const J=y(L),zt=n.get(ot).__webglTexture;e.bindTexture(J,zt),f(J),e.unbindTexture()}}}const Qt=[],$t=[];function Pt(L){if(L.samples>0){if(It(L)===!1){const T=L.textures,V=L.width,tt=L.height;let ot=i.COLOR_BUFFER_BIT;const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(L),dt=T.length>1;if(dt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Lt=L.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const lt=n.get(T[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,ot,i.NEAREST),c===!0&&(Qt.length=0,$t.length=0,Qt.push(i.COLOR_ATTACHMENT0+Ut),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Qt.push(J),$t.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$t)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const lt=n.get(T[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ce(L){return Math.min(s.maxSamples,L.samples)}function It(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(L){const T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function $e(L,T){const V=L.colorSpace,tt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Rs&&V!==_i&&(ue.getTransfer(V)===_e?(tt!==On||ot!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=It}function hg(i,t){function e(n,s=_i){let a;const o=ue.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===ca)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===hh)return i.RGB;if(n===On)return i.RGBA;if(n===ea)return i.DEPTH_COMPONENT;if(n===na)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===$a)if(o===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fr||n===pr||n===mr||n===gr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===fr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xr||n===_r||n===vr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===xr||n===_r)return o===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mr||n===yr||n===wr||n===Sr||n===br||n===Er||n===Tr||n===Ar||n===Cr||n===Rr||n===Pr||n===Ir||n===Lr||n===Dr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Mr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===br)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Er)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ar)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ir)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dr)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===Nr||n===Fr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ur)return o===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zr||n===Or||n===Br||n===kr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===zr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Or)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`;class fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ah(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zn({vertexShader:dg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pg extends Us{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,x=null;const g=typeof XRWebGLBinding<"u",m=new fg,f={},y=e.getContextAttributes();let w=null,M=null;const b=[],S=[],E=new te;let R=null;const _=new En;_.viewport=new ye;const v=new En;v.viewport=new ye;const C=[_,v],P=new Uu;let U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=b[Z];return nt===void 0&&(nt=new Ho,b[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=b[Z];return nt===void 0&&(nt=new Ho,b[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=b[Z];return nt===void 0&&(nt=new Ho,b[Z]=nt),nt.getHandSpace()};function H(Z){const nt=S.indexOf(Z.inputSource);if(nt===-1)return;const ut=b[nt];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){const nt=S[Z];nt!==null&&(S[Z]=null,b[Z].disconnect(nt))}U=null,F=null,m.reset();for(const Z in f)delete f[Z];t.setRenderTarget(w),u=null,p=null,d=null,s=null,M=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Ct=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?na:ea,Ct=y.stencil?ta:Wi);const oe={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(oe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Xi(p.textureWidth,p.textureHeight,{format:On,type:jn,depthTexture:new Th(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Xi(u.framebufferWidth,u.framebufferHeight,{format:On,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(r),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let nt=0;nt<Z.removed.length;nt++){const ut=Z.removed[nt],Ct=S.indexOf(ut);Ct>=0&&(S[Ct]=null,b[Ct].disconnect(ut))}for(let nt=0;nt<Z.added.length;nt++){const ut=Z.added[nt];let Ct=S.indexOf(ut);if(Ct===-1){for(let oe=0;oe<b.length;oe++)if(oe>=S.length){S.push(ut),Ct=oe;break}else if(S[oe]===null){S[oe]=ut,Ct=oe;break}if(Ct===-1)break}const St=b[Ct];St&&St.connect(ut)}}const W=new N,q=new N;function Q(Z,nt,ut){W.setFromMatrixPosition(nt.matrixWorld),q.setFromMatrixPosition(ut.matrixWorld);const Ct=W.distanceTo(q),St=nt.projectionMatrix.elements,oe=ut.projectionMatrix.elements,Ge=St[14]/(St[10]-1),D=St[14]/(St[10]+1),Ae=(St[9]+1)/St[5],Qt=(St[9]-1)/St[5],$t=(St[8]-1)/St[0],Pt=(oe[8]+1)/oe[0],Ce=Ge*$t,It=Ge*Pt,ie=Ct/(-$t+Pt),$e=ie*-$t;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX($e),Z.translateZ(ie),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),St[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Fe=Ge+ie,L=D+ie,T=Ce-$e,V=It+(Ct-$e),tt=Ae*D/L*Fe,ot=Qt*D/L*Fe;Z.projectionMatrix.makePerspective(T,V,tt,ot,Fe,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,ut=Z.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),P.near=v.near=_.near=nt,P.far=v.far=_.far=ut,(U!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,F=P.far),P.layers.mask=Z.layers.mask|6,_.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;const Ct=Z.parent,St=P.cameras;et(P,Ct);for(let oe=0;oe<St.length;oe++)et(St[oe],Ct);St.length===2?Q(P,_,v):P.projectionMatrix.copy(_.projectionMatrix),it(Z,P,Ct)};function it(Z,nt,ut){ut===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return f[Z]};let kt=null;function gt(Z,nt){if(h=nt.getViewerPose(l||o),x=nt,h!==null){const ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ct=!1;ut.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let D=0;D<ut.length;D++){const Ae=ut[D];let Qt=null;if(u!==null)Qt=u.getViewport(Ae);else{const Pt=d.getViewSubImage(p,Ae);Qt=Pt.viewport,D===0&&(t.setRenderTargetTextures(M,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(M))}let $t=C[D];$t===void 0&&($t=new En,$t.layers.enable(D),$t.viewport=new ye,C[D]=$t),$t.matrix.fromArray(Ae.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ae.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),D===0&&(P.matrix.copy($t.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push($t)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const D=d.getDepthInformation(ut[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<ut.length;D++){const Ae=ut[D].camera;if(Ae){let Qt=f[Ae];Qt||(Qt=new Ah,f[Ae]=Qt);const $t=d.getCameraImage(Ae);Qt.sourceTexture=$t}}}}for(let ut=0;ut<b.length;ut++){const Ct=S[ut],St=b[ut];Ct!==null&&St!==void 0&&St.update(Ct,nt,l||o)}kt&&kt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),x=null}const wt=new Lh;wt.setAnimationLoop(gt),this.setAnimationLoop=function(Z){kt=Z},this.dispose=function(){}}}const Ui=new Dn,mg=new fe;function gg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Mh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,w,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,M)):f.isMeshMatcapMaterial?(a(m,f),x(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),g(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?c(m,f,y,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Ui)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xg(i,t,e,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){const M=w.program;n.uniformBlockBinding(y,M)}function l(y,w){let M=s[y.id];M===void 0&&(x(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const b=w.program;n.updateUBOMapping(y,b);const S=t.render.frame;a[y.id]!==S&&(p(y),a[y.id]=S)}function h(y){const w=d();y.__bindingPointIndex=w;const M=i.createBuffer(),b=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function d(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const w=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,E=M.length;S<E;S++){const R=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,v=R.length;_<v;_++){const C=R[_];if(u(C,S,_,b)===!0){const P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let H=0;H<U.length;H++){const G=U[H],K=g(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,b){const S=y.value,E=w+"_"+M;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const R=b[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(y){const w=y.uniforms;let M=0;const b=16;for(let E=0,R=w.length;E<R;E++){const _=Array.isArray(w[E])?w[E]:[w[E]];for(let v=0,C=_.length;v<C;v++){const P=_[v],U=Array.isArray(P.value)?P.value:[P.value];for(let F=0,H=U.length;F<H;F++){const G=U[F],K=g(G),W=M%b,q=W%K.boundary,Q=W+q;M+=q,Q!==0&&b-Q<K.storage&&(M+=b-Q),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=K.storage}}}const S=M%b;return S>0&&(M+=b-S),y.__size=M,y.__cache={},this}function g(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){const w=y.target;w.removeEventListener("dispose",m);const M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},a={}}return{bind:c,update:l,dispose:f}}class _g{constructor(t={}){const{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=xn;let S=0,E=0,R=null,_=-1,v=null;const C=new ye,P=new ye;let U=null;const F=new pt(0);let H=0,G=e.width,K=e.height,W=1,q=null,Q=null;const et=new ye(0,0,G,K),it=new ye(0,0,G,K);let kt=!1;const gt=new lc;let wt=!1,Z=!1;const nt=new fe,ut=new N,Ct=new ye,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ge(){return R===null?W:1}let D=n;function Ae(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){const B="webgl2";if(D=Ae(B,A),D===null)throw Ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,$t,Pt,Ce,It,ie,$e,Fe,L,T,V,tt,ot,J,zt,dt,Lt,Ut,lt,Mt,Xt,Nt,_t,ee;function z(){Qt=new C0(D),Qt.init(),Nt=new hg(D,Qt),$t=new y0(D,Qt,t,Nt),Pt=new cg(D,Qt),$t.reversedDepthBuffer&&p&&Pt.buffers.depth.setReversed(!0),Ce=new I0(D),It=new jm,ie=new lg(D,Qt,Pt,It,$t,Nt,Ce),$e=new S0(M),Fe=new A0(M),L=new Fu(D),_t=new v0(D,L),T=new R0(D,L,Ce,_t),V=new D0(D,T,L,Ce),lt=new L0(D,$t,ie),dt=new w0(It),tt=new Ym(M,$e,Fe,Qt,$t,_t,dt),ot=new gg(M,It),J=new Km,zt=new ig(Qt),Ut=new _0(M,$e,Fe,Pt,V,u,c),Lt=new og(M,V,$t),ee=new xg(D,Ce,$t,Pt),Mt=new M0(D,Qt,Ce),Xt=new P0(D,Qt,Ce),Ce.programs=tt.programs,M.capabilities=$t,M.extensions=Qt,M.properties=It,M.renderLists=J,M.shadowMap=Lt,M.state=Pt,M.info=Ce}z();const ht=new pg(M,D);this.xr=ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(G,K,!1))},this.getSize=function(A){return A.set(G,K)},this.setSize=function(A,B,$=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,K=B,e.width=Math.floor(A*W),e.height=Math.floor(B*W),$===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(G*W,K*W).floor()},this.setDrawingBufferSize=function(A,B,$){G=A,K=B,W=$,e.width=Math.floor(A*$),e.height=Math.floor(B*$),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,B,$,j){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,B,$,j),Pt.viewport(C.copy(et).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,B,$,j){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,B,$,j),Pt.scissor(P.copy(it).multiplyScalar(W).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){Pt.setScissorTest(kt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let j=0;if(A){let k=!1;if(R!==null){const ct=R.texture.format;k=ct===ac||ct===sc||ct===ic}if(k){const ct=R.texture.type,vt=ct===jn||ct===Wi||ct===Qs||ct===ta||ct===tc||ct===ec,At=Ut.getClearColor(),bt=Ut.getClearAlpha(),Vt=At.r,Yt=At.g,Bt=At.b;vt?(x[0]=Vt,x[1]=Yt,x[2]=Bt,x[3]=bt,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=Vt,g[1]=Yt,g[2]=Bt,g[3]=bt,D.clearBufferiv(D.COLOR,0,g))}else j|=D.COLOR_BUFFER_BIT}B&&(j|=D.DEPTH_BUFFER_BIT),$&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Ut.dispose(),J.dispose(),zt.dispose(),It.dispose(),$e.dispose(),Fe.dispose(),V.dispose(),_t.dispose(),ee.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Gn),ht.removeEventListener("sessionend",wc),Ai.stop()};function ft(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Ce.autoReset,B=Lt.enabled,$=Lt.autoUpdate,j=Lt.needsUpdate,k=Lt.type;z(),Ce.autoReset=A,Lt.enabled=B,Lt.autoUpdate=$,Lt.needsUpdate=j,Lt.type=k}function rt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const B=A.target;B.removeEventListener("dispose",st),Rt(B)}function Rt(A){Jt(A),It.remove(A)}function Jt(A){const B=It.get(A).programs;B!==void 0&&(B.forEach(function($){tt.releaseProgram($)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,j,k,ct){B===null&&(B=St);const vt=k.isMesh&&k.matrixWorld.determinant()<0,At=ed(A,B,$,j,k);Pt.setMaterial(j,vt);let bt=$.index,Vt=1;if(j.wireframe===!0){if(bt=T.getWireframeAttribute($),bt===void 0)return;Vt=2}const Yt=$.drawRange,Bt=$.attributes.position;let re=Yt.start*Vt,xe=(Yt.start+Yt.count)*Vt;ct!==null&&(re=Math.max(re,ct.start*Vt),xe=Math.min(xe,(ct.start+ct.count)*Vt)),bt!==null?(re=Math.max(re,0),xe=Math.min(xe,bt.count)):Bt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Bt.count));const Ue=xe-re;if(Ue<0||Ue===1/0)return;_t.setup(k,j,At,$,bt);let Ee,we=Mt;if(bt!==null&&(Ee=L.get(bt),we=Xt,we.setIndex(Ee)),k.isMesh)j.wireframe===!0?(Pt.setLineWidth(j.wireframeLinewidth*Ge()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(k.isLine){let Ht=j.linewidth;Ht===void 0&&(Ht=1),Pt.setLineWidth(Ht*Ge()),k.isLineSegments?we.setMode(D.LINES):k.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else k.isPoints?we.setMode(D.POINTS):k.isSprite&&we.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))we.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ht=k._multiDrawStarts,Pe=k._multiDrawCounts,de=k._multiDrawCount,Mn=bt?L.get(bt).bytesPerElement:1,Qi=It.get(j).currentProgram.getUniforms();for(let yn=0;yn<de;yn++)Qi.setValue(D,"_gl_DrawID",yn),we.render(Ht[yn]/Mn,Pe[yn])}else if(k.isInstancedMesh)we.renderInstances(re,Ue,k.count);else if($.isInstancedBufferGeometry){const Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pe=Math.min($.instanceCount,Ht);we.renderInstances(re,Ue,Pe)}else we.render(re,Ue)};function be(A,B,$){A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,ha(A,B,$),A.side=Si,A.needsUpdate=!0,ha(A,B,$),A.side=Te):ha(A,B,$)}this.compile=function(A,B,$=null){$===null&&($=A),f=zt.get($),f.init(B),w.push(f),$.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),A!==$&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const j=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ct=k.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){const At=ct[vt];be(At,$,k),j.add(At)}else be(ct,$,k),j.add(ct)}),f=w.pop(),j},this.compileAsync=function(A,B,$=null){const j=this.compile(A,B,$);return new Promise(k=>{function ct(){if(j.forEach(function(vt){It.get(vt).currentProgram.isReady()&&j.delete(vt)}),j.size===0){k(A);return}setTimeout(ct,10)}Qt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let pe=null;function Kn(A){pe&&pe(A)}function Gn(){Ai.stop()}function wc(){Ai.start()}const Ai=new Lh;Ai.setAnimationLoop(Kn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){pe=A,ht.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},ht.addEventListener("sessionstart",Gn),ht.addEventListener("sessionend",wc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(B),B=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,B,R),f=zt.get(A,w.length),f.init(B),w.push(f),nt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),gt.setFromProjectionMatrix(nt,Yn,B.reversedDepth),Z=this.localClippingEnabled,wt=dt.init(this.clippingPlanes,Z),m=J.get(A,y.length),m.init(),y.push(m),ht.enabled===!0&&ht.isPresenting===!0){const ct=M.xr.getDepthSensingMesh();ct!==null&&go(ct,B,-1/0,M.sortObjects)}go(A,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(q,Q),oe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,oe&&Ut.addToRenderList(m,A),this.info.render.frame++,wt===!0&&dt.beginShadows();const $=f.state.shadowsArray;Lt.render($,A,B),wt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,k=m.transmissive;if(f.setupLights(),B.isArrayCamera){const ct=B.cameras;if(k.length>0)for(let vt=0,At=ct.length;vt<At;vt++){const bt=ct[vt];bc(j,k,A,bt)}oe&&Ut.render(A);for(let vt=0,At=ct.length;vt<At;vt++){const bt=ct[vt];Sc(m,A,bt,bt.viewport)}}else k.length>0&&bc(j,k,A,B),oe&&Ut.render(A),Sc(m,A,B);R!==null&&E===0&&(ie.updateMultisampleRenderTarget(R),ie.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(M,A,B),_t.resetDefaultState(),_=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],wt===!0&&dt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function go(A,B,$,j){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||gt.intersectsSprite(A)){j&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const vt=V.update(A),At=A.material;At.visible&&m.push(A,vt,At,$,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||gt.intersectsObject(A))){const vt=V.update(A),At=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ct.copy(vt.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(At)){const bt=vt.groups;for(let Vt=0,Yt=bt.length;Vt<Yt;Vt++){const Bt=bt[Vt],re=At[Bt.materialIndex];re&&re.visible&&m.push(A,vt,re,$,Ct.z,Bt)}}else At.visible&&m.push(A,vt,At,$,Ct.z,null)}}const ct=A.children;for(let vt=0,At=ct.length;vt<At;vt++)go(ct[vt],B,$,j)}function Sc(A,B,$,j){const k=A.opaque,ct=A.transmissive,vt=A.transparent;f.setupLightsView($),wt===!0&&dt.setGlobalState(M.clippingPlanes,$),j&&Pt.viewport(C.copy(j)),k.length>0&&la(k,B,$),ct.length>0&&la(ct,B,$),vt.length>0&&la(vt,B,$),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function bc(A,B,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Xi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?ca:jn,minFilter:Hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=f.state.transmissionRenderTarget[j.id],vt=j.viewport||C;ct.setSize(vt.z*M.transmissionResolutionScale,vt.w*M.transmissionResolutionScale);const At=M.getRenderTarget(),bt=M.getActiveCubeFace(),Vt=M.getActiveMipmapLevel();M.setRenderTarget(ct),M.getClearColor(F),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),oe&&Ut.render($);const Yt=M.toneMapping;M.toneMapping=Mi;const Bt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),wt===!0&&dt.setGlobalState(M.clippingPlanes,j),la(A,$,j),ie.updateMultisampleRenderTarget(ct),ie.updateRenderTargetMipmap(ct),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let xe=0,Ue=B.length;xe<Ue;xe++){const Ee=B[xe],we=Ee.object,Ht=Ee.geometry,Pe=Ee.material,de=Ee.group;if(Pe.side===Te&&we.layers.test(j.layers)){const Mn=Pe.side;Pe.side=pn,Pe.needsUpdate=!0,Ec(we,$,j,Ht,Pe,de),Pe.side=Mn,Pe.needsUpdate=!0,re=!0}}re===!0&&(ie.updateMultisampleRenderTarget(ct),ie.updateRenderTargetMipmap(ct))}M.setRenderTarget(At,bt,Vt),M.setClearColor(F,H),Bt!==void 0&&(j.viewport=Bt),M.toneMapping=Yt}function la(A,B,$){const j=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ct=A.length;k<ct;k++){const vt=A[k],At=vt.object,bt=vt.geometry,Vt=vt.group;let Yt=vt.material;Yt.allowOverride===!0&&j!==null&&(Yt=j),At.layers.test($.layers)&&Ec(At,B,$,bt,Yt,Vt)}}function Ec(A,B,$,j,k,ct){A.onBeforeRender(M,B,$,j,k,ct),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(M,B,$,j,A,ct),k.transparent===!0&&k.side===Te&&k.forceSinglePass===!1?(k.side=pn,k.needsUpdate=!0,M.renderBufferDirect($,B,j,k,A,ct),k.side=Si,k.needsUpdate=!0,M.renderBufferDirect($,B,j,k,A,ct),k.side=Te):M.renderBufferDirect($,B,j,k,A,ct),A.onAfterRender(M,B,$,j,k,ct)}function ha(A,B,$){B.isScene!==!0&&(B=St);const j=It.get(A),k=f.state.lights,ct=f.state.shadowsArray,vt=k.state.version,At=tt.getParameters(A,k.state,ct,B,$),bt=tt.getProgramCacheKey(At);let Vt=j.programs;j.environment=A.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(A.isMeshStandardMaterial?Fe:$e).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",st),Vt=new Map,j.programs=Vt);let Yt=Vt.get(bt);if(Yt!==void 0){if(j.currentProgram===Yt&&j.lightsStateVersion===vt)return Ac(A,At),Yt}else At.uniforms=tt.getUniforms(A),A.onBeforeCompile(At,M),Yt=tt.acquireProgram(At,bt),Vt.set(bt,Yt),j.uniforms=At.uniforms;const Bt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),Ac(A,At),j.needsLights=id(A),j.lightsStateVersion=vt,j.needsLights&&(Bt.ambientLightColor.value=k.state.ambient,Bt.lightProbe.value=k.state.probe,Bt.directionalLights.value=k.state.directional,Bt.directionalLightShadows.value=k.state.directionalShadow,Bt.spotLights.value=k.state.spot,Bt.spotLightShadows.value=k.state.spotShadow,Bt.rectAreaLights.value=k.state.rectArea,Bt.ltc_1.value=k.state.rectAreaLTC1,Bt.ltc_2.value=k.state.rectAreaLTC2,Bt.pointLights.value=k.state.point,Bt.pointLightShadows.value=k.state.pointShadow,Bt.hemisphereLights.value=k.state.hemi,Bt.directionalShadowMap.value=k.state.directionalShadowMap,Bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Bt.spotShadowMap.value=k.state.spotShadowMap,Bt.spotLightMatrix.value=k.state.spotLightMatrix,Bt.spotLightMap.value=k.state.spotLightMap,Bt.pointShadowMap.value=k.state.pointShadowMap,Bt.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=Yt,j.uniformsList=null,Yt}function Tc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=ja.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ac(A,B){const $=It.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ed(A,B,$,j,k){B.isScene!==!0&&(B=St),ie.resetTextureUnits();const ct=B.fog,vt=j.isMeshStandardMaterial?B.environment:null,At=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Rs,bt=(j.isMeshStandardMaterial?Fe:$e).get(j.envMap||vt),Vt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Bt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,xe=!!$.morphAttributes.color;let Ue=Mi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ue=M.toneMapping);const Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,we=Ee!==void 0?Ee.length:0,Ht=It.get(j),Pe=f.state.lights;if(wt===!0&&(Z===!0||A!==v)){const hn=A===v&&j.id===_;dt.setState(j,A,hn)}let de=!1;j.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Pe.state.version||Ht.outputColorSpace!==At||k.isBatchedMesh&&Ht.batching===!1||!k.isBatchedMesh&&Ht.batching===!0||k.isBatchedMesh&&Ht.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ht.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ht.instancing===!1||!k.isInstancedMesh&&Ht.instancing===!0||k.isSkinnedMesh&&Ht.skinning===!1||!k.isSkinnedMesh&&Ht.skinning===!0||k.isInstancedMesh&&Ht.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ht.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ht.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ht.instancingMorph===!1&&k.morphTexture!==null||Ht.envMap!==bt||j.fog===!0&&Ht.fog!==ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==Vt||Ht.vertexTangents!==Yt||Ht.morphTargets!==Bt||Ht.morphNormals!==re||Ht.morphColors!==xe||Ht.toneMapping!==Ue||Ht.morphTargetsCount!==we)&&(de=!0):(de=!0,Ht.__version=j.version);let Mn=Ht.currentProgram;de===!0&&(Mn=ha(j,B,k));let Qi=!1,yn=!1,Fs=!1;const Ie=Mn.getUniforms(),Cn=Ht.uniforms;if(Pt.useProgram(Mn.program)&&(Qi=!0,yn=!0,Fs=!0),j.id!==_&&(_=j.id,yn=!0),Qi||v!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ie.setValue(D,"projectionMatrix",A.projectionMatrix),Ie.setValue(D,"viewMatrix",A.matrixWorldInverse);const mn=Ie.map.cameraPosition;mn!==void 0&&mn.setValue(D,ut.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&Ie.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,yn=!0,Fs=!0)}if(k.isSkinnedMesh){Ie.setOptional(D,k,"bindMatrix"),Ie.setOptional(D,k,"bindMatrixInverse");const hn=k.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ie.setValue(D,"boneTexture",hn.boneTexture,ie))}k.isBatchedMesh&&(Ie.setOptional(D,k,"batchingTexture"),Ie.setValue(D,"batchingTexture",k._matricesTexture,ie),Ie.setOptional(D,k,"batchingIdTexture"),Ie.setValue(D,"batchingIdTexture",k._indirectTexture,ie),Ie.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ie.setValue(D,"batchingColorTexture",k._colorsTexture,ie));const Rn=$.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&lt.update(k,$,Mn),(yn||Ht.receiveShadow!==k.receiveShadow)&&(Ht.receiveShadow=k.receiveShadow,Ie.setValue(D,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Cn.envMap.value=bt,Cn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Cn.envMapIntensity.value=B.environmentIntensity),yn&&(Ie.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&nd(Cn,Fs),ct&&j.fog===!0&&ot.refreshFogUniforms(Cn,ct),ot.refreshMaterialUniforms(Cn,j,W,K,f.state.transmissionRenderTarget[A.id]),ja.upload(D,Tc(Ht),Cn,ie)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ja.upload(D,Tc(Ht),Cn,ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(D,"center",k.center),Ie.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ie.setValue(D,"normalMatrix",k.normalMatrix),Ie.setValue(D,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const hn=j.uniformsGroups;for(let mn=0,xo=hn.length;mn<xo;mn++){const Ci=hn[mn];ee.update(Ci,Mn),ee.bind(Ci,Mn)}}return Mn}function nd(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function id(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,B,$){const j=It.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),It.get(A.texture).__webglTexture=B,It.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const $=It.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const sd=D.createFramebuffer();this.setRenderTarget=function(A,B=0,$=0){R=A,S=B,E=$;let j=!0,k=null,ct=!1,vt=!1;if(A){const bt=It.get(A);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(bt.__hasExternalTextures)ie.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Bt=A.depthTexture;if(bt.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}const Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);const Yt=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?k=Yt[B][$]:k=Yt[B],ct=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?k=It.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?k=Yt[$]:k=Yt,C.copy(A.viewport),P.copy(A.scissor),U=A.scissorTest}else C.copy(et).multiplyScalar(W).floor(),P.copy(it).multiplyScalar(W).floor(),U=kt;if($!==0&&(k=sd),Pt.bindFramebuffer(D.FRAMEBUFFER,k)&&j&&Pt.drawBuffers(A,k),Pt.viewport(C),Pt.scissor(P),Pt.setScissorTest(U),ct){const bt=It.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,$)}else if(vt){const bt=B;for(let Vt=0;Vt<A.textures.length;Vt++){const Yt=It.get(A.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,Yt.__webglTexture,$,bt)}}else if(A!==null&&$!==0){const bt=It.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,$)}_=-1},this.readRenderTargetPixels=function(A,B,$,j,k,ct,vt,At=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){Pt.bindFramebuffer(D.FRAMEBUFFER,bt);try{const Vt=A.textures[At],Yt=Vt.format,Bt=Vt.type;if(!$t.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-j&&$>=0&&$<=A.height-k&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(B,$,j,k,Nt.convert(Yt),Nt.convert(Bt),ct))}finally{const Vt=R!==null?It.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(D.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,j,k,ct,vt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt)if(B>=0&&B<=A.width-j&&$>=0&&$<=A.height-k){Pt.bindFramebuffer(D.FRAMEBUFFER,bt);const Vt=A.textures[At],Yt=Vt.format,Bt=Vt.type;if(!$t.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(B,$,j,k,Nt.convert(Yt),Nt.convert(Bt),0);const xe=R!==null?It.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(D.FRAMEBUFFER,xe);const Ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jd(D,Ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(re),D.deleteSync(Ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){const j=Math.pow(2,-$),k=Math.floor(A.image.width*j),ct=Math.floor(A.image.height*j),vt=B!==null?B.x:0,At=B!==null?B.y:0;ie.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,vt,At,k,ct),Pt.unbindTexture()};const ad=D.createFramebuffer(),od=D.createFramebuffer();this.copyTextureToTexture=function(A,B,$=null,j=null,k=0,ct=null){ct===null&&(k!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=k,k=0):ct=0);let vt,At,bt,Vt,Yt,Bt,re,xe,Ue;const Ee=A.isCompressedTexture?A.mipmaps[ct]:A.image;if($!==null)vt=$.max.x-$.min.x,At=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Yt=$.min.y,Bt=$.isBox3?$.min.z:0;else{const Rn=Math.pow(2,-k);vt=Math.floor(Ee.width*Rn),At=Math.floor(Ee.height*Rn),A.isDataArrayTexture?bt=Ee.depth:A.isData3DTexture?bt=Math.floor(Ee.depth*Rn):bt=1,Vt=0,Yt=0,Bt=0}j!==null?(re=j.x,xe=j.y,Ue=j.z):(re=0,xe=0,Ue=0);const we=Nt.convert(B.format),Ht=Nt.convert(B.type);let Pe;B.isData3DTexture?(ie.setTexture3D(B,0),Pe=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),Pe=D.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),Pe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const de=D.getParameter(D.UNPACK_ROW_LENGTH),Mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Qi=D.getParameter(D.UNPACK_SKIP_PIXELS),yn=D.getParameter(D.UNPACK_SKIP_ROWS),Fs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bt);const Ie=A.isDataArrayTexture||A.isData3DTexture,Cn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Rn=It.get(A),hn=It.get(B),mn=It.get(Rn.__renderTarget),xo=It.get(hn.__renderTarget);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let Ci=0;Ci<bt;Ci++)Ie&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(A).__webglTexture,k,Bt+Ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(B).__webglTexture,ct,Ue+Ci)),D.blitFramebuffer(Vt,Yt,vt,At,re,xe,vt,At,D.DEPTH_BUFFER_BIT,D.NEAREST);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||It.has(A)){const Rn=It.get(A),hn=It.get(B);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,ad),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,od);for(let mn=0;mn<bt;mn++)Ie?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rn.__webglTexture,k,Bt+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rn.__webglTexture,k),Cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,ct,Ue+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,ct),k!==0?D.blitFramebuffer(Vt,Yt,vt,At,re,xe,vt,At,D.COLOR_BUFFER_BIT,D.NEAREST):Cn?D.copyTexSubImage3D(Pe,ct,re,xe,Ue+mn,Vt,Yt,vt,At):D.copyTexSubImage2D(Pe,ct,re,xe,Vt,Yt,vt,At);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Pe,ct,re,xe,Ue,vt,At,bt,we,Ht,Ee.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,ct,re,xe,Ue,vt,At,bt,we,Ee.data):D.texSubImage3D(Pe,ct,re,xe,Ue,vt,At,bt,we,Ht,Ee):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,re,xe,vt,At,we,Ht,Ee.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,re,xe,Ee.width,Ee.height,we,Ee.data):D.texSubImage2D(D.TEXTURE_2D,ct,re,xe,vt,At,we,Ht,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,de),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qi),D.pixelStorei(D.UNPACK_SKIP_ROWS,yn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fs),ct===0&&B.generateMipmaps&&D.generateMipmap(Pe),Pt.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,Pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Hn(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Tt=(i,t,e)=>Math.max(t,Math.min(e,i)),In=(i,t,e)=>i+(t-i)*e,ze=(i,t,e,n)=>In(i,t,1-Math.exp(-e*n)),Qe=(i,t)=>t[Math.floor(i()*t.length)],Me=i=>"R$ "+Number(i).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});function Se(i,t,e,{repeat:n=!0,srgb:s=!0,aniso:a=8}={}){const o=document.createElement("canvas");o.width=i,o.height=t;const r=o.getContext("2d");e(r,i,t);const c=new Cu(o);return s&&(c.colorSpace=xn),n&&(c.wrapS=c.wrapT=Qa),c.anisotropy=a,c.needsUpdate=!0,c}function wi(i,t,e,n,s=6e3,a=.08){for(let o=0;o<s;o++){const r=Math.floor(n()*255);i.fillStyle=`rgba(${r},${r},${r},${n()*a})`;const c=n()*2.2+.4;i.fillRect(n()*t,n()*e,c,c)}}function uo(i,t,e,n,s=18,a=.05){for(let o=0;o<s;o++){const r=n()*t,c=n()*e,l=20+n()*90,h=i.createRadialGradient(r,c,0,r,c,l);h.addColorStop(0,`rgba(20,18,14,${a+n()*a})`),h.addColorStop(1,"rgba(20,18,14,0)"),i.fillStyle=h,i.beginPath(),i.arc(r,c,l,0,Math.PI*2),i.fill()}}function fc(i,t=4,e=4,n=0,s=0){const a=i.attributes.uv,o=i.attributes.position,r=i.attributes.normal;for(let c=0;c<a.count;c++){const l=o.getX(c),h=o.getY(c),d=o.getZ(c),p=Math.abs(r.getX(c)),u=Math.abs(r.getZ(c)),x=p>u?d:l;a.setXY(c,x/t+n,(h-s)/e)}return a.needsUpdate=!0,i}function zh(i){const t=Math.floor(i)%24,e=Math.floor(i%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function vg(i){return{clear:"Céu limpo",cloudy:"Nublado",rain:"Chuva",storm:"Tempestade",fog:"Neblina"}[i]||i}const fo=[{id:"centro",name:"Centro — São Paulo",short:"Centro",color:"#f5c542"},{id:"paulista",name:"Avenida Paulista",short:"Paulista",color:"#ffd966"},{id:"copacabana",name:"Copacabana",short:"Copacabana",color:"#5ec8e5"},{id:"rocinha",name:"Morro da Rocinha",short:"Rocinha",color:"#ff8b5e"},{id:"jardins",name:"Jardins",short:"Jardins",color:"#8fd694"},{id:"interior",name:"Interior — Fazenda Boa Vista",short:"Interior",color:"#c7a76c"},{id:"porto",name:"Porto de Santos",short:"Porto",color:"#9aa7b5"},{id:"lagoa",name:"Lagoa Azul",short:"Lagoa",color:"#5e9ee5"}],yt=Hn(90210),ka=["#d9d2c5","#cfc4b2","#e3ddd2","#c9bda9","#b9b2a6","#e8e2d6","#c4b39a"];function Fl(i,t,e,n){const{cols:s=3,rows:a=4,wall:o,lit:r=!1,balcony:c=!0,style:l="res"}=n;i.fillStyle=o,i.fillRect(0,0,t,e),wi(i,t,e,yt,3200,.055),uo(i,t,e,yt,10,.035);const h=t/s,d=e/a;for(let p=0;p<a;p++){for(let u=0;u<s;u++){const x=u*h,g=p*d,m=h*(l==="modern"?.74:.52),f=d*(l==="modern"?.62:.5),y=x+(h-m)/2,w=g+d*.22;if(i.fillStyle="rgba(35,30,25,0.35)",i.fillRect(y-3,w-3,m+6,f+6),r){if(!(yt()>.55)){i.fillStyle="#1a1d20",i.fillRect(y,w,m,f);continue}const b=yt()>.25,S=i.createLinearGradient(y,w,y,w+f);b?(S.addColorStop(0,"#ffd79a"),S.addColorStop(1,"#ffad5a")):(S.addColorStop(0,"#cfe6ff"),S.addColorStop(1,"#7fb1d9")),i.fillStyle=S,i.fillRect(y,w,m,f),yt()>.5&&(i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(y,w,m*(.2+yt()*.5),f))}else{const M=i.createLinearGradient(y,w,y+m,w+f);M.addColorStop(0,"#7f99a8"),M.addColorStop(.35,"#33464f"),M.addColorStop(1,"#1d2b33"),i.fillStyle=M,i.fillRect(y,w,m,f),i.fillStyle="rgba(220,220,210,0.25)",i.fillRect(y+m/2-1,w,2,f),i.fillStyle="rgba(255,255,255,0.07)",i.beginPath(),i.moveTo(y,w+f*.75),i.lineTo(y+m*.6,w),i.lineTo(y+m*.8,w),i.lineTo(y,w+f),i.fill(),i.fillStyle="rgba(20,16,12,0.35)",i.fillRect(y,w+f,m+6,4)}c&&l!=="modern"&&p%2===0&&!r&&(i.fillStyle="rgba(40,38,34,0.5)",i.fillRect(x+h*.12,g+d*.75,h*.76,3),i.fillStyle="rgba(220,215,205,0.4)",i.fillRect(x+h*.12,g+d*.75-7,h*.76,2)),l==="res"&&!r&&yt()>.6&&(i.fillStyle="#b9b6ad",i.fillRect(y+m*.1,w+f+6,m*.3,9),i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(y+m*.12,w+f+8,m*.26,3))}l==="modern"&&!r&&(i.fillStyle="rgba(255,255,255,0.10)",i.fillRect(0,p*d,t,2))}}function Ha(i,t){const e=Se(512,512,s=>Fl(s,512,512,{style:i,wall:t,lit:!1})),n=Se(512,512,s=>Fl(s,512,512,{style:i,wall:"#000000",lit:!0}),{srgb:!0});return{map:e,em:n}}function Mg(i=0){return Se(512,192,(t,e,n)=>{const s=["#c62828","#1b5e20","#0d47a1","#ef6c00","#6a1b9a","#00838f"],a=s[i%s.length];t.fillStyle="#8f8a80",t.fillRect(0,0,e,n),wi(t,e,n,yt,900,.06),t.fillStyle="#1c1c1e",t.fillRect(6,8,e-12,n*.28),t.fillStyle=a,t.fillRect(10,12,e-20,n*.2),t.fillStyle="rgba(255,255,255,0.88)",t.font="bold 24px Arial";const o=["MERCADO","FARMÁCIA","PADARIA","LANCHONETE","ACADEMIA","BANCO"];t.textAlign="center",t.textBaseline="middle",t.fillText(o[i%o.length],e/2,n*.15);const r=n*.36,c=t.createLinearGradient(0,r,0,n);c.addColorStop(0,"#39525c"),c.addColorStop(.45,"#22343c"),c.addColorStop(1,"#151f25"),t.fillStyle=c,t.fillRect(14,r,e-28,n-r-10),t.fillStyle="rgba(190,220,235,0.16)",t.beginPath(),t.moveTo(20,n),t.lineTo(e*.42,r),t.lineTo(e*.55,r),t.lineTo(20,n-20),t.fill(),t.fillStyle="#22282c";for(let l=1;l<4;l++)t.fillRect(14+(e-28)*l/4-3,r,6,n-r-10);t.fillStyle="rgba(255,205,120,0.75)",t.fillRect(e-48,n*.5,30,n*.34),t.strokeStyle="rgba(0,0,0,0.4)",t.lineWidth=3,t.strokeRect(14,n*.42,e-28,n*.53),uo(t,e,n,yt,4,.045)})}function yg(){return Se(512,512,(i,t,e)=>{i.fillStyle="#2f3033",i.fillRect(0,0,t,e),wi(i,t,e,yt,16e3,.16);for(let n=0;n<34;n++){i.strokeStyle=`rgba(15,15,17,${.18+yt()*.25})`,i.lineWidth=.6+yt()*1.4,i.beginPath();let s=yt()*t,a=yt()*e;i.moveTo(s,a);for(let o=0;o<4;o++)s+=(yt()-.5)*60,a+=(yt()-.5)*60,i.lineTo(s,a);i.stroke()}for(let n=0;n<10;n++)i.fillStyle=`rgba(90,90,95,${.04+yt()*.05})`,i.fillRect(yt()*t,yt()*e,40+yt()*100,20+yt()*60)})}function wg(){return Se(512,512,(i,t,e)=>{i.fillStyle="#a7a49c",i.fillRect(0,0,t,e),wi(i,t,e,yt,12e3,.1);const n=4,s=t/n;i.strokeStyle="rgba(70,68,64,0.55)",i.lineWidth=2;for(let a=0;a<=n;a++)i.beginPath(),i.moveTo(a*s,0),i.lineTo(a*s,e),i.stroke(),i.beginPath(),i.moveTo(0,a*s),i.lineTo(t,a*s),i.stroke();for(let a=0;a<14;a++)i.fillStyle=`rgba(60,58,54,${.04+yt()*.08})`,i.beginPath(),i.arc(yt()*t,yt()*e,5+yt()*30,0,Math.PI*2),i.fill();uo(i,t,e,yt,6,.03)})}function zl(i=!1){return Se(512,512,(t,e,n)=>{t.fillStyle=i?"#3f5b2c":"#547a35",t.fillRect(0,0,e,n);for(let s=0;s<14e3;s++){const a=60+yt()*90;t.fillStyle=`rgba(${Math.floor(a*.55)},${Math.floor(a)},${Math.floor(a*.35)},${.25+yt()*.4})`,t.fillRect(yt()*e,yt()*n,1,1+yt()*3)}for(let s=0;s<30;s++)t.fillStyle=`rgba(40,60,25,${.04+yt()*.08})`,t.beginPath(),t.arc(yt()*e,yt()*n,10+yt()*50,0,Math.PI*2),t.fill()})}function Sg(){return Se(512,512,(i,t,e)=>{i.fillStyle="#d9c49a",i.fillRect(0,0,t,e);for(let n=0;n<2e4;n++){const s=170+yt()*70;i.fillStyle=`rgba(${s},${s*.92},${s*.75},${.25+yt()*.3})`,i.fillRect(yt()*t,yt()*e,1.4,1.4)}for(let n=0;n<26;n++)i.strokeStyle="rgba(150,125,90,0.12)",i.lineWidth=3+yt()*8,i.beginPath(),i.arc(yt()*t,yt()*e,30+yt()*80,0,Math.PI),i.stroke()})}function bg(){return Se(256,256,(i,t,e)=>{i.fillStyle="#ffffff",i.fillRect(0,0,t,e),wi(i,t,e,yt,5e3,.16),uo(i,t,e,yt,8,.05),i.strokeStyle="rgba(80,70,60,0.16)",i.lineWidth=2,i.beginPath(),i.moveTo(0,e*.7),i.lineTo(t*.4,e*.72),i.lineTo(t*.6,e*.68),i.lineTo(t,e*.73),i.stroke()})}function Eg(){return Se(256,256,(i,t,e)=>{i.fillStyle="#000",i.fillRect(0,0,t,e);for(let n=0;n<60;n++)yt()>.5||(i.fillStyle=yt()>.25?"#ffcf8a":"#a9d6ff",i.fillRect(yt()*t,yt()*e,3,4))})}function Tg(){const i=yg();i.repeat.set(1,1);const t=Ha("res",ka[0]),e=Ha("res",ka[2]),n=Ha("res",ka[4]),s=Ha("modern",ka[6]),a=[0,1,2,3,4,5].map(Mg),o=Se(512,512,(g,m,f)=>{const y=g.createLinearGradient(0,0,m,f);y.addColorStop(0,"#9fc3d8"),y.addColorStop(.4,"#4d7186"),y.addColorStop(1,"#2c4658"),g.fillStyle=y,g.fillRect(0,0,m,f),g.strokeStyle="rgba(15,30,38,0.65)",g.lineWidth=4;for(let w=0;w<=8;w++)g.beginPath(),g.moveTo(w*m/8,0),g.lineTo(w*m/8,f),g.stroke();for(let w=0;w<=12;w++)g.beginPath(),g.moveTo(0,w*f/12),g.lineTo(m,w*f/12),g.stroke();g.fillStyle="rgba(255,255,255,0.18)",g.beginPath(),g.moveTo(0,f),g.lineTo(m*.7,0),g.lineTo(m*.9,0),g.lineTo(0,f*.9),g.fill()}),r=Se(512,512,(g,m,f)=>{g.fillStyle="#000",g.fillRect(0,0,m,f);const y=m/8,w=f/12;for(let M=0;M<12;M++)for(let b=0;b<8;b++)yt()>.82&&(g.fillStyle="#bcd9ff",g.fillRect(b*y+4,M*w+4,y-8,w-8))}),c=bg(),l=zl(),h=Sg(),d=wg(),p=zl(!0),u={};u.road=new O({map:i,roughness:.82,metalness:.05,color:16777215}),u.roadWet=new O({map:i,roughness:.28,metalness:.45,color:12174023}),u.sidewalk=new O({map:d,roughness:.9,metalness:0}),u.curb=new O({color:13618372,roughness:.85}),u.grass=new O({map:l,roughness:.95}),u.grassDark=new O({map:p,roughness:.95}),u.sand=new O({map:h,roughness:1}),u.dirt=new O({color:9072459,roughness:1}),u.concrete=new O({color:12105133,roughness:.85}),u.concreteDark=new O({color:9210241,roughness:.85}),u.roof=new O({color:7170661,roughness:.9}),u.roofTile=new O({color:10181185,roughness:.95}),u.metal=new O({color:10133670,roughness:.4,metalness:.8}),u.metalDark=new O({color:3159354,roughness:.5,metalness:.7}),u.white=new O({color:15790057,roughness:.7}),u.marking=new O({color:15263450,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),u.yellow=new O({color:15250746,roughness:.65}),u.trunk=new O({color:5784628,roughness:.95}),u.palmTrunk=new O({color:9271902,roughness:.95}),u.leaf=new O({color:3497770,roughness:.9}),u.leafPalm=new O({color:4160049,roughness:.9,side:Te}),u.leafLight=new O({color:5078325,roughness:.9}),u.rock=new O({color:7830386,roughness:.95}),u.rockDark=new O({color:6054492,roughness:.95});const x=[t,e,n,s];return u.facades=x.map(({map:g,em:m})=>new O({map:g,emissiveMap:m,emissive:16777215,emissiveIntensity:0,vertexColors:!0,roughness:.75,metalness:.05})),u.glass=new O({map:o,emissiveMap:r,emissive:12572927,emissiveIntensity:0,roughness:.16,metalness:.85,color:10467785,envMapIntensity:1.5}),u.glassDark=new O({color:1846067,roughness:.15,metalness:.9}),u.stores=a.map(g=>new O({map:g,roughness:.5,metalness:.15})),u.plaster=new O({map:c,vertexColors:!0,roughness:.95}),u.favelaColors=[14264224,11125944,14730636,10465996,14137554,15261897,12558970,11585954],u.awningColors=[12597547,2600544,2719929,15965202,9323693,1482885,13849600],u.sign=(g,m="#0d47a1",f="#ffffff")=>new O({map:Se(512,160,(y,w,M)=>{y.fillStyle=m,y.fillRect(0,0,w,M),y.strokeStyle="rgba(255,255,255,0.35)",y.lineWidth=6,y.strokeRect(8,8,w-16,M-16),y.fillStyle=f,y.textAlign="center",y.textBaseline="middle",y.font="bold 64px Arial",y.fillText(g,w/2,M/2+4)},{repeat:!1}),roughness:.6}),u.graffiti=[0,1,2].map(g=>new O({map:Se(512,256,(m,f,y)=>{m.fillStyle=["#b04a3a","#557a9a","#c8a24a"][g],m.fillRect(0,0,f,y),m.globalAlpha=.9;for(let w=0;w<7;w++)m.strokeStyle=["#ffe066","#ffffff","#ff6b6b","#4ecdc4"][Math.floor(yt()*4)],m.lineWidth=8+yt()*22,m.beginPath(),m.moveTo(yt()*f,yt()*y),m.bezierCurveTo(yt()*f,yt()*y,yt()*f,yt()*y,yt()*f,yt()*y),m.stroke();m.globalAlpha=1,m.fillStyle="rgba(255,255,255,0.7)",m.font="bold 40px Arial",m.fillText(["PAZ","BRASIL","FAVELA"][g],20+yt()*200,y-20),wi(m,f,y,yt,1200,.08)}),roughness:.9})),u.windowLights=new Ze({map:Eg(),transparent:!0,blending:Vi,depthWrite:!1}),u.floorWood=new O({map:Se(512,512,(g,m,f)=>{g.fillStyle="#8b5e3c",g.fillRect(0,0,m,f);for(let y=0;y<f;y+=32)g.fillStyle=`rgba(60,32,14,${.25+yt()*.2})`,g.fillRect(0,y,m,3),g.fillStyle=`rgba(255,210,160,${.03+yt()*.05})`,g.fillRect(0,y+4,m,24);wi(g,m,f,yt,4e3,.06)}),roughness:.8}),u.floorTile=new O({map:Se(512,512,(g,m,f)=>{g.fillStyle="#e6e2d8",g.fillRect(0,0,m,f);const y=64;g.strokeStyle="rgba(100,98,90,0.45)",g.lineWidth=2;for(let w=0;w<=8;w++)g.beginPath(),g.moveTo(w*y,0),g.lineTo(w*y,f),g.stroke(),g.beginPath(),g.moveTo(0,w*y),g.lineTo(m,w*y),g.stroke();wi(g,m,f,yt,3e3,.04)}),roughness:.45}),u.wall=new O({color:15327956,roughness:.92}),u.wallBlue=new O({color:10336452,roughness:.92}),u.wallGreen=new O({color:11059107,roughness:.92}),u.counter=new O({color:3817285,roughness:.5}),u.wood=new O({color:8016947,roughness:.85}),u.fabric=new O({color:5205114,roughness:1}),u.fabricRed=new O({color:9190196,roughness:1}),u.tv=new O({color:658704,emissive:3828362,emissiveIntensity:.8,roughness:.2,metalness:.4}),u.glow=new Ze({color:16774102}),u}function Ag(){const i=new De(2400,32,16),t=new Zn({side:pn,depthWrite:!1,fog:!1,uniforms:{top:{value:new pt("#3a7bd5")},mid:{value:new pt("#bfd9ec")},bottom:{value:new pt("#e8d3b0")},sunDir:{value:new N(0,.4,-1)},sunColor:{value:new pt("#fff2cc")},sunIntensity:{value:1},night:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
      uniform vec3 sunDir; uniform vec3 sunColor; uniform float sunIntensity; uniform float night;
      varying vec3 vDir;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(bottom, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, top, smoothstep(0.16, 0.8, h));
        float sd = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 220.0) * sunIntensity * 7.0;
        col += sunColor * pow(sd, 6.0) * sunIntensity * 0.30;
        // horizon haze
        col += vec3(0.13, 0.10, 0.08) * pow(1.0 - h, 6.0) * (1.0 - night * 0.8);
        gl_FragColor = vec4(col, 1.0);
      }`}),e=new I(i,t);return e.frustumCulled=!1,e.renderOrder=-10,e}function Cg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},o={},r=i[0].morphTargetsRelative,c=new Ne;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let p=0;p<i.length;++p){const u=i[p].index;for(let x=0;x<u.count;++x)d.push(u.getX(x)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(const h in a){const d=Ol(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][p]);const x=Ol(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Ol(i){let t,e,n,s=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const o=new t(a),r=new ln(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let p=0,u=h.count;p<u;p++)for(let x=0;x<e;x++){const g=h.getComponent(p,x);r.setComponent(p+d,x,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(r.gpuType=s),r}const Kt=Array.from({length:11},(i,t)=>-600+t*120),Xr=16,Bl=4,Rg=748,Tn={x:8,z:640},ce={x:610,z:-70},Re={x:-330,z:340};function Je(i,t){const e=new pt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let a=0;a<n;a++)s[a*3]=e.r,s[a*3+1]=e.g,s[a*3+2]=e.b;return i.setAttribute("color",new ln(s,3)),i}function Wt(i,t,{cast:e=!0,receive:n=!0}={}){if(!i.length)return null;const s=Cg(i,!1);if(!s)return null;s.computeBoundingSphere();const a=new I(s,t);return a.castShadow=e,a.receiveShadow=n,a}function le(i,t,e,n,s,a,o,r=0,c=null,l=8){const h=new Y(t,e,n),d=new fe().compose(new N(s,a,o),new Yi().setFromAxisAngle(new N(0,1,0),r),new N(1,1,1));return h.applyMatrix4(d),fc(h,l,l),c!==null&&Je(h,c),i.push(h),h}function je(i,t,e,n,s,a=.02){const o=new Gt(t,e);return o.rotateX(-Math.PI/2),o.translate(n,a,s),i.push(o),o}function si(i,t){const e=(i-ce.x)/175,n=(t-ce.z)/205,s=e*e+n*n;return s>=1?0:50*Math.pow(1-s,1.35)}class Pg{constructor(t=40){this.cell=t,this.map=new Map}key(t,e){return t+","+e}add(t,e,n,s){const a=this.cell,o=Math.floor((t-n)/a),r=Math.floor((t+n)/a),c=Math.floor((e-s)/a),l=Math.floor((e+s)/a),h={x:t,z:e,hw:n,hd:s};for(let d=o;d<=r;d++)for(let p=c;p<=l;p++){let u=this.map.get(this.key(d,p));u||(u=[],this.map.set(this.key(d,p),u)),u.push(h)}}query(t,e,n=1){const s=this.cell,a=Math.floor((t-n)/s),o=Math.floor((t+n)/s),r=Math.floor((e-n)/s),c=Math.floor((e+n)/s),l=[],h=new Set;for(let d=a;d<=o;d++)for(let p=r;p<=c;p++){const u=this.map.get(this.key(d,p));if(u)for(const x of u)h.has(x)||(h.add(x),l.push(x))}return l}blocked(t,e,n=.4){for(const s of this.query(t,e,n+1))if(Math.abs(t-s.x)<s.hw+n&&Math.abs(e-s.z)<s.hd+n)return!0;return!1}resolve(t,e=.4){for(let n=0;n<2;n++)for(const s of this.query(t.x,t.z,e+1)){const a=t.x-s.x,o=t.z-s.z,r=s.hw+e-Math.abs(a),c=s.hd+e-Math.abs(o);r>0&&c>0&&(r<c?t.x+=Math.sign(a||1)*r:t.z+=Math.sign(o||1)*c)}return t}}function qr(i,t){return t>470&&i<470?"copacabana":i>440&&t>360?"porto":i>420&&t>-330&&t<190?"rocinha":i<-560?"interior":Math.hypot(i-Re.x,t-Re.z)<190?"lagoa":Math.abs(t)<150&&Math.abs(i)<430?"paulista":Math.abs(i)<300&&Math.abs(t)<300?"centro":"jardins"}function kl(i,t,e,n,s=.02){const a=new Gt(i,t);return a.rotateX(-Math.PI/2),a.translate(e,s,n),a}const un=Xr/2,mi=un+2;function Ig(i){const{scene:t,M:e}=i,n=Hn(77),s=new qt;s.name="streets",t.add(s);const a=[],o=[],r=[],c=[],l=[];for(const b of Kt)a.push(kl(Xr,1320,b,0,.02));for(const b of Kt)for(let S=0;S<Kt.length-1;S++){const E=Kt[S]+un,R=Kt[S+1]-un;a.push(kl(R-E,Xr,(E+R)/2,b,.019))}const h=Kt.length-1;for(let b=0;b<Kt.length;b++){const S=Kt[b];for(let E=0;E<h;E++){const R=Kt[E]+mi,_=Kt[E+1]-mi;for(const v of[-mi,mi])le(o,Bl,.16,_-R,S+v,.08,(R+_)/2,0,null,4);le(r,.3,.2,_-R,S-un+.1,.1,(R+_)/2),le(r,.3,.2,_-R,S+un-.1,.1,(R+_)/2)}}for(let b=0;b<Kt.length;b++){const S=Kt[b];for(let E=0;E<h;E++){const R=Kt[E]+mi,_=Kt[E+1]-mi;for(const v of[-mi,mi])le(o,_-R,.16,Bl,(R+_)/2,.08,S+v,0,null,4);le(r,_-R,.2,.3,(R+_)/2,.1,S-un+.1),le(r,_-R,.2,.3,(R+_)/2,.1,S+un-.1)}}const d=new I(new Gt(1080,3.2),new O({color:3042122,roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(-10,.145,647),s.add(d);for(let b=0;b<90;b++)je(c,2.2,.16,-530+b*12,647,.155);for(const b of Kt){const S=b===0||b===600;for(let E=-648;E<650;E+=11)Hl(E)||(je(c,.16,4.6,b-un+2.2,E,.06),je(c,.16,4.6,b+un-2.2,E,.06),je(S?l:c,.16,4.6,b,E+4,.061));for(const E of[-un+.55,un-.55])for(let R=-648;R<650;R+=24)je(c,.12,19,b+E,R,.06);for(let E=-648;E<650;E+=11)Hl(E)||(je(c,4.6,.16,E,b-un+2.2,.06),je(c,4.6,.16,E,b+un-2.2,.06),je(S?l:c,4.6,.16,E+4,b,.061));for(const E of[-un+.55,un-.55])for(let R=-648;R<650;R+=24)je(c,19,.12,R,b+E,.06)}for(const b of Kt)for(const S of Kt)for(let E=0;E<6;E++)je(c,.75,3.4,b-7+E*2.6,S-10.6,.065),je(c,.75,3.4,b-7+E*2.6,S+10.6,.065),je(c,3.4,.75,b-10.6,S-7+E*2.6,.065),je(c,3.4,.75,b+10.6,S-7+E*2.6,.065);for(let b=0;b<6;b++)je(c,.8,4,-10+b*2.6,616,.05),je(c,.8,4,150+b*2.6,616,.05);const p=Wt(a,e.road);p.receiveShadow=!0,p.name="asphalt",s.add(p);const u=Wt(o,e.sidewalk,{cast:!1});u&&(u.name="sidewalks",s.add(u));const x=Wt(r,e.curb,{cast:!1});x&&s.add(x);const g=Wt(c,e.marking,{cast:!1});g&&s.add(g);const m=Wt(l,e.yellow,{cast:!1});m&&s.add(m);const f=[];for(let b=0;b<40;b++){const S=new Ki(.45,10);S.rotateX(-Math.PI/2),S.translate(Kt[Math.floor(n()*11)]+(n()-.5)*6,.07,(n()-.5)*1100),f.push(S)}const y=new I(Wt(f,e.metalDark).geometry,e.metalDark);s.add(y),Lg(i,s);const w=[["AV. ATLÂNTICA",-60,612,0],["AV. PAULISTA",20,3,Math.PI/2],["RUA DAS PALMEIRAS",-120,603,0],["VELOCIDADE MÁX. 60",240,604,0],["PARE",-300,611,0]];for(const[b,S,E,R]of w){const _=e.sign(b,b==="PARE"?"#b3271e":"#155a8a"),v=new I(new Gt(3.4,1.06),_);v.position.set(S,2.5,E),v.rotation.y=R,s.add(v);const C=new I(new Ot(.05,.05,2.5,5),e.metal);C.position.set(S,1.25,E-.05),s.add(C)}const M=new I(new bi(880,920,64),e.grassDark);return M.rotation.x=-Math.PI/2,M.position.y=.001,s.add(M),i.streetGroup=s,s}function Hl(i){const t=(i%120+120)%120;return t<13||t>107}function Lg(i,t){const{M:e}=i,n=[],s=[],a=new De(.17,8,6),o=[];i.signals=[];const r=Hn(31);let c=0;for(const g of Kt)for(const m of Kt){const f=(g/120+m/120)%2===0?1:-1,y=g+9.2*f,w=m+9.2*f;n.push(new Ot(.09,.12,5.4,6).translate(y,2.7,w)),le(n,6.4,.12,.12,y-3.2*f,5.3,w);const M=y-6.2*f;le(s,.42,1.15,.34,M,5,w),le(s,.34,1.15,.42,y,4.7,w-6.2*f);const b={x:g,z:m,offset:r(),ns:"green",ew:"green"};i.signals.push(b);const S=[{axis:"ns",x:M,y:5,z:w+.21,id:c++},{axis:"ew",x:y+.21,y:4.7,z:w-6.2*f,id:c++}];for(const E of S)for(let R=0;R<3;R++)o.push({...E,light:R,y:E.y+.36-R*.36})}const l=Wt(n,e.metalDark);l&&t.add(l);const h=Wt(s,e.metalDark);h&&t.add(h);const d=new Ze({color:16777215}),p=new sa(a,d,o.length),u=new Le,x=[new pt(4853516),new pt(4864520),new pt(801300)];o.forEach((g,m)=>{u.position.set(g.x,g.y,g.z),u.updateMatrix(),p.setMatrixAt(m,u.matrix),p.setColorAt(m,x[g.light])}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.frustumCulled=!1,t.add(p),i.signalMesh=p,i.signalInstances=o,i.signalColors=x,i.signalBright=[new pt(16722458),new pt(16756762),new pt(2817882)],i.signalTimer=0,i.signalStateDirty=!0}function Dg(i,t){if(i.signalTimer+=t,i.signalTimer<.2)return;i.signalTimer=0;const e=performance.now()/1e3;let n=0;for(const s of i.signals){const a=(e*.052+s.offset)%1;s.ns=a<.45?"green":a<.53?"yellow":"red",s.ew=a<.53?"red":a<.95?"green":"yellow";for(let o=0;o<2;o++){const r=o===0?s.ns:s.ew;for(let c=0;c<3;c++){const h=c===(r==="red"?0:r==="yellow"?1:2)?i.signalBright[c]:i.signalColors[c];i.signalMesh.setColorAt(n++,h)}}}i.signalMesh.instanceColor&&(i.signalMesh.instanceColor.needsUpdate=!0)}function Ug(i,t){const{M:e}=i,n=[{x:-330,z:560,rot:0},{x:470,z:40,rot:Math.PI/2}];i.fuelSpots=[];for(const s of n){const a=new qt,o=new I(new Gt(34,24),e.concreteDark);o.rotation.x=-Math.PI/2,o.position.y=.03,a.add(o);const r=new I(new Y(30,1.2,18),new O({color:15790056,roughness:.5}));r.position.y=5.6,a.add(r);const c=new I(new Y(30.2,.35,18.2),new O({color:1931844,emissive:670240,emissiveIntensity:.4}));c.position.y=4.95,a.add(c);for(const[d,p]of[[-6,-5],[6,-5],[-6,5],[6,5]]){const u=new I(new Ot(.24,.24,5.4,6),e.white);u.position.set(d,2.7,p),a.add(u)}for(const[d,p,u]of[[0,-5,0],[0,5,Math.PI]]){const x=new qt,g=new I(new Y(2.6,.5,1.4),e.concrete);g.position.y=.25,x.add(g);const m=new I(new Y(1.4,2.1,.9),e.white);m.position.y=1.4,x.add(m);const f=new I(new Y(.7,.5,.06),new O({color:1714730,emissive:3115610,emissiveIntensity:.5}));f.position.set(0,1.9,.47),x.add(f),x.position.set(d,0,p),x.rotation.y=u,a.add(x),i.fuelSpots.push({x:s.x+d,z:s.z+p,world:i})}const l=new I(new Y(12,4,7),e.concrete);l.position.set(-16,2,0),a.add(l);const h=new I(new Gt(8,1.6),e.sign("POSTO BRASIL","#1d7a44"));h.position.set(-16,3.2,3.55),a.add(h),a.position.set(s.x,0,s.z),a.rotation.y=s.rot,t.add(a),i.addCollider(s.x-16,s.z,6,4)}}function Ng(i){const{scene:t,M:e,rng:n}=i,s=new qt;s.name="terrain",t.add(s);const a=new Gt(2600,2600,1,1);a.rotateX(-Math.PI/2),a.translate(0,-.06,0);const o=new I(a,e.grassDark);o.receiveShadow=!0,s.add(o);const r=e.sand.clone();r.map=e.sand.map.clone(),r.map.repeat.set(30,12),r.map.needsUpdate=!0;const c=new Gt(1080,104,1,1);c.rotateX(-Math.PI/2),c.translate(-10,.015,696);const l=new I(c,r);l.receiveShadow=!0,s.add(l);const h=new I(new Gt(1080,16),new O({color:11048046,roughness:.55,metalness:.15}));h.rotation.x=-Math.PI/2,h.position.set(-10,.02,738),s.add(h);const d=Se(512,512,(q,Q,et)=>{q.fillStyle="#c8b89a",q.fillRect(0,0,Q,et);for(let it=0;it<et;it+=32)q.fillStyle="rgba(80,65,45,0.30)",q.fillRect(0,it,Q,2);for(let it=0;it<Q;it+=128)q.fillStyle="rgba(80,65,45,0.16)",q.fillRect(it,0,2,et);for(let it=0;it<3e3;it++)q.fillStyle=`rgba(90,70,40,${n()*.06})`,q.fillRect(n()*Q,n()*et,2,2)});d.repeat.set(60,3);const p=new I(new Gt(1080,44),new O({map:d,roughness:.85}));p.rotation.x=-Math.PI/2,p.position.set(-10,.13,622),p.receiveShadow=!0,s.add(p);const u=new I(new Y(1080,.9,1.2),e.concrete);u.position.set(-10,.35,644.5),u.receiveShadow=!0,s.add(u),i.oceanMaterial=new Zn({uniforms:{time:{value:0},sunDir:{value:new N(-.4,.35,.6)},sunColor:{value:new pt("#ffe7b0")},day:{value:1},deep:{value:new pt("#0b4f6c")},shallow:{value:new pt("#2fa7b8")},sky:{value:new pt("#a9cfe0")}},vertexShader:`
      uniform float time;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 p = position;
        vec4 world = modelMatrix * vec4(p, 1.0);
        float w = sin(world.x * 0.05 + time * 1.1) * 0.35
                + sin(world.z * 0.08 + time * 0.8) * 0.25
                + sin((world.x + world.z) * 0.12 + time * 1.7) * 0.12;
        p.y += w;
        vWave = w;
        vWorld = vec3(world.x, p.y, world.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,fragmentShader:`
      uniform float time; uniform vec3 sunDir; uniform vec3 sunColor; uniform float day;
      uniform vec3 deep; uniform vec3 shallow; uniform vec3 sky;
      varying vec3 vWorld; varying float vWave;
      void main() {
        float shore = smoothstep(745.0, 900.0, vWorld.z);
        vec3 col = mix(shallow, deep, shore * 0.85);
        float n = sin(vWorld.x * 0.22 + time * 1.4) * sin(vWorld.z * 0.3 - time * 1.1);
        col += n * 0.025;
        // foam near the shore
        float foam = smoothstep(0.55, 0.95, sin(vWorld.z * 0.55 - time * 2.2 + sin(vWorld.x * 0.09) * 2.0) * 0.5 + 0.5);
        foam *= 1.0 - smoothstep(750.0, 785.0, vWorld.z);
        col = mix(col, vec3(0.93, 0.97, 0.96), foam * 0.7);
        // sun glitter
        vec3 v = normalize(cameraPosition - vWorld);
        vec3 nrm = normalize(vec3(0.0, 1.0, 0.0) + vec3(cos(vWorld.x * 0.35 + time), 0.0, sin(vWorld.z * 0.4 + time)) * 0.08);
        vec3 h = normalize(normalize(sunDir) + v);
        float spec = pow(max(dot(nrm, h), 0.0), 140.0) * 2.4;
        col += sunColor * spec * day;
        // fresnel sky reflection
        float fres = pow(1.0 - max(dot(nrm, v), 0.0), 3.0);
        col = mix(col, sky, fres * 0.55);
        col *= mix(0.16, 1.0, day);
        gl_FragColor = vec4(col, 1.0);
      }`});const x=new Gt(2800,1500,1,1);x.rotateX(-Math.PI/2);const g=new I(x,i.oceanMaterial);g.position.set(0,0,1450),g.receiveShadow=!1,s.add(g);const m=new Ki(104,48);m.rotateX(-Math.PI/2);const f=new O({color:2780016,roughness:.08,metalness:.55,transparent:!0,opacity:.94}),y=new I(m,f);y.position.set(Re.x,.04,Re.z),s.add(y);const w=new I(new bi(104,110,48),e.sand);w.rotation.x=-Math.PI/2,w.position.set(Re.x,.03,Re.z),s.add(w);const M=new Gt(520,620,52,62);M.rotateX(-Math.PI/2);const b=M.attributes.position;for(let q=0;q<b.count;q++){const Q=b.getX(q)+ce.x,et=b.getZ(q)+ce.z;b.setY(q,si(Q,et)+Math.sin(Q*.3)*Math.cos(et*.27)*.35)}M.computeVertexNormals();const S=e.grassDark.clone();S.color=new pt(9079402);const E=new I(M,S);E.position.set(ce.x,.02,ce.z),E.receiveShadow=!0,s.add(E);const R=[[-700,-980,360,260,4873796],[-180,-1080,460,330,4150080],[380,-1020,420,300,4610881],[860,-900,400,280,4215870],[-1150,-500,380,240,4939590],[1180,-200,420,260,4281661],[-1250,500,400,210,4873796],[-900,950,350,180,4873284]];for(const[q,Q,et,it,kt]of R){const gt=new kn(et,it,9,4),wt=gt.attributes.position;for(let ut=0;ut<wt.count;ut++){const Ct=wt.getY(ut);if(Math.abs(Ct)<it/2-1){const St=1+Math.sin(wt.getX(ut)*.05+wt.getZ(ut)*.04)*.12;wt.setX(ut,wt.getX(ut)*St),wt.setZ(ut,wt.getZ(ut)*St)}}gt.computeVertexNormals();const Z=new O({color:kt,roughness:1,flatShading:!0}),nt=new I(gt,Z);nt.position.set(q,it/2-4,Q),nt.rotation.y=n()*Math.PI,s.add(nt)}const _=new I(new kn(230,250,12,4),new O({color:4086330,roughness:1,flatShading:!0}));_.position.set(-430,120,-840),_.rotation.y=.4,s.add(_);const v=new qt,C=new O({color:15328988,roughness:.5,emissive:6974048,emissiveIntensity:.08}),P=new I(new Y(16,10,16),C);P.position.y=250,v.add(P);const U=new I(new Ot(3.4,7.5,26,10),C);U.position.y=268,v.add(U);const F=new I(new Y(34,3.2,4),C);F.position.y=281,v.add(F);const H=new I(new De(3,10,8),C);H.position.y=286,v.add(H),v.position.set(-430,0,-840),s.add(v);const G=new O({color:7699317,roughness:.85,flatShading:!0}),K=new I(new De(95,14,10),G);K.scale.set(1,1.35,1),K.position.set(900,60,800),s.add(K);const W=new I(new De(70,12,9),G);return W.scale.set(.85,1.5,.8),W.position.set(1040,45,730),s.add(W),Fg(i,s,e),zg(i,s),Og(i,s),Bg(i,s),kg(i,s),Hg(i,s),i.buildFavela(s),i.terrain=s,s}function Fg(i,t,e,n){const o=new O({color:13223355,roughness:.75}),r=new O({color:4160050,roughness:.95}),c=new I(new Ki(46,32),r);c.rotation.x=-Math.PI/2,c.position.set(300,.1,-300),c.receiveShadow=!0,t.add(c);const l=new Ot(62,66,16,40,1,!0),h=new I(l,o);h.position.set(300,8,-300),h.material.side=Te,t.add(h);const d=new I(new bi(52,70,40),new O({color:15263454,roughness:.6,side:Te}));d.rotation.x=-Math.PI/2,d.position.set(300,17.5,-300),t.add(d);const p=new I(new Ot(70,70,4,40,1,!0),e.concrete);p.position.set(300,2,-300),p.material=e.concrete.clone(),p.material.side=Te,t.add(p);for(let u=0;u<4;u++){const x=u*Math.PI/2+Math.PI/4,g=new I(new Ot(.7,1,40,6),e.metal);g.position.set(300+Math.cos(x)*64,20,-300+Math.sin(x)*64),t.add(g);const m=new I(new Y(8,4,1),new O({color:14540253,emissive:16774096,emissiveIntensity:.4}));m.position.set(300+Math.cos(x)*64,41,-300+Math.sin(x)*64),m.lookAt(300,0,-300),t.add(m)}for(let u=0;u<16;u++){const x=u/16*Math.PI*2;i.addCollider(300+Math.cos(x)*62,-300+Math.sin(x)*62,8,8)}}function zg(i,t){const{M:e,rng:n}=i,s=(M,b,S,E)=>i.addCollider(M,b,S,E),a=[[-880,-120,220,150,7179066],[-880,90,220,130,9083466],[-760,240,120,80,8219194]];for(const[M,b,S,E,R]of a){const _=new Gt(S,E,1,12);_.rotateX(-Math.PI/2);const v=new I(_,new O({color:R,roughness:1}));v.position.set(M,.01,b),v.receiveShadow=!0,t.add(v);for(let C=-Math.floor(E/8);C<E/8;C++){const P=new I(new Gt(S,.5),new O({color:5138988,roughness:1}));P.rotation.x=-Math.PI/2,P.position.set(M,.03,b+C*8),t.add(P)}}const o=new I(new Gt(90,700),e.dirt);o.rotation.x=-Math.PI/2,o.position.set(-720,.02,120),t.add(o);const r=new qt,c=new I(new Y(22,9,14),new O({color:15130056,roughness:.9}));c.position.y=4.5,r.add(c);const l=new I(new kn(16,6,4),e.roofTile);l.position.y=12,l.rotation.y=Math.PI/4,l.scale.z=.7,r.add(l);const h=new I(new Y(24,.5,6),e.wood);h.position.set(0,3.2,9.5),r.add(h);for(let M=0;M<4;M++){const b=new I(new Ot(.3,.3,3.2,5),e.wood);b.position.set(-10+M*6.6,1.6,11.5),r.add(b)}r.position.set(-900,0,360),r.rotation.y=.15,t.add(r),s(-900,360,12,8);const d=new qt,p=new I(new Y(30,12,20),new O({color:9322290,roughness:.9}));p.position.y=6,d.add(p);const u=new I(new Ot(15,15,20,3),new O({color:7222314,roughness:.9}));u.rotation.z=Math.PI/2,u.rotation.y=Math.PI/2,u.position.y=16,d.add(u);const x=new I(new Y(6,8,.3),e.wood);x.position.set(0,4,10.1),d.add(x),d.position.set(-1e3,0,250),t.add(d),s(-1e3,250,15,10);for(let M=0;M<2;M++){const b=new I(new Ot(5,5,20,14),new O({color:12104613,roughness:.5,metalness:.4}));b.position.set(-960+M*13,10,210),t.add(b);const S=new I(new De(5,10,6,0,Math.PI*2,0,Math.PI/2),e.metal);S.position.set(-960+M*13,20,210),t.add(S)}const g=[],m=new Ot(.14,.16,1.5,5).translate(0,.75,0);for(let M=0;M<140;M++){const b=-1150+M*5;g.push(m.clone().translate(b,0,180))}const f=Wt(g,e.wood,{cast:!1});f&&t.add(f);const y=new I(new Ot(1,2.4,20,8),e.metalDark);y.position.set(-820,10,300),t.add(y);const w=new qt;for(let M=0;M<4;M++){const b=new I(new Y(1.4,12,.3),e.white);b.position.y=6,b.rotation.z=M*Math.PI/2;const S=new qt;S.rotation.z=M*Math.PI/2,S.add(b),w.add(S)}w.position.set(-820,22,300),t.add(w),i.farmWindmill=w}function Og(i,t){const{M:e}=i,n=(f,y,w,M)=>i.addCollider(f,y,w,M),s=new I(new Gt(420,420),e.concreteDark);s.rotation.x=-Math.PI/2,s.position.set(-900,.03,-560),t.add(s);const a=new I(new Gt(50,360),e.road);a.rotation.x=-Math.PI/2,a.position.set(-880,.05,-560),t.add(a);const o=[];for(let f=0;f<20;f++)je(o,1.4,12,-880,-720+f*17,.06);je(o,18,4,-880,-375,.06);const r=Wt(o,e.marking,{receive:!1});r&&t.add(r);const c=new qt,l=new I(new Y(48,14,34),new O({color:9080984,roughness:.6,metalness:.3}));l.position.y=7,c.add(l);const h=new I(new Ot(17,17,48,12,1,!1,0,Math.PI),e.metal);h.rotation.z=Math.PI/2,h.rotation.y=Math.PI/2,h.position.y=14,h.scale.y=.3,c.add(h),c.position.set(-740,0,-500),t.add(c),n(-740,-500,24,17);const d=new qt,p=new I(new Ot(3,4,26,8),e.concrete);p.position.y=13,d.add(p);const u=new I(new Ot(7,6,5,8),e.glassDark);u.position.y=28,d.add(u);const x=new I(new Ot(7.6,7.6,1,8),e.metal);x.position.y=31,d.add(x),d.position.set(-660,0,-440),t.add(d),n(-660,-440,7,7);const g=Gl(e);g.position.set(-770,.1,-620),g.rotation.y=Math.PI,t.add(g);const m=Gl(e);m.scale.setScalar(.9),m.position.set(-960,.1,-460),m.rotation.y=.4,t.add(m),i.airportPlanes=[g,m]}function Gl(i){const t=new qt,e=new O({color:15921902,roughness:.35,metalness:.4}),n=new I(new Ot(2.6,2.6,30,12),e);n.rotation.z=Math.PI/2,n.position.y=4,t.add(n);const s=new I(new De(2.7,12,8,0,Math.PI*2,0,Math.PI/2),e);s.rotation.z=-Math.PI/2,s.position.set(15,4,0),t.add(s);const a=new I(new Y(4,.7,34),e);a.position.set(0,4,0),t.add(a);const o=new I(new Y(.6,8,10),e);o.position.set(-13,8,0),t.add(o);const r=new I(new Y(5,.6,5),e);r.position.set(-14,12,0),t.add(r);const c=new O({color:2895667,roughness:.5,metalness:.6});for(const h of[-7,7]){const d=new I(new Ot(1.3,1.3,6,10),c);d.rotation.z=Math.PI/2,d.position.set(1,1.6,h),t.add(d)}const l=new I(new Y(4,1.4,3.4),i.glassDark);return l.position.set(13,5,0),t.add(l),t}function Bg(i,t){const{M:e,rng:n}=i,s=(w,M,b,S)=>i.addCollider(w,M,b,S),a=new I(new Gt(420,330),e.concreteDark);a.rotation.x=-Math.PI/2,a.position.set(700,.04,545),t.add(a);const o=[11747374,2912930,14262827,4098642,9080723,7031434],r=[];for(let w=0;w<44;w++){const M=540+w%8*22,b=420+Math.floor(w/8)*36,S=4+Math.floor(n()*4)*2.6,E=o[Math.floor(n()*o.length)];le(r,12.2,S,2.6,M,S/2+.1,b,0,E,6),s(M,b,6.2,1.5)}const c=Wt(r,new O({vertexColors:!0,roughness:.72,metalness:.18}));c&&(c.castShadow=!0,c.receiveShadow=!0,t.add(c));for(const[w,M,b,S]of[[560,620,70,30],[680,620,60,30]]){const E=new I(new Y(b,14,S),new O({color:10133666,roughness:.8,metalness:.2}));E.position.set(w,7,M),t.add(E),s(w,M,b/2,S/2)}const l=new qt,h=e.metalDark;for(const w of[-8,8])for(const M of[-8,8]){const b=new I(new Y(1.4,46,1.4),h);b.position.set(w,23,M),l.add(b)}const d=new I(new Y(60,2,2),h);d.position.set(10,46,0),l.add(d);const p=new I(new Y(4,3,4),e.yellow);p.position.set(0,40,0),l.add(p),l.position.set(640,0,680),t.add(l);const u=new qt,x=new I(new Y(150,16,30),new O({color:8006178,roughness:.8}));x.position.y=4,u.add(x);const g=new I(new Y(146,2,26),e.metalDark);g.position.y=12.5,u.add(g);for(let w=0;w<6;w++){const M=new I(new Y(18,10,20),new O({color:o[w%o.length],roughness:.8}));M.position.set(-55+w*20,18,0),u.add(M)}const m=new I(new Y(18,22,24),e.white);m.position.set(60,23,0),u.add(m),u.position.set(760,0,800),t.add(u);const f=new I(new Ot(2.2,3.2,26,10),e.white);f.position.set(880,13,640),t.add(f);const y=new I(new Ot(3,3,5,10),new O({color:12597547,emissive:16733491,emissiveIntensity:.7}));y.position.set(880,28,640),t.add(y)}function kg(i,t){const{M:e,rng:n}=i;for(const[w,M,b]of[[-180,660,"QUIOSQUE DO ZÉ"],[90,662,"ÁGUA DE COCO"],[320,660,"AÇAÍ DA PRAIA"]]){const S=new qt,E=new I(new Y(9,3.2,6),new O({color:15787727,roughness:.8}));E.position.y=1.6,S.add(E);const R=new I(new Y(10.4,.3,7.2),new O({color:3046735,roughness:.7}));R.position.y=3.5,S.add(R);const _=new I(new Y(8,1.1,1),e.wood);_.position.set(0,1.1,3.2),S.add(_);const v=e.sign(b.split(" ")[0],"#1f6b46"),C=new I(new Gt(6,1.6),v);C.position.set(0,2.7,3.05),S.add(C),S.position.set(w,.15,M),t.add(S),i.addCollider(w,M,4.5,3)}const s=[14241597,3112888,15250746,4168282,15262418],a=[],o=[],r=[];for(let w=0;w<26;w++){const M=-390+w*30+(n()-.5)*10,b=676+n()*40,S=s[Math.floor(n()*s.length)],E=new Ot(.06,.06,2.6,5).translate(M,1.3,b);a.push(E);const R=new kn(2.4,1.1,8).translate(M,2.7,b);Je(R,S),o.push(R);for(let _=0;_<2;_++)le(r,.7,.7,1.6,M+(_?1.4:-1.4),.35,b+1,0,S)}const c=Wt(a,e.metal);c&&t.add(c);const l=new O({vertexColors:!0,roughness:.9,side:Te}),h=Wt(o,l);h&&t.add(h);const d=new O({vertexColors:!0,roughness:.85}),p=Wt(r,d);p&&t.add(p);const u=new qt;for(const w of[-6,6]){const M=new I(new Ot(.12,.12,3,6),e.metal);M.position.set(w,1.5,0),u.add(M)}const x=new Ze({color:15658734,transparent:!0,opacity:.5,side:Te}),g=new I(new Gt(12,1),x);g.position.y=2.3,u.add(g),u.position.set(-250,.2,700),u.rotation.y=.3,t.add(u);const m=new I(new Gt(64,36),new O({color:7309904,roughness:1}));m.rotation.x=-Math.PI/2,m.position.set(-70,.03,690),t.add(m);const f=[];for(const[w,M,b,S]of[[-70,708,64,.4],[-70,672,64,.4],[-102,690,.4,36],[-38,690,.4,36],[-70,690,.4,36]])je(f,b,S,w,M,.045);const y=Wt(f,e.marking);y&&t.add(y);for(const w of[-101,-39]){const M=new qt;for(const S of[-4,4]){const E=new I(new Ot(.1,.1,2.6,6),e.white);E.position.set(0,1.3,S),M.add(E)}const b=new I(new Ot(.1,.1,8,6),e.white);b.rotation.x=Math.PI/2,b.position.y=2.6,M.add(b),M.position.set(w,.1,690),t.add(M)}i.footballSpot={x:-70,z:690};for(const w of[-150,50,250]){const M=new I(new Ot(.1,.1,2.4,6),e.metal);M.position.set(w,1.4,655),t.add(M);const b=new I(new De(.25,6,6),e.metal);b.position.set(w,2.6,655),t.add(b)}}function Hg(i,t){const{M:e}=i,n=new I(new Y(8,.5,90),e.wood);n.position.set(150,.5,790),n.receiveShadow=!0,t.add(n);for(let s=0;s<12;s++)for(const a of[-3.5,3.5]){const o=new I(new Ot(.18,.18,6,5),e.wood);o.position.set(150+a,-2,750+s*7),t.add(o)}for(const s of[0,88]){const a=new I(new Y(8,.08,.08),e.metal);a.position.set(150,1.6,790+s),t.add(a)}i.fishingSpot={x:150,z:832}}function Gg(i,t){const{M:e}=i,n=Hn(4242),s=[],a=[],o=[],r=[],c=[],l=[],h=[],d=[],p=(q,Q,et)=>{for(const it of d)if(Math.hypot(it.x-q,it.z-Q)<(it.r+et)*.88)return!1;return!0};let u=0;for(;d.length<300&&u<5e3;){u++;const q=n()*Math.PI*2,Q=Math.sqrt(n())*.94,et=ce.x+Math.cos(q)*Q*168,it=ce.z+Math.sin(q)*Q*198,kt=si(et,it);if(kt<2.2)continue;const gt=5+n()*5.5,wt=5+n()*5.5,Z=3+n()*4.5;if(!p(et,it,Math.max(gt,wt)*.55))continue;d.push({x:et,z:it,r:Math.max(gt,wt)*.55});const nt=e.favelaColors[Math.floor(n()*e.favelaColors.length)],ut=n()>.72?2:1;for(let Ct=0;Ct<ut;Ct++){const St=kt+Ct*Z;le(s,gt*(1-Ct*.04),Z,wt*(1-Ct*.04),et,St+Z/2,it,0,nt,4);const oe=Math.min(1.8,gt*.3),Ge=1.1,D=n()>.5?1:-1;le(o,oe,Ge,.12,et+D*(gt*.22),St+Z*.58,it+wt/2*(1-Ct*.04)+.03,0,1712680,2),le(o,oe,Ge,.12,et-D*(gt*.2),St+Z*.55,it-wt/2+.03,0,1712680,2),n()>.35&&le(r,.95,2.05,.1,et-gt*.25,St+1.05,it+wt/2+.04,0,5913896,2),n()>.78&&le(c,1.1,.8,1.1,et+gt*.25,St+Z+.4,it-wt*.2,0,6262702,2),n()>.85&&le(l,.06,2.4,.06,et-gt*.2,St+Z+1.2,it,0,2829099,2)}le(a,gt*1.04,.22,wt*1.04,et,kt+Z*ut+.11,it,0,n()>.6?9406845:10181185,4),le(a,gt*.35,.3,wt*.35,et+gt*.2,kt+Z*ut+.32,it-wt*.2,0,7827816,3),le(h,1.3,.28,1.1,et,kt+.14,it+wt/2+.8,0,10656912,2),le(h,1.3,.14,.9,et,kt+.07,it+wt/2+1.7,0,9406845,2),i.addCollider(et,it,gt/2,wt/2)}const x=Wt(s,e.plaster),g=Wt(a,new O({vertexColors:!0,roughness:.9})),m=Wt(o,new O({vertexColors:!0,roughness:.35,metalness:.4})),f=Wt(r,new O({vertexColors:!0,roughness:.9})),y=Wt(c,new O({vertexColors:!0,roughness:.55})),w=Wt(l,new O({vertexColors:!0,metalness:.6})),M=Wt(h,new O({vertexColors:!0,roughness:.9}));for(const q of[x,g,m,f,y,w,M])q&&t.add(q);const b=[];for(let q=0;q<44;q++){const Q=q/44,et=ce.x+30-Q*22,it=ce.z+150-Q*250,kt=si(et,it);le(b,4.2,.25,2.4,et,kt+.12,it,0,12170150,3)}const S=Wt(b,new O({vertexColors:!0,roughness:.95}));S&&t.add(S);const E=[];for(let q=0;q<16;q++){const Q=n()*Math.PI*2,et=ce.x+Math.cos(Q)*(120+n()*60),it=ce.z+Math.sin(Q)*(150+n()*60),kt=si(et,it);if(kt>24)continue;const gt=new Gt(7+n()*5,3+n()*2);gt.rotateY(Q+Math.PI),gt.translate(et,kt+2,it),E.push(gt)}if(E.length){const q=new I(Wt(E,e.graffiti[0]).geometry,e.graffiti[0]);t.add(q)}const R=[],_=[];for(let q=0;q<34;q++){const Q=ce.x-150+n()*320,et=ce.z-180+n()*380,it=si(Q,et)+7+n()*4;_.push(new N(Q,it,et))}for(let q=0;q<_.length-1;q++){const Q=_[q],et=_[(q+1)%_.length];for(let it=0;it<4;it++)R.push(Q.x,Q.y,Q.z,et.x,et.y-it*.15,et.z)}const v=new Ne;v.setAttribute("position",new me(R,3));const C=new Au(v,new Eh({color:1579032,transparent:!0,opacity:.8}));t.add(C);const P=[];for(let q=0;q<160;q++){const Q=d[Math.floor(n()*d.length)];Q&&P.push(Q.x+(n()-.5)*4,si(Q.x,Q.z)+2+n()*5,Q.z+(n()-.5)*4)}const U=new Ne;U.setAttribute("position",new me(P,3));const F=Se(64,64,(q,Q,et)=>{const it=q.createRadialGradient(Q/2,et/2,0,Q/2,et/2,Q/2);it.addColorStop(0,"rgba(255,220,150,1)"),it.addColorStop(.35,"rgba(255,170,70,0.7)"),it.addColorStop(1,"rgba(255,150,50,0)"),q.fillStyle=it,q.fillRect(0,0,Q,et)},{repeat:!1}),H=new aa({map:F,color:16761978,size:4.5,transparent:!0,opacity:0,depthWrite:!1,blending:Vi,sizeAttenuation:!0}),G=new oo(U,H);t.add(G),i.favelaLights=H;const K=e.sign("ROCINHA","#c0392b"),W=new I(new Gt(18,5),K);W.position.set(ce.x-128,si(ce.x-128,ce.z+120)+7,ce.z+120),W.rotation.y=Math.PI/2.4,t.add(W)}const Za=[{kind:"mercado",name:"Mercado Popular",sign:"MERCADO",color:"#1b5e20",store:0,h:9,depth:20},{kind:"farmacia",name:"Farmácia Bem Estar",sign:"FARMÁCIA",color:"#0d47a1",store:1,h:10,depth:18},{kind:"padaria",name:"Padaria Pão de Ouro",sign:"PADARIA",color:"#ef6c00",store:2,h:8,depth:20},{kind:"lanchonete",name:"Lanchonete do Zé",sign:"LANCHONETE",color:"#c62828",store:3,h:9,depth:18},{kind:"academia",name:"Academia Corpo Carioca",sign:"ACADEMIA",color:"#6a1b9a",store:4,h:11,depth:20},{kind:"banco",name:"Banco Verde",sign:"BANCO VERDE",color:"#00695c",store:5,h:12,depth:20},{kind:"loja",name:"Loja Carioca",sign:"LOJA CARIOCA",color:"#ad1457",store:3,h:9,depth:18},{kind:"restaurante",name:"Restaurante Sabor Brasil",sign:"RESTAURANTE",color:"#e65100",store:0,h:10,depth:20},{kind:"delegacia",name:"12ª Delegacia de Polícia",sign:"DELEGACIA",color:"#283593",store:2,h:12,depth:20},{kind:"hospital",name:"Hospital Copa",sign:"HOSPITAL",color:"#b71c1c",store:1,h:15,depth:22},{kind:"hotel",name:"Hotel Atlântico",sign:"HOTEL",color:"#4e342e",store:4,h:18,depth:22},{kind:"oficina",name:"Oficina do Baiano",sign:"OFICINA",color:"#37474f",store:5,h:8,depth:20}],Zs=[{id:"cristo",name:"Cristo Redentor",x:-430,z:-840,icon:"⛪"},{id:"pao",name:"Pão de Açúcar",x:900,z:800,icon:"⛰️"},{id:"torre",name:"Torre Brasil",x:60,z:-60,icon:"🏙️"},{id:"estadio",name:"Estádio do Maracanã",x:300,z:-300,icon:"🏟️"},{id:"rocinha",name:"Morro da Rocinha",x:610,z:-70,icon:"🏘️"},{id:"porto",name:"Porto de Santos",x:700,z:545,icon:"⚓"},{id:"praia",name:"Praia de Copacabana",x:0,z:690,icon:"🏖️"},{id:"lagoa",name:"Lagoa Azul",x:Re.x,z:Re.z,icon:"🌳"},{id:"fazenda",name:"Fazenda Boa Vista",x:-900,z:360,icon:"🌾"},{id:"aeroporto",name:"Aeroporto de Vila Brasil",x:-900,z:-560,icon:"✈️"},{id:"casa",name:"Sua Kitnet",x:252,z:588,icon:"🏠"}];function Ni(i,t,e,n,s,a,o,r=null,c=12,l=12,h=0){const d=new Y(t,e,n);return d.translate(s,a+e/2,o),fc(d,c,l,0,h),r!==null&&Je(d,r),i.push(d),d}function tr(i,t,e=20,n=34){const s=[];let a=t;for(;a>n;){const o=e+i()*(n-e);if(a-o<e*.7){s.push(a),a=0;break}s.push(o),a-=o}return a>3&&s.push(a),s}function Vg(i){const{scene:t,M:e}=i,n=Hn(1979),s=new qt;s.name="city",t.add(s);const a=[[],[],[],[]],o=[],r=[[],[],[],[],[],[]],c=[],l=[],h=[],d=[],p=(S,E)=>E>555&&S>-330&&S<330,u=(S,E)=>Math.hypot(S-ce.x,E-ce.z)<190||S>450&&E>350||Math.hypot(S-Re.x,E-Re.z)<150||S>220&&S<380&&E>-380&&E<-220||Math.abs(S-60)<70&&Math.abs(E+60)<70,x={centro:()=>32+Math.pow(n(),2)*118,paulista:()=>44+Math.pow(n(),2)*118,copacabana:()=>22+n()*48,jardins:()=>13+n()*32,lagoa:()=>10+n()*14,porto:()=>9+n()*6,rocinha:()=>10+n()*12,interior:()=>8+n()*8};function g(S,E,R,_,v,C,P=!0){let U=x[C]();n()>.9&&(U*=1.25),U=Math.max(7,U);const F=4.6,H=(C==="centro"||C==="paulista")&&n()<.42&&U>35,G=H?-1:C==="centro"||C==="paulista"?n()<.35?3:Math.floor(n()*3):n()<.22?3:Math.floor(n()*3),K=[16777215,16183268,15656923,16777215][G>=0?G:0],W=[15261904,14208440,13616822][Math.floor(n()*3)];if(P){const gt=Math.floor(n()*6),wt=new Y(R,F,_);wt.translate(S,F/2,E),fc(wt,10,F),r[gt].push(wt)}else Ni(a[0],R,F,_,S,0,E,W);if(U>62){const gt=U*.58,wt=U-gt,Z=R*.78,nt=_*.78;H?(Ni(o,R,gt,_,S,F,E,null,8,12,F),Ni(o,Z,wt,nt,S,F+gt,E,null,8,12,F+gt)):(Ni(a[G],R,gt,_,S,F,E,K,12,12,F),Ni(a[G],Z,wt,nt,S,F+gt,E,K,12,12,F+gt)),le(c,Z+.5,.5,nt+.5,S,F+U+.25,E,0,7301730,3),U>90&&le(d,.35,9,.35,S,F+U+4.5,E,0,11579568,2)}else{H?Ni(o,R,U-F,_,S,F,E,null,8,12,F):Ni(a[G],R,U-F,_,S,F,E,K,12,12,F),le(c,R+.4,.45,_+.4,S,F+(U-F)+.22,E,0,7301730,3);const gt=.7;le(c,R,gt,.25,S,F+U-F+gt/2,E+_/2,0,9078140,2),le(c,R,gt,.25,S,F+U-F+gt/2,E-_/2,0,9078140,2)}const q=F+U;if(U<70&&(n()>.4&&le(d,2+n()*2.5,.9,1.6,S+(n()-.5)*R*.5,q+.6,E+(n()-.5)*_*.5,0,11776684,2),n()>.55)){const gt=new Ot(.9,.9,1.6,8);gt.translate(S+(n()-.5)*R*.4,q+.9,E+(n()-.5)*_*.4),h.push(gt)}let Q=S,et=E,it=R,kt=0;if(v==="south"&&(et=E+_/2+.7,it=R*.86),v==="north"&&(et=E-_/2-.7,it=R*.86),v==="east"&&(Q=S+R/2+.7,it=_*.86,kt=Math.PI/2),v==="west"&&(Q=S-R/2-.7,it=_*.86,kt=Math.PI/2),P&&n()>.18){const gt=e.awningColors[Math.floor(n()*e.awningColors.length)];le(l,it,.16,1.5,Q,3.55,et,kt,gt,2),le(l,it,.75,.18,v==="south"||v==="north"?S:Q,4,v==="south"?E+_/2+.06:v==="north"?E-_/2-.06:et,kt,gt,2)}i.addCollider(S,E,R/2,_/2),i.buildings.push({x:S,z:E,w:R,d:_,h:U})}const m=Kt.length-1;for(let S=0;S<m;S++)for(let E=0;E<m;E++){const R=Kt[S]+12,_=Kt[S+1]-12,v=Kt[E]+12,C=Kt[E+1]-12,P=(R+_)/2,U=(v+C)/2;if(u(P,U))continue;const F=qr(P,U),H=n()>.5?e.grass:e.concrete,G=new I(new Gt(54,54),H);G.rotation.x=-Math.PI/2,G.position.set(P,.055,U),G.receiveShadow=!0,s.add(G);const K=18+n()*8,W=18+n()*8;if(!p(P,U)){let et=R;for(const it of tr(n,_-R,24,38))g(et+it/2,C-K/2,it-.7,K,"south",F),et+=it}{let et=R;for(const it of tr(n,_-R,22,36))g(et+it/2,v+W/2,it-.7,W,"north",F),et+=it}const q=v+W+1,Q=C-K-1;for(const et of["west","east"]){if(Q-q<20)continue;let it=q;for(const kt of tr(n,Q-q,18,30)){const gt=18+n()*7,wt=et==="west"?R+gt/2:_-gt/2;g(wt,it+kt/2,gt,kt-.7,et,F),it+=kt}}}a.map((S,E)=>{const R=Wt(S,e.facades[E]);return R&&s.add(R),R});const f=Wt(o,e.glass);f&&(f.castShadow=!0,s.add(f)),r.map((S,E)=>{const R=Wt(S,e.stores[E]);return R&&s.add(R),R});const y=Wt(c,new O({vertexColors:!0,roughness:.88}));y&&s.add(y);const w=Wt(l,new O({vertexColors:!0,roughness:.8,side:Te}));w&&s.add(w);const M=Wt(h,new O({color:10466237,roughness:.5}));M&&s.add(M);const b=Wt(d,new O({vertexColors:!0,metalness:.6,roughness:.5}));return b&&s.add(b),Wg(i,s),Xg(i,s),qg(i,s),i.cityGroup=s,s}function Wg(i,t){const{M:e,rng:n}=i,s=new O({map:e.facades[0].map,emissiveMap:e.facades[0].emissiveMap,emissive:16777215,emissiveIntensity:0,roughness:.8});i.doors=i.doors||[];const a=588,o=20;Za.forEach((g,m)=>{const f=-198+m*36,y=35,w=a-o/2,M=new qt,b=new I(new Y(y,4.6,o),e.stores[g.store]);b.position.set(0,2.3,0),b.castShadow=!0,b.receiveShadow=!0,M.add(b);const S=g.h-4.6,E=new I(new Y(y-1,S,o-1),s);E.position.set(0,4.6+S/2,-.5),E.castShadow=!0,E.receiveShadow=!0,M.add(E);const R=new I(new Y(y,.6,o),new O({color:7827816,roughness:.9}));if(R.position.set(0,g.h+.3,0),M.add(R),n()>.4){const G=new I(new Ot(.9,.9,1.6,8),e.metal);G.position.set(-y*.25,g.h+1.1,-2),M.add(G)}const _=e.sign(g.sign,g.color),v=new I(new Gt(Math.min(14,y*.62),2),_);v.position.set(0,3.55,o/2+.06),M.add(v);const C=new I(new Y(y*.9,.16,1.6),new O({color:g.color,roughness:.8}));C.position.set(0,4.1,o/2+.8),M.add(C);const P=new O({color:1778726,roughness:.25,metalness:.3}),U=new I(new Y(3.2,2.8,.15),P);U.position.set(0,1.4,o/2+.05),M.add(U);const F=new I(new Ot(.05,.05,.7,5),e.yellow);F.position.set(1.25,1.4,o/2+.15),M.add(F);const H=new I(new Y(.6,.18,.3),new O({color:16773832,emissive:16767370,emissiveIntensity:1.3}));H.position.set(0,3,o/2+.2),M.add(H),M.position.set(f,0,w),t.add(M),i.addCollider(f,w,y/2,o/2),i.doors.push({kind:"shop",interior:g.kind,name:g.name,x:f,z:a+1.2,yaw:Math.PI,label:`Entrar — ${g.name}`,icon:"🚪",shop:g})});const r=252,c=578,l=new qt,h=new I(new Y(30,4.6,20),e.stores[4]);h.position.y=2.3,h.castShadow=!0,l.add(h);const d=new I(new Y(28,10,19),e.facades[0]);d.position.set(0,9.6,-.5),d.castShadow=!0,l.add(d);const p=new I(new Y(29,.5,20),e.roof);p.position.y=14.85,l.add(p);const u=new I(new Gt(9,1.6),e.sign("SUA KITNET","#126b4f"));u.position.set(0,4,10.06),l.add(u);const x=new I(new Y(2.6,2.7,.12),new O({color:3811870,roughness:.5}));x.position.set(-6,1.35,10.05),l.add(x),l.position.set(r,0,c),t.add(l),i.addCollider(r,c,15,10),i.doors.push({kind:"home",interior:"casa",name:"Sua Kitnet",x:r-6,z:589.2,yaw:Math.PI,label:"Entrar em casa",icon:"🏠"});for(let g=0;g<Za.length;g++){const m=-198+g*36;for(let f=0;f<2;f++){const y=6+f*3.2;if(y>Za[g].h-1)continue;const w=new I(new Y(8,.9,.08),new O({color:14210248,roughness:.7}));w.position.set(m,y,588.2),t.add(w)}}}function Xg(i,t){const{M:e}=i,n=60,s=-60,a=new I(new Gt(100,100),e.concrete);a.rotation.x=-Math.PI/2,a.position.set(n,.06,s),a.receiveShadow=!0,t.add(a);const o=new I(new Y(56,16,56),new O({color:14276042,roughness:.6}));o.position.set(n,8,s),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=new I(new Y(30,150,30),e.glass);r.position.set(n,91,s),r.castShadow=!0,t.add(r);const c=new I(new Y(22,12,22),e.glass);c.position.set(n,172,s),t.add(c);const l=new I(new Ot(.15,.6,34,6),e.metal);l.position.set(n,195,s),t.add(l);const h=new I(new Gt(24,5),e.sign("TORRE BRASIL","#123f6b"));h.position.set(n,20,s+28.2),t.add(h),i.addCollider(n,s,15,15),i.addCollider(n,s,28,28);const d=new I(new Ot(7,8,1.2,20),e.concrete);d.position.set(n+40,.6,s+40),t.add(d);const p=new I(new Ot(6.4,6.4,.2,20),new O({color:3899274,roughness:.1,metalness:.6}));p.position.set(n+40,1.15,s+40),t.add(p),i.addCollider(n+40,s+40,8,8),i.towerPosition={x:n,z:s}}function qg(i,t){const{M:e,rng:n}=i,s=Re.x,a=Re.z,o=new I(new Ki(146,40),e.grass);o.rotation.x=-Math.PI/2,o.position.set(s,.05,a),o.receiveShadow=!0,t.add(o);const r=e.sand;for(let d=0;d<4;d++){const p=new I(new Gt(5,260),r);p.rotation.x=-Math.PI/2,p.rotation.z=d*Math.PI/4,p.position.set(s,.06,a),t.add(p)}const c=new qt,l=new I(new Y(8,3,5),new O({color:15327175,roughness:.8}));l.position.y=1.5,c.add(l);const h=new I(new Y(9,.3,6),new O({color:3046735,roughness:.8}));h.position.y=3.3,c.add(h),c.position.set(s+95,.1,a+55),t.add(c),i.addCollider(s+95,a+55,4,2.5);for(let d=0;d<6;d++){const p=new qt,u=new I(new Y(3.6,.5,1.4),new O({color:15262418,roughness:.6}));u.position.y=.2,p.add(u);const x=new I(new Y(1.2,.4,1.2),e.fabricRed);x.position.y=.5,p.add(x);const g=d/6*Math.PI*2;p.position.set(s+Math.cos(g)*115,.06,a+Math.sin(g)*115),p.rotation.y=-g,t.add(p)}i.lakePark={x:s,z:a}}function $g(i,t){const{M:e}=i,n=Hn(5150);Zg(i,t,n),Kg(i,t),Jg(i,t,n),Qg(i,t),tx(i,t,n),ex(i,t)}function Yg(){const i=[],t=new Ot(.16,.24,2.8,6).translate(0,1.4,0);Je(t,5915699),i.push(t);const e=[[0,3.5,0,1.8,3631916],[-1.1,3.1,.35,1.25,3104039],[1,3.2,-.4,1.3,4356659],[.2,4.4,.2,1.25,4158256]];for(const[n,s,a,o,r]of e){const c=new De(o,8,6);c.translate(n,s,a),Je(c,r),i.push(c)}return Wt(i,null).geometry}function jg(){const i=[];let t=0;for(let n=0;n<5;n++){const s=new Ot(.16-n*.012,.2-n*.012,1.5,6);s.translate(n*.08,t+.75,0),Je(s,n%2?10127206:9074520),i.push(s),t+=1.5}for(let n=0;n<9;n++){const s=n/9*Math.PI*2,a=new De(1,6,4);a.scale(2.6,.09,.42),a.rotateZ(-.32),a.rotateY(s),a.translate(Math.cos(s)*2.3+.4,t+.2,Math.sin(s)*2.3),Je(a,n%2?4028975:4950583),i.push(a)}const e=new De(.22,6,5);return e.translate(.3,t-.2,.1),Je(e,7031850),i.push(e),Wt(i,null).geometry}function Zg(i,t,e){const{M:n}=i,s=Yg(),a=jg(),o=[],r=[];for(const u of Kt)for(let x=-520;x<=520;x+=44)Math.abs(x%120)<20||(e()>.5&&o.push({x:u-10.4,z:x+e()*8,s:.8+e()*.5}),e()>.5&&o.push({x:u+10.4,z:x+e()*8,s:.8+e()*.5}));for(let u=0;u<90;u++){const x=e()*Math.PI*2,g=90+e()*90;o.push({x:Re.x+Math.cos(x)*g,z:Re.z+Math.sin(x)*g,s:.9+e()*.8})}for(let u=0;u<30;u++)o.push({x:380+e()*200,z:-180+e()*380,s:.8+e()*.7});for(let u=0;u<16;u++){const x=ce.x-170+e()*260,g=ce.z-210+e()*340;o.push({x,z:g,s:.7+e()*.5})}for(let u=-520;u<=520;u+=18)r.push({x:u+e()*4,z:615+(e()>.5?9:26),s:.9+e()*.4});for(let u=0;u<24;u++)r.push({x:Re.x-120+e()*240,z:Re.z+(e()>.5?-140:140),s:.8+e()*.4});for(let u=0;u<20;u++)r.push({x:500+e()*200,z:620+e()*60,s:.9+e()*.5});const c=new O({vertexColors:!0,roughness:.92}),l=new sa(s,c,o.length),h=new Le;o.forEach((u,x)=>{h.position.set(u.x,u.s>0&&Math.abs(u.x-ce.x)<220&&Math.abs(u.z-ce.z)<240?si(u.x,u.z):.1,u.z),h.rotation.y=e()*Math.PI*2,h.scale.setScalar(u.s),h.updateMatrix(),l.setMatrixAt(x,h.matrix)}),l.castShadow=!0,l.receiveShadow=!0,t.add(l);const d=new O({vertexColors:!0,roughness:.85,side:Te});d.onBeforeCompile=u=>{u.uniforms.uTime=i.windUniform,u.vertexShader=`uniform float uTime;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sway = sin(uTime * 1.4 + instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11) * pow(max(position.y - 2.0, 0.0), 1.35) * 0.0035;
      transformed.x += sway;
      transformed.z += sway * 0.6;`)};const p=new sa(a,d,r.length);r.forEach((u,x)=>{h.position.set(u.x,.1,u.z),h.rotation.y=e()*Math.PI*2,h.scale.setScalar(u.s),h.updateMatrix(),p.setMatrixAt(x,h.matrix)}),p.castShadow=!0,t.add(p),i.palmMesh=p}function Kg(i,t,e){const{M:n}=i,s=[],a=[],o=[],r=[];for(const x of Kt){for(let g=-560;g<=560;g+=40)if(!(Math.abs(g%120)<16))for(const m of[-1,1]){const f=x+m*9.4;r.push({x:f,z:g})}for(let g=-560;g<=560;g+=40)if(!(Math.abs(g%120)<16))for(const m of[-1,1])r.push({x:g,z:x+m*9.4})}for(let x=-500;x<=500;x+=50)r.push({x,z:636});for(const x of r){const g=new Ot(.07,.11,5.6,5);g.translate(x.x,2.8,x.z),s.push(g);const m=new Y(1.5,.08,.08);m.translate(x.x+.7,5.6,x.z),s.push(m);const f=new Y(.7,.22,.32);f.translate(x.x+1.3,5.55,x.z),a.push(f),o.push(x.x+1.3,5.4,x.z)}const c=Wt(s,new O({color:3817282,roughness:.6,metalness:.5}));c&&t.add(c);const l=new O({color:16774096,emissive:16767370,emissiveIntensity:.25}),h=Wt(a,l);h&&t.add(h),i.lampHeadMaterial=l;const d=Se(64,64,(x,g,m)=>{const f=x.createRadialGradient(g/2,m/2,0,g/2,m/2,g/2);f.addColorStop(0,"rgba(255,230,170,0.95)"),f.addColorStop(.3,"rgba(255,185,90,0.45)"),f.addColorStop(1,"rgba(255,160,60,0)"),x.fillStyle=f,x.fillRect(0,0,g,m)},{repeat:!1}),p=new Ne;p.setAttribute("position",new me(o,3));const u=new aa({map:d,color:16763258,size:5,transparent:!0,opacity:0,depthWrite:!1,blending:Vi,sizeAttenuation:!0});t.add(new oo(p,u)),i.streetGlowMaterial=u}function Jg(i,t,e){const{M:n}=i,s=[],a=[],o=[],r=[];for(let d=-480;d<=480;d+=36)r.push({x:d,z:628,rot:0});for(let d=0;d<12;d++){const p=d/12*Math.PI*2;r.push({x:Re.x+Math.cos(p)*128,z:Re.z+Math.sin(p)*128,rot:-p})}for(const d of r){const p=d.rot;for(const u of[-1.2,1.2])le(a,.1,.5,.5,d.x+Math.cos(p)*u,.25,d.z-Math.sin(p)*u,p,3817282);le(s,3.2,.12,.6,d.x,.55,d.z,p,8082993),le(s,3.2,.55,.1,d.x-Math.sin(p)*.26,.9,d.z-Math.cos(p)*.26,p,8082993)}for(let d=0;d<40;d++){const p=-520+e()*1040,u=612+e()*22,x=new Ot(.32,.28,.9,8).translate(p,.55,u);Je(x,3042122),a.push(x)}for(const[d,p,u]of[[-58,612,0],[300,612,0],[25,118,Math.PI/2]]){const x=new qt;for(const M of[-2.6,2.6]){const b=new I(new Y(.12,2.8,.12),n.metalDark);b.position.set(M,1.4,0),x.add(b)}const g=new I(new Y(6.4,.15,1.8),new O({color:2841980,roughness:.5}));g.position.set(0,2.8,0),x.add(g);const m=new I(new Gt(5.4,2.1),new O({color:9087416,transparent:!0,opacity:.35,roughness:.2,metalness:.5,side:Te}));m.position.set(0,1.5,-.7),x.add(m);const f=new I(new Y(4.6,.1,.5),n.wood);f.position.set(0,.55,-.3),x.add(f);const y=n.sign("PONTO DE ÔNIBUS","#2b5d7c"),w=new I(new Gt(2.2,.7),y);w.position.set(3.4,2.4,0),w.rotation.y=u,x.add(w),x.position.set(d,.15,p),x.rotation.y=u,t.add(x)}for(const[d,p]of[[-30,620],[210,625],[-120,690]]){const u=new qt,x=new I(new Y(2.4,1.1,1.2),new O({color:14209732,roughness:.6,metalness:.3}));x.position.y=.75,u.add(x);const g=new I(new kn(2.2,.8,8),new O({color:15250746,roughness:.9,side:Te}));g.position.y=2.9,u.add(g);const m=new I(new Ot(.04,.04,1.6,5),n.metal);m.position.y=2,u.add(m);for(const f of[-.85,.85]){const y=new I(new Ot(.34,.34,.16,10),n.metalDark);y.rotation.x=Math.PI/2,y.position.set(f,.34,.7),u.add(y)}u.position.set(d,.1,p),t.add(u)}for(let d=0;d<26;d++){const p=-500+e()*1e3,u=609+e()*4,x=new Ot(.16,.2,.7,7).translate(p,.5,u);Je(x,11549230),o.push(x)}const c=Wt(s,new O({vertexColors:!0,roughness:.9}));c&&t.add(c);const l=Wt(a,new O({vertexColors:!0,roughness:.7,metalness:.4}));l&&t.add(l);const h=Wt(o,new O({vertexColors:!0,roughness:.7}));h&&t.add(h)}function Qg(i,t){const{M:e}=i,n=[{text:"AÇAÍ DO NORTE",sub:"O verdadeiro sabor do Pará",bg:"#4a1f6b",fg:"#ffe066",x:-190,z:610,ry:0},{text:"SAMBA NO PEDAÇO",sub:"Todo sábado na Lapa",bg:"#b3271e",fg:"#ffffff",x:260,z:604,ry:0},{text:"PIX NA HORA",sub:"Banco Verde — confiança",bg:"#0f5c46",fg:"#ffe066",x:-330,z:596,ry:0},{text:"GTA BRASIL",sub:"A vida real é aqui",bg:"#1a1a1a",fg:"#f5c542",x:80,z:596,ry:0}];for(const s of n){const a=Se(512,256,(l,h,d)=>{l.fillStyle=s.bg,l.fillRect(0,0,h,d),l.fillStyle=s.fg,l.textAlign="center",l.textBaseline="middle",l.font="bold 54px Arial",l.fillText(s.text,h/2,d*.4),l.font="26px Arial",l.fillStyle="rgba(255,255,255,0.85)",l.fillText(s.sub,h/2,d*.65),l.strokeStyle="rgba(255,255,255,0.25)",l.lineWidth=8,l.strokeRect(10,10,h-20,d-20)},{repeat:!1}),o=new O({map:a,roughness:.7,emissive:2236962,emissiveIntensity:.2}),r=new I(new Gt(16,8),o);r.position.set(s.x,12,s.z),r.rotation.y=s.ry+Math.PI,t.add(r);const c=new I(new Y(16.6,8.6,.4),e.metalDark);c.position.set(s.x,12,s.z-.25),c.rotation.y=s.ry,t.add(c);for(const l of[-5,5]){const h=new I(new Ot(.25,.3,12,7),e.metalDark);h.position.set(s.x+l,6,s.z-.4),t.add(h)}}}function tx(i,t,e){const n=new O({color:1582122,roughness:.04,metalness:1,transparent:!0,opacity:0,envMapIntensity:1.4,depthWrite:!1});i.puddleMaterial=n;const s=[];for(let o=0;o<26;o++){const r=-400+e()*800,c=-450+e()*900,l=new Ki(1.4+e()*3.2,12);l.scale(1,.55,1),l.rotateX(-Math.PI/2),l.translate(r,.075,c),s.push(l)}const a=new I(Wt(s,n).geometry,n);a.renderOrder=2,t.add(a),i.puddleMesh=a}function ex(i,t){const{M:e}=i,n=170,s=240,a=new I(new Gt(50,42),new O({color:9075296,roughness:1}));a.rotation.x=-Math.PI/2,a.position.set(n,.06,s),t.add(a);const o=[],r=[];for(let u=0;u<5;u++){for(let x=0;x<4;x++)for(let g=0;g<3;g++)le(o,.5,3.2,.5,n-15+x*10,u*3.2+1.6,s-10+g*10,0,10130826,2);le(r,42,.35,34,n,u*3.2+3.2,s,0,11051928,3)}t.add(new I(Wt(o,new O({vertexColors:!0,roughness:.9})).geometry,new O({vertexColors:!0,roughness:.9}))),t.add(new I(Wt(r,new O({vertexColors:!0,roughness:.9})).geometry,new O({vertexColors:!0,roughness:.9})));const c=new qt,l=new I(new Y(1.2,34,1.2),e.yellow);l.position.y=17,c.add(l);const h=new I(new Y(30,1,1),e.yellow);h.position.set(8,34,0),c.add(h);const d=new I(new Y(4,2,2),e.metalDark);d.position.set(-8,33.5,0),c.add(d),c.position.set(n+20,0,s+16),t.add(c),i.addCollider(n,s,22,18),i.addCollider(n+20,s+16,2,2);const p=[];for(let u=0;u<12;u++){const x=new kn(.28,.65,7);x.translate(n-22+u*4,.4,s+22+u%2*1.5),Je(x,15229482),p.push(x)}t.add(new I(Wt(p,new O({vertexColors:!0,roughness:.8})).geometry,new O({vertexColors:!0,roughness:.8})))}class nx{constructor(t,e,n="high",s=1979){this.scene=t,this.M=e,this.quality=n,this.seed=s,this.rng=Hn(s),this.colliders=new Pg(40),this.buildings=[],this.doors=[],this.landmarks=Zs,this.shops=Za,this.windUniform={value:0},this.spawn={...Tn},this.spawnX=Tn.x,this.spawnZ=Tn.z,this.bounds=900}addCollider(t,e,n,s){this.colliders.add(t,e,n,s)}isBlocked(t,e,n=.4){return this.colliders.blocked(t,e,n)}build(){return Ig(this),this.buildFavela=t=>Gg(this,t),Ng(this),Vg(this),this.propGroup=new qt,this.propGroup.name="props",this.scene.add(this.propGroup),$g(this,this.propGroup),Ug(this,this.propGroup),this.makeCrowdAnchors(),this}groundHeight(t,e){let n=.16;return Math.abs(t-ce.x)<270&&Math.abs(e-ce.z)<320&&(n+=si(t,e)),n}isWater(t,e){return e>Rg+4?!0:Math.hypot(t-Re.x,e-Re.z)<106}getDistrict(t,e){return qr(t,e)}nearestLandmark(t,e){let n=null,s=1/0;for(const a of this.landmarks){const o=Math.hypot(t-a.x,e-a.z);o<s&&(s=o,n=a)}return n}makeCrowdAnchors(){const t=[],e=(n,s,a=1)=>t.push({x:n,z:s,weight:a,district:qr(n,s)});for(let n=0;n<110;n++)e(-520+Math.random()*1040,610+Math.random()*130,3);for(const n of Kt)for(const s of Kt)Math.abs(s)>640||(e(n+10,s+10,1),e(n-10,s-10,1));for(let n=0;n<40;n++){const s=Math.random()*Math.PI*2,a=110+Math.random()*60;e(Re.x+Math.cos(s)*a,Re.z+Math.sin(s)*a,2)}for(let n=0;n<50;n++){const s=ce.x-120+Math.random()*200,a=ce.z+120-Math.random()*280;e(s,a,2)}for(let n=0;n<20;n++)e(640+Math.random()*120,400+Math.random()*240,1);for(let n=0;n<20;n++)e(-820+Math.random()*220,100+Math.random()*280,1);for(let n=0;n<30;n++)e(-250+Math.random()*500,575+Math.random()*10,2);this.crowdAnchors=t}update(t,e,n,s){Dg(this,t),this.windUniform.value=e,this.oceanMaterial&&(this.oceanMaterial.uniforms.time.value=e,n&&(this.oceanMaterial.uniforms.day.value=n.daylight,this.oceanMaterial.uniforms.sunDir.value.copy(n.sunDirection),this.oceanMaterial.uniforms.sunColor.value.copy(n.sunColor)));const a=n?n.nightFactor:0;if(this.streetGlowMaterial&&(this.streetGlowMaterial.opacity=Math.min(1,a*1.15)),this.lampHeadMaterial&&(this.lampHeadMaterial.emissiveIntensity=.2+a*4),this.favelaLights&&(this.favelaLights.opacity=Math.min(1,a*1.05)),this.puddleMaterial){const r=n?n.rainAmount:0;this.puddleMaterial.opacity=r*.75,this.puddleMesh.visible=r>.03}this.farmWindmill&&(this.farmWindmill.rotation.z+=t*.5);const o=Math.max(0,a-.12)*1.5;for(const r of this.M.facades)r.emissiveIntensity=o;this.M.glass&&(this.M.glass.emissiveIntensity=o*.35);for(const r of this.M.stores)r.emissiveIntensity=o*.12;this.signalMesh&&(this.signalMesh.visible=!0)}}const ix=2880;class sx{constructor(t,e,n="high"){this.scene=t,this.renderer=e,this.quality=n,this.rng=Hn(808),this.timeOfDay=17.18,this.elapsed=0,this.weather="clear",this.targetRain=0,this.rainAmount=0,this.targetCloud=.28,this.cloudiness=.28,this.targetFog=.0011,this.fogDensity=.0011,this.wind=.5,this.nextWeather=140+this.rng()*90,this.lightningTimer=0,this.flash=0,this.nightFactor=0,this.daylight=.8,this.sunDirection=new N(.4,.3,-.2),this.sunColor=new pt("#ffd9a0"),t.fog=new cc(13087898,this.fogDensity),this.sky=Ag(),t.add(this.sky),this.hemi=new Ch(12376042,5983286,.75),t.add(this.hemi),this.ambient=new Ih(16777215,.12),t.add(this.ambient),this.sun=new hl(16769200,2.6),this.sun.castShadow=n!=="low";const s=n==="ultra"?4096:n==="high"?2048:1024,a=n==="ultra"?240:n==="high"?170:110;this.sun.shadow.mapSize.set(s,s),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=900,this.sun.shadow.camera.left=-a,this.sun.shadow.camera.right=a,this.sun.shadow.camera.top=a,this.sun.shadow.camera.bottom=-a,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.moon=new hl(10336477,0),t.add(this.moon),this.envMaps={day:this.makeEnvTexture("#5b8fc9","#bcd6e6","#d9c7a4","#fff2c2"),dusk:this.makeEnvTexture("#3a4370","#c97a55","#6a4b39","#ffb066"),night:this.makeEnvTexture("#060b18","#12233f","#0b1116","#4a5f88")},this.setEnvMap("day"),this.scene.environmentIntensity=.55,this.buildClouds(),this.buildStars(),this.buildSunSprites(),this.buildRain(),this.shadowSize=a}makeEnvTexture(t,e,n,s){const a=Se(512,256,(o,r,c)=>{const l=o.createLinearGradient(0,0,0,c);l.addColorStop(0,t),l.addColorStop(.45,e),l.addColorStop(.5,e),l.addColorStop(.55,n),l.addColorStop(1,n),o.fillStyle=l,o.fillRect(0,0,r,c);const h=o.createRadialGradient(r*.72,c*.42,0,r*.72,c*.42,r*.22);h.addColorStop(0,s),h.addColorStop(.2,s),h.addColorStop(1,"rgba(255,200,140,0)"),o.fillStyle=h,o.fillRect(0,0,r,c)},{repeat:!1});return a.mapping=Ja,a}setEnvMap(t){this.scene.environment=this.envMaps[t]}buildClouds(){const t=Se(256,256,(e,n,s)=>{e.clearRect(0,0,n,s);const a=26;for(let o=0;o<a;o++){const r=n*.5+(this.rng()-.5)*n*.7,c=s*.52+(this.rng()-.5)*s*.28,l=18+this.rng()*46,h=e.createRadialGradient(r,c,0,r,c,l);h.addColorStop(0,"rgba(255,255,255,0.85)"),h.addColorStop(.6,"rgba(245,245,245,0.5)"),h.addColorStop(1,"rgba(240,240,240,0)"),e.fillStyle=h,e.beginPath(),e.arc(r,c,l,0,Math.PI*2),e.fill()}},{repeat:!1});this.cloudGroup=new qt,this.cloudGroup.name="clouds",this.clouds=[];for(let e=0;e<26;e++){const n=new Ya({map:t,transparent:!0,depthWrite:!1,opacity:.75,color:16777215}),s=new Vo(n),a=this.rng()*Math.PI*2,o=300+this.rng()*1e3;s.position.set(Math.cos(a)*o,170+this.rng()*220,Math.sin(a)*o);const r=200+this.rng()*380;s.scale.set(r,r*(.35+this.rng()*.25),1),s.userData.speed=1.2+this.rng()*2.2,this.clouds.push(s),this.cloudGroup.add(s)}this.scene.add(this.cloudGroup)}buildStars(){const e=new Float32Array(5400);for(let a=0;a<1800;a++){const o=this.rng()*Math.PI*2,r=.05+this.rng()*.95,c=Math.sqrt(1-r*r),l=2100;e[a*3]=Math.cos(o)*c*l,e[a*3+1]=r*l,e[a*3+2]=Math.sin(o)*c*l}const n=new Ne;n.setAttribute("position",new ln(e,3));const s=new aa({color:14674175,size:2.6,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this.stars=new oo(n,s),this.scene.add(this.stars)}buildSunSprites(){const t=Se(128,128,(n,s,a)=>{const o=n.createRadialGradient(s/2,a/2,0,s/2,a/2,s/2);o.addColorStop(0,"rgba(255,255,240,1)"),o.addColorStop(.18,"rgba(255,235,180,0.95)"),o.addColorStop(.5,"rgba(255,180,90,0.3)"),o.addColorStop(1,"rgba(255,150,60,0)"),n.fillStyle=o,n.fillRect(0,0,s,a)},{repeat:!1});this.sunSprite=new Vo(new Ya({map:t,transparent:!0,depthWrite:!1,blending:Vi,opacity:1,fog:!1})),this.sunSprite.scale.setScalar(320),this.scene.add(this.sunSprite);const e=Se(128,128,(n,s,a)=>{n.clearRect(0,0,s,a);const o=n.createRadialGradient(s/2,a/2,0,s/2,a/2,s/2);o.addColorStop(0,"rgba(240,244,255,1)"),o.addColorStop(.3,"rgba(220,230,255,0.8)"),o.addColorStop(.34,"rgba(210,225,255,0)"),o.addColorStop(1,"rgba(210,225,255,0)"),n.fillStyle=o,n.fillRect(0,0,s,a),n.fillStyle="rgba(200,210,230,0.5)",n.beginPath(),n.arc(s*.45,a*.4,12,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(s*.58,a*.55,8,0,Math.PI*2),n.fill()},{repeat:!1});this.moonSprite=new Vo(new Ya({map:e,transparent:!0,depthWrite:!1,fog:!1,opacity:0})),this.moonSprite.scale.setScalar(120),this.scene.add(this.moonSprite)}buildRain(){const e=new Float32Array(12600);this.rainSpeeds=new Float32Array(4200);for(let a=0;a<4200;a++)e[a*3]=(this.rng()-.5)*130,e[a*3+1]=this.rng()*60,e[a*3+2]=(this.rng()-.5)*130,this.rainSpeeds[a]=26+this.rng()*22;const n=new Ne;n.setAttribute("position",new ln(e,3));const s=Se(16,64,(a,o,r)=>{a.clearRect(0,0,o,r);const c=a.createLinearGradient(0,0,0,r);c.addColorStop(0,"rgba(200,220,240,0)"),c.addColorStop(.4,"rgba(210,230,250,0.8)"),c.addColorStop(1,"rgba(220,240,255,0.1)"),a.fillStyle=c,a.fillRect(o/2-1,0,2,r)},{repeat:!1});this.rain=new oo(n,new aa({map:s,color:12375272,size:.55,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}setWeather(t,e=!1){this.weather=t;const n={clear:{rain:0,cloud:.22,fog:9e-4},cloudy:{rain:0,cloud:.72,fog:.0014},rain:{rain:.65,cloud:.9,fog:.0022},storm:{rain:1,cloud:1,fog:.0032},fog:{rain:.05,cloud:.55,fog:.006}},s=n[t]||n.clear;this.targetRain=s.rain,this.targetCloud=s.cloud,this.targetFog=s.fog,e&&(this.rainAmount=s.rain,this.cloudiness=s.cloud,this.fogDensity=s.fog),window.dispatchEvent(new CustomEvent("gta:weather",{detail:t}))}sunPosition(){const t=(this.timeOfDay-6)/12*Math.PI,e=Math.cos(t),n=Math.sin(t);return new N(e,n,.3).normalize()}update(t,e,n){if(this.elapsed+=t,this.timeOfDay=(this.timeOfDay+t*24/ix)%24,this.timeOfDay<0&&(this.timeOfDay+=24),this.nextWeather-=t,this.nextWeather<=0){const _=this.rng(),v=_<.42?["clear","clear","cloudy"]:_<.7?["cloudy","rain"]:_<.9?["fog","rain"]:["storm"];this.setWeather(v[Math.floor(this.rng()*v.length)]),this.nextWeather=110+this.rng()*130}this.rainAmount=ze(this.rainAmount,this.targetRain,.5,t),this.cloudiness=ze(this.cloudiness,this.targetCloud,.35,t),this.fogDensity=ze(this.fogDensity,this.targetFog,.5,t),this.scene.fog.density=this.fogDensity+(this.weather==="fog"?8e-4:0);const s=this.sunPosition();this.sunDirection.copy(s);const a=s.y,o=Tt((a+.06)/.32,0,1);this.daylight=o,this.nightFactor=1-o;const r=Tt(1-a*2.4,0,1);this.sunColor.setRGB(1,In(.95,.68,r),In(.88,.42,r)),this.sun.color.copy(this.sunColor),this.sun.intensity=Math.pow(o,1.2)*3.1*(1-this.cloudiness*.55);const c=n||e.position;this.sun.target.position.set(c.x,0,c.z),this.sun.position.set(c.x+s.x*260,Math.max(20,s.y*260),c.z+s.z*260),this.sun.target.updateMatrixWorld(),this.sun.shadow.camera.updateProjectionMatrix(),this.hemi.intensity=In(.09,.72,o)*(1-this.cloudiness*.25),this.hemi.color.setRGB(In(.32,.72,o),In(.4,.84,o),In(.55,.92,o)),this.hemi.groundColor.setRGB(In(.06,.36,o),In(.06,.3,o),In(.08,.22,o)),this.ambient.intensity=In(.06,.16,o),this.ambient.color.setRGB(.72,.78,.9),this.moon.intensity=Math.max(0,1-o*3)*.32,this.moon.position.set(c.x-s.x*200,180,c.z-s.z*200);const l=this.sky.material.uniforms,h=Tt(1-Math.abs(a)*3.2,0,1)*(a>-.18?1:.3),d=new pt(3108799),p=new pt(11062245),u=new pt(14998731),x=new pt(2898797),g=new pt(14121552),m=new pt(15775864),f=new pt(330263),y=new pt(661296),w=new pt(1120812),M=f.clone().lerp(d,o).lerp(x,h*.75),b=y.clone().lerp(p,o).lerp(g,h*.85),S=w.clone().lerp(u,o).lerp(m,h);l.top.value.copy(M),l.mid.value.copy(b),l.bottom.value.copy(S),l.sunDir.value.copy(s),l.sunColor.value.copy(this.sunColor),l.sunIntensity.value=o,l.night.value=this.nightFactor,this.scene.fog.color.copy(S).lerp(b,.4),this.renderer&&this.renderer.setClearColor(this.scene.fog.color),this.scene.environmentIntensity=In(.06,.55,o),a>.12?this.setEnvMap("day"):a>-.12?this.setEnvMap("dusk"):this.setEnvMap("night"),this.sky.position.set(e.position.x,0,e.position.z),this.stars.position.set(e.position.x,0,e.position.z),this.stars.material.opacity=Tt(this.nightFactor*1.4-.25,0,.95),this.sunSprite.position.set(e.position.x+s.x*1750,s.y*1750,e.position.z+s.z*1750),this.sunSprite.material.opacity=o*(1-this.cloudiness*.7),this.sunSprite.material.color.copy(this.sunColor);const E=s.clone().negate();this.moonSprite.position.set(e.position.x+E.x*1600,Math.abs(E.y)*1600+100,e.position.z+E.z*1600),this.moonSprite.material.opacity=this.nightFactor*.95,this.cloudGroup.position.set(e.position.x,0,e.position.z);const R=new pt(16777215).lerp(this.scene.fog.color,this.nightFactor*.5);R.lerp(new pt(16756858),h*.5);for(const _ of this.clouds)_.position.x+=_.userData.speed*t,_.position.x>1500&&(_.position.x=-1500),_.material.color.copy(R),_.material.opacity=.25+this.cloudiness*.65;if(this.rain.visible=this.rainAmount>.04,this.rain.material.opacity=this.rainAmount*.75,this.rain.visible){const _=this.rain.geometry.attributes.position.array;for(let v=0;v<_.length/3;v++)_[v*3+1]-=this.rainSpeeds[v]*t*(.7+this.rainAmount),_[v*3]+=this.wind*t*3,_[v*3+1]<0&&(_[v*3+1]=45+this.rng()*20,_[v*3]=(this.rng()-.5)*130,_[v*3+2]=(this.rng()-.5)*130);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(e.position.x,0,e.position.z)}return this.weather==="storm"&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.lightningTimer=3+this.rng()*7,this.flash=1,window.dispatchEvent(new CustomEvent("gta:thunder")))),this.flash=Math.max(0,this.flash-t*3.2),this.flash>0&&(this.hemi.intensity+=this.flash*2.2,this.sky.material.uniforms.top.value.lerp(new pt(14673663),this.flash*.8),this.sky.material.uniforms.mid.value.lerp(new pt(14673663),this.flash*.8)),this.rainAmount,this.scene.traverse(_=>{_.material&&_.material}),this}get isNight(){return this.daylight<.25}get timeString(){const t=Math.floor(this.timeOfDay),e=Math.floor(this.timeOfDay%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}const Oh={hunger:88,thirst:82,energy:90,hygiene:86,health:100,mood:78,fitness:24};class ax{constructor(t,e){this.world=e;const n=e.spawnX??8,s=e.spawnZ??640;this.pos=new N(n,e.groundHeight(n,s),s),this.vel=new N,this.yaw=0,this.camYaw=0,this.camPitch=.2,this.camDist=5.4,this.firstPerson=!1,this.cinematic=!1,this.stats={...Oh},this.money=1250,this.bank=4800,this.inventory=[{id:"agua",name:"Água mineral",qty:2,icon:"💧",type:"drink",value:18,price:5},{id:"sanduiche",name:"Sanduíche natural",qty:2,icon:"🥪",type:"food",value:26,price:12},{id:"cafe",name:"Cafézinho",qty:1,icon:"☕",type:"drink",value:10,price:4}],this.clothes=0,this.speed=0,this.grounded=!0,this.swimming=!1,this.jumpVel=0,this.animPhase=0,this.staminaCooldown=0,this.sitting=!1,this.adoptedPet=null,this.wanted=0,this.lastDamage=0,this.stepTimer=0,this.walkTarget=null,this.hidden=!1,this.build(t)}build(t){const e=new qt,n=new O({color:10119754,roughness:.75}),s=new O({color:15914063,roughness:.85}),a=new O({color:2910794,roughness:.85}),o=new O({color:16052972,roughness:.6}),r=new O({color:1905936,roughness:.9});this.materials={skin:n,shirt:s,shorts:a,shoe:o,hair:r};const c=new I(new Y(.54,.62,.3),s);c.position.y=1.22,e.add(c);const l=new I(new Y(.5,.24,.3),a);l.position.y=.9,e.add(l);const h=new I(new De(.185,14,12),n);h.position.y=1.72,e.add(h);const d=new I(new De(.195,12,8,0,Math.PI*2,0,Math.PI*.55),r);d.position.y=1.755,e.add(d);const p=new I(new Y(.13,.03,.02),new Ze({color:1381653}));p.position.set(0,1.75,.177),e.add(p);const u=(g,m,f,y,w,M)=>{const b=new qt;b.position.set(y,w,M);const S=new Y(g,m,g);S.translate(0,-m/2,0);const E=new I(S,f);return E.castShadow=!0,b.add(E),e.add(b),b};this.armL=u(.15,.55,n,-.34,1.48,0),this.armR=u(.15,.55,n,.34,1.48,0),this.legL=u(.18,.78,a,-.14,.86,0),this.legR=u(.18,.78,a,.14,.86,0);for(const[g]of[[this.legL],[this.legR]]){const m=new I(new Y(.19,.12,.3),o);m.position.set(0,-.78,.06),g.add(m)}const x=new I(new Y(.36,.4,.16),new O({color:3426654,roughness:.9}));x.position.set(0,1.24,-.22),e.add(x),e.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0)}),e.visible=!0,this.mesh=e,t.add(e),this.nameTag=null}setClothing(t){this.clothes=t;const e=[15914063,14241597,3112888,4168282,15790057,9323693],n=[2910794,2832981,4864813,2237994,13219210];this.materials.shirt.color.setHex(e[t%e.length]),this.materials.shorts.color.setHex(n[t%n.length])}get eyeY(){return this.pos.y+1.6}addStat(t,e){this.stats[t]=Tt((this.stats[t]||0)+e,0,100)}addItem(t){const e=this.inventory.find(n=>n.id===t.id);e?e.qty+=t.qty||1:this.inventory.push({...t,qty:t.qty||1})}useItem(t){const e=this.inventory.find(n=>n.id===t);return!e||e.qty<=0?!1:(e.qty--,e.type==="food"&&(this.addStat("hunger",e.value),this.addStat("mood",2)),e.type==="drink"&&this.addStat("thirst",e.value),e.type==="med"&&this.addStat("health",e.value),e.qty<=0&&(this.inventory=this.inventory.filter(n=>n!==e)),!0)}sleepHours(t){return this.addStat("energy",55),this.addStat("hygiene",-8),this.addStat("hunger",-8),t}shower(){this.addStat("hygiene",65),this.addStat("mood",4)}brushTeeth(){this.addStat("hygiene",12),this.addStat("mood",2)}damage(t){this.stats.health=Tt(this.stats.health-t,0,100),this.stats.mood=Tt(this.stats.mood-t*.3,0,100),this.lastDamage=1.2}update(t,e,n,s,a){if(this.hidden)return;const o=this.swimming;this.swimming=n.isWater(this.pos.x,this.pos.z)&&this.pos.y<.4,this.stats.hunger=Tt(this.stats.hunger-t*(.032+this.speed*.0025),0,100),this.stats.thirst=Tt(this.stats.thirst-t*(.045+this.speed*.003),0,100),this.stats.energy=Tt(this.stats.energy-t*(.012+this.speed*.0012),0,100),this.stats.hygiene=Tt(this.stats.hygiene-t*.008,0,100),(this.stats.hunger<=0||this.stats.thirst<=0)&&(this.stats.health=Tt(this.stats.health-t*.4,0,100)),this.stats.hunger>45&&this.stats.thirst>45&&this.stats.energy>20&&(this.stats.health=Tt(this.stats.health+t*.05,0,100)),s.isNight&&(this.stats.energy=Tt(this.stats.energy-t*.004,0,100)),(s.weather==="rain"||s.weather==="storm")&&(this.stats.mood=Tt(this.stats.mood-t*.02,0,100)),this.wanted>0&&(this.stats.mood=Tt(this.stats.mood-t*.03,0,100)),this.lastDamage>0&&(this.lastDamage-=t),this.stats.mood=Tt(this.stats.mood+t*.004,0,100);const r=new N(Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),c=new N(Math.cos(this.camYaw),0,Math.sin(this.camYaw)),l=new N;l.addScaledVector(r,e.forward||0),l.addScaledVector(c,e.right||0);const h=l.lengthSq()>.001;h&&l.normalize();const d=e.run&&this.stats.energy>8&&!this.swimming,p=this.swimming?2:d?6.3:3.2,u=h?p:0;this.speed=ze(this.speed,u,this.swimming?4:9,t),h?(this.vel.x=ze(this.vel.x,l.x*this.speed,10,t),this.vel.z=ze(this.vel.z,l.z*this.speed,10,t),this.yaw=Math.atan2(l.x,-l.z),d&&(this.stats.energy=Tt(this.stats.energy-t*.55,0,100),this.stats.fitness=Tt(this.stats.fitness+t*.05,0,100))):(this.vel.x=ze(this.vel.x,0,12,t),this.vel.z=ze(this.vel.z,0,12,t));let x=this.pos.x+this.vel.x*t,g=this.pos.z+this.vel.z*t;const m=.36;n.isBlocked(x,this.pos.z,m)?this.vel.x*=-.15:this.pos.x=x,n.isBlocked(this.pos.x,g,m)?this.vel.z*=-.15:this.pos.z=g,this.pos.x=Tt(this.pos.x,-1050,1050),this.pos.z=Tt(this.pos.z,-1080,950);const f=n.groundHeight(this.pos.x,this.pos.z);this.swimming?(this.pos.y=ze(this.pos.y,-.65+Math.sin(performance.now()*.003)*.08,3,t),o||window.dispatchEvent(new CustomEvent("gta:splash"))):(this.jumpVel>0||this.pos.y>f+.05?(this.jumpVel-=17*t,this.pos.y+=this.jumpVel*t,this.pos.y<=f?(this.pos.y=f,this.jumpVel=0,this.grounded=!0):this.grounded=!1):this.pos.y=ze(this.pos.y,f,16,t),e.jump&&this.grounded&&!this.sitting&&(this.jumpVel=5.4,this.grounded=!1,this.stats.energy=Tt(this.stats.energy-1.2,0,100))),this.sitting&&(this.speed=0);const y=this.speed>.25;this.animPhase+=t*(this.swimming?5:y?3+this.speed*1.15:1.2);const w=y?Math.sin(this.animPhase)*Tt(this.speed/4.2,.2,1.1):Math.sin(this.animPhase)*.05;this.swimming?(this.armL.rotation.x=Math.sin(this.animPhase*1.4)*1.6-.4,this.armR.rotation.x=Math.sin(this.animPhase*1.4+Math.PI)*1.6-.4,this.legL.rotation.x=Math.sin(this.animPhase*1.8)*.5,this.legR.rotation.x=Math.sin(this.animPhase*1.8+Math.PI)*.5):(this.legL.rotation.x=w,this.legR.rotation.x=-w,this.armL.rotation.x=-w*.8,this.armR.rotation.x=w*.8),this.armL.rotation.z=.06,this.armR.rotation.z=-.06,this.mesh.position.copy(this.pos),this.mesh.rotation.y=this.yaw;const M=y&&!this.swimming?Math.abs(Math.sin(this.animPhase*1))*.035:Math.sin(performance.now()*.0015)*.008;this.mesh.position.y+=M,this.swimming?(this.mesh.rotation.x=.85,this.mesh.position.y-=.9):this.mesh.rotation.x=0,this.sitting&&(this.mesh.position.y=this.pos.y+.45,this.legL.rotation.x=-1.4,this.legR.rotation.x=-1.4),y&&!this.swimming&&(this.stepTimer-=t*(this.speed/2.6),this.stepTimer<=0&&(this.stepTimer=.42,window.dispatchEvent(new CustomEvent("gta:footstep",{detail:{surface:n.isBlocked(this.pos.x,this.pos.z,0)?"concrete":"street"}})))),this.updateCamera(t,a,n)}updateCamera(t,e,n){if(!e)return;const s=new N(this.pos.x,this.pos.y+1.55,this.pos.z);if(this.firstPerson){e.position.set(this.pos.x,this.eyeY-.05,this.pos.z);const d=new N(Math.sin(this.camYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch),-Math.cos(this.camYaw)*Math.cos(this.camPitch));e.lookAt(e.position.clone().add(d.multiplyScalar(10))),this.mesh.visible=!1;return}this.mesh.visible=!this.hidden;const a=this.camDist*(this.cinematic?1.4:1),o=Math.cos(this.camPitch),r=Math.sin(this.camPitch),c=new N(this.pos.x-Math.sin(this.camYaw)*a*o,s.y+r*a+.35,this.pos.z+Math.cos(this.camYaw)*a*o),l=n.groundHeight(c.x,c.z)+.5;c.y<l&&(c.y=l),e.position.lerp(c,1-Math.exp(-12*t));const h=s.clone();h.y-=.12,e.lookAt(h)}teleport(t,e){this.pos.x=t,this.pos.z=e,this.pos.y=this.world.groundHeight(t,e),this.vel.set(0,0,0)}serialize(){return{pos:{x:this.pos.x,y:this.pos.y,z:this.pos.z},yaw:this.yaw,stats:this.stats,money:this.money,bank:this.bank,inventory:this.inventory,clothes:this.clothes,wanted:this.wanted,adoptedPet:this.adoptedPet}}load(t){t&&(t.pos&&this.pos.set(t.pos.x,t.pos.y,t.pos.z),t.stats&&Object.assign(this.stats,t.stats),this.money=t.money??this.money,this.bank=t.bank??this.bank,t.inventory&&(this.inventory=t.inventory),this.clothes=t.clothes||0,this.wanted=t.wanted||0,this.adoptedPet=t.adoptedPet||null,this.setClothing(this.clothes))}}const ox=new O({color:1450536,roughness:.08,metalness:.9,envMapIntensity:1.6}),Vl=new O({color:1315860,roughness:.85}),rx=new O({color:12172480,roughness:.35,metalness:.9}),cx=new O({color:16774360,emissive:16769696,emissiveIntensity:1.2}),lx=new O({color:9312786,emissive:16722458,emissiveIntensity:1}),Wl=new O({color:1711392,roughness:.6,metalness:.3});function Dt(i,t,e,n,s,a,o,r,c=0,l=0){const h=new Y(t,e,n);return c&&h.rotateX(c),l&&h.rotateY(l),h.translate(s,a,o),Je(h,r),i.push(h),h}function hx(i,t,e,n=.34,s=.24){const a=new Ot(n,n,s,12);return a.rotateZ(Math.PI/2),a.translate(i,t,e),a}function dx(i,t=.34,e=.24,n=!1){const s=[],a=i.map(([c,l])=>hx(c,t,l,t,e)),o=Wt(a,null).geometry,r=new I(o,Vl);if(r.castShadow=!0,s.push(r),n){r.visible=!1;const c=[];for(const[l,h]of i){const d=new I(new Ot(t,t,e,14).rotateZ(Math.PI/2),Vl);d.position.set(l,t,h),d.castShadow=!0,c.push(d);const p=new I(new Ot(t*.58,t*.58,e+.02,10).rotateZ(Math.PI/2),rx);p.position.set(l,t,h),c.push(p)}s.push(...c)}return s}function ro(i="hatch",t=14241597,e=!1){const n=new qt,s=[],a=[],o=[],r=[];let c={r:.34,positions:[[-.82,1.25],[.82,1.25],[-.82,-1.25],[.82,-1.25]]},l=4,h="Carro popular";if(i==="hatch"||i==="sedan"||i==="taxi"||i==="suv"||i==="pickup"||i==="police"){const g=i==="suv"||i==="police",m=i==="pickup",f=i==="sedan"||i==="taxi"||i==="police",y=g?1.95:1.78,w=m?5.15:f?4.65:3.95,M=g?.58:.5,b=i==="taxi"?15909424:i==="police"?1911354:t;l=w,h=i==="taxi"?"Táxi":i==="police"?"Viatura":m?"Picape":g?"SUV":f?"Sedã":"Hatch",Dt(s,y,.46,w,0,M,0,b),Dt(s,y*.98,.16,w*.98,0,M+.28,0,b),Dt(s,y*.92,.16,.75,0,M+.3,w/2-.5,b),Dt(s,y*.96,.22,.3,0,M-.05,w/2-.08,2237994),Dt(s,y*.96,.22,.3,0,M-.05,-w/2+.08,2237994),Dt(s,y*.6,.18,.1,0,M+.1,w/2+.02,1053204),Dt(s,y*.35,.1,.06,0,M+.18,w/2+.03,14211288);const S=m?1.55:f?2.1:1.85,E=m?.75:f?-.15:-.2;Dt(s,y*.9,.5,S,0,M+.62,E,b),Dt(s,y*.82,.06,S*.92,0,M+.87,E,b);for(const[v,C]of[[-y*.44,E+S/2-.08],[y*.44,E+S/2-.08],[-y*.44,E-S/2+.08],[y*.44,E-S/2+.08]])Dt(s,.07,.5,.1,v,M+.6,C,b);Dt(a,y*.87,.44,S*.92,0,M+.65,E,0);const R=new Y(y*.84,.04,S*.5);R.rotateX(-.55),R.translate(0,M+.7,E+S/2-.1),Je(R,0),a.push(R);const _=new Y(y*.84,.04,S*.5);_.rotateX(.55),_.translate(0,M+.7,E-S/2+.1),Je(_,0),a.push(_),Dt(s,.18,.1,.12,-y/2-.08,M+.8,E+S/2-.2,1777185),Dt(s,.18,.1,.12,y/2+.08,M+.8,E+S/2-.2,1777185);for(const v of[-1,1])Dt(o,.32,.12,.06,v*y*.3,M+.12,w/2+.02,16777215),Dt(r,.3,.14,.06,v*y*.31,M+.14,-w/2-.02,16777215);if(m){Dt(s,y*.94,.1,2.1,0,M+.32,-1.35,b);for(const v of[-1,1])Dt(s,.12,.45,2.1,v*y*.46,M+.55,-1.35,b);Dt(s,y*.94,.4,.1,0,M+.5,-w/2+.1,b)}if(g&&(Dt(s,y*1.01,.1,w*.7,0,M+.92,-.1,1711392),Dt(s,.09,.75,.09,-y*.35,M+.85,w/2-.4,2237994)),c={r:M+.02,positions:[[-y/2+.03,w/2-.85],[y/2-.03,w/2-.85],[-y/2+.03,-w/2+.85],[y/2-.03,-w/2+.85]]},i==="taxi"){const v=Se(128,48,(P,U,F)=>{P.fillStyle="#ffd43b",P.fillRect(0,0,U,F),P.fillStyle="#111",P.font="bold 30px Arial",P.textAlign="center",P.textBaseline="middle",P.fillText("TÁXI",U/2,F/2)},{repeat:!1}),C=new I(new Y(.8,.22,.35),[new O({map:v}),new O({map:v}),new O({color:546}),new O({color:546}),new O({map:v}),new O({map:v})]);C.position.set(0,M+.98,E),n.add(C)}i==="police"&&(Dt(s,y*.5,.3,w*.6,0,M+.25,0,15790056),Dt(s,y*.52,.26,.35,0,M+.25,w/2-.4,15790056),Dt(s,.5,.1,.9,0,M+.28,-.2,875678),h="Viatura")}else if(i==="bus"){h="Ônibus urbano",l=11.4,Dt(s,2.55,1.3,11.4,0,.95,0,15909424),Dt(s,2.55,.7,11.4,0,2.35,0,15909424),Dt(s,2.55*.98,1.1,11.4*.98,0,1.75,0,15909424),Dt(a,2.55*1.005,.9,11.4*.9,0,2,0,0),Dt(a,2.55*.9,1.1,.1,0,2,11.4/2+.01,0),Dt(a,2.55*.9,.85,.1,0,2.1,-11.4/2-.01,0),Dt(s,2.55,.35,11.4*.99,0,.3,0,3104319),Dt(s,.8,1.9,.1,1,1.2,11.4/2+.02,1712680),Dt(s,2.55+.06,.1,2.4,0,2.75,.5,14276040);const f=Se(512,96,(w,M,b)=>{w.fillStyle="#101010",w.fillRect(0,0,M,b),w.fillStyle="#ffb020",w.font="bold 52px Arial",w.textAlign="center",w.textBaseline="middle",w.fillText("VIAÇÃO BRASIL — CENTRO",M/2,b/2)},{repeat:!1}),y=new I(new Gt(2.2,.42),new Ze({map:f}));y.position.set(0,2.72,11.4/2+.02),n.add(y);for(const w of[-1,1])Dt(o,.5,.2,.08,w*.8,.65,11.4/2+.02,16777215),Dt(r,.4,.2,.08,w*.85,.7,-11.4/2-.02,16777215);c={r:.52,positions:[[-1.15,3.7],[1.15,3.7],[-1.15,-3.1],[1.15,-3.1],[-1.15,-4],[1.15,-4]]}}else if(i==="moto"){h="Motocicleta",l=2.1;const g=1710618;Dt(s,.3,.35,1.2,0,.85,0,t),Dt(s,.34,.16,.55,0,1.02,.25,t),Dt(s,.24,.18,.95,0,.9,-.15,g),Dt(s,.1,.55,.1,0,.5,.62,11580342),Dt(s,.62,.06,.1,0,1.18,.6,2236962),Dt(s,.1,.1,.25,0,.62,.5,16773824),Dt(s,.12,.08,.08,0,.52,-.75,16722458),c={r:.4,positions:[[0,.82],[0,-.82]]};const m=new O({color:2832981,roughness:.8}),f=new O({color:15262416,roughness:.3,metalness:.4}),y=new I(new hc(.18,.35,4,8),m);y.position.set(0,1.55,-.1),n.add(y);const w=new I(new De(.17,10,8),f);w.position.set(0,1.9,-.05),n.add(w)}else if(i==="helicopter"){h="Helicóptero",l=6,Dt(s,1.6,1.4,3.2,0,1.7,0,2240572),Dt(s,1.5,1,1.7,0,1.3,1.7,2240572),Dt(a,1.35,1.05,1.3,0,1.75,1.6,0),Dt(s,.5,.4,4.2,0,1.85,-3.3,2240572),Dt(s,.2,1.5,.4,0,2.4,-5.1,2240572),Dt(s,1.9,.12,1,0,1,0,14210508),Dt(s,.12,.5,.12,-.8,.55,.7,1911),Dt(s,.12,.5,.12,.8,.55,.7,1911),Dt(s,.12,.5,.12,-.8,.55,-.8,1911),Dt(s,.12,.5,.12,.8,.55,-.8,1911);const g=new qt;for(let f=0;f<4;f++){const y=new I(new Y(.18,.04,5.2),Wl);y.position.z=0,y.rotation.y=f*Math.PI/2,g.add(y)}g.position.set(0,2.8,0),n.add(g),n.userData.rotor=g;const m=new qt;for(let f=0;f<3;f++){const y=new I(new Y(.05,1.1,.16),Wl);y.rotation.z=f*Math.PI/3,m.add(y)}m.position.set(.2,2.35,-5.1),m.rotation.y=Math.PI/2,n.add(m),n.userData.tailRotor=m}else if(i==="boat")h="Barco",l=7,Dt(s,2,.9,6.2,0,.5,0,15657696),Dt(s,1.6,.5,4.2,0,.95,-.3,3107482),Dt(a,1.4,.5,1.4,0,1.35,.5,0),Dt(s,1.8,.1,1.6,0,1.68,.4,15921384),Dt(s,1.2,.3,4,0,.98,-.2,12163694),Dt(s,.12,.8,.12,0,1.2,-2.6,8947848),Dt(r,.3,.2,.1,0,1.4,-3.05,16777215),n.userData.boat=!0;else return ro("hatch",t,e);const d=new O({vertexColors:!0,roughness:.32,metalness:.6,envMapIntensity:1.25}),p=Wt(s,null).geometry,u=new I(p,d);if(u.castShadow=!0,u.receiveShadow=!0,n.add(u),a.length){const g=new I(Wt(a,null).geometry,ox);g.castShadow=!1,n.add(g),n.userData.glass=g}if(o.length){const g=new I(Wt(o,null).geometry,cx);n.add(g),n.userData.headlights=g}if(r.length){const g=new I(Wt(r,null).geometry,lx);n.add(g),n.userData.taillights=g}const x=dx(c.positions,c.r,i==="bus"?.34:.22,e);for(const g of x)g&&n.add(g);if(n.userData.wheels=x,n.userData.type=i,n.userData.length=l,n.userData.name=h,n.userData.paint=t,i==="police"){const g=new I(new Y(.4,.16,.22),new O({color:16720401,emissive:16720401,emissiveIntensity:1}));g.position.set(-.35,1.18,-.2);const m=new I(new Y(.4,.16,.22),new O({color:2250239,emissive:2250239,emissiveIntensity:.3}));m.position.set(.35,1.18,-.2),n.add(g,m),n.userData.lightbar={red:g,blue:m}}return i==="boat"&&(n.userData.isBoat=!0),i==="helicopter"&&(n.userData.isHeli=!0),n}const Xl=[14241597,3112888,15262418,2830131,9081240,4168282,15909424,8014746,12109001];class ux{constructor(t,e,n,s){this.scene=t,this.world=e,this.player=n,this.camera=s,this.rng=Hn(2202),this.traffic=[],this.parked=[],this.active=null,this.camOrbit=0,this.camYaw=0,this.npcManager=null,this.ownedId=null,this.shake=0,this.lightsOn=!0,this.radioOn=!1,this.lastCrash=0,this.build()}build(){const t=this.makeParked("hatch",15790056,52,614,Math.PI/2,!0);t.owned=!0,t.name="Seu Uno 1.0",this.ownedId=t.id,this.makeParked("sedan",3112888,-72,614,Math.PI/2),this.makeParked("suv",2237994,118,614,Math.PI/2),this.makeParked("taxi",15909424,-168,613.5,Math.PI/2),this.makeParked("pickup",9081240,196,613.5,Math.PI/2),this.makeParked("moto",14241597,88,614,Math.PI/2);const e=this.makeParked("helicopter",2240572,420,668,0);e.name="Helicóptero de turismo",e.isHeli=!0,e.y=.1;const n=this.makeParked("boat",15657696,150,792,0);n.name="Barco de pesca",n.isBoat=!0,this.boat=n,this.spawnInitialTraffic()}makeParked(t,e,n,s,a,o=!1){const r=ro(t,e,o||t==="helicopter"||t==="boat");r.position.set(n,.1,s),r.rotation.order="YXZ",r.rotation.y=a,this.scene.add(r);const c={id:"v"+Math.random().toString(36).slice(2,8),mesh:r,type:t,x:n,z:s,heading:a,speed:0,steer:0,fuel:t==="helicopter"?55:t==="boat"?40:44,damage:0,odometer:0,parked:!0,active:!1,name:r.userData.name||"Veículo",color:e,detailed:o||t==="helicopter"||t==="boat",y:.1};return this.parked.push(c),c}spawnInitialTraffic(){for(let e=0;e<7;e++){const n=e%2===0?1:-1;this.spawnTrafficOn(600+(n>0?1:-1)*(2.6+(e%4===0?3.6:0)),"x",n,Tn.x-70+e*18)}for(let e=0;e<4;e++){const n=e%2===0?1:-1;this.spawnTrafficOn(0+(n>0?1:-1)*2.6,"z",n,Tn.z-80+e*35)}for(;this.traffic.length<16;)this.spawnNearPlayer(!0)}spawnTrafficOn(t,e,n,s){const a=this.rng(),o=a>.86?"bus":a>.62?"suv":a>.38?"sedan":"hatch",r=Xl[Math.floor(this.rng()*Xl.length)],c=ro(o,r,!1),l=o==="bus"?8.5:9+this.rng()*4.5,h={id:"t"+Math.random().toString(36).slice(2,8),mesh:c,type:o,axis:e,dir:n,lane:t,along:Tt(s,-640,640),speed:l,base:l,heading:0,x:0,z:0,isTraffic:!0,detail:!1,name:c.userData.name};return this.setTrafficTransform(h),this.scene.add(c),this.traffic.push(h),h}setTrafficTransform(t){t.axis==="x"?(t.x=Tt(t.along,-660,660),t.z=t.lane,t.heading=t.dir>0?Math.PI/2:-Math.PI/2):(t.z=Tt(t.along,-660,660),t.x=t.lane,t.heading=t.dir>0?0:Math.PI),t.mesh&&(t.mesh.position.set(t.x,t.type==="bus"?.1:.08,t.z),t.mesh.rotation.y=t.heading)}spawnNearPlayer(t=!1){const e=this.player.pos.x,n=this.player.pos.z,s=this.rng()>.42?"x":"z";let a;s==="x"?(a=Kt.reduce((h,d)=>Math.abs(d-n)<Math.abs(h-n)?d:h,Kt[0]),t&&Math.abs(a-n)>70&&(a=600)):a=Kt.reduce((h,d)=>Math.abs(d-e)<Math.abs(h-e)?d:h,Kt[0]);const o=this.rng()>.5?1:-1,r=(this.rng()>.5?2.6:6.2)*o,c=a+r,l=Tt(s==="x"?e+(this.rng()-.5)*220:n+(this.rng()-.5)*220,-620,620);return this.spawnTrafficOn(c,s,o,l)}getNearbyVehicle(t,e=4.2){let n=null,s=e;for(const a of this.parked){if(a===this.active)continue;const o=Math.hypot(t.x-a.x,t.z-a.z);o<s&&(s=o,n=a)}for(const a of this.traffic){const o=Math.hypot(a.x-t.x,a.z-t.z);o<s&&(s=o,n=a)}return n}enter(t){if(!t&&(t=this.getNearbyVehicle(this.player.pos,4.5),!t)||this.active)return!1;if(t.isTraffic){const e=this.traffic.indexOf(t);e>=0&&this.traffic.splice(e,1),t.isTraffic=!1,window.dispatchEvent(new CustomEvent("gta:crime",{detail:{type:"carjack",stars:2,message:"Roubo de veículo — a polícia foi acionada"}}))}return t.active=!0,t.speed=Math.abs(t.speed||0)<1?0:t.speed,t.y=t.y||.1,this.active=t,this.player.hidden=!0,this.player.mesh.visible=!1,this.camOrbit=0,this.camYaw=t.heading+Math.PI,window.dispatchEvent(new CustomEvent("gta:enterVehicle",{detail:{name:t.name}})),!0}exit(){if(!this.active)return!1;const t=this.active;t.active=!1,t.isTraffic=!1;const e=new N(Math.cos(t.heading),0,-Math.sin(t.heading));let n=t.x+e.x*2.2,s=t.z+e.z*2.2;return this.world.isBlocked(n,s,.5)&&(n=t.x-e.x*2.2,s=t.z-e.z*2.2,this.world.isBlocked(n,s,.5)&&(n=t.x,s=t.z-Math.cos(t.heading)*2.6)),this.player.teleport(n,s),this.player.hidden=!1,this.player.mesh.visible=!0,this.player.camYaw=t.heading+Math.PI,this.parked.includes(t)||this.parked.push(t),this.active=null,window.dispatchEvent(new CustomEvent("gta:exitVehicle")),!0}toggleLights(){this.lightsOn=!this.lightsOn;const t=this.active;t&&(t.mesh.userData.headlights&&(t.mesh.userData.headlights.visible=this.lightsOn),t.mesh.userData.taillights&&(t.mesh.userData.taillights.visible=this.lightsOn)),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:this.lightsOn?"Faróis ligados":"Faróis desligados"}}))}horn(){window.dispatchEvent(new CustomEvent("gta:horn"))}refuel(){const t=this.active||this.getNearbyVehicle(this.player.pos,6);if(!t)return{ok:!1,message:"Nenhum veículo próximo"};const e=45,n=e-t.fuel;if(n<.5)return{ok:!1,message:"Tanque já está cheio"};const s=n*5.89;return this.player.money<s?{ok:!1,message:"Sem dinheiro suficiente"}:(this.player.money-=s,t.fuel=e,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Abastecido: ${n.toFixed(1)} L — R$ ${s.toFixed(2)}`}})),{ok:!0})}repair(){const t=this.active||this.getNearbyVehicle(this.player.pos,8);if(!t)return{ok:!1,message:"Nenhum veículo próximo"};if(t.damage<1)return{ok:!1,message:"Veículo sem danos"};const e=Math.ceil(t.damage*8);return this.player.money<e?{ok:!1,message:"Sem dinheiro suficiente"}:(this.player.money-=e,t.damage=0,t.mesh.userData.glass&&(t.mesh.userData.glass.visible=!0),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Conserto concluído — R$ ${e}`}})),{ok:!0})}update(t,e){if(this.updateTraffic(t),!this.active)return;const n=this.active,s=n.mesh.userData.isHeli,a=n.mesh.userData.isBoat;if(s?this.updateHeli(t,n,e):a?this.updateBoat(t,n,e):this.updateCar(t,n,e),this.npcManager&&(n.speed||0)>4.5&&!s){const o=this.npcManager.findNear(n.x,n.z,2);o&&(this.npcManager.knock(o,n.speed),window.dispatchEvent(new CustomEvent("gta:crime",{detail:{type:"atropelamento",stars:2,message:"Atropelamento! A polícia está a caminho"}})),n.speed*=.82,n.damage=Math.min(100,n.damage+4))}if(n.mesh.position.set(n.x,n.y||.08,n.z),n.mesh.rotation.order="YXZ",n.mesh.rotation.y=n.heading,n.type!=="boat"&&n.type!=="helicopter"){const o=(n.speed-(n.prevSpeed||n.speed))/Math.max(t,.001);n.mesh.rotation.x=ze(n.mesh.rotation.x,Tt(-o*.004,-.05,.05),6,t),n.mesh.rotation.z=ze(n.mesh.rotation.z,-n.steer*Tt(Math.abs(n.speed)/18,0,1)*.18,5,t),n.prevSpeed=n.speed}if(this.animateWheels(n,t),this.updateCamera(t,n),n.mesh.userData.rotor&&(n.mesh.userData.rotor.rotation.y+=t*(12+Math.abs(n.speed))),n.mesh.userData.tailRotor&&(n.mesh.userData.tailRotor.rotation.x+=t*18),n.mesh.userData.lightbar){const o=performance.now()/240;n.mesh.userData.lightbar.red.material.emissiveIntensity=Math.sin(o)>0?1.8:.15,n.mesh.userData.lightbar.blue.material.emissiveIntensity=Math.sin(o+Math.PI)>0?1.8:.15}}animateWheels(t,e){const n=t.mesh.userData.wheels||[];for(const s of n)!s||!s.visible||(s.position.z>.1&&(s.rotation.y=ze(s.rotation.y,t.steer*.9,8,e)),s.rotation.x+=(t.speed||0)*e/.34)}updateCar(t,e,n){const s=e.type==="bus"?17:e.type==="suv"?29:e.type==="pickup"?27:33,a=e.type==="bus"?4.2:9.5,o=1-e.damage/240,r=e.fuel>.01,c=n.forward||0,l=Math.max(0,c),h=Math.max(0,-c),d=n.handbrake;r&&l>0&&(e.speed+=l*a*o*t),h>0&&(e.speed>.5?e.speed-=h*17*t:r&&(e.speed-=h*5*t)),d&&(e.speed-=Math.sign(e.speed)*12*t),e.speed-=e.speed*.55*t,e.speed-=Math.sign(e.speed)*.5*t,Math.abs(e.speed)<.05&&(e.speed=0),e.speed=Tt(e.speed,-9,s),r||(e.speed=ze(e.speed,0,1.2,t));const u=(n.right||0)*.62*(1-Tt(Math.abs(e.speed)/s,0,.7)*.55);e.steer=ze(e.steer||0,u,9,t);const x=2.7,g=d?.55:1;e.heading+=e.speed/x*Math.tan(e.steer)*t*g;const m=Math.sin(e.heading),f=Math.cos(e.heading),y=e.x+m*e.speed*t,w=e.z+f*e.speed*t,M=(e.mesh.userData.length||4)/2,b=[];for(const E of[-1,1])b.push({x:y+m*M+f*.9*E,z:w+f*M-m*.9*E}),b.push({x:y-m*M+f*.9*E,z:w-f*M-m*.9*E});let S=!1;for(const E of b)if(this.world.isBlocked(E.x,E.z,.3)){S=!0;break}if(this.world.isWater(y,w)&&!e.mesh.userData.isBoat&&(S=!0),S){const E=Math.abs(e.speed);E>3.5&&(e.damage=Math.min(100,e.damage+E*1.4),this.shake=Math.min(1,E/14),window.dispatchEvent(new CustomEvent("gta:crash",{detail:{impact:E}})),E>9&&e.mesh.userData.glass&&(e.mesh.userData.glass.visible=!1)),e.speed=-e.speed*.25}else e.x=y,e.z=w;e.x=Tt(e.x,-1040,1040),e.z=Tt(e.z,-1070,940),e.odometer+=Math.abs(e.speed)*t,e.fuel=Math.max(0,e.fuel-(.006+Math.abs(e.speed)*55e-5+l*.012)*t),e.y=.08+Math.sin(e.odometer*4)*.002,this.world.isWater(e.x,e.z)&&(e.y=-.4),this.shake=Math.max(0,this.shake-t*2)}updateHeli(t,e,n){e.speed=ze(e.speed||0,(n.forward||0)*28,2,t),e.heading+=(n.right||0)*t*1.3,e.altitude=e.altitude??(e.y||.1);const s=(n.jump?1:0)-(n.run?1:0);e.altitude+=s*t*9,e.altitude=Math.max(.15,Math.min(220,e.altitude));const a=Math.sin(e.heading),o=Math.cos(e.heading),r=e.x+a*e.speed*t,c=e.z+o*e.speed*t;e.altitude<6&&this.world.isBlocked(r,c,1.6)?e.speed*=-.2:(e.x=r,e.z=c),e.y=e.altitude,e.fuel=Math.max(0,e.fuel-t*.06),e.fuel<=0&&(e.altitude=Math.max(.15,e.altitude-t*9))}updateBoat(t,e,n){const s=n.forward||0;e.speed=ze(e.speed||0,s*(s>=0?14:6),1.8,t),e.heading+=(n.right||0)*t*.75*Tt(Math.abs(e.speed)/6,0,1);const a=Math.sin(e.heading),o=Math.cos(e.heading),r=e.x+a*e.speed*t,c=e.z+o*e.speed*t;this.world.isWater(r,c)?(e.x=r,e.z=c):e.speed*=-.3,e.y=.12+Math.sin(performance.now()*.0022)*.08,e.fuel=Math.max(0,e.fuel-t*.03)}updateTraffic(t){var a;const e=this.player.pos.x,n=this.player.pos.z;for(let o=this.traffic.length-1;o>=0;o--){const r=this.traffic[o];if(Math.hypot(r.x-e,r.z-n)>320){this.scene.remove(r.mesh),r.mesh.traverse(m=>{var f,y;m.geometry&&((y=(f=m.geometry).dispose)==null||y.call(f))}),this.traffic.splice(o,1),this.spawnNearPlayer();continue}let l=r.base;const h=r.axis==="x"?r.x+r.dir*14:r.z+r.dir*14,d=r.axis==="x"?Kt.reduce((m,f)=>Math.abs(f-h)<Math.abs(m-h)?f:m,Kt[0]):Kt.reduce((m,f)=>Math.abs(f-h)<Math.abs(m-h)?f:m,Kt[0]);if(Math.abs(h-d)<12){const m=r.axis==="x"?r.z:r.x,f=Kt.reduce((y,w)=>Math.abs(w-m)<Math.abs(y-m)?w:y,Kt[0]);if(Math.abs(f-m)<9){const y=(a=this.world.signals)==null?void 0:a.find(w=>r.axis==="x"?w.x===d&&w.z===f:w.x===f&&w.z===d);y&&(r.axis==="x"?y.ew:y.ns)!=="green"&&Math.abs(h-d)<10&&(l=0)}}const u=8+Math.abs(r.speed)*.5,x=r.axis==="x"?r.dir:0,g=r.axis==="z"?r.dir:0;if(r.x+x*u,r.z+g*u,this.active&&!this.active.isHeli){const m=(this.active.x-r.x)*x+(this.active.z-r.z)*g,f=Math.abs((this.active.x-r.x)*(1-Math.abs(x))+(this.active.z-r.z)*(1-Math.abs(g)));m>0&&m<u&&f<3&&(l=0)}for(const m of this.traffic){if(m===r)continue;const f=(m.x-r.x)*x+(m.z-r.z)*g,y=Math.abs((m.x-r.x)*(1-Math.abs(x))+(m.z-r.z)*(1-Math.abs(g)));f>0&&f<u&&y<2.4&&(l=Math.min(l,Math.max(0,(f-4)*1.2)))}if(r.speed=ze(r.speed,l,l<r.speed?4.5:1.2,t),r.along+=r.dir*r.speed*t,(r.along>660||r.along<-660)&&(r.along=-r.dir*640),this.setTrafficTransform(r),r.mesh.userData.wheels){const m=r.mesh.userData.wheels[0];m&&(m.rotation.x+=r.speed*t/.34)}}let s=0;for(;this.traffic.length<15&&s++<4;)this.spawnNearPlayer()}updateCamera(t,e){this.camOrbit=ze(this.camOrbit,0,1.6,t);const n=new N(Math.sin(e.heading),0,Math.cos(e.heading)),s=Math.abs(e.speed||0),a=6.4+s*.1+(e.type==="bus"?4:0),o=e.heading+Math.PI+this.camOrbit,r=(e.mesh.userData.isHeli?4.5:e.type==="bus"?4.2:2.6)+s*.015,c=new N(e.x+Math.sin(o)*a,(e.y||.1)+r,e.z+Math.cos(o)*a);this.camera.position.distanceTo(c)>40?this.camera.position.copy(c):this.camera.position.lerp(c,1-Math.exp(-8*t)),this.shake>0&&(this.camera.position.x+=(Math.random()-.5)*this.shake*.6,this.camera.position.y+=(Math.random()-.5)*this.shake*.4);const l=new N(e.x+n.x*5,(e.y||.1)+1.3,e.z+n.z*5);this.camera.lookAt(l)}getSpeedKmh(){return this.active?Math.abs(this.active.speed||0)*3.6:0}serialize(){return{ownedId:this.ownedId,parked:this.parked.filter(t=>t.owned||t===this.boat).map(t=>({id:t.id,type:t.type,x:t.x,z:t.z,heading:t.heading,fuel:t.fuel,damage:t.damage,owned:t.owned}))}}}const fx=["João","Pedro","Lucas","Gabriel","Rafael","Bruno","Thiago","Diego","Felipe","Marcelo","Rodrigo","André","Gustavo","Leandro","Caio","Vitor","Renato","Fábio","Sérgio","Paulo","Ricardo","Alex","Wesley","Wallace","Cleiton","Anderson","Jailson","Carlinhos","Zé","Chico"],px=["Maria","Ana","Juliana","Fernanda","Camila","Larissa","Patrícia","Aline","Bruna","Letícia","Vanessa","Débora","Jéssica","Tatiane","Rafaela","Bianca","Carolina","Daniela","Renata","Gabriela","Luana","Michele","Sandra","Cláudia","Rose","Cida","Dona Neide","Tia Zélia"],mx=["Silva","Santos","Oliveira","Souza","Pereira","Lima","Carvalho","Ferreira","Almeida","Ribeiro","Rocha","Nascimento","Barbosa","Araújo","Melo","Gomes","Martins","Dias","Teixeira","Moreira","Costa","Cardoso","Moura","Freitas"],gx=["Motorista de ônibus","Vendedora","Garçom","Professora","Enfermeira","Segurança","Motoboy","Cozinheira","Mecânico","Técnico de TI","Farmacêutica","Comerciante","Pescador","Músico","Estudante","Motorista de aplicativo","Faxineira","Padeiro","Dentista","Engenheira","Agricultor","Vendedor ambulante","Pedreiro","Manicure","Policial de folga","Jornalista","Designer","Funcionário público","Cabeleireiro"],xx=["simpático","desconfiado","brincalhão","fofoqueiro","tímido","festeiro","trabalhador","religioso","malandro","sério","sonhador","estressado","solidário","vaidoso"],_x=["Flamengo","Corinthians","Palmeiras","Vasco","Fluminense","Botafogo","São Paulo","Grêmio","Internacional","Bahia","Sport","Cruzeiro","Atlético-MG","Santos"],vx=["feijoada","açaí","pão de queijo","coxinha","pastel","churrasco","moqueca","baião de dois","tapioca","bolo de milho","hot dog","marmita","frango com quiabo","farofa"],Mx=["samba","funk carioca","sertanejo","pagode","forró","MPB","rock nacional","gospel","rap","axé"],yx=["Centro","Copacabana","Rocinha","Jardins","Paulista","Lapa","Lagoa","Porto","Interior"],wx=["abrir o próprio negócio","comprar uma casa na praia","passar no concurso","viajar para o Nordeste","colocar os filhos na faculdade","ser reconhecido como artista","pagar as contas em dia","aposentar na roça"],Sx=[9263675,11039050,7291691,12159587,5911840,13212532,8212275],bx=[15914063,14241597,3112888,4168282,15790057,9323693,15237178,4869973,13196682,2989458,1908514,16117983],Ex=[2832981,2237994,4864813,7044234,2910794,8022608,4013373,10194029],Tx=[1511692,2365970,3877402,921102,5914672,8022618,10521194];function Ax(i,t){const e=[];for(let n=0;n<i;n++){const s=t()>.52,a=`${Qe(t,s?px:fx)} ${Qe(t,mx)}`,o=16+Math.floor(t()*63),r=o<22&&t()>.55?"Estudante":Qe(t,gx),c=[];for(;c.length<2;){const l=Qe(t,xx);c.includes(l)||c.push(l)}e.push({id:"npc"+n,name:a,age:o,female:s,job:r,traits:c,team:Qe(t,_x),food:Qe(t,vx),music:Qe(t,Mx),district:Qe(t,yx),dream:Qe(t,wx),mood:Qe(t,["tranquilo","animado","cansado","apressado","desconfiado","feliz"]),skin:Qe(t,Sx),shirt:Qe(t,bx),pants:Qe(t,Ex),hair:Qe(t,Tx),hasUmbrella:t()>.5,hasBag:t()>.55,heightScale:.9+t()*.18,widthScale:.92+t()*.16,memory:{met:0,chats:0,lastTopic:null,affinity:0,gifts:0},schedule:{wake:5.5+t()*2,workStart:7+t()*2,workEnd:16+t()*3,sleep:22+t()*2},voice:.8+t()*.5})}return e}class Cx{constructor(t,e,n,s="high"){this.scene=t,this.world=e,this.player=n,this.rng=Hn(3311),this.quality=s,this.maxCount=s==="ultra"?110:s==="high"?88:s==="medium"?64:42,this.identities=Ax(520,this.rng),this.active=[],this.conversation=null,this.clock=0,this.talkedTo=new Set,this.buildInstances(),this.populate()}buildInstances(){const t=new Y(1,1,1),e=t.clone().translate(0,-.5,0),n=t.clone().translate(0,-.5,0),s=new De(.5,8,6),a=new De(.5,8,5,0,Math.PI*2,0,Math.PI*.55),o=new Y(1,1,1),r=new Y(1,1,1),c=new kn(1,.45,8),l=(p=.82)=>new O({color:16777215,roughness:p}),h=this.maxCount,d=(p,u,x=!1)=>{const g=new sa(p,u,h);return g.instanceMatrix.setUsage(qd),g.frustumCulled=!1,g.castShadow=x&&this.quality!=="low",g.receiveShadow=!1,g.count=0,this.scene.add(g),g};this.torso=d(t,l(.85),!0),this.head=d(s,l(.7),!0),this.hair=d(a,l(.9)),this.armL=d(e,l(.75)),this.armR=d(e,l(.75)),this.legL=d(n,l(.85),!0),this.legR=d(n,l(.85),!0),this.eyes=d(o,new Ze({color:1709072})),this.bag=d(r,l(.9)),this.umbrella=d(c,new O({color:16777215,roughness:.9,side:Te})),this.parts=[this.torso,this.head,this.hair,this.armL,this.armR,this.legL,this.legR,this.eyes,this.bag,this.umbrella],this._m1=new fe,this._m2=new fe,this._q=new Yi,this._v=new N,this._s=new N,this._root=new fe}populate(){for(let t=0;t<this.maxCount;t++){const e=this.makeActive(this.identities[t]);this.active.push(e)}}makeActive(t){const e=this.randomAnchor(20,150),n=Math.random()*Math.PI*2,s=1+Math.random()*3;let a=e.x+Math.cos(n)*s,o=e.z+Math.sin(n)*s;(this.world.isBlocked(a,o,.5)||this.world.isWater(a,o))&&(a=e.x,o=e.z);const r=this.routinePoints(e);return{identity:t,x:a,z:o,y:this.world.groundHeight(a,o),yaw:Math.random()*Math.PI*2,speed:0,anim:Math.random()*6,state:"walk",timer:1+Math.random()*5,tx:a,tz:o,anchor:e,home:r.home,work:r.work,meal:r.meal,social:r.social,walking:!0,heightScale:t.heightScale,widthScale:t.widthScale,knocked:0,mood:t.mood,wet:!1,hasUmbrella:t.hasUmbrella,phase:Math.random()*10}}routinePoints(t){const e=s=>s&&!this.world.isBlocked(s.x,s.z,.5)&&!this.world.isWater(s.x,s.z),n=(s,a,o)=>{const r=this.world.crowdAnchors||[];for(let c=0;c<r.length;c++){const l=r[c];if(!(Math.hypot(l.x-t.x,l.z-t.z)<Math.max(s,14))&&e(l))return l}return t};return{home:t,work:n(26),meal:n(8),social:n(8)}}routineTarget(t){const e=this.world.env;if(!e||!t.home)return null;const n=e.timeOfDay,s=t.identity,a=s.schedule||{wake:5.5,workStart:7,workEnd:16,sleep:22},o=r=>{const c=t[r];return c?{x:c.x,z:c.z}:null};if(n<a.wake||n>a.sleep)return o("home");if(n<a.workStart)return o("work");if(n>=12&&n<13.5)return o("meal");if(n<a.workEnd)return null;if(n>=20){const r=/lanchonete|restaurante|Garçom|comerciante|Vendedora|Cozinheira/.test(s.job||""),c=(s.traits||[]).some(l=>l==="festeiro"||l==="brincalhão"||l==="sonhador");if(r||c)return o("social")}return o("home")}nextTarget(t){return this.routineTarget(t)}randomAnchor(t=18,e=140){var l;const n=this.player.pos.x,s=this.player.pos.z,a=this.world.crowdAnchors.filter(h=>{const d=Math.hypot(h.x-n,h.z-s);return d>t&&d<e}),o=((l=this.world.env)==null?void 0:l.timeOfDay)??17;let r=a;if(o>16&&o<21&&(r=a.filter(h=>h.z>560||h.district==="copacabana"||Math.random()>.6)),r.length===0&&(r=a),r.length===0)return{x:n+(Math.random()-.5)*60,z:s+(Math.random()-.5)*60};for(let h=0;h<8;h++){const d=r[Math.floor(Math.random()*r.length)];if(!this.world.isBlocked(d.x,d.z,.5)&&!this.world.isWater(d.x,d.z))return this.jitterAnchor(d)}const c=r[Math.floor(Math.random()*r.length)];return this.jitterAnchor(c)}jitterAnchor(t){const e=1+Math.random()*4,n=Math.random()*Math.PI*2,s=t.x+Math.cos(n)*e,a=t.z+Math.sin(n)*e;return this.world.isBlocked(s,a,.5)||this.world.isWater(s,a)?{...t}:{...t,x:s,z:a}}findNear(t,e,n=3){let s=null,a=n;for(const o of this.active){if(o.knocked>0)continue;const r=Math.hypot(o.x-t,o.z-e);r<a&&(a=r,s=o)}return s}nearestTalkable(t,e=3){let n=null,s=e;for(const a of this.active){if(a.knocked>0)continue;const o=Math.hypot(a.x-t.x,a.z-t.z);o<s&&(s=o,n=a)}return n}knock(t,e=8){t.knocked=3.5,t.speed=0,t.knockForce=Math.min(20,e),t.state="down"}startTalk(t){this.conversation=t,t.state="talk",t.timer=999,t.identity.memory.met++,t.identity.memory.chats++,this.talkedTo.add(t.identity.id),window.dispatchEvent(new CustomEvent("gta:npcTalk",{detail:t.identity}))}endTalk(){this.conversation&&(this.conversation.state="walk",this.conversation.timer=.2,this.conversation=null)}update(t,e,n){this.clock+=t,this.world.env=e,e.timeOfDay;const s=n.wanted,a=e.rainAmount,o=n.pos.x,r=n.pos.z,c=e.isNight?Math.floor(this.maxCount*.62):this.maxCount;for(;this.active.length<c;){const l=this.identities[Math.floor(Math.random()*this.identities.length)];this.active.push(this.makeActive(l))}if(this.active.length>c)for(let l=this.active.length-1;l>=0&&this.active.length>c;l--)this.active[l]!==this.conversation&&this.active.splice(l,1);for(let l=0;l<this.active.length;l++){const h=this.active[l],d=Math.hypot(h.x-o,h.z-r),p=this.conversation===h;if(d>230){h.state="walk";const u=this.nextTarget(h)||this.randomAnchor(25,170);h.x=u.x,h.z=u.z,h.y=this.world.groundHeight(u.x,u.z),h.anchor=u,h.tx=u.x,h.tz=u.z,h.knocked=0;continue}if(h.knocked>0){if(h.knocked-=t,h.y=Math.max(this.world.groundHeight(h.x,h.z)-.2,h.y-t*4),h.knocked<=0){const u=this.nextTarget(h)||this.randomAnchor(30,120);h.x=u.x,h.z=u.z,h.y=this.world.groundHeight(u.x,u.z),h.state="walk",h.tx=u.x,h.tz=u.z}}else if(p){const u=o-h.x,x=r-h.z;h.yaw=Math.atan2(u,x),h.speed=0,h.state="talk"}else{if(s>=2&&d<14){const u=h.x-o,x=h.z-r,g=Math.hypot(u,x)||1;h.tx=Tt(h.x+u/g*18,-900,900),h.tz=Tt(h.z+x/g*18,-900,900),h.speed=4.6,h.state="flee",h.timer=2.2}if(h.timer-=t,h.state==="flee"&&h.timer<=0&&(h.state="walk",h.timer=1,h.speed=0),h.state==="walk"||h.state==="flee"){const u=h.tx-h.x,x=h.tz-h.z,g=Math.hypot(u,x);if(g<.9){h.state="idle",h.timer=.8+Math.random()*3.5,h.speed=0;const m=this.nextTarget(h);m&&(h.tx=m.x,h.tz=m.z)}else{const m=h.state==="flee"?4.6:a>.25?2:1.15+Math.random()*.35;h.speed=m;const f=h.x+u/g*m*t,y=h.z+x/g*m*t;if(!this.world.isBlocked(f,y,.35)&&!this.world.isWater(f,y))h.x=f,h.z=y,h.yaw=Math.atan2(u,x);else{const w=this.nextTarget(h)||this.randomAnchor(8,60);h.tx=w.x,h.tz=w.z}}}else if(h.state==="idle"&&(h.speed=0,h.timer<=0)){const u=this.nextTarget(h);u?(h.state="walk",h.timer=.3,h.tx=u.x,h.tz=u.z):h.timer=.6}}h.y=this.world.groundHeight(h.x,h.z),h.anim+=t*(h.speed>.1?2.2+h.speed*2.4:.8)}this.updateInstances(t,e)}updateInstances(t,e){const n=this.active.length;for(const p of this.parts)p.count=n;const s=this._root,a=this._m1,o=this._m2,r=this._v,c=this._s,l=this._q,h=e.rainAmount>.18,d=(p,u,x,g,m,f,y,w,M,b,S)=>{r.set(x,g,m),l.setFromEuler(new Dn(f,0,y)),c.set(w,M,b),o.compose(r,l,c),a.multiplyMatrices(s,o),p.setMatrixAt(u,a),S!==void 0&&p.setColorAt(u,S instanceof pt?S:new pt(S))};for(let p=0;p<n;p++){const u=this.active[p],x=u.identity,g=u.heightScale,m=u.widthScale,f=u.speed>.2?Math.abs(Math.sin(u.anim))*.035:Math.sin(this.clock*1.3+p)*.006,y=u.y+f-(u.knocked>0?.75:0);r.set(u.x,y,u.z),l.setFromEuler(new Dn(u.knocked>0?-Math.PI/2:0,u.yaw,0)),c.set(g*m,g,g*m),s.compose(r,l,c);const w=u.speed>.2?Math.sin(u.anim)*.55:Math.sin(this.clock*.8+p)*.03,M=u.state==="talk"?Math.sin(this.clock*2+p)*.22-.2:-w*.75,b=u.speed>.2?w:0,S=new pt(x.shirt),E=new pt(x.skin),R=new pt(x.pants),_=new pt(x.hair);d(this.torso,p,0,1.16,0,0,0,.52,.64,.3,S),d(this.head,p,0,1.72,0,0,0,.36,.4,.36,E),d(this.hair,p,0,1.78,0,0,0,.4,.42,.4,_),d(this.eyes,p,0,1.75,u.knocked>0?.16:.17,0,0,.18,.028,.02,1118481),d(this.armL,p,-.32,1.45,0,M,.08,.135,.58,.135,E),d(this.armR,p,.32,1.45,0,-M,-.08,.135,.58,.135,E),d(this.legL,p,-.14,.86,0,b,0,.185,.84,.2,R),d(this.legR,p,.14,.86,0,-b,0,.185,.84,.2,R),x.hasBag&&u.knocked<=0?d(this.bag,p,0,1.12,-.24,0,0,.32,.36,.16,new pt(3686730)):d(this.bag,p,0,-50,0,0,0,.001,.001,.001,new pt(3686730)),h&&u.hasUmbrella?d(this.umbrella,p,.08,2.25,.05,0,0,1,.7,1,new pt(2239027)):d(this.umbrella,p,0,-50,0,0,0,.001,.001,.001)}for(const p of this.parts)p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}getTalkableInfo(t){return{name:t.identity.name,age:t.identity.age,job:t.identity.job,traits:t.identity.traits,mood:t.mood,district:t.identity.district,team:t.identity.team,memory:t.identity.memory}}}const Ga={x:90,z:596};class Rx{constructor(t,e,n,s){this.scene=t,this.world=e,this.player=n,this.vehicles=s,this.units=[],this.cooldown=0,this.evadeTimer=0,this.fineCooldown=0,this.speedTimer=0,this.sirensOn=!1,this.arresting=!1,this.arrestTimer=0,this.yearCount=0,this.buildStation(),window.addEventListener("gta:crime",a=>this.addWanted(a.detail.stars||1,a.detail.message))}buildStation(){const t=new qt,e=new O({color:1911365,roughness:.8}),n=new O({color:1382948,roughness:.9}),s=new O({color:9263675,roughness:.8});for(const[a,o,r]of[[-5,2,.2],[5,2,-.2]]){const c=new qt,l=new I(new Y(.55,.66,.32),e);l.position.y=1.2,c.add(l);const h=new I(new De(.18,10,8),s);h.position.y=1.72,c.add(h);const d=new I(new Ot(.2,.2,.1,10),e);d.position.y=1.85,c.add(d);for(const u of[-.14,.14]){const x=new I(new Y(.18,.8,.2),n);x.position.set(u,.45,0),c.add(x)}const p=new I(new Y(.58,.09,.34),new O({color:273}));p.position.y=.92,c.add(p),c.position.set(Ga.x+a,.16,Ga.z+o),c.rotation.y=r,t.add(c)}this.scene.add(t)}addWanted(t,e){const n=this.player;n.wanted=Tt(n.wanted+t,0,5),n.stats.mood=Tt(n.stats.mood-t*3,0,100),this.evadeTimer=0,window.dispatchEvent(new CustomEvent("gta:wanted",{detail:{level:n.wanted,message:e}})),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:e||"Você está sendo procurado!",kind:"danger"}})),this.ensureUnits()}setWanted(t){this.player.wanted=Tt(t,0,5),window.dispatchEvent(new CustomEvent("gta:wanted",{detail:{level:this.player.wanted}})),this.player.wanted>0&&this.ensureUnits()}ensureUnits(){const t=this.player.wanted===0?0:Math.min(4,1+Math.floor(this.player.wanted/1.4));for(;this.units.length<t;)this.spawnUnit()}spawnUnit(){const t=this.player.pos,e=this.roadCandidate(42,105);let n,s;if(e)n=e.x,s=e.z;else{const r=Math.random()*Math.PI*2,c=55+Math.random()*45;n=t.x+Math.cos(r)*c,s=t.z+Math.sin(r)*c}const a=ro("police",1911354,!1);a.position.set(n,.1,s),this.scene.add(a);const o={mesh:a,x:n,z:s,heading:0,speed:0,type:"police",damage:0,fuel:50,lightPhase:0,stuck:0,y:.1};o.heading=Math.atan2(t.x-n,t.z-s),a.rotation.y=o.heading,this.units.push(o),window.dispatchEvent(new CustomEvent("gta:sirenStart"))}nearestGrid(t){return Kt.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e,Kt[0])}roadCandidate(t=25,e=100){const n=this.player.pos,s=[];for(let a=0;a<28;a++){const o=a/28*Math.PI*2;for(const r of[t,(t+e)*.5,e]){let c=n.x+Math.cos(o)*r,l=n.z+Math.sin(o)*r;const h=this.nearestGrid(c),d=this.nearestGrid(l);Math.abs(h-c)<Math.abs(d-l)?c=h:l=d;const p=Math.hypot(c-n.x,l-n.z);p<t-1||p>e+24||this.world.isBlocked(c,l,1.4)||s.push({x:c,z:l})}}return s.length?s[Math.floor(Math.random()*s.length)]:null}relocateUnit(t){const e=this.roadCandidate(20,55);return e?(t.x=e.x,t.z=e.z,t.speed=3,t.stuck=0,t.heading=Math.atan2(this.player.pos.x-t.x,this.player.pos.z-t.z),t.mesh.position.set(t.x,.08,t.z),t.mesh.rotation.y=t.heading,!0):!1}update(t){var a;const e=this.player;if(this.cooldown-=t,this.fineCooldown-=t,this.ensureUnits(),this.arresting){this.arrestTimer-=t,this.arrestTimer<=0&&this.finishArrest();return}const n=o=>Math.hypot(o.x-e.pos.x,o.z-e.pos.z);for(const o of this.units){const r=this.vehicles.active||e.pos,c=r.x,l=r.z;let h=Math.atan2(c-o.x,l-o.z);const d=Math.hypot(c-o.x,l-o.z),p=14+e.wanted*3.5,u=e.wanted>0?d>14?p:d>6?7:0:0;o.speed=ze(o.speed,u,2.2,t);const x=(h-o.heading+Math.PI*3)%(Math.PI*2)-Math.PI;o.heading+=Tt(x,-1.8*t*(.8+o.speed/20),1.8*t*(.8+o.speed/20));const g=Math.sin(o.heading),m=Math.cos(o.heading),f=o.x+g*o.speed*t,y=o.z+m*o.speed*t;if(!(this.world.isBlocked(f,y,1.1)||!this.vehicles.active&&!1))o.x=f,o.z=y,o.stuck=0;else if(o.speed*=.4,o.stuck+=t,o.heading+=t*1.6,o.stuck>1.2&&!this.relocateUnit(o)){const b=this.world.colliders.resolve(new N(o.x,0,o.z),1.2);o.x=b.x,o.z=b.z,o.stuck=0}o.mesh.position.set(o.x,.08,o.z),o.mesh.rotation.y=o.heading,o.mesh.rotation.z=ze(o.mesh.rotation.z,-Tt(x,-1,1)*.06,6,t);const M=performance.now()/220;o.mesh.userData.lightbar&&(o.mesh.userData.lightbar.red.material.emissiveIntensity=Math.sin(M)>0?2.2:.15,o.mesh.userData.lightbar.blue.material.emissiveIntensity=Math.sin(M+Math.PI)>0?2.2:.15);for(const b of o.mesh.userData.wheels||[])b.visible&&(b.rotation.x+=o.speed*t/.34)}if(e.wanted>0&&!this.vehicles.active){for(const o of this.units)if(Math.hypot(o.x-e.pos.x,o.z-e.pos.z)<4.4){this.startArrest();break}}else if(e.wanted>0&&this.vehicles.active&&this.vehicles.active.speed<3.5){for(const o of this.units)if(Math.hypot(o.x-e.pos.x,o.z-e.pos.z)<5.4){this.startArrest();break}}const s=this.units.length?Math.min(...this.units.map(n)):999;if(e.wanted>0&&s>130?(this.evadeTimer+=t,this.evadeTimer>8&&(this.evadeTimer=0,e.wanted=Math.max(0,e.wanted-1),window.dispatchEvent(new CustomEvent("gta:wanted",{detail:{level:e.wanted}})),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:e.wanted===0?"Você despistou a polícia.":"A polícia perdeu seu rastro...",kind:"success"}})),e.wanted===0&&this.clearUnits())):s<90&&(this.evadeTimer=0),this.vehicles.active&&this.vehicles.active.type!=="helicopter"&&this.vehicles.active.type!=="boat"){this.vehicles.getSpeedKmh()>95?this.speedTimer+=t:this.speedTimer=Math.max(0,this.speedTimer-t),this.speedTimer>1.2&&this.fineCooldown<=0&&(this.speedTimer=0,this.fineCooldown=10,this.fine(293.47,"Excesso de velocidade (radar eletrônico)"));const r=this.vehicles.active,c=Kt.reduce((h,d)=>Math.abs(d-r.x)<Math.abs(h-r.x)?d:h,Kt[0]),l=Kt.reduce((h,d)=>Math.abs(d-r.z)<Math.abs(h-r.z)?d:h,Kt[0]);if(Math.abs(r.x-c)<9&&Math.abs(r.z-l)<9&&Math.abs(r.speed)>3&&this.fineCooldown<=0){const h=(a=this.world.signals)==null?void 0:a.find(d=>d.x===c&&d.z===l);if(h){const d=Math.abs(Math.sin(r.heading))>Math.abs(Math.cos(r.heading))?"ew":"ns";h[d]==="red"&&(this.fineCooldown=12,this.fine(195.23,"Avanço de sinal vermelho"))}}}if(e.wanted===0&&this.units.length&&this.cooldown<=0){this.cooldown=8;const o=this.units.shift();this.scene.remove(o.mesh),this.units.length||window.dispatchEvent(new CustomEvent("gta:sirenStop"))}}fine(t,e){this.player.money=Math.max(0,this.player.money-t),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Multa: ${e} — R$ ${t.toFixed(2)}`,kind:"danger"}})),window.dispatchEvent(new CustomEvent("gta:fine",{detail:{value:t,label:e}}))}startArrest(){if(this.arresting)return;this.arresting=!0,this.arrestTimer=2.6;const t=350+this.player.wanted*320;this.fine(t,"Prisão em flagrante"),window.dispatchEvent(new CustomEvent("gta:arrest",{detail:{fine:t,level:this.player.wanted}})),this.arrestFine=t}finishArrest(){this.arresting=!1,this.player.wanted=0,this.vehicles.active&&this.vehicles.exit(),this.player.teleport(Ga.x,Ga.z+3),this.player.stats.mood=Tt(this.player.stats.mood-15,0,100),this.player.stats.energy=Tt(this.player.stats.energy-20,0,100),this.clearUnits(),window.dispatchEvent(new CustomEvent("gta:wanted",{detail:{level:0}})),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Liberado após pagar a fiança. Ficha registrada.",kind:"danger"}}))}clearUnits(){for(const t of this.units)this.scene.remove(t.mesh);this.units.length=0,window.dispatchEvent(new CustomEvent("gta:sirenStop"))}serialize(){return{wanted:this.player.wanted,fines:this.fineCount||0}}}function Ji(i,t=[]){const e=new qt,n=new O({vertexColors:!0,roughness:.9}),s=Wt(i,null).geometry,a=new I(s,n);return a.castShadow=!0,e.add(a),e}function ae(i,t,e,n,s,a,o,r,c=0,l=0,h=0){const d=new Y(t,e,n);return c&&d.rotateX(c),l&&d.rotateY(l),h&&d.rotateZ(h),d.translate(s,a,o),Je(d,r),i.push(d),d}function Ei(i,t,e,n,s,a,o=1,r=1,c=1){const l=new De(t,7,5);l.scale(o,r,c),l.translate(e,n,s),Je(l,a),i.push(l)}function Px(i=13208139){const t=[];ae(t,.34,.32,.85,0,.52,0,i),ae(t,.27,.26,.32,0,.66,.5,i),ae(t,.18,.16,.26,0,.56,.7,i),Ei(t,.07,0,.62,.84,2892056),ae(t,.09,.18,.06,-.09,.82,.47,9067051),ae(t,.09,.18,.06,.09,.82,.47,9067051);for(const[n,s]of[[-.12,.3],[.12,.3],[-.12,-.3],[.12,-.3]])ae(t,.1,.42,.1,n,.25,s,i);ae(t,.06,.32,.06,0,.7,-.5,i,-.6);const e=Ji(t);return e.scale.setScalar(1),e}function Ix(i=9080726){const t=[];ae(t,.22,.2,.55,0,.42,0,i),Ei(t,.12,0,.53,.32,i),ae(t,.06,.12,.04,-.06,.67,.3,i),ae(t,.06,.12,.04,.06,.67,.3,i);for(const[e,n]of[[-.08,.18],[.08,.18],[-.08,-.18],[.08,-.18]])ae(t,.07,.3,.07,e,.2,n,i);return ae(t,.05,.3,.05,0,.55,-.32,i,-1),Ji(t)}function Lx(){const i=[];ae(i,.55,.5,1.15,0,.62,0,9268037),ae(i,.38,.36,.45,0,.68,.62,9793864),ae(i,.26,.22,.3,0,.57,.86,8215608),Ei(i,.035,0,.86,.97,1971984);for(const[t,e]of[[-.2,.35],[.2,.35],[-.2,-.35],[.2,-.35]])ae(i,.14,.3,.14,t,.2,e,8215608);return ae(i,.08,.1,.06,0,.95,.5,5913634),Ji(i)}function Dx(){const i=[];ae(i,1,.9,2.1,0,1.3,0,15921126),ae(i,.55,.55,.7,0,1.5,1.25,15921126),ae(i,.4,.3,.35,0,1.36,1.62,15253680),ae(i,.5,.22,.4,.28,1.62,.3,2763306),ae(i,.42,.2,.5,-.3,1.2,-.6,2763306);for(const[t,e]of[[-.35,.7],[.35,.7],[-.35,-.7],[.35,-.7]])ae(i,.2,.95,.2,t,.47,e,15262420);return ae(i,.06,1,.06,0,1.2,-1.1,9077623,-.4),ae(i,.14,.12,.14,-.2,1.75,1.22,14209728),ae(i,.14,.12,.14,.2,1.75,1.22,14209728),Ji(i)}function Ux(){const i=[];Ei(i,.24,0,.32,0,15921126,.9,1,1.1),Ei(i,.14,0,.62,.16,15921126),ae(i,.08,.05,.12,0,.62,.3,15246138),ae(i,.18,.08,.12,0,.75,.15,12597547);for(const t of[-.08,.08])ae(i,.04,.18,.04,t,.1,0,15246138);return Ji(i)}function Nx(){const i=[];ae(i,.28,.34,.34,0,.55,0,7031343),Ei(i,.16,0,.82,.1,5913122),ae(i,.14,.12,.16,0,.78,.24,13214330);for(const t of[-.12,.12])ae(i,.07,.38,.07,t,.24,.1,5913122);return ae(i,.06,.5,.06,0,.55,-.32,5913122,-1.1),Ji(i)}function Fx(){const i=[];ae(i,.5,.24,2.6,0,.22,0,3163434),ae(i,.34,.18,.8,0,.2,1.5,3822128),ae(i,.3,.1,.2,0,.18,1.95,2767908);for(let t=0;t<8;t++)ae(i,.1,.1,.1,0,.36,-.9+t*.28,2373151);for(const[t,e]of[[-.3,.6],[.3,.6],[-.3,-.5],[.3,-.5]])ae(i,.12,.12,.24,t,.08,e,2767908);return ae(i,.1,.06,1.2,0,.1,-1.7,2767908),Ei(i,.03,-.1,.32,1.65,14202938),Ei(i,.03,.1,.32,1.65,14202938),Ji(i)}class zx{constructor(t,e,n){this.scene=t,this.world=e,this.player=n,this.rng=Hn(1212),this.animals=[],this.pet=null,this.build()}add(t,e,n,s={}){let a;if(t==="dog")a=Px(s.color);else if(t==="cat")a=Ix(s.color);else if(t==="capivara")a=Lx();else if(t==="cow")a=Dx();else if(t==="chicken")a=Ux();else if(t==="monkey")a=Nx();else if(t==="jacare")a=Fx();else return null;a.position.set(e,.1,n);const o=t==="cow"?1:t==="capivara"?1.05:t==="cat"?.9:.95+this.rng()*.2;a.scale.setScalar(o),this.scene.add(a);const r={kind:t,mesh:a,x:e,z:n,homeX:e,homeZ:n,yaw:this.rng()*Math.PI*2,speed:0,tx:e,tz:n,timer:1+this.rng()*3,anim:this.rng()*6,pet:!1,name:s.name||null,hunger:60,scale:o,adopted:!1};return this.animals.push(r),r}build(){this.add("dog",40,624,{color:13208139,name:"Caramelo"}),this.add("dog",-120,626,{color:4864554,name:"Pandora"}),this.add("dog",190,622,{color:15262424,name:"Branquinho"}),this.add("cat",22,618,{color:9080726,name:"Mimi"}),this.add("cat",-60,621,{color:14263131,name:"Frajola"});for(let t=0;t<6;t++){const e=this.rng()*Math.PI*2;this.add("capivara",Re.x+Math.cos(e)*90,Re.z+Math.sin(e)*90)}this.add("dog",ce.x-60,ce.z+80,{color:7031343,name:"Zezinho"}),this.add("monkey",ce.x+20,ce.z+20),this.add("monkey",ce.x-40,ce.z-20),this.add("monkey",ce.x+60,ce.z+40);for(let t=0;t<8;t++)this.add("cow",-880+(this.rng()-.5)*100,80+(this.rng()-.5)*160);for(let t=0;t<6;t++)this.add("chicken",-940+(this.rng()-.5)*60,300+(this.rng()-.5)*60);this.add("jacare",-330,430),this.add("jacare",-280,380),this.buildBirds()}buildBirds(){const t=[],e=new Gt(1.1,.34);e.rotateX(-Math.PI/2),e.translate(.55,0,0),Je(e,2764083),t.push(e);const n=e.clone();n.scale(-1,1,1),t.push(n);const s=new De(.18,5,4);s.scale(1,.7,1.7),Je(s,3685442),t.push(s);const a=Wt(t,null).geometry,o=new O({vertexColors:!0,roughness:.9,side:Te});this.birds=new sa(a,o,46),this.birdData=[];for(let r=0;r<46;r++){const c=this.rng()*Math.PI*2,l=40+this.rng()*260;this.birdData.push({a:c,r:l,y:22+this.rng()*45,speed:.05+this.rng()*.12,x:0,z:0,phase:this.rng()*10,cx:-20+this.rng()*200,cz:640})}this.scene.add(this.birds)}nearest(t,e=3.2){let n=null,s=e;for(const a of this.animals){const o=Math.hypot(a.x-t.x,a.z-t.z);o<s&&(s=o,n=a)}return n}adopt(t){return t.kind!=="dog"||t.adopted?!1:(t.adopted=!0,t.pet=!0,t.name=t.name||"Caramelo",this.pet=t,this.player.adoptedPet={name:t.name,kind:"dog"},window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`${t.name} foi adotado! Ele agora te acompanha.`}})),!0)}feed(t){return t?(t.hunger=100,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Você alimentou ${t.name||"o animal"}.`}})),!0):!1}update(t,e){const n=this.player.pos.x,s=this.player.pos.z;for(const r of this.animals){const c=Math.hypot(r.x-n,r.z-s);let l=r.tx,h=r.tz,d=.8;if(r.adopted)l=n,h=s,d=c>8?4.2:c>3.2?2.2:0,c<2.4&&(d=0);else if(c<5.5&&r.kind!=="jacare"){const y=r.x-n,w=r.z-s,M=Math.hypot(y,w)||1;l=r.x+y/M*10,h=r.z+w/M*10,d=r.kind==="cow"?2.2:4.6,r.timer=1}else r.kind==="jacare"?c<8&&(l=n,h=s,d=c<3?0:2.2,c<2.2&&(this.player.damage(t*12),this.player.stats.mood=Tt(this.player.stats.mood-t*2,0,100))):(r.timer-=t,r.timer<=0&&(r.timer=2+this.rng()*6,r.tx=r.homeX+(this.rng()-.5)*34,r.tz=r.homeZ+(this.rng()-.5)*34,l=r.tx,h=r.tz));const p=l-r.x,u=h-r.z,x=Math.hypot(p,u);if(x>.6&&d>.01){const y=r.x+p/x*d*t,w=r.z+u/x*d*t,M=r.kind==="jacare"||r.kind==="capivara";!this.world.isBlocked(y,w,.4)&&(M||!this.world.isWater(y,w))?(r.x=y,r.z=w,r.yaw=Math.atan2(p,u)):(r.tx=r.homeX+(this.rng()-.5)*30,r.tz=r.homeZ+(this.rng()-.5)*30,r.timer=2),r.anim+=t*(d+2)}Math.hypot(r.x-r.homeX,r.z-r.homeZ)>80&&!r.adopted&&(r.x=r.homeX,r.z=r.homeZ),r.adopted||(d=0);const g=r.kind==="jacare"||r.kind==="capivara",m=this.world.isWater(r.x,r.z)&&g?-.12:this.world.groundHeight(r.x,r.z),f=Math.sin(r.anim)*(r.kind==="dog"||r.kind==="cat"?.03:.015);r.mesh.position.set(r.x,m+(g&&this.world.isWater(r.x,r.z)?.15:.02)+f,r.z),r.mesh.rotation.y=r.yaw,r.hunger=Tt(r.hunger-t*.02,0,100)}const a=this._dummy||(this._dummy=new Le),o=performance.now()*.001;for(let r=0;r<this.birdData.length;r++){const c=this.birdData[r];c.a+=c.speed*t;const l=c.cx+Math.cos(c.a)*c.r,h=c.cz+Math.sin(c.a)*c.r;a.position.set(l,c.y+Math.sin(o+c.phase)*2,h),a.rotation.y=-c.a,a.rotation.z=Math.sin(o*6+c.phase)*.25,a.rotation.x=0;const d=.7+Math.sin(c.phase)*.2;a.scale.setScalar(d),a.updateMatrix(),this.birds.setMatrixAt(r,a.matrix)}this.birds.instanceMatrix.needsUpdate=!0}}const Ox=[{id:"entrega",name:"Entregador RangoJá",icon:"🛵",desc:"Retire o pedido no Mercado Popular e entregue no destino.",base:95,level:1,xp:0,color:"#e8803a"},{id:"taxi",name:"Motorista de aplicativo",icon:"🚕",desc:"Busque o passageiro no ponto de táxi e leve ao destino.",base:70,level:1,xp:0,color:"#f2c230"},{id:"corrida",name:"Corrida de rua",icon:"🏁",desc:"Passe por 5 checkpoints antes do tempo acabar.",base:650,level:1,xp:0,color:"#d94f3d"},{id:"pesca",name:"Pescador",icon:"🎣",desc:"Pesque no píer da praia e venda o pescado.",base:45,level:1,xp:0,color:"#2f7fb8"},{id:"mecanico",name:"Ajudante de oficina",icon:"🔧",desc:"Conserte veículos na Oficina do Baiano.",base:120,level:1,xp:0,color:"#8a9198"}],Bx=[{id:"kitnet",name:"Kitnet da Praia",price:0,owned:!0,icon:"🏠",desc:"Seu cantinho em Copacabana, a 30 segundos do mar.",income:0},{id:"apto",name:"Apartamento Copacabana",price:38e4,icon:"🏢",desc:"2 quartos, vista lateral do mar, portaria 24h.",income:1800},{id:"casa",name:"Casa nos Jardins",price:62e4,icon:"🏡",desc:"3 quartos, quintal com mangueira e churrasqueira.",income:2600},{id:"cobertura",name:"Cobertura Ipanema",price:145e4,icon:"🌅",desc:"Piscina privativa, vista do Arpoador e do Cristo.",income:6500},{id:"loja",name:"Loja no Centro",price:25e4,icon:"🏪",desc:"Ponto comercial movimentado na Av. Paulista.",income:1400},{id:"fazenda",name:"Sítio Boa Vista",price:89e4,icon:"🌾",desc:"Gado, horta e um pôr do sol sem fim no interior.",income:3100}];class kx{constructor(t,e,n,s){this.scene=t,this.world=e,this.player=n,this.npcs=s,this.jobs=Ox.map(a=>({...a})),this.activeJob=null,this.objective=null,this.raceTimer=0,this.raceIndex=0,this.deliveryStage=0,this.properties=Bx.map(a=>({...a})),this.taxesDue=0,this.day=1,this.lastObjectivePos=null,this.buildBeacon(),this.fishing={active:!1,t:0,pos:.1,dir:1,zone:.5,width:.14}}buildBeacon(){const t=new qt,e=new I(new bi(1.1,1.5,32),new Ze({color:16765499,transparent:!0,opacity:.85,side:Te,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.2,t.add(e);const n=new I(new Ot(.55,.55,14,16,1,!0),new Ze({color:16765499,transparent:!0,opacity:.14,side:Te,depthWrite:!1,blending:Vi}));n.position.y=7,t.add(n),t.visible=!1,this.scene.add(t),this.beacon=t,this.beaconRing=e}getJob(t){return this.jobs.find(e=>e.id===t)}startJob(t){const e=this.getJob(t);if(!e)return{ok:!1,message:"Emprego não encontrado"};if(this.activeJob)return{ok:!1,message:"Finalize o trabalho atual primeiro"};if(this.activeJob=e,this.raceIndex=0,t==="entrega")this.deliveryStage=0,this.setObjective(-198,589,"Retirar pedido no Mercado Popular"),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Trabalho aceito: Entregador RangoJá. Vá até o Mercado Popular.",kind:"success"}}));else if(t==="taxi")this.setObjective(-168,596,"Passageiro esperando no ponto de táxi"),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Trabalho aceito: Motorista de app. Pegue um carro e busque o passageiro.",kind:"success"}}));else if(t==="corrida"){const n=this.raceSpots();this.setObjective(n[0].x,n[0].z,"Checkpoint 1 de 5"),this.raceTimer=150,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Corrida de rua iniciada! Passe pelos 5 checkpoints.",kind:"success"}}))}else t==="pesca"?(this.setObjective(150,832,"Pesque no fim do píer"),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Vá até o píer e use [E] para pescar. Pressione [ESPAÇO] na hora certa!",kind:"success"}}))):t==="mecanico"&&(this.setObjective(198,589,"Atenda na Oficina do Baiano"),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Trabalho aceito: Ajudante de oficina. Conserte veículos na oficina.",kind:"success"}})));return{ok:!0}}raceSpots(){return[[-240,360],[-120,120],[120,-120],[360,240],[240,600]].map(([e,n])=>({x:e,z:n}))}setObjective(t,e,n){this.objective={x:t,z:e,label:n,radius:5},this.beacon&&(this.beacon.visible=!0,this.beacon.position.set(t,0,e))}clearObjective(){this.objective=null,this.beacon&&(this.beacon.visible=!1)}completeJob(t=""){if(!this.activeJob)return;const e=this.activeJob;if(e.id==="pesca"){this.activeJob=null,this.clearObjective();return}Math.hypot(this.player.pos.x-(Object.values(this.deliveryStage?{}:{})[0]||0),0);let n=e.base;for(e.id==="entrega"&&(n=95+Math.round(Math.random()*40)),e.id==="taxi"&&(n=70+Math.round(Math.random()*50)),e.id==="corrida"&&(n=650),n=Math.round(n*(1+(e.level-1)*.12)),e.xp+=25+(e.id==="corrida"?50:0);e.xp>=e.level*100;)e.xp-=e.level*100,e.level++,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`${e.name}: nível ${e.level}! Pagamentos +12%.`,kind:"success"}}));this.player.money+=n,this.player.stats.mood=Tt(this.player.stats.mood+6,0,100),this.activeJob=null,this.raceIndex=0,this.deliveryStage=0,this.clearObjective(),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Trabalho concluído! +${Me(n)}${t?" — "+t:""}`,kind:"success"}})),window.dispatchEvent(new CustomEvent("gta:jobDone",{detail:{reward:n,job:e.id}}))}update(t,e,n){if(this.beacon){const r=performance.now()*.001;this.beaconRing.scale.setScalar(1+Math.sin(r*2.5)*.08),this.beacon.rotation.y=r*.4}if(this.fishing.active&&this.updateFishing(t),!this.activeJob)return;const s=this.activeJob,a=this.player.pos;if(s.id==="corrida"){if(this.raceTimer-=t,this.raceTimer<=0){this.activeJob=null,this.clearObjective(),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Tempo esgotado! A corrida foi perdida.",kind:"danger"}}));return}const r=this.raceSpots(),c=r[this.raceIndex];c&&Math.hypot(a.x-c.x,a.z-c.z)<8&&(this.raceIndex++,this.raceIndex>=r.length?this.completeJob("Corrida vencida!"):(this.setObjective(r[this.raceIndex].x,r[this.raceIndex].z,`Checkpoint ${this.raceIndex+1} de 5`),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Checkpoint ${this.raceIndex}/5 — ${Math.ceil(this.raceTimer)}s restantes`}}))));return}if(!this.objective)return;const o=Math.hypot(a.x-this.objective.x,a.z-this.objective.z);if(s.id==="entrega")if(this.deliveryStage===0&&o<6){this.deliveryStage=1;const r=Zs.filter(l=>Math.hypot(l.x-a.x,l.z-a.z)>150&&Math.hypot(l.x-a.x,l.z-a.z)<600),c=Qe(Math.random,r.length?r:Zs);this.setObjective(c.x,c.z,`Entregar pedido em ${c.name}`),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Pedido coletado! Entregue em ${c.name}.`}}))}else this.deliveryStage===1&&o<7&&this.completeJob("Entrega realizada");else if(s.id==="taxi")if(this.deliveryStage===0&&o<7){this.deliveryStage=1;const r=Zs.filter(l=>Math.hypot(l.x-a.x,l.z-a.z)>200&&Math.hypot(l.x-a.x,l.z-a.z)<700),c=Qe(Math.random,r.length?r:Zs);this.setObjective(c.x,c.z,`Levar passageiro até ${c.name}`),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Passageiro embarcou! Destino: ${c.name}.`}})),n.active||window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"O passageiro estranhou: você está a pé! Pegue um carro.",kind:"danger"}}))}else this.deliveryStage===1&&o<9&&n.active&&this.completeJob("Corrida finalizada");else s.id==="mecanico"&&o<6&&this.setObjective(198,589,"Aguardando veículo para conserto")}startFishing(){this.fishing.active=!0,this.fishing.t=0,this.fishing.pos=.08,this.fishing.dir=1,this.fishing.zone=.35+Math.random()*.4,window.dispatchEvent(new CustomEvent("gta:fishingStart"))}updateFishing(t){const e=this.fishing;e.t+=t,e.pos+=e.dir*t*(.55+e.t*.03),e.pos>1&&(e.pos=1,e.dir=-1),e.pos<0&&(e.pos=0,e.dir=1)}finishFishing(){if(!this.fishing.active)return;const t=this.fishing;t.active=!1;const e=Math.abs(t.pos-t.zone)<t.width;if(e){const n=Qe(Math.random,["Tilápia","Robalo","Sardinha","Bagre","Garoupa"]),s=20+Math.round(Math.random()*70);this.player.addItem({id:"peixe",name:n,qty:1,icon:"🐟",type:"food",value:30,price:s}),this.player.money+=s,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Você pescou um(a) ${n}! Vendido por ${Me(s)}.`,kind:"success"}}))}else window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"O peixe escapou... tente de novo.",kind:"danger"}}));window.dispatchEvent(new CustomEvent("gta:fishingEnd",{detail:{hit:e}})),this.activeJob&&this.activeJob.id==="pesca"&&(this.activeJob=null)}cancelJob(){this.activeJob&&(this.activeJob=null,this.clearObjective(),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Trabalho cancelado."}})))}deposit(t){return t=Math.min(t,this.player.money),t<=0?!1:(this.player.money-=t,this.player.bank+=t,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`${Me(t)} depositado no Banco Verde.`}})),!0)}withdraw(t){return t=Math.min(t,this.player.bank),t<=0?!1:(this.player.bank-=t,this.player.money+=t,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`${Me(t)} sacado.`}})),!0)}pix(t,e="Contato"){return t<=0||t>this.player.bank?{ok:!1,message:"Saldo insuficiente"}:(this.player.bank-=t,e==="Maria Silva"?window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`PIX de ${Me(t)} enviado para ${e}.`,kind:"success"}})):window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`PIX de ${Me(t)} enviado para ${e}. Comprovante salvo.`,kind:"success"}})),{ok:!0})}buyProperty(t){const e=this.properties.find(n=>n.id===t);return e?e.owned?{ok:!1,message:"Você já é proprietário"}:this.player.bank<e.price?{ok:!1,message:`Saldo insuficiente. Faltam ${Me(e.price-this.player.bank)}`}:(this.player.bank-=e.price,e.owned=!0,this.player.stats.mood=Tt(this.player.stats.mood+10,0,100),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Parabéns! Você comprou: ${e.name}.`,kind:"success"}})),{ok:!0}):{ok:!1,message:"Imóvel não encontrado"}}onNewDay(t){this.day=t;const e=45;this.player.money=Math.max(0,this.player.money-e),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Dia ${t} — aluguel da kitnet debitado: ${Me(e)}.`}}));let n=0;for(const s of this.properties)s.owned&&(n+=s.income);n>0&&(this.player.bank+=n,window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:`Rendimentos de aluguel: +${Me(n)}.`,kind:"success"}})))}serialize(){var t;return{jobs:this.jobs,activeJob:((t=this.activeJob)==null?void 0:t.id)||null,properties:this.properties,day:this.day}}load(t){if(t){if(Array.isArray(t.jobs)){for(const e of t.jobs){const n=this.jobs.find(s=>s.id===e.id);n&&Object.assign(n,e)}t.activeJob&&(this.activeJob=this.jobs.find(e=>e.id===t.activeJob)||null)}if(Array.isArray(t.properties))for(const e of t.properties){const n=this.properties.find(s=>s.id===e.id);n&&Object.assign(n,e)}typeof t.day=="number"&&(this.day=t.day)}}}const Hx={mercado:1793568,farmacia:870305,padaria:15690752,lanchonete:12986408,academia:6953882,banco:26972,loja:11342935,restaurante:15094016,delegacia:2635155,hospital:12000284,hotel:5125166,oficina:3622735,casa:1207119};function ql(i=14540253,t=10119754){const e=new qt,n=new I(new Y(.52,.65,.3),new O({color:i,roughness:.85}));n.position.y=1.18,e.add(n);const s=new I(new De(.18,10,8),new O({color:t,roughness:.7}));s.position.y=1.7,e.add(s);for(const a of[-.14,.14]){const o=new I(new Y(.17,.78,.2),new O({color:2832981,roughness:.9}));o.position.set(a,.42,0),e.add(o)}return e}class Gx{constructor(t,e,n,s,a,o){this.mainScene=t,this.renderer=e,this.world=n,this.player=s,this.economy=a,this.vehicles=o,this.cache=new Map,this.active=!1,this.kind=null,this.scene=null,this.interactions=[],this.obstacles=[],this.pos=new N(0,0,6),this.yaw=0,this.pitch=0,this.bob=0,this.entry=null,this.returnPos=null,this.rings=[],this.clock=0}enter(t){return this.active?!1:(this.entry=t,this.kind=t.interior,this.returnPos={x:t.x,z:t.z+1.2},this.active=!0,this.player.hidden=!0,this.player.mesh.visible=!1,this.build(this.kind),this.pos.set(0,0,7),this.yaw=0,this.pitch=0,window.dispatchEvent(new CustomEvent("gta:enterInterior",{detail:{name:t.name,kind:t.interior}})),!0)}exit(){if(!this.active)return;this.active=!1,this.player.hidden=!1,this.player.mesh.visible=!0;const t=this.returnPos||{x:this.entry.x,z:this.entry.z+2};this.player.teleport(t.x,t.z),this.player.camYaw=Math.PI,window.dispatchEvent(new CustomEvent("gta:exitInterior"))}build(t){var R;if(this.cache.has(t)){const _=this.cache.get(t);this.scene=_.scene,this.interactions=_.interactions,this.obstacles=_.obstacles,this.rings=_.rings;return}const e=new Sh;e.background=new pt(724239),e.fog=null;const n=this.world.M,s=new qt;e.add(s);const a=Hx[t]||3355443,o=[],r=[],c=[],l=t==="oficina"||t==="mercado"||t==="delegacia"?n.floorTile:t==="casa"||t==="hotel"?n.floorWood:n.floorTile,h=new I(new Gt(28,20),l);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,s.add(h);const d=new I(new Gt(28,20),new O({color:15262680,roughness:.95}));d.rotation.x=Math.PI/2,d.position.y=4.1,s.add(d);const p=t==="academia"?n.wallBlue:t==="hospital"?n.wall:t==="casa"?n.wallGreen:n.wall,u=(_,v,C,P,U,F,H=p)=>{const G=new I(new Y(_,v,C),H);G.position.set(P,U,F),G.receiveShadow=!0,s.add(G)};u(28,4.2,.3,0,2.1,-10),u(.3,4.2,20,-14,2.1,0),u(.3,4.2,20,14,2.1,0),u(10.8,4.2,.3,-8.6,2.1,10),u(10.8,4.2,.3,8.6,2.1,10),u(6.4,1.2,.3,0,3.6,10);const x=new I(new Y(27.6,.18,.08),new O({color:6974054}));x.position.set(0,.09,-9.82),s.add(x);for(const[_,v]of[[-7,-4],[7,-4],[-7,4],[7,4],[0,0]]){const C=new I(new Gt(3.2,.8),new Ze({color:16774365}));C.rotation.x=Math.PI/2,C.position.set(_,4.05,v),s.add(C);const P=new Lu(16771008,20,22,2);P.position.set(_,3.8,v),e.add(P)}e.add(new Ch(16774374,3354408,.65)),e.add(new Ih(16777215,.28));const g=(this.world.shops||[]).find(_=>_.kind===t);(R=this.entry)!=null&&R.name||g!=null&&g.name;const m=n.sign(t==="casa"?"SUA KITNET":t==="oficina"?"OFICINA DO BAIANO":(g==null?void 0:g.sign)||t.toUpperCase(),"#"+a.toString(16).padStart(6,"0")),f=new I(new Gt(8,1.7),m);f.position.set(0,3.15,-9.7),s.add(f);const y=(_,v,C=2.4,P=1.2,U=.75,F=9071173)=>{const H=new I(new Y(C,.1,P),new O({color:F,roughness:.7}));H.position.set(_,U,v),s.add(H);for(const[G,K]of[[-C/2+.15,-P/2+.15],[C/2-.15,-P/2+.15],[-C/2+.15,P/2-.15],[C/2-.15,P/2-.15]]){const W=new I(new Ot(.05,.05,U,5),n.metalDark);W.position.set(_+G,U/2,v+K),s.add(W)}r.push({x:_,z:v,hw:C/2,hd:P/2})},w=(_,v,C=0)=>{const P=new qt,U=new I(new Y(.5,.08,.5),n.wood);U.position.y=.48,P.add(U);const F=new I(new Y(.5,.6,.08),n.wood);F.position.set(0,.78,-.22),P.add(F);for(const[H,G]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){const K=new I(new Ot(.03,.03,.46,4),n.metalDark);K.position.set(H,.23,G),P.add(K)}P.position.set(_,.05,v),P.rotation.y=C,s.add(P)},M=(_,v,C,P,U,F=12170150)=>{const H=new I(new Y(C,U,.12),new O({color:14209732,roughness:.8}));H.position.set(_,U/2,v-P/2),s.add(H);for(let G=0;G<4;G++){const K=new I(new Y(C,.07,P),new O({color:F,roughness:.7,metalness:.2}));K.position.set(_,.35+G*(U-.5)/3.6,v),s.add(K);for(let W=0;W<Math.floor(C/.6);W++){if(Math.random()>.8)continue;const q=[14241597,3112888,15250746,4168282,9323693,15262418][Math.floor(Math.random()*6)],Q=new I(new Y(.35,.34+Math.random()*.15,.28),new O({color:q,roughness:.8}));Q.position.set(_-C/2+.4+W*.6,K.position.y+.22,v),s.add(Q)}}r.push({x:_,z:v,hw:C/2,hd:P/2})},b=(_,v,C,P,U,F,H)=>{const G=new I(new Y(C,1.05,P),new O({color:6966323,roughness:.6}));G.position.set(_,.55,v),s.add(G);const K=new I(new Y(C+.1,.08,P+.1),new O({color:14209732,roughness:.4}));K.position.set(_,1.1,v),s.add(K);const W=new I(new Y(.5,.28,.4),n.metalDark);W.position.set(_+C*.3,1.28,v),s.add(W);const q=ql(a,9263675);return q.position.set(_,.02,v-P-.5),q.rotation.y=Math.PI,s.add(q),r.push({x:_,z:v,hw:C/2,hd:P/2}),o.push({x:_,z:v+P+.6,label:U,action:F,price:H}),{clerk:q}},S=(_,v,C,P,U)=>{const F=new I(new bi(.42,.52,24),new Ze({color:16765499,transparent:!0,opacity:.8,side:Te,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.set(_,.06,v),s.add(F),c.push(F),o.push({x:_,z:v,action:C,label:P,price:U})};if(t==="mercado"){M(-9,-4,3.4,8,2.2),M(-4,-4,3.4,8,2.2),M(3,-7,4.5,1.2,2.4),b(8.6,-4.5,6,1.2,"Comprar cesta básica (R$ 42)","buyCesta",42);const _=new I(new Y(5,2.3,1.4),new O({color:14214376,roughness:.2,metalness:.3}));_.position.set(9,1.15,4),s.add(_),r.push({x:9,z:4,hw:2.5,hd:.7}),S(7,4,"buyAgua","Comprar água (R$ 5)",5),S(10.5,1.5,"buyFood","Comprar marmita (R$ 18)",18),S(-11.5,7,"buySnack","Comprar salgadinho (R$ 8)",8)}else if(t==="farmacia"){M(-8,-3,3,7,2.2,10466237),M(-3,-3,3,7,2.2,10466237),b(7.5,-3.5,5.5,1.2,"Comprar remédio (R$ 35)","buyMed",35),S(-10,6,"buyVitamins","Comprar vitaminas (R$ 25)",25);const _=new I(new Y(1.6,.5,.1),new O({color:3129162,emissive:3129162,emissiveIntensity:.6}));_.position.set(0,3.3,-9.65),s.add(_);const v=new I(new Y(.5,1.6,.1),new O({color:3129162,emissive:3129162,emissiveIntensity:.6}));v.position.set(0,3.3,-9.65),s.add(v)}else if(t==="padaria"){b(-3,-4,9,1.4,"Comprar pão de queijo e café (R$ 14)","buyPadaria",14);for(let v=0;v<3;v++)y(-8+v*3.4,4,2.2,1.1),w(-8+v*3.4,3.2),w(-8+v*3.4,4.8,Math.PI);const _=new I(new Y(3,2.4,2),new O({color:9080723,roughness:.4,metalness:.5}));_.position.set(10,1.2,-6),s.add(_),S(10,-3.5,"buyBread","Comprar pão francês (R$ 6)",6)}else if(t==="lanchonete"){b(-2,-4,8,1.3,"Pedir X-Tudo + refri (R$ 32)","buyLanche",32);for(let _=0;_<4;_++)for(let v=0;v<2;v++)y(-9+_*4.4,2+v*4.2,1.6,.9),w(-9+_*4.4,1.3+v*4.2),w(-9+_*4.4,2.7+v*4.2,Math.PI);S(8,5,"buyPastel","Comprar pastel (R$ 10)",10)}else if(t==="academia"){for(let C=0;C<4;C++){const P=new qt,U=new I(new Y(1.1,.3,2.4),n.metalDark);U.position.y=.2,P.add(U);const F=new I(new Y(.8,.06,1.9),new O({color:2236962,roughness:.9}));F.position.y=.6,F.rotation.x=-.12,P.add(F);const H=new I(new Y(.12,1.5,.12),n.metal);H.position.set(0,1.2,-1.1),P.add(H);const G=new I(new Y(.7,.4,.08),n.tv);G.position.set(0,1.7,-1.05),P.add(G),P.position.set(-8+C*3.4,.05,-3),s.add(P),r.push({x:-8+C*3.4,z:-3,hw:.7,hd:1.3})}const _=new I(new Y(6,1.2,.8),n.metalDark);_.position.set(8,.6,-6),s.add(_);for(let C=0;C<8;C++){const P=new I(new Ot(.25,.25,.3,10),n.metal);P.rotation.x=Math.PI/2,P.position.set(5.3+C*.7,1.35,-6),s.add(P)}const v=new I(new Gt(12,2.6),new O({color:9414322,metalness:1,roughness:.05}));v.position.set(2,1.9,-9.8),s.add(v),S(-3,4,"gym","Treinar por 30 min (R$ 40)",40),S(-1,6.5,"gym","Aula de boxe (R$ 60)",60)}else if(t==="banco"){for(let v=0;v<3;v++)b(-7+v*6.5,-4.5,4.4,1.1,"Falar com o gerente","bank",0);for(let v=0;v<3;v++){const C=new I(new Y(1.2,2.2,.8),n.metalDark);C.position.set(-2+v*2,1.1,4),s.add(C);const P=new I(new Gt(.7,.45),new Ze({color:3129210}));P.position.set(-2+v*2,1.5,4.42),s.add(P),r.push({x:-2+v*2,z:4,hw:.6,hd:.4})}S(-2,6,"atm","Usar caixa eletrônico",0);const _=new I(new Y(4,3,.5),n.metal);_.position.set(11,1.5,-8.5),s.add(_)}else if(t==="loja"){for(let C=0;C<4;C++){const P=new I(new Ot(.03,.03,4,5),n.metal);P.rotation.z=Math.PI/2,P.position.set(-8,1.6,-6+C*3.4),s.add(P);for(let U=0;U<9;U++){const F=[14241597,3112888,15250746,4168282,15790057,9323693][Math.floor(Math.random()*6)],H=new I(new Y(.5,.8,.1),new O({color:F,roughness:.95}));H.position.set(-9.6+U*.45,1.2,-6+C*3.4),s.add(H)}r.push({x:-7,z:-6+C*3.4,hw:2,hd:.4})}const _=ql(15250746,14266506);_.position.set(6,.05,-4),s.add(_);const v=new I(new Gt(5,2.4),new O({color:10466237,metalness:1,roughness:.05}));v.position.set(13.7,1.5,2),v.rotation.y=-Math.PI/2,s.add(v),b(8,6,5,1.2,"Comprar roupa nova (R$ 120)","buyClothes",120)}else if(t==="restaurante"){for(let v=0;v<5;v++)for(let C=0;C<2;C++)y(-10+v*4.4,1+C*4.6,1.9,1.1,.75,7293486),w(-10+v*4.4,.1+C*4.6),w(-10+v*4.4,1.9+C*4.6,Math.PI);b(-3,-5,10,1.4,"Pedir prato feito (R$ 45)","buyPrato",45);const _=new I(new Y(7,1.1,1.1),n.wood);_.position.set(9.5,.55,-2),s.add(_);for(let v=0;v<5;v++){const C=new I(new Ot(.05,.06,.35,6),new O({color:3107642,roughness:.3}));C.position.set(7+v*1.1,1.3,-2),s.add(C)}S(9.5,.5,"buyDrink","Pedir caipirinha (R$ 22)",22)}else if(t==="delegacia"){b(-5,-4,10,1.4,"Registrar ocorrência","report",0);for(let v=0;v<3;v++){for(const[H,G]of[[-1,0],[1,0],[0,-1],[0,1]])new I(new Y(H?.08:3.6,3,G?.08:3),n.metal).position.set(9+v*0-8+v*0,0,0);const P=new qt,U=new I(new Gt(3.6,3.6),new O({color:5921366}));U.rotation.x=-Math.PI/2,U.position.y=.03,P.add(U);for(let H=0;H<6;H++){const G=new I(new Ot(.035,.035,3,5),n.metal);G.position.set(-1.8+H*.72,1.5,1.8),P.add(G)}const F=new I(new Y(3.6,.08,.08),n.metal);F.position.set(0,3,1.8),P.add(F),P.position.set(2+v*4.2,0,-4),s.add(P)}const _=new I(new Gt(6,2.2),new Ze({color:2237994}));_.position.set(-9,2.4,-9.7),s.add(_),S(-6,4,"bail","Pagar fiança e limpar ficha (R$ 800)",800)}else if(t==="hospital"){b(-2,-4,8,1.3,"Marcar consulta (R$ 150)","hospital",150);for(let C=0;C<4;C++){const P=new qt,U=new I(new Y(1.2,.5,2.2),n.metal);U.position.y=.5,P.add(U);const F=new I(new Y(1.15,.22,2.1),new O({color:15265264,roughness:.8}));F.position.y=.9,P.add(F);const H=new I(new Y(.7,.14,.4),new O({color:16777215}));H.position.set(0,1.05,-.8),P.add(H);const G=new I(new Ot(.05,.05,2,6),n.metal);G.position.set(-.9,1.4,-.7),P.add(G),P.position.set(-9+C*4,.05,-4),s.add(P),r.push({x:-9+C*4,z:-4,hw:.7,hd:1.2})}S(8,4,"hospital","Tratamento completo (R$ 150)",150);const _=new I(new Y(2,.6,.1),new O({color:13840175,emissive:13840175,emissiveIntensity:.4}));_.position.set(0,3.2,-9.65),s.add(_);const v=_.clone();v.rotation.z=Math.PI/2,s.add(v)}else if(t==="hotel"){b(-3,-4,9,1.4,"Alugar quarto (R$ 220)","hotel",220);const _=new I(new Y(6,.5,2.4),n.fabric);_.position.set(8,.45,2),s.add(_);const v=new I(new Y(6,.8,.4),n.fabric);v.position.set(8,.9,3),s.add(v);const C=new I(new kn(.8,2.4,8),n.leaf);C.position.set(-11,1.2,3),s.add(C);const P=new I(new Ot(.5,.4,.8,8),n.roofTile);P.position.set(-11,.4,3),s.add(P);for(let F=0;F<3;F++){const H=new I(new Y(1.6,2.6,.1),new O({color:5979690,roughness:.6}));H.position.set(1+F*3.2,1.3,-9.75),s.add(H)}const U=new I(new De(.7,10,8),new Ze({color:16773576}));U.position.set(0,3.5,-2),s.add(U)}else if(t==="oficina"){const _=new I(new Y(6,.3,3.2),n.metalDark);_.position.set(-3,.18,-3),s.add(_);const v=new I(new Y(4.2,1.1,1.9),new O({color:9056042,roughness:.4,metalness:.5}));v.position.set(-3,.95,-3),s.add(v),r.push({x:-3,z:-3,hw:2.2,hd:1.4});for(let P=0;P<6;P++){const U=new I(new dc(.45,.18,8,12),n.metalDark);U.rotation.x=Math.PI/2,U.position.set(4+P%3*1.2,.35,-6+Math.floor(P/3)*1.2),s.add(U)}const C=new I(new Gt(6,2.2),new O({color:6966323,roughness:.9}));C.position.set(8,2,-9.7),s.add(C);for(let P=0;P<8;P++){const U=new I(new Y(.08,.5+Math.random()*.4,.06),n.metal);U.position.set(5.5+P*.72,2,-9.65),s.add(U)}S(-3,2,"repair","Consertar seu veículo (R$ 300)",300),S(8,4,"repair","Trocar óleo (R$ 180)",180)}else if(t==="casa"){const _=new qt,v=new I(new Y(2.2,.45,3.2),n.wood);v.position.y=.35,_.add(v);const C=new I(new Y(2.1,.32,3.1),new O({color:15921128,roughness:.95}));C.position.y=.72,_.add(C);const P=new I(new Y(2.12,.1,2),new O({color:3107722,roughness:.9}));P.position.set(0,.9,.6),_.add(P);const U=new I(new Y(.9,.18,.5),new O({color:16777215}));U.position.set(0,.92,-1.2),_.add(U),_.position.set(-8,.05,-4),s.add(_),r.push({x:-8,z:-4,hw:1.15,hd:1.65}),S(-8,-1.4,"sleep","Dormir até de manhã",0);const F=new I(new Y(4.5,.8,1.5),n.fabric);F.position.set(4,.55,1),s.add(F);const H=new I(new Y(4.5,.7,.4),n.fabric);H.position.set(4,1.1,1.7),s.add(H),r.push({x:4,z:1,hw:2.25,hd:.75});const G=new I(new Y(3.2,.7,.5),n.wood);G.position.set(4,.4,-3),s.add(G);const K=new I(new Y(3,1.7,.1),n.tv);K.position.set(4,1.7,-3),s.add(K),S(4,-1.2,"tv","Assistir TV (descansar)",0),S(4,3,"sit","Sentar no sofá",0);const W=new I(new Y(5,1,2),new O({color:14209732,roughness:.7}));W.position.set(10,.55,-5),s.add(W),r.push({x:10,z:-5,hw:2.5,hd:1});const q=new I(new Y(1.4,.15,1.1),new O({color:2237994,roughness:.4}));q.position.set(10,1.15,-5),s.add(q),S(10,-2.6,"cook","Cozinhar feijoada",0);const Q=new qt,et=new I(new Y(2,.1,2),new O({color:13621468,roughness:.3}));et.position.y=.06,Q.add(et);const it=new I(new Y(.08,2.2,2),new O({color:10466237,transparent:!0,opacity:.35,roughness:.1,metalness:.4}));it.position.set(-1,1.1,0),Q.add(it),Q.position.set(11,0,4),s.add(Q),S(11,6,"shower","Tomar banho",0),S(-12,7,"teeth","Escovar os dentes",0);const kt=Se(512,256,(Z,nt,ut)=>{const Ct=Z.createLinearGradient(0,0,0,ut);Ct.addColorStop(0,"#2f5f9e"),Ct.addColorStop(.55,"#d98a5a"),Ct.addColorStop(.62,"#1c4a5a"),Ct.addColorStop(1,"#0f3444"),Z.fillStyle=Ct,Z.fillRect(0,0,nt,ut),Z.fillStyle="rgba(255,230,180,0.7)",Z.beginPath(),Z.arc(nt*.68,ut*.5,18,0,Math.PI*2),Z.fill(),Z.fillStyle="rgba(10,20,30,0.45)",Z.fillRect(0,ut*.62,nt,ut*.38)},{repeat:!1}),gt=new I(new Gt(7,3.2),new Ze({map:kt}));gt.position.set(-13.7,2.3,-1),gt.rotation.y=Math.PI/2,s.add(gt),S(-13,2.5,"clothes","Trocar de roupa",0);const wt=new I(new kn(.7,2,7),n.leaf);wt.position.set(-11.5,1,6),s.add(wt),r.push({x:-11.5,z:6,hw:.6,hd:.6})}o.push({x:0,z:8.6,action:"exit",label:"Sair do estabelecimento",price:0,isExit:!0});const E=new I(new bi(.5,.62,24),new Ze({color:9430015,transparent:!0,opacity:.9,side:Te,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(0,.07,8.6),s.add(E),c.push(E),this.scene=e,this.interactions=o,this.obstacles=r,this.rings=c,this.cache.set(t,{scene:e,interactions:o,obstacles:r,rings:c})}findInteraction(){let t=null,e=2.1;for(const n of this.interactions){const s=Math.hypot(this.pos.x-n.x,this.pos.z-n.z);s<e&&(e=s,t=n)}return t}interact(){const t=this.findInteraction();if(!t)return;if(t.action==="exit"){this.exit();return}this.runAction(t.action,t.price||0)}runAction(t,e){const n=this.player;n.money;const s=a=>n.money<a?(window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Dinheiro insuficiente.",kind:"danger"}})),!1):(n.money-=a,!0);switch(t){case"buyCesta":if(!s(42))return!1;n.addItem({id:"cesta",name:"Cesta básica",qty:1,icon:"🧺",type:"food",value:70,price:42}),n.addItem({id:"agua",name:"Água mineral",qty:2,icon:"💧",type:"drink",value:18,price:5}),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Comprou uma cesta básica e 2 águas.",kind:"success"}}));break;case"buyAgua":if(!s(5))return!1;n.addItem({id:"agua",name:"Água mineral",qty:1,icon:"💧",type:"drink",value:18,price:5}),n.addStat("thirst",24),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Água gelada. +24 sede."}}));break;case"buyFood":if(!s(18))return!1;n.addItem({id:"marmita",name:"Marmita caseira",qty:1,icon:"🍱",type:"food",value:45,price:18}),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Marmita comprada."}}));break;case"buySnack":if(!s(8))return!1;n.addItem({id:"salgadinho",name:"Salgadinho",qty:1,icon:"🍟",type:"food",value:12,price:8});break;case"buyMed":if(!s(35))return!1;n.addItem({id:"remedio",name:"Analgésico",qty:1,icon:"💊",type:"med",value:30,price:35}),n.addStat("health",15),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Remédio comprado. +15 saúde."}}));break;case"buyVitamins":if(!s(25))return!1;n.addItem({id:"vitamina",name:"Vitamina C",qty:1,icon:"🍊",type:"med",value:15,price:25});break;case"buyPadaria":if(!s(14))return!1;n.addItem({id:"paodequeijo",name:"Pão de queijo",qty:2,icon:"🥐",type:"food",value:20,price:7}),n.addItem({id:"cafe",name:"Cafézinho",qty:1,icon:"☕",type:"drink",value:10,price:4}),n.addStat("hunger",15),n.addStat("mood",2),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Pão de queijo quentinho com café.",kind:"success"}}));break;case"buyBread":if(!s(6))return!1;n.addItem({id:"pao",name:"Pão francês",qty:4,icon:"🥖",type:"food",value:14,price:6});break;case"buyLanche":if(!s(32))return!1;n.addStat("hunger",55),n.addStat("mood",6),n.addItem({id:"refri",name:"Refrigerante",qty:1,icon:"🥤",type:"drink",value:16,price:8}),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"X-Tudo caprichado. +55 fome."}}));break;case"buyPastel":if(!s(10))return!1;n.addStat("hunger",18);break;case"buyPrato":if(!s(45))return!1;n.addStat("hunger",70),n.addStat("mood",8),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Prato feito com arroz, feijão, bife e farofa."}}));break;case"buyDrink":if(!s(22))return!1;n.addStat("mood",10),n.addStat("thirst",20),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Uma caipirinha gelada. Saúde e humor agradecem (com moderação)."}}));break;case"gym":if(!s(e))return!1;n.addStat("fitness",8),n.addStat("mood",5),n.addStat("energy",-12),n.addStat("hygiene",-10),n.stats.health=Tt(n.stats.health+2,0,100),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Treino concluído! Condicionamento físico +8.",kind:"success"}}));break;case"bank":window.dispatchEvent(new CustomEvent("gta:openBank"));break;case"atm":window.dispatchEvent(new CustomEvent("gta:openBank"));break;case"buyClothes":if(!s(120))return!1;n.setClothing(n.clothes+1),n.addStat("mood",8),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Roupa nova! Você trocou de visual.",kind:"success"}}));break;case"hospital":if(!s(150))return!1;n.addStat("health",100),n.addStat("mood",5),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Atendimento completo. Saúde restaurada.",kind:"success"}}));break;case"hotel":if(!s(220))return!1;n.sleepHours(8),n.addStat("energy",45),window.dispatchEvent(new CustomEvent("gta:sleep",{detail:{place:"Hotel Atlântico"}})),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Quarto reservado. Você dormiu bem.",kind:"success"}}));break;case"bail":if(!s(800))return!1;n.wanted=0,window.dispatchEvent(new CustomEvent("gta:wanted",{detail:{level:0}})),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Fiança paga. Ficha limpa (por enquanto).",kind:"success"}}));break;case"report":window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Ocorrência registrada. O escrivão anotou tudo."}}));break;case"repair":if(!s(e))return!1;this.vehicles.active&&(this.vehicles.active.damage=0,this.vehicles.active.mesh.userData.glass&&(this.vehicles.active.mesh.userData.glass.visible=!0)),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Serviço de oficina concluído. Veículo como novo.",kind:"success"}}));break;case"sleep":n.sleepHours(8),n.addStat("energy",55),this.world.env&&(this.world.env.timeOfDay=7.1,window.dispatchEvent(new CustomEvent("gta:sleep",{detail:{place:"sua kitnet"}}))),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Você dormiu até as 07:00. Energia restaurada.",kind:"success"}}));break;case"shower":n.shower(),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Banho tomado. Higiene +65.",kind:"success"}}));break;case"teeth":n.brushTeeth(),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Dentes escovados. Sorriso nota 10."}}));break;case"tv":n.addStat("mood",8),n.addStat("energy",3),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Você assistiu ao Jornal Nacional fictício e descansou."}}));break;case"sit":n.addStat("energy",4),n.addStat("mood",2),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Você sentou no sofá e relaxou um pouco."}}));break;case"cook":n.addStat("hunger",50),n.addStat("mood",5),n.addItem({id:"feijoada",name:"Feijoada caseira",qty:1,icon:"🍲",type:"food",value:55,price:0}),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Feijoada no fogo! +50 fome."}}));break;case"clothes":n.setClothing(n.clothes+1),window.dispatchEvent(new CustomEvent("gta:notify",{detail:{text:"Você trocou de roupa."}}));break;default:return!0}return window.dispatchEvent(new CustomEvent("gta:stat",{detail:{money:n.money}})),!0}update(t,e){if(!this.active)return;this.clock+=t;const n=new N(Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=new N(Math.cos(this.yaw),0,Math.sin(this.yaw)),a=new N;a.addScaledVector(n,e.forward||0),a.addScaledVector(s,e.right||0),a.lengthSq()>.001&&a.normalize();const r=e.run?4.6:2.4,c=this.pos.x+a.x*r*t,l=this.pos.z+a.z*r*t;let h=!1;if((Math.abs(c)>13.3||l>9.3||l<-9.3)&&(h=!0),!h){for(const p of this.obstacles)if(Math.abs(c-p.x)<p.hw+.3&&Math.abs(l-p.z)<p.hd+.3){h=!0;break}}h||(this.pos.x=c,this.pos.z=l),this.bob+=t*(a.lengthSq()>0?9:1.5);const d=this.cameraRef;if(d){const p=1.62+Math.sin(this.bob)*(a.lengthSq()>0?.025:.004);d.position.set(this.pos.x,p,this.pos.z);const u=new N(Math.sin(this.yaw)*Math.cos(this.pitch),-Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));d.lookAt(d.position.clone().add(u.multiplyScalar(10)))}for(const p of this.rings)p.material.opacity=.55+Math.sin(this.clock*3+p.position.x)*.25;this.player.stats.hunger=Tt(this.player.stats.hunger-t*.015,0,100),this.player.stats.thirst=Tt(this.player.stats.thirst-t*.02,0,100),this.player.stats.hygiene=Tt(this.player.stats.hygiene-t*.004,0,100)}rotateCamera(t,e){this.active&&(this.yaw-=t*.0022,this.pitch=Tt(this.pitch+e*.0018,-.8,.8))}}class Vx{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.engine=null,this.siren=null,this.rain=null,this.sirenLevel=0,this.wanted=0,this.rainAmount=0,this.engineSpeed=0,this.engineActive=!1,this._t=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.35,this.master.connect(this.ctx.destination);const e=this.ctx.createGain();e.gain.value=0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=420;const s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=42;const a=this.ctx.createOscillator();a.type="square",a.frequency.value=21;const o=this.ctx.createGain();o.gain.value=.35,s.connect(n),a.connect(o),o.connect(n),n.connect(e),e.connect(this.master),s.start(),a.start(),this.engine={o1:s,o2:a,filter:n,gain:e};const r=this.ctx.createGain();r.gain.value=0;const c=this.ctx.createOscillator();c.type="square",c.frequency.value=700,c.connect(r),r.connect(this.master),c.start(),this.siren={osc:c,gain:r};const l=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),h=l.getChannelData(0);let d=0;for(let g=0;g<h.length;g++){const m=Math.random()*2-1;d=d*.94+m*.06,h[g]=d*2.4}const p=this.ctx.createBufferSource();p.buffer=l,p.loop=!0;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=1400,u.Q.value=.4;const x=this.ctx.createGain();x.gain.value=0,p.connect(u),u.connect(x),x.connect(this.master),p.start(),this.rain={gain:x,filter:u},this.ready=!0}catch(e){console.warn("Audio indisponível",e)}}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.35)}tone(t=440,e=.12,n="sine",s=.12,a=0){if(!this.ready||this.muted)return;const o=this.ctx.currentTime,r=this.ctx.createOscillator(),c=this.ctx.createGain();r.type=n,r.frequency.setValueAtTime(Math.max(20,t),o),a&&r.frequency.exponentialRampToValueAtTime(Math.max(20,t+a),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+e),r.connect(c),c.connect(this.master),r.start(o),r.stop(o+e+.03)}noise(t=.15,e=.14,n=900,s=.7){if(!this.ready||this.muted)return;const a=this.ctx.currentTime,o=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=r.getChannelData(0);for(let p=0;p<o;p++)c[p]=(Math.random()*2-1)*(1-p/o);const l=this.ctx.createBufferSource();l.buffer=r;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=n,h.Q.value=s;const d=this.ctx.createGain();d.gain.setValueAtTime(e,a),d.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(h),h.connect(d),d.connect(this.master),l.start(a)}click(){this.tone(660,.05,"square",.05)}notify(){this.tone(880,.09,"sine",.1),setTimeout(()=>this.tone(1174,.12,"sine",.08),80)}success(){this.tone(523,.1,"triangle",.1),setTimeout(()=>this.tone(659,.1,"triangle",.1),90),setTimeout(()=>this.tone(784,.18,"triangle",.1),180)}danger(){this.tone(220,.16,"sawtooth",.1),setTimeout(()=>this.tone(165,.24,"sawtooth",.08),120)}money(){this.tone(988,.08,"sine",.09),setTimeout(()=>this.tone(1318,.14,"sine",.08),70)}horn(){this.tone(392,.28,"square",.08),setTimeout(()=>this.tone(466,.3,"square",.07),20)}step(){this.noise(.045,.035,420,1.1)}splash(){this.noise(.35,.12,1100,.4)}crash(){this.noise(.35,.2,220,.5),this.tone(70,.28,"sawtooth",.1,-30)}thunder(){this.noise(.9,.18,180,.3),this.tone(48,1.2,"sine",.14,-18)}ui(){this.tone(440,.045,"sine",.04)}setEngine(t,e){this.engineActive=t,this.engineSpeed=e}setSirenLevel(t){this.wanted=t}update(t,e,n){if(!this.ready)return;this._t+=t;const s=this._t;if(this.engine){const a=Math.abs(this.engineSpeed||0),o=this.engineActive?.018+Math.min(.05,a*.0018):0;this.engine.gain.gain.setTargetAtTime(o,this.ctx.currentTime,.12);const r=34+a*3.4+(this.engineActive?18:0);this.engine.o1.frequency.setTargetAtTime(r,this.ctx.currentTime,.1),this.engine.o2.frequency.setTargetAtTime(r*.5,this.ctx.currentTime,.1),this.engine.filter.frequency.setTargetAtTime(320+a*26,this.ctx.currentTime,.15)}if(this.siren){const a=n??this.wanted,o=a>0?.022+a*.005:0;if(this.siren.gain.gain.setTargetAtTime(o,this.ctx.currentTime,.3),a>0){const r=Math.sin(s*4.8)*.5+.5;this.siren.osc.frequency.setTargetAtTime(560+r*440,this.ctx.currentTime,.04)}}if(this.rain){const a=e?e.rainAmount:this.rainAmount;this.rain.gain.gain.setTargetAtTime(a*.055,this.ctx.currentTime,.6),this.rain.filter.frequency.setTargetAtTime(900+a*900,this.ctx.currentTime,.8)}}}const X=i=>document.getElementById(i),pc="gtaBrasilRealLife.v1",Bh="gtaBrasilQuality",po="gtaBrasilSound",mc="gtaBrasilTouch",kh=["low","medium","high","ultra"],$l=localStorage.getItem(Bh),_n=kh.includes($l)?$l:"high",Wx=window.matchMedia("(pointer: coarse)").matches;localStorage.getItem(mc);const Xx={clear:"☀",cloudy:"☁",rain:"🌧",storm:"⛈",fog:"🌫"},qx={clear:"#8fd694",cloudy:"#c2cbc5",rain:"#7fb6da",storm:"#e0b25f",fog:"#b8c4c0"};let Be,tn,ke,ge,jt,Yl,at,Ft,Bn,oi,ri,mt,We,Zt,nn=!1,en=!1,rn=!1,He=!1,Wn="home",vn=null,jl=performance.now(),$r=0,er=0,Gi=null,ci="",Va=2.2,Yr=60,Hh=0;const on=Object.create(null),gn={forward:0,right:0,run:!1};let jr=!1,Is=null,Ss=[],oa=!1,Ks=null,Gh=null,gc=null;new N;const Ke={minX:-1060,maxX:1060,minZ:-1080,maxZ:980};async function $x(){try{Yx(),await xi(),gi(12,"Preparando o pôster da cidade..."),Yl=Tg(),await xi(),gi(26,"Construindo ruas, calçadas e a orla..."),jt=new sx(tn,Be,_n),ge=new nx(tn,Yl,_n),ge.env=jt,ge.build(),await xi(),gi(52,"Levantando os prédios e o morro..."),await xi(),gi(64,"Acordando os moradores..."),at=new ax(tn,ge),at.camYaw=0,at.camPitch=.2,Ft=new ux(tn,ge,at,ke),Bn=new Cx(tn,ge,at,_n),ri=new zx(tn,ge,at),oi=new Rx(tn,ge,at,Ft),Ft.npcManager=Bn,await xi(),gi(78,"Abrindo o comércio e os interiores..."),mt=new kx(tn,ge,at,Bn),We=new Gx(tn,Be,ge,at,mt,Ft),We.cameraRef=ke,Zt=new Vx,oa=!!Vh(),Ks={inventory:JSON.parse(JSON.stringify(at.inventory)),clothes:at.clothes,money:at.money,bank:at.bank},Gh=JSON.parse(JSON.stringify(mt.serialize())),jh(),w_(),m_(),g_(),await xi(),gi(92,"Ligando o asfalto e o sinal..."),Be.compile(tn,ke),await xi(),gi(100,"Tudo pronto. A cidade espera por você."),jt.setWeather("clear",!0),Gi=jt.timeOfDay,$i(!0),ra(),Be.render(tn,ke),await xi(),X("loading").classList.add("hidden"),X("start").classList.remove("hidden"),X("btn-continue").classList.toggle("hidden",!oa),X("gpu-note").textContent="Pronto para jogar · "+new Date().toLocaleDateString("pt-BR"),window.__gta={renderer:Be,scene:tn,camera:ke,world:ge,env:jt,player:at,vehicles:Ft,npcs:Bn,police:oi,animals:ri,economy:mt,interiors:We,audio:Zt,get state(){return{started:nn,paused:en,helpOpen:rn,phoneOpen:He,district:ci,fps:Math.round(Yr)}},startGame:Zr,resetProgress:Ka,saveGame:bs,loadGame:Wh,interact:xc,openPhone:Ds,closePhone:qi,togglePause:Ms,notify:Ve,teleport(i,t){at.pos.set(i,ge.groundHeight(i,t),t),at.vel.set(0,0,0),$i(!0),ra(!0)}},requestAnimationFrame(Xh)}catch(i){console.error(i),gc=i,gi(100,"Erro ao carregar o mundo: "+((i==null?void 0:i.message)||i));const t=document.querySelector(".loading-hint");t&&(t.textContent="Abra o console do navegador para ver os detalhes técnicos.")}}function Yx(){const i=X("game");Be=new _g({canvas:i,antialias:_n!=="low",powerPreference:"high-performance",stencil:!1});const t=window.devicePixelRatio||1,e=_n==="ultra"?2:_n==="high"?1.5:_n==="medium"?1.2:1;Be.setPixelRatio(Math.min(t,e)),Be.setSize(window.innerWidth,window.innerHeight,!1),Be.outputColorSpace=xn,Be.toneMapping=ih,Be.toneMappingExposure=1.03,Be.shadowMap.enabled=_n!=="low",Be.shadowMap.type=eh,Be.setClearColor("#bfd3dc"),tn=new Sh,tn.background=new pt("#a9c3ce"),ke=new En(58,window.innerWidth/window.innerHeight,.12,4200),ke.position.set(8,7,655),ke.lookAt(8,2,620),window.addEventListener("resize",jx),i.addEventListener("contextmenu",n=>n.preventDefault())}function jx(){!Be||!ke||(ke.aspect=window.innerWidth/window.innerHeight,ke.updateProjectionMatrix(),Be.setSize(window.innerWidth,window.innerHeight,!1))}function gi(i,t){const e=X("loading-fill");e&&(e.style.width=Math.max(4,i)+"%");const n=X("loading-text");n&&t&&(n.textContent=t)}function xi(){return new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)))}function Zr(i){!ge||!at||(nn=!0,en=!1,rn=!1,He=!1,X("start").classList.add("hidden"),X("loading").classList.add("hidden"),X("hud").classList.remove("hidden"),X("phone").classList.add("hidden"),X("dialogue").classList.add("hidden"),X("fishing").classList.add("hidden"),X("pause").classList.add("hidden"),X("help").classList.add("hidden"),document.body.classList.remove("is-loading"),Zt.init(),Zt.setMuted(localStorage.getItem(po)==="0"),x_(),Gi=jt.timeOfDay,ci="",Mc(!0),$i(!0),ra(),Ve(i?"Jogo carregado. Bem-vindo de volta à cidade.":"Bem-vindo ao GTA BRASIL REAL LIFE. Explore, trabalhe e sobreviva.","success"),i&&Zx())}function Zx(){const i=X("fade");i&&(i.classList.add("on"),setTimeout(()=>i.classList.remove("on"),260))}function Vh(){try{const i=localStorage.getItem(pc);if(!i)return null;const t=JSON.parse(i);return!t||t.version!==1?null:t}catch(i){return console.warn("Save inválido",i),null}}function bs(i=!0){if(!nn||!at)return;const t={version:1,savedAt:Date.now(),player:at.serialize(),economy:mt.serialize(),vehicles:Ft.serialize(),env:{timeOfDay:jt.timeOfDay,weather:jt.weather},quality:_n,district:ci};try{localStorage.setItem(pc,JSON.stringify(t)),i&&Ve("Jogo salvo com sucesso.","success"),X("btn-continue").classList.remove("hidden"),oa=!0}catch(e){i&&Ve("Não foi possível salvar neste navegador.","danger"),console.warn(e)}}function Wh(){var t,e;const i=Vh();if(!i)return!1;if(i.player&&at.load(i.player),i.economy&&mt.load(i.economy),i.env&&(typeof i.env.timeOfDay=="number"&&(jt.timeOfDay=i.env.timeOfDay),i.env.weather&&jt.setWeather(i.env.weather,!0)),i.vehicles&&Array.isArray(i.vehicles.parked))for(const n of i.vehicles.parked){const s=Ft.parked.find(a=>a.id===n.id)||Ft.parked.find(a=>a.owned&&n.owned)||(n.id===((t=Ft.boat)==null?void 0:t.id)?Ft.boat:null);s&&(typeof n.fuel=="number"&&(s.fuel=n.fuel),typeof n.damage=="number"&&(s.damage=n.damage),typeof n.heading=="number"&&(s.heading=n.heading))}return!at.adoptedPet&&((e=i.player)!=null&&e.adoptedPet)&&(at.adoptedPet=i.player.adoptedPet),!0}function Ka(){localStorage.removeItem(pc),oa=!1,X("btn-continue").classList.add("hidden"),He&&qi(),vn&&Ls(),We!=null&&We.active&&We.exit(),Ft!=null&&Ft.active&&Ft.exit(),oi==null||oi.clearUnits(),at.pos.set(Tn.x,ge.groundHeight(Tn.x,Tn.z),Tn.z),at.vel.set(0,0,0),at.stats={...Oh},at.money=Ks.money,at.bank=Ks.bank,at.inventory=JSON.parse(JSON.stringify(Ks.inventory)),at.clothes=Ks.clothes,at.wanted=0,at.adoptedPet=null,at.setClothing(at.clothes),at.camYaw=0,at.camPitch=.2,at.hidden=!1,at.mesh.visible=!0,mt.load(JSON.parse(JSON.stringify(Gh))),mt.activeJob=null,mt.objective=null,mt.racing=!1,mt.raceTimer=0,mt.deliveryStage=0,mt.fishing.active=!1,mt.clearObjective(),jt.timeOfDay=17.18,jt.setWeather("clear",!0),Gi=jt.timeOfDay,Is=null,ci="",jh(),X("fishing").classList.add("hidden"),Mc(!0),$i(!0),ra(),Ve("Novo jogo iniciado. Boa sorte, carioca.","success")}function Xh(i){if(gc)return;requestAnimationFrame(Xh);const t=Math.min(.06,Math.max(1e-4,(i-jl)/1e3));if(jl=i,Hh+=t,Yr+=(1/t-Yr)*.03,!nn){Kx(t);return}if(en||rn){$i(),Be.render(tn,ke);return}const e=t,n=Jx();$r+=e,jt.update(e,ke,at.pos),Qx(),ge.update(e,$r,jt,at.pos),We.active?(We.update(e,n),mt.update(e,jt,Ft),Be.render(We.scene,ke)):(Ft.active||at.update(e,n,ge,jt,ke),Ft.update(e,n),Bn.update(e,jt,at),ri.update(e,jt),oi.update(e),mt.update(e,jt,Ft),Be.render(tn,ke)),Zt.update(e,jt,at.wanted),Mc(!1),n_(),$i(),f_(),l_(),ra(),Kh(),er+=e,er>30&&(er=0,bs(!1))}function Kx(i){if(!at||!ge)return;Va+=i*.055;const t=Tn.x+Math.sin(Va)*23,e=Tn.z+Math.cos(Va)*20+4;ke.position.set(t,8.5+Math.sin(Va*1.7)*1.6,e),ke.lookAt(Tn.x,2.2,Tn.z-6),jt==null||jt.update(i,ke,at.pos),ge.update(i,$r,jt,at.pos),Bn==null||Bn.update(i,jt,at),ri==null||ri.update(i,jt),Ft==null||Ft.update(i,qh()),Be.render(tn,ke)}function qh(){return{forward:0,right:0,run:!1,jump:!1,handbrake:!1}}function Jx(){if(!nn||en||rn||He||vn||mt!=null&&mt.fishing.active)return qh();const i=(on.KeyW||on.ArrowUp?1:0)-(on.KeyS||on.ArrowDown?1:0),t=(on.KeyD||on.ArrowRight?1:0)-(on.KeyA||on.ArrowLeft?1:0),e=Tt(i+gn.forward,-1,1),n=Tt(t+gn.right,-1,1),s=!!on.Space||jr;return jr=!1,{forward:e,right:n,run:!!(on.ShiftLeft||on.ShiftRight||gn.run),jump:s,handbrake:!!on.Space}}function Qx(){if(Gi===null){Gi=jt.timeOfDay;return}jt.timeOfDay<Gi-12&&(mt.onNewDay(mt.day+1),vc("Diário da Cidade",`Dia ${mt.day} começou. O aluguel foi debitado e os imóveis renderam.`),Ve(`Dia ${mt.day}. Um novo dia na cidade.`,"info")),Gi=jt.timeOfDay}function Kr(){return ge.fuelSpots?ge.fuelSpots.some(i=>Math.hypot(at.pos.x-i.x,at.pos.z-i.z)<7):!1}function t_(){const i=Math.hypot(at.pos.x-150,at.pos.z-832)<16,t=Math.hypot(at.pos.x+330,at.pos.z-340);return i||t>92&&t<126&&!ge.isWater(at.pos.x,at.pos.z)}function e_(){let i=null,t=4.2;for(const e of ge.doors||[]){const n=Math.hypot(at.pos.x-e.x,at.pos.z-e.z);n<t&&(t=n,i=e)}return i}function $h(){if(!nn||en||rn||He||vn||mt.fishing.active)return null;if(We.active){const s=We.findInteraction();return s?{type:"interior",label:s.label}:null}if(Ft.active)return Kr()?{type:"fuel",label:"Abastecer veículo"}:{type:"exitVehicle",label:"Sair do veículo"};const i=e_();if(i)return{type:"door",door:i,label:i.label||`Entrar — ${i.name}`};const t=Bn.nearestTalkable(at.pos,3.1);if(t)return{type:"npc",npc:t,label:`Conversar com ${t.identity.name}`};if(Kr()&&Ft.getNearbyVehicle(at.pos,6))return{type:"fuel",label:"Abastecer veículo"};const e=Ft.getNearbyVehicle(at.pos,4.6);if(e)return{type:"vehicle",vehicle:e,label:`Entrar — ${e.name}`};const n=ri.nearest(at.pos,3.2);return n?n.kind==="dog"&&!n.adopted?{type:"adopt",animal:n,label:`Adotar ${n.name||"o cachorro"}`}:{type:"feed",animal:n,label:`Alimentar ${n.name||"o animal"}`}:t_()?{type:"fishing",label:"Pescar"}:null}function xc(){if(!nn||en||rn||He||vn||mt.fishing.active)return;if(We.active){We.interact(),$i(!0);return}if(Ft.active){if(Kr()){const t=Ft.refuel();!t.ok&&t.message&&Ve(t.message,"danger"),Zt.click()}else Ft.exit();return}const i=$h();if(i)switch(Zt.click(),i.type){case"door":{Ft.active&&Ft.exit(),We.enter(i.door);break}case"npc":{i_(i.npc);break}case"vehicle":{Ft.enter(i.vehicle);break}case"adopt":{ri.adopt(i.animal);break}case"feed":{ri.feed(i.animal);break}case"fishing":{mt.fishing.active=!1,mt.startFishing();break}case"fuel":{const t=Ft.refuel();!t.ok&&t.message&&Ve(t.message,"danger");break}}}function n_(){const i=X("context-prompt"),t=X("context-label"),e=$h();if(!e){i.classList.add("hidden");return}i.classList.remove("hidden"),t.textContent=e.label}function i_(i){if(!i)return;vn=i,Bn.startTalk(i);const t=i.identity;X("dialogue").classList.remove("hidden"),X("dialogue-avatar").textContent=t.female?"👩":"🧑",X("dialogue-name").textContent=t.name,X("dialogue-meta").textContent=`${t.age} anos · ${t.job} · ${t.district}`,X("dialogue-text").textContent=s_(i),X("dialogue-affinity").textContent=`Afinidade ${t.memory.affinity}`,Zt.ui()}function s_(i){const t=i.identity;if(t.memory.met>1)return`Ah, você de novo! ${t.traits[0][0].toUpperCase()}${t.traits[0].slice(1)} do jeito que é, hein. O que manda hoje?`;const n=[`E aí, irmão. Tô só de passagem por ${t.district}. Você é daqui?`,`Boa tarde! ${t.mood[0].toUpperCase()}${t.mood.slice(1)} hoje, mas a cidade não para, né?`,`Opa. Tudo certo? Sou ${t.job.toLowerCase()} e moro no ${t.district}. Conhece a área?`,"Fala, mano. Se segura: o dia hoje tá puxado. Quer trocar uma ideia?"];return n[Math.floor(Math.random()*n.length)]}function a_(i){const t=vn;if(!t)return;const e=t.identity,n=e.memory;let s="";if(i==="chat"){const a=[`Cara, o ${e.district} tá mudando demais. Antes era tudo mato, hoje tem prédio até no céu.`,`Meu sonho é ${e.dream}. Um dia eu chego lá, pode crer.`,`Hoje eu acordei às ${zh(e.schedule.wake)} e já saí correndo. Vida de ${e.job.toLowerCase()} não é fácil.`,`Você sabia que eu sou ${e.team} desde criança? Minha família inteira.`,"Tô pensando em pedir um açaí depois do trabalho. Aqui perto tem um que é uma beleza.","O trânsito na Avenida Atlântica hoje tá um caos. Melhor andar de metrô."];s=a[Math.floor(Math.random()*a.length)],n.affinity+=1}else if(i==="compliment"){const a=["Ô, valeu mesmo! Você tem bom gosto, hein. A autoestima agradece.","Tô precisando ouvir isso hoje. Obrigado, de verdade.","Hahaha, para! Mas confessa: eu sou simpático mesmo."];s=a[Math.floor(Math.random()*a.length)],n.affinity+=3,at.addStat("mood",3)}else if(i==="football"){const a=[`Futebol? Só ${e.team}. Domingo tem jogo e eu já separei a camisa.`,`Nem me fala do ${e.team}. O juiz roubou a gente naquele clássico.`,`Se o ${e.team} ganhar o campeonato, eu prometo que pago uma rodada de açaí pro pessoal.`,"Eu jogo de lateral na pelada do bairro. Sou ruim, mas tenho raça."];s=a[Math.floor(Math.random()*a.length)],n.affinity+=2}else if(i==="district"){const a=[`O ${e.district} é bom demais. Tem padaria na esquina, vizinho fofoqueiro e tudo.`,"Se você for pro centro, cuidado com o trânsito e com os guardinhas.","Aqui perto tem o Mercado Popular. O pão de queijo da Padaria Pão de Ouro é patrimônio nacional.","Dizem que a vista lá do morro é a mais bonita da cidade. Mas não vá de noite sozinho, tá?"];s=a[Math.floor(Math.random()*a.length)],n.affinity+=1}n.lastTopic=i,t.mood=n.affinity>12?"animado":t.mood,X("dialogue-text").textContent=s,X("dialogue-affinity").textContent=`Afinidade ${n.affinity}`,Zt.ui()}function Ls(){vn&&(Bn.endTalk(),vn=null,X("dialogue").classList.add("hidden"))}function Ds(i="home"){!nn||en||rn||(vn&&Ls(),He=!0,Wn=i,X("phone").classList.remove("hidden"),Es(i),zn(),Zt.ui())}function qi(){He=!1,X("phone").classList.add("hidden")}function _c(){!nn||en||rn||(He?qi():Ds("home"))}function Es(i){Wn=i;const t={home:"Início",map:"Mapa",bank:"Banco Verde",jobs:"Trabalhos",properties:"Imóveis",messages:"Mensagens",settings:"Ajustes"};X("phone-app-title").textContent=t[i]||"Início",document.querySelectorAll(".phone-panel").forEach(e=>{e.classList.toggle("hidden",e.dataset.panel!==i)}),document.querySelectorAll(".phone-nav button").forEach(e=>{e.classList.toggle("active",e.dataset.tab===i)}),i==="map"&&mo(),zn()}function zn(){at&&(X("phone-cash").textContent=Me(at.money),X("phone-bank").textContent=Me(at.bank),X("bank-balance").textContent=Me(at.bank),X("bank-cash").textContent=Me(at.money),X("phone-time").textContent=(jt==null?void 0:jt.timeString)||"17:00",X("phone-battery").textContent="100%",X("set-first-person").checked=!!at.firstPerson,X("set-sound").checked=localStorage.getItem(po)!=="0",X("set-touch").checked=!X("touch-ui").classList.contains("hidden"),Wn==="settings"&&(X("set-quality").value=_n,X("set-quality-label").textContent=yc(_n)),Wn==="jobs"&&r_(),Wn==="properties"&&c_(),Wn==="messages"&&Yh(),Wn==="home"&&o_(),Wn==="map"&&mo())}function o_(){const i=at.stats,t=[["Fome",Math.round(i.hunger)],["Sede",Math.round(i.thirst)],["Energia",Math.round(i.energy)],["Higiene",Math.round(i.hygiene)],["Saúde",Math.round(i.health)],["Humor",Math.round(i.mood)],["Físico",Math.round(i.fitness)],["Procurado",at.wanted+"★"]];X("phone-status-list").innerHTML=t.map(([n,s])=>`<div>${n}<b>${s}</b></div>`).join("");const e=fo.find(n=>n.id===ci);X("phone-tip").textContent=`Você está em ${(e==null?void 0:e.short)||"Copacabana"}, Dia ${(mt==null?void 0:mt.day)||1}. Press E perto de portas, carros e pessoas.`}function r_(){const i=X("jobs-list");mt&&(i.innerHTML=mt.jobs.map(t=>{var s;const e=((s=mt.activeJob)==null?void 0:s.id)===t.id,n=mt.activeJob&&!e;return`<div class="list-item">
      <div class="list-icon">${t.icon}</div>
      <div class="list-body"><b>${t.name}</b><p>${t.desc}</p><span class="list-tag">Nível ${t.level} · XP ${t.xp}/${t.level*100} · base ${Me(t.base)}</span></div>
      <button data-job="${t.id}" class="${e?"owned":""}" ${n||e?"disabled":""}>${e?"Ativo":"Aceitar"}</button>
    </div>`}).join(""),i.querySelectorAll("[data-job]").forEach(t=>{t.addEventListener("click",()=>{const e=mt.startJob(t.dataset.job);!e.ok&&e.message&&Ve(e.message,"danger"),zn()})}),X("btn-cancel-job").classList.toggle("hidden",!mt.activeJob))}function c_(){const i=X("properties-list");mt&&(i.innerHTML=mt.properties.map(t=>`<div class="list-item">
    <div class="list-icon">${t.icon}</div>
    <div class="list-body"><b>${t.name}</b><p>${t.desc}</p><span class="list-tag">${t.owned?"Seu imóvel":"À venda"} · renda ${Me(t.income)}/dia</span></div>
    <button data-property="${t.id}" class="${t.owned?"owned":""}" ${t.owned?"disabled":""}>${t.owned?"Seu":Me(t.price)}</button>
  </div>`).join(""),i.querySelectorAll("[data-property]").forEach(t=>{t.addEventListener("click",()=>{const e=mt.buyProperty(t.dataset.property);if(!e.ok)Ve(e.message||"Não foi possível comprar.","danger");else{const n=mt.properties.find(s=>s.id===t.dataset.property);vc("Imobiliária Carioca",`Parabéns pela compra: ${(n==null?void 0:n.name)||"seu novo imóvel"}. O rendimento cai todo dia no banco.`)}zn(),Zt.money()})}))}function Yh(){X("messages-list").innerHTML=Ss.map(i=>`<div class="message-item ${i.unread?"unread":""}">
    <header><span>${i.from}</span><span>${i.time}</span></header><p>${i.text}</p>
  </div>`).join("");for(const i of Ss)i.unread=!1}function vc(i,t){Ss.unshift({from:i,text:t,time:(jt==null?void 0:jt.timeString)||zh(17),unread:!0}),Ss=Ss.slice(0,24),He&&Wn==="messages"&&Yh()}function jh(){Ss=[{from:"Banco Verde",text:"Sua conta está ativa. Use o app para depositar, sacar e pagar com PIX.",time:"09:12",unread:!0},{from:"Dona Neide",text:"Rapaz, aparece aqui em casa um dia desses. Tô fazendo um bolo de milho.",time:"11:40",unread:!0},{from:"RangoJá",text:"Tem entrega esperando por você. Aceite o trabalho no app Trabalhos e faça seu dinheiro.",time:"13:05",unread:!0}]}function l_(){He&&jt&&(X("phone-time").textContent=jt.timeString,X("bank-balance").textContent=Me(at.bank),X("bank-cash").textContent=Me(at.money),X("phone-cash").textContent=Me(at.money),X("phone-bank").textContent=Me(at.bank),Wn==="map"&&mo())}function $i(i=!1){if(!nn||!jt)return;X("hud-clock").textContent=jt.timeString,X("hud-day").textContent=`Dia ${mt.day}`,X("hud-weather").textContent=`${Xx[jt.weather]||"☀"} ${vg(jt.weather)}`,X("hud-weather").style.color=qx[jt.weather]||"#fff";const t=fo.find(e=>e.id===ci);X("hud-district").textContent=t?t.name:"Copacabana",X("hud-cash").textContent=Me(at.money),X("hud-bank").textContent=Me(at.bank);for(const e of["hunger","thirst","energy","hygiene","health","mood","fitness"]){const n=Math.round(at.stats[e]??0),s=X(`stat-${e}`),a=X(`stat-${e}-value`);s&&(s.style.width=Tt(n,0,100)+"%",s.classList.toggle("low",n<25)),a&&(a.textContent=n)}Zh(),h_(),d_(),u_(),en&&Qh()}function Zh(){const i=X("hud-wanted"),t=at.wanted||0;i.children.length!==5&&(i.innerHTML='<span class="star">★</span>'.repeat(5)),Array.from(i.children).forEach((e,n)=>e.classList.toggle("on",n<t))}function h_(){const i=X("objective-title"),t=X("objective-dist"),e=(mt==null?void 0:mt.objective)||(Is?{...Is,label:"Ponto marcado"}:null);if(!e){i.textContent="Explore a cidade";const s=ge.nearestLandmark(at.pos.x,at.pos.z);t.textContent=s?`Próximo: ${s.name}`:"Sem objetivo ativo";return}i.textContent=e.label||"Objetivo";const n=Math.round(Math.hypot(at.pos.x-e.x,at.pos.z-e.z));t.textContent=`${n} m de distância`}function d_(){const i=X("mission-banner");if(mt!=null&&mt.activeJob){let t="";mt.activeJob.id==="corrida"&&(t=` · ${Math.ceil(mt.raceTimer)}s`),i.textContent=`${mt.activeJob.icon} ${mt.activeJob.name}${t}`,i.classList.remove("hidden")}else i.classList.add("hidden")}function u_(){const i=X("speedo");if(!(Ft!=null&&Ft.active)){i.classList.add("hidden");return}i.classList.remove("hidden");const t=Ft.active;X("vehicle-name").textContent=t.name||"Veículo",X("speed-value").textContent=Math.round(Ft.getSpeedKmh()),X("fuel-fill").style.width=Tt(t.fuel/45*100,0,100)+"%"}function Mc(i){if(!ge||!at)return;const t=ge.getDistrict(at.pos.x,at.pos.z);if(!i&&t===ci)return;ci=t;const e=fo.find(s=>s.id===t);if(!e)return;X("hud-district").textContent=e.name;const n=X("location-banner");n.innerHTML=`<span>Bairro</span><b>${e.short}</b>`,n.classList.remove("hidden"),n.style.animation="none",n.offsetWidth,n.style.animation="",X("hud-district").style.color=e.color}function Kh(){if(!jt)return;const i=X("weather-layer");i.style.opacity=String(Tt(jt.rainAmount*.9,0,.9))}function Ve(i,t="info"){const e=X("notifications");if(!e)return;const n=document.createElement("div");for(n.className=`notification ${t}`,n.textContent=i,e.prepend(n);e.children.length>5;)e.lastElementChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),320)},4200)}function bn(i,t,e,n){return{x:(i-Ke.minX)/(Ke.maxX-Ke.minX)*e,y:(t-Ke.minZ)/(Ke.maxZ-Ke.minZ)*n}}function Jh(i,t,e,n=!1){const s=t/220;i.clearRect(0,0,t,e),i.fillStyle=n?"#0f1b14":"#14231a",i.fillRect(0,0,t,e);const a=bn(0,748,t,e);i.fillStyle="#1d4258",i.fillRect(0,a.y,t,e-a.y),i.fillStyle="rgba(120,190,215,0.18)";for(let u=0;u<5;u++)i.fillRect(0,a.y+4+u*7*s,t,1*s);const o=bn(-330,340,t,e);i.beginPath(),i.arc(o.x,o.y,106/(Ke.maxX-Ke.minX)*t,0,Math.PI*2),i.fillStyle="#24566a",i.fill(),Zl(i,-330,340,150,"rgba(80,150,90,0.14)",t,e),Zl(i,610,-70,190,"rgba(210,120,80,0.14)",t,e),i.lineCap="round",i.strokeStyle=n?"#666d64":"#5d645d",i.lineWidth=Math.max(1,2.2*s);for(const u of[-600,-480,-360,-240,-120,0,120,240,360,480,600]){const x=bn(u,-660,t,e),g=bn(u,660,t,e);i.beginPath(),i.moveTo(x.x,x.y),i.lineTo(g.x,g.y),i.stroke();const m=bn(-660,u,t,e),f=bn(660,u,t,e);i.beginPath(),i.moveTo(m.x,m.y),i.lineTo(f.x,f.y),i.stroke()}const r=bn(-660,650,t,e),c=bn(660,650,t,e);if(i.strokeStyle="rgba(245,197,66,0.28)",i.lineWidth=Math.max(1,3*s),i.beginPath(),i.moveTo(r.x,r.y),i.lineTo(c.x,c.y),i.stroke(),ge.doors){for(const x of ge.doors)x.kind==="shop"&&Ys(i,x.x,x.z,t,e,n?"#9ce0b7":"#79c99a",n?3.6:1.8);const u=ge.doors.find(x=>x.kind==="home");u&&Ys(i,u.x,u.z,t,e,"#f5c542",n?5:2.6)}if(n){i.font=`${11*s}px "Segoe UI", sans-serif`;for(const u of ge.landmarks||[]){if(Math.abs(u.x)>1050||Math.abs(u.z)>1050)continue;const x=bn(u.x,u.z,t,e);i.fillStyle="rgba(255,255,255,0.55)",i.textAlign="center",i.fillText(u.icon||"•",x.x,x.y-6*s),i.fillStyle="rgba(255,255,255,0.45)",i.font=`${8*s}px "Segoe UI", sans-serif`,i.fillText(u.name.replace("Praia de ","").replace("Morro da ",""),x.x,x.y+12*s),i.font=`${11*s}px "Segoe UI", sans-serif`}}for(const u of(Ft==null?void 0:Ft.parked)||[])Math.abs(u.x)>1050||Math.abs(u.z)>1050||Ys(i,u.x,u.z,t,e,n?"#63b9e8":"rgba(99,185,232,0.8)",n?3:1.5);for(const u of(Ft==null?void 0:Ft.traffic)||[])Ys(i,u.x,u.z,t,e,n?"#3d7f9f":"rgba(99,185,232,0.55)",n?2:1);for(const u of(oi==null?void 0:oi.units)||[])Ys(i,u.x,u.z,t,e,"#ff5a4a",n?4:2);const l=(mt==null?void 0:mt.objective)||(Is?{...Is}:null);if(l){const u=bn(l.x,l.z,t,e),x=1+Math.sin(Hh*4)*.18;i.beginPath(),i.arc(u.x,u.y,(n?9:4.5)*x,0,Math.PI*2),i.strokeStyle="#f5c542",i.lineWidth=n?2.5:1.4,i.stroke(),i.beginPath(),i.arc(u.x,u.y,n?3.5:1.7,0,Math.PI*2),i.fillStyle="#f5c542",i.fill()}const h=bn(at.pos.x,at.pos.z,t,e),d=Ft!=null&&Ft.active?Ft.active.heading:at.camYaw;i.save(),i.translate(h.x,h.y),i.rotate(d);const p=n?9:4.6;i.beginPath(),i.moveTo(0,-p*1.35),i.lineTo(p*.8,p),i.lineTo(0,p*.45),i.lineTo(-p*.8,p),i.closePath(),i.fillStyle="#ffffff",i.shadowColor="rgba(0,0,0,0.8)",i.shadowBlur=4,i.fill(),i.restore()}function Zl(i,t,e,n,s,a,o){const r=bn(t,e,a,o),c=n/(Ke.maxX-Ke.minX)*a,l=n/(Ke.maxZ-Ke.minZ)*o;i.beginPath(),i.ellipse(r.x,r.y,c,l,0,0,Math.PI*2),i.fillStyle=s,i.fill()}function Ys(i,t,e,n,s,a,o){const r=bn(t,e,n,s);i.beginPath(),i.arc(r.x,r.y,o,0,Math.PI*2),i.fillStyle=a,i.fill()}let Kl=0;function ra(i=!1){const t=X("minimap");if(!t||!at||(Kl++,!i&&Kl%6!==0))return;const e=t.getContext("2d");Jh(e,t.width,t.height,!1)}let Jl=0;function mo(){const i=X("phone-map");if(!i||!at||(Jl++,Jl%8!==0))return;const t=i.getContext("2d");Jh(t,i.width,i.height,!0)}function f_(){if(!mt)return;const i=mt.fishing,t=X("fishing");if(!i.active){t.classList.contains("hidden")||t.classList.add("hidden");return}t.classList.remove("hidden");const e=Tt((i.zone-i.width)*100,0,100),n=Tt(i.width*200,4,100);X("fishing-zone").style.left=e+"%",X("fishing-zone").style.width=n+"%",X("fishing-marker").style.left=Tt(i.pos*100,1,99)+"%";const s=Math.abs(i.pos-i.zone)<i.width;X("fishing-status").textContent=s?"Agora! Pressione Espaço!":"Esperando o peixe...",X("fishing-status").style.color=s?"#7de0ac":""}function p_(){mt.fishing.active=!1,X("fishing").classList.add("hidden")}function Ms(i){if(!nn)return;en=typeof i=="boolean"?i:!en,X("pause").classList.toggle("hidden",!en),en&&(He&&qi(),vn&&Ls(),Qh(),X("context-prompt").classList.add("hidden")),Zt.ui()}function Qh(){var i;X("pause-stats").innerHTML=[["DINHEIRO",Me(at.money)],["BANCO",Me(at.bank)],["DIA",mt.day],["HORA",jt.timeString],["BAIRRO",((i=fo.find(t=>t.id===ci))==null?void 0:i.short)||"—"],["PROCURADO",at.wanted+" ★"]].map(([t,e])=>`<div>${t}<b>${e}</b></div>`).join("")}function Js(i){if(!nn)return;rn=typeof i=="boolean"?i:!rn,X("help").classList.toggle("hidden",!rn),rn&&(X("pause").classList.add("hidden"),en=!1),Zt.ui()}function m_(){X("btn-new").addEventListener("click",()=>{Zt.init(),!(oa&&!window.confirm("Começar um jogo novo apaga o progresso salvo. Continuar?"))&&(Ka(),Zr(!1))}),X("btn-continue").addEventListener("click",()=>{Zt.init(),Wh()?Zr(!0):Ve("Nenhum save válido encontrado.","danger")}),X("quality-select").addEventListener("change",t=>Ql(t.target.value)),X("set-quality").addEventListener("change",t=>Ql(t.target.value)),X("btn-phone").addEventListener("click",_c),X("btn-map").addEventListener("click",()=>{He?Es("map"):Ds("map")}),X("btn-help").addEventListener("click",()=>Js(!0)),X("btn-pause").addEventListener("click",()=>Ms(!0)),X("btn-help-close").addEventListener("click",()=>Js(!1)),X("phone-close").addEventListener("click",qi),document.querySelectorAll(".phone-nav button").forEach(t=>{t.addEventListener("click",()=>Es(t.dataset.tab))}),document.querySelectorAll("[data-quick]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.quick;if(e==="save"){bs();return}Es(e)})}),X("btn-deposit").addEventListener("click",()=>{const t=parseFloat(X("bank-amount").value)||0;mt.deposit(t)&&(Zt.money(),Ve(`${Me(Math.min(t,at.money+t))} depositado.`,"success")),zn()}),X("btn-withdraw").addEventListener("click",()=>{const t=parseFloat(X("bank-amount").value)||0;mt.withdraw(t)&&(Zt.money(),Ve(`${Me(Math.min(t,at.bank+t))} sacado.`,"success")),zn()}),X("btn-deposit-all").addEventListener("click",()=>{mt.deposit(at.money)&&Zt.money(),zn()}),document.querySelectorAll("[data-pix]").forEach(t=>{t.addEventListener("click",()=>{const e=mt.pix(parseFloat(t.dataset.value)||0,t.dataset.pix);e.ok||Ve(e.message,"danger"),zn()})}),X("btn-cancel-job").addEventListener("click",()=>{mt.cancelJob(),zn()}),X("set-first-person").addEventListener("change",t=>{at.firstPerson=t.target.checked,at.firstPerson&&(at.camPitch=.02)}),X("set-sound").addEventListener("change",t=>{const e=!t.target.checked;localStorage.setItem(po,e?"0":"1"),Zt.ready?Zt.setMuted(e):e||Zt.init()}),X("set-touch").addEventListener("change",t=>{localStorage.setItem(mc,t.target.checked?"1":"0"),X("touch-ui").classList.toggle("hidden",!t.target.checked)}),X("btn-save").addEventListener("click",()=>bs()),X("btn-reset").addEventListener("click",()=>{window.confirm("Apagar todo o progresso e reiniciar do zero?")&&(qi(),Ka())}),X("btn-resume").addEventListener("click",()=>Ms(!1)),X("btn-pause-save").addEventListener("click",()=>bs()),X("btn-pause-phone").addEventListener("click",()=>{Ms(!1),Ds("home")}),X("btn-pause-help").addEventListener("click",()=>Js(!0)),X("btn-pause-reset").addEventListener("click",()=>{window.confirm("Apagar todo o progresso e reiniciar do zero?")&&(Ms(!1),Ka())}),document.querySelectorAll("[data-talk]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.talk;e==="bye"?Ls():a_(e)})}),X("dialogue-close").addEventListener("click",Ls);const i=X("phone-map");i.addEventListener("click",t=>{const e=i.getBoundingClientRect(),n=(t.clientX-e.left)/e.width,s=(t.clientY-e.top)/e.height,a=Ke.minX+n*(Ke.maxX-Ke.minX),o=Ke.minZ+s*(Ke.maxZ-Ke.minZ);Is={x:a,z:o},Ve(`Ponto marcado: ${Math.round(a)}, ${Math.round(o)}`,"info"),mo()}),y_(),window.addEventListener("keydown",__),window.addEventListener("keyup",v_),window.addEventListener("blur",()=>{for(const t of Object.keys(on))on[t]=!1;gn.forward=0,gn.right=0,gn.run=!1}),M_()}function Ql(i){kh.includes(i)&&(localStorage.setItem(Bh,i),X("quality-select").value=i,X("set-quality").value=i,X("set-quality-label").textContent=yc(i),Ve("Qualidade alterada. Recarregue a página para aplicar.","info"))}function yc(i){return{low:"Baixo",medium:"Médio",high:"Alto",ultra:"Ultra"}[i]||"Alto"}function g_(){X("quality-select").value=_n,X("set-quality").value=_n,X("set-quality-label").textContent=yc(_n),X("set-sound").checked=localStorage.getItem(po)!=="0",X("set-touch").checked=!X("touch-ui").classList.contains("hidden")}function x_(){const i=localStorage.getItem(mc),t=i==="1"||i!=="0"&&Wx;X("touch-ui").classList.toggle("hidden",!t),X("set-touch").checked=t}function __(i){var e;if(!nn)return;const t=(((e=i.target)==null?void 0:e.tagName)||"").toLowerCase();if(!((t==="input"||t==="select"||t==="textarea")&&i.code!=="Escape")){if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat){if(i.code==="Escape"){if(rn){Js(!1);return}if(vn){Ls();return}if(mt.fishing.active){p_();return}if(He){qi();return}Ms();return}if(i.code==="KeyP"){_c();return}if(i.code==="KeyM"){He?Es("map"):Ds("map");return}if(i.code==="KeyH"){Js();return}if(i.code==="KeyE"){mt.fishing.active?mt.finishFishing():xc();return}if(i.code==="KeyF"){Ft.active&&Ft.horn();return}if(i.code==="KeyL"){Ft.active&&Ft.toggleLights();return}if(i.code==="KeyG"){Ft.active&&Ft.refuel();return}}if(i.code==="Space"&&(mt!=null&&mt.fishing.active)){i.repeat||mt.finishFishing();return}on[i.code]=!0}}function v_(i){on[i.code]=!1}function M_(){const i=X("game");let t=!1,e=0,n=0;i.addEventListener("pointerdown",a=>{var o;a.pointerType!=="touch"&&(!nn||en||rn||He||vn||(t=!0,e=a.clientX,n=a.clientY,(o=i.setPointerCapture)==null||o.call(i,a.pointerId)))}),i.addEventListener("pointermove",a=>{if(!t)return;const o=a.clientX-e,r=a.clientY-n;e=a.clientX,n=a.clientY,td(o,r)});const s=()=>{t=!1};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("pointerleave",()=>{})}function td(i,t){if(We!=null&&We.active){We.rotateCamera(i,t);return}if(Ft!=null&&Ft.active){Ft.camOrbit=Tt((Ft.camOrbit||0)-i*.0045,-1.9,1.9);return}at&&(at.camYaw-=i*.0026,at.camPitch=Tt(at.camPitch+t*.0022,-.22,1.08))}function y_(){const i=X("joystick"),t=X("joystick-knob");let e=null;const n=()=>{e=null,gn.forward=0,gn.right=0,t.style.transform="translate(-50%, -50%)"};i.addEventListener("pointerdown",d=>{!nn||en||rn||He||vn||(e=d.pointerId,i.setPointerCapture(d.pointerId),s(d))});function s(d){if(d.pointerId!==e)return;const p=i.getBoundingClientRect(),u=p.left+p.width/2,x=p.top+p.height/2;let g=d.clientX-u,m=d.clientY-x;const f=p.width*.36,y=Math.hypot(g,m);y>f&&(g=g/y*f,m=m/y*f),t.style.transform=`translate(calc(-50% + ${g}px), calc(-50% + ${m}px))`,gn.right=g/f,gn.forward=-m/f}i.addEventListener("pointermove",d=>{d.pointerId===e&&s(d)}),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n);const a=X("look-area");let o=null,r=0,c=0;a.addEventListener("pointerdown",d=>{!nn||en||rn||He||vn||(o=d.pointerId,r=d.clientX,c=d.clientY,a.setPointerCapture(d.pointerId))}),a.addEventListener("pointermove",d=>{d.pointerId===o&&(td((d.clientX-r)*1.5,(d.clientY-c)*1.5),r=d.clientX,c=d.clientY)});const l=()=>{o=null};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l);const h=X("touch-run");h.addEventListener("pointerdown",d=>{d.preventDefault(),gn.run=!0}),h.addEventListener("pointerup",()=>{gn.run=!1}),h.addEventListener("pointercancel",()=>{gn.run=!1}),h.addEventListener("pointerleave",()=>{gn.run=!1}),X("touch-jump").addEventListener("pointerdown",d=>{d.preventDefault(),jr=!0}),X("touch-interact").addEventListener("pointerdown",d=>{d.preventDefault(),mt!=null&&mt.fishing.active?mt.finishFishing():xc()}),X("touch-phone").addEventListener("pointerdown",d=>{d.preventDefault(),_c()})}function w_(){window.addEventListener("gta:notify",i=>{var t,e,n,s;Ve(((t=i.detail)==null?void 0:t.text)||"",((e=i.detail)==null?void 0:e.kind)||"info"),((n=i.detail)==null?void 0:n.kind)==="success"?Zt==null||Zt.success():((s=i.detail)==null?void 0:s.kind)==="danger"?Zt==null||Zt.danger():Zt==null||Zt.notify()}),window.addEventListener("gta:weather",()=>{jt&&Kh()}),window.addEventListener("gta:thunder",()=>{Zt==null||Zt.thunder();const i=X("lightning");i&&(i.style.opacity="0.85",setTimeout(()=>{i.style.opacity="0"},140),setTimeout(()=>{i.style.opacity="0.4"},260),setTimeout(()=>{i.style.opacity="0"},420))}),window.addEventListener("gta:crash",i=>Zt==null?void 0:Zt.crash()),window.addEventListener("gta:horn",()=>Zt==null?void 0:Zt.horn()),window.addEventListener("gta:footstep",()=>Zt==null?void 0:Zt.step()),window.addEventListener("gta:splash",()=>Zt==null?void 0:Zt.splash()),window.addEventListener("gta:enterVehicle",()=>{X("speedo").classList.remove("hidden"),Ve("Você entrou no veículo. Cuidado com as multas.","info")}),window.addEventListener("gta:exitVehicle",()=>{X("speedo").classList.add("hidden")}),window.addEventListener("gta:enterInterior",i=>{var t;X("interior-label").textContent=((t=i.detail)==null?void 0:t.name)||"Interior",X("interior-label").classList.remove("hidden"),X("context-prompt").classList.add("hidden"),X("speedo").classList.add("hidden")}),window.addEventListener("gta:exitInterior",()=>{X("interior-label").classList.add("hidden")}),window.addEventListener("gta:openBank",()=>{He?Es("bank"):Ds("bank")}),window.addEventListener("gta:jobDone",i=>{var e,n;const t=mt==null?void 0:mt.getJob((e=i.detail)==null?void 0:e.job);vc("Trabalhos",`${(t==null?void 0:t.name)||"Trabalho"} concluído. Você recebeu ${Me(((n=i.detail)==null?void 0:n.reward)||0)}.`),zn()}),window.addEventListener("gta:sleep",i=>{const t=X("fade");t&&(t.classList.add("on"),setTimeout(()=>t.classList.remove("on"),700))}),window.addEventListener("gta:arrest",i=>{var e;Ve(`Preso em flagrante. Fiança: ${Me(((e=i.detail)==null?void 0:e.fine)||0)}.`,"danger");const t=X("fade");t&&(t.classList.add("on"),setTimeout(()=>t.classList.remove("on"),1200))}),window.addEventListener("gta:wanted",()=>{Zh()}),window.addEventListener("gta:stat",()=>{He&&zn()}),window.addEventListener("gta:fishingEnd",()=>{X("fishing").classList.add("hidden")}),window.addEventListener("beforeunload",()=>{nn&&!gc&&bs(!1)}),document.addEventListener("visibilitychange",()=>{})}$x();
