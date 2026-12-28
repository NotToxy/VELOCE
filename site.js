(()=>{var $c=0,gl=1,Zc=2;var _l=1,Jc=2,bn=3,Nn=0,De=1,$e=2,zn=0,Mi=1,xl=2,yl=3,vl=4,Kc=5,si=100,Qc=101,jc=102,th=103,eh=104,nh=200,ih=201,sh=202,rh=203,qr=204,$r=205,oh=206,ah=207,lh=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,To=0,wo=1,Ao=2,Si=3,Co=4,Ro=5,Uo=6,Io=7,Ml=0,mh=1,gh=2,kn=0,_h=1,xh=2,yh=3,Po=4,vh=5,Mh=6,Sh=7;var Sl=300,wi=301,Ai=302,ds=303,Do=304,or=306,Zr=1e3,ii=1001,Jr=1002,tn=1003,bh=1004;var ar=1005;var dn=1006,Lo=1007;var hi=1008;var mn=1009,bl=1010,El=1011,fs=1012,Fo=1013,ui=1014,En=1015,ps=1016,No=1017,Bo=1018,ms=1020,Tl=35902,wl=35899,Al=1021,Cl=1022,nn=1023,ns=1026,gs=1027,Rl=1028,Oo=1029,Ul=1030,zo=1031;var ko=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,Yo=37492,qo=37496,$o=37808,Zo=37809,Jo=37810,Ko=37811,Qo=37812,jo=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,la=36492,ca=36494,ha=36495,ua=36283,da=36284,fa=36285,pa=36286;var Bs=2300,Kr=2301,Yr=2302,ll=2400,cl=2401,hl=2402;var Eh=3200,Th=3201;var Il=0,wh=1,Hn="",Ie="srgb",bi="srgb-linear",Os="linear",Zt="srgb";var vi=7680;var ul=519,Ah=512,Ch=513,Rh=514,Pl=515,Uh=516,Ih=517,Ph=518,Dh=519,dl=35044;var Dl="300 es",un=2e3,zs=2001;var Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,Qr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Ku(i,t){return(i%t+t)%t}function Na(i,t,e){return(1-e)*i+e*t}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==p||l!==d||h!==g){let m=1-a,f=c*p+l*d+h*g+u*_,M=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let T=Math.sqrt(E),w=Math.atan2(T,f*M);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let x=a*M;if(c=c*m+p*x,l=l*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*p,t[e+1]=c*g+h*p+l*u-a*d,t[e+2]=l*g+h*d+a*p-c*u,t[e+3]=h*g-a*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),p=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new N,Cc=new On,Ot=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],E=s[4],x=s[7],T=s[2],w=s[5],U=s[8];return r[0]=o*_+a*M+c*T,r[3]=o*m+a*E+c*w,r[6]=o*f+a*x+c*U,r[1]=l*_+h*M+u*T,r[4]=l*m+h*E+u*w,r[7]=l*f+h*x+u*U,r[2]=p*_+d*M+g*T,r[5]=p*m+d*E+g*w,r[8]=p*f+d*x+g*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,d=l*r-o*c,g=e*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new Ot;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=ks("canvas");return i.style.display="block",i}var Rc={};function is(i){i in Rc||(Rc[i]=!0,console.warn(i))}function Fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Uc,fromXYZ:Ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:Uc,fromXYZ:Ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var Yt=Qu();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gi===void 0&&(Gi=ks("canvas")),Gi.width=t.width,Gi.height=t.height;let s=Gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,ss=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(za(s[o].image)):r.push(za(s[o]))}else r=za(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var td=0,ka=new N,Be=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=dn,o=hi,a=nn,c=mn,l=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=dr(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Sl;Be.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,x=(d+1)/2,T=(f+1)/2,w=(h+p)/4,U=(u+_)/4,R=(g+m)/4;return E>x&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=U/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=U/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(p-h)/M,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends to{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Cr.subVectors(this.max,Is),Wi.subVectors(t.a,Is),Xi.subVectors(t.b,Is),Yi.subVectors(t.c,Is),Jn.subVectors(Xi,Wi),Kn.subVectors(Yi,Xi),gi.subVectors(Wi,Yi);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return!Ha(e,Wi,Xi,Yi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,Wi,Xi,Yi,Cr))?!1:(Rr.crossVectors(Jn,Kn),e=[Rr.x,Rr.y,Rr.z],Ha(e,Wi,Xi,Yi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new N,new N,new N,new N,new N,new N,new N,new N],ln=new N,Ar=new ri,Wi=new N,Xi=new N,Yi=new N,Jn=new N,Kn=new N,gi=new N,Is=new N,Cr=new N,Rr=new N,_i=new N;function Ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=t.dot(_i),l=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ed=new ri,Ps=new N,Va=new N,rs=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Va)),this.expandByPoint(Ps.copy(t.center).sub(Va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Un=new N,Ga=new N,Ur=new N,Qn=new N,Wa=new N,Ir=new N,Xa=new N,no=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ga.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=Qn.dot(this.direction),c=-Qn.dot(Ur),l=Qn.lengthSq(),h=Math.abs(1-o*o),u,p,d,g;if(h>0)if(u=o*c-a,p=o*a-c,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ga).addScaledVector(Ur,p),d}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Wa.subVectors(e,t),Ir.subVectors(n,t),Xa.crossVectors(Wa,Ir);let o=this.direction.dot(Xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);let c=a*this.direction.dot(Ir.crossVectors(Qn,Ir));if(c<0)return null;let l=a*this.direction.dot(Wa.cross(Qn));if(l<0||c+l>o)return null;let h=-a*Qn.dot(Xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,p,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,p,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,p,d,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*u,g=l*h,_=l*u;e[0]=p+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*u,g=l*h,_=l*u;e[0]=p-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=p*l+_,e[1]=c*u,e[5]=_*l+p,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-p*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=p-_*u}else if(t.order==="XZY"){let p=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),jn.crossVectors(n,Xe),jn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),jn.crossVectors(n,Xe)),jn.normalize(),Pr.crossVectors(Xe,jn),s[0]=jn.x,s[4]=Pr.x,s[8]=Xe.x,s[1]=jn.y,s[5]=Pr.y,s[9]=Xe.y,s[2]=jn.z,s[6]=Pr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],E=n[7],x=n[11],T=n[15],w=s[0],U=s[4],R=s[8],y=s[12],S=s[1],I=s[5],F=s[9],H=s[13],G=s[2],C=s[6],k=s[10],W=s[14],D=s[3],K=s[7],B=s[11],$=s[15];return r[0]=o*w+a*S+c*G+l*D,r[4]=o*U+a*I+c*C+l*K,r[8]=o*R+a*F+c*k+l*B,r[12]=o*y+a*H+c*W+l*$,r[1]=h*w+u*S+p*G+d*D,r[5]=h*U+u*I+p*C+d*K,r[9]=h*R+u*F+p*k+d*B,r[13]=h*y+u*H+p*W+d*$,r[2]=g*w+_*S+m*G+f*D,r[6]=g*U+_*I+m*C+f*K,r[10]=g*R+_*F+m*k+f*B,r[14]=g*y+_*H+m*W+f*$,r[3]=M*w+E*S+x*G+T*D,r[7]=M*U+E*I+x*C+T*K,r[11]=M*R+E*F+x*k+T*B,r[15]=M*y+E*H+x*W+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*d-n*c*d)+_*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*p+s*o*u-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=u*m*l-_*p*l+_*c*d-a*m*d-u*c*f+a*p*f,E=g*p*l-h*m*l-g*c*d+o*m*d+h*c*f-o*p*f,x=h*_*l-g*u*l+g*a*d-o*_*d-h*a*f+o*u*f,T=g*u*c-h*_*c-g*a*p+o*_*p+h*a*m-o*u*m,w=e*M+n*E+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/w;return t[0]=M*U,t[1]=(_*p*r-u*m*r-_*s*d+n*m*d+u*s*f-n*p*f)*U,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*U,t[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*d-n*c*d)*U,t[4]=E*U,t[5]=(h*m*r-g*p*r+g*s*d-e*m*d-h*s*f+e*p*f)*U,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*U,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*U,t[8]=x*U,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*f-e*u*f)*U,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*U,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*U,t[12]=T*U,t[13]=(h*_*s-g*u*s+g*n*p-e*_*p-h*n*m+e*u*m)*U,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*U,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*p+e*a*p)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,d=r*h,g=r*u,_=o*h,m=o*u,f=a*u,M=c*l,E=c*h,x=c*u,T=n.x,w=n.y,U=n.z;return s[0]=(1-(_+f))*T,s[1]=(d+x)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(p+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+E)*U,s[9]=(m-M)*U,s[10]=(1-(p+_))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);let l=1/r,h=1/o,u=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=un,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===un)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===zs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=un,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===un)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===zs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new N,cn=new de,nd=new N(0,0,0),id=new N(1,1,1),jn=new N,Pr=new N,Xe=new N,Pc=new de,Dc=new On,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sd=0,Lc=new N,$i=new On,In=new de,Dr=new N,Ds=new N,rd=new N,od=new On,Fc=new N(1,0,0),Nc=new N(0,1,0),Bc=new N(0,0,1),Oc={type:"added"},ad={type:"removed"},Zi={type:"childadded",child:null},Ya={type:"childremoved",child:null},we=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new fn,n=new On,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Ot}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Nc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Nc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ds,Dr,this.up):In.lookAt(Dr,Ds,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(In),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new N,Pn=new N,qa=new N,Dn=new N,Ji=new N,Ki=new N,zc=new N,$a=new N,Za=new N,Ja=new N,Ka=new he,Qa=new he,ja=new he,ni=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Pn.subVectors(n,e),qa.subVectors(t,e);let o=hn.dot(hn),a=hn.dot(Pn),c=hn.dot(qa),l=Pn.dot(Pn),h=Pn.dot(qa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),Qa.setScalar(0),ja.setScalar(0),Ka.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Pn.subVectors(t,e),hn.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),hn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),Ki.subVectors(r,n),$a.subVectors(t,n);let c=Ji.dot($a),l=Ki.dot($a);if(c<=0&&l<=0)return e.copy(n);Za.subVectors(t,s);let h=Ji.dot(Za),u=Ki.dot(Za);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ji,o);Ja.subVectors(t,r);let d=Ji.dot(Ja),g=Ki.dot(Ja);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ki,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return zc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(zc,a);let f=1/(m+_+p);return o=_*f,a=p*f,e.copy(n).addScaledVector(Ji,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Ku(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tl(o,r,t+1/3),this.g=tl(o,r,t),this.b=tl(o,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Yt.workingToColorSpace(Te.copy(this),t),Math.round(Vt(Te.r*255,0,255))*65536+Math.round(Vt(Te.g*255,0,255))*256+Math.round(Vt(Te.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ie){Yt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Lr);let n=Na(ti.h,Lr.h,e),s=Na(ti.s,Lr.s,e),r=Na(ti.l,Lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Wt;Wt.NAMES=Nh;var ld=0,oi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Mi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=$r,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ai=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pe=new N,Fr=new Rt,cd=0,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var Gs=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=0,je=new de,el=new we,Qi=new N,Ye=new ri,Ls=new ri,ye=new N,Ae=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?Ws:Gs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Ye.min,Ls.min),Ye.expandByPoint(ye),ye.addVectors(Ye.max,Ls.max),Ye.expandByPoint(ye)):(Ye.expandByPoint(Ls.min),Ye.expandByPoint(Ls.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),ye.add(Qi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;let l=new N,h=new N,u=new N,p=new Rt,d=new Rt,g=new Rt,_=new N,m=new N;function f(R,y,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(p),g.sub(p);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(_),a[y].add(_),a[S].add(_),c[R].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){let S=M[R],I=S.start,F=S.count;for(let H=I,G=I+F;H<G;H+=3)f(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let E=new N,x=new N,T=new N,w=new N;function U(R){T.fromBufferAttribute(s,R),w.copy(T);let y=a[R];E.copy(y),E.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(w,y);let I=x.dot(c[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,I)}for(let R=0,y=M.length;R<y;++R){let S=M[R],I=S.start,F=S.count;for(let H=I,G=I+F;H<G;H+=3)U(t.getX(H+0)),U(t.getX(H+1)),U(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let f=0;f<h;f++)p[g++]=l[d++]}return new Pe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=new de,xi=new no,Nr=new rs,Hc=new N,Br=new N,Or=new N,zr=new N,nl=new N,kr=new N,Vc=new N,Hr=new N,Oe=class extends we{constructor(t=new Ae,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nl.fromBufferAttribute(u,t),o?kr.addScaledVector(nl,h):kr.addScaledVector(nl.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Nr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Nr,Hc)===null||xi.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(kc.copy(r).invert(),xi.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=E;x<T;x+=3){let w=a.getX(x),U=a.getX(x+1),R=a.getX(x+2);s=Vr(this,f,t,n,l,h,u,w,U,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let M=a.getX(m),E=a.getX(m+1),x=a.getX(m+2);s=Vr(this,o,t,n,l,h,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=E;x<T;x+=3){let w=x,U=x+1,R=x+2;s=Vr(this,f,t,n,l,h,u,w,U,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let M=m,E=m+1,x=m+2;s=Vr(this,o,t,n,l,h,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ud(i,t,e,n,s,r,o,a){let c;if(t.side===De?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Nn,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Br),i.getVertexPosition(c,Or),i.getVertexPosition(l,zr);let h=ud(i,t,e,n,Br,Or,zr,Vc);if(h){let u=new N;ni.getBarycoord(Vc,Br,Or,zr,u),s&&(h.uv=ni.getInterpolatedAttribute(s,a,c,l,u,new Rt)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,c,l,u,new Rt)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new N,materialIndex:0};ni.getNormal(Br,Or,zr,p.normal),h.face=p,h.barycoord=u}return h}var Sn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(_,m,f,M,E,x,T,w,U,R,y){let S=x/U,I=T/R,F=x/2,H=T/2,G=w/2,C=U+1,k=R+1,W=0,D=0,K=new N;for(let B=0;B<k;B++){let $=B*I-H;for(let ot=0;ot<C;ot++){let ft=ot*S-F;K[_]=ft*M,K[m]=$*E,K[f]=G,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[f]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(ot/U),u.push(1-B/R),W+=1}}for(let B=0;B<R;B++)for(let $=0;$<U;$++){let ot=p+$+C*B,ft=p+$+C*(B+1),wt=p+($+1)+C*(B+1),Ft=p+($+1)+C*B;c.push(ot,ft,Ft),c.push(ft,wt,Ft),D+=6}a.addGroup(d,D,y),d+=D,p+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function dd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Bh={clone:Ci,merge:Ce},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xs=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new N,Gc=new Rt,Wc=new Rt,Me=class extends Xs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Gc,Wc),e.subVectors(Wc,Gc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,ts=1,io=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Me(ji,ts,t,e);s.layers=this.layers,this.add(s);let r=new Me(ji,ts,t,e);r.layers=this.layers,this.add(r);let o=new Me(ji,ts,t,e);o.layers=this.layers,this.add(o);let a=new Me(ji,ts,t,e);a.layers=this.layers,this.add(a);let c=new Me(ji,ts,t,e);c.layers=this.layers,this.add(c);let l=new Me(ji,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ys=class extends Be{constructor(t=[],e=wi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},so=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:zn});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=dn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ln=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(md)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var as=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var il=new N,gd=new N,_d=new Ot,vn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=il.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_d.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new rs,xd=new Rt(.5,.5),Gr=new N,ls=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],_=r[9],m=r[10],f=r[11],M=r[12],E=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,f-g,T-M).normalize(),s[1].setComponents(l+o,d+h,f+g,T+M).normalize(),s[2].setComponents(l+a,d+u,f+_,T+E).normalize(),s[3].setComponents(l-a,d-u,f-_,T-E).normalize(),n)s[4].setComponents(c,p,m,x).normalize(),s[5].setComponents(l-c,d-p,f-m,T-x).normalize();else if(s[4].setComponents(l-c,d-p,f-m,T-x).normalize(),e===un)s[5].setComponents(l+c,d+p,f+m,T+x).normalize();else if(e===zs)s[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=xd.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends Be{constructor(t,e,n=ui,s,r,o,a=tn,c=tn,l,h=ns,u=1){if(h!==ns&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$s=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var hs=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,_=[],m=n/2,f=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(d,2));function M(){let x=new N,T=new N,w=0,U=(e-t)/n;for(let R=0;R<=r;R++){let y=[],S=R/r,I=S*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,G=H*c+a,C=Math.sin(G),k=Math.cos(G);T.x=I*C,T.y=-S*n+m,T.z=I*k,u.push(T.x,T.y,T.z),x.set(C,U,k).normalize(),p.push(x.x,x.y,x.z),d.push(H,1-S),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let S=_[y][R],I=_[y+1][R],F=_[y+1][R+1],H=_[y][R+1];(t>0||y!==0)&&(h.push(S,I,H),w+=3),(e>0||y!==r-1)&&(h.push(I,F,H),w+=3)}l.addGroup(f,w,0),f+=w}function E(x){let T=g,w=new Rt,U=new N,R=0,y=x===!0?t:e,S=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let F=0;F<=s;F++){let G=F/s*c+a,C=Math.cos(G),k=Math.sin(G);U.x=y*k,U.y=m*S,U.z=y*C,u.push(U.x,U.y,U.z),p.push(0,S,0),w.x=C*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let H=T+F,G=I+F;x===!0?h.push(G,G+1,H):h.push(G+1,G,H),R+=3}l.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Vt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ro=class extends Zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Wr=new N,sl=new Nl,rl=new Nl,ol=new Nl,us=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),l=Wr);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),sl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,_,m),rl.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,_,m),ol.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),rl.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),ol.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(sl.calc(c),rl.calc(c),ol.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function yd(i,t){let e=1-i;return e*e*t}function vd(i,t){return 2*(1-i)*i*t}function Md(i,t){return i*i*t}function Fs(i,t,e,n){return yd(i,t)+vd(i,e)+Md(i,n)}function Sd(i,t){let e=1-i;return e*e*e*t}function bd(i,t){let e=1-i;return 3*e*e*i*t}function Ed(i,t){return 3*(1-i)*i*i*t}function Td(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return Sd(i,t)+bd(i,e)+Ed(i,n)+Td(i,s)}var oo=class extends en{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends en{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y),Ns(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends en{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends en{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends en{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(t,s.x,r.x,o.x),Fs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends en{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fs(t,s.x,r.x,o.x),Fs(t,s.y,r.y,o.y),Fs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xc(a,c.x,l.x,h.x,u.x),Xc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},wd=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:us,CubicBezierCurve:oo,CubicBezierCurve3:ao,EllipseCurve:Zs,LineCurve:lo,LineCurve3:co,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Js,SplineCurve:uo});var Ei=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,d=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let M=f*p-o;for(let E=0;E<l;E++){let x=E*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(E/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){let E=M+l*f,x=M+l*(f+1),T=M+1+l*(f+1),w=M+1+l*f;d.push(E,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,p=new N,d=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let M=[],E=f/n,x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(w+x,1-E),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){let E=h[f][M+1],x=h[f][M],T=h[f+1][M],w=h[f+1][M+1];(f!==0||o>0)&&d.push(E,x,w),(f!==n-1||c<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qs=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,p=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(_,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var js=class i extends Ae{constructor(t=new Js(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Rt,h=new N,u=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(d,2));function _(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),M(),f()}function m(E){h=t.getPointAt(E/e,h);let x=o.normals[E],T=o.binormals[E];for(let w=0;w<=s;w++){let U=w/s*Math.PI*2,R=Math.sin(U),y=-Math.cos(U);c.x=y*x.x+R*T.x,c.y=y*x.y+R*T.y,c.z=y*x.z+R*T.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let T=(s+1)*(E-1)+(x-1),w=(s+1)*E+(x-1),U=(s+1)*E+x,R=(s+1)*(E-1)+x;g.push(T,w,R),g.push(w,U,R)}}function M(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)l.x=E/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var tr=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=t,a=2*e-n;break;case hl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:o=t,c=2*n-e;break;case hl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,M=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,E=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+M*o[l+T]+E*o[c+T]+x*o[u+T];return r}},go=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},_o=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case Kr:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ad(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[p+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=Kr;var li=class extends qe{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Bs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var yo=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var vo=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)On.slerpFlat(r,0,o,l-a,o,l,c);return r}},er=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends qe{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Bs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Oh=new So,bo=class{constructor(t){this.manager=t!==void 0?t:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ir=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},al=new de,Yc=new N,qc=new N,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var sr=class extends Xs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pl=class extends fl{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eo=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bl="\\[\\]\\.:\\/",Cd=new RegExp("["+Bl+"]","g"),Ol="[^"+Bl+"]",Rd="[^"+Bl.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),Ld=new RegExp("^"+Ud+Id+Pd+Dd+"$"),Fd=["material","materials","bones","map"],ml=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let e=Ld.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=ml;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H0=new Float32Array(1);function zl(i,t,e,n){let s=Nd(n);switch(e){case Al:return i*t;case Rl:return i*t/s.components*s.byteLength;case Oo:return i*t/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case Cl:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nd(i){switch(i){case mn:case bl:return{byteLength:1,components:1};case fs:case El:case ps:return{byteLength:2,components:1};case No:case Bo:return{byteLength:2,components:4};case ui:case Fo:case En:return{byteLength:4,components:1};case Tl:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Xd,alphahash_pars_fragment:Yd,alphamap_fragment:qd,alphamap_pars_fragment:$d,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:Qd,batching_pars_vertex:jd,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:yf,emissivemap_fragment:vf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:Ef,envmap_common_pars_fragment:Tf,envmap_pars_fragment:wf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Of,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Uf,fog_fragment:If,fog_pars_fragment:Pf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Lf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Nf,lights_pars_begin:Bf,lights_toon_fragment:zf,lights_toon_pars_fragment:kf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:Yf,lights_fragment_end:qf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Kf,map_fragment:Qf,map_pars_fragment:jf,map_particle_fragment:tp,map_particle_pars_fragment:ep,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:op,morphtarget_pars_vertex:ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:xp,opaque_fragment:yp,packing:vp,premultiplied_alpha_fragment:Mp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:Ep,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Up,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Dp,skinnormal_vertex:Lp,specularmap_fragment:Fp,specularmap_pars_fragment:Np,tonemapping_fragment:Bp,tonemapping_pars_fragment:Op,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Hp,uv_pars_vertex:Vp,uv_vertex:Gp,worldpos_vertex:Wp,background_vert:Xp,background_frag:Yp,backgroundCube_vert:qp,backgroundCube_frag:$p,cube_vert:Zp,cube_frag:Jp,depth_vert:Kp,depth_frag:Qp,distanceRGBA_vert:jp,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:_m,meshtoon_frag:xm,points_vert:ym,points_frag:vm,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:Em},ct={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Tn={basic:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ce([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ce([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ce([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ce([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ce([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ce([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ce([ct.common,ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ce([ct.lights,ct.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Tn.physical={uniforms:Ce([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ma={r:0,b:0,g:0},Ri=new fn,Tm=new de;function wm(i,t,e,n,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,u=null,p=0,d=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function _(E){let x=!1,T=g(E);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===or)?(h===void 0&&(h=new Oe(new Sn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ci(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(Ri)),h.material.toneMapped=Yt.getTransfer(T.colorSpace)!==Zt,(u!==T||p!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Oe(new Ei(2,2),new pn({name:"BackgroundMaterial",uniforms:Ci(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(T.colorSpace)!==Zt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,p=T.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,x){E.getRGB(ma,Fl(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(a,c)},render:_,addToRenderList:m,dispose:M}}function Am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(S,I,F,H,G){let C=!1,k=u(H,F,I);r!==k&&(r=k,l(r.object)),C=d(S,H,F,G),C&&g(S,H,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,x(S,I,F,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,F){let H=F.wireframe===!0,G=n[S.id];G===void 0&&(G={},n[S.id]=G);let C=G[I.id];C===void 0&&(C={},G[I.id]=C);let k=C[H];return k===void 0&&(k=p(c()),C[H]=k),k}function p(S){let I=[],F=[],H=[];for(let G=0;G<e;G++)I[G]=0,F[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,I,F,H){let G=r.attributes,C=I.attributes,k=0,W=F.getAttributes();for(let D in W)if(W[D].location>=0){let B=G[D],$=C[D];if($===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function g(S,I,F,H){let G={},C=I.attributes,k=0,W=F.getAttributes();for(let D in W)if(W[D].location>=0){let B=C[D];B===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));let $={};$.attribute=B,B&&B.data&&($.data=B.data),G[D]=$,k++}r.attributes=G,r.attributesNum=k,r.index=H}function _(){let S=r.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function m(S){f(S,0)}function f(S,I){let F=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;F[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),G[S]!==I&&(i.vertexAttribDivisor(S,I),G[S]=I)}function M(){let S=r.newAttributes,I=r.enabledAttributes;for(let F=0,H=I.length;F<H;F++)I[F]!==S[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function E(S,I,F,H,G,C,k){k===!0?i.vertexAttribIPointer(S,I,F,G,C):i.vertexAttribPointer(S,I,F,H,G,C)}function x(S,I,F,H){_();let G=H.attributes,C=F.getAttributes(),k=I.defaultAttributeValues;for(let W in C){let D=C[W];if(D.location>=0){let K=G[W];if(K===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let B=K.normalized,$=K.itemSize,ot=t.get(K);if(ot===void 0)continue;let ft=ot.buffer,wt=ot.type,Ft=ot.bytesPerElement,J=wt===i.INT||wt===i.UNSIGNED_INT||K.gpuType===Fo;if(K.isInterleavedBufferAttribute){let j=K.data,mt=j.stride,Ut=K.offset;if(j.isInstancedInterleavedBuffer){for(let St=0;St<D.locationSize;St++)f(D.location+St,j.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<D.locationSize;St++)m(D.location+St);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let St=0;St<D.locationSize;St++)E(D.location+St,$/D.locationSize,wt,B,mt*Ft,(Ut+$/D.locationSize*St)*Ft,J)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<D.locationSize;j++)f(D.location+j,K.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<D.locationSize;j++)m(D.location+j);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let j=0;j<D.locationSize;j++)E(D.location+j,$/D.locationSize,wt,B,$*Ft,$/D.locationSize*j*Ft,J)}}else if(k!==void 0){let B=k[W];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(D.location,B);break;case 3:i.vertexAttrib3fv(D.location,B);break;case 4:i.vertexAttrib4fv(D.location,B);break;default:i.vertexAttrib1fv(D.location,B)}}}}M()}function T(){R();for(let S in n){let I=n[S];for(let F in I){let H=I[F];for(let G in H)h(H[G].object),delete H[G];delete I[F]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let F in I){let H=I[F];for(let G in H)h(H[G].object),delete H[G];delete I[F]}delete n[S.id]}function U(S){for(let I in n){let F=n[I];if(F[S.id]===void 0)continue;let H=F[S.id];for(let G in H)h(H[G].object),delete H[G];delete F[S.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==nn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let R=U===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==mn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==En&&!R)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,E=M*4,x=f.clippingState||null;c.value=x,x=h(g,p,E,d);for(let T=0;T!==E;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=d+_*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,x=d;E!==_;++E,x+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Im(i){let t=new WeakMap;function e(o,a){return a===ds?o.mapping=wi:a===Do&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ds||a===Do)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new so(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xs=4,zh=[.125,.215,.35,.446,.526,.582],Pi=20,kl=new sr,kh=new Wt,Hl=null,Vl=0,Gl=0,Wl=!1,Ii=(1+Math.sqrt(5))/2,_s=1/Ii,Hh=[new N(-Ii,_s,0),new N(Ii,_s,0),new N(-_s,0,Ii),new N(_s,0,Ii),new N(0,Ii,-_s),new N(0,Ii,_s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Pm=new N,xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Pm}=r;Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Vl,Gl),this._renderer.xr.enabled=Wl,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wi||t.mapping===Ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ps,format:nn,colorSpace:bi,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Lm(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,n,s,r){let c=new Me(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(kh),u.toneMapping=kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new ai({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new Oe(new Sn,_),f=!1,M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(kh),f=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):x===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let T=this._cubeSize;ga(s,x*T,E>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wi||t.mapping===Ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hh[(s-r-1)%Hh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oe(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let f=[],M=0;for(let U=0;U<Pi;++U){let R=U/_,y=Math.exp(-R*R/2);f.push(y),U===0?M+=y:U<m&&(M+=2*y)}for(let U=0;U<f.length;U++)f[U]=f[U]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:E}=this;p.dTheta.value=g,p.mipInt.value=E-n;let x=this._sizeLods[s],T=3*x*(s>E-xs?s-E+xs:0),w=4*(this._cubeSize-x);ga(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(u,kl)}};function Dm(i){let t=[],e=[],n=[],s=i,r=i-xs+1+zh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xs?c=zh[o-i+xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*d),E=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let w=0;w<d;w++){let U=w%3*2/3-1,R=w>2?0:-1,y=[U,R,0,U+2/3,R,0,U+2/3,R+1,0,U,R,0,U+2/3,R+1,0,U,R+1,0];M.set(y,_*g*w),E.set(p,m*g*w);let S=[w,w,w,w,w,w];x.set(S,f*g*w)}let T=new Ae;T.setAttribute("position",new Pe(M,_)),T.setAttribute("uv",new Pe(E,m)),T.setAttribute("faceIndex",new Pe(x,f)),t.push(T),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lm(i,t,e){let n=new Float32Array(Pi),s=new N(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Gh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Wh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function Fm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ds||c===Do,h=c===wi||c===Ai;if(l||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new xa(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xa(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let M=d.array;_=d.version;for(let E=0,x=M.length;E<x;E+=3){let T=M[E+0],w=M[E+1],U=M[E+2];p.push(T,w,w,U,U,T)}}else if(g!==void 0){let M=g.array;_=g.version;for(let E=0,x=M.length/3-1;E<x;E+=3){let T=E+0,w=E+1,U=E+2;p.push(T,w,w,U,U,T)}}else return;let m=new(Ll(p)?Ws:Gs)(p,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Om(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function u(p,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=d[M]*_[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function km(i,t,e){let n=new WeakMap,s=new he;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let y=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let x=a.attributes.position.count*E,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*T*4*u),U=new Hs(w,x,T,u);U.type=En,U.needsUpdate=!0;let R=E*4;for(let S=0;S<u;S++){let I=m[S],F=f[S],H=M[S],G=x*T*4*S;for(let C=0;C<I.count;C++){let k=C*R;d===!0&&(s.fromBufferAttribute(I,C),w[G+k+0]=s.x,w[G+k+1]=s.y,w[G+k+2]=s.z,w[G+k+3]=0),g===!0&&(s.fromBufferAttribute(F,C),w[G+k+4]=s.x,w[G+k+5]=s.y,w[G+k+6]=s.z,w[G+k+7]=0),_===!0&&(s.fromBufferAttribute(H,C),w[G+k+8]=s.x,w[G+k+9]=s.y,w[G+k+10]=s.z,w[G+k+11]=H.itemSize===4?s.w:1)}}p={count:u,texture:U,size:new Rt(x,T)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Hm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var cu=new Be,Xh=new qs(1,1),hu=new Hs,uu=new eo,du=new Ys,Yh=[],qh=[],$h=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),_e(e,n)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),_e(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),_e(e,n)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=Pl,r=Xh):r=cu,e.setTexture2D(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||du,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function ag(i){switch(i){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return Ym;case 35675:return qm;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Km;case 35669:case 35673:return Qm;case 5125:return jm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function lg(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fg(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function _g(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cu,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uu,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||du,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hu,r[o])}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return vg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function Kh(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),o=Xl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kh(e,l===void 0?new Yl(a,i,t):new ql(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new $l(a),Kh(e,u)),e=u}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Ug=0;function Ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jh=new Ot;function Pg(i){Yt._getMatrix(jh,Yt.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ig(i.getShaderSource(t),a)}else return r}function Dg(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,t){let e;switch(t){case _h:e="Linear";break;case xh:e="Reinhard";break;case yh:e="Cineon";break;case Po:e="ACESFilmic";break;case Mh:e="AgX";break;case Sh:e="Neutral";break;case vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new N;function Fg(){Yt.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Bg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fr(i){return i!==""}function eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(zg,Hg)}var kg=new Map;function Hg(i,t){let e=Ht[t];if(e===void 0){let n=kg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(Vg,Gg)}function Gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Xg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wi:case Ai:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ai:t="ENVMAP_MODE_REFRACTION";break}return t}function qg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function $g(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Wg(e),l=Xg(e),h=Yg(e),u=qg(e),p=$g(e),d=Ng(e),g=Bg(r),_=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),f.length>0&&(f+=`
`)):(m=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),f=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==kn?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Zl(o),o=eu(o,e),o=nu(o,e),a=Zl(a),a=eu(a,e),a=nu(a,e),o=iu(o),a=iu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=M+m+o,x=M+f+a,T=Qh(s,s.VERTEX_SHADER,E),w=Qh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(w)||"",C=F.trim(),k=H.trim(),W=G.trim(),D=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{let B=tu(s,T,"vertex"),$=tu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+B+`
`+$)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(k===""||W==="")&&(K=!1);K&&(I.diagnostics={runnable:D,programLog:C,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(T),s.deleteShader(w),R=new ys(s,_),y=Og(s,_)}let R;this.getUniforms=function(){return R===void 0&&U(this),R};let y;this.getAttributes=function(){return y===void 0&&U(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Rg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var Jg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function Kg(i,t,e,n,s,r,o){let a=new Vs,c=new Jl,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,I,F,H){let G=F.fog,C=H.geometry,k=y.isMeshStandardMaterial?F.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),D=W&&W.mapping===or?W.image.height:null,K=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=B!==void 0?B.length:0,ot=0;C.morphAttributes.position!==void 0&&(ot=1),C.morphAttributes.normal!==void 0&&(ot=2),C.morphAttributes.color!==void 0&&(ot=3);let ft,wt,Ft,J;if(K){let $t=Tn[K];ft=$t.vertexShader,wt=$t.fragmentShader}else ft=y.vertexShader,wt=y.fragmentShader,c.update(y),Ft=c.getVertexShaderID(y),J=c.getFragmentShaderID(y);let j=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ut=H.isInstancedMesh===!0,St=H.isBatchedMesh===!0,Xt=!!y.map,be=!!y.matcap,P=!!W,re=!!y.aoMap,Bt=!!y.lightMap,Dt=!!y.bumpMap,yt=!!y.normalMap,oe=!!y.displacementMap,vt=!!y.emissiveMap,kt=!!y.metalnessMap,xe=!!y.roughnessMap,fe=y.anisotropy>0,A=y.clearcoat>0,v=y.dispersion>0,V=y.iridescence>0,Z=y.sheen>0,tt=y.transmission>0,q=fe&&!!y.anisotropyMap,Tt=A&&!!y.clearcoatMap,at=A&&!!y.clearcoatNormalMap,Mt=A&&!!y.clearcoatRoughnessMap,bt=V&&!!y.iridescenceMap,st=V&&!!y.iridescenceThicknessMap,dt=Z&&!!y.sheenColorMap,Pt=Z&&!!y.sheenRoughnessMap,Et=!!y.specularMap,ht=!!y.specularColorMap,zt=!!y.specularIntensityMap,L=tt&&!!y.transmissionMap,rt=tt&&!!y.thicknessMap,lt=!!y.gradientMap,gt=!!y.alphaMap,nt=y.alphaTest>0,Q=!!y.alphaHash,xt=!!y.extensions,Nt=kn;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let te={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:wt,defines:y.defines,customVertexShaderID:Ft,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:St,batchingColor:St&&H._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&H.instanceColor!==null,instancingMorph:Ut&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:be,envMap:P,envMapMode:P&&W.mapping,envMapCubeUVHeight:D,aoMap:re,lightMap:Bt,bumpMap:Dt,normalMap:yt,displacementMap:p&&oe,emissiveMap:vt,normalMapObjectSpace:yt&&y.normalMapType===wh,normalMapTangentSpace:yt&&y.normalMapType===Il,metalnessMap:kt,roughnessMap:xe,anisotropy:fe,anisotropyMap:q,clearcoat:A,clearcoatMap:Tt,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:v,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:dt,sheenRoughnessMap:Pt,specularMap:Et,specularColorMap:ht,specularIntensityMap:zt,transmission:tt,transmissionMap:L,thicknessMap:rt,gradientMap:lt,opaque:y.transparent===!1&&y.blending===Mi&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:nt,alphaHash:Q,combine:y.combine,mapUv:Xt&&_(y.map.channel),aoMapUv:re&&_(y.aoMap.channel),lightMapUv:Bt&&_(y.lightMap.channel),bumpMapUv:Dt&&_(y.bumpMap.channel),normalMapUv:yt&&_(y.normalMap.channel),displacementMapUv:oe&&_(y.displacementMap.channel),emissiveMapUv:vt&&_(y.emissiveMap.channel),metalnessMapUv:kt&&_(y.metalnessMap.channel),roughnessMapUv:xe&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:Tt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(y.sheenRoughnessMap.channel),specularMapUv:Et&&_(y.specularMap.channel),specularColorMapUv:ht&&_(y.specularColorMap.channel),specularIntensityMapUv:zt&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:rt&&_(y.thicknessMap.channel),alphaMapUv:gt&&_(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(yt||fe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!C.attributes.uv&&(Xt||gt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:H.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&Yt.getTransfer(y.map.colorSpace)===Zt,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(y.emissiveMap.colorSpace)===Zt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$e,flipSided:y.side===De,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function f(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(M(S,y),E(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function E(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let S=g[y.type],I;if(S){let F=Tn[S];I=Bh.clone(F.uniforms)}else I=y.uniforms;return I}function T(y,S){let I;for(let F=0,H=h.length;F<H;F++){let G=h[F];if(G.cacheKey===S){I=G,++I.usedTimes;break}}return I===void 0&&(I=new Zg(i,S,y,r),h.push(I)),I}function w(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function U(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:U,programs:h,dispose:R}}function Qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,d,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,p,d,g,_,m){let f=o(u,p,d,g,_,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,p,d,g,_,m){let f=o(u,p,d,g,_,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,p){e.length>1&&e.sort(u||jg),n.length>1&&n.sort(p||ru),s.length>1&&s.sort(p||ru)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Wt};break;case"SpotLight":e={position:new N,direction:new N,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i0=0;function s0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r0(i){let t=new e0,e=n0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new de,o=new de;function a(l){let h=0,u=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,f=0,M=0,E=0,x=0,T=0,w=0,U=0;l.sort(s0);for(let y=0,S=l.length;y<S;y++){let I=l[y],F=I.color,H=I.intensity,G=I.distance,C=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*H,u+=F.g*H,p+=F.b*H;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],H);U++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=C,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=k,d++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(F).multiplyScalar(H),k.distance=G,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[_]=k;let W=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,W.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=C,x++}_++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(F).multiplyScalar(H),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=k,m++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let W=I.shadow,D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,D.shadowCameraNear=W.camera.near,D.shadowCameraFar=W.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(H),k.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==M||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=U,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=M,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=U,n.version=i0++)}function c(l,h){let u=0,p=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let E=l[f];if(E.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function au(i){let t=new r0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new au(i),t.set(s,[a])):r>=o.length?(a=new au(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l0=`uniform sampler2D shadow_pass;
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
}`;function c0(i,t,e){let n=new ls,s=new Rt,r=new Rt,o=new he,a=new fo({depthPacking:Th}),c=new po,l={},h=e.maxTextureSize,u={[Nn]:De,[De]:Nn,[$e]:$e},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:a0,fragmentShader:l0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Oe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(w,U,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=f!==bn&&this.type===bn,G=f===bn&&this.type!==bn;for(let C=0,k=w.length;C<k;C++){let W=w[C],D=W.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let K=D.getFrameExtents();if(s.multiply(K),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,D.mapSize.y=r.y)),D.map===null||H===!0||G===!0){let $=this.type!==bn?{minFilter:tn,magFilter:tn}:{};D.map!==null&&D.map.dispose(),D.map=new Mn(s.x,s.y,$),D.map.texture.name=W.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let B=D.getViewportCount();for(let $=0;$<B;$++){let ot=D.getViewport($);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),F.viewport(o),D.updateMatrices(W,$),n=D.getFrustum(),x(U,R,D.camera,W,this.type)}D.isPointLightShadow!==!0&&this.type===bn&&M(D,R),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,I)};function M(w,U){let R=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(U,null,R,p,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(U,null,R,d,_,null)}function E(w,U,R,y){let S=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let F=S.uuid,H=U.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let C=G[H];C===void 0&&(C=S.clone(),G[H]=C,U.addEventListener("dispose",T)),S=C}if(S.visible=U.visible,S.wireframe=U.wireframe,y===bn?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:u[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=R}return S}function x(w,U,R,y,S){if(w.visible===!1)return;if(w.layers.test(U.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let H=t.update(w),G=w.material;if(Array.isArray(G)){let C=H.groups;for(let k=0,W=C.length;k<W;k++){let D=C[k],K=G[D.materialIndex];if(K&&K.visible){let B=E(w,K,y,S);w.onBeforeShadow(i,w,U,R,H,B,D),i.renderBufferDirect(R,null,H,B,w,D),w.onAfterShadow(i,w,U,R,H,B,D)}}}else if(G.visible){let C=E(w,G,y,S);w.onBeforeShadow(i,w,U,R,H,C,null),i.renderBufferDirect(R,null,H,C,w,null),w.onAfterShadow(i,w,U,R,H,C,null)}}let F=w.children;for(let H=0,G=F.length;H<G;H++)x(F[H],U,R,y,S)}function T(w){w.target.removeEventListener("dispose",T);for(let R in l){let y=l[R],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var h0={[To]:wo,[Ao]:Uo,[Co]:Io,[Si]:Ro,[wo]:To,[Uo]:Ao,[Io]:Co,[Ro]:Si};function u0(i,t){function e(){let L=!1,rt=new he,lt=null,gt=new he(0,0,0,0);return{setMask:function(nt){lt!==nt&&!L&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){L=nt},setClear:function(nt,Q,xt,Nt,te){te===!0&&(nt*=Nt,Q*=Nt,xt*=Nt),rt.set(nt,Q,xt,Nt),gt.equals(rt)===!1&&(i.clearColor(nt,Q,xt,Nt),gt.copy(rt))},reset:function(){L=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,rt=!1,lt=null,gt=null,nt=null;return{setReversed:function(Q){if(rt!==Q){let xt=t.get("EXT_clip_control");Q?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let Nt=nt;nt=null,this.setClear(Nt)}},getReversed:function(){return rt},setTest:function(Q){Q?j(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Q){lt!==Q&&!L&&(i.depthMask(Q),lt=Q)},setFunc:function(Q){if(rt&&(Q=h0[Q]),gt!==Q){switch(Q){case To:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Q}},setLocked:function(Q){L=Q},setClear:function(Q){nt!==Q&&(rt&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){L=!1,lt=null,gt=null,nt=null,rt=!1}}}function s(){let L=!1,rt=null,lt=null,gt=null,nt=null,Q=null,xt=null,Nt=null,te=null;return{setTest:function($t){L||($t?j(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function($t){rt!==$t&&!L&&(i.stencilMask($t),rt=$t)},setFunc:function($t,Cn,yn){(lt!==$t||gt!==Cn||nt!==yn)&&(i.stencilFunc($t,Cn,yn),lt=$t,gt=Cn,nt=yn)},setOp:function($t,Cn,yn){(Q!==$t||xt!==Cn||Nt!==yn)&&(i.stencilOp($t,Cn,yn),Q=$t,xt=Cn,Nt=yn)},setLocked:function($t){L=$t},setClear:function($t){te!==$t&&(i.clearStencil($t),te=$t)},reset:function(){L=!1,rt=null,lt=null,gt=null,nt=null,Q=null,xt=null,Nt=null,te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,M=null,E=null,x=null,T=null,w=null,U=new Wt(0,0,0),R=0,y=!1,S=null,I=null,F=null,H=null,G=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=W>=1):D.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=W>=2);let K=null,B={},$=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),ft=new he().fromArray($),wt=new he().fromArray(ot);function Ft(L,rt,lt,gt){let nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(L,Q),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<lt;xt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}let J={};J[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Si),Dt(!1),yt(gl),j(i.CULL_FACE),re(zn);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function mt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ut(L,rt){return u[L]!==rt?(i.bindFramebuffer(L,rt),u[L]=rt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function St(L,rt){let lt=d,gt=!1;if(L){lt=p.get(rt),lt===void 0&&(lt=[],p.set(rt,lt));let nt=L.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,xt=nt.length;Q<xt;Q++)lt[Q]=i.COLOR_ATTACHMENT0+Q;lt.length=nt.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function Xt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let be={[si]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};be[th]=i.MIN,be[eh]=i.MAX;let P={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[qr]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[oh]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function re(L,rt,lt,gt,nt,Q,xt,Nt,te,$t){if(L===zn){_===!0&&(mt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),L!==Kc){if(L!==m||$t!==y){if((f!==si||x!==si)&&(i.blendEquation(i.FUNC_ADD),f=si,x=si),$t)switch(L){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,E=null,T=null,w=null,U.set(0,0,0),R=0,m=L,y=$t}return}nt=nt||rt,Q=Q||lt,xt=xt||gt,(rt!==f||nt!==x)&&(i.blendEquationSeparate(be[rt],be[nt]),f=rt,x=nt),(lt!==M||gt!==E||Q!==T||xt!==w)&&(i.blendFuncSeparate(P[lt],P[gt],P[Q],P[xt]),M=lt,E=gt,T=Q,w=xt),(Nt.equals(U)===!1||te!==R)&&(i.blendColor(Nt.r,Nt.g,Nt.b,te),U.copy(Nt),R=te),m=L,y=!1}function Bt(L,rt){L.side===$e?mt(i.CULL_FACE):j(i.CULL_FACE);let lt=L.side===De;rt&&(lt=!lt),Dt(lt),L.blending===Mi&&L.transparent===!1?re(zn):re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;a.setTest(gt),gt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),vt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function yt(L){L!==$c?(j(i.CULL_FACE),L!==I&&(L===gl?i.cullFace(i.BACK):L===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),I=L}function oe(L){L!==F&&(k&&i.lineWidth(L),F=L)}function vt(L,rt,lt){L?(j(i.POLYGON_OFFSET_FILL),(H!==rt||G!==lt)&&(i.polygonOffset(rt,lt),H=rt,G=lt)):mt(i.POLYGON_OFFSET_FILL)}function kt(L){L?j(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+C-1),K!==L&&(i.activeTexture(L),K=L)}function fe(L,rt,lt){lt===void 0&&(K===null?lt=i.TEXTURE0+C-1:lt=K);let gt=B[lt];gt===void 0&&(gt={type:void 0,texture:void 0},B[lt]=gt),(gt.type!==L||gt.texture!==rt)&&(K!==lt&&(i.activeTexture(lt),K=lt),i.bindTexture(L,rt||J[L]),gt.type=L,gt.texture=rt)}function A(){let L=B[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(L){ft.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ft.copy(L))}function Pt(L){wt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),wt.copy(L))}function Et(L,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let gt=lt.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(rt,L.name),lt.set(L,gt))}function ht(L,rt){let gt=l.get(rt).get(L);c.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,L.__bindingPointIndex),c.set(rt,gt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,B={},u={},p=new WeakMap,d=[],g=null,_=!1,m=null,f=null,M=null,E=null,x=null,T=null,w=null,U=new Wt(0,0,0),R=0,y=!1,S=null,I=null,F=null,H=null,G=null,ft.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:mt,bindFramebuffer:Ut,drawBuffers:St,useProgram:Xt,setBlending:re,setMaterial:Bt,setFlipSided:Dt,setCullFace:yt,setLineWidth:oe,setPolygonOffset:vt,setScissorTest:kt,activeTexture:xe,bindTexture:fe,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:bt,texImage3D:st,updateUBOMapping:Et,uniformBlockBinding:ht,texStorage2D:at,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:dt,viewport:Pt,reset:zt}}function d0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return d?new OffscreenCanvas(A,v):ks("canvas")}function _(A,v,V){let Z=1,tt=fe(A);if((tt.width>V||tt.height>V)&&(Z=V/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(Z*tt.width),Tt=Math.floor(Z*tt.height);u===void 0&&(u=g(q,Tt));let at=v?g(q,Tt):u;return at.width=q,at.height=Tt,at.getContext("2d").drawImage(A,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+Tt+")."),at}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,v,V,Z,tt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=v;if(v===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),v===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){let Tt=tt?Os:Yt.getTransfer(Z);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=Tt===Zt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(A,v){let V;return A?v===null||v===ui||v===ms?V=i.DEPTH24_STENCIL8:v===En?V=i.DEPTH32F_STENCIL8:v===fs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===ms?V=i.DEPTH_COMPONENT24:v===En?V=i.DEPTH_COMPONENT32F:v===fs&&(V=i.DEPTH_COMPONENT16),V}function T(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==tn&&A.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){let v=A.target;v.removeEventListener("dispose",w),R(v),v.isVideoTexture&&h.delete(v)}function U(A){let v=A.target;v.removeEventListener("dispose",U),S(v)}function R(A){let v=n.get(A);if(v.__webglInit===void 0)return;let V=A.source,Z=p.get(V);if(Z){let tt=Z[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(A),Object.keys(Z).length===0&&p.delete(V)}n.remove(A)}function y(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let V=A.source,Z=p.get(V);delete Z[v.__cacheKey],o.memory.textures--}function S(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let tt=0;tt<v.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=A.textures;for(let Z=0,tt=V.length;Z<tt;Z++){let q=n.get(V[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(A)}let I=0;function F(){I=0}function H(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function G(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function C(A,v){let V=n.get(A);if(A.isVideoTexture&&kt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function k(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){J(V,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function W(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){J(V,A,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function D(A,v){let V=n.get(A);if(A.version>0&&V.__version!==A.version){j(V,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let K={[Zr]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},B={[tn]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},$={[Ah]:i.NEVER,[Dh]:i.ALWAYS,[Ch]:i.LESS,[Pl]:i.LEQUAL,[Rh]:i.EQUAL,[Ph]:i.GEQUAL,[Uh]:i.GREATER,[Ih]:i.NOTEQUAL};function ot(A,v){if(v.type===En&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===Lo||v.magFilter===ar||v.magFilter===hi||v.minFilter===dn||v.minFilter===Lo||v.minFilter===ar||v.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,B[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,B[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,$[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==ar&&v.minFilter!==hi||v.type===En&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",w));let Z=v.source,tt=p.get(Z);tt===void 0&&(tt={},p.set(Z,tt));let q=G(v);if(q!==A.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[q].usedTimes++;let Tt=tt[A.__cacheKey];Tt!==void 0&&(tt[A.__cacheKey].usedTimes--,Tt.usedTimes===0&&y(v)),A.__cacheKey=q,A.__webglTexture=tt[q].texture}return V}function wt(A,v,V){return Math.floor(Math.floor(A/V)/v)}function Ft(A,v,V,Z){let q=A.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,Z,v.data);else{q.sort((st,dt)=>st.start-dt.start);let Tt=0;for(let st=1;st<q.length;st++){let dt=q[Tt],Pt=q[st],Et=dt.start+dt.count,ht=wt(Pt.start,v.width,4),zt=wt(dt.start,v.width,4);Pt.start<=Et+1&&ht===zt&&wt(Pt.start+Pt.count-1,v.width,4)===ht?dt.count=Math.max(dt.count,Pt.start+Pt.count-dt.start):(++Tt,q[Tt]=Pt)}q.length=Tt+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let st=0,dt=q.length;st<dt;st++){let Pt=q[st],Et=Math.floor(Pt.start/4),ht=Math.ceil(Pt.count/4),zt=Et%v.width,L=Math.floor(Et/v.width),rt=ht,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,zt,L,rt,lt,V,Z,v.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function J(A,v,V){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=ft(A,v),q=v.source;e.bindTexture(Z,A.__webglTexture,i.TEXTURE0+V);let Tt=n.get(q);if(q.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let at=Yt.getPrimaries(Yt.workingColorSpace),Mt=v.colorSpace===Hn?null:Yt.getPrimaries(v.colorSpace),bt=v.colorSpace===Hn||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let st=_(v.image,!1,s.maxTextureSize);st=xe(v,st);let dt=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),Et=E(v.internalFormat,dt,Pt,v.colorSpace,v.isVideoTexture);ot(Z,v);let ht,zt=v.mipmaps,L=v.isVideoTexture!==!0,rt=Tt.__version===void 0||tt===!0,lt=q.dataReady,gt=T(v,st);if(v.isDepthTexture)Et=x(v.format===gs,v.type),rt&&(L?e.texStorage2D(i.TEXTURE_2D,1,Et,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,dt,Pt,null));else if(v.isDataTexture)if(zt.length>0){L&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,Et,zt[0].width,zt[0].height);for(let nt=0,Q=zt.length;nt<Q;nt++)ht=zt[nt],L?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,Pt,ht.data):e.texImage2D(i.TEXTURE_2D,nt,Et,ht.width,ht.height,0,dt,Pt,ht.data);v.generateMipmaps=!1}else L?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,Et,st.width,st.height),lt&&Ft(v,st,dt,Pt)):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,dt,Pt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Et,zt[0].width,zt[0].height,st.depth);for(let nt=0,Q=zt.length;nt<Q;nt++)if(ht=zt[nt],v.format!==nn)if(dt!==null)if(L){if(lt)if(v.layerUpdates.size>0){let xt=zl(ht.width,ht.height,v.format,v.type);for(let Nt of v.layerUpdates){let te=ht.data.subarray(Nt*xt/ht.data.BYTES_PER_ELEMENT,(Nt+1)*xt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Nt,ht.width,ht.height,1,dt,te)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ht.width,ht.height,st.depth,dt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Et,ht.width,ht.height,st.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ht.width,ht.height,st.depth,dt,Pt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Et,ht.width,ht.height,st.depth,0,dt,Pt,ht.data)}else{L&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,Et,zt[0].width,zt[0].height);for(let nt=0,Q=zt.length;nt<Q;nt++)ht=zt[nt],v.format!==nn?dt!==null?L?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Et,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,Pt,ht.data):e.texImage2D(i.TEXTURE_2D,nt,Et,ht.width,ht.height,0,dt,Pt,ht.data)}else if(v.isDataArrayTexture)if(L){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Et,st.width,st.height,st.depth),lt)if(v.layerUpdates.size>0){let nt=zl(st.width,st.height,v.format,v.type);for(let Q of v.layerUpdates){let xt=st.data.subarray(Q*nt/st.data.BYTES_PER_ELEMENT,(Q+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,dt,Pt,xt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Pt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,st.width,st.height,st.depth,0,dt,Pt,st.data);else if(v.isData3DTexture)L?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,Et,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Pt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Et,st.width,st.height,st.depth,0,dt,Pt,st.data);else if(v.isFramebufferTexture){if(rt)if(L)e.texStorage2D(i.TEXTURE_2D,gt,Et,st.width,st.height);else{let nt=st.width,Q=st.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Et,nt,Q,0,dt,Pt,null),nt>>=1,Q>>=1}}else if(zt.length>0){if(L&&rt){let nt=fe(zt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Et,nt.width,nt.height)}for(let nt=0,Q=zt.length;nt<Q;nt++)ht=zt[nt],L?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,Pt,ht):e.texImage2D(i.TEXTURE_2D,nt,Et,dt,Pt,ht);v.generateMipmaps=!1}else if(L){if(rt){let nt=fe(st);e.texStorage2D(i.TEXTURE_2D,gt,Et,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Pt,st)}else e.texImage2D(i.TEXTURE_2D,0,Et,dt,Pt,st);m(v)&&f(Z),Tt.__version=q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function j(A,v,V){if(v.image.length!==6)return;let Z=ft(A,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let q=n.get(tt);if(tt.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);let Tt=Yt.getPrimaries(Yt.workingColorSpace),at=v.colorSpace===Hn?null:Yt.getPrimaries(v.colorSpace),Mt=v.colorSpace===Hn||Tt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!bt&&!st?dt[Q]=_(v.image[Q],!0,s.maxCubemapSize):dt[Q]=st?v.image[Q].image:v.image[Q],dt[Q]=xe(v,dt[Q]);let Pt=dt[0],Et=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),zt=E(v.internalFormat,Et,ht,v.colorSpace),L=v.isVideoTexture!==!0,rt=q.__version===void 0||Z===!0,lt=tt.dataReady,gt=T(v,Pt);ot(i.TEXTURE_CUBE_MAP,v);let nt;if(bt){L&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,zt,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){nt=dt[Q].mipmaps;for(let xt=0;xt<nt.length;xt++){let Nt=nt[xt];v.format!==nn?Et!==null?L?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,Nt.width,Nt.height,Et,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,zt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,Nt.width,Nt.height,Et,ht,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,zt,Nt.width,Nt.height,0,Et,ht,Nt.data)}}}else{if(nt=v.mipmaps,L&&rt){nt.length>0&&gt++;let Q=fe(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){L?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,Et,ht,dt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,zt,dt[Q].width,dt[Q].height,0,Et,ht,dt[Q].data);for(let xt=0;xt<nt.length;xt++){let te=nt[xt].image[Q].image;L?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,te.width,te.height,Et,ht,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,zt,te.width,te.height,0,Et,ht,te.data)}}else{L?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et,ht,dt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,zt,Et,ht,dt[Q]);for(let xt=0;xt<nt.length;xt++){let Nt=nt[xt];L?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Et,ht,Nt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,zt,Et,ht,Nt.image[Q])}}}m(v)&&f(i.TEXTURE_CUBE_MAP),q.__version=tt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function mt(A,v,V,Z,tt,q){let Tt=r.convert(V.format,V.colorSpace),at=r.convert(V.type),Mt=E(V.internalFormat,Tt,at,V.colorSpace),bt=n.get(v),st=n.get(V);if(st.__renderTarget=v,!bt.__hasExternalTextures){let dt=Math.max(1,v.width>>q),Pt=Math.max(1,v.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,Mt,dt,Pt,v.depth,0,Tt,at,null):e.texImage2D(tt,q,Mt,dt,Pt,0,Tt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,st.__webglTexture,0,oe(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(A,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let Z=v.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,q=x(v.stencilBuffer,tt),Tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=oe(v);vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,A)}else{let Z=v.textures;for(let tt=0;tt<Z.length;tt++){let q=Z[tt],Tt=r.convert(q.format,q.colorSpace),at=r.convert(q.type),Mt=E(q.internalFormat,Tt,at,q.colorSpace),bt=oe(v);V&&vt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,v.width,v.height):vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),C(v.depthTexture,0);let tt=Z.__webglTexture,q=oe(v);if(v.depthTexture.format===ns)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(v.depthTexture.format===gs)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Xt(A){let v=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=Z}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=A.texture.mipmaps;Z&&Z.length>0?St(v.__webglFramebuffer[0],A):St(v.__webglFramebuffer,A)}else if(V){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ut(v.__webglDepthbuffer[Z],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ut(v.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(A,v,V){let Z=n.get(A);v!==void 0&&mt(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Xt(A)}function P(A){let v=A.texture,V=n.get(A),Z=n.get(v);A.addEventListener("dispose",U);let tt=A.textures,q=A.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let Mt=0;Mt<v.mipmaps.length;Mt++)V.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else V.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)V.__webglFramebuffer[at]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let at=0,Mt=tt.length;at<Mt;at++){let bt=n.get(tt[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&vt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){let Mt=tt[at];V.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[at]);let bt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),dt=E(Mt.internalFormat,bt,st,Mt.colorSpace,A.isXRRenderTarget===!0),Pt=oe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,V.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)mt(V.__webglFramebuffer[at][Mt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else mt(V.__webglFramebuffer[at],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(v)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let at=0,Mt=tt.length;at<Mt;at++){let bt=tt[at],st=n.get(bt),dt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),ot(dt,bt),mt(V.__webglFramebuffer,A,bt,i.COLOR_ATTACHMENT0+at,dt,0),m(bt)&&f(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),ot(at,v),v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)mt(V.__webglFramebuffer[Mt],A,v,i.COLOR_ATTACHMENT0,at,Mt);else mt(V.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,at,0);m(v)&&f(at),e.unbindTexture()}A.depthBuffer&&Xt(A)}function re(A){let v=A.textures;for(let V=0,Z=v.length;V<Z;V++){let tt=v[V];if(m(tt)){let q=M(A),Tt=n.get(tt).__webglTexture;e.bindTexture(q,Tt),f(q),e.unbindTexture()}}}let Bt=[],Dt=[];function yt(A){if(A.samples>0){if(vt(A)===!1){let v=A.textures,V=A.width,Z=A.height,tt=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(A),at=v.length>1;if(at)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=A.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let st=n.get(v[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,tt,i.NEAREST),c===!0&&(Bt.length=0,Dt.length=0,Bt.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Bt.push(q),Dt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let st=n.get(v[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function oe(A){return Math.min(s.maxSamples,A.samples)}function vt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function kt(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function xe(A,v){let V=A.colorSpace,Z=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==bi&&V!==Hn&&(Yt.getTransfer(V)===Zt?(Z!==nn||tt!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=C,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=D,this.rebindTextures=be,this.setupRenderTarget=P,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function f0(i,t){function e(n,s=Hn){let r,o=Yt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===El)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===Cl)return i.RGB;if(n===nn)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(o===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===Yo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===Yo)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Zo||n===Jo||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ql,f={},M=e.getContextAttributes(),E=null,x=null,T=[],w=[],U=new Rt,R=null,y=new Me;y.viewport=new he;let S=new Me;S.viewport=new he;let I=[y,S],F=new Eo,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=T[J];return j===void 0&&(j=new os,T[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=T[J];return j===void 0&&(j=new os,T[J]=j),j.getGripSpace()},this.getHand=function(J){let j=T[J];return j===void 0&&(j=new os,T[J]=j),j.getHandSpace()};function C(J){let j=w.indexOf(J.inputSource);if(j===-1)return;let mt=T[j];mt!==void 0&&(mt.update(J.inputSource,J.frame,l||o),mt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let J=0;J<T.length;J++){let j=w[J];j!==null&&(w[J]=null,T[J].disconnect(j))}H=null,G=null,m.reset();for(let J in f)delete f[J];t.setRenderTarget(E),d=null,p=null,u=null,s=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ut=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?gs:ns,Ut=M.stencil?ms:ui);let Xt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Mn(p.textureWidth,p.textureHeight,{format:nn,type:mn,depthTexture:new qs(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Mn(d.framebufferWidth,d.framebufferHeight,{format:nn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(J){for(let j=0;j<J.removed.length;j++){let mt=J.removed[j],Ut=w.indexOf(mt);Ut>=0&&(w[Ut]=null,T[Ut].disconnect(mt))}for(let j=0;j<J.added.length;j++){let mt=J.added[j],Ut=w.indexOf(mt);if(Ut===-1){for(let Xt=0;Xt<T.length;Xt++)if(Xt>=w.length){w.push(mt),Ut=Xt;break}else if(w[Xt]===null){w[Xt]=mt,Ut=Xt;break}if(Ut===-1)break}let St=T[Ut];St&&St.connect(mt)}}let D=new N,K=new N;function B(J,j,mt){D.setFromMatrixPosition(j.matrixWorld),K.setFromMatrixPosition(mt.matrixWorld);let Ut=D.distanceTo(K),St=j.projectionMatrix.elements,Xt=mt.projectionMatrix.elements,be=St[14]/(St[10]-1),P=St[14]/(St[10]+1),re=(St[9]+1)/St[5],Bt=(St[9]-1)/St[5],Dt=(St[8]-1)/St[0],yt=(Xt[8]+1)/Xt[0],oe=be*Dt,vt=be*yt,kt=Ut/(-Dt+yt),xe=kt*-Dt;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(xe),J.translateZ(kt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),St[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let fe=be+kt,A=P+kt,v=oe-xe,V=vt+(Ut-xe),Z=re*P/A*fe,tt=Bt*P/A*fe;J.projectionMatrix.makePerspective(v,V,Z,tt,fe,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function $(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let j=J.near,mt=J.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),F.near=S.near=y.near=j,F.far=S.far=y.far=mt,(H!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,G=F.far),F.layers.mask=J.layers.mask|6,y.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let Ut=J.parent,St=F.cameras;$(F,Ut);for(let Xt=0;Xt<St.length;Xt++)$(St[Xt],Ut);St.length===2?B(F,y,S):F.projectionMatrix.copy(y.projectionMatrix),ot(J,F,Ut)};function ot(J,j,mt){mt===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return f[J]};let ft=null;function wt(J,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Ut=!1;mt.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let P=0;P<mt.length;P++){let re=mt[P],Bt=null;if(d!==null)Bt=d.getViewport(re);else{let yt=u.getViewSubImage(p,re);Bt=yt.viewport,P===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let Dt=I[P];Dt===void 0&&(Dt=new Me,Dt.layers.enable(P),Dt.viewport=new he,I[P]=Dt),Dt.matrix.fromArray(re.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(re.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),P===0&&(F.matrix.copy(Dt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(Dt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let P=u.getDepthInformation(mt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<mt.length;P++){let re=mt[P].camera;if(re){let Bt=f[re];Bt||(Bt=new $s,f[re]=Bt);let Dt=u.getCameraImage(re);Bt.sourceTexture=Dt}}}}for(let mt=0;mt<T.length;mt++){let Ut=w[mt],St=T[mt];Ut!==null&&St!==void 0&&St.update(Ut,j,l||o)}ft&&ft(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ft=new lu;Ft.setAnimationLoop(wt),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},Ui=new fn,g0=new de;function _0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Fl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,E,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),E=M.envMap,x=M.envMapRotation;E&&(m.envMap.value=E,Ui.copy(x),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(Ui)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let x=E.program;n.uniformBlockBinding(M,x)}function l(M,E){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(M,T);let w=t.render.frame;r[M.id]!==w&&(p(M),r[M.id]=w)}function h(M){let E=u();M.__bindingPointIndex=E;let x=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let E=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,U=x.length;w<U;w++){let R=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,S=R.length;y<S;y++){let I=R[y];if(d(I,w,y,T)===!0){let F=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],G=0;for(let C=0;C<H.length;C++){let k=H[C],W=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+G,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,x,T){let w=M.value,U=E+"_"+x;if(T[U]===void 0)return typeof w=="number"||typeof w=="boolean"?T[U]=w:T[U]=w.clone(),!0;{let R=T[U];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[U]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(M){let E=M.uniforms,x=0,T=16;for(let U=0,R=E.length;U<R;U++){let y=Array.isArray(E[U])?E[U]:[E[U]];for(let S=0,I=y.length;S<I;S++){let F=y[S],H=Array.isArray(F.value)?F.value:[F.value];for(let G=0,C=H.length;G<C;G++){let k=H[G],W=_(k),D=x%T,K=D%W.boundary,B=D+K;x+=K,B!==0&&T-B<W.storage&&(x+=T-B),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}let w=x%T;return w>0&&(x+=T-w),M.__size=x,M.__cache={},this}function _(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){let E=M.target;E.removeEventListener("dispose",m);let x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var pr=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Ie;let w=0,U=0,R=null,y=-1,S=null,I=new he,F=new he,H=null,G=new Wt(0),C=0,k=e.width,W=e.height,D=1,K=null,B=null,$=new he(0,0,k,W),ot=new he(0,0,k,W),ft=!1,wt=new ls,Ft=!1,J=!1,j=new de,mt=new N,Ut=new he,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function be(){return R===null?D:1}let P=n;function re(b,O){return e.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let O="webgl2";if(P=re(O,b),P===null)throw re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Bt,Dt,yt,oe,vt,kt,xe,fe,A,v,V,Z,tt,q,Tt,at,Mt,bt,st,dt,Pt,Et,ht,zt;function L(){Bt=new Nm(P),Bt.init(),Et=new f0(P,Bt),Dt=new Rm(P,Bt,t,Et),yt=new u0(P,Bt),Dt.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),oe=new zm(P),vt=new Qg,kt=new d0(P,Bt,yt,vt,Dt,Et,oe),xe=new Im(x),fe=new Fm(x),A=new Wd(P),ht=new Am(P,A),v=new Bm(P,A,oe,ht),V=new Hm(P,v,A,oe),st=new km(P,Dt,kt),at=new Um(vt),Z=new Kg(x,xe,fe,Bt,Dt,ht,at),tt=new _0(x,vt),q=new t0,Tt=new o0(Bt),bt=new wm(x,xe,fe,yt,V,d,c),Mt=new c0(x,V,Dt),zt=new x0(P,oe,Dt,yt),dt=new Cm(P,Bt,oe),Pt=new Om(P,Bt,oe),oe.programs=Z.programs,x.capabilities=Dt,x.extensions=Bt,x.properties=vt,x.renderLists=q,x.shadowMap=Mt,x.state=yt,x.info=oe}L();let rt=new jl(x,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(k,W,!1))},this.getSize=function(b){return b.set(k,W)},this.setSize=function(b,O,X=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,W=O,e.width=Math.floor(b*D),e.height=Math.floor(O*D),X===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(k*D,W*D).floor()},this.setDrawingBufferSize=function(b,O,X){k=b,W=O,D=X,e.width=Math.floor(b*X),e.height=Math.floor(O*X),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy($)},this.setViewport=function(b,O,X,Y){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,O,X,Y),yt.viewport(I.copy($).multiplyScalar(D).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,O,X,Y){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,O,X,Y),yt.scissor(F.copy(ot).multiplyScalar(D).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){yt.setScissorTest(ft=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){B=b},this.getClearColor=function(b){return b.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,X=!0){let Y=0;if(b){let z=!1;if(R!==null){let it=R.texture.format;z=it===ko||it===zo||it===Oo}if(z){let it=R.texture.type,ut=it===mn||it===ui||it===fs||it===ms||it===No||it===Bo,_t=bt.getClearColor(),pt=bt.getClearAlpha(),It=_t.r,Lt=_t.g,At=_t.b;ut?(g[0]=It,g[1]=Lt,g[2]=At,g[3]=pt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=It,_[1]=Lt,_[2]=At,_[3]=pt,P.clearBufferiv(P.COLOR,0,_))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),X&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),bt.dispose(),q.dispose(),Tt.dispose(),vt.dispose(),xe.dispose(),fe.dispose(),V.dispose(),ht.dispose(),zt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",yn),rt.removeEventListener("sessionend",Sc),pi.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=oe.autoReset,O=Mt.enabled,X=Mt.autoUpdate,Y=Mt.needsUpdate,z=Mt.type;L(),oe.autoReset=b,Mt.enabled=O,Mt.autoUpdate=X,Mt.needsUpdate=Y,Mt.type=z}function nt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let O=b.target;O.removeEventListener("dispose",Q),xt(O)}function xt(b){Nt(b),vt.remove(b)}function Nt(b){let O=vt.get(b).programs;O!==void 0&&(O.forEach(function(X){Z.releaseProgram(X)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,Y,z,it){O===null&&(O=St);let ut=z.isMesh&&z.matrixWorld.determinant()<0,_t=Xu(b,O,X,Y,z);yt.setMaterial(Y,ut);let pt=X.index,It=1;if(Y.wireframe===!0){if(pt=v.getWireframeAttribute(X),pt===void 0)return;It=2}let Lt=X.drawRange,At=X.attributes.position,Gt=Lt.start*It,Kt=(Lt.start+Lt.count)*It;it!==null&&(Gt=Math.max(Gt,it.start*It),Kt=Math.min(Kt,(it.start+it.count)*It)),pt!==null?(Gt=Math.max(Gt,0),Kt=Math.min(Kt,pt.count)):At!=null&&(Gt=Math.max(Gt,0),Kt=Math.min(Kt,At.count));let ue=Kt-Gt;if(ue<0||ue===1/0)return;ht.setup(z,Y,_t,X,pt);let ne,Qt=dt;if(pt!==null&&(ne=A.get(pt),Qt=Pt,Qt.setIndex(ne)),z.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*be()),Qt.setMode(P.LINES)):Qt.setMode(P.TRIANGLES);else if(z.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),yt.setLineWidth(Ct*be()),z.isLineSegments?Qt.setMode(P.LINES):z.isLineLoop?Qt.setMode(P.LINE_LOOP):Qt.setMode(P.LINE_STRIP)}else z.isPoints?Qt.setMode(P.POINTS):z.isSprite&&Qt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,le=z._multiDrawCounts,qt=z._multiDrawCount,Ge=pt?A.get(pt).bytesPerElement:1,Vi=vt.get(Y).currentProgram.getUniforms();for(let We=0;We<qt;We++)Vi.setValue(P,"_gl_DrawID",We),Qt.render(Ct[We]/Ge,le[We])}else if(z.isInstancedMesh)Qt.renderInstances(Gt,ue,z.count);else if(X.isInstancedBufferGeometry){let Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,le=Math.min(X.instanceCount,Ct);Qt.renderInstances(Gt,ue,le)}else Qt.render(Gt,ue)};function te(b,O,X){b.transparent===!0&&b.side===$e&&b.forceSinglePass===!1?(b.side=De,b.needsUpdate=!0,wr(b,O,X),b.side=Nn,b.needsUpdate=!0,wr(b,O,X),b.side=$e):wr(b,O,X)}this.compile=function(b,O,X=null){X===null&&(X=b),f=Tt.get(X),f.init(O),E.push(f),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),b!==X&&b.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let Y=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){let _t=it[ut];te(_t,X,z),Y.add(_t)}else te(it,X,z),Y.add(it)}),f=E.pop(),Y},this.compileAsync=function(b,O,X=null){let Y=this.compile(b,O,X);return new Promise(z=>{function it(){if(Y.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&Y.delete(ut)}),Y.size===0){z(b);return}setTimeout(it,10)}Bt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let $t=null;function Cn(b){$t&&$t(b)}function yn(){pi.stop()}function Sc(){pi.start()}let pi=new lu;pi.setAnimationLoop(Cn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){$t=b,rt.setAnimationLoop(b),b===null?pi.stop():pi.start()},rt.addEventListener("sessionstart",yn),rt.addEventListener("sessionend",Sc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,R),f=Tt.get(b,E.length),f.init(O),E.push(f),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),wt.setFromProjectionMatrix(j,un,O.reversedDepth),J=this.localClippingEnabled,Ft=at.init(this.clippingPlanes,J),m=q.get(b,M.length),m.init(),M.push(m),rt.enabled===!0&&rt.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Da(it,O,-1/0,x.sortObjects)}Da(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,B),Xt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Xt&&bt.addToRenderList(m,b),this.info.render.frame++,Ft===!0&&at.beginShadows();let X=f.state.shadowsArray;Mt.render(X,b,O),Ft===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){let it=O.cameras;if(z.length>0)for(let ut=0,_t=it.length;ut<_t;ut++){let pt=it[ut];Ec(Y,z,b,pt)}Xt&&bt.render(b);for(let ut=0,_t=it.length;ut<_t;ut++){let pt=it[ut];bc(m,b,pt,pt.viewport)}}else z.length>0&&Ec(Y,z,b,O),Xt&&bt.render(b),bc(m,b,O);R!==null&&U===0&&(kt.updateMultisampleRenderTarget(R),kt.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,O),ht.resetDefaultState(),y=-1,S=null,E.pop(),E.length>0?(f=E[E.length-1],Ft===!0&&at.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Da(b,O,X,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||wt.intersectsSprite(b)){Y&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let ut=V.update(b),_t=b.material;_t.visible&&m.push(b,ut,_t,X,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||wt.intersectsObject(b))){let ut=V.update(b),_t=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ut.copy(ut.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(_t)){let pt=ut.groups;for(let It=0,Lt=pt.length;It<Lt;It++){let At=pt[It],Gt=_t[At.materialIndex];Gt&&Gt.visible&&m.push(b,ut,Gt,X,Ut.z,At)}}else _t.visible&&m.push(b,ut,_t,X,Ut.z,null)}}let it=b.children;for(let ut=0,_t=it.length;ut<_t;ut++)Da(it[ut],O,X,Y)}function bc(b,O,X,Y){let z=b.opaque,it=b.transmissive,ut=b.transparent;f.setupLightsView(X),Ft===!0&&at.setGlobalState(x.clippingPlanes,X),Y&&yt.viewport(I.copy(Y)),z.length>0&&Tr(z,O,X),it.length>0&&Tr(it,O,X),ut.length>0&&Tr(ut,O,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ec(b,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Mn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ps:mn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let it=f.state.transmissionRenderTarget[Y.id],ut=Y.viewport||I;it.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);let _t=x.getRenderTarget(),pt=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(it),x.getClearColor(G),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&bt.render(X);let Lt=x.toneMapping;x.toneMapping=kn;let At=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Ft===!0&&at.setGlobalState(x.clippingPlanes,Y),Tr(b,X,Y),kt.updateMultisampleRenderTarget(it),kt.updateRenderTargetMipmap(it),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Kt=0,ue=O.length;Kt<ue;Kt++){let ne=O[Kt],Qt=ne.object,Ct=ne.geometry,le=ne.material,qt=ne.group;if(le.side===$e&&Qt.layers.test(Y.layers)){let Ge=le.side;le.side=De,le.needsUpdate=!0,Tc(Qt,X,Y,Ct,le,qt),le.side=Ge,le.needsUpdate=!0,Gt=!0}}Gt===!0&&(kt.updateMultisampleRenderTarget(it),kt.updateRenderTargetMipmap(it))}x.setRenderTarget(_t,pt,It),x.setClearColor(G,C),At!==void 0&&(Y.viewport=At),x.toneMapping=Lt}function Tr(b,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let z=0,it=b.length;z<it;z++){let ut=b[z],_t=ut.object,pt=ut.geometry,It=ut.group,Lt=ut.material;Lt.allowOverride===!0&&Y!==null&&(Lt=Y),_t.layers.test(X.layers)&&Tc(_t,O,X,pt,Lt,It)}}function Tc(b,O,X,Y,z,it){b.onBeforeRender(x,O,X,Y,z,it),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,O,X,Y,b,it),z.transparent===!0&&z.side===$e&&z.forceSinglePass===!1?(z.side=De,z.needsUpdate=!0,x.renderBufferDirect(X,O,Y,z,b,it),z.side=Nn,z.needsUpdate=!0,x.renderBufferDirect(X,O,Y,z,b,it),z.side=$e):x.renderBufferDirect(X,O,Y,z,b,it),b.onAfterRender(x,O,X,Y,z,it)}function wr(b,O,X){O.isScene!==!0&&(O=St);let Y=vt.get(b),z=f.state.lights,it=f.state.shadowsArray,ut=z.state.version,_t=Z.getParameters(b,z.state,it,O,X),pt=Z.getProgramCacheKey(_t),It=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?fe:xe).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,It===void 0&&(b.addEventListener("dispose",Q),It=new Map,Y.programs=It);let Lt=It.get(pt);if(Lt!==void 0){if(Y.currentProgram===Lt&&Y.lightsStateVersion===ut)return Ac(b,_t),Lt}else _t.uniforms=Z.getUniforms(b),b.onBeforeCompile(_t,x),Lt=Z.acquireProgram(_t,pt),It.set(pt,Lt),Y.uniforms=_t.uniforms;let At=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=at.uniform),Ac(b,_t),Y.needsLights=qu(b),Y.lightsStateVersion=ut,Y.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.lightProbe.value=z.state.probe,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.directionalShadowMap.value=z.state.directionalShadowMap,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotShadowMap.value=z.state.spotShadowMap,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMap.value=z.state.pointShadowMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Lt,Y.uniformsList=null,Lt}function wc(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=ys.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Ac(b,O){let X=vt.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Xu(b,O,X,Y,z){O.isScene!==!0&&(O=St),kt.resetTextureUnits();let it=O.fog,ut=Y.isMeshStandardMaterial?O.environment:null,_t=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bi,pt=(Y.isMeshStandardMaterial?fe:xe).get(Y.envMap||ut),It=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Lt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,Gt=!!X.morphAttributes.normal,Kt=!!X.morphAttributes.color,ue=kn;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ue=x.toneMapping);let ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=ne!==void 0?ne.length:0,Ct=vt.get(Y),le=f.state.lights;if(Ft===!0&&(J===!0||b!==S)){let Ue=b===S&&Y.id===y;at.setState(Y,b,Ue)}let qt=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==le.state.version||Ct.outputColorSpace!==_t||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==pt||Y.fog===!0&&Ct.fog!==it||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==at.numPlanes||Ct.numIntersection!==at.numIntersection)||Ct.vertexAlphas!==It||Ct.vertexTangents!==Lt||Ct.morphTargets!==At||Ct.morphNormals!==Gt||Ct.morphColors!==Kt||Ct.toneMapping!==ue||Ct.morphTargetsCount!==Qt)&&(qt=!0):(qt=!0,Ct.__version=Y.version);let Ge=Ct.currentProgram;qt===!0&&(Ge=wr(Y,O,z));let Vi=!1,We=!1,Rs=!1,ce=Ge.getUniforms(),Ke=Ct.uniforms;if(yt.useProgram(Ge.program)&&(Vi=!0,We=!0,Rs=!0),Y.id!==y&&(y=Y.id,We=!0),Vi||S!==b){yt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ce.setValue(P,"projectionMatrix",b.projectionMatrix),ce.setValue(P,"viewMatrix",b.matrixWorldInverse);let Fe=ce.map.cameraPosition;Fe!==void 0&&Fe.setValue(P,mt.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&ce.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,We=!0,Rs=!0)}if(z.isSkinnedMesh){ce.setOptional(P,z,"bindMatrix"),ce.setOptional(P,z,"bindMatrixInverse");let Ue=z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ce.setValue(P,"boneTexture",Ue.boneTexture,kt))}z.isBatchedMesh&&(ce.setOptional(P,z,"batchingTexture"),ce.setValue(P,"batchingTexture",z._matricesTexture,kt),ce.setOptional(P,z,"batchingIdTexture"),ce.setValue(P,"batchingIdTexture",z._indirectTexture,kt),ce.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(P,"batchingColorTexture",z._colorsTexture,kt));let Qe=X.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&st.update(z,X,Ge),(We||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,ce.setValue(P,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ke.envMap.value=pt,Ke.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Ke.envMapIntensity.value=O.environmentIntensity),We&&(ce.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&Yu(Ke,Rs),it&&Y.fog===!0&&tt.refreshFogUniforms(Ke,it),tt.refreshMaterialUniforms(Ke,Y,D,W,f.state.transmissionRenderTarget[b.id]),ys.upload(P,wc(Ct),Ke,kt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ys.upload(P,wc(Ct),Ke,kt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(P,"center",z.center),ce.setValue(P,"modelViewMatrix",z.modelViewMatrix),ce.setValue(P,"normalMatrix",z.normalMatrix),ce.setValue(P,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Ue=Y.uniformsGroups;for(let Fe=0,La=Ue.length;Fe<La;Fe++){let mi=Ue[Fe];zt.update(mi,Ge),zt.bind(mi,Ge)}}return Ge}function Yu(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function qu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,O,X){let Y=vt.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),vt.get(b.texture).__webglTexture=O,vt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let X=vt.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};let $u=P.createFramebuffer();this.setRenderTarget=function(b,O=0,X=0){R=b,w=O,U=X;let Y=!0,z=null,it=!1,ut=!1;if(b){let pt=vt.get(b);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(pt.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(pt.__hasExternalTextures)kt.rebindTextures(b,vt.get(b.texture).__webglTexture,vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let At=b.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}let It=b.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);let Lt=vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[O])?z=Lt[O][X]:z=Lt[O],it=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?z=vt.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?z=Lt[X]:z=Lt,I.copy(b.viewport),F.copy(b.scissor),H=b.scissorTest}else I.copy($).multiplyScalar(D).floor(),F.copy(ot).multiplyScalar(D).floor(),H=ft;if(X!==0&&(z=$u),yt.bindFramebuffer(P.FRAMEBUFFER,z)&&Y&&yt.drawBuffers(b,z),yt.viewport(I),yt.scissor(F),yt.setScissorTest(H),it){let pt=vt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,X)}else if(ut){let pt=O;for(let It=0;It<b.textures.length;It++){let Lt=vt.get(b.textures[It]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+It,Lt.__webglTexture,X,pt)}}else if(b!==null&&X!==0){let pt=vt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(b,O,X,Y,z,it,ut,_t=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){yt.bindFramebuffer(P.FRAMEBUFFER,pt);try{let It=b.textures[_t],Lt=It.format,At=It.type;if(!Dt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-z&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(O,X,Y,z,Et.convert(Lt),Et.convert(At),it))}finally{let It=R!==null?vt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,Y,z,it,ut,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-z){yt.bindFramebuffer(P.FRAMEBUFFER,pt);let It=b.textures[_t],Lt=It.format,At=It.type;if(!Dt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(O,X,Y,z,Et.convert(Lt),Et.convert(At),0);let Kt=R!==null?vt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,Kt);let ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fh(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Gt),P.deleteSync(ue),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,X=0){let Y=Math.pow(2,-X),z=Math.floor(b.image.width*Y),it=Math.floor(b.image.height*Y),ut=O!==null?O.x:0,_t=O!==null?O.y:0;kt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,ut,_t,z,it),yt.unbindTexture()};let Zu=P.createFramebuffer(),Ju=P.createFramebuffer();this.copyTextureToTexture=function(b,O,X=null,Y=null,z=0,it=null){it===null&&(z!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let ut,_t,pt,It,Lt,At,Gt,Kt,ue,ne=b.isCompressedTexture?b.mipmaps[it]:b.image;if(X!==null)ut=X.max.x-X.min.x,_t=X.max.y-X.min.y,pt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Lt=X.min.y,At=X.isBox3?X.min.z:0;else{let Qe=Math.pow(2,-z);ut=Math.floor(ne.width*Qe),_t=Math.floor(ne.height*Qe),b.isDataArrayTexture?pt=ne.depth:b.isData3DTexture?pt=Math.floor(ne.depth*Qe):pt=1,It=0,Lt=0,At=0}Y!==null?(Gt=Y.x,Kt=Y.y,ue=Y.z):(Gt=0,Kt=0,ue=0);let Qt=Et.convert(O.format),Ct=Et.convert(O.type),le;O.isData3DTexture?(kt.setTexture3D(O,0),le=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(kt.setTexture2DArray(O,0),le=P.TEXTURE_2D_ARRAY):(kt.setTexture2D(O,0),le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let qt=P.getParameter(P.UNPACK_ROW_LENGTH),Ge=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vi=P.getParameter(P.UNPACK_SKIP_PIXELS),We=P.getParameter(P.UNPACK_SKIP_ROWS),Rs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,It),P.pixelStorei(P.UNPACK_SKIP_ROWS,Lt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,At);let ce=b.isDataArrayTexture||b.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let Qe=vt.get(b),Ue=vt.get(O),Fe=vt.get(Qe.__renderTarget),La=vt.get(Ue.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Fe.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let mi=0;mi<pt;mi++)ce&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(b).__webglTexture,z,At+mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,it,ue+mi)),P.blitFramebuffer(It,Lt,ut,_t,Gt,Kt,ut,_t,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||vt.has(b)){let Qe=vt.get(b),Ue=vt.get(O);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Zu),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ju);for(let Fe=0;Fe<pt;Fe++)ce?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.__webglTexture,z,At+Fe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qe.__webglTexture,z),Ke?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.__webglTexture,it,ue+Fe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ue.__webglTexture,it),z!==0?P.blitFramebuffer(It,Lt,ut,_t,Gt,Kt,ut,_t,P.COLOR_BUFFER_BIT,P.NEAREST):Ke?P.copyTexSubImage3D(le,it,Gt,Kt,ue+Fe,It,Lt,ut,_t):P.copyTexSubImage2D(le,it,Gt,Kt,It,Lt,ut,_t);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ke?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(le,it,Gt,Kt,ue,ut,_t,pt,Qt,Ct,ne.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(le,it,Gt,Kt,ue,ut,_t,pt,Qt,ne.data):P.texSubImage3D(le,it,Gt,Kt,ue,ut,_t,pt,Qt,Ct,ne):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Gt,Kt,ut,_t,Qt,Ct,ne.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Gt,Kt,ne.width,ne.height,Qt,ne.data):P.texSubImage2D(P.TEXTURE_2D,it,Gt,Kt,ut,_t,Qt,Ct,ne);P.pixelStorei(P.UNPACK_ROW_LENGTH,qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vi),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rs),it===0&&O.generateMipmaps&&P.generateMipmap(le),yt.unbindTexture()},this.initRenderTarget=function(b){vt.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),yt.unbindTexture()},this.resetState=function(){w=0,U=0,R=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var mr=new N;function sn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mr.copy(t),mr[n]=0,mr.normalize();let l=.5*o/(o+a),h=1-mr.angleTo(i)/c;return Math.sign(mr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var va=class i extends Sn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new N,m=.5/o;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),d[M+0]=sn(_,l,"z","y",r,n),d[M+1]=1-sn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[M+0]=1-sn(_,l,"z","y",r,n),d[M+1]=1-sn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[M+0]=1-sn(_,l,"x","z",r,t),d[M+1]=sn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[M+0]=1-sn(_,l,"x","z",r,t),d[M+1]=1-sn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[M+0]=1-sn(_,l,"x","y",r,t),d[M+1]=1-sn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[M+0]=sn(_,l,"x","y",r,t),d[M+1]=1-sn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function pu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ae,l=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=fu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][p]);let g=fu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function fu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Pe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<e;g++){let _=h.getComponent(p,g);a.setComponent(p+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var gn=Math.PI,Ea=(...i)=>new N(...i),Ss=i=>Math.max(0,Math.min(i,1)),ze=(i,t=.7,e=.3)=>new tr({color:i,metalness:t,roughness:e,side:$e}),ba=i=>new ai({color:i,side:$e}),ec=i=>{let t=new Ln;return i.add(t),t};function Gn(i,t,e,n=0,s=0,r=0){let o=new Oe(t,e);return o.position.set(n,s,r),i.add(o),o}function jt(i,t,e,n,s,r,o,a,c=0){return Gn(i,c?new va(r,o,a,2,c):new Sn(r,o,a),t,e,n,s)}function Vn(i,t,e,n,s,r,o){let a=Gn(i,new hs(r,r,o,48),t,e,n,s);return a.rotation.x=gn/2,a}var Ms=(i,t,e,n,s,r,o)=>Gn(i,new Qs(r,o,10,64),t,e,n,s),ae=(i,t,e,n)=>Gn(i,new js(new us(n.map(s=>Ea(...s))),Math.max(8,n.length*4),e,7,!1),t),Ma=(i,t,e,n,s,r,o,a)=>{let c=Gn(i,new Ks(1,24,16),t,e,n,s);return c.scale.set(r,o,a),c};function Re(i,t,e,n,s){let r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=n;l++)if(r.push(...s(c/e,l/n)),c*l){let h=c*(n+1)+l;o.push(h-n-2,h-1,h,h-n-2,h,h-n-1)}let a=new Ae;return a.setAttribute("position",new se(r,3)),a.setIndex(o),a.computeVertexNormals(),Gn(i,a,t)}function mu(i){let t=new Map;for(let e of i.children){e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),e.geometry.dispose()}i.clear();for(let[e,n]of t)Gn(i,pu(n),e),n.forEach(s=>s.dispose())}function Sa(i){let t=i.map(e=>Ea(...e));return e=>{let n=Math.min(t.length-1.00001,Ss(e)*(t.length-1)),s=n|0,r=n-s,o=t[Math.max(0,s-1)],a=t[s],c=t[s+1],l=t[Math.min(t.length-1,s+2)];return["x","y","z"].map(h=>a[h]+.5*r*(c[h]-o[h]+r*(2*o[h]-5*a[h]+4*c[h]-l[h]+r*(3*(a[h]-c[h])+l[h]-o[h]))))}}function v0(i){let t=ec(i),[e,n,s,r,o,a,c,l,h]=Array.from({length:9},()=>ec(t)),u=ze(1052692,.24,.38),p=ze(1381654,.04,.61),d=ze(14210769,.9,.17),g=ze(4736841,.73,.32),_=ze(2105639,.66,.26),m=ba(263175),f=ze(791585,.62,.115),M=ze(12322584,.51,.19),E=ze(11178609,.8,.21),x=ze(16585250,.31,.3),T=ba(16055039),w=ba(16715812),U={value:1},R=ze(2171174,.025,.52);M.onBeforeCompile=C=>{C.uniforms.uFill=U,C.vertexShader=`varying vec3 pos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pos=position;`),C.fragmentShader=`varying vec3 pos; uniform float uFill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float r=length((pos-vec3(-1.43,.68,.6))*vec3(1.,.8,.74))+.04*sin(19.*pos.x+pos.z*7.)+.027*sin(33.*pos.z);
    float wet=smoothstep(-.045,.045,4.45*uFill-.14-r);
    diffuseColor.rgb=mix(vec3(.32,.34,.39),diffuseColor.rgb,wet)+vec3(.17)*4.*wet*(1.-wet);`)};let y=Sa([[-2.34,.365,.77],[-2.23,.461,.9],[-1.93,.555,.98],[-1.48,.585,1.015],[-1.1,.624,.975],[-.65,.666,.938],[.14,.624,.92],[.76,.655,.978],[1.41,.744,1.061],[1.9,.755,1.02],[2.12,.748,.965],[2.27,.78,.865]]);function S(C,k){let[W,D,K]=y(C),B=Math.min(Math.abs(W+1.48),Math.abs(W-1.45)),$=.23*Math.exp(-(((W+1.49)/.485)**2))+.14*Math.exp(-(((W-1.43)/.52)**2)),ot=B<.431?.375+Math.sqrt(.431**2-B*B):.137+.238*Ss(1-(B-.431)/.055)**2,ft=Math.max(D+$,ot+.035),wt=Math.max(ot,.14+.07*Ss((W-1.82)/.45)),Ft=Ss((-1.86-W)/.48)**2*.21,J=Ss((W-1.92)/.35)*.13,j=.133*Math.exp(-(((W-.61)/.66)**2)),mt=Sa([[0,D,0],[.32,D+.012,0],[.56,D+$*.61+.015,0],[.78,ft-.006,0],[.91,ft-.018,0],[.982,ft-.055,0],[1,ft*.66+wt*.34,0],[.985-j,ft*.3+wt*.7,0],[.955,wt,0],[.84,wt-.006,0]]),[Ut,St]=mt(k);return[W+(Ft-J)*Ut*Ut,St,K*Ut]}for(let C of[-1,1]){let k=function(B,$){let ot=.38+.457*B;return[-2.358+.243*B+.017*$+.075*B*B,.368+B*.222+Math.sin(gn*B)*.015+.059*$*Math.sin(gn*B)**.5,ot*C]};Re(n,M,144,36,(B,$)=>{let[ot,ft,wt]=S(B,$);return[ot,ft,wt*C]});for(let B of[0,1])Re(n,M,30,4,($,ot)=>{let[ft,wt,Ft]=S(B,$*.57);return[ft+(B?-.08:.027)*ot,wt*(1-ot)+(B?.618:.312)*ot,Ft*C]});Re(n,m,24,6,(B,$)=>[-2.301+.203*B*B+$*.045,.134+$*.19,B*C*.78]),ae(n,M,.046,[[-2.126,.35,C*.78],[-2.146,.28,C*.81],[-2.153,.165,C*.82],[-2.19,.134,C*.77]]),ae(n,M,.028,[[-2.3,.32,C*.13],[-2.29,.29,C*.43],[-2.24,.29,C*.59],[-2.2,.17,C*.68]]),Re(n,_,28,6,(B,$)=>[-2.389+.218*B*B+$*.25,.117+.016*B+.016*$,B*C*.87]);for(let B=0;B<13;B++)ae(n,_,.004,[[-2.269+B*B*.0012,.15,C*(.055+B*.054)],[-2.247+B*B*.0012,.3,C*(.055+B*.054)]]);Re(n,m,28,5,(B,$)=>k(B,$*2-1));for(let B of[-.4,.4])Re(n,M,28,6,($,ot)=>{let[ft,wt,Ft]=k($,Math.sign(B));return[ft+.112*ot,wt-.088*ot,Ft]}),ae(n,T,.0095,Array.from({length:10},($,ot)=>{let[ft,wt,Ft]=k(.09+.088*ot,B);return[ft-.008,wt+.005,Ft]}));ae(n,d,.012,[[-2.322,.414,0],[-2.255,.463,.076*C],[-2.23,.48,.089*C]]);let W=Sa([[-.53,.211,.922],[.35,.487,.94],[.9,.614,1.002],[.94,.594,1.006],[.69,.286,.965],[.25,.2,.934],[-.53,.211,.922]]);Re(n,m,48,5,(B,$)=>{let[ot,ft,wt]=W(B);return[ot*(1-$)+.52*$,ft*(1-$)+.36*$,C*(wt*(1-$)+.958*$)]}),ae(n,M,.018,Array.from({length:22},(B,$)=>{let[ot,ft,wt]=W($/42);return[ot,ft,wt*C]})),ae(n,M,.026,[[-.97,.182,.925*C],[0,.162,.91*C],[.65,.215,.953*C],[.884,.35,.99*C]]),ae(n,u,.017,[[-.67,.656,.782*C],[-.623,.768,.919*C],[-.57,.8,1*C]]),Ma(n,M,-.57,.814,1.012*C,.116,.047,.082),Ma(n,_,-.505,.818,1.012*C,.058,.036,.075);let D=Sa([[-1.1,.636,.718],[-.87,.754,.716],[-.39,1,.621],[-.071,1.085,.548],[.394,1.079,.54],[.72,1.007,.59],[1.18,.865,.618],[1.76,.737,.65]]);Re(e,f,64,16,(B,$)=>{let[ot,ft,wt]=D(B);return[ot,ft+.05*(1-$*$),C*wt*$]});for(let B of[.345,.677])ae(e,u,.008,Array.from({length:11},($,ot)=>{let[ft,wt,Ft]=D(B);return[ft,wt+.05*(1-(ot/10)**2),C*Ft*ot/10]}));Re(e,f,64,10,(B,$)=>{let[ot,ft,wt]=D(B);return[ot,ft*(1-$)+(.631+Math.max(0,ot)*.06)*$,C*(wt*(1-$)+(.77-.045*B)*$)]}),ae(e,M,.029,Array.from({length:26},(B,$)=>{let[ot,ft,wt]=D($/25);return[ot,ft,wt*C]})),ae(e,_,.022,[[-1.08,.648,.765*C],[0,.65,.755*C],[.9,.712,.738*C]]),ae(e,M,.065,[[.5,1.048,.56*C],[.75,.983,.614*C],[1.35,.844,.71*C],[1.93,.752,.78*C]]),ae(e,u,.027,[[.39,1.08,.541*C],[.59,.922,.65*C],[.76,.676,.749*C]]),Re(n,m,28,6,(B,$)=>[2.258-.12*B*B,.446+.06*B*B+$*.187,.918*C*B]),Re(n,M,28,6,(B,$)=>[2.26-.122*B*B-.056*$,.463+.06*B*B-.064*$,.926*C*B]);for(let B=0;B<2;B++)ae(n,w,.012,Array.from({length:19},($,ot)=>{let ft=.211+ot*.04;return[2.269-.119*ft*ft,.492+B*.061+.087*ft*ft,ft*C*.918]}));ae(n,d,.009,[[2.269,.51,0],[2.277,.553,.045*C],[2.279,.57,.072*C]]);for(let B=.26;B<.9;B+=.192)jt(r,_,2.1,.195,B*C,.425,.166,.025,.01).rotation.z=.16;ae(h,g,.086,[[.92,.338,.31*C],[1.65,.3,.267*C],[1.99,.39,.119*C],[2.316,.416,.119*C]]);let K=Ms(h,d,2.316,.416,.119*C,.084,.011);K.rotation.y=gn/2,Ma(h,m,2.317,.416,.119*C,.004,.081,.081),jt(r,_,0,.126,.861*C,2,.071,.244,.026),jt(r,_,-.23,.274,.601*C,1.5,.215,.093,.033),jt(r,R,-.28,.292,.3*C,.56,.128,.42,.06),jt(r,R,-.005,.464,.3*C,.16,.385,.427,.077).rotation.z=-.245,jt(r,R,.04,.653,.3*C,.117,.159,.246,.046).rotation.z=-.245;for(let B of[-1,1])jt(r,_,-.046,.47,.3*C+.171*B,.19,.32,.052,.026).rotation.z=-.211,ae(r,g,.016,[[-.021,.35,.3*C+.135*B],[-.004,.475,.3*C+.135*B],[.027,.621,.3*C+.135*B]]);for(let B of[-1.48,1.45])ae(r,g,.024,[[B-.348,.259,.548*C],[B,.417,.801*C],[B+.35,.259,.548*C]]),ae(r,g,.023,[[B-.32,.222,.57*C],[B,.25,.81*C],[B+.27,.238,.57*C]]),Vn(r,g,B,.39,.808*C,.139,.065);jt(s,g,1.028,.414,.166*C,.986,.307,.236,.04).rotation.x=C*.47,jt(s,M,1.028,.554,.221*C,.952,.127,.263,.028).rotation.x=C*.47;for(let B=0;B<6;B++){let $=.648+B*.148,ot=Gn(s,new hs(.061,.044,.174,20),d,$,.565,.077*C);ot.rotation.x=C*.16,Ma(s,m,$,.653,.091*C,.049,.003,.049),ae(s,d,.027,[[$,.51,.31*C],[$,.471,.4*C],[$+.05,.35,.43*C],[$+.21,.29,.325*C]])}for(let B=0;B<3;B++)jt(s,d,1.028,.621+B*.009,(.249-B*.02)*C,.71,.008,.007)}jt(n,M,-2.314,.224,0,.084,.211,.069,.017).rotation.z=-.055,jt(n,m,2.057,.329,0,.347,.258,1.67,.055);for(let C of[-1.48,1.45])Vn(r,g,C,.389,0,.043,1.92);jt(r,u,.052,.157,0,4.02,.135,1.53,.065),jt(r,_,1.91,.172,0,.76,.08,1.72,.022),jt(r,u,-.37,.236,0,1.28,.077,1.23,.032),jt(r,_,-.43,.334,0,1.06,.19,.124,.042),jt(r,u,-.826,.46,0,.31,.203,1.34,.083),jt(s,_,1.17,.319,0,1.301,.234,.475,.045);for(let C=1.14;C<1.75;C+=.107)jt(n,u,C,.766,0,.058,.023,.91,.01).rotation.z=-.05;let I=[o,a,c,l];I.forEach((C,k)=>{let W=k%2?1:-1;C.position.set(k<2?-1.48:1.45,.387,W*(k<2?.866:.906)),Vn(C,p,0,0,0,.383,.237);for(let D of[-1,1])Ms(C,p,0,0,D*.11,.34,.045);for(let D=-1;D<=1;D++)Ms(C,u,0,0,D*.058,.381,.003);Vn(C,u,0,0,W*.13,.301,.056),Vn(C,g,0,0,W*.16,.234,.015);for(let D=0;D<36;D++){let K=D*gn/18;Vn(C,u,Math.sin(K)*.204,Math.cos(K)*.204,W*.169,.006,.003)}Ms(C,E,0,0,.168*W,.293,.014),Ms(C,d,0,0,.17*W,.28,.004),jt(C,x,.173,0,.176*W,.075,.22,.036,.016);for(let D=0;D<5;D++){let K=D*2*gn/5;for(let B of[-1,1]){let $=K+.26*B;ae(C,E,.0135,[[Math.cos(K)*.05,Math.sin(K)*.05,.184*W],[Math.cos(K+B*.079)*.14,Math.sin(K+B*.079)*.14,.198*W],[Math.cos($)*.285,Math.sin($)*.285,.178*W]])}Vn(C,d,Math.cos(K)*.042,Math.sin(K)*.042,.207*W,.007,.011)}Vn(C,E,0,0,W*.174,.067,.047),Vn(C,u,0,0,W*.2,.032,.017),Ms(C,d,0,0,W*.206,.03,.003)});let F=[e,n,s,r,...I,h];F.forEach(mu);let H=F.map(C=>C.position.clone()),G=[[0,1.35,0],[0,.8,0],[.22,.21,0],[0,-.32,0],...I.map((C,k)=>[k<2?-.2:.2,-.14,k%2?.61:-.61]),[.64,.04,0]];return{car:t,paint:M,rim:E,brake:x,lamp:T,leather:R,level:U,parts:F,start:H,explode(C){F.forEach((k,W)=>k.position.copy(H[W]).addScaledVector(Ea(...G[W]),C))}}}function M0(i,t){let e=ec(i),n=ze(1381657,.63,.31),s=ze(1052690,.18,.58),r=ze(12102816,.12,.5),o=ze(14670807,.84,.2),a=ba(263174),c=(u,p,d)=>{let g=Ss((d-u)/(p-u));return g*g*(3-2*g)},l=u=>.43+.14*Math.exp(-(((u-.645)/.125)**2))-.2*c(.695,.85,u)-.05*c(.948,1,u),h=(u,p,d=0)=>{let g=c(.62,.84,p),_=Math.abs(u),m=(.26-.21*g)*c(.51,.9,_)-.102*c(.89,1,_);return[u*l(p),p*1.66-.79-.052*_*_*c(.942,1,p),.09-.35*p+m+.045*u*u+.05*Math.cos(p*gn*2)+d]};Re(e,t,76,80,(u,p)=>h(u*2-1,p)),Re(e,n,44,40,(u,p)=>h(u*2-1,p,-.105));for(let u of[-1,1]){Re(e,n,8,76,(_,m)=>h(u,m,-.106*_));for(let[_,m,f]of[[.997,n,.012],[.885,s,.006],[.864,r,.0016],[.555,s,.009],[.58,r,.0018]])ae(e,m,f,Array.from({length:41},(M,E)=>h(u*_,E/40,.002)));let[p,d,g]=h(.55*u,.715);jt(e,n,p,d,g+.026,.178,.115,.061,.025).rotation.z=u*.19,jt(e,a,p,d,g+.058,.137,.075,.014,.007).rotation.z=u*.19,jt(e,t,.382*u,-.68,.513,.151,.266,1.012,.073).rotation.x=.08,jt(e,n,.389*u,-.823,.487,.159,.116,.996,.049)}Re(e,n,35,4,(u,p)=>h(u*2-1,1,-p*.106)),Re(e,t,108,168,(u,p)=>{let d=(u-.5)*1.076,g=p*.639+.013,_=Math.abs(Math.sin(gn*(u*4+p*6))*Math.sin(gn*(u*4-p*6)));return h(d,g,.009+.026*Math.pow(_,.63))});for(let u of[.65,.785])ae(e,s,.006,Array.from({length:21},(p,d)=>h((d/10-1)*.56,u,.009)));ae(e,o,.009,[h(-.23,.906,.014),h(-.085,.864,.014),h(.28,.91,.014)]),jt(e,t,0,-.705,.568,.663,.18,.98,.086);for(let u=0;u<6;u++)jt(e,t,0,-.61,.249+u*.13,.613,.045,.123,.022);return jt(e,n,0,-.845,.49,.81,.121,1.035,.05),mu(e),e}function gu(i){let t=new pr({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.toneMapping=Po,t.toneMappingExposure=1.25;let e=new as,n=new Me(28,1,.05,65),s=document.createElement("canvas");s.width=1024,s.height=512;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,512);[[0,"#999"],[.34,"#161619"],[.485,"#6c6c74"],[.51,"#111115"],[1,"#2a2930"]].forEach(([x,T])=>o.addColorStop(x,T)),r.fillStyle=o,r.fillRect(0,0,1024,512),r.fillStyle="white";for(let x of[54,387,714])r.fillRect(x,138,221,14),r.fillRect(x,179,199,4),r.fillRect(x+215,192,9,67);let a=new cs(s);a.mapping=ds,a.colorSpace=Ie,e.environment=a,e.environmentIntensity=2.05;let c=v0(e),l;function h(x,T,w,U,R){let y=new rr(R,U);y.position.set(x,T,w),e.add(y)}h(-3,6,3,2.2,16774892),h(3,3,-4,3,15199999),h(-5,.7,-2,1.1,16777215),e.add(new ir(14544639,3352627,.51));let u=document.createElement("canvas");u.width=u.height=128;let p=u.getContext("2d"),d=p.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"#000"),d.addColorStop(.6,"#000b"),d.addColorStop(1,"#0000"),p.fillStyle=d,p.fillRect(0,0,128,128);let g=Gn(e,new Ei(6.67,3.6),new ai({map:new cs(u),transparent:!0,depthWrite:!1}));g.rotation.x=-gn/2;let _=[[0,0,1.094,.52],[1,-1.52,.78,.8],[2,1.05,.56,.265],[5,0,0,.18],[3,-.16,.15,.8],[8,2.32,.414,.12]];function m(x,T,w,U){let R=c.parts[x].localToWorld(Ea(T,w,U)).project(n);return[(R.x+1)*.5*i.clientWidth,(1-R.y)*.5*i.clientHeight]}let f,M;function E(x,T=!1){let w=new pr({canvas:x,antialias:!0,alpha:!0});w.toneMapping=t.toneMapping,w.toneMappingExposure=1.06;let U=new as,R=new Me(26,1,.1,24);U.environment=a,U.environmentIntensity=1.75,e.children.filter(I=>I.isLight).forEach(I=>U.add(I.clone()));let y=c.car.clone();y.visible=!0,U.add(y);let S=c.car.children.map(I=>c.start[c.parts.indexOf(I)]||I.position.clone());return function(I,F=0,H=0){let G=T?256:x.clientWidth,C=T?256:x.clientHeight;if(!G||!C)return;let k=T?1:Math.min(devicePixelRatio,1.65);if((x.width!==Math.floor(G*k)||x.height!==Math.floor(C*k))&&(w.setPixelRatio(k),w.setSize(G,C,!1),R.aspect=G/C,R.updateProjectionMatrix()),y.children.forEach((W,D)=>W.position.copy(S[D])),c.level.value=1,T){R.up.set(-1,0,0),R.position.set(.88,13.85,.3*Math.sin(I*gn*2)),y.rotation.y=-F;for(let D of y.children.slice(4,6))D.rotation.y=-H;let W=Math.max(0,Math.sin(38*I+.7)*.62+.38*Math.cos(22*I));w.toneMappingExposure=1.06+.43*W}else R.up.set(1,0,0),R.position.set(1.55-3*I,12.3-.65*Math.sin(Math.PI*I),.36*Math.sin(I*6.283));R.lookAt(0,.35,0),w.render(U,R)}}return{model:c,chase:E,draw(x,T,w,U,R=0,y=!1){let S=i.clientWidth,I=i.clientHeight;if((f!==S||M!==I)&&(t.setPixelRatio(Math.min(1.75,devicePixelRatio)),t.setSize(S,I,!1),n.aspect=S/I,n.updateProjectionMatrix(),f=S,M=I),y&&!l&&(l=M0(e,c.leather)),l&&(l.visible=y),c.car.visible=g.visible=!y,c.explode(T),c.level.value=w,n.fov=y?26:28-8*R,n.updateProjectionMatrix(),y){let C=Math.max(4.93,4.88/n.aspect);return n.position.set(Math.sin(x+.57)*C,.94,Math.cos(x+.57)*C+.15),n.lookAt(0,-.035,.15),t.render(e,n),{pins:[]}}g.position.y=-.34*T,g.material.opacity=1-.55*T;let F=.48+.49*T+.025*R,H=.215+.15*T+.29*U-.067*R,G=Math.max((11.95+1.7*T)/n.aspect,5.85+3.75*T+1.1*U);return G+=(Math.max(17.45/n.aspect,7.12+1.35*U)-G)*R,n.position.set(Math.sin(x)*G*Math.cos(H),F+G*Math.sin(H),Math.cos(x)*G*Math.cos(H)),n.lookAt(0,F,0),n.updateMatrixWorld(),t.render(e,n),{pins:_.map(C=>m(...C)),pour:m(1,-1.43,.77,.64)}}}}var rn={heading:["Circuit","Veloce"],ms:6e3,cool:800,corner:9,threshold:.35},ic={duration:900,curve:"cubic-bezier(0.215,0.61,0.355,1)"},Di={title:"THE FABRI",eyebrow:"DESIGN / DEVELOPMENT / MOTION",stagger:80,wave:520,accent:"#ff3e42",curve:"cubic-bezier(0.16, 1, 0.3, 1)"};var ve=i=>document.querySelector(i),rc=i=>Math.max(0,Math.min(1,i)),Ta=i=>(i=rc(i),i*i*(3-2*i));function yu(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function _u(i){let t=1379,e=()=>(t=t*16807%2147483647,t/2147483647),n=Float32Array.from({length:65536},e),s=(o,a,c)=>n[a%c*256+o%c];function r(o,a,c){let l=Math.floor(o),h=Math.floor(a),u=Ta(o-l),p=Ta(a-h);return(s(l,h,c)*(1-u)+s(l+1,h,c)*u)*(1-p)+(s(l,h+1,c)*(1-u)+s(l+1,h+1,c)*u)*p}return yu(i?384:768,i?384:768,(o,a,c)=>{let l=o.createImageData(a,c);for(let h=0;h<c;h++)for(let u=0;u<a;u++){let p=0;for(let _=4,m=.51;_<=256;_*=2,m*=.635){let f=r(u/a*_,h/c*_,_);p+=m*(i?f:Math.abs(f-.5)*2)}let d=(h*a+u)*4,g=i?182:4+Math.pow(p,3)*(27+36*e());l.data[d]=g,l.data[d+1]=g+3,l.data[d+2]=g+5,l.data[d+3]=i?Math.min(180,Math.max(0,p-.4)**2*365):255}o.putImageData(l,0,0)})}function S0(){let i=871;return yu(480,1024,(t,e,n)=>{let s=t.createImageData(e,n);for(let r=0;r<e;r++)for(let o=0;o<n;o++){i=i*16807%2147483647;let a=29+i/2147483647*23+Math.cos(r*.05)*3+Math.cos(r*.21)*1.2+Math.sin(r*7)*2,c=(o*e+r)*4;s.data.set([a,a+1,a+3,255],c)}t.putImageData(s,0,0);for(let r of[0,1]){t.save(),r&&(t.translate(e,0),t.scale(-1,1)),t.fillStyle="#171819",t.fillRect(0,0,14,n);for(let o=0;o<n;o+=64){t.fillStyle=o%128?"#a52a28":"#bbb7b3",t.fillRect(14,o,20,64);for(let a=0;a<8;a++)t.fillStyle="#0002",t.fillRect(14,o+a*8,20,2)}t.fillStyle="#d9d6cc",t.fillRect(39,0,5,n),t.fillStyle="#0b0b0d5a",t.fillRect(0,0,18,n),t.fillStyle="#8a8a8d",t.fillRect(5,0,2,n),t.restore()}for(let r=0;r<n;r+=256)t.fillStyle="#e5ddd866",t.fillRect(63,r,33,3),t.fillRect(63,r,3,77),t.fillRect(e-96,r+128,33,3),t.fillRect(e-66,r+128,3,77)})}function xu(i,t,e){let n=Math.min(devicePixelRatio,1.35);(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n));let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),s}function sc(i,t,e,n,s){let r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,"transparent"),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)}function vu(i,t){let e=ve("#overhead"),n=i.firstElementChild,s;try{s=t?.chase(e)}catch{}s||i.classList.add("still");let r=_u(!1),o=_u(!0),a=S0(),c="";return(l,h,u,p)=>{let d=p?.47:l,g=n.clientWidth,_=n.clientHeight,m=[g,_,d,h,u].join(":");if(m===c)return;c=m;let f=xu(ve("#asphalt"),g,_),M=xu(ve("#mist"),g,_),E=Math.min(g*.38,_*.53),x=E/480,T=Math.max(570,Math.min(1230,g)),w=d*_*2.27;for(let k=-w%T;k<_;k+=T)for(let W=0;W<g;W+=T)f.drawImage(r,W,k,T+.5,T+.5);let U=g*.5+E*.047*Math.sin(d*6.283),R=_*(.14+d*.73),y=E*.8,S=f.createLinearGradient(g*.5-E*.78,0,g*.5+E*.78,0);S.addColorStop(0,"transparent"),S.addColorStop(.22,"#030303dd"),S.addColorStop(.78,"#030303dd"),S.addColorStop(1,"transparent"),f.fillStyle=S,f.fillRect(0,0,g,_);for(let k=-w%(1024*x);k<_;k+=1024*x)f.drawImage(a,(g-E)/2,k,E,1024*x+.5);let I=_*2.83-w;if(I<_){let k=E*.817/22;for(let W=0;W<22;W++)for(let D=0;D<3;D++)f.fillStyle=(W+D)%2?"#ece9e2be":"#111111cf",f.fillRect((g-E*.817)/2+k*W,I+k*D,k+.3,k+.3)}for(let k of[-1,1])f.save(),f.translate(U+k*y*.113,R-y*.37),f.scale(.61,1.65),sc(f,0,0,y*.235,"#ff151592"),f.restore(),u!=="#222223"&&(f.save(),f.translate(U+k*y*.127,R+y*.33),f.rotate(-k*.16),f.scale(.43,1),sc(f,0,y*.35,y*.58,u+"42"),sc(f,0,y*.14,y*.21,u+"75"),f.restore());e.style.width=y*.63+"px",e.style.height=y+"px",e.style.transform="translate(-50%,-50%) translate("+U+"px,"+R+"px) rotate("+-3*Math.cos(6.28*d)+"deg)";let F=ve("#driveJet");F.style.width=e.style.width,F.style.height=y*1.575+"px",F.style.transform=e.style.transform,s?.(d),M.globalAlpha=.36;for(let k=-1;k<=1;k++){let W=Math.max(g,_*1.3);M.drawImage(o,(g-W)/2,(k+.15)*W-d*_*.72,W,W)}M.globalAlpha=1;let H=M.createLinearGradient(0,0,0,_);H.addColorStop(0,"#08080beb"),H.addColorStop(.24,"#08080b08"),H.addColorStop(.76,"#08080b04"),H.addColorStop(1,"#09090bd9"),M.fillStyle=H,M.fillRect(0,0,g,_);let G=ve(".roadcopy"),C=ve(".arrival");G.style.opacity=1-Ta((d-.38)/.2),G.style.transform="translateY("+-d*52+"svh)",C.style.opacity=Ta((d-.42)/.18),C.style.transform="translateY("+(1-d)*48+"svh)",p&&(G.style.opacity=1,C.style.opacity=0,G.style.transform="none"),ve("#odometer").textContent=h+"  /  "+(p?"V12":Math.round(d*100)+"%")}}function Mu(i){let t=ve("#ascentRoute"),e=t.getTotalLength(),n=ve("#locator"),s=ve(".terrain"),r=ve(".flyCar"),o=ve(".roadPrint"),a=p=>t.getPointAtLength(Math.max(0,Math.min(e,p))),c=p=>{let d=a(p-17),g=a(p+17);return Math.atan2(g.x-d.x,d.y-g.y)},l,h="";try{l=i?.chase(ve("#summitCar"),!0)}catch{}let u=ve(".routeDone");return u.style.strokeDasharray=e,(p,d,g,_,m,f)=>{let M=_?.5:p,E=[M,d,g,m].join("/");if(h===E)return;h=E;let x=M+.032*Math.sin(4*Math.PI*M),T=e*(.091+.816*x),w=a(T),U=c(T),R=(c(T+48)-c(T-10))*.9,y=Math.max(d*1.36/1122,g*1.85/1402)*(1+.13*Math.cos(2*Math.PI*x)),S=28,I=(W,D,K)=>Math.min(-S,Math.max(D+S-K*y,W)),F=I(d*(.56+72e-5*(w.x-540))-w.x*y,d,1122),H=I(g*(.7-.41*x)-w.y*y,g,1402),G=F+w.x*y,C=H+w.y*y;s.style.transform="translate3d("+F+"px,"+H+"px,0) scale("+y+")";let k=137*y;r.style.transform="translate3d("+G+"px,"+C+"px,0) translate(-50%,-50%) scale("+k/256+")",r.style.setProperty("--bearing",U+"rad"),r.style.setProperty("--beam",f==="#222223"?"transparent":f+"85"),o.style.transform="translate(-50%,-50%) translate("+d*.51+"px,"+(H+735*y)+"px)",n.setAttribute("cx",w.x),n.setAttribute("cy",w.y),u.style.strokeDashoffset=e-T,ve("#ascentDone").textContent=_?"V12":Math.round(M*100)+"%",l?(l(x,U,R),r.classList.add("live")):ve(".silhouette").style.transform="rotate("+U+"rad)"}}function Su(i,t,e){let n=matchMedia("(hover:hover) and (pointer:fine)"),s=ve("#floatPreview"),r=ve(".movie"),o=innerWidth/2,a=innerHeight/2,c=o,l=a,h=0,u=0,p=0,d=!1,g=null,_=0,m=!1,f=!1,M=new Map,E=()=>{p||(p=requestAnimationFrame(T))},x=()=>{d=!1,f=m||f,m=!1,s.classList.remove("lit"),r.classList.remove("lit"),g?.classList.remove("shine"),g=null,c=innerWidth/2,l=innerHeight/2,E()};function T(w){if(p=0,!n.matches||e.matches){for(let[I]of M)I.style.removeProperty("--tx"),I.style.removeProperty("--ty");M.clear(),r.style.removeProperty("--mx"),r.style.removeProperty("--my");return}let U=w-_,R=U>100?16:U;_=w;let y=1-Math.exp(-R/103);o+=(c-o)*y,a+=(l-a)*y,u*=Math.exp(-R/120);let S=Math.abs(c-o)+Math.abs(l-a)>.25;(m||f)&&(f&&(!S||d)&&(f=!1),r.style.setProperty("--mx",m||f?(o/innerWidth-.5).toFixed(4):0),r.style.setProperty("--my",m||f?(a/innerHeight-.5).toFixed(4):0));for(let[I,F]of M){let H=I===g?F.u:0,G=I===g?F.v:0;F.x+=(H-F.x)*y,F.y+=(G-F.y)*y,I.style.setProperty("--tx",F.x.toFixed(4)),I.style.setProperty("--ty",F.y.toFixed(4)),Math.abs(H-F.x)+Math.abs(G-F.y)>.001?E():I!==g&&M.delete(I)}if(d){let I=s.offsetWidth,F=s.offsetHeight,H=Math.max(20,Math.min(innerWidth-I-20,o+(o>innerWidth*.64?-I-30:30)));s.style.transform="translate3d("+H+"px,"+Math.max(24,Math.min(innerHeight-F-25,a-F*.52))+"px,0) perspective(850px) rotateY("+(u-6)+"deg) rotateZ("+(u*.42-3)+"deg)"}(m||d||f)&&(S||Math.abs(u)>.25)&&E()}document.addEventListener("pointermove",w=>{if(!n.matches||e.matches||w.pointerType==="touch"||document.querySelector("dialog[open]"))return;c=w.clientX,l=w.clientY;let U=w.target.closest(".card:not(.current),#dots button");if(U){let y=Array.from(U.parentElement.children).indexOf(U),[S,I]=i[y];d||(o=c,a=l,h=c),s.dataset.name!==S&&(s.dataset.name=S,s.querySelector("img").src=t(I[1][0]),s.querySelector("span").textContent=S+"  /  02"),u=Math.max(-14,Math.min(14,(c-h)*.5)),h=c,d=!0,s.classList.add("lit")}else d=!1,s.classList.remove("lit");let R=w.target.closest(".sample,.card,#parts button,.pill,.studioLink");if(R!==g&&(g?.classList.remove("shine"),g=R),R){let y=R.getBoundingClientRect();if(R.classList.contains("card")){let S=M.get(R)||{x:0,y:0};S.u=rc((c-y.left)/y.width)-.5,S.v=rc((l-y.top)/y.height)-.5,M.set(R,S)}R.style.setProperty("--lx",c-y.left+"px"),R.style.setProperty("--ly",l-y.top+"px"),R.classList.add("shine")}m=r.getBoundingClientRect().bottom>0,m&&(f=!1),r.classList.toggle("lit",m),(m||d||M.size)&&E()},{passive:!0}),document.addEventListener("pointerleave",x),window.addEventListener("blur",x),window.addEventListener("scroll",()=>{(d||M.size||m&&r.getBoundingClientRect().bottom<=0)&&x()},{passive:!0}),document.addEventListener("pointerdown",x),e.addEventListener("change",x)}function bu(i,t){let e=document.documentElement,n=e.classList;if(!n.contains("opening"))return t.skip(),Promise.resolve();let s=document.querySelector("#intro"),r=s.querySelector("#lockup"),o=s.querySelector("#skipIntro"),a=document.querySelector("header .brand svg"),c=document.querySelector("#studio picture img"),l=new AbortController,{signal:h}=l;return new Promise(u=>{function p(){if(h.aborted)return;let M=s.contains(document.activeElement);l.abort(),n.contains("unveiling")||t.skip(),n.remove("opening","unveiling"),M&&a.parentElement.focus({preventScroll:!0}),u()}if(scrollY>1||i.matches)return p();o.addEventListener("click",p,{signal:h}),i.addEventListener("change",p,{signal:h}),window.addEventListener("scroll",()=>{scrollY>1&&p()},{signal:h,passive:!0}),window.addEventListener("pagehide",p,{signal:h}),window.addEventListener("keydown",M=>{M.key===" "&&s.contains(M.target)||["Escape","ArrowLeft","ArrowRight","ArrowDown","PageDown"," "].includes(M.key)&&(M.preventDefault(),M.stopImmediatePropagation(),p())},{signal:h,capture:!0});let d=M=>new Promise(E=>setTimeout(E,M)),g=c.decode?c.decode().catch(()=>{}):Promise.resolve(),m=r.querySelector(".entryLetters g:last-child").getAnimations?.()[0]?.finished,f=m?m.then(()=>d(615)).catch(()=>{}):d(2300);Promise.all([f,Promise.race([g,d(4800)]),Promise.race([t.ready,d(1500)])]).then(()=>{if(h.aborted)return;let M=r.getBoundingClientRect(),E=a.getBoundingClientRect();if(!M.width||!E.width)return p();let x=E.width/(M.width*46/133);r.style.setProperty("--dock-x",E.left+E.width/2-M.left-M.width*26/133*x+"px"),r.style.setProperty("--dock-y",E.top+E.height/2-M.top-M.height/2*x+"px"),r.style.setProperty("--dock-scale",x),n.add("unveiling"),t.reveal();let T=document.querySelector("#studio").getAnimations?.().find(w=>w.animationName==="studioArrival");T&&T.finished.then(p,p),setTimeout(p,2100)})})}var Eu="data:audio/mpeg;base64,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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tERPaBMTIBxMliAAArY2iZYCMOA1wHFYeIACBcASKQ8YAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sURPaPcNUCQ8EiAAAP4EiYPMABAAAB/gAAACAVgKJUIAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUROGP8AAAf4AAAAgAAA/wAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUZOGP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUZOGP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUZOGP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";var Tu="data:audio/mpeg;base64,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";function wu(i,t,e){let n=i.createGain();n.connect(i.destination);let s=scrollY,r,o=0,a=0,c=0,l=0,h=0,u=-1;function p(d,g,_,m){let f=i.currentTime;if(f-u<.18||!e())return;u=f;let M=i.createBufferSource(),E=i.createGain(),x=i.createBiquadFilter();if(x.type="highpass",x.frequency.value=d?135:50,M.buffer=t,M.playbackRate.value=g,E.gain.value=_,M.connect(x).connect(E),i.createStereoPanner){let T=i.createStereoPanner();T.pan.value=m,E.connect(T).connect(n)}else E.connect(n);M.start(f)}return window.addEventListener("scroll",()=>{let d=performance.now(),g=scrollY-s;if(s=scrollY,d-h>200&&(o=0),h=d,d<c||!e()||(o+=Math.abs(g),o<Math.min(44,Math.max(22,innerHeight*.036))))return;o=0,c=d+480,l=d+290;let _=Math.min(1,Math.abs(g)/72);p(!1,(g>0?.88:.74)+_*.25,.29+.17*_,0)},{passive:!0}),window.addEventListener("pointermove",d=>{if(d.pointerType!=="mouse")return;let g=performance.now(),_=r,{clientX:m,clientY:f}=d;if(r={x:m,y:f,now:g},!_||g-_.now>150){a=0;return}if(g<l||!e()||d.buttons)return;let M=Math.hypot(m-_.x,f-_.y),E=M/Math.max(5,g-_.now);if(E<.1){a=0;return}a+=M,!(a<42)&&(a=0,l=g+470,p(!0,1.55+Math.min(.75,E*.27),.18+Math.min(.12,E*.052),1.3*(m/innerWidth-.5)))},{passive:!0}),d=>n.gain.setTargetAtTime(d?1:0,i.currentTime,.014)}function T0(i,t){let e=i.getChannelData(0),n=i.sampleRate,s=Math.max(0,Math.floor(n*(t-.045))),r=Math.min(e.length,Math.floor(n*(t+.017))),o=0;for(let c=s;c<r;c+=2)o+=e[c]*e[c];let a=Math.sqrt(2*o/Math.max(1,r-s));return Math.min(1,Math.sqrt(Math.max(0,a-.024)*4.4))}function w0(){let i=document.createElement("canvas"),t=i.width=192,e=i.height=88,n=i.getContext("2d"),s=n.createImageData(t,e),r=Float32Array.from({length:16384},()=>Math.random()-.5);function o(a,c){let l=Math.floor(a),h=Math.floor(c),u=a-l,p=c-h,d=l&127,g=l+1&127,_=(h&127)*128,m=(h+1&127)*128;return(1-p)*(r[_+d]*(1-u)+r[_+g]*u)+p*(r[m+d]*(1-u)+r[m+g]*u)}return(a,c)=>{let l=a*22;for(let h=0;h<t;h++){let u=h/t,p=u*11-l,d=.5-u*u*.105+.12*u*o(p*.65,3+2*a),g=(.18+.18*u)*(1-.75*u*u);for(let _=0;_<e;_++){let m=_/e-d,f=(_*t+h)*4,M=o(p,m*6)+.58*o(p*2.5,m*17)+.27*o(p*6,m*39),E=Math.abs(m)/g,x=Math.max(0,1.36-u*1.47-E*E*.82+M*(.38+u*.65)),T=Math.max(0,1-u*3.9),w=Math.max(0,x-.47);s.data[f]=255*(.93-T*.55+w*.6),s.data[f+1]=49+w*256+T*53,s.data[f+2]=10+T*279+w*123,s.data[f+3]=255*Math.min(.96,x*1.5)*Math.min(1,(1-u)*8,u*15)*Math.min(1,c*2.1)}}return n.putImageData(s,0,0),i}}function bs(i,t,e,n,s,r){let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,r),o.addColorStop(1,"transparent"),i.save(),i.translate(t,e),i.scale(n,s),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function Au(i){let t=document.querySelector(".sideJet"),e=document.querySelector(".overJet"),n=document.querySelector("#alps .tailJet"),s=document.querySelector(".exhaustDetail"),r=s.querySelector("canvas"),o=document.querySelector("#driveJet"),a=matchMedia("(max-aspect-ratio:4/5)"),c=[...document.querySelectorAll(".movie .scene")],l,h=0,u=null;function p(){cancelAnimationFrame(h),u&&(u.hidden=!0),u=null}function d(g,_,m){if(p(),i.matches)return;l??=w0();function f(){let M=_();if(M>=(m?.26:g?.duration??2.34)||document.hidden||i.matches)return p();if(h=requestAnimationFrame(f),M<0)return;let E=c.findIndex(F=>F.getAttribute("aria-hidden")==="false"),x=m==="drive"?o:m==="ascent"?e:E===3?n:E===1?e:E===0&&!a.matches?t:s,T=m?Math.min(1,M/.028)*Math.pow(1-M/.26,1.24):g?T0(g,M):Math.exp(-(((M-.76)/.21)**2))+.52*Math.exp(-(((M-1.34)/.16)**2)),w=x===s?M>.4&&M<2.34:T>.025;if(u&&(!w||x!==u)&&(u.hidden=!0,u=null),!w)return;u=x,x.hidden=!1;let U=x===s?r:x,R=U.getContext("2d");if(U===r&&(s.style.opacity=Math.min(1,(M-.4)*6,(2.34-M)*2.5)),R.clearRect(0,0,U.width,U.height),T<.025)return;let y=T*(.93+.07*Math.cos(M*51)),S=l(M,y);function I(F,H,G,C,k){R.save(),R.translate(F,H),R.rotate(k);let W=G*(.14+.86*y),D=C*(.39+.61*y);R.globalAlpha=Math.min(1,y*2),bs(R,W*.41,0,W*.85,D*.91,"#ff561298"),bs(R,0,0,D*.48,D*.44,"#786bffcc"),R.drawImage(S,-D*.09,-D/2,W,D),R.restore()}R.globalAlpha=y,U===t?(bs(R,349,210,201,171,"#ff5f1390"),bs(R,358,462,220,47,"#ff7123cf"),R.save(),R.beginPath(),R.moveTo(286,135),R.lineTo(305,233),R.lineTo(305,360),R.lineTo(580,360),R.lineTo(580,135),R.clip(),I(295,199,187,110,-.11),R.restore()):U===o?(I(116,139,135,51,-1.62),I(140,139,124,51,-1.52)):U===e?(I(122,221,78,27,1.62),I(134,221,72,27,1.52)):(bs(R,216,160,178,105,"#ff6c277d"),bs(R,264,304,159,27,"#f0471255"),R.save(),R.globalCompositeOperation="lighter",I(230,156,167,100,.055),I(180,160,189,110,.385),R.restore()),R.globalAlpha=1}f()}return{start:d,clear:p,shift(g){let _=performance.now();d(null,()=>(performance.now()-_)/1e3,g)}}}function A0(i,t){let e=t.sampleRate,n=Math.round(2.94*e),s=Math.round(.09*e),r=Math.round(1.8*e),o=i.createBuffer(t.numberOfChannels,r,e);for(let a=0;a<o.numberOfChannels;a++){let c=t.getChannelData(a),l=o.getChannelData(a);l.set(c.subarray(n,n+r));for(let h=0;h<s;h++){let u=h/s;l[h]=c[n+r+h]*(1-u)+l[h]*u}}return o}function C0(i,t){let e=i.createBufferSource(),n=i.createBiquadFilter(),s=i.createGain();return e.buffer=t,e.loop=!0,s.gain.value=0,e.connect(n).connect(s).connect(i.destination),e.start(),e.onended=()=>{e.disconnect(),n.disconnect(),s.disconnect()},{rev(r,o,a){let c=i.currentTime;e.playbackRate.setTargetAtTime(.65+r/2110,c,.029),n.frequency.setTargetAtTime(760+r*.94,c,.04),s.gain.setTargetAtTime((1.35+o*3.9)*Math.min(1,o*15)*(a?.14:1),c,a?.009:.044)},stop(){let r=i.currentTime;s.gain.setTargetAtTime(0,r,.012),e.stop(r+.08)}}}function Cu(i,t){let e=[.19,.37,.61,.85,1],n=Object.fromEntries(["ascent","drive"].map(x=>[x,document.querySelector("#"+x+" .tach")])),s,r,o=0,a=0,c=0,l=0,h=0,u=0,p=-1/0,d,g,_=!1;function m(x){let T=n[s];T.firstElementChild.textContent="G"+(u+1),T.lastElementChild.textContent=Math.round(x/10)*10+" RPM",T.style.setProperty("--rpm",x/8e3)}function f(){g?.stop(),g=null}function M(){cancelAnimationFrame(o),o=c=l=h=u=0,p=-1/0,f(),s&&m(950)}function E(x){let T=Math.min(.12,Math.max(.001,(x-a)/1e3));if(a=x,h=h*Math.exp(-T/.21)+c/.21,c=0,l+=(Math.min(1,h/2.65)-l)*(1-Math.exp(-T/.065)),l<.006&&h<.01||document.hidden)return M();let w=u;x-p>220&&(u<e.length-1&&l>e[u]?w++:u&&l<e[u-1]*.67&&w--),w!==u&&(_=w>u,u=w,p=x,l>.055&&i.shift(s));let U=_?.32*Math.max(0,1-(x-p)/180):0,R=950+Math.min(1,l/e[u],1-U)*6900;m(R);let y=t();y&&!g&&(d??=A0(y.ctx,y.clip),g=C0(y.ctx,d)),g?.rev(R,l,x-p<67),o=requestAnimationFrame(E)}return{get onRoad(){return!!s},stop:M,silence:f,update(x,T,w){if(x!==s&&(M(),s=x,r=T),!s)return;let U=Math.abs(T-r)/w;r=T,!(!U||U>.85||document.hidden)&&(c+=U,o||(a=performance.now(),o=requestAnimationFrame(E)))}}}var oc=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ru(i){let t=document.querySelector("#audio"),e=document.querySelector("#introSound"),n=document.querySelector(".lamps"),s=document.querySelector("#siteSound"),r=Au(i),o,a,c,l=!1,h=!1,u=0,p,d=0,g=!1,_=!1,m=null,f=()=>!l&&o?.state==="running",M=Cu(r,()=>f()&&a&&!c?{ctx:o,clip:a}:null),E=matchMedia("(hover:hover) and (pointer:fine)"),x=()=>document.querySelector("#studio").getAttribute("aria-hidden")!=="true"&&document.querySelector(".movie").getBoundingClientRect().bottom>0;function T(){let D=f(),K=!!o&&!l&&!D;s.setAttribute("aria-pressed",!!D),s.classList.toggle("waiting",K),s.title=D?"Mute all sounds":K?E.matches?"Press Enter for sound":"Tap for sound":"Enable sound",s.setAttribute("aria-label",s.title),p?.(D&&!document.hidden),t.classList.toggle("prompt",!D&&!h&&!l),e.setAttribute("aria-pressed",!!D);let B=K&&E.matches?"Start V12 \xB7 Enter":"Start V12";e.querySelector("span").textContent=D?"Mute startup":B,t.setAttribute("aria-pressed",!!c),t.querySelector("span").textContent=c?"Mute sound":h?"Replay V12":B}async function w(){try{o=new AudioContext,o.onstatechange=()=>{T(),C()};let D=B=>o.decodeAudioData(Uint8Array.from(atob(B.split(",")[1]),$=>$.charCodeAt(0)).buffer);a=await D(Eu),C();let K=await D(Tu).catch(()=>null);K&&(p=wu(o,K,()=>!l&&o.state==="running"&&o.currentTime>d&&!M.onRoad&&!document.hidden&&!document.documentElement.classList.contains("opening")))}catch{e.hidden=t.hidden=s.hidden=!0}T()}let U=w();function R(D,K){n.style.setProperty("--shade",1-D),n.style.setProperty("--bloom",K)}function y(D,K){cancelAnimationFrame(u);function B(){let $=D();if($>=1.72||i.matches||document.hidden){R(1,.19);return}let ot=K?1-oc(-.04,.23,$):0,ft=oc(.36,.76,$);R(ot+ft,.19*ot+ft*(.93-.74*oc(.8,1.65,$))),u=requestAnimationFrame(B)}B()}function S(){M.stop(),r.clear(),I()}function I(){if(!c)return;let{source:D,gain:K}=c;c=null,K.gain.setTargetAtTime(0,o.currentTime,.012),D.stop(o.currentTime+.07),T()}function F(D,K=0,B=!1){if(document.hidden)return;let $=D?.025:Math.max(.005,.19-K);if(!B&&a&&f()){S();let ot=o.createBufferSource(),ft=o.createGain();ot.buffer=a,ft.gain.value=.82,ot.connect(ft).connect(o.destination),c={source:ot,gain:ft},ot.onended=()=>{ot.disconnect(),ft.disconnect(),c?.source===ot&&(c=null,T())};let wt=o.currentTime+$;d=wt+.95,ot.start(wt),h=!0,_=!1,T();let Ft=()=>o.currentTime-wt-(o.outputLatency||0);y(Ft,D),r.start(a,Ft)}else{let ot=performance.now()/1e3+$,ft=()=>performance.now()/1e3-ot;y(ft,D),r.start(a,ft)}}function H(){l=!0,_=!1,M.silence(),I(),T()}function G(){return l=!1,o.resume().catch(()=>{})}function C(){if(!_||h||!g||!f()||!a||document.hidden||(_=!1,!x()))return;let D=m===null?1/0:(performance.now()-m)/1e3;F(D>.19,D)}function k(D){if(!(l||h||!x())){if(document.hidden){_=!0;return}_=!0,m=D?performance.now():null,o&&o.state!=="running"&&o.resume().then(C).catch(()=>{}),C()}}e.onclick=s.onclick=async()=>{if(o){if(f())return H();await Promise.all([G(),U]),T(),g&&!h&&f()&&x()&&F(!0)}},t.onclick=async()=>{if(c)return H();o&&(_=!1,await Promise.all([U,G()]),f()&&F(!0))};function W(D){!o||l||f()||D.target.closest?.("#audio,#introSound,#siteSound,a[target]")||D.type==="keydown"&&(D.repeat||D.ctrlKey||D.altKey||D.metaKey||D.key==="Escape")||D.type==="pointerdown"&&D.pointerType==="touch"||G().then(C)}for(let D of["pointerdown","touchend","keydown"])window.addEventListener(D,W,{passive:!0,capture:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?S():_&&k(!1),T()}),window.addEventListener("pagehide",S),{ready:U,drive(D,K,B){D&&!M.onRoad&&(_=!1,S()),M.update(D,K,B)},reveal(){g||h||(g=!0,k(!0),h||F(!1,0,!0))},skip(){g=!0,(!location.hash||location.hash==="#overview")&&scrollY<innerHeight*.4&&k(!1)}}}var di=[["Porsche",[["u6BPMXgURuI","https://unsplash.com/photos/gray-porsche-car-on-road-u6BPMXgURuI","Gabriel Gurrola","Rain on the street, brake lights reflected in the asphalt"],["MPdl02hySb0","https://unsplash.com/photos/grey-sports-car-driving-on-road-MPdl02hySb0","Kahl Orr","Silver coupe in profile against a blurred tree line"],["aLhce55lLPk","https://unsplash.com/photos/a-silver-sports-car-parked-on-a-dirt-road-aLhce55lLPk","Philip Blank","Rear wing and silver bodywork at dusk"]]],["Ferrari",[["h5gJSIV6I-U","https://unsplash.com/photos/a-red-sports-car-in-a-dimly-lit-room-h5gJSIV6I-U","Adrian Newell","SF90 beneath a single red ceiling light"],["7nn15fCDL4w","https://unsplash.com/photos/red-ferrari-458-italia-7nn15fCDL4w","Viktor Theo","Rain beading on a red headlamp surround"],["3akA0XDg1_g","https://unsplash.com/photos/red-ferrari-car-3akA0XDg1_g","Matt Antonioli","Red nose framed by a timber wall"],["GgNws7w-W-k","https://unsplash.com/photos/red-ferrari-458-italia-parked-near-white-and-gray-concrete-building-during-night-time-GgNws7w-W-k","Leon Seibert","Side profile against illuminated city billboards"]]],["BMW",[["Gj65Pxd3IVo","https://unsplash.com/photos/a-car-is-shown-with-its-lights-on-in-the-dark-Gj65Pxd3IVo","Volodymyr Proskurovskyi","Headlights glowing pink against a dark city street"],["4FLcHZw0YNY","https://unsplash.com/photos/white-bmw-m-3-on-road-during-night-time-4FLcHZw0YNY","Felix","White coupe beside a yellow car at a city crossing"],["OMKAtAdhjkA","https://unsplash.com/photos/a-car-in-the-dark-with-its-headlights-on-OMKAtAdhjkA","Mathew Antony","Two amber light signatures in silhouette"]]],["Lamborghini",[["C4QtfuEJMFU","https://unsplash.com/photos/green-and-black-lamborghini-aventador-C4QtfuEJMFU","Justus Menke","Green bodywork and bronze wheels under a spotlight"],["2wmZMhJGCr8","https://unsplash.com/photos/two-men-driving-white-lamborghini-huracan-spyder-during-daytime-2wmZMhJGCr8","Spencer Davis","White convertible in motion on the open road"]]],["McLaren",[["34gz1jYgVLM","https://unsplash.com/photos/black-luxury-car-34gz1jYgVLM","Spencer Davis","Rear wing and yellow accents beside the pit wall"],["OVV7Zww0djk","https://unsplash.com/photos/an-orange-sports-car-in-a-dark-room-OVV7Zww0djk","Franco Debartolo","Orange fender and a front wheel picked out by light"],["GMuE-6IPPIo","https://unsplash.com/photos/a-couple-of-cars-parked-on-a-road-with-a-bridge-in-the-background-GMuE-6IPPIo","Luukas Ruus","Blue McLaren beside a lime Audi on the tarmac"]]],["Audi",[["sMYh2NynuK0","https://unsplash.com/photos/a-red-sports-car-parked-on-the-side-of-a-road-sMYh2NynuK0","serjan midili","Red R8 framed by trees on a forest road"],["w6U167aMxCs","https://unsplash.com/photos/white-audi-r8-coupe-w6U167aMxCs","Axel Eres","White R8 seen from the front quarter"]]]];var et=i=>document.querySelector(i),An=i=>[...document.querySelectorAll(i)],ee=matchMedia("(prefers-reduced-motion: reduce)"),Nu=Ru(ee),U0=bu(ee,Nu),$n=i=>Math.min(1,Math.max(0,i)),Jt=(i,t,e)=>{let n=$n((e-i)/(t-i));return n*n*(3-2*n)},ws=(i,t,e,n,s="")=>{let r=document.createElement("button");return r.className=s,r.textContent=t,r.setAttribute("aria-label",e),r.onclick=n,i.append(r),r},an=i=>String(i).padStart(2,"0"),He,cc=!1,on=null,Ni=0,Ve=0,gr=null,hc=0,xn=0,Ts=0,Le=et("#model"),me=et(".movie"),Bi=et(".stage"),ki=et("#anatomy"),uc=et("#tags"),Bu=[["Glass canopy","The dark canopy wraps around the cabin. Two red buttresses carry the roofline back over the engine."],["Bodywork","A raised shoulder curves into the side intake, leaving a deep channel to feed the rear-mounted radiators."],["V12 engine","Six cylinders on either side of the crankshaft. Twelve individual intakes sit just behind the two seats."],["Forged wheels","Five split spokes frame each brake disc. Change the metal finish and caliper colour in the atelier."],["Carbon floor","A flat centre section flows into fins at the rear. The diffuser lets the air beneath the car expand as it leaves."],["Titanium exhaust","Two banks of pipes run to a pair of high central outlets, leaving room underneath for the diffuser."]];function dc(i,t=!0){et("#story").textContent=Bu[i][1];for(let e of["#tags","#parts"])[...et(e).children].forEach((n,s)=>{n.setAttribute("aria-pressed",i===s),n.classList.toggle("on",i===s)});t&&((on??_c(gc())>.5)===!1&&(on=!0,zu()),Ve=[-.36,-.66,.39,-.13,-.28,1.13][i],Je())}Bu.forEach(([i],t)=>{let e=ws(et("#parts"),i,i,()=>dc(t));e.innerHTML="<span>"+an(t+1)+"</span>"+i,ws(uc,an(t+1),i,()=>dc(t),"tag")});dc(2,!1);var fi=[["Paint",[["Rosso Corsa","#c00619"],["Blu Notte","#124ebd"],["Verde Bosco","#00654c"],["Giallo","#ffad05"],["Perla","#e7e6e1"],["Nero","#161618"]]],["Wheels",[["Bronze","#b49570"],["Titanium","#c0c5ce"],["Graphite","#414147"]]],["Calipers",[["Rosso","#ed112a"],["Giallo","#ffa600"],["Azzurro","#198dff"],["Carbon","#292931"]]],["Lights",[["Ice white","#eefaff"],["Amber","#ffae29"],["Off","#222223"]]],["Interior",[["Nero","#212126"],["Bordeaux","#721722"],["Cuoio","#b46331"],["Avorio","#dac5a7"]]]],qn=fi.map(()=>0),Xn=0;try{let i=JSON.parse(localStorage.getItem("veloce-build-v1"));qn=fi.map(([,t],e)=>Number.isInteger(i?.[e])&&t[i[e]]?i[e]:0)}catch{}var Ze=i=>fi[i][1][qn[i]],Ev=et(".shop"),xr=et(".workshop"),Uu=et("#finishWord");function fc(i){Xn=i,Ts=0,Ve=[.34,.63,.55,-.56,0][i],i===4&&(Ni=0),Pa()}fi.forEach(([i,t],e)=>{let n=ws(et("#categories"),i,i,()=>fc(e));n.setAttribute("role","tab"),n.id="option-"+e,n.setAttribute("aria-controls","palette-"+e),n.onkeydown=r=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(r.key))return;r.preventDefault(),r.stopPropagation();let o=fi.length,a=r.key==="Home"?0:r.key==="End"?o-1:(e+o+(r.key==="ArrowRight"?1:-1))%o;fc(a),et("#categories").children[a].focus()};let s=document.createElement("div");s.id="palette-"+e,s.setAttribute("role","tabpanel"),s.className="palette",s.setAttribute("aria-labelledby",n.id),et("#choices").append(s),t.forEach(([r,o],a)=>{let c=ws(s,"",i+" \u2014 "+r,()=>{qn[e]=a,e===0&&He&&!ee.matches&&(Ve=.34,Ts=performance.now()),e===2&&(Ve=.55),e===3&&(Ve=-.56),Pa()},"sample");c.innerHTML="<b>"+an(a+1)+"</b><span>"+r+"</span><i></i>",c.title=r,c.style.setProperty("--c",o)})});function Pa(){An("#choices>div").forEach((e,n)=>{let s=Xn===n,r=et("#categories").children[n];r.tabIndex=s?0:-1,r.setAttribute("aria-selected",s),e.hidden=!s,Array.from(e.children).forEach((o,a)=>o.setAttribute("aria-pressed",qn[n]===a))});let[i,t]=Ze(Xn);et("#finishName").textContent=i,et("#finishCount").textContent=cc?"[ Still ]":"[ "+an(qn[Xn]+1)+" / "+an(fi[Xn][1].length)+" ]",Uu.textContent=i,Uu.classList.toggle("wide",i.length>8),xr.classList.toggle("cabin",Xn===4),xr.style.setProperty("--room",Xn===4?t:Ze(0)[1]),document.documentElement.style.setProperty("--paint",Ze(0)[1]),He?[He.model.paint,He.model.rim,He.model.brake,He.model.lamp,He.model.leather].forEach((e,n)=>e.color.set(Ze(n)[1])):et("#poster img").style.filter=["none","hue-rotate(225deg)","hue-rotate(154deg)","hue-rotate(54deg)","grayscale(1) brightness(1.7)","grayscale(1) brightness(.6)"][qn[0]];try{localStorage.setItem("veloce-build-v1",JSON.stringify(qn))}catch{}Je()}et("#reset").onclick=()=>{qn=fi.map(()=>0),fc(0)};function Ou(){if(!(He||cc)){try{He=gu(Le)}catch(i){cc=!0,console.warn("3D viewer unavailable.",i),et("#poster").hidden=!1,Le.hidden=!0,et(".rotate").hidden=!0,et(".tech small").textContent="Engineering \xB7 Still preview",et("#finishCount").title="Paint preview only. All options are saved on your card.",et("#assemble").hidden=!0}Pa()}}function gc(){return $n(-ki.getBoundingClientRect().top/(ki.offsetHeight-me.offsetHeight))}var _c=i=>Jt(.01,.2,i)*(1-Jt(.39,.55,i)),zu=()=>et("#assemble").innerHTML=on?"Assemble car <span>+</span>":"Separate parts <span>\u2212</span>";et("#assemble").onclick=()=>{on=!(on??_c(gc())>.5),zu(),Je()};var yr=null;Le.onpointerdown=i=>{yr={x:i.clientX,initial:Ve},Le.setPointerCapture(i.pointerId)};Le.onpointermove=i=>{yr&&(Ve=yr.initial-(i.clientX-yr.x)*.012,Je())};Le.onlostpointercapture=()=>yr=null;Le.onkeydown=i=>{["ArrowLeft","ArrowRight"].includes(i.key)&&(Ve+=i.key==="ArrowLeft"?-.32:.32,Je())};An(".rotate button").forEach((i,t)=>i.onclick=()=>{Ve+=t?.52:-.52,Je()});var Es=et("#flow"),Se=Es.getContext("2d");function I0(i,t){let e=i>.545&&i<.79&&!ee.matches&&t;if(Es.hidden=!e,!e)return;let[n,s]=t,r=Bi.clientWidth,o=Bi.clientHeight;(Es.width!==r*2||Es.height!==o*2)&&(Es.width=r*2,Es.height=o*2,Se.scale(2,2)),Se.clearRect(0,0,r,o);let a=$n((i-.545)/.245),c=s*Jt(0,.19,a),l=s*Jt(.72,.88,a),h=Math.min(19,r*.023)*Jt(.01,.12,a)*(1-Jt(.8,.9,a)),u=Ze(0)[1],p=Se.createLinearGradient(n-h,0,n+h,0);if([[0,"#240509"],[.13,u],[.22,"#ffe9e0"],[.31,u],[.7,u],[.91,"#251624"],[1,u]].forEach(([d,g])=>p.addColorStop(d,g)),Se.fillStyle=p,h>0){Se.beginPath();for(let d of[-1,1])for(let g=0;g<=64;g++){let _=d===1?1-g/64:g/64,m=(1-.44*_+.056*Math.sin(24*_-45*a)+.62*_**12)*h;Se.lineTo(n+d*m+h*.11*Math.sin(_*18-a*33),l+_*(c-l))}Se.fill()}if(!(a<.17)){Se.save(),Se.translate(n,s),Se.scale(1,.34),Se.globalAlpha=1-Jt(.7,1,a);for(let d=0;d<5;d++){let g=(a*4+d*.2)%1;Se.beginPath();for(let _=0;_<=145;_++){let m=Math.PI*2*_/145,f=(1+.054*Math.sin(m*7+a*31)+.03*Math.cos(m*11))*g*Math.min(118,r*.16);Se.lineTo(Math.cos(m)*f,Math.sin(m)*f)}Se.strokeStyle=d%2?"#ffffff7a":u,Se.lineWidth=8*(1-g),Se.stroke()}Se.restore()}}function ac(i,t,e){if(ee.matches&&(t=+(t>.5)),i.style.visibility=t===0?"hidden":"visible",t===0||t===1){i.style.clipPath=t?"none":"inset(50%)";return}let n=134*t;i.style.clipPath=e===0?`inset(${(1-t)*31}% 0 ${(1-t)*69}% 0)`:e>0?`polygon(0 0,${n}% 0,${n-34}% 100%,0 100%)`:`polygon(${134-n}% 0,100% 0,100% 100%,${100-n}% 100%)`}var Aa;function ku(i){Aa||(Ou(),Aa=Mu(He)),Aa(i,me.clientWidth,me.clientHeight,ee.matches,qn.join(","),Ze(3)[1])}var Ca=[0,.356,.674,.96],wa=An(".movie .scene"),Iu=et("#shot"),P0=et("#overview"),Pu=et("#gallery"),Du=et(".rail"),Yn,Lu=0;function D0(i,t){let e=i-Yn,n=Math.min(52,Math.max(1,t-Lu));return Lu=t,Yn===void 0||ee.matches||vr||Math.abs(e)>.24||Math.abs(e)<25e-5?Yn=i:(Yn+=e*(1-Math.exp(-n/72)),Je()),Yn}function L0(i){let t=Jt(.069,.193,i),e=Jt(.5,.616,i),n=Jt(.764,.886,i),s=ee.matches;ac(wa[1],t,1),ac(wa[2],e,0),ac(wa[3],n,-1);let r=.5;xn=n>r?3:e>r?2:t>r?1:0,Iu.textContent!==an(xn+1)&&(Iu.textContent=an(xn+1)),me.style.setProperty("--distance",i),wa.forEach((p,d)=>{let g=String(d!==xn);p.getAttribute("aria-hidden")!==g&&p.setAttribute("aria-hidden",g)});let o=$n((i-.145)/.405);t>0&&e<1&&ku(o);let a=s?0:$n(i/.193),c=a*(.48+.52*a),l=matchMedia("(max-aspect-ratio:4/5)").matches;me.style.setProperty("--launch",c),me.style.setProperty("--drift",l?"0vw":-10*c+"vw");let h=Jt(.53,.84,i),u=Jt(.77,1,i);me.style.setProperty("--depth",u),me.style.setProperty("--focus",h),me.style.setProperty("--bank",(s?0:Math.sin(o*2*Math.PI)*2.7)+"deg"),me.style.setProperty("--cockpit",s?1:1.04+.26*h),me.style.setProperty("--rev",(s?0:22+170*h-74*Jt(.713,.773,i))+"deg"),me.style.setProperty("--summit",s?1:1.05+.36*(1-u))}function xc(i){window.scrollTo({top:i,behavior:ee.matches?"instant":"smooth"})}var vr=0;function Hu(){cancelAnimationFrame(vr),vr=0}for(let i of["wheel","touchstart","keydown","pointerdown","resize"])window.addEventListener(i,Hu,{passive:!0,capture:!0});function Sr(i){Hu();let t=scrollY,e=performance.now(),n=Ca[(i+Ca.length)%Ca.length]*(et("#overview").offsetHeight-me.offsetHeight);if(ee.matches||Math.abs(n-t)>me.offsetHeight*2.2)return xc(n);let s=Math.min(1650,750+Math.abs(n-t)/me.offsetHeight*540);function r(o){let a=$n((o-e)/s);window.scrollTo({top:t+(n-t)*Jt(0,1,a),behavior:"instant"}),vr=a<1?requestAnimationFrame(r):0}vr=requestAnimationFrame(r)}et(".filmbar .prev").onclick=()=>Sr(xn-1);et(".nextBtn").onclick=()=>Sr(xn+1);et(".scroll").onclick=()=>xn===Ca.length-1?xc(ki.offsetTop):Sr(xn+1);function yc(i){et("#nav").classList.toggle("open",i),et(".menu").setAttribute("aria-expanded",i)}et(".menu").onclick=()=>yc(!et("#nav").classList.contains("open"));document.addEventListener("click",i=>{i.target.closest(".menu")||yc(!1)});An('a[href^="#"]').forEach(i=>i.addEventListener("click",t=>{t.preventDefault();let e=i.getAttribute("href");e==="#anatomy"&&(on=null),history.replaceState(null,"",e),xc(et(e).getBoundingClientRect().top+scrollY+(e==="#anatomy"?(ki.offsetHeight-me.offsetHeight)*.244:0))}));location.hash==="#anatomy"&&(on=!0);var Li=0,Wn=et("#drive"),Fu,F0=matchMedia("(max-width:840px),(max-aspect-ratio:11/10)"),lc=matchMedia("(max-height:540px) and (min-aspect-ratio:11/10)");function N0(i,t){let e=F0.matches&&!lc.matches,n=et("header").offsetHeight,s=e?0:lc.matches?.38:.31,r=e?n+.06*i:n,o=e?.43*i:i-n,a=xr.getBoundingClientRect().top,c=et(".shopbar").getBoundingClientRect().bottom-a+(lc.matches?0:i*.015),l=et(".finishBar").getBoundingClientRect().top-a-i*.023,h=(u,p)=>u+(p-u)*t;Bi.style.width=100-100*s*(1-t)+"%",Bi.style.height=h(o,l-c)+"px",Bi.style.top=h(r,c)+"px",xr.style.setProperty("--atelier",t),xr.classList.toggle("configuring",t>.5)}function Je(){hc||(hc=requestAnimationFrame(B0))}function B0(i){hc=0;let t=scrollY,e=me.offsetHeight,n=P0.offsetHeight-e,s=gc(),r=Pu.offsetTop-t;r<e&&r>-Pu.offsetHeight&&(Du.style.setProperty("--spread",ee.matches?1:Jt(.72,.04,r/e)),Du.style.setProperty("--lift",ee.matches?0:Math.max(-1,Math.min(1,r/e*1.8)))),et("#progress").style.transform="scaleX("+$n(t/(document.documentElement.scrollHeight-innerHeight))+")",t<=n+e?L0(D0($n(t/n),i)):Yn=void 0;let o=Yn>.145&&Yn<.55,a=t>=Wn.offsetTop&&t<Wn.offsetTop+Wn.offsetHeight-e;Nu.drive(o?"ascent":a?"drive":null,o?Yn*n:t,e),et("header").classList.toggle("solid",t>n+e*.25||xn>0);let c=t<ki.offsetTop-e*.4?0:r<e*.46?5:t>et("#circuit").offsetTop-e*.46?4:t>Wn.offsetTop-e*.46?3:s>.67?2:1;if(An("#nav a").forEach((x,T)=>x.classList.toggle("active",c===T)),t<ki.offsetTop-e*1.2||t>et("#circuit").offsetTop||(Ou(),t>Wn.offsetTop-1.1*e&&(Fu??=vu(Wn,He),Fu($n((t-Wn.offsetTop)/(Wn.offsetHeight-e||1)),Ze(0)[0],Ze(3)[1],ee.matches),t>=Wn.offsetTop)))return;s>.44&&(on=null);let l=on===null?_c(s):+on;on===null&&et("#assemble").textContent.startsWith("Assemble")!==l>.5&&(et("#assemble").innerHTML=l>.5?"Assemble car <span>+</span>":"Separate parts <span>\u2212</span>"),(gr===null||gr<.5)&&s>=.5&&(Ve=[.34,.63,.55,-.56,0][Xn]),gr!==null&&gr>=.5&&s<.5&&(Ve=0);let h=ee.matches?+(s>.77):Jt(.713,.86,s);N0(e,h),ee.matches?(Ni=Ve,Li=+(l>.5)):(Ni+=(Ve-Ni)*.17,Li=on===null?l:Li+(l-Li)*.17,(Math.abs(Ni-Ve)>.001||Math.abs(l-Li)>.001)&&Je());let u=Jt(.45,.55,s)*(1-Jt(.75,.88,s)),p=1-Jt(.41,.53,s)+Jt(.585,.78,s),d=ee.matches?-.6:-.77+Jt(0,.22,s)*.45+Jt(.31,.55,s)*.11-Jt(.7,.93,s)*.47,g=s;if(Ts){let x=(performance.now()-Ts)/1470;s<.8||x>=1||ee.matches?Ts=0:(g=.545+x*.245,p=Jt(.585,.78,g),u=Jt(0,.19,x)*(1-Jt(.72,1,x)),Je())}let _=d+Ni*(1-u),m=h>.9&&Xn===4,f=He?.draw(m?Ni:_,Li,p,u,h,m);if(f){let x=[];f.pins.forEach(([T,w],U)=>{let R=uc.children[U];for(T=Math.max(22,Math.min(Bi.clientWidth-22,T)),w=Math.max(22,Math.min(Bi.clientHeight-45,w));x.some(([y,S])=>Math.hypot(y-T,S-w)<35);)w-=34;x.push([T,w]),R.style.left=T+"px",R.style.top=w+"px"})}uc.hidden=!f||Li<.45||s>.45,I0(g,f?.pour);let M=1-Jt(.415,.525,s),E=Jt(.765,.86,s);for(let[x,T]of[[".tech",M],[".shop",E],[".pourTitle",(1-M)*(1-Jt(.71,.764,s))]]){let w=et(x);w.style.opacity=T,w.inert=T<.5,w.style.visibility=T===0?"hidden":"visible"}et(".rotate").style.visibility=u>.08?"hidden":"visible",et(".workshop").classList.toggle("finished",s>.74),gr=s}addEventListener("scroll",Je,{passive:!0});addEventListener("resize",Je);ee.addEventListener("change",Je);Pa();window.addEventListener("load",async()=>{await U0;let i=()=>{!Aa&&!ee.matches&&scrollY<me.offsetHeight&&ku(0)};window.requestIdleCallback?requestIdleCallback(i,{timeout:1500}):setTimeout(i,400)});var Fi;et("#save").onclick=()=>{let i=fi.map(([n],s)=>[n,Ze(s)[0]]);et("#summary").innerHTML=i.map(([n,s])=>'<div class="row"><span>'+n+"</span>"+s+"</div>").join("");let t=et("#render");t.classList.remove("complete"),et("#summary").hidden=!1,et("#saveTip").hidden=!0,Fi=document.createElement("canvas"),Fi.width=1400,Fi.height=1340;let e=Fi.getContext("2d");if(e.fillStyle="#151519",e.fillRect(0,0,Fi.width,Fi.height),e.fillStyle="#f6f4ed",e.font="600 62px Space",e.fillText("V \xC9 L O C E   /   V12",68,102),e.fillStyle=Ze(0)[1],e.fillRect(70,145,1260,6),He){Ts=0,He.draw(-.57,0,1,0,1);let n=Math.min(Le.height,Le.width*.52),s=Math.min(Le.width,Le.height*2),r=document.createElement("canvas");r.width=s,r.height=n,r.getContext("2d").drawImage(Le,(Le.width-s)/2,(Le.height-n)/2,s,n,0,0,s,n),t.src=r.toDataURL();let o=Math.min(1340/s,638/n);e.drawImage(r,700-s*o/2,475-n*o/2,s*o,n*o),Je()}else t.hidden=!0,e.fillStyle=Ze(0)[1],e.fillRect(70,200,1260,520);i.forEach(([n,s],r)=>{let o=r%2?748:70,a=838+130*Math.floor(r/2);e.fillStyle="#aaa",e.font="400 23px Azeret",e.fillText(n.toUpperCase(),o,a),e.fillStyle="white",e.font="500 44px Inter",e.fillText(s,o,a+56),e.fillStyle=Ze(r)[1],e.fillRect(o+446,a-13,60,62),e.strokeStyle="#ffffff47",e.strokeRect(o+446,a-13,60,62)}),e.fillStyle="#aaa",e.font="500 22px Space",e.fillText("THE FABRI    /    INDEPENDENT CONCEPT                           THEFABRI.ONLINE",70,1280),et("#download").download="Veloce-V12-"+Ze(0)[0].replaceAll(" ","-")+".png",et("#download").href=Fi.toDataURL("image/png"),et("#build").showModal()};et("#download").onclick=()=>{let i=et("#render");i.src=et("#download").href,i.hidden=!1,i.classList.add("complete"),et("#summary").hidden=!0,et("#saveTip").hidden=!1};var _n=0,ke=0,Ia=i=>"assets/gallery-"+i+".webp",Oi=et("#light"),_r=et("#large"),As=et("#playback"),Ra=di.flatMap(([i,t])=>t.map(e=>[i,e])),O0=Ra.length,zi=!1,Zn=!1,pc=[],wn=null,Mr=null,Ua=0;function Cs(i){let t=_n;_n=(i+di.length)%di.length,An(".card").forEach((e,n)=>{let s=(n-_n+9)%6-3;e.style.setProperty("--pos",s),e.classList.toggle("current",!s),e.inert=Math.abs(s)>1,e.style.visibility=Math.abs(s)>1?"hidden":"visible",et("#dots").children[n].setAttribute("aria-pressed",n===_n),!s&&t!==_n&&!ee.matches&&e.querySelector("img").animate([{transform:"scale(1.17)",filter:"blur(4px)"},{transform:"scale(1.025)",filter:"blur(0)",offset:.58},{transform:"scale(1)"}],{duration:830,easing:"cubic-bezier(.12,.48,.24,1)"})})}function Vu(){++Ua,wn&&(wn.onfinish=null,wn.cancel(),wn=null),Mr?.cancel(),Mr=null}function br(i){Zn=i,As.textContent=i?"Pause":"Resume",i||(Mr?.cancel(),Mr=null),wn&&(i?wn.play():wn.pause())}function Hi(i){Vu();let[t,e]=di[_n],n=zi?O0:e.length;ke=(i+n)%n;let[s,[r,o,a,c]]=zi?pc[ke]:[t,e[ke]];_r.src=Ia(r),_r.alt=s+" \u2014 "+c,et("#marque").textContent=s+"  /  "+an(ke+1)+" of "+an(n);let l=et("#credit");if(l.href=o,l.textContent=a+" \u2197",l.setAttribute("aria-label","Original by "+a+" on Unsplash"),Oi.open||Oi.showModal(),!zi)return;let h=Ua,u=et(".reelTrack i");u.style.transform="scaleX("+ke/n+")";let p=new Image;ke+1<n&&(p.src=Ia(pc[ke+1][1][0])),_r.decode().catch(()=>{}).then(()=>{if(h!==Ua||!Oi.open)return;let d=ee.matches?3e3:ke%3===0?2150:1600,g=ke===n-1;if(Zn&&!ee.matches){let _=g?"scale(1)":"scale(1.13)";Mr=_r.animate([{transform:"scale(1.21)",filter:"blur(5px)",easing:"cubic-bezier(.14,.74,.2,1)"},{transform:"scale(1.045)",filter:"blur(0)",offset:.24},{transform:"scale(1)",filter:"blur(0)",offset:.89,easing:"ease-in"},{transform:_,filter:g?"blur(0)":"blur(3px)"}],{duration:d,fill:"both"})}wn=u.animate([{transform:"scaleX("+ke/n+")"},{transform:"scaleX("+(ke+1)/n+")"}],{duration:d,fill:"forwards"}),wn.onfinish=()=>{h===Ua&&(g?(Zn=!1,As.textContent="Replay"):Hi(ke+1))},br(Zn)})}function vc(i){zi&&br(!1),Hi(ke+i)}et("#watch").onclick=()=>{let i=Ra.findIndex(([t])=>t===di[_n][0]);pc=Ra.slice(i).concat(Ra.slice(0,i)),zi=!0,Zn=!0,As.hidden=!1,As.textContent="Pause",Oi.classList.add("reel"),Hi(0)};As.onclick=()=>{wn?.playState==="finished"?(Zn=!0,Hi(0)):br(!Zn)};Oi.addEventListener("close",()=>{Vu(),zi=!1,Zn=!1,As.hidden=!0,Oi.classList.remove("reel")});document.addEventListener("visibilitychange",()=>{document.hidden&&Zn&&br(!1)});ee.addEventListener("change",()=>{zi&&(br(!1),Hi(ke))});var mc=!1;di.forEach(([i,t],e)=>{let n=ws(et(".rail"),"",i,()=>{mc||(e===_n?Hi(0):Cs(e))},"card");n.innerHTML='<span class="print"><img loading="lazy" decoding="async" draggable="false" alt="" src="'+Ia(t[0][0])+'"><span class="label">'+i+"<i>"+an(t.length)+" PHOTOS \u2197</i></span></span>",ws(et("#dots"),"",i,()=>Cs(e))});Cs(0);Su(di,Ia,ee);An(".gallerynav .circle").forEach((i,t)=>i.onclick=()=>Cs(_n+2*t-1));et("#openPhoto").onclick=()=>Hi(0);An("#light .arrows .circle").forEach((i,t)=>i.onclick=()=>vc(2*t-1));function Mc(i,t){let e=null;i.onpointerdown=n=>{mc=!1,e=[n.clientX,n.clientY]},i.onpointercancel=()=>e=null,i.onpointerup=n=>{e&&Math.abs(e[0]-n.clientX)>36&&Math.abs(n.clientY-e[1])<70&&(mc=!0,t(Math.sign(e[0]-n.clientX))),e=null}}Mc(et(".rail"),i=>Cs(_n+i));Mc(_r,vc);Mc(me,i=>Sr(xn+i));An("dialog").forEach(i=>{i.querySelector(".close").onclick=()=>i.close(),i.onclick=t=>{if(t.target===i){let e=i.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&i.close()}}});addEventListener("keydown",i=>{if(i.key==="Escape"&&yc(!1),!["ArrowLeft","ArrowRight"].includes(i.key)||i.target===Le)return;let t=i.key==="ArrowLeft"?-1:1;Oi.open?vc(t):et("#build").open||(et("#gallery").getBoundingClientRect().top<innerHeight*.5?Cs(_n+t):scrollY<ki.offsetTop-me.offsetHeight*.5&&Sr(xn+t))});var Er=document.documentElement.style;Er.setProperty("--rise-time",ic.duration+"ms");Er.setProperty("--rise-ease",ic.curve);Er.setProperty("--signature-ease",Di.curve);Er.setProperty("--wave-time",Di.wave+"ms");Er.setProperty("--signature-color",Di.accent);et("#services").textContent=Di.eyebrow;et("#signature").replaceChildren();Di.title.split(" ").forEach((i,t)=>{let e=document.createElement("span");e.textContent=i,e.style.transitionDelay=t*Di.stagger+"ms",et("#signature").append(e)});var z0=et("#circuit");et(".trackIntro h2").innerHTML=rn.heading[0]+"<br>"+rn.heading[1]+"<em>.</em>";var Gu=new IntersectionObserver(i=>{for(let{target:t,isIntersecting:e}of i)e&&(t.classList.add("entered"),Gu.unobserve(t))},{threshold:.2});for(let i of An(".gallerytop h2,.trackIntro h2,#signature"))Gu.observe(i);var Wu=new IntersectionObserver(([i])=>{i.isIntersecting&&(Wu.disconnect(),k0())},{rootMargin:"100% 0px"});Wu.observe(z0);function k0(){let i=et("#route"),t=i.getTotalLength(),e=540,n=Array.from({length:e+1},(m,f)=>i.getPointAtLength(f*t/e)),s=[0];for(let m=1;m<=e;m++){let f=n[Math.max(0,m-5)],M=n[m],E=n[Math.min(e,m+5)],x=Math.atan2(M.y-f.y,M.x-f.x),T=Math.atan2(E.y-M.y,E.x-M.x),w=m===e?0:Math.acos(Math.cos(x-T))/5;s.push(s[m-1]+1+rn.corner*w)}let r=[.186,.42,.647,.833].map((m,f)=>{let M=i.getPointAtLength(t*m),E=document.createElementNS("http://www.w3.org/2000/svg","g");return E.setAttribute("transform","translate("+M.x+" "+M.y+")"),E.innerHTML='<circle r="18"/><text dy="5" text-anchor="middle">'+an(f+1)+"</text>",et("#corners").append(E),[m,E]}),o=et("#lap"),a=et("#tracer"),c=et("#trace"),l=0,h=0,u=0;c.style.strokeDasharray=t;function p(m){let f=Math.min(m/rn.ms,1),M=(1-Math.cos(Math.PI*f))/2*s[e],E=1;for(;E<e&&s[E]<M;)E++;let x=(E-1+(M-s[E-1])/(s[E]-s[E-1]))/e,T=x*t,w=i.getPointAtLength(T);c.style.strokeDashoffset=t-T,a.setAttribute("cx",w.x),a.setAttribute("cy",w.y),a.style.opacity=m===0?0:Math.max(0,1-Math.max(0,(m-rn.ms)/rn.cool))**3,et("#lapProgress").textContent=an(Math.round(x*100))+"%";for(let[U,R]of r)R.classList.toggle("passed",x>=U)}function d(m){u=m-l,p(u),u<rn.ms+rn.cool?h=requestAnimationFrame(d):(h=0,u=0,o.textContent="Replay lap \u21BB")}function g(){if(h){cancelAnimationFrame(h),h=0,o.textContent="Resume lap \u25B7";return}l=performance.now()-u,o.textContent="Pause lap \u2161",h=requestAnimationFrame(d)}p(ee.matches?rn.ms+rn.cool:0);let _=new IntersectionObserver(([m])=>{m.isIntersecting&&(_.disconnect(),!ee.matches&&!h&&!u&&g())},{threshold:rn.threshold});_.observe(et(".track")),o.onclick=()=>{_.disconnect(),g()}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
