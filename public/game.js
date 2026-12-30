(()=>{var Vn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Wg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Xg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x1(){let n=Ha("canvas");return n.style.display="block",n}function tl(...n){let e="THREE."+n.shift();Ga?Ga("log",e,...n):console.log(e,...n)}function _1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=_1(n);let e="THREE."+n.shift();if(Ga)Ga("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=_1(n);let e="THREE."+n.shift();if(Ga)Ga("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pr(...n){let e=n.join(" ");e in Zp||(Zp[e]=!0,Xe(...n))}function v1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Qr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function hf(n,e){return(n%e+e)%e}function Zg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Yg(n,e,t){return n!==e?(t-n)/(e-n):0}function $o(n,e,t){return(1-t)*n+t*e}function Jg(n,e,t,i){return $o(n,e,1-Math.exp(-t*i))}function $g(n,e=1){return e-Math.abs(hf(n,e*2)-e)}function jg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t2(n,e){return n+Math.random()*(e-n)}function n2(n){return n*(.5-Math.random())}function i2(n){n!==void 0&&(Yp=n);let e=Yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r2(n){return n*Jo}function s2(n){return n*Va}function a2(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function o2(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function l2(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function iu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function df(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function c2(){let n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Nt&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(r.r=ka(r.r),r.g=ka(r.g),r.b=ka(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?el:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:e,whitePoint:i,transfer:el,toXYZ:$p,fromXYZ:jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:$p,fromXYZ:jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}function Zr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ka(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function od(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function md(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Os.fromArray(n,s);let o=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function o0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function vc(n,e,t,i,r,s){Da.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Wo.x=s*Da.x-r*Da.y,Wo.y=r*Da.x+s*Da.y):Wo.copy(Da),n.copy(e),n.x+=Wo.x,n.y+=Wo.y,n.applyMatrix4(S1)}function A2(n,e,t,i,r,s,a,o){let l;if(e.side===qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===vs,o),l===null)return null;Ic.copy(o),Ic.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:n}}function Pc(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Mc),n.getVertexAttribute("position",l,wc),n.getVertexAttribute("position",c,Tc);let h=A2(n,e,t,i,Mc,wc,Tc,m0);if(h){let d=new X;Ya.getBarycoord(m0,Mc,wc,Tc,d),r&&(n.getVertexAttribute("uv",o,Ac),n.getVertexAttribute("uv",l,Ec),n.getVertexAttribute("uv",c,Rc),h.uv=new qe().addScaledVector(Ac,d.x).addScaledVector(Ec,d.y).addScaledVector(Rc,d.z)),s&&(n.getVertexAttribute("uv1",o,Ac),n.getVertexAttribute("uv1",l,Ec),n.getVertexAttribute("uv1",c,Rc),h.uv1=new qe().addScaledVector(Ac,d.x).addScaledVector(Ec,d.y).addScaledVector(Rc,d.z)),a&&(n.getVertexAttribute("normal",o,d0),n.getVertexAttribute("normal",l,f0),n.getVertexAttribute("normal",c,p0),h.normal=new X().addScaledVector(d0,d.x).addScaledVector(f0,d.y).addScaledVector(p0,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};Ya.getNormal(Mc,wc,Tc,u.normal),h.face=u,h.barycoord=d}return h}function T0(n,e,t,i,r,s,a){let o=Ld.distanceSqToPoint(n);if(o<t){let l=new X;Ld.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function ff(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}function Qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(R0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(R0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Qs(n[t]);for(let r in i)e[r]=i[r]}return e}function R0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}function Na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function w1(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function L2(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function N2(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=w1(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=L2(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function C0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function I0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function P0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function z0(n,e){return n.distance-e.distance}function zd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)zd(s[a],e,t,!0)}}function xf(n,e,t,i){let r=V2(i);switch(t){case nf:return n*e;case Mh:return n*e/r.components*r.byteLength;case wh:return n*e/r.components*r.byteLength;case bs:return n*e*2/r.components*r.byteLength;case Th:return n*e*2/r.components*r.byteLength;case rf:return n*e*3/r.components*r.byteLength;case Zi:return n*e*4/r.components*r.byteLength;case Ah:return n*e*4/r.components*r.byteLength;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Ih:return Math.max(n,16)*Math.max(e,8)/4;case Eh:case Ch:return Math.max(n,8)*Math.max(e,8)/2;case Ph:case Dh:case Nh:case Fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lh:case Cl:case Uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $h:case jh:case Qh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Il:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V2(n){switch(n){case pi:case jd:return{byteLength:1,components:1};case uo:case Qd:case xr:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case gr:case yh:case ei:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var k0,Bd,B0,Ys,O0,co,vs,qn,sn,Js,ho,bl,Od,Hd,H0,$s,G0,V0,W0,X0,q0,K0,Z0,Y0,Gd,Vd,J0,$0,j0,Q0,e1,t1,n1,i1,r1,Wc,Xc,qc,Ba,Kc,Zc,Yc,Jc,_h,s1,a1,Fr,Wd,Xd,qd,Kd,Zd,Yd,Jd,Rd,o1,$d,$r,ys,Sl,Ml,Yr,Ir,$c,Qt,vh,wl,Xn,l1,jr,pi,jd,Qd,uo,yh,gr,ei,xr,bh,Sh,js,ef,tf,nf,rf,Zi,Dr,Ur,Mh,wh,bs,Th,Ah,Tl,Al,El,Rl,Eh,Rh,Ch,Ih,Ph,Dh,Lh,Nh,Fh,Cl,Uh,zh,kh,Bh,Oh,Hh,Gh,Vh,Wh,Xh,qh,Kh,Zh,Yh,Jh,$h,jh,Qh,eu,tu,Il,nu,jo,jc,Hc,Cd,Id,Pd,Dd,c1,Pl,h1,_r,Wn,Qo,el,Nt,Gc,u1,d1,f1,p1,sf,m1,g1,af,of,lf,cf,Xi,Oa,qg,Zp,Ga,y1,Lr,$n,Yp,Jo,Va,vr,qe,qi,X,ed,Jp,et,td,$p,jp,bt,va,Qc,h2,Wa,u2,id,Qn,Ct,eh,oi,nl,th,st,ya,cr,d2,f2,ls,cc,Mi,Qp,e0,Ki,Xa,p2,t0,ba,Vr,hc,Bo,m2,g2,n0,i0,r0,s0,x2,Sa,rd,sd,ad,Pn,On,_2,qa,b1,hr,ks,Ye,jn,Ka,Za,ur,Wr,ld,Xr,Ma,wa,a0,cd,hd,ud,dd,fd,pd,Ya,Ti,qr,dr,uc,Ta,Aa,Ea,cs,hs,Bs,Oo,dc,fc,Os,v2,Tn,pc,y2,di,ds,Ja,at,b2,Ho,gd,Ai,S2,Wi,xd,Ra,wi,Go,Rr,mc,gc,Ot,il,ai,$a,_d,M2,w2,fr,T2,pr,fs,Ca,Vo,Ia,Pa,Da,Wo,S1,xc,Xo,_c,l0,vd,c0,Vs,Kr,yd,yc,bc,Ws,cn,h0,Hs,Sc,u0,Mc,wc,Tc,d0,f0,p0,Ac,Ec,Rc,bd,Cc,m0,Ic,Ht,qo,g0,x0,_0,Ko,Dc,Sd,v0,Md,rl,ja,ps,y0,E2,sl,Qa,La,b0,Lc,S0,R2,Zo,Yo,eo,Gs,C2,Nc,ms,M0,nh,to,w0,Ld,Fc,Uc,al,ol,ll,Jr,cl,hl,li,Xs,Ei,ul,no,io,ih,A0,E0,wd,Td,Ad,dl,fl,qs,mr,pl,ro,Ri,M1,P2,D2,fi,rh,An,ml,sh,ah,gs,oh,lh,ch,hh,Ci,xs,uh,dh,fh,gl,_s,ph,Vc,mh,ru,so,Fa,gh,xl,ao,Ks,Ed,D0,L0,_l,kc,Bc,Cr,vl,us,N0,F0,Bn,Nd,Nr,Zs,Fd,oo,Ua,za,lo,xh,mf,F2,gf,U2,z2,k2,B2,O2,H2,G2,Oc,Ud,jt,e5,U0,yl,kd,_f=Vn(()=>{k0=0,Bd=1,B0=2,Ys=1,O0=2,co=3,vs=0,qn=1,sn=2,Js=0,ho=1,bl=2,Od=3,Hd=4,H0=5,$s=100,G0=101,V0=102,W0=103,X0=104,q0=200,K0=201,Z0=202,Y0=203,Gd=204,Vd=205,J0=206,$0=207,j0=208,Q0=209,e1=210,t1=211,n1=212,i1=213,r1=214,Wc=0,Xc=1,qc=2,Ba=3,Kc=4,Zc=5,Yc=6,Jc=7,_h=0,s1=1,a1=2,Fr=0,Wd=1,Xd=2,qd=3,Kd=4,Zd=5,Yd=6,Jd=7,Rd="attached",o1="detached",$d=300,$r=301,ys=302,Sl=303,Ml=304,Yr=1e3,Ir=1001,$c=1002,Qt=1003,vh=1004,wl=1005,Xn=1006,l1=1007,jr=1008,pi=1009,jd=1010,Qd=1011,uo=1012,yh=1013,gr=1014,ei=1015,xr=1016,bh=1017,Sh=1018,js=1020,ef=35902,tf=35899,nf=1021,rf=1022,Zi=1023,Dr=1026,Ur=1027,Mh=1028,wh=1029,bs=1030,Th=1031,Ah=1033,Tl=33776,Al=33777,El=33778,Rl=33779,Eh=35840,Rh=35841,Ch=35842,Ih=35843,Ph=36196,Dh=37492,Lh=37496,Nh=37488,Fh=37489,Cl=37490,Uh=37491,zh=37808,kh=37809,Bh=37810,Oh=37811,Hh=37812,Gh=37813,Vh=37814,Wh=37815,Xh=37816,qh=37817,Kh=37818,Zh=37819,Yh=37820,Jh=37821,$h=36492,jh=36494,Qh=36495,eu=36283,tu=36284,Il=36285,nu=36286,jo=2300,jc=2301,Hc=2302,Cd=2303,Id=2400,Pd=2401,Dd=2402,c1=3200,Pl=0,h1=1,_r="",Wn="srgb",Qo="srgb-linear",el="linear",Nt="srgb",Gc=7680,u1=519,d1=512,f1=513,p1=514,sf=515,m1=516,g1=517,af=518,of=519,lf=35044,cf="300 es",Xi=2e3,Oa=2001;qg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qg.Float16Array=Float16Array);Zp={},Ga=null;y1={[Wc]:Wc,[qc]:Yc,[Kc]:Kc,[Ba]:Zc,[Xc]:Xc,[Yc]:qc,[Jc]:Jc,[Zc]:Ba},Lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yp=1234567,Jo=Math.PI/180,Va=180/Math.PI;vr={DEG2RAD:Jo,RAD2DEG:Va,generateUUID:Qr,clamp:pt,euclideanModulo:hf,mapLinear:Zg,inverseLerp:Yg,lerp:$o,damp:Jg,pingpong:$g,smoothstep:jg,smootherstep:Qg,randInt:e2,randFloat:t2,randFloatSpread:n2,seededRandom:i2,degToRad:r2,radToDeg:s2,isPowerOfTwo:a2,ceilPowerOfTwo:o2,floorPowerOfTwo:Dl,setQuaternionFromProperEuler:l2,normalize:df,denormalize:uf},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],p=s[a+2],b=s[a+3];if(d!==b||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*b;g<0&&(u=-u,f=-f,p=-p,b=-b,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);x=Math.sin(x*_)/w,o=Math.sin(o*_)/w,l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+b*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+b*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ed=new X,Jp=new qi,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],b=r[0],g=r[3],x=r[6],_=r[1],w=r[4],y=r[7],T=r[2],v=r[5],m=r[8];return s[0]=a*b+o*_+l*T,s[3]=a*g+o*w+l*v,s[6]=a*x+o*y+l*m,s[1]=c*b+h*_+d*T,s[4]=c*g+h*w+d*v,s[7]=c*x+h*y+d*m,s[2]=u*b+f*_+p*T,s[5]=u*g+f*w+p*v,s[8]=u*x+f*y+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=t*d+i*u+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=d*b,e[1]=(r*c-h*i)*b,e[2]=(o*i-r*a)*b,e[3]=u*b,e[4]=(h*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(td.makeScale(e,t)),this}rotate(e){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(td.makeRotation(-e)),this}translate(e,t){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},td=new et,$p=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt=c2();Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=Ha("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Zr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zr(t[i]/255)*255):t[i]=Zr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h2=0,Wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nd(r[a].image)):s.push(nd(r[a]))}else s=nd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};u2=0,id=new X,Qn=class n extends Lr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ir,r=Ir,s=Xn,a=jr,o=Zi,l=pi,c=n.DEFAULT_ANISOTROPY,h=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Qr(),this.name="",this.source=new Wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=$d;Qn.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],b=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,T=(x+1)/2,v=(h+u)/4,m=(d+b)/4,S=(p+g)/4;return w>y&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=v/i,s=m/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=v/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=m/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-b)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nl=class extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},th=class extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},st=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,h,d,u,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,f,p,b,g)}set(e,t,i,r,s,a,o,l,c,h,d,u,f,p,b,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=b,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),s=1/ya.setFromMatrixColumn(e,1).length(),a=1/ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,b=c*d;t[0]=u+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,b=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d2,e,f2)}lookAt(e,t,i){let r=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ls.crossVectors(i,Mi),ls.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ls.crossVectors(i,Mi)),ls.normalize(),cc.crossVectors(Mi,ls),r[0]=ls.x,r[4]=cc.x,r[8]=Mi.x,r[1]=ls.y,r[5]=cc.y,r[9]=Mi.y,r[2]=ls.z,r[6]=cc.z,r[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],b=i[6],g=i[10],x=i[14],_=i[3],w=i[7],y=i[11],T=i[15],v=r[0],m=r[4],S=r[8],E=r[12],A=r[1],D=r[5],R=r[9],P=r[13],F=r[2],O=r[6],H=r[10],q=r[14],ee=r[3],L=r[7],B=r[11],Q=r[15];return s[0]=a*v+o*A+l*F+c*ee,s[4]=a*m+o*D+l*O+c*L,s[8]=a*S+o*R+l*H+c*B,s[12]=a*E+o*P+l*q+c*Q,s[1]=h*v+d*A+u*F+f*ee,s[5]=h*m+d*D+u*O+f*L,s[9]=h*S+d*R+u*H+f*B,s[13]=h*E+d*P+u*q+f*Q,s[2]=p*v+b*A+g*F+x*ee,s[6]=p*m+b*D+g*O+x*L,s[10]=p*S+b*R+g*H+x*B,s[14]=p*E+b*P+g*q+x*Q,s[3]=_*v+w*A+y*F+T*ee,s[7]=_*m+w*D+y*O+T*L,s[11]=_*S+w*R+y*H+T*B,s[15]=_*E+w*P+y*q+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],b=e[7],g=e[11],x=e[15],_=l*f-c*u,w=o*f-c*d,y=o*u-l*d,T=a*f-c*h,v=a*u-l*h,m=a*d-o*h;return t*(b*_-g*w+x*y)-i*(p*_-g*T+x*v)+r*(p*w-b*T+x*m)-s*(p*y-b*v+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],b=e[13],g=e[14],x=e[15],_=t*o-i*a,w=t*l-r*a,y=t*c-s*a,T=i*l-r*o,v=i*c-s*o,m=r*c-s*l,S=h*b-d*p,E=h*g-u*p,A=h*x-f*p,D=d*g-u*b,R=d*x-f*b,P=u*x-f*g,F=_*P-w*R+y*D+T*A-v*E+m*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*P-l*R+c*D)*O,e[1]=(r*R-i*P-s*D)*O,e[2]=(b*m-g*v+x*T)*O,e[3]=(u*v-d*m-f*T)*O,e[4]=(l*A-a*P-c*E)*O,e[5]=(t*P-r*A+s*E)*O,e[6]=(g*y-p*m-x*w)*O,e[7]=(h*m-u*y+f*w)*O,e[8]=(a*R-o*A+c*S)*O,e[9]=(i*A-t*R-s*S)*O,e[10]=(p*v-b*y+x*_)*O,e[11]=(d*y-h*v-f*_)*O,e[12]=(o*E-a*D-l*S)*O,e[13]=(t*D-i*E+r*S)*O,e[14]=(b*w-p*T-g*_)*O,e[15]=(h*T-d*w+u*_)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,b=a*h,g=a*d,x=o*d,_=l*c,w=l*h,y=l*d,T=i.x,v=i.y,m=i.z;return r[0]=(1-(b+x))*T,r[1]=(f+y)*T,r[2]=(p-w)*T,r[3]=0,r[4]=(f-y)*v,r[5]=(1-(u+x))*v,r[6]=(g+_)*v,r[7]=0,r[8]=(p+w)*m,r[9]=(g-_)*m,r[10]=(1-(u+b))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ya.set(r[0],r[1],r[2]).length(),o=ya.set(r[4],r[5],r[6]).length(),l=ya.set(r[8],r[9],r[10]).length();s<0&&(a=-a),cr.copy(this);let c=1/a,h=1/o,d=1/l;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=h,cr.elements[5]*=h,cr.elements[6]*=h,cr.elements[8]*=d,cr.elements[9]*=d,cr.elements[10]*=d,t.setFromRotationMatrix(cr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Xi,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),p,b;if(l)p=s/(a-s),b=a*s/(a-s);else if(o===Xi)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Oa)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Xi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),p,b;if(l)p=1/(a-s),b=a/(a-s);else if(o===Xi)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===Oa)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ya=new X,cr=new st,d2=new X(0,0,0),f2=new X(1,1,1),ls=new X,cc=new X,Mi=new X,Qp=new st,e0=new qi,Ki=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return e0.setFromEuler(this),this.setFromQuaternion(e0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p2=0,t0=new X,ba=new qi,Vr=new st,hc=new X,Bo=new X,m2=new X,g2=new qi,n0=new X(1,0,0),i0=new X(0,1,0),r0=new X(0,0,1),s0={type:"added"},x2={type:"removed"},Sa={type:"childadded",child:null},rd={type:"childremoved",child:null},sd=!0,ad=!0,Pn=class n extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Ki,i=new qi,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new et}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=sd,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(n0,e)}rotateY(e){return this.rotateOnAxis(i0,e)}rotateZ(e){return this.rotateOnAxis(r0,e)}translateOnAxis(e,t){return t0.copy(e).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(n0,e)}translateY(e){return this.translateOnAxis(i0,e)}translateZ(e){return this.translateOnAxis(r0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hc.copy(e):hc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vr.lookAt(Bo,hc,this.up):Vr.lookAt(hc,Bo,this.up),this.quaternion.setFromRotationMatrix(Vr),r&&(Vr.extractRotation(r.matrixWorld),ba.setFromRotationMatrix(Vr),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(s0),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x2),rd.child=e,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(s0),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,m2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,g2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=e}};Pn.DEFAULT_UP=new X(0,1,0);On=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_2={type:"move"},qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),x=this._getHandJoint(c,b);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_2)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new On;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},b1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},ks={h:0,s:0,l:0};Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=hf(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=od(a,s,e+1/3),this.g=od(a,s,e),this.b=od(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){let i=b1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}copyLinearToSRGB(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return bt.workingToColorSpace(jn.copy(this),e),Math.round(pt(jn.r*255,0,255))*65536+Math.round(pt(jn.g*255,0,255))*256+Math.round(pt(jn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(jn.copy(this),t);let i=jn.r,r=jn.g,s=jn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Wn){bt.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,r=jn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(ks),hr.s===0&&(hr.h=ks.h),ks.s===0&&(ks.h=hr.h);let i=$o(hr.h,ks.h,t),r=$o(hr.s,ks.s,t),s=$o(hr.l,ks.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Ye;Ye.NAMES=b1;Ka=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Za=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ur=new X,Wr=new X,ld=new X,Xr=new X,Ma=new X,wa=new X,a0=new X,cd=new X,hd=new X,ud=new X,dd=new Ct,fd=new Ct,pd=new Ct,Ya=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ur.subVectors(e,t),r.cross(ur);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ur.subVectors(r,t),Wr.subVectors(i,t),ld.subVectors(e,t);let a=ur.dot(ur),o=ur.dot(Wr),l=ur.dot(ld),c=Wr.dot(Wr),h=Wr.dot(ld),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Xr)===null?!1:Xr.x>=0&&Xr.y>=0&&Xr.x+Xr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xr.x),l.addScaledVector(a,Xr.y),l.addScaledVector(o,Xr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return dd.setScalar(0),fd.setScalar(0),pd.setScalar(0),dd.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,i),pd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dd,s.x),a.addScaledVector(fd,s.y),a.addScaledVector(pd,s.z),a}static isFrontFacing(e,t,i,r){return ur.subVectors(i,t),Wr.subVectors(e,t),ur.cross(Wr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ur.subVectors(this.c,this.b),Wr.subVectors(this.a,this.b),ur.cross(Wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ma.subVectors(r,i),wa.subVectors(s,i),cd.subVectors(e,i);let l=Ma.dot(cd),c=wa.dot(cd);if(l<=0&&c<=0)return t.copy(i);hd.subVectors(e,r);let h=Ma.dot(hd),d=wa.dot(hd);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ma,a);ud.subVectors(e,s);let f=Ma.dot(ud),p=wa.dot(ud);if(p>=0&&f<=p)return t.copy(s);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(wa,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return a0.subVectors(s,r),o=(d-h)/(d-h+(f-p)),t.copy(r).addScaledVector(a0,o);let x=1/(g+b+u);return a=b*x,o=u*x,t.copy(i).addScaledVector(Ma,a).addScaledVector(wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=dr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dr):dr.fromBufferAttribute(s,a),dr.applyMatrix4(e.matrixWorld),this.expandByPoint(dr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,dr),dr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oo),dc.subVectors(this.max,Oo),Ta.subVectors(e.a,Oo),Aa.subVectors(e.b,Oo),Ea.subVectors(e.c,Oo),!md(v2,Ta,Aa,Ea,dc)))return!1;cs.subVectors(Aa,Ta),hs.subVectors(Ea,Aa),Bs.subVectors(Ta,Ea);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Bs.y,Bs.x,0];return md(t,Ta,Aa,Ea,dc)?(fc.crossVectors(cs,hs),t=[fc.x,fc.y,fc.z],md(t,Ta,Aa,Ea,dc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qr=[new X,new X,new X,new X,new X,new X,new X,new X],dr=new X,uc=new Ti,Ta=new X,Aa=new X,Ea=new X,cs=new X,hs=new X,Bs=new X,Oo=new X,dc=new X,fc=new X,Os=new X,v2=[1,0,0,0,1,0,0,0,1];Tn=new X,pc=new qe,y2=0,di=class extends Lr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}},ds=class extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ja=class extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}},at=class extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}},b2=new Ti,Ho=new X,gd=new X,Ai=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(gd)),this.expandByPoint(Ho.copy(e.center).sub(gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},S2=0,Wi=new st,xd=new Pn,Ra=new X,wi=new Ti,Go=new Ti,Rr=new X,mc=new X,gc=new X,Ot=class n extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xg(e)?Ja:ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return xd.lookAt(e),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,wi.min),gc.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(gc)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Go.setFromBufferAttribute(o),this.morphTargetsRelative?(mc.addVectors(wi.min,Go.min),gc.addVectors(wi.max,Go.max),wi.expandByPoint(mc),wi.expandByPoint(gc)):(wi.expandByPoint(Go.min),wi.expandByPoint(Go.max))}wi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Rr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rr.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),Rr.add(Ra)),r=Math.max(r,i.distanceToSquared(Rr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new di(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new X,l[E]=new X;let h=new X,d=new X,u=new X,f=new qe,p=new qe,b=new qe,g=new X,x=new X;function _(E,A,D){c[E]=c[A]=c[D]=1,h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,D),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),b.fromBufferAttribute(s,D),d.sub(h),u.sub(h),p.sub(f),b.sub(f);let R=1/(p.x*b.y-b.x*p.y);isFinite(R)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(R),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(R),o[E].add(g),o[A].add(g),o[D].add(g),l[E].add(x),l[A].add(x),l[D].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,A=w.length;E<A;++E){let D=w[E],R=D.start,P=D.count;for(let F=R,O=Math.min(e.count,R+P);F<O;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new X,T=new X,v=new X,m=new X;function S(E){v.fromBufferAttribute(r,E),m.copy(v);let A=o[E];y.copy(A),y.sub(v.multiplyScalar(v.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),T.crossVectors(m,A);let R=T.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,A=i.count;E<A;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rr.fromBufferAttribute(e,t),Rr.normalize(),e.setXYZ(t,Rr.x,Rr.y,Rr.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new di(u,h,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},il=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Qr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=o0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=o0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ai=new X,$a=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new di(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.data.array)}},_d=new X,M2=new X,w2=new et,fr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=_d.subVectors(i,t).cross(M2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(_d),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w2.getNormalMatrix(e),r=this.coplanarPoint(_d).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T2=0,pr=class extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=ho,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Vd,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vo=new X,Ia=new X,Pa=new X,Da=new qe,Wo=new qe,S1=new st,xc=new X,Xo=new X,_c=new X,l0=new qe,vd=new qe,c0=new qe,Vs=class extends Pn{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new il(t,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new $a(i,3,0,!1)),Ca.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=Ca,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ia.setFromMatrixScale(this.matrixWorld),S1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ia.multiplyScalar(-Pa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;vc(xc.set(-.5,-.5,0),Pa,a,Ia,r,s),vc(Xo.set(.5,-.5,0),Pa,a,Ia,r,s),vc(_c.set(.5,.5,0),Pa,a,Ia,r,s),l0.set(0,0),vd.set(1,0),c0.set(1,1);let o=e.ray.intersectTriangle(xc,Xo,_c,!1,Vo);if(o===null&&(vc(Xo.set(-.5,.5,0),Pa,a,Ia,r,s),vd.set(0,1),o=e.ray.intersectTriangle(xc,_c,Xo,!1,Vo),o===null))return;let l=e.ray.origin.distanceTo(Vo);l<e.near||l>e.far||t.push({distance:l,point:Vo.clone(),uv:Ya.getInterpolation(Vo,xc,Xo,_c,l0,vd,c0,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Kr=new X,yd=new X,yc=new X,bc=new X,Ws=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kr.copy(this.origin).addScaledVector(this.direction,t),Kr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yd.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(yd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(yc),o=bc.dot(this.direction),l=-bc.dot(yc),c=bc.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(yd).addScaledVector(yc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Kr.subVectors(e.center,this.origin);let i=Kr.dot(this.direction),r=Kr.dot(Kr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Kr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,x=i.x-a.x,_=i.y-a.y,w=i.z-a.z,y=Math.abs(l),T=Math.abs(c),v=Math.abs(h),m,S,E,A,D,R,P,F,O,H,q,ee;if(y>=T&&y>=v?(E=l,R=d,O=p,ee=x,l>=0?(m=c,S=h,A=u,D=f,P=b,F=g,H=_,q=w):(m=h,S=c,A=f,D=u,P=g,F=b,H=w,q=_)):T>=v?(E=c,R=u,O=b,ee=_,c>=0?(m=h,S=l,A=f,D=d,P=g,F=p,H=w,q=x):(m=l,S=h,A=d,D=f,P=p,F=g,H=x,q=w)):(E=h,R=f,O=g,ee=w,h>=0?(m=l,S=c,A=d,D=u,P=p,F=b,H=x,q=_):(m=c,S=l,A=u,D=d,P=b,F=p,H=_,q=x)),E===0)return null;let L=m/E,B=S/E,Q=1/E,le=A-L*R,Pe=D-B*R,te=P-L*O,oe=F-B*O,be=H-L*ee,Fe=q-B*ee,ge=be*oe-Fe*te,De=le*Fe-Pe*be,wt=te*Pe-oe*le;if(r){if(ge<0||De<0||wt<0)return null}else if((ge<0||De<0||wt<0)&&(ge>0||De>0||wt>0))return null;let ze=ge+De+wt;if(ze===0)return null;let ot=Q*(ge*R+De*O+wt*ee);return(ze>0?ot<0:ot>0)?null:this.at(ot/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},h0=new st,Hs=new Ws,Sc=new Ai,u0=new X,Mc=new X,wc=new X,Tc=new X,d0=new X,f0=new X,p0=new X,Ac=new qe,Ec=new qe,Rc=new qe,bd=new Ct,Cc=new Ct,m0=new X,Ic=new X,Ht=class extends Pn{constructor(e=new Ot,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Cc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(bd.fromBufferAttribute(a[c],t),o?Cc.addScaledVector(bd,d):Cc.addScaledVector(bd.sub(i),d))}i.add(Cc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Hs.copy(e.ray).recast(e.near),!(Sc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Sc,u0)===null||Hs.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(h0.copy(s).invert(),Hs.copy(e.ray).applyMatrix4(h0),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let g=u[p],x=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=w;y<T;y+=3){let v=o.getX(y),m=o.getX(y+1),S=o.getX(y+2);r=Pc(this,x,e,i,c,h,d,v,m,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,x=b;g<x;g+=3){let _=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);r=Pc(this,a,e,i,c,h,d,_,w,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let g=u[p],x=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=w;y<T;y+=3){let v=y,m=y+1,S=y+2;r=Pc(this,x,e,i,c,h,d,v,m,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,x=b;g<x;g+=3){let _=g,w=g+1,y=g+2;r=Pc(this,a,e,i,c,h,d,_,w,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};qo=new Ct,g0=new Ct,x0=new Ct,_0=new Ct,Ko=new Ct,Dc=new X,Sd=new Ai,v0=new st,Md=new Ws,rl=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rd,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(r),e.ray.intersectsSphere(Sd)!==!1&&(v0.copy(r).invert(),Md.copy(e.ray).applyMatrix4(v0),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Md)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ko.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ko),i.x=Ko.x,i.y=Ko.y,i.z=Ko.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o1?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;g0.fromBufferAttribute(r.attributes.skinIndex,e),x0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(qo.copy(t),t.set(0,0,0,0)):(qo.set(t.x,t.y,t.z,1),t.set(0,0,0)),qo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=x0.getComponent(s);if(a!==0){let o=g0.getComponent(s);_0.copy(qo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(_0,a)}}return t.isVector4&&(t.w=qo.w),t.applyMatrix4(this.bindMatrixInverse)}},ja=class extends Pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends Qn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Qt,h=Qt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new st,E2=new st,sl=class n{constructor(e=[],t=[]){this.uuid=Qr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:E2;y0.multiplyMatrices(o,t[s]),y0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ps(t,e,e,Zi,ei);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(Xe("Skeleton: No bone found with UUID:",s),a=new ja),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Qa=class extends di{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new st,b0=new st,Lc=[],S0=new Ti,R2=new st,Zo=new Ht,Yo=new Ai,eo=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,R2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),S0.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(S0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),Yo.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,La),b0.multiplyMatrices(i,La),Zo.matrixWorld=b0,Zo.raycast(e,Lc);for(let a=0,o=Lc.length;a<o;a++){let l=Lc[a];l.instanceId=s,l.object=this,t.push(l)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,Mh,ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Ai,C2=new qe(.5,.5),Nc=new X,ms=class{constructor(e=new fr,t=new fr,i=new fr,r=new fr,s=new fr,a=new fr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],b=s[9],g=s[10],x=s[11],_=s[12],w=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,x-p,T-_).normalize(),r[1].setComponents(c+a,f+h,x+p,T+_).normalize(),r[2].setComponents(c+o,f+d,x+b,T+w).normalize(),r[3].setComponents(c-o,f-d,x-b,T-w).normalize(),i)r[4].setComponents(l,u,g,y).normalize(),r[5].setComponents(c-l,f-u,x-g,T-y).normalize();else if(r[4].setComponents(c-l,f-u,x-g,T-y).normalize(),t===Xi)r[5].setComponents(c+l,f+u,x+g,T+y).normalize();else if(t===Oa)r[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=C2.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Nc.x=r.normal.x>0?e.max.x:e.min.x,Nc.y=r.normal.y>0?e.max.y:e.min.y,Nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},M0=new st,nh=class n{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];M0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ms),i[r].setFromProjectionMatrix(M0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ms),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},to=class extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},w0=new st,Ld=new Ws,Fc=new Ai,Uc=new X,al=class extends Pn{constructor(e=new Ot,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),Fc.radius+=s,e.ray.intersectsSphere(Fc)===!1)return;w0.copy(r).invert(),Ld.copy(e.ray).applyMatrix4(w0);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,b=f;p<b;p++){let g=c.getX(p);Uc.fromBufferAttribute(d,g),T0(Uc,g,l,r,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,b=f;p<b;p++)Uc.fromBufferAttribute(d,p),T0(Uc,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};ol=class extends Qn{constructor(e=[],t=$r,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends Qn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends Qn{constructor(e,t,i=gr,r,s,a,o=Qt,l=Qt,c,h=Dr,d=1){if(h!==Dr&&h!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cl=class extends Jr{constructor(e,t=gr,i=$r,r,s,a=Qt,o=Qt,l,c=Dr){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},li=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function p(b,g,x,_,w,y,T,v,m,S,E){let A=y/m,D=T/S,R=y/2,P=T/2,F=v/2,O=m+1,H=S+1,q=0,ee=0,L=new X;for(let B=0;B<H;B++){let Q=B*D-P;for(let le=0;le<O;le++){let Pe=le*A-R;L[b]=Pe*_,L[g]=Q*w,L[x]=F,c.push(L.x,L.y,L.z),L[b]=0,L[g]=0,L[x]=v>0?1:-1,h.push(L.x,L.y,L.z),d.push(le/m),d.push(1-B/S),q+=1}}for(let B=0;B<S;B++)for(let Q=0;Q<m;Q++){let le=u+Q+O*B,Pe=u+Q+O*(B+1),te=u+(Q+1)+O*(B+1),oe=u+(Q+1)+O*B;l.push(le,Pe,oe),l.push(Pe,te,oe),ee+=6}o.addGroup(f,ee,E),f+=ee,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xs=class n extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new X,h=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ei=class n extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,b=[],g=i/2,x=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function _(){let y=new X,T=new X,v=0,m=(t-e)/i;for(let S=0;S<=s;S++){let E=[],A=S/s,D=A*(t-e)+e;for(let R=0;R<=r;R++){let P=R/r,F=P*l+o,O=Math.sin(F),H=Math.cos(F);T.x=D*O,T.y=-A*i+g,T.z=D*H,d.push(T.x,T.y,T.z),y.set(O,m,H).normalize(),u.push(y.x,y.y,y.z),f.push(P,1-A),E.push(p++)}b.push(E)}for(let S=0;S<r;S++)for(let E=0;E<s;E++){let A=b[E][S],D=b[E+1][S],R=b[E+1][S+1],P=b[E][S+1];(e>0||E!==0)&&(h.push(A,D,P),v+=3),(t>0||E!==s-1)&&(h.push(D,R,P),v+=3)}c.addGroup(x,v,0),x+=v}function w(y){let T=p,v=new qe,m=new X,S=0,E=y===!0?e:t,A=y===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let D=p;for(let R=0;R<=r;R++){let F=R/r*l+o,O=Math.cos(F),H=Math.sin(F);m.x=E*H,m.y=g*A,m.z=E*O,d.push(m.x,m.y,m.z),u.push(0,A,0),v.x=O*.5+.5,v.y=H*.5*A+.5,f.push(v.x,v.y),p++}for(let R=0;R<r;R++){let P=T+R,F=D+R;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ul=class n extends Ei{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class n extends Ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new X,y=new X,T=new X;for(let v=0;v<t.length;v+=3)f(t[v+0],w),f(t[v+1],y),f(t[v+2],T),l(w,y,T,_)}function l(_,w,y,T){let v=T+1,m=[];for(let S=0;S<=v;S++){m[S]=[];let E=_.clone().lerp(y,S/v),A=w.clone().lerp(y,S/v),D=v-S;for(let R=0;R<=D;R++)R===0&&S===v?m[S][R]=E:m[S][R]=E.clone().lerp(A,R/D)}for(let S=0;S<v;S++)for(let E=0;E<2*(v-S)-1;E++){let A=Math.floor(E/2);E%2===0?(u(m[S][A+1]),u(m[S+1][A]),u(m[S][A])):(u(m[S][A+1]),u(m[S+1][A+1]),u(m[S+1][A]))}}function c(_){let w=new X;for(let y=0;y<s.length;y+=3)w.x=s[y+0],w.y=s[y+1],w.z=s[y+2],w.normalize().multiplyScalar(_),s[y+0]=w.x,s[y+1]=w.y,s[y+2]=w.z}function h(){let _=new X;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];let y=g(_)/2/Math.PI+.5,T=x(_)/Math.PI+.5;a.push(y,1-T)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],y=a[_+2],T=a[_+4],v=Math.max(w,y,T),m=Math.min(w,y,T);v>.9&&m<.1&&(w<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){let _=new X,w=new X,y=new X,T=new X,v=new qe,m=new qe,S=new qe;for(let E=0,A=0;E<s.length;E+=9,A+=6){_.set(s[E+0],s[E+1],s[E+2]),w.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),v.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(w).add(y).divideScalar(3);let D=g(T);b(v,A+0,_,D),b(m,A+2,w,D),b(S,A+4,y,D)}}function b(_,w,y,T){T<0&&_.x===1&&(a[w]=_.x-1),y.x===0&&y.z===0&&(a[w]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},io=class n extends no{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ih=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new qe:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new st;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(pt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};A0=new X,E0=new X,wd=new ff,Td=new ff,Ad=new ff,dl=class extends ih{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(E0.subVectors(r[0],r[1]).add(r[0]),c=E0);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(A0.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=A0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),wd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,b,g),Td.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,b,g),Ad.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(wd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Td.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ad.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(wd.calc(l),Td.calc(l),Ad.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},fl=class n extends no{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qs=class n extends no{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},mr=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],b=[],g=[];for(let x=0;x<h;x++){let _=x*u-a;for(let w=0;w<c;w++){let y=w*d-s;p.push(y,-_,0),b.push(0,0,1),g.push(w/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let w=_+c*x,y=_+c*(x+1),T=_+1+c*(x+1),v=_+1+c*x;f.push(w,y,v),f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pl=class n extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/r,f=new X,p=new qe;for(let b=0;b<=r;b++){for(let g=0;g<=i;g++){let x=s+g/i*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let b=0;b<r;b++){let g=b*(i+1);for(let x=0;x<i;x++){let _=x+g,w=_,y=_+i+1,T=_+i+2,v=_+1;o.push(w,y,v),o.push(y,T,v)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ro=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new X,u=new X,f=[],p=[],b=[],g=[];for(let x=0;x<=i;x++){let _=[],w=x/i,y=a+w*o,T=e*Math.cos(y),v=Math.sqrt(e*e-T*T),m=0;x===0&&a===0?m=.5/t:x===i&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let E=S/t,A=r+E*s;d.x=-v*Math.cos(A),d.y=T,d.z=v*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),g.push(E+m,1-w),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<t;_++){let w=h[x][_+1],y=h[x][_],T=h[x+1][_],v=h[x+1][_+1];(x!==0||a>0)&&f.push(w,y,v),(x!==i-1||l<Math.PI)&&f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ri=class n extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=new X,f=new X,p=new X;for(let b=0;b<=i;b++){let g=a+b/i*o;for(let x=0;x<=r;x++){let _=x/r*s;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/r),d.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=r;g++){let x=(r+1)*b+g-1,_=(r+1)*(b-1)+g-1,w=(r+1)*(b-1)+g,y=(r+1)*b+g;l.push(x,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};M1={clone:Qs,merge:ti},P2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P2,this.fragmentShader=D2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=I2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rh=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sh=class extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};gs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oh=class extends gs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pd:s=e,o=2*t-i;break;case Dd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:a=e,l=2*i-t;break;case Dd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),b=p*p,g=b*p,x=-u*g+2*u*b-u*p,_=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*b+.5*p,y=f*g-f*b;for(let T=0;T!==o;++T)s[T]=x*a[h+T]+_*a[c+T]+w*a[l+T]+y*a[d+T];return s}},lh=class extends gs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},ch=class extends gs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hh=class extends gs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(r-t),b=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*b+a[l+g]*p;return s}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],x=f*u+p*2,_=d[x],w=d[x+1],y=e*u+p*2,T=h[y],v=h[y+1],m=N2(i,t,_,T,r);s[p]=w1(m,b,w,v,g)}return s}};Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),zc(e.settings)&&(i.settings={inTangents:Na(e.settings.inTangents,Array),outTangents:Na(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case jc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case Cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;zc(this.settings)&&(C0(this.settings.inTangents,e),C0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;zc(this.settings)&&(I0(this.settings.inTangents,e),I0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Kg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let b=t[d+p];if(b!==t[u+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,zc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=jc;xs=class extends Ci{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=jo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;uh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};uh.prototype.ValueTypeName="color";dh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};dh.prototype.ValueTypeName="number";fh=class extends gs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)qi.slerpFlat(s,0,a,c-o,a,c,l);return s}},gl=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;_s=class extends Ci{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=jo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;ph=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};ph.prototype.ValueTypeName="vector";Vc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(P0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!P0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};mh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ru=new mh,so=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";Fa=new WeakMap,gh=class extends so{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Vc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Fa.get(a);d===void 0&&(d=[],Fa.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=Ha("img");function l(){h(),t&&t(this);let d=Fa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Fa.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),Vc.remove(`image:${e}`);let u=Fa.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Fa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xl=class extends so{constructor(e){super(e)}load(e,t,i,r){let s=new Qn,a=new gh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ao=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ks=class extends ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ed=new st,D0=new X,L0=new X,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;D0.setFromMatrixPosition(e.matrixWorld),t.position.copy(D0),L0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(L0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ed,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=new X,Bc=new qi,Cr=new X,vl=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Bc,Cr),Cr.x===1&&Cr.y===1&&Cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Bc,Cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kc,Bc,Cr),Cr.x===1&&Cr.y===1&&Cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Bc,Cr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},us=new X,N0=new qe,F0=new qe,Bn=class extends vl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,N0,F0),t.subVectors(F0,N0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nd=class extends _l{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends ao{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zs=class extends vl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends _l{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ua=-90,za=1,lo=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(Ua,za,e,t);r.layers=this.layers,this.add(r);let s=new Bn(Ua,za,e,t);s.layers=this.layers,this.add(s);let a=new Bn(Ua,za,e,t);a.layers=this.layers,this.add(a);let o=new Bn(Ua,za,e,t);o.layers=this.layers,this.add(o);let l=new Bn(Ua,za,e,t);l.layers=this.layers,this.add(l);let c=new Bn(Ua,za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xh=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mf="\\[\\]\\.:\\/",F2=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",U2="[^"+mf.replace("\\.","")+"]",z2=/((?:WC+[\/:])*)/.source.replace("WC",gf),k2=/(WCOD+)?/.source.replace("WCOD",U2),B2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),O2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),H2=new RegExp("^"+z2+k2+B2+O2+"$"),G2=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],Ud=class{constructor(e,t,i){let r=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F2,"")}static parseTrackName(e){let t=H2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);G2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(i)||Oc.includes(t.objectIndex)||Oc.includes(r)||Oc.includes(s)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Ud;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];e5=new Float32Array(1),U0=new st,yl=class{constructor(e,t,i=0,r=1/0){this.ray=new Ws(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return U0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U0),this}intersectObject(e,t=!0,i=[]){return zd(e,this,i,t),i.sort(z0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)zd(e[r],this,i,t);return i.sort(z0),i}};kd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function q1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z2(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(r);let f=0;for(let p=1;p<u.length;p++){let b=u[f],g=u[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,b=u.length;p<b;p++){let g=u[p];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}function lu(n,e,t){return new Fl(n,{minFilter:jr,generateMipmaps:e,type:xr,colorSpace:Qo,depthBuffer:t})}function po(n,e,t){return new fi({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:qn,blending:Js,depthTest:!1,depthWrite:!1})}function T1(n){return po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function A1(n){return po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function I4(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function D4(n,e,t,i,r,s){let a=new Ye(0),o=r===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function b(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===$r||m===ys||m===Sl||m===Ml)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(T):v=e.get(v)}return v}function g(T){let v=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let S=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==S){let E=v.image;if(!(E&&(v.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new bf(n)),m.renderTarget=p.fromTexture(v,S,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(T){let v=!1,m=b(T);m===null?w(a,o):m&&m.isColor&&(w(m,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,v){let m=b(v);m&&m.isCubeTexture?(c===void 0&&(c=new Ht(new li(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Qs(kr.backgroundCube.uniforms),vertexShader:kr.backgroundCube.vertexShader,fragmentShader:kr.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P4.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K1),c.material.toneMapped=bt.getTransfer(m.colorSpace)!==Nt,(h!==m||d!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ht(new mr(2,2),new fi({name:"BackgroundMaterial",uniforms:Qs(kr.background.uniforms),vertexShader:kr.background.vertexShader,fragmentShader:kr.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=bt.getTransfer(m.colorSpace)!==Nt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(su,pf(n)),t.buffers.color.setClear(su.r,su.g,su.b,v,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:_,dispose:y}}function L4(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(D,R,P,F,O){let H=!1,q=d(D,F,P,R);s!==q&&(s=q,c(s.object)),H=f(D,F,P,O),H&&p(D,F,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(D,R,P,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,R,P,F){let O=F.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let q=D.isInstancedMesh===!0?D.id:0,ee=H[q];ee===void 0&&(ee={},H[q]=ee);let L=ee[P.id];L===void 0&&(L={},ee[P.id]=L);let B=L[O];return B===void 0&&(B=u(l()),L[O]=B),B}function u(D){let R=[],P=[],F=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,R,P,F){let O=s.attributes,H=R.attributes,q=0,ee=P.getAttributes();for(let L in ee)if(ee[L].location>=0){let Q=O[L],le=H[L];if(le===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(le=D.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;q++}return s.attributesNum!==q||s.index!==F}function p(D,R,P,F){let O={},H=R.attributes,q=0,ee=P.getAttributes();for(let L in ee)if(ee[L].location>=0){let Q=H[L];Q===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),O[L]=le,q++}s.attributes=O,s.attributesNum=q,s.index=F}function b(){let D=s.newAttributes;for(let R=0,P=D.length;R<P;R++)D[R]=0}function g(D){x(D,0)}function x(D,R){let P=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;P[D]=1,F[D]===0&&(n.enableVertexAttribArray(D),F[D]=1),O[D]!==R&&(n.vertexAttribDivisor(D,R),O[D]=R)}function _(){let D=s.newAttributes,R=s.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==D[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function w(D,R,P,F,O,H,q){q===!0?n.vertexAttribIPointer(D,R,P,O,H):n.vertexAttribPointer(D,R,P,F,O,H)}function y(D,R,P,F){b();let O=F.attributes,H=P.getAttributes(),q=R.defaultAttributeValues;for(let ee in H){let L=H[ee];if(L.location>=0){let B=O[ee];if(B===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let Q=B.normalized,le=B.itemSize,Pe=e.get(B);if(Pe===void 0)continue;let te=Pe.buffer,oe=Pe.type,be=Pe.bytesPerElement,Fe=oe===n.INT||oe===n.UNSIGNED_INT||B.gpuType===yh;if(B.isInterleavedBufferAttribute){let ge=B.data,De=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,wt=B.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ze=0;ze<L.locationSize;ze++)x(L.location+ze,ge.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ze=0;ze<L.locationSize;ze++)g(L.location+ze);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ze=0;ze<L.locationSize;ze++)w(L.location+ze,le/L.locationSize,oe,Q,De*be,(wt+le/L.locationSize*ze)*be,Fe)}else{if(B.isInstancedBufferAttribute){for(let ge=0;ge<L.locationSize;ge++)x(L.location+ge,B.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ge=0;ge<L.locationSize;ge++)g(L.location+ge);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ge=0;ge<L.locationSize;ge++)w(L.location+ge,le/L.locationSize,oe,Q,le*be,le/L.locationSize*ge*be,Fe)}}else if(q!==void 0){let Q=q[ee];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(L.location,Q);break;case 3:n.vertexAttrib3fv(L.location,Q);break;case 4:n.vertexAttrib4fv(L.location,Q);break;default:n.vertexAttrib1fv(L.location,Q)}}}}_()}function T(){E();for(let D in i){let R=i[D];for(let P in R){let F=R[P];for(let O in F){let H=F[O];for(let q in H)h(H[q].object),delete H[q];delete F[O]}}delete i[D]}}function v(D){if(i[D.id]===void 0)return;let R=i[D.id];for(let P in R){let F=R[P];for(let O in F){let H=F[O];for(let q in H)h(H[q].object),delete H[q];delete F[O]}}delete i[D.id]}function m(D){for(let R in i){let P=i[R];for(let F in P){let O=P[F];if(O[D.id]===void 0)continue;let H=O[D.id];for(let q in H)h(H[q].object),delete H[q];delete O[D.id]}}}function S(D){for(let R in i){let P=i[R],F=D.isInstancedMesh===!0?D.id:0,O=P[F];if(O!==void 0){for(let H in O){let q=O[H];for(let ee in q)h(q[ee].object),delete q[ee];delete O[H]}delete P[F],Object.keys(P).length===0&&delete i[R]}}}function E(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function N4(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function F4(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==Zi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==pi&&m!==ei&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:v}}function U4(n){let e=this,t=null,i=0,r=!1,s=!1,a=new fr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,w=_*4,y=x.clippingState||null;l.value=y,y=h(p,u,w,f);for(let T=0;T!==w;++T)y[T]=t[T];x.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let x=f+b*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,y=f;w!==b;++w,y+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function G4(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z1}u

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
	`)}function V4(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Y1}},`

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
	`)}function W4(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k4}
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
	`)}function X4(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sl||f===Ml)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new Fl(p.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Sl||f===Ml,b=f===$r||f===ys;if(p||b){let g=t.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new cu(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||b&&_&&l(_)?(i===null&&(i=new cu(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Sl?u.mapping=$r:f===Ml&&(u.mapping=ys),u}function l(u){let f=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function q4(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Pr("WebGLRenderer: "+i+" extension not supported."),r}}}function K4(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let b=s.get(p);b&&(e.remove(b),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function d(p){let b=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=b!==null?b.count:g.count-1,w=g.count>=65535?Ja:ds,y=new w(Math.ceil(_/3)*6,1),T=y.array;if(b!==null){let m=b.array;x=b.version;for(let S=0,E=0;S<_;S+=3){let A=m[S+0],D=m[S+1],R=m[S+2];T[E++]=A,T[E++]=D,T[E++]=D,T[E++]=R,T[E++]=R,T[E++]=A}}else{x=g.version;for(let m=0,S=0;m<_;m+=3){let E=m+0,A=m+1,D=m+2;T[S++]=E,T[S++]=A,T[S++]=A,T[S++]=D,T[S++]=D,T[S++]=E}}y.version=x;let v=s.get(p);v&&e.remove(v),s.set(p,y)}function u(p){let b=s.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let b=r[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Z4(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y4(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function J4(n,e,t){let i=new WeakMap,r=new Ct;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let E=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),b===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let v=new Float32Array(y*T*4*d),m=new nl(v,y,T,d);m.type=ei,m.needsUpdate=!0;let S=w*4;for(let A=0;A<d;A++){let D=g[A],R=x[A],P=_[A],F=y*T*4*A;for(let O=0;O<D.count;O++){let H=O*S;f===!0&&(r.fromBufferAttribute(D,O),v[F+H+0]=r.x,v[F+H+1]=r.y,v[F+H+2]=r.z,v[F+H+3]=0),p===!0&&(r.fromBufferAttribute(R,O),v[F+H+4]=r.x,v[F+H+5]=r.y,v[F+H+6]=r.z,v[F+H+7]=0),b===!0&&(r.fromBufferAttribute(P,O),v[F+H+8]=r.x,v[F+H+9]=r.y,v[F+H+10]=r.z,v[F+H+11]=P.itemSize===4?r.w:1)}}u={count:d,texture:m,size:new qe(y,T)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function $4(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Q4(n,e,t,i,r,s){let a=new oi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,d),f=new Zs(-1,1,1,-1,0,1),p=null,b=null,g=!1,x,_=null,w=[],y=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let S=0;S<w.length;S++){let E=w[S];E.setSize&&E.setSize(v,m)}},this.setEffects=function(v){w=v,y=w.length>0&&w[0].isRenderPass===!0;let m=a.width,S=a.height;w.length>0&&o===null&&(o=new oi(m,S,{type:xr,depthBuffer:!1,stencilBuffer:!1}),l=new oi(m,S,{type:xr,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&w.some(A=>A.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Jr(m,S),s===!0&&(c.format=Ur,c.type=js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(m,S),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,m){if(g||v.toneMapping===Fr&&w.length===0)return!1;if(_=m,m!==null){let S=m.width,E=m.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return y===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=Fr,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=x,g=!0;let m=performance.now(),S=(m-T)/1e3;T=m;let E=a,A=o;for(let D=0;D<w.length;D++){let R=w[D];R.enabled!==!1&&(R.render(v,A,E,S),R.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(p!==v.outputColorSpace||b!==v.toneMapping){p=v.outputColorSpace,b=v.toneMapping,d.defines={},bt.getTransfer(p)===Nt&&(d.defines.SRGB_TRANSFER="");let D=j4[b];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(_),v.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=C1[r];if(s===void 0&&(s=new Float32Array(r),C1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uu(n,e){let t=I1[e];t===void 0&&(t=new Int32Array(e),I1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function r_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;L1.set(i),n.uniformMatrix2fv(this.addr,!1,L1),Ln(t,i)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;D1.set(i),n.uniformMatrix3fv(this.addr,!1,D1),Ln(t,i)}}function a_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;P1.set(i),n.uniformMatrix4fv(this.addr,!1,P1),Ln(t,i)}}function o_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function du(n){return n.version===0&&(n.compareFunction=of,n.needsUpdate=!0),n}function m_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=du($1):s=J1,t.setTexture2D(e||s,r)}function g_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||em,r)}function x_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=du(j1):s=tm,t.setTextureCube(e||s,r)}function __(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Q1,r)}function v_(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return __}}function y_(n,e){n.uniform1fv(this.addr,e)}function b_(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function S_(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function M_(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function w_(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T_(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A_(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E_(n,e){n.uniform1iv(this.addr,e)}function R_(n,e){n.uniform2iv(this.addr,e)}function C_(n,e){n.uniform3iv(this.addr,e)}function I_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function D_(n,e){n.uniform2uiv(this.addr,e)}function L_(n,e){n.uniform3uiv(this.addr,e)}function N_(n,e){n.uniform4uiv(this.addr,e)}function F_(n,e,t){let i=this.cache,r=e.length,s=uu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=du($1):a=J1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function U_(n,e,t){let i=this.cache,r=e.length,s=uu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||em,s[a])}function z_(n,e,t){let i=this.cache,r=e.length,s=uu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=du(j1):a=tm;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function k_(n,e,t){let i=this.cache,r=e.length,s=uu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Q1,s[a])}function B_(n){switch(n){case 5126:return y_;case 35664:return b_;case 35665:return S_;case 35666:return M_;case 35674:return w_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return E_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return D_;case 36295:return L_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}function N1(n,e){n.seq.push(e),n.map[e.id]=e}function O_(n,e,t){let i=n.name,r=i.length;for(vf.lastIndex=0;;){let s=vf.exec(i),a=vf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){N1(t,c===void 0?new Sf(o,n,e):new Mf(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new wf(o),N1(t,d)),t=d}}}function F1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function V_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function W_(n){bt._getMatrix(U1,bt.workingColorSpace,n);let e=`mat3( ${U1.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case el:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function z1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+V_(n.getShaderSource(e),o)}else return s}function X_(n,e){let t=W_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function K_(n,e){let t=q_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Z_(){bt.getLuminanceCoefficients(au);let n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nl).join(`
`)}function J_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Nl(n){return n!==""}function k1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Tf(n){return n.replace(j_,Q_)}function Q_(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tf(t)}function O1(n){return n.replace(ev,tv)}function tv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function H1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iv(n){return nv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function sv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ov(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":av[n.combine]||"ENVMAP_BLENDING_NONE"}function lv(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sv(t),d=ov(t),u=Y_(t),f=J_(s),p=r.createProgram(),b,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Nl).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Nl).join(`
`),g.length>0&&(g+=`
`)):(b=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nl).join(`
`),g=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Fr?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nl).join(`
`)),a=Tf(a),a=k1(a,t),a=B1(a,t),o=Tf(o),o=k1(o,t),o=B1(o,t),a=O1(a),o=O1(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+b+a,w=x+g+o,y=F1(r,r.VERTEX_SHADER,_),T=F1(r,r.FRAGMENT_SHADER,w);r.attachShader(p,y),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function v(A){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(T)||"",F=D.trim(),O=R.trim(),H=P.trim(),q=!0,ee=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,y,T);else{let L=z1(r,y,"vertex"),B=z1(r,T,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+L+`
`+B)}else F!==""?Xe("WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(ee=!1);ee&&(A.diagnostics={runnable:q,programLog:F,vertexShader:{log:O,prefix:b},fragmentShader:{log:H,prefix:g}})}r.deleteShader(y),r.deleteShader(T),m=new fo(r,p),S=$_(r,p)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,H_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function hv(n){return n===bs||n===Cl||n===Il}function uv(n,e,t,i,r,s){let a=new Xa,o=new Af,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,S,E,A,D,R){let P=A.fog,F=D.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=e.get(m.envMap||O,H),ee=u[m.type],L=i.precision;m.precision!==null&&(L=i.getMaxPrecision(m.precision),L!==m.precision&&Xe("WebGLProgram.getParameters:",m.precision,"not supported, using",L,"instead."));let B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q=B!==void 0?B.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let Pe,te,oe,be;if(ee){let Te=kr[ee];Pe=Te.vertexShader,te=Te.fragmentShader}else{Pe=m.vertexShader,te=m.fragmentShader;let Te=o.getVertexShaderStage(m),ht=o.getFragmentShaderStage(m);o.update(m,Te,ht),oe=Te.id,be=ht.id}let Fe=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,ze=!!m.map,ot=!!m.matcap,Ce=!!q,tt=Ce&&q.isPMREMTexture===!0,Tt=!!m.aoMap,_t=!!m.lightMap,Ue=!!m.bumpMap&&m.wireframe===!1,gt=!!m.normalMap,nn=!!m.displacementMap,Ut=!!m.emissiveMap,rn=!!m.metalnessMap,pn=!!m.roughnessMap,ln=m.anisotropy>0,W=m.clearcoat>0,yn=m.diffuseRoughness>0,Pt=m.dispersion>0,nt=m.retroreflectivity>0,pe=m.iridescence>0,N=m.sheen>0,G=m.transmission>0,ae=ln&&!!m.anisotropyMap,C=W&&!!m.clearcoatMap,M=W&&!!m.clearcoatNormalMap,k=W&&!!m.clearcoatRoughnessMap,K=yn&&!!m.diffuseRoughnessMap,Z=pe&&!!m.iridescenceMap,re=pe&&!!m.iridescenceThicknessMap,se=N&&!!m.sheenColorMap,j=N&&!!m.sheenRoughnessMap,$=!!m.specularMap,fe=!!m.specularColorMap,Me=!!m.specularIntensityMap,z=G&&!!m.transmissionMap,ie=G&&!!m.thicknessMap,he=!!m.gradientMap,me=!!m.alphaMap,Se=m.alphaTest>0,we=!!m.alphaHash,Je=!!m.extensions,ue=Fr;m.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let ct=tt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Be={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:Pe,fragmentShader:te,defines:m.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:L,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:ot,envMap:Ce,envMapMode:Ce&&q.mapping,envMapPMREM:tt,envMapMaxLod:tt?ct.length-1:null,envMapSize:tt?ct[0].width:null,aoMap:Tt,lightMap:_t,bumpMap:Ue,normalMap:gt,displacementMap:nn,emissiveMap:Ut,normalMapObjectSpace:gt&&m.normalMapType===h1,normalMapTangentSpace:gt&&m.normalMapType===Pl,packedNormalMap:gt&&m.normalMapType===Pl&&hv(m.normalMap.format),metalnessMap:rn,roughnessMap:pn,anisotropy:ln,anisotropyMap:ae,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:yn,diffuseRoughnessMap:K,dispersion:Pt,retroreflection:nt,iridescence:pe,iridescenceMap:Z,iridescenceThicknessMap:re,sheen:N,sheenColorMap:se,sheenRoughnessMap:j,specularMap:$,specularColorMap:fe,specularIntensityMap:Me,transmission:G,transmissionMap:z,thicknessMap:ie,gradientMap:he,opaque:m.transparent===!1&&m.blending===ho&&m.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:we,combine:m.combine,mapUv:ze&&f(m.map.channel),aoMapUv:Tt&&f(m.aoMap.channel),lightMapUv:_t&&f(m.lightMap.channel),bumpMapUv:Ue&&f(m.bumpMap.channel),normalMapUv:gt&&f(m.normalMap.channel),displacementMapUv:nn&&f(m.displacementMap.channel),emissiveMapUv:Ut&&f(m.emissiveMap.channel),metalnessMapUv:rn&&f(m.metalnessMap.channel),roughnessMapUv:pn&&f(m.roughnessMap.channel),anisotropyMapUv:ae&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:se&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:$&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:Me&&f(m.specularIntensityMap.channel),transmissionMapUv:z&&f(m.transmissionMap.channel),thicknessMapUv:ie&&f(m.thicknessMap.channel),alphaMapUv:me&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gt||ln),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(ze||me),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&gt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&bt.getTransfer(m.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ut&&m.emissiveMap.isVideoTexture===!0&&bt.getTransfer(m.emissiveMap.colorSpace)===Nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===sn,flipSided:m.side===qn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function b(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)S.push(E),S.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(g(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let S=u[m.type],E;if(S){let A=kr[S];E=M1.clone(A.uniforms)}else E=m.uniforms;return E}function w(m,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new lv(n,S,m,r),c.push(E),h.set(S,E)),E}function y(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:v}}function dv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function V1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,b,g,x){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:x},n[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=g,_.group=x),e++,_}function l(u,f,p,b,g,x,_){_.reversedDepth===!0&&(g=-g);let w=o(u,f,p,b,g,x);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):t.push(w)}function c(u,f,p,b,g,x){let _=o(u,f,p,b,g,x);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||fv),i.length>1&&i.sort(f||G1),r.length>1&&r.sort(f||G1)}function d(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function pv(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new V1,n.set(i,[a])):r>=s.length?(a=new V1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ye};break;case"SpotLight":t={position:new X,direction:new X,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function gv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function _v(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vv(n){let e=new mv,t=gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,s=new st,a=new st;function o(c){let h=0,d=0,u=0,f=0,p=0,b=0,g=0,x=0,_=0,w=0,y=0,T=0,v=0,m=0,S=0,E=0;c.sort(_v);for(let D=0,R=c.length;D<R;D++){let P=c[D],F=P.color,O=P.intensity,H=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bs?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(P.isSunLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[p]=B,i.sunShadowMap[p]=q;let Q=L.getViewportCount();for(let le=0;le<Q;le++)i.sunShadowMatrix[b+le]=L.getMatrix(le),i.sunShadowCascade[b+le]=L._cascadeData[le];b+=Q,p++}i.sun[f]=ee,f++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=P.shadow.matrix,T++}i.directional[g]=ee,g++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(F).multiplyScalar(O),ee.distance=H,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,i.spot[_]=ee;let L=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,L.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=L.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=q,m++}_++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(F).multiplyScalar(O),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=ee,w++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,i.pointShadow[x]=B,i.pointShadowMap[x]=q,i.pointShadowMatrix[x]=P.shadow.matrix,v++}i.point[x]=ee,x++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(O),ee.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[y]=ee,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==v||A.numSpotShadows!==m||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=w,i.point.length=x,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=g,A.pointLength=x,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=v,A.numSpotShadows=m,A.numSpotMaps=S,i.version=xv++)}function l(c,h){let d=0,u=0,f=0,p=0,b=0,g=0,x=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),u++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),a.identity(),s.copy(y.matrixWorld),s.premultiply(x),a.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function W1(n){let e=new vv(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new W1(n),e.set(r,[o])):s>=a.length?(o=new W1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Tv(n,e,t){let i=new ms,r=new qe,s=new qe,a=new Ct,o=new sh,l=new ah,c={},h=t.maxTextureSize,d={[vs]:qn,[qn]:vs,[sn]:sn},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:bv,fragmentShader:Sv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ht(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let x=this.type;this.render=function(v,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===O0&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let E=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Js),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=x!==this.type;P&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=v.length;F<O;F++){let H=v[F],q=H.shadow;if(q===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ee=q.getFrameExtents();r.multiply(ee),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,q.mapSize.y=s.y));let L=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=L,q.map===null||P===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===co){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new oi(r.x,r.y,{format:bs,type:xr,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Jr(r.x,r.y,ei),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Dr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt}else H.isPointLight?(q.map=new Fl(r.x),q.map.depthTexture=new cl(r.x,gr)):(q.map=new oi(r.x,r.y),q.map.depthTexture=new Jr(r.x,r.y,gr)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Dr,this.type===Ys?(q.map.depthTexture.compareFunction=L?af:sf,q.map.depthTexture.minFilter=Xn,q.map.depthTexture.magFilter=Xn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let B=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,S);let Q=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let le=0;le<B;le++){let Pe=q.getCamera(le);if(H.isPointLight){let te=q.camera,oe=q.matrix,be=H.distance||te.far;be!==te.far&&(te.far=be,te.updateProjectionMatrix()),Ll.setFromMatrixPosition(H.matrixWorld),te.position.copy(Ll),yf.copy(te.position),yf.add(Mv[le]),te.up.copy(wv[le]),te.lookAt(yf),te.updateMatrixWorld(),oe.makeTranslation(-Ll.x,-Ll.y,-Ll.z),X1.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),q._frustum.setFromProjectionMatrix(X1,te.coordinateSystem,te.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,le),n.clear();else{le===0&&(n.setRenderTarget(q.map),n.clear());let te=q.getViewport(le);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),R.viewport(a)}i=q.getFrustum(le),y(m,S,Pe,H,Q,this.type)}q.isPointLightShadow!==!0&&this.type===co&&_(q,S),q.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(E,A,D)};function _(v,m){let S=e.update(b);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new oi(r.x,r.y,{format:bs,type:xr}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,S,u,b,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,S,f,b,null)}function w(v,m,S,E){let A=null,D=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=A.uuid,P=m.uuid,F=c[R];F===void 0&&(F={},c[R]=F);let O=F[P];O===void 0&&(O=A.clone(),F[P]=O,m.addEventListener("dispose",T)),A=O}if(A.visible=m.visible,A.wireframe=m.wireframe,E===co?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:d[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=S}return A}function y(v,m,S,E,A,D){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===co)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let F=e.update(v),O=v.material;if(Array.isArray(O)){let H=F.groups;for(let q=0,ee=H.length;q<ee;q++){let L=H[q],B=O[L.materialIndex];if(B&&B.visible){let Q=w(v,B,E,D);v.onBeforeShadow(n,v,m,S,F,Q,L),n.renderBufferDirect(S,null,F,Q,v,L),v.onAfterShadow(n,v,m,S,F,Q,L)}}}else if(O.visible){let H=w(v,O,E,D);v.onBeforeShadow(n,v,m,S,F,H,null),n.renderBufferDirect(S,null,F,H,v,null),v.onAfterShadow(n,v,m,S,F,H,null)}}let P=v.children;for(let F=0,O=P.length;F<O;F++)y(P[F],m,S,E,A,D)}function T(v){v.target.removeEventListener("dispose",T);for(let S in c){let E=c[S],A=v.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Av(n,e){function t(){let z=!1,ie=new Ct,he=null,me=new Ct(0,0,0,0);return{setMask:function(Se){he!==Se&&!z&&(n.colorMask(Se,Se,Se,Se),he=Se)},setLocked:function(Se){z=Se},setClear:function(Se,we,Je,ue,ct){ct===!0&&(Se*=ue,we*=ue,Je*=ue),ie.set(Se,we,Je,ue),me.equals(ie)===!1&&(n.clearColor(Se,we,Je,ue),me.copy(ie))},reset:function(){z=!1,he=null,me.set(-1,0,0,0)}}}function i(){let z=!1,ie=!1,he=null,me=null,Se=null;return{setReversed:function(we){if(ie!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ie=we;let ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return ie},setTest:function(we){we?ge(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(we){he!==we&&!z&&(n.depthMask(we),he=we)},setFunc:function(we){if(ie&&(we=y1[we]),me!==we){switch(we){case Wc:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Ba:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=we}},setLocked:function(we){z=we},setClear:function(we){Se!==we&&(Se=we,ie&&(we=1-we),n.clearDepth(we))},reset:function(){z=!1,he=null,me=null,Se=null,ie=!1}}}function r(){let z=!1,ie=null,he=null,me=null,Se=null,we=null,Je=null,ue=null,ct=null;return{setTest:function(Be){z||(Be?ge(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Be){ie!==Be&&!z&&(n.stencilMask(Be),ie=Be)},setFunc:function(Be,Te,ht){(he!==Be||me!==Te||Se!==ht)&&(n.stencilFunc(Be,Te,ht),he=Be,me=Te,Se=ht)},setOp:function(Be,Te,ht){(we!==Be||Je!==Te||ue!==ht)&&(n.stencilOp(Be,Te,ht),we=Be,Je=Te,ue=ht)},setLocked:function(Be){z=Be},setClear:function(Be){ct!==Be&&(n.clearStencil(Be),ct=Be)},reset:function(){z=!1,ie=null,he=null,me=null,Se=null,we=null,Je=null,ue=null,ct=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],b=null,g=!1,x=null,_=null,w=null,y=null,T=null,v=null,m=null,S=new Ye(0,0,0),E=0,A=!1,D=null,R=null,P=null,F=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(L)[1]),q=ee>=1):L.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),q=ee>=2);let B=null,Q={},le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),te=new Ct().fromArray(le),oe=new Ct().fromArray(Pe);function be(z,ie,he,me){let Se=new Uint8Array(4),we=n.createTexture();n.bindTexture(z,we),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<he;Je++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ie+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return we}let Fe={};Fe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Ba),gt(!1),nn(Bd),ge(n.CULL_FACE),_t(Js);function ge(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function De(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function wt(z,ie){return z===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ie&&u[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),u[n.DRAW_FRAMEBUFFER]=ie,u[n.READ_FRAMEBUFFER]=ie,!0):u[z]===ie?!1:(n.bindFramebuffer(z,ie),u[z]=ie,!0)}function ze(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),u[z]||null}function ot(z,ie){let he=p,me=!1;if(z){he=f.get(ie),he===void 0&&(he=[],f.set(ie,he));let Se=z.textures;if(he.length!==Se.length||he[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Je=Se.length;we<Je;we++)he[we]=n.COLOR_ATTACHMENT0+we;he.length=Se.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function Ce(z){return b!==z?(n.useProgram(z),b=z,!0):!1}let tt={[$s]:n.FUNC_ADD,[G0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};tt[W0]=n.MIN,tt[X0]=n.MAX;let Tt={[q0]:n.ZERO,[K0]:n.ONE,[Z0]:n.SRC_COLOR,[Gd]:n.SRC_ALPHA,[e1]:n.SRC_ALPHA_SATURATE,[j0]:n.DST_COLOR,[J0]:n.DST_ALPHA,[Y0]:n.ONE_MINUS_SRC_COLOR,[Vd]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[t1]:n.CONSTANT_COLOR,[n1]:n.ONE_MINUS_CONSTANT_COLOR,[i1]:n.CONSTANT_ALPHA,[r1]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(z,ie,he,me,Se,we,Je,ue,ct,Be){if(z===Js){g===!0&&(De(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),z!==H0){if(z!==x||Be!==A){if((_!==$s||T!==$s)&&(n.blendEquation(n.FUNC_ADD),_=$s,T=$s),Be)switch(z){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFunc(n.ONE,n.ONE);break;case Od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",z);break}else switch(z){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Od:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",z);break}w=null,y=null,v=null,m=null,S.set(0,0,0),E=0,x=z,A=Be}return}Se=Se||ie,we=we||he,Je=Je||me,(ie!==_||Se!==T)&&(n.blendEquationSeparate(tt[ie],tt[Se]),_=ie,T=Se),(he!==w||me!==y||we!==v||Je!==m)&&(n.blendFuncSeparate(Tt[he],Tt[me],Tt[we],Tt[Je]),w=he,y=me,v=we,m=Je),(ue.equals(S)===!1||ct!==E)&&(n.blendColor(ue.r,ue.g,ue.b,ct),S.copy(ue),E=ct),x=z,A=!1}function Ue(z,ie){z.side===sn?De(n.CULL_FACE):ge(n.CULL_FACE);let he=z.side===qn;ie&&(he=!he),gt(he),z.blending===ho&&z.transparent===!1?_t(Js):_t(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let me=z.stencilWrite;o.setTest(me),me&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){D!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),D=z)}function nn(z){z!==k0?(ge(n.CULL_FACE),z!==R&&(z===Bd?n.cullFace(n.BACK):z===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),R=z}function Ut(z){z!==P&&(q&&n.lineWidth(z),P=z)}function rn(z,ie,he){z?(ge(n.POLYGON_OFFSET_FILL),(F!==ie||O!==he)&&(F=ie,O=he,a.getReversed()&&(ie=-ie,he=-he),n.polygonOffset(ie,he))):De(n.POLYGON_OFFSET_FILL)}function pn(z){z?ge(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function ln(z){z===void 0&&(z=n.TEXTURE0+H-1),B!==z&&(n.activeTexture(z),B=z)}function W(z,ie,he){he===void 0&&(B===null?he=n.TEXTURE0+H-1:he=B);let me=Q[he];me===void 0&&(me={type:void 0,texture:void 0},Q[he]=me),(me.type!==z||me.texture!==ie)&&(B!==he&&(n.activeTexture(he),B=he),n.bindTexture(z,ie||Fe[z]),me.type=z,me.texture=ie)}function yn(){let z=Q[B];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function pe(){try{n.texSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function N(){try{n.texSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function C(){try{n.texStorage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function M(){try{n.texStorage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function k(){try{n.texImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function K(){try{n.texImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function Z(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function re(z,ie){d[z]!==ie&&(n.pixelStorei(z,ie),d[z]=ie)}function se(z){te.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function j(z){oe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function $(z,ie){let he=c.get(ie);he===void 0&&(he=new WeakMap,c.set(ie,he));let me=he.get(z);me===void 0&&(me=n.getUniformBlockIndex(ie,z.name),n.uniformBlockBinding(ie,me,me),he.set(z,me))}function fe(z,ie,he){let Se=c.get(ie).get(z);l[Se]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,he),l[Se]=he)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,Q={},u={},l={},f=new WeakMap,p=[],b=null,g=!1,x=null,_=null,w=null,y=null,T=null,v=null,m=null,S=new Ye(0,0,0),E=0,A=!1,D=null,R=null,P=null,F=null,O=null,te.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:De,bindFramebuffer:wt,getBoundFramebuffer:ze,drawBuffers:ot,useProgram:Ce,setBlending:_t,setMaterial:Ue,setFlipSided:gt,setCullFace:nn,setLineWidth:Ut,setPolygonOffset:rn,setScissorTest:pn,activeTexture:ln,bindTexture:W,unbindTexture:yn,compressedTexImage2D:Pt,compressedTexImage3D:nt,texImage2D:k,texImage3D:K,pixelStorei:re,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:M,texSubImage2D:pe,texSubImage3D:N,compressedTexSubImage2D:G,compressedTexSubImage3D:ae,scissor:se,viewport:j,reset:Me}}function Ev(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,b=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return g?new OffscreenCanvas(C,M):Ha("canvas")}function _(C,M,k){let K=1,Z=ae(C);if((Z.width>k||Z.height>k)&&(K=k/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(K*Z.width),se=Math.floor(K*Z.height);u===void 0&&(u=x(re,se));let j=M?x(re,se):u;return j.width=re,j.height=se,j.getContext("2d").drawImage(C,0,0,re,se),Xe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+se+")."),j}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function w(C){return C.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,M,k,K,Z,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se;K&&(se=e.get("EXT_texture_norm16"),se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&se&&(j=se.R16_EXT),k===n.SHORT&&se&&(j=se.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),M===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&se&&(j=se.RG16_EXT),k===n.SHORT&&se&&(j=se.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&se&&(j=se.RGB16_EXT),k===n.SHORT&&se&&(j=se.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let $=re?el:bt.getTransfer(Z);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=$===Nt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&se&&(j=se.RGBA16_EXT),k===n.SHORT&&se&&(j=se.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(C,M){let k;return C?M===null||M===gr||M===js?k=n.DEPTH24_STENCIL8:M===ei?k=n.DEPTH32F_STENCIL8:M===uo&&(k=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gr||M===js?k=n.DEPTH_COMPONENT24:M===ei?k=n.DEPTH_COMPONENT32F:M===uo&&(k=n.DEPTH_COMPONENT16),k}function S(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=new WeakRef(C);i.get(C).__ref=M,p.add(M),b.register(C,M,M)}function A(C){let M=i.get(C).__ref;M!==void 0&&(p.delete(M),b.unregister(M))}function D(C){P(C.target)}function R(C){F(C.target)}function P(C){C.removeEventListener("dispose",D),A(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",R),A(C),ee(C)}function O(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):P(M))}p.clear(),d.clear()}function H(C){let M=i.get(C);if(M.__webglInit===void 0)return;let k=C.source,K=f.get(k);if(K){let Z=K[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&q(C),Object.keys(K).length===0&&f.delete(k)}i.remove(C)}function q(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let k=C.source,K=f.get(k);delete K[M.__cacheKey],a.memory.textures--}function ee(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&P(k),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let re=0;re<M.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=C.textures;for(let Z=0,re=K.length;Z<re;Z++){let se=i.get(K[Z]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(K[Z])}i.remove(C)}let L=0;function B(){L=0}function Q(){return L}function le(C){L=C}function Pe(){let C=L;return C>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function te(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function oe(C,M){let k=i.get(C);if(C.isVideoTexture&&N(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let K=C.image;if(K===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function be(C,M){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){_t(k,C,M);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Fe(C,M){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){_t(k,C,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function ge(C,M){let k=i.get(C);if(C.version>0&&k.__version!==C.version){Ue(k,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let De={[Yr]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[$c]:n.MIRRORED_REPEAT},wt={[Qt]:n.NEAREST,[vh]:n.NEAREST_MIPMAP_NEAREST,[wl]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[l1]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},ze={[d1]:n.NEVER,[of]:n.ALWAYS,[f1]:n.LESS,[sf]:n.LEQUAL,[p1]:n.EQUAL,[af]:n.GEQUAL,[m1]:n.GREATER,[g1]:n.NOTEQUAL};function ot(C,M){let k=M.magFilter,K=M.minFilter;if(M.type===ei&&M.format!==Dr&&M.format!==Ur&&e.has("OES_texture_float_linear")===!1&&((k!==Qt||K!==Qt&&K!==vh)&&Pr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Qt,K=K!==Qt&&K!==Xn&&M.mipmaps.length>0?vh:Qt),n.texParameteri(C,n.TEXTURE_WRAP_S,De[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,De[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,De[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,wt[k]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,wt[K]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==wl&&M.minFilter!==jr||M.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ce(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",D),E(M));let K=M.source,Z=f.get(K);Z===void 0&&(Z={},f.set(K,Z));let re=te(M);if(re!==C.__cacheKey){Z[re]===void 0&&(Z[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[re].usedTimes++;let se=Z[C.__cacheKey];se!==void 0&&(Z[C.__cacheKey].usedTimes--,se.usedTimes===0&&q(M)),C.__cacheKey=re,C.__webglTexture=Z[re].texture}return k}function tt(C,M,k){return Math.floor(Math.floor(C/k)/M)}function Tt(C,M,k,K){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,K,M.data);else{re.sort((Me,z)=>Me.start-z.start);let se=0;for(let Me=1;Me<re.length;Me++){let z=re[se],ie=re[Me],he=z.start+z.count,me=tt(ie.start,M.width,4),Se=tt(z.start,M.width,4);ie.start<=he+1&&me===Se&&tt(ie.start+ie.count-1,M.width,4)===me?z.count=Math.max(z.count,ie.start+ie.count-z.start):(++se,re[se]=ie)}re.length=se+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Me=0,z=re.length;Me<z;Me++){let ie=re[Me],he=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),Se=he%M.width,we=Math.floor(he/M.width),Je=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Se,we,Je,ue,k,K,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function _t(C,M,k){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);let Z=Ce(C,M),re=M.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+k);let se=i.get(re);if(re.version!==se.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=bt.getPrimaries(bt.workingColorSpace),ct=M.colorSpace===_r?null:bt.getPrimaries(M.colorSpace),Be=M.colorSpace===_r||ue===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let $=_(M.image,!1,r.maxTextureSize);$=G(M,$);let fe=s.convert(M.format,M.colorSpace),Me=s.convert(M.type),z=v(M.internalFormat,fe,Me,M.normalized,M.colorSpace,M.isVideoTexture);ot(K,M);let ie,he=M.mipmaps,me=M.isVideoTexture!==!0,Se=se.__version===void 0||Z===!0,we=re.dataReady,Je=S(M,$);if(M.isDepthTexture)z=m(M.format===Ur,M.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,z,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,z,$.width,$.height,0,fe,Me,null));else if(M.isDataTexture)if(he.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Je,z,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)ie=he[ue],me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,fe,Me,ie.data):t.texImage2D(n.TEXTURE_2D,ue,z,ie.width,ie.height,0,fe,Me,ie.data);M.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Je,z,$.width,$.height),we&&Tt(M,$,fe,Me)):t.texImage2D(n.TEXTURE_2D,0,z,$.width,$.height,0,fe,Me,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,z,he[0].width,he[0].height,$.depth);for(let ue=0,ct=he.length;ue<ct;ue++)if(ie=he[ue],M.format!==Zi)if(fe!==null)if(me){if(we)if(M.layerUpdates.size>0){let Be=xf(ie.width,ie.height,M.format,M.type);for(let Te of M.layerUpdates){let ht=ie.data.subarray(Te*Be/ie.data.BYTES_PER_ELEMENT,(Te+1)*Be/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Te,ie.width,ie.height,1,fe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,$.depth,fe,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,z,ie.width,ie.height,$.depth,0,ie.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,$.depth,fe,Me,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,z,ie.width,ie.height,$.depth,0,fe,Me,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Je,z,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)ie=he[ue],M.format!==Zi?fe!==null?me?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,fe,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,z,ie.width,ie.height,0,ie.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,fe,Me,ie.data):t.texImage2D(n.TEXTURE_2D,ue,z,ie.width,ie.height,0,fe,Me,ie.data)}else if(M.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,z,$.width,$.height,$.depth),we)if(M.layerUpdates.size>0){let ue=xf($.width,$.height,M.format,M.type);for(let ct of M.layerUpdates){let Be=$.data.subarray(ct*ue/$.data.BYTES_PER_ELEMENT,(ct+1)*ue/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,$.width,$.height,1,fe,Me,Be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Me,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,$.width,$.height,$.depth,0,fe,Me,$.data);else if(M.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Je,z,$.width,$.height,$.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Me,$.data)):t.texImage3D(n.TEXTURE_3D,0,z,$.width,$.height,$.depth,0,fe,Me,$.data);else if(M.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Je,z,$.width,$.height);else{let ue=$.width,ct=$.height;for(let Be=0;Be<Je;Be++)t.texImage2D(n.TEXTURE_2D,Be,z,ue,ct,0,fe,Me,null),ue>>=1,ct>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ue){ue.appendChild($),d.add(M),ue.onpaint=ht=>{let wn=ht.changedElements;for(let or of d)wn.includes(or.image)&&(or.needsUpdate=!0)},ue.requestPaint();return}let ct;try{ct=ue.getElementImageDefaultSize($)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ue.requestPaint();return}let Be=Math.ceil(ct.width),Te=Math.ceil(ct.height);if(Be===0||Te===0)return;(Se||C.__width!==Be||C.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Be,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Se){let ue=ae(he[0]);t.texStorage2D(n.TEXTURE_2D,Je,z,ue.width,ue.height)}for(let ue=0,ct=he.length;ue<ct;ue++)ie=he[ue],me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe,Me,ie):t.texImage2D(n.TEXTURE_2D,ue,z,fe,Me,ie);M.generateMipmaps=!1}else if(me){if(Se){let ue=ae($);t.texStorage2D(n.TEXTURE_2D,Je,z,ue.width,ue.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Me,$)}else t.texImage2D(n.TEXTURE_2D,0,z,fe,Me,$);w(M)&&M.mipmapsAutoUpdate===!0&&y(K),se.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ue(C,M,k){if(M.image.length!==6)return;let K=Ce(C,M),Z=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let re=i.get(Z);if(Z.version!==re.__version||K===!0){t.activeTexture(n.TEXTURE0+k);let se=bt.getPrimaries(bt.workingColorSpace),j=M.colorSpace===_r?null:bt.getPrimaries(M.colorSpace),$=M.colorSpace===_r||se===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Me=M.image[0]&&M.image[0].isDataTexture,z=[];for(let Te=0;Te<6;Te++)!fe&&!Me?z[Te]=_(M.image[Te],!0,r.maxCubemapSize):z[Te]=Me?M.image[Te].image:M.image[Te],z[Te]=G(M,z[Te]);let ie=z[0],he=s.convert(M.format,M.colorSpace),me=s.convert(M.type),Se=v(M.internalFormat,he,me,M.normalized,M.colorSpace),we=M.isVideoTexture!==!0,Je=re.__version===void 0||K===!0,ue=Z.dataReady,ct=S(M,ie);ot(n.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(Se=m(M.format===Ur,M.type),Je)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,ie.width,ie.height,0,he,me,null)}else if(fe){we&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,ie.width,ie.height);for(let Te=0;Te<6;Te++){Be=z[Te].mipmaps;for(let ht=0;ht<Be.length;ht++){let wn=Be[ht];M.format!==Zi?he!==null?we?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,wn.width,wn.height,he,wn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Se,wn.width,wn.height,0,wn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,wn.width,wn.height,he,me,wn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Se,wn.width,wn.height,0,he,me,wn.data)}}}else{if(Be=M.mipmaps,we&&Je){Be.length>0&&ct++;let Te=ae(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Me){we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,z[Te].width,z[Te].height,he,me,z[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,z[Te].width,z[Te].height,0,he,me,z[Te].data);for(let ht=0;ht<Be.length;ht++){let or=Be[ht].image[Te].image;we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,or.width,or.height,he,me,or.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Se,or.width,or.height,0,he,me,or.data)}}else{we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he,me,z[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,he,me,z[Te]);for(let ht=0;ht<Be.length;ht++){let wn=Be[ht];we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,he,me,wn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Se,he,me,wn.image[Te])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),re.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function gt(C,M,k,K,Z,re){let se=s.convert(k.format,k.colorSpace),j=s.convert(k.type),$=v(k.internalFormat,se,j,k.normalized,k.colorSpace),fe=i.get(M),Me=i.get(k);if(Me.__renderTarget=M,!fe.__hasExternalTextures){let z=Math.max(1,M.width>>re),ie=Math.max(1,M.height>>re);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,$,z,ie,M.depth,0,se,j,null):t.texImage2D(Z,re,$,z,ie,0,se,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,Me.__webglTexture,0,nt(M)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,Me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(C,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,Z=K&&K.isDepthTexture?K.type:null,re=m(M.stencilBuffer,Z),se=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(M),re,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(M),re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,C)}else{let K=M.textures;for(let Z=0;Z<K.length;Z++){let re=K[Z],se=s.convert(re.format,re.colorSpace),j=s.convert(re.type),$=v(re.internalFormat,se,j,re.normalized,re.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(M),$,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(M),$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(C,M,k){let K=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(M.depthTexture);Z.__renderTarget=M;let re=K?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||re.width!==M.width||re.height!==M.height)&&(re.width=M.width,re.height=M.height,M.depthTexture.needsUpdate=!0),K?ge(M.depthTexture,0):oe(M.depthTexture,0);let se=Z.__webglTexture,j=nt(M),$=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,fe=M.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Dr)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else if(M.depthTexture.format===Ur)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(C){let M=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let K=0;K<6;K++)Ut(M.__webglFramebuffer[K],C,K);else C.texture.mipmaps.length>0?Ut(M.__webglFramebuffer[0],C,0):Ut(M.__webglFramebuffer,C,0);else if(k){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=n.createRenderbuffer(),nn(M.__webglDepthbuffer[K],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),nn(M.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(C,M,k){let K=i.get(C);M!==void 0&&gt(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&rn(C)}function ln(C){let M=C.texture,k=i.get(C),K=i.get(M);C.addEventListener("dispose",R),E(C);let Z=C.textures,re=C.isWebGLCubeRenderTarget===!0,se=Z.length>1;if(se||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[j][$]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(se)for(let j=0,$=Z.length;j<$;j++){let fe=i.get(Z[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&pe(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){let $=Z[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let fe=s.convert($.format,$.colorSpace),Me=s.convert($.type),z=v($.internalFormat,fe,Me,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),ie=nt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,z,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ot(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)gt(k.__webglFramebuffer[j][$],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else gt(k.__webglFramebuffer[j],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(se){for(let j=0,$=Z.length;j<$;j++){let fe=Z[j],Me=i.get(fe),z=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,Me.__webglTexture),ot(z,fe),gt(k.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+j,z,0),w(fe)&&y(z)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,K.__webglTexture),ot(j,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)gt(k.__webglFramebuffer[$],C,M,n.COLOR_ATTACHMENT0,j,$);else gt(k.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,j,0);w(M)?y(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rn(C)}function W(C){let M=C.textures;for(let k=0,K=M.length;k<K;k++){let Z=M[k];if(w(Z)&&Z.mipmapsAutoUpdate===!0){let re=T(C),se=i.get(Z).__webglTexture;t.bindTexture(re,se),y(re),t.unbindTexture()}}}let yn=[];function Pt(C){if(C.samples>0){if(pe(C)===!1){let M=C.textures,k=C.width,K=C.height,Z=n.COLOR_BUFFER_BIT,re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(C),j=M.length>1;if(j)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Me=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Z,n.NEAREST),l===!0&&(yn.length=0,yn.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yn.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Me=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function nt(C){return Math.min(r.maxSamples,C.samples)}function pe(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function N(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function G(C,M){let k=C.colorSpace,K=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Qo&&k!==_r&&(bt.getTransfer(k)===Nt?(K!==Zi||Z!==pi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",k)),M}function ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=B,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=Fe,this.setTextureCube=ge,this.rebindTextures=pn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=O}function Rv(n,e){function t(i,r=_r){let s,a=bt.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===yh)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===rf)return n.RGB;if(i===Zi)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===wh)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===Th)return n.RG_INTEGER;if(i===Ah)return n.RGBA_INTEGER;if(i===Tl||i===Al||i===El||i===Rl)if(a===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eh||i===Rh||i===Ch||i===Ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ph||i===Dh||i===Lh||i===Nh||i===Fh||i===Cl||i===Uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ph||i===Dh)return a===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nh)return s.COMPRESSED_R11_EAC;if(i===Fh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Cl)return s.COMPRESSED_RG11_EAC;if(i===Uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===kh||i===Bh||i===Oh||i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Kh||i===Zh||i===Yh||i===Jh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===jh||i===Qh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$h)return a===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eu||i===tu||i===Il||i===nu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===eu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Dv(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,pf(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,_,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),d(g,x)):x.isMeshPhongMaterial?(s(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),u(g,x),x.isMeshPhysicalMaterial&&f(g,x,y)):x.isMeshMatcapMaterial?(s(g,x),p(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),b(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===qn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===qn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=e.get(x),w=_.envMap,y=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===qn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function b(g,x){let _=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Lv(n,e,t,i){let r={},s={};function a(_,w){let y=w.program;i.uniformBlockBinding(_,y,r[_.id])}function o(_,w){let y=r[_.id];y===void 0&&(p(_),y=l(_),r[_.id]=y,_.addEventListener("dispose",g));let T=w.program;i.updateUBOMapping(_,T);let v=e.render.frame;s[_.id]!==v&&(c(_),s[_.id]=v)}function l(_){let w=n.createBuffer(),y=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=r[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,m=y.length;v<m;v++){let S=y[v];if(Array.isArray(S))for(let E=0,A=S.length;E<A;E++)h(S[E],v,E,T);else h(S,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,y,T){if(u(_,w,y,T)===!0){let v=_.__offset,m=_.value;if(Array.isArray(m)){let S=0;for(let E=0;E<m.length;E++){let A=m[E],D=b(A,!0);d(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function u(_,w,y,T){let v=_.value,m=w+"_"+y;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let S=T[m],E=!1;for(let A=0;A<v.length;A++)f(v[A],S,A)===!0&&(E=!0);return E}return f(v,T,m)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let T=w[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,T=16;for(let m=0,S=w.length;m<S;m++){let E=Array.isArray(w[m])?w[m]:[w[m]];for(let A=0,D=E.length;A<D;A++){let R=E[A],P=Array.isArray(R.value)?R.value:[R.value],F=Array.isArray(w[m])||Array.isArray(R.value),O=y;for(let q=0,ee=P.length;q<ee;q++){let L=P[q],B=b(L,F),Q=y%T,le=Q%B.boundary,Pe=Q+le;y+=le,Pe!==0&&T-Pe<B.storage&&(y+=T-Pe),q===0&&(O=y),y+=B.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((y-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let v=y%T;return v>0&&(y+=T-v),_.__size=y,_.__cache={},this}function b(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let w=_.target;w.removeEventListener("dispose",g),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function x(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:x}}function Fv(){return zr===null&&(zr=new ps(Nv,16,16,bs,xr),zr.name="DFG_LUT",zr.minFilter=Xn,zr.magFilter=Xn,zr.wrapS=Ir,zr.wrapT=Ir,zr.generateMipmaps=!1,zr.needsUpdate=!0),zr}var Y2,J2,$2,j2,Q2,e3,t3,n3,i3,r3,s3,a3,o3,l3,c3,h3,u3,d3,f3,p3,m3,g3,x3,_3,v3,y3,b3,S3,M3,w3,T3,A3,E3,R3,C3,I3,P3,D3,L3,N3,F3,U3,z3,k3,B3,O3,H3,G3,V3,W3,X3,q3,K3,Z3,Y3,J3,$3,j3,Q3,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,bx,Sx,Mx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Dx,Lx,Nx,Fx,Ux,zx,kx,Bx,Ox,Hx,Gx,Vx,Wx,Xx,qx,Kx,Zx,Yx,Jx,$x,jx,Qx,e4,t4,n4,i4,r4,s4,a4,o4,l4,c4,h4,u4,d4,f4,p4,m4,g4,x4,_4,v4,y4,b4,S4,M4,w4,T4,A4,E4,ut,Fl,ou,R4,E1,C4,bf,Ae,kr,su,P4,K1,R1,z4,k4,Z1,Y1,B4,O4,H4,cu,j4,J1,$1,j1,Q1,em,tm,C1,I1,P1,D1,L1,Sf,Mf,wf,vf,fo,H_,G_,U1,q_,au,j_,ev,nv,rv,av,cv,Af,Ef,xv,bv,Sv,Mv,wv,X1,Ll,yf,Cv,Iv,Rf,Cf,Pv,nm,Nv,zr,hu,Ss=Vn(()=>{_f();_f();Y2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J2=`#ifdef USE_ALPHAHASH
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
#endif`,$2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,n3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i3=`#ifdef USE_BATCHING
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
#endif`,r3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l3=`#ifdef USE_IRIDESCENCE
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
#endif`,c3=`#ifdef USE_BUMPMAP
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
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_3=`#define PI 3.141592653589793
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
} // validated`,v3=`vec3 transformedNormal = objectNormal;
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
#endif`,y3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w3="gl_FragColor = linearToOutputTexel( gl_FragColor );",T3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A3=`#ifdef USE_ENVMAP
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
#endif`,E3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R3=`#ifdef USE_ENVMAP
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
#endif`,C3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I3=`#ifdef USE_ENVMAP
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
#endif`,P3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,O3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,H3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X3=`PhysicalMaterial material;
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
#endif`,q3=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,K3=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Y3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,$3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e4=`#include <common>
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
}`,t4=`#if DEPTH_PACKING == 3200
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
}`,n4=`#define DISTANCE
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
}`,i4=`#define DISTANCE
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
}`,r4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a4=`uniform float scale;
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
}`,o4=`uniform vec3 diffuse;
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
}`,l4=`#include <common>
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
}`,c4=`uniform vec3 diffuse;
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
}`,h4=`#define LAMBERT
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
}`,u4=`#define LAMBERT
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
}`,d4=`#define MATCAP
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
}`,f4=`#define MATCAP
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
}`,p4=`#define NORMAL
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
}`,m4=`#define NORMAL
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
}`,g4=`#define PHONG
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
}`,x4=`#define PHONG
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
}`,_4=`#define STANDARD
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
}`,v4=`#define STANDARD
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
}`,y4=`#define TOON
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
}`,b4=`#define TOON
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
}`,S4=`uniform float size;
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
}`,M4=`uniform vec3 diffuse;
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
}`,w4=`#include <common>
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
}`,T4=`uniform vec3 color;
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
}`,A4=`uniform float rotation;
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
}`,E4=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Y2,alphahash_pars_fragment:J2,alphamap_fragment:$2,alphamap_pars_fragment:j2,alphatest_fragment:Q2,alphatest_pars_fragment:e3,aomap_fragment:t3,aomap_pars_fragment:n3,batching_pars_vertex:i3,batching_vertex:r3,begin_vertex:s3,beginnormal_vertex:a3,bsdfs:o3,iridescence_fragment:l3,bumpmap_pars_fragment:c3,clipping_planes_fragment:h3,clipping_planes_pars_fragment:u3,clipping_planes_pars_vertex:d3,clipping_planes_vertex:f3,color_fragment:p3,color_pars_fragment:m3,color_pars_vertex:g3,color_vertex:x3,common:_3,defaultnormal_vertex:v3,displacementmap_pars_vertex:y3,displacementmap_vertex:b3,emissivemap_fragment:S3,emissivemap_pars_fragment:M3,colorspace_fragment:w3,colorspace_pars_fragment:T3,envmap_fragment:A3,envmap_common_pars_fragment:E3,envmap_pars_fragment:R3,envmap_pars_vertex:C3,envmap_physical_pars_fragment:O3,envmap_vertex:I3,fog_vertex:P3,fog_pars_vertex:D3,fog_fragment:L3,fog_pars_fragment:N3,gradientmap_pars_fragment:F3,lightmap_pars_fragment:U3,lights_lambert_fragment:z3,lights_lambert_pars_fragment:k3,lights_pars_begin:B3,lights_toon_fragment:H3,lights_toon_pars_fragment:G3,lights_phong_fragment:V3,lights_phong_pars_fragment:W3,lights_physical_fragment:X3,lights_physical_pars_fragment:q3,lights_fragment_begin:K3,lights_fragment_maps:Z3,lights_fragment_end:Y3,lightprobes_pars_fragment:J3,logdepthbuf_fragment:$3,logdepthbuf_pars_fragment:j3,logdepthbuf_pars_vertex:Q3,logdepthbuf_vertex:ex,map_fragment:tx,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:rx,metalnessmap_fragment:sx,metalnessmap_pars_fragment:ax,morphinstance_vertex:ox,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:Mx,premultiplied_alpha_fragment:wx,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:Ex,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Px,shadowmap_vertex:Dx,shadowmask_pars_fragment:Lx,skinbase_vertex:Nx,skinning_pars_vertex:Fx,skinning_vertex:Ux,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Bx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Vx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Kx,background_vert:Zx,background_frag:Yx,backgroundCube_vert:Jx,backgroundCube_frag:$x,cube_vert:jx,cube_frag:Qx,depth_vert:e4,depth_frag:t4,distance_vert:n4,distance_frag:i4,equirect_vert:r4,equirect_frag:s4,linedashed_vert:a4,linedashed_frag:o4,meshbasic_vert:l4,meshbasic_frag:c4,meshlambert_vert:h4,meshlambert_frag:u4,meshmatcap_vert:d4,meshmatcap_frag:f4,meshnormal_vert:p4,meshnormal_frag:m4,meshphong_vert:g4,meshphong_frag:x4,meshphysical_vert:_4,meshphysical_frag:v4,meshtoon_vert:y4,meshtoon_frag:b4,points_vert:S4,points_frag:M4,shadow_vert:w4,shadow_frag:T4,sprite_vert:A4,sprite_frag:E4},Fl=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ol(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new li(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Js});s.uniforms.tEquirect.value=t;let a=new Ht(r,s),o=t.minFilter;return t.minFilter===jr&&(t.minFilter=Xn),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lo(1,10,null),this._boxMesh=new Ht(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$r||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=A1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};R4=256,E1=256,C4=512,bf=class{constructor(e){this._cubeMapGenerator=new ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Dl(6/s),16),R4),o=Math.min(2*a,E1),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=lu(a,!1,!1),i.texture.minFilter=Xn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I4());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===$r||e.mapping===ys?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Dl(r),E1),C4);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ae={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},kr={basic:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:ti([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:ti([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:ti([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:ti([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:ti([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:ti([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:ti([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:ti([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:ti([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:ti([Ae.lights,Ae.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};kr.physical={uniforms:ti([kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};su={r:0,b:0,g:0},P4=new st,K1=new et;K1.set(-1,0,0,0,1,0,0,0,1);R1=256,z4=3,k4=20,Z1=256,Y1=16,B4=3,O4=new X,H4=new Ye,cu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=O4}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(H4));let g=new lo(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(R1,Dl(e))}_fromTexture(e,t){e.mapping===$r||e.mapping===ys?this._setSize(e.image.length===0?R1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lu(e,!1,!1),i=Math.log2(e)-z4;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G4(),this._integrationMaterial=V4());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Y1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-B4)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Z1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W4());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};j4={[Wd]:"LINEAR_TONE_MAPPING",[Xd]:"REINHARD_TONE_MAPPING",[qd]:"CINEON_TONE_MAPPING",[Kd]:"ACES_FILMIC_TONE_MAPPING",[Yd]:"AGX_TONE_MAPPING",[Jd]:"NEUTRAL_TONE_MAPPING",[Zd]:"CUSTOM_TONE_MAPPING"};J1=new Qn,$1=new Jr(1,1),j1=new cl(1),Q1=new nl,em=new th,tm=new ol,C1=[],I1=[],P1=new Float32Array(16),D1=new Float32Array(9),L1=new Float32Array(4);Sf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}},Mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);O_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};H_=37297,G_=0;U1=new et;q_={[Wd]:"Linear",[Xd]:"Reinhard",[qd]:"Cineon",[Kd]:"ACESFilmic",[Yd]:"AgX",[Jd]:"Neutral",[Zd]:"Custom"};au=new X;j_=/^[ \t]*#include +<([\w\d./]+)>/gm;ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;nv={[Ys]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};rv={[ys]:"ENVMAP_MODE_REFRACTION"};av={[_h]:"ENVMAP_BLENDING_MULTIPLY",[s1]:"ENVMAP_BLENDING_MIX",[a1]:"ENVMAP_BLENDING_ADD"};cv=0,Af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ef(e),t.set(e,i)),i}},Ef=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};xv=0;bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],wv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],X1=new st,Ll=new X,yf=new X;Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:Cv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends Lr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new Rf,x={},_=t.getContextAttributes(),w=null,y=null,T=[],v=[],m=new qe,S=null,E=null,A=new Bn;A.viewport=new Ct;let D=new Bn;D.viewport=new Ct;let R=[A,D],P=new xh,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=T[te];return oe===void 0&&(oe=new qa,T[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=T[te];return oe===void 0&&(oe=new qa,T[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=T[te];return oe===void 0&&(oe=new qa,T[te]=oe),oe.getHandSpace()};function H(te){let oe=v.indexOf(te.inputSource);if(oe===-1)return;let be=T[oe];be!==void 0&&(be.update(te.inputSource,te.frame,c||a),be.dispatchEvent({type:te.type,data:te.inputSource}))}function q(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ee);for(let te=0;te<T.length;te++){let oe=v[te];oe!==null&&(v[te]=null,T[te].disconnect(oe))}F=null,O=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(w),f=null,u=null,d=null,r=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),E!==null){let te=E.camera;te.fov=E.fov,te.zoom=E.zoom,te.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Fe=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Ur:Dr,Fe=_.stencil?js:gr);let De={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(De),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new oi(u.textureWidth,u.textureHeight,{format:Zi,type:pi,depthTexture:new Jr(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:Zi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(te){for(let oe=0;oe<te.removed.length;oe++){let be=te.removed[oe],Fe=v.indexOf(be);Fe>=0&&(v[Fe]=null,T[Fe].disconnect(be))}for(let oe=0;oe<te.added.length;oe++){let be=te.added[oe],Fe=v.indexOf(be);if(Fe===-1){for(let De=0;De<T.length;De++)if(De>=v.length){v.push(be),Fe=De;break}else if(v[De]===null){v[De]=be,Fe=De;break}if(Fe===-1)break}let ge=T[Fe];ge&&ge.connect(be)}}function L(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let oe=te.near,be=te.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),P.near=D.near=A.near=oe,P.far=D.far=A.far=be,(F!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=te.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Fe=te.parent,ge=P.cameras;L(P,Fe);for(let De=0;De<ge.length;De++)L(ge[De],Fe);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&te.isPerspectiveCamera&&(E={camera:te,fov:te.fov,zoom:te.zoom}),B(te,P,Fe)};function B(te,oe,be){be===null?te.matrix.copy(oe.matrixWorld):(te.matrix.copy(be.matrixWorld),te.matrix.invert(),te.matrix.multiply(oe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Va*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(te){return x[te]};let Q=null;function le(te,oe){if(h=oe.getViewerPose(c||a),p=oe,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Fe=!1;be.length!==P.cameras.length&&(P.cameras.length=0,Fe=!0);for(let ze=0;ze<be.length;ze++){let ot=be[ze],Ce=null;if(f!==null)Ce=f.getViewport(ot);else{let Tt=d.getViewSubImage(u,ot);Ce=Tt.viewport,ze===0&&(e.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(y))}let tt=R[ze];tt===void 0&&(tt=new Bn,tt.layers.enable(ze),tt.viewport=new Ct,R[ze]=tt),tt.matrix.fromArray(ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ze===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Fe===!0&&P.cameras.push(tt)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let ze=d.getDepthInformation(be[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,r.renderState)}if(ge&&ge.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<be.length;ze++){let ot=be[ze].camera;if(ot){let Ce=x[ot];Ce||(Ce=new hl,x[ot]=Ce);let tt=d.getCameraImage(ot);Ce.sourceTexture=tt}}}}for(let be=0;be<T.length;be++){let Fe=v[be],ge=T[be];Fe!==null&&ge!==void 0&&ge.update(Fe,oe,c||a)}Q&&Q(te,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Pe=new q1;Pe.setAnimationLoop(le),this.setAnimationLoop=function(te){Q=te},this.dispose=function(){}}},Pv=new st,nm=new et;nm.set(-1,0,0,0,1,0,0,0,1);Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zr=null;hu=class{constructor(e={}){let{canvas:t=x1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Ah,Th,wh]),x=new Set([pi,gr,uo,js,bh,Sh]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],S=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,R=null,P=null,F=null,O=null;this._outputColorSpace=Wn;let H=0,q=0,ee=null,L=-1,B=null,Q=new Ct,le=new Ct,Pe=null,te=new Ye(0),oe=0,be=t.width,Fe=t.height,ge=1,De=null,wt=null,ze=new Ct(0,0,be,Fe),ot=new Ct(0,0,be,Fe),Ce=!1,tt=new ms,Tt=new nh,_t=!1,Ue=!1,gt=new st,nn=new X,Ut=new Ct,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function ln(){return ee===null?ge:1}let W=i;function yn(I,V){return t.getContext(I,V)}let Pt,nt,pe,N,G,ae,C,M,k,K,Z,re,se,j,$,fe,Me,z,ie,he,me,Se,we;try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),W===null){let V="webgl2";if(W=yn(V,I),W===null)throw yn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(I){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+I.message),I}function Je(){Pt=new q4(W),Pt.init(),me=new Rv(W,Pt),nt=new F4(W,Pt,e,me),pe=new Av(W,Pt),nt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),P=W.createFramebuffer(),F=W.createFramebuffer(),O=W.createFramebuffer(),N=new Y4(W),G=new dv,ae=new Ev(W,Pt,pe,G,nt,me,N),C=new X4(A),M=new Z2(W),Se=new L4(W,M),k=new K4(W,M,N,Se),K=new $4(W,k,M,Se,N),z=new J4(W,nt,ae),$=new U4(G),Z=new uv(A,C,Pt,nt,Se,$),re=new Dv(A,G),se=new pv,j=new yv(Pt),Me=new D4(A,C,pe,K,p,l),fe=new Tv(A,K,nt),we=new Lv(W,N,nt,pe),ie=new N4(W,Pt,N),he=new Z4(W,Pt,N),N.programs=Z.programs,A.capabilities=nt,A.extensions=Pt,A.properties=G,A.renderLists=se,A.shadowMap=fe,A.state=pe,A.info=N}b!==pi&&(E=new Q4(b,t.width,t.height,o,r,s));let ue=new Cf(A,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=Pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(I){I===void 0||I===ge||(ge=I,this.setSize(be,Fe,!1))},this.getSize=function(I){return I.set(be,Fe)},this.setSize=function(I,V,ne=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=I,Fe=V,t.width=Math.floor(I*ge),t.height=Math.floor(V*ge),ne===!0&&(t.style.width=I+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(be*ge,Fe*ge).floor()},this.setDrawingBufferSize=function(I,V,ne){be=I,Fe=V,ge=ne,t.width=Math.floor(I*ne),t.height=Math.floor(V*ne),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,V)},this.setEffects=function(I){if(b===pi){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let V=0;V<I.length;V++)if(I[V].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Q)},this.getViewport=function(I){return I.copy(ze)},this.setViewport=function(I,V,ne,Y){I.isVector4?ze.set(I.x,I.y,I.z,I.w):ze.set(I,V,ne,Y),pe.viewport(Q.copy(ze).multiplyScalar(ln()).round())},this.getScissor=function(I){return I.copy(ot)},this.setScissor=function(I,V,ne,Y){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,V,ne,Y),pe.scissor(le.copy(ot).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(I){pe.setScissorTest(Ce=I)},this.setOpaqueSort=function(I){De=I},this.setTransparentSort=function(I){wt=I},this.getClearColor=function(I){return I.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,ne=!0){let Y=0;if(I){let J=!1;if(ee!==null){let _e=ee.texture.format;J=g.has(_e)}if(J){let _e=ee.texture.type,Le=x.has(_e),ve=Me.getClearColor(),Ee=Me.getClearAlpha(),Ve=ve.r,je=ve.g,yt=ve.b;Le?(_[0]=Ve,_[1]=je,_[2]=yt,_[3]=Ee,W.clearBufferuiv(W.COLOR,0,_)):(w[0]=Ve,w[1]=je,w[2]=yt,w[3]=Ee,W.clearBufferiv(W.COLOR,0,w))}else Y|=W.COLOR_BUFFER_BIT}V&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),E!==null&&E.dispose(),Me.dispose(),se.dispose(),j.dispose(),ae.dispose(),G.dispose(),C.dispose(),K.dispose(),k.dispose(),Se.dispose(),we.dispose(),Z.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",kp),ue.removeEventListener("sessionend",Bp),Fs.stop()};function ct(I){I.preventDefault(),tl("WebGLRenderer: Context Lost."),D=!0}function Be(){tl("WebGLRenderer: Context Restored."),D=!1;let I=N.autoReset,V=fe.enabled,ne=fe.autoUpdate,Y=fe.needsUpdate,J=fe.type;Je(),N.autoReset=I,fe.enabled=V,fe.autoUpdate=ne,fe.needsUpdate=Y,fe.type=J}function Te(I){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ht(I){let V=I.target;V.removeEventListener("dispose",ht),wn(V)}function wn(I){or(I),G.remove(I)}function or(I){let V=G.get(I).programs;V!==void 0&&(V.forEach(function(ne){Z.releaseProgram(ne)}),(I.isShaderMaterial||I.isNodeMaterial)&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,ne,Y,J,_e){V===null&&(V=rn);let Le=J.isMesh&&J.matrixWorld.determinantAffine()<0,ve=Hg(I,V,ne,Y,J);pe.setMaterial(Y,Le);let Ee=ne.index,Ve=1;if(Y.wireframe===!0){if(Ee=k.getWireframeAttribute(ne),Ee===void 0)return;Ve=2}let je=ne.drawRange,yt=ne.attributes.position,ke=je.start*Ve,xt=(je.start+je.count)*Ve;_e!==null&&(ke=Math.max(ke,_e.start*Ve),xt=Math.min(xt,(_e.start+_e.count)*Ve)),Ee!==null?(ke=Math.max(ke,0),xt=Math.min(xt,Ee.count)):yt!=null&&(ke=Math.max(ke,0),xt=Math.min(xt,yt.count));let mn=xt-ke;if(mn<0||mn===1/0)return;Se.setup(J,Y,ve,ne,Ee);let Kt,Bt=ie;if(Ee!==null&&(Kt=M.get(Ee),Bt=he,Bt.setIndex(Kt)),J.isMesh)Y.wireframe===!0?(pe.setLineWidth(Y.wireframeLinewidth*ln()),Bt.setMode(W.LINES)):Bt.setMode(W.TRIANGLES);else if(J.isLine){let Yn=Y.linewidth;Yn===void 0&&(Yn=1),pe.setLineWidth(Yn*ln()),J.isLineSegments?Bt.setMode(W.LINES):J.isLineLoop?Bt.setMode(W.LINE_LOOP):Bt.setMode(W.LINE_STRIP)}else J.isPoints?Bt.setMode(W.POINTS):J.isSprite&&Bt.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Yn=J._multiDrawStarts,Ne=J._multiDrawCounts,si=J._multiDrawCount,Lt=Ee?M.get(Ee).bytesPerElement:1,Us=G.get(Y).currentProgram.getUniforms();for(let Jn=0;Jn<si;Jn++)Us.setValue(W,"_gl_DrawID",Jn),Bt.render(Yn[Jn]/Lt,Ne[Jn])}else if(J.isInstancedMesh)Bt.renderInstances(ke,mn,J.count);else if(ne.isInstancedBufferGeometry){let Yn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ne=Math.min(ne.instanceCount,Yn);Bt.renderInstances(ke,mn,Ne)}else Bt.render(ke,mn)};function zp(I,V,ne,Y){R!==null&&I.isNodeMaterial&&R.setObject(Y,I),_t===!0&&$.setState(I,ne,!1),I.transparent===!0&&I.side===sn&&I.forceSinglePass===!1?(I.side=qn,I.needsUpdate=!0,ko(I,V,Y),I.side=vs,I.needsUpdate=!0,ko(I,V,Y),I.side=sn):ko(I,V,Y)}this.compile=function(I,V,ne=null){ne===null&&(ne=I),R!==null&&R.renderStart(I,V,ne),v=j.get(ne),v.init(V),S.push(v),ne.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),I!==ne&&I.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),Ue=this.localClippingEnabled,_t=$.init(this.clippingPlanes,Ue),_t===!0&&$.setGlobalState(this.clippingPlanes,V),R!==null&&fe.render(v.state.shadowsArray,ne,V);let Y=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _e=J.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){let ve=_e[Le];zp(ve,ne,V,J),Y.add(ve)}else zp(_e,ne,V,J),Y.add(_e)}),v=S.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(I,V,ne=null){let Y=this.compile(I,V,ne);return new Promise(J=>{function _e(){if(Y.forEach(function(Le){let Ee=G.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&Y.delete(Le)}),Y.size===0){J(I);return}setTimeout(_e,10)}Pt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ju=null;function Bg(I){ju&&ju(I)}function kp(){Fs.stop()}function Bp(){Fs.start()}let Fs=new q1;Fs.setAnimationLoop(Bg),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(I){ju=I,ue.setAnimationLoop(I),I===null?Fs.stop():Fs.start()},ue.addEventListener("sessionstart",kp),ue.addEventListener("sessionend",Bp),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(I,V);let ne=ue.enabled===!0&&ue.isPresenting===!0,Y=E!==null&&(ee===null||ne)&&E.begin(A,ee);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,V,ee),v=j.get(I,S.length),v.init(V),v.state.textureUnits=ae.getTextureUnits(),S.push(v),gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Tt.setFromArrayCamera(V):tt.setFromProjectionMatrix(gt,Xi,V.reversedDepth),Ue=this.localClippingEnabled,_t=$.init(this.clippingPlanes,Ue),T=se.get(I,m.length),T.init(),m.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&Qu(Le,V,-1/0,A.sortObjects)}Qu(I,V,0,A.sortObjects),T.finish(),R!==null&&R.updateLights(v.state.lightsArray),A.sortObjects===!0&&T.sort(De,wt),pn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,pn&&Me.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),_t===!0&&$.beginShadows();let J=v.state.shadowsArray;if(fe.render(J,I,V),_t===!0&&$.endShadows(),(Y&&E.hasRenderPass())===!1){let Le=T.opaque,ve=T.transmissive;if(v.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(ve.length>0)for(let Ve=0,je=Ee.length;Ve<je;Ve++){let yt=Ee[Ve];Hp(Le,ve,I,yt)}pn&&Me.render(I);for(let Ve=0,je=Ee.length;Ve<je;Ve++){let yt=Ee[Ve];Op(T,I,yt,yt.viewport)}}else ve.length>0&&Hp(Le,ve,I,V),pn&&Me.render(I),Op(T,I,V)}ee!==null&&q===0&&(ae.updateMultisampleRenderTarget(ee),ae.updateRenderTargetMipmap(ee)),Y&&E.end(A),I.isScene===!0&&I.onAfterRender(A,I,V),Se.resetDefaultState(),L=-1,B=null,S.pop(),S.length>0?(v=S[S.length-1],ae.setTextureUnits(v.state.textureUnits),_t===!0&&$.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,R!==null&&R.renderEnd()};function Qu(I,V,ne,Y){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Le=V.isArrayCamera?Tt:tt;if(!I.frustumCulled||I.intersectsFrustum(Le)){Y&&Ut.setFromMatrixPosition(I.matrixWorld).applyMatrix4(gt);let ve=K.update(I),Ee=I.material;Ee.visible&&T.push(I,ve,Ee,ne,Ut.z,null,V)}}else if(I.isMesh||I.isLine||I.isPoints){let Le=V.isArrayCamera?Tt:tt;if(!I.frustumCulled||I.intersectsFrustum(Le)){let ve=K.update(I),Ee=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ut.copy(I.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ut.copy(ve.boundingSphere.center)),Ut.applyMatrix4(I.matrixWorld).applyMatrix4(gt)),Array.isArray(Ee)){let Ve=ve.groups;for(let je=0,yt=Ve.length;je<yt;je++){let ke=Ve[je],xt=Ee[ke.materialIndex];xt&&xt.visible&&T.push(I,ve,xt,ne,Ut.z,ke,V)}}else Ee.visible&&T.push(I,ve,Ee,ne,Ut.z,null,V)}}}let _e=I.children;for(let Le=0,ve=_e.length;Le<ve;Le++)Qu(_e[Le],V,ne,Y)}function Op(I,V,ne,Y){let{opaque:J,transmissive:_e,transparent:Le}=I;v.setupLightsView(ne),_t===!0&&$.setGlobalState(A.clippingPlanes,ne),Y&&pe.viewport(Q.copy(Y)),J.length>0&&oc(J,V,ne),_e.length>0&&oc(_e,V,ne),Le.length>0&&oc(Le,V,ne),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Hp(I,V,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Y.id]===void 0){let ke=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Y.id]=new oi(1,1,{generateMipmaps:!0,type:ke?xr:pi,minFilter:jr,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let _e=v.state.transmissionRenderTarget[Y.id],Le=Y.viewport||Q;_e.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(te),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),pn&&Me.render(ne);let je=A.toneMapping;A.toneMapping=Fr;let yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),_t===!0&&$.setGlobalState(A.clippingPlanes,Y),oc(I,ne,Y),ae.updateMultisampleRenderTarget(_e),ae.updateRenderTargetMipmap(_e),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let xt=0,mn=V.length;xt<mn;xt++){let Kt=V[xt],{object:Bt,geometry:Yn,material:Ne,group:si}=Kt;if(Ne.side===sn&&Bt.layers.test(Y.layers)){let Lt=Ne.side;Ne.side=qn,Ne.needsUpdate=!0,Gp(Bt,ne,Y,Yn,Ne,si),Ne.side=Lt,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(ae.updateMultisampleRenderTarget(_e),ae.updateRenderTargetMipmap(_e))}A.setRenderTarget(ve,Ee,Ve),A.setClearColor(te,oe),yt!==void 0&&(Y.viewport=yt),A.toneMapping=je}function oc(I,V,ne){let Y=V.isScene===!0?V.overrideMaterial:null;for(let J=0,_e=I.length;J<_e;J++){let Le=I[J],{object:ve,geometry:Ee,group:Ve}=Le,je=Le.material;je.allowOverride===!0&&Y!==null&&(je=Y),ve.layers.test(ne.layers)&&Gp(ve,V,ne,Ee,je,Ve)}}function Gp(I,V,ne,Y,J,_e){R!==null&&J.isNodeMaterial&&R.setObject(I,J),I.onBeforeRender(A,V,ne,Y,J,_e),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(A,V,ne,Y,I,_e),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=qn,J.needsUpdate=!0,A.renderBufferDirect(ne,V,Y,J,I,_e),J.side=vs,J.needsUpdate=!0,A.renderBufferDirect(ne,V,Y,J,I,_e),J.side=sn):A.renderBufferDirect(ne,V,Y,J,I,_e),I.onAfterRender(A,V,ne,Y,J,_e)}function Vp(I){let V=0;for(let ne of I)ne.texture!==null&&V++;return V}function ko(I,V,ne){V.isScene!==!0&&(V=rn);let Y=G.get(I),J=v.state.lights,_e=v.state.shadowsArray,Le=J.state.version,ve=Z.getParameters(I,J.state,_e,V,ne,v.state.lightProbeGridArray),Ee=Z.getProgramCacheKey(ve),Ve=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let je=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=C.get(I.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",ht),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let yt=Ve.get(Ee);if(yt!==void 0){if(Y.currentProgram===yt&&Y.lightsStateVersion===Le)return Xp(I,ve),yt}else ve.uniforms=Z.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ne,ve),I.onBeforeCompile(ve,A),yt=Z.acquireProgram(ve,Ee),Ve.set(Ee,yt),Y.uniforms=ve.uniforms;let ke=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=$.uniform),Xp(I,ve),Y.needsLights=Vg(I),Y.lightsStateVersion=Le,Y.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.sunLights.value=J.state.sun,ke.sunLightShadows.value=J.state.sunShadow,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.sunShadowMatrix.value=J.state.sunShadowMatrix,ke.sunShadowCascade.value=J.state.sunShadowCascade,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Vp(v.state.lightProbeGridArray),Y.currentProgram=yt,Y.uniformsList=null,yt}function Og(I,V,ne,Y,J){let _e=G.get(I),Le=_e.currentProgram.id+","+Y+","+J,ve=_e.programVariants.get(Le);return ve===void 0?(ve=ko(I,V,ne),_e.programVariants.set(Le,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=J),ve}function Wp(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=fo.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Xp(I,V){let ne=G.get(I);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function Hg(I,V,ne,Y,J){V.isScene!==!0&&(V=rn),ae.resetTextureUnits();let _e=V.fog,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,ve=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bt.workingColorSpace,Ee=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=C.get(Y.envMap||Le,Ee),je=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,yt=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!ne.morphAttributes.position,xt=!!ne.morphAttributes.normal,mn=!!ne.morphAttributes.color,Kt=Fr;Y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Kt=A.toneMapping);let Bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Yn=Bt!==void 0?Bt.length:0,Ne=G.get(Y),si=v.state.lights;if(_t===!0&&(Ue===!0||I!==B)){let $t=I===B&&Y.id===L;$.setState(Y,I,$t)}let Lt=!1,Us=!1;Y.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==si.state.version||J.isBatchedMesh&&Ne.batching===!1||!J.isBatchedMesh&&Ne.batching===!0||J.isBatchedMesh&&Ne.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ne.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ne.instancing===!1||!J.isInstancedMesh&&Ne.instancing===!0||J.isSkinnedMesh&&Ne.skinning===!1||!J.isSkinnedMesh&&Ne.skinning===!0||J.isInstancedMesh&&Ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ne.instancingMorph===!1&&J.morphTexture!==null||Ne.envMap!==Ve||Y.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==je||Ne.vertexTangents!==yt||Ne.morphTargets!==ke||Ne.morphNormals!==xt||Ne.morphColors!==mn||Ne.morphTargetsCount!==Yn||Ne.numLightProbeGrids!==Vp(v.state.lightProbeGridArray)?Lt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==Kt)&&(Us=!0):(Lt=!0,Ne.__version=Y.version);let Jn=Ne.currentProgram;(Lt===!0||Us===!0)&&(Jn=Us===!0?Og(Y,V,J,ve,Kt):ko(Y,V,J),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Jn,Ne));let lc=!1,os=!1,zs=!1,Rt=Jn.getUniforms(),kn=Ne.uniforms;if(pe.useProgram(Jn.program)&&(lc=!0,os=!0,zs=!0),Y.id!==L&&(L=Y.id,os=!0),lc||B!==I){pe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Rt.setValue(W,"projectionMatrix",I.projectionMatrix),Rt.setValue(W,"viewMatrix",I.matrixWorldInverse);let In=Rt.map.cameraPosition;In!==void 0&&In.setValue(W,nn.setFromMatrixPosition(I.matrixWorld)),nt.logarithmicDepthBuffer&&Rt.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),B!==I&&(B=I,os=!0,zs=!0)}if(Ne.needsLights&&(si.state.sunShadowMap.length>0&&Rt.setValue(W,"sunShadowMap",si.state.sunShadowMap,ae),si.state.directionalShadowMap.length>0&&Rt.setValue(W,"directionalShadowMap",si.state.directionalShadowMap,ae),si.state.spotShadowMap.length>0&&Rt.setValue(W,"spotShadowMap",si.state.spotShadowMap,ae),si.state.pointShadowMap.length>0&&Rt.setValue(W,"pointShadowMap",si.state.pointShadowMap,ae)),J.isSkinnedMesh){Rt.setOptional(W,J,"bindMatrix"),Rt.setOptional(W,J,"bindMatrixInverse");let $t=J.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Rt.setValue(W,"boneTexture",$t.boneTexture,ae))}J.isBatchedMesh&&(Rt.setOptional(W,J,"batchingTexture"),Rt.setValue(W,"batchingTexture",J._matricesTexture,ae),Rt.setOptional(W,J,"batchingIdTexture"),Rt.setValue(W,"batchingIdTexture",J._indirectTexture,ae),Rt.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Rt.setValue(W,"batchingColorTexture",J._colorsTexture,ae));let lr=ne.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&z.update(J,ne,Jn),(os||Ne.receiveShadow!==J.receiveShadow)&&(Ne.receiveShadow=J.receiveShadow,Rt.setValue(W,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(kn.envMapIntensity.value=V.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=Fv()),os){if(Rt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Gg(kn,zs),_e&&Y.fog===!0&&re.refreshFogUniforms(kn,_e),re.refreshMaterialUniforms(kn,Y,ge,Fe,v.state.transmissionRenderTarget[I.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let $t=y,In=0;for(let Er of v.state.lightProbeGridArray)Er.texture!==null&&($t.textures[In]=Er.texture,$t.min[In]=Er.boundingBox.min,$t.max[In]=Er.boundingBox.max,$t.resolution[In]=Er.resolution,$t.intensity[In]=Er.intensity,In++);for(let Er in $t)$t[Er].length=In;kn.probesSH.value=$t.textures,kn.probesMin.value=$t.min,kn.probesMax.value=$t.max,kn.probesResolution.value=$t.resolution,kn.probesIntensity.value=$t.intensity}fo.upload(W,Wp(Ne),kn,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fo.upload(W,Wp(Ne),kn,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(W,"center",J.center),Rt.setValue(W,"modelViewMatrix",J.modelViewMatrix),Rt.setValue(W,"normalMatrix",J.normalMatrix),Rt.setValue(W,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let $t=Y.uniformsGroups;for(let In=0,Er=$t.length;In<Er;In++){let Kp=$t[In];we.update(Kp,Jn),we.bind(Kp,Jn)}}return Jn}function Gg(I,V){I.ambientLightColor.needsUpdate=V,I.sunLights.needsUpdate=V,I.sunLightShadows.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function Vg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(I,V,ne){let Y=G.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),G.get(I.texture).__webglTexture=V,G.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){let ne=G.get(I);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,ne=0){ee=I,H=V,q=ne;let Y=null,J=!1,_e=!1;if(I){let ve=G.get(I);if(ve.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(W.FRAMEBUFFER,ve.__webglFramebuffer),Q.copy(I.viewport),le.copy(I.scissor),Pe=I.scissorTest,pe.viewport(Q),pe.scissor(le),pe.setScissorTest(Pe),L=-1;return}else if(ve.__webglFramebuffer===void 0)ae.setupRenderTarget(I);else if(ve.__hasExternalTextures)ae.rebindTextures(I,G.get(I.texture).__webglTexture,G.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&G.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(I)}}let Ee=I.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Ve=G.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?Y=Ve[V][ne]:Y=Ve[V],J=!0):I.samples>0&&ae.useMultisampledRTT(I)===!1?Y=G.get(I).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[ne]:Y=Ve,Q.copy(I.viewport),le.copy(I.scissor),Pe=I.scissorTest}else Q.copy(ze).multiplyScalar(ge).round(),le.copy(ot).multiplyScalar(ge).round(),Pe=Ce;if(ne!==0&&(Y=P),pe.bindFramebuffer(W.FRAMEBUFFER,Y)&&pe.drawBuffers(I,Y),pe.viewport(Q),pe.scissor(le),pe.setScissorTest(Pe),J){let ve=G.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,ne)}else if(_e){let ve=V;for(let Ee=0;Ee<I.textures.length;Ee++){let Ve=G.get(I.textures[Ee]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,ne,ve)}}else if(I!==null&&ne!==0){let ve=G.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ve.__webglTexture,ne)}L=-1};function qp(I){let V=G.get(I);return(V.__readFormat!==I.format||V.__readType!==I.type)&&(V.__readFormat=I.format,V.__readType=I.type,V.__formatReadable=nt.textureFormatReadable(I.format),V.__typeReadable=nt.textureTypeReadable(I.type)),V}this.readRenderTargetPixels=function(I,V,ne,Y,J,_e,Le,ve=0){if(!(I&&I.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=G.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);try{let je=I.textures[ve],yt=je.format,ke=je.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let xt=qp(je);if(xt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-Y&&ne>=0&&ne<=I.height-J&&W.readPixels(V,ne,Y,J,me.convert(yt),me.convert(ke),_e)}finally{pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,V,ne,Y,J,_e,Le,ve=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=G.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(V>=0&&V<=I.width-Y&&ne>=0&&ne<=I.height-J){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);let je=I.textures[ve],yt=je.format,ke=je.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let xt=qp(je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,mn),W.bufferData(W.PIXEL_PACK_BUFFER,_e.byteLength,W.STREAM_READ),W.readPixels(V,ne,Y,J,me.convert(yt),me.convert(ke),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve);let Kt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await v1(W,Kt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,mn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,_e),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(mn),W.deleteSync(Kt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,ne=0){let Y=Math.pow(2,-ne),J=Math.floor(I.image.width*Y),_e=Math.floor(I.image.height*Y),Le=V!==null?V.x:0,ve=V!==null?V.y:0;ae.setTexture2D(I,0),pe.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ne,0,0,Le,ve,J,_e),pe.unbindTexture()},this.copyTextureToTexture=function(I,V,ne=null,Y=null,J=0,_e=0){let Le,ve,Ee,Ve,je,yt,ke,xt,mn,Kt=I.isCompressedTexture?I.mipmaps[_e]:I.image;if(ne!==null)Le=ne.max.x-ne.min.x,ve=ne.max.y-ne.min.y,Ee=ne.isBox3?ne.max.z-ne.min.z:1,Ve=ne.min.x,je=ne.min.y,yt=ne.isBox3?ne.min.z:0;else{let Rt=Math.pow(2,-J);Le=Math.floor(I.width*Rt),ve=Math.floor(I.height*Rt),I.isDataArrayTexture?Ee=Kt.depth:I.isData3DTexture?Ee=Math.floor(Kt.depth*Rt):Ee=1,Ve=0,je=0,yt=0}Y!==null?(ke=Y.x,xt=Y.y,mn=Y.z):(ke=0,xt=0,mn=0);let Bt=me.convert(V.format),Yn=me.convert(V.type),Ne;V.isData3DTexture?(ae.setTexture3D(V,0),Ne=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Ne=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Ne=W.TEXTURE_2D),pe.activeTexture(W.TEXTURE0),pe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let si=pe.getParameter(W.UNPACK_ROW_LENGTH),Lt=pe.getParameter(W.UNPACK_IMAGE_HEIGHT),Us=pe.getParameter(W.UNPACK_SKIP_PIXELS),Jn=pe.getParameter(W.UNPACK_SKIP_ROWS),lc=pe.getParameter(W.UNPACK_SKIP_IMAGES);pe.pixelStorei(W.UNPACK_ROW_LENGTH,Kt.width),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Kt.height),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(W.UNPACK_SKIP_ROWS,je),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);let os=I.isDataArrayTexture||I.isData3DTexture,zs=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){let Rt=G.get(I),kn=G.get(V),lr=G.get(Rt.__renderTarget),$t=G.get(kn.__renderTarget);pe.bindFramebuffer(W.READ_FRAMEBUFFER,lr.__webglFramebuffer),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let In=0;In<Ee;In++)os&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(I).__webglTexture,J,yt+In),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(V).__webglTexture,_e,mn+In)),W.blitFramebuffer(Ve,je,Ve+Le,je+ve,ke,xt,ke+Le,xt+ve,W.DEPTH_BUFFER_BIT,W.NEAREST);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||G.has(I)){let Rt=G.get(I),kn=G.get(V);pe.bindFramebuffer(W.READ_FRAMEBUFFER,F),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let lr=0;lr<Ee;lr++)os?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rt.__webglTexture,J,yt+lr):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,J),zs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,kn.__webglTexture,_e,mn+lr):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kn.__webglTexture,_e),J!==0?W.blitFramebuffer(Ve,je,Ve+Le,je+ve,ke,xt,ke+Le,xt+ve,W.COLOR_BUFFER_BIT,W.NEAREST):zs?W.copyTexSubImage3D(Ne,_e,ke,xt,mn+lr,Ve,je,Le,ve):W.copyTexSubImage2D(Ne,_e,ke,xt,Ve,je,Le,ve);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else zs?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(Ne,_e,ke,xt,mn,Le,ve,Ee,Bt,Yn,Kt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ne,_e,ke,xt,mn,Kt.width,Kt.height,Ee,Bt,Kt.data):W.texSubImage3D(Ne,_e,ke,xt,mn,Le,ve,Ee,Bt,Yn,Kt):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,_e,ke,xt,Le,ve,Bt,Yn,Kt.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,_e,ke,xt,Kt.width,Kt.height,Bt,Kt.data):W.texSubImage2D(W.TEXTURE_2D,_e,ke,xt,Le,ve,Bt,Yn,Kt);pe.pixelStorei(W.UNPACK_ROW_LENGTH,si),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Us),pe.pixelStorei(W.UNPACK_SKIP_ROWS,Jn),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,lc),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(I){G.get(I).__webglFramebuffer===void 0&&ae.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ae.setTextureCube(I,0):I.isData3DTexture?ae.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ae.setTexture2DArray(I,0):ae.setTexture2D(I,0),pe.unbindTexture()},this.resetState=function(){H=0,q=0,ee=null,pe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}});function Ul(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=im(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][u]);let p=im(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function im(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?ei:h.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new di(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let b=h.getComponent(u,p);o.setComponent(u+d,p,b)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var Uv,iM,If=Vn(()=>{Ss();Uv=new Float64Array(1),iM=new Int32Array(Uv.buffer)});function Df(n={}){n.wheel&&!ci.wheel&&(Pf=!0),Object.assign(ci,n)}function rm(n,e){if(mi(e-11.3)<.66&&mi(n)>3.92&&mi(n)<15.8&&!(n>4.65&&n<6.88)||n<-17.3&&mi(e+22)<6||n<-5.7&&n>-12.5&&e>-.5&&e<5.5||n<-3.76&&n>-5.38&&mi(e+2)<2.06||n>6.97&&n<12.66&&e>-.9&&e<6.46||n<-14.9&&n>-19&&e<-26.4&&e>-30)return!0;for(let[t,i,r,s,,a]of mu){let o=n-t,l=e-i;if(mi(o*xo(a)-l*Ii(a))<r/2+.18&&mi(l*xo(a)+o*Ii(a))<s/2+.18)return!0}return!1}function sm(n,e){if(n>4.75&&n<6.88&&e>5.87&&e<10.3)return Math.min(9,Math.ceil((10.3-e)/.41))*.133;if(n>5.62&&n<7.2&&e>=.02&&e<=5.87)return Math.min(1.197,(n-5.62)*3.47,e*.9);if(e<-25.6&&e>-29.8&&n<-12&&n>-18)return .7}function am({scene:n,cam:e,height:t,map:i,smoke:r,flare:s,low:a}){let o=34161,l=()=>(o=o*16807%2147483647)/2147483647,c=new On;n.add(c);function h(N,G=0,ae=0,C=0,M=0){let k=new On;return k.position.set(G,ae,C),k.rotation.y=M,N.add(k),k}let d=(N,G,ae={})=>new An({color:N,...G?{map:i(G)}:{},...ae}),u=d(8805183,"oakwoodplanks"),f=d(12224598,"oakwoodplanks"),p=d(5258033,"oakwoodplanks"),b=d(11378057,"castlebrick01"),g=d(11314586,"rockface03"),x=d(16770748,"roughplaster03"),_=d(14255703,"roofslates02"),w=d(2235160),y=d(5526355,null,{metalness:.43,roughness:.5}),T=d(11374690,"brownleather"),v=d(14995371,"roughplaster03"),m=d(9845797,"roughplaster03"),S=d(11965031,"roughplaster03"),E=d(7437627,"forestground04"),A=new cn({color:16761449});for(let N of[b,g,_,x,u,f])a||(N.bumpMap=N.map,N.bumpScale=.035);function D(N,G,ae,C,M,k){let K=new Ht(G,ae);return N.add(K),K.position.set(C,M,k),K}function R(N,G,ae,C,M,k,K,Z){let re=new li(k,K,Z);if(G.map){let{uv:se}=re.attributes,j=l(),$=l(),fe=G===u||G===f||G===p?1.64:G===_?2.45:G===b?3.8:2.6;for(let Me=0;Me<24;Me++){let z=Me<8?Z:k,ie=Me>=8&&Me<16?Z:K,he=se.getX(Me)*z/fe,me=se.getY(Me)*ie/fe;ie>z&&(G===u||G===f||G===p)&&([he,me]=[me,he]),se.setXY(Me,j+he,$+me)}}return D(N,re,G,ae,C,M)}function P(N,G,ae,C,M,k,K,Z=k,re=12){return D(N,new Ei(k,Z,K,re),G,ae,C,M)}function F(N,G,ae,C,M,k=M,K=!1){let Z=new X(...C).sub(new X(...ae)),re=Z.length(),se=K?P(N,G,...ae,M/2,re,M/2,7):R(N,G,...ae,M,re,k);return se.position.addScaledVector(Z,.5),se.quaternion.setFromUnitVectors(new X(0,1,0),Z.normalize()),se}function O(N,G,ae,C,M,k,K){return D(N,new Ri(k,K,5,20),G,ae,C,M)}function H(N){N.updateWorldMatrix(!0,!0);let G=N.matrixWorld.clone().invert(),ae=new Map;N.traverse(C=>{if(!C.isMesh)return;let M=ae.get(C.material)||[],k=C.geometry.index?C.geometry.toNonIndexed():C.geometry.clone();k.applyMatrix4(G.clone().multiply(C.matrixWorld)),M.push(k),ae.set(C.material,M)}),N.clear();for(let[C,M]of ae){let k=D(N,Ul(M),C,0,0,0);k.castShadow=k.receiveShadow=!0}return N}function q(N,G,ae,C,M=1){let k=h(N,G,ae,C,l()*6);k.scale.setScalar(M),P(k,f,0,.24,0,.36,.48,.31,14),P(k,f,0,.72,0,.31,.48,.36,14);for(let K of[.07,.34,.64,.89])P(k,y,0,K,0,.369-.099*mi(K-.48),.06,.369-.099*mi(K-.48),14);P(k,p,0,.961,0,.28,.02)}function ee(N,G,ae,C,M=1){let k=h(N,G,ae,C,l()*.12);k.scale.setScalar(M),R(k,u,0,.4,0,1.05,.8,.82);for(let K of Gt){for(let Z of[.07,.75])R(k,f,0,Z,.43*K,1.16,.11,.07);for(let Z of Gt)R(k,f,Z*.51,.42,.43*K,.1,.76,.09);F(k,f,[-.42,.12,.445*K],[.42,.7,.445*K],.1,.05)}}function L(N,G,ae,C,M=1,k=!0){for(let K of Gt)R(N,p,G*K/2,ae/2,C,.2,ae,.21);for(let K=1;K<=M;K++){let Z=ae*K/M,re=Z-ae/M*.5;R(N,u,0,Z-.05,C,G+.14,.21,.23);let se=Math.max(2,Math.round(G/1.53));for(let j=0;j<se;j++){let $=G*((j+.5)/se-.5);if(R(N,u,$-G/(2*se),re,C,.13,ae/M,.17),j%2===0&&k){R(N,p,$,re,C+.033,.83,1.41,.2),R(N,w,$,re,C+.162,.67,1.24,.042);for(let fe of[-1,0,1])R(N,u,$,re+.32*fe,C+.19,.73,.041,.046);R(N,u,$,re,C+.196,.048,1.3,.063),R(N,f,$,re-.67,C+.13,1.04,.1,.36)}else j%2===1&&F(N,u,[$-G/(2*se)+.05,re-ae/M*.45,C],[$+G/(2*se)-.05,Z-.15,C],.13,.14)}}}function B(N,G,ae,C,M,k=!0){let K=Math.atan2(M,G/2),Z=Math.hypot(G/2,M);for(let re of Gt){if(R(N,_,re*G*.25,C+M*.5,0,Z+.65,.18,ae+.8).rotation.z=-re*K,R(N,p,re*(G*.5+.2),C-.23,0,.14,.23,ae+.89),k)for(let se=0;se<Math.floor(Z*2.7);se++){let j=se*.37+.17;R(N,_,re*(j*xo(K)),C+M-j*Ii(K)+.11,0,.09,.04,ae+.78).rotation.z=-re*K}for(let se of Gt)R(N,u,G*.25*re,C+M*.5,(ae/2+.42)*se,Z+.72,.24,.14).rotation.z=-re*K}P(N,_,0,C+M+.09,0,.145,ae+1.05).rotation.x=Ft/2}function Q(N,G,ae,C,M,k,K,Z=0,re=!0){let se=h(N,G,ae,C,Z),j=M*(.4+l()*.16);R(se,b,0,.35,0,M,3.8,k),R(se,x,0,(K+1.96)/2,0,M+.12,K-1.96,k+.12);for(let $ of Gt){let fe=h(se,0,0,$*k*.5,$===1?0:Ft);if(L(fe,M,K,.12,Math.max(1,Math.round(K/2.5)),re&&$===1),re&&$===1){R(fe,p,.31,.99,.25,1.22,2.1,.15);for(let ie of[.33,1.5])R(fe,y,.31,ie,.34,.92,.07,.07);R(fe,b,.3,.03,.35,1.65,.18,.77)}let Me=new Ot;Me.setAttribute("position",new at([-M/2,K,.045,M/2,K,.045,0,K+j,.045],3)),Me.setAttribute("uv",new at([0,0,2,0,1,1],2)),Me.computeVertexNormals(),D(fe,Me,x,0,0,0);for(let ie=-2;ie<3;ie++)R(fe,p,ie*M/6,K+j*(.5-mi(ie)/6),.128,.14,j*(1-mi(ie)/3),.15);let z=h(se,M*.5*$,0,0,$*Ft/2);L(z,k,K,.1,Math.max(1,Math.round(K/2.5)),re)}return B(se,M,k,K,j,re),R(se,b,M*.21,K+j*.6,-.65,.81,j+.9,.86),R(se,g,M*.21,K+j*1.1+.45,-.65,.99,.18,1.01),se}function le(N,G,ae,C,M,k){for(let K=0;K<22;K++){let Z=(K+.5)*Ft/22;R(N,K%4?g:b,G+(M+k/2)*xo(Z),ae+(M+k/2)*Ii(Z),C,k,Ft*(M+k*.58)/22,.63).rotation.z=Z}}function Pe(N,G,ae,C,M=1){let k=h(N,G,ae,C);k.scale.setScalar(M),P(k,v,0,.32,0,.32,1.15,.32,17).rotation.z=Ft/2;for(let K of Gt)P(k,T,.36*K,.32,0,.33,.06,.33,18).rotation.z=Ft/2;for(let K=0;K<4;K++)O(k,S,.578,.32,0,.065+.066*K,.012).rotation.y=Ft/2}function te(N,G,ae,C,M,k){let K=h(N,G,ae,C);for(let Z=0;Z<28;Z++){let re=h(K);re.rotation.x=2*Ft*Z/28,R(re,Z%3===0?f:u,0,M-.11,0,k,.31,.13).rotation.x=.12,R(re,p,0,M-.265,0,k,.095,M*.232);for(let se of Gt)R(re,u,se*k*.48,M-.18,0,.136,.36,M*.23),R(re,y,se*k*.56,M-.035,0,.044,.045,M*.23),Z%2===0&&(P(re,y,se*(k*.5+.063),M-.17,0,.045,.089,.045,7).rotation.z=Ft/2)}for(let Z=0;Z<10;Z++){let re=h(K);re.rotation.x=Z*Ft/5;for(let se of Gt)R(re,f,se*k*.33,M*.46,0,.139,M*.88,.18)}P(K,p,0,0,0,.31,k+.68).rotation.z=Ft/2;for(let Z of Gt)P(K,y,Z*(k*.5+.26),0,0,.33,.124).rotation.z=Ft/2;return K}let oe=h(c,-8.12,.03,2.4,Ft/2);R(oe,b,0,-.25,0,6.08,.55,5.3),R(oe,b,0,1.58,-2.16,6.12,3.8,.46);for(let N of Gt){for(let G of[-2.08,.28,2.23])R(oe,u,N*2.9,1.61,G,.28,3.48,.28),R(oe,g,N*2.9,.2,G,.48,.46,.49),F(oe,f,[N*2.9,2.1,G],[N*1.93,3.13,G],.17,.2);R(oe,u,N*2.95,3.19,0,.24,.31,5.8);for(let G=0;G<7;G++){let ae=-2.7+G*.9;F(oe,u,[0,4.76,ae],[N*3.1,3.12,ae],.18,.16)}}R(oe,u,0,3.09,2.46,6.33,.23,.22);for(let N of[-1,0,1])R(oe,u,N,3.64,2.44,.15,1.53-mi(N)*.63,.18);B(oe,6.31,5.7,3.36,1.69),R(oe,b,.03,3.55,-.49,1.32,5.94,1.15),R(oe,g,0,6.55,-.5,1.55,.19,1.34);for(let N of Gt)R(oe,g,N*.96,1.44,.46,.46,1.6,1.47);R(oe,b,0,.35,.79,2.56,.86,1.81),R(oe,y,0,.76,.98,2.66,.15,1.7),R(oe,b,0,2.72,.26,2.43,1.21,1.76),R(oe,w,0,1.42,.3,1.62,1.2,.26),le(oe,0,1.61,1.19,.76,.43);for(let N=0;N<27;N++)R(oe,N%3?A:m,l()*1.14-.57,.86+l()*.16,.54+l()*.69,.21,.23,.21).rotation.z=l()*3;P(oe,p,-2,.39,2.88,.337,.82,.39),R(oe,y,-2,.93,2.88,.65,.14,.42),R(oe,y,-2,1.07,2.88,.37,.31,.32),R(oe,y,-2,1.22,2.88,.82,.12,.43),P(oe,y,-1.47,1.22,2.88,.016,.41,.154,8).rotation.z=-Ft/2,q(oe,1.98,.02,2.47,.97),ee(oe,-1.92,.025,1.03);for(let N=0;N<7;N++){let G=-2.39+N*.15;R(oe,y,G,.99,1.03,.067,1.66+l()*.41,.07).rotation.x=.15}H(oe);let be=new Nr(16742434,15,4.8);be.position.set(-6.48,1.34,2.31),c.add(be);let Fe=s(c,-6.69,1.28,2.36,1.34,16750136),ge=H(te(c,-4.63,2.1,-2,2.24,1.13));ge.rotation.y=-.34;let De=h(c);P(De,p,-6.25,1.86,-2,.19,5.62).rotation.z=Ft/2,R(De,u,-5.65,1.1,-2,.33,2.53,.39);for(let N of[-5.13,-3.69]){R(De,b,N,-.18,-.21,.39,.62,9.23);for(let G=0;G<13;G++)R(De,G%4?g:b,N,.122+l()*.04,-4.8+.76*G,.4,.18,.73)}R(De,d(3363162,null,{roughness:.27}),-4.41,.039,-.21,1.15,.06,9.5);for(let N=0;N<4;N++)R(De,u,-4.41,.2,2.72+N*.31,1.88,.12,.29);for(let N of[-4.6,-2.5,-.4,1.7])R(De,p,-3.67,.67,N,.14,1.11,.14);R(De,f,-3.67,1.13,-1.45,.124,.13,6.7);for(let N=0;N<3;N++)R(De,y,-3.65,1.26,-4.61+N*2.1,.12,.35,.14),R(De,N===1?T:m,-3.45,1.44,-4.61+N*2.1,.53,.087,.102).rotation.z=.22;let wt=[[-4.43,4.34,-2.22],[-4.43,4.53,-5.8],[-8.23,4.68,-7.2],[-13.65,5.3,-13.6],[-20.82,6.7,-16.3],[-22.21,7.8,-26]];for(let N=1;N<wt.length;N++){let G=wt[N-1],ae=wt[N],C=Math.atan2(ae[0]-G[0],ae[2]-G[2]),M=Math.hypot(ae[0]-G[0],ae[2]-G[2]),k=h(De,...G,C),K=Math.atan2(ae[1]-G[1],M),Z=h(k);Z.rotation.x=-K,R(Z,p,0,-.2,M/2,1.02,.16,M+.46);for(let se of Gt)R(Z,u,.46*se,.04,M/2,.13,.48,M+.61);let re=Math.ceil(M/2.95);for(let se=0;se<re;se++){let j=M*(se+1)/re,$=(ae[1]-G[1])*(se+1)/re;R(k,f,0,$-.33,j,1.47,.23,.19);for(let fe of Gt)R(k,p,fe*.58,$-2.85,j,.18,5.57,.18),F(k,u,[fe*.58,$-1.6,j],[fe*.58,$-.32,j-.99],.14)}}H(De);let ze=h(c,-4.42,4.31,-1.91);for(let N=0;N<16;N++){let G=2.8+l()*1.43;F(ze,N%4?d(9218731):v,[l()*.66-.33,0,0],[l()*.86-.43,-G,1.94],.013+l()*.039)}H(ze);let ot=h(c,-5.75,1.1,1.23);R(ot,u,.49,0,0,1.73,.12,.12),R(ot,y,1.31,-.015,0,.28,.46,.23),H(ot);let Ce=h(c,9.92,0,2.71,-Ft/2);R(Ce,b,0,.46,0,6.78,1.51,5.85),R(Ce,p,0,2.76,-1.33,6.52,3.12,2.75);for(let N of Gt){R(Ce,u,N*3.22,2.71,1.55,.3,3.21,3.1),R(Ce,x,N*2.11,2.68,2.91,2.44,3.14,.28);for(let G of[-1,1])R(Ce,u,N*2.11+G*1.12,2.71,3.07,.2,3.21,.22);R(Ce,p,N*2.2,2.78,3.09,.98,1.3,.13);for(let G of[-1,0,1])R(Ce,f,N*2.2,2.78+G*.33,3.17,.92,.047,.05);R(Ce,u,N*2.2,2.8,3.17,.06,1.23,.07)}R(Ce,x,0,6.48,0,7.01,4.65,6.29);for(let N of Gt){L(h(Ce,0,4,3.17*N,N===1?0:Ft),6.87,4.81,0,2),L(h(Ce,3.55*N,4,0,N*Ft/2),6.39,4.81,0,2);let G=new Ot;G.setAttribute("position",new at([-3.53,8.75,0,3.53,8.75,0,0,11.67,0],3)),G.setAttribute("uv",new at([0,0,2,0,1,1],2)),G.computeVertexNormals(),D(Ce,G,x,0,0,N*3.17).rotation.y=N===1?0:Ft}B(Ce,7.24,6.77,8.91,2.85),R(Ce,u,0,4.08,3.7,6.97,.25,1.69);for(let N=0;N<12;N++){let G=N*.595-3.267;R(Ce,p,G,3.925,3.75,.16,.28,2.11),R(Ce,u,G,4.61,4.42,.11,1.04,.11)}R(Ce,f,0,5.06,4.41,6.96,.122,.16);for(let N=0;N<4;N++)R(Ce,N%2?v:S,2.3-.46*N,4.52,4.57,.46,1+l()*.65,.08);R(Ce,p,-1.07,6.87,4.82,.35,.36,4.83),F(Ce,u,[-1.07,5.29,3.38],[-1.07,6.84,5.65],.27);for(let N of[6.9,4.8,3.73])R(Ce,y,-1.07,6.87,N,.395,.4,.12);for(let N of Gt)P(Ce,y,-1.07+N*.123,6.32,6.88,.029,.97);R(Ce,m,-1.07,5.72,6.88,.39,.5,.34),P(Ce,y,-1.07,5.3,6.88,.051,.47),O(Ce,y,-1.07,4.96,6.88,.18,.045).rotation.y=Ft/2;for(let N=0;N<9;N++)R(Ce,b,6.67-N*.41,.0665*N,4.12,.42,.133*(N+1),2.13),R(Ce,g,6.67-N*.41,.133*(N+1),4.12,.44,.066,2.23);R(Ce,b,.59,.56,3.62,6.34,1.23,1.42);for(let N=0;N<5;N++){let G=h(Ce,2-N*.94,1.2,3.4);Pe(G,0,0,0,.83)}for(let N=0;N<8;N++){let G=2.7-N*.78;R(Ce,y,G,3.54,3.42,.055,.17,.14),N!==5&&R(Ce,N%3?S:v,G,3.03,3.42,.56,1.04,.112)}R(Ce,u,0,3.62,3.39,6.08,.089,.092),R(Ce,u,1.98,.99,5.85,1.79,.15,.65);for(let N of Gt)for(let G of Gt)R(Ce,p,1.98+.69*N,.47,5.85+.22*G,.094,.95,.1);Pe(Ce,1.97,1.045,5.82,.83);for(let N=0;N<3;N++)R(Ce,N%2?m:S,2.04,1.14-.1*N,6.13+N*.04,.75,.3,.04);q(Ce,4.57,0,2.34),H(Ce);let tt=h(c,6.96,1.22,1.89);R(tt,u,0,1.34,.83,.15,2.7,1.73);for(let N of[.23,2.35])R(tt,y,-.09,N,.83,.085,.134,1.66);H(tt);let Tt=h(c,0,-.015,11.3);for(let N of Gt){for(let G=0;G<11;G++)R(Tt,G%4?g:b,4.35*N,.16+.32*G,0,1.26+l()*.12,.304,1.44+l()*.14);if(R(Tt,p,N*3.71,1.72,-.38,.29,3.8,.26),N===-1)R(Tt,b,-9,2.18,0,8.65,5.46,1.13);else{R(Tt,b,10.73,2.18,0,7.44,5.46,1.13),R(Tt,u,5.83,3.31,0,2.49,.33,1.13);for(let G of Gt)R(Tt,p,5.83+G*.96,1.55,0,.2,3.21,1)}for(let G=0;G<16;G++){let ae=3.86*N*xo((G+.5)*Ft/32),C=2.91+2.42*Ii((G+.5)*Ft/32);R(Tt,g,ae,C,0,.64,.44,1.52).rotation.z=N*(G+.5)*Ft/32,R(Tt,p,ae*.91,C-.29,.54,.42,.49,.35).rotation.z=N*(G+.5)*Ft/32}for(let G=4.3;G<13;G+=1.38)R(Tt,g,G*N,5.43,0,.84,1.25,1.26)}R(Tt,b,0,5.75,0,14.18,1.86,1.45),R(Tt,p,0,4.81,0,8.13,.37,1.66);for(let N=-9;N<=9;N++){let G=4.6-.017*N*N;R(Tt,u,.385*N,(G+5.23)/2,.28,.13,5.23-G,.21),P(Tt,y,.385*N,G-.16,.28,.145,.43,.015,4)}H(Tt);let _t=h(c,0,0,15);for(let N of Gt){for(let G of[-1.12,2.7])P(_t,p,N*1.82,1.75,G,.075,3.57,.097),F(_t,T,[N*1.82,3.54,G],[N*2.35,.04,G+.6],.044,.045,!0);R(_t,u,N*1.85,3.52,.8,.128,.16,4.03)}R(_t,b,-2,-.13,-1.23,1.53,.28,1.38);for(let N=0;N<12;N++)R(_t,y,-2.62+N*.113,.026,-1.23,.084,.066,1.25);for(let N of Gt)R(_t,y,-2,.04,-1.23+N*.42,1.32,.08,.063);R(_t,u,1.72,.76,-1.11,.22,1.63,.24);for(let N=0;N<5;N++)O(_t,T,1.72,1.26+N*.05,-1.11,.18,.033).rotation.x=Ft/2;for(let N=0;N<3;N++)ee(_t,-3.3,.04,.65+N*.9,.88);q(_t,2.7,.1,.78),H(_t);let Ue=h(c,0,3.56,13.86),gt=h(c,0,3.52,13.8);for(let N of Gt)R(gt,v,N*.94,.11,1.9,1.96,.07,4.06).rotation.z=-N*.1;for(let N=0;N<22;N++){let G=(N-10.5)*.177,ae=1.008+mi(G)*.24+.075*xo(N*2.24);R(Ue,N%4?S:v,G,-ae/2,.055*Ii(N),.197,ae,.11)}H(gt),H(Ue);let nn=h(c,-2.52,.07,13.8);ee(nn,0,0,0,.98),H(nn);let Ut=h(c,3,.06,13.46);Pe(Ut,0,0,0),H(Ut);let rn=h(c,-2,.1,13.12);R(rn,f,0,0,0,.63,.089,.29),P(rn,A,.08,.059,0,.118,.043),R(rn,d(5538744),-.17,.057,0,.045,.045,.32),H(rn);let pn=h(c);for(let[N,G,ae,C,M,k]of mu)Q(pn,N,t(N,G)-.1,G,ae,C,M,k);for(let N of Gt)for(let G=0;G<7;G++){let ae=-7-G*5.4,C=N*(17+l()*3);N<0&&ae<-13&&ae>-32||Q(pn,C,t(C,ae)-.48,ae,4.7,4.2,3.6+l()*2.2,-N*(.5+l()*.85),!1)}for(let N of[-16,-7,4,13])Q(pn,N,t(N,-48.3),-48.3,5.7,5.3,4+l()*2.6,.37,!1);for(let[N,G,ae]of[[0,-45.47,6.6],[14,-36.92,4]]){let C=h(pn,N,t(N,G-1)-.37,G);R(C,b,0,1.31,0,ae,5.25,3.4),R(C,w,0,1.12,1.77,2.69,2.98,.22),R(C,u,0,1.12,1.94,2.48,2.76,.14);for(let M of Gt)R(C,g,M*1.42,.84,1.96,.37,2.73,.54);for(let M of[.1,1.86])R(C,y,0,M,2.04,2.62,.12,.08);le(C,0,2.21,1.94,1.23,.38),B(C,ae,3.77,4.16,2.57)}H(pn);let ln=h(c,-18.48,.67,-27.76,1.21);Q(ln,0,-.11,0,5.67,4.88,3.42,.09),te(ln,-2.34,1.11,3.08,1.69,.67).rotation.y=-Ft/2,R(ln,m,1.37,1.89,2.79,.73,1.9,.05),H(ln);let W=h(c);for(let N=0;N<21;N++)R(W,N%3?u:f,-16.63+N*.31,.614,-27.64,.286,.15,1.87);for(let N of Gt){R(W,p,-13.7,.46,-27.64+N*.74,6.42,.19,.19);for(let G=0;G<5;G++)P(W,p,-16.28+G*1.23,.38,-27.64+N*.74,.079,2.35,.1);R(W,f,-13.8,1.39,-27.64+N*.74,5.08,.14,.12)}H(W);let yn=[];for(let[N,G,ae]of[[-8.52,6.54,2.4],[10,7.2,-10],[-18,6,-28],[-11,7,-9]])for(let C=0;C<8;C++){let M=new Vs(new fs({map:r,depthWrite:!1,transparent:!0,color:12305862}));c.add(M),yn.push({o:M,x:N,y:G,z:ae,id:C*.125})}let Pt=-1e4,nt=0,pe=0;return function(G){let ae=pu(.17,fu(0,G-pe));pe=G,Pf&&(Pt=G,Pf=!1);let C=G-Pt,M=pu(1,fu(0,C/3.5));ci.permanent?ge.rotation.x+=ae*.46:C<3.6&&(ge.rotation.x=Ft*1.41*M*M*(3-2*M)),ot.rotation.z=ci.permanent?.46*fu(0,Ii(G*3)):.57*fu(0,Ii(pu(1,M*1.5)*Ft)),ze.visible=ci.permanent||C<3.15,ze.scale.y=ci.permanent?1:pu(1,C*2),nt+=((ci.coverOpen?1:0)-nt)*(1-Math.exp(-ae*5.5));let k=e.position.z>13.3&&e.position.z<19.97&&mi(e.position.x)<3;Ue.visible=gt.visible=!k,Ue.scale.y=1-nt*.89,nn.position.x=ci.drained?-3.24:-2.52,Ut.visible=!ci.carried,ci.delivered?(Ut.visible=!0,Ut.position.set(6.26,1.28,1.08)):Ut.position.set(3,.06,13.46),rn.visible=!!ci.drained&&!ci.carried&&!ci.delivered,tt.rotation.y=ci.doorOpen?-1.42:0,be.intensity=7+1.3*Ii(G*13)+1.2*Ii(G*23.1),Fe.material.opacity=.61+.093*Ii(G*16);for(let{o:K,x:Z,y:re,z:se,id:j}of yn){let $=(G*.18+j)%1;K.position.set(Z+$*$*1.42,re+$*3.85,se+$*.44+.23*Ii(G+j*9)),K.scale.setScalar(.85+$*2.58),K.material.opacity=.21*Ii($*Ft)}}}function om(){return ci.lowWater?-.31:0}var Ii,xo,Ft,mi,fu,pu,Gt,ci,Pf,mu,gu=Vn(()=>{Ss();If();({sin:Ii,cos:xo,PI:Ft,abs:mi,max:fu,min:pu}=Math),Gt=[-1,1],ci={coverOpen:!1,drained:!1,carried:!1,delivered:!1,doorOpen:!1,wheel:!1,permanent:!1,lowWater:!1},Pf=!1;mu=[[11,-10,5.6,5.65,5.2,-.8],[-11.4,-9,6.1,5,4.05,.8],[10.5,-18.5,5.1,5,4,-.23],[8.6,15,4.2,5.1,5,-1.23],[-10,16,5.3,6.3,3.8,1.87],[9.4,-43,6.4,5,6.5,-.4],[-10.8,-42.9,5.2,5.4,4,.27]]});function _o(n,e){return ea(255,Lf((n>>16)*e))<<16|ea(255,Lf((n>>8&255)*e))<<8|ea(255,Lf((n&255)*e))}function Ff(){let n=[];function e(s,a,o,l){n.push([s,a,o,l])}function t(s,a,o,l,c){e(s,a,o,c),e(s,o,l,c)}function i(s,a,o,l,c,h=6){let d=a.clone().sub(s).normalize(),u=an(0,0,1).cross(d);u.lengthSq()<.01&&u.copy(an(1,0,0).cross(d)),u.normalize();let f=d.clone().cross(u),p=(b,g,x)=>b.clone().addScaledVector(u,x*gi(g*2*_u/h)).addScaledVector(f,x*Pi(g*2*_u/h));for(let b=0;b<h;b++){let g=p(a,b,l),x=p(a,b+1,l);t(p(s,b,o),p(s,b+1,o),x,g,_o(c,.8+.21*gi(b*2*_u/h))),l&&e(a,g,x,_o(c,1.14))}}function r(s,a,o,l,c,h,d,u=0,f=!1){let p=(b,g)=>{let x=(b<2?-1:1)*l/2,_=(b===1||b===2?1:-1)*h/2*(f&&g?0:1);return an(s+x*gi(u)+_*Pi(u),a+g*c,o-x*Pi(u)+_*gi(u))};for(let b=0;b<4;b++){let g=(b+1)%4;t(p(b,0),p(g,0),p(g,1),p(b,1),_o(d,[.69,.86,1,.95][b]))}f||t(p(0,1),p(1,1),p(2,1),p(3,1),_o(d,1.1))}return{faces:n,tri:e,quad:t,column:i,box:r}}function lm(n,e,t){let i=Ff(),{box:r,column:s,quad:a}=i;if(t){r(0,-.3,-17,16,.3,60,5327689);for(let h of[-1,1]){r(8*h,0,-17,1,7,60,4472133);for(let d=8;d>-46;d-=5)s(an(h*7,0,d),an(h*7,6,d),.7,.54,7893618),r(h*6.4,2,d,.33,.64,.33,16755784)}for(let h of[-14,-26,-35,-44])r(0,.01,h,14,.01,.28,12093257);return i.faces}let o=127,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=(h,d)=>an(h,n(h,d),d);for(let h=-32;h<32;h+=2)for(let d=-60;d<30;d+=2){let u=Math.abs(h+1-e(d))>2.6,f=d>-5&&d<11&&Math.abs(h)<12?10060645:u?6451257:10320209;if(a(c(h,d),c(h+2,d),c(h+2,d+2),c(h,d+2),_o(f,.86+.22*l())),u&&Math.abs(h)>14&&l()<.31){let p=n(h,d),b=4+l()*7;s(an(h,p-.8,d),an(h,p+b*.6,d),.28,.14,5060390,4);for(let g=0;g<3;g++)s(an(h,p+b*(.18+.21*g),d),an(h,p+b*(.65+.21*g),d),b*(.27-.044*g),0,2639158+g*329989,5)}}r(-16,-.33,-22,13,.04,15,4815747),r(-11,.34,-19,6,.12,1.9,9002552);for(let[h,d,u,f,p,b]of[...mu,[-9,2.5,6.6,6,3.8,0],[9.8,2.8,5.6,6.9,4.4,0]]){let g=n(h,d);r(h,g-1,d,u,p+1,f,12821883,b),r(h,g+p,d,u+.64,2.45,f+.88,6635570,b,!0);for(let x of[0,p*.54,p-.18])r(h,g+x,d,u+.14,.19,f+.14,4861986,b);for(let x of[-1,1])for(let _ of[-1,1]){let w=h+x*u*.5*gi(b)+_*f*.5*Pi(b),y=d-x*u*.5*Pi(b)+_*f*.5*gi(b);r(w,g,y,.26,p,.26,4336416,b);for(let T of[.28,.72])r(h+x*(u*.5+.03)*gi(b)+_*f*.23*Pi(b),g+T*p-.43,d-x*(u*.5+.03)*Pi(b)+_*f*.23*gi(b),.12,.84,.68,5323051,b),r(h+x*u*.23*gi(b)+_*(f*.5+.03)*Pi(b),g+T*p-.43,d-x*u*.23*Pi(b)+_*(f*.5+.03)*gi(b),.7,.84,.12,4798249,b)}r(h,g,d+0,u+.18,2,1.18,5387294,b)}for(let h of[-1,1]){for(let d=0;d<24;d++){let u=h*(4+d*.49);u>4.65&&u<6.88||r(u,-.3,11.3,.46,3.4+l()*.32,.7,7688503)}r(h*4,0,11.3,.64,4.7,.9,4666150),r(h*4.85,0,3.1,2.3,.88,.68,7950643),r(h*4.85,2.63,3.1,2.9,.15,2,h===1?9516074:4674661);for(let d of[-1,1])r(h*4.85+d*1.1,0,3.1,.12,2.7,.12,4731168)}r(0,4.1,11.3,9,.55,1,5387041);for(let h=0;h<35;h++){let d=h*2*_u/35,u=39*gi(d),f=-16+53*Pi(d);s(an(u,-3,f),an(u+3,10+l()*14,f),13,1,7632770,6)}return i.faces}function Nf(n,e,t,i=null){let{column:r}=n,s={};e.updateMatrixWorld(!0);let a=i==null?null:new st().makeRotationY(i).multiply(e.matrixWorld.clone().invert());e.traverse(d=>{if(!d.isBone)return;let u=an().setFromMatrixPosition(d.matrixWorld);s[d.name]=a?u.applyMatrix4(a):u});let o=(d,u,f)=>i==null?an(d,u,f).applyMatrix4(e.matrixWorld):an(d,u,f).applyAxisAngle(an(0,1,0),i);if(i==null){let d=e.position;r(an(d.x,d.y-.025,d.z),an(d.x,d.y-.018,d.z),.395,.395,4733478,10)}let l=s.hips||o(0,.92,0),c=s.head||o(0,1.52,0),h=12815718;r(l,c,.19,.26,t,9),r(l,l.clone().lerp(c,.14),.205,.21,5648930),r(c,o(0,1.81,0),.128,.136,h,8),r(o(0,1.71,0),o(0,1.88,.01),.16,.104,4401182,8);for(let d of[-1,1]){let u=s["arm"+d]||o(.22*d,1.44,0),f=s["elbow"+d]||o(.32*d,1.15,0),p=s["hand"+d]||o(.33*d,.86,0);r(u,f,.106,.075,t),r(f,p,.079,.055,h);let b=s["thigh"+d]||o(.11*d,.91,0),g=s["calf"+d]||o(.11*d,.48,0),x=s["foot"+d]||o(.11*d,.08,0);r(b,g,.116,.085,5455155),r(g,x,.095,.073,3746596),r(x,x.clone().add(o(0,0,-.17).sub(o(0,0,0))),.088,.065,3351322),d>0&&e.userData.weapon&&r(p,p.clone().add(o(0,.4,-.78).sub(o(0,0,0))),.044,.01,12831174)}}function cm(n,e,t,i){let{width:r,height:s}=n.canvas;(n.frame?.width!==r||n.frame?.height!==s)&&(n.frame=n.createImageData(r,s),n.depth=new Float32Array(r*s));let a=n.depth,o=new Uint32Array(n.frame.data.buffer),l=p=>4278190080|(p&255)<<16|p&65280|p>>>16;a.fill(0);for(let p=0;p<s;p++)o.fill(l(_o(i,.76+.45*p/s)),p*r,(p+1)*r);let c=e.matrixWorldInverse.elements,h=e.projectionMatrix.elements[5]*s/2;function d(p){let{x:b,y:g,z:x}=p;return[c[0]*b+c[4]*g+c[8]*x+c[12],c[1]*b+c[5]*g+c[9]*x+c[13],-(c[2]*b+c[6]*g+c[10]*x+c[14])]}function u(p){let b=1/p[2];return[r*.5+p[0]*h*b,s*.5-p[1]*h*b,b]}function f(p,b,g,x){p[1]>b[1]&&([p,b]=[b,p]),b[1]>g[1]&&([b,g]=[g,b]),p[1]>b[1]&&([p,b]=[b,p]);let _=xu(0,Math.ceil(p[1])),w=ea(s,Math.ceil(g[1]));if(w<=_||xu(p[0],b[0],g[0])<0||ea(p[0],b[0],g[0])>=r)return;let y=l(x);for(let T=_;T<w;T++){let v=T<b[1]?p:b,m=T<b[1]?b:g,S=(T-p[1])/(g[1]-p[1]),E=(T-v[1])/(m[1]-v[1]),A=p[0]+(g[0]-p[0])*S,D=v[0]+(m[0]-v[0])*E,R=p[2]+(g[2]-p[2])*S,P=v[2]+(m[2]-v[2])*E;if(D<A){let ee=A;A=D,D=ee;let L=R;R=P,P=L}let F=xu(0,Math.ceil(A)),O=ea(r,Math.ceil(D)),H=(P-R)/(D-A),q=R+H*(F-A);for(let ee=T*r+F,L=T*r+O;ee<L;ee++,q+=H)q>a[ee]&&(a[ee]=q,o[ee]=y)}}for(let p of t)for(let[b,g,x,_]of p){let w=d(b),y=d(g),T=d(x),v=.085;if(xu(w[2],y[2],T[2])<v)continue;if(ea(w[2],y[2],T[2])>=v){f(u(w),u(y),u(T),_);continue}let m=[],S=T;for(let E of[w,y,T]){if(E[2]<v!=S[2]<v){let A=(v-S[2])/(E[2]-S[2]);m.push(u([S[0]+A*(E[0]-S[0]),S[1]+A*(E[1]-S[1]),v]))}E[2]>=v&&m.push(u(E)),S=E}for(let E=2;E<m.length;E++)f(m[0],m[E-1],m[E],_)}n.putImageData(n.frame,0,0)}function hm(n,e,t){let i=new Bn(36,e.width/e.height,.08,10);i.position.set(0,1,3.55),i.lookAt(0,.98,0),i.updateMatrixWorld();let r=Ff();Nf(r,n,11573617,t),cm(e.getContext("2d"),i,[r.faces],3418915)}function um(n,e,t,i,r,s,a,o,l,c,h,d,u,f){let p=Ff(),b=r?kv??=lm(t,i,!0):zv??=lm(t,i,!1);s.userData.weapon=u,Nf(p,s,f==="leinen"?12891281:f==="panzer"?8949911:9790012),a.forEach((g,x)=>{g.visible&&Nf(p,g,[4742501,8668978,10776128,4479038,6965323][x%5])});for(let g of o){if(!g.visible)continue;let{x,y:_,z:w}=g.position,y=r?1.5:1,T=g.rotation.y;for(let v of[-1,1])for(let m of[-1,1]){let S=x+y*(v*.19*gi(T)+m*.39*Pi(T)),E=w+y*(m*.39*gi(T)-v*.19*Pi(T));p.box(S,_,E,.14*y,.4*y,.14*y,3484711,T)}p.box(x,_+.28*y,w,.55*y,.56*y,1.12*y,5523779,T),p.box(x-.55*y*Pi(T),_+.63*y,w-.55*y*gi(T),.44*y,.42*y,.43*y,3550508,T)}for(let g of l)g.area===r&&p.box(g.position.x,g.position.y,g.position.z,.68,.5,.5,12681257);if(r&&h&&p.box(h.x,0,h.z,.45,1.4,.45,5752511),d&&!r){let[g,x]=d,_=t(g,x)+2.4;p.column(an(g,_,x),an(g,_+.28,x),0,.16,16765519),p.column(an(g,_+.28,x),an(g,_+.48,x),.16,0,16768104)}if(c.visible){let{x:g,z:x}=c.position;p.column(an(g,.02,x),an(g,.04,x),4,4,12924449,24)}cm(n.getContext("2d"),e,[b,p.faces],r?2366764:11387601)}var ea,xu,Pi,gi,_u,Lf,an,zv,kv,Uf=Vn(()=>{Ss();gu();({min:ea,max:xu,sin:Pi,cos:gi,PI:_u,round:Lf}=Math),an=(n,e,t)=>new X(n,e,t)});var Br,zf=Vn(()=>{Br=[{x:-4,z:-3,name:"Flutschieber",action:"Schwall freigeben",effect:"Die Wachen verlieren Halt. Sie bewegen sich zw\xF6lf Sekunden langsamer."},{x:4,z:-17,name:"Klangrad",action:"Ilvas Zusatzschlag spielen",effect:"Veyrs Ritual bricht ab. Das Rohr verstummt f\xFCr zw\xF6lf Sekunden."},{x:-4,z:-28,name:"Jochbremse",action:"Das Joch verkeilen",effect:"Das Joch klemmt. Beide W\xE4chter k\xF6nnen acht Sekunden nicht zuschlagen."},{x:4,z:-37,name:"Notwinde",action:"Ilva am Handrad abl\xF6sen",effect:"Ilva \xF6ffnet die Quelle. Alle lebenden Gruppenmitglieder erhalten 80 Leben."}]});function dm(n){let e=new On,t=new On;n.add(e),e.visible=!1;let i=new An({color:5523513,roughness:.65,metalness:.45}),r=new An({color:14263128,roughness:.4,metalness:.38}),s=new cn({color:9169626});function a(l,c,h,d,u=0){let f=new Ht(c,h);return f.position.set(0,d,u),l.add(f),f}a(e,new Ei(.33,.56,.25,8),i,.125),a(e,new Ei(.14,.22,1.15,8),i,.7);for(let l of[.27,.94,1.24])a(e,new Ei(.234,.24,.055,12),r,l);e.add(t),t.position.set(0,1.12,.24),a(t,new Ri(.55,.055,8,36),r,0),a(t,new Ri(.46,.018,6,36),s,0);for(let l=0;l<4;l++)a(t,new li(.046,1.08,.063),i,0).rotation.z=l*Math.PI/4;a(t,new Ei(.13,.13,.28,8),r,0).rotation.x=Math.PI/2,a(t,new li(.085,.085,.24),r,.55,.09);let o=a(e,new qs(.15),s,2);return{root:e,update(l,c,h){let d=Br[l];e.visible=!!d,d&&(e.position.set(d.x,0,d.z),o.visible=!c,o.position.y=2+.09*Math.sin(h*3),o.rotation.y=h,s.color.setHex(c?5392437:10682349),t.rotation.z=c?1.19:0)}}}var fm=Vn(()=>{Ss();zf()});function pm(n){n.gear||(n.gear=[n.sword?1:0,0,0,0,0,0],n.bag=n.story?{}:{g41:1},n.stage>0&&!n.sword&&(n.bag.g01=1),delete n.sword)}function Nn(n){return!n.story||!!n.story.choices.H06}function Kn(n,e){if(n.story&&!n.gear[e]){if(e===3)return At[n.story.coat]||At.leinen;if(e>3||!Nn(n))return Gv[e]}return At["g"+e+n.gear[e]]}function vo(n){let e=n.story?Kn(n,3).look??(n.story.done.H15?4:3):4;return{seed:n.seed||0,stage:e,armed:Nn(n),insignia:!!n.story?.pin,carry:!!n.story?.carry}}function En(n,e){return e==="potion"?n.potions:n.bag[e]||0}function gn(n,e,t=1){e==="potion"?n.potions+=t:En(n,e)+t>0?n.bag[e]=En(n,e)+t:delete n.bag[e]}function mm(n,e){let t=At[n.story&&e==="g30"?"leinen":e];if(!t||t.type>=6||t.type<3&&t.type!==ni(n))return!1;if(n.story){if(t.type<3&&!Nn(n))return!1;if(t.type===3){let r=Kn(n,3);return r.id===t.id||t.id!=="leinen"&&!En(n,t.id)?!1:(r.id!=="leinen"&&gn(n,r.id),t.id!=="leinen"&&gn(n,t.id,-1),n.gear[3]=t.look==null?t.rank:0,n.story.coat=t.look==null?"leinen":t.id,!0)}}else if(t.look!=null)return!1;let i=Kn(n,t.type);return t===i||t.rank&&!En(n,e)?!1:(i.rank&&gn(n,i.id),t.rank&&gn(n,e,-1),n.gear[t.type]=t.rank,!0)}function kf(n,e){return Object.values(At).filter(t=>t.look==null&&(!e?.story||t.id==="potion"||e.story.done.H06&&t.rank<=(e.story.done.H12?3:e.story.done.H09?2:1)&&(t.type!==3||e.story.done.H15))).filter(t=>t.id==="potion"||t.rank>0&&t.rank<4&&(n===0?t.type<4:t.type===4||t.type===5)).sort((t,i)=>t.rank-i.rank)}function gm(n,e,t,i){let r=At[t];if(!r||![0,1].includes(e))return!1;if(i){if(!kf(e,n).includes(r)||n.coins<r.price)return!1;n.coins-=r.price,gn(n,t)}else{if(!r.value||!En(n,t))return!1;gn(n,t,-1),n.coins+=yu(n,r)}return!0}var zl,Yi,kl,Ov,Hv,At,ni,Gv,vu,yu,bu=Vn(()=>{zl=["Gew\xF6hnlich","Ungew\xF6hnlich","Selten","Episch","Legend\xE4r"],Yi=["#d9d4c6","#83d98b","#6bbaff","#ca8bff","#ffad47"],kl=["Schwert","Bogen","Stab","R\xFCstung","Umhang","Stiefel"],Ov=[["Eisenlangschwert","W\xE4chterklinge","Frostbiss","Veyrs Schwur","Kronenspalter"],["Eibenbogen","W\xE4chterbogen","Dornenweber","D\xE4mmersehne","Sonnenspie\xDF"],["Eschenstab","W\xE4chterstab","Gletscherspitze","Abendstab","Malrecs Stern"],["Wachpanzer","Waldl\xE4uferwams","Sturmpanzer","Abendharnisch","Goldene \xC4gis"],["Grenzmantel","Moosumhang","Tiefseemantel","D\xE4mmerh\xFClle","Glutkrone"],["Lederstiefel","Wanderstiefel","Gletscherstiefel","Nachtbeinschienen","Morgenl\xE4ufer"]],Hv=["Broadsword","BowArrow","WizardStaff","ChestArmor","Cloak","LeatherBoot"],At={};for(let[n,e,t,i]of[["leinen","Zerrissenes Leinenhemd",0,0],["jacke","Lysas Arbeitsjacke",1,8],["riemen","Arbeitsjacke mit Riemen",2,14],["wams","Gestepptes Wams",3,32],["panzer","Schutz der Aschenwacht",4,65]])At[n]={id:n,name:e,type:3,rank:Math.max(0,t-1),look:t,bonus:i,icon:t<3?"FurShirt":"ChestArmor",stat:"health",value:0};for(let[n,e,t,i]of[["marke","Die achte Marke","TwoCoins","Messing, mit blauem Garn an ein St\xFCck Holz gebunden."],["decke","Geliehene Decke","Cloak","Lysa braucht sie zur\xFCck, sobald du die Jacke hast."],["schlussel","Werkhofschl\xFCssel","OldLantern","Bram hat dir die Schmiede anvertraut."],["spange","Ilvas Spange","TwoCoins","Eine Kerbe quer durch die Acht. Ilva lebt."],["kraut","Wasserstern","MagicSwirl","F\xFCr drei Heiltr\xE4nke bei Mara."]])At[n]={id:n,name:e,icon:t,type:8,rank:0,value:0,info:i};for(let[n,e]of Ov.entries())for(let[t,i]of e.entries()){let r="g"+n+t,s=n<3?"damage":n===3?"health":n===4?"defense":"speed",a={damage:[0,7,12,17,23],health:[0,25,45,65,90],defense:[0,1,2,3,4],speed:[0,5,9,13,18]}[s][t],o=n<3?[0,18,45,110,220][t]:[0,8,26,70,145][t];At[r]={id:r,type:n,rank:t,name:i,icon:Hv[n],stat:s,bonus:a,price:o,value:Math.floor(o*.4)}}At.pelt={id:"pelt",name:"Wolfsfell",type:6,rank:0,icon:"FurShirt",value:2};At.fang={id:"fang",name:"Schwarzfangs Zahn",type:6,rank:2,icon:"WolfHead",value:15};At.potion={id:"potion",name:"Heiltrank",type:7,rank:0,icon:"HealthPotion",price:5,value:2};ni=n=>Math.floor(n.spec/2),Gv=["Leere H\xE4nde","Leere H\xE4nde","Leere H\xE4nde",null,"Ohne Umhang","Stoffwickel"].map((n,e)=>({...At["g"+e+"0"],name:n,icon:e<3?"HandBandage":e===4?"Cloak":"LeatherBoot"}));vu=n=>[ni(n),3,4,5].map(e=>Kn(n,e));yu=(n,e)=>n.story&&e.id==="potion"?1:e.value;At.feder={id:"feder",name:"Rostrote Schwungfeder",type:6,rank:1,icon:"BowArrow",value:4,info:"Falk fertigt aus drei Federn und einem Wolfsfell einen Moosumhang."}});function Bf(n,e,t,i,r){let s;function a(l,c){let h=At[l.id];if(!(!h||h.type>=6)){if(l.on){if(c!==null||Kn(e,h.type).id!==h.id)return;if(!h.rank&&!h.look)return r("Grundkleidung bleibt angelegt.");t("g"+h.type+"0")}else{if(c!==h.type||h.type<3&&h.type!==ni(e))return r("Dieser Gegenstand passt hier nicht.");if(!e.bag[h.id])return;t(h.id)}i()}}function o(l,c){l.ondragover=h=>{s&&(h.preventDefault(),h.dataTransfer.dropEffect="move")},l.ondrop=h=>{h.preventDefault(),h.stopPropagation(),s&&a(s,c),s=null}}for(let l of n.querySelectorAll("[data-key]")){let c=l.dataset.key,h=At[c],d=!!l.closest(".gearRow,#wear");!h||h.type>=6||(d&&o(l,h.type),l.draggable=!0,l.ondragstart=u=>{s={id:c,on:d},u.dataTransfer.setData("text/plain",c),n.classList.add("dragging")},l.ondragend=()=>{s=null,n.classList.remove("dragging")},l.oncontextmenu=u=>{u.preventDefault(),a({id:c,on:d},d?null:h.type)})}o(n.querySelector(".bagGrid"),null)}function xm(n,e,t,i,r,s){let a=document.createElement("dialog");a.id="builder",a.innerHTML='<header>R A B E N P A S S\u3000 /\u3000 DIE ACHTE MARKE</header><h2>Dein Charakter</h2><section><div><canvas width="420" height="510"></canvas><small>Zum Drehen ziehen</small></div><div><label>Name<input maxlength="14" placeholder="Dein Name" autocomplete="off"></label><h3>Klasse w\xE4hlen</h3><div class="paths"></div><p></p><h3>Haarfarbe</h3><div class="colors"></div><small>Du beginnst in Leinen. Bei der Waffenprobe wird dein Weg best\xE4tigt.</small><button class="begin">Ins Tal aufbrechen</button></div></section>',document.body.append(a);let o=a.querySelector("input"),l=a.querySelector("canvas"),c=0,h=0,d=Math.PI;function u(){t.setLook?.({seed:c,spec:h}),i(t,l,d),a.querySelectorAll(".paths button").forEach((f,p)=>f.classList.toggle("chosen",p===h)),a.querySelectorAll(".colors button").forEach((f,p)=>f.classList.toggle("chosen",p===c)),a.querySelector("p").textContent=e[h].role+" \xB7 "+e[h].blurb}l.onpointerdown=f=>l.setPointerCapture(f.pointerId),l.onpointermove=f=>{f.buttons&&(d+=f.movementX*.02,u())},e.forEach((f,p)=>{let b=document.createElement("button");b.innerHTML=s(f.icon)+f.name,b.onclick=()=>{h=p,u()},a.querySelector(".paths").append(b)}),["Kastanie","Kupfer","Schwarz","Weizen"].forEach((f,p)=>{let b=document.createElement("button");b.textContent=f,b.onclick=()=>{c=p,u()},a.querySelector(".colors").append(b)}),a.oncancel=f=>f.preventDefault(),a.onkeydown=f=>{f.stopPropagation(),f.key==="Enter"&&f.target===o&&a.querySelector(".begin").click()},o.oninput=()=>o.setCustomValidity(""),a.querySelector(".begin").onclick=()=>{let f=o.value.trim();if(!/^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß -]{1,13}$/.test(f)){o.setCustomValidity("Bitte 2 bis 14 Buchstaben, Leerzeichen oder Bindestriche eingeben."),o.reportValidity();return}Object.assign(n,{name:f,seed:c,spec:h,creating:!1,chosen:h}),a.close(),a.remove(),r()},a.showModal(),u()}var _m=Vn(()=>{bu()});var yo,Gf,vm,Bl,ym,bm,Ol,Su,Of,Ge,Vt,Hf,lt,xn,Mu,Vv,Sm=Vn(()=>{yo=[-12,-19],Gf=[0,-29],vm=[0,-43],Bl=[-14,-27],ym=[-14,-31],bm=[14,-34],Ol=[-11,-36],Su=[6.5,2],Of=[1,-6],Ge=(n,e,t,i={})=>({at:n,label:e,text:t,...i}),Vt=(n,e,t,i)=>Ge(n,e,t,{kind:"chest",...i}),Hf=(n,e,t,i)=>Ge(n,e,t,{kind:"herb",...i}),lt=(n,e,t)=>({label:e,value:n,text:t}),xn=(n,e)=>t=>t[n]===e,Mu={H04:{title:"Der verschwundene Sold",owner:"Elric",intro:"\u201EDie Acht? Ausschuss vom Gie\xDFer. Wenn du unbedingt z\xE4hlen willst, such den Soldkasten. Sieben Mann warten seit Sonnenaufgang auf ihr Geld.\u201C",steps:[Vt([3,-2],"Zahlstand durchsuchen","Die Bretter unter dem Tisch sind hell aufgesch\xFCrft. Die Kerbe endet genau unter dem Haken des Lastenkrans. Am Haken klebt rotes Wachs."),Ge(Su,"Die Last am Kran sichern","Die Last h\xE4ngt schief. Unterleg zuerst den Kasten, lass dann das Seil nach. Erst wenn die Kette durchh\xE4ngt, l\xE4sst sich der Haken l\xF6sen.",{sequence:["Kasten unterlegen","Seil nachlassen","Haken l\xF6sen"]}),Vt([5,7],"Der Schleifspur ins Lager folgen","Der Lagerknecht will dich an der T\xFCr abfangen. Hinter ihm knarrt eine lose Diele. \xDCber die Speichertreppe kannst du hinter den Verschlag sehen.",{choices:[lt("witness","Den Knecht mit dem Siegel konfrontieren","\u201EIch sollte das Essen abrechnen. Der Hauptmann sagte, ich h\xE4tte einen Mund zu viel gez\xE4hlt.\u201C Er zieht die Diele hoch."),lt("balcony","Unbemerkt \xFCber die Treppe gehen","Der Knecht h\xF6rt die Schritte auf der Treppe und h\xE4lt dich f\xFCr den Zahlmeister. \u201EIch hab die achte schon rausgenommen!\u201C")]}),Ge([5.8,10],"Vom Absatz in den Verschlag schauen","Ein loser Boden. An der Kante steckt eine zusammengefaltete Quittung. Vom Hof aus w\xE4re sie unsichtbar geblieben.",{when:xn("H04","balcony")}),Vt([3.2,8.5],"Sold und Marken z\xE4hlen","Sieben Lohnt\xFCten, alle quittiert. Acht Essensmarken. Die letzte tr\xE4gst du neben deiner Acht ins Buch ein. Auf beiden klebt das Wachs von Elrics Siegel.")],end:n=>n.H04==="witness"?"\u201ELass den Jungen da raus.\u201C Elric teilt den Sold auf, ohne eine einzige der sieben T\xFCten zu pr\xFCfen. Du beh\xE4ltst den Abdruck der achten Essensmarke.":"\u201EUnd wer hat dich da oben gesehen?\u201C Elric bemerkt seinen Fehler und z\xE4hlt dir schweigend den Finderlohn aus. Sieben L\xF6hne, acht Mahlzeiten.",xp:45,coins:6},H05:{title:"Die erste Schicht",owner:"Bram",intro:"\u201EAcht Leute? Dann such die Stelle, an der der achte stand. Nimm dir Werkzeug. Du bringst es hinterher zur\xFCck. Die Schlaufe kannst du behalten.\u201C",steps:[Vt([-4,1.5],"Leihwerkzeug ausw\xE4hlen","Auf Brams Bank liegen eine Zange, ein F\xE4hrtenbrett und zwei Gl\xE4ser. Eine Probe gen\xFCgt. Die sp\xE4tere Waffenwahl steht dir bei jeder Lehre frei.",{choices:[lt("Bram","Schmiede \xB7 Feuer und Eisen","Die Bruchkanten am Keil stehen gegeneinander. Bram schiebt dir die Zange zu."),lt("Falk","Jagd \xB7 Die Spur am Wasser","Falk hat am unteren Pfad eine Kerbe in den Zaun geschnitten. Sie zeigt zum Steg."),lt("Mara","Alchemie \xB7 Der Atem des Sees","Die Gl\xE4ser tragen je eine Kerbe am Boden. Mara wartet im S\xFCdviertel.")]}),Ge([-3.2,-2.5],"Den abgebrochenen Keil pr\xFCfen","Erst kalt die Bruchfl\xE4chen anpassen. Dann an der Esse bis zur Kirschglut w\xE4rmen. Zum Schluss ins Wasser, sagt Bram.",{when:xn("H05","Bram"),sequence:["Kanten anpassen","Kirschglut abwarten","Abschrecken"]}),Ge("Falk","Falk nach dem F\xE4hrtenbrett fragen","\u201ESchau unter die unterste Bohle. Vier Zehen geh\xF6ren dem Wolf. Die breite Rille kommt vom Nachziehen einer eisernen Stange.\u201C",{when:xn("H05","Falk")}),Ge(yo,"Am Ufer die Spuren trennen","Das Brett zeigt dir erst die Tiefe der Pfote. Daneben l\xE4uft eine Schleifspur aus dem Wasser direkt auf den trockenen Kies.",{when:xn("H05","Falk"),sequence:["Pfote abmessen","Schleifspur freilegen","Kies absuchen"]}),Ge("Mara","Mara die Gl\xE4ser zeigen","\u201ENimm das klare Wasser zuerst. Sonst bleibt der Grubenschlamm an deinen H\xE4nden. Ein Tropfen vom St\xE4ngel reicht.\u201C",{when:xn("H05","Mara")}),Hf([-3.5,-4.7],"Oberhalb des Rads eine Probe ziehen","Der Saft der Wassersterne bleibt im klaren Wasser blass. Das erste Glas bekommt einen wei\xDFen Faden.",{when:xn("H05","Mara")}),Ge([-2,13.8],"Am Ablauf die Proben vergleichen","Leg die Gl\xE4ser nebeneinander, brich den St\xE4ngel und gib den Saft ins zweite Glas. Das Wasser am Ablauf f\xE4rbt sich rostrot.",{when:xn("H05","Mara"),sequence:["Gl\xE4ser anstellen","St\xE4ngel brechen","Saft eintropfen"]})],end:n=>({Bram:"Bram legt die beiden H\xE4lften in deine Hand. \u201ESiehst du das helle Korn? Der Keil h\xE4tte einen einzigen Probelauf halten sollen. Ich habe ihn selbst geschmiedet.\u201C",Falk:"Im Kies lag der Abdruck einer Arbeitssohle. Der Wartungssteg wurde letzte Nacht benutzt. Bram zieht dir die Trageschlaufe fest.",Mara:"\u201ENur das Wasser aus der Grube schl\xE4gt so um.\u201C Bram betrachtet die Gl\xE4ser. \u201EDann hat jemand einen zweiten Zulauf ge\xF6ffnet.\u201C"})[n.H05]+" Die Lehrprobe ist bestanden. Der Riemen geh\xF6rt dir.",xp:55,coins:0},H06:{title:"W\xF6lfe vor dem Tor",owner:"Elric",intro:"\u201EEiner der sieben fehlt bei der Auszahlung. Er sitzt am Waldzaun fest. Nimm am \xDCbungsplatz eine Waffe und hol ihn da raus.\u201C",steps:[Vt(Of,"Am \xDCbungsplatz eine Waffe nehmen","Ein Ruf vom Zaun. Der Mann kann kaum auftreten. W\xE4hle deinen ersten Kampfweg. Dein Lehrberuf bleibt davon unber\xFChrt.",{choices:[lt("club","Vorhut \xB7 Kn\xFCppel mit Handschutz","Die Lederschlaufe geh\xF6rt \xFCber das Handgelenk. Am Zaun kannst du einen Wolf nach dem anderen abfangen."),lt("bow","Waldl\xE4ufer \xB7 Einfacher Bogen","Vom freien Weg hast du Sicht bis zum Zaun. Halte die W\xF6lfe auf Abstand."),lt("staff","Zirkel \xB7 Haselstab","Die Rinde ist vom \xDCben glatt. Richte das obere Ende auf den ersten Wolf und halte die Stra\xDFe frei.")]}),Ge([-5,-8],"Den Bergmann hinter den Zaun lotsen","\u201EHier dr\xFCben!\u201C Du legst einen blutigen Lappen an die Weggabelung. Der Bergmann kriecht unter der Strebe hindurch und wartet in Deckung."),{label:"Zwei Waldw\xF6lfe zur\xFCckschlagen",kill:"wolf",count:2},Vt([-5,-8],"Den Bergmann aus der Deckung holen","\u201EIch hei\xDFe Eno. Ilva hat die Notbremse gezogen. Sie blieb zur\xFCck, damit wir rauskonnten.\u201C Eno gibt dir einen blauen Faden. \u201EFrag Falk nach dem unteren Pfad.\u201C")],end:"Elric streicht Enos Namen von der Vermisstenliste. \u201EIlva war nie auf meiner Schicht.\u201C Sein Daumen liegt genau dort, wo die n\xE4chste Zeile beginnen m\xFCsste.",xp:65,coins:10},H07:{title:"Schwarzfangs Revier",owner:"Falk",intro:"\u201EDer Leitwolf schl\xE4ft neben einem warmen Luftschacht. Seit dem Sturm liegt da ein St\xFCck Eisen. Ich brauch das Eisen. Was du mit dem Wolf machst, \xFCberlasse ich dir.\u201C",steps:[Ge([-11,-30],"Am Nordufer die F\xE4hrte lesen",n=>(n.N03==="sign"?"Falks Warnzeichen weist dich an der Falle vorbei. ":n.N03==="feed"?"Jemand hat die Raufe frisch gef\xFCllt. ":"")+"Ein breiter Abdruck f\xFChrt hangaufw\xE4rts. Ein zweiter, kleiner als ein Daumen, verschwindet im Gras. Schwarzfang bewacht Junge.",{choices:[lt("bypass","\xDCber den Grat ablenken","Vom oberen Pfad erreichst du einen morschen Ast. Wenn er ins Ger\xF6ll f\xE4llt, hast du Zeit f\xFCr den Bau."),lt("hunt","Schwarzfang auf dem Nordweg stellen","Die gro\xDFen Pfotenabdr\xFCcke f\xFChren zur Feste. Der Bau liegt abseits davon am Westhang.")]}),Ge([-13,-38],"Am Grat den Ast l\xF6sen","Das Gewicht h\xE4ngt an einem Rindenstreifen. Dr\xFCcke den Ast hoch, l\xF6se die Rinde und lass ihn ins Ger\xF6ll rollen.",{when:xn("H07","bypass"),sequence:["Ast anheben","Rinde trennen","Ins Ger\xF6ll sto\xDFen"]}),{label:"Schwarzfang unterhalb der Feste stellen",kill:"boss",count:1,when:xn("H07","hunt")},Vt([-6,-41],"Die Strebe am Bau bergen","Warmes Wasser sickert aus einem Spalt. In der verbogenen Strebe findest du drei schr\xE4g eingeschlagene Kerben. Bram markiert so jedes St\xFCck aus seiner Werkstatt.")],end:n=>(n.H07==="bypass"?"\u201EDie Jungen werden den Schlag noch eine Weile f\xFCrchten.\u201C":"Falk wickelt das Eisen in ein St\xFCck Fell.")+" Er h\xE4lt die Strebe gegen das Licht. \u201EDie geh\xF6rt zum kleinen Wehr. Warum fehlt das auf Neros Karte?\u201C",xp:65,coins:8},H08:{title:"Ein Weg f\xFCr zwei Herren",owner:"Nero",intro:"\u201EEin Pfad verschwindet schnell unter Schnee. Auf Pergament braucht man ein Messer. Siehst du den Schornstein der Schmiede? Wir nehmen ihn als Peilpunkt.\u201C",steps:[Ge(Bl,"Vom roten Tuch am Wehr peilen","Du spannst Neros rote Schnur vom Tuch zur Esse. Der Strich auf dem Pergament endet am Rand einer aufgerauten Stelle."),Ge([-12,-34],"Die zweite Linie vom Grat ziehen","Die zweite Schnur kreuzt die erste genau dort, wo das Pergament fast durchsichtig ist. Unter dem d\xFCnnen Leder zeichnet sich ein Treppenlauf ab."),Ge("Nero","Nero die ausradierte Treppe zeigen","\u201EElric lie\xDF mich den Wartungsweg abschaben. Solange ihn keiner fand, fragte auch keiner, wer da unten arbeitet. Ein gutes Blatt habe ich noch. F\xFCr wen soll ich es siegeln?\u201C",{choices:[lt("watch","An die Wache \xB7 Leitern am Nordbogen","Die Wache schafft Leitern an den Bogen. Eno bekommt Geleit \xFCber das Ausfalltor."),lt("guild","An die H\xE4ndler \xB7 Zugang zum Lagerkeller","Ein Fuhrmann l\xE4sst den Vorratswagen versetzen. Die Winde im Keller kann Eno unter dem Tor hindurchbringen.")]}),Vt([1.5,5.5],"Die Abschrift am Botenstand abgeben",n=>n.H08==="watch"?"Die Stellvertreterin bindet das Blatt mit einer Lederschnur an ihre Leiter. \u201EIch warte am Bogen.\u201C":"Der Fuhrmann verbirgt das Siegel unter seinem Verband. \u201EKlopf an der Kellerluke. Dreimal.\u201C")],end:"Nero schabt den letzten Fleck frei. \u201EDer erste Absatz liegt direkt hinter dem kleinen Fall. \xD6ffne die seitliche Rinne, ehe du den Ablauf ziehst.\u201C",xp:75,coins:9},H09:{title:"Hinter dem Donner",owner:"Lysa",intro:"\u201EAls Kinder haben Ilva und ich durch die Wand geklopft. Die Kleine musste immer das letzte Wort haben. Ich konnte klopfen, wie ich wollte. Sie hat jedes Mal einen draufgesetzt.\u201C",steps:[Ge(yo,"Die kleine Schleuse \xF6ffnen","Das verbogene Eisen passt unter den Hebel. Die seitliche Rinne nimmt den Druck auf. Erst dann darf der Ablauf aufgehen.",{sequence:["Strebe einsetzen","Seitenrinne \xF6ffnen","Ablauf ziehen"]}),Ge([-13,-19],"Die schwarzen Stufen am Steg pr\xFCfen","Der Nebenfall weicht zur\xFCck. Auf den Stufen liegt Ru\xDF. Durch ein Rohr h\xF6rst du den letzten Hammerschlag immer wieder. Probiere einen neuen Takt.",{choices:[lt("short","Kurz \xB7 kurz \xB7 lang","Zwei kleine Zacken und ein langer. Der Zeiger malt dieselben drei Zacken ein zweites Mal."),lt("long","Lang \xB7 kurz \xB7 lang","Ein langer Strich, ein kurzer, ein langer. Der Zeiger wiederholt alle drei.")]}),Ge([-10,-19],"Den Druckzeiger am Rohr ablesen",n=>(n.H09==="short"?"\xB7 \xB7 \u2014":"\u2014 \xB7 \u2014")+"   Dann noch ein Ausschlag. Vier statt drei! Das Echo im Fels kennt nur die Wiederholung. Jemand sitzt noch am Rad."),Vt([-9,-16],"Die Klinke am Wartungsgitter einh\xE4ngen",n=>(n.N04==="customs"?"Am Zolltisch leuchtet eine der sechs Lampen. ":n.N04==="hatch"?"Unter der letzten Diele findest du den versprochenen Riegel. ":"")+"Knietief steht das Wasser hinter der T\xFCr. Der Schacht f\xE4llt steil ab. Auf der Messlatte steht \u201EAblass nur von der Feste\u201C. Du arretierst das Gitter f\xFCr den R\xFCckweg.")],end:"Lysa h\xE4lt einen Finger hoch. \u201EEinen mehr. Ilva lebt.\u201C W\xE4hrend du erz\xE4hlst, n\xE4ht sie ein gestepptes Futter in deine Jacke. Die kleine Tasche im linken Saum passt genau um den Keil.",xp:90,coins:8},H10:{title:"Der letzte Bote",owner:"Falk",intro:n=>"\u201EEno will aussagen. Sein Bein tr\xE4gt ihn bis zur n\xE4chsten Deckung, weiter nicht. Geh vor und gib ihm jedes Mal ein Zeichen.\u201C "+(n.H08==="watch"?"Die Leitern der Wache stehen am Nordbogen.":"Der Fuhrmann hat die Kellerluke freiger\xE4umt."),steps:[Vt([-5,-8],"Eno am Waldzaun abholen","Eno rei\xDFt einen Streifen vom Verband. \u201EWenn ich ihn hochhalte, bin ich in Deckung. Zweimal pfeifen hei\xDFt weiter. Und wenn es eng wird, warte ich hier.\u201C"),Ge(Gf,"Den Wachen die Leiter sichern","Zwei Wachen halten die Leiter aufrecht. H\xE4ng oben den Gurt ein, heb den Riegel an und winke erst dann Eno her\xFCber.",{when:xn("H08","watch"),sequence:["Gurt einh\xE4ngen","Riegel heben","Eno heranwinken"]}),Vt([5,-6],"Durch die Luke zum Lastengang","Auf drei kurze Schl\xE4ge hin \xF6ffnet ein Fuhrmann die Luke. Der Verbandskorb h\xE4lt sie f\xFCr Eno offen. Die Handwinde am anderen Ende klemmt.",{when:xn("H08","guild")}),Ge([4,-29],"Das Gegengewicht versetzen","Spanne die Winde, bevor du den Bolzen ziehst. Wenn das Gewicht unten ist, gib Eno das Zeichen.",{when:xn("H08","guild"),sequence:["Winde spannen","Bolzen ziehen","Zweimal pfeifen"]}),Ge(ym,"Enos Aussage an der Zisterne aufnehmen",n=>(n.H08==="watch"?"Die Wache reicht Eno eine Hand. ":"Der Fuhrmann zieht den leeren Korb herein. ")+"\u201EIch hab Ilva abgel\xF6st, als das Rad noch lief. Sie sollte nur einen einzigen Hub pr\xFCfen. Danach hat der Hauptmann ihr das Geld f\xFCr die Nacht aus eigener Tasche gegeben.\u201C")],end:"Falk schiebt die Aussage unter sein Wams. \u201EDie Schicht ist im Archiv eingetragen. Brams Schl\xFCssel passt an die Lieferantent\xFCr der Feste. Zeig ihm den Verband, er kennt den Stich.\u201C",xp:75,coins:10},H11:{title:"Die Unterschrift",owner:"Bram",intro:"\u201EIch habe nie eine Reparatur abgerechnet, nur den Keil. Nimm den Werkhofschl\xFCssel. Im Archiv steht mein Name auf der ersten Seite. Sieh nach, wessen Name darunter steht.\u201C",steps:[Ge([-5,-42],"Den Lieferanteneingang \xF6ffnen","Der schwere Schl\xFCssel greift. Im T\xFCrsturz stehen zwei eiserne W\xE4chter. Ihre Gelenke f\xFChren mit Ketten zu einer Fallt\xFCr im Boden."),Vt(vm,"Die Reparaturrechnung pr\xFCfen","Unter Brams Beleg f\xFCr einen Probelauf sitzt ein zweites Blatt. \u201EGegengewicht erneuert, voll belastbar.\u201C Darunter Elrics Unterschrift. Die Tinte hat aufs Lohnbuch abgef\xE4rbt."),Vt([3,-43],"Die achte Lohnzeile sichern","Im schr\xE4gen Licht l\xE4sst sich der gestrichene Eintrag lesen. \u201EIlva, Handwache.\u201C Zwei Belege gen\xFCgen. Hinter dem Band steckt noch der Nachtbefehl. Die Ketten spannen sich.",{choices:[lt("ledger","Mit zwei Belegen zur Fallt\xFCr","Du schiebst das Lohnbuch unter den Arm. Die rechte Wache holt aus."),lt("order","Noch den Nachtbefehl bergen","Die Klappe am Schreibpult springt auf. Ein Stiefel setzt sich in Bewegung.")]}),Vt([5,-40],"Den Nachtbefehl abschreiben","\u201EBeim n\xE4chsten Frost meiden die Fuhrleute den Pass. Er darf nicht schlie\xDFen. Die Handwache bleibt unter uns.\u201C Das gestrichene Datum ist die Sturmnacht.",{when:xn("H11","order")}),Ge([2,-40],"Die Eidwachen voneinander trennen","Die Bodenkette hebt die Fallt\xFCr. Zieh sie straff, dr\xFCck die Klinke ein und schl\xFCpfe an den getrennten W\xE4chtern vorbei.",{sequence:["Kette spannen","Klinke eindr\xFCcken","Durchschl\xFCpfen"]}),Ge("Elric","Marke und Rechnung auf den Tisch legen",n=>"\u201EIch habe die Reparatur best\xE4tigt. Die Handwache h\xE4tte bei jeder Pr\xFCfung verraten, dass das Gewicht noch gebrochen ist.\u201C "+(n.H11==="order"?"Elric sieht die Abschrift. \u201EBei einer Sperre w\xE4ren die Fuhrleute fort gewesen. Dann h\xE4tte im Winter das ganze Tal gehungert.\u201C":"Auf die Frage nach dem Grund sieht er zum S\xFCdtor und schweigt."))],end:n=>"\u201EIch h\xE4tte den Keil wieder mitnehmen m\xFCssen.\u201C Bram gibt dir einen sauberen Bogen f\xFCr Elrics Unterschrift. "+(n.H11==="order"?"\u201ESchreib auch auf, was er \xFCber die Fuhrleute gesagt hat.\u201C":"\u201EWas du nicht belegen kannst, l\xE4sst du aus.\u201C"),xp:85,coins:8},H12:{title:"Aussage gegen Aussage",owner:"Lysa",intro:"\u201ESieben Menschen haben meine Schwester gesehen. Und trotzdem brauchte es ein Blatt Papier. Du hast Elric geh\xF6rt. Wer soll die Aussage zuerst bekommen?\u201C",steps:[Ge("Elric","Elric die Aussage vorlegen","Elric legt die Hand auf das Abzeichen. \u201EWenn du mich jetzt vor die Leute stellst, \xFCbernimmt die Stellvertreterin. Wenn Lysa das Blatt versiegelt, bleibe ich bis zum Morgen.\u201C",{choices:[lt("public","Vor den sieben Arbeitern aussagen lassen","Elric geht zu den sieben am Markttisch. Noch bevor er spricht, nimmt er das Zeichen der Wache vom Kragen."),lt("sealed","Lysa das Gest\xE4ndnis anvertrauen","Elric setzt seinen Namen unter die Aussage und wickelt den Ablassschl\xFCssel in das Papier.")]}),Vt([1,4],"Das Kommando am Markttisch \xFCbergeben","Sieben Unterschriften stehen unter Elrics Namen. Die Stellvertreterin nimmt das Abzeichen und legt dir den Schl\xFCssel zum Ablass auf die Hand.",{when:xn("H12","public")}),Ge("Lysa","Den Umschlag mit blauem Garn versiegeln","Lysa zieht den Faden zweimal durchs Siegel. \u201EMorgen liest er das hier selbst vor. Jetzt nimm den Schl\xFCssel.\u201C",{when:xn("H12","sealed")}),Ge(Bl,"Den Pegel im Wehrhaus senken","Die rote Kerbe markiert die Kapellenschwelle. Schlie\xDFe erst das Schloss auf, zieh das Rad bis zur Kerbe, steck den Sicherungsstift ein.",{sequence:["Schloss \xF6ffnen","Rad bis Rot drehen","Stift einstecken"]})],end:n=>(n.H12==="public"?"Die Stellvertreterin l\xE4sst den Weg zur Kapelle ausrufen. ":"Elric schickt die Wache zur Kapelle. ")+"\u201EDie Stufen sind frei.\u201C Lysa gibt dir den Keil mit. \u201E\xDCbe im Hof, bevor du runtergehst. Du wirst beide H\xE4nde brauchen.\u201C",xp:85,coins:12},H13:{title:"Wachtfeuer",owner:"Mara",intro:"\u201ENoch eine rote Linie auf dem Pegel, dann steht das Wasser in meinem Lazarett. Bring das Feuer vom Bogen zum S\xFCdtor. Erst wenn die Leute es sehen, r\xE4umen sie die unteren H\xF6fe.\u201C",steps:[Ge(Gf,"Die Warnfackel am Nordbogen entz\xFCnden","Der Rauch zieht nach S\xFCden. \xDCber die D\xE4cher kannst du die Leiter ausrollen. Unten im Lastengang warten die verriegelten Werkh\xF6fe.",{choices:[lt("roofs","Auf den Dachweg steigen","Du klemmst die glimmende Lunte in eine Laterne. So hast du beim Klettern die H\xE4nde frei."),lt("passage","Den gesch\xFCtzten Lastengang nehmen","Du hebst die Laterne dicht \xFCber den Boden. Zugluft verr\xE4t die n\xE4chste T\xFCr.")]}),Ge(Su,"Die Leiter an der Speichertreppe ausrollen","Eine Schlinge tr\xE4gt die ganze Last. Sicher das obere Ende, trenne das Halteseil und lass die Sprossen bis zur Treppe fallen.",{when:xn("H13","roofs"),sequence:["Schlinge sichern","Halteseil trennen","Leiter ausrollen"]}),Ge([-3.2,0],"Die Werkh\xF6fe von innen entriegeln","Hebe den Balken aus beiden Lagern. Lege ihn quer vor die T\xFCr und sichere ihn mit dem Keil. Jetzt kann niemand mehr eingeschlossen werden.",{when:xn("H13","passage"),sequence:["Balken heben","Quer unterlegen","T\xFCr verkeilen"]}),Ge([0,13],"Das Signal am S\xFCdtor geben",n=>(n.N08?"\xDCber dem neuen Segeltuchdach ist das Feuer weithin zu sehen. ":"Das Feuer f\xE4ngt. ")+(n.N01==="porter"?"Der Tr\xE4ger mit Maras Verband schleppt die Arzneikisten nach oben.":n.N01==="driver"?"Der geheilte Treiber f\xFChrt die Maultiere von der Rampe.":"Mara schickt die Helfer zur Rampe.")+" Falk f\xFChrt die Tiere fort. Hinter der letzten Fuhre f\xE4llt der Schlagbaum.")],end:"\u201EJetzt sind alle oben. Alle au\xDFer einer.\u201C Mara reicht dir eine ru\xDFgeschw\xE4rzte Tafel mit der Handschrift des K\xFCsters. \u201EVeyr hat vor dem Versiegeln ein Modell des Wehrs in der Kapelle gelassen.\u201C",xp:75,coins:8},H14:{title:"Das gebrochene Siegel",owner:"Bram",intro:"\u201EUnter der Kapelle gibt es ein kleines Modell. Da kannst du ausprobieren, was uns der Morgen kostet. Am gro\xDFen Hebel geht das nur einmal.\u201C",steps:[Ge(Ol,"Die Schichttafel in der Kapelle pr\xFCfen","Acht L\xF6cher. Sieben sind f\xFCr die Leute im Fels. Am achten h\xE4ngt im Normalbetrieb der Schl\xFCssel der Sicherung. Bei einem Defekt tr\xE4gt die Person am Handrad die Marke. Ohne Abmeldung h\xE4lt Malrecs Eid die Schicht im Berg."),Ge(bm,"Am Erzstollen die Flutlinie verfolgen","Das untere Wehr f\xFChrt direkt hierher. Enos Kreidestriche enden unter der Flutlinie. Der Hammer liefe weiter, doch das Erz und der Winterlohn der Bergleute w\xE4ren verloren."),Ge([-3.2,-2.5],"Das Lager des Hammerbaums pr\xFCfen","L\xF6st du den Balken, blockiert er die Druckklappe. Der Stollen bleibt trocken. Bis zum Fr\xFChjahr blieben Bram und seinen Lehrlingen nur die kleinen Ambosse."),Ge(Ol,"Beide Stellungen am Modell pr\xFCfen","Ein Versuch ohne Folgen. Zieh den unteren Hebel, setze das Modell zur\xFCck und l\xF6se dann den Hammerbaum. Das Wasser bleibt in beiden F\xE4llen unter den H\xE4usern.",{sequence:["Unteres Wehr \xF6ffnen","Modell zur\xFCcksetzen","Hammerbaum l\xF6sen"]}),Ge(Bl,"Ilva am Sprechrohr antworten","Drei Schl\xE4ge. Ein vierter. Dann zum ersten Mal eine Stimme. \u201EKeiner bleibt hier unten, um euch das Rechnen zu ersparen.\u201C Die letzte Entscheidung kann warten, bis Ilva drau\xDFen ist.")],end:"\u201EWenn du den Stollen flutest, verlieren sieben Leute ihre Arbeit. Wenn du den Hammer opferst, verlieren meine Lehrlinge ihre.\u201C Bram legt den Keil in deine Tasche. \u201EBring sie erst mal heim.\u201C",xp:90,coins:10},H15:{title:"Die achte Stelle",owner:"Lysa",intro:"\u201EIch habe ihren Namen an die achte Stelle geschrieben. Bevor du zu ihr hinabsteigst, lass dir den Schutz bei der Person anpassen, die dir dein erstes Werkzeug geliehen hat.\u201C",steps:[Ge("Bram","Bei Bram die Schutzlagen anpassen","Bram klopft den letzten Niet flach. \u201ESo bleibt die Schulter frei. Und jetzt zeig mir, dass du bremsen kannst.\u201C",{when:xn("H05","Bram")}),Ge("Falk","Bei Falk die Schutzlagen anpassen","Falk verk\xFCrzt den Riemen. \u201EDeine Waffe darf beim Ausweichen nicht h\xE4ngen bleiben.\u201C",{when:xn("H05","Falk")}),Ge("Mara","Bei Mara die Schutzlagen anpassen","Mara versiegelt die N\xE4hte mit Wachs. \u201EHalt den linken Saum trocken. Der Keil sitzt darin.\u201C",{when:xn("H05","Mara")}),Ge(Of,"Am \xDCbungsplatz den Schwall abfangen","Unterbrich den Ruf der ersten Puppe. Wechsel dann zur zweiten. Wenn sich der rote Kreis ausbreitet, tritt zur\xFCck.",{sequence:["Ruf unterbrechen","Ziel wechseln","Zur\xFCcktreten"]}),Ge(yo,"Die Handwinde am Steg entriegeln","Das Gitter hebt sich. Ein alter Befehl dringt aus der Tiefe. \u201EKeine Schicht endet ohne die Acht.\u201C Aus deiner Jacke kommt ein leises Klirren.")],end:"Lysa zieht die letzten F\xE4den fest. \u201EF\xFCnf Pl\xE4tze sind am Rad. Wenn du niemanden mitbringst, schicke ich dir Hilfe.\u201C Nimm zuerst den Auftrag f\xFCr den Chor an.",xp:90,coins:0},H16:{title:"Der versunkene Chor",owner:"Lysa",intro:n=>"\u201EDie Eidwachen bewachen den Einlass. Veyr glaubt, Ilva sei ein Echo. Achte auf den zus\xE4tzlichen Schlag. Hinter den Zwillingen h\xE4lt Malrec die letzte Schicht fest.\u201C "+(n.N09?"Der Lehrling schl\xE4gt Veyrs alten Takt. Der H\xFCter z\xF6gert. ":"")+"Mit J bildest du eine Gruppe f\xFCr f\xFCnf Pl\xE4tze. Freie Pl\xE4tze k\xF6nnen Gef\xE4hrten \xFCbernehmen.",steps:[{label:"Den Chor bis zum Sieg \xFCber Malrec durchqueren \xB7 J",kill:"dungeon",count:1}],end:"Die Stimme im Zahnkranz verstummt. Ilva kann endlich die Hand vom Rad nehmen. Sieben Namen sind abgemeldet, die achte Marke sitzt im Brett. Veyr zieht Ilva \xFCber die Schwelle. Ein Riegel h\xE4lt das Wehr bis zur letzten Umleitung.",xp:100,coins:15},H17:{title:"Wer morgen Arbeit hat",owner:"Lysa",intro:"Ilva sitzt neben ihrer Schwester. Ihre Finger schlie\xDFen sich immer wieder um ein unsichtbares Rad. \u201EAlle sind drau\xDFen. Jetzt kannst du entscheiden. Ich komme mit bis zum Steg.\u201C",steps:[Ge(yo,"Ilva am Steg treffen",n=>(n.H08==="watch"?"Eine Wache rollt die Strickleiter auf.":"Der Fuhrmann leert den letzten Verbandskorb.")+" Ilva zeigt auf zwei Gest\xE4nge. \u201EDas untere f\xFChrt ins Erz. Das obere l\xF6st den Balken. Beide halten die Flut vom Tal fern.\u201C"),Ge(Bl,"Die letzte Umleitung festlegen","Deine Wahl bleibt bestehen. Beide Wege retten Ilva und das Tal. Welchen Verlust nimmst du in Kauf?",{choices:[lt("flood","Erzstollen fluten \xB7 der gro\xDFe Hammer bleibt","Du ziehst den unteren Hebel. Das Wasser verschluckt einen Kreidestrich nach dem anderen. Aus dem Tal antwortet ein einzelner tiefer Hammerschlag."),lt("beam","Hammerbaum opfern \xB7 der Stollen bleibt trocken","Du schl\xE4gst die Sicherung aus dem Lager. Der Balken rutscht vor die Klappe. Ein letztes Mal dreht das Rad leer.")]}),Ge("Falk","Mit den sieben Bergleuten sprechen","Sie sitzen auf ihren Werkzeugkisten. Falk breitet eine Karte der alten K\xF6hlerei aus. \u201EWei\xDFt du, ob sie noch Leute brauchen?\u201C Du tr\xE4gst die Frage als erstes Vorhaben f\xFCr den Winter ein.",{when:xn("H17","flood")}),Ge("Bram","Die Lehrlinge am Handamboss besuchen","Die kleinen H\xE4mmer klingen heller. Bram teilt die Arbeit in kurze Schichten. Am S\xFCdtor knarrt der erste Wagen unter der Last der Erzs\xE4cke.",{when:xn("H17","beam")}),Vt([1,4],"Das Schichtbuch am Markt schlie\xDFen",n=>(n.H12==="public"?"Die Stellvertreterin nimmt das Protokoll an.":"Elric legt vor Lysa sein Abzeichen ab. Der Umschlag wird vor den sieben ge\xF6ffnet.")+" "+{Bram:"Bram dr\xFCckt die Kerbe in der Acht flach.",Falk:"Falk zieht den Riemen der Spange nach.",Mara:"Mara reibt das Messing blank."}[n.H05]+(n.N10?" Am Ofen wartet ein achter Hocker.":""))],end:n=>(n.H17==="flood"?"Morgen wird Bram sein Erz von jenseits des Passes holen.":"\xDCber der stillen Halle spannt Lysa eine Plane auf. Du erkennst den Stoff deines ersten Dachs.")+" Ilva steckt dir die gekerbte Acht an die Naht. \u201EWer hat dir das denn so schief gen\xE4ht?\u201C \u2013 \u201EDeine Schwester.\u201C \u2013 \u201EDann h\xE4lt\u2019s.\u201C",xp:0,coins:0},N01:{title:"Bittere Medizin",owner:"Mara",after:"H03",intro:"\u201EZwei M\xE4nner liegen im Fieber. F\xFCr eine volle Dosis reicht es noch. Nimm das Kraut mit den glatten R\xE4ndern. Wenn es nach Harz riecht, wasch dir sofort die H\xE4nde.\u201C",steps:[Hf([3,15],"Am S\xFCdtor Mondkraut von Pechblatt trennen","Beide Pflanzen sind silbern. Pr\xFCfe erst den Blattrand, reib das glatte Blatt zwischen den Fingern und pfl\xFCcke das mit dem bitteren Duft.",{sequence:["Blattrand pr\xFCfen","Glattes Blatt reiben","Bitteres Kraut pfl\xFCcken"]}),Vt([3,9],"Den Trunk am Krankenlager verteilen","Der Tr\xE4ger kennt den Weg zu den trockenen Speichern. Der Maultiertreiber wei\xDF, wie er die scheuen Tiere an den Wagen vorbeibringt. F\xFCr den anderen bleiben kalte Umschl\xE4ge.",{choices:[lt("porter","Dem Tr\xE4ger die Schale reichen","Seine Hand zittert, aber er leert die Schale. \u201EDie Verb\xE4nde geh\xF6ren nach oben. Ich zeige ihnen den Weg.\u201C"),lt("driver","Dem Maultiertreiber helfen","\u201EDie Graue zuerst\u201C, fl\xFCstert er. \u201EDann folgen alle anderen von selbst.\u201C")]})],end:n=>(n.N01==="porter"?"Der Tr\xE4ger probiert die Schulterriemen.":"Der Treiber legt die Hand auf die Stirn der Grauen.")+" Mara wechselt dem anderen den Umschlag. \u201EDie n\xE4chste Portion koche ich selbst. Hier hast du etwas f\xFCr unterwegs.\u201C",xp:30,coins:3},N02:{title:"Kein Ma\xDF f\xFCr Kinder",owner:"Lysa",after:"H03",intro:"\u201ESchon wieder hei\xDFt es, ich soll den Mantel wegwerfen, weil er keinem Erwachsenen passt. Halt mal die \xC4rmel nebeneinander. Was, wenn jemand den Stoff selbst k\xFCrzer gemacht hat?\u201C",steps:[Vt([6.2,6.8],"Am Speicher die alten N\xE4hte \xF6ffnen","Unter der Naht steckt eine Handbreit Stoff. Der R\xFCcken ist genau dort blank gerieben, wo sich ein breiter Tragriemen kreuzt. Das Futter darf in keine Winde geraten."),Ge([1,4],"Im Hof die Trageweisen vergleichen","Am Schichttisch h\xE4ngt eine Kraxe. Daneben steht ein schmaler Junge mit einem viel zu langen Schurz. Wem zeigst du den Mantel zuerst?",{choices:[lt("worker","Eno die blanken Stellen zeigen","\u201EMeine Kraxe!\u201C Eno legt die Gurte \xFCber den R\xFCcken. Sie decken die hellen Stellen genau ab."),lt("helper","Jost die \xC4rmel anhalten","\u201EIch binde die hinten zu. Eno dagegen h\xE4ngt st\xE4ndig \xFCber dem Seilzug.\u201C Jost sucht dir Enos Kraxe heraus.")]}),Vt([3,6.5],"Den Mantel f\xFCr Eno abstecken","Erst die Falte im R\xFCcken \xF6ffnen, dann die Kraxe auflegen. Zuletzt die \xC4rmel oberhalb der H\xE4nde s\xE4umen, damit sie am Seilzug frei bleiben.",{sequence:["R\xFCckenfalte \xF6ffnen","Kraxe auflegen","\xC4rmel s\xE4umen"]})],end:"Auf dem R\xFCcken von Enos Mantel sitzt jetzt ein blauer Flicken. Lysa n\xE4ht ein kleines St\xFCck vom alten Saum hinein. \u201EWenn er sich b\xFCckt, hat er endlich wieder Luft.\u201C",xp:30,coins:4},N03:{title:"Ein leerer K\xE4fig",owner:"Falk",after:"H03",intro:"\u201EAn der Falle sitzt ein Wolf, sagt der Wilderer. Ich geh mit dir jede Wette ein, dass dieser Wolf Stiefel tr\xE4gt.\u201C",steps:[Vt([-7,-16],"Den K\xE4fig am Seeweg untersuchen","Die Gitterst\xE4be sind nach au\xDFen gebogen. In der Schlinge h\xE4ngt grauer Faden. Die vier Pfotenabdr\xFCcke vor dem K\xE4fig sind genau gleich tief."),Ge([-9,-20],"Die r\xFCckw\xE4rts gesetzten Spuren verfolgen","Die Abdr\xFCcke enden an einem St\xFCck geschnitztem Holz. Dahinter f\xFChren schmale Stiefelspuren weg. Ein Kind hat sich befreit. Der Wilderer sieht die F\xE4den in deiner Hand und schluckt.",{choices:[lt("sign","Die Schlinge ausl\xF6sen und den Pfad markieren","Ein langer Ast f\xE4ngt den Schlag. Du bindest das verbogene Eisen an den Pfosten, gut sichtbar f\xFCr die Kinder."),lt("feed","Den Wilderer die Falle abbauen lassen","Er \xF6ffnet die Schlinge mit beiden H\xE4nden. \u201EIch stell ihnen am Grat eine Raufe hin. Dann bleiben sie vom Ufer weg.\u201C")]})],end:n=>n.N03==="sign"?"Falk schneidet ein Warnzeichen ins Holz. \u201EEin Wolf h\xE4tte sich wenigstens gesch\xE4mt.\u201C":"Falk schultert einen Sack Heu f\xFCr den Futterplatz. Den falschen Pfotenstempel wirft er ins Feuer.",xp:30,coins:4},N04:{title:"Auf den Spuren der Schmuggler",owner:"Nero",after:"H06",intro:"\u201EBeim Zoll fehlen sechs Lampen. Der Keller hat kein Fenster. Nimm diesen Spiegel. F\xFCr das, was du darin siehst, brauch ich deine Unterschrift.\u201C",steps:[Vt([5,-5],"Am Kellerfenster einen Spiegel ausrichten","Der Hof wirft Licht auf den T\xFCrsturz. Fange es dort ein, kippe das Glas zum Boden und richte den Lichtfleck auf das Siegel.",{sequence:["Licht einfangen","Glas abw\xE4rts neigen","Siegel beleuchten"]}),Vt([-8,-17],"Den Lieferschein am zweiten Ausgang pr\xFCfen","Sechs Lampen aus dem Zollbestand. Jede tr\xE4gt den Namen eines Bergmanns. Ein Lieferschein erkl\xE4rt sie zur Nothilfe, doch die Unterschrift fehlt.",{choices:[lt("customs","Den Fehlbestand beim Zoll melden","Der Z\xF6llner stellt am Durchgang eine Bank auf. Bis er alle Namen gepr\xFCft hat, soll jede Lampe dort abgezeichnet werden."),lt("hatch","F\xFCr die Hilfslieferung b\xFCrgen","Du unterschreibst. Ein Tr\xE4ger zeigt dir den Riegel unter der letzten Diele am Steg.")]})],end:n=>n.N04==="customs"?"Nero setzt eine kleine Zollbank auf seinen Plan. \u201EJetzt haben sie endlich ein Buch f\xFCr die Lampen.\u201C":"Nero markiert die geheime Klappe mit einem winzigen Punkt. Die sechs Lampen gehen in die Nachtschicht.",xp:35,coins:5},N05:{title:"Ein Trunk f\xFCr den Winter",owner:"Mara",after:"H06",intro:"\u201EEine Nacht lang h\xE4lt mein Sud. F\xFCr den Winter muss er den Wechsel von Frost und Feuer aushalten. Und wenn es klappt, braucht er einen Namen.\u201C",steps:[Hf([-3.5,-4.7],"Am Zulauf den Wurzelsaft gewinnen","Kalte Wurzeln geben einen klaren Saft. Beim ersten Tropfen auf dem warmen Eisen bildet sich ein feiner roter Rand."),Ge([-4,1.5],"Die Mischung an der Esse pr\xFCfen","Zwei Gl\xE4ser stehen bereit. Im ersten bleibt der Bodensatz nach raschem Abk\xFChlen zur\xFCck. Im zweiten l\xF6st er sich beim langsamen Erw\xE4rmen.",{choices:[lt("winter","Hei\xDF ansetzen, kalt abschlie\xDFen \xB7 Winterklar","Durch die Abk\xFChlung bleibt der Sud hell. \u201EWinterklar\u201C ritzt du in den Stopfen."),lt("ember","Kalt ansetzen, langsam w\xE4rmen \xB7 Herdglut","Der Saft bekommt die Farbe von Bernstein. \u201EHerdglut\u201C ritzt du in den Stopfen.")]}),Vt([4,8],"Das Glas im Lazarett einlagern",n=>"Du stellst \u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+"\u201C auf das obere Brett. Die Flasche bleibt selbst beim Umdrehen dicht.")],end:n=>"\u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+" also. In drei Monaten sag ich dir, ob der Name h\xE4lt.\u201C Mara f\xFCllt dir eine Probe ab.",xp:35,coins:4},N06:{title:"Die leere Esse",owner:"Bram",after:"H06",intro:"\u201EJost hat ein Scharnier aus drei N\xE4geln gebaut. Einer klingt falsch. Wie soll der Junge mit dem L\xE4rm der Esse im Ohr jemals h\xF6ren, welcher?\u201C",steps:[Ge([-3,2],"Mit Jost die N\xE4gel nach Tonh\xF6he ordnen","Der l\xE4ngste Nagel brummt tief. Der k\xFCrzeste klingt hell. Beim mittleren zittert ein Riss im Eisen. Klopfe vom tiefsten zum h\xF6chsten Ton.",{sequence:["Langer Nagel","Mittlerer Nagel","Kurzer Nagel"]}),Vt([-4,6],"Die Seitent\xFCr an der Rinne richten","Der mittlere Nagel hat einen Haarriss. Entlaste zuerst den T\xFCrfl\xFCgel, dann tausche den Stift. Wenn du das Holz losl\xE4sst, sollte es frei schwingen.",{sequence:["T\xFCr anheben","Stift ersetzen","Fl\xFCgel freigeben"]})],end:"Jost st\xF6\xDFt die T\xFCr mit einem Finger auf. Vom Hof aus ist die Rinne jetzt zum Greifen nah. Bram hebt den gerissenen Nagel f\xFCr den n\xE4chsten Lehrling auf.",xp:35,coins:6},N07:{title:"Kopfgeld der Wache",owner:"Elric",after:"H09",intro:"\u201EEin Fuhrmann fordert Ersatz f\xFCr einen Wolfsriss. Der Wagen ist noch da. Schau unter die Achse, bevor die Wache wieder f\xFCrs falsche Tier bezahlt.\u201C",steps:[Vt([2,14],"Unter dem Wagen die Achse abtasten","Drei parallele Schnitte, alle gleich tief. In einer Rille klemmt ein Span mit einem kleinen Grat. Ein Zahn h\xE4tte ihn herausgerissen."),Ge([-6,-12],"Die Schnitte mit einer Wolfsspur vergleichen","Ein Kratzer am Zaun wird zum Ende hin immer flacher. Der Fuhrmann sieht den Span. \u201EIch habe ges\xE4gt. Der Zeuge unter dem Wagen hat nichts davon gewusst.\u201C",{choices:[lt("pay","Die Kaution an den Verletzten auszahlen lassen","Die Kaution reicht f\xFCr Verb\xE4nde und die ausgefallene Woche."),lt("work","Den Schaden im Hof abarbeiten lassen","Der Fuhrmann legt seine S\xE4ge ab. Morgen wird er die Arbeit des Verletzten \xFCbernehmen.")]})],end:n=>(n.H12==="public"?"Elric reicht den Fall an seine Stellvertreterin weiter. ":"Elric streicht das Kopfgeld aus dem Buch. ")+(n.N07==="pay"?"Der Zeuge bekommt seine Entsch\xE4digung.":"Der Fuhrmann bekommt die Fr\xFChschicht, bis das Bein des Zeugen geheilt ist."),xp:40,coins:7},N08:{title:"Aus dem Rahmen",owner:"Lysa",after:"H09",intro:"\u201EOben klemmt der Webrahmen zwischen den Balken. Ich will das gute Tuch \xFCber den Hof spannen, bevor noch ein Regen kommt.\u201C",steps:[Ge(Su,"Den Lastenkran am oberen Lager sichern","Der Rahmen h\xE4ngt an einer m\xFCrben Schlaufe. Unten steht Jost. Am Mast liegt die Sperrklinke in Reichweite.",{choices:[lt("rope","Jost das F\xFChrungsseil halten lassen","Jost legt das Seil mit zwei Schl\xE4gen um den Pfosten. \u201EIch hab ihn!\u201C"),lt("catch","Die Sperrklinke selbst einlegen","Mit einem trockenen Klicken rastet die Klinke ein. Die Winde h\xE4lt auch allein.")]}),Vt([5.8,8],"Den Webrahmen durch die Luke holen","L\xF6se die alte Schlaufe. Dreh den Rahmen hochkant, ehe du die Winde nachl\xE4sst. Die beiden l\xE4ngsten Balken passen so durch die \xD6ffnung.",{sequence:["Schlaufe l\xF6sen","Rahmen kippen","Winde nachlassen"]}),Ge([1,3],"Das Segeltuch am Markttisch festbinden",n=>(n.N08==="rope"?"Jost wickelt das Seil vom Pfosten. ":"Die Klinke f\xE4llt mit einem Knacken zur\xFCck. ")+"Die erste Ecke sitzt. Lysa wirft die Leine \xFCber den Hof. Ein Rest vom Muster bleibt f\xFCr die n\xE4chste ausgebesserte Jacke.")],end:"Die H\xE4ndler r\xFCcken ihre Tische unters Tuch. Lysa h\xE4lt den Stoffrest hoch. \u201EDieses Muster findet man auch im dichtesten Gedr\xE4nge.\u201C",xp:40,coins:6},N09:{title:"Der stumme K\xFCster",owner:"Lysa",after:"H12",intro:"\u201EVeyr schickte den Lehrlingen fr\xFCher kleine Tafeln mit dem Schichttakt. An meiner fehlen die letzten Kerben. Vielleicht tragen die Glocken noch die richtigen Zeichen.\u201C",steps:[Ge(Ol,"Veyrs stumme Glocken pr\xFCfen","Die Kl\xF6ppel fehlen. Ein Zeiger am Rand hebt sich zuerst am kurzen Seil, dann am langen. Der R\xFCcklauf bewegt den kleinen Ring in der Mitte.",{sequence:["Kurzes Seil","Langes Seil","Mittlerer Ring"]}),Ge(Of,"Jost den Antwortschlag zeigen","Die Glocken schweigen. Jost versteht den Ausschlag trotzdem. Womit soll er dem H\xFCter ein Zeichen geben?",{choices:[lt("ring","Den Messingring an die Leitung halten","Jost schl\xE4gt den Ring gegen das Rohr. Einen Schlag mehr, als das Echo kennt."),lt("knock","Mit dem Griff des Hammers klopfen","Jost wartet auf den R\xFCcklauf. Erst dann klopft er mit dem Holzgriff eine zus\xE4tzliche Kerbe.")]})],end:"Durch das Rohr spricht eine heisere M\xE4nnerstimme. \u201EDen Takt hab ich einem Kind beigebracht.\u201C Lysa presst die Hand gegen die Leitung. Veyr h\xF6rt noch zu.",xp:40,coins:5},N10:{title:"Ein Platz am Feuer",owner:"Bram",after:"H12",intro:"\u201EJost will am Ofen sieben Schlafstellen herrichten. Als ich ihn gefragt habe, wie viele Menschen in einer Schicht sind, ist er kreidebleich geworden. Schau mal nach ihm.\u201C",steps:[Vt([-4,6],"Jost eine trockene Stelle zeigen","Am Boden steht das Wasser noch. Oberhalb der Backsteinkante ist das Holz trocken. Jost z\xE4hlt sieben Decken und einen leeren Sack.",{choices:[lt("stool","Aus der leeren Kiste einen Hocker bauen","Du l\xF6st die Seitenbretter und nagelst zwei Querstreben unter den Deckel. Jost schreibt eine Acht an das k\xFCrzere Bein."),lt("table","Den Tisch verk\xFCrzen und einen Sitz freimachen","Das Brett reicht f\xFCr eine Sitzfl\xE4che. Jost findet vier Beine unter der Werkbank und setzt sie darunter.")]}),Ge([1,4],"Die sieben R\xFCckkehrer nach ihren Pl\xE4tzen ordnen","Vorne sa\xDFen die beiden am Bohrer. Dahinter standen drei mit Schaufeln. Ganz hinten warteten zwei am Wagen. H\xE4ng ihre Arbeitszeichen in dieser Reihenfolge auf.",{sequence:["Zwei Bohrer","Drei Schaufeln","Zwei Wagenf\xFChrer"]}),Ge([-3,2],"Den achten Hocker an den Ofen stellen",n=>(n.N02?"Eno h\xE4ngt den Mantel mit dem blauen Flicken \xFCber die Lehne seiner Bank. ":"Eno r\xFCckt seine Bank zur Seite. ")+"Jost dreht den freien Hocker so, dass man von dort die T\xFCr im Blick hat.")],end:"\u201EJetzt stimmt die Zahl.\u201C Bram legt das letzte Scheit nach. F\xFCr Ilva bleibt ein Platz am Feuer frei.",xp:40,coins:5}},Vv=[["N11","Nero","H02","Ein Wagen ohne Rad","Das linke Rad steckt noch an der Treppe. Der Bolzen ist fort.",[5.8,7.8],"Die Achse untersuchen","Eine Schnur h\xE4ngt am Splint. Jemand hat damit einen Fischhaken befestigt.","Bram","Den Bolzen ersetzen","Einen Nagel opfern","Einen Holzstift schnitzen","Das Eisen h\xE4lt bis zum Pass.","Holz quillt im Regen auf. Du musst es vor der Abfahrt \xF6len."],["N12","Bram","N11","Das Gewicht der Stra\xDFe","Neros Fracht kippt zur Seite. Finde heraus, warum.",Su,"Die Ladeleine l\xF6sen","Unter den Decken liegt ein Sack voller Flusskiesel.","Nero","\xDCber das Zusatzgewicht entscheiden","Kiesel am Tor abladen","Kiesel als Gegengewicht versetzen","Am Tor pflastert Jost die erste Pf\xFCtze zu.","Der Wagen steht gerade. Nero zieht die Bremse nach."],["N13","Lysa","H03","Der blaue Saum","In den W\xE4schek\xF6rben liegt ein Kinderhemd. Am Steg fehlt seit gestern eine Fahne.",yo,"Den Stoff vom Pfahl l\xF6sen","Die Fahne ist ein \xC4rmel. Der Saum tr\xE4gt das Zeichen der F\xE4hrleute.","Falk","Eine Botschaft hinterlassen","Den \xC4rmel hissen","Das Zeichen in den Pfahl ritzen","Vom anderen Ufer hebt sich eine Laterne.","Eine frische Kerbe leuchtet im dunklen Holz."],["N14","Falk","N13","Licht im Schilf","Eine F\xE4hre sucht nachts die alte Anlegestelle. Zeig ihr die Untiefe.",Bl,"Den alten Pegel lesen","Die gef\xE4hrlichen Steine liegen jetzt dicht unter der Oberfl\xE4che.",yo,"Die Fahrrinne markieren","Schilfb\xFCndel auslegen","Eine Leine spannen","Der F\xE4hrmann winkt zwischen den Halmen.","Zwei H\xE4nde greifen nach dem Seil. Die F\xE4hre l\xE4uft sicher ein."],["N15","Mara","H04","Salz auf der Zunge","Die Brunnen schmecken bitter. Bring eine Probe vom oberen Becken.",ym,"Die Flasche f\xFCllen","Auf dem Grund gl\xE4nzt ein Streifen wei\xDFes Salz.","Bram","Den R\xFCckstand pr\xFCfen","\xDCber der Esse trocknen","Mit Kohle verreiben","Die Kruste knistert. Hier wurde Leder gegerbt.","Die Kohle f\xE4rbt sich gr\xFCn. Kupfer im Wasser."],["N16","Elric","N15","Der gesperrte Brunnen","Die Leute trinken weiter aus dem Becken. Am Markt fehlt ein Hinweis.",[1,4],"Die Tafel ausbessern","Der Regen hat die Schrift fortgewaschen. Nicht jeder kann lesen.","Lysa","Ein Warnzeichen w\xE4hlen","Einen schwarzen Krug n\xE4hen","Ein rotes Kreuz sticken","Ein Kind erkennt den Krug noch vom Tor aus.","Die Wassertr\xE4ger nehmen den Umweg."],["N17","Falk","H07","Der leere K\xF6cher","Am Bogen steckt ein Pfeil im T\xFCrholz. Meine Leute haben dort nie geschossen.",Gf,"Die Befiederung l\xF6sen","Zwischen den Federn steckt ein zusammengerollter Schuldschein.","Nero","Den Schuldschein pr\xFCfen","Nero das Original geben","Eine Abschrift anfertigen","Nero faltet das Papier in vier Teile und steckt es ein.","Eine zweite Handschrift kommt zum Vorschein."],["N18","Nero","N17","Zins und Zunder","Die Quittung liegt zwischen alten Wachb\xFCchern. Finde das Siegel.",vm,"Im Wachbuch nachsehen","Auf dem Wachs prangt ein zerbrochener Kreis.","Elric","Die Schuld begleichen","Den B\xFCrgen aufrufen","Die doppelte Buchung streichen","Ein alter Fuhrmann steht f\xFCr seinen Sohn ein.","Elric streicht beide Eintr\xE4ge. Die Feder bricht."],["N19","Bram","H10","Die namenlose Glocke","Seit der Sturm das Dach hob, fehlt der Kapelle die Stimme.",Ol,"Das Seil pr\xFCfen","Das Seil ist heil. Der Kl\xF6ppel liegt zerbrochen auf der Schwelle.",bm,"Ersatz f\xFCr den Kl\xF6ppel suchen","Einen Bohrkopf nehmen","Einen Eisenring bergen","Der Bohrkopf hat eine helle Schneide.","Der Ring klingt tief wie ein ferner Donner."],["N20","Lysa","N19","Die Stunde der Heimkehr","Die Glocke h\xE4ngt wieder. Wer soll sie zuerst h\xF6ren?",Ol,"Das Seil einh\xE4ngen","Ein leichter Zug gen\xFCgt. Staub f\xE4llt aus den Fugen.",[1,4],"Den ersten Ruf festlegen","Zum Schichtwechsel l\xE4uten","Zum Abendessen l\xE4uten","Die Arbeiter legen gemeinsam die Werkzeuge ab.","T\xFCren \xF6ffnen sich. Brot und Sch\xFCsseln wandern \xFCber die Stra\xDFe."]];for(let[n,e,t,i,r,s,a,o,l,c,h,d,u,f]of Vv){let p=Mu[t];Mu[n]={owner:e,after:t,title:i,xp:35,coins:7,intro:b=>t.startsWith("N")?p.end(b)+" "+r:r,steps:[Ge(s,a,o),Ge(l,c,"Wie gehst du vor?",{choices:[lt("a",h,u),lt("b",d,f)]})],end:b=>b[n]==="a"?u:f}}});function Tm(){return{version:1,open:{},done:{},choices:{},tracked:"H01",cover:!1,carry:!1,coat:"leinen",pin:!1}}function bo(n){return wm.find(e=>!n.done[e])}function na(n){return Math.min(5,Math.floor(wm.indexOf(bo(n)??"H17")/3))}function ia(n,e){let t=n.open[e];if(t)return ta[e].steps.filter(i=>!i.when||i.when(n.choices))[t.step]}function Vf(n,e){let t=ta[e];return!t||!n?"locked":n.done[e]?"done":n.open[e]?ia(n,e)?"active":"ready":e===bo(n)||e.startsWith("N")&&n.done[t.after]?"available":"locked"}function qv(n,e){let t=Vf(n,e);if(t==="locked"||t==="done")return;let i=ta[e],r=ia(n,e),s=r?.kill?{wolf:[0,-15],boss:[0,-39],dungeon:null}[r.kill]:r?.at??i.owner,a=Xv(s),o=r?wu(r.label,n.choices)+(r.kill?" \xB7 "+n.open[e].count+"/"+r.count:""):(t==="ready"?"Zur\xFCck zu ":"Sprich mit ")+i.owner;return{id:e,q:i,state:t,step:r,at:s,pos:a,label:o}}function Am(n){return n?[...new Set([n.tracked,bo(n),...Mm])].map(e=>qv(n,e)).filter(Boolean):[]}function Em(n,e){return Vf(n,e)!=="available"?!1:(n.open[e]={step:0,count:0},n.tracked=e,!0)}function Wf(n,e,t,i){if(!t||t!==ia(n,e))return!1;if(t.choices){if(!t.choices.some(s=>s.value===i))return!1;n.choices[e]=i}let r=n.open[e];return t.kill&&++r.count<t.count||(r.count=0,r.step++,e==="H02"&&(n.carry=r.step<3)),!0}function Xf(n,e){if(!n)return!1;let t=!1;for(let i of Object.keys(n.open)){let r=ia(n,i);r?.kill===e&&(t=Wf(n,i,r)||t)}return t}function Rm(n,e){return Vf(n,e)!=="ready"?!1:(e==="H17"&&(n.seatAtDawn=!!n.done.N10),n.done[e]=!0,delete n.open[e],n.tracked=bo(n)||Object.keys(n.open)[0]||"",!0)}function Cm(n){return!n.carry||!n.open.H02?!1:(n.carry=!1,n.open.H02.step=0,delete n.choices.H02,n.tracked="H02",!0)}function Pm(n){return{coverOpen:n.cover,drained:!!(n.open.H01?.step||n.done.H01),carried:n.carry,delivered:n.done.H02||n.open.H02?.step===3,doorOpen:n.choices.H02==="door"&&(n.done.H02||n.open.H02?.step>=2),wheel:n.open.H03?.step===3,lowWater:!!(n.done.H09||n.open.H09?.step>=2),permanent:n.done.H17&&n.choices.H17==="flood"}}function Kf(n){let e=n.choices,t=e.H17==="flood"?"Beim ersten Schnee kommt ein Wagen mit Holzkohle durch das S\xFCdtor. Auf dem Bock sitzt einer der sieben. Er hat Falks Karte noch. Wo die K\xF6hlerei lag, sind jetzt sieben Namen eingetragen.":"Beim ersten Schnee liegt ein Paket vor Lysas T\xFCr. Acht kleine H\xE4mmer, geschmiedet aus dem Eisenring des alten Hammerbaums. Auf jedem Stiel steht der Name eines Lehrlings.",i=e.H12==="public"?"Am Tor h\xE4ngt die erste Lohnliste, die jeder lesen darf. Ilva hat den Nagel so tief gesetzt, dass auch Jost die Zahlen pr\xFCfen kann.":"Elric kommt ohne Abzeichen zum Zahltag. Er wartet, bis der Letzte sein Geld gez\xE4hlt hat. Dann tr\xE4gt er selbst die leere Truhe zur\xFCck.";return[wu(ta.H17.end,e),n.seatAtDawn?"Am Ofen dreht Ilva ihren Hocker um. Sie will endlich einmal mit dem R\xFCcken zur T\xFCr sitzen.":"Jost r\xFCckt auf der Bank zur Seite. Ilva stellt ihre nassen Stiefel neben seine.",t,i]}var ta,Mm,wm,Hl,Wv,Xv,wu,Kv,Im,qf,Zf=Vn(()=>{Sm();ta={H01:{title:"Etwas im Gitter",owner:"Lysa",xp:20,coins:0,intro:"Sieh dich an. Dein Hemd tropft noch. Hilfst du mir, den Ablauf am S\xFCdtor freizubekommen? Sonst geht mir der ganze Stoff drauf.",steps:[{at:[-1,13.8],label:"Den Ablauf am S\xFCdtor \xF6ffnen",text:"Das Gitter klappert. Ein abgerissener Deckel steckt zwischen Kiste und Pfosten. Wie l\xF6st du ihn?",choices:[{value:"crate",label:"Kiste zur Seite stemmen",text:"Das Wasser rei\xDFt den Deckel los. Etwas klopft von innen."},{value:"rope",label:"Zugseil \xFCber den Pfosten legen",text:"Das Seil strafft sich. Ein St\xFCck Holz schl\xE4gt gegen das Gitter."}]},{at:[-2,13.8],label:"Holz aus dem Gitter ziehen",text:"Aus dem Rohr kommen zwei Schl\xE4ge. An einem St\xFCck Holz h\xE4ngt eine Messingmarke mit einer Acht. Blauer Faden h\xE4lt sie fest."}],end:"Lass den Faden dran. Meine Schwester Ilva bindet so, wenn sie den Knoten im Dunkeln wiederfinden muss. Nimm die Decke, bis du etwas Trockenes hast."},H02:{title:"Ein trockener Platz",owner:"Lysa",xp:35,coins:0,intro:"Bring mir den letzten Ballen vom Wagen durch den Speicher. Nimm die Lastentreppe oder versuch es mit der Seitent\xFCr. Das gute Ende vom Stoff reicht noch f\xFCr eine Jacke.",steps:[{at:[3,13.4],label:"Stoffballen beim Wagen aufnehmen",text:"Der Ballen ist schwer. W\xE4hle einen Weg. Mit X kannst du die Last absetzen und sp\xE4ter wieder aufnehmen.",choices:[{label:"\xDCber die Lastentreppe",value:"stairs",text:"Halte dich rechts und folge den Stufen nach oben."},{label:"Mit dem Hebel durch die Seitent\xFCr",value:"door",text:"Das flache Ende passt unter die Klinke."}]},{when:n=>n.H02==="stairs",at:[5.8,7.8],label:"Den Ballen \xFCber die Treppe tragen",text:"\xDCber dir quietscht die Winde. Vom Absatz aus siehst du die D\xE4cher bis zum Turm."},{when:n=>n.H02==="door",at:[4.8,4],label:"Seitent\xFCr aufhebeln",text:"Der Splint im Holz ist gebrochen. Im Spalt stecken blasse Fasern."},{at:[6.5,2],label:"Ballen am Hakenbrett ablegen",text:"Sieben feuchte Hemden, acht Haken. Der freie Haken hat die gleiche Kerbe wie deine Marke."}],end:"Der achte Haken geh\xF6rt Ilva. Sie ist nicht zur\xFCckgekommen. Hier, gib mir die Decke. Den Riss am R\xFCcken habe ich dir mit ihrem Garn gestopft."},H03:{title:"Ein Schlag zu viel",owner:"Bram",xp:45,coins:6,intro:"Einen Probehub. Mehr h\xE4lt die Welle nicht aus. Erst den Riemen pr\xFCfen, dann die Bremse l\xF6sen. Ganz zuletzt lassen wir einen Schwall Wasser ein. Hast du das?",steps:[{at:[-3.2,-2.5],label:"Riemen am Rad pr\xFCfen",text:"Das Leder liegt an. Der Sperrkeil ist frisch gesplittert."},{at:[-3.2,0],label:"Sperre am Bremshebel pr\xFCfen",text:"Drei Handgriffe, genau in Brams Reihenfolge.",sequence:["Riemen spannen","Bremse l\xF6sen","Einlass \xF6ffnen"]},{at:[-3.5,-4.7],label:"Wasser zum Probehub einlassen",text:"Das Rad setzt sich in Bewegung. Der Hammer f\xE4llt einmal. Aus dem Berg kommt ein zweiter Schlag. Im Ablauf schwimmt blaues Garn."}],end:"Den zweiten Schlag hast du auch geh\xF6rt? Hier sind sechs Silber und der Schl\xFCssel zum Werkhof. Such das Lohnbuch. Ich will wissen, wer gestern am Rad war."},...Mu},Mm=Object.keys(ta).sort(),wm=Mm.filter(n=>n.startsWith("H")),Hl=["Nach dem Sturm","Sieben L\xF6hne","Der trockene Fall","Der Preis der Wache","Vor der Flut","Die letzte Schicht"],Wv={Bram:[-4.85,3.8],Lysa:[4.85,3.8],Elric:[-2.8,-1],Falk:[-6,-15],Mara:[5,11],Nero:[-5.1,13.8]},Xv=n=>typeof n=="string"?Wv[n]:n,wu=(n,e)=>typeof n=="function"?n(e):n;Kv=["H03","H05","H06","H08","H09","H11","H12","H15","H16"],Im=n=>1+Kv.filter(e=>n.done[e]).length,qf=n=>n?n.done.H16?10:[2,4,6,8,9,9][na(n)]:1/0});function Dm(n,e){let t=n.story;if(!t)return null;let i=[],r,s,a,o=v=>e.distance(v),l=v=>v?.pos&&!e.away()&&o(v.pos)<(typeof v.at=="string"?3.25:2.05),c=(v,m)=>wu(v,Object.fromEntries(Object.entries(t.choices).filter(([S])=>S===m||S[0]!=="N"||t.done[S])));function h(){i=Am(t),r=i[0],e.setWorkshop(Pm(t)),t.cover||(r={id:"start",pos:[0,15],q:{title:"Nach dem Sturm"},label:"Die Plane anheben"}),t.carry&&(r=i.find(v=>v.id==="H02")),a=r?.pos,e.hud(r,Hl[na(t)])}let d=()=>{if(!e.away())return l(r)&&!r.step?.kill?r:i.find(v=>v.step&&!v.step.kill&&l(v))||i.find(v=>v.state==="ready"&&l(v))},u=(v,m,S)=>v(m,()=>{e.away()||S()}),f=v=>'<div class="chapterId">'+(v.id[0]==="H"?"Hauptgeschichte":"Nebengeschichte")+"  \xB7  "+v.id+"</div>";function p(v,m){if(!l(v)||!Wf(t,v.id,v.step,m))return;t.tracked=v.id,v.id==="H06"&&m&&(n.spec=n.chosen??{club:0,bow:2,staff:4}[m],e.message("Deine Waffe ist bereit. Mit Tab ein Ziel w\xE4hlen, mit 1 angreifen.")),v.id==="H01"&&t.open.H01.step===2&&gn(n,"marke"),v.id==="H02"&&e.act(t.carry?m?"lift":"carry":"drop"),v.id==="H03"&&t.open.H03.step===3&&e.act("work"),v.step.kind==="herb"&&gn(n,"kraut"),e.complete(0,0);let S=v.step.choices?.find(E=>E.value===m)?.text;S?e.report(v.q.title,c(S,v.id)):e.message(v.label+" \u2713")}function b(v){if(!l(v)||!Rm(t,v.id))return;let m=t.choices,S=v.id,E={H01:"decke",H02:"jacke",H03:"schlussel",H05:"riemen",H09:"wams",H15:"panzer",H17:"spange",N05:"potion"}[S];if(E&&gn(n,E),S==="H02"&&gn(n,"decke",-1),S==="H05"){let A=["Bram","Falk","Mara"].indexOf(m.H05);A>=0&&(n.journal[14+A]="closed")}S==="H08"&&!n.route&&(n.route=m.H08,n.route==="guild"&&(n.coins+=35)),S==="H17"&&(gn(n,"marke",-1),t.pin=!0),S==="N01"&&gn(n,"potion"),S==="H06"&&(n.potions+=2),S==="H12"&&e.message("Deine Spezialisierung ist frei \xB7 H"),e.complete(v.q.xp||0,v.q.coins||0,Im(t)),e.report(S==="H17"?"Der Morgen danach":v.q.title,S==="H17"?Kf(t).join(`
`):c(v.q.end,S),E&&At[E].look!=null?E:null,[E&&At[E].name,(v.q.xp||0)+" EP",(v.q.coins||0)+" Silber",S==="H12"&&"Spezialisierungen \xB7 H",S==="H06"&&"2 Heiltr\xE4nke"].filter(Boolean).join("  \xB7  "))}function g(v,m,S){let E=v.step;if(m(f(v)+"<h3>"+v.label+"</h3><p>"+c(E.text,v.id)+"</p>"),E.choices)for(let A of E.choices.filter(D=>v.id!=="H06"||n.chosen==null||D.value===["club","bow","staff"][Math.floor(n.chosen/2)]))u(S,A.label,()=>p(v,A.value));else if(E.sequence){let A=document.createElement("p");A.className="storyHint",A.textContent="Finde die richtige Reihenfolge.";let D=document.getElementById("panel");D.append(A);let R=[...E.sequence];for(let O=R.length-1;O>0;O--){let H=Math.floor(Math.random()*(O+1));[R[O],R[H]]=[R[H],R[O]]}R[0]===E.sequence[0]&&R.reverse();let P=[],F=[];for(let O of R)u(S,O,()=>{if(!(!l(v)||ia(t,v.id)!==E)){if(O!==E.sequence[F.length]){A.textContent=v.id==="H03"?"Wasser zischt in der Esse. Erst den Riemen spannen.":"Das war zu fr\xFCh. Versuch es noch einmal.",F=[],P.forEach(H=>H.disabled=!1),e.miss();return}P[R.indexOf(O)].disabled=!0,F.push(O),A.textContent=F.join("  \u203A  "),F.length===R.length&&p(v)}}),P.push(D.lastElementChild)}else u(S,v.label,()=>p(v))}function x(){let v=d();return v?(v.id==="start"?(t.cover=!0,e.act("rise"),e.save(),e.message("Da klopft etwas im Rohr. Such Lysa am Speicher rechts hinter dem Tor.")):typeof v.at=="string"?e.npc(v.at):(s=v,e.panel(20)),!0):!1}function _(v,m){s&&l(s)&&s.step===ia(t,s.id)&&g(s,v,m)}function w(v){let m=i.find(S=>S.at===v);return m?m.state==="ready"?"?":m.state==="available"?"!":"\u25C6":""}function y(v,m,S){if(!v){if(m('<div class="chapterId">Die achte Marke \xB7 Kapitel '+(1+na(t))+"</div><h3>"+Hl[na(t)]+"</h3>"),t.done.H17){let A=Object.keys(t.done).filter(D=>D.startsWith("N")).length;m("<h3>Die achte Marke \xB7 Abgeschlossen</h3><p>"+Kf(t).join("</p><p>")+"</p><strong>Nebengeschichten \xB7 "+A+" von 20</strong>")}t.carry&&S("Ballen beim Wagen absetzen [X]",T)}if(v&&e.away())return;let E=v?i.filter(A=>A.at===v):i;for(let A of E){let{id:D,q:R}=A;if(v&&A.state==="active"){g(A,m,S);continue}let P=v?c(A.state==="ready"?R.end:R.intro,D):A.label;m('<section class="questCard chronicle">'+f(A)+"<strong>"+R.title+"</strong><p>"+P+"</p><small>"+(v?"":(A.state==="active"?"In Arbeit":A.state==="ready"?"Zur Abgabe":"Verf\xFCgbar")+" \xB7 "+R.owner+" \xB7 ")+R.xp+" EP \xB7 "+R.coins+" Silber</small></section>"),v?A.state==="available"?u(S,"Annehmen \xB7 "+R.title,()=>{!l(A)||!Em(t,D)||(t.cover=!0,e.complete(0,0),e.message("Angenommen \xB7 "+R.title))}):A.state==="ready"&&u(S,"Abgeben \xB7 "+R.title,()=>b(A)):(A.state==="available"||A.state==="active"||A.state==="ready")&&S(A.step?.kill==="dungeon"?"Zum Verlies [J]":A.id===r?.id?"Auf Karte zeigen":"Verfolgen und Karte \xF6ffnen",()=>{t.tracked=D,e.save(),e.panel(A.step?.kill==="dungeon"?10:4)})}if(v&&t.done.H17){let A=t.choices.H17==="flood",D={Bram:A?"Der Hammer l\xE4uft wieder. Jetzt fehlt mir blo\xDF noch Erz. Hast du am Pass schon die Wagen gesehen?":"Leg den Stahl auf den kleinen Amboss. H\xF6rst du? So klingt es, wenn die Lehrlinge den Takt angeben.",Lysa:"Meine Schwester schl\xE4ft noch. Zum ersten Mal seit dem Sturm hab ich sie schnarchen h\xF6ren.",Nero:A?"Der erste Wagen bringt Erz. Auf dem R\xFCckweg nehme ich die sieben zur K\xF6hlerei mit.":"Drei Fuhren Erz seit Sonnenaufgang. Die R\xE4der halten. F\xFCr meine Knie geb ich keine Garantie.",Falk:t.choices.H07==="bypass"?"Zwei kleine Spuren neben der gro\xDFen. Die Jungen haben den Weg \xFCber den Grat gefunden.":"Am Nordweg ist es still geworden. Morgen seh ich nach den Jungen.",Mara:"Ilva kann die Finger wieder strecken. Heute hat sie mir die Flasche selbst aus der Hand genommen.",Elric:t.choices.H12==="public"?"Die Liste h\xE4ngt am Tor. Meinen Namen findest du jetzt bei den Tr\xE4gern.":"Sieben haben mich angeh\xF6rt. Morgen h\xF6r ich ihnen zu."}[v];D&&m("<h3>Nach der letzten Schicht</h3><p>\u201E"+D+"\u201C</p>")}if(v&&!E.length){let A=i.find(D=>D.q.owner===v&&D.step);A&&m("<p>\u201E"+A.label+". Dann komm wieder zu mir.\u201C</p>")}if(!v&&Object.keys(t.done).length){m("<h3>Erinnerungen</h3>");for(let A of Object.keys(t.done).reverse()){let D=ta[A];D&&m("<details><summary>\u2713 "+D.title+"</summary><p>"+c(D.end,A)+"</p></details>")}}}function T(){Cm(t)&&(e.act("drop"),e.complete(0,0),e.message("Du hast die Last abgesetzt. Am Wagen kannst du sie wieder aufnehmen."))}return{sync:h,marker:w,action:d,panel:_,journal:y,talk:x,drop:T,get target(){return r},get point(){return a},get task(){return bo(t)},prompt(){let v=d();return v?v.id==="start"?v.label:typeof v.at=="string"?"Mit "+v.at+" sprechen":v.label:""}}}var Lm=Vn(()=>{Zf();bu()});function Nm(n){let e=new Map,t=new Map,i=n.clone();return Fm(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Fm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Fm(n.children[i],e.children[i],t)}var Um=Vn(()=>{});function Vm(){if(Tu)return Tu;let n=5,e=()=>(n=n*16807%2147483647)/2147483647;function t(o,l,c,h,d,u=0){let f=new Uint8Array(l*l*4);for(let b=0;b<l;b++)for(let g=0;g<l;g++){let x=Ms(c(g,b,e())*255,0,255),_=4*(b*l+g);f[_]=f[_+1]=f[_+2]=x,f[_+3]=255}let p=new ps(f,l,l);return p.name=o,p.wrapS=p.wrapT=Yr,p.generateMipmaps=!0,p.magFilter=Xn,p.minFilter=jr,p.needsUpdate=!0,new An({name:o,map:p,bumpMap:localStorage.quality==="Performance"?null:p,bumpScale:h,metalness:u,roughness:d,vertexColors:!0,side:sn})}let i=t("Leinen und Wolle",256,(o,l,c)=>.53+.47*c+.082*We(o*ii*.5)+.07*xe(l*ii*.5)+.045*xe(o*ii/8+xe(l*ii/16))+.05*xe(l*ii/32)*We(o*ii/16),.005,.94),r=t("Leder",256,(o,l,c)=>.64+c*.35+.08*xe(.19635*l+xe(o*.14726)*3)*We(.14726*o+xe(l*.24544)*3),.003,.64),s=t("Geschmiedet",128,(o,l,c)=>.68+.26*c+.06*We(.34361*o),.0014,.42,.58),a=t("Haut und Haar",128,(o,l,c)=>.81+.19*c,55e-5,.8);return Tu=[i,r,s,a],Tu}function Wm(n,e=1){let t=[],i=[[],[],[],[]],r=[],s=[],a=[],o=[],l=[],c=39,h=()=>(c=c*16807%2147483647)/2147483647;function d(_,w,y,T,v,m,S,E){let A=zm.get(m);if(A||zm.set(m,A=new Ye(m)),t.push(_,w,y),s.push(A.r*S,A.g*S,A.b*S),r.push(T,v),Array.isArray(E)){let[D,R,P]=E;a.push(n[D],n[R],0,0),o.push(1-P,P,0,0)}else a.push(n[E],0,0,0),o.push(1,0,0,0)}function u(_,w,y,T,v=!0){let m=t.length/3,S=i[y];for(let E=0;E<w;E++){let A=m+E*(_+1);v&&l.push(A,A+_);for(let D=0;D<=_;D++)if(T(E,D/_,D),D<_&&E<w-1){let R=A+D;S.push(R,R+1,R+_+1,R+_+1,R+1,R+_+2)}}}function f(_,w,y,T,v=20,m=null,S=0,E=Li){v=en(4,Math.round(v*e));let A=4.9,D=0;u(v,T.length,_,(R,P,F)=>{let O=Ji(S,E,P),[H,q,ee=q,L=0,B=0,Q=1]=T[R];!F&&R&&(D+=Math.hypot(H-T[R-1][0],q-T[R-1][1])*A);let le={x:B+q*xe(O),y:H,z:L+ee*We(O),light:Q,col:w};m&&m(le,O,R,P);let Pe=typeof y=="function"?y(le.y,R,P,le):y;d(le.x,le.y,le.z,P*(E-S)*T[Math.floor(T.length/2)][1]*A,D,le.col,le.light,Pe)},E-S>Li-1e-4)}function p(_,w,y,T,v,m,S,E,A,D=10,R=7,P=0){let F=[];for(let O=0;O<=R;O++){let H=O/R*ii,q=xe(H);F.push([v-We(H)*E,en(1e-4,S*q),en(1e-4,A*q),m,T,.94-.15*We(H)])}f(_,w,y,F,D,P?O=>{let H=O.x-T,q=O.y-v;O.x=T+We(P)*H-xe(P)*q,O.y=v+xe(P)*H+We(P)*q}:null)}function b(_,w,y,T,v=.004,m=6,S=0,E=1){let A=T.map(ee=>Wt(...ee)),D=T.length-1;S&&(A=new dl(A).getPoints(S));let R,P,F,O,H,q=0;u(en(3,Math.floor(m*e)),A.length,_,(ee,L,B)=>{if(!B){O=A[ee];let le=A[en(0,ee-1)];R=A[Or(ee+1,A.length-1)].clone().sub(le).normalize(),ee===0&&(P=Di(R.z)<.88?Wt(0,0,1):Wt(0,1,0)),F=R.clone().cross(P).normalize(),P=F.clone().cross(R).normalize(),q+=O.distanceTo(le);let te=ee/(A.length-1)*D,oe=Math.floor(te);H=Ji(T[oe][3]??v,T[Or(D,oe+1)][3]??v,te-oe)}let Q=O.clone().addScaledVector(P,We(L*Li)*H*E).addScaledVector(F,xe(L*Li)*H);d(Q.x,Q.y,Q.z,L*H*30,q*5,w,1,typeof y=="function"?y(Q.y,ee,L):y)})}function g(_,w,y,T,v,m,S,E,A,D=0,R=0){let P=new li(S,E,A).rotateZ(D).rotateX(R).translate(T,v,m),F=P.attributes.position,O=t.length/3;for(let H=0;H<F.count;H++)d(F.getX(H),F.getY(H),F.getZ(H),P.attributes.uv.getX(H),P.attributes.uv.getY(H),w,1,y);for(let H of P.index.array)i[_].push(H+O);P.dispose()}function x(){let _=new Ot,w=[];i.forEach((T,v)=>{T.length&&(_.addGroup(w.length,T.length,v),w=w.concat(T))}),_.setIndex(w);for(let[T,v,m]of[["position",t,3],["uv",r,2],["color",s,3],["skinWeight",o,4]])_.setAttribute(T,new at(v,m));_.setAttribute("skinIndex",new ds(a,4)),_.computeVertexNormals();let y=_.attributes.normal;for(let T=0;T<l.length;T+=2){let v=l[T],m=l[T+1],S=Wt().fromBufferAttribute(y,v).add(Wt().fromBufferAttribute(y,m)).normalize();y.setXYZ(v,S.x,S.y,S.z),y.setXYZ(m,S.x,S.y,S.z)}return _.boundingSphere=new Ai(Wt(0,.94,0),1.37),_}return{loft:f,oval:p,line:b,slab:g,rings:u,vertex:d,finish:x,rand:h}}function Jv(n,e){let{npc:t,bram:i,female:r,lysa:s,skin:a,detail:o}=e,{line:l,loft:c,oval:h,rand:d}=n,u="head",f=i||t==="elric"||t==="nero",p=f?5589058:r?8865316:t==="falk"?7688503:[4336672,9977632,1578005,13146452][e.seed%4],b=f?8549996:r?11890745:7557433,g=i?1.12:r?.93:1;c(zt,a,u,[[1.507,.026,.037,-.054,0,.61],[1.516,.044,.058,-.04,0,.76],[1.534,r?.052:.063,.073,-.024,0,.9],[1.55,.069,.083,-.016],[1.57,.076,.087,-.008],[1.584,.082,.09,-.006],[1.598,.084,.093,-.002],[1.612,.083,.09,.003],[1.624,.082,.091,.004],[1.639,.084,.1,.002],[1.658,.085,.103,.005],[1.675,.085,.102,.008],[1.695,.082,.098,.01],[1.715,.074,.088,.011],[1.731,.06,.073,.011],[1.745,.039,.045,.009],[1.75,.004,.006,.007]],30,(w,y,T)=>{if(w.x*=g,w.z<-.035){let v=Di(w.x);w.z-=.012*en(0,xe((T-2)*.24))*(v/.065)**1.5,w.z+=.009*Math.exp(-((T-7.5)**2+((v-.033)/.024)**2)),w.z-=.005*Math.exp(-((T-5.8)**2+((v-.043)/.02)**2)),(T===7||T===8)&&(w.light*=.61),T===6&&v>.032&&(w.col=f?11365713:12747880)}});let x=i?11036234:12550756;c(zt,a,u,[[1.566,.005,.01,-.096],[1.571,.012,.017,-.103],[1.579,.015,.022,-.107],[1.59,.011,.021,-.103],[1.61,.008,.016,-.097],[1.638,.012,.008,-.093],[1.646,.014,.004,-.089]],12,(w,y,T)=>{w.z*=r?.93:i?1:.965,r&&(w.x*=.8),T<3&&(w.light*=.85)});for(let w of[-1,1]){h(zt,x,u,w*.083*g,1.596,-.001,.015,.032,.021,10,7,w*-.17),h(zt,9653819,u,w*.089*g,1.598,-.016,.008,.019,.009),h(zt,x,u,w*.011,1.574,-.102,.009,.006,.011),h(zt,5515812,u,w*.01,1.571,-.116,.005,.0028,.003);let y=.033*w*g;h(zt,7686455,u,y,1.611,-.087,.021,.009,.007,12,6),h(zt,11902081,u,y,1.612,-.09,.015,.006,.0067,12,5),h(zt,3483423,u,y,1.612,-.096,.006,.006,.0025,10,5),h(zt,14143660,u,y+.002,1.614,-.098,.0013,.0013,.001,5,4),l(zt,5058595,u,[[.016*w,1.612,-.094],[y,1.617,-.097],[y*1.54,1.612,-.092]],.0018,4,5),l(zt,p,u,[[.012*w,1.627,-.099,r?.002:.004],[y,1.631,-.097,f?.007:.005],[.051*w,1.634,-.088,.004],[.065*w,1.628,-.074,.001]],.004,6,6),f&&l(zt,9854280,u,[[w*.024,1.597,-.094],[w*.049,1.595,-.089],[w*.061,1.601,-.077]],.0015,4,5)}l(zt,10049092,u,[[-.026,1.548,-.095,.0015],[-.008,1.551,-.103,.004],[0,1.55,-.103,.003],[.008,1.551,-.103,.004],[.026,1.548,-.095,.0015]],.003,6,10),l(zt,5582632,u,[[-.025,1.548,-.096],[0,1.547,-.106],[.025,1.548,-.096]],.0013,5,6),l(zt,11365464,u,[[-.02,1.546,-.097,.001],[0,1.543,-.104,.004],[.02,1.546,-.097,.001]],.002,6,6),c(zt,p,u,[[1.566,.069,.072,.036],[1.6,.083,.095,.023],[1.637,.089,.104,.013],[1.665,.092,.107,.006],[1.692,.088,.107,.006],[1.727,.076,.09,.008],[1.75,.055,.064,.005],[1.765,.005,.012,.004]],24,(w,y,T)=>{w.x*=g,T<6&&(w.y+=en(0,-We(y))**2*(1-T/6)*.076),w.z+=en(0,-We(y))*(f?.044:.029)*(1-T/6)});let _=!f&&!r;for(let w=0;w<Math.floor(43*o);w++){let y=w/(43*o)*Li,T=xe(y)*g,v=We(y),m=1.583+en(0,-v)*.095,S=1.739+d()*.028,E=f?.015:.017,A=w%6===0?b:p,D=[[T*.01,S,-.008,.012],[T*.068,1.737,v*.08+.007,E],[T*.093,1.685,v*.111+.007,E],[T*.09,1.635+en(0,-v)*.04,v*.12+.013,E*.85],[T*.088,m,v*.114+.017,.003]];if(_&&v>-.42&&(D[3]=[T*.074,1.64,.101+v*.029,.017],D[4]=[T*.023,1.603,.122,.009]),v<-.15){let R=Ms(-v*1.35,0,1);D[4][1]+=R*(.022+d()*.014),D[3][1]+=R*.029,D[4][0]-=.032*R,D[3][0]-=.018*R,f&&(D[4][1]+=.021,D[3][1]+=.019,D[2][1]+=.009)}l(zt,A,u,D,.016,5,9)}if(_){for(let w=0;w<19;w++){let y=d()-.5;l(zt,[p,p,b][w%3],u,[[y*.088,1.654,.111,.011],[y*.048,1.599,.125,.01],[y*.067,1.551,.15,.014],[.014+y*.08,1.487+d()*.056,.127+d()*.02,65e-5]],.014,5,7)}h(vt,Gn,u,0,1.595,.129,.036,.012,.025)}if(r){for(let y of[-1,1])for(let T=0;T<6;T++){let v=.065+d()*.028;l(zt,T%2?p:b,u,[[y*.027,1.711,-.08,.007],[y*v,1.68,-.076,.01],[y*(v+.009),1.641,-.069,.008],[y*v,1.614,-.048,.006],[y*v,1.558+d()*.037,-.061,.001]],.008,5,11)}let w=s?Ni:6440541;c(St,w,u,[[1.654,.11,.14,.012],[1.666,.109,.137,.02],[1.69,.106,.133,.018],[1.73,.105,.144,.04],[1.748,.101,.142,.051],[1.776,.084,.109,.053],[1.785,.073,.09,.061],[1.8,.022,.036,.065],[1.803,.001,.001,.063]],30,(y,T,v)=>{y.y+=(.022*(-We(T)-.36)+xe(T*5)*.004)*(1-v/8),y.x+=.044*v/8,y.z+=.021*We(T),y.z+=.004*We(T*8+v*.24)}),h(St,w,u,.059,1.631,.139,.076,.073,.061),l(St,w,u,[[.063,1.629,.146,.029],[.08,1.57,.142,.028],[.068,1.516,.123,.02],[.073,1.482,.143,.002]],.028,9,7)}if(f||t==="falk"||t==="elric"){let w=i?.065:f?.046:.024;for(let y=0;y<47*o;y++){let T=y/(47*o)*2-1,v=T*.08*g,m=-.109+Di(T)**3*.092,S=1.535+T*T*.065;l(zt,y%3?p:b,u,[[v,S,m,.009],[v*.97,S-.016,m-.006,.012],[v*.85,S-w*(.7+d()*.4),m+.025,.001]],.006,5)}for(let y of[-1,1])l(zt,p,u,[[0,1.566,-.106,.008],[y*.021,1.555,-.111,.012],[y*.038,1.544,-.097,.006],[y*.044,1.532,-.092,9e-4]],.008,6,6)}}function xi(n,e,t,i){if(i&&n<.926&&Math.abs(i.x)>.01){let r=(1-Hn(n,.733,.936))*Hn(Math.abs(i.x),0,.085)*.95;return["hips","thigh"+Math.sign(i.x),r]}return["hips","chest",Hn(n,.986,1.21)]}function $v(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:c,detail:h,steel:d,hunter:u,mage:f,jacket:p}=e,{line:b,loft:g,oval:x,slab:_,rand:w}=n,y=t||a>=2,T=t?{falk:5989186,nero:4739930,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Ni:a<3?Au:u?5005371:f?o===4?6895665:4086373:7945260,v="chest";g(zt,c,P=>["chest","head",Hn(P,1.471,1.58)],[[1.359,.103,.08],[1.435,.079,.08],[1.49,.059,.064],[1.567,.058,.068],[1.612,.061,.061]]);let m=i?1.12:s?.94:1,S=!t&&a===0,E=[[.788,.216,.147,.002,0,.54],[.794,.214,.145,0,0,.67],[.812,.21,.145],[.855,.204,.137],[.927,.186,.126],[.99,.163,.119],[1.015,.145,.116,0,0,.64],[1.027,.149,.115],[1.048,.18,.13],[1.062,.172,.12,0,0,.72],[1.082,.182,.128],[1.113,.173,.12],[1.166,.177,.118],[1.226,.19,.124],[1.308,.213,.137],[1.375,.224,.128],[1.413,.232,.111],[1.444,.207,.102],[1.459,.161,.093],[1.472,.121,.092],[1.476,.094,.084],[1.463,.064,.069]],A=Array.from({length:96},w);function D(P,F,O,H){let q=H?.37:1,L=(xe(F*16+.54*xe(8*F+P.y*14))*.006+xe(F*8-P.y*8)*.005)*q*(1.3-.79*Hn(P.y,1.13,1.43));H||(L*=1.24,P.light*=.89+.1*xe(F*7+P.y*7)+.09*xe(13*F+.21*xe(P.y*37))),P.x=P.x*l+xe(F)*L,P.z=P.z*m+We(F)*L,s&&P.z<0&&(P.z-=.029*Math.exp(-((P.y-1.304)**2/.007))),P.y<1.135&&(P.y+=q*.012*xe(F*7+P.y*20)+.013*xe(F*2)),P.light*=1+L*10,S&&P.y<.868&&(P.light*=.72+.54*xe(7*F+4*P.y)**2),(d||f)&&P.y<.941&&(P.x*=.8,P.z*=.81),(s||i)&&P.y<1.432&&(P.x*=.83,P.z*=.84),O<2&&!H&&(P.y+=.028*xe(F)**2+.021*(A[Math.round(F/Li*93)%93]-.5),O===0&&(P.y-=.008*A[Math.round(F/Li*93)%93]))}let R=p?E.slice(0,5).map(P=>[P[0],P[1]*.957,P[2]*.94,...P.slice(3)]):E;if(g(St,Ni,xi,R,76,(P,F,O)=>D(P,F,O,!1)),p){let O=function(B,Q,le,Pe){D(B,Q,le,!0),B.light*=.91+.094*We(Q*14+xe(B.y*8))+.09*We(Q*5)*xe(B.y*44),B.y<.85&&(B.light*=.76),B.y<.977&&!d&&!f&&(B.z*=1.061,B.x*=1.04),B.y>1.37&&Di(B.x)>.182&&(B.y-=.032*Hn(Di(B.x),.182,.25)),B.y>1.4&&a>=3&&(B.light*=.69),B.z<0&&B.y>1.3&&(B.y-=.083*en(0,-We(Q))**22*Hn(B.y,1.3,1.45))},L=function(B,Q){return[H+.095*B,q+.022*B+Q,ee+.057*B-Q*.28]},P=a>=3?.014:.006,F=[[.832,.22,.151,0,0,.78],[.84,.221,.152],[.853,.22,.15],[.917,.201,.137],[.992,.176,.129],[1.07,.17,.126],[1.098,.171,.128],[1.184,.184,.131],[1.265,.207,.144],[1.348,.225,.151],[1.403,.242,.131],[1.434,.218,.109],[1.461,.153,.1],[1.476,.087,.084],[1.46,.074,.072]];if(a>=3)for(let B=1;B<F.length;B++)F[B][1]+=P,F[B][2]+=P;g(St,T,xi,F,52,O);for(let B of[0,ii,1.07,-1.07]){let Q=F.slice(1,-1).map(([le,Pe,te],oe)=>{let be={x:xe(B)*(Pe+.002),z:We(B)*(te+.002),y:le,light:1};return O(be,B,oe+1),[be.x,be.y,be.z]});b(St,5123106,xi,Q,.0026,5)}if(a>=3)for(let B of[-1,1])for(let Q=-4;Q<=5;Q++){let le=[];for(let Pe=0;Pe<24;Pe++){let te=1.048+Pe*.015,oe=F.findIndex(Ce=>Ce[0]>=te),be=F[oe],Fe=F[oe-1],ge=(te-Fe[0])/(be[0]-Fe[0]),De=Ji(Fe[1],be[1],ge),wt=Ji(Fe[2],be[2],ge),ze=B*((te-1.226)*3.25+Q*.43);if(Di(ze)>1.21)continue;let ot={x:xe(ze)*(De+.001),y:te,z:We(ze)*(wt+.001),light:1};O(ot,ze,oe),le.push([ot.x,ot.y,ot.z])}le.length>1&&b(St,5450788,xi,le,.0017,3)}for(let B=0;B<6;B++)x(mt,Rn,xi,-.01,1.103+B*.047,-.134-B*.006-(a>=3?.015:0),.007,.007,.004,7,5);let H=-.112*l,q=1.36,ee=a>=3?.153:.142;b(St,Eu,"chest",[L(-.57,0),L(.57,0)],.0037,5);for(let B=0;B<7;B++){let Q=B/7-.428;b(St,Eu,"chest",[L(Q+.023,-.013),L(Q-.026,.013+w()*.007)],.00285,5)}if(!t&&e.insignia)for(let B of[-1,1])x(mt,Rn,"chest",H+.019,q+B*.011,ee+.018,.013,.012,.008);if(a<=2&&!t){g(St,4536113,xi,[[.848,.229,.168],[.868,.228,.168],[.923,.222,.16],[.944,.221,.158]],12,(B,Q,le)=>{B.y+=.035*Q-.018+.002*xe(Q*34),B.z+=.003*xe(Q*11)},.35,.794);for(let B=0;B<8;B++)for(let Q of[-1,1])b(St,10651491,xi,[[.078+.011*B,.893+.045*Q+.0014*B,.174-.007*B],[.078+.011*B,.899+.045*Q+.0014*B,.174-.007*B]],.0015,4)}}if(g(St,Ni,v,[[1.441,.104,.101],[1.459,.121,.1],[1.47,.112,.098],[1.484,.102,.091],[1.49,.081,.082],[1.483,.067,.067]],29,(P,F,O)=>{P.y+=xe(F*4)*.005-.054*en(0,-We(F))**13}),a>=3&&p){let P=d&&!e.enemy;g(P?mt:vt,P?$i:Gn,v,[[1.395,.243,.169],[1.41,.231,.169],[1.438,.176,.134],[1.485,.102,.104],[1.53,.1,.096],[1.536,.096,.092],[1.531,.09,.087]],36,(F,O,H)=>{F.y+=.043*Di(xe(O))*(1-H/6)-.043*en(0,-We(O))**9}),b(mt,Rn,v,Array.from({length:36},(F,O)=>{let H=Li*O/35;return[.241*xe(H),1.401+.043*Di(xe(H))-.043*en(0,-We(H))**9,.168*We(H)]}),.003,5)}if(!y&&a===0){for(let P=0;P<2;P++)b(St,[5849388,9728585][P],xi,Array.from({length:49},(F,O)=>{let H=O*Li/48;return[.174*xe(H),1.01+P*.011+xe(7*H+5)*.008+.012*xe(2*H),.135*We(H)]}),.007,7);for(let P of[-1,1])b(St,7558460,"hips",[[.035,1.02,-.134],[.021,.975,-.146],[P*.017,.912,-.16],[P*.019,.875+P*.029,-.171]],.005,6,9)}else if(y){let P=(a>=3?.195:.183)*l,F=i?.172:a>=3?.152:.143;g(vt,4928292,xi,[[.986,P,F],[.989,P+.003,F+.004],[1.047,P+.002,F+.004],[1.051,P,F]],34,(O,H)=>O.y+=.012*xe(H));for(let O of[1,-1]){let H=[[-.044,.993,O*F*1.04],[-.044,1.047,O*F*1.04],[.044,1.047,O*F*1.04],[.044,.993,O*F*1.04],[-.044,.993,O*F*1.04]];b(mt,Rn,"hips",H,.005,7),b(mt,Rn,"hips",[[0,1.02,O*F*1.06],[.048,1.02,O*F*1.06]],.004,6)}if(!d&&!r&&!i){for(let H of[1,-1]){let q=[[.164*l,1.451,H*.074],[.099*l,1.378,H*.141],[.025,1.313,H*.157],[-.068*l,1.218,H*.141],[-.151*l,1.116,H*.089],[-.182*l,1.025,H*.044]];q.forEach(ee=>ee[2]+=H*(a>=3?.016:.002)),b(vt,Gn,xi,q,.028,8,17,.245)}let O=-.21*l;for(let H of[-1,1])b(vt,Gn,"bag",[[O,1.04,H*.036],[O-.01,.932,H*.042]],.014,7);x(vt,7553834,"bag",O,.89,.036,.063,.095,.109,14),g(vt,6766890,"bag",[[.811,.036,.059,.03,O],[.834,.061,.099,.03,O],[.935,.07,.111,.03,O],[.954,.066,.094,.03,O],[.968,.039,.084,.03,O]],14),g(vt,4599329,"bag",[[.884,.067,.117,.03,O],[.952,.079,.114,.03,O],[.97,.048,.096,.03,O],[.974,.003,.011,.03,O]],18),_(vt,3284760,"bag",O-.022,.885,.117,.037,.139,.016),x(mt,Rn,"bag",O-.017,.89,.129,.012,.014,.006)}}}function jv(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:c,detail:h,steel:d,hunter:u,mage:f,jacket:p}=e,{line:b,loft:g,oval:x,slab:_,rand:w}=n;for(let y of[-1,1]){let T="thigh"+y,v="calf"+y,m="foot"+y,S="arm"+y,E="elbow"+y,A="hand"+y,D=L=>[v,T,Hn(L,.443,.565)],R=L=>L>1.396?[S,"chest",Hn(L,1.396,1.487)]:[E,S,Hn(L,1.073,1.2)],P=.096*l*y;g(St,a>2?4207919:4798767,D,[[.307,.061],[.335,.078],[.345,.081],[.366,.063],[.38,.074],[.398,.079],[.422,.066],[.475,.081],[.489,.067],[.54,.08],[.63,.092],[.745,.106],[.815,.11],[.871,.111],[.941,.108],[.971,.083],[.977,.008]],18,(L,B,Q)=>{L.z=L.z*1.14+.005*xe(4*B+L.y*6)-.012*en(0,1-Di(L.y-.487)/.09);let le=1-.33*Hn(L.y,.68,.86);L.z*=le,L.x=P+(L.x+.005*We(6*B-L.y*8))*le,(e.steel||e.mage)&&(L.x=P+(L.x-P)*.91,L.z*=.91),L.y<.35&&(L.y-=.036),L.y+=.018*We(B*2+L.y*23),[3,6,8].includes(Q)&&(L.light*=.57),L.light*=(1-.48*Hn(L.y,.647,.825))*(.91+.14*xe(6*B+L.y*4)),L.y<.38&&(L.light*=.72+.33*Hn(L.y,.304,.38)),s&&(L.x=P+(L.x-P)*.61,L.z*=.61)});for(let L=0;L<2;L++)g(vt,L?5454122:2629144,m,L?[[.023,.064,.148,-.045],[.04,.066,.148,-.045],[.069,.061,.14,-.045],[.078,.06,.114,-.033],[.094,.055,.091,-.011],[.118,.052,.061,.001],[.152,.049,.058],[.158,.032,.04]]:[[.002,.063,.149,-.046],[.012,.067,.153,-.046],[.024,.065,.151,-.047],[.028,.063,.147,-.046]],22,(le,Pe,te)=>{le.x=P+le.x*(1-.15*We(Pe)),te<2&&le.z<-.119&&(le.y+=.014*((le.z+.12)/.08)**2)});if(g(vt,Gn,v,[[.083,.054,.06],[.115,.056,.06],[.156,.057,.063],[.184,.054,.062]],15,L=>L.x+=P),a<2&&!t)for(let L=0;L<7;L++){let B=.121+L*.031,Q=.059+L*.003;g(St,L%2?10717804:12166794,v,[[B,Q,.009+Q,.003,0,.62],[B+.008,Q+.004,Q+.01],[B+.037,Q+.005,Q+.011],[B+.049,Q-.003,Q+.01]],15,(le,Pe)=>{le.x+=P,le.y+=.014*xe(Pe+L*.54)*y})}else{g(d?mt:vt,d?$i:Gn,v,[[.116,.061,.069],[.143,.055,.067],[.214,.062,.077,.003],[.32,.081,.092,.01],[.383,.086,.084,.013],[.398,.078,.084]],17,(L,B)=>{L.x+=P,L.y+=.01*We(B)});for(let L of[0,1]){let B=L?.085:.061,Q=L?.354:.146;g(vt,3679513,v,[[Q,B+.002,B+.012],[Q+.025,B+.002,B+.012]],18,le=>le.x+=P),x(mt,Rn,v,P+y*B,Q+.011,-.019,.008,.01,.011,7,5)}}P=.208*l*y;let F=i&&y===-1?Gn:t?{falk:6446656,nero:5398373,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Ni:a<3?Au:u?5005371:f?o===4?6895665:4086373:7945260,O=r||i&&y>0,H=[[.857,.042],[.89,.046],[.908,.059],[.944,.066],[.962,.059],[.985,.069],[1.046,.072],[1.074,.065],[1.095,.071],[1.13,.061],[1.17,.071],[1.192,.067],[1.221,.079],[1.286,.079],[1.362,.084],[1.412,.087],[1.448,.071],[1.464,.05],[1.477,.001]];if(O?(g(zt,c,R,[[.832,.036],[.892,.042],[1.008,.053],[1.092,.06],[1.17,.058],[1.205,.045]],15,L=>L.x+=P),g(St,Ni,R,[[1.093,.072],[1.109,.088],[1.133,.084],[1.161,.076],[1.171,.064]],18,(L,B)=>{L.x+=P,L.y+=.018*xe(B)})):g(St,Ni,E,[[.851,.039],[.855,.043],[.887,.045],[.892,.041]],16,L=>L.x+=P),g(i&&y<0?vt:St,p||i?F:Ni,R,H.slice(O?8:1),20,(L,B,Q)=>{let le=.004*We(6*B+L.y*7)+.003*We(B*13+L.y*3);L.x=P+L.x*(i?1.14:s?.94:1)+xe(B)*le,L.z=L.z*1.09+We(B)*le;let Pe=Ms((1.45-L.y)*8,0,1);L.y+=Pe*(.014*xe(2*B+L.y*21)-.017*We(B*3+4*L.y)),L.y>1.36&&(L.y-=.019*Hn(L.y,1.36,1.47),L.x-=y*.021*Hn(L.y,1.36,1.47)),L.y<1.07&&(a>=3&&!s||i&&y<0)&&(L.x=P+(L.x-P)*.74,L.z*=.72),L.light*=.97+.1*xe(L.y*86+xe(B*4))+.09*xe(B*7),L.y>1.416&&d&&(L.light*=.67),L.light*=.98+le*17}),!p&&!t&&y<0){x(zt,8868157,E,P-.018,1.117,.068,.024,.021,.009);for(let L=0;L<9;L++){let B=L*Li/9;b(St,9204827,E,[[P-.018+.026*xe(B),1.116+.021*We(B),.067],[P-.018+.022*xe(B),1.111+.019*We(B),.078]],.002,4)}}if(d||i&&y<0||a>=3&&!s){let L=d;if(L||i){x(L?mt:vt,L?$i:Gn,S,P,1.398,0,.104,.073,.106,20,10);for(let B=0;B<(i?1:3);B++){let Q=1.343-B*.055,le=.114-B*.008,Pe=(te,oe)=>{te.x=P+te.x*y,te.y+=.046*en(0,-xe(oe))+.01*xe(oe)};g(L?mt:vt,L?$i:5781029,S,[[Q,le,.119],[Q+.008,le+.002,.119],[Q+.068,le*.92,.096],[Q+.105,le*.63,.067],[Q+.124,.001,.001]],22,Pe,-.57,ii+.57),g(mt,L?11515573:Rn,S,[[Q-.002,le+.004,.12],[Q+.006,le+.004,.12]],22,Pe,-.57,ii+.57);for(let te of[-1,1])x(mt,Rn,S,P+y*.068,Q+.026,te*.097,.007,.007,.007,6,5)}}g(L?mt:vt,L?$i:Gn,E,[[.864,.052,.056],[.885,.056,.061],[1.033,.079,.084],[1.061,.079,.087],[1.073,.072,.077]],17,B=>B.x+=P);for(let B of[.893,1.028]){let Q=B<.96?.063:.082;g(vt,3679516,E,[[B,Q,Q+.005],[B+.023,Q+.001,Q+.006]],17,le=>le.x+=P),x(mt,Rn,E,P+y*Q,B+.014,-.012,.008,.008,.008,7,5)}}let q=t==="nero"||d||i&&y<0,ee=q?7227440:c;g(q?vt:zt,ee,A,[[.765,.023,.042],[.796,.027,.049],[.838,.029,.045],[.861,.035,.039],[.879,.036,.037]],13,L=>L.x+=P);for(let L=0;L<4;L++){let B=(L-1.5)*.021,Q=[.071,.079,.075,.061][L];b(q?vt:zt,ee,"finger"+y+"_"+L,[[P,.796,B,.012],[P+y*.004,.77,B,.011],[P-y*.004,.777-Q*.54,B*1.03,.01],[P-y*.015,.778-Q,B*1.11,.008],[P-y*.018,.775-Q,B*1.1,.003]],.01,6)}b(q?vt:zt,ee,"thumb"+y,[[P,.836,-.032,.018],[P-.019*y,.812,-.05,.017],[P-.029*y,.784,-.059,.013],[P-.037*y,.769,-.053,.009]],.014,7)}}function Qv(n,e){let{loft:t,line:i,slab:r,oval:s,rand:a}=n,{width:o,stage:l,bram:c,lysa:h,female:d,steel:u,npc:f,mage:p,spec:b,hunter:g}=e;if(c||d){let x=c?5519916:h?6250045:4862792;if(d){t(St,x,xi,[[.19,.33,.31,0,0,.72],[.221,.331,.312],[.574,.287,.26],[.81,.238,.208],[.974,.198,.15],[1.099,.159,.129],[1.279,.197,.183,-.011],[1.364,.216,.16,-.01],[1.382,.215,.156,-.015]],38,(w,y)=>{let T=.013*We(y*13+w.y*4)*en(.15,1-w.y);w.z+=We(y)*T,w.x+=xe(y)*T,w.y<.3&&(w.y+=.016*xe(y*8))}),t(St,h?12026418:7623283,"chest",[[1.293,.301,.175],[1.309,.309,.176],[1.336,.296,.169],[1.347,.302,.178],[1.383,.288,.169],[1.43,.273,.151],[1.471,.18,.113],[1.508,.102,.107],[1.502,.076,.078]],36,(w,y,T)=>{w.y+=.027*en(0,-We(y))**4*(1-T/9)+.011*xe(3*y)-.029*en(0,-We(y))**4,w.z*=1.12,w.x*=1.044});for(let w=0;w<4;w++)for(let y of[-1,1])i(vt,Gn,"chest",[[.029*y,1.209+w*.038,-.185-w*.003],[-.029*y,1.245+w*.038,-.188-w*.002]],.0033,5)}t(c?vt:St,c?x:Ni,xi,[[c?.51:.32,.314,.298],[.62,.29,.269],[.864,.267,.233],[.98,.232,.172],[1.02,.205,.157],[1.058,.222,.17],...c?[[1.259,.235,.185],[1.366,.247,.165],[1.382,.25,.165]]:[]],28,(_,w,y)=>{y===0&&(_.y+=a()*.026),d&&(_.z-=.032,_.x*=1.04),_.y+=.012*xe(w*7),_.z+=.008*xe(12*w),_.light*=.81+a()*.26},ii-(c?.86:.77),ii+(c?.86:.77));for(let _ of[-1,1])i(c?vt:St,c?$f:Ni,xi,[[_*.127,c?1.319:1.021,-.215],[_*.136,1.39,-.189],[_*.142,1.48,-.074],[_*.142,1.47,.085],[_*.122,1.358,.162],[_*.051,1.072,.141]],c?.029:.017,7,19,.52),s(mt,Rn,"chest",.131*_,1.37,-.187,.011,.011,.008,7,5);if(h){s(St,8729379,"elbow-1",-.216,.913,.048,.056,.044,.051);for(let _=-2;_<=2;_++){let w=-.22+_*.013;i(mt,$i,"elbow-1",[[w,.925,.072],[w,.951,.117]],.0018,4),s(mt,Rn,"elbow-1",w,.951,.117,.004,.004,.004,6,4)}}}if(u||p){let x=p?.29:.236;if(t(u?mt:St,p?b===4?6964273:4543318:5659744,xi,[[p?.213:.701,x,x*.79],[p?.245:.735,x,x*.8],[.834,.229,.163],[.992,.181,.137]],34,(_,w,y)=>{_.y+=.019*xe(2*w),_.z+=.009*We(w*11)}),u)for(let _ of[-1,1])for(let w=0;w<3;w++){let y=.891-w*.073,T=.225+.017*w,v=(m,S)=>{m.x*=_,m.y+=.018*We(S)};t(mt,$i,"hips",[[y,T,.187],[y+.081,T-.019,.174],[y+.101,T-.036,.156]],20,v,.58,2.58),t(mt,11974829,"hips",[[y,T+.001,.189],[y+.006,T+.001,.189]],20,v,.58,2.58)}}if(g||f==="nero"){let x=f==="nero";i(vt,Gn,"back",[[.064,1.02,.178,.059],[.191,1.42,.177,.068],[.219,1.521,.172,.07]],.073,16);for(let _ of[1.051,1.487])i(mt,Rn,"back",[[.064+(_-1)*.3,_,.18],[.068+(_-1)*.3,_+.017,.18]],.073,14);if(!x)for(let _=0;_<6;_++){let w=.214+xe(_)*.047,y=.17+We(_)*.045,T=1.63+a()*.127;i(vt,Gn,"back",[[w,1.45,y],[w+.07,T,y]],.0048,6),r(St,Ni,"back",w+.054,T-.04,y,.011,.082,.022,-.28)}}}function ey(n,e){let{line:t,loft:i,oval:r,slab:s}=n,a=e.width;if((e.npc==="elric"||e.npc==="wachmann"||e.npc==="gegner")&&(i(e.enemy?vt:mt,e.enemy?$f:$i,"head",[[1.618,.121,.137,.018],[1.637,.133,.155,.018],[1.656,.124,.144,.012],[1.678,.117,.136,.013],[1.732,.103,.124,.016],[1.786,.07,.092,.008],[1.807,.004,.006]],28,(o,l,c)=>o.y+=.026*-We(l)*(1-c/6)),i(mt,Rn,"head",[[1.643,.134,.156,.016],[1.649,.134,.156,.016]],28,(o,l)=>o.y-=.022*We(l)),r(mt,Rn,"chest",-.083,1.303,-.167,.037,.04,.013),t(St,3428437,"chest",[[-.145,1.464,-.064],[-.086,1.296,-.173],[.1,1.14,-.143],[.182,1.046,-.06]],.034,9,10,.4)),e.npc==="nero"){s(vt,Gn,"back",-.022,1.227,.215,.289,.302,.163,-.14),s(vt,$f,"back",-.042,1.296,.303,.306,.129,.036,-.14);for(let o of[-1,1])s(vt,9659971,"back",o*.074,1.217,.324,.028,.301,.018,-.14)}if(e.npc==="mara"||e.mage){for(let o=0;o<3;o++){let l=.076+.049*o;r(mt,[5538415,6497828,6977093][o],"belt",l,.942,-.141,.03,.041,.032),t(vt,Gn,"belt",[[l,.962,-.141],[l,.997,-.141]],.015,8)}s(vt,Gn,"belt",.13,.913,-.152,.178,.043,.082)}e.npc==="falk"&&(r(St,4539953,"chest",.193,1.381,.018,.137,.103,.172),t(St,6642495,"chest",[[.216,1.331,-.131],[.186,1.431,-.046],[.184,1.422,.129],[.078,1.319,.153]],.082,14,9))}function ty(n,e,t){let i=Wm(t),{loft:r,line:s,slab:a,oval:o}=i,l="hips";if(n==="load"){for(let c=0;c<3;c++){let f=function(p,b,g,x){r(St,g,l,[[p,.001],[p+.006,x],[b-.006,x],[b,.001]],25,(_,w,y)=>{let T=_.x;_.x=_.y,_.y=h-T,_.z+=d})},h=c===2?.07:-.053,d=c===2?0:c?-.077:.077,u=c===2?.079:.0815;f(-.238,.238,[Ni,9532501,Au][c],u);for(let p of[-1,1])f(.23*p-.012,p*.23+.011,11638899,u+.004)}for(let c of[-.125,.125])s(St,6768690,l,[[c,-.14,-.079],[c,-.14,.078],[c,-.058,.16],[c,.118,.074],[c,.149,-.039],[c,-.053,-.164],[c,-.14,-.079]],.009,7,27)}else if(n==="sample"){r(St,Au,l,[[-.273,.303,.011],[-.268,.302,.012],[-.1,.312,.008],[0,.31,.007]],31,(c,h)=>{c.z+=.017*xe(h*12)+.042*c.y,c.y-=.043*We(h)**2});for(let c=0;c<6;c++)s(St,Eu,l,[[-.247+c*.015,-.084,-.027],[-.238+c*.015,-.046,-.029]],.0033);s(St,Eu,l,[[-.262,-.065,-.028],[-.141,-.065,-.028]],.0036)}else if(n==="hammer")s(vt,Gn,l,[[0,0,.108],[0,0,-.331]],.023,9),a(mt,$i,l,0,.012,-.289,.085,.234,.088),a(mt,5656907,l,0,-.112,-.289,.091,.026,.097);else if(n==="tongs"){for(let c of[-1,1])s(mt,5327684,l,[[0,.032*c,.081],[0,0,-.19],[0,-.048*c,-.253],[0,-.016*c,-.309]],.0125,7);s(mt,Rn,l,[[-.017,0,-.189],[.018,0,-.189]],.015,9),s(mt,9324589,l,[[0,0,-.23],[0,0,-.46]],.02,6)}else if(n==="blade"){let c=.5+.065*e.rank;s(vt,Gn,l,[[0,0,.119],[0,0,-.107]],.017,9),s(mt,$i,l,[[0,0,-.104,.038],[0,0,-.16,.041],[0,0,-c,.024],[0,0,-c-.086,.001]],.025,4,0,.29),s(mt,Rn,l,[[0,.125,-.129],[0,.071,-.107],[0,-.071,-.107],[0,-.125,-.129]],.013,6),o(mt,Rn,l,0,0,.116,.032,.032,.032)}else if(n==="shield"){for(let c of[-1,1])s(mt,$i,l,[[0,0,.117],[0,0,-.104]],.015);for(let c=0;c<3;c++)o([vt,mt,mt][c],[7353895,$i,Rn][c],l,[-.078,-.061,-.128][c],.008,0,.061,[.316,.328,.085][c],[.282,.287,.085][c],18,12)}else if(n==="bow")for(let c of[-1,1])s(vt,7356710,l,[[0,0,0,.019],[0,.219*c,-.026,.018],[0,.481*c,.094,.014],[0,.634*c,.228,.007]],.014,7,12),s(St,Ni,l,[[0,.634*c,.226],[0,0,.226]],.002);else if(n==="staff"){s(vt,Gn,l,[[0,-.786,0],[0,.821,0]],.02,9);for(let c of[-1,1])s(mt,Rn,l,[[0,.693,0],[0,.845,.074*c],[0,.924,.027*c]],.014,7,11);o(mt,e.spec===5?11524532:13722937,l,0,.851,0,.058,.068,.058)}return i.finish()}function ny(n,e,t){let i=n+"#"+e.rank+"-"+e.spec,r=km.get(i);r||(r=ty(n,e,t.ids),km.set(i,r));let s=new Ht(r,Vm());return s.name=n,s.castShadow=s.receiveShadow=!0,s}function iy(n){let e=String(n.npc||"").toLowerCase(),t=n.stage??0,i=e==="bram",r=e==="lysa",s=r||e==="mara",a=n.spec||0,o=e==="gegner";return e&&(t=i||s?1:e==="nero"?2:e==="falk"?3:4),{npc:e,stage:t,spec:a,bram:i,lysa:r,female:s,enemy:o,insignia:!!n.insignia,rank:Number((n.gear||"000000")[Math.floor(a/2)])||0,armed:n.armed??(e?!i&&!s&&e!=="nero":t>=2),width:i?1.19:s?.92:1,skin:i?12090716:s?14196091:12617316,seed:Math.abs(n.seed||0),jacket:!s&&!i&&t>0,hunter:e==="falk"||a>=2&&a<4&&t>=2,mage:!s&&a>=4&&t>=3,steel:t>=4&&a<2,detail:n.detail??1}}function Om(n){let e=iy(n),t=Yv(e.width),i=[e.npc,e.stage,e.spec,e.seed%4,e.insignia,e.detail].join("/"),r=Bm.get(i);if(!r){let c=Wm(t.ids,e.detail);Jv(c,e),jv(c,e),$v(c,e),Qv(c,e),ey(c,e),r=c.finish(),r.name="Ashfall-Kleidung-"+i,Bm.set(i,r)}let s=new rl(r,Vm());s.name=e.npc||"Reisender",s.add(t.bones[0]),s.bind(new sl(t.bones)),s.receiveShadow=s.castShadow=!0;let a={};function o(c){let h=ny(c,e,t);return s.add(h),a[c]=h,h}e.lysa&&o("sample"),e.bram&&(o("hammer"),o("tongs")),e.armed&&(e.spec<2&&o("blade"),e.spec===0&&e.stage>=3&&o("shield"),(e.spec===2||e.spec===3)&&o("bow"),e.spec>=4&&o("staff")),e.npc||(o("load").visible=!1);let l={};for(let c in t.ids)l[c]=t.bones[t.ids[c]];return{mesh:s,o:e,r:t,joint:l,extra:a}}function Yf(n,e=0,t=0){return Jf().setFromEuler(new Ki(n,e,t,"YXZ"))}function Gm(n,e,t,i,r,s,a,o){let l=Wt().subVectors(r,i),c=e.position.length(),h=t.position.length(),d=Ms(l.length(),Di(c-h)+.001,c+h-1e-4);l.normalize();let u=(d*d+c*c-h*h)/(2*d),f=Math.sqrt(en(0,c*c-u*u)),p=s.addScaledVector(l,-s.dot(l)).normalize(),b=l.clone().multiplyScalar(u).addScaledVector(p,f),g=l.multiplyScalar(d).sub(b),x=Jf().setFromUnitVectors(Hm,b.normalize()),_=Jf().setFromUnitVectors(Hm,g.normalize());n.quaternion.copy(a).invert().multiply(x),e.quaternion.copy(x).invert().multiply(_),t.quaternion.copy(_).invert().multiply(o)}function ry(n,e,t,i,r,s,a){let{o,joint:l,extra:c}=n,{bram:h,lysa:d,npc:u,width:f}=o,p=a.position.x-e.x,b=a.position.z-e.z,g=Zv(p,b),x=Ms(t-e.t,0,.2),_=a.rotation.y;(!Number.isFinite(g)||g>2||!x)&&(g=0,p=b=0);let w=g/en(x,.001),y=e.yaw==null?0:Math.atan2(xe(_-e.yaw),We(_-e.yaw)),T=i&&g>1e-4?1:Or(1,Di(y)*5),v=Or(1,x*11);e.moving=Ji(e.moving,T,v),e.speed=Ji(e.speed,Or(6,w),v),g>1e-4&&(e.dirX=(p*We(_)-b*xe(_))/g,e.dirZ=(b*We(_)+p*xe(_))/g);let m=Hn(e.speed,2.4,5.5),S=.69+m*.59;e.step+=ii*(g+Di(y)*.12)/S,e.x=a.position.x,e.z=a.position.z,e.t=t,e.yaw=_;let E=e.moving,A=e.step,D=We(A)*E,R=Di(xe(A))*E,P=t-e.started,F=(Ue,gt)=>e.action===Ue&&P<gt?xe(ii*Ms(P/gt,0,1)):0,O=!!s.carry;e.action==="lift"&&P<.82&&(O=!0),e.action==="drop"&&P<.72&&(O=!1);let H=F("lift",.8),q=F("drop",.72),ee=F("dress",1.25),L=e.action==="rise"?1-Hn(P,0,1.22):0,B=s.talk||F("talk",2.8)>0,Q=en(H,q);e.carry=Ji(e.carry,O?1:0,Or(1,x*9)),e.talk=Ji(e.talk,B?1:0,Or(1,x*4)),r=en(r||0,F("strike",.47));let le=h?(t+1.23)%4.5/4.5:t%5.8/5.8,Pe=e.action==="work"?P%1.28/1.28:le,te=h?(1-e.talk)*en(0,xe(Pe*Li*2.7))**2:0,oe=d?.5-.5*We(Pe*Li):0,be=d?Ji(oe,1,e.talk):0,Fe=.003*xe(t*2.79+.1*o.seed),ge=h?.081:u?.048:.029,De=[];for(let Ue of[-1,1]){let gt=(A/Li+(Ue<0?.5:0))%1,nn=.5-.11*m,Ut=Ms((gt-nn)/(1-nn),0,1),rn=(gt<nn?1-2*gt/nn:2*Hn(Ut,0,1)-1)*E,pn=xe(ii*Ut)*E,ln=Or(1,(s.air||0)*4),W=Ue*(.096*f+ge)+rn*e.dirX*S*nn,yn=Ue*.035+rn*e.dirZ*S*nn,Pt=0;if(s.ground){let nt=a.position.x+We(_)*W+xe(_)*yn,pe=a.position.z-xe(_)*W+We(_)*yn,N=s.ground(nt,pe)-s.ground(a.position.x,a.position.z);Number.isFinite(N)&&(Pt=Ms(N,-.16,.19))}De.push(Wt(W,.078+Pt+pn*(.165+.11*m)+ln*(Ue<0?.19:.09),yn+ln*Ue*.17))}let wt=l.hips,ze=Or(De[0].y,De[1].y)-.078;wt.position.set(.011*xe(A)*E+.008*xe(t*.79),.903+Or(.025,ze)*.7+Fe-.074*E+.068*R-.229*Q-.468*L,.085*Q+.17*L),wt.rotation.set(0,.084*D,.023*D),l.chest.rotation.set(-.025-.14*m-.073*e.carry-.41*Q-.43*L-.16*r-.086*h+.005*xe(t*2.79),-.17*D-.49*r+.063*xe(t*1.12+o.seed),.023*xe(t*1.13)),l.head.rotation.set(-.012-.08*h-.165*d-.07*be+.119*e.talk+.039*xe(t*2)+.087*m,.17*xe(.8*t+.3*o.seed)+.18*D+.39*r,.038*xe(.97*t)),l.bag.rotation.set(.16*xe(A-.6)*E,.084*D,.034*xe(A*2));let ot=wt.quaternion.clone().multiply(l.chest.quaternion),Ce=l.chest.position.clone().applyQuaternion(wt.quaternion).add(wt.position),tt=1.057+Fe+.023*R-.42*Q,Tt=.984+.316*be+Fe,_t=-.322-.071*Q;for(let Ue of[-1,1]){let gt=l["thigh"+Ue],nn=l["calf"+Ue],Ut=l["foot"+Ue],rn=gt.position.clone().applyQuaternion(wt.quaternion).add(wt.position),pn=De[Ue<0?0:1];Gm(gt,nn,Ut,rn,pn,Wt(.18*Ue,0,-1),wt.quaternion,Yf(-.49*en(0,-Ue*xe(A))*E,-Ue*.088));let ln=l["arm"+Ue],W=l["elbow"+Ue],yn=l["hand"+Ue],Pt=ln.position.clone().applyQuaternion(ot).add(Ce),nt=Wt(Ue*(.273*f+.027*E),.884+.043*R+.131*m+.13*D*D,-.053+Ue*D*(.259+.094*m)-m*.16),pe=0,N=.059+.53*m-.44*Ue*D,G=Ue*.038;if(o.armed){if(nt.x+=Ue*.071,nt.y+=.077,nt.z-=.105,pe=Ue>0||o.spec===0?.94:0,N=.03,o.spec>=2&&(N=0,nt.y+=.105),r){let M=o.spec<2?Ue>0?Wt(-.11,1.24,-.56):Wt(-.35,1.22,-.28):o.spec<4?Ue>0?Wt(.11,1.43,-.535):Wt(-.26,1.48,-.1):Wt(Ue*.225,Ue>0?1.63:1.28,-.48);nt.lerp(M,r),N+=(o.spec<2?1.02:o.spec<4?.06:.38)*r}}else r&&Ue>0&&(nt.lerp(Wt(.11,1.316,-.556),r),pe=r);h&&(nt=Ue>0?Wt(.239,1.034+.31*te-.096*e.talk,-.309+.09*te):Wt(-.197,.991+.02*xe(t*4)-.067*e.talk,-.311),pe=.95,N=Ue>0?.14+te*.86-.72*e.talk:-.118-.91*e.talk),d&&(nt=Wt(Ue*.287,Tt+.019,-.336),pe=.68,N=.843,G=-Ue*.129),ee>.001&&(nt.lerp(Ue>0?Wt(-.16,1.182,-.22):Wt(-.277,1.32,-.33),ee),N=Ji(N,.85,ee)),e.carry>.001&&(nt.lerp(Wt(Ue*.253,tt-.012,_t+.031),e.carry),pe=Ji(pe,.48,e.carry),N=Ji(N,.78,e.carry)),nt.y-=L*.54;let ae=Wt(Ue*(.32+.41*e.carry),-.66,1);Gm(ln,W,yn,Pt,nt,ae,ot,Yf(N,0,G));for(let M=0;M<4;M++)l["finger"+Ue+"_"+M].rotation.z=-Ue*(.08+pe*1.21+.04*M);if(l["thumb"+Ue].rotation.y=Ue*pe*.55,!o.armed&&!h)continue;let C=c[Ue<0?h?"tongs":"shield":h?"hammer":o.spec<2?"blade":o.spec<4?"bow":"staff"];C&&(C.visible=e.carry<.15,C.position.copy(nt).add(Wt(-.006*Ue,-.068,-.012).applyQuaternion(Yf(N,0,G))),C.rotation.set(N+(o.spec<2&&!h&&Ue>0?-.64:0),-Ue*.153,0))}c.sample&&c.sample.position.set(0,Tt-.041,-.391),c.load&&(c.load.visible=e.carry>.14,c.load.position.set(0,tt,_t))}function Xm(n,e,t,i,r={},s,a){let o={cloth:e,spec:t,gear:i,...r},l=Om(o),c=new On;c.name=r.npc||"Reisender",c.add(l.mesh),n.add(c),a&&a(c,1.15);let h={t:0,x:NaN,z:NaN,action:"",started:-5,speed:0,moving:0,carry:0,talk:0,step:0,dirX:0,dirZ:-1};return c.setLook=d=>{Object.keys(d).every(u=>o[u]===d[u])||(Object.assign(o,d),c.remove(l.mesh),l.mesh.skeleton.dispose(),l=Om(o),c.add(l.mesh),c.animate(h.t,!1,0))},c.action=d=>{h.action=d,h.started=h.t},c.animate=(d,u,f=0,p={})=>ry(l,h,d,u,f,{ground:s,...p},c),c.dispose=()=>l.mesh.skeleton.dispose(),c.animate(0,!1,0),c}function qm(n){let e=Nm(n);return e.traverse(t=>{t.isSkinnedMesh&&t.skeleton.pose()}),e}var Di,xe,We,ii,en,Or,Zv,Li,Ms,Hn,Wt,Jf,Ji,Ni,Au,Gn,$f,$i,Rn,Eu,Tu,St,vt,mt,zt,Yv,zm,km,Bm,Hm,MM,Km=Vn(()=>{Ss();Um();({abs:Di,sin:xe,cos:We,PI:ii,max:en,min:Or,hypot:Zv}=Math),Li=2*ii,{clamp:Ms,smoothstep:Hn}=vr,Wt=(n=0,e=0,t=0)=>new X(n,e,t),Jf=()=>new qi,Ji=(n,e,t)=>n+(e-n)*t,Ni=13219995,Au=9325108,Gn=5781798,$f=2957853,$i=7503232,Rn=12424283,Eu=7645663;St=0,vt=1,mt=2,zt=3,Yv=n=>{let e=[],t={},i={};function r(s,a,o,l,c){let h=new ja;return h.name=s,i[s]=Wt(a,o,l),h.position.copy(i[s]),c&&(h.position.sub(i[c]),e[t[c]].add(h)),t[s]=e.length,e.push(h),h}r("hips",0,.919,0),r("chest",0,1.08,0,"hips"),r("head",0,1.525,0,"chest"),r("bag",-.203*n,1.013,.018,"hips"),r("back",0,1.38,.13,"chest"),r("belt",0,1.021,-.131,"hips");for(let s of[-1,1]){let a=.208*s*n;r("thigh"+s,.096*s*n,.916,0,"hips"),r("calf"+s,.096*s*n,.493,0,"thigh"+s),r("foot"+s,.096*s*n,.078,0,"calf"+s),r("arm"+s,a,1.433,0,"chest"),r("elbow"+s,a,1.128,0,"arm"+s),r("hand"+s,a,.862,0,"elbow"+s);for(let o=0;o<4;o++)r("finger"+s+"_"+o,a,.779,(o-1.5)*.021,"hand"+s);r("thumb"+s,a,.831,-.034,"hand"+s)}return{bones:e,ids:t,bind:i}},zm=new Map;km=new Map,Bm=new Map;Hm=Wt(0,-1,0),MM=Wt(1,1,1)});function sy(){if(window.loadStage?.("Grafik wird vorbereitet"),sessionStorage.cpu!=="1")try{return new hu({antialias:!1})}catch(n){Mo=n.message,console.warn("WebGL 2 nicht verf\xFCgbar",n)}return document.body.classList.add("cpu"),{domElement:document.createElement("canvas"),shadowMap:{},getContext:()=>null,setPixelRatio(){},setSize(n,e){this.domElement.width=n,this.domElement.height=e},render(){}}}function sa(n){let e=["Auto","Performance","Balanced","High"],t=localStorage.quality||"Auto";return n&&(t=e[(e.indexOf(t)+1)%e.length],localStorage.quality=t,Kl(),hn.shadowMap.enabled=t==="High"||t==="Auto"&&!_i,hn.shadowMap.needsUpdate=!0),t}function Zm(){Iu<=.55||(Iu=Math.max(.55,Iu-.15),hn.shadowMap.enabled=!1,Kl())}function Kl(){if(un.aspect=innerWidth/innerHeight,un.updateProjectionMatrix(),yr){let n=Math.min(1,Math.sqrt(295e3/(innerWidth*innerHeight)));es.width=Math.round(innerWidth*n),es.height=Math.round(innerHeight*n),es.style.width=innerWidth+"px",es.style.height=innerHeight+"px";return}hn.setPixelRatio({Performance:Math.min(.55,Math.sqrt(51e4/(innerWidth*innerHeight))),Balanced:.85,High:Math.min(devicePixelRatio,1.5)}[sa()]??Iu*(_i?.72:Math.min(devicePixelRatio,1,Math.sqrt(23e5/(innerWidth*innerHeight))))),hn.setSize(innerWidth,innerHeight)}function de(){return jf=jf*16807%2147483647,jf/2147483647}function er(n){return(2.6*Qe(n*.154)+1.4*Qe(n*.32))*vr.smoothstep(-1,13,-n)}function Wl(n,e){return Math.hypot((n+16)/7,(e+22)/8)}function bn(n,e,t=!1){if(!aa&&!t){let s=sm(n,e);if(s!==void 0)return s}let i=ay(n,e);if(aa||kt)return i;let r=Wl(n,e);return!t&&Math.abs(e+19)<1&&n<-8.2&&n>-13.2?.445:vr.lerp(-.98+Math.min(1,r)*.38,i,vr.smoothstep(r,.87,1.18))}function ay(n,e){if(aa)return 0;if(e>=-5.3&&e<21&&tn(n)<13)return .012*Qe(n*2+e)+.009*on(e*2.7);if(!kt){let i=vr.smoothstep(tn(n-er(e)),2,10);return .16*Qe(e*.49)+.11*Qe(e*.85+n*.59)+i*(.56*on(n*.63+e*.32)+.28*Qe(e*.87))+Gl(0,tn(n)-11)*.54+Gl(0,-e-39)*.43}n=Math.round(n),e=Math.round(e);let t=Gl(0,tn(n)-5);return Math.round((Ym(1,t/4)*(.5*Qe(e*.48+n*.25)+.43*on(n*.85))+Gl(0,tn(n)-11)*.38+Gl(0,-e-39)*.43)*3)/3}function ts(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let r=new ll(i);return r.colorSpace=Wn,r.wrapS=r.wrapT=Yr,r.repeat.set(t,t),r.anisotropy=1,r}function ji(n,e=1,t=!1){let i=n+e+t;if(Qf.has(i))return Qf.get(i);let r=oy.load(n+".webp",()=>{if(_i&&r.image.width>512){let s=document.createElement("canvas");s.width=512,s.height=Math.round(512*r.image.height/r.image.width),s.getContext("2d").drawImage(r.image,0,0,s.width,s.height),r.image=s,r.needsUpdate=!0}hn.shadowMap.needsUpdate=!0});return r.colorSpace=t?_r:Wn,r.wrapS=r.wrapT=Yr,r.repeat.set(e,e),r.anisotropy=_i?2:6,Qf.set(i,r),r}function ca(n,e,t=1,i=.045){let r=ji(n,t);return new An({map:r,color:e,bumpMap:_i?null:r,bumpScale:i,roughness:.89})}function cy(){let n=new mr(112,112,_i?144:256,_i?144:256).rotateX(-Fi/2),e=n.attributes.position,t=[];for(let x=0;x<e.count;x++){let _=e.getX(x),w=e.getZ(x),y=tn(_-er(w));e.setY(x,bn(_,w,!0));let T=vr.smoothstep(Ym(y-(w>-6?1.9:0),w<-13&&w>-32&&_<-4?tn(_+7.5+.24*Qe(w))+.84:100)+de()*.65+.22*Qe(w*1.6),1.55,3.35),v=.8+.22*de()+.17*Qe(_*.78+on(w*.8))+.09*Qe(w*1.22);for(let S of[-1,1])v*=1-.56*Math.exp(-((_-S*4.85)**2+(w-3.8)**2)*.6),v*=1-.62*Math.exp(-((_-S*9)**2+(w+10)**2)*.066);let m=(S,E,A,D,R)=>{v*=1-R*Math.exp(-((_-S)**2/A+(w-E)**2/D))};m(0,11.44,42,1.94,.76),m(-1.3,15,12,5,.45),m(-5,1.48,4.3,28,.86),m(-4.22,-1.7,1.2,5,.68),m(5.3,3.8,4,22,.86),m(5.3,8.12,3,3,.75),w>-6&&w<17&&_<-3.76&&_>-5.11&&w<4.2&&e.setY(x,-.23),t.push(T,vr.smoothstep(tn(_),10,16),v)}n.setAttribute("color",new at(t,3)),n.computeVertexNormals();let i=ji("brownmudrocks01",33),r=new An({map:i,vertexColors:!0,bumpMap:_i?null:i,bumpScale:.061});for(let x of["forestground04","mossycobblestone","rockface03"])ji(x);r.onBeforeCompile=x=>{x.vertexShader=`varying vec3 wp;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;`),x.uniforms.leaves={value:ji("forestground04")},x.uniforms.paving={value:ji("mossycobblestone")},x.uniforms.cliff={value:ji("rockface03")},x.fragmentShader=`varying vec3 wp;uniform sampler2D leaves,paving,cliff;
`+x.fragmentShader.replace("#include <color_fragment>",`
 vec3 lawn=texture2D(leaves,vMapUv*1.32).rgb*vec3(.92,1.55,.47)+vec3(.042,.063,.012);
 vec2 wrld=wp.xz;
 vec3 mud=texture2D(leaves,vMapUv*.41).rgb;
 vec3 cob=texture2D(paving,vMapUv*.82 + vec2(.003,.004)*sin(wp.xz*1.7)).rgb;
 float brightness=smoothstep(.04,.31,cob.r);
 cob*=.55+.83*brightness;
 float urban=smoothstep(-11.,-2.,wrld.y);
 vec3 path=mix(diffuseColor.rgb*1.16,cob*.97,.14+.59*urban);
 float groove=1.-smoothstep(.06,.21,abs(abs(wrld.x+.17*sin(wrld.y*.5))-1.06));
 float pool=smoothstep(.13,.21,mud.r+.08*cob.g+groove*.121);
 float wet=pool*urban*(1.-smoothstep(2.35,4.,abs(wrld.x)));
 float rim=1.-smoothstep(.01,.17,abs(abs(wrld.x+.17*sin(wrld.y*.5))-1.32));
 path=mix(path,vec3(.035,.045,.06)+vec3(.36,.44,.55)*smoothstep(.085,.29,mud.g+texture2D(paving,wp.xz*vec2(.43,3.7)).r*.24),wet*.76);
 path*=1.-.51*rim*urban;
 float border=abs(wrld.x)+sin(wrld.y*2.)*.13+mud.r*2.;
 path=mix(path,mud*vec3(.6,.64,.48),smoothstep(3.1,4.5,border)*urban*.79);
 float shade=smoothstep(.05,.4,texture2D(leaves,wp.xz*.099).g);
 lawn*=.72+.56*shade;
 path*=.78+.38*shade;
 diffuseColor.rgb=mix(mix(path,lawn,vColor.r),texture2D(cliff,vMapUv*.65).rgb*.66,vColor.g)*vColor.b;`)};let s=Yt(it,n,r,0,0,0);s.castShadow=!1;let a=new fl(1,1),o=a.attributes.position;for(let x=0;x<o.count;x++){let _=o.getX(x),w=o.getY(x),y=o.getZ(x),T=1+.14*Qe(_*11+w*32+y*13);o.setXYZ(x,_*T,w*T,y*T)}a.computeVertexNormals();for(let x=0;x<240;x++){let _=(x%2?1:-1)*(12.7+de()*12),w=de()*65-47,y=de()*3+1;Wl(_,w)<1.46||tn(_)<17||(Yt(Zt,a,Ts,_,bn(_,w)-.63,w,y,y*(.42+de()),y*.94).rotation.y=de()*6)}for(let x=0;x<670;x++){let _=de()*57-44,w=er(_)+(de()-.5)*8,y=de()**3*.17+.03;_>-6&&tn(w)<3.1||(Yt(Zt,Qm,Ts,w,bn(w,_)-.016,_,y*1.42,y*.51,y).rotation.y=de()*6)}let l=new cn({map:ji("twigdiff"),alphaMap:ji("twigalpha",1,!0),side:sn,alphaTest:.37}),c=new cn({map:ji("ferndiff"),alphaMap:ji("fernalpha",1,!0),side:sn,alphaTest:.4});function h(x,_,w){let y=new mr(1,1,1,2).translate(0,.5,0),T=y.attributes.uv;for(let E=0;E<T.count;E++)T.setXY(E,_[0]+T.getX(E)*_[2],_[1]+T.getY(E)*_[3]);let v=new eo(y,x,w),m=new Pn,S=0;return v.count=0,it.add(v),(E,A,D,R,P,F,O,H)=>{S>=w||(m.position.set(E,A,D),m.rotation.set(P,R,0,"YXZ"),m.scale.set(F,O,1),m.updateMatrix(),v.setMatrixAt(S,m.matrix),v.setColorAt(S++,new Ye().setScalar(H)),v.count=S)}}let d=h(l,[.293,.223,.348,.38],22e3);for(let x=0;x<(_i?82:205);x++){let _=(x%2?1:-1)*(10.7+de()*27),w=de()*73-55;if(Wl(_,w)<1.36||tn(_)<15||tn(w+10)<5&&tn(_)<15)continue;let y=bn(_,w)-.52,T=6+de()*10;Ke(Zt,Pu,_,y+T*.46,w,.058,T,.27,7);for(let v=0;v<(_i?35:94);v++){let m=v*2.399+x,S=de(),E=.15+.85*S,A=T*(.24-.195*S);d(_,y+T*E,w,m,1.49-E*.86+de()*.48,A*1.65,A*1.51,.11+S*.24+de()*.26)}}let u=ts(256,x=>{for(let _=0;_<130;_++){let w=de()*6.28,y=98*Math.sqrt(de()),T=128+y*on(w),v=128+y*Qe(w);for(let m=0;m<52;m++)x.fillStyle=["#24311c","#435126","#697932","#3e5223","#72833a","#566b2f"][Math.floor(de()*6)],x.beginPath(),x.ellipse(T+de()*43-22,v+de()*43-22,de()*4+2,2.4,w+de(),0,6.3),x.fill()}}),f=h(new cn({map:u,side:sn,alphaTest:.47}),[0,0,1,1],3900);for(let[x,_,w]of[[-19,-13,7],[-14,-32,7],[-15,-14,8],[-22,-29,11],[-8,-31,6],[9,-21,8],[12,-24,8],[9,-36,10],[13,3,7],[-14,3,9],[-12,21,8],[16,20,7],[13,-16,8],[-10,-5,9],[13,-4,9]]){let y=bn(x,_);Ke(Zt,Pu,x,y+w*.38,_,.17,w*.85,.48,9);for(let T=0;T<8;T++){let v=T*2.39,m=It(Zt,x,y+w*.44+de()*w*.21,_);m.rotation.y=v,Ke(m,Pu,0,1,1,.064,3,.18).rotation.x=.78;let S=x+Qe(v)*2.1,E=_+on(v)*2.1;for(let A=0;A<23;A++){let D=1.53+de()*1.83;f(S+de()*2-1,m.position.y+.1+de()*2,E+de()*2-1,de()*6.28,de()*1.5,D,D,.19+de()*.58)}}}let p=h(c,[.059,.02,.19,.945],7e3);for(let x=0;x<(_i?170:640);x++){let _=de()*57-42,w=er(_)+(x%2?1:-1)*(2.18+de()*8),y=bn(w,_);if(_>-5&&tn(w)<9.1||Wl(w,_)<1.02||tn(_+19)<1.5&&w<-8||w<-11&&tn(_+27.5)<2.1)continue;let T=.33+de()*.86;for(let v=0;v<10;v++)p(w,y-.04,_,v*2.4+x,.35+de()*.99,T*.37,T*(.48+de()*.65),.37+de()*.76)}let b=ts(128,x=>{for(let _=0;_<76;_++){let w=de()*128,y=de()*94;x.fillStyle=["#7b8231","#394d28","#a9a750","#989244"][_%4],x.beginPath(),x.moveTo(w,128),x.lineTo(w+de()*41-20,25+y),x.lineTo(w+3,128),x.fill()}}),g=h(new cn({map:b,side:sn,alphaTest:.48}),[0,0,1,1],15e3);for(let x=0;x<(_i?1900:7300);x++){let _=de()*64-44,w=er(_)+(x%2?1:-1)*(1.79+de()*10),y=bn(w,_);if(_>-6&&tn(w)<(_>10.9?3.9:8.7)||Wl(w,_)<1.02||tn(_+19)<1.5&&w<-8||w<-11&&tn(_+27.5)<2.1||_<-13&&_>-32&&tn(w+7.5+.24*Qe(_))<1.17)continue;let T=.21+.76*de()**2;for(let v=0;v<2;v++)g(w,y-.06,_,x+v*1.57,.14,T*1.4,T,.49+de()*.79)}}function It(n=it,e=0,t=0,i=0){let r=new On;return n.add(r),r.position.set(e,t,i),r}function hy(n){return n.isMaterial?n:(ep.has(n)||ep.set(n,new An({color:n,roughness:.83})),ep.get(n))}function Yt(n,e,t,i,r,s,a=1,o=1,l=1){let c=new Ht(e,hy(t));return n.add(c),c.position.set(i,r,s),c.scale.set(a,o,l),c.castShadow=c.receiveShadow=!0,c}function Oe(n,e,...t){return Yt(n,jm,e,...t)}function dt(n,e,...t){return Yt(n,Qm,e,...t)}function Ke(n,e,t,i,r,s,a,o=s,l=10){return Yt(n,new Ei(s,o,a,l),e,t,i,r)}function Xl(n,e,t,i,r){for(let s=0;s<t;s++)n.fillStyle=de()<.5?"rgba(255,235,195,"+de()*r+")":"rgba(15,9,6,"+de()*r+")",n.beginPath(),n.ellipse(de()*e,de()*e,de()*i,de()*i*.65,de(),0,7),n.fill()}function dy(n,e,t,i){t*=.48,i*=.8;let r=It(Zt,n,2,e);Ke(r,As,0,t/2,0,i,t,i*1.18,12);for(let s of[t-1,t,t*.61])Ke(r,4341309,0,s,0,i*1.19,.45,i*1.15,12);if(!kt)Yt(r,ra,ly,0,t+i*1.2,0,i*1.32,i*2.5,i*1.32);else for(let s=0;s<10;s++){let a=(10-s)*.25*i;Oe(r,s%2?2961474:3619152,0,t+(s+.5)*i*.36,0,a,i*.36,a)}Ke(r,Nu,0,t+i*2.31,0,.05,3),Oe(r,8658201,.78,t+i*2.31+.78,0,1.6,.77,.1);for(let s=0;s<12;s++){let a=It(r);a.rotation.y=s*Fi/6,Oe(a,6050640,0,t+.5,i*1.07,i*.37,1,.65);for(let o=0;o<3;o++)Oe(a,o===0&&s%3===0?oa:1381660,0,t-2.7-o*4,i*(1.02+o*.036),.38,1.62,.35)}}function fy(){let n=(e,t)=>{let i=(r,s)=>Qe(e*r+t*s);return 17+t*5+4*i(6,1.3)+2.5*i(9,.88)+1.55*i(18,1.2)+.75*i(55,.34)+.5*i(103,1.2)+3.6*(1-tn(on(e)))};for(let e=0;e<3;e++){let t=69+e*27,i=370,r=8,s=[],a=[],o=[];for(let u=0;u<=i;u++)for(let f=0;f<r;f++){let p=u/i*2*Fi,b=f/(r-1),g=t*(.83+b*.15)+de()*.83,x=b*n(p,e)+.65*de(),_=new Ye([4216929,5861502,7967141][e]);if(_.multiplyScalar((.81+de()*.27+.15*Qe(p*22+e))*b+.3),s.push(Qe(p)*g,x-1.6,on(p)*g),o.push(_.r,_.g,_.b),u&&f){let w=s.length/3-1;a.push(w,w-r,w-r-1,w,w-r-1,w-1)}}let l=new Ot;l.setAttribute("position",new at(s,3)),l.setAttribute("color",new at(o,3)),l.setIndex(a);let c=new Ht(l,new cn({side:sn,vertexColors:!0,fog:!1}));if(it.add(c),e>0)continue;let h=[];for(let u=0;u<2e3;u++){let f=u*Fi/1e3,p=60+de()*1.9,b=n(f,e)-3.4+de()*2.2,g=.36+de()*.83,x=p*Qe(f),_=p*on(f);h.push(x-g,b-5,_,x,b+g*2,_,x+g,b-5,_)}let d=new Ot;d.setAttribute("position",new at(h,3)),it.add(new Ht(d,new cn({side:sn,color:2112050})))}}function tr(n,e,t,i,r,s=16777215){let a=new Vs(new fs({map:py,blending:bl,depthWrite:!1,color:s}));return n.add(a),a.position.set(e,t,i),a.scale.setScalar(r),a}function Zl(n,e){return!aa&&rm(n,e)}function ig(n){aa||(xy(n),rp&&(rp.position.y=-.31+om())),$m.position.copy(un.position),tg.forEach((e,t)=>{let i=(n*.93+t*.618)%1;e.position.y=-.28+i*(.65+.65*Math.abs(Qe(t))),e.material.opacity=.044*(1-i)});for(let e of ip)e.uniforms.time.value=n;if(sp.position.y=Qe(n*.6)*.52,sp.position.x=Qe(n*.32)*1.6,my.forEach((e,t)=>e.intensity=16+Qe(n*9+t)*2),!aa)for(let[e,t]of gy.entries()){for(let i=0;i<t.count;i++)t.setZ(i,(1.23-t.getY(i))*.063*Qe(n*3+t.getX(i)*8+t.getY(i)+e));t.needsUpdate=!0}ng.forEach((e,t)=>{e.position.set(17*Qe(n*.09+t*.084),12+Qe(t)*1.21,-33+on(n*.09+t)*7),e.children.forEach((i,r)=>i.rotation.z=(r?1:-1)*(.18+.43*Qe(n*6+t)))}),hn.render(it,un)}function ql(n,e){let t=Yt(n,new mr(e,e),new cn({map:ts(64,i=>{let r=i.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#000c"),r.addColorStop(1,"#0000"),i.fillStyle=r,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),0,.073,0);t.rotation.x=-Fi/2,t.castShadow=!1}function ha(n=8920353,e=0,t="000000",i={}){if(!kt)return Xm(it,n,e,t,i,bn,ql);let[r,s,a,o,l,c]=Array.from(t,Number),h=[r,s,a][Math.floor(e/2)],d=[null,4421717,3435949,8402093,13981977],u=[14148589,8906655,6409215,13993215,16759630][h],f=o?d[o]:So,p=c?d[c]:ws;l&&(n=d[l]);let b=It(),g=It(b),x=[],_=[];ql(b,1.55);for(let m of[-1,1]){let S=It(g,m*.155,.92,0);x.push(S),kt?(Oe(S,Qi,0,-.23,0,.255,.5,.28),Oe(S,f,0,-.48,-.02,.261,.23,.26),Oe(S,p,0,-.69,0,.23,.37,.229)):(Ke(S,Qi,0,-.224,0,.14,.5,.114),dt(S,f,0,-.475,-.02,.135,.153,.143),Ke(S,p,0,-.69,0,.111,.42,.092)),Oe(S,p,0,-.843,-.048,.195,.16,.31);for(let E of[-.54,-.74])Ke(S,c?Dt:So,0,E,0,.118,.053);if(S=It(g,m*.38,1.51,0),_.push(S),o>=2)for(let E=0;E<o-1;E++)Ke(S,Dt,m*.09,.19,E*.088-.07,.002,.22,.043).rotation.z=-m*.42;Ke(S,ws,0,-.33,0,.11,.58,.082);for(let E=0;E<3;E++){let A=It(S,0,-.07+E*.08,0);A.rotation.z=-m*.18,kt?(Oe(A,f,0,0,0,.37-E*.037,.13,.42-E*.024),Oe(A,Dt,0,-.05,0,.381-E*.037,.025,.432-E*.024)):(Ke(A,f,0,0,0,.15-E*.027,.138,.184-E*.016),Ke(A,Dt,0,-.053,0,.188-E*.016,.021))}if(Ke(S,So,0,-.497,0,.11,.24,.08),Ke(S,Dt,0,-.394,0,.114,.032),dt(S,ws,0,-.67,0,.098,.127,.097),e===0&&m<0){let E=It(S,-.08,-.52,0);E.rotation.z=Math.PI/2,Ke(E,Dt,0,0,0,.445,.087,.445,12),Ke(E,6299683,0,.044,0,.398,.048,.398,12),dt(E,Dt,0,.08,0,.16,.09,.16);for(let A=0;A<10;A++)dt(E,Dt,.34*Qe(A*.628),.075,.34*on(A*.628),.033,.03,.033)}if(e>=4&&m>0){let E=It(S,.05,-.62,0);E.rotation.z=.14,h>1&&Yt(E,new Ri(.24,.022,6,12),Dt,0,1.61,0),h>2&&Yt(E,new Ri(.32,.021,6,8),u,0,1.61,0),Ke(E,np,0,.22,0,.037,2.26,.028);for(let A of[.13,1.18,1.33])Ke(E,Dt,0,A,0,.061,.084);for(let A of[-1,1])Ke(E,Dt,A*.095,1.48,0,.014,.45,.042).rotation.z=A*-.46;dt(E,new cn({color:h?u:e===4?16223487:16770950}),0,1.61,0,.112,.19,.112),tr(E,0,1.62,0,.88+h*.21,h?u:e===4?13387007:16766071)}else if((e===2||e===3)&&m>0){let E=It(S,0,-.64,0);E.rotation.z=.31;for(let A of[-1,1])h>1&&dt(E,u,0,A*.82,.23,.065,.09,.065),h>2&&tr(E,0,A*.84,.23,.66,u),Ke(E,ws,0,A*.28,0,.031,.6,.035),Ke(E,h?u:Dt,0,A*.69,.13,.024,.44,.032).rotation.x=.64*A;Ke(E,15658700,0,0,.266,.007,1.72)}else if(e<2&&m>0||e===1){let E=It(S,0,-.68,0);if(E.rotation.x=-.44,E.rotation.z=m*.51,Ke(E,ws,0,0,0,.028,.39),Ke(E,Dt,0,.18,0,.046,.069),Oe(E,Dt,0,-.16,0,.36,.043,.053),Ke(E,u,0,-.69,0,.066+.012*h,1.04,.008,4),h>0&&dt(E,u,0,-.16,.045,.057,.063,.029),h>1)for(let A of[-1,1])Oe(E,Dt,A*.175,-.21,0,.059,.18,.056).rotation.z=A*.43;h>2&&tr(E,0,-.27,.046,.74,u)}}kt?Oe(g,f,0,1.287,0,.607,.596,.399):Ke(g,f,0,1.287,0,.35,.61,.26).scale.z=.705,Oe(g,n,0,1.31,-.207,.24,.52,.021),Oe(g,Dt,0,1.365,-.227,.113,.113,.032).rotation.z=Fi/4,Ke(g,ws,0,.91,0,.25,.32,.37).scale.z=.76,Ke(g,Nu,0,1.04,0,.292,.142).scale.z=.79;for(let m=0;m<13;m++)dt(g,Dt,.29*on(m*.483),1.04,.226*Qe(m*.483),.022,.022,.021);if(Ke(g,n,0,1.61,0,.216,.139,.31),e>=2){let m=It(g,0,1.8,0);if(!kt)dt(m,n,0,.04,.04,.26,.31,.29),Ke(m,n,0,-.06,0,.197,.26,.284),dt(m,Qi,0,.01,-.177,.16,.195,.112),Ke(m,n,0,.19,.09,.04,.32,.231).rotation.x=.46;else{Oe(m,n,0,.05,.035,.53,.54,.51),Oe(m,Qi,0,.01,-.231,.395,.362,.041);for(let S of[-1,1])Oe(m,oa,S*.09,.03,-.258,.069,.04,.022);Oe(m,n,0,.323,.119,.342,.085,.324)}if(e>=4)Ke(g,n,0,.552,0,.26,.85,.408),Ke(g,Dt,0,.181,0,.408,.051,.411),Ke(m,Dt,0,-.176,0,.284,.026,.29);else{let S=It(g,-.215,1.33,.27);S.rotation.z=.31,Ke(S,ws,0,0,0,.121,.81,.083),Ke(S,Dt,0,.39,0,.128,.052);for(let E=0;E<5;E++){let A=It(S,E*.036-.072,.45,.04*on(E));A.rotation.z=(2-E)*.067,Ke(A,np,0,.072,0,.011,.44),Oe(A,14471350,0,.225,0,.032,.11,.015)}}}else if(kt){Oe(g,So,0,1.86,0,.502,.49,.48),Oe(g,Qi,0,1.855,-.246,.477,.094,.031),Oe(g,Dt,0,1.884,0,.054,.465,.538),Oe(g,Dt,0,1.951,0,.527,.04,.509);for(let m of[-1,1]){Oe(g,oa,m*.105,1.855,-.266,.071,.032,.02),Oe(g,f,m*.227,1.78,-.131,.093,.26,.293);for(let S=0;S<3;S++)Oe(g,Qi,m*(.07+S*.045),1.743,-.249,.021,.063,.021)}}else{Yt(g,new ro(.191,16,12),So,0,1.837,0,1,1.24,1.09),Ke(g,So,0,1.785,0,.182,.239,.21,16),Ke(g,Dt,0,1.858,0,.2,.031,.2,16),Oe(g,Qi,0,1.81,-.18,.285,.051,.041),Oe(g,Dt,0,1.9,0,.033,.23,.424);for(let m of[-1,1])for(let S=0;S<3;S++)Oe(g,Qi,m*(.05+S*.037),1.732,-.186,.016,.06,.02)}let w=It(g,0,1.57,.196),y=new mr(1,1,24,18),T=y.attributes.position;for(let m=0;m<T.count;m++){let S=T.getX(m),E=.5-T.getY(m);T.setXYZ(m,S*(.57+.27*E),-E*(1.18+(.075*de()+.04*Qe(8*S))*E**8),.085+.258*E+.047*on(S*26+E*1.6))}y.computeVertexNormals();let v=ts(256,(m,S)=>{if(m.fillStyle=new Ye(n).getStyle(),m.fillRect(0,0,S,S),Xl(m,S,18e3,1,.32),m.strokeStyle="#e2bc73",m.lineWidth=3,m.strokeRect(10,-10,236,255),l)for(let E=0;E<l;E++)m.strokeRect(21+7*E,0,214-14*E,236-5*E);m.translate(128,97);for(let E of[-1,1])m.scale(E,1),m.beginPath(),m.moveTo(0,-46),m.lineTo(31,0),m.lineTo(0,54),m.stroke(),m.beginPath(),m.moveTo(0,31),m.lineTo(0,-25),m.lineTo(13,-6),m.lineTo(54,-30),m.lineTo(30,-9),m.lineTo(44,-13),m.lineTo(0,10),m.fillStyle="#efc981",m.fill()});Yt(w,y,new An({map:v,side:sn,color:16777215}),0,0,0);for(let m of[-1,1]){let S=Oe(w,ws,.128*m,-.12,.139,.039,.398,.016);S.rotation.z=-m*.85,dt(w,Dt,m*.245,-.02,.132,.047,.047,.036)}return dt(w,Dt,0,-.23,.158,.077,.077,.023),b.animate=(m,S,E)=>{let A=S?Qe(m*11)*.65:0;x[0].rotation.x=A,x[1].rotation.x=-A,_[0].rotation.x=-A*.7,_[1].rotation.x=A*.65+E*2.7,w.rotation.x=-.06-(S?.3:.03)+Qe(m*4)*.027,g.position.y=S?tn(A)*.11:Qe(m*2)*.008,g.rotation.y=E*-.6},b}function vy(n){let e=It(),t=n?2104346:5260606,i=[];ql(e,1.9),dt(e,t,0,.69,0,.32,.38,.77),dt(e,3550762,0,.8,-.4,.385,.45,.44),dt(e,t,0,1.02,-.68,.275,.27,.325),dt(e,Qi,0,.95,-.95,.145,.114,.22);for(let r of[-1,1]){Yt(e,ra,t,r*.16,1.263,-.62,.12,.28,.112),dt(e,oa,r*.14,1.066,-.918,.037,.026,.027);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),dt(a,Qi,0,-.55,-.03,.084,.093,.122)}}return dt(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function rg(n){if(!kt)return vy(n);let e=It(),t=n?2104346:5260606,i=[];ql(e,1.9),Oe(e,t,0,.68,0,.52,.56,1.29),Oe(e,3682090,0,.84,-.38,.66,.66,.6),Oe(e,t,0,1.02,-.68,.499,.48,.51),Oe(e,10059893,0,.94,-1,.29,.17,.21),Oe(e,Qi,0,1,-1.127,.17,.086,.061);for(let r of[-1,1]){Oe(e,t,r*.17,1.32,-.63,.127,.218,.14),Oe(e,oa,r*.14,1.07,-.94,.075,.045,.02);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),dt(a,Qi,0,-.55,-.03,.084,.093,.122)}}return dt(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function sg(n){aa=n,yy.forEach(e=>e.visible=!n),n&&!Cu&&(Cu=Sy()),Cu&&(Cu.visible=n),it.background=new Ye(n?856097:16303503),it.fog=n?new Ka(1513779,.026):by,hn.shadowMap.needsUpdate=!0}function Sy(){let n=It(),e=It(n);n.add(new Ks(12177407,7824298,1.26));let t=new cn({color:7986943,fog:!1}),i=new An({color:6362932,map:uy}),r=new An({map:As.map.clone(),color:10065594});r.map.repeat.set(3,5),r.map.needsUpdate=!0,Oe(e,r,0,-.24,-18,27,.48,82),Oe(e,i,0,.01,-19,5,.02,72);for(let o of[-1,1]){Oe(e,11897435,o*2.35,.03,-19,.09,.02,72);for(let l=12;l>=-53;l-=8){Oe(e,As,12*o,6,l,1,16,8);let c=It(e,o*9,0,l);Ke(c,4605530,0,4,0,.65,8,.88);for(let h of[.4,1,6.8,7.6])Ke(c,10323040,0,h,0,1.06,.31,1.03);for(let h=0;h<8;h++){let d=h*.785;Ke(c,6313061,on(d)*.71,4,Qe(d)*.71,.105,7,.13)}for(let h=0;h<12;h++){let d=h*Fi/24;Oe(c,5327715,-o*9*(1-on(d)),7.8+7*Qe(d),0,1.38,1.46,1.36).rotation.z=o*d}if(Oe(c,3222592,-o*1.65,1,0,.66,2,.66),Ke(c,Dt,-o*1.65,2.1,0,.57,.53,.27),Yt(c,ra,oa,-o*1.65,2.74,0,.36,1.2,.36),tr(n,o*7.35,2.7,l,5.3),l%16===-12||l===4){let h=new Nr(16745016,48,13);h.position.set(6.6*o,3,l),n.add(h)}}}Oe(e,As,0,9,-52,26,20,1.1);for(let o=0;o<24;o++){let l=It(e,0,8,-51.24);l.rotation.z=o*Fi/12,Oe(l,t,0,3.55,0,.13,1.36,.1),Oe(l,Dt,0,4.36,0,1.2,.21,.21),o%2===0&&Oe(l,t,0,1.63,0,.085,2,.1)}for(let o of[.69,2.66,4.17])Yt(e,new Ri(o,.077,6,48),t,0,8,-51);for(let o of[-8,-21,-31,-41])Yt(e,new Ri(2.18,.03,5,50),Dt,0,.063,o).rotation.x=Fi/2;tr(n,0,8,-50,13,4492031);let s=new Nr(4229887,480,32);s.position.set(0,7,-46),n.add(s);for(let o=0;o<96;o++){let l=(o%2?1:-1)*(3+de()*3.5),c=8-de()*54;Ke(e,16107142,l,.16,c,.063,.33),dt(e,oa,l,.39,c,.053,.105,.053)}e.updateMatrixWorld(!0);let a=new Map;e.traverse(o=>{if(!o.isMesh)return;let l=a.get(o.material)||[];l.push((o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld)),a.set(o.material,l)});for(let[o,l]of a)Yt(n,Ul(l),o,0,0,0);return n.remove(e),n}function Yl(n,e,t){let i=It(it,n,bn(n,e),e);if(t==="herb")for(let r=0;r<7;r++){let s=It(i);s.rotation.y=r*.9,dt(s,5411425,.15,.25,0,.09,.33,.068).rotation.z=-.49,dt(s,11436781,.27,.54,0,.095,.15,.084)}else if(t==="chest"){Oe(i,np,0,.36,0,1,.65,.64);for(let r of[-1,1])Oe(i,Dt,r*.36,.36,0,.064,.692,.682);Oe(i,Dt,0,.46,.344,.14,.18,.04)}else Ke(i,As,0,.71,0,.24,1.56,.4,6),Ke(i,Dt,0,1.42,0,.39,.093,.37),Yt(i,new qs(.31),new cn({color:9562111}),0,1.93,0,1,1.54,1);return tr(i,0,t==="stone"?2:.71,0,1.91,t==="stone"?6937855:16762727),i}function ag(n,e){return It(it,n,bn(n,e),e)}function op(n,e,t){let{width:i,height:r}=e;if(yr)return hm(n,e,t);Vl||(Vl=new oi(i,r,{samples:0}),Vl.texture.colorSpace=Wn);let s=kt?n.clone():qm(n);s.visible=!0,s.position.set(0,0,0),s.rotation.y=t,Du.add(s);let a=hn.getClearAlpha();hn.setClearAlpha(0),hn.setRenderTarget(Vl),hn.render(Du,ap);let o=new Uint8Array(i*r*4);hn.readRenderTargetPixels(Vl,0,0,i,r,o),hn.setRenderTarget(null),hn.setClearAlpha(a),Du.remove(s),s.traverse(h=>{h.isSkinnedMesh&&h.skeleton.dispose()});let l=e.getContext("2d"),c=l.createImageData(i,r);for(let h=0;h<r;h++)c.data.set(o.subarray(h*i*4,(h+1)*i*4),(r-h-1)*i*4);l.putImageData(c,0,0)}function lg(){let n=It(),e=It(n,0,.91,0),t=It(e,0,.15,-.32),i=6108453,r=3159091,s=11162918,a=11831882;ql(n,1.9),dt(e,i,0,.02,0,.44,.43,.72),dt(e,s,0,.05,-.27,.33,.41,.42),dt(t,s,0,.28,-.14,.18,.46,.18).rotation.x=-.44,dt(t,r,0,.61,-.3,.235,.22,.33),Yt(t,ra,a,0,.55,-.72,.18,.5,.16).rotation.x=-1.85,Yt(t,ra,3680800,0,.45,-.91,.068,.19,.075).rotation.x=-2.64;let o=[];for(let l of[-1,1]){dt(t,16760130,.198*l,.64,-.4,.046,.048,.045),dt(t,1512207,.228*l,.64,-.416,.018,.028,.021);for(let h=0;h<5;h++)dt(e,h%2?r:4540220,l*(.36-.018*h),.12-.045*h,.12+.12*h,.12,.19,.44).rotation.x=.18,Yt(e,ra,h%2?i:r,l*(.06+h*.038),.19,.67,.085,.85,.115).rotation.x=1.28,Yt(t,ra,h%2?10959908:s,l*.04,.81-h*.019,-.34+h*.074,.05,.33,.065).rotation.x=.71;let c=It(n,l*.2,.88,0);o.push(c),dt(c,i,0,-.17,-.03,.153,.29,.18),Ke(c,a,0,-.44,.023,.064,.31,.043).rotation.x=-.61,Ke(c,8872757,0,-.697,.047,.045,.32,.034).rotation.x=.39;for(let h=-1;h<=1;h++)dt(c,a,h*.046,-.83,-.1,.034,.037,.153).rotation.y=-h*.32}return n.animate=(l,c)=>{let h=c?Math.sin(11*l):0;e.position.y=.91+.047*Math.abs(h)+.013*Math.sin(l*3),t.rotation.x=.1*Math.sin(l*4)-.19*Math.abs(h),t.rotation.y=.27*Math.sin(l*1.6),o[0].rotation.x=h*.5,o[1].rotation.x=-h*.5},n}var Mo,it,un,hn,yr,Hr,kt,tp,Ru,_i,Iu,es,Qe,on,tn,Gl,Ym,Fi,jf,aa,la,oy,Qf,Ts,ly,Jm,CM,Pu,$m,Zt,ep,jm,Qm,ra,uy,np,Nu,oa,As,py,my,gy,eg,tg,ip,rp,xy,ng,Lu,_y,sp,So,Dt,ws,Qi,yy,by,Cu,ap,Du,og,Vl,Fu=Vn(()=>{Uf();Km();gu();gu();Ss();If();Mo="",it=new Za,un=new Bn(54,1,.08,310),hn=sy();yr=!hn.isWebGLRenderer;window.loadStage?.(yr?"CPU-3D wird vorbereitet":"Rabenpass wird aufgebaut");document.body.prepend(hn.domElement);Hr=hn.domElement,kt=localStorage.landscape==="blocks",tp=hn.getContext(),Ru=tp?.getExtension("WEBGL_debug_renderer_info"),_i=yr||Ru&&/Intel.*(?:HD|UHD) Graphics (?:6|5)/i.test(tp.getParameter(Ru.UNMASKED_RENDERER_WEBGL))||localStorage.quality==="Performance"||Ru&&/swiftshader|llvmpipe/i.test(tp.getParameter(Ru.UNMASKED_RENDERER_WEBGL));Iu=1;es=Hr;Kl();window.addEventListener("resize",Kl);Hr.addEventListener("webglcontextlost",n=>{n.preventDefault(),!yr&&(yr=!0,Mo="WebGL-Verbindung verloren",sessionStorage.cpu="1",document.body.classList.add("cpu"),es=document.createElement("canvas"),es.style.pointerEvents="none",Hr.after(es),Kl(),window.dispatchEvent(new Event("cpu3d")))});({sin:Qe,cos:on,abs:tn,max:Gl,min:Ym,PI:Fi}=Math),jf=123;aa=!1;it.background=new Ye(16303503);it.fog=new Ka(kt?14726794:10663112,kt?.014:.0115);la=new oo(16773335,kt?2.7:2.94);la.position.set(-15,31,14);it.add(la,new Ks(kt?16774371:12769022,12234144,kt?1.53:2.21));hn.shadowMap.enabled=sa()==="High"||sa()==="Auto"&&!_i;hn.shadowMap.type=Ys;la.castShadow=!0;la.shadow.mapSize.set(1024,1024);Object.assign(la.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.1,far:105});la.shadow.normalBias=.035;la.shadow.bias=-3e-4;hn.shadowMap.autoUpdate=!1;hn.shadowMap.needsUpdate=!0;ru.onLoad=()=>{window.assetsReady=!0};oy=new xl,Qf=new Map;Ts=ca("rockface03",11054525,1.3),ly=ca("roofslates02",7889751,2),Jm=ca("oakwoodplanks",5520172),CM=ca("roughplaster03",15590086,2),Pu=ca("pinebark",9861476,2);$m=new Ht(new ro(235,48,32),new fi({uniforms:{skyMap:{value:ji("sky",1,!0)}},side:qn,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D skyMap;
float r(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(12.99,78.233)))*43758.54);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
void main(){
vec3 d=normalize(v);float h=max(d.y,0.);float s=distance(d,normalize(vec3(-.405,.288,-1.)));
vec2 p=d.xz/(h+.09)*2.;float a=.54,c=0.;for(int i=0;i<6;i++){c+=a*n(p);a*=.5;p=p*2.08+4.;}
vec3 col=mix(vec3(1.,.71,.46),vec3(.18,.32,.45),smoothstep(.0,.56,h));
col=mix(col,mix(vec3(1.,.8,.63),vec3(.27,.29,.37),smoothstep(.43,.85,c+h*.38)),smoothstep(.38,.62,c));
col+=vec3(1.,.68,.34)*(.108/(s+.056)+1.-smoothstep(.025,.028,s));vec2 coords=vec2(.65+atan(d.x,-d.z)/6.283,.424+asin(d.y)/3.142);
 vec3 panorama=texture2D(skyMap,coords).rgb;
 gl_FragColor=vec4(mix(mix(vec3(.79,.85,.89),vec3(.27,.53,.81),smoothstep(.0,.35,h)),vec3(.99,.97,.94),smoothstep(.46,.79,c)*.85)+.055*panorama,1.);}`}));it.add($m);Zt=new On;it.add(Zt);ep=new Map;jm=new li,Qm=new io(1),ra=new ul(1,1,8);uy=ts(512,(n,e)=>{n.fillStyle="#b8a78d",n.fillRect(0,0,e,e),Xl(n,e,800,28,.2),Xl(n,e,25e3,3,.4),Xl(n,e,6e4,1,.5)},37);if(kt){let t=function(s){let a=new eo(jm,e,s.length),o=new st;s.forEach(([l,c,h,d,u,f,p],b)=>{a.setMatrixAt(b,o.makeScale(d,u,f).setPosition(l,c,h)),a.setColorAt(b,new Ye(p))}),a.receiveShadow=!0,a.castShadow=!0,it.add(a)},n=ts(16,s=>{for(let a=0;a<16;a++)for(let o=0;o<16;o++){let l=Math.floor(190+de()*65);s.fillStyle="rgb("+l+","+l+","+l+")",s.fillRect(a,o,1,1)}});n.magFilter=Qt,n.minFilter=wl;let e=new ml({map:n}),i=[],r=[];for(let s=-32;s<=32;s++)for(let a=-60;a<=26;a++){let o=bn(s,a),l=tn(s-er(a)),c=l+de()*.83<2.55,h=(c?[12685665,11501653,12555883,13935220]:tn(s)>16?[6906713,6574916,7562837,5591876]:[7439929,7311421,8229175,9213757])[Math.floor(de()*4)];if(i.push([s,o-.6,a,1,1.2,1,h]),!c&&l<10&&de()<.44){let d=s+de()*.5,u=a+de()*.5,f=.21+de()*.37;i.push([d-.07,o+f*.42,u,.15,.076,.085,5866806],[d+.08,o+f*.56,u,.14,.08,.096,7574580]),i.push([d,o+f/2,u,.055,f,.058,5796397],[d,o+f,u,.16,.14,.16,[16757557,16772832,11962879,14174509][Math.floor(de()*4)]])}}for(let s=0;s<1800;s++){let a=s%58-42,o=er(a)+(s%3?1:-1)*(2.68+s*.382966%1*7),l=bn(o,a),c=.06+.18*(.5+.5*Qe(s*8.35));i.push([o,l+c*.5,a,.085,c,.085,s%2?10660934:7442488])}t(i);for(let s=0;s<415;s++){let a=Math.round(de()*96-48),o=Math.round(de()*90-64);if(tn(a)<(o<-35?16:12+de()*4))continue;let l=bn(a,o),c=.54+de()*.89,h=de()<.18?[9651481,13199905,14191141,16100155]:[1653038,2314307,3301444,4678446];r.push([a,l+3*c,o,c*.72,c*7,c*.72,4532771]);for(let d=0;d<7;d++){let u=[5,4,3,4,3,2,1][d]*c;r.push([a,l+(3.1+d)*c,o,u,c*1.04,u,h[Math.floor(d/2)]])}}t(r)}else cy();np=kt?3745567:Jm,Nu=3156778,oa=new cn({color:16768389}),As=kt?new An({map:ts(256,(n,e)=>{n.fillStyle="#282425",n.fillRect(0,0,e,e);for(let t=0;t<12;t++)for(let i=-1;i<6;i++){let r=55+de()*40;n.fillStyle="rgb("+r+","+r+","+(r-4)+")",n.fillRect((i+t%2*.5)*e/6,t*e/12,41,20)}Xl(n,e,9e3,3,.35)},2)}):ca("castlebrick01",10065045,2.7);for(let n of[[-9,-52,18,3],[6,-54,23,3.4],[1,-59,22,4],[12,-53,17,2.3],[-15,-54,22,2],[4,-50,13,2]])dy(...n);Oe(Zt,As,0,7,-54,28,8,6);fy();py=ts(128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffac9"),e.addColorStop(.15,"#ff9124cc"),e.addColorStop(1,"#ff450000"),n.fillStyle=e,n.fillRect(0,0,128,128)});my=[];gy=[];if(!kt){for(let n=0;n<42;n++){let e=n*Fi/21,t=60+de()*12;Yt(Zt,new io(10+de()*8,1),Ts,Qe(e)*t,1,on(e)*t,1,.37+de()*.22,1)}for(let n of[-1,1]){let e=It(Zt,n*6.28,0,-29);e.scale.y=.74,Oe(e,As,0,2.6,0,1.82,6.3,1.75);for(let t of[1,5.4,6.2])Oe(e,5260350,0,t,0,2.11,.37,2.13);for(let t=0;t<11;t++){let i=t*Fi/20;Oe(e,As,-n*6.28*(1-on(i)),6+5.25*Qe(i),0,1.38,1.42,1.65).rotation.z=n*i}}Oe(Zt,1643546,0,5,-50.85,4.1,6.2,.3);for(let n=-1.85;n<2;n+=.31)Oe(Zt,Nu,n,5,-50.6,.1,6.2,.13)}eg=ts(64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#ecffff"),e.addColorStop(1,"#eaffff00"),n.fillStyle=e,n.fillRect(0,0,64,64)}),tg=[],ip=[];if(!kt){let n=new fi({uniforms:{time:{value:0}},vertexShader:"varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform float time;
 void main(){vec2 p=world.xz;
 vec3 v=normalize(cameraPosition-world);
 vec2 a=vec2(dot(v.xz,p),dot(v.zx,p*vec2(1.,-1.)));
 float w=.24*sin(19.*a.x+cos(6.*a.y+.43*time)+time)+.15*cos(43.*a.x+1.4*sin(3.*a.y-time))+ .13*sin(96.*a.x+sin(7.*a.y+.32*time)+time);
 float edge=length((p+vec2(16.,22.))/vec2(7.,8.));
 vec3 c=mix(vec3(.095,.23,.22),vec3(.31,.4,.24),smoothstep(.65,1.,edge));
 float refl=1.-abs(normalize(cameraPosition-world).y);
 float foam=1.-smoothstep(.1,2.4,length(vec2(p.x+17.5,abs(p.y+22.)-1.6))+.45*w);
 float mirror=1.-smoothstep(.24,1.61,abs(p.y+22.+w*1.65));
 vec3 base=mix(c*vec3(.69,.85,.96),vec3(.54,.65,.73),pow(refl,4.)*(.5+w*.33));
 base+=vec3(.05,.11,.14)*w+vec3(.57)*foam+vec3(.29)*smoothstep(.36,.5,w);
 base+=vec3(.28,.29,.28)*mirror*(1.-smoothstep(-16.,-9.,p.x))*(.68+w*.56);
 gl_FragColor=vec4(base,1.);}`}),e=Yt(it,new Xs(1,80),n,-16,-.31,-22,7.6,8.7,1);rp=e,e.rotation.x=-Fi/2,e.castShadow=!1,ip.push(n);for(let t=0;t<38;t++){let i=de()*18-31,r=-24+de()*1.95;dt(Zt,Ts,r,1,i,2.65,6+de()*3,2.6).rotation.y=de()*5}for(let t of[-1,1]){let i=-21.65+t*1.22;dt(Zt,Ts,-21.45,6.44,i,2.21,.68,2.47);for(let r=0;r<20;r++){let s=r*2.39;dt(Zt,Ts,-20.4+.84*on(s),6.85+.22*Qe(r),i+Qe(s)*2.1,1.17,.54,.73),dt(Zt,4410657,-20.5+.88*on(s),7.21+.28*Qe(r),i+Qe(s)*2.1,1.15,.25,.79)}for(let r=0;r<10;r++)dt(Zt,Ts,-18.8+on(r),.25+r*.52,i+t*(1.9+on(r)*.41),1.31,.96,.78);for(let r=0;r<3;r++){let s=new fi({transparent:!0,side:sn,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;vec3 p=position;p.z+=.45*(1.-v.y)*(v.y*3.)-.54*pow(v.y,18.);p.x*=.8+pow(1.-v.y,3.)*.63+sin(v.y*19.)*.036;p.x+=.094*sin(v.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float time;void main(){float y=v.y+time*.99;float x=v.x+.012*sin(y*13.+v.x*7.)+.01*sin(y*41.+v.x*8.);float n=sin(211.*x+sin(y*14.))+sin(74.*x+sin(y*4.))+sin(32.*x+sin(y*22.))+sin(y*69.+sin(x*21.)*3.)*.62;float a=smoothstep(.0,.24,min(x,1.-x)+n*.035);gl_FragColor=vec4(.68+n*.09,.75+n*.07,.81+n*.08,a*(.35+n*.122)*smoothstep(.0,.11,1.-v.y));}"}),a=Yt(it,new mr((t>0?2.38:1.31)+r*.14,7.8,10,42),s,-18.08+r*.12,3.38,i+r*.11);a.rotation.order="YXZ",a.rotation.y=Fi/2,a.rotation.x=-.23-r*.036,a.castShadow=!1,ip.push(s)}for(let r=0;r<34;r++){let s=tr(it,-17+de()*1.7,-.2,i+de()*2.2-1.1,2.4,12641023);s.material.map=eg,s.material.opacity=.044,tg.push(s)}for(let r=0;r<20;r++)dt(Zt,12047051,-18+de()*1.4,-.23+de()*.19,i+de()*2-1,.46,.12+de()*.16,.28)}for(let t=0;t<120;t++){let i=de()*6.28,r=-16+on(i)*(7.3+de()*.5),s=-22+Qe(i)*(8.3+de()*.6);if(r<-17||bn(r,s)>.85||Math.abs(s+19)<1.5)continue;let a=.09+de()**3*.49;dt(Zt,Ts,r,bn(r,s),s,a,a*.64,a*.93)}for(let t=0;t<570;t++){let i=de()*6.28,r=.9+de()*.13,s=-16+6.9*r*on(i),a=-22+8*r*Qe(i);Qe(i*7)<-.2||(Ke(Zt,t%2?5002789:8223021,s,-.01,a,.003,.48+de()*1.3,.034,4).rotation.z=de()*.42-.21)}for(let t=0;t<14;t++)Oe(Zt,Jm,-8.4-t*.38,.42+de()*.035,-19,.357,.14,1.86).rotation.y=de()*.04;for(let t of[-9,-11,-13])for(let i of[-1,1])Ke(Zt,Pu,t,.06,-19+i*.94,.118,1.52,.146)}xy=am({scene:it,cam:un,height:bn,map:ji,smoke:eg,flare:tr,low:_i}),ng=[];for(let n=0;n<12;n++){let e=It(it);for(let t of[-1,1])Oe(e,Nu,t*.28,0,0,.65,.045,.22);ng.push(e)}Zt.updateMatrixWorld();Lu=new Map;Zt.traverse(n=>{if(n.isMesh){let e=Lu.get(n.material)||[];e.push((n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld)),Lu.set(n.material,e)}});for(let[n,e]of Lu)Yt(it,Ul(e),n,0,0,0);it.remove(Zt);Lu.clear();Zt=null;_y=new Ot().setFromPoints(Array.from({length:620},()=>new X(de()*36-18,de()*7,de()*50-40))),sp=new al(_y,new to({color:16761178,size:.016,transparent:!0,opacity:.36}));it.add(sp);So=new An({color:10067368,metalness:.4,roughness:.43}),Dt=new An({color:13736524,metalness:.45,roughness:.44}),ws=kt?3744027:ca("brownleather",13018769),Qi=2236457;yy=[...it.children],by=it.fog;ap=new Zs(-1.11,1.11,1.35,-1.35,.1,12);ap.position.set(0,1.42,5);ap.lookAt(0,1,0);Du=new Za,og=new oo(16770750,3.8);og.position.set(-2,3,4);Du.add(og,new Ks(16775935,10191762,2))});var br,cg=Vn(()=>{br=[{order:"Vorhut",name:"Eisenwache",role:"Besch\xFCtzer",icon:"ShieldBash",color:"#a32525",range:4,power:1,blurb:"Schwere Platte und Schild. Mit 3 provozieren, mit 5 blocken."},{order:"Vorhut",name:"Duellant",role:"Nahkampf",icon:"CrossedSwords",color:"#b65523",range:4,power:1.5,blurb:"Zwei Klingen, Rundumschl\xE4ge und kr\xE4ftige Hiebe."},{order:"Waldl\xE4ufer",name:"Langbogen",role:"Fernkampf",icon:"BowArrow",color:"#336544",range:27,power:1.18,blurb:"Schie\xDFe aus der zweiten Reihe. Pfeilhagel trifft mehrere Gegner."},{order:"Waldl\xE4ufer",name:"Frostj\xE4ger",role:"Fernkampf",icon:"FrozenArrow",color:"#28758a",range:22,power:1.04,blurb:"Verlangsame deine Gegner mit 3 f\xFCr sechs Sekunden."},{order:"Zirkel",name:"Feuermagier",role:"Magieschaden",icon:"Fireball",color:"#703693",range:21,power:1.35,blurb:"Feuerst\xFCrme und explosive Geschosse. Hoher Schaden auf mittlere Distanz."},{order:"Zirkel",name:"Lichtrufer",role:"Heiler",icon:"Healing",color:"#bb903a",range:22,power:.83,blurb:"Mit 2 heilst du den schwersten Verwundeten, mit 3 die Gruppe. Klicke f\xFCr gezielte Heilung auf ein Mitglied."}]});var ug,hg=Vn(()=>{ug={VisoredHelm:"M258.094 18.5c-74.34 0-138.073 62.498-156.188 148.438 52.758-7.697 102.23-22.044 153.938-45.094l4.125-1.813 3.967 2.064c49.424 25.667 97.648 41.026 150.657 46.406-17.66-86.744-81.71-150-156.5-150zm1.28 122.156c-57.41 25.148-112.883 39.993-172.53 47 6.724 32.847 6.91 65.935-.5 98.938 89.29 41.602 231.648 43.154 340.594-.125-10.762-32.516-11.727-65.66-1.188-98.408-59.03-4.235-112.628-20.06-166.375-47.406zm-13.5 33.125h18.72v127.75h-18.72V173.78zm-58.78 11.19h18.687v101.655h-18.686V184.97zm115.72 0h18.686v101.655h-18.688V184.97zm-171.72 14.905h18.687v79.28h-18.686v-79.28zm227.72 0h18.686v79.28h-18.688v-79.28zm38.748 116.75c-14.302 4.282-28.96 7.873-43.78 10.844l-19.22 64.06c26.114-17.337 48.002-43.31 63-74.905zm-277.53 2.875c13.95 28.257 33.448 51.85 56.562 68.53l-17.688-58.905c-13.397-2.61-26.387-5.826-38.875-9.625zm213.156 11.656c-51.63 8.175-104.745 8.588-153.72 1.438l20.845 69.5c18 8.52 37.49 13.187 57.78 13.187 18.588 0 36.507-3.92 53.22-11.124l21.875-73zm-195.5 47.156c-19.436 21.562-36.416 44.367-48.594 72.157 70.233-8.736 133.743 14.684 168.03 50.75 39.684-35.607 103.71-55.685 170.876-44.25-15.08-29.372-33.32-51.982-53.938-74-31.187 31.75-71.53 51-115.968 51-46.568 0-88.65-21.142-120.406-55.658z",Broadsword:"M491.844 22.533l-83.42 14.865L196.572 249.25c3.262 4.815 5.37 10.72 5.37 16.932 0 5.863-1.71 11.35-4.643 15.996-5.065-1.606-10.448-2.477-16.027-2.477-15.724 0-29.904 6.89-39.69 17.796l-9.112-9.113 17.237-17.237c-4.515-5.772-8.907-11.645-13.19-17.6l-19.443 19.44-13.215-13.215 21.828-21.827c-4.403-6.59-8.67-13.278-12.792-20.068l-40.802 40.803 58.314 58.314c-1.613 5.075-2.49 10.47-2.49 16.063 0 7.666 1.65 14.96 4.592 21.564l-72.14 72.14-14.56-14.56L21.013 437l14.558 14.56-8.607 8.608 27.246 27.246 8.606-8.61 14.56 14.56 24.798-24.8-14.557-14.556 72.158-72.16c6.586 2.922 13.858 4.562 21.498 4.562 5.593 0 10.988-.877 16.063-2.49l58.363 58.363L296.5 401.48c-6.797-4.127-13.486-8.395-20.068-12.793l-21.83 21.83L241.39 397.3l19.442-19.44c-5.962-4.29-11.835-8.683-17.603-13.194l-17.238 17.238-9.16-9.16c10.905-9.785 17.795-23.965 17.795-39.69 0-5.346-.806-10.51-2.285-15.39 4.703-3.04 10.288-4.817 16.265-4.816 6.21 0 11.776 1.77 16.52 4.955L476.98 105.95l14.864-83.417zm-66.227 53.012l13.215 13.215-191.684 191.68-13.214-13.213L425.617 75.545zM181.273 298.39c19.257 0 34.665 15.41 34.665 34.665 0 19.256-15.408 34.666-34.665 34.666-19.256 0-34.666-15.41-34.666-34.665s15.41-34.666 34.666-34.666z",SaberSlash:"M275.03 20c35.223 49.563 53.59 113.64 55.69 173.47C315.154 143 289.092 88.423 250.81 48.75c40.294 79.527 51.15 172.312 37.938 256.094-12.287-75.777-40.564-159.524-92.375-227.156 29.6 70.937 36.64 149.785 24.813 221.843-8.745-51.804-25.41-107.4-52.594-158.81 13.023 54.315 12.854 107.64 3.437 159.28l21.657 6.813 15 4.718-11.28 10.908c-10.68 10.332-19.868 21.905-27.345 34.343 93.614 35.486 232.952 64.53 298.032 41.376-41.02 56.466-210.332 13.822-309.313-18.687-1.514 3.775-2.918 7.594-4.124 11.467-3.014 9.686-5.023 19.61-6.062 29.657l176.47 66.375c98.5 31.095 150.5-24.62 158.655-81.72C505.253 254.472 485.016 105.66 426.06 20h-22.187c40.092 65.52 66.67 154.216 60.47 255.344-8.154-79.833-42.8-157.214-98.44-219.5 38.676 85.094 56.566 185.746 34.376 288.625.057-118.816-33.1-225.865-105.092-324.47H275.03zm-110.186 1.594c41.255 29.176 74.328 74.093 97.5 120.656-7.702-46.15-21.3-86.79-44-120.656h-53.5zm176.375 0c28.882 15.143 52.096 36.614 71.28 66.78-7.14-27.79-17.217-49.85-31.438-66.78H341.22zM123.686 304.406c2.528 21.65 1.07 43.31-4.062 64L18.812 336.344V366l91.938 29.094c-7.38 17.44-17.563 33.767-30.313 48.28l50.094 15.75c-3.038-24.898-1.136-49.885 6.282-73.718 7.446-23.92 20.223-46.108 37.032-65.22l-50.156-15.78z",ShieldBash:"M274.663 63.02L90.792 80.26l154.193 19.273c5.063-13.339 12.952-24.341 22.541-31.828a52.072 52.072 0 0 1 7.137-4.683zm19.832 12.803c-5.092.166-10.492 2.296-15.879 6.502-7.835 6.118-15.009 16.575-18.83 29.688-3.821 13.112-3.477 26.099-.289 35.927 3.188 9.829 8.73 16.071 15.633 18.395 6.903 2.324 14.766.596 22.601-5.522 7.835-6.117 15.01-16.574 18.83-29.687 3.822-13.113 3.48-26.1.292-35.928-3.189-9.828-8.73-16.07-15.633-18.394a19.017 19.017 0 0 0-6.725-.98zm166.85 9.485c-24.113 13.949-46.193 20.298-87.233 17.252L340.48 228.452c-.675 2.682-.318 6 1.922 10.87 2.243 4.876 6.355 10.89 11.836 17.607 9.99 12.242 24.527 27.16 39.573 44.238 14.56-5.5 28.23-12.828 38.972-20.19 11.841-8.113 20.234-16.95 21.965-19.939l42.027-118.22c-16.748-14.613-29.471-33.974-35.43-57.51zm-288.07 51.261L23.652 158.331l89.309 12.988 2.158-5.052zm286.265 2.325l16.941 6.078-39.123 109.037-37.212 19.181-8.247-15.998 30.913-15.933zm-259.842 4.394l-70.586 36.043-29.222 68.422 19.218 8.809 24.905-57.764 59.299-22.973-14.702 75.955-.963 1.477c-32.725 50.18-71.654 93.41-118.464 134.28L42.722 432.98l17.021 7.245 31.875-43.989 1.38-.906c45.476-29.872 75.93-62.333 112.255-94.492l4.533-4.012 5.426 2.686c23.365 11.571 42.934 24.117 62.107 37.705l8.924 6.324-69.006 65.643 24.649 39.794 17.67-10.308-20.078-28.477 8.224-5.004c29.884-18.186 49.986-39.43 71.938-66.039-23.653-35.6-42.006-49.433-71.592-71.267l9.908-7.227c34.703-25.312 38.132-54.476 41.61-79.449-9.203 4.441-19.498 5.772-29.473 2.414-13.488-4.54-22.924-16.472-27.465-30.473-.17-.522-.321-1.054-.479-1.584zm116.62 45.04c-1.355 7.027-3.324 14.17-6.092 21.349l14.056 9.666 5.938-22.223zm-174.243 97.476l-126.85 17.953 99.67 14.105a598.987 598.987 0 0 0 27.18-32.058zm91.781 82.73l-95.892 21.432 59.406 13.277z",Fireball:"M108.28 18.78c-1.2 6.05 1.1 13.32 9.095 19.876 15.883 13.01 36.716-3.12 27.875-19.875h-36.97zm174.564 0c13.572 15.575 25.36 48.026 21.687 77.22-3.915 31.118-22.083 59.048-73.624 67.094v.094c-1.964.284-3.904.743-5.812 1.343 4.17.89 8.657 2.86 13.344 6.22 24.482 17.577 3.918 55.804-26.125 36.47-8.196-5.266-12.213-12.31-13.032-19.19-4.615 11.776-2.376 25.68 12.47 37.126 42.122 32.48 76.872-19.863 48.844-50.437 35.076-12.994 54.042-38.53 60.594-65.97 17.85 2.145 40.616 8.678 58.156 22.22 19.867 15.337 34.025 38.73 29.844 79.25l-.032.405v.406c-.43 27.1 3.257 52.267 13.906 77.314-.175-.088-.355-.164-.53-.25 10.834 28.695-4.215 77.915-32.094 76.375-1.608-.09-3.144-.24-4.625-.47 10.87-3.895 19.736-14.11 20.187-31.47.57-21.935-30.486-31.816-48.688-21.28 1.853-10.077 5.738-19.852 11.125-27.53 2.282-2.24 4.347-4.612 6.188-7.095.204.627.43 1.27.72 1.906 9.98 22.058 34.89 7.416 25.186-11.405-4.35-8.457-11.074-10.648-16.686-9.03 3.504-11.767 3.415-24.225.406-35.72-3.952-15.098-13.013-28.82-26.625-37.03-7.976-4.812-17.48-7.51-27.844-7.44-.69.006-1.394.034-2.092.064-5.57.233-11.385 1.277-17.313 3.186-5.246.927-10.17 3.588-14.03 8.438-23.005 28.896 14.76 74.018 41.967 39.687 8.61-10.862 8.926-21.705 4.813-30.374 1.69.692 3.303 1.508 4.844 2.438 8.787 5.3 15.35 14.822 18.217 25.78 2.87 10.96 1.946 23.044-3.312 33.126-4.384 8.406-11.626 15.654-23.28 20.28-1.272.41-2.53.853-3.783 1.314 18.878 44.79-9.97 58.624-46.03 37.156-6.794 10.808-11.198 22.857-13.25 35.47 9.883-4.887 23.666-6.502 41.687-2.595 28.884 6.263 33.747 41 18.75 61.906.643-2.984 1.033-6.202 1.124-9.686.48-18.44-18.605-29.432-37-29.156-17.28.258-33.966 10.457-33.28 33.75.14 4.844 1.124 9.19 2.748 13.03-4.827-1.217-9.4-2.263-13.593-3.312-20.567-5.145-33.424-9.23-50.25-42.22-11.65-22.837-13.746-44.61-9.657-62.717.35-1.55.75-3.07 1.187-4.564.887-2.386 2.22-4.867 4.063-7.437 14.096-19.637 44.76-3.16 29.25 20.936-1.586 2.468-3.375 4.467-5.282 6.03 10.913-.16 22-6.1 29.69-20.56 13.784-25.93-8.35-51.58-31.5-51.688-1.84-.01-3.696.173-5.532.5-3.696-10.15-11.607-14.724-19.125-14.657-11.395.103-21.84 10.833-15.063 28.814 1.5 3.97 3.765 6.996 6.438 9.187-15.838 24.13-20.18 58.28-6.22 93.376-28.655 4.51-48 1-62.25-6.375-16.074-8.32-26.524-22.114-35.718-38.124-9.194-16.01-16.705-33.956-27.813-48.97-9.438-12.754-22.502-23.363-40.28-26.686v19c10.905 2.694 18.18 9.218 25.28 18.813 9.153 12.37 16.656 29.85 26.594 47.156 9.94 17.305 22.74 34.724 43.376 45.405 19.365 10.023 44.896 13.558 79.28 7.28 17.85 31.407 38.335 40.456 59 45.626 20.14 5.04 40.485 7.83 68.376 28.97 1.97 1.66 3.995 3.258 6.032 4.78.594.49 1.18.965 1.78 1.47l.095-.094c44.505 32.063 102.997 31.564 138.467-3.906 38.87-38.87 35.765-105.384-6.187-150.844-26.624-35.576-33.77-66.875-33.156-105.562h-.03c4.428-45.38-13.045-76.668-37.033-95.188-21.172-16.346-46.585-23.457-67-25.875 1.496-26.37-5.78-52.345-17.717-71.5h-23.22zM88.438 52.688c-3.178 0-6.483.374-9.907 1.188-5.71 1.356-10.715 4.073-15 7.75-.027.024-.064.038-.093.063-2.25 1.463-4.222 3.494-5.75 6.093-.033.058-.092.1-.124.157-2.415 4.2-3.617 9.88-2.907 17.063 2.628 26.407 40.834 27.546 39.313-3.875-.388-8.14-3.673-14.105-8.19-17.813 15.426 4.92 26.523 22.082 16.72 48.063-10.34 27.408-41.76 29.372-55.47 12.313 5.018 20.444 20.162 35.828 46.44 29.656 14.73-3.46 24.825-11.138 31-20.78.233 17.556-5.215 34.5-14.782 47.967-18.347 25.828-50.26 39.48-90.782 19.126v20.375c40.907 16.38 78.436 3.814 100.875-22.155 19.068 10 28.71 30.633 27.782 48.344-.462 8.83-3.42 16.56-8.75 22.25 1.273-11.394-3.145-22.947-14.906-28.064-35.92-15.636-71.766 35.453-29.125 53.906 2.805 1.213 5.5 2.042 8.095 2.563v.03c.085.01.165.024.25.033 3.398.657 6.63.743 9.625.375 14.957-.285 27.384-4.945 36.375-12.844 10.904-9.582 16.36-23.27 17.094-37.283 1.275-24.38-11.26-50.987-35.69-64.78 6.762-12.177 10.956-25.986 12.157-40.313 5.06 2.946 10.495 4.818 15.97 5.656 12.77 1.955 25.603-1.35 36.312-7.844 10.708-6.493 19.516-16.308 23.75-28.437 3.2-9.173 3.47-19.695-.032-30.064-3.167-14.78-14.114-27.622-29.438-27.625-2.21 0-4.495.248-6.875.814-30.3 7.19-32.07 68.89 1.625 70.062-7.1 3.967-15.24 5.71-22.53 4.594-7.578-1.16-14.436-4.948-20.095-13.906-2.58-13.888-8.185-27.66-17.25-40.344-7.554-12.997-20.047-22.31-35.688-22.313zm157.156 57.75c-4.71.03-9.694 2.802-13.156 9.532-9.705 18.82 15.205 33.46 25.187 11.405 5.02-11.105-3.04-20.995-12.03-20.938zm48.437 145.5c-19.927.602-18.62 25.754-.717 27.532 24.093 2.383 23.874-26.494 2.718-27.5-.686-.035-1.356-.052-2-.032z",WingedShield:"M133.813 37.28C103.96 66.698 96.25 109.353 110.28 145.47c-36.49-20.383-64.53-55.487-74.624-98.907-24.28 73.892 10.364 151.554 77.406 183.812-32.378 8.965-67.574-2.14-92.843-33.03 13.227 64.09 61.895 103.305 111.843 93.905-6.975 30.883-30.75 49.33-62.032 44.438 34.323 27.377 71.306 27 91.157 2.437 12.456 22.323 27.246 44.204 44.375 65.438l-23.125 12.062c16.96 26.955 42.62 53.035 75.907 77.125 31.79-23.093 55.416-48.452 72.437-74.28l-22.81-11.845c18.262-22.29 33.963-45.313 47.124-68.844 19.78 24.912 56.984 25.416 91.47-2.092-31.284 4.89-55.09-13.554-62.064-44.438 49.96 9.422 98.644-29.8 111.875-93.906-25.27 30.89-60.465 41.996-92.844 33.03 67.044-32.257 101.688-109.92 77.408-183.81-10.097 43.428-38.153 78.525-74.657 98.905 14.035-36.12 6.356-78.772-23.5-108.19 12.743 50.553-15.21 102.74-63.842 120.345-39.307 2.985-81.754 3.038-121.063.094-48.77-17.527-76.824-69.81-64.063-120.44zm252.156 130.595c-3.963 92.26-46.662 184.737-127.908 265.78-81.665-81.18-123.585-173.522-127.437-265.75 75.58 14.548 179.816 14.366 255.344-.03z",BootKick:"M364.2 78.46l-61.7 74.74-18.7-56.06-20.6 56.06c2.4 1.3 4.8 2.7 7.2 4-15.9 1.1-32.2 5.8-48.3 14.7 142.1 0 224.3 149.5 119.6 261.6 17.1-11.6 30.8-24.5 41.5-38.1-.1.3-.2.5-.3.8l54.2 18.6-26.2-56h67.3L424 321.4l69.1-37.4-71-18.7 67.3-74.7-89.7 18.7 46.7-93.5-91.6 56.1zM139 102.7c-1.6 0-3.4.7-6 2.2l-2 1.1h-2.3c-38.05 0-78.77 16.3-109.11 68.8-2.93 24.6 3.45 35 11.59 48.5 7.41 12.4 16.35 27.4 16.85 51.8 22.72-.4 52.37-3.6 82.27-31.7l-20.7-115 71.7 67.2c4.2-5.1 8.6-8.8 11.9-11.7 3.3-2.9 5.5-5 7-8-19.1-12.4-30-34.4-40.1-50.8-5.6-9.1-11-16.5-15.2-19.7-2.2-1.6-3.6-2.6-5.3-2.7zm-2.4 75.3l12.9 71.6-3.3 3.3C127 272.1 107 282 88.73 287.2L138 358.8l28.1 56c10.1 4.6 27.7 3.5 48.4-1.5l-3.6-35.8 33.3 26.6c59.1-21.7 126.1-65.4 123.7-101.4-24.3-51.9-86.9-103.8-139.1-51.9-14.2 16.5-22.3 34.9-30.5 67.4 1.7-32.8 1.9-51.3 12-67.9l-17-41.2c-.9 1.2-1.7 2.6-2.5 4.2l-5.3 10.6z",HealthPotion:"M192 17.65l16 34h96l16-34zm-9 53v51.95h32v22.2c-19.3-9-42.6-8.2-55-8.2-50.5 0-82.1 21.9-99.5 48-17.4 26.1-21.5 55.5-21.5 73 0 52.5 38.6 94.4 83.3 131C167 425.1 219 457.3 249.6 488l6.4 6.3 6.4-6.3c30.6-30.7 82.6-62.9 127.3-99.4 44.7-36.6 83.3-78.5 83.3-131 0-17.5-4.1-46.9-21.5-73s-49-48-99.5-48c-12.4 0-35.7-.8-55 8.2v-22.2h32V70.65zm18 18h110v15.95H201zm32 33.95h46v60.7l15.4-15.3c11.7-11.8 41.6-13.4 57.6-13.4 45.5 0 69.9 18.1 84.5 40 14.6 21.9 18.5 48.5 18.5 63 0 43.5-33.4 81.7-76.7 117-40.7 33.4-89 63.5-122.3 94.7-33.3-31.2-81.6-61.3-122.3-94.7-43.3-35.3-76.7-73.5-76.7-117 0-14.5 3.9-41.1 18.5-63s39-40 84.5-40c16 0 45.9 1.6 57.6 13.4l15.4 15.3zm-41 71c-64 0-80 48-80 80 0 64 80 96 144 144 64-48 144-80 144-144 0-32-16-80-80-80-32 0-48 0-64 48-16-48-32-48-64-48zm125.7 14.6c3.6-.1 5.9.3 5.8.6-16.5 7.3-33.9 24.4-44.6 41.7 0 0-3.2-17.7 9.9-31.9 7.4-8.1 21.1-10.3 28.9-10.4zM192 209.6c-24 21.5-41.3 58.2-47.2 90.4 0 0-19.5-23.7-7.7-53.4 9.8-24.5 50.1-36.5 54.9-37z",WolfHowl:"M255.563 22.094c-126.81 0-229.594 102.784-229.594 229.594 0 25.4 4.132 49.846 11.75 72.687 40.154-24.203 76.02-41.17 107.56-52.03-35.752 5.615-66.405 23.66-109.843 4 31.552-27.765 87.682-65.842 138.532-71.658 26.58-21.615 68.113-43.962 89.655-37.28 30.492-26.873 67.982-61.093 108.125-85.75 10.667 16.156 17.124 35.94 12.563 57.874-80.37 20.205-61.692 148.928 13.468 67.44 6.348 13.064 9.41 26.665 9.095 41.436-32.675 33.83-66.97 63.026-101.938 87.906.466 23.99-5.605 52.915-19 84.813-5.635 13.42-7.33 36.406 22.875 53.97 101.14-24.012 176.375-114.924 176.375-223.408 0-126.81-102.815-229.593-229.625-229.593zm3.312 164.375c-17.835 2.22-32.794 9.046-45.844 18.968 12.083-.036 25.612 2.882 37.5 6.156 6.208-6.698 10.236-18.52 8.345-25.125z",ShoulderBag:"M256 18.75c14.4 0 27.4 5.89 38.2 15.27 10.8 9.38 19.7 22.17 27.5 37.08C337.2 101 348 139.6 355.8 178c11.6 56.7 16.5 113 18.3 138.8H356c-1.8-25.8-6.7-80.5-17.8-135.2-7.7-37.6-18.4-75.1-32.5-102.2-7.1-13.59-15-24.55-23.3-31.79-8.4-7.25-16.8-10.86-26.4-10.86-9.6 0-18 3.61-26.4 10.86-8.3 7.24-16.2 18.2-23.3 31.79-14.1 27.1-24.8 64.6-32.5 102.2-11.1 54.7-16 109.4-17.8 135.2h-18.1c1.8-25.8 6.7-82.1 18.3-138.8 7.8-38.4 18.6-77 34.1-106.9 7.8-14.91 16.7-27.7 27.5-37.08 10.8-9.38 23.8-15.27 38.2-15.27zM374.9 334.8c0 11.3-.1 22-.3 32.1-80.2 18.9-159.1 18.1-237.2-.1-.2-10.2-.3-20.7-.3-32zm-1 50.6c-2.1 38.4-8.7 68.1-29.1 94.9v.1l-.1.1c.1-.1-2.7 2.1-7.8 4-5.2 1.8-12.4 3.5-20.8 4.8-16.8 2.6-38.5 4-60.1 4s-43.3-1.4-60.1-4c-8.4-1.3-15.6-3-20.8-4.8-5.1-1.9-7.9-4.1-7.8-4l-.1-.1v-.1c-20.4-26.8-27-56.7-29.1-94.9 77.6 17.4 156.3 18.2 235.8 0z",ScrollUnfurled:"M103.432 17.844c-1.118.005-2.234.032-3.348.08-2.547.11-5.083.334-7.604.678-20.167 2.747-39.158 13.667-52.324 33.67-24.613 37.4 2.194 98.025 56.625 98.025.536 0 1.058-.012 1.583-.022v.704h60.565c-10.758 31.994-30.298 66.596-52.448 101.43-2.162 3.4-4.254 6.878-6.29 10.406l34.878 35.733-56.263 9.423c-32.728 85.966-27.42 182.074 48.277 182.074v-.002l9.31.066c23.83-.57 46.732-4.298 61.325-12.887 4.174-2.458 7.63-5.237 10.467-8.42h-32.446c-20.33 5.95-40.8-6.94-47.396-25.922-8.956-25.77 7.52-52.36 31.867-60.452 5.803-1.93 11.723-2.834 17.565-2.834v-.406h178.33c-.57-44.403 16.35-90.125 49.184-126 23.955-26.176 42.03-60.624 51.3-94.846l-41.225-24.932 38.272-6.906-43.37-25.807h-.005l.002-.002.002.002 52.127-8.85c-5.232-39.134-28.84-68.113-77.37-68.113C341.14 32.26 222.11 35.29 149.34 28.496c-14.888-6.763-30.547-10.723-45.908-10.652zm.464 18.703c13.137.043 27.407 3.804 41.247 10.63l.033-.07c4.667 4.735 8.542 9.737 11.68 14.985H82.92l10.574 14.78c10.608 14.83 19.803 31.99 21.09 42.024.643 5.017-.11 7.167-1.814 8.836-1.705 1.67-6.228 3.875-15.99 3.875-40.587 0-56.878-44.952-41.012-69.06C66.238 46.64 79.582 39.22 95.002 37.12c2.89-.395 5.863-.583 8.894-.573zM118.5 80.78h46.28c4.275 15.734 3.656 33.07-.544 51.51H131.52c1.9-5.027 2.268-10.574 1.6-15.77-1.527-11.913-7.405-24.065-14.62-35.74zm101.553 317.095c6.44 6.84 11.192 15.31 13.37 24.914 3.797 16.736 3.092 31.208-1.767 43.204-4.526 11.175-12.576 19.79-22.29 26h237.19c14.448 0 24.887-5.678 32.2-14.318 7.312-8.64 11.2-20.514 10.705-32.352-.186-4.473-.978-8.913-2.407-13.18l-69.91-8.205 42.017-20.528c-8.32-3.442-18.64-5.537-31.375-5.537H220.053zm-42.668.506c-1.152-.003-2.306.048-3.457.153-2.633.242-5.256.775-7.824 1.63-15.11 5.02-25.338 21.54-20.11 36.583 3.673 10.57 15.347 17.71 25.654 13.938l1.555-.57h43.354c.946-6.36.754-13.882-1.358-23.192-3.71-16.358-20.543-28.483-37.815-28.54z",SpellBook:"M319.61 20.654c13.145 33.114 13.144 33.115-5.46 63.5 33.114-13.145 33.116-13.146 63.5 5.457-13.145-33.114-13.146-33.113 5.457-63.498-33.114 13.146-33.113 13.145-63.498-5.459zM113.024 38.021c-11.808 21.04-11.808 21.04-35.724 24.217 21.04 11.809 21.04 11.808 24.217 35.725 11.808-21.04 11.808-21.04 35.724-24.217-21.04-11.808-21.04-11.808-24.217-35.725zm76.55 56.184c-.952 50.588-.95 50.588-41.991 80.18 50.587.95 50.588.95 80.18 41.99.95-50.588.95-50.588 41.99-80.18-50.588-.95-50.588-.95-80.18-41.99zm191.177 55.885c-.046 24.127-.048 24.125-19.377 38.564 24.127.047 24.127.046 38.566 19.375.047-24.126.046-24.125 19.375-38.564-24.126-.047-24.125-.046-38.564-19.375zm-184.086 83.88c-1.191.024-2.36.07-3.492.134-18.591 1.064-41.868 8.416-77.445 22.556L76.012 433.582c78.487-20.734 132.97-21.909 170.99-4.615V247.71c-18.076-8.813-31.79-13.399-46.707-13.737a91.166 91.166 0 0 0-3.629-.002zm122.686 11.42c-2.916-.026-5.81.011-8.514.098-12.81.417-27.638 2.215-45.84 4.522V427.145c43.565-7.825 106.85-4.2 171.244 7.566l-39.78-177.197c-35.904-8.37-56.589-11.91-77.11-12.123zm2.289 16.95c18.889.204 36.852 2.768 53.707 5.02l4.437 16.523c-23.78-3.75-65.966-4.906-92.467-.98l-.636-17.805c11.959-2.154 23.625-2.88 34.959-2.758zm-250.483 4.658l-10.617 46.004h24.094l10.326-46.004H71.158zm345.881 0l39.742 177.031 2.239 9.973 22.591-.152-40.855-186.852h-23.717zm-78.857 57.82c16.993.026 33.67.791 49.146 2.223l3.524 17.174c-32.645-3.08-72.58-2.889-102.995 0l-.709-17.174c16.733-1.533 34.04-2.248 51.034-2.223zm-281.793 6.18l-6.924 30.004h24.394l6.735-30.004H56.389zm274.418 27.244c4.656.021 9.487.085 14.716.203l2.555 17.498c-19.97-.471-47.115.56-59.728 1.05l-.7-17.985c16.803-.493 29.189-.828 43.157-.766zm41.476.447c8.268.042 16.697.334 24.121.069l2.58 17.74c-8.653-.312-24.87-.83-32.064-.502l-2.807-17.234a257.25 257.25 0 0 1 8.17-.073zm-326.97 20.309l-17.985 77.928 25.035-.17 17.455-77.758H45.313zm303.164 11.848c19.608-.01 38.66.774 56.449 2.572l2.996 20.787c-34.305-4.244-85.755-7.697-119.1-3.244l-.14-17.922c20.02-1.379 40.186-2.183 59.795-2.193zm-166.606 44.05c-30.112.09-67.916 6.25-115.408 19.76l-7.22 2.053 187.759-1.27v-6.347c-16.236-9.206-37.42-14.278-65.13-14.196zm134.41 6.174c-19.63.067-37.112 1.439-51.283 4.182v10.064l177.594-1.203c-44.322-8.634-89.137-13.17-126.31-13.043zM26 475v18h460v-18H26z",TreasureMap:"M227.4 34.7c-10.1 0-20.2.2-30.2.5l6.1 65.6-61.1-62.5c-31.3 2.5-62.5 6.6-93.8 12.5l34.2 28.4-48-.6c35.1 100.2 6.9 182.6-.3 292.1L130 476.5c10-1.3 19.9-2.4 29.6-3.3l21.5-42.2 18.6 28.8 41.5-33.5.8 43c82.9-.2 157.7 9.1 235.7 7.9-28.2-73-31.2-143.6-31.9-209.2l-33.3-19.1 32.7-33.9c-.4-21.3-1.3-42-3.6-61.9l-57.4.7 50.2-41.7c-3.8-15.5-9-30.4-16.1-44.7l-29.5-23.9C335 38 281.2 34.6 227.4 34.7zm58.7 37c10.6 24.75 21.1 49.5 31.7 74.3 7.5-10.5 14.9-21 22.4-31.5 16 27.2 32 54.3 48 81.5l-16.2 9.5-33.3-56.7-42.5 59.4-15.2-10.9 24-33.5-21.9-51.5-24.6 40.1 12 22.6-16.5 8.8-18.3-34.5-24.8 58.2-17.2-7.4 32.5-76.2 7.7-18c4.8 9.2 9.6 18.3 14.5 27.4 12.5-20.6 25.1-41.11 37.7-61.6zM91.2 128c6.72 1.6 13.4 3.4 19.2 5.3-2.1 5.9-4.1 11.8-6.2 17.6-5.79-1.6-11.72-3.4-16.9-4.7 1.39-6 2.62-12.1 3.9-18.2zm37.9 13.4c6.3 3.8 12 7.2 17 12.8L132.6 167c-4-3.7-8.6-7-12.8-9.4zm28.7 32.3c2.1 7.4 2.1 15.7 1.6 22.5l-18.5-2.4c.1-5.1.3-10-1-14.5zm-21.2 35.7l17.2 7.1c-3.3 6.6-5.1 12.7-8.6 17.8l-16.3-9c2.6-5.4 5.6-10.8 7.7-15.9zm-16.5 34.1l17.7 6.1c-1.5 5.4-3 11.2-3.6 16.2l-18.6-2c1.3-7.5 2.1-14 4.5-20.3zm207.8 17.4c8.5 1 14.6 3 21.7 7.1l-9.8 16c-4.1-2.8-9.4-3.8-13.5-4.5zm-21.2 1.5c1.1 6.1 2.5 12.2 3.9 18.3-5.9 1.3-11.7 3.3-16.5 5.1l-6.8-17.4c6.7-2.4 13.5-4.7 19.4-6zm-37.9 15.9l11 15.1c-5.6 4-11.8 7.8-16.8 10.6l-8.9-16.4c5.1-2.9 10.6-6.3 14.7-9.3zM135.3 281c1.5 4.7 4.2 9.2 6.9 12.1l-13.8 12.6c-5.5-5.7-9.5-13.5-11.2-20.1zm230.3 3.3c3.5 6.4 6.8 12.7 8.7 19.1l-17.8 5.6c-2-5.4-4.3-10.8-6.8-14.8zm-127.4 10.9l6.9 17.3c-6.4 2.7-12.9 4.8-18.6 6.5l-5-18c5.9-1.6 11.3-3.8 16.7-5.8zm-83.8 6.2c5.3 1.7 10.8 3.4 15.7 4.2-1.2 6.1-2 12.3-2.8 18.5-7-1-14.5-3.3-20.5-5.7zm50 3.5l2.8 18.5c-7.2 1.3-13.4 1.6-19.8 1.9l-.4-18.7c5.9-.2 11.6-.8 17.4-1.7zm174.5 18c1 6.4 1.6 12.9 2.2 19.3l-18.7 1.5c-.4-6-.9-11.9-2-17.8zm-67.6 30.8c18.9 3.5 44.9 16.2 68.9 33.9 7.4-9.9 14.4-20.4 21.3-31.1l30.1 12.9c-4.7 12.3-15 25.6-28.6 37.2 17 16.2 30.9 34.5 37 53-13.8-18.1-31.1-31.8-50.3-42.8-23.4 15.8-52.7 25.9-79.6 20.4 22.9-4.4 40.6-16.6 55.8-32.6-16.5-7.5-33.8-13.9-51.3-20.1z",Cog:"M234.875 18.78c-26.087 2.367-51.557 8.56-74.875 18.782 15.37 32.763 14.222 66.706-6.72 82.407-20.835 15.617-54.055 7.965-81.124-15.69-16.246 19.452-29.336 41.36-38.875 65.626 33.83 12.333 56.635 37.665 52.94 63.5-3.698 25.835-32.697 43.74-68.626 46.094 2.338 25.796 8.91 50.778 18.937 73.875 17.81-8.182 35.793-11.09 51.095-8.938 13.032 1.87 23.927 7.015 31.156 16.657 15.817 21.097 7.603 54.713-16.78 81.97 19.516 16.35 42.216 29.444 66.594 39.03 12.33-33.828 37.655-56.634 63.5-52.938 25.844 3.697 43.74 32.696 46.094 68.625 26.087-2.365 51.557-8.555 74.875-18.78-15.766-32.997-14.26-67.588 6.843-83.406 9.64-7.23 22.568-9.022 35.594-7.125 15.112 2.16 31.19 10.25 45.563 22.78 16.088-19.345 29.4-41.51 38.875-65.594-33.83-12.332-56.635-37.653-52.938-63.5 3.697-25.846 32.665-43.772 68.594-46.125-2.36-25.944-8.774-50.663-18.906-73.874-32.612 15.117-66.66 13.145-82.282-7.687-15.696-20.944-7.252-53.86 16.688-81-19.52-16.352-42.248-29.447-66.625-39.032-12.332 33.828-37.657 56.66-63.5 52.968-25.846-3.693-43.744-32.696-46.095-68.625zm21.656 95.126c79.626 0 144.376 64.752 144.376 144.375 0 79.626-64.75 144.376-144.375 144.376-79.624 0-144.374-64.75-144.374-144.375 0-79.624 64.75-144.374 144.375-144.374zm0 18.688c-69.524 0-125.686 56.162-125.686 125.687 0 69.526 56.162 125.69 125.687 125.69 69.526 0 125.69-56.164 125.69-125.69 0-69.522-56.164-125.686-125.69-125.686zm.033 15.125c61.094 0 110.625 49.53 110.625 110.624 0 61.095-49.53 110.625-110.625 110.625s-110.625-49.53-110.625-110.626c0-61.095 49.53-110.625 110.625-110.625z",CrossedSwords:"M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75.063-.062c21.827 21.93 44.04 43.923 66.405 66.25-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53 68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593-43.852-43.8-86.462-85.842-130.125-125.47-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562 56.81-56.812 13.22 13.187-56.438 56.44 24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53c-4.36 4.443-8.84 8.793-13.405 13.032L148.875 153.53l13.22-13.186zm-76.69 113.28l-28.5 28.532 68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717 28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313 17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594-15.068-18.587-28.38-38.758-39.5-60.625z",WolfHead:"M179.3 38.94C154.7 77.7 142.7 139.7 168.4 185.9l-16.3 9.2c-6.7-11.9-11.2-24.4-13.9-37.2-34.5-6.3-69.42-7.5-104.98-2.1 34.07 10.1 52.77 23.7 76.68 46.7-26.82 9.7-60.25 30.2-92.93 70.2 35.47-8.8 64.83-11.5 89.43-6.3-36.94 22.5-64.06 56.1-88.34 114.1 35.9-17.2 64.89-18.8 102.94-18.8-23.07 32.7-35.27 77.2-36.31 112.8 24.51-26 57.61-60.2 87.21-79 3 29.9 15 58.3 35.9 85.3-.2-43.9 10.3-88.3 31.6-133.4-18.8 9-32.4 18.1-49.9 29.3 6.2-27.9 12.4-55.8 18.7-83.7-23.3 2.4-39 10-60.5 18.5 16.3-33.1 32.7-66.1 49.1-99.2l16.8 8.3-28.4 57.4c18.4-4.4 28.7-4.1 45.7-1.3-4.5 20.4-9 40.7-13.6 61 65.3-36.2 148.3-45.9 226.7-50 7.6-12.9 13.8-24.2 18.8-34.8l-6.3-24.4-24.4 30.8-7.8-27.5-22.5 29.2-7.5-26.1-23.9 31.5-7.7-28.2-23.8 31.4 1.2-41.1 22.6-42.7 7.6 28.3 23.9-31.5 7.6 28.2 23.5-30 6.5 26.9 24.5-30.8 7.8 27.5 24.6-32c2.3-10.8 4.6-22.4 7.4-35.7-55.5-3.7-106.3 4.8-154 9.8-38-20.8-80.8-26.8-121.9-18.5-13.6-29.69-27.2-59.38-40.9-89.06zM325.5 158.3c-4.5 14.2-13 18.3-24.7 20.6-16.1-4.4-28.3-15.5-34.4-30.2 20.4-3.8 42.4 3.4 59.1 9.6z",KnightBanner:"M256 23.57l-16.1 48.86h32.2zM73 90.43v15.97h366V90.43zm48 33.97V479l135-105 135 105V124.4zm87 37h96l-32 80 80-32v96l-80-32 32 80h-96l32-80-80 32v-96l80 32zm48 235.4l-23 17.9v73.7h46v-73.7z",FrozenArrow:"M16.37 29.06V52L193.3 154.3c19.7-14.4 39.3-28.8 58.9-43.1 66.2 81.7 123.6 152.7 182.7 225.5-97.5-15.7-199.6-31.9-286.9-45.5 2.8-24.7 5.6-49.4 8.5-74L16.38 136.1v63.5l24.5 141.1L66.94 190l22.18 106 17.38-83.4 25.5 14.7-9.9 84.7c8 40.9 15.5 83 23.1 124.3l10.7-58.5 19.9 117 28.5-167.4 21.5 117.4 20.4-111.1 17.7 36 16-32.7 18.8 3 22.1 132.9 20.8-126.1 12.8 2 24.5 63 14.8-38.1 18.1 98.4 17.6-96.3 16.8 23.5 22.9-32.3 25.6 4C413.2 270.3 327.5 165.2 257 78.41l-68.4 50.19zm0 44.53v40.91c53.31 31 106.83 61.6 160.03 92.6-2.6 22.8-5.2 45.7-7.8 68.5l221.1 35-44.9-55.4-9.6 31.3-20.4-66.1-13.3 46.5-19.3-72.2-16.2 79-28-110.2-15.5 51.9-13.9-46.5-12.4 67.6-12.1-66z",BowArrow:"M331.734 20.443a4.421 4.421 0 0 0-1.802.327c-27.736 11.543-47.295 57.495-29.899 76.671 33.52 38.946 72.835 55.573 90.147 128.434 2.607 20.15 1.218 40.094 0 60.25-17.312 72.861-56.627 89.488-90.147 128.434-17.396 19.176 2.163 65.128 29.899 76.671 9.038 3.762 28.025-26.165 21.752-25.209-16.34 2.491-37.8-20.941-28.387-28.93 38.47-32.65 105.49-100.055 100.277-135.552-2.211-15.057-9.35-30.36-15.574-45.539 6.225-15.18 13.363-30.482 15.574-45.54 5.214-35.496-61.806-102.901-100.277-135.552-9.412-7.988 12.047-31.42 28.387-28.93 5.881.897-10.44-25.35-19.95-25.535zM152 24.23l-21.441 53.602L152 99.273l21.441-21.441zm-9 91.497v296.546l9-9 9 9V115.727l-2.637 2.636-6.363 6.364zm160 9.847v260.824l18-17.53V143.104zM152 428.727l-23 23v38.546l23-23 23 23v-38.546z",Healing:"M250.9 18.9c-23.9 2.99-45.3 30.65-45.3 66.99 0 19.91 6.8 37.41 16.8 49.61l12.2 14.5-18.7 3.5c-13 2.5-22.6 9.5-30.7 20.8-8.5 11.5-14.8 26.9-19.1 45.2-8 32.7-9.9 72.7-9.9 108.2h43.6l11.7 160.5c30.4 7 63.1 6.5 92.3 0l10.7-160.5H356c0-35.7-.5-76.4-7.8-109.7-3.9-17.9-10-33.7-18.2-45.1-8.2-11.1-18.5-17.8-33.3-20.1l-18.9-3 11.9-14.9c9.9-12.1 16.4-29.6 16.4-49.01 0-38.54-24-66.99-50.3-66.99h-4.9zm145 3.59v41.85h-41.8v50.16h41.8v41.6h49.9v-41.6h41.9V64.34h-41.9V22.49h-49.9zM52.92 62.89v30.58H22.39v36.63h30.53v30.4h36.4v-30.4h30.58V93.47H89.32V62.89h-36.4zM92.63 199.7v21.8H70.75v26.3h21.88v21.9h26.27v-21.9h21.8v-26.3h-21.8v-21.8H92.63zm355.07 62.4v21.8h-21.9v26.3h21.9v21.9H474v-21.9h21.8v-26.3H474v-21.8h-26.3zm-307.5 99.4v15h-15v18h15v15h18.1v-15h15v-18h-15v-15h-18.1zm230 45.8v15h-15v18h15v15h18v-15h15v-18h-15v-15h-18zM49.32 431.8v15h-15v18h15v15h18.01v-15h15v-18h-15v-15H49.32z",DungeonGate:"M193.571 26.027l35.192 83.99c14.877 7.658 33.121 6.696 47.488-1.279l40.283-85.976c-45.582-7.268-84.512-4.945-122.963 3.265zm137.3 7.606l-32.038 71.38c12.536 12.349 37.237 18.872 47.033 15.448l31.172-64.691c-12.422-8.392-27.428-15.886-46.168-22.137zm-154.86-1.97c-21.814 6.55-40.982 16.35-56.099 28.591 14.941 15.844 28.861 34.184 38.194 52.832 24.477 6.133 35.479-6.849 47.475-18.55zm-74.245 34.831c-36.541 32.91-66.523 76.42-78.068 125.215l65.957 3.353c12.006-30.53 24.552-56.284 54.231-72.755-9.883-20.24-23.626-39.403-42.12-55.813zm292.503-.29l-31.852 61.044c32.54 21.007 43.572 41.348 52.597 69l72.464-8.43c-9.612-55.894-42.206-107.047-93.209-121.614zm-52.233 137.2c4.757 12.937-15.842 29.7-9.07 39.428-4.011.85-8.874 1.642-14.385-8.957-1.126 12.49 2.172 19.603 12.168 29.209-2.682.783-8.045 2.75-12.08.566-1.24 7.386 10.867 13.863 20.725 14.832l8.392-2.175c-6.09-1.106-7.881-3.315-10.627-6.13 2.97-1.32 12.554-7.117 2.149-14.751 12.634-2.752 6.035-14.89 4.14-21.862 7.525 7.798 15.243 22.54 21.862 7.084 4.176 12.604 6.561 12.12 13.614 9.107 1.054 9.196-2.957 14.791-8.792 22.518l12.494-4.992c6.018-5.026 20.16-25.502 6.428-35.5 2.603 12.443-5.563 14.388-18.672-10.937-4.377 30.773-12.236-7.49-28.346-17.44zm-321.668 2.108v66.242l72.842-11.858 1.592-49.873zm143.486.363c3.732 8.72-14.487 45.226-18.865 14.453-13.109 25.325-23.908 24.26-21.304 11.817-13.732 9.998-1.347 33.458 4.671 38.484l11.229 3.001c-5.835-7.727-11.565-13.614-10.512-22.81 7.053 3.013 10.492 5.604 14.668-7 6.618 15.456 17.32-4.378 24.846-12.175-1.554 11.494-6.282 22.427 7.303 25.197-9.13 10.082 1.899 19.99-12.694 22.812l8.393 2.176c9.857-.97 20.385-10.606 19.144-17.992-4.035 2.183-7.818 3.376-10.5 2.594 9.996-9.607 10.662-21.46 9.536-33.95-5.511 10.6-7.917 11.738-11.752 13.698 6.77-9.728-5.927-32.285-14.163-40.305zm327.512 1.172l-77.57 5.687 1.156 79.192 75.524 2.842zM98.313 279.81l-79.955 9.779 1.202 99.754 83.54 1.152zm280.659 7.347l-28.332 7.031 21.455 68.315 16.125-5.043zm-246.961 3.348l-9.248 70.303 16.125 5.043 21.455-68.315zM412.269 310.3v83.58l79.166-8.031 2.289-75.55zm84.605 91.656l-88.934 9.947-1.16 80.727 90.674.586zm-395.822 2.002l-81.848 2.322-4.658 86.184h90z",MagicSwirl:"M247.79 18.734C137.967 17.596 19.874 96.94 19.73 244.53l21.403-51.395c-9.485 72.28-7.75 147.236 38.79 202.502L38.2 377.355c39.24 69.774 126.333 90.976 200.855 92.51C124.11 429.9 67.87 342.277 63.912 246.492c-6.722-211.78 260.658-217.694 340.78-75.77-3.417-19.492-8.623-38.426-15.618-56.11 77.406 89.155 59.293 214.875-21.29 253.036-24.25 3.95-48.93 12.06-60.954 19-58.548 33.802-6.27 126.536 53.225 92.188 9.44-5.45 23.404-17.303 36.494-31.352 64.36-59.52 98.1-118.24 93.108-188.94-6.52 29.1-19.175 57.904-35.623 84.683 63.158-146.822 7.956-263.89-144.838-301.354 12.097 5.835 23.503 13.63 33.873 23.36-57.415-23.752-131.123-22.62-186.884 3.505 28.066-26.2 64.776-43.73 102.2-49.642-3.52-.205-7.054-.325-10.597-.362zm-19.74 160.202l-19.843 100.566c-2.958 3.81-5.64 6.852-9.033 9.94l-25.688-49.096-22.705 11.93 31.37 60.945c4.48 11.474 10.02 20.68 15.162 28.524 28.063 42.803 64.547 35.252 95.303 9.555l87.28-48.452-12.71-22.498-66.136 36.94c-1.517-3.154-3.266-6.552-5.056-9.51l67.818-64.96-17.54-18.695-66.47 63.762c-2.356-2.318-4.238-4.527-6.765-6.54l45.084-78.085-22.733-13.127-45.864 78.297c-3.79-1.31-7.72-2.2-11.595-2.745l15.656-81.896-25.533-4.854z",WizardStaff:"M335.656 19.53c-24.51.093-48.993 5.235-71.062 15.626-22.46 10.577-43.112 34.202-58.375 62.563-15.264 28.36-25.182 61.262-27.69 88.75-7.487 82.112-51.926 155.352-159.78 252.56l-.188 21.44C89.216 403.443 139.915 346.632 176.313 290l.063.03c-9.293 32.473-22.623 63.18-43.594 87.97-31.47 35.584-69.222 71.1-114.468 106.53l-.062 8.25 25 .064h.47l1.28-1.156c24.405-16.498 48.607-31.488 72.594-41.5l.187.187-46.436 42.5 28.937.063c48.372-41.685 94.714-90.58 129.626-137 33.587-44.658 56.02-87.312 60.688-116.844-1.268-2.32-2.552-4.628-3.656-7.094-18.833-42.06-4.273-96.424 40.218-116.063 32.73-14.45 74.854-3.165 90.438 31.344.15.333.324.634.47.97 13.302 24.062 6.175 49.48-9.345 61.97-7.866 6.328-18.442 9.528-28.75 6.56-10.31-2.966-19.043-11.772-24.5-25.124l17.28-7.062c3.992 9.764 8.667 13.15 12.375 14.22 3.708 1.066 7.767.148 11.875-3.158 8.216-6.61 14.282-21.91 4.406-39.03l-.28-.47-.22-.5c-10.7-24.82-41.96-33.333-66.22-22.625-34.063 15.037-45.594 58.052-30.686 91.345 20.527 45.846 77.97 61.177 122.375 40.875 60.157-27.5 80.13-103.328 53.094-161.813-24.737-53.503-81.41-82.484-138.908-83.843-1.633-.04-3.272-.07-4.906-.063zm-25.75 26.72c3.238.035 6.363.348 9.406.906 10.343 1.898 19.946 6.753 29.032 13.25-30.623-5.437-58.324 4.612-80.78 24.782-22.44 20.152-39.16 50.59-45.783 84.718-4.655-11.358-7.166-21.462-6.686-31.72.296-6.343 1.715-12.956 4.78-20.217 9.094-18.016 21.032-33.946 35.22-46.69 7.824-7.026 16.39-13.07 25.53-17.905 10.932-5.212 20.522-7.22 29.282-7.125zm122.938 62.313c22.583 13.167 34.365 41.86 32.937 70.656-.564 11.395-3.466 22.975-8.905 33.624-12.48 18.937-35.53 25.51-49.97 20.875l-.092-.25c27.943-10.365 39.18-32.377 40.312-55.19.124-2.5.115-4.994-.03-7.468 1.447-13.31-.412-28.793-5.47-43.437-2.244-6.496-5.15-12.89-8.844-18.72l.064-.093zm-135.563 1.312c-20.97 19.342-29.406 35.252-33.25 51.25-3.848 16.023-2.788 32.84-2.905 52.875-.14 23.79-2.56 51.542-18.438 85.688-.005.012-.025.018-.03.03-21.095 26.753-45.276 52.25-68.907 67.376l-.063-.03c64.195-71.545 68.527-114.792 68.75-153.19.112-19.197-1.253-37.594 3.438-57.124.57-2.37 1.233-4.742 2-7.125h.03c8.098-17.036 16.572-26.058 25.47-31.563 7.18-4.44 15.035-6.697 23.906-8.187z",SplitArrows:"M135.3 38.88L25.22 73.93l74.73 87.97 12.75-44.5c44.9 15 73.8 35.5 91.6 58.3 20.6 26.2 27.5 56.2 25.7 88.9-3.6 65.4-45.7 139.7-83.8 185.5l27.6 23c31.7-37.9 65.6-91.6 82.2-149.5 16.6 57.9 50.5 111.6 82.2 149.5l27.6-23C327.7 404.3 285.6 330 282 264.6c-1.8-32.7 5.1-62.7 25.7-88.9 17.8-22.8 46.7-43.3 91.5-58.3l12.8 44.5 74.8-87.97-110.1-35.05 12.6 43.94c-50.8 16.8-86.7 40.98-110 70.68-10.3 13.2-17.9 27.2-23.3 41.9-5.4-14.7-13-28.7-23.3-41.9-23.3-29.7-59.2-53.88-110-70.68z",RuneSword:"M495.063 17.063L323.375 64.374 19.03 368.72v56.155l297.47-297.47c22.103-22.1 44.235-31.255 61.656-30.53 38.327 1.594 54.864 49.01 5.844 98.03L85.312 493h54.72L446 187.03l49.063-169.968zM360.78 126l-18.686.313.375 22.968-22.97-.374-.313 18.688 23.594.406.408 23.594 18.687-.313-.375-22.968 22.97.375.31-18.687-23.592-.406L360.78 126zm-69.092 61.5l-18.22 4.125 7.188 31.906 1.313 5.876 5.874 1.22 31.22 6.593 3.873-18.282-13.593-2.875 12.53-12.5-13.218-13.22-13.312 13.313-3.656-16.156zm-49.72 38.25l-2.25 28.156-27.468 1.813 1.25 18.655 30.844-2.03 17.937 17.936 13.22-13.217-17.5-17.5 2.594-32.313-18.625-1.5zm-43.437 55.625l-18.28 3.875 7.22 34.125-34.845-6.875L149 330.844l48.72 9.594 13.874 2.718-2.938-13.844-10.125-47.937zm-57 76.094l-16.78 16.78L97.062 368l-4.093 18.25 26.06 5.875 5.345 25.344 18.313-3.845-5.375-25.53 17.437-17.408-13.22-13.218zm-57.155 44.936l-18.688.313.376 22.967-22.938-.375L42.812 444l23.563.375.406 23.594 18.69-.314-1.095-65.25zm-53.844 66.03l-11.5 11.533V493h13.407l11.313-11.344-13.22-13.22z",ChestArmor:"M156.7 25.83L89 39.38c-.1 58.57-1.74 119.32-43.49 167.22C104.4 246.5 189 260.7 247 248.8v-99L108.3 88.22l7.4-16.44L256 134.2l140.3-62.42 7.4 16.44L265 149.8v99c58 11.9 142.6-2.3 201.5-42.2-41.8-47.9-43.4-108.65-43.5-167.22l-67.7-13.55c-12.9 13.88-20.6 28.15-32.9 40.53C308.9 79.78 289.5 89 256 89c-33.5 0-52.9-9.22-66.4-22.64-12.3-12.38-20-26.65-32.9-40.53zM53.88 232.9C75.96 281 96.07 336.6 102.7 392.8l65 22.8c4.2-52.7 28.2-104 63.7-146.1-55.1 6.3-122.7-5.8-177.52-36.6zm404.22 0c-54.8 30.8-122.4 42.9-177.5 36.6 35.5 42.1 59.5 93.4 63.7 146.1l65.2-22.9c6.6-56.8 26.6-111.8 48.6-159.8zM256 269c-40.5 43.1-67.7 97.9-70.7 152.7l61.7 21.6V336h18v107.3l61.7-21.6c-3.1-54.8-30.2-109.6-70.7-152.7zm151.7 143.4L297 451.1v18.8l110.2-44.1c.1-4.5.3-8.9.5-13.4zm-303.3.1c.3 4.5.4 8.9.5 13.4l110.1 44v-18.7l-110.6-38.7zM279 457.4l-23 8.1-23-8v19.6l23 9.2 23-9.2v-19.7z",Cloak:"M256 23.316c-27.177 0-58.578 5.75-79.525 17.967-20.688 13.774-43.22 60.756-43.22 60.756-3.112 5.22-6.173 10.658-9.16 16.376-36.372 69.627-61.496 175.763-62.4 317.686 46.593 26.853 97.436 44.53 142.05 52.582-21.736-14.917-40.667-38.325-55.18-67.618 36.913-4.56 78.545-9.817 107.314-9.818 29.802 0 73.456 5.63 111.32 10.29-14.484 29.072-33.326 52.308-54.946 67.144 44.615-8.052 91.458-25.727 138.05-52.58-.903-141.923-26.027-248.06-62.4-317.686-2.986-5.718-6.047-11.156-9.16-16.375v-.003s-22.53-46.98-43.22-60.754c-23.52-11.95-52.347-17.967-79.524-17.967zm-.045 16.22c30.187 3.09 57.525 4.198 76.307 24.67-18.46 21.81-45.975 49.5-76.29 49.503-30.302.002-66.432-30.935-76.27-49.468 17.72-19.566 53.18-24.537 76.253-24.707zM170.57 80c5.43 12.588 52.522 49.167 85.375 49.25C289.09 129.333 336 91.16 342.32 80c0 0 12.28 18.68 18.594 31.057l4.55 10.906c20.518 45.148 32.614 92.753 32.614 158.1 0 45.65-8.408 88.144-22.873 123.724-32.45-4.387-73.958-7.39-119.205-7.39-43.513 0-83.54 2.78-115.408 6.896-14.34-35.48-22.67-77.792-22.67-123.23 0-65.347 8.096-112.952 28.613-158.1l4.55-10.906C157.378 98.725 170.57 80 170.57 80z",LeatherBoot:"M230.313 18.22c-38.374 0-65.98 2.768-85.032 8.5-19.05 5.73-29.247 13.7-35.874 25.468-12.14 21.562-10.572 61.474-8.375 120.593 19.884-8.89 47.444-11.333 78.19-10.905 35.384.493 74.694 5.72 109.31 14.375 18.682-46.793 28.3-91.058 38-135.344.553 43.798.98 87.61-9.655 131.406 26.36 9.144 45.587 23.717 56.53 39.438 11.877-31.154 20.094-58.353 23.626-81.094 4.292-27.623 1.972-48.605-6.874-64.406-8.846-15.8-24.57-27.567-50.656-35.75-26.087-8.183-62.19-12.28-109.188-12.28zM171.97 180.53c-9.123.087-17.842.61-25.94 1.47-9.856 77.77-11.774 156.56-4.468 254.563 26.544 23.08 66.735 31.19 105.47 40.906-32.55 1.308-65.25.195-98.5-9.595 8.33 17.868 23.528 25.03 44 25.03H450.5c37.102 0 22.515-40.208 3.094-66.936-22.223-30.585-65.654-34.498-101.22-58.533l.126.22c-38.968-15.458-77.94.41-116.906 31.562 20.12-29.928 48.293-56.017 80.187-56.47 3.742-.053 7.544.276 11.376.97-3.076-8.267-5.614-16.393-7.656-24.376-33.092-22.49-73.682-16.99-118 2.5 22.384-19.514 49.346-35.1 75.438-35.625 13.233-.267 26.238 3.352 38.312 12.28-5.426-35.452-1.14-68.74 9.438-102.47-4.554-2.32-9.476-4.46-14.782-6.31l-12.375-2.126-2.717 9.656c-35.354-9.928-78.42-16.166-115.875-16.688-2.34-.032-4.674-.052-6.97-.03z",TwoCoins:"M264.4 95.01c-35.6-.06-80.2 11.19-124.2 34.09C96.27 152 61.45 182 41.01 211.3c-20.45 29.2-25.98 56.4-15.92 75.8 10.07 19.3 35.53 30.4 71.22 30.4 35.69.1 80.29-11.2 124.19-34 44-22.9 78.8-53 99.2-82.2 20.5-29.2 25.9-56.4 15.9-75.8-10.1-19.3-35.5-30.49-71.2-30.49zm91.9 70.29c-3.5 15.3-11.1 31-21.8 46.3-22.6 32.3-59.5 63.8-105.7 87.8-46.2 24.1-93.1 36.2-132.5 36.2-18.6 0-35.84-2.8-50.37-8.7l10.59 20.4c10.08 19.4 35.47 30.5 71.18 30.5 35.7 0 80.3-11.2 124.2-34.1 44-22.8 78.8-52.9 99.2-82.2 20.4-29.2 26-56.4 15.9-75.7zm28.8 16.8c11.2 26.7 2.2 59.2-19.2 89.7-18.9 27.1-47.8 53.4-83.6 75.4 11.1 1.2 22.7 1.8 34.5 1.8 49.5 0 94.3-10.6 125.9-27.1 31.7-16.5 49.1-38.1 49.1-59.9 0-21.8-17.4-43.4-49.1-59.9-16.1-8.4-35.7-15.3-57.6-20zm106.7 124.8c-10.2 11.9-24.2 22.4-40.7 31-35 18.2-82.2 29.1-134.3 29.1-21.2 0-41.6-1.8-60.7-5.2-23.2 11.7-46.5 20.4-68.9 26.1 1.2.7 2.4 1.3 3.7 2 31.6 16.5 76.4 27.1 125.9 27.1s94.3-10.6 125.9-27.1c31.7-16.5 49.1-38.1 49.1-59.9z",ForestCamp:"M350.5 33.05c-13.9 30.58-29.4 61.29-61.6 85.35 7.3 3.4 20.7 6.2 27.9 8.5-12.2 18.7-33 36.4-52 52.3 11.1 5.7 22.1 10.3 33.1 14-14.1 22.2-30.9 43.3-51.9 62.4 16.7 9.3 33.3 16.6 49.8 21.8-17.9 25.4-40.4 49.6-72.1 76.1 51.5 26.5 97 38.8 142.2 37.4 1.8 0 3.7.1 5.5.1v-.3c39.9-2.2 79.6-15 123.2-38-38.8-24.5-62.9-47.7-81.4-73.2 17.8-5.2 35.6-12.9 53.3-23.1-25.8-17.7-44.2-38.6-58.9-61.5 12.1-3.7 24.1-8.7 36.1-15-23.2-14.6-44.1-32.3-56.7-51.4 8.8-2.4 22.8-5.3 31.5-9.4-38.5-21.76-48.9-53.16-68-86.05zM173.6 336.8c-.1.3-.4.8-.6 1.1l19.4 139 72.2 1.2c-38.2-44.9-66-91.1-91-141.3zm-.6 1.2c-23.8 47.8-44.8 94.2-86.44 137.2l76.84 1.3zm-20.7 1.1c-24.1 8.9-54.17 16.9-82.31 15.8-11.18 39.8-26.38 80-52.57 115.8l46.65 1.6c43.13-40.8 64.23-85 88.23-133.2zm186.5 68.8l-2.7 70.4 43 .6L373 409c-11.6 0-23.1-.3-34.2-1.1z",HandBandage:"M238 20c-8.6 1.31-16.5 5.4-20.7 9.7l26.1 158.7-17.6 5.6-73-148c-5.9-.8-14.3.61-22.2 4.81-8.1 4.3-14.4 11-17.2 17.39l69.1 142.9-15.2 10.5-94.55-100.2c-5.8 1.2-13.1 5.5-19.1 12.1-6.2 7-10.2 15.8-11 22.8l96.05 103.6c69.9-31.4 140.4-54.2 210.9-76.1l10.4-47.2c-8.5.6-16.6-.6-24.1-3.2-7.2-2.5-13.9-6.2-20.2-10.8l-11.7 53-18.3-.5-24.2-151.39c-8.2-4.02-15.2-4.5-23.5-3.71zm94.4 11.13l-16.1 68.34c8.4 8.03 16.9 13.93 25.5 16.93 8.6 3 17.5 3.3 27.8 0l16.9-69.73v-.11c-3.7-14.58-42.4-21.77-54.1-15.43zM438.2 196.1c-5.7.1-12.1 1.4-19.1 3.9-19 6.6-41.6 21.3-64.6 35.5l-.5-.4c-59.7 34.3-118.1 69.2-169.8 110.4v2.1c21.6 2.9 51.6 11.2 80.3 20.6 23 7.6 44.6 15.6 59.9 22.6-2.3-22-2.6-42.5-1.6-60.9-8.7 4.2-17 7.6-25.3 9.9-18.1 5.1-36.5 4.7-52.7-5.1l9.7-16c11.2 6.8 23.1 7.3 38 3.1 14.9-4.2 32.3-13.5 51.4-25.6 35.9-22.7 77.7-54.9 125.5-78.2-5.9-11.3-12.3-17.2-19.1-19.9-3.6-1.4-7.7-2.1-12.1-2zm-93.1 7.9c-43.3 13.6-86.5 27.6-129.3 43.7 16.3 4.3 32.8 11 45.4 21.7 26.2-16.5 53.1-32.3 80.1-47.8 1.5-6 2.5-11.6 3.8-17.6zm-160.7 56c-11 4.5-21.9 9.1-32.8 13.9l15.7 16.9.2.1c8.1 8.4 12.8 19.6 15.1 33 20.1-15.5 41-30.1 62.5-44.1-16.1-10.7-41.3-17.2-60.7-19.8zm-53.2 51.1c-4.7-.1-12.6 2-21 5.7-9.1 4.1-18.98 10-28.03 16-4.74 3.1-9.18 6.3-13.25 9.2 12.94.6 26.58 1.7 40.38 4.9 19.1 4.5 37.9 13.4 51 29.9 8.5-17.2 8.2-29.5 1.2-41-9.5-12.9-22.7-24.2-29.4-24.7zm52.1 54.6c-1.1 13.4-3.4 27.9-5.6 39.5 61.2 9.5 110.1 34.1 160.2 55.3-4.7-16.7-8.2-32.8-10.6-48.3-11.6-6.2-39.4-17.3-68.4-26.9-27.4-9-56.6-16.8-75.6-19.6zm-21.2 29.7c-18 9.3-39.4 17.1-69.54 17.8-6.97 17.7-14.01 37.1-31.64 55.6 22.6.7 37.95-3.1 51.38-11 16.5-9.7 27.2-27 46.9-51.4zm11.9 27.4c-3.5 15.6-7.9 32.1-12.8 49.3 20.7-13.2 44.9-27.1 71.9-34.8-18.7-6.2-38.2-11.3-59.1-14.5zm92.1 26.7c-38.4 2.9-73.6 23.8-103.1 42.9h185.3c-1.2-3.2-2.3-6.4-3.4-9.6-26.9-10.8-52.5-22.7-78.8-33.3z",Compass:"M203.97 23l-18.032 4.844 11.656 43.468c-25.837 8.076-50.32 21.653-71.594 40.75L94.53 80.594l-13.218 13.22 31.376 31.374c-19.467 21.125-33.414 45.53-41.813 71.343l-42.313-11.343-4.843 18.063 42.25 11.313c-6.057 27.3-6.157 55.656-.345 83L23.72 308.78l4.843 18.064 41.812-11.22c6.693 21.225 17.114 41.525 31.25 59.876l-29.97 52.688-16.81 29.593 29.56-16.842 52.657-29.97c18.41 14.216 38.784 24.69 60.094 31.407l-11.22 41.844 18.033 4.81 11.218-41.905c27.345 5.808 55.698 5.686 83-.375l11.312 42.28 18.063-4.81-11.344-42.376c25.812-8.4 50.217-22.315 71.342-41.78l31.375 31.373 13.22-13.218-31.47-31.47c19.09-21.266 32.643-45.738 40.72-71.563l43.53 11.657 4.813-18.063-43.625-11.686c5.68-27.044 5.576-55.06-.344-82.063l43.97-11.78-4.813-18.063L440.908 197c-6.73-20.866-17.08-40.79-31.032-58.844l29.97-52.656 16.842-29.563-29.593 16.844-52.656 29.97c-17.998-13.875-37.874-24.198-58.657-30.906l11.783-44L309.5 23l-11.78 43.97c-27-5.925-55.02-6.05-82.064-.376L203.97 23zm201.56 85L297.25 298.313l-.75.437-40.844-40.875-148.72 148.72-2.186 1.25 109.125-191.75 41.78 41.78L405.532 108zm-149.686 10.594c21.858 0 43.717 5.166 63.594 15.47l-116.625 66.342-2.22 1.28-1.28 2.22-66.25 116.406c-26.942-52.04-18.616-117.603 25.03-161.25 26.99-26.988 62.38-40.468 97.75-40.468zm122.72 74.594c26.994 52.054 18.67 117.672-25.002 161.343-43.66 43.662-109.263 52.005-161.312 25.033l116.438-66.282 2.25-1.25 1.25-2.25 66.375-116.592z",OldLantern:"M256 24c-10.1 0-19.2 1.92-26.7 5.64C221.9 33.35 215 39.72 215 49s6.9 15.65 14.3 19.36c5.2 2.58 11.2 4.27 17.7 5.08v11.28h18V73.44c6.5-.81 12.5-2.5 17.7-5.08C290.1 64.65 297 58.28 297 49s-6.9-15.65-14.3-19.36C275.2 25.92 266.1 24 256 24zm0 18c7.6 0 14.4 1.66 18.6 3.74 3.3 1.63 4.1 2.97 4.3 3.26.1-.1.1-.1.1 0s0 .1-.1 0c-.2.29-1 1.63-4.3 3.26-4.2 2.08-11 3.74-18.6 3.74-7.6 0-14.4-1.66-18.6-3.74-3.3-1.63-4.1-2.97-4.3-3.26-.1.1-.1.1-.1 0s0-.1.1 0c.2-.29 1-1.63 4.3-3.26 4.2-2.08 11-3.74 18.6-3.74zm-40.9 60.7L203.4 152h105.2l-11.7-49.3zm-18.9 1.7c-6.7.3-13.2.8-19.5 1.7-14.9 2.1-28.9 6.4-39.1 16.5-3.1 3.2-3.9 5.8-5.2 9.3-1.3 3.5-2.5 7.7-3.8 12.6-2.4 9.8-4.9 22.6-7.5 37.5-5 29.8-10 67.9-14.1 106.1-4 38.1-7 76.2-7.99 106.1-.51 14.9-.53 27.7.13 37.7.33 5 .82 9.2 1.56 12.9.8 3.7 1.3 6.9 4.9 10.6 7.1 7 15.4 11 24 13.3l6.8-16.9c-6.9-1.5-12.5-4-17.3-8.5-.1-.4-.5-1.1-.8-2.2-.4-2.3-.9-5.9-1.2-10.4-.6-8.9-.6-21.3-.1-35.9 1-29.1 4-67 8-104.9 3.9-37.8 8.9-75.7 13.9-104.9 2.4-14.6 4.9-27.1 7.2-36.1 1.1-4.5 2.2-8.2 3.2-10.7.6-1.8 1.4-3 1.5-3.1 5.9-5.7 15.7-9.4 28.5-11.2 3.9-.6 8.2-1 12.5-1.2zm119.6 0l4.3 18.3c4.4.2 8.6.6 12.6 1.2 12.8 1.8 22.6 5.5 28.5 11.2.1.1.9 1.3 1.5 3.1 1 2.5 2.1 6.2 3.2 10.7 2.3 9 4.8 21.5 7.2 36.1 5 29.2 10 67.1 13.9 104.9 4 37.9 7 75.8 8 104.9.5 14.6.5 27-.1 35.9-.3 4.5-.8 8.1-1.2 10.4-.3 1.1-.7 1.8-.8 2.2-4.8 4.5-10.4 7-17.3 8.5l6.8 16.9c8.6-2.3 16.9-6.3 24-13.3 3.6-3.7 4.1-6.9 4.9-10.6.7-3.7 1.2-7.9 1.6-12.9.6-10 .6-22.8.1-37.7-1-29.9-4-68-8-106.1-4.1-38.2-9.1-76.3-14.1-106.1-2.6-14.9-5.1-27.7-7.5-37.5-1.3-4.9-2.5-9.1-3.8-12.6-1.3-3.5-2.1-6.1-5.2-9.3-10.2-10.1-24.2-14.4-39.1-16.5-6.3-.9-12.9-1.4-19.5-1.7zM213.2 170c-2.9 4.9-11.6 19.8-21.6 41.1 21.9 10.3 43.8 25.6 64.4 42.7 20.7-17.1 42.5-32.4 64.4-42.7-10-21.3-18.7-36.2-21.6-41.1zm-28.8 57.7c-10 24.5-17.6 51.3-15.5 68.2 1 7.7 7.3 19.6 15.1 31 15.6-19.6 35.7-41.2 58.1-61.2-18.9-15.4-38.9-28.9-57.7-38zm143.2 0c-18.8 9.2-38.8 22.6-57.7 38 22.4 20.1 42.5 41.7 58.1 61.2 7.8-11.4 14.1-23.3 15.1-31 2.1-16.9-5.5-43.7-15.5-68.2zM256 277.5c-23.7 21-45.2 44.2-60.7 64.2 7.8 9.4 13.9 15.6 16.5 18.3h88.4c2.6-2.7 8.7-8.9 16.5-18.3-15.5-19.9-37-43.3-60.7-64.2zM225.4 378c2.3 4.8 3.6 9.8 3.6 15 0 5.2-1.3 10.2-3.6 15h61.2c-2.3-4.8-3.6-9.8-3.6-15 0-5.2 1.3-10.2 3.6-15zm-59.3 48l-24.8 62h229.4l-24.8-62z",MeepleGroup:"M128 32c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 181.213 28 192.827 28 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 38.582 140.442 32 128 32zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 181.213 284 192.827 284 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 38.582 396.442 32 384 32zM128 294c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 443.213 28 454.827 28 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 300.582 140.442 294 128 294zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.004-42.31 21.193-6.6 3.771-12.353 7.564-16.684 11.64-4.33 4.076-7.527 8.666-7.527 14.081 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 443.213 284 454.827 284 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.273 22.072-4.414 4.803-1.44 9.17-3.106 12.633-5.103 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 300.582 396.442 294 384 294z",FurShirt:"M172.4 27.63c-14.8 7.64-27.9 15.41-40 23.26l-35.02 5.23c6.82 1.77 14.22 3.27 17.02 7.08-8.4 6-16.36 12.08-24.08 18.08-15.9 2.5-27.27 9-38.31 15.7l15.28 2.7C50.7 110.1 42.85 119.9 32.89 135.6l27.97-1.4c4.13 2.5 8.56 5 7.89 8.2-3.07 6.7-3.43 11.4-3.99 17.2l16.09-4.6c10.11 9 12.6 23.1 17.28 35.4 11.37-6 22.97-11.9 29.97-19.9L118 189.6c22.3-10.8 30.5-21.1 48-36-1.4 16.5-2.2 32.8-2.6 49.1-13.8 22.7-17.9 44.9-16.6 68.1 5.5-6.3 11.1-18.3 16.6-12.9 0 4.3.2 8.6.3 12.8-7.2 4-10.2 16.4-14.8 25.5 5.1-2.9 5.1-6.7 15.3-8.7.5 12.1 1.1 24.3 1.8 36.4 22.2 4.6 44.4 6.9 67 7.5 11.7 3.6 19 8.9 25.1 14.7l1.2-14.7c16.1-2.3 29.3 3.8 45.2 8.6l19.3-14.3c4.2-.6 8.5-1.2 12.8-1.8l-1.9 13.2 8.2-14.2c3.1-.5 6.2-1 9.4-1.5.3-3.8.7-7.7 1.1-11.5l17.7 12.8-11.3-34.1 11.3 10.5-13.2-33.3c.5-4.9.9-9.8 1.3-14.6l13.4 14.1c-5.3-33.1-8.5-76.3-14.9-106l16 4.5 27.7 24.3-4-17.5c11.8 2.3 20.7 6 31.8 10.8 12-20.3 7.5-34.4 36.7-40.9l-6.2-29.3c5.3-3.8 13.1-5.2 19.4-7.4-16.3-4.62-30.9-15.02-50.7-31.12l10.2-5.69c-8.2-2.23-19.1.58-26.3-4.08l23.3-13.54c-1.4-.59-35.2-1.37-43.5 2.08-15.3-8.27-32.1-16.12-51.8-23.07-9.3 6.8-11.5 10.51-21.2 15.21l-5.6-10.61c-3.1 8.77-8.9 16.32-16.7 19 1.6-6.34 5.6-19 5.6-19-7.4 8.24-12.9 16.69-26.2 24.26-17.8 2.91-36.5 1.65-56.1-4.8-1.7 7.1.4 13.42 2.1 19.84-12.8-6.1-13.8-16.7-18-26.1-10.3-4.72-20.9-10.86-31.8-18.55zM364.1 357.5c-42.6 10.7-86.9 18.6-129.5 17.1l18.9 13.2-47.6-15.7c-17.7-2.6-35-7.1-51.6-14.1-7.3 10.7-27.3 17-39.7 23.2l26.5-1.3c-6.5 15.7-19.4 27.7-30.6 41 0 0 10.6-2.5 17.1-4.3 27.3 15 56.1 29 67.9 52.7 42.8 22.9 81.8 16.6 119.7 1.8 7.1-11.9 15.7-22.7 26.6-31.9 22.1-5.9 29.6-2 40.4-.3-5.7-5-6.3-11.8-17.4-15 10.8-5.6 23-10 36.9-13.2-3.6-6.5-7.4-13-11.6-19.4l22.3 6.7c-19.5-11.9-34.5-24.9-48.3-40.5z",Anvil:"M128.688 115.594v147.75h285v-147.75h-285zm-111.844 20.47c17.374 47.14 54.372 80.413 94.906 93.81v-93.81H16.844zm414.375 12.31v88.657c21.457-9.083 42.92-25.257 64.374-47.374-21.52-22.562-42.633-35.173-64.375-41.28zm-226.25 132.47c-12.15 38.536-33.897 71.5-60.595 100.47l257.844-.002c-28.705-29.016-49.952-62.054-61.5-100.468H204.97zM101.843 400v43.78h337.562V400H101.844z",SewingNeedle:"M56.813 18.438c-.47-.005-.938.014-1.407.03-.625.023-1.252.066-1.875.126-7.468.72-14.682 4.148-22.31 11.125-9.985 9.128-12.863 17.66-11.407 27.718 1.455 10.056 8.353 22.236 21.125 34.906 2.895 2.872 6.126 5.737 9.593 8.625 1.27 1.055 2.565 2.13 3.907 3.186 1.122.882 2.266 1.775 3.438 2.656.232.175.454.358.688.532C74.71 119.38 95.558 131.28 120.25 142.22c159.723 161.31 288.815 297.553 374.594 352.124-51.11-85.624-187.432-214.62-350-375.531-10.23-23.802-21.115-43.71-32.094-59.282 35.46-10.19 82.517-2.294 125.75 40.94 40.243 40.242 52.642 90.776 41.375 128.343 4.89 4.914 9.883 9.913 14.688 14.75 19.07-46.1 4.573-108.895-42.844-156.313-35.694-35.693-75.48-50.324-111.032-50.22-1.147.005-2.3.03-3.438.064-21.844.65-41.957 6.898-58.344 17.187-2.884 1.812-5.663 3.757-8.312 5.814 1.33 3.094 2.758 5.884 4.406 8.218 1.92 2.72 4.004 4.936 6.906 6.688 2.202-1.717 4.498-3.375 6.938-4.906 1.063-.668 2.145-1.34 3.25-1.97 8.196 10.088 15.465 24.624 25.47 47.25-23.907-10.568-38.822-18.04-49.033-27 .024-.03.04-.063.064-.093-.433-.33-.867-.655-1.28-1-.013-.008-.022-.02-.033-.03-11.215-10.375-16.532-22.934-22.31-44.5 5.988 1.605 11.256 3.19 16 4.844 8.53-6.46 17.51-11.71 26.81-15.875-9.5-7.738-18.552-11.93-26.686-12.97-1.443-.185-2.87-.3-4.282-.313zM493.28 64.374c-77.985 0-125.587 28.886-146.124 69.406-20.536 40.52-13.994 90.39 9.688 131.407 11.385 19.72 17.807 40.687 19.187 61.22 6.27 6.475 12.425 12.867 18.47 19.187 2.31-29.955-5.072-61.35-21.47-89.75-21.13-36.602-26.155-80.112-9.186-113.594 16.97-33.481 55.94-59.188 129.437-59.188V64.376zM37.907 114.938c-2.894 23.925 6.18 50.21 29.532 73.562l13.218-13.188c-15.97-15.97-23.188-31.833-24.437-46.593-6.646-4.51-12.754-9.102-18.314-13.782zM124.062 277c-24.466-.028-45.04 4.92-61.343 13.656-24.842 13.31-39.363 35.865-40.75 60.47-2.78 49.207 44.38 102.65 140.405 118.28 101.63 16.544 170.303-9.184 205.406-54.062 1.01-1.29 1.988-2.59 2.94-3.906-4.552-4.232-9.148-8.52-13.783-12.875-1.233 1.79-2.52 3.55-3.875 5.28-29.97 38.315-90.355 62.97-187.687 47.126-90.394-14.715-126.796-62.527-124.75-98.783 1.023-18.127 10.982-34.37 30.938-45.062 19.955-10.692 50.267-15.364 90.5-7.47 34.077 6.69 62.938 3.47 85.437-6.936-4.72-4.65-9.49-9.33-14.28-14.064-17.545 6.452-39.89 8.088-67.564 2.656-14.895-2.923-28.778-4.297-41.594-4.312z"}});var jy=Wg(()=>{Uf();zf();fm();_m();bu();Zf();Lm();Fu();Ss();Fu();Fu();cg();hg();var ce=n=>document.getElementById(n),{sin:Mr,cos:Rs,min:Xt,max:_n,hypot:vi,PI:Is}=Math,He=ha(),Un=ha(2573883,0,"000000",{npc:"elric",stage:4,armed:!0}),fn=Array.from({length:7},(n,e)=>e===4?lg():rg(e===6));function ar(n,e,t){n.position.set(e,bn(e,t)+.04,t)}ar(He,0,5);ar(Un,-2.8,-1);Un.rotation.y=3.65;fn.forEach(n=>n.visible=!1);document.body.classList.toggle("wander",localStorage.wander==="1");var bg=JSON.parse(window.initialHero),lp=!bg,U={name:"Aldric",level:1,xp:0,coins:lp?0:12,points:0,power:0,armor:0,potions:lp?0:4,kills:0,spec:0,pin:0,taken:{},stage:0,boss:!1,...lp?{story:Tm(),creating:!0}:bg},hi=()=>br[U.spec],Re=U.story;document.body.classList.toggle("campaign",!!Re);var Sg=()=>Nn(U)?Re&&!Re.done.H12&&U.chosen==null?hi().order:hi().name:"Durchreisender",ns,ri=Dm(U,{distance:([n,e])=>vi(n-He.position.x,e-He.position.z),away:()=>!!ye,setWorkshop:Df,save:vn,panel:$e,hud:(n,e)=>{document.body.classList.toggle("prologue",!Nn(U)),document.body.classList.toggle("covered",!Re.cover),document.body.classList.toggle("carrying",!!Re.carry),document.body.classList.toggle("trained",!!Re.done.H12),ce("region").textContent=e},npc:n=>$e({Bram:13,Lysa:14,Elric:6,Falk:17,Mara:18,Nero:19}[n]),act:n=>He.action?.(n),message:n=>{Jt(n),rt(n)},miss:()=>Bi("hurt"),complete:(n,e,t=0)=>{if(Cn(),t>U.level)for(;U.level<t;)U.level++,U.xp=0,rt("Stufe "+U.level+" \xB7 2 Talentpunkte"),Bi("level");He.setLook?.({...vo(U),spec:U.spec,gear:U.gear.join("")}),xa(),n||e?Wu(n,e):vn(),t&&(Et=qt())},report:(n,e,t,i)=>{ns={title:n,line:e,item:t,earned:i},Jt(e.split(`
`)[0],"#ffe7bb"),$e(21)}});pm(U);U.lessons??=[!1,!1,!1];var Ku=(n,e="000000",t=vo(U))=>ha(br[n].color,n,e,t),ye="",Fn=0,Hi=null,Mg=fn,cp,Mp=["Aschewachen","Bruder Veyr","Die Zwillingsw\xE4chter","F\xFCrst Malrec","Heiligtum befreit"],Zn=[["Bittere Medizin","Sammle f\xFCr das Lazarett drei Mondkr\xE4uter am S\xFCdweg.","herb",[[2,0],[-5,-5],[6,-8]]],["Der verschwundene Sold","Finde das gestohlene Silber des Zahlmeisters \xF6stlich von Elric.","chest",[[9,1]]],["Wachtfeuer","Erwecke die beiden blauen Steine an den Flanken des Passes.","stone",[[-6,-9],[11,-15]]],["Auf den Spuren der Schmuggler","Durchsuche die beiden Verstecke am Westhang.","chest",[[-10,-15],[-10,-25]]],["Ein Trunk f\xFCr den Winter","Pfl\xFCcke Frostbl\xFCten bei den W\xF6lfen im Norden.","herb",[[7,-20],[-4,-28],[6,-34]]],["Der letzte Bote","Hol die versiegelten Befehle unterhalb der Festung.","chest",[[4,-38]]],["Das gebrochene Siegel","Ber\xFChre die Obelisken im Norden, um die vergessene Kapelle zu finden.","stone",[[-7,-34],[8,-40]]],["Kopfgeld der Wache","Erlege sechs W\xF6lfe am Pass.",null,6],["Der gefallene Chor","Besiege beide Wachen im Versunkenen Chor. \xD6ffne das Verlies mit J.",null,2],["Ein Schwur in Asche","Bezwinge Bruder Veyr im Kirchenschiff. Weiche den roten Kreisen aus.",null,1],["Doppelter Verrat","Besiege die Zwillinge, die den Altar bewachen.",null,2],["Die hohle Krone","T\xF6te F\xFCrst Malrec am Altar und hole die verschollene Krone zur\xFCck.",null,1]],zo=[];Zn.forEach(([n,e,t,i],r)=>{t&&i.forEach(([s,a],o)=>{let l=Yl(s,a,t);l.job=r,l.key=r+"-"+o,zo.push(l)})});Zn.push(["W\xF6lfe vor dem Tor","Vertreibe drei Waldw\xF6lfe vom Nordweg. Das Rudel jagt gleich hinter den Laternen.",null,3],["Der schwarze Fang","Jage Schwarzfang unter der Festung am n\xF6rdlichen Ende des Weges.",null,1]);Zn.push(["Feuer und Eisen","Hol zwei Kisten mit Erz aus dem Osten. Eine liegt am alten Fachwerkhaus, die zweite weiter oben am Hang.","chest",[[7,-6],[13,-16]]],["Die Spur am Wasser","Suche Falks Jagdzeichen am Steg und am Nordufer des Sees.","stone",[[-12,-19],[-13,-30]]],["Der Atem des Sees","Pfl\xFCcke drei Wassersterne. Folge dem Schilf am \xF6stlichen Seeufer.","herb",[[-10,-17],[-9,-22],[-10,-27]]],["Ein Weg f\xFCr zwei Herren","Vermesse den Weg vom S\xFCdtor \xFCber den Seeweg bis zum alten Bogen. Entscheide danach bei Nero, wer deine Karte bekommt.","stone",[[0,16],[-6,-20],[4,-30]]]);for(let n=14;n<18;n++)Zn[n][3].forEach(([e,t],i)=>{let r=Yl(e,t,Zn[n][2]);r.job=n,r.key=n+"-"+i,zo.push(r)});var Es=["Lysa","Bram","Elric","Bram","Lysa","Elric","Elric","Bram","Elric","Elric","Elric","Elric","Elric","Elric"];Es.push("Bram","Falk","Mara","Nero");var Cs=[12,13,14,15,16,17,0,1,2,3,4,5,6,7,8,9,10,11];function Do(n){return Zn[n][2]?zo.filter(e=>e.job===n&&U.taken[e.key]).length:U.taken[n]||0}function wp(n){return Zn[n][2]?Zn[n][3].length:Zn[n][3]}if(!U.journal){U.journal={};for(let n=0;n<12;n++)Do(n)&&(U.journal[n]=Do(n)>=wp(n)?"closed":"active");U.stage>0?U.journal[12]="closed":U.kills&&(U.taken[12]=U.kills,U.journal[12]="active"),U.stage>1?U.journal[13]="closed":U.boss&&(U.taken[13]=1,U.journal[13]="active")}function Sn(n){return Re&&(n<14||n===17||!Re.done.H05)||n===13&&U.journal[12]!=="closed"?"locked":U.journal[n]?U.journal[n]==="closed"?"closed":Do(n)>=wp(n)?"ready":"active":"available"}function pp(){return[U.pin,...Cs].find(n=>Sn(n)==="active"&&(!ye||n>=8&&n<12))}function Jl(n,e){Sn(n)==="active"&&(e?U.taken[e]=!0:U.taken[n]=Do(n)+1,n===12&&(U.kills=Do(n)),n===13&&(U.boss=!0),Jt(Zn[n][0]+" \xB7 "+ku(n),"#ffdf87"),rt(ku(n)),vn())}function ku(n){return Sn(n)==="available"?"Sprich mit "+Es[n]:Sn(n)==="ready"?"Zur\xFCck zu "+Es[n]:Sn(n)==="closed"?"Erledigt":(Zn[n][2]?{stone:"Obelisken",herb:"Kr\xE4uter",chest:"Verstecke"}[Zn[n][2]]:n===12||n===7?"W\xF6lfe":n===13?"Schwarzfang":"Gegner")+" \xB7 "+Do(n)+" / "+wp(n)}function mp(n){let e=ri?.marker(n);if(e)return"<b>"+e+"</b>";let t=Cs.filter(s=>Es[s]===n),i=t.some(s=>Sn(s)==="active"),r=t.some(s=>Sn(s)==="available");return t.some(s=>Sn(s)==="ready")?"<b>?</b>":i?'<b class="pending">\u2026</b>':r?"<b>!</b>":""}function Ty(){ri?.sync();for(let e of zo)e.visible=!ye&&Sn(e.job)==="active"&&!U.taken[e.key];let n=[...new Set([...Cs.filter(e=>Sn(e)==="ready"),pp(),...Cs.filter(e=>Sn(e)==="active")])].filter(e=>e!=null);if(!n.length&&!Re){let e=Cs.find(t=>Sn(t)==="available");e!=null&&n.push(e)}ce("quests").innerHTML=(ye?"<button>\u25C6 "+Mp[Fn]+"<small>"+(Fn===4?"Mit J verlassen":"Kampf "+(Fn+1)+" von 4")+"</small></button>":"")+(Re&&!ye&&ri.target?'<button class="mainTask"><span>'+ri.target.q.title+"</span><small>"+ri.target.label+'</small><small id="range"></small></button>':"")+n.slice(0,ye||Re?1:2).map(e=>"<button>\u25C6 "+Zn[e][0]+"<small>\u25C7 "+ku(e)+"</small></button>").join(""),_a.innerHTML=mp("Elric")+"W\xE4chter Elric"}function Ay(n){return{id:n===12?"g"+ni(U)+1:n<8?"g"+[3,5,4,3,5,4,3,5][n]+(n>2?2:1):null,xp:n===12?50:n===13?100:n<8?45:80,coins:n===12?0:n===13?30:10}}function Ey(n,e,t,i){let r=Gi[n-17],s=r?.name??{6:"Elric",13:"Bram",14:"Lysa"}[n],a=()=>!ye&&(n===6?ft(Un)<4:r?ft(r.actor)<3.4:s&&ft(Vi[n-13].actor)<3.35);if(Re)e.classList.add("storyPanel"),ri.journal(s,t,i),s&&((n===13||n===14)&&i("Handeln",()=>{a()&&$e(n-2)}),Re.done.H05&&_g(s,t,i,a),e.querySelector(".chronicle,h3")||t("<p>\u201E"+{Bram:"H\xF6rst du das? Das Rad steht und im Fels klopft es trotzdem.",Lysa:"Wenn du trockenen Stoff suchst, komm unter das Dach.",Mara:"Bleib mit den nassen Stiefeln vor der Schwelle.",Falk:"Die W\xF6lfe laufen heute ganz ohne Scheu bis an den Steg.",Nero:"F\xFCr den Weg ins Tal bist du einen Tag zu sp\xE4t.",Elric:"Die Stra\xDFe ist f\xFCr Wagen gesperrt."}[s]+"\u201C</p>"));else if(s){let o=Cs.some(c=>Es[c]===s&&Sn(c)==="active"),l=Cs.some(c=>Es[c]===s&&Sn(c)==="ready");t("<p>"+(l?"\u201EDa bist du ja wieder. Hier ist dein Lohn.\u201C":o?"\u201EWie l\xE4uft\u2019s? Das hier fehlt mir noch.\u201C":n===6?"\u201EWir brauchen Leute, die den Nordweg sichern. Traust du dir das zu?\u201C":r?"\u201ESei gegr\xFC\xDFt, Wanderer.\u201C":"\u201ESuchst du Arbeit oder willst du handeln?\u201C")+"</p>"),r&&!o&&!l&&Sn(14+Ug.indexOf(s))!=="closed"&&t("<p>\u201E"+r.line+"\u201C</p>"),!r&&n!==6&&i("Handeln",()=>{a()&&$e(n-2)}),_g(s,t,i,a)}else t("<h3>Lehrmeister und Wege</h3><small>Bram am Markt \xB7 Falk vor dem See im Westen \xB7 Mara und Nero im S\xFCden. Mit Umschalt + M \xF6ffnest du die Karte.</small>"),Sn(17)==="closed"&&!U.route&&t("<p>Entscheide bei Nero, wer die Karte bekommt.</p>"),t("<small>Hol dir die Auftr\xE4ge pers\xF6nlich ab. Elric bewacht die Stra\xDFe, Bram steht am Weststand und Lysa am Oststand.</small>");for(let[o,l]of[["ready","Zur Abgabe bereit"],["active","In Arbeit"],["available","Verf\xFCgbar"],["closed","Erledigt"]]){let c=Cs.filter(h=>(!s||Es[h]===s)&&Sn(h)===o);if(!(!c.length||s&&o==="closed")){t("<h3>"+l+" \xB7 "+c.length+"</h3>");for(let h of c){let{id:d,xp:u,coins:f}=Ay(h),p=Zn[h][0];if(o==="closed"){t("<small>\u2713 "+p+"</small><br>");continue}t('<section class="questCard"><strong>'+p+"</strong> \xB7 "+Es[h]+"<p>"+Zn[h][1]+"</p><small>"+(s&&o==="available"?"Lohn":ku(h))+"<br>"+u+" EP"+(f?" \xB7 "+rr(f):"")+(d?" \xB7 "+At[d].name:"")+(h<12?" \xB7 Heiltrank":"")+"</small></section>"),s&&o==="available"?i("Annehmen \xB7 "+p,()=>{!a()||Sn(h)!==o||(U.journal[h]="active",U.pin=h,Jt("Angenommen \xB7 "+p,"#ffe899"),vn(),Cn(),rt(p))}):s&&o==="ready"?i("Abgeben \xB7 "+p,()=>{!a()||Sn(h)!==o||(U.journal[h]="closed",(h===12||h===13)&&(U.stage=h-11),h<12&&U.potions++,d&&(Po(d),h===12&&!U.gear[ni(U)]&&ga(d)),Jt("Abgeschlossen \xB7 "+p,"#ffce77"),Wu(u,f),Cn(),h>=14&&$e(n))}):o==="active"&&i(h>=8&&h<12?"Verlies \xF6ffnen":"Auf Karte verfolgen",()=>{U.pin=h,vn(),$e(h>=8&&h<12?10:4)})}}}}var ui=[],Bu;function Ry(n){let e=fn[n],t=ye?n===5||n===2:n===6,i=[ni(U),Re&&!Re.done.H15?5:3,4,5],r=i[Math.floor(Math.random()*4)],s=[];!ye&&n!==4&&!t&&U.lessons[1]&&s.push("pelt"),ye||s.push(t?"fang":n===4?"feder":"pelt"),(t||Math.random()<(ye?.48:.12))&&s.push("g"+(ye&&n===5?ni(U):r)+(ye?n===5?4:n===2?3:2:t?2:1));let a=Yl(e.position.x,e.position.z,"chest");a.scale.setScalar(.68),Object.assign(a,{contents:s,coins:ye?t?15:5:t?12:3,source:ac(n),area:ye,expires:Date.now()+18e4}),ui.push(a),Jt(a.source+" hinterl\xE4sst Beute. In der N\xE4he F dr\xFCcken.","#ffd28d")}function Tp(n){let e=ui.indexOf(n);e<0||(ui.splice(e,1),it.remove(n),n===Bu&&(Bu=null,Mn===15&&Cn()))}function Ou(){return ui.filter(n=>n.area===ye&&ft(n)<3.5).sort((n,e)=>ft(n)-ft(e))[0]}function wg(){let n=0,e=0;for(let i of[...ui])if(!(i.area!==ye||ft(i)>=3.5||Date.now()>=i.expires)){n++,e+=i.coins;for(let r of i.contents)gn(U,r),Jt("Erhalten "+At[r].name,Yi[At[r].rank]);Tp(i)}if(!n)return rt("Keine Beute in Reichweite");U.coins+=e,vn(),Bi("coin");let t=n+" \xD7 Beute \xB7 "+rr(e);rt(t),Jt(t)}function Ap(n){if(ft(n)>=3.5)return rt("Geh n\xE4her an die Truhe heran");if(U.autoLoot)return wg();Bu=n,$e(15)}function Cy(n,e){let t=Bu;if(!t)return Cn();n("<h3>"+t.source+"</h3><small>Pers\xF6nliche Beute \xB7 Bleibt bis zu 3 Minuten liegen</small>");function i(r){if(!ui.includes(t)||t.area!==ye||ft(t)>=3.5)return Cn();(!r||r==="coins")&&(U.coins+=t.coins,Jt("Erhalten "+rr(t.coins)),t.coins=0);for(let s=t.contents.length-1;s>=0;s--)(!r||t.contents[s]===r)&&Po(t.contents.splice(s,1)[0]);vn(),!t.coins&&!t.contents.length?Tp(t):(Mn=-1,$e(15))}t.coins&&e(zn("TwoCoins")+rr(t.coins),()=>i("coins"));for(let r of t.contents){let s=At[r];e(zn(s.icon,Yi[s.rank])+s.name+" \xB7 "+zl[s.rank],()=>i(r))}e("Alles nehmen",()=>i())}var pa=()=>100+(U.level-1)*25;U.builds??={};function Hu(){return U.builds[U.spec]??={}}function sr(n){return Hu()[n]||0}function Ro(){return 2*(U.level-1)-Object.values(Hu()).reduce((n,e)=>n+e,0)}function Ep(n){return Re&&n<7&&!Nn(U)||Re&&n>=2&&n<7&&!Re.done.H12&&[2,6].includes(n)?!1:n<2||n>=7||sr(n)>0}function Rp(){return+(1.05-.05*Kn(U,ni(U)).rank-.045*sr("tempo")).toFixed(2)}function Cp(n,e=1,t=Kn(U,ni(U))){return Xt(80,Math.round(hi().power*([17,26,21,32][n]+U.power*4+(U.honed?2:0)+sr("power")*3+t.bonus+U.level)*e))}function gp(n=Kn(U,ni(U))){return(Cp(0,1,n)/(1.05-.05*n.rank-.045*sr("tempo"))).toFixed(1)}function Iy(){let n=e=>[e,dn[e][0],dn[e][1],dn[e][5],1];return[[hi().name,n(2),["power","RuneSword","St\xE4rke","+3 Grundschaden je Rang",3],n(6)],["\xDCberleben",n(4),["guard","ChestArmor","Z\xE4higkeit","+20 Lebenspunkte je Rang",3],["ward","ShieldBash","Geh\xE4rtete Platte","\u22121 erlittener Schaden je Rang",3]],["Erkundung",n(3),n(5),["tempo","BootKick","Flinke H\xE4nde","Schnellere Grundangriffe je Rang",3]]]}function Py(n,e,t,i){n.className="talents",e('<div class="points">Stufe '+U.level+" \xB7 "+U.xp+" / "+pa()+" EP &nbsp; \u25C6 &nbsp; "+Ro()+' Punkte \xFCbrig</div><div id="paths"></div>'),Iy().forEach(([r,...s])=>{let a=document.createElement("section");a.innerHTML="<h3>"+r+"</h3>",ce("paths").append(a),s.forEach(([o,l,c,h,d],u)=>{let f=document.createElement("button"),p=Re&&!Re.done.H12&&[2,6].includes(o)||u>0&&!sr(s[u-1][0]),b=sr(o)>=d;f.className=b?"learned":p?"blocked":"",f.disabled=p||b||Ro()<1,f.innerHTML=zn(l)+"<strong>"+c+"</strong><small>"+h+"</small><em>"+(p?Re&&!Re.done.H12&&[2,6].includes(o)?"Nach der Aussage":"Ben\xF6tigt "+s[u-1][2]:d===1?"Taste "+Ny(o)+(b?" \xB7 Gelernt":" \xB7 1 Punkt"):sr(o)+" / "+d+(b?"":" \xB7 1 Punkt"))+"</em>",f.onclick=()=>{if(!Ro()||p||b)return;let g=qt();Hu()[o]=sr(o)+1,Et=Math.round(Et*qt()/g),xa(),i()},a.append(f)})}),e("<small>Jede Stufe bringt zwei Punkte. Lerne einen Rang des vorigen Talents, um das n\xE4chste freizuschalten. Jede Spezialisierung hat eigene Talente.</small>"),!ye&&Object.keys(Hu()).length&&t("Punkte zur\xFCcksetzen",()=>{let r=qt();No=Fo=Io=0,U.builds[U.spec]={},Et=_n(1,Math.round(Et*qt()/r)),xa(),i()})}var dg=2.74;function Dy(n,e,t,i){n.className="sheet",e('<div class="sheetHead"><strong id="sheetName"></strong> \xB7 '+Sg()+" \xB7 Stufe "+U.level+'</div><div class="sheetBody"><div class="doll"><canvas id="model" width="420" height="510"></canvas><small>\u2194 Zum Drehen ziehen</small></div><div id="wear"></div><div id="numbers"></div></div><div id="swap"></div><div class="sheetLinks"></div>'),ce("sheetName").textContent=U.name;let r=ce("model"),s=()=>op(He,r,dg);s(),r.onpointerdown=h=>r.setPointerCapture(h.pointerId),r.onpointermove=h=>{h.buttons&&(dg+=h.movementX*.02,s())};let a=[["Leben",Math.ceil(Et)+" / "+qt()],["Schaden",Nn(U)?Cp(0):"\u2013"],["Angriffszeit",Nn(U)?Rp()+" s":"\u2013"],["Waffen-SPS",Nn(U)?gp():"\u2013"],["Abwehr",U.armor*2+Kn(U,4).bonus+sr("ward")],["Lauftempo","+"+Kn(U,5).bonus+"%"],["Erfahrung",U.xp+" / "+pa()],["Talentpunkte",Ro()],["Geldbeutel",rr(U.coins)]];ce("numbers").innerHTML=a.map(([h,d])=>"<div>"+h+"<strong>"+d+"</strong></div>").join("");let o=h=>{let d=Object.keys(U.bag).map(u=>At[u]).filter(u=>u.type===h.type&&u.id!==h.id);h.type===3&&Re&&h.id!=="leinen"?d.push(At.leinen):h.rank&&d.push(At["g"+h.type+"0"]),ce("swap").innerHTML="<small>"+kl[h.type]+" \xB7 "+(d.length?"Ersatz w\xE4hlen":"Kein Ersatz im Rucksack")+"</small>";for(let u of d){let f=document.createElement("button");f.style.color=Yi[u.rank],f.textContent=u.name+" \xB7 "+(u.type<3?gp(u)+" SPS":"+"+u.bonus+(u.type===5?"% ":" ")+Lg(u)),f.onclick=()=>{ga(u.id),i()},ce("swap").append(f)}};for(let h of vu(U)){let d=document.createElement("button");d.innerHTML=zn(h.icon,Yi[h.rank])+"<span>"+h.name+"<small>"+kl[h.type]+" \xB7 "+zl[h.rank]+"</small></span>",d.style.color=Yi[h.rank],d.dataset.key=h.id,d.onclick=()=>o(h),ce("wear").append(d)}e('<h3>Beutel</h3><small>Zum Ausr\xFCsten auf den passenden Platz ziehen oder rechtsklicken. Zum Ablegen zur\xFCck in den Beutel ziehen.</small><div class="bagGrid pouch"></div>');let l=n.querySelector(".pouch");for(let h of Object.keys(U.bag).concat(U.potions?["potion"]:[])){let d=At[h];if(!d)continue;let u=document.createElement("button");u.dataset.key=h,u.title=d.name+" \xD7 "+En(U,h),u.innerHTML=zn(d.icon,Yi[d.rank]),u.onclick=()=>d.type<6?o(Kn(U,d.type)):$e(1),l.append(u)}l.children.length||(l.textContent="Leerer Beutel"),Bf(n,U,ga,i,rt),o(vu(U)[Re?1:0]);let c=(h,d)=>{let u=document.createElement("button");u.textContent=h,u.onclick=d,n.querySelector(".sheetLinks").append(u)};c("Klassen [H]",()=>$e(9)),c("Rucksack [B]",()=>$e(1)),c("Umbenennen",()=>{ce("swap").innerHTML='<input id="rename" maxlength="14"><button>Namen speichern</button>',ce("rename").value=U.name,ce("rename").focus(),ce("swap").querySelector("button").onclick=()=>{U.name=ce("rename").value.replace(/[^a-zA-Z0-9 ]/g,"").trim()||"Aldric",i()}})}function xp(){return zo.filter(n=>n.visible&&ft(n)<2.9&&(!Uo()||ft(n)<ft(Uo().actor))).sort((n,e)=>ft(n)-ft(e))[0]}var Zu="1234567890-=".split(""),fg=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"];U.hotbar??=Zu.map((n,e)=>e);var wo=-1,fa=[],Ar=[],$l=!1,as=null,_p=0,pg,rs=null,Tg=0,To=localStorage.sound!=="off",is,ma=new Nr(16752460,0,9);it.add(ma);function Ag(){To&&(!is&&window.AudioContext&&(is=new AudioContext),is?.state==="suspended"&&is.resume())}window.addEventListener("keydown",Ag);window.addEventListener("pointerdown",Ag);function Bi(n){if(!is||!To)return;({strike:[142,72],spell:[335,547,860],heal:[523,659,784],coin:[986,1318],level:[392,494,587,784],hurt:[100,56],select:[300]})[n].forEach((t,i)=>{let r=is.createOscillator(),s=is.createGain(),a=is.currentTime+i*(n==="level"?.135:.056);r.type=["strike","hurt"].includes(n)?"sawtooth":"sine",r.frequency.setValueAtTime(t,a),r.frequency.exponentialRampToValueAtTime(t*(n==="strike"?.3:1.04),a+.16),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.041,a+.009),s.gain.exponentialRampToValueAtTime(1e-4,a+.23),r.connect(s),s.connect(is.destination),r.start(a),r.stop(a+.24)})}function Eg(n){let e=fn.indexOf(n);return ye?[3,3,4,4,4,5][e]:e===6?3:e<3?1:2}function Ip(){return Ie<_p||fn.some(n=>n.visible&&n.victim===Ui)}function Ly(){ma.intensity=ma.intensity?0:24,rt(ma.intensity?"Laterne entz\xFCndet":"Laterne gel\xF6scht")}function Rg(){$l=!$l,rt($l?"Gegnernamen an":"Gegnernamen aus")}function Pp(){ce("actions").replaceChildren(),U.hotbar.forEach((n,e)=>{Pg("actions",dn[n],Zu[e],()=>Ds(n),n);let t=ce("actions").lastChild;Re&&(t.hidden=!Ep(n)||!Nn(U)&&n===7&&!U.potions),t.dataset.slot=e,t.draggable=!0,t.ondragstart=i=>{wo=e,i.dataTransfer.setData("text/plain",e),ce("tip").style.display="none"},t.ondragover=i=>i.preventDefault(),t.ondrop=i=>{if(i.preventDefault(),wo<0)return;let r=U.hotbar;[r[wo],r[e]]=[r[e],r[wo]],wo=-1,Pp(),vn()},t.ondragend=()=>wo=-1})}function Ny(n){return Zu[U.hotbar.indexOf(n)]}function Ps(n){as&&(as=null,ce("casting").hidden=!0,n&&rt(n))}function mg(n,e){as={i:n,duration:e,end:Ie+e,enemy:Mt},ce("casting").hidden=!1,ce("castName").textContent=dn[n][1]}function Fy(n){if(!as)return;let{i:e,duration:t,end:i,enemy:r}=as;if(n||da||e===3&&(!r?.visible||r!==Mt))return Ps("Unterbrochen");ce("castFill").style.width=100*Xt(1,1-(i-Ie)/t)+"%",ce("secs").textContent=_n(0,i-Ie).toFixed(1)+"s",Ie>=i&&(Ps(),Ds(e,!1,!0))}function Uy(){let n=Ip();if(ce("player").classList.toggle("combat",n),ce("shade").classList.toggle("critical",Et<qt()*.28),Mt){let i=fa.find(r=>r.id===Mt.victim);ce("victim").textContent=i?"Angriff auf "+(i.id===Ui?"dich":i.name):"Wartet",ce("distance").textContent=Math.round(ft(Mt))+" m",ce("enemyEffects").textContent=Mt.slow>Ie?"Unterk\xFChlt \xB7 "+Math.ceil(Mt.slow-Ie)+"s":Mt.taunt>Ie?"Gereizt \xB7 "+Math.ceil(Mt.taunt-Ie)+"s":""}let e=[[4,No],[5,Fo],[6,Io]].filter(([i,r])=>r>Ie),t=e.map(([i,r])=>i+"-"+Math.ceil(r-Ie)).join();t!==ce("buffs").dataset.signature&&(ce("buffs").dataset.signature=t,ce("buffs").innerHTML=e.map(([i,r])=>'<div title="'+dn[i][1]+'">'+zn(dn[i][0])+"<b>"+Math.ceil(r-Ie)+"</b></div>").join("")),ce("swing").hidden=!Tr||!Mt,ce("swing").style.setProperty("--ready",100*Xt(1,(Ie-Tg)/Rp())+"%");for(let[i,r]of U.hotbar.entries()){let s=ce("actions").children[i],a=_n(Eo[r],r<10?Ql:0)-Ie;s.lastChild.textContent=a>.01?a>=1?Math.ceil(a):a.toFixed(1):"",s.style.setProperty("--cool",Math.round(Xt(1,_n(0,a/_n(.5,dn[r][4])))*360)+"deg"),s.classList.toggle("lit",r===0&&Tr||r===10&&$l||r===11&&ma.intensity>0),s.classList.toggle("far",!!Mt&&r<4&&!(U.spec===5&&[1,2].includes(r))&&ft(Mt)>(r===3?24:hi().range)),s.classList.toggle("spent",wr<dn[r][3]),r===7&&(s.dataset.count=U.potions)}}function zy(n,e,t){if(n("<small>Lade Spieler am Rabenpass ein. Im Umkreis von 30 Metern z\xE4hlen Siege f\xFCr alle Gruppenmitglieder. Jeder erh\xE4lt eigene Beute. Mit /p schreibst du der Gruppe.</small>"),Ar.length&&(n("<h3>Gruppe \xB7 "+Ar.length+" / 5</h3>"),Ar.forEach((i,r)=>{e(zn(br[i.spec].icon)+i.name+" \xB7 "+br[i.spec].name+(i.id===Hi?" \u2713":""),()=>{Dp(r),t()})}),ye?e("Zum Verlies",()=>$e(10)):e("Gruppe verlassen",()=>{Oi({invite:"leave"}),Cn()})),!ye){let i=fa.filter(r=>r.id!==Ui&&!r.group);n("<h3>Spieler am Pass</h3>"),i.length||n("<p>Keine freien Abenteurer in der N\xE4he. Mit J findest du Gef\xE4hrten f\xFCr das Verlies.</p>");for(let r of i)e("Einladen "+r.name+" #"+r.id+" \xB7 "+br[r.spec].name,()=>{Oi({invite:r.id}),Cn()})}e("Liste aktualisieren",t)}function Dp(n){let e=Ar[n];e&&(Hi=Hi===e.id?null:e.id,rt(Hi?"Fokus \xB7 "+e.name:"Automatisch heilen"),Ig(Ar))}function Cg(){let n=Ar.find(t=>t.id===Hi);if(!n)return rt("W\xE4hle zuerst ein Gruppenmitglied");let e=fn[n.aim];if(!e?.visible)return rt("Dein Gef\xE4hrte hat kein Ziel");bi(e)}function ky(n){let e=ce("invitation");clearTimeout(pg),e.hidden=!1,e.firstElementChild.textContent=n+" l\xE4dt dich in eine Gruppe ein.";for(let t of e.querySelectorAll("button"))t.onclick=()=>{Oi({invite:t.dataset.answer}),e.hidden=!0};pg=setTimeout(()=>e.hidden=!0,3e4)}function xa(){let n=[["Eisenhieb","Spalten","Schildprovokation"],["Doppelschnitt","Wirbelwind","Konter"],["Schnellschuss","Pfeilhagel","Durchbohren"],["Eisschuss","Hagelsturm","Frostfalle"],["Glut","Feuersturm","Sonneneruption"],["Sonnenlanze","Heilendes Licht","Zuflucht"]][U.spec];for(let t=0;t<3;t++)dn[t][0]=[["Broadsword","SaberSlash","ShieldBash"],["CrossedSwords","SaberSlash","RuneSword"],["BowArrow","SplitArrows","RuneSword"],["BowArrow","SplitArrows","FrozenArrow"],["WizardStaff","MagicSwirl","Fireball"],["WizardStaff","Healing","WingedShield"]][U.spec][t],dn[t][1]=n[t],dn[t][2]=[hi().color,U.spec===5?"#27ac77":"#ce6830",hi().color][t],dn[t][5]=[hi().range+" m \xB7 Beginnt den automatischen Angriff.",U.spec===5?"Heilt dein Ziel oder den schwersten Verwundeten um 62 LP.":"Trifft Gegner im Umkreis von 6 m um dein Ziel.",hi().blurb][t];let e=[["Letzte Bastion","Blockt 10 s lang fast allen Schaden und heilt 40 LP.","WingedShield"],["Klingenrausch","8 s lang doppelter Schaden und schnellere Hiebe.","CrossedSwords"],["Adlerauge","8 s lang doppelter Schaden und k\xFCrzere Abklingzeiten.","BowArrow"],["Wintersturm","8 s lang doppelter Schaden und Sprint.","FrozenArrow"],["Inferno","8 s lang doppelter Schaden und volles Mana.","Fireball"],["Strahlenkranz","Heilt nahe Verb\xFCndete und f\xFCllt Mana auf.","Healing"]][U.spec];dn[6][0]=e[2],dn[6][1]=e[0],dn[6][5]=e[1],dn[0][4]=Rp(),dn[2][5]=["Provoziert 6,5 s lang und sch\xFCtzt dich 3 s lang.","Trifft und sch\xFCtzt dich 3 s lang.","Durchbohrt ein Ziel in bis zu 27 m Entfernung.","Verlangsamt einen Gegner f\xFCr 6 s.","Trifft einen Gegner in bis zu 21 m Entfernung.","Heilt nahe Verb\xFCndete um 32 LP."][U.spec],dn[3][1]=["Glutblitz","Flammenmesser","Feuerpfeil","Frostfeuer","Meteorsplitter","Morgenfunke"][U.spec],ce("tip").style.display="none",Pp(),document.querySelector(".caption small").textContent=Sg(),ce("portrait").innerHTML=zn(Nn(U)?U.spec===0?"VisoredHelm":hi().icon:"FurShirt")}function By(n){if(Re&&!Re.done.H12)return rt("Die Spezialisierung folgt nach der Aussage.");if(ye)return $e(10);let e=qt();No=Fo=Io=0,Ps(),rs=null,U.spec=n,Et=Math.round(Et/e*qt());let t=He;t.dispose?.(),He=Ku(n,U.gear.join("")),He.position.copy(t.position),it.remove(t),bi(null),xa(),vn(),Cn(),rt(hi().name+" \xB7 "+hi().role)}var rc=dm(it),Gr=!1,sc=0;function Yu(){return!!ye&&!!Br[Fn]&&!Gr&&ft(rc.root)<2.95}function Lp(){Yu()?Oi({operate:Fn}):rt("Geh n\xE4her an das Handrad.")}function gg(n,e){Gr=!1,sc=0,Ns&&(Ns.visible=!1),Ps(),rs=null,ce("invitation").hidden=!0,Ar=[],fa=[],ce("party").dataset.hash="",ye=n,Fn=e,Hi=null,bi(null),Cn(),sg(!!n);for(let t of ui)t.visible=t.area===n;n&&!cp&&(cp=[0,0,4,1,1,0].map((t,i)=>{let r=ha(3347511,t,"000000",{npc:"gegner",stage:4,armed:!0});return r.scale.setScalar(i===5?2.16:i===2?1.77:1.26),r.rotation.y=Is,r.title=document.createElement("div"),r.title.className="tag foe",ce("labels").append(r.title),tr(r,0,1.82,-.24,.68,16716322),r})),fn.forEach(t=>{t.visible=!1,t.title&&(t.title.style.display="none")}),fn=n?cp:Mg,fn.forEach(t=>{t.visible=!1,t.to=null});for(let t of Sr.values())t.dispose?.(),it.remove(t),t.tag.remove();Sr.clear(),Un.visible=!n,ir.visible=!1,document.querySelector(".orn").textContent=n?"Der versunkene Chor":"Rabenpass",ce("region").textContent=n?"Gruppe \xB7 "+n:"Die Aschenmark",ce("party").replaceChildren(),Si=ki=0,Co=n?.16:.12,ar(He,0,5),vn(),Jt(n?"Im versunkenen Chor \xB7 "+n:"Zur\xFCck am Rabenpass.","#ffcb78")}function Ig(n){let e=ce("party"),t=n.map(i=>[i.id,i.hp,i.max,i.spec,i.name,Hi].join()).join("|");if(e.dataset.hash!==t){e.dataset.hash=t,e.replaceChildren();for(let i of n){let r=document.createElement("button");r.className=Hi===i.id?"chosen":"",r.innerHTML=zn(br[i.spec].icon)+"<span></span><small></small>",r.querySelector("span").textContent=i.name+(i.id<0?" \xB7 KI":i.id===Ui?" \xB7 Du":""),r.querySelector("small").textContent=i.hp+" / "+i.max,r.style.setProperty("--life",i.hp/i.max*100+"%"),r.title="Fokus "+i.name+" \xB7 F"+(n.indexOf(i)+2),r.onclick=()=>Dp(Ar.findIndex(s=>s.id===i.id)),r.oncontextmenu=s=>{s.preventDefault(),Hi=i.id,Cg()},e.append(r)}}}var ir=new Ht(new Xs(4,48),new cn({transparent:!0,opacity:.49,color:16720401,side:sn}));ir.rotation.x=-Is/2;ir.visible=!1;it.add(ir);(Re||U.spec||U.gear.some(Boolean)||He.setLook)&&(He.dispose?.(),it.remove(He),He=Ku(U.spec,U.gear.join("")),ar(He,0,Re&&!Re.cover?15:Re&&Re.carry?12:5));var dn=[["Broadsword","Eisenhieb","#658ead",0,.8,"Trifft einen nahen Gegner und startet den automatischen Angriff."],["SaberSlash","Spalten","#f1691c",12,3,"Trifft alle Gegner in 4 m Entfernung."],["ShieldBash","Schildsto\xDF","#3677cc",10,4,"Trifft einen Gegner und sch\xFCtzt dich f\xFCr 3 s."],["Fireball","Glutblitz","#ec3713",18,2,"Schleudert Feuer bis zu 24 m weit."],["WingedShield","Bollwerk","#ba8220",15,12,"Verringert erlittenen Schaden 7 s lang."],["BootKick","Windschritt","#26aa86",8,9,"Verdoppelt das Lauftempo f\xFCr 5 s."],["WolfHowl","Schlachtruf","#9453ba",15,15,"Verdoppelt den Angriffsschaden f\xFCr 8 s."],["HealthPotion","Heiltrank","#ac1326",0,6,"Heilt 70 Lebenspunkte."],["HandBandage","Verband","#3d8b63",0,30,"Bleib au\xDFerhalb des Kampfes 2,5 s stehen, um 55 % Leben zu regenerieren."],["ForestCamp","Heimkehr","#635dba",0,60,"Bleib au\xDFerhalb des Kampfes 4 s stehen, um zum Rabenpass zur\xFCckzukehren."],["Compass","Gegnernamen","#7c573c",0,0,"Blendet Gegnernamen ein oder aus. Auch mit V."],["OldLantern","Reiselaterne","#bf7224",0,0,"Erhellt die Umgebung."]],Gu=[["VisoredHelm","Charakter","C"],["ShoulderBag","Rucksack","B"],["SpellBook","Talente","M"],["ScrollUnfurled","Tagebuch","L"],["TreasureMap","Karte","\u21E7M"],["Cog","Spielmen\xFC","Esc"]],Oy=0;function zn(n,e="#e1be7e"){let t="grad"+Oy++;return'<svg viewBox="0 0 512 512"><linearGradient id="'+t+'" x2=".42" y2="1"><stop stop-color="#fffce8"/><stop offset=".51" stop-color="'+e+'"/><stop offset="1" stop-color="#786047"/></linearGradient><path fill="url(#'+t+')" d="'+ug[n]+'"/></svg>'}ce("portrait").innerHTML=zn("VisoredHelm","#c7cad0");function Pg(n,e,t,i,r){let[s,a,o,l,c,h]=e,d=document.createElement("button");d.ariaLabel=a,d.innerHTML=zn(s,n==="actions"?"#ffebc1":void 0)+"<kbd>"+t+"</kbd><span></span>",n==="actions"&&(d.className="skill",d.style.setProperty("--tone",o)),n==="actions"&&!Ep(r)&&(a+=" \xB7 Gesperrt [M]",d.classList.add("sealed"),d.title=a+" \xB7 Unter Talente lernen [M]",i=()=>$e(2)),d.onclick=i,d.onmouseenter=()=>{let u=ce("tip");u.innerHTML="<strong>"+a+"</strong>"+(h?"<br>"+l+" Mana \xB7 "+c+"s Abklingzeit<br><small>"+h+"</small>":""),u.style.display="block";let f=Hy();u.style.left=Xt((d.getBoundingClientRect().x+10)/f,innerWidth/f-u.offsetWidth-12)+"px"},d.onmouseleave=()=>ce("tip").style.display="none",ce(n).append(d)}function Hy(){return ce("hud").getBoundingClientRect().width/ce("hud").offsetWidth}xa();Gu.forEach(([n,e,t],i)=>Pg("menus",[n,e],t,()=>$e(i)));var qt=()=>(U.spec===0?200:120)+U.level*20+(U.elixir?20:0)+(U.route==="watch"?15:0)+U.armor*25+sr("guard")*20+Kn(U,3).bonus,Et=qt(),wr=100;function Lo(n,e,t){let i=ce(n);i.style.setProperty("--p",100*e/t+"%"),i.textContent=Math.floor(e)+" / "+t}function Dg(){ce("name").textContent=U.name,ce("level").textContent=U.level,ce("xp").textContent=U.xp+" / "+pa()+" EP"+(Ro()?" \xB7 "+Ro()+" Punkte [M]":""),Lo("hp",Et,qt()),Lo("mana",wr,100),ce("xp").style.setProperty("--p",100*U.xp/pa()+"%")}Dg();var Gy=ce("map").getContext("2d"),_a=document.createElement("div");_a.className="tag";_a.innerHTML="<b>!</b>W\xE4chter Elric";ce("labels").append(_a);function Ao(n,e,t){let i=e.position.clone();i.y+=t,i.project(un),n.style.display=i.z>1||i.z<0?"none":"block",n.style.left=(i.x+1)*50+"%",n.style.top=(1-i.y)*50+"%"}var Si=0,Co=Re?.095:.12,jl=Re?6.35:7.65;function Vy(){let n=He.position.clone();if(n.y+=1.36+Xt(1,jl/6)*.68,un.position.copy(n).add(new X(Mr(Si)*Rs(Co),Mr(Co),Rs(Si)*Rs(Co)).multiplyScalar(jl)),!ye){let e=un.position.clone().sub(n).normalize();for(let t=.8;t<jl;t+=.22)if(Zl(n.x+t*e.x,n.z+t*e.z)){un.position.copy(n).addScaledVector(e,Math.max(.5,t-.28));break}}un.position.y=_n(un.position.y,bn(un.position.x,un.position.z)+.6),ye&&(un.position.x=_n(-10.6,Xt(10.6,un.position.x))),un.lookAt(n),un.updateMatrixWorld(),Ao(_a,Un,2.24)}function Lg(n){return{damage:"Schaden",health:"Leben",defense:"Abwehr",speed:"Lauftempo"}[n.stat]}var zu=[[],[]],Vu=0;function Jt(n,e="#efe2c9",t=0){let i=document.createElement("div");i.textContent=n,i.style.color=e,zu[t].push(i),zu[t].length>70&&zu[t].shift(),Ng()}function Ng(){ce("lines").replaceChildren(...zu[Vu]),ce("lines").scrollTop=99999,Array.from(ce("tabs").children).forEach((n,e)=>n.className=e===Vu?"active":"")}Array.from(ce("tabs").children).forEach((n,e)=>n.onclick=()=>{Vu=e,Ng()});var xg;function rt(n){clearTimeout(xg),ce("notice").textContent=n,xg=setTimeout(()=>ce("notice").textContent="",2300)}function vn(){Dg(),Ty(),window.storeHero(U)}vn();Jt("Willkommen in der Aschenmark.","#ffd47d");Jt("Umschalt + M \xF6ffnet die Karte mit den Lehrmeistern.","#b6d6a0");Jt(Re?"Mit F interagieren \xB7 L \xF6ffnet dein Tagebuch.":"Freies Spiel \xB7 Die achte Marke \xFCber die Charakterauswahl beginnen.");var ft=n=>vi(He.position.x-n.position.x,He.position.z-n.position.z),Mt=null,Tr=!1,Ie=0,vp=-1,No=0,Fo=0,Io=0,Ql=0,Eo=dn.map(()=>0),ec,Ui,Sr=new Map,tc=[],ac=n=>ye?["Chorwache","Chorwache","Bruder Veyr","Aschew\xE4chter","Aschew\xE4chter","F\xFCrst Malrec"][n]:n===6?"Schwarzfang":n===4?"Rostl\xE4ufer":"Waldwolf";function Wu(n,e){for(U.coins+=e,U.xp+=n,Jt("Erhalten "+n+" EP"+(e?" und "+rr(e):"")+".","#b7abff");U.xp>=pa()&&U.level<qf(Re);)U.xp-=pa(),U.level++,Bi("level"),Et=qt(),rt("Stufe "+U.level+" \u2022 2 neue Talentpunkte"),Jt("Mit M \xF6ffnest du die Talente.","#ffce64");Re&&U.level>=qf(Re)&&(U.xp=Xt(U.xp,pa()-1)),vn()}function bi(n){if(Mt=n,Tr=!1,rs=null,as?.i===3&&Ps(),ce("target").innerHTML="",!n)return;Bi("select");let e=fn.indexOf(n);ce("target").innerHTML='<div class="frame"><div class="caption"><strong>'+ac(e)+'</strong><small id="distance"></small></div><div class="bar" id="enemyHP"></div><div id="victim"></div></div><div id="foeIcon">'+zn(ye?"VisoredHelm":e===4?"BowArrow":"WolfHead","#e7b6a0")+'</div><b id="foeLevel">'+Eg(n)+'</b><small id="enemyEffects"></small>',Lo("enemyHP",n.hp,n.max)}function Xu(){function n(e){let t=e.position.x-He.position.x,i=e.position.z-He.position.z,r=-(t*Mr(Si)+i*Rs(Si))/_n(.01,ft(e));return ft(e)+(r<.15?35:0)-(e.victim===Ui?9:0)}return fn.filter(e=>e.visible&&ft(e)<34).sort((e,t)=>n(e)-n(t))}function Oi(n){ec?.readyState===1&&ec.send(JSON.stringify(n))}function hp(n,e){let t=document.createElement("div");t.className="tag hit",t.textContent=e,ce("labels").append(t),Ao(t,n,1.5),setTimeout(()=>t.remove(),900)}function Fg(){ec=new WebSocket(location.origin.replace(/^http/,"ws")),ec.onclose=()=>{ye&&gg("",0),Jt("Verbindung zum Rabenpass wird aufgebaut \u2026"),setTimeout(Fg,1800)},ec.onmessage=({data:n})=>{let e=JSON.parse(n);if(e.id&&(Ui=e.id),e.invite&&ky(e.invite),e.chat&&Jt(e.chat,"#c7e9ef"),e.error)if(Jt(e.error),Mn===10){let t=ce("panel").querySelector(".error")||document.createElement("p");t.className="error",t.textContent=e.error,ce("panel").prepend(t)}else rt(e.error);if(e.zone!==void 0&&gg(e.zone,e.wave),e.heal&&(Bi("heal"),Et=Xt(qt(),Et+e.heal)),e.mend){let t=e.mend===Ui?He:Sr.get(e.mend);t&&(hp(t,"+"+e.amount),tc.push({start:Ie,dest:t,origin:t.position.clone(),sprite:tr(it,0,0,0,3.8,4521864)}))}if(e.operated!==void 0&&ye){Gr=!0,Bi("spell");let t=Br[e.operated];Jt(e.operator+" \xB7 "+t.name+" \xB7 "+t.effect,"#98e2ca"),rt(t.effect)}if(e.cleared&&(Gr=!1,sc=0,Fn=e.cleared,vn(),rt(Mp[Fn]),Fn===4&&(Xf(Re,"dungeon"),Wu(95,40),Jt("Der Chor ist befreit! Mit J verlassen."))),e.mobs){Fn=e.wave,Gr=!!e.leverUsed,sc=e.effectMs||0,fa=e.players;let t=fa.find(i=>i.id===Ui);Ar=ye?fa:t?.group?fa.filter(i=>i.group===t.group):[],Hi&&!Ar.some(i=>i.id===Hi)&&(Hi=null),Ig(Ar),ir.visible=!!e.blast,e.blast&&(ir.position.set(e.blast.x,.096,e.blast.z),ir.userData.deadline=Ie+(e.blast.left??Math.max(0,e.blast.end-Date.now()))/1e3),e.mobs.forEach(({x:i,z:r,h:s,id:a,max:o,wave:l,victim:c,tauntLeft:h,slowLeft:d})=>{let u=fn[a];u.victim=c,u.taunt=Ie+h/1e3,u.slow=Ie+d/1e3,u.visible=s>0&&Fn===l,u.max=o,u.hp=s,!u.visible&&Mt===u&&bi(null),Mt===u&&Lo("enemyHP",s,o),(!u.to||vi(u.position.x-i,u.position.z-r)>6)&&ar(u,i,r),u.to={x:i,z:r}});for(let[i,r]of Sr)e.players.some(s=>s.id===i)||(r.dispose?.(),it.remove(r),r.tag.remove(),Sr.delete(i));for(let i of e.players)if(i.id!==Ui){let r=Sr.get(i.id);if((!r||r.spec!==i.spec||r.gear!==i.gear)&&(r&&(r.dispose?.(),it.remove(r),r.tag.remove()),r=Ku(i.spec,i.gear,i.look??{stage:4,armed:!0}),r.gear=i.gear,r.spec=i.spec,r.tag=document.createElement("div"),r.tag.className="tag",r.tag.style.color="#87d5ff",ce("labels").append(r.tag),Sr.set(i.id,r),ar(r,i.x,i.z)),i.look){let s=JSON.stringify(i.look);s!==r.lookKey&&(r.setLook?.(i.look),r.lookKey=s)}r.visible=i.hp>0,r.tag.style.display=r.visible?"block":"none",r.tag.textContent=i.name+(i.id<0?" \xB7 KI":" \xB7 "+(i.look?.armed===!1?"Durchreisender":br[i.spec].name)),r.to=i}}if(e.damage){let t=fn[e.mob];hp(t,e.damage),e.source===Ui&&(_p=Ie+4,Bi(e.skill===3||U.spec>=4?"spell":"strike")),e.source===Ui&&Jt(dn[e.skill][1]+" trifft "+ac(e.mob)+" f\xFCr "+e.damage+".","#ffe4a8",1);let i=e.source===Ui?He:Sr.get(e.source);i&&(i.attack=Ie,tc.push({start:Ie,dest:t,origin:i.position.clone(),sprite:tr(it,0,0,0,e.skill===3?2.3:1.25,[16768162,16746564,12844936,5623039,13850879,16772770][i===He?U.spec:i.spec])}))}if(e.hurt){_p=Ie+4,as?.i>=8&&Ps("Unterbrochen"),Bi("hurt");let t=Math.max(1,Math.round((e.hurt-sr("ward")-U.armor*2-Kn(U,4).bonus)*(Ie<No?.22:1)));Et-=t,Jt("Erlittener Schaden "+t+" Schaden.","#ff8877",1),hp(He,"\u2212"+t),Et<=0&&(Ps(),rs=null,Et=qt(),wr=100,ar(He,0,5),Si=ki=0,bi(null),Cn(),rt("Am Eingang wiederbelebt"),Ls.clear(),ss=!1)}e.kill!==void 0&&(ye||Nn(U))&&(Ry(e.kill),ye?Jl([8,8,9,10,10,11][e.kill]):e.kill===6?Jl(13):e.kill!==4&&(Jl(7),Jl(12)),!ye&&e.kill!==4&&Xf(Re,e.kill===6?"boss":"wolf"),Jt(ac(e.kill)+" besiegt.","#f9ce79"),Wu(ye?12:e.kill===6?55:22,0))}}Fg();function Ds(n,e=!1,t=!1){if(Re&&n<7&&!Nn(U)){Tr=!1,e||rt("Die erste Waffe erh\xE4ltst du am \xDCbungsplatz im zweiten Kapitel.");return}if(n===10)return Rg();if(n===11)return Ly();if(as)return;if(n>=8&&!t)return Ip()?rt("Im Kampf nicht verf\xFCgbar"):Ie<Eo[n]?rt("Noch nicht bereit"):n===8&&Et>=qt()?rt("Du bist bereits gesund"):n===9&&ye?rt("Verlasse das Verlies mit J"):(Tr=!1,ss=!1,mg(n,n===8?2.5:4));if(n===8&&t&&(Et=Xt(qt(),Et+Math.ceil(qt()*.55)),Bi("heal")),n===9&&t&&(ar(He,0,5),Si=ki=0,bi(null),Bi("spell")),!Ep(n))return rt("Lerne diese F\xE4higkeit unter Talente [M]");n===0&&!e&&(Mt||bi(Xu()[0]),Mt&&(Tr=!0));let[,i,,r]=dn[n],s=a=>{e||rt(a)};if(!t&&(Ie<Eo[n]||Ie<Ql)){if(!e&&_n(Eo[n],Ql)-Ie<=.4){rs={i:n,until:Ie+.51};return}return s("Noch nicht bereit")}if(wr<r)return s("Zu wenig Mana");if(U.spec===5&&(n===1||n===2))Oi({mend:n,focus:Hi}),vp=Ie;else if(n<4){let a=Xu();if((!Mt||n===1&&hi().range===4)&&bi(a[0]),!Mt)return s("Kein Gegner in der N\xE4he");if(ft(Mt)>(n===3?24:hi().range))return s("Au\xDFer Reichweite");if(n===3&&!t)return mg(n,1.3);let o=Cp(n,Ie<Io?2:1);n===0&&(Tg=Ie),!Ls.size&&!yi&&(ki=Math.atan2(He.position.x-Mt.position.x,He.position.z-Mt.position.z)),Oi({id:fn.indexOf(Mt),dmg:o,skill:n}),vp=Ie,Tr=!0}if((n===2&&U.spec<2||n===4)&&(No=Ie+(n===2?3:7)),n===5&&(Fo=Ie+5),n===6&&(U.spec?U.spec===5?(Oi({mend:2}),wr=100+r):(Io=Ie+8,U.spec===3&&(Fo=Ie+8),U.spec===4&&(wr=100+r)):(No=Ie+10,Et=Xt(qt(),Et+40))),n===7){if(!U.potions)return s("Kaufe Heiltr\xE4nke bei Bram oder Lysa");if(Et>=qt())return s("Du bist bereits gesund");U.potions--,Et=Xt(qt(),Et+70),vn()}n>=4&&rt(i),Eo[n]=Ie+dn[n][4]*(Ie<Io&&[1,2].includes(U.spec)&&n<4?.72:1),Ql=Ie+.5,wr-=r}var ua,nr;function Wy(){if(ua)return ua;ua=document.createElement("canvas"),ua.width=1400,ua.height=1680;let n=ua.getContext("2d"),e=553,t=()=>(e=e*16807%2147483647)/2147483647;n.setTransform(14,0,0,14,700,980),n.fillStyle="#dab779",n.fillRect(-50,-70,100,120);function i(o,l,c,h){n.beginPath();for(let[d,u]of o)n.lineTo(d,u);h&&(n.closePath(),n.fillStyle=h,n.fill()),n.lineWidth=c,n.strokeStyle=l,n.stroke()}let r="#56371d";for(let o=0;o<90;o++){let l=t()*63-31,c=t()*86-55,h=t()*10+3,d=n.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,o%2?"#8b622147":"#ffefab42"),d.addColorStop(1,"#e3bf8300"),n.fillStyle=d,n.fillRect(l-h,c-h,2*h,2*h)}for(let o=-60;o<33;o+=2.9)for(let l of[-1,1])for(let c=0;c<5;c++){let h=l*(21+4*c+1.9*Mr(o*.29)+t()*4),d=o+t()*2,u=3+t()*5;i([[h-4,d],[h-1.6,d-u*.57],[h,d-u],[h+1,d-u*.58],[h+1.5,d-u*.64],[h+4,d]],"#74512e",.18,"#c49e60");for(let f=.1;f<.97;f+=.09)i([[h+f*2,d-u+u*f],[h+f*3+.4,d-u+u*f+.8]],r,.08)}for(let o=0;o<900;o++){let l=t()*45-22,c=t()*85-55;if(Math.abs(l)<6+t()*5||Math.hypot((l+16)/9,(c+22)/10)<1||Math.abs(l)<15&&c>-14)continue;let h=.65+t()*1.1;i([[l-.6,c],[l,c-h],[l+.6,c],[l,c-.16]],"#594827",.095,o%3?"#868039":"#a8964b")}if(!kt){for(let o=0;o<4;o++){let l=[];for(let c=0;c<83;c++){let h=c/13,d=1.03-o*.049+.038*Rs(7*h)+.014*Mr(22*h);l.push([-16+7*d*Rs(h),-22+8*d*Mr(h)])}i(l,o?"#f8eab46b":"#564329",o?.1:.22,o?null:"#568486")}i([[-13,-19],[-8,-19]],r,.6)}let s=[[],[[-1,4],[-5,4],[-6,0],[-5,-6],[-5,-14],[-8,-19],[-7,-25],[-11,-30],[-5,-35],[er(-38),-38]],[[1,4],[5,4],[6,-4],[5,-12],[12,-16],[9,-19],[6,-27],[er(-30),-30]],[[0,5],[5,10],[4,14],[0,17],[-4,12],[-5,9],[0,5]]];for(let o=-49;o<28;o+=.4)s[0].push([er(o),o]);for(let[o,l]of s.entries())n.lineJoin="round",i(l,r,o?.91:1.75),i(l,"#ecd295",o?.62:1.33);function a(o,l,c,h){n.fillStyle="#4a3019",n.fillRect(o-c/2,l-h/2,c,h),n.fillStyle="#ab562c",n.fillRect(o-c/2+.24,l-h/2+.24,c-.48,h-.48),n.fillStyle="#75391c",n.fillRect(o-c/2+.24,l,c-.48,h/2-.24)}for(let o of[-1,1]){for(let l of[-10,10,17,23])a(10*o,l,5,4);a(5*o,3.55,3,2),a(6*o,-29,1.9,2.4)}a(0,-49,17,5);for(let o of[-9,-3,3,9])a(o,-47,3,3);for(let o=0;o<55e3;o++)n.fillStyle=o%2?"#3e2d1533":"#fff7c337",n.fillRect(t()*84-42,t()*90-60,.03+t()*.23,.09);return ua}function up(n,e,t,i,r=2.2){n.font="bold "+r+"px Georgia",n.textAlign="center",n.lineWidth=.52,n.strokeStyle="#f1dba4",n.fillStyle="#382514",n.strokeText(e,t,i),n.fillText(e,t,i)}function Xy(n,e,t){n.className="atlas",e('<canvas id="big" width="1200" height="1200"></canvas><small>\u25B2 Standort &nbsp; \u25C6 Lehrmeister &nbsp; \u25CF Gegner &nbsp; \u25A0 Auftragsziel<br>Klicke auf die Karte, um einen Wegpunkt zu setzen.</small>');let i=ce("big"),r=()=>Np(i.getContext("2d"),!0);i.onclick=s=>{let a=i.getBoundingClientRect();nr={x:_n(-19,Xt(19,((s.clientX-a.left)/a.width-.5)*300/3.8)),z:_n(-44,Xt(17,((s.clientY-a.top)/a.height-.5)*300/3.8-15))},r()},t("Wegpunkt entfernen",()=>{nr=null,r()}),r()}function Np(n,e=!1){let t=e?3.8:5.7,i=e?0:He.position.x,r=e?-15:He.position.z;if(n.save(),e&&n.scale(4,4),n.fillStyle="#594d31",n.fillRect(0,0,300,300),n.translate(150-i*t,150-r*t),n.scale(t,t),ye||n.drawImage(Wy(),-50,-70,100,120),ye){n.fillStyle="#151426",n.fillRect(-60,-65,120,125),n.fillStyle="#565066",n.fillRect(-9,-47,18,59),n.fillStyle="#833849",n.fillRect(-2,-47,4,59);let s=Br[Fn];s&&!Gr&&(n.strokeStyle="#95ffe6",n.lineWidth=.55,n.beginPath(),n.arc(s.x,s.z,1.2,0,Math.PI*2),n.stroke())}else for(let s of zo)if(s.visible){let a=s.job===pp()?1.65:.79;n.fillStyle=s.job===pp()?"#9cffff":"#eee0ae",n.fillRect(s.position.x-a,s.position.z-a,2*a,2*a)}for(let s of ui)s.area===ye&&(n.fillStyle="#ff9a28",n.fillRect(s.position.x-.72,s.position.z-.72,1.44,1.44));for(let s of[...fn,...Sr.values(),Un])s.visible&&(n.fillStyle=s===Un?"#ffcd31":fn.includes(s)?"#d94022":"#82c8ff",n.strokeStyle="#301b11",n.lineWidth=.27,n.beginPath(),n.arc(s.position.x,s.position.z,s===Un?1.31:s===fn[6]?1.45:.84,0,7),n.fill(),n.stroke());if(!ye)for(let{actor:s}of Vi)n.fillStyle="#ffd979",n.font="bold 4px Georgia",n.textAlign="center",n.fillText("\xA4",s.position.x,s.position.z+1);if(!ye){if(e){for(let[s,a,o,l]of[["RABENFESTE",0,-51,2.7],["Nordbogen",1,-32],["Wolfswald",14,-23],["Marktplatz",.5,8],["S\xFCdtor",0,20],["Osthang",17,-12],["Bram",-9,4],["Lysa",9,4],["Elric",-5,-3],["N",30,-45,3.2]])up(n,s,a,o,l);up(n,kt?"Westhang":"Spiegelsee",-16,-23);for(let s=0;s<8;s++){let a=s*Is/4;n.save(),n.translate(30,-39),n.rotate(a),n.beginPath(),n.moveTo(-.55,0),n.lineTo(0,s%2?2:4),n.lineTo(.55,0),n.fillStyle="#5c3921",n.fill(),n.restore()}}for(let s of Gi){let{x:a,z:o}=s.actor.position;n.fillStyle="#214937",n.strokeStyle="#f9d697",n.lineWidth=.24,n.beginPath(),n.moveTo(a,o-1.25),n.lineTo(a+.9,o),n.lineTo(a,o+1.25),n.lineTo(a-.9,o),n.closePath(),n.fill(),n.stroke(),e&&up(n,s.name,a+(a<0?-4:4),o+.5)}if(ri?.point){let[s,a]=ri.point,o=e?1:Math.min(1,21/Math.max(.1,vi(s-i,a-r)));n.save(),n.translate(i+(s-i)*o,r+(a-r)*o),n.rotate(Is/4),n.fillStyle="#ffdf84",n.strokeStyle="#452808",n.lineWidth=.42,n.fillRect(-1.25,-1.25,2.5,2.5),n.strokeRect(-1.25,-1.25,2.5,2.5),n.restore()}if(nr){let s=nr.x-i,a=nr.z-r,o=e?1:Xt(1,22/_n(.1,vi(s,a)));n.lineWidth=.55,n.strokeStyle="#9f1612",n.beginPath();for(let l of[-1,1])n.moveTo(i+s*o-1.4,r+a*o-l*1.4),n.lineTo(i+s*o+1.4,r+a*o+l*1.4);n.stroke()}}n.strokeStyle="#33200d",n.lineWidth=.32,n.translate(He.position.x,He.position.z),n.rotate(-Si),n.fillStyle="white",n.beginPath(),n.moveTo(0,-3),n.lineTo(2,2),n.lineTo(0,1.3),n.lineTo(-2,2),n.closePath(),n.fill(),n.stroke(),n.restore()}var Mn=-1,Ls=new Set,ss=!1,yi=0,yp=!1,da=0,bp=0;function Cn(){Mn=-1,ce("panel").hidden=!0}function $e(n){if(ce("panel").scrollTop=0,ce("tip").style.display="none",Mn===n)return Cn();Mn=n,Ls.clear(),ss=!1,yi=0;let e=ce("panel");e.hidden=!1,e.className=n===9?"specializations":"",e.innerHTML="<h2>"+(Gu[n]?.[1]||["W\xE4chter Elric","Tastenbelegung","Spielst\xE4nde","Klassen","Verlies",...Vi.map(s=>s.name),"Bram","Lysa","Beute","Freunde und Gruppe",...Gi.map(s=>s.name+" \xB7 "+s.title),"Die achte Marke",ns?.title][n-6])+'</h2><button class="close">\xD7</button>',e.querySelector("button").onclick=Cn;function t(s){e.insertAdjacentHTML("beforeend",s)}function i(s,a){let o=document.createElement("button");o.innerHTML=s,o.onclick=a,e.append(o)}function r(){vn(),Mn=-1,$e(n)}if(n===20||n===21){if(e.classList.add("storyPanel"),n===20)return ri.panel(t,i);let s=ns.line.split(`
`);s.forEach((a,o)=>{o===2&&t("<h3>Beim ersten Schnee</h3>"),t("<p>"+a+"</p>")}),s.length>1&&t("<strong>Die achte Marke \xB7 17 von 17</strong><p>Im Tagebuch [L] findest du den Ausgang deiner Reise und offene Nebengeschichten.</p>"),ns.earned&&t('<div class="wages">'+ns.earned+"</div>"),ns.item&&i("Anziehen \xB7 "+At[ns.item].name,()=>{ga(ns.item),He.action?.("dress"),Cn()}),i(ns.item?"Im Rucksack lassen":"Weiter",Cn);return}if(n===16)return zy(t,i,r);if(n===1||n===11||n===12)return Ky(e,n-11);if(n===2&&Re&&!Nn(U)){t("<p>Spare deine Punkte f\xFCr die Waffenprobe im zweiten Kapitel. Danach kannst du hier deine ersten Talente erlernen.</p>"),i("Tagebuch [L]",()=>$e(3));return}if(n===9){if(Re&&!Re.done.H12){t("<p>Du w\xE4hlst deine erste Waffe im zweiten Kapitel am \xDCbungsplatz. Nach \u201EAussage gegen Aussage\u201C sind alle sechs Spezialisierungen der Aschenwacht verf\xFCgbar.</p>");for(let s of br)t("<p><strong>"+s.name+" \xB7 "+s.role+"</strong><br>"+s.blurb+"</p>");return}t('<div class="faction">Die Aschenwacht</div><p>W\xE4hle am Rabenpass eine Spezialisierung. Stufe, Ausr\xFCstung und Talentpunkte bleiben erhalten.</p><div id="choices"></div>'),br.forEach((s,a)=>{let o=document.createElement("button");o.style.setProperty("--hue",s.color),o.className=U.spec===a?"picked":"",o.innerHTML="<div>"+zn(a===0?"VisoredHelm":s.icon)+"</div><small>"+s.order+" \xB7 "+s.role+"</small><strong>"+s.name+(U.spec===a?" \u2713":"")+"</strong><span>"+s.blurb+"</span>",o.onclick=()=>By(a),ce("choices").append(o)}),ye&&t("<small>Kehre f\xFCr den Klassenwechsel zum Rabenpass zur\xFCck.</small>")}if(n===10){if(Re&&!ye&&!Re.open.H16&&!Re.done.H16){t("<h3>Der versunkene Chor</h3><p>Im sechsten Kapitel \xF6ffnet Lysa die Kammer f\xFCr f\xFCnf Abenteurer. Nimm bei ihr den Auftrag zum Chor an.</p>"),i("Zum Tagebuch",()=>$e(3));return}[8,9,10,11].some(s=>Sn(s)==="available")&&!ye&&t("<small>Elric vergibt Auftr\xE4ge f\xFCr das Verlies. Nimm sie vor dem Betreten an.</small>"),t("<h3>Der versunkene Chor</h3>F\xFCnf Abenteurer \xB7 Vier K\xE4mpfe<p>Bezwinge die Wachen und F\xFCrst Malrec. Verlasse die roten Kreise, bevor sie explodieren.</p>"),ye?(Br[Fn]&&t("<h3>"+Br[Fn].name+"</h3><p>"+Br[Fn].effect+"</p><small>Einmal pro Gruppe \xB7 Am Handrad F dr\xFCcken</small>"),t("Gruppencode <b>"+ye+"</b><p>"+Mp[Fn]+"</p>"),i("Zur\xFCck zum Rabenpass",()=>Oi({join:""}))):(t('Gib deinen Freunden auf diesem Server den gleichen Code. Der vorgeschlagene Code startet eine neue Gruppe.<p><input aria-label="Gruppencode" id="code" maxlength="10" value="'+Math.random().toString(36).slice(2,8).toUpperCase()+'"></p>'),i("Mit Gef\xE4hrten betreten",()=>Oi({join:ce("code").value||" ",companions:!0})),i("Nur mit Spielern betreten",()=>Oi({join:ce("code").value||" "})),t("<small>Der erste Spieler w\xE4hlt den Modus. Gef\xE4hrten machen Platz f\xFCr Freunde. Wenn der letzte Spieler geht, schlie\xDFt sich das Verlies.</small>"))}if([3,6,13,14,17,18,19].includes(n))return Ey(n,e,t,i);if(n===15)return Cy(t,i);if(n===0)return Dy(e,t,i,r);if(n===2)return Py(e,t,i,r);if(n===4&&!ye)return Xy(e,t,i);if(n===4&&(t('<canvas id="big" width="300" height="300" style="width:100%"></canvas><small>\u25B2 Du &nbsp; \u{1F7E1} W\xE4chter Elric &nbsp; \u{1F534} Gegner<br>'+(ye?"Im Norden liegt der Altar.":"Gold markiert H\xE4ndler. T\xFCrkise Quadrate zeigen das verfolgte Ziel, helle Quadrate weitere Ziele.")+"</small>"),Np(ce("big").getContext("2d"),!0)),n===5){if(i("Weiterspielen",Cn),i("Reisemodus [F8] \xB7 "+(document.body.classList.contains("wander")?"An":"Aus"),()=>{document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0",r()}),yr){if(t("<p>CPU-3D \xB7 "+ic+" Bilder/s</p>"),Mo){let s=document.createElement("small");s.textContent=Mo,e.append(s)}i("WebGL 2 erneut versuchen \xB7 Zur Auswahl",()=>{delete sessionStorage.cpu,window.leaveGame()})}else i("WebGL 2 \xB7 "+{Auto:"Automatisch",High:"Hoch",Performance:"Leistung",Balanced:"Ausgewogen"}[sa()]+" \xB7 "+ic+" Bilder/s",()=>{sa(!0),r()});i("Landschaft \xB7 "+(kt?"Kl\xF6tze":"Bergland")+" \xB7 Wechseln und neu laden",()=>{localStorage.landscape=kt?"highlands":"blocks",window.leaveGame()}),i(ce("song").textContent,()=>ce("song").click()),e.lastElementChild.id="gameMusic",i("Effekte \xB7 "+(To?"An":"Aus"),()=>{To=!To,localStorage.sound=To?"on":"off",r()}),i("Beute in Reichweite automatisch nehmen \xB7 "+(U.autoLoot?"An":"Aus"),()=>{U.autoLoot=!U.autoLoot,r()}),i("Aktionsleiste zur\xFCcksetzen",()=>{U.hotbar=Zu.map((s,a)=>a),Pp(),r()}),i("Tastenbelegung",()=>$e(7)),i("Charakter",()=>$e(0)),i("Tagebuch",()=>$e(3)),i("Klassen [H]",()=>$e(9)),i("Verlies [J]",()=>$e(10)),i(ye?"Verlies verlassen":"Heimkehr",()=>{Cn(),ye?Oi({join:""}):Ds(9)}),i("Zur Charakterauswahl",window.leaveGame),t("<small>Automatisches Speichern \xB7 Gast lokal, Konto auf dem Server. Die Welt l\xE4uft im Men\xFC weiter.</small>")}n===7&&t("H &nbsp; Klassen \u2022 J &nbsp; Verlies<br>W / S &nbsp; Vorw\xE4rts / r\xFCckw\xE4rts<br>A / D &nbsp; Drehen \u2022 Q / E &nbsp; Seitw\xE4rts<br>Rechts ziehen &nbsp; Drehen und umsehen<br>Links ziehen &nbsp; Kamera schwenken<br>Beide Maustasten &nbsp; Vorw\xE4rts<br>Mausrad &nbsp; Abstand<br>Leertaste &nbsp; Springen \u2022 Num &nbsp; Dauerlauf \u2022 Num / &nbsp; Gehen<br>Tab / Umschalt Tab &nbsp; Ziel wechseln<br>Rechtsklick &nbsp; Angreifen oder ansprechen<br>F8 &nbsp; Reisemodus \u2022 Umschalt + M &nbsp; Karte<br>F &nbsp; Interagieren \u2022 Umschalt + F &nbsp; Beute im Umkreis \u2022 T &nbsp; Autoangriff<br>1 \u2013 = &nbsp; Aktionsleiste \xB7 Zum Sortieren ziehen<br>O &nbsp; Gruppe \u2022 /p &nbsp; Gruppenchat<br>F2 \u2013 F6 &nbsp; Heilziel \u2022 G &nbsp; Ziel \xFCbernehmen<br>V &nbsp; Gegnernamen \u2022 Umschalt + Rechtsklick &nbsp; Alles pl\xFCndern<br>Eingabe &nbsp; Chat \u2022 Esc &nbsp; Abbruch / Men\xFC<h3>Fenster</h3>"+Gu.map(s=>s[2]+" &nbsp; "+s[1]).join("<br>"))}ce("player").onclick=()=>$e(0);ce("mini").onclick=()=>$e(4);ce("quests").onclick=n=>$e(ye||n.target.closest(".mainTask")&&ri?.target?.step?.kill==="dungeon"?10:3);ce("qhead").onclick=()=>{ce("quests").hidden=!ce("quests").hidden,ce("qhead").firstElementChild.textContent=ce("quests").hidden?"+":"\u2212"};ce("social").onclick=()=>$e(16);ce("classes").onclick=()=>$e(9);ce("dungeon").onclick=()=>$e(10);var Gi=[["Falk","J\xE4ger",-6,-15,2,5460771,"Die W\xF6lfe kommen bis an den Steg. Lies ihre F\xE4hrte, dann zeige ich dir, wie du ein Fell ohne L\xF6cher abziehst."],["Mara","Alchemistin",5,11,5,7690126,"Die Leute zahlen gutes Geld f\xFCr meine Tr\xE4nke. Sie wissen nur nicht, dass die wichtigste Zutat im Schilf w\xE4chst."],["Nero","Kartograf",-5.1,13.8,4,7953206,"Ich suche eine sichere Route f\xFCr die H\xE4ndler. Die Wache will den Weg sperren. Wem vertraust du die Karte an?"]].map(([n,e,t,i,r,s,a],o)=>{let l=ha(s,r,"000000",{npc:n.toLowerCase()}),c=document.createElement("button");return ar(l,t,i),l.rotation.y=t<0?-1.5:1.5,c.className="tag trader",c.onclick=()=>Ju(o),ce("labels").append(c),{name:n,title:e,actor:l,el:c,line:a}});function Ju(n){if(ye||ft(Gi[n].actor)>3.4)return rt("Geh n\xE4her zu "+Gi[n].name);$e(17+n)}function qu(){return!ye&&Gi.find(n=>ft(n.actor)<3.4)}var Ug=["Bram","Falk","Mara","Nero"],qy=["Schmiedekunst","Jagd","Alchemie","Wege der Mark"];function _g(n,e,t,i){let r=Ug.indexOf(n),s=14+r;if(r<0)return;r===1&&(e("<h3>Federn vom Osthang</h3><p>\u201EDie Rostl\xE4ufer jagen \xF6stlich des Sees. Drei Schwungfedern und ein Wolfsfell halten dir den Regen vom R\xFCcken.\u201C</p>"),t("Moosumhang n\xE4hen \xB7 "+En(U,"feder")+"/3 Federn \xB7 "+En(U,"pelt")+"/1 Fell",()=>{if(!i()||En(U,"feder")<3||!En(U,"pelt"))return rt("Noch nicht genug Material");gn(U,"feder",-3),gn(U,"pelt",-1),Po("g41"),o()}));let a=Sn(s)==="closed",o=()=>{vn();let h=Mn;Mn=-1,$e(h)};function l(h,d,u,f=0){t(h+" \xB7 "+rr(d)+(f?" + "+f+" Wolfsfelle":""),()=>{if(!i())return rt("Komm n\xE4her.");if(U.coins<d||En(U,"pelt")<f)return rt("Dir fehlen Silber oder Felle.");f&&gn(U,"pelt",-f),U.coins-=d,u(),Bi("coin"),o()})}if(r===3){if(!a)return;if(U.route)e("<p>"+(U.route==="watch"?"Die Wache patrouilliert dank dir wieder. Du tr\xE4gst ihr Schutzzeichen (+15 Leben).":"Deine Abschrift hat die H\xE4ndler erreicht. Der S\xFCdweg ist wieder offen.")+"</p>");else{e("<p>Nur eine Abschrift ist \xFCbrig. Wer erh\xE4lt die Karte? Diese Wahl bleibt bestehen.</p>");for(let[h,d]of[["watch","Der Wache geben \xB7 dauerhaft +15 Leben"],["guild","An die H\xE4ndler verkaufen \xB7 35 Silber"]])t(d,()=>{!i()||U.route||(U.route=h,h==="watch"?Et+=15:U.coins+=35,o())})}return}let c=U.lessons[r];if(e("<h3>"+qy[r]+" \xB7 "+(c?"Geselle":a?"Lehrprobe bestanden":"Lehrprobe offen")+"</h3>"),!a){e("<small>Erledige zuerst \u201E"+Zn[s][0]+"\u201C. Danach kostet die Lehre 8 Silber.</small>");return}if(!c){l(["Schmieden lernen \xB7 Waffen herstellen","Jagd lernen \xB7 doppelte Felle und Gerben","Alchemie lernen \xB7 Tr\xE4nke brauen"][r],8,()=>U.lessons[r]=!0);return}if(Re&&!Re.done.H06){e("<small>Weitere Rezepte nach der Waffenprobe.</small>");return}if(r===0){let h="g"+ni(U)+2;e("<small>Rohstahl und Holzkohle sind im Preis enthalten. Deine Waffe erh\xE4ltst du im Rucksack.</small>"),l("Herstellen \xB7 "+At[h].name,22,()=>Po(h)),U.honed||l("Schleiftechnik lernen \xB7 dauerhaft +2 Schaden",15,()=>U.honed=!0)}r===1&&(e("<small>Du bekommst beim Pl\xFCndern jedes gew\xF6hnlichen Wolfs zwei Felle. Im Rucksack liegen "+En(U,"pelt")+".</small>"),l("N\xE4hen \xB7 "+At.g42.name,4,()=>Po("g42"),2),En(U,"pelt")&&t("Ein Wolfsfell f\xFCr 5 Silber abgeben",()=>{i()&&En(U,"pelt")&&(gn(U,"pelt",-1),U.coins+=5,o())})),r===2&&(e("<small>Mara stellt dir ihren Kessel zur Verf\xFCgung. Du zahlst nur die Zutaten.</small>"),Re&&!En(U,"kraut")?e("<small>Ein Wasserstern fehlt. Suche am Ufer unterhalb von Falk.</small>"):l(Re?"Drei Heiltr\xE4nke brauen \xB7 1 Wasserstern":"Drei Heiltr\xE4nke brauen",4,()=>{Re&&gn(U,"kraut",-1),gn(U,"potion",3)}),U.elixir||l("Elixier der Kraft \xB7 dauerhaft +20 Leben",19,()=>{U.elixir=!0,Et+=20}))}var Vi=["Bram \xB7 Schmied","Lysa \xB7 Schneiderin"].map((n,e)=>{let t=ha(e?2323822:10307623,e?4:1,"000000",{npc:e?"lysa":"bram"}),i=e?1:-1;ar(t,i*4.85,3.8),t.rotation.y=i*1.95;let r=ag(i*5.45,3.55,e),s=document.createElement("button");return s.className="tag trader",s.innerHTML=zn(e?"SewingNeedle":"Anvil")+n,s.onclick=()=>$u(e),ce("labels").append(s),{name:n,actor:t,stand:r,labelEl:s,i:e}});function Uo(){return Vi.find(n=>!ye&&ft(n.actor)<3.35)}function $u(n){if(ye||ft(Vi[n].actor)>=3.35)return rt("Geh n\xE4her zu "+Vi[n].name);$e(13+n)}function rr(n){return(n>=100?Math.floor(n/100)+" Gold ":"")+(n%100||!n?n%100+" Silber":"")}function Po(n){let e=At[n];gn(U,n),Bi("coin"),Jt("Erhalten "+e.name+" \xB7 "+zl[e.rank],Yi[e.rank]),vn()}function ga(n){let e=qt();if(mm(U,n)){if(Et=Math.max(1,Math.round(Et*qt()/e)),He.setLook)He.setLook({...vo(U),gear:U.gear.join(""),spec:U.spec});else{let t=He;He=Ku(U.spec,U.gear.join("")),He.position.copy(t.position),He.rotation.copy(t.rotation),it.remove(t)}xa(),vn()}}function Ky(n,e){let t=Vi[e],i=t?"Kaufen":"Tasche",r="",s="";n.className="market";function a(){let o=n.querySelector(".marketBody");o&&o.remove();let l=document.createElement("div");l.className="marketBody",n.append(l);let c='<div class="money">'+zn("TwoCoins")+rr(U.coins)+"</div>",h=i==="Kaufen"?kf(e,U):Object.keys(U.bag).concat(U.potions?["potion"]:[]).map(D=>At[D]).filter(D=>D&&(!t||D.value));i==="Kaufen"&&h.sort((D,R)=>+(R.type===ni(U))-+(D.type===ni(U)));let d=vu(U),u=t?h:[...h,...d];u.some(D=>D.id===r)||(r=u[0]?.id);let f=At[r];function p(D,R=!1){let P=En(U,D.id);return'<button class="tile '+(r===D.id?"selected":"")+'" data-key="'+D.id+'" aria-label="'+D.name+'" title="'+D.name+'" style="--tone:'+Yi[D.rank]+'">'+zn(D.icon,Yi[D.rank])+(R?"<small>"+kl[D.type]+"</small>":i!=="Kaufen"&&P>1?"<b>"+P+"</b>":"")+"</button>"}let b=t?'<div class="tradeTabs"><button data-mode="Kaufen">Kaufen</button><button data-mode="Verkaufen">Verkaufen</button></div>':"<h3>Angelegt</h3>",g=t?"":'<div class="gearRow">'+d.map(D=>p(D,!0)).join("")+"</div><h3>Rucksack <small> \xB7 "+h.length+" Stapel</small></h3>",x=h.map(D=>p(D)).join("")+"<i></i>".repeat(Math.max(0,(t?24:18)-h.length));l.innerHTML=c+'<div class="bagLayout"><div>'+b+g+'<div class="bagGrid">'+x+'</div></div><div class="inspect"></div></div><footer></footer>';let _=l.querySelector("footer");_.textContent=s||(t?"Angelegte Ausr\xFCstung beh\xE4ltst du. Verkaufe \xFCbersch\xFCssige Gegenst\xE4nde aus dem Rucksack.":"Besuche Bram und Lysa am Markt, um Ausr\xFCstung zu kaufen oder zu verkaufen.");for(let D of l.querySelectorAll("[data-key]"))D.onclick=()=>{r=D.dataset.key,s="",a()};for(let D of l.querySelectorAll("[data-mode]"))D.classList.toggle("picked",i===D.dataset.mode),D.onclick=()=>{i=D.dataset.mode,r="",s="",a()};t||Bf(n,U,ga,a,rt);let w=l.querySelector(".inspect");if(!f){w.textContent="Dein Rucksack ist leer.";return}w.style.setProperty("--tone",Yi[f.rank]);let y=f.type<6,T=y?Kn(U,f.type):null,v=f.type>=3||f.type===ni(U),m=!t&&d.includes(f)&&!En(U,f.id),S=y?f.bonus-T.bonus:0,E=y?"+"+f.bonus+(f.type===5?"% Lauftempo":" "+Lg(f)):f.id==="potion"?"Heilt 70 Lebenspunkte.":f.info||"Verkaufe diese Troph\xE4e f\xFCr Silber.";w.innerHTML=zn(f.icon,Yi[f.rank])+"<strong>"+f.name+"</strong><small>"+zl[f.rank]+" \xB7 "+(kl[f.type]||(f.type===8?"Geschichte":f.type===6?"Handelsware":"Verbrauchsgut"))+"</small><p>"+E+"</p>",y&&f.type<3&&v&&Nn(U)&&w.insertAdjacentHTML("beforeend","<small>"+gp(f)+" SPS \xB7 "+(1.05-.05*f.rank-.045*sr("tempo")).toFixed(2)+" s pro Schlag</small>"),y&&!v&&w.insertAdjacentHTML("beforeend","<small>Ben\xF6tigt "+["Vorhut","Waldl\xE4ufer","Zirkel"][f.type]+"</small>"),S&&v&&w.insertAdjacentHTML("beforeend",'<small class="'+(S>0?"up":"down")+'">'+(S>0?"+":"")+S+(f.type===5?"%":"")+" vs. "+T.name+"</small>"),!t&&f.value&&w.insertAdjacentHTML("beforeend","<small>Verkaufswert \xB7 "+rr(yu(U,f))+"</small>");function A(D,R,P=!1){let F=document.createElement("button");F.textContent=D,F.disabled=P,F.onclick=R,w.append(F)}if(t){w.insertAdjacentHTML("beforeend","<small>Im Rucksack \xB7 "+En(U,f.id)+(d.includes(f)?" \xB7 Angelegt":"")+"</small>");let D=i==="Kaufen",R=D?f.price:yu(U,f);A(i+" \xB7 "+rr(R),()=>{if(ye||ft(t.actor)>=3.35)return Cn();gm(U,e,f.id,D)&&(s=(D?"Gekauft ":"Verkauft ")+f.name+" f\xFCr "+rr(R)+".",Jt(s),vn(),a())},D&&U.coins<R),D&&U.coins<R&&w.insertAdjacentHTML("beforeend",'<small class="down">Ben\xF6tigt '+rr(R-U.coins)+" zus\xE4tzlich</small>"),D&&y&&v&&En(U,f.id)&&!d.includes(f)&&A("Aus Rucksack anlegen",()=>{ga(f.id),s="Angelegt "+f.name,a()})}else f.id==="spange"?A(Re.pin?"Spange ablegen":"Spange anstecken",()=>{Re.pin=!Re.pin,He.setLook?.(vo(U)),vn(),a()}):f.id==="potion"?A("Trank trinken",()=>{let D=U.potions;Ds(7),s=U.potions<D?"Du hast einen Heiltrank getrunken.":Et>=qt()?"Du bist bereits gesund.":"Noch nicht bereit.",a()}):y&&v&&(m&&!f.rank&&!f.look?w.insertAdjacentHTML("beforeend","<small>Grundausr\xFCstung</small>"):A(m?"Ablegen":"Anlegen",()=>{ga(m?"g"+f.type+"0":f.id),s=(m?"Abgelegt ":"Angelegt ")+f.name,a()}))}a()}var Ns=Re?Yl(-10,-17,"herb"):null;Ns&&(Ns.visible=!1);function Fp(){return Ns?.visible&&ft(Ns)<2.1}function Zy(){Fp()&&(Re.harvest=Date.now()+6e4,Ns.visible=!1,Po("kraut"),rt("Wasserstern gepfl\xFCckt"))}var zi=document.createElement("button");zi.id="clue";zi.className="tag";zi.innerHTML="\u25C6";zi.hidden=!0;zi.onclick=Up;ce("labels").append(zi);function Yy(){if(!Re)return;Ns.visible=!ye&&Re.done.H05&&!((Re.harvest||0)>Date.now());let n=ri.target,e=ce("range");if(!e||!n)return;if(n.step?.kill==="dungeon"){e.textContent="J \xB7 Verlies betreten";return}if(!n.pos)return;let[t,i]=n.pos,r=t-He.position.x,s=i-He.position.z,a=Math.atan2(r,-s)+Si,o=vi(r,s);e.textContent=n.step?.kill&&o<5?"Tab \xB7 Ziel w\xE4hlen, 1 \xB7 Angriff":!n.step?.kill&&o<(typeof n.at=="string"?3.25:2.05)?"In Reichweite \xB7 F":["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(a*4/Is)%8+8)%8]+"  "+Math.ceil(o)+" m"}function Jy(){let n=ri?.target;if(!n?.pos||ye||!n.step||n.step.kill||typeof n.at=="string"||Mn>=0){zi.hidden=!0;return}let[e,t]=n.pos,i=vi(e-He.position.x,t-He.position.z);if(zi.hidden=i<1.6||i>26,zi.hidden)return;zi.title=n.label;let r=new X(e,bn(e,t)+1.08+Mr(Ie*2)*.07,t).project(un);zi.hidden=r.z>1||r.z<0||Math.abs(r.x)>.95||Math.abs(r.y)>.9,zi.style.left=50*(1+r.x)+"%",zi.style.top=50*(1-r.y)+"%"}function Up(){if(Ou())return Ap(Ou());if(Yu())return Lp();if(ye)return $e(10);if(ri?.talk())return;if(Fp())return Zy();let n=xp();if(n)return Jl(n.job,n.key);if(qu())return Ju(Gi.indexOf(qu()));if(Uo())return $u(Uo().i);ft(Un)<4?$e(6):rt("Geh n\xE4her zu W\xE4chter Elric")}_a.onclick=ce("prompt").onclick=Up;document.addEventListener("contextmenu",n=>{let e=n.target.closest?.("#labels .tag,#prompt");e&&(n.preventDefault(),Mn<0&&e.click())});var zg,kg,ki=0;Hr.oncontextmenu=n=>n.preventDefault();Hr.onpointerdown=n=>{if(!U.creating){if(Mn>=0){Cn();return}yi=n.buttons,zg=n.clientX,kg=n.clientY,Hr.setPointerCapture(n.pointerId)}};Hr.onpointermove=n=>{yi&&(yi=n.buttons,Si-=n.movementX*.005,Co=_n(-.35,Xt(1.19,Co+n.movementY*.004)),yi&2&&(ki=Si))};Hr.onpointerup=n=>{if(yi===1&&(Si=ki),!yi||(yi=n.buttons,vi(n.clientX-zg,n.clientY-kg)>5))return;yr&&it.updateMatrixWorld(!0);let e=new yl;if(e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},un),n.button===2&&ye&&rc.root.visible&&!Gr&&e.intersectObject(rc.root,!0).length)return Lp();if(n.button===2){let r=[...ui.filter(o=>o.area===ye),...ye?[]:[Un,...Gi.map(o=>o.actor),...Vi.map(o=>o.actor)]],s=null,a=1/0;for(let o of r){let l=ui.includes(o),c=new Ti().setFromCenterAndSize(o.position.clone().add(new X(0,l?.35:.93,0)),new X(1,l?.95:1.98,1)),h=e.ray.intersectBox(c,new X);h&&h.distanceTo(un.position)<a&&(s=o,a=h.distanceTo(un.position))}if(s){if(ui.includes(s)){Ap(s),n.shiftKey&&Mn===15&&ce("panel").lastElementChild.click();return}if(s===Un)return ft(Un)<4?$e(6):rt("Geh n\xE4her zu Elric");let o=Gi.findIndex(l=>l.actor===s);return o>=0?Ju(o):$u(Vi.findIndex(l=>l.actor===s))}}let t=e.intersectObjects([...ye?[]:[Un,...Gi.map(r=>r.actor),...Vi.map(r=>r.actor)],...ui.filter(r=>r.area===ye),...fn.filter(r=>r.visible)],!0);if(!t.length)return bi(null);let i=t[0].object;for(;i.parent!==it;)i=i.parent;$y(i,n)};function $y(n,e){if(ui.includes(n)){Ap(n),e.shiftKey&&e.button===2&&Mn===15&&ce("panel").lastElementChild.click();return}if(n===Un)return ft(Un)<4?$e(6):rt("Geh n\xE4her zu Elric");let t=Gi.findIndex(r=>r.actor===n);if(t>=0)return Ju(t);let i=Vi.find(r=>r.actor===n);if(i)return $u(i.i);bi(n),e.button===2&&(Tr=Nn(U),Ds(0))}Hr.onwheel=n=>{jl=Xt(14,_n(2.4,jl+n.deltaY*.006))};window.onblur=()=>{Ls.clear(),yi=0,ss=!1};window.onkeyup=n=>Ls.delete(n.code);window.onkeydown=n=>{let e=n.code;if(document.activeElement.tagName==="INPUT"){(e==="Enter"||e==="Escape")&&(e==="Enter"&&document.activeElement===ce("say")&&ce("say").value.trim()&&(Oi({chat:ce("say").value}),ce("say").value="",Vu=0),document.activeElement.blur());return}if(n.ctrlKey||n.altKey||n.metaKey||(n.preventDefault(),n.repeat))return;if(e==="Escape"){as?Ps("Abgebrochen"):Mn>=0?Cn():Mt?bi(null):$e(5);return}if(e==="F8"){document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0";return}if(e==="KeyM"&&n.shiftKey)return $e(4);let t=Gu.findIndex(i=>"Key"+i[2]===e);if(t>=0)return $e(t);if(e==="KeyP"||e==="KeyN"||e==="KeyK")return $e(2);if(e==="KeyI")return $e(1);if(e==="KeyO")return $e(16);if(e==="KeyH")return $e(9);if(e==="KeyJ")return $e(10);if(e==="F1")return $e(7);if(!(Mn>=0)){if(Ls.add(e),e==="Enter"&&(Ls.clear(),ss=!1,ce("say").focus()),e==="Tab"){let i=Xu(),r=i.indexOf(Mt);bi(i[(r<0?0:r+(n.shiftKey?-1:1)+i.length)%i.length]),Mt||rt("Kein Gegner in der N\xE4he")}e==="Space"&&!da&&(bp=6),e==="KeyF"&&(n.shiftKey?wg():Up()),e==="KeyX"&&ri?.drop(),e==="KeyT"&&Nn(U)&&(Mt||bi(Xu()[0]),Tr=!Tr),e==="NumpadDivide"&&(yp=!yp),(e==="NumLock"||e==="Backquote")&&(ss=!ss),(e==="KeyW"||e==="KeyS")&&(ss=!1),e==="KeyV"&&Rg(),e==="KeyG"&&Cg(),/^F[2-6]$/.test(e)&&Dp(Number(e[1])-2),fg.includes(e)&&Ds(U.hotbar[fg.indexOf(e)])}};var nc=new Ht(new pl(.78,.85,42),new cn({color:16730145,side:sn}));it.add(nc);nc.rotation.x=-Is/2;var dp=0,vg=-1,yg=-1,ic=0,fp=0,Uu=0;function Sp(n){if(document.hidden||U.creating){dp=n*.001,requestAnimationFrame(Sp);return}fp++,n-Uu>=1e3&&(ic=Math.round(fp*1e3/(n-Uu)),Uu&&sa()==="Auto"&&ic<28&&ic>0&&Zm(),Uu=n,fp=0),Ie=n*.001;let e=Xt(.14,Ie-dp);dp=Ie;let t=u=>Number(Ls.has("Key"+u)),i=t("D")-t("A"),r=(t("W")||ss||yi===3?1:0)-t("S"),s=t("E")-t("Q");yi&2?s+=i:Si-=i*e*2.6,yi!==1&&(r||s||i||yi||!Mt)&&(ki=Si),Re&&!Re.cover&&(r||s)&&(Re.cover=!0,vn());let a=(Re?.carry?2.45:yp?2.3:5.7)*(1+Kn(U,5).bonus/100)*(Fo>Ie?1.95:1)*e/_n(1,vi(r,s)),o=_n(-19,Xt(19,He.position.x+a*(Rs(ki)*s-Mr(ki)*r))),l=_n(-44,Xt(17,He.position.z-a*(Rs(ki)*r+Mr(ki)*s)));if(ye&&(o=_n(-6.7,Xt(6.7,o)),l=Xt(8,_n([-14,-26,-35,-44,-44][Fn],l))),!ye&&!Zl(He.position.x,He.position.z)&&(Zl(o,He.position.z)&&(o=He.position.x),Zl(o,l)&&(l=He.position.z)),bp-=16*e,da=_n(0,da+bp*e),ar(He,o,l),He.position.y+=da,ma.position.copy(He.position),ma.position.y+=1.55,Fy(r||s),rs&&Ie>=Ql&&Ie>=Eo[rs.i]){let u=rs;rs=null,Ie<=u.until&&Ds(u.i)}He.rotation.y=ki,He.animate(Ie,r||s,_n(0,Mr(Xt(1,(Ie-vp)*1.98)*Is)),{air:da,carry:!!Re?.carry}),!U.creating&&Ie-yg>.075&&(Oi({x:o,z:l,jump:da,a:ki,name:U.name,spec:U.spec,level:U.level,aim:fn.indexOf(Mt),mp:Math.ceil(wr),gear:U.gear.join(""),look:vo(U),hp:Math.ceil(Et),max:qt()}),yg=Ie),Vy(),Jy();for(let u of[...fn,...Sr.values()]){if(!u.visible||!u.to)continue;let f=u.to.x-u.position.x,p=u.to.z-u.position.z,b=Xt(1,e*10);ar(u,u.position.x+f*b,u.position.z+p*b),u.tag?(u.rotation.y=u.to.a,u.position.y+=u.to.jump||0,u.animate(Ie,vi(f,p)>.1,Ie-(u.attack||-1)<.27?1:0,{carry:!!u.to.look?.carry}),Ao(u.tag,u,2.2)):u===Mg[4]&&vi(f,p)<=.014?u.animate(Ie,!1):vi(f,p)>.014&&(u.rotation.y=Math.atan2(-f,-p),u.animate(Ie,!0,0))}if(fn.forEach((u,f)=>{if(u.title||(u.title=document.createElement("div"),u.title.className="tag foe",ce("labels").append(u.title)),!ye&&!$l&&u!==Mt&&u.victim!==Ui){u.title.style.display="none";return}if(!u.visible||ft(u)>28){u.title.style.display="none";return}Ao(u.title,u,u.scale.y*(ye?2.35:1.55)),u.title.textContent=Eg(u)+" \xB7 "+ac(f),u.title.classList.toggle("marked",Mt===u),u.title.style.setProperty("--life",u.hp/u.max*100+"%")}),ce("danger").hidden=!ir.visible,ir.visible){let u=_n(0,ir.userData.deadline-Ie),f=ft(ir)<4;ce("danger").textContent=(f?"Ausweichen!":"Au\xDFer Reichweite")+" \xB7 Ritual "+u.toFixed(1).replace(".",",")+" s",ce("danger").style.color=f?"#ff9479":"#b9efb2",ce("danger").style.background="linear-gradient(90deg,#71251ecd "+100*Xt(1,u/2.6)+"%,#160f13db 0)"}nc.visible=!!Mt,Mt&&(nc.position.copy(Mt.position),nc.position.y+=.21,Tr&&ft(Mt)<hi().range&&Ds(0,!0),ft(Mt)>38&&bi(null));for(let u of[...ui])u.visible=u.area===ye,Date.now()>u.expires&&Tp(u);for(let u of Vi){let f=mp(u.i?"Lysa":"Bram");u.symbol!==f&&(u.symbol=f,u.labelEl.innerHTML=(f||zn(u.i?"SewingNeedle":"Anvil"))+u.name),u.stand.visible=u.actor.visible=!ye,u.actor.animate(Ie,!1,0,{talk:Mn===13+u.i}),ye||ft(u.actor)>(Re?8:14)?u.labelEl.style.display="none":Ao(u.labelEl,u.actor,2.25)}for(let u of Gi)if(u.actor.visible=!ye,ye||ft(u.actor)>(Re?5:12))u.el.style.display="none";else{u.actor.animate(Ie,!1,0);let f=mp(u.name);u.mark!==f&&(u.mark=f,u.el.innerHTML=f+u.name+" \xB7 "+u.title),Ao(u.el,u.actor,2.4)}Un.animate(Ie,!1,0),(ye||ft(Un)>(Re?10:18))&&(_a.style.display="none"),rc.update(ye?Fn:-1,Gr,Ie);let c=Br[Fn],h=ce("lever");if(h.hidden=!ye||!c||Mn>=0,!h.hidden){let u=Gr?sc>0?"Aktiv \xB7 "+Math.ceil(sc/1e3)+" s":"Benutzt":(c.x<0?"Westen":"Osten")+" \xB7 "+Math.ceil(ft(rc.root))+" m",f=c.name+" \xB7 "+u;h.textContent!==f&&(h.textContent=f,h.title=c.effect)}let d=ri?.prompt();ce("prompt").textContent=Mn<0&&Ou()?"[F]  Beute \xB7 "+Ou().source:Mn<0&&Yu()?"[F]  "+c.action:ye||Mn>=0?"":d?"[F]  "+d:Fp()?"[F]  Wasserstern pfl\xFCcken":xp()?"[F]  "+Zn[xp().job][0]:qu()?"[F]  Sprich mit "+qu().name:Uo()?"[F]  Sprich mit "+Uo().name:ft(Un)<4?"[F]  Sprich mit W\xE4chter Elric":"";for(let u=tc.length-1;u>=0;u--){let f=tc[u],p=(Ie-f.start)*3;p>=1?(it.remove(f.sprite),f.sprite.material.dispose(),tc.splice(u,1)):(f.sprite.position.lerpVectors(f.origin,f.dest.position,p),f.sprite.position.y+=1+.5*Mr(p*Is))}if(Uy(),Ie-vg>.2){if(Np(Gy),!ye){let{x:u,z:f}=He.position,p=f>8?"S\xFCdviertel":f<-35?"Rabenfeste":u<-7&&f<-13&&!kt?"Spiegelsee":f<-26?"Nordbogen":f<-12?"Wolfswald":"Rabenpass";document.querySelector(".orn").textContent=p,nr&&vi(nr.x-u,nr.z-f)<1.9&&(nr=null,rt("Wegpunkt erreicht")),ce("region").textContent=nr?"Wegpunkt \xB7 "+Math.round(vi(nr.x-u,nr.z-f))+" m":Re?Hl[na(Re)]:"Die Aschenmark",Yy()}vg=Ie,ce("clock").textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})}if(wr=Xt(100,wr+e*5),!Ip()&&!fn.some(u=>u.visible&&ft(u)<6)&&(Et=Xt(qt(),Et+e*4)),Lo("hp",Et,qt()),Lo("mana",wr,100),yr){let u=ye?[]:[Un,...Vi.map(f=>f.actor),...Gi.map(f=>f.actor)];um(es,un,bn,er,ye,He,[...u,...Sr.values()],fn,ui,ir,Gr?null:c,ri?.point,Nn(U),Re?.coat)}else U.creating||ig(Ie);ce("gate").hidden||window.readyFrame(),requestAnimationFrame(Sp)}requestAnimationFrame(Sp);window.loadStage?.(U.creating?"Charakterauswahl":"Erstes Bild");U.creating&&xm(U,br,He,op,()=>{Et=qt(),xa(),vn(),rt("Willkommen am Rabenpass, "+U.name)},zn);U.creating&&window.readyFrame();yr&&Jt("CPU-3D aktiv \xB7 "+(Mo||"Kompatibilit\xE4tsmodus"));window.addEventListener("cpu3d",()=>rt("Grafikverbindung verloren \xB7 CPU-3D \xFCbernimmt"));sessionStorage.create&&(sessionStorage.removeItem("create"),Re||$e(9));ce("lever").onclick=()=>Yu()?Lp():$e(10)});jy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
