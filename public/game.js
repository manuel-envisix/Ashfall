(()=>{var Zn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Cg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var wr,Wu=Zn(()=>{wr=[{x:-4,z:-3,name:"Flutschieber",action:"Schwall freigeben",effect:"Die Wachen verlieren Halt. Sie bewegen sich zw\xF6lf Sekunden langsamer."},{x:4,z:-17,name:"Klangrad",action:"Ilvas Zusatzschlag spielen",effect:"Veyrs Ritual bricht ab. Das Rohr verstummt f\xFCr zw\xF6lf Sekunden."},{x:-4,z:-28,name:"Jochbremse",action:"Das Joch verkeilen",effect:"Das Joch klemmt. Beide W\xE4chter k\xF6nnen acht Sekunden nicht zuschlagen."},{x:4,z:-37,name:"Notwinde",action:"Ilva am Handrad abl\xF6sen",effect:"Ilva \xF6ffnet die Quelle. Alle lebenden Gruppenmitglieder erhalten 80 Leben."}]});function Pg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n1(){let n=za("canvas");return n.style.display="block",n}function Zo(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function i1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=i1(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=i1(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Rr(...n){let e=n.join(" ");e in Lp||(Lp[e]=!0,Xe(...n))}function r1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function ef(n,e){return(n%e+e)%e}function Ng(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Fg(n,e,t){return n!==e?(t-n)/(e-n):0}function Wo(n,e,t){return(1-t)*n+t*e}function zg(n,e,t,i){return Wo(n,e,1-Math.exp(-t*i))}function Ug(n,e=1){return e-Math.abs(ef(n,e*2)-e)}function kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Og(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hg(n,e){return n+Math.random()*(e-n)}function Gg(n){return n*(.5-Math.random())}function Vg(n){n!==void 0&&(Np=n);let e=Np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(n){return n*Vo}function Xg(n){return n*ka}function qg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Tl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zg(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),f=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Yg(){let n={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Nt&&(r.r=Vr(r.r),r.g=Vr(r.g),r.b=Vr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(r.r=La(r.r),r.g=La(r.g),r.b=La(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?Ko:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qo]:{primaries:e,whitePoint:i,transfer:Ko,toXYZ:zp,fromXYZ:Up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:zp,fromXYZ:Up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}function Vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function ad(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ns.fromArray(n,s);let o=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function qp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function uc(n,e,t,i,r,s){Ea.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Uo.x=s*Ea.x-r*Ea.y,Uo.y=r*Ea.x+s*Ea.y):Uo.copy(Ea),n.copy(e),n.x+=Uo.x,n.y+=Uo.y,n.applyMatrix4(o1)}function d2(n,e,t,i,r,s,a,o){let l;if(e.side===Vn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ms,o),l===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sc);return c<t.near||c>t.far?null:{distance:c,point:Sc.clone(),object:n}}function Mc(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,mc),n.getVertexAttribute("position",l,gc),n.getVertexAttribute("position",c,xc);let h=d2(n,e,t,i,mc,gc,xc,e0);if(h){let f=new X;Wa.getBarycoord(e0,mc,gc,xc,f),r&&(n.getVertexAttribute("uv",o,_c),n.getVertexAttribute("uv",l,vc),n.getVertexAttribute("uv",c,yc),h.uv=new qe().addScaledVector(_c,f.x).addScaledVector(vc,f.y).addScaledVector(yc,f.z)),s&&(n.getVertexAttribute("uv1",o,_c),n.getVertexAttribute("uv1",l,vc),n.getVertexAttribute("uv1",c,yc),h.uv1=new qe().addScaledVector(_c,f.x).addScaledVector(vc,f.y).addScaledVector(yc,f.z)),a&&(n.getVertexAttribute("normal",o,$p),n.getVertexAttribute("normal",l,jp),n.getVertexAttribute("normal",c,Qp),h.normal=new X().addScaledVector($p,f.x).addScaledVector(jp,f.y).addScaledVector(Qp,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};Wa.getNormal(mc,gc,xc,u.normal),h.face=u,h.barycoord=f}return h}function h0(n,e,t,i,r,s,a){let o=wd.distanceSqToPoint(n);if(o<t){let l=new X;wd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function rf(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}function Ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(f0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(f0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=Ks(n[t]);for(let r in i)e[r]=i[r]}return e}function f0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}function Ca(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function c1(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function v2(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function y2(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=c1(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=v2(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function p0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function m0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function g0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function S0(n,e){return n.distance-e.distance}function Rd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Rd(s[a],e,t,!0)}}function lf(n,e,t,i){let r=C2(i);switch(t){case Kd:return n*e;case mh:return n*e/r.components*r.byteLength;case gh:return n*e/r.components*r.byteLength;case xs:return n*e*2/r.components*r.byteLength;case xh:return n*e*2/r.components*r.byteLength;case Zd:return n*e*3/r.components*r.byteLength;case qi:return n*e*4/r.components*r.byteLength;case _h:return n*e*4/r.components*r.byteLength;case _l:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yh:case Sh:return Math.max(n,16)*Math.max(e,8)/4;case vh:case bh:return Math.max(n,8)*Math.max(e,8)/2;case Mh:case wh:case Ah:case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Th:case Sl:case Rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qh:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ml:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C2(n){switch(n){case mi:case Vd:return{byteLength:1,components:1};case ao:case Wd:case pr:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case fr:case dh:case Qn:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var M0,Id,w0,Vs,T0,ro,ms,Vn,sn,Ws,so,pl,Pd,Dd,A0,Xs,E0,R0,C0,I0,P0,D0,L0,N0,Ld,Nd,F0,z0,U0,k0,B0,O0,H0,G0,V0,zc,Uc,kc,Na,Bc,Oc,Hc,Gc,hh,W0,X0,Dr,Fd,zd,Ud,kd,Bd,Od,Hd,vd,q0,Gd,qr,gs,ml,gl,Wr,Er,Vc,Qt,uh,xl,Gn,K0,Kr,mi,Vd,Wd,ao,dh,fr,Qn,pr,fh,ph,qs,Xd,qd,Kd,Zd,qi,Cr,Lr,mh,gh,xs,xh,_h,_l,vl,yl,bl,vh,yh,bh,Sh,Mh,wh,Th,Ah,Eh,Sl,Rh,Ch,Ih,Ph,Dh,Lh,Nh,Fh,zh,Uh,kh,Bh,Oh,Hh,Gh,Vh,Wh,Xh,qh,Kh,Ml,Zh,Xo,Wc,Lc,yd,bd,Sd,Md,Z0,wl,Y0,mr,Hn,qo,Ko,Nt,Nc,J0,$0,j0,Q0,Yd,e1,t1,Jd,$d,jd,Qd,Vi,Fa,Dg,Lp,Ua,s1,Ir,Yn,Np,Vo,ka,gr,qe,Wi,X,Xu,Fp,et,qu,zp,Up,St,pa,Xc,Jg,Ba,$g,Zu,jn,Ct,qc,si,Yo,Kc,ct,ma,ar,jg,Qg,rs,tc,wi,kp,Bp,Xi,Oa,e2,Op,ga,kr,nc,Do,t2,n2,Hp,Gp,Vp,Wp,i2,xa,Yu,Ju,$u,Pn,Un,r2,Ha,a1,or,Ds,Ye,Jn,Ga,Va,lr,Br,Qu,Or,_a,va,Xp,ed,td,nd,id,rd,sd,Wa,Ai,Hr,cr,ic,ya,ba,Sa,ss,as,Ls,Lo,rc,sc,Ns,s2,Mn,ac,a2,fi,ls,Xa,it,o2,No,od,Ei,l2,Gi,ld,Ma,Ti,Fo,Tr,oc,lc,Ht,Jo,ri,qa,cd,c2,h2,hr,u2,ur,cs,wa,zo,Ta,Aa,Ea,Uo,o1,cc,ko,hc,Kp,hd,Zp,Us,Gr,ud,dc,fc,ks,hn,Yp,Fs,pc,Jp,mc,gc,xc,$p,jp,Qp,_c,vc,yc,dd,bc,e0,Sc,Gt,Bo,t0,n0,i0,Oo,wc,fd,r0,pd,$o,Ka,hs,s0,f2,jo,Za,Ra,a0,Tc,o0,p2,Ho,Go,Ya,zs,m2,Ac,us,l0,Zc,Ja,c0,wd,Ec,Rc,Qo,el,tl,Xr,nl,il,ai,Bs,Ri,rl,$a,ja,Yc,u0,d0,md,gd,xd,sl,al,Os,dr,ol,Qa,Ci,l1,x2,_2,pi,Jc,wn,ll,$c,jc,ds,Qc,eh,th,nh,Ii,fs,ih,rh,sh,cl,ps,ah,Fc,oh,Jh,eo,Ia,lh,hl,to,Hs,_d,x0,_0,ul,Ic,Pc,Ar,dl,os,v0,y0,$n,Td,Pr,Gs,Ad,no,Pa,Da,io,ch,af,b2,of,S2,M2,w2,T2,A2,E2,R2,Dc,Ed,jt,ky,b0,fl,Cd,cf=Zn(()=>{M0=0,Id=1,w0=2,Vs=1,T0=2,ro=3,ms=0,Vn=1,sn=2,Ws=0,so=1,pl=2,Pd=3,Dd=4,A0=5,Xs=100,E0=101,R0=102,C0=103,I0=104,P0=200,D0=201,L0=202,N0=203,Ld=204,Nd=205,F0=206,z0=207,U0=208,k0=209,B0=210,O0=211,H0=212,G0=213,V0=214,zc=0,Uc=1,kc=2,Na=3,Bc=4,Oc=5,Hc=6,Gc=7,hh=0,W0=1,X0=2,Dr=0,Fd=1,zd=2,Ud=3,kd=4,Bd=5,Od=6,Hd=7,vd="attached",q0="detached",Gd=300,qr=301,gs=302,ml=303,gl=304,Wr=1e3,Er=1001,Vc=1002,Qt=1003,uh=1004,xl=1005,Gn=1006,K0=1007,Kr=1008,mi=1009,Vd=1010,Wd=1011,ao=1012,dh=1013,fr=1014,Qn=1015,pr=1016,fh=1017,ph=1018,qs=1020,Xd=35902,qd=35899,Kd=1021,Zd=1022,qi=1023,Cr=1026,Lr=1027,mh=1028,gh=1029,xs=1030,xh=1031,_h=1033,_l=33776,vl=33777,yl=33778,bl=33779,vh=35840,yh=35841,bh=35842,Sh=35843,Mh=36196,wh=37492,Th=37496,Ah=37488,Eh=37489,Sl=37490,Rh=37491,Ch=37808,Ih=37809,Ph=37810,Dh=37811,Lh=37812,Nh=37813,Fh=37814,zh=37815,Uh=37816,kh=37817,Bh=37818,Oh=37819,Hh=37820,Gh=37821,Vh=36492,Wh=36494,Xh=36495,qh=36283,Kh=36284,Ml=36285,Zh=36286,Xo=2300,Wc=2301,Lc=2302,yd=2303,bd=2400,Sd=2401,Md=2402,Z0=3200,wl=0,Y0=1,mr="",Hn="srgb",qo="srgb-linear",Ko="linear",Nt="srgb",Nc=7680,J0=519,$0=512,j0=513,Q0=514,Yd=515,e1=516,t1=517,Jd=518,$d=519,jd=35044,Qd="300 es",Vi=2e3,Fa=2001;Dg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dg.Float16Array=Float16Array);Lp={},Ua=null;s1={[zc]:zc,[kc]:Hc,[Bc]:Bc,[Na]:Oc,[Uc]:Uc,[Hc]:kc,[Gc]:Gc,[Oc]:Na},Ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=1234567,Vo=Math.PI/180,ka=180/Math.PI;gr={DEG2RAD:Vo,RAD2DEG:ka,generateUUID:Zr,clamp:pt,euclideanModulo:ef,mapLinear:Ng,inverseLerp:Fg,lerp:Wo,damp:zg,pingpong:Ug,smoothstep:kg,smootherstep:Bg,randInt:Og,randFloat:Hg,randFloatSpread:Gg,seededRandom:Vg,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:qg,ceilPowerOfTwo:Kg,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:Zg,normalize:nf,denormalize:tf},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[a+0],d=s[a+1],m=s[a+2],w=s[a+3];if(f!==w||l!==u||c!==d||h!==m){let x=l*u+c*d+h*m+f*w;x<0&&(u=-u,d=-d,m=-m,w=-w,x=-x);let g=1-o;if(x<.9995){let _=Math.acos(x),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+w*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+w*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new X,Fp=new Wi,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],w=r[0],x=r[3],g=r[6],_=r[1],M=r[4],y=r[7],T=r[2],v=r[5],p=r[8];return s[0]=a*w+o*_+l*T,s[3]=a*x+o*M+l*v,s[6]=a*g+o*y+l*p,s[1]=c*w+h*_+f*T,s[4]=c*x+h*M+f*v,s[7]=c*g+h*y+f*p,s[2]=u*w+d*_+m*T,s[5]=u*x+d*M+m*v,s[8]=u*g+d*y+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,m=t*f+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return e[0]=f*w,e[1]=(r*c-h*i)*w,e[2]=(o*i-r*a)*w,e[3]=u*w,e[4]=(h*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=d*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new et,zp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);St=Yg();Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pa===void 0&&(pa=za("canvas")),pa.width=e.width,pa.height=e.height;let r=pa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vr(t[i]/255)*255):t[i]=Vr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ku(r[a].image)):s.push(Ku(r[a]))}else s=Ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}};$g=0,Zu=new X,jn=class n extends Ir{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Er,r=Er,s=Gn,a=Kr,o=qi,l=mi,c=n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Zr(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gd;jn.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],w=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-w)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+w)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(g+1)/2,v=(h+u)/4,p=(f+w)/4,b=(m+x)/4;return M>y&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=v/i,s=p/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=v/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=p/s,r=b/s),this.set(i,r,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(f-w)*(f-w)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(f-w)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new jn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yo=class extends jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Kc=class extends jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,h,f,u,d,m,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,f,u,d,m,w,x)}set(e,t,i,r,s,a,o,l,c,h,f,u,d,m,w,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=w,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ma.setFromMatrixColumn(e,0).length(),s=1/ma.setFromMatrixColumn(e,1).length(),a=1/ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,w=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-w*c,t[9]=-o*l,t[2]=w-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,w=c*f;t[0]=u+w*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=w+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,w=c*f;t[0]=u-w*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=w-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,w=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+w,t[1]=l*f,t[5]=w*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,w=o*c;t[0]=l*h,t[4]=w-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-w*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,w=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+w,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=w*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Qg)}lookAt(e,t,i){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),rs.crossVectors(i,wi),rs.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),rs.crossVectors(i,wi)),rs.normalize(),tc.crossVectors(wi,rs),r[0]=rs.x,r[4]=tc.x,r[8]=wi.x,r[1]=rs.y,r[5]=tc.y,r[9]=wi.y,r[2]=rs.z,r[6]=tc.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],w=i[6],x=i[10],g=i[14],_=i[3],M=i[7],y=i[11],T=i[15],v=r[0],p=r[4],b=r[8],I=r[12],A=r[1],D=r[5],R=r[9],P=r[13],F=r[2],O=r[6],H=r[10],q=r[14],ie=r[3],L=r[7],B=r[11],Q=r[15];return s[0]=a*v+o*A+l*F+c*ie,s[4]=a*p+o*D+l*O+c*L,s[8]=a*b+o*R+l*H+c*B,s[12]=a*I+o*P+l*q+c*Q,s[1]=h*v+f*A+u*F+d*ie,s[5]=h*p+f*D+u*O+d*L,s[9]=h*b+f*R+u*H+d*B,s[13]=h*I+f*P+u*q+d*Q,s[2]=m*v+w*A+x*F+g*ie,s[6]=m*p+w*D+x*O+g*L,s[10]=m*b+w*R+x*H+g*B,s[14]=m*I+w*P+x*q+g*Q,s[3]=_*v+M*A+y*F+T*ie,s[7]=_*p+M*D+y*O+T*L,s[11]=_*b+M*R+y*H+T*B,s[15]=_*I+M*P+y*q+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],w=e[7],x=e[11],g=e[15],_=l*d-c*u,M=o*d-c*f,y=o*u-l*f,T=a*d-c*h,v=a*u-l*h,p=a*f-o*h;return t*(w*_-x*M+g*y)-i*(m*_-x*T+g*v)+r*(m*M-w*T+g*p)-s*(m*y-w*v+x*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],w=e[13],x=e[14],g=e[15],_=t*o-i*a,M=t*l-r*a,y=t*c-s*a,T=i*l-r*o,v=i*c-s*o,p=r*c-s*l,b=h*w-f*m,I=h*x-u*m,A=h*g-d*m,D=f*x-u*w,R=f*g-d*w,P=u*g-d*x,F=_*P-M*R+y*D+T*A-v*I+p*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*P-l*R+c*D)*O,e[1]=(r*R-i*P-s*D)*O,e[2]=(w*p-x*v+g*T)*O,e[3]=(u*v-f*p-d*T)*O,e[4]=(l*A-a*P-c*I)*O,e[5]=(t*P-r*A+s*I)*O,e[6]=(x*y-m*p-g*M)*O,e[7]=(h*p-u*y+d*M)*O,e[8]=(a*R-o*A+c*b)*O,e[9]=(i*A-t*R-s*b)*O,e[10]=(m*v-w*y+g*_)*O,e[11]=(f*y-h*v-d*_)*O,e[12]=(o*I-a*D-l*b)*O,e[13]=(t*D-i*I+r*b)*O,e[14]=(w*M-m*T-x*_)*O,e[15]=(h*T-f*M+u*_)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,m=s*f,w=a*h,x=a*f,g=o*f,_=l*c,M=l*h,y=l*f,T=i.x,v=i.y,p=i.z;return r[0]=(1-(w+g))*T,r[1]=(d+y)*T,r[2]=(m-M)*T,r[3]=0,r[4]=(d-y)*v,r[5]=(1-(u+g))*v,r[6]=(x+_)*v,r[7]=0,r[8]=(m+M)*p,r[9]=(x-_)*p,r[10]=(1-(u+w))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ma.set(r[0],r[1],r[2]).length(),o=ma.set(r[4],r[5],r[6]).length(),l=ma.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ar.copy(this);let c=1/a,h=1/o,f=1/l;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=h,ar.elements[5]*=h,ar.elements[6]*=h,ar.elements[8]*=f,ar.elements[9]*=f,ar.elements[10]*=f,t.setFromRotationMatrix(ar),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Vi,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),m,w;if(l)m=s/(a-s),w=a*s/(a-s);else if(o===Vi)m=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Fa)m=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Vi,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),m,w;if(l)m=1/(a-s),w=a/(a-s);else if(o===Vi)m=-2/(a-s),w=-(a+s)/(a-s);else if(o===Fa)m=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ma=new X,ar=new ct,jg=new X(0,0,0),Qg=new X(1,1,1),rs=new X,tc=new X,wi=new X,kp=new ct,Bp=new Wi,Xi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e2=0,Op=new X,ga=new Wi,kr=new ct,nc=new X,Do=new X,t2=new X,n2=new Wi,Hp=new X(1,0,0),Gp=new X(0,1,0),Vp=new X(0,0,1),Wp={type:"added"},i2={type:"removed"},xa={type:"childadded",child:null},Yu={type:"childremoved",child:null},Ju=!0,$u=!0,Pn=class n extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Xi,i=new Wi,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new et}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Ju,this.matrixWorldAutoUpdate=$u,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(Hp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return Op.copy(e).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kr.lookAt(Do,nc,this.up):kr.lookAt(nc,Do,this.up),this.quaternion.setFromRotationMatrix(kr),r&&(kr.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(kr),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wp),xa.child=e,this.dispatchEvent(xa),xa.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i2),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kr.multiply(e.parent.matrixWorld)),e.applyMatrix4(kr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wp),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,t2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,n2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u=e}};Pn.DEFAULT_UP=new X(0,1,0);Un=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r2={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,i),g=this._getHandJoint(c,w);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},a1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Ds={h:0,s:0,l:0};Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=ef(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ju(a,s,e+1/3),this.g=ju(a,s,e),this.b=ju(a,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let i=a1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return St.workingToColorSpace(Jn.copy(this),e),Math.round(pt(Jn.r*255,0,255))*65536+Math.round(pt(Jn.g*255,0,255))*256+Math.round(pt(Jn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,r=Jn.g,s=Jn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Hn){St.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,r=Jn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(Ds),or.s===0&&(or.h=Ds.h),Ds.s===0&&(Ds.h=or.h);let i=Wo(or.h,Ds.h,t),r=Wo(or.s,Ds.s,t),s=Wo(or.l,Ds.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Ye;Ye.NAMES=a1;Ga=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Va=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=new X,Br=new X,Qu=new X,Or=new X,_a=new X,va=new X,Xp=new X,ed=new X,td=new X,nd=new X,id=new Ct,rd=new Ct,sd=new Ct,Wa=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),lr.subVectors(e,t),r.cross(lr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){lr.subVectors(r,t),Br.subVectors(i,t),Qu.subVectors(e,t);let a=lr.dot(lr),o=lr.dot(Br),l=lr.dot(Qu),c=Br.dot(Br),h=Br.dot(Qu),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Or)===null?!1:Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Or.x),l.addScaledVector(a,Or.y),l.addScaledVector(o,Or.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return id.setScalar(0),rd.setScalar(0),sd.setScalar(0),id.fromBufferAttribute(e,t),rd.fromBufferAttribute(e,i),sd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(id,s.x),a.addScaledVector(rd,s.y),a.addScaledVector(sd,s.z),a}static isFrontFacing(e,t,i,r){return lr.subVectors(i,t),Br.subVectors(e,t),lr.cross(Br).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),lr.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;_a.subVectors(r,i),va.subVectors(s,i),ed.subVectors(e,i);let l=_a.dot(ed),c=va.dot(ed);if(l<=0&&c<=0)return t.copy(i);td.subVectors(e,r);let h=_a.dot(td),f=va.dot(td);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(_a,a);nd.subVectors(e,s);let d=_a.dot(nd),m=va.dot(nd);if(m>=0&&d<=m)return t.copy(s);let w=d*c-l*m;if(w<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(va,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Xp.subVectors(s,r),o=(f-h)/(f-h+(d-m)),t.copy(r).addScaledVector(Xp,o);let g=1/(x+w+u);return a=w*g,o=u*g,t.copy(i).addScaledVector(_a,a).addScaledVector(va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cr):cr.fromBufferAttribute(s,a),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lo),rc.subVectors(this.max,Lo),ya.subVectors(e.a,Lo),ba.subVectors(e.b,Lo),Sa.subVectors(e.c,Lo),!ad(s2,ya,ba,Sa,rc)))return!1;ss.subVectors(ba,ya),as.subVectors(Sa,ba),Ls.subVectors(ya,Sa);let t=[0,-ss.z,ss.y,0,-as.z,as.y,0,-Ls.z,Ls.y,ss.z,0,-ss.x,as.z,0,-as.x,Ls.z,0,-Ls.x,-ss.y,ss.x,0,-as.y,as.x,0,-Ls.y,Ls.x,0];return ad(t,ya,ba,Sa,rc)?(sc.crossVectors(ss,as),t=[sc.x,sc.y,sc.z],ad(t,ya,ba,Sa,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hr=[new X,new X,new X,new X,new X,new X,new X,new X],cr=new X,ic=new Ai,ya=new X,ba=new X,Sa=new X,ss=new X,as=new X,Ls=new X,Lo=new X,rc=new X,sc=new X,Ns=new X,s2=[1,0,0,0,1,0,0,0,1];Mn=new X,ac=new qe,a2=0,fi=class extends Ir{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}},ls=class extends fi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Xa=class extends fi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},it=class extends fi{constructor(e,t,i){super(new Float32Array(e),t,i)}},o2=new Ai,No=new X,od=new X,Ei=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):o2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(od)),this.expandByPoint(No.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l2=0,Gi=new ct,ld=new Pn,Ma=new X,Ti=new Ai,Fo=new Ai,Tr=new X,oc=new X,lc=new X,Ht=class n extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?Xa:ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,i){return Gi.makeTranslation(e,t,i),this.applyMatrix4(Gi),this}scale(e,t,i){return Gi.makeScale(e,t,i),this.applyMatrix4(Gi),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(oc.addVectors(this.boundingBox.min,Ti.min),lc.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(oc),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(oc.addVectors(Ti.min,Fo.min),lc.addVectors(Ti.max,Fo.max),Ti.expandByPoint(oc),Ti.expandByPoint(lc)):(Ti.expandByPoint(Fo.min),Ti.expandByPoint(Fo.max))}Ti.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Tr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tr.fromBufferAttribute(o,c),l&&(Ma.fromBufferAttribute(e,c),Tr.add(Ma)),r=Math.max(r,i.distanceToSquared(Tr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new X,l[I]=new X;let h=new X,f=new X,u=new X,d=new qe,m=new qe,w=new qe,x=new X,g=new X;function _(I,A,D){c[I]=c[A]=c[D]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,D),d.fromBufferAttribute(s,I),m.fromBufferAttribute(s,A),w.fromBufferAttribute(s,D),f.sub(h),u.sub(h),m.sub(d),w.sub(d);let R=1/(m.x*w.y-w.x*m.y);isFinite(R)&&(x.copy(f).multiplyScalar(w.y).addScaledVector(u,-m.y).multiplyScalar(R),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-w.x).multiplyScalar(R),o[I].add(x),o[A].add(x),o[D].add(x),l[I].add(g),l[A].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,A=M.length;I<A;++I){let D=M[I],R=D.start,P=D.count;for(let F=R,O=Math.min(e.count,R+P);F<O;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new X,T=new X,v=new X,p=new X;function b(I){v.fromBufferAttribute(r,I),p.copy(v);let A=o[I];y.copy(A),y.sub(v.multiplyScalar(v.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),T.crossVectors(p,A);let R=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,A=i.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),w=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,x),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tr.fromBufferAttribute(e,t),Tr.normalize(),e.setXYZ(t,Tr.x,Tr.y,Tr.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?d=l[w]*o.data.stride+o.offset:d=l[w]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new fi(u,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ri=new X,qa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new fi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.data.array)}},cd=new X,c2=new X,h2=new et,hr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=cd.subVectors(i,t).cross(c2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(cd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h2.getNormalMatrix(e),r=this.coplanarPoint(cd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u2=0,ur=class extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=so,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Nd,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nc,this.stencilZFail=Nc,this.stencilZPass=Nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zo=new X,Ta=new X,Aa=new X,Ea=new qe,Uo=new qe,o1=new ct,cc=new X,ko=new X,hc=new X,Kp=new qe,hd=new qe,Zp=new qe,Us=class extends Pn{constructor(e=new cs){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jo(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new qa(i,3,0,!1)),wa.setAttribute("uv",new qa(i,2,3,!1))}this.geometry=wa,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),o1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;uc(cc.set(-.5,-.5,0),Aa,a,Ta,r,s),uc(ko.set(.5,-.5,0),Aa,a,Ta,r,s),uc(hc.set(.5,.5,0),Aa,a,Ta,r,s),Kp.set(0,0),hd.set(1,0),Zp.set(1,1);let o=e.ray.intersectTriangle(cc,ko,hc,!1,zo);if(o===null&&(uc(ko.set(-.5,.5,0),Aa,a,Ta,r,s),hd.set(0,1),o=e.ray.intersectTriangle(cc,hc,ko,!1,zo),o===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Wa.getInterpolation(zo,cc,ko,hc,Kp,hd,Zp,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Gr=new X,ud=new X,dc=new X,fc=new X,ks=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ud.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(ud);let s=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=fc.dot(this.direction),l=-fc.dot(dc),c=fc.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let w=1/h;f*=w,u*=w,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ud).addScaledVector(dc,u),d}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,w=t.y-a.y,x=t.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,y=Math.abs(l),T=Math.abs(c),v=Math.abs(h),p,b,I,A,D,R,P,F,O,H,q,ie;if(y>=T&&y>=v?(I=l,R=f,O=m,ie=g,l>=0?(p=c,b=h,A=u,D=d,P=w,F=x,H=_,q=M):(p=h,b=c,A=d,D=u,P=x,F=w,H=M,q=_)):T>=v?(I=c,R=u,O=w,ie=_,c>=0?(p=h,b=l,A=d,D=f,P=x,F=m,H=M,q=g):(p=l,b=h,A=f,D=d,P=m,F=x,H=g,q=M)):(I=h,R=d,O=x,ie=M,h>=0?(p=l,b=c,A=f,D=u,P=m,F=w,H=g,q=_):(p=c,b=l,A=u,D=f,P=w,F=m,H=_,q=g)),I===0)return null;let L=p/I,B=b/I,Q=1/I,le=A-L*R,De=D-B*R,ee=P-L*O,oe=F-B*O,be=H-L*ie,ze=q-B*ie,ge=be*oe-ze*ee,Le=le*ze-De*be,wt=ee*De-oe*le;if(r){if(ge<0||Le<0||wt<0)return null}else if((ge<0||Le<0||wt<0)&&(ge>0||Le>0||wt>0))return null;let ke=ge+Le+wt;if(ke===0)return null;let at=Q*(ge*R+Le*O+wt*ie);return(ke>0?at<0:at>0)?null:this.at(at/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yp=new ct,Fs=new ks,pc=new Ei,Jp=new X,mc=new X,gc=new X,xc=new X,$p=new X,jp=new X,Qp=new X,_c=new qe,vc=new qe,yc=new qe,dd=new Ct,bc=new Ct,e0=new X,Sc=new X,Gt=class extends Pn{constructor(e=new Ht,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){bc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(dd.fromBufferAttribute(a[c],t),o?bc.addScaledVector(dd,f):bc.addScaledVector(dd.sub(i),f))}i.add(bc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(pc.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(pc,Jp)===null||Fs.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Yp.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Yp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,w=u.length;m<w;m++){let x=u[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let v=o.getX(y),p=o.getX(y+1),b=o.getX(y+2);r=Mc(this,g,e,i,c,h,f,v,p,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),w=Math.min(o.count,d.start+d.count);for(let x=m,g=w;x<g;x+=3){let _=o.getX(x),M=o.getX(x+1),y=o.getX(x+2);r=Mc(this,a,e,i,c,h,f,_,M,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,w=u.length;m<w;m++){let x=u[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let v=y,p=y+1,b=y+2;r=Mc(this,g,e,i,c,h,f,v,p,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let x=m,g=w;x<g;x+=3){let _=x,M=x+1,y=x+2;r=Mc(this,a,e,i,c,h,f,_,M,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};Bo=new Ct,t0=new Ct,n0=new Ct,i0=new Ct,Oo=new Ct,wc=new X,fd=new Ei,r0=new ct,pd=new ks,$o=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vd,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fd.copy(this.boundingSphere),fd.applyMatrix4(r),e.ray.intersectsSphere(fd)!==!1&&(r0.copy(r).invert(),pd.copy(e.ray).applyMatrix4(r0),!(this.boundingBox!==null&&pd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Oo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Oo),i.x=Oo.x,i.y=Oo.y,i.z=Oo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;t0.fromBufferAttribute(r.attributes.skinIndex,e),n0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Bo.copy(t),t.set(0,0,0,0)):(Bo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=n0.getComponent(s);if(a!==0){let o=t0.getComponent(s);i0.copy(Bo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(i0,a)}}return t.isVector4&&(t.w=Bo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ka=class extends Pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},hs=class extends jn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Qt,h=Qt,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s0=new ct,f2=new ct,jo=class n{constructor(e=[],t=[]){this.uuid=Zr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:f2;s0.multiplyMatrices(o,t[s]),s0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new hs(t,e,e,qi,Qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(Xe("Skeleton: No bone found with UUID:",s),a=new Ka),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Za=class extends fi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new ct,a0=new ct,Tc=[],o0=new Ai,p2=new ct,Ho=new Gt,Go=new Ei,Ya=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,p2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ra),o0.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(o0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ra),Go.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),e.ray.intersectsSphere(Go)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ra),a0.multiplyMatrices(i,Ra),Ho.matrixWorld=a0,Ho.raycast(e,Tc);for(let a=0,o=Tc.length;a<o;a++){let l=Tc[a];l.instanceId=s,l.object=this,t.push(l)}Tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(r*this.count),r,this.count,mh,Qn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new Ei,m2=new qe(.5,.5),Ac=new X,us=class{constructor(e=new hr,t=new hr,i=new hr,r=new hr,s=new hr,a=new hr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],w=s[9],x=s[10],g=s[11],_=s[12],M=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-a,d-h,g-m,T-_).normalize(),r[1].setComponents(c+a,d+h,g+m,T+_).normalize(),r[2].setComponents(c+o,d+f,g+w,T+M).normalize(),r[3].setComponents(c-o,d-f,g-w,T-M).normalize(),i)r[4].setComponents(l,u,x,y).normalize(),r[5].setComponents(c-l,d-u,g-x,T-y).normalize();else if(r[4].setComponents(c-l,d-u,g-x,T-y).normalize(),t===Vi)r[5].setComponents(c+l,d+u,g+x,T+y).normalize();else if(t===Fa)r[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=m2.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ac.x=r.normal.x>0?e.max.x:e.min.x,Ac.y=r.normal.y>0?e.max.y:e.min.y,Ac.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l0=new ct,Zc=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];l0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new us),i[r].setFromProjectionMatrix(l0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new us),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Ja=class extends ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c0=new ct,wd=new ks,Ec=new Ei,Rc=new X,Qo=class extends Pn{constructor(e=new Ht,t=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Ec.radius+=s,e.ray.intersectsSphere(Ec)===!1)return;c0.copy(r).invert(),wd.copy(e.ray).applyMatrix4(c0);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,w=d;m<w;m++){let x=c.getX(m);Rc.fromBufferAttribute(f,x),h0(Rc,x,l,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,w=d;m<w;m++)Rc.fromBufferAttribute(f,m),h0(Rc,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};el=class extends jn{constructor(e=[],t=qr,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends jn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xr=class extends jn{constructor(e,t,i=fr,r,s,a,o=Qt,l=Qt,c,h=Cr,f=1){if(h!==Cr&&h!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends Xr{constructor(e,t=fr,i=qr,r,s,a=Qt,o=Qt,l,c=Cr){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class n extends Ht{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(f,2));function m(w,x,g,_,M,y,T,v,p,b,I){let A=y/p,D=T/b,R=y/2,P=T/2,F=v/2,O=p+1,H=b+1,q=0,ie=0,L=new X;for(let B=0;B<H;B++){let Q=B*D-P;for(let le=0;le<O;le++){let De=le*A-R;L[w]=De*_,L[x]=Q*M,L[g]=F,c.push(L.x,L.y,L.z),L[w]=0,L[x]=0,L[g]=v>0?1:-1,h.push(L.x,L.y,L.z),f.push(le/p),f.push(1-B/b),q+=1}}for(let B=0;B<b;B++)for(let Q=0;Q<p;Q++){let le=u+Q+O*B,De=u+Q+O*(B+1),ee=u+(Q+1)+O*(B+1),oe=u+(Q+1)+O*B;l.push(le,De,oe),l.push(De,ee,oe),ie+=6}o.addGroup(d,ie,I),d+=ie,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Bs=class n extends Ht{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new X,h=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ri=class n extends Ht{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],m=0,w=[],x=i/2,g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function _(){let y=new X,T=new X,v=0,p=(t-e)/i;for(let b=0;b<=s;b++){let I=[],A=b/s,D=A*(t-e)+e;for(let R=0;R<=r;R++){let P=R/r,F=P*l+o,O=Math.sin(F),H=Math.cos(F);T.x=D*O,T.y=-A*i+x,T.z=D*H,f.push(T.x,T.y,T.z),y.set(O,p,H).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-A),I.push(m++)}w.push(I)}for(let b=0;b<r;b++)for(let I=0;I<s;I++){let A=w[I][b],D=w[I+1][b],R=w[I+1][b+1],P=w[I][b+1];(e>0||I!==0)&&(h.push(A,D,P),v+=3),(t>0||I!==s-1)&&(h.push(D,R,P),v+=3)}c.addGroup(g,v,0),g+=v}function M(y){let T=m,v=new qe,p=new X,b=0,I=y===!0?e:t,A=y===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*A,0),u.push(0,A,0),d.push(.5,.5),m++;let D=m;for(let R=0;R<=r;R++){let F=R/r*l+o,O=Math.cos(F),H=Math.sin(F);p.x=I*H,p.y=x*A,p.z=I*O,f.push(p.x,p.y,p.z),u.push(0,A,0),v.x=O*.5+.5,v.y=H*.5*A+.5,d.push(v.x,v.y),m++}for(let R=0;R<r;R++){let P=T+R,F=D+R;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class n extends Ri{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class n extends Ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new X,y=new X,T=new X;for(let v=0;v<t.length;v+=3)d(t[v+0],M),d(t[v+1],y),d(t[v+2],T),l(M,y,T,_)}function l(_,M,y,T){let v=T+1,p=[];for(let b=0;b<=v;b++){p[b]=[];let I=_.clone().lerp(y,b/v),A=M.clone().lerp(y,b/v),D=v-b;for(let R=0;R<=D;R++)R===0&&b===v?p[b][R]=I:p[b][R]=I.clone().lerp(A,R/D)}for(let b=0;b<v;b++)for(let I=0;I<2*(v-b)-1;I++){let A=Math.floor(I/2);I%2===0?(u(p[b][A+1]),u(p[b+1][A]),u(p[b][A])):(u(p[b][A+1]),u(p[b+1][A+1]),u(p[b+1][A]))}}function c(_){let M=new X;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(_),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let _=new X;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let y=x(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],T=a[_+4],v=Math.max(M,y,T),p=Math.min(M,y,T);v>.9&&p<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let _=new X,M=new X,y=new X,T=new X,v=new qe,p=new qe,b=new qe;for(let I=0,A=0;I<s.length;I+=9,A+=6){_.set(s[I+0],s[I+1],s[I+2]),M.set(s[I+3],s[I+4],s[I+5]),y.set(s[I+6],s[I+7],s[I+8]),v.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(_).add(M).add(y).divideScalar(3);let D=x(T);w(v,A+0,_,D),w(p,A+2,M,D),w(b,A+4,y,D)}}function w(_,M,y,T){T<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},ja=class n extends $a{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],u=i[r+1]-h,d=(a-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new qe:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new ct;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(pt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};u0=new X,d0=new X,md=new rf,gd=new rf,xd=new rf,sl=class extends Yc{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(d0.subVectors(r[0],r[1]).add(r[0]),c=d0);let f=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(u0.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=u0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),w=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);w<1e-4&&(w=1),m<1e-4&&(m=w),x<1e-4&&(x=w),md.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,w,x),gd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,w,x),xd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,w,x)}else this.curveType==="catmullrom"&&(md.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),gd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),xd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(md.calc(l),gd.calc(l),xd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},al=class n extends $a{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Os=class n extends $a{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},dr=class n extends Ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],w=[],x=[];for(let g=0;g<h;g++){let _=g*u-a;for(let M=0;M<c;M++){let y=M*f-s;m.push(y,-_,0),w.push(0,0,1),x.push(M/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),v=_+1+c*g;d.push(M,y,v),d.push(y,T,v)}this.setIndex(d),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(w,3)),this.setAttribute("uv",new it(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ol=class n extends Ht{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/r,d=new X,m=new qe;for(let w=0;w<=r;w++){for(let x=0;x<=i;x++){let g=s+x/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let w=0;w<r;w++){let x=w*(i+1);for(let g=0;g<i;g++){let _=g+x,M=_,y=_+i+1,T=_+i+2,v=_+1;o.push(M,y,v),o.push(y,T,v)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qa=class n extends Ht{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new X,u=new X,d=[],m=[],w=[],x=[];for(let g=0;g<=i;g++){let _=[],M=g/i,y=a+M*o,T=e*Math.cos(y),v=Math.sqrt(e*e-T*T),p=0;g===0&&a===0?p=.5/t:g===i&&l===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let I=b/t,A=r+I*s;f.x=-v*Math.cos(A),f.y=T,f.z=v*Math.sin(A),m.push(f.x,f.y,f.z),u.copy(f).normalize(),w.push(u.x,u.y,u.z),x.push(I+p,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let M=h[g][_+1],y=h[g][_],T=h[g+1][_],v=h[g+1][_+1];(g!==0||a>0)&&d.push(M,y,v),(g!==i-1||l<Math.PI)&&d.push(y,T,v)}this.setIndex(d),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(w,3)),this.setAttribute("uv",new it(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ci=class n extends Ht{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=new X,d=new X,m=new X;for(let w=0;w<=i;w++){let x=a+w/i*o;for(let g=0;g<=r;g++){let _=g/r*s;d.x=(e+t*Math.cos(x))*Math.cos(_),d.y=(e+t*Math.cos(x))*Math.sin(_),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/r),f.push(w/i)}}for(let w=1;w<=i;w++)for(let x=1;x<=r;x++){let g=(r+1)*w+x-1,_=(r+1)*(w-1)+x-1,M=(r+1)*(w-1)+x,y=(r+1)*w+x;l.push(g,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};l1={clone:Ks,merge:ei},x2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x2,this.fragmentShader=_2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=g2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wn=class extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$c=class extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ds=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends ds{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sd:s=e,o=2*t-i;break;case Md:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sd:a=e,l=2*i-t;break;case Md:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),w=m*m,x=w*m,g=-u*x+2*u*w-u*m,_=(1+u)*x+(-1.5-2*u)*w+(-.5+u)*m+1,M=(-1-d)*x+(1.5+d)*w+.5*m,y=d*x-d*w;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+_*a[c+T]+M*a[l+T]+y*a[f+T];return s}},eh=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},th=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nh=class extends ds{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(r-t),w=1-m;for(let x=0;x!==o;++x)s[x]=a[c+x]*w+a[l+x]*m;return s}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let w=a[c+m],x=a[l+m],g=d*u+m*2,_=f[g],M=f[g+1],y=e*u+m*2,T=h[y],v=h[y+1],p=y2(i,t,_,T,r);s[m]=c1(p,w,M,v,x)}return s}};Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Cc(e.settings)&&(i.settings={inTangents:Ca(e.settings.inTangents,Array),outTangents:Ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case Wc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break;case yd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return yd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Cc(this.settings)&&(p0(this.settings.inTangents,e),p0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Cc(this.settings)&&(m0(this.settings.inTangents,e),m0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Lg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let w=t[f+m];if(w!==t[u+m]||w!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Cc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Wc;fs=class extends Ii{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;ih=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};ih.prototype.ValueTypeName="color";rh=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};rh.prototype.ValueTypeName="number";sh=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wi.slerpFlat(s,0,a,c-o,a,c,l);return s}},cl=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;ps=class extends Ii{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Xo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;ah=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};ah.prototype.ValueTypeName="vector";Fc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(g0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!g0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};oh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jh=new oh,eo=class{constructor(e){this.manager=e!==void 0?e:Jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";Ia=new WeakMap,lh=class extends eo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Fc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ia.get(a);f===void 0&&(f=[],Ia.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=za("img");function l(){h(),t&&t(this);let f=Ia.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ia.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),Fc.remove(`image:${e}`);let u=Ia.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Ia.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},hl=class extends eo{constructor(e){super(e)}load(e,t,i,r){let s=new jn,a=new lh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},to=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hs=class extends to{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_d=new ct,x0=new X,_0=new X,ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;x0.setFromMatrixPosition(e.matrixWorld),t.position.copy(x0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ic=new X,Pc=new Wi,Ar=new X,dl=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ic,Pc,Ar),Ar.x===1&&Ar.y===1&&Ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Pc,Ar.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ic,Pc,Ar),Ar.x===1&&Ar.y===1&&Ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Pc,Ar.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},os=new X,v0=new qe,y0=new qe,$n=class extends dl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,v0,y0),t.subVectors(y0,v0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Td=class extends ul{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}},Pr=class extends to{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends dl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ad=class extends ul{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Ad}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Pa=-90,Da=1,io=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $n(Pa,Da,e,t);r.layers=this.layers,this.add(r);let s=new $n(Pa,Da,e,t);s.layers=this.layers,this.add(s);let a=new $n(Pa,Da,e,t);a.layers=this.layers,this.add(a);let o=new $n(Pa,Da,e,t);o.layers=this.layers,this.add(o);let l=new $n(Pa,Da,e,t);l.layers=this.layers,this.add(l);let c=new $n(Pa,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ch=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af="\\[\\]\\.:\\/",b2=new RegExp("["+af+"]","g"),of="[^"+af+"]",S2="[^"+af.replace("\\.","")+"]",M2=/((?:WC+[\/:])*)/.source.replace("WC",of),w2=/(WCOD+)?/.source.replace("WCOD",S2),T2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),A2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),E2=new RegExp("^"+M2+w2+T2+A2+"$"),R2=["material","materials","bones","map"],Dc=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,i){let r=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b2,"")}static parseTrackName(e){let t=E2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);R2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dc.includes(i)||Dc.includes(t.objectIndex)||Dc.includes(r)||Dc.includes(s)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Ed;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ky=new Float32Array(1),b0=new ct,fl=class{constructor(e,t,i=0,r=1/0){this.ray=new ks(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return b0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b0),this}intersectObject(e,t=!0,i=[]){return Rd(e,this,i,t),i.sort(S0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Rd(e[r],this,i,t);return i.sort(S0),i}};Cd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function P1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function N2(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(r);let d=0;for(let m=1;m<u.length;m++){let w=u[d],x=u[m];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,w=u.length;m<w;m++){let x=u[m];n.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}function eu(n,e,t){return new Rl(n,{minFilter:Kr,generateMipmaps:e,type:pr,colorSpace:qo,depthBuffer:t})}function lo(n,e,t){return new pi({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Vn,blending:Ws,depthTest:!1,depthWrite:!1})}function h1(n){return lo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u1(n){return lo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function g4(){return lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function _4(n,e,t,i,r,s){let a=new Ye(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function w(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let p=v.mapping;(p===qr||p===gs||p===ml||p===gl)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(T):v=e.get(v)}return v}function x(T){let v=T.background,p=d.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==b){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new df(n)),p.renderTarget=m.fromTexture(v,b,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(T){let v=!1,p=w(T);p===null?M(a,o):p&&p.isColor&&(M(p,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,v){let p=w(v);p&&p.isCubeTexture?(c===void 0&&(c=new Gt(new ai(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Ks(Fr.backgroundCube.uniforms),vertexShader:Fr.backgroundCube.vertexShader,fragmentShader:Fr.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x4.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(D1),c.material.toneMapped=St.getTransfer(p.colorSpace)!==Nt,(h!==p||f!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Gt(new dr(2,2),new pi({name:"BackgroundMaterial",uniforms:Ks(Fr.background.uniforms),vertexShader:Fr.background.vertexShader,fragmentShader:Fr.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=St.getTransfer(p.colorSpace)!==Nt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,v){T.getRGB($h,sf(n)),t.buffers.color.setClear($h.r,$h.g,$h.b,v,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:_,dispose:y}}function v4(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(D,R,P,F,O){let H=!1,q=f(D,F,P,R);s!==q&&(s=q,c(s.object)),H=d(D,F,P,O),H&&m(D,F,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(D,R,P,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,R,P,F){let O=F.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let q=D.isInstancedMesh===!0?D.id:0,ie=H[q];ie===void 0&&(ie={},H[q]=ie);let L=ie[P.id];L===void 0&&(L={},ie[P.id]=L);let B=L[O];return B===void 0&&(B=u(l()),L[O]=B),B}function u(D){let R=[],P=[],F=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:D,attributes:{},index:null}}function d(D,R,P,F){let O=s.attributes,H=R.attributes,q=0,ie=P.getAttributes();for(let L in ie)if(ie[L].location>=0){let Q=O[L],le=H[L];if(le===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(le=D.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;q++}return s.attributesNum!==q||s.index!==F}function m(D,R,P,F){let O={},H=R.attributes,q=0,ie=P.getAttributes();for(let L in ie)if(ie[L].location>=0){let Q=H[L];Q===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),O[L]=le,q++}s.attributes=O,s.attributesNum=q,s.index=F}function w(){let D=s.newAttributes;for(let R=0,P=D.length;R<P;R++)D[R]=0}function x(D){g(D,0)}function g(D,R){let P=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;P[D]=1,F[D]===0&&(n.enableVertexAttribArray(D),F[D]=1),O[D]!==R&&(n.vertexAttribDivisor(D,R),O[D]=R)}function _(){let D=s.newAttributes,R=s.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==D[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function M(D,R,P,F,O,H,q){q===!0?n.vertexAttribIPointer(D,R,P,O,H):n.vertexAttribPointer(D,R,P,F,O,H)}function y(D,R,P,F){w();let O=F.attributes,H=P.getAttributes(),q=R.defaultAttributeValues;for(let ie in H){let L=H[ie];if(L.location>=0){let B=O[ie];if(B===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let Q=B.normalized,le=B.itemSize,De=e.get(B);if(De===void 0)continue;let ee=De.buffer,oe=De.type,be=De.bytesPerElement,ze=oe===n.INT||oe===n.UNSIGNED_INT||B.gpuType===dh;if(B.isInterleavedBufferAttribute){let ge=B.data,Le=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,wt=B.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<L.locationSize;ke++)g(L.location+ke,ge.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<L.locationSize;ke++)x(L.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ke=0;ke<L.locationSize;ke++)M(L.location+ke,le/L.locationSize,oe,Q,Le*be,(wt+le/L.locationSize*ke)*be,ze)}else{if(B.isInstancedBufferAttribute){for(let ge=0;ge<L.locationSize;ge++)g(L.location+ge,B.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ge=0;ge<L.locationSize;ge++)x(L.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<L.locationSize;ge++)M(L.location+ge,le/L.locationSize,oe,Q,le*be,le/L.locationSize*ge*be,ze)}}else if(q!==void 0){let Q=q[ie];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(L.location,Q);break;case 3:n.vertexAttrib3fv(L.location,Q);break;case 4:n.vertexAttrib4fv(L.location,Q);break;default:n.vertexAttrib1fv(L.location,Q)}}}}_()}function T(){I();for(let D in i){let R=i[D];for(let P in R){let F=R[P];for(let O in F){let H=F[O];for(let q in H)h(H[q].object),delete H[q];delete F[O]}}delete i[D]}}function v(D){if(i[D.id]===void 0)return;let R=i[D.id];for(let P in R){let F=R[P];for(let O in F){let H=F[O];for(let q in H)h(H[q].object),delete H[q];delete F[O]}}delete i[D.id]}function p(D){for(let R in i){let P=i[R];for(let F in P){let O=P[F];if(O[D.id]===void 0)continue;let H=O[D.id];for(let q in H)h(H[q].object),delete H[q];delete O[D.id]}}}function b(D){for(let R in i){let P=i[R],F=D.isInstancedMesh===!0?D.id:0,O=P[F];if(O!==void 0){for(let H in O){let q=O[H];for(let ie in q)h(q[ie].object),delete q[ie];delete O[H]}delete P[F],Object.keys(P).length===0&&delete i[R]}}}function I(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:x,disableUnusedAttributes:_}}function y4(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function b4(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==qi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==mi&&p!==Qn&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:v}}function S4(n){let e=this,t=null,i=0,r=!1,s=!1,a=new hr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,w=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!r||m===null||m.length===0||s&&!x)s?h(null):c();else{let _=s?0:i,M=_*4,y=g.clippingState||null;l.value=y,y=h(m,u,M,d);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let w=f!==null?f.length:0,x=null;if(w!==0){if(x=l.value,m!==!0||x===null){let g=d+w*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,y=d;M!==w;++M,y+=4)a.copy(f[M]).applyMatrix4(_,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function R4(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${L1}u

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
	`)}function C4(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:N1}},`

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
	`)}function I4(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w4}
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
	`)}function P4(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===ml||d===gl)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let w=new Rl(m.height);return w.fromEquirectangularTexture(n,u),e.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ml||d===gl,w=d===qr||d===gs;if(m||w){let x=t.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new tu(n)),x=m?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return m&&_&&_.height>0||w&&_&&l(_)?(i===null&&(i=new tu(n)),x=m?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===ml?u.mapping=qr:d===gl&&(u.mapping=gs),u}function l(u){let d=0,m=6;for(let w=0;w<m;w++)u[w]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function D4(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Rr("WebGLRenderer: "+i+" extension not supported."),r}}}function L4(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let w=s.get(m);w&&(e.remove(w),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function h(m){let w=m.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function f(m){let w=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let _=w!==null?w.count:x.count-1,M=x.count>=65535?Xa:ls,y=new M(Math.ceil(_/3)*6,1),T=y.array;if(w!==null){let p=w.array;g=w.version;for(let b=0,I=0;b<_;b+=3){let A=p[b+0],D=p[b+1],R=p[b+2];T[I++]=A,T[I++]=D,T[I++]=D,T[I++]=R,T[I++]=R,T[I++]=A}}else{g=x.version;for(let p=0,b=0;p<_;p+=3){let I=p+0,A=p+1,D=p+2;T[b++]=I,T[b++]=A,T[b++]=A,T[b++]=D,T[b++]=D,T[b++]=I}}y.version=g;let v=s.get(m);v&&e.remove(v),s.set(m,y)}function u(m){let w=s.get(m);if(w){let x=m.index;x!==null&&w.version<x.version&&f(m)}else f(m);return s.get(m)}function d(){for(let m in r){let w=r[m].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function N4(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,s,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,s,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let w=0;for(let x=0;x<d;x++)w+=u[x];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F4(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function z4(n,e,t){let i=new WeakMap,r=new Ct;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let I=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),w===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let v=new Float32Array(y*T*4*f),p=new Yo(v,y,T,f);p.type=Qn,p.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let D=x[A],R=g[A],P=_[A],F=y*T*4*A;for(let O=0;O<D.count;O++){let H=O*b;d===!0&&(r.fromBufferAttribute(D,O),v[F+H+0]=r.x,v[F+H+1]=r.y,v[F+H+2]=r.z,v[F+H+3]=0),m===!0&&(r.fromBufferAttribute(R,O),v[F+H+4]=r.x,v[F+H+5]=r.y,v[F+H+6]=r.z,v[F+H+7]=0),w===!0&&(r.fromBufferAttribute(P,O),v[F+H+8]=r.x,v[F+H+9]=r.y,v[F+H+10]=r.z,v[F+H+11]=P.itemSize===4?r.w:1)}}u={count:f,texture:p,size:new qe(y,T)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let w=0;w<c.length;w++)d+=c[w];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function U4(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function B4(n,e,t,i,r,s){let a=new si(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ht;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let f=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Gt(h,f),d=new Gs(-1,1,1,-1,0,1),m=null,w=null,x=!1,g,_=null,M=[],y=!1,T=performance.now();this.setSize=function(v,p){a.setSize(v,p),o!==null&&o.setSize(v,p),l!==null&&l.setSize(v,p);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(v,p)}},this.setEffects=function(v){M=v,y=M.length>0&&M[0].isRenderPass===!0;let p=a.width,b=a.height;M.length>0&&o===null&&(o=new si(p,b,{type:pr,depthBuffer:!1,stencilBuffer:!1}),l=new si(p,b,{type:pr,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&M.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Xr(p,b),s===!0&&(c.format=Lr,c.type=qs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(p,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,p){if(x||v.toneMapping===Dr&&M.length===0)return!1;if(_=p,p!==null){let b=p.width,I=p.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return y===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Dr,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=g,x=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let I=a,A=o;for(let D=0;D<M.length;D++){let R=M[D];R.enabled!==!1&&(R.render(v,A,I,b),R.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(m!==v.outputColorSpace||w!==v.toneMapping){m=v.outputColorSpace,w=v.toneMapping,f.defines={},St.getTransfer(m)===Nt&&(f.defines.SRGB_TRANSFER="");let D=k4[w];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(_),v.render(u,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=p1[r];if(s===void 0&&(s=new Float32Array(r),p1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function iu(n,e){let t=m1[e];t===void 0&&(t=new Int32Array(e),m1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O4(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function G4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function V4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function W4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;_1.set(i),n.uniformMatrix2fv(this.addr,!1,_1),Ln(t,i)}}function X4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;x1.set(i),n.uniformMatrix3fv(this.addr,!1,x1),Ln(t,i)}}function q4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,i))return;g1.set(i),n.uniformMatrix4fv(this.addr,!1,g1),Ln(t,i)}}function K4(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Y4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function J4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function $4(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function Q4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function ru(n){return n.version===0&&(n.compareFunction=$d,n.needsUpdate=!0),n}function t_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ru(z1):s=F1,t.setTexture2D(e||s,r)}function n_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||B1,r)}function i_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ru(U1):s=O1,t.setTextureCube(e||s,r)}function r_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||k1,r)}function s_(n){switch(n){case 5126:return O4;case 35664:return H4;case 35665:return G4;case 35666:return V4;case 35674:return W4;case 35675:return X4;case 35676:return q4;case 5124:case 35670:return K4;case 35667:case 35671:return Z4;case 35668:case 35672:return Y4;case 35669:case 35673:return J4;case 5125:return $4;case 36294:return j4;case 36295:return Q4;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(n,e){n.uniform1fv(this.addr,e)}function o_(n,e){let t=co(e,this.size,2);n.uniform2fv(this.addr,t)}function l_(n,e){let t=co(e,this.size,3);n.uniform3fv(this.addr,t)}function c_(n,e){let t=co(e,this.size,4);n.uniform4fv(this.addr,t)}function h_(n,e){let t=co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u_(n,e){let t=co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d_(n,e){let t=co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f_(n,e){n.uniform1iv(this.addr,e)}function p_(n,e){n.uniform2iv(this.addr,e)}function m_(n,e){n.uniform3iv(this.addr,e)}function g_(n,e){n.uniform4iv(this.addr,e)}function x_(n,e){n.uniform1uiv(this.addr,e)}function __(n,e){n.uniform2uiv(this.addr,e)}function v_(n,e){n.uniform3uiv(this.addr,e)}function y_(n,e){n.uniform4uiv(this.addr,e)}function b_(n,e,t){let i=this.cache,r=e.length,s=iu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ru(z1):a=F1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function S_(n,e,t){let i=this.cache,r=e.length,s=iu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||B1,s[a])}function M_(n,e,t){let i=this.cache,r=e.length,s=iu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ru(U1):a=O1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function w_(n,e,t){let i=this.cache,r=e.length,s=iu(t,r);Dn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||k1,s[a])}function T_(n){switch(n){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return w_}}function v1(n,e){n.seq.push(e),n.map[e.id]=e}function A_(n,e,t){let i=n.name,r=i.length;for(hf.lastIndex=0;;){let s=hf.exec(i),a=hf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){v1(t,c===void 0?new ff(o,n,e):new pf(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new mf(o),v1(t,f)),t=f}}}function y1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function C_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function I_(n){St._getMatrix(b1,St.workingColorSpace,n);let e=`mat3( ${b1.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Ko:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function S1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+C_(n.getShaderSource(e),o)}else return s}function P_(n,e){let t=I_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function L_(n,e){let t=D_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function N_(){St.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),e=jh.y.toFixed(4),t=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function z_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function El(n){return n!==""}function M1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function w1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gf(n){return n.replace(k_,B_)}function B_(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}function T1(n){return n.replace(O_,H_)}function H_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function A1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function V_(n){return G_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function X_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function K_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q_[n.combine]||"ENVMAP_BLENDING_NONE"}function Z_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X_(t),f=K_(t),u=F_(t),d=z_(s),m=r.createProgram(),w,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),x.length>0&&(x+=`
`)):(w=[A1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),x=[A1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Dr?L_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,P_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),a=gf(a),a=M1(a,t),a=w1(a,t),o=gf(o),o=M1(o,t),o=w1(o,t),a=T1(a),o=T1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+w+a,M=g+x+o,y=y1(r,r.VERTEX_SHADER,_),T=y1(r,r.FRAGMENT_SHADER,M);r.attachShader(m,y),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function v(A){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(m)||"",R=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(T)||"",F=D.trim(),O=R.trim(),H=P.trim(),q=!0,ie=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,T);else{let L=S1(r,y,"vertex"),B=S1(r,T,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+L+`
`+B)}else F!==""?Xe("WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(ie=!1);ie&&(A.diagnostics={runnable:q,programLog:F,vertexShader:{log:O,prefix:w},fragmentShader:{log:H,prefix:x}})}r.deleteShader(y),r.deleteShader(T),p=new oo(r,m),b=U_(r,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(m,E_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}function J_(n){return n===xs||n===Sl||n===Ml}function $_(n,e,t,i,r,s){let a=new Oa,o=new xf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,I,A,D,R){let P=A.fog,F=D.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=e.get(p.envMap||O,H),ie=u[p.type],L=i.precision;p.precision!==null&&(L=i.getMaxPrecision(p.precision),L!==p.precision&&Xe("WebGLProgram.getParameters:",p.precision,"not supported, using",L,"instead."));let B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q=B!==void 0?B.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let De,ee,oe,be;if(ie){let Te=Fr[ie];De=Te.vertexShader,ee=Te.fragmentShader}else{De=p.vertexShader,ee=p.fragmentShader;let Te=o.getVertexShaderStage(p),ht=o.getFragmentShaderStage(p);o.update(p,Te,ht),oe=Te.id,be=ht.id}let ze=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,ke=!!p.map,at=!!p.matcap,Ce=!!q,tt=Ce&&q.isPMREMTexture===!0,Tt=!!p.aoMap,_t=!!p.lightMap,Ue=!!p.bumpMap&&p.wireframe===!1,gt=!!p.normalMap,nn=!!p.displacementMap,zt=!!p.emissiveMap,rn=!!p.metalnessMap,fn=!!p.roughnessMap,cn=p.anisotropy>0,W=p.clearcoat>0,vn=p.diffuseRoughness>0,Pt=p.dispersion>0,nt=p.retroreflectivity>0,pe=p.iridescence>0,N=p.sheen>0,G=p.transmission>0,ae=cn&&!!p.anisotropyMap,E=W&&!!p.clearcoatMap,S=W&&!!p.clearcoatNormalMap,k=W&&!!p.clearcoatRoughnessMap,K=vn&&!!p.diffuseRoughnessMap,Z=pe&&!!p.iridescenceMap,re=pe&&!!p.iridescenceThicknessMap,se=N&&!!p.sheenColorMap,j=N&&!!p.sheenRoughnessMap,$=!!p.specularMap,fe=!!p.specularColorMap,Me=!!p.specularIntensityMap,U=G&&!!p.transmissionMap,ne=G&&!!p.thicknessMap,he=!!p.gradientMap,me=!!p.alphaMap,Se=p.alphaTest>0,we=!!p.alphaHash,Je=!!p.extensions,ue=Dr;p.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ue=n.toneMapping);let lt=tt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Oe={shaderID:ie,shaderType:p.type,shaderName:p.name,vertexShader:De,fragmentShader:ee,defines:p.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:L,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ke,matcap:at,envMap:Ce,envMapMode:Ce&&q.mapping,envMapPMREM:tt,envMapMaxLod:tt?lt.length-1:null,envMapSize:tt?lt[0].width:null,aoMap:Tt,lightMap:_t,bumpMap:Ue,normalMap:gt,displacementMap:nn,emissiveMap:zt,normalMapObjectSpace:gt&&p.normalMapType===Y0,normalMapTangentSpace:gt&&p.normalMapType===wl,packedNormalMap:gt&&p.normalMapType===wl&&J_(p.normalMap.format),metalnessMap:rn,roughnessMap:fn,anisotropy:cn,anisotropyMap:ae,clearcoat:W,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:vn,diffuseRoughnessMap:K,dispersion:Pt,retroreflection:nt,iridescence:pe,iridescenceMap:Z,iridescenceThicknessMap:re,sheen:N,sheenColorMap:se,sheenRoughnessMap:j,specularMap:$,specularColorMap:fe,specularIntensityMap:Me,transmission:G,transmissionMap:U,thicknessMap:ne,gradientMap:he,opaque:p.transparent===!1&&p.blending===so&&p.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:we,combine:p.combine,mapUv:ke&&d(p.map.channel),aoMapUv:Tt&&d(p.aoMap.channel),lightMapUv:_t&&d(p.lightMap.channel),bumpMapUv:Ue&&d(p.bumpMap.channel),normalMapUv:gt&&d(p.normalMap.channel),displacementMapUv:nn&&d(p.displacementMap.channel),emissiveMapUv:zt&&d(p.emissiveMap.channel),metalnessMapUv:rn&&d(p.metalnessMap.channel),roughnessMapUv:fn&&d(p.roughnessMap.channel),anisotropyMapUv:ae&&d(p.anisotropyMap.channel),clearcoatMapUv:E&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:se&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:$&&d(p.specularMap.channel),specularColorMapUv:fe&&d(p.specularColorMap.channel),specularIntensityMapUv:Me&&d(p.specularIntensityMap.channel),transmissionMapUv:U&&d(p.transmissionMap.channel),thicknessMapUv:ne&&d(p.thicknessMap.channel),alphaMapUv:me&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gt||cn),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(ke||me),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&gt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:ke&&p.map.isVideoTexture===!0&&St.getTransfer(p.map.colorSpace)===Nt,decodeVideoTextureEmissive:zt&&p.emissiveMap.isVideoTexture===!0&&St.getTransfer(p.emissiveMap.colorSpace)===Nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===sn,flipSided:p.side===Vn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&p.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function w(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)b.push(I),b.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(x(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function x(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let b=u[p.type],I;if(b){let A=Fr[b];I=l1.clone(A.uniforms)}else I=p.uniforms;return I}function M(p,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Z_(n,b,p,r),c.push(I),h.set(b,I)),I}function y(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:v}}function j_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Q_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function E1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function R1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,w,x,g){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:x,group:g},n[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=w,_.renderOrder=u.renderOrder,_.z=x,_.group=g),e++,_}function l(u,d,m,w,x,g,_){_.reversedDepth===!0&&(x=-x);let M=o(u,d,m,w,x,g);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):t.push(M)}function c(u,d,m,w,x,g){let _=o(u,d,m,w,x,g);m.transmission>0?i.unshift(_):m.transparent===!0?r.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||Q_),i.length>1&&i.sort(d||E1),r.length>1&&r.sort(d||E1)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function ev(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new R1,n.set(i,[a])):r>=s.length?(a=new R1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ye};break;case"SpotLight":t={position:new X,direction:new X,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function rv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sv(n){let e=new tv,t=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,s=new ct,a=new ct;function o(c){let h=0,f=0,u=0,d=0,m=0,w=0,x=0,g=0,_=0,M=0,y=0,T=0,v=0,p=0,b=0,I=0;c.sort(rv);for(let D=0,R=c.length;D<R;D++){let P=c[D],F=P.color,O=P.intensity,H=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xs?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*O,f+=F.g*O,u+=F.b*O;else if(P.isSunLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[m]=B,i.sunShadowMap[m]=q;let Q=L.getViewportCount();for(let le=0;le<Q;le++)i.sunShadowMatrix[w+le]=L.getMatrix(le),i.sunShadowCascade[w+le]=L._cascadeData[le];w+=Q,m++}i.sun[d]=ie,d++}else if(P.isDirectionalLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.directionalShadow[x]=B,i.directionalShadowMap[x]=q,i.directionalShadowMatrix[x]=P.shadow.matrix,T++}i.directional[x]=ie,x++}else if(P.isSpotLight){let ie=e.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(F).multiplyScalar(O),ie.distance=H,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,i.spot[_]=ie;let L=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,L.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[_]=L.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=q,p++}_++}else if(P.isRectAreaLight){let ie=e.get(P);ie.color.copy(F).multiplyScalar(O),ie.halfWidth.set(P.width*.5,0,0),ie.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=ie,M++}else if(P.isPointLight){let ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){let L=P.shadow,B=t.get(P);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=ie,g++}else if(P.isHemisphereLight){let ie=e.get(P);ie.skyColor.copy(P.color).multiplyScalar(O),ie.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[y]=ie,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==d||A.directionalLength!==x||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==v||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=x,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=x,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=v,A.numSpotShadows=p,A.numSpotMaps=b,i.version=iv++)}function l(c,h){let f=0,u=0,d=0,m=0,w=0,x=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=i.rectArea[w];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),w++}else if(y.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function C1(n){let e=new sv(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new C1(n),e.set(r,[o])):s>=a.length?(o=new C1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function uv(n,e,t){let i=new us,r=new qe,s=new qe,a=new Ct,o=new $c,l=new jc,c={},h=t.maxTextureSize,f={[ms]:Vn,[Vn]:ms,[sn]:sn},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Gt(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let g=this.type;this.render=function(v,p,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===T0&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ws),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=g!==this.type;P&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=v.length;F<O;F++){let H=v[F],q=H.shadow;if(q===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));let L=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=L,q.map===null||P===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ro){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new si(r.x,r.y,{format:xs,type:pr,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Xr(r.x,r.y,Qn),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Cr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt}else H.isPointLight?(q.map=new Rl(r.x),q.map.depthTexture=new nl(r.x,fr)):(q.map=new si(r.x,r.y),q.map.depthTexture=new Xr(r.x,r.y,fr)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Cr,this.type===Vs?(q.map.depthTexture.compareFunction=L?Jd:Yd,q.map.depthTexture.minFilter=Gn,q.map.depthTexture.magFilter=Gn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let B=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,b);let Q=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let le=0;le<B;le++){let De=q.getCamera(le);if(H.isPointLight){let ee=q.camera,oe=q.matrix,be=H.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),Al.setFromMatrixPosition(H.matrixWorld),ee.position.copy(Al),uf.copy(ee.position),uf.add(cv[le]),ee.up.copy(hv[le]),ee.lookAt(uf),ee.updateMatrixWorld(),oe.makeTranslation(-Al.x,-Al.y,-Al.z),I1.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(I1,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,le),n.clear();else{le===0&&(n.setRenderTarget(q.map),n.clear());let ee=q.getViewport(le);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),R.viewport(a)}i=q.getFrustum(le),y(p,b,De,H,Q,this.type)}q.isPointLightShadow!==!0&&this.type===ro&&_(q,b),q.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(I,A,D)};function _(v,p){let b=e.update(w);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new si(r.x,r.y,{format:xs,type:pr}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(p,null,b,u,w,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(p,null,b,d,w,null)}function M(v,p,b,I){let A=null,D=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=A.uuid,P=p.uuid,F=c[R];F===void 0&&(F={},c[R]=F);let O=F[P];O===void 0&&(O=A.clone(),F[P]=O,p.addEventListener("dispose",T)),A=O}if(A.visible=p.visible,A.wireframe=p.wireframe,I===ro?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=b}return A}function y(v,p,b,I,A,D){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===ro)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let F=e.update(v),O=v.material;if(Array.isArray(O)){let H=F.groups;for(let q=0,ie=H.length;q<ie;q++){let L=H[q],B=O[L.materialIndex];if(B&&B.visible){let Q=M(v,B,I,D);v.onBeforeShadow(n,v,p,b,F,Q,L),n.renderBufferDirect(b,null,F,Q,v,L),v.onAfterShadow(n,v,p,b,F,Q,L)}}}else if(O.visible){let H=M(v,O,I,D);v.onBeforeShadow(n,v,p,b,F,H,null),n.renderBufferDirect(b,null,F,H,v,null),v.onAfterShadow(n,v,p,b,F,H,null)}}let P=v.children;for(let F=0,O=P.length;F<O;F++)y(P[F],p,b,I,A,D)}function T(v){v.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],A=v.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function dv(n,e){function t(){let U=!1,ne=new Ct,he=null,me=new Ct(0,0,0,0);return{setMask:function(Se){he!==Se&&!U&&(n.colorMask(Se,Se,Se,Se),he=Se)},setLocked:function(Se){U=Se},setClear:function(Se,we,Je,ue,lt){lt===!0&&(Se*=ue,we*=ue,Je*=ue),ne.set(Se,we,Je,ue),me.equals(ne)===!1&&(n.clearColor(Se,we,Je,ue),me.copy(ne))},reset:function(){U=!1,he=null,me.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,he=null,me=null,Se=null;return{setReversed:function(we){if(ne!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ne=we;let ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(we){we?ge(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(we){he!==we&&!U&&(n.depthMask(we),he=we)},setFunc:function(we){if(ne&&(we=s1[we]),me!==we){switch(we){case zc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case kc:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=we}},setLocked:function(we){U=we},setClear:function(we){Se!==we&&(Se=we,ne&&(we=1-we),n.clearDepth(we))},reset:function(){U=!1,he=null,me=null,Se=null,ne=!1}}}function r(){let U=!1,ne=null,he=null,me=null,Se=null,we=null,Je=null,ue=null,lt=null;return{setTest:function(Oe){U||(Oe?ge(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!U&&(n.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,Te,ht){(he!==Oe||me!==Te||Se!==ht)&&(n.stencilFunc(Oe,Te,ht),he=Oe,me=Te,Se=ht)},setOp:function(Oe,Te,ht){(we!==Oe||Je!==Te||ue!==ht)&&(n.stencilOp(Oe,Te,ht),we=Oe,Je=Te,ue=ht)},setLocked:function(Oe){U=Oe},setClear:function(Oe){lt!==Oe&&(n.clearStencil(Oe),lt=Oe)},reset:function(){U=!1,ne=null,he=null,me=null,Se=null,we=null,Je=null,ue=null,lt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],w=null,x=!1,g=null,_=null,M=null,y=null,T=null,v=null,p=null,b=new Ye(0,0,0),I=0,A=!1,D=null,R=null,P=null,F=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(L)[1]),q=ie>=1):L.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),q=ie>=2);let B=null,Q={},le=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),ee=new Ct().fromArray(le),oe=new Ct().fromArray(De);function be(U,ne,he,me){let Se=new Uint8Array(4),we=n.createTexture();n.bindTexture(U,we),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<he;Je++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ne+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return we}let ze={};ze[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Na),gt(!1),nn(Id),ge(n.CULL_FACE),_t(Ws);function ge(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function wt(U,ne){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ne&&u[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),u[n.DRAW_FRAMEBUFFER]=ne,u[n.READ_FRAMEBUFFER]=ne,!0):u[U]===ne?!1:(n.bindFramebuffer(U,ne),u[U]=ne,!0)}function ke(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function at(U,ne){let he=m,me=!1;if(U){he=d.get(ne),he===void 0&&(he=[],d.set(ne,he));let Se=U.textures;if(he.length!==Se.length||he[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Je=Se.length;we<Je;we++)he[we]=n.COLOR_ATTACHMENT0+we;he.length=Se.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function Ce(U){return w!==U?(n.useProgram(U),w=U,!0):!1}let tt={[Xs]:n.FUNC_ADD,[E0]:n.FUNC_SUBTRACT,[R0]:n.FUNC_REVERSE_SUBTRACT};tt[C0]=n.MIN,tt[I0]=n.MAX;let Tt={[P0]:n.ZERO,[D0]:n.ONE,[L0]:n.SRC_COLOR,[Ld]:n.SRC_ALPHA,[B0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[F0]:n.DST_ALPHA,[N0]:n.ONE_MINUS_SRC_COLOR,[Nd]:n.ONE_MINUS_SRC_ALPHA,[k0]:n.ONE_MINUS_DST_COLOR,[z0]:n.ONE_MINUS_DST_ALPHA,[O0]:n.CONSTANT_COLOR,[H0]:n.ONE_MINUS_CONSTANT_COLOR,[G0]:n.CONSTANT_ALPHA,[V0]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(U,ne,he,me,Se,we,Je,ue,lt,Oe){if(U===Ws){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(ge(n.BLEND),x=!0),U!==A0){if(U!==g||Oe!==A){if((_!==Xs||T!==Xs)&&(n.blendEquation(n.FUNC_ADD),_=Xs,T=Xs),Oe)switch(U){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pl:n.blendFunc(n.ONE,n.ONE);break;case Pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",U);break}else switch(U){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pd:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",U);break}M=null,y=null,v=null,p=null,b.set(0,0,0),I=0,g=U,A=Oe}return}Se=Se||ne,we=we||he,Je=Je||me,(ne!==_||Se!==T)&&(n.blendEquationSeparate(tt[ne],tt[Se]),_=ne,T=Se),(he!==M||me!==y||we!==v||Je!==p)&&(n.blendFuncSeparate(Tt[he],Tt[me],Tt[we],Tt[Je]),M=he,y=me,v=we,p=Je),(ue.equals(b)===!1||lt!==I)&&(n.blendColor(ue.r,ue.g,ue.b,lt),b.copy(ue),I=lt),g=U,A=!1}function Ue(U,ne){U.side===sn?Le(n.CULL_FACE):ge(n.CULL_FACE);let he=U.side===Vn;ne&&(he=!he),gt(he),U.blending===so&&U.transparent===!1?_t(Ws):_t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function nn(U){U!==M0?(ge(n.CULL_FACE),U!==R&&(U===Id?n.cullFace(n.BACK):U===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),R=U}function zt(U){U!==P&&(q&&n.lineWidth(U),P=U)}function rn(U,ne,he){U?(ge(n.POLYGON_OFFSET_FILL),(F!==ne||O!==he)&&(F=ne,O=he,a.getReversed()&&(ne=-ne,he=-he),n.polygonOffset(ne,he))):Le(n.POLYGON_OFFSET_FILL)}function fn(U){U?ge(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function cn(U){U===void 0&&(U=n.TEXTURE0+H-1),B!==U&&(n.activeTexture(U),B=U)}function W(U,ne,he){he===void 0&&(B===null?he=n.TEXTURE0+H-1:he=B);let me=Q[he];me===void 0&&(me={type:void 0,texture:void 0},Q[he]=me),(me.type!==U||me.texture!==ne)&&(B!==he&&(n.activeTexture(he),B=he),n.bindTexture(U,ne||ze[U]),me.type=U,me.texture=ne)}function vn(){let U=Q[B];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function pe(){try{n.texSubImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function N(){try{n.texSubImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function E(){try{n.texStorage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function S(){try{n.texStorage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function k(){try{n.texImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function K(){try{n.texImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function Z(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function re(U,ne){f[U]!==ne&&(n.pixelStorei(U,ne),f[U]=ne)}function se(U){ee.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function j(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function $(U,ne){let he=c.get(ne);he===void 0&&(he=new WeakMap,c.set(ne,he));let me=he.get(U);me===void 0&&(me=n.getUniformBlockIndex(ne,U.name),n.uniformBlockBinding(ne,me,me),he.set(U,me))}function fe(U,ne,he){let Se=c.get(ne).get(U);l[Se]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,he),l[Se]=he)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,Q={},u={},l={},d=new WeakMap,m=[],w=null,x=!1,g=null,_=null,M=null,y=null,T=null,v=null,p=null,b=new Ye(0,0,0),I=0,A=!1,D=null,R=null,P=null,F=null,O=null,ee.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Le,bindFramebuffer:wt,getBoundFramebuffer:ke,drawBuffers:at,useProgram:Ce,setBlending:_t,setMaterial:Ue,setFlipSided:gt,setCullFace:nn,setLineWidth:zt,setPolygonOffset:rn,setScissorTest:fn,activeTexture:cn,bindTexture:W,unbindTexture:vn,compressedTexImage2D:Pt,compressedTexImage3D:nt,texImage2D:k,texImage3D:K,pixelStorei:re,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:S,texSubImage2D:pe,texSubImage3D:N,compressedTexSubImage2D:G,compressedTexSubImage3D:ae,scissor:se,viewport:j,reset:Me}}function fv(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,w=new FinalizationRegistry(E=>m.delete(E)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return x?new OffscreenCanvas(E,S):za("canvas")}function _(E,S,k){let K=1,Z=ae(E);if((Z.width>k||Z.height>k)&&(K=k/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(K*Z.width),se=Math.floor(K*Z.height);u===void 0&&(u=g(re,se));let j=S?g(re,se):u;return j.width=re,j.height=se,j.getContext("2d").drawImage(E,0,0,re,se),Xe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+se+")."),j}else return"data"in E&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function M(E){return E.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,S,k,K,Z,re=!1){if(E!==null){if(n[E]!==void 0)return n[E];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let se;K&&(se=e.get("EXT_texture_norm16"),se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&se&&(j=se.R16_EXT),k===n.SHORT&&se&&(j=se.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),S===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&se&&(j=se.RG16_EXT),k===n.SHORT&&se&&(j=se.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&se&&(j=se.RGB16_EXT),k===n.SHORT&&se&&(j=se.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),S===n.RGBA){let $=re?Ko:St.getTransfer(Z);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=$===Nt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&se&&(j=se.RGBA16_EXT),k===n.SHORT&&se&&(j=se.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(E,S){let k;return E?S===null||S===fr||S===qs?k=n.DEPTH24_STENCIL8:S===Qn?k=n.DEPTH32F_STENCIL8:S===ao&&(k=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fr||S===qs?k=n.DEPTH_COMPONENT24:S===Qn?k=n.DEPTH_COMPONENT32F:S===ao&&(k=n.DEPTH_COMPONENT16),k}function b(E,S){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function I(E){let S=new WeakRef(E);i.get(E).__ref=S,m.add(S),w.register(E,S,S)}function A(E){let S=i.get(E).__ref;S!==void 0&&(m.delete(S),w.unregister(S))}function D(E){P(E.target)}function R(E){F(E.target)}function P(E){E.removeEventListener("dispose",D),A(E),H(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function F(E){E.removeEventListener("dispose",R),A(E),ie(E)}function O(){for(let E of m){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):P(S))}m.clear(),f.clear()}function H(E){let S=i.get(E);if(S.__webglInit===void 0)return;let k=E.source,K=d.get(k);if(K){let Z=K[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&q(E),Object.keys(K).length===0&&d.delete(k)}i.remove(E)}function q(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let k=E.source,K=d.get(k);delete K[S.__cacheKey],a.memory.textures--}function ie(E){let S=i.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&P(k),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let re=0;re<S.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(S.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=E.textures;for(let Z=0,re=K.length;Z<re;Z++){let se=i.get(K[Z]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(K[Z])}i.remove(E)}let L=0;function B(){L=0}function Q(){return L}function le(E){L=E}function De(){let E=L;return E>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,E}function ee(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function oe(E,S){let k=i.get(E);if(E.isVideoTexture&&N(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let K=E.image;if(K===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(k,E,S);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function be(E,S){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){_t(k,E,S);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function ze(E,S){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){_t(k,E,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function ge(E,S){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Ue(k,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let Le={[Wr]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[Vc]:n.MIRRORED_REPEAT},wt={[Qt]:n.NEAREST,[uh]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[K0]:n.LINEAR_MIPMAP_NEAREST,[Kr]:n.LINEAR_MIPMAP_LINEAR},ke={[$0]:n.NEVER,[$d]:n.ALWAYS,[j0]:n.LESS,[Yd]:n.LEQUAL,[Q0]:n.EQUAL,[Jd]:n.GEQUAL,[e1]:n.GREATER,[t1]:n.NOTEQUAL};function at(E,S){let k=S.magFilter,K=S.minFilter;if(S.type===Qn&&S.format!==Cr&&S.format!==Lr&&e.has("OES_texture_float_linear")===!1&&((k!==Qt||K!==Qt&&K!==uh)&&Rr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Qt,K=K!==Qt&&K!==Gn&&S.mipmaps.length>0?uh:Qt),n.texParameteri(E,n.TEXTURE_WRAP_S,Le[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Le[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Le[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,wt[k]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,wt[K]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==xl&&S.minFilter!==Kr||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ce(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",D),I(S));let K=S.source,Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));let re=ee(S);if(re!==E.__cacheKey){Z[re]===void 0&&(Z[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[re].usedTimes++;let se=Z[E.__cacheKey];se!==void 0&&(Z[E.__cacheKey].usedTimes--,se.usedTimes===0&&q(S)),E.__cacheKey=re,E.__webglTexture=Z[re].texture}return k}function tt(E,S,k){return Math.floor(Math.floor(E/k)/S)}function Tt(E,S,k,K){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,K,S.data);else{re.sort((Me,U)=>Me.start-U.start);let se=0;for(let Me=1;Me<re.length;Me++){let U=re[se],ne=re[Me],he=U.start+U.count,me=tt(ne.start,S.width,4),Se=tt(U.start,S.width,4);ne.start<=he+1&&me===Se&&tt(ne.start+ne.count-1,S.width,4)===me?U.count=Math.max(U.count,ne.start+ne.count-U.start):(++se,re[se]=ne)}re.length=se+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Me=0,U=re.length;Me<U;Me++){let ne=re[Me],he=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),Se=he%S.width,we=Math.floor(he/S.width),Je=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Se,we,Je,ue,k,K,S.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function _t(E,S,k){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let Z=Ce(E,S),re=S.source;t.bindTexture(K,E.__webglTexture,n.TEXTURE0+k);let se=i.get(re);if(re.version!==se.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=St.getPrimaries(St.workingColorSpace),lt=S.colorSpace===mr?null:St.getPrimaries(S.colorSpace),Oe=S.colorSpace===mr||ue===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let $=_(S.image,!1,r.maxTextureSize);$=G(S,$);let fe=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),U=v(S.internalFormat,fe,Me,S.normalized,S.colorSpace,S.isVideoTexture);at(K,S);let ne,he=S.mipmaps,me=S.isVideoTexture!==!0,Se=se.__version===void 0||Z===!0,we=re.dataReady,Je=b(S,$);if(S.isDepthTexture)U=p(S.format===Lr,S.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,U,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,fe,Me,null));else if(S.isDataTexture)if(he.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Je,U,he[0].width,he[0].height);for(let ue=0,lt=he.length;ue<lt;ue++)ne=he[ue],me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Me,ne.data):t.texImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,fe,Me,ne.data);S.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Je,U,$.width,$.height),we&&Tt(S,$,fe,Me)):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,fe,Me,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,U,he[0].width,he[0].height,$.depth);for(let ue=0,lt=he.length;ue<lt;ue++)if(ne=he[ue],S.format!==qi)if(fe!==null)if(me){if(we)if(S.layerUpdates.size>0){let Oe=lf(ne.width,ne.height,S.format,S.type);for(let Te of S.layerUpdates){let ht=ne.data.subarray(Te*Oe/ne.data.BYTES_PER_ELEMENT,(Te+1)*Oe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Te,ne.width,ne.height,1,fe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,$.depth,fe,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,U,ne.width,ne.height,$.depth,0,ne.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,$.depth,fe,Me,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,U,ne.width,ne.height,$.depth,0,fe,Me,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Je,U,he[0].width,he[0].height);for(let ue=0,lt=he.length;ue<lt;ue++)ne=he[ue],S.format!==qi?fe!==null?me?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Me,ne.data):t.texImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,fe,Me,ne.data)}else if(S.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,U,$.width,$.height,$.depth),we)if(S.layerUpdates.size>0){let ue=lf($.width,$.height,S.format,S.type);for(let lt of S.layerUpdates){let Oe=$.data.subarray(lt*ue/$.data.BYTES_PER_ELEMENT,(lt+1)*ue/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,$.width,$.height,1,fe,Me,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Me,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,$.width,$.height,$.depth,0,fe,Me,$.data);else if(S.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Je,U,$.width,$.height,$.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Me,$.data)):t.texImage3D(n.TEXTURE_3D,0,U,$.width,$.height,$.depth,0,fe,Me,$.data);else if(S.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Je,U,$.width,$.height);else{let ue=$.width,lt=$.height;for(let Oe=0;Oe<Je;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,U,ue,lt,0,fe,Me,null),ue>>=1,lt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ue){ue.appendChild($),f.add(S),ue.onpaint=ht=>{let Sn=ht.changedElements;for(let rr of f)Sn.includes(rr.image)&&(rr.needsUpdate=!0)},ue.requestPaint();return}let lt;try{lt=ue.getElementImageDefaultSize($)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ue.requestPaint();return}let Oe=Math.ceil(lt.width),Te=Math.ceil(lt.height);if(Oe===0||Te===0)return;(Se||E.__width!==Oe||E.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Oe,E.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Oe,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Se){let ue=ae(he[0]);t.texStorage2D(n.TEXTURE_2D,Je,U,ue.width,ue.height)}for(let ue=0,lt=he.length;ue<lt;ue++)ne=he[ue],me?we&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe,Me,ne):t.texImage2D(n.TEXTURE_2D,ue,U,fe,Me,ne);S.generateMipmaps=!1}else if(me){if(Se){let ue=ae($);t.texStorage2D(n.TEXTURE_2D,Je,U,ue.width,ue.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Me,$)}else t.texImage2D(n.TEXTURE_2D,0,U,fe,Me,$);M(S)&&S.mipmapsAutoUpdate===!0&&y(K),se.__version=re.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Ue(E,S,k){if(S.image.length!==6)return;let K=Ce(E,S),Z=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let re=i.get(Z);if(Z.version!==re.__version||K===!0){t.activeTexture(n.TEXTURE0+k);let se=St.getPrimaries(St.workingColorSpace),j=S.colorSpace===mr?null:St.getPrimaries(S.colorSpace),$=S.colorSpace===mr||se===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Me=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Te=0;Te<6;Te++)!fe&&!Me?U[Te]=_(S.image[Te],!0,r.maxCubemapSize):U[Te]=Me?S.image[Te].image:S.image[Te],U[Te]=G(S,U[Te]);let ne=U[0],he=s.convert(S.format,S.colorSpace),me=s.convert(S.type),Se=v(S.internalFormat,he,me,S.normalized,S.colorSpace),we=S.isVideoTexture!==!0,Je=re.__version===void 0||K===!0,ue=Z.dataReady,lt=b(S,ne);at(n.TEXTURE_CUBE_MAP,S);let Oe;if(S.isDepthTexture){if(Se=p(S.format===Lr,S.type),Je)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,ne.width,ne.height,0,he,me,null)}else if(fe){we&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Se,ne.width,ne.height);for(let Te=0;Te<6;Te++){Oe=U[Te].mipmaps;for(let ht=0;ht<Oe.length;ht++){let Sn=Oe[ht];S.format!==qi?he!==null?we?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,Sn.width,Sn.height,he,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Se,Sn.width,Sn.height,0,Sn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,Sn.width,Sn.height,he,me,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Se,Sn.width,Sn.height,0,he,me,Sn.data)}}}else{if(Oe=S.mipmaps,we&&Je){Oe.length>0&&lt++;let Te=ae(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Me){we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,U[Te].width,U[Te].height,he,me,U[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,U[Te].width,U[Te].height,0,he,me,U[Te].data);for(let ht=0;ht<Oe.length;ht++){let rr=Oe[ht].image[Te].image;we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,rr.width,rr.height,he,me,rr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Se,rr.width,rr.height,0,he,me,rr.data)}}else{we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he,me,U[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,he,me,U[Te]);for(let ht=0;ht<Oe.length;ht++){let Sn=Oe[ht];we?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,he,me,Sn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Se,he,me,Sn.image[Te])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),re.__version=Z.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function gt(E,S,k,K,Z,re){let se=s.convert(k.format,k.colorSpace),j=s.convert(k.type),$=v(k.internalFormat,se,j,k.normalized,k.colorSpace),fe=i.get(S),Me=i.get(k);if(Me.__renderTarget=S,!fe.__hasExternalTextures){let U=Math.max(1,S.width>>re),ne=Math.max(1,S.height>>re);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,$,U,ne,S.depth,0,se,j,null):t.texImage2D(Z,re,$,U,ne,0,se,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,Me.__webglTexture,0,nt(S)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,Me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(E,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let K=S.depthTexture,Z=K&&K.isDepthTexture?K.type:null,re=p(S.stencilBuffer,Z),se=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(S),re,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(S),re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,E)}else{let K=S.textures;for(let Z=0;Z<K.length;Z++){let re=K[Z],se=s.convert(re.format,re.colorSpace),j=s.convert(re.type),$=v(re.internalFormat,se,j,re.normalized,re.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(S),$,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(S),$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(E,S,k){let K=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(S.depthTexture);Z.__renderTarget=S;let re=K?S.depthTexture.image[0]:S.depthTexture.image;(!Z.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),K?ge(S.depthTexture,0):oe(S.depthTexture,0);let se=Z.__webglTexture,j=nt(S),$=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,fe=S.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Cr)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else if(S.depthTexture.format===Lr)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(E){let S=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=K}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let K=0;K<6;K++)zt(S.__webglFramebuffer[K],E,K);else E.texture.mipmaps.length>0?zt(S.__webglFramebuffer[0],E,0):zt(S.__webglFramebuffer,E,0);else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),nn(S.__webglDepthbuffer[K],E,!1);else{let Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),nn(S.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fn(E,S,k){let K=i.get(E);S!==void 0&&gt(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&rn(E)}function cn(E){let S=E.texture,k=i.get(E),K=i.get(S);E.addEventListener("dispose",R),I(E);let Z=E.textures,re=E.isWebGLCubeRenderTarget===!0,se=Z.length>1;if(se||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[j][$]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(se)for(let j=0,$=Z.length;j<$;j++){let fe=i.get(Z[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){let $=Z[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let fe=s.convert($.format,$.colorSpace),Me=s.convert($.type),U=v($.internalFormat,fe,Me,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),ne=nt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,U,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),at(n.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)gt(k.__webglFramebuffer[j][$],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else gt(k.__webglFramebuffer[j],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(se){for(let j=0,$=Z.length;j<$;j++){let fe=Z[j],Me=i.get(fe),U=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Me.__webglTexture),at(U,fe),gt(k.__webglFramebuffer,E,fe,n.COLOR_ATTACHMENT0+j,U,0),M(fe)&&y(U)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,K.__webglTexture),at(j,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)gt(k.__webglFramebuffer[$],E,S,n.COLOR_ATTACHMENT0,j,$);else gt(k.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,j,0);M(S)?y(j):S.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&rn(E)}function W(E){let S=E.textures;for(let k=0,K=S.length;k<K;k++){let Z=S[k];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let re=T(E),se=i.get(Z).__webglTexture;t.bindTexture(re,se),y(re),t.unbindTexture()}}}let vn=[];function Pt(E){if(E.samples>0){if(pe(E)===!1){let S=E.textures,k=E.width,K=E.height,Z=n.COLOR_BUFFER_BIT,re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(E),j=S.length>1;if(j)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Me=i.get(S[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Z,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&vn.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Me=i.get(S[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function nt(E){return Math.min(r.maxSamples,E.samples)}function pe(E){let S=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function N(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function G(E,S){let k=E.colorSpace,K=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==qo&&k!==mr&&(St.getTransfer(k)===Nt?(K!==qi||Z!==mi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",k)),S}function ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=B,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=ze,this.setTextureCube=ge,this.rebindTextures=fn,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=O}function pv(n,e){function t(i,r=mr){let s,a=St.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vd)return n.BYTE;if(i===Wd)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===pr)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===qi)return n.RGBA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===mh)return n.RED;if(i===gh)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===_l||i===vl||i===yl||i===bl)if(a===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vh||i===yh||i===bh||i===Sh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mh||i===wh||i===Th||i===Ah||i===Eh||i===Sl||i===Rh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mh||i===wh)return a===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Th)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ah)return s.COMPRESSED_R11_EAC;if(i===Eh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return s.COMPRESSED_RG11_EAC;if(i===Rh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ch||i===Ih||i===Ph||i===Dh||i===Lh||i===Nh||i===Fh||i===zh||i===Uh||i===kh||i===Bh||i===Oh||i===Hh||i===Gh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ch)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ph)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vh||i===Wh||i===Xh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Vh)return a===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===Kh||i===Ml||i===Zh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function _v(n,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,sf(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),f(x,g)):g.isMeshPhongMaterial?(s(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),u(x,g),g.isMeshPhysicalMaterial&&d(x,g,y)):g.isMeshMatcapMaterial?(s(x,g),m(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),w(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,_,M):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Vn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Vn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(H1),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=M*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function w(x,g){let _=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vv(n,e,t,i){let r={},s={};function a(_,M){let y=M.program;i.uniformBlockBinding(_,y,r[_.id])}function o(_,M){let y=r[_.id];y===void 0&&(m(_),y=l(_),r[_.id]=y,_.addEventListener("dispose",x));let T=M.program;i.updateUBOMapping(_,T);let v=e.render.frame;s[_.id]!==v&&(c(_),s[_.id]=v)}function l(_){let M=n.createBuffer(),y=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=r[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,p=y.length;v<p;v++){let b=y[v];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)h(b[I],v,I,T);else h(b,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,y,T){if(u(_,M,y,T)===!0){let v=_.__offset,p=_.value;if(Array.isArray(p)){let b=0;for(let I=0;I<p.length;I++){let A=p[I],D=w(A,!0);f(A,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,T){let v=_.value,p=M+"_"+y;if(Array.isArray(v)){T[p]===void 0&&(T[p]=[]);let b=T[p],I=!1;for(let A=0;A<v.length;A++)d(v[A],b,A)===!0&&(I=!0);return I}return d(v,T,p)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let T=M[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,T=16;for(let p=0,b=M.length;p<b;p++){let I=Array.isArray(M[p])?M[p]:[M[p]];for(let A=0,D=I.length;A<D;A++){let R=I[A],P=Array.isArray(R.value)?R.value:[R.value],F=Array.isArray(M[p])||Array.isArray(R.value),O=y;for(let q=0,ie=P.length;q<ie;q++){let L=P[q],B=w(L,F),Q=y%T,le=Q%B.boundary,De=Q+le;y+=le,De!==0&&T-De<B.storage&&(y+=T-De),q===0&&(O=y),y+=B.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((y-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let v=y%T;return v>0&&(y+=T-v),_.__size=y,_.__cache={},this}function w(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(_){let M=_.target;M.removeEventListener("dispose",x),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}function bv(){return Nr===null&&(Nr=new hs(yv,16,16,xs,pr),Nr.name="DFG_LUT",Nr.minFilter=Gn,Nr.magFilter=Gn,Nr.wrapS=Er,Nr.wrapT=Er,Nr.generateMipmaps=!1,Nr.needsUpdate=!0),Nr}var F2,z2,U2,k2,B2,O2,H2,G2,V2,W2,X2,q2,K2,Z2,Y2,J2,$2,j2,Q2,e3,t3,n3,i3,r3,s3,a3,o3,l3,c3,h3,u3,d3,f3,p3,m3,g3,x3,_3,v3,y3,b3,S3,M3,w3,T3,A3,E3,R3,C3,I3,P3,D3,L3,N3,F3,z3,U3,k3,B3,O3,H3,G3,V3,W3,X3,q3,K3,Z3,Y3,J3,$3,j3,Q3,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,bx,Sx,Mx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Dx,Lx,Nx,Fx,zx,Ux,kx,Bx,Ox,Hx,Gx,Vx,Wx,Xx,qx,Kx,Zx,Yx,Jx,$x,jx,Qx,e4,t4,n4,i4,r4,s4,a4,o4,l4,c4,h4,u4,d4,f4,ut,Rl,Qh,p4,d1,m4,df,Ae,Fr,$h,x4,D1,f1,M4,w4,L1,N1,T4,A4,E4,tu,k4,F1,z1,U1,k1,B1,O1,p1,m1,g1,x1,_1,ff,pf,mf,hf,oo,E_,R_,b1,D_,jh,k_,O_,G_,W_,q_,Y_,xf,_f,iv,ov,lv,cv,hv,I1,Al,uf,mv,gv,vf,yf,xv,H1,yv,Nr,nu,Zs=Zn(()=>{cf();cf();F2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z2=`#ifdef USE_ALPHAHASH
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
#endif`,U2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H2=`#ifdef USE_AOMAP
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
#endif`,G2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V2=`#ifdef USE_BATCHING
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
#endif`,W2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z2=`#ifdef USE_IRIDESCENCE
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
#endif`,Y2=`#ifdef USE_BUMPMAP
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
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r3=`#define PI 3.141592653589793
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
} // validated`,s3=`vec3 transformedNormal = objectNormal;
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
#endif`,a3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h3="gl_FragColor = linearToOutputTexel( gl_FragColor );",u3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d3=`#ifdef USE_ENVMAP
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
#endif`,f3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p3=`#ifdef USE_ENVMAP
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
#endif`,m3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,x3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b3=`#ifdef USE_GRADIENTMAP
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
}`,S3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A3=`#ifdef USE_ANISOTROPY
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
#endif`,E3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P3=`PhysicalMaterial material;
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
#endif`,D3=`uniform sampler2D dfgLUT;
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
}`,L3=`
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
#endif`,N3=`#if defined( RE_IndirectDiffuse )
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
#endif`,F3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W3=`#if defined( USE_POINTS_UV )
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
#endif`,X3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z3=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J3=`#ifdef USE_MORPHTARGETS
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
#endif`,$3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,e4=`#define NORMAL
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
}`,t4=`#define NORMAL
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
}`,n4=`#define PHONG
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
}`,i4=`#define PHONG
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
}`,r4=`#define STANDARD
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
}`,s4=`#define STANDARD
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
}`,a4=`#define TOON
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
}`,o4=`#define TOON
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
}`,l4=`uniform float size;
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
}`,c4=`uniform vec3 diffuse;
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
}`,h4=`#include <common>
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
}`,u4=`uniform vec3 color;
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
}`,d4=`uniform float rotation;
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
}`,f4=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:F2,alphahash_pars_fragment:z2,alphamap_fragment:U2,alphamap_pars_fragment:k2,alphatest_fragment:B2,alphatest_pars_fragment:O2,aomap_fragment:H2,aomap_pars_fragment:G2,batching_pars_vertex:V2,batching_vertex:W2,begin_vertex:X2,beginnormal_vertex:q2,bsdfs:K2,iridescence_fragment:Z2,bumpmap_pars_fragment:Y2,clipping_planes_fragment:J2,clipping_planes_pars_fragment:$2,clipping_planes_pars_vertex:j2,clipping_planes_vertex:Q2,color_fragment:e3,color_pars_fragment:t3,color_pars_vertex:n3,color_vertex:i3,common:r3,defaultnormal_vertex:s3,displacementmap_pars_vertex:a3,displacementmap_vertex:o3,emissivemap_fragment:l3,emissivemap_pars_fragment:c3,colorspace_fragment:h3,colorspace_pars_fragment:u3,envmap_fragment:d3,envmap_common_pars_fragment:f3,envmap_pars_fragment:p3,envmap_pars_vertex:m3,envmap_physical_pars_fragment:A3,envmap_vertex:g3,fog_vertex:x3,fog_pars_vertex:_3,fog_fragment:v3,fog_pars_fragment:y3,gradientmap_pars_fragment:b3,lightmap_pars_fragment:S3,lights_lambert_fragment:M3,lights_lambert_pars_fragment:w3,lights_pars_begin:T3,lights_toon_fragment:E3,lights_toon_pars_fragment:R3,lights_phong_fragment:C3,lights_phong_pars_fragment:I3,lights_physical_fragment:P3,lights_physical_pars_fragment:D3,lights_fragment_begin:L3,lights_fragment_maps:N3,lights_fragment_end:F3,lightprobes_pars_fragment:z3,logdepthbuf_fragment:U3,logdepthbuf_pars_fragment:k3,logdepthbuf_pars_vertex:B3,logdepthbuf_vertex:O3,map_fragment:H3,map_pars_fragment:G3,map_particle_fragment:V3,map_particle_pars_fragment:W3,metalnessmap_fragment:X3,metalnessmap_pars_fragment:q3,morphinstance_vertex:K3,morphcolor_vertex:Z3,morphnormal_vertex:Y3,morphtarget_pars_vertex:J3,morphtarget_vertex:$3,normal_fragment_begin:j3,normal_fragment_maps:Q3,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:bx,skinning_vertex:Sx,skinnormal_vertex:Mx,specularmap_fragment:wx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Ex,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Ix,uv_pars_vertex:Px,uv_vertex:Dx,worldpos_vertex:Lx,background_vert:Nx,background_frag:Fx,backgroundCube_vert:zx,backgroundCube_frag:Ux,cube_vert:kx,cube_frag:Bx,depth_vert:Ox,depth_frag:Hx,distance_vert:Gx,distance_frag:Vx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Kx,meshbasic_vert:Zx,meshbasic_frag:Yx,meshlambert_vert:Jx,meshlambert_frag:$x,meshmatcap_vert:jx,meshmatcap_frag:Qx,meshnormal_vert:e4,meshnormal_frag:t4,meshphong_vert:n4,meshphong_frag:i4,meshphysical_vert:r4,meshphysical_frag:s4,meshtoon_vert:a4,meshtoon_frag:o4,points_vert:l4,points_frag:c4,shadow_vert:h4,shadow_frag:u4,sprite_vert:d4,sprite_frag:f4},Rl=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ai(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Ws});s.uniforms.tEquirect.value=t;let a=new Gt(r,s),o=t.minFilter;return t.minFilter===Kr&&(t.minFilter=Gn),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Qh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new io(1,10,null),this._boxMesh=new Gt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qr||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};p4=256,d1=256,m4=512,df=class{constructor(e){this._cubeMapGenerator=new Qh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Tl(6/s),16),p4),o=Math.min(2*a,d1),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=eu(a,!1,!1),i.texture.minFilter=Gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g4());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===qr||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Tl(r),d1),m4);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ae={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Fr={basic:{uniforms:ei([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:ei([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:ei([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:ei([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:ei([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:ei([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:ei([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:ei([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:ei([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:ei([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:ei([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:ei([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:ei([Ae.lights,Ae.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Fr.physical={uniforms:ei([Fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};$h={r:0,b:0,g:0},x4=new ct,D1=new et;D1.set(-1,0,0,0,1,0,0,0,1);f1=256,M4=3,w4=20,L1=256,N1=16,T4=3,A4=new X,E4=new Ye,tu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=A4}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(E4));let x=new io(i,r,h);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f1,Tl(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===gs?this._setSize(e.image.length===0?f1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eu(e,!1,!1),i=Math.log2(e)-M4;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R4(),this._integrationMaterial=C4());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/N1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T4)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(L1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I4());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};k4={[Fd]:"LINEAR_TONE_MAPPING",[zd]:"REINHARD_TONE_MAPPING",[Ud]:"CINEON_TONE_MAPPING",[kd]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[Hd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};F1=new jn,z1=new Xr(1,1),U1=new nl(1),k1=new Yo,B1=new Kc,O1=new el,p1=[],m1=[],g1=new Float32Array(16),x1=new Float32Array(9),_1=new Float32Array(4);ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T_(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);A_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};E_=37297,R_=0;b1=new et;D_={[Fd]:"Linear",[zd]:"Reinhard",[Ud]:"Cineon",[kd]:"ACESFilmic",[Od]:"AgX",[Hd]:"Neutral",[Bd]:"Custom"};jh=new X;k_=/^[ \t]*#include +<([\w\d./]+)>/gm;O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;G_={[Vs]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};W_={[gs]:"ENVMAP_MODE_REFRACTION"};q_={[hh]:"ENVMAP_BLENDING_MULTIPLY",[W0]:"ENVMAP_BLENDING_MIX",[X0]:"ENVMAP_BLENDING_ADD"};Y_=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _f(e),t.set(e,i)),i}},_f=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};iv=0;ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],hv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],I1=new ct,Al=new X,uf=new X;mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Ir{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,w=typeof XRWebGLBinding<"u",x=new vf,g={},_=t.getContextAttributes(),M=null,y=null,T=[],v=[],p=new qe,b=null,I=null,A=new $n;A.viewport=new Ct;let D=new $n;D.viewport=new Ct;let R=[A,D],P=new ch,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ha,T[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ha,T[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ha,T[ee]=oe),oe.getHandSpace()};function H(ee){let oe=v.indexOf(ee.inputSource);if(oe===-1)return;let be=T[oe];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||a),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<T.length;ee++){let oe=v[ee];oe!==null&&(v[ee]=null,T[ee].disconnect(oe))}F=null,O=null,x.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(M),d=null,u=null,f=null,r=null,y=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ze=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Lr:Cr,ze=_.stencil?qs:fr);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new si(u.textureWidth,u.textureHeight,{format:qi,type:mi,depthTexture:new Xr(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new si(d.framebufferWidth,d.framebufferHeight,{format:qi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(ee){for(let oe=0;oe<ee.removed.length;oe++){let be=ee.removed[oe],ze=v.indexOf(be);ze>=0&&(v[ze]=null,T[ze].disconnect(be))}for(let oe=0;oe<ee.added.length;oe++){let be=ee.added[oe],ze=v.indexOf(be);if(ze===-1){for(let Le=0;Le<T.length;Le++)if(Le>=v.length){v.push(be),ze=Le;break}else if(v[Le]===null){v[Le]=be,ze=Le;break}if(ze===-1)break}let ge=T[ze];ge&&ge.connect(be)}}function L(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let oe=ee.near,be=ee.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(be=x.depthFar)),P.near=D.near=A.near=oe,P.far=D.far=A.far=be,(F!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=ee.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let ze=ee.parent,ge=P.cameras;L(P,ze);for(let Le=0;Le<ge.length;Le++)L(ge[Le],ze);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),B(ee,P,ze)};function B(ee,oe,be){be===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ka*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(ee){return g[ee]};let Q=null;function le(ee,oe){if(h=oe.getViewerPose(c||a),m=oe,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ze=!1;be.length!==P.cameras.length&&(P.cameras.length=0,ze=!0);for(let ke=0;ke<be.length;ke++){let at=be[ke],Ce=null;if(d!==null)Ce=d.getViewport(at);else{let Tt=f.getViewSubImage(u,at);Ce=Tt.viewport,ke===0&&(e.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(y))}let tt=R[ke];tt===void 0&&(tt=new $n,tt.layers.enable(ke),tt.viewport=new Ct,R[ke]=tt),tt.matrix.fromArray(at.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(at.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ke===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ze===!0&&P.cameras.push(tt)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){f=i.getBinding();let ke=f.getDepthInformation(be[0]);ke&&ke.isValid&&ke.texture&&x.init(ke,r.renderState)}if(ge&&ge.includes("camera-access")&&w){e.state.unbindTexture(),f=i.getBinding();for(let ke=0;ke<be.length;ke++){let at=be[ke].camera;if(at){let Ce=g[at];Ce||(Ce=new il,g[at]=Ce);let tt=f.getCameraImage(at);Ce.sourceTexture=tt}}}}for(let be=0;be<T.length;be++){let ze=v[be],ge=T[be];ze!==null&&ge!==void 0&&ge.update(ze,oe,c||a)}Q&&Q(ee,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let De=new P1;De.setAnimationLoop(le),this.setAnimationLoop=function(ee){Q=ee},this.dispose=function(){}}},xv=new ct,H1=new et;H1.set(-1,0,0,0,1,0,0,0,1);yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nr=null;nu=class{constructor(e={}){let{canvas:t=n1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let w=d,x=new Set([_h,xh,gh]),g=new Set([mi,fr,ao,qs,fh,ph]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,p=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,R=null,P=null,F=null,O=null;this._outputColorSpace=Hn;let H=0,q=0,ie=null,L=-1,B=null,Q=new Ct,le=new Ct,De=null,ee=new Ye(0),oe=0,be=t.width,ze=t.height,ge=1,Le=null,wt=null,ke=new Ct(0,0,be,ze),at=new Ct(0,0,be,ze),Ce=!1,tt=new us,Tt=new Zc,_t=!1,Ue=!1,gt=new ct,nn=new X,zt=new Ct,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fn=!1;function cn(){return ie===null?ge:1}let W=i;function vn(C,V){return t.getContext(C,V)}let Pt,nt,pe,N,G,ae,E,S,k,K,Z,re,se,j,$,fe,Me,U,ne,he,me,Se,we;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),W===null){let V="webgl2";if(W=vn(V,C),W===null)throw vn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(C){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+C.message),C}function Je(){Pt=new D4(W),Pt.init(),me=new pv(W,Pt),nt=new b4(W,Pt,e,me),pe=new dv(W,Pt),nt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),P=W.createFramebuffer(),F=W.createFramebuffer(),O=W.createFramebuffer(),N=new F4(W),G=new j_,ae=new fv(W,Pt,pe,G,nt,me,N),E=new P4(A),S=new N2(W),Se=new v4(W,S),k=new L4(W,S,N,Se),K=new U4(W,k,S,Se,N),U=new z4(W,nt,ae),$=new S4(G),Z=new $_(A,E,Pt,nt,Se,$),re=new _v(A,G),se=new ev,j=new av(Pt),Me=new _4(A,E,pe,K,m,l),fe=new uv(A,K,nt),we=new vv(W,N,nt,pe),ne=new y4(W,Pt,N),he=new N4(W,Pt,N),N.programs=Z.programs,A.capabilities=nt,A.extensions=Pt,A.properties=G,A.renderLists=se,A.shadowMap=fe,A.state=pe,A.info=N}w!==mi&&(I=new B4(w,t.width,t.height,o,r,s));let ue=new yf(A,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C===void 0||C===ge||(ge=C,this.setSize(be,ze,!1))},this.getSize=function(C){return C.set(be,ze)},this.setSize=function(C,V,te=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,ze=V,t.width=Math.floor(C*ge),t.height=Math.floor(V*ge),te===!0&&(t.style.width=C+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(be*ge,ze*ge).floor()},this.setDrawingBufferSize=function(C,V,te){be=C,ze=V,ge=te,t.width=Math.floor(C*te),t.height=Math.floor(V*te),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(w===mi){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(ke)},this.setViewport=function(C,V,te,Y){C.isVector4?ke.set(C.x,C.y,C.z,C.w):ke.set(C,V,te,Y),pe.viewport(Q.copy(ke).multiplyScalar(cn()).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,V,te,Y){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,V,te,Y),pe.scissor(le.copy(at).multiplyScalar(cn()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){pe.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){Le=C},this.setTransparentSort=function(C){wt=C},this.getClearColor=function(C){return C.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,te=!0){let Y=0;if(C){let J=!1;if(ie!==null){let ve=ie.texture.format;J=x.has(ve)}if(J){let ve=ie.texture.type,Ne=g.has(ve),ye=Me.getClearColor(),Ee=Me.getClearAlpha(),Ve=ye.r,je=ye.g,bt=ye.b;Ne?(_[0]=Ve,_[1]=je,_[2]=bt,_[3]=Ee,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=Ve,M[1]=je,M[2]=bt,M[3]=Ee,W.clearBufferiv(W.COLOR,0,M))}else Y|=W.COLOR_BUFFER_BIT}V&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),I!==null&&I.dispose(),Me.dispose(),se.dispose(),j.dispose(),ae.dispose(),G.dispose(),E.dispose(),K.dispose(),k.dispose(),Se.dispose(),we.dispose(),Z.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Mp),ue.removeEventListener("sessionend",wp),Cs.stop()};function lt(C){C.preventDefault(),Zo("WebGLRenderer: Context Lost."),D=!0}function Oe(){Zo("WebGLRenderer: Context Restored."),D=!1;let C=N.autoReset,V=fe.enabled,te=fe.autoUpdate,Y=fe.needsUpdate,J=fe.type;Je(),N.autoReset=C,fe.enabled=V,fe.autoUpdate=te,fe.needsUpdate=Y,fe.type=J}function Te(C){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){let V=C.target;V.removeEventListener("dispose",ht),Sn(V)}function Sn(C){rr(C),G.remove(C)}function rr(C){let V=G.get(C).programs;V!==void 0&&(V.forEach(function(te){Z.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,te,Y,J,ve){V===null&&(V=rn);let Ne=J.isMesh&&J.matrixWorld.determinantAffine()<0,ye=Ag(C,V,te,Y,J);pe.setMaterial(Y,Ne);let Ee=te.index,Ve=1;if(Y.wireframe===!0){if(Ee=k.getWireframeAttribute(te),Ee===void 0)return;Ve=2}let je=te.drawRange,bt=te.attributes.position,Be=je.start*Ve,xt=(je.start+je.count)*Ve;ve!==null&&(Be=Math.max(Be,ve.start*Ve),xt=Math.min(xt,(ve.start+ve.count)*Ve)),Ee!==null?(Be=Math.max(Be,0),xt=Math.min(xt,Ee.count)):bt!=null&&(Be=Math.max(Be,0),xt=Math.min(xt,bt.count));let pn=xt-Be;if(pn<0||pn===1/0)return;Se.setup(J,Y,ye,te,Ee);let Kt,Ot=ne;if(Ee!==null&&(Kt=S.get(Ee),Ot=he,Ot.setIndex(Kt)),J.isMesh)Y.wireframe===!0?(pe.setLineWidth(Y.wireframeLinewidth*cn()),Ot.setMode(W.LINES)):Ot.setMode(W.TRIANGLES);else if(J.isLine){let qn=Y.linewidth;qn===void 0&&(qn=1),pe.setLineWidth(qn*cn()),J.isLineSegments?Ot.setMode(W.LINES):J.isLineLoop?Ot.setMode(W.LINE_LOOP):Ot.setMode(W.LINE_STRIP)}else J.isPoints?Ot.setMode(W.POINTS):J.isSprite&&Ot.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let qn=J._multiDrawStarts,Fe=J._multiDrawCounts,ii=J._multiDrawCount,Lt=Ee?S.get(Ee).bytesPerElement:1,Is=G.get(Y).currentProgram.getUniforms();for(let Kn=0;Kn<ii;Kn++)Is.setValue(W,"_gl_DrawID",Kn),Ot.render(qn[Kn]/Lt,Fe[Kn])}else if(J.isInstancedMesh)Ot.renderInstances(Be,pn,J.count);else if(te.isInstancedBufferGeometry){let qn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Fe=Math.min(te.instanceCount,qn);Ot.renderInstances(Be,pn,Fe)}else Ot.render(Be,pn)};function Sp(C,V,te,Y){R!==null&&C.isNodeMaterial&&R.setObject(Y,C),_t===!0&&$.setState(C,te,!1),C.transparent===!0&&C.side===sn&&C.forceSinglePass===!1?(C.side=Vn,C.needsUpdate=!0,Po(C,V,Y),C.side=ms,C.needsUpdate=!0,Po(C,V,Y),C.side=sn):Po(C,V,Y)}this.compile=function(C,V,te=null){te===null&&(te=C),R!==null&&R.renderStart(C,V,te),v=j.get(te),v.init(V),b.push(v),te.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),C!==te&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),Ue=this.localClippingEnabled,_t=$.init(this.clippingPlanes,Ue),_t===!0&&$.setGlobalState(this.clippingPlanes,V),R!==null&&fe.render(v.state.shadowsArray,te,V);let Y=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ve=J.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let ye=ve[Ne];Sp(ye,te,V,J),Y.add(ye)}else Sp(ve,te,V,J),Y.add(ve)}),v=b.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(C,V,te=null){let Y=this.compile(C,V,te);return new Promise(J=>{function ve(){if(Y.forEach(function(Ne){let Ee=G.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&Y.delete(Ne)}),Y.size===0){J(C);return}setTimeout(ve,10)}Pt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Gu=null;function wg(C){Gu&&Gu(C)}function Mp(){Cs.stop()}function wp(){Cs.start()}let Cs=new P1;Cs.setAnimationLoop(wg),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(C){Gu=C,ue.setAnimationLoop(C),C===null?Cs.stop():Cs.start()},ue.addEventListener("sessionstart",Mp),ue.addEventListener("sessionend",wp),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(C,V);let te=ue.enabled===!0&&ue.isPresenting===!0,Y=I!==null&&(ie===null||te)&&I.begin(A,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,V,ie),v=j.get(C,b.length),v.init(V),v.state.textureUnits=ae.getTextureUnits(),b.push(v),gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Tt.setFromArrayCamera(V):tt.setFromProjectionMatrix(gt,Vi,V.reversedDepth),Ue=this.localClippingEnabled,_t=$.init(this.clippingPlanes,Ue),T=se.get(C,p.length),T.init(),p.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();Ne!==null&&Vu(Ne,V,-1/0,A.sortObjects)}Vu(C,V,0,A.sortObjects),T.finish(),R!==null&&R.updateLights(v.state.lightsArray),A.sortObjects===!0&&T.sort(Le,wt),fn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,fn&&Me.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),_t===!0&&$.beginShadows();let J=v.state.shadowsArray;if(fe.render(J,C,V),_t===!0&&$.endShadows(),(Y&&I.hasRenderPass())===!1){let Ne=T.opaque,ye=T.transmissive;if(v.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(ye.length>0)for(let Ve=0,je=Ee.length;Ve<je;Ve++){let bt=Ee[Ve];Ap(Ne,ye,C,bt)}fn&&Me.render(C);for(let Ve=0,je=Ee.length;Ve<je;Ve++){let bt=Ee[Ve];Tp(T,C,bt,bt.viewport)}}else ye.length>0&&Ap(Ne,ye,C,V),fn&&Me.render(C),Tp(T,C,V)}ie!==null&&q===0&&(ae.updateMultisampleRenderTarget(ie),ae.updateRenderTargetMipmap(ie)),Y&&I.end(A),C.isScene===!0&&C.onAfterRender(A,C,V),Se.resetDefaultState(),L=-1,B=null,b.pop(),b.length>0?(v=b[b.length-1],ae.setTextureUnits(v.state.textureUnits),_t===!0&&$.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,R!==null&&R.renderEnd()};function Vu(C,V,te,Y){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){let Ne=V.isArrayCamera?Tt:tt;if(!C.frustumCulled||C.intersectsFrustum(Ne)){Y&&zt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(gt);let ye=K.update(C),Ee=C.material;Ee.visible&&T.push(C,ye,Ee,te,zt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Ne=V.isArrayCamera?Tt:tt;if(!C.frustumCulled||C.intersectsFrustum(Ne)){let ye=K.update(C),Ee=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),zt.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),zt.copy(ye.boundingSphere.center)),zt.applyMatrix4(C.matrixWorld).applyMatrix4(gt)),Array.isArray(Ee)){let Ve=ye.groups;for(let je=0,bt=Ve.length;je<bt;je++){let Be=Ve[je],xt=Ee[Be.materialIndex];xt&&xt.visible&&T.push(C,ye,xt,te,zt.z,Be,V)}}else Ee.visible&&T.push(C,ye,Ee,te,zt.z,null,V)}}}let ve=C.children;for(let Ne=0,ye=ve.length;Ne<ye;Ne++)Vu(ve[Ne],V,te,Y)}function Tp(C,V,te,Y){let{opaque:J,transmissive:ve,transparent:Ne}=C;v.setupLightsView(te),_t===!0&&$.setGlobalState(A.clippingPlanes,te),Y&&pe.viewport(Q.copy(Y)),J.length>0&&Ql(J,V,te),ve.length>0&&Ql(ve,V,te),Ne.length>0&&Ql(Ne,V,te),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ap(C,V,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Y.id]===void 0){let Be=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Y.id]=new si(1,1,{generateMipmaps:!0,type:Be?pr:mi,minFilter:Kr,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let ve=v.state.transmissionRenderTarget[Y.id],Ne=Y.viewport||Q;ve.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let ye=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(ve),A.getClearColor(ee),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),fn&&Me.render(te);let je=A.toneMapping;A.toneMapping=Dr;let bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),_t===!0&&$.setGlobalState(A.clippingPlanes,Y),Ql(C,te,Y),ae.updateMultisampleRenderTarget(ve),ae.updateRenderTargetMipmap(ve),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xt=0,pn=V.length;xt<pn;xt++){let Kt=V[xt],{object:Ot,geometry:qn,material:Fe,group:ii}=Kt;if(Fe.side===sn&&Ot.layers.test(Y.layers)){let Lt=Fe.side;Fe.side=Vn,Fe.needsUpdate=!0,Ep(Ot,te,Y,qn,Fe,ii),Fe.side=Lt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(ae.updateMultisampleRenderTarget(ve),ae.updateRenderTargetMipmap(ve))}A.setRenderTarget(ye,Ee,Ve),A.setClearColor(ee,oe),bt!==void 0&&(Y.viewport=bt),A.toneMapping=je}function Ql(C,V,te){let Y=V.isScene===!0?V.overrideMaterial:null;for(let J=0,ve=C.length;J<ve;J++){let Ne=C[J],{object:ye,geometry:Ee,group:Ve}=Ne,je=Ne.material;je.allowOverride===!0&&Y!==null&&(je=Y),ye.layers.test(te.layers)&&Ep(ye,V,te,Ee,je,Ve)}}function Ep(C,V,te,Y,J,ve){R!==null&&J.isNodeMaterial&&R.setObject(C,J),C.onBeforeRender(A,V,te,Y,J,ve),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(A,V,te,Y,C,ve),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=Vn,J.needsUpdate=!0,A.renderBufferDirect(te,V,Y,J,C,ve),J.side=ms,J.needsUpdate=!0,A.renderBufferDirect(te,V,Y,J,C,ve),J.side=sn):A.renderBufferDirect(te,V,Y,J,C,ve),C.onAfterRender(A,V,te,Y,J,ve)}function Rp(C){let V=0;for(let te of C)te.texture!==null&&V++;return V}function Po(C,V,te){V.isScene!==!0&&(V=rn);let Y=G.get(C),J=v.state.lights,ve=v.state.shadowsArray,Ne=J.state.version,ye=Z.getParameters(C,J.state,ve,V,te,v.state.lightProbeGridArray),Ee=Z.getProgramCacheKey(ye),Ve=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=E.get(C.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",ht),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let bt=Ve.get(Ee);if(bt!==void 0){if(Y.currentProgram===bt&&Y.lightsStateVersion===Ne)return Ip(C,ye),bt}else ye.uniforms=Z.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,te,ye),C.onBeforeCompile(ye,A),bt=Z.acquireProgram(ye,Ee),Ve.set(Ee,bt),Y.uniforms=ye.uniforms;let Be=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=$.uniform),Ip(C,ye),Y.needsLights=Rg(C),Y.lightsStateVersion=Ne,Y.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Rp(v.state.lightProbeGridArray),Y.currentProgram=bt,Y.uniformsList=null,bt}function Tg(C,V,te,Y,J){let ve=G.get(C),Ne=ve.currentProgram.id+","+Y+","+J,ye=ve.programVariants.get(Ne);return ye===void 0?(ye=Po(C,V,te),ve.programVariants.set(Ne,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=Y,ve.toneMapping=J),ye}function Cp(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=oo.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ip(C,V){let te=G.get(C);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Ag(C,V,te,Y,J){V.isScene!==!0&&(V=rn),ae.resetTextureUnits();let ve=V.fog,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,ye=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:St.workingColorSpace,Ee=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=E.get(Y.envMap||Ne,Ee),je=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,bt=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!te.morphAttributes.position,xt=!!te.morphAttributes.normal,pn=!!te.morphAttributes.color,Kt=Dr;Y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Kt=A.toneMapping);let Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,qn=Ot!==void 0?Ot.length:0,Fe=G.get(Y),ii=v.state.lights;if(_t===!0&&(Ue===!0||C!==B)){let $t=C===B&&Y.id===L;$.setState(Y,C,$t)}let Lt=!1,Is=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==ii.state.version||J.isBatchedMesh&&Fe.batching===!1||!J.isBatchedMesh&&Fe.batching===!0||J.isBatchedMesh&&Fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Fe.instancing===!1||!J.isInstancedMesh&&Fe.instancing===!0||J.isSkinnedMesh&&Fe.skinning===!1||!J.isSkinnedMesh&&Fe.skinning===!0||J.isInstancedMesh&&Fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Fe.instancingMorph===!1&&J.morphTexture!==null||Fe.envMap!==Ve||Y.fog===!0&&Fe.fog!==ve||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==$.numPlanes||Fe.numIntersection!==$.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==bt||Fe.morphTargets!==Be||Fe.morphNormals!==xt||Fe.morphColors!==pn||Fe.morphTargetsCount!==qn||Fe.numLightProbeGrids!==Rp(v.state.lightProbeGridArray)?Lt=!0:(Fe.outputColorSpace!==ye||Fe.toneMapping!==Kt)&&(Is=!0):(Lt=!0,Fe.__version=Y.version);let Kn=Fe.currentProgram;(Lt===!0||Is===!0)&&(Kn=Is===!0?Tg(Y,V,J,ye,Kt):Po(Y,V,J),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Kn,Fe));let ec=!1,is=!1,Ps=!1,Rt=Kn.getUniforms(),zn=Fe.uniforms;if(pe.useProgram(Kn.program)&&(ec=!0,is=!0,Ps=!0),Y.id!==L&&(L=Y.id,is=!0),ec||B!==C){pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(W,"projectionMatrix",C.projectionMatrix),Rt.setValue(W,"viewMatrix",C.matrixWorldInverse);let In=Rt.map.cameraPosition;In!==void 0&&In.setValue(W,nn.setFromMatrixPosition(C.matrixWorld)),nt.logarithmicDepthBuffer&&Rt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,is=!0,Ps=!0)}if(Fe.needsLights&&(ii.state.sunShadowMap.length>0&&Rt.setValue(W,"sunShadowMap",ii.state.sunShadowMap,ae),ii.state.directionalShadowMap.length>0&&Rt.setValue(W,"directionalShadowMap",ii.state.directionalShadowMap,ae),ii.state.spotShadowMap.length>0&&Rt.setValue(W,"spotShadowMap",ii.state.spotShadowMap,ae),ii.state.pointShadowMap.length>0&&Rt.setValue(W,"pointShadowMap",ii.state.pointShadowMap,ae)),J.isSkinnedMesh){Rt.setOptional(W,J,"bindMatrix"),Rt.setOptional(W,J,"bindMatrixInverse");let $t=J.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Rt.setValue(W,"boneTexture",$t.boneTexture,ae))}J.isBatchedMesh&&(Rt.setOptional(W,J,"batchingTexture"),Rt.setValue(W,"batchingTexture",J._matricesTexture,ae),Rt.setOptional(W,J,"batchingIdTexture"),Rt.setValue(W,"batchingIdTexture",J._indirectTexture,ae),Rt.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Rt.setValue(W,"batchingColorTexture",J._colorsTexture,ae));let sr=te.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&U.update(J,te,Kn),(is||Fe.receiveShadow!==J.receiveShadow)&&(Fe.receiveShadow=J.receiveShadow,Rt.setValue(W,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(zn.envMapIntensity.value=V.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=bv()),is){if(Rt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&Eg(zn,Ps),ve&&Y.fog===!0&&re.refreshFogUniforms(zn,ve),re.refreshMaterialUniforms(zn,Y,ge,ze,v.state.transmissionRenderTarget[C.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let $t=y,In=0;for(let Mr of v.state.lightProbeGridArray)Mr.texture!==null&&($t.textures[In]=Mr.texture,$t.min[In]=Mr.boundingBox.min,$t.max[In]=Mr.boundingBox.max,$t.resolution[In]=Mr.resolution,$t.intensity[In]=Mr.intensity,In++);for(let Mr in $t)$t[Mr].length=In;zn.probesSH.value=$t.textures,zn.probesMin.value=$t.min,zn.probesMax.value=$t.max,zn.probesResolution.value=$t.resolution,zn.probesIntensity.value=$t.intensity}oo.upload(W,Cp(Fe),zn,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(oo.upload(W,Cp(Fe),zn,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(W,"center",J.center),Rt.setValue(W,"modelViewMatrix",J.modelViewMatrix),Rt.setValue(W,"normalMatrix",J.normalMatrix),Rt.setValue(W,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let $t=Y.uniformsGroups;for(let In=0,Mr=$t.length;In<Mr;In++){let Dp=$t[In];we.update(Dp,Kn),we.bind(Dp,Kn)}}return Kn}function Eg(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Rg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,V,te){let Y=G.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),G.get(C.texture).__webglTexture=V,G.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let te=G.get(C);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,te=0){ie=C,H=V,q=te;let Y=null,J=!1,ve=!1;if(C){let ye=G.get(C);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(W.FRAMEBUFFER,ye.__webglFramebuffer),Q.copy(C.viewport),le.copy(C.scissor),De=C.scissorTest,pe.viewport(Q),pe.scissor(le),pe.setScissorTest(De),L=-1;return}else if(ye.__webglFramebuffer===void 0)ae.setupRenderTarget(C);else if(ye.__hasExternalTextures)ae.rebindTextures(C,G.get(C.texture).__webglTexture,G.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(ye.__boundDepthTexture!==je){if(je!==null&&G.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Ve=G.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?Y=Ve[V][te]:Y=Ve[V],J=!0):C.samples>0&&ae.useMultisampledRTT(C)===!1?Y=G.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[te]:Y=Ve,Q.copy(C.viewport),le.copy(C.scissor),De=C.scissorTest}else Q.copy(ke).multiplyScalar(ge).round(),le.copy(at).multiplyScalar(ge).round(),De=Ce;if(te!==0&&(Y=P),pe.bindFramebuffer(W.FRAMEBUFFER,Y)&&pe.drawBuffers(C,Y),pe.viewport(Q),pe.scissor(le),pe.setScissorTest(De),J){let ye=G.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,te)}else if(ve){let ye=V;for(let Ee=0;Ee<C.textures.length;Ee++){let Ve=G.get(C.textures[Ee]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,te,ye)}}else if(C!==null&&te!==0){let ye=G.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ye.__webglTexture,te)}L=-1};function Pp(C){let V=G.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=nt.textureFormatReadable(C.format),V.__typeReadable=nt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,te,Y,J,ve,Ne,ye=0){if(!(C&&C.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);try{let je=C.textures[ye],bt=je.format,Be=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ye);let xt=Pp(je);if(xt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Y&&te>=0&&te<=C.height-J&&W.readPixels(V,te,Y,J,me.convert(bt),me.convert(Be),ve)}finally{pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,V,te,Y,J,ve,Ne,ye=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(V>=0&&V<=C.width-Y&&te>=0&&te<=C.height-J){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);let je=C.textures[ye],bt=je.format,Be=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ye);let xt=Pp(je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,pn),W.bufferData(W.PIXEL_PACK_BUFFER,ve.byteLength,W.STREAM_READ),W.readPixels(V,te,Y,J,me.convert(bt),me.convert(Be),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve);let Kt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await r1(W,Kt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,pn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ve),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(pn),W.deleteSync(Kt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,te=0){let Y=Math.pow(2,-te),J=Math.floor(C.image.width*Y),ve=Math.floor(C.image.height*Y),Ne=V!==null?V.x:0,ye=V!==null?V.y:0;ae.setTexture2D(C,0),pe.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,Ne,ye,J,ve),pe.unbindTexture()},this.copyTextureToTexture=function(C,V,te=null,Y=null,J=0,ve=0){let Ne,ye,Ee,Ve,je,bt,Be,xt,pn,Kt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(te!==null)Ne=te.max.x-te.min.x,ye=te.max.y-te.min.y,Ee=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,je=te.min.y,bt=te.isBox3?te.min.z:0;else{let Rt=Math.pow(2,-J);Ne=Math.floor(C.width*Rt),ye=Math.floor(C.height*Rt),C.isDataArrayTexture?Ee=Kt.depth:C.isData3DTexture?Ee=Math.floor(Kt.depth*Rt):Ee=1,Ve=0,je=0,bt=0}Y!==null?(Be=Y.x,xt=Y.y,pn=Y.z):(Be=0,xt=0,pn=0);let Ot=me.convert(V.format),qn=me.convert(V.type),Fe;V.isData3DTexture?(ae.setTexture3D(V,0),Fe=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Fe=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Fe=W.TEXTURE_2D),pe.activeTexture(W.TEXTURE0),pe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let ii=pe.getParameter(W.UNPACK_ROW_LENGTH),Lt=pe.getParameter(W.UNPACK_IMAGE_HEIGHT),Is=pe.getParameter(W.UNPACK_SKIP_PIXELS),Kn=pe.getParameter(W.UNPACK_SKIP_ROWS),ec=pe.getParameter(W.UNPACK_SKIP_IMAGES);pe.pixelStorei(W.UNPACK_ROW_LENGTH,Kt.width),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Kt.height),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(W.UNPACK_SKIP_ROWS,je),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,bt);let is=C.isDataArrayTexture||C.isData3DTexture,Ps=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Rt=G.get(C),zn=G.get(V),sr=G.get(Rt.__renderTarget),$t=G.get(zn.__renderTarget);pe.bindFramebuffer(W.READ_FRAMEBUFFER,sr.__webglFramebuffer),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let In=0;In<Ee;In++)is&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(C).__webglTexture,J,bt+In),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(V).__webglTexture,ve,pn+In)),W.blitFramebuffer(Ve,je,Ve+Ne,je+ye,Be,xt,Be+Ne,xt+ye,W.DEPTH_BUFFER_BIT,W.NEAREST);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||G.has(C)){let Rt=G.get(C),zn=G.get(V);pe.bindFramebuffer(W.READ_FRAMEBUFFER,F),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let sr=0;sr<Ee;sr++)is?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rt.__webglTexture,J,bt+sr):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,J),Ps?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zn.__webglTexture,ve,pn+sr):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,zn.__webglTexture,ve),J!==0?W.blitFramebuffer(Ve,je,Ve+Ne,je+ye,Be,xt,Be+Ne,xt+ye,W.COLOR_BUFFER_BIT,W.NEAREST):Ps?W.copyTexSubImage3D(Fe,ve,Be,xt,pn+sr,Ve,je,Ne,ye):W.copyTexSubImage2D(Fe,ve,Be,xt,Ve,je,Ne,ye);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ps?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Fe,ve,Be,xt,pn,Ne,ye,Ee,Ot,qn,Kt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Fe,ve,Be,xt,pn,Kt.width,Kt.height,Ee,Ot,Kt.data):W.texSubImage3D(Fe,ve,Be,xt,pn,Ne,ye,Ee,Ot,qn,Kt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ve,Be,xt,Ne,ye,Ot,qn,Kt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ve,Be,xt,Kt.width,Kt.height,Ot,Kt.data):W.texSubImage2D(W.TEXTURE_2D,ve,Be,xt,Ne,ye,Ot,qn,Kt);pe.pixelStorei(W.UNPACK_ROW_LENGTH,ii),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Is),pe.pixelStorei(W.UNPACK_SKIP_ROWS,Kn),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,ec),ve===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Fe),pe.unbindTexture()},this.initRenderTarget=function(C){G.get(C).__webglFramebuffer===void 0&&ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ae.setTextureCube(C,0):C.isData3DTexture?ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ae.setTexture2DArray(C,0):ae.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){H=0,q=0,ie=null,pe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}});function G1(n){let e=new Un,t=new Un;n.add(e),e.visible=!1;let i=new wn({color:5523513,roughness:.65,metalness:.45}),r=new wn({color:14263128,roughness:.4,metalness:.38}),s=new hn({color:9169626});function a(l,c,h,f,u=0){let d=new Gt(c,h);return d.position.set(0,f,u),l.add(d),d}a(e,new Ri(.33,.56,.25,8),i,.125),a(e,new Ri(.14,.22,1.15,8),i,.7);for(let l of[.27,.94,1.24])a(e,new Ri(.234,.24,.055,12),r,l);e.add(t),t.position.set(0,1.12,.24),a(t,new Ci(.55,.055,8,36),r,0),a(t,new Ci(.46,.018,6,36),s,0);for(let l=0;l<4;l++)a(t,new ai(.046,1.08,.063),i,0).rotation.z=l*Math.PI/4;a(t,new Ri(.13,.13,.28,8),r,0).rotation.x=Math.PI/2,a(t,new ai(.085,.085,.24),r,.55,.09);let o=a(e,new Os(.15),s,2);return{root:e,update(l,c,h){let f=wr[l];e.visible=!!f,f&&(e.position.set(f.x,0,f.z),o.visible=!c,o.position.y=2+.09*Math.sin(h*3),o.rotation.y=h,s.color.setHex(c?5392437:10682349),t.rotation.z=c?1.19:0)}}}var V1=Zn(()=>{Zs();Wu()});function W1(n){n.gear||(n.gear=[n.sword?1:0,0,0,0,0,0],n.bag=n.story?{}:{g41:1},n.stage>0&&!n.sword&&(n.bag.g01=1),delete n.sword)}function kn(n){return!n.story||!!n.story.choices.H06}function Wn(n,e){if(n.story&&!n.gear[e]){if(e===3)return At[n.story.coat]||At.leinen;if(e>3||!kn(n))return wv[e]}return At["g"+e+n.gear[e]]}function ho(n){let e=n.story?Wn(n,3).look??(n.story.done.H15?4:3):4;return{seed:n.seed||0,stage:e,armed:kn(n),insignia:!!n.story?.pin,carry:!!n.story?.carry}}function Tn(n,e){return e==="potion"?n.potions:n.bag[e]||0}function mn(n,e,t=1){e==="potion"?n.potions+=t:Tn(n,e)+t>0?n.bag[e]=Tn(n,e)+t:delete n.bag[e]}function X1(n,e){let t=At[n.story&&e==="g30"?"leinen":e];if(!t||t.type>=6||t.type<3&&t.type!==ti(n))return!1;if(n.story){if(t.type<3&&!kn(n))return!1;if(t.type===3){let r=Wn(n,3);return r.id===t.id||t.id!=="leinen"&&!Tn(n,t.id)?!1:(r.id!=="leinen"&&mn(n,r.id),t.id!=="leinen"&&mn(n,t.id,-1),n.gear[3]=t.look==null?t.rank:0,n.story.coat=t.look==null?"leinen":t.id,!0)}}else if(t.look!=null)return!1;let i=Wn(n,t.type);return t===i||t.rank&&!Tn(n,e)?!1:(i.rank&&mn(n,i.id),t.rank&&mn(n,e,-1),n.gear[t.type]=t.rank,!0)}function bf(n,e){return Object.values(At).filter(t=>t.look==null&&(!e?.story||t.id==="potion"||e.story.done.H06&&t.rank<=(e.story.done.H12?3:e.story.done.H09?2:1)&&(t.type!==3||e.story.done.H15))).filter(t=>t.id==="potion"||t.rank>0&&t.rank<4&&(n===0?t.type<4:t.type===4||t.type===5)).sort((t,i)=>t.rank-i.rank)}function q1(n,e,t,i){let r=At[t];if(!r||![0,1].includes(e))return!1;if(i){if(!bf(e,n).includes(r)||n.coins<r.price)return!1;n.coins-=r.price,mn(n,t)}else{if(!r.value||!Tn(n,t))return!1;mn(n,t,-1),n.coins+=au(n,r)}return!0}var Il,Ki,Pl,Sv,Mv,At,ti,wv,su,au,ou=Zn(()=>{Il=["Gew\xF6hnlich","Ungew\xF6hnlich","Selten","Episch","Legend\xE4r"],Ki=["#d9d4c6","#83d98b","#6bbaff","#ca8bff","#ffad47"],Pl=["Schwert","Bogen","Stab","R\xFCstung","Umhang","Stiefel"],Sv=[["Eisenlangschwert","W\xE4chterklinge","Frostbiss","Veyrs Schwur","Kronenspalter"],["Eibenbogen","W\xE4chterbogen","Dornenweber","D\xE4mmersehne","Sonnenspie\xDF"],["Eschenstab","W\xE4chterstab","Gletscherspitze","Abendstab","Malrecs Stern"],["Wachpanzer","Waldl\xE4uferwams","Sturmpanzer","Abendharnisch","Goldene \xC4gis"],["Grenzmantel","Moosumhang","Tiefseemantel","D\xE4mmerh\xFClle","Glutkrone"],["Lederstiefel","Wanderstiefel","Gletscherstiefel","Nachtbeinschienen","Morgenl\xE4ufer"]],Mv=["Broadsword","BowArrow","WizardStaff","ChestArmor","Cloak","LeatherBoot"],At={};for(let[n,e,t,i]of[["leinen","Zerrissenes Leinenhemd",0,0],["jacke","Lysas Arbeitsjacke",1,8],["riemen","Arbeitsjacke mit Riemen",2,14],["wams","Gestepptes Wams",3,32],["panzer","Schutz der Aschenwacht",4,65]])At[n]={id:n,name:e,type:3,rank:Math.max(0,t-1),look:t,bonus:i,icon:t<3?"FurShirt":"ChestArmor",stat:"health",value:0};for(let[n,e,t,i]of[["marke","Die achte Marke","TwoCoins","Messing, mit blauem Garn an ein St\xFCck Holz gebunden."],["decke","Geliehene Decke","Cloak","Lysa braucht sie zur\xFCck, sobald du die Jacke hast."],["schlussel","Werkhofschl\xFCssel","OldLantern","Bram hat dir die Schmiede anvertraut."],["spange","Ilvas Spange","TwoCoins","Eine Kerbe quer durch die Acht. Ilva lebt."],["kraut","Wasserstern","MagicSwirl","F\xFCr drei Heiltr\xE4nke bei Mara."]])At[n]={id:n,name:e,icon:t,type:8,rank:0,value:0,info:i};for(let[n,e]of Sv.entries())for(let[t,i]of e.entries()){let r="g"+n+t,s=n<3?"damage":n===3?"health":n===4?"defense":"speed",a={damage:[0,7,12,17,23],health:[0,25,45,65,90],defense:[0,1,2,3,4],speed:[0,5,9,13,18]}[s][t],o=n<3?[0,18,45,110,220][t]:[0,8,26,70,145][t];At[r]={id:r,type:n,rank:t,name:i,icon:Mv[n],stat:s,bonus:a,price:o,value:Math.floor(o*.4)}}At.pelt={id:"pelt",name:"Wolfsfell",type:6,rank:0,icon:"FurShirt",value:2};At.fang={id:"fang",name:"Schwarzfangs Zahn",type:6,rank:2,icon:"WolfHead",value:15};At.potion={id:"potion",name:"Heiltrank",type:7,rank:0,icon:"HealthPotion",price:5,value:2};ti=n=>Math.floor(n.spec/2),wv=["Leere H\xE4nde","Leere H\xE4nde","Leere H\xE4nde",null,"Ohne Umhang","Stoffwickel"].map((n,e)=>({...At["g"+e+"0"],name:n,icon:e<3?"HandBandage":e===4?"Cloak":"LeatherBoot"}));su=n=>[ti(n),3,4,5].map(e=>Wn(n,e));au=(n,e)=>n.story&&e.id==="potion"?1:e.value;At.feder={id:"feder",name:"Rostrote Schwungfeder",type:6,rank:1,icon:"BowArrow",value:4,info:"Falk fertigt aus drei Federn und einem Wolfsfell einen Moosumhang."}});function Sf(n,e,t,i,r){let s;function a(l,c){let h=At[l.id];if(!(!h||h.type>=6)){if(l.on){if(c!==null||Wn(e,h.type).id!==h.id)return;if(!h.rank&&!h.look)return r("Grundkleidung bleibt angelegt.");t("g"+h.type+"0")}else{if(c!==h.type||h.type<3&&h.type!==ti(e))return r("Dieser Gegenstand passt hier nicht.");if(!e.bag[h.id])return;t(h.id)}i()}}function o(l,c){l.ondragover=h=>{s&&(h.preventDefault(),h.dataTransfer.dropEffect="move")},l.ondrop=h=>{h.preventDefault(),h.stopPropagation(),s&&a(s,c),s=null}}for(let l of n.querySelectorAll("[data-key]")){let c=l.dataset.key,h=At[c],f=!!l.closest(".gearRow,#wear");!h||h.type>=6||(f&&o(l,h.type),l.draggable=!0,l.ondragstart=u=>{s={id:c,on:f},u.dataTransfer.setData("text/plain",c),n.classList.add("dragging")},l.ondragend=()=>{s=null,n.classList.remove("dragging")},l.oncontextmenu=u=>{u.preventDefault(),a({id:c,on:f},f?null:h.type)})}o(n.querySelector(".bagGrid"),null)}function K1(n,e,t,i,r,s){let a=document.createElement("dialog");a.id="builder",a.innerHTML='<header>R A B E N P A S S\u3000 /\u3000 DIE ACHTE MARKE</header><h2>Dein Charakter</h2><section><div><canvas width="420" height="510"></canvas><small>Zum Drehen ziehen</small></div><div><label>Name<input maxlength="14" placeholder="Dein Name" autocomplete="off"></label><h3>Klasse w\xE4hlen</h3><div class="paths"></div><p></p><h3>Haarfarbe</h3><div class="colors"></div><small>Du beginnst in Leinen. Bei der Waffenprobe wird dein Weg best\xE4tigt.</small><button class="begin">Ins Tal aufbrechen</button></div></section>',document.body.append(a);let o=a.querySelector("input"),l=a.querySelector("canvas"),c=0,h=0,f=Math.PI;function u(){t.setLook?.({seed:c,spec:h}),i(t,l,f),a.querySelectorAll(".paths button").forEach((d,m)=>d.classList.toggle("chosen",m===h)),a.querySelectorAll(".colors button").forEach((d,m)=>d.classList.toggle("chosen",m===c)),a.querySelector("p").textContent=e[h].role+" \xB7 "+e[h].blurb}l.onpointerdown=d=>l.setPointerCapture(d.pointerId),l.onpointermove=d=>{d.buttons&&(f+=d.movementX*.02,u())},e.forEach((d,m)=>{let w=document.createElement("button");w.innerHTML=s(d.icon)+d.name,w.onclick=()=>{h=m,u()},a.querySelector(".paths").append(w)}),["Kastanie","Kupfer","Schwarz","Weizen"].forEach((d,m)=>{let w=document.createElement("button");w.textContent=d,w.onclick=()=>{c=m,u()},a.querySelector(".colors").append(w)}),a.oncancel=d=>d.preventDefault(),a.onkeydown=d=>{d.stopPropagation(),d.key==="Enter"&&d.target===o&&a.querySelector(".begin").click()},o.oninput=()=>o.setCustomValidity(""),a.querySelector(".begin").onclick=()=>{let d=o.value.trim();if(!/^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß -]{1,13}$/.test(d)){o.setCustomValidity("Bitte 2 bis 14 Buchstaben, Leerzeichen oder Bindestriche eingeben."),o.reportValidity();return}Object.assign(n,{name:d,seed:c,spec:h,creating:!1,chosen:h}),a.close(),a.remove(),r()},a.showModal(),u()}var Z1=Zn(()=>{ou()});var uo,Tf,Y1,Dl,J1,$1,Ll,lu,Mf,Ge,Vt,wf,ot,gn,cu,Tv,j1=Zn(()=>{uo=[-12,-19],Tf=[0,-29],Y1=[0,-43],Dl=[-14,-27],J1=[-14,-31],$1=[14,-34],Ll=[-11,-36],lu=[6.5,2],Mf=[1,-6],Ge=(n,e,t,i={})=>({at:n,label:e,text:t,...i}),Vt=(n,e,t,i)=>Ge(n,e,t,{kind:"chest",...i}),wf=(n,e,t,i)=>Ge(n,e,t,{kind:"herb",...i}),ot=(n,e,t)=>({label:e,value:n,text:t}),gn=(n,e)=>t=>t[n]===e,cu={H04:{title:"Der verschwundene Sold",owner:"Elric",intro:"\u201EDie Acht? Ausschuss vom Gie\xDFer. Wenn du unbedingt z\xE4hlen willst, such den Soldkasten. Sieben Mann warten seit Sonnenaufgang auf ihr Geld.\u201C",steps:[Vt([3,-2],"Zahlstand durchsuchen","Die Bretter unter dem Tisch sind hell aufgesch\xFCrft. Die Kerbe endet genau unter dem Haken des Lastenkrans. Am Haken klebt rotes Wachs."),Ge(lu,"Die Last am Kran sichern","Die Last h\xE4ngt schief. Unterleg zuerst den Kasten, lass dann das Seil nach. Erst wenn die Kette durchh\xE4ngt, l\xE4sst sich der Haken l\xF6sen.",{sequence:["Kasten unterlegen","Seil nachlassen","Haken l\xF6sen"]}),Vt([5,7],"Der Schleifspur ins Lager folgen","Der Lagerknecht will dich an der T\xFCr abfangen. Hinter ihm knarrt eine lose Diele. \xDCber die Speichertreppe kannst du hinter den Verschlag sehen.",{choices:[ot("witness","Den Knecht mit dem Siegel konfrontieren","\u201EIch sollte das Essen abrechnen. Der Hauptmann sagte, ich h\xE4tte einen Mund zu viel gez\xE4hlt.\u201C Er zieht die Diele hoch."),ot("balcony","Unbemerkt \xFCber die Treppe gehen","Der Knecht h\xF6rt die Schritte auf der Treppe und h\xE4lt dich f\xFCr den Zahlmeister. \u201EIch hab die achte schon rausgenommen!\u201C")]}),Ge([5.8,10],"Vom Absatz in den Verschlag schauen","Ein loser Boden. An der Kante steckt eine zusammengefaltete Quittung. Vom Hof aus w\xE4re sie unsichtbar geblieben.",{when:gn("H04","balcony")}),Vt([3.2,8.5],"Sold und Marken z\xE4hlen","Sieben Lohnt\xFCten, alle quittiert. Acht Essensmarken. Die letzte tr\xE4gst du neben deiner Acht ins Buch ein. Auf beiden klebt das Wachs von Elrics Siegel.")],end:n=>n.H04==="witness"?"\u201ELass den Jungen da raus.\u201C Elric teilt den Sold auf, ohne eine einzige der sieben T\xFCten zu pr\xFCfen. Du beh\xE4ltst den Abdruck der achten Essensmarke.":"\u201EUnd wer hat dich da oben gesehen?\u201C Elric bemerkt seinen Fehler und z\xE4hlt dir schweigend den Finderlohn aus. Sieben L\xF6hne, acht Mahlzeiten.",xp:45,coins:6},H05:{title:"Die erste Schicht",owner:"Bram",intro:"\u201EAcht Leute? Dann such die Stelle, an der der achte stand. Nimm dir Werkzeug. Du bringst es hinterher zur\xFCck. Die Schlaufe kannst du behalten.\u201C",steps:[Vt([-4,1.5],"Leihwerkzeug ausw\xE4hlen","Auf Brams Bank liegen eine Zange, ein F\xE4hrtenbrett und zwei Gl\xE4ser. Eine Probe gen\xFCgt. Die sp\xE4tere Waffenwahl steht dir bei jeder Lehre frei.",{choices:[ot("Bram","Schmiede \xB7 Feuer und Eisen","Die Bruchkanten am Keil stehen gegeneinander. Bram schiebt dir die Zange zu."),ot("Falk","Jagd \xB7 Die Spur am Wasser","Falk hat am unteren Pfad eine Kerbe in den Zaun geschnitten. Sie zeigt zum Steg."),ot("Mara","Alchemie \xB7 Der Atem des Sees","Die Gl\xE4ser tragen je eine Kerbe am Boden. Mara wartet im S\xFCdviertel.")]}),Ge([-3.2,-2.5],"Den abgebrochenen Keil pr\xFCfen","Erst kalt die Bruchfl\xE4chen anpassen. Dann an der Esse bis zur Kirschglut w\xE4rmen. Zum Schluss ins Wasser, sagt Bram.",{when:gn("H05","Bram"),sequence:["Kanten anpassen","Kirschglut abwarten","Abschrecken"]}),Ge("Falk","Falk nach dem F\xE4hrtenbrett fragen","\u201ESchau unter die unterste Bohle. Vier Zehen geh\xF6ren dem Wolf. Die breite Rille kommt vom Nachziehen einer eisernen Stange.\u201C",{when:gn("H05","Falk")}),Ge(uo,"Am Ufer die Spuren trennen","Das Brett zeigt dir erst die Tiefe der Pfote. Daneben l\xE4uft eine Schleifspur aus dem Wasser direkt auf den trockenen Kies.",{when:gn("H05","Falk"),sequence:["Pfote abmessen","Schleifspur freilegen","Kies absuchen"]}),Ge("Mara","Mara die Gl\xE4ser zeigen","\u201ENimm das klare Wasser zuerst. Sonst bleibt der Grubenschlamm an deinen H\xE4nden. Ein Tropfen vom St\xE4ngel reicht.\u201C",{when:gn("H05","Mara")}),wf([-3.5,-4.7],"Oberhalb des Rads eine Probe ziehen","Der Saft der Wassersterne bleibt im klaren Wasser blass. Das erste Glas bekommt einen wei\xDFen Faden.",{when:gn("H05","Mara")}),Ge([-2,13.8],"Am Ablauf die Proben vergleichen","Leg die Gl\xE4ser nebeneinander, brich den St\xE4ngel und gib den Saft ins zweite Glas. Das Wasser am Ablauf f\xE4rbt sich rostrot.",{when:gn("H05","Mara"),sequence:["Gl\xE4ser anstellen","St\xE4ngel brechen","Saft eintropfen"]})],end:n=>({Bram:"Bram legt die beiden H\xE4lften in deine Hand. \u201ESiehst du das helle Korn? Der Keil h\xE4tte einen einzigen Probelauf halten sollen. Ich habe ihn selbst geschmiedet.\u201C",Falk:"Im Kies lag der Abdruck einer Arbeitssohle. Der Wartungssteg wurde letzte Nacht benutzt. Bram zieht dir die Trageschlaufe fest.",Mara:"\u201ENur das Wasser aus der Grube schl\xE4gt so um.\u201C Bram betrachtet die Gl\xE4ser. \u201EDann hat jemand einen zweiten Zulauf ge\xF6ffnet.\u201C"})[n.H05]+" Die Lehrprobe ist bestanden. Der Riemen geh\xF6rt dir.",xp:55,coins:0},H06:{title:"W\xF6lfe vor dem Tor",owner:"Elric",intro:"\u201EEiner der sieben fehlt bei der Auszahlung. Er sitzt am Waldzaun fest. Nimm am \xDCbungsplatz eine Waffe und hol ihn da raus.\u201C",steps:[Vt(Mf,"Am \xDCbungsplatz eine Waffe nehmen","Ein Ruf vom Zaun. Der Mann kann kaum auftreten. W\xE4hle deinen ersten Kampfweg. Dein Lehrberuf bleibt davon unber\xFChrt.",{choices:[ot("club","Vorhut \xB7 Kn\xFCppel mit Handschutz","Die Lederschlaufe geh\xF6rt \xFCber das Handgelenk. Am Zaun kannst du einen Wolf nach dem anderen abfangen."),ot("bow","Waldl\xE4ufer \xB7 Einfacher Bogen","Vom freien Weg hast du Sicht bis zum Zaun. Halte die W\xF6lfe auf Abstand."),ot("staff","Zirkel \xB7 Haselstab","Die Rinde ist vom \xDCben glatt. Richte das obere Ende auf den ersten Wolf und halte die Stra\xDFe frei.")]}),Ge([-5,-8],"Den Bergmann hinter den Zaun lotsen","\u201EHier dr\xFCben!\u201C Du legst einen blutigen Lappen an die Weggabelung. Der Bergmann kriecht unter der Strebe hindurch und wartet in Deckung."),{label:"Zwei Waldw\xF6lfe zur\xFCckschlagen",kill:"wolf",count:2},Vt([-5,-8],"Den Bergmann aus der Deckung holen","\u201EIch hei\xDFe Eno. Ilva hat die Notbremse gezogen. Sie blieb zur\xFCck, damit wir rauskonnten.\u201C Eno gibt dir einen blauen Faden. \u201EFrag Falk nach dem unteren Pfad.\u201C")],end:"Elric streicht Enos Namen von der Vermisstenliste. \u201EIlva war nie auf meiner Schicht.\u201C Sein Daumen liegt genau dort, wo die n\xE4chste Zeile beginnen m\xFCsste.",xp:65,coins:10},H07:{title:"Schwarzfangs Revier",owner:"Falk",intro:"\u201EDer Leitwolf schl\xE4ft neben einem warmen Luftschacht. Seit dem Sturm liegt da ein St\xFCck Eisen. Ich brauch das Eisen. Was du mit dem Wolf machst, \xFCberlasse ich dir.\u201C",steps:[Ge([-11,-30],"Am Nordufer die F\xE4hrte lesen",n=>(n.N03==="sign"?"Falks Warnzeichen weist dich an der Falle vorbei. ":n.N03==="feed"?"Jemand hat die Raufe frisch gef\xFCllt. ":"")+"Ein breiter Abdruck f\xFChrt hangaufw\xE4rts. Ein zweiter, kleiner als ein Daumen, verschwindet im Gras. Schwarzfang bewacht Junge.",{choices:[ot("bypass","\xDCber den Grat ablenken","Vom oberen Pfad erreichst du einen morschen Ast. Wenn er ins Ger\xF6ll f\xE4llt, hast du Zeit f\xFCr den Bau."),ot("hunt","Schwarzfang auf dem Nordweg stellen","Die gro\xDFen Pfotenabdr\xFCcke f\xFChren zur Feste. Der Bau liegt abseits davon am Westhang.")]}),Ge([-13,-38],"Am Grat den Ast l\xF6sen","Das Gewicht h\xE4ngt an einem Rindenstreifen. Dr\xFCcke den Ast hoch, l\xF6se die Rinde und lass ihn ins Ger\xF6ll rollen.",{when:gn("H07","bypass"),sequence:["Ast anheben","Rinde trennen","Ins Ger\xF6ll sto\xDFen"]}),{label:"Schwarzfang unterhalb der Feste stellen",kill:"boss",count:1,when:gn("H07","hunt")},Vt([-6,-41],"Die Strebe am Bau bergen","Warmes Wasser sickert aus einem Spalt. In der verbogenen Strebe findest du drei schr\xE4g eingeschlagene Kerben. Bram markiert so jedes St\xFCck aus seiner Werkstatt.")],end:n=>(n.H07==="bypass"?"\u201EDie Jungen werden den Schlag noch eine Weile f\xFCrchten.\u201C":"Falk wickelt das Eisen in ein St\xFCck Fell.")+" Er h\xE4lt die Strebe gegen das Licht. \u201EDie geh\xF6rt zum kleinen Wehr. Warum fehlt das auf Neros Karte?\u201C",xp:65,coins:8},H08:{title:"Ein Weg f\xFCr zwei Herren",owner:"Nero",intro:"\u201EEin Pfad verschwindet schnell unter Schnee. Auf Pergament braucht man ein Messer. Siehst du den Schornstein der Schmiede? Wir nehmen ihn als Peilpunkt.\u201C",steps:[Ge(Dl,"Vom roten Tuch am Wehr peilen","Du spannst Neros rote Schnur vom Tuch zur Esse. Der Strich auf dem Pergament endet am Rand einer aufgerauten Stelle."),Ge([-12,-34],"Die zweite Linie vom Grat ziehen","Die zweite Schnur kreuzt die erste genau dort, wo das Pergament fast durchsichtig ist. Unter dem d\xFCnnen Leder zeichnet sich ein Treppenlauf ab."),Ge("Nero","Nero die ausradierte Treppe zeigen","\u201EElric lie\xDF mich den Wartungsweg abschaben. Solange ihn keiner fand, fragte auch keiner, wer da unten arbeitet. Ein gutes Blatt habe ich noch. F\xFCr wen soll ich es siegeln?\u201C",{choices:[ot("watch","An die Wache \xB7 Leitern am Nordbogen","Die Wache schafft Leitern an den Bogen. Eno bekommt Geleit \xFCber das Ausfalltor."),ot("guild","An die H\xE4ndler \xB7 Zugang zum Lagerkeller","Ein Fuhrmann l\xE4sst den Vorratswagen versetzen. Die Winde im Keller kann Eno unter dem Tor hindurchbringen.")]}),Vt([1.5,5.5],"Die Abschrift am Botenstand abgeben",n=>n.H08==="watch"?"Die Stellvertreterin bindet das Blatt mit einer Lederschnur an ihre Leiter. \u201EIch warte am Bogen.\u201C":"Der Fuhrmann verbirgt das Siegel unter seinem Verband. \u201EKlopf an der Kellerluke. Dreimal.\u201C")],end:"Nero schabt den letzten Fleck frei. \u201EDer erste Absatz liegt direkt hinter dem kleinen Fall. \xD6ffne die seitliche Rinne, ehe du den Ablauf ziehst.\u201C",xp:75,coins:9},H09:{title:"Hinter dem Donner",owner:"Lysa",intro:"\u201EAls Kinder haben Ilva und ich durch die Wand geklopft. Die Kleine musste immer das letzte Wort haben. Ich konnte klopfen, wie ich wollte. Sie hat jedes Mal einen draufgesetzt.\u201C",steps:[Ge(uo,"Die kleine Schleuse \xF6ffnen","Das verbogene Eisen passt unter den Hebel. Die seitliche Rinne nimmt den Druck auf. Erst dann darf der Ablauf aufgehen.",{sequence:["Strebe einsetzen","Seitenrinne \xF6ffnen","Ablauf ziehen"]}),Ge([-13,-19],"Die schwarzen Stufen am Steg pr\xFCfen","Der Nebenfall weicht zur\xFCck. Auf den Stufen liegt Ru\xDF. Durch ein Rohr h\xF6rst du den letzten Hammerschlag immer wieder. Probiere einen neuen Takt.",{choices:[ot("short","Kurz \xB7 kurz \xB7 lang","Zwei kleine Zacken und ein langer. Der Zeiger malt dieselben drei Zacken ein zweites Mal."),ot("long","Lang \xB7 kurz \xB7 lang","Ein langer Strich, ein kurzer, ein langer. Der Zeiger wiederholt alle drei.")]}),Ge([-10,-19],"Den Druckzeiger am Rohr ablesen",n=>(n.H09==="short"?"\xB7 \xB7 \u2014":"\u2014 \xB7 \u2014")+"   Dann noch ein Ausschlag. Vier statt drei! Das Echo im Fels kennt nur die Wiederholung. Jemand sitzt noch am Rad."),Vt([-9,-16],"Die Klinke am Wartungsgitter einh\xE4ngen",n=>(n.N04==="customs"?"Am Zolltisch leuchtet eine der sechs Lampen. ":n.N04==="hatch"?"Unter der letzten Diele findest du den versprochenen Riegel. ":"")+"Knietief steht das Wasser hinter der T\xFCr. Der Schacht f\xE4llt steil ab. Auf der Messlatte steht \u201EAblass nur von der Feste\u201C. Du arretierst das Gitter f\xFCr den R\xFCckweg.")],end:"Lysa h\xE4lt einen Finger hoch. \u201EEinen mehr. Ilva lebt.\u201C W\xE4hrend du erz\xE4hlst, n\xE4ht sie ein gestepptes Futter in deine Jacke. Die kleine Tasche im linken Saum passt genau um den Keil.",xp:90,coins:8},H10:{title:"Der letzte Bote",owner:"Falk",intro:n=>"\u201EEno will aussagen. Sein Bein tr\xE4gt ihn bis zur n\xE4chsten Deckung, weiter nicht. Geh vor und gib ihm jedes Mal ein Zeichen.\u201C "+(n.H08==="watch"?"Die Leitern der Wache stehen am Nordbogen.":"Der Fuhrmann hat die Kellerluke freiger\xE4umt."),steps:[Vt([-5,-8],"Eno am Waldzaun abholen","Eno rei\xDFt einen Streifen vom Verband. \u201EWenn ich ihn hochhalte, bin ich in Deckung. Zweimal pfeifen hei\xDFt weiter. Und wenn es eng wird, warte ich hier.\u201C"),Ge(Tf,"Den Wachen die Leiter sichern","Zwei Wachen halten die Leiter aufrecht. H\xE4ng oben den Gurt ein, heb den Riegel an und winke erst dann Eno her\xFCber.",{when:gn("H08","watch"),sequence:["Gurt einh\xE4ngen","Riegel heben","Eno heranwinken"]}),Vt([5,-6],"Durch die Luke zum Lastengang","Auf drei kurze Schl\xE4ge hin \xF6ffnet ein Fuhrmann die Luke. Der Verbandskorb h\xE4lt sie f\xFCr Eno offen. Die Handwinde am anderen Ende klemmt.",{when:gn("H08","guild")}),Ge([4,-29],"Das Gegengewicht versetzen","Spanne die Winde, bevor du den Bolzen ziehst. Wenn das Gewicht unten ist, gib Eno das Zeichen.",{when:gn("H08","guild"),sequence:["Winde spannen","Bolzen ziehen","Zweimal pfeifen"]}),Ge(J1,"Enos Aussage an der Zisterne aufnehmen",n=>(n.H08==="watch"?"Die Wache reicht Eno eine Hand. ":"Der Fuhrmann zieht den leeren Korb herein. ")+"\u201EIch hab Ilva abgel\xF6st, als das Rad noch lief. Sie sollte nur einen einzigen Hub pr\xFCfen. Danach hat der Hauptmann ihr das Geld f\xFCr die Nacht aus eigener Tasche gegeben.\u201C")],end:"Falk schiebt die Aussage unter sein Wams. \u201EDie Schicht ist im Archiv eingetragen. Brams Schl\xFCssel passt an die Lieferantent\xFCr der Feste. Zeig ihm den Verband, er kennt den Stich.\u201C",xp:75,coins:10},H11:{title:"Die Unterschrift",owner:"Bram",intro:"\u201EIch habe nie eine Reparatur abgerechnet, nur den Keil. Nimm den Werkhofschl\xFCssel. Im Archiv steht mein Name auf der ersten Seite. Sieh nach, wessen Name darunter steht.\u201C",steps:[Ge([-5,-42],"Den Lieferanteneingang \xF6ffnen","Der schwere Schl\xFCssel greift. Im T\xFCrsturz stehen zwei eiserne W\xE4chter. Ihre Gelenke f\xFChren mit Ketten zu einer Fallt\xFCr im Boden."),Vt(Y1,"Die Reparaturrechnung pr\xFCfen","Unter Brams Beleg f\xFCr einen Probelauf sitzt ein zweites Blatt. \u201EGegengewicht erneuert, voll belastbar.\u201C Darunter Elrics Unterschrift. Die Tinte hat aufs Lohnbuch abgef\xE4rbt."),Vt([3,-43],"Die achte Lohnzeile sichern","Im schr\xE4gen Licht l\xE4sst sich der gestrichene Eintrag lesen. \u201EIlva, Handwache.\u201C Zwei Belege gen\xFCgen. Hinter dem Band steckt noch der Nachtbefehl. Die Ketten spannen sich.",{choices:[ot("ledger","Mit zwei Belegen zur Fallt\xFCr","Du schiebst das Lohnbuch unter den Arm. Die rechte Wache holt aus."),ot("order","Noch den Nachtbefehl bergen","Die Klappe am Schreibpult springt auf. Ein Stiefel setzt sich in Bewegung.")]}),Vt([5,-40],"Den Nachtbefehl abschreiben","\u201EBeim n\xE4chsten Frost meiden die Fuhrleute den Pass. Er darf nicht schlie\xDFen. Die Handwache bleibt unter uns.\u201C Das gestrichene Datum ist die Sturmnacht.",{when:gn("H11","order")}),Ge([2,-40],"Die Eidwachen voneinander trennen","Die Bodenkette hebt die Fallt\xFCr. Zieh sie straff, dr\xFCck die Klinke ein und schl\xFCpfe an den getrennten W\xE4chtern vorbei.",{sequence:["Kette spannen","Klinke eindr\xFCcken","Durchschl\xFCpfen"]}),Ge("Elric","Marke und Rechnung auf den Tisch legen",n=>"\u201EIch habe die Reparatur best\xE4tigt. Die Handwache h\xE4tte bei jeder Pr\xFCfung verraten, dass das Gewicht noch gebrochen ist.\u201C "+(n.H11==="order"?"Elric sieht die Abschrift. \u201EBei einer Sperre w\xE4ren die Fuhrleute fort gewesen. Dann h\xE4tte im Winter das ganze Tal gehungert.\u201C":"Auf die Frage nach dem Grund sieht er zum S\xFCdtor und schweigt."))],end:n=>"\u201EIch h\xE4tte den Keil wieder mitnehmen m\xFCssen.\u201C Bram gibt dir einen sauberen Bogen f\xFCr Elrics Unterschrift. "+(n.H11==="order"?"\u201ESchreib auch auf, was er \xFCber die Fuhrleute gesagt hat.\u201C":"\u201EWas du nicht belegen kannst, l\xE4sst du aus.\u201C"),xp:85,coins:8},H12:{title:"Aussage gegen Aussage",owner:"Lysa",intro:"\u201ESieben Menschen haben meine Schwester gesehen. Und trotzdem brauchte es ein Blatt Papier. Du hast Elric geh\xF6rt. Wer soll die Aussage zuerst bekommen?\u201C",steps:[Ge("Elric","Elric die Aussage vorlegen","Elric legt die Hand auf das Abzeichen. \u201EWenn du mich jetzt vor die Leute stellst, \xFCbernimmt die Stellvertreterin. Wenn Lysa das Blatt versiegelt, bleibe ich bis zum Morgen.\u201C",{choices:[ot("public","Vor den sieben Arbeitern aussagen lassen","Elric geht zu den sieben am Markttisch. Noch bevor er spricht, nimmt er das Zeichen der Wache vom Kragen."),ot("sealed","Lysa das Gest\xE4ndnis anvertrauen","Elric setzt seinen Namen unter die Aussage und wickelt den Ablassschl\xFCssel in das Papier.")]}),Vt([1,4],"Das Kommando am Markttisch \xFCbergeben","Sieben Unterschriften stehen unter Elrics Namen. Die Stellvertreterin nimmt das Abzeichen und legt dir den Schl\xFCssel zum Ablass auf die Hand.",{when:gn("H12","public")}),Ge("Lysa","Den Umschlag mit blauem Garn versiegeln","Lysa zieht den Faden zweimal durchs Siegel. \u201EMorgen liest er das hier selbst vor. Jetzt nimm den Schl\xFCssel.\u201C",{when:gn("H12","sealed")}),Ge(Dl,"Den Pegel im Wehrhaus senken","Die rote Kerbe markiert die Kapellenschwelle. Schlie\xDFe erst das Schloss auf, zieh das Rad bis zur Kerbe, steck den Sicherungsstift ein.",{sequence:["Schloss \xF6ffnen","Rad bis Rot drehen","Stift einstecken"]})],end:n=>(n.H12==="public"?"Die Stellvertreterin l\xE4sst den Weg zur Kapelle ausrufen. ":"Elric schickt die Wache zur Kapelle. ")+"\u201EDie Stufen sind frei.\u201C Lysa gibt dir den Keil mit. \u201E\xDCbe im Hof, bevor du runtergehst. Du wirst beide H\xE4nde brauchen.\u201C",xp:85,coins:12},H13:{title:"Wachtfeuer",owner:"Mara",intro:"\u201ENoch eine rote Linie auf dem Pegel, dann steht das Wasser in meinem Lazarett. Bring das Feuer vom Bogen zum S\xFCdtor. Erst wenn die Leute es sehen, r\xE4umen sie die unteren H\xF6fe.\u201C",steps:[Ge(Tf,"Die Warnfackel am Nordbogen entz\xFCnden","Der Rauch zieht nach S\xFCden. \xDCber die D\xE4cher kannst du die Leiter ausrollen. Unten im Lastengang warten die verriegelten Werkh\xF6fe.",{choices:[ot("roofs","Auf den Dachweg steigen","Du klemmst die glimmende Lunte in eine Laterne. So hast du beim Klettern die H\xE4nde frei."),ot("passage","Den gesch\xFCtzten Lastengang nehmen","Du hebst die Laterne dicht \xFCber den Boden. Zugluft verr\xE4t die n\xE4chste T\xFCr.")]}),Ge(lu,"Die Leiter an der Speichertreppe ausrollen","Eine Schlinge tr\xE4gt die ganze Last. Sicher das obere Ende, trenne das Halteseil und lass die Sprossen bis zur Treppe fallen.",{when:gn("H13","roofs"),sequence:["Schlinge sichern","Halteseil trennen","Leiter ausrollen"]}),Ge([-3.2,0],"Die Werkh\xF6fe von innen entriegeln","Hebe den Balken aus beiden Lagern. Lege ihn quer vor die T\xFCr und sichere ihn mit dem Keil. Jetzt kann niemand mehr eingeschlossen werden.",{when:gn("H13","passage"),sequence:["Balken heben","Quer unterlegen","T\xFCr verkeilen"]}),Ge([0,13],"Das Signal am S\xFCdtor geben",n=>(n.N08?"\xDCber dem neuen Segeltuchdach ist das Feuer weithin zu sehen. ":"Das Feuer f\xE4ngt. ")+(n.N01==="porter"?"Der Tr\xE4ger mit Maras Verband schleppt die Arzneikisten nach oben.":n.N01==="driver"?"Der geheilte Treiber f\xFChrt die Maultiere von der Rampe.":"Mara schickt die Helfer zur Rampe.")+" Falk f\xFChrt die Tiere fort. Hinter der letzten Fuhre f\xE4llt der Schlagbaum.")],end:"\u201EJetzt sind alle oben. Alle au\xDFer einer.\u201C Mara reicht dir eine ru\xDFgeschw\xE4rzte Tafel mit der Handschrift des K\xFCsters. \u201EVeyr hat vor dem Versiegeln ein Modell des Wehrs in der Kapelle gelassen.\u201C",xp:75,coins:8},H14:{title:"Das gebrochene Siegel",owner:"Bram",intro:"\u201EUnter der Kapelle gibt es ein kleines Modell. Da kannst du ausprobieren, was uns der Morgen kostet. Am gro\xDFen Hebel geht das nur einmal.\u201C",steps:[Ge(Ll,"Die Schichttafel in der Kapelle pr\xFCfen","Acht L\xF6cher. Sieben sind f\xFCr die Leute im Fels. Am achten h\xE4ngt im Normalbetrieb der Schl\xFCssel der Sicherung. Bei einem Defekt tr\xE4gt die Person am Handrad die Marke. Ohne Abmeldung h\xE4lt Malrecs Eid die Schicht im Berg."),Ge($1,"Am Erzstollen die Flutlinie verfolgen","Das untere Wehr f\xFChrt direkt hierher. Enos Kreidestriche enden unter der Flutlinie. Der Hammer liefe weiter, doch das Erz und der Winterlohn der Bergleute w\xE4ren verloren."),Ge([-3.2,-2.5],"Das Lager des Hammerbaums pr\xFCfen","L\xF6st du den Balken, blockiert er die Druckklappe. Der Stollen bleibt trocken. Bis zum Fr\xFChjahr blieben Bram und seinen Lehrlingen nur die kleinen Ambosse."),Ge(Ll,"Beide Stellungen am Modell pr\xFCfen","Ein Versuch ohne Folgen. Zieh den unteren Hebel, setze das Modell zur\xFCck und l\xF6se dann den Hammerbaum. Das Wasser bleibt in beiden F\xE4llen unter den H\xE4usern.",{sequence:["Unteres Wehr \xF6ffnen","Modell zur\xFCcksetzen","Hammerbaum l\xF6sen"]}),Ge(Dl,"Ilva am Sprechrohr antworten","Drei Schl\xE4ge. Ein vierter. Dann zum ersten Mal eine Stimme. \u201EKeiner bleibt hier unten, um euch das Rechnen zu ersparen.\u201C Die letzte Entscheidung kann warten, bis Ilva drau\xDFen ist.")],end:"\u201EWenn du den Stollen flutest, verlieren sieben Leute ihre Arbeit. Wenn du den Hammer opferst, verlieren meine Lehrlinge ihre.\u201C Bram legt den Keil in deine Tasche. \u201EBring sie erst mal heim.\u201C",xp:90,coins:10},H15:{title:"Die achte Stelle",owner:"Lysa",intro:"\u201EIch habe ihren Namen an die achte Stelle geschrieben. Bevor du zu ihr hinabsteigst, lass dir den Schutz bei der Person anpassen, die dir dein erstes Werkzeug geliehen hat.\u201C",steps:[Ge("Bram","Bei Bram die Schutzlagen anpassen","Bram klopft den letzten Niet flach. \u201ESo bleibt die Schulter frei. Und jetzt zeig mir, dass du bremsen kannst.\u201C",{when:gn("H05","Bram")}),Ge("Falk","Bei Falk die Schutzlagen anpassen","Falk verk\xFCrzt den Riemen. \u201EDeine Waffe darf beim Ausweichen nicht h\xE4ngen bleiben.\u201C",{when:gn("H05","Falk")}),Ge("Mara","Bei Mara die Schutzlagen anpassen","Mara versiegelt die N\xE4hte mit Wachs. \u201EHalt den linken Saum trocken. Der Keil sitzt darin.\u201C",{when:gn("H05","Mara")}),Ge(Mf,"Am \xDCbungsplatz den Schwall abfangen","Unterbrich den Ruf der ersten Puppe. Wechsel dann zur zweiten. Wenn sich der rote Kreis ausbreitet, tritt zur\xFCck.",{sequence:["Ruf unterbrechen","Ziel wechseln","Zur\xFCcktreten"]}),Ge(uo,"Die Handwinde am Steg entriegeln","Das Gitter hebt sich. Ein alter Befehl dringt aus der Tiefe. \u201EKeine Schicht endet ohne die Acht.\u201C Aus deiner Jacke kommt ein leises Klirren.")],end:"Lysa zieht die letzten F\xE4den fest. \u201EF\xFCnf Pl\xE4tze sind am Rad. Wenn du niemanden mitbringst, schicke ich dir Hilfe.\u201C Nimm zuerst den Auftrag f\xFCr den Chor an.",xp:90,coins:0},H16:{title:"Der versunkene Chor",owner:"Lysa",intro:n=>"\u201EDie Eidwachen bewachen den Einlass. Veyr glaubt, Ilva sei ein Echo. Achte auf den zus\xE4tzlichen Schlag. Hinter den Zwillingen h\xE4lt Malrec die letzte Schicht fest.\u201C "+(n.N09?"Der Lehrling schl\xE4gt Veyrs alten Takt. Der H\xFCter z\xF6gert. ":"")+"Mit J bildest du eine Gruppe f\xFCr f\xFCnf Pl\xE4tze. Freie Pl\xE4tze k\xF6nnen Gef\xE4hrten \xFCbernehmen.",steps:[{label:"Den Chor bis zum Sieg \xFCber Malrec durchqueren \xB7 J",kill:"dungeon",count:1}],end:"Die Stimme im Zahnkranz verstummt. Ilva kann endlich die Hand vom Rad nehmen. Sieben Namen sind abgemeldet, die achte Marke sitzt im Brett. Veyr zieht Ilva \xFCber die Schwelle. Ein Riegel h\xE4lt das Wehr bis zur letzten Umleitung.",xp:100,coins:15},H17:{title:"Wer morgen Arbeit hat",owner:"Lysa",intro:"Ilva sitzt neben ihrer Schwester. Ihre Finger schlie\xDFen sich immer wieder um ein unsichtbares Rad. \u201EAlle sind drau\xDFen. Jetzt kannst du entscheiden. Ich komme mit bis zum Steg.\u201C",steps:[Ge(uo,"Ilva am Steg treffen",n=>(n.H08==="watch"?"Eine Wache rollt die Strickleiter auf.":"Der Fuhrmann leert den letzten Verbandskorb.")+" Ilva zeigt auf zwei Gest\xE4nge. \u201EDas untere f\xFChrt ins Erz. Das obere l\xF6st den Balken. Beide halten die Flut vom Tal fern.\u201C"),Ge(Dl,"Die letzte Umleitung festlegen","Deine Wahl bleibt bestehen. Beide Wege retten Ilva und das Tal. Welchen Verlust nimmst du in Kauf?",{choices:[ot("flood","Erzstollen fluten \xB7 der gro\xDFe Hammer bleibt","Du ziehst den unteren Hebel. Das Wasser verschluckt einen Kreidestrich nach dem anderen. Aus dem Tal antwortet ein einzelner tiefer Hammerschlag."),ot("beam","Hammerbaum opfern \xB7 der Stollen bleibt trocken","Du schl\xE4gst die Sicherung aus dem Lager. Der Balken rutscht vor die Klappe. Ein letztes Mal dreht das Rad leer.")]}),Ge("Falk","Mit den sieben Bergleuten sprechen","Sie sitzen auf ihren Werkzeugkisten. Falk breitet eine Karte der alten K\xF6hlerei aus. \u201EWei\xDFt du, ob sie noch Leute brauchen?\u201C Du tr\xE4gst die Frage als erstes Vorhaben f\xFCr den Winter ein.",{when:gn("H17","flood")}),Ge("Bram","Die Lehrlinge am Handamboss besuchen","Die kleinen H\xE4mmer klingen heller. Bram teilt die Arbeit in kurze Schichten. Am S\xFCdtor knarrt der erste Wagen unter der Last der Erzs\xE4cke.",{when:gn("H17","beam")}),Vt([1,4],"Das Schichtbuch am Markt schlie\xDFen",n=>(n.H12==="public"?"Die Stellvertreterin nimmt das Protokoll an.":"Elric legt vor Lysa sein Abzeichen ab. Der Umschlag wird vor den sieben ge\xF6ffnet.")+" "+{Bram:"Bram dr\xFCckt die Kerbe in der Acht flach.",Falk:"Falk zieht den Riemen der Spange nach.",Mara:"Mara reibt das Messing blank."}[n.H05]+(n.N10?" Am Ofen wartet ein achter Hocker.":""))],end:n=>(n.H17==="flood"?"Morgen wird Bram sein Erz von jenseits des Passes holen.":"\xDCber der stillen Halle spannt Lysa eine Plane auf. Du erkennst den Stoff deines ersten Dachs.")+" Ilva steckt dir die gekerbte Acht an die Naht. \u201EWer hat dir das denn so schief gen\xE4ht?\u201C \u2013 \u201EDeine Schwester.\u201C \u2013 \u201EDann h\xE4lt\u2019s.\u201C",xp:0,coins:0},N01:{title:"Bittere Medizin",owner:"Mara",after:"H03",intro:"\u201EZwei M\xE4nner liegen im Fieber. F\xFCr eine volle Dosis reicht es noch. Nimm das Kraut mit den glatten R\xE4ndern. Wenn es nach Harz riecht, wasch dir sofort die H\xE4nde.\u201C",steps:[wf([3,15],"Am S\xFCdtor Mondkraut von Pechblatt trennen","Beide Pflanzen sind silbern. Pr\xFCfe erst den Blattrand, reib das glatte Blatt zwischen den Fingern und pfl\xFCcke das mit dem bitteren Duft.",{sequence:["Blattrand pr\xFCfen","Glattes Blatt reiben","Bitteres Kraut pfl\xFCcken"]}),Vt([3,9],"Den Trunk am Krankenlager verteilen","Der Tr\xE4ger kennt den Weg zu den trockenen Speichern. Der Maultiertreiber wei\xDF, wie er die scheuen Tiere an den Wagen vorbeibringt. F\xFCr den anderen bleiben kalte Umschl\xE4ge.",{choices:[ot("porter","Dem Tr\xE4ger die Schale reichen","Seine Hand zittert, aber er leert die Schale. \u201EDie Verb\xE4nde geh\xF6ren nach oben. Ich zeige ihnen den Weg.\u201C"),ot("driver","Dem Maultiertreiber helfen","\u201EDie Graue zuerst\u201C, fl\xFCstert er. \u201EDann folgen alle anderen von selbst.\u201C")]})],end:n=>(n.N01==="porter"?"Der Tr\xE4ger probiert die Schulterriemen.":"Der Treiber legt die Hand auf die Stirn der Grauen.")+" Mara wechselt dem anderen den Umschlag. \u201EDie n\xE4chste Portion koche ich selbst. Hier hast du etwas f\xFCr unterwegs.\u201C",xp:30,coins:3},N02:{title:"Kein Ma\xDF f\xFCr Kinder",owner:"Lysa",after:"H03",intro:"\u201ESchon wieder hei\xDFt es, ich soll den Mantel wegwerfen, weil er keinem Erwachsenen passt. Halt mal die \xC4rmel nebeneinander. Was, wenn jemand den Stoff selbst k\xFCrzer gemacht hat?\u201C",steps:[Vt([6.2,6.8],"Am Speicher die alten N\xE4hte \xF6ffnen","Unter der Naht steckt eine Handbreit Stoff. Der R\xFCcken ist genau dort blank gerieben, wo sich ein breiter Tragriemen kreuzt. Das Futter darf in keine Winde geraten."),Ge([1,4],"Im Hof die Trageweisen vergleichen","Am Schichttisch h\xE4ngt eine Kraxe. Daneben steht ein schmaler Junge mit einem viel zu langen Schurz. Wem zeigst du den Mantel zuerst?",{choices:[ot("worker","Eno die blanken Stellen zeigen","\u201EMeine Kraxe!\u201C Eno legt die Gurte \xFCber den R\xFCcken. Sie decken die hellen Stellen genau ab."),ot("helper","Jost die \xC4rmel anhalten","\u201EIch binde die hinten zu. Eno dagegen h\xE4ngt st\xE4ndig \xFCber dem Seilzug.\u201C Jost sucht dir Enos Kraxe heraus.")]}),Vt([3,6.5],"Den Mantel f\xFCr Eno abstecken","Erst die Falte im R\xFCcken \xF6ffnen, dann die Kraxe auflegen. Zuletzt die \xC4rmel oberhalb der H\xE4nde s\xE4umen, damit sie am Seilzug frei bleiben.",{sequence:["R\xFCckenfalte \xF6ffnen","Kraxe auflegen","\xC4rmel s\xE4umen"]})],end:"Auf dem R\xFCcken von Enos Mantel sitzt jetzt ein blauer Flicken. Lysa n\xE4ht ein kleines St\xFCck vom alten Saum hinein. \u201EWenn er sich b\xFCckt, hat er endlich wieder Luft.\u201C",xp:30,coins:4},N03:{title:"Ein leerer K\xE4fig",owner:"Falk",after:"H03",intro:"\u201EAn der Falle sitzt ein Wolf, sagt der Wilderer. Ich geh mit dir jede Wette ein, dass dieser Wolf Stiefel tr\xE4gt.\u201C",steps:[Vt([-7,-16],"Den K\xE4fig am Seeweg untersuchen","Die Gitterst\xE4be sind nach au\xDFen gebogen. In der Schlinge h\xE4ngt grauer Faden. Die vier Pfotenabdr\xFCcke vor dem K\xE4fig sind genau gleich tief."),Ge([-9,-20],"Die r\xFCckw\xE4rts gesetzten Spuren verfolgen","Die Abdr\xFCcke enden an einem St\xFCck geschnitztem Holz. Dahinter f\xFChren schmale Stiefelspuren weg. Ein Kind hat sich befreit. Der Wilderer sieht die F\xE4den in deiner Hand und schluckt.",{choices:[ot("sign","Die Schlinge ausl\xF6sen und den Pfad markieren","Ein langer Ast f\xE4ngt den Schlag. Du bindest das verbogene Eisen an den Pfosten, gut sichtbar f\xFCr die Kinder."),ot("feed","Den Wilderer die Falle abbauen lassen","Er \xF6ffnet die Schlinge mit beiden H\xE4nden. \u201EIch stell ihnen am Grat eine Raufe hin. Dann bleiben sie vom Ufer weg.\u201C")]})],end:n=>n.N03==="sign"?"Falk schneidet ein Warnzeichen ins Holz. \u201EEin Wolf h\xE4tte sich wenigstens gesch\xE4mt.\u201C":"Falk schultert einen Sack Heu f\xFCr den Futterplatz. Den falschen Pfotenstempel wirft er ins Feuer.",xp:30,coins:4},N04:{title:"Auf den Spuren der Schmuggler",owner:"Nero",after:"H06",intro:"\u201EBeim Zoll fehlen sechs Lampen. Der Keller hat kein Fenster. Nimm diesen Spiegel. F\xFCr das, was du darin siehst, brauch ich deine Unterschrift.\u201C",steps:[Vt([5,-5],"Am Kellerfenster einen Spiegel ausrichten","Der Hof wirft Licht auf den T\xFCrsturz. Fange es dort ein, kippe das Glas zum Boden und richte den Lichtfleck auf das Siegel.",{sequence:["Licht einfangen","Glas abw\xE4rts neigen","Siegel beleuchten"]}),Vt([-8,-17],"Den Lieferschein am zweiten Ausgang pr\xFCfen","Sechs Lampen aus dem Zollbestand. Jede tr\xE4gt den Namen eines Bergmanns. Ein Lieferschein erkl\xE4rt sie zur Nothilfe, doch die Unterschrift fehlt.",{choices:[ot("customs","Den Fehlbestand beim Zoll melden","Der Z\xF6llner stellt am Durchgang eine Bank auf. Bis er alle Namen gepr\xFCft hat, soll jede Lampe dort abgezeichnet werden."),ot("hatch","F\xFCr die Hilfslieferung b\xFCrgen","Du unterschreibst. Ein Tr\xE4ger zeigt dir den Riegel unter der letzten Diele am Steg.")]})],end:n=>n.N04==="customs"?"Nero setzt eine kleine Zollbank auf seinen Plan. \u201EJetzt haben sie endlich ein Buch f\xFCr die Lampen.\u201C":"Nero markiert die geheime Klappe mit einem winzigen Punkt. Die sechs Lampen gehen in die Nachtschicht.",xp:35,coins:5},N05:{title:"Ein Trunk f\xFCr den Winter",owner:"Mara",after:"H06",intro:"\u201EEine Nacht lang h\xE4lt mein Sud. F\xFCr den Winter muss er den Wechsel von Frost und Feuer aushalten. Und wenn es klappt, braucht er einen Namen.\u201C",steps:[wf([-3.5,-4.7],"Am Zulauf den Wurzelsaft gewinnen","Kalte Wurzeln geben einen klaren Saft. Beim ersten Tropfen auf dem warmen Eisen bildet sich ein feiner roter Rand."),Ge([-4,1.5],"Die Mischung an der Esse pr\xFCfen","Zwei Gl\xE4ser stehen bereit. Im ersten bleibt der Bodensatz nach raschem Abk\xFChlen zur\xFCck. Im zweiten l\xF6st er sich beim langsamen Erw\xE4rmen.",{choices:[ot("winter","Hei\xDF ansetzen, kalt abschlie\xDFen \xB7 Winterklar","Durch die Abk\xFChlung bleibt der Sud hell. \u201EWinterklar\u201C ritzt du in den Stopfen."),ot("ember","Kalt ansetzen, langsam w\xE4rmen \xB7 Herdglut","Der Saft bekommt die Farbe von Bernstein. \u201EHerdglut\u201C ritzt du in den Stopfen.")]}),Vt([4,8],"Das Glas im Lazarett einlagern",n=>"Du stellst \u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+"\u201C auf das obere Brett. Die Flasche bleibt selbst beim Umdrehen dicht.")],end:n=>"\u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+" also. In drei Monaten sag ich dir, ob der Name h\xE4lt.\u201C Mara f\xFCllt dir eine Probe ab.",xp:35,coins:4},N06:{title:"Die leere Esse",owner:"Bram",after:"H06",intro:"\u201EJost hat ein Scharnier aus drei N\xE4geln gebaut. Einer klingt falsch. Wie soll der Junge mit dem L\xE4rm der Esse im Ohr jemals h\xF6ren, welcher?\u201C",steps:[Ge([-3,2],"Mit Jost die N\xE4gel nach Tonh\xF6he ordnen","Der l\xE4ngste Nagel brummt tief. Der k\xFCrzeste klingt hell. Beim mittleren zittert ein Riss im Eisen. Klopfe vom tiefsten zum h\xF6chsten Ton.",{sequence:["Langer Nagel","Mittlerer Nagel","Kurzer Nagel"]}),Vt([-4,6],"Die Seitent\xFCr an der Rinne richten","Der mittlere Nagel hat einen Haarriss. Entlaste zuerst den T\xFCrfl\xFCgel, dann tausche den Stift. Wenn du das Holz losl\xE4sst, sollte es frei schwingen.",{sequence:["T\xFCr anheben","Stift ersetzen","Fl\xFCgel freigeben"]})],end:"Jost st\xF6\xDFt die T\xFCr mit einem Finger auf. Vom Hof aus ist die Rinne jetzt zum Greifen nah. Bram hebt den gerissenen Nagel f\xFCr den n\xE4chsten Lehrling auf.",xp:35,coins:6},N07:{title:"Kopfgeld der Wache",owner:"Elric",after:"H09",intro:"\u201EEin Fuhrmann fordert Ersatz f\xFCr einen Wolfsriss. Der Wagen ist noch da. Schau unter die Achse, bevor die Wache wieder f\xFCrs falsche Tier bezahlt.\u201C",steps:[Vt([2,14],"Unter dem Wagen die Achse abtasten","Drei parallele Schnitte, alle gleich tief. In einer Rille klemmt ein Span mit einem kleinen Grat. Ein Zahn h\xE4tte ihn herausgerissen."),Ge([-6,-12],"Die Schnitte mit einer Wolfsspur vergleichen","Ein Kratzer am Zaun wird zum Ende hin immer flacher. Der Fuhrmann sieht den Span. \u201EIch habe ges\xE4gt. Der Zeuge unter dem Wagen hat nichts davon gewusst.\u201C",{choices:[ot("pay","Die Kaution an den Verletzten auszahlen lassen","Die Kaution reicht f\xFCr Verb\xE4nde und die ausgefallene Woche."),ot("work","Den Schaden im Hof abarbeiten lassen","Der Fuhrmann legt seine S\xE4ge ab. Morgen wird er die Arbeit des Verletzten \xFCbernehmen.")]})],end:n=>(n.H12==="public"?"Elric reicht den Fall an seine Stellvertreterin weiter. ":"Elric streicht das Kopfgeld aus dem Buch. ")+(n.N07==="pay"?"Der Zeuge bekommt seine Entsch\xE4digung.":"Der Fuhrmann bekommt die Fr\xFChschicht, bis das Bein des Zeugen geheilt ist."),xp:40,coins:7},N08:{title:"Aus dem Rahmen",owner:"Lysa",after:"H09",intro:"\u201EOben klemmt der Webrahmen zwischen den Balken. Ich will das gute Tuch \xFCber den Hof spannen, bevor noch ein Regen kommt.\u201C",steps:[Ge(lu,"Den Lastenkran am oberen Lager sichern","Der Rahmen h\xE4ngt an einer m\xFCrben Schlaufe. Unten steht Jost. Am Mast liegt die Sperrklinke in Reichweite.",{choices:[ot("rope","Jost das F\xFChrungsseil halten lassen","Jost legt das Seil mit zwei Schl\xE4gen um den Pfosten. \u201EIch hab ihn!\u201C"),ot("catch","Die Sperrklinke selbst einlegen","Mit einem trockenen Klicken rastet die Klinke ein. Die Winde h\xE4lt auch allein.")]}),Vt([5.8,8],"Den Webrahmen durch die Luke holen","L\xF6se die alte Schlaufe. Dreh den Rahmen hochkant, ehe du die Winde nachl\xE4sst. Die beiden l\xE4ngsten Balken passen so durch die \xD6ffnung.",{sequence:["Schlaufe l\xF6sen","Rahmen kippen","Winde nachlassen"]}),Ge([1,3],"Das Segeltuch am Markttisch festbinden",n=>(n.N08==="rope"?"Jost wickelt das Seil vom Pfosten. ":"Die Klinke f\xE4llt mit einem Knacken zur\xFCck. ")+"Die erste Ecke sitzt. Lysa wirft die Leine \xFCber den Hof. Ein Rest vom Muster bleibt f\xFCr die n\xE4chste ausgebesserte Jacke.")],end:"Die H\xE4ndler r\xFCcken ihre Tische unters Tuch. Lysa h\xE4lt den Stoffrest hoch. \u201EDieses Muster findet man auch im dichtesten Gedr\xE4nge.\u201C",xp:40,coins:6},N09:{title:"Der stumme K\xFCster",owner:"Lysa",after:"H12",intro:"\u201EVeyr schickte den Lehrlingen fr\xFCher kleine Tafeln mit dem Schichttakt. An meiner fehlen die letzten Kerben. Vielleicht tragen die Glocken noch die richtigen Zeichen.\u201C",steps:[Ge(Ll,"Veyrs stumme Glocken pr\xFCfen","Die Kl\xF6ppel fehlen. Ein Zeiger am Rand hebt sich zuerst am kurzen Seil, dann am langen. Der R\xFCcklauf bewegt den kleinen Ring in der Mitte.",{sequence:["Kurzes Seil","Langes Seil","Mittlerer Ring"]}),Ge(Mf,"Jost den Antwortschlag zeigen","Die Glocken schweigen. Jost versteht den Ausschlag trotzdem. Womit soll er dem H\xFCter ein Zeichen geben?",{choices:[ot("ring","Den Messingring an die Leitung halten","Jost schl\xE4gt den Ring gegen das Rohr. Einen Schlag mehr, als das Echo kennt."),ot("knock","Mit dem Griff des Hammers klopfen","Jost wartet auf den R\xFCcklauf. Erst dann klopft er mit dem Holzgriff eine zus\xE4tzliche Kerbe.")]})],end:"Durch das Rohr spricht eine heisere M\xE4nnerstimme. \u201EDen Takt hab ich einem Kind beigebracht.\u201C Lysa presst die Hand gegen die Leitung. Veyr h\xF6rt noch zu.",xp:40,coins:5},N10:{title:"Ein Platz am Feuer",owner:"Bram",after:"H12",intro:"\u201EJost will am Ofen sieben Schlafstellen herrichten. Als ich ihn gefragt habe, wie viele Menschen in einer Schicht sind, ist er kreidebleich geworden. Schau mal nach ihm.\u201C",steps:[Vt([-4,6],"Jost eine trockene Stelle zeigen","Am Boden steht das Wasser noch. Oberhalb der Backsteinkante ist das Holz trocken. Jost z\xE4hlt sieben Decken und einen leeren Sack.",{choices:[ot("stool","Aus der leeren Kiste einen Hocker bauen","Du l\xF6st die Seitenbretter und nagelst zwei Querstreben unter den Deckel. Jost schreibt eine Acht an das k\xFCrzere Bein."),ot("table","Den Tisch verk\xFCrzen und einen Sitz freimachen","Das Brett reicht f\xFCr eine Sitzfl\xE4che. Jost findet vier Beine unter der Werkbank und setzt sie darunter.")]}),Ge([1,4],"Die sieben R\xFCckkehrer nach ihren Pl\xE4tzen ordnen","Vorne sa\xDFen die beiden am Bohrer. Dahinter standen drei mit Schaufeln. Ganz hinten warteten zwei am Wagen. H\xE4ng ihre Arbeitszeichen in dieser Reihenfolge auf.",{sequence:["Zwei Bohrer","Drei Schaufeln","Zwei Wagenf\xFChrer"]}),Ge([-3,2],"Den achten Hocker an den Ofen stellen",n=>(n.N02?"Eno h\xE4ngt den Mantel mit dem blauen Flicken \xFCber die Lehne seiner Bank. ":"Eno r\xFCckt seine Bank zur Seite. ")+"Jost dreht den freien Hocker so, dass man von dort die T\xFCr im Blick hat.")],end:"\u201EJetzt stimmt die Zahl.\u201C Bram legt das letzte Scheit nach. F\xFCr Ilva bleibt ein Platz am Feuer frei.",xp:40,coins:5}},Tv=[["N11","Nero","H02","Ein Wagen ohne Rad","Das linke Rad steckt noch an der Treppe. Der Bolzen ist fort.",[5.8,7.8],"Die Achse untersuchen","Eine Schnur h\xE4ngt am Splint. Jemand hat damit einen Fischhaken befestigt.","Bram","Den Bolzen ersetzen","Einen Nagel opfern","Einen Holzstift schnitzen","Das Eisen h\xE4lt bis zum Pass.","Holz quillt im Regen auf. Du musst es vor der Abfahrt \xF6len."],["N12","Bram","N11","Das Gewicht der Stra\xDFe","Neros Fracht kippt zur Seite. Finde heraus, warum.",lu,"Die Ladeleine l\xF6sen","Unter den Decken liegt ein Sack voller Flusskiesel.","Nero","\xDCber das Zusatzgewicht entscheiden","Kiesel am Tor abladen","Kiesel als Gegengewicht versetzen","Am Tor pflastert Jost die erste Pf\xFCtze zu.","Der Wagen steht gerade. Nero zieht die Bremse nach."],["N13","Lysa","H03","Der blaue Saum","In den W\xE4schek\xF6rben liegt ein Kinderhemd. Am Steg fehlt seit gestern eine Fahne.",uo,"Den Stoff vom Pfahl l\xF6sen","Die Fahne ist ein \xC4rmel. Der Saum tr\xE4gt das Zeichen der F\xE4hrleute.","Falk","Eine Botschaft hinterlassen","Den \xC4rmel hissen","Das Zeichen in den Pfahl ritzen","Vom anderen Ufer hebt sich eine Laterne.","Eine frische Kerbe leuchtet im dunklen Holz."],["N14","Falk","N13","Licht im Schilf","Eine F\xE4hre sucht nachts die alte Anlegestelle. Zeig ihr die Untiefe.",Dl,"Den alten Pegel lesen","Die gef\xE4hrlichen Steine liegen jetzt dicht unter der Oberfl\xE4che.",uo,"Die Fahrrinne markieren","Schilfb\xFCndel auslegen","Eine Leine spannen","Der F\xE4hrmann winkt zwischen den Halmen.","Zwei H\xE4nde greifen nach dem Seil. Die F\xE4hre l\xE4uft sicher ein."],["N15","Mara","H04","Salz auf der Zunge","Die Brunnen schmecken bitter. Bring eine Probe vom oberen Becken.",J1,"Die Flasche f\xFCllen","Auf dem Grund gl\xE4nzt ein Streifen wei\xDFes Salz.","Bram","Den R\xFCckstand pr\xFCfen","\xDCber der Esse trocknen","Mit Kohle verreiben","Die Kruste knistert. Hier wurde Leder gegerbt.","Die Kohle f\xE4rbt sich gr\xFCn. Kupfer im Wasser."],["N16","Elric","N15","Der gesperrte Brunnen","Die Leute trinken weiter aus dem Becken. Am Markt fehlt ein Hinweis.",[1,4],"Die Tafel ausbessern","Der Regen hat die Schrift fortgewaschen. Nicht jeder kann lesen.","Lysa","Ein Warnzeichen w\xE4hlen","Einen schwarzen Krug n\xE4hen","Ein rotes Kreuz sticken","Ein Kind erkennt den Krug noch vom Tor aus.","Die Wassertr\xE4ger nehmen den Umweg."],["N17","Falk","H07","Der leere K\xF6cher","Am Bogen steckt ein Pfeil im T\xFCrholz. Meine Leute haben dort nie geschossen.",Tf,"Die Befiederung l\xF6sen","Zwischen den Federn steckt ein zusammengerollter Schuldschein.","Nero","Den Schuldschein pr\xFCfen","Nero das Original geben","Eine Abschrift anfertigen","Nero faltet das Papier in vier Teile und steckt es ein.","Eine zweite Handschrift kommt zum Vorschein."],["N18","Nero","N17","Zins und Zunder","Die Quittung liegt zwischen alten Wachb\xFCchern. Finde das Siegel.",Y1,"Im Wachbuch nachsehen","Auf dem Wachs prangt ein zerbrochener Kreis.","Elric","Die Schuld begleichen","Den B\xFCrgen aufrufen","Die doppelte Buchung streichen","Ein alter Fuhrmann steht f\xFCr seinen Sohn ein.","Elric streicht beide Eintr\xE4ge. Die Feder bricht."],["N19","Bram","H10","Die namenlose Glocke","Seit der Sturm das Dach hob, fehlt der Kapelle die Stimme.",Ll,"Das Seil pr\xFCfen","Das Seil ist heil. Der Kl\xF6ppel liegt zerbrochen auf der Schwelle.",$1,"Ersatz f\xFCr den Kl\xF6ppel suchen","Einen Bohrkopf nehmen","Einen Eisenring bergen","Der Bohrkopf hat eine helle Schneide.","Der Ring klingt tief wie ein ferner Donner."],["N20","Lysa","N19","Die Stunde der Heimkehr","Die Glocke h\xE4ngt wieder. Wer soll sie zuerst h\xF6ren?",Ll,"Das Seil einh\xE4ngen","Ein leichter Zug gen\xFCgt. Staub f\xE4llt aus den Fugen.",[1,4],"Den ersten Ruf festlegen","Zum Schichtwechsel l\xE4uten","Zum Abendessen l\xE4uten","Die Arbeiter legen gemeinsam die Werkzeuge ab.","T\xFCren \xF6ffnen sich. Brot und Sch\xFCsseln wandern \xFCber die Stra\xDFe."]];for(let[n,e,t,i,r,s,a,o,l,c,h,f,u,d]of Tv){let m=cu[t];cu[n]={owner:e,after:t,title:i,xp:35,coins:7,intro:w=>t.startsWith("N")?m.end(w)+" "+r:r,steps:[Ge(s,a,o),Ge(l,c,"Wie gehst du vor?",{choices:[ot("a",h,u),ot("b",f,d)]})],end:w=>w[n]==="a"?u:d}}});function tm(){return{version:1,open:{},done:{},choices:{},tracked:"H01",cover:!1,carry:!1,coat:"leinen",pin:!1}}function fo(n){return em.find(e=>!n.done[e])}function Js(n){return Math.min(5,Math.floor(em.indexOf(fo(n)??"H17")/3))}function $s(n,e){let t=n.open[e];if(t)return Ys[e].steps.filter(i=>!i.when||i.when(n.choices))[t.step]}function Af(n,e){let t=Ys[e];return!t||!n?"locked":n.done[e]?"done":n.open[e]?$s(n,e)?"active":"ready":e===fo(n)||e.startsWith("N")&&n.done[t.after]?"available":"locked"}function Rv(n,e){let t=Af(n,e);if(t==="locked"||t==="done")return;let i=Ys[e],r=$s(n,e),s=r?.kill?{wolf:[0,-15],boss:[0,-39],dungeon:null}[r.kill]:r?.at??i.owner,a=Ev(s),o=r?hu(r.label,n.choices)+(r.kill?" \xB7 "+n.open[e].count+"/"+r.count:""):(t==="ready"?"Zur\xFCck zu ":"Sprich mit ")+i.owner;return{id:e,q:i,state:t,step:r,at:s,pos:a,label:o}}function nm(n){return n?[...new Set([n.tracked,fo(n),...Q1])].map(e=>Rv(n,e)).filter(Boolean):[]}function im(n,e){return Af(n,e)!=="available"?!1:(n.open[e]={step:0,count:0},n.tracked=e,!0)}function Ef(n,e,t,i){if(!t||t!==$s(n,e))return!1;if(t.choices){if(!t.choices.some(s=>s.value===i))return!1;n.choices[e]=i}let r=n.open[e];return t.kill&&++r.count<t.count||(r.count=0,r.step++,e==="H02"&&(n.carry=r.step<3)),!0}function Rf(n,e){if(!n)return!1;let t=!1;for(let i of Object.keys(n.open)){let r=$s(n,i);r?.kill===e&&(t=Ef(n,i,r)||t)}return t}function rm(n,e){return Af(n,e)!=="ready"?!1:(e==="H17"&&(n.seatAtDawn=!!n.done.N10),n.done[e]=!0,delete n.open[e],n.tracked=fo(n)||Object.keys(n.open)[0]||"",!0)}function sm(n){return!n.carry||!n.open.H02?!1:(n.carry=!1,n.open.H02.step=0,delete n.choices.H02,n.tracked="H02",!0)}function om(n){return{coverOpen:n.cover,drained:!!(n.open.H01?.step||n.done.H01),carried:n.carry,delivered:n.done.H02||n.open.H02?.step===3,doorOpen:n.choices.H02==="door"&&(n.done.H02||n.open.H02?.step>=2),wheel:n.open.H03?.step===3,lowWater:!!(n.done.H09||n.open.H09?.step>=2),permanent:n.done.H17&&n.choices.H17==="flood"}}function If(n){let e=n.choices,t=e.H17==="flood"?"Beim ersten Schnee kommt ein Wagen mit Holzkohle durch das S\xFCdtor. Auf dem Bock sitzt einer der sieben. Er hat Falks Karte noch. Wo die K\xF6hlerei lag, sind jetzt sieben Namen eingetragen.":"Beim ersten Schnee liegt ein Paket vor Lysas T\xFCr. Acht kleine H\xE4mmer, geschmiedet aus dem Eisenring des alten Hammerbaums. Auf jedem Stiel steht der Name eines Lehrlings.",i=e.H12==="public"?"Am Tor h\xE4ngt die erste Lohnliste, die jeder lesen darf. Ilva hat den Nagel so tief gesetzt, dass auch Jost die Zahlen pr\xFCfen kann.":"Elric kommt ohne Abzeichen zum Zahltag. Er wartet, bis der Letzte sein Geld gez\xE4hlt hat. Dann tr\xE4gt er selbst die leere Truhe zur\xFCck.";return[hu(Ys.H17.end,e),n.seatAtDawn?"Am Ofen dreht Ilva ihren Hocker um. Sie will endlich einmal mit dem R\xFCcken zur T\xFCr sitzen.":"Jost r\xFCckt auf der Bank zur Seite. Ilva stellt ihre nassen Stiefel neben seine.",t,i]}var Ys,Q1,em,Nl,Av,Ev,hu,Cv,am,Cf,Pf=Zn(()=>{j1();Ys={H01:{title:"Etwas im Gitter",owner:"Lysa",xp:20,coins:0,intro:"Sieh dich an. Dein Hemd tropft noch. Hilfst du mir, den Ablauf am S\xFCdtor freizubekommen? Sonst geht mir der ganze Stoff drauf.",steps:[{at:[-1,13.8],label:"Den Ablauf am S\xFCdtor \xF6ffnen",text:"Das Gitter klappert. Ein abgerissener Deckel steckt zwischen Kiste und Pfosten. Wie l\xF6st du ihn?",choices:[{value:"crate",label:"Kiste zur Seite stemmen",text:"Das Wasser rei\xDFt den Deckel los. Etwas klopft von innen."},{value:"rope",label:"Zugseil \xFCber den Pfosten legen",text:"Das Seil strafft sich. Ein St\xFCck Holz schl\xE4gt gegen das Gitter."}]},{at:[-2,13.8],label:"Holz aus dem Gitter ziehen",text:"Aus dem Rohr kommen zwei Schl\xE4ge. An einem St\xFCck Holz h\xE4ngt eine Messingmarke mit einer Acht. Blauer Faden h\xE4lt sie fest."}],end:"Lass den Faden dran. Meine Schwester Ilva bindet so, wenn sie den Knoten im Dunkeln wiederfinden muss. Nimm die Decke, bis du etwas Trockenes hast."},H02:{title:"Ein trockener Platz",owner:"Lysa",xp:35,coins:0,intro:"Bring mir den letzten Ballen vom Wagen durch den Speicher. Nimm die Lastentreppe oder versuch es mit der Seitent\xFCr. Das gute Ende vom Stoff reicht noch f\xFCr eine Jacke.",steps:[{at:[3,13.4],label:"Stoffballen beim Wagen aufnehmen",text:"Der Ballen ist schwer. W\xE4hle einen Weg. Mit X kannst du die Last absetzen und sp\xE4ter wieder aufnehmen.",choices:[{label:"\xDCber die Lastentreppe",value:"stairs",text:"Halte dich rechts und folge den Stufen nach oben."},{label:"Mit dem Hebel durch die Seitent\xFCr",value:"door",text:"Das flache Ende passt unter die Klinke."}]},{when:n=>n.H02==="stairs",at:[5.8,7.8],label:"Den Ballen \xFCber die Treppe tragen",text:"\xDCber dir quietscht die Winde. Vom Absatz aus siehst du die D\xE4cher bis zum Turm."},{when:n=>n.H02==="door",at:[4.8,4],label:"Seitent\xFCr aufhebeln",text:"Der Splint im Holz ist gebrochen. Im Spalt stecken blasse Fasern."},{at:[6.5,2],label:"Ballen am Hakenbrett ablegen",text:"Sieben feuchte Hemden, acht Haken. Der freie Haken hat die gleiche Kerbe wie deine Marke."}],end:"Der achte Haken geh\xF6rt Ilva. Sie ist nicht zur\xFCckgekommen. Hier, gib mir die Decke. Den Riss am R\xFCcken habe ich dir mit ihrem Garn gestopft."},H03:{title:"Ein Schlag zu viel",owner:"Bram",xp:45,coins:6,intro:"Einen Probehub. Mehr h\xE4lt die Welle nicht aus. Erst den Riemen pr\xFCfen, dann die Bremse l\xF6sen. Ganz zuletzt lassen wir einen Schwall Wasser ein. Hast du das?",steps:[{at:[-3.2,-2.5],label:"Riemen am Rad pr\xFCfen",text:"Das Leder liegt an. Der Sperrkeil ist frisch gesplittert."},{at:[-3.2,0],label:"Sperre am Bremshebel pr\xFCfen",text:"Drei Handgriffe, genau in Brams Reihenfolge.",sequence:["Riemen spannen","Bremse l\xF6sen","Einlass \xF6ffnen"]},{at:[-3.5,-4.7],label:"Wasser zum Probehub einlassen",text:"Das Rad setzt sich in Bewegung. Der Hammer f\xE4llt einmal. Aus dem Berg kommt ein zweiter Schlag. Im Ablauf schwimmt blaues Garn."}],end:"Den zweiten Schlag hast du auch geh\xF6rt? Hier sind sechs Silber und der Schl\xFCssel zum Werkhof. Such das Lohnbuch. Ich will wissen, wer gestern am Rad war."},...cu},Q1=Object.keys(Ys).sort(),em=Q1.filter(n=>n.startsWith("H")),Nl=["Nach dem Sturm","Sieben L\xF6hne","Der trockene Fall","Der Preis der Wache","Vor der Flut","Die letzte Schicht"],Av={Bram:[-4.85,3.8],Lysa:[4.85,3.8],Elric:[-2.8,-1],Falk:[-6,-15],Mara:[5,11],Nero:[-5.1,13.8]},Ev=n=>typeof n=="string"?Av[n]:n,hu=(n,e)=>typeof n=="function"?n(e):n;Cv=["H03","H05","H06","H08","H09","H11","H12","H15","H16"],am=n=>1+Cv.filter(e=>n.done[e]).length,Cf=n=>n?n.done.H16?10:[2,4,6,8,9,9][Js(n)]:1/0});function lm(n,e){let t=n.story;if(!t)return null;let i=[],r,s,a,o=v=>e.distance(v),l=v=>v?.pos&&!e.away()&&o(v.pos)<(typeof v.at=="string"?3.25:2.05),c=(v,p)=>hu(v,Object.fromEntries(Object.entries(t.choices).filter(([b])=>b===p||b[0]!=="N"||t.done[b])));function h(){i=nm(t),r=i[0],e.setWorkshop(om(t)),t.cover||(r={id:"start",pos:[0,15],q:{title:"Nach dem Sturm"},label:"Die Plane anheben"}),t.carry&&(r=i.find(v=>v.id==="H02")),a=r?.pos,e.hud(r,Nl[Js(t)])}let f=()=>{if(!e.away())return l(r)&&!r.step?.kill?r:i.find(v=>v.step&&!v.step.kill&&l(v))||i.find(v=>v.state==="ready"&&l(v))},u=(v,p,b)=>v(p,()=>{e.away()||b()}),d=v=>'<div class="chapterId">'+(v.id[0]==="H"?"Hauptgeschichte":"Nebengeschichte")+"  \xB7  "+v.id+"</div>";function m(v,p){if(!l(v)||!Ef(t,v.id,v.step,p))return;t.tracked=v.id,v.id==="H06"&&p&&(n.spec=n.chosen??{club:0,bow:2,staff:4}[p],e.message("Deine Waffe ist bereit. Mit Tab ein Ziel w\xE4hlen, mit 1 angreifen.")),v.id==="H01"&&t.open.H01.step===2&&mn(n,"marke"),v.id==="H02"&&e.act(t.carry?p?"lift":"carry":"drop"),v.id==="H03"&&t.open.H03.step===3&&e.act("work"),v.step.kind==="herb"&&mn(n,"kraut"),e.complete(0,0);let b=v.step.choices?.find(I=>I.value===p)?.text;b?e.report(v.q.title,c(b,v.id)):e.message(v.label+" \u2713")}function w(v){if(!l(v)||!rm(t,v.id))return;let p=t.choices,b=v.id,I={H01:"decke",H02:"jacke",H03:"schlussel",H05:"riemen",H09:"wams",H15:"panzer",H17:"spange",N05:"potion"}[b];if(I&&mn(n,I),b==="H02"&&mn(n,"decke",-1),b==="H05"){let A=["Bram","Falk","Mara"].indexOf(p.H05);A>=0&&(n.journal[14+A]="closed")}b==="H08"&&!n.route&&(n.route=p.H08,n.route==="guild"&&(n.coins+=35)),b==="H17"&&(mn(n,"marke",-1),t.pin=!0),b==="N01"&&mn(n,"potion"),b==="H06"&&(n.potions+=2),b==="H12"&&e.message("Deine Spezialisierung ist frei \xB7 H"),e.complete(v.q.xp||0,v.q.coins||0,am(t)),e.report(b==="H17"?"Der Morgen danach":v.q.title,b==="H17"?If(t).join(`
`):c(v.q.end,b),I&&At[I].look!=null?I:null,[I&&At[I].name,(v.q.xp||0)+" EP",(v.q.coins||0)+" Silber",b==="H12"&&"Spezialisierungen \xB7 H",b==="H06"&&"2 Heiltr\xE4nke"].filter(Boolean).join("  \xB7  "))}function x(v,p,b){let I=v.step;if(p(d(v)+"<h3>"+v.label+"</h3><p>"+c(I.text,v.id)+"</p>"),I.choices)for(let A of I.choices.filter(D=>v.id!=="H06"||n.chosen==null||D.value===["club","bow","staff"][Math.floor(n.chosen/2)]))u(b,A.label,()=>m(v,A.value));else if(I.sequence){let A=document.createElement("p");A.className="storyHint",A.textContent="Finde die richtige Reihenfolge.";let D=document.getElementById("panel");D.append(A);let R=[...I.sequence];for(let O=R.length-1;O>0;O--){let H=Math.floor(Math.random()*(O+1));[R[O],R[H]]=[R[H],R[O]]}R[0]===I.sequence[0]&&R.reverse();let P=[],F=[];for(let O of R)u(b,O,()=>{if(!(!l(v)||$s(t,v.id)!==I)){if(O!==I.sequence[F.length]){A.textContent=v.id==="H03"?"Wasser zischt in der Esse. Erst den Riemen spannen.":"Das war zu fr\xFCh. Versuch es noch einmal.",F=[],P.forEach(H=>H.disabled=!1),e.miss();return}P[R.indexOf(O)].disabled=!0,F.push(O),A.textContent=F.join("  \u203A  "),F.length===R.length&&m(v)}}),P.push(D.lastElementChild)}else u(b,v.label,()=>m(v))}function g(){let v=f();return v?(v.id==="start"?(t.cover=!0,e.act("rise"),e.save(),e.message("Da klopft etwas im Rohr. Such Lysa am Speicher rechts hinter dem Tor.")):typeof v.at=="string"?e.npc(v.at):(s=v,e.panel(20)),!0):!1}function _(v,p){s&&l(s)&&s.step===$s(t,s.id)&&x(s,v,p)}function M(v){let p=i.find(b=>b.at===v);return p?p.state==="ready"?"?":p.state==="available"?"!":"\u25C6":""}function y(v,p,b){if(!v){if(p('<div class="chapterId">Die achte Marke \xB7 Kapitel '+(1+Js(t))+"</div><h3>"+Nl[Js(t)]+"</h3>"),t.done.H17){let A=Object.keys(t.done).filter(D=>D.startsWith("N")).length;p("<h3>Die achte Marke \xB7 Abgeschlossen</h3><p>"+If(t).join("</p><p>")+"</p><strong>Nebengeschichten \xB7 "+A+" von 20</strong>")}t.carry&&b("Ballen beim Wagen absetzen [X]",T)}if(v&&e.away())return;let I=v?i.filter(A=>A.at===v):i;for(let A of I){let{id:D,q:R}=A;if(v&&A.state==="active"){x(A,p,b);continue}let P=v?c(A.state==="ready"?R.end:R.intro,D):A.label;p('<section class="questCard chronicle">'+d(A)+"<strong>"+R.title+"</strong><p>"+P+"</p><small>"+(v?"":(A.state==="active"?"In Arbeit":A.state==="ready"?"Zur Abgabe":"Verf\xFCgbar")+" \xB7 "+R.owner+" \xB7 ")+R.xp+" EP \xB7 "+R.coins+" Silber</small></section>"),v?A.state==="available"?u(b,"Annehmen \xB7 "+R.title,()=>{!l(A)||!im(t,D)||(t.cover=!0,e.complete(0,0),e.message("Angenommen \xB7 "+R.title))}):A.state==="ready"&&u(b,"Abgeben \xB7 "+R.title,()=>w(A)):(A.state==="available"||A.state==="active"||A.state==="ready")&&b(A.step?.kill==="dungeon"?"Zum Verlies [J]":A.id===r?.id?"Auf Karte zeigen":"Verfolgen und Karte \xF6ffnen",()=>{t.tracked=D,e.save(),e.panel(A.step?.kill==="dungeon"?10:4)})}if(v&&t.done.H17){let A=t.choices.H17==="flood",D={Bram:A?"Der Hammer l\xE4uft wieder. Jetzt fehlt mir blo\xDF noch Erz. Hast du am Pass schon die Wagen gesehen?":"Leg den Stahl auf den kleinen Amboss. H\xF6rst du? So klingt es, wenn die Lehrlinge den Takt angeben.",Lysa:"Meine Schwester schl\xE4ft noch. Zum ersten Mal seit dem Sturm hab ich sie schnarchen h\xF6ren.",Nero:A?"Der erste Wagen bringt Erz. Auf dem R\xFCckweg nehme ich die sieben zur K\xF6hlerei mit.":"Drei Fuhren Erz seit Sonnenaufgang. Die R\xE4der halten. F\xFCr meine Knie geb ich keine Garantie.",Falk:t.choices.H07==="bypass"?"Zwei kleine Spuren neben der gro\xDFen. Die Jungen haben den Weg \xFCber den Grat gefunden.":"Am Nordweg ist es still geworden. Morgen seh ich nach den Jungen.",Mara:"Ilva kann die Finger wieder strecken. Heute hat sie mir die Flasche selbst aus der Hand genommen.",Elric:t.choices.H12==="public"?"Die Liste h\xE4ngt am Tor. Meinen Namen findest du jetzt bei den Tr\xE4gern.":"Sieben haben mich angeh\xF6rt. Morgen h\xF6r ich ihnen zu."}[v];D&&p("<h3>Nach der letzten Schicht</h3><p>\u201E"+D+"\u201C</p>")}if(v&&!I.length){let A=i.find(D=>D.q.owner===v&&D.step);A&&p("<p>\u201E"+A.label+". Dann komm wieder zu mir.\u201C</p>")}if(!v&&Object.keys(t.done).length){p("<h3>Erinnerungen</h3>");for(let A of Object.keys(t.done).reverse()){let D=Ys[A];D&&p("<details><summary>\u2713 "+D.title+"</summary><p>"+c(D.end,A)+"</p></details>")}}}function T(){sm(t)&&(e.act("drop"),e.complete(0,0),e.message("Du hast die Last abgesetzt. Am Wagen kannst du sie wieder aufnehmen."))}return{sync:h,marker:M,action:f,panel:_,journal:y,talk:g,drop:T,get target(){return r},get point(){return a},get task(){return fo(t)},prompt(){let v=f();return v?v.id==="start"?v.label:typeof v.at=="string"?"Mit "+v.at+" sprechen":v.label:""}}}var cm=Zn(()=>{Pf();ou()});function hm(n){let e=new Map,t=new Map,i=n.clone();return um(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function um(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)um(n.children[i],e.children[i],t)}var dm=Zn(()=>{});function vm(){if(uu)return uu;let n=5,e=()=>(n=n*16807%2147483647)/2147483647;function t(o,l,c,h,f,u=0){let d=new Uint8Array(l*l*4);for(let w=0;w<l;w++)for(let x=0;x<l;x++){let g=_s(c(x,w,e())*255,0,255),_=4*(w*l+x);d[_]=d[_+1]=d[_+2]=g,d[_+3]=255}let m=new hs(d,l,l);return m.name=o,m.wrapS=m.wrapT=Wr,m.generateMipmaps=!0,m.magFilter=Gn,m.minFilter=Kr,m.needsUpdate=!0,new wn({name:o,map:m,bumpMap:localStorage.quality==="Performance"?null:m,bumpScale:h,metalness:u,roughness:f,vertexColors:!0,side:sn})}let i=t("Leinen und Wolle",256,(o,l,c)=>.53+.47*c+.082*We(o*ni*.5)+.07*xe(l*ni*.5)+.045*xe(o*ni/8+xe(l*ni/16))+.05*xe(l*ni/32)*We(o*ni/16),.005,.94),r=t("Leder",256,(o,l,c)=>.64+c*.35+.08*xe(.19635*l+xe(o*.14726)*3)*We(.14726*o+xe(l*.24544)*3),.003,.64),s=t("Geschmiedet",128,(o,l,c)=>.68+.26*c+.06*We(.34361*o),.0014,.42,.58),a=t("Haut und Haar",128,(o,l,c)=>.81+.19*c,55e-5,.8);return uu=[i,r,s,a],uu}function ym(n,e=1){let t=[],i=[[],[],[],[]],r=[],s=[],a=[],o=[],l=[],c=39,h=()=>(c=c*16807%2147483647)/2147483647;function f(_,M,y,T,v,p,b,I){let A=fm.get(p);if(A||fm.set(p,A=new Ye(p)),t.push(_,M,y),s.push(A.r*b,A.g*b,A.b*b),r.push(T,v),Array.isArray(I)){let[D,R,P]=I;a.push(n[D],n[R],0,0),o.push(1-P,P,0,0)}else a.push(n[I],0,0,0),o.push(1,0,0,0)}function u(_,M,y,T,v=!0){let p=t.length/3,b=i[y];for(let I=0;I<M;I++){let A=p+I*(_+1);v&&l.push(A,A+_);for(let D=0;D<=_;D++)if(T(I,D/_,D),D<_&&I<M-1){let R=A+D;b.push(R,R+1,R+_+1,R+_+1,R+1,R+_+2)}}}function d(_,M,y,T,v=20,p=null,b=0,I=Di){v=en(4,Math.round(v*e));let A=4.9,D=0;u(v,T.length,_,(R,P,F)=>{let O=Zi(b,I,P),[H,q,ie=q,L=0,B=0,Q=1]=T[R];!F&&R&&(D+=Math.hypot(H-T[R-1][0],q-T[R-1][1])*A);let le={x:B+q*xe(O),y:H,z:L+ie*We(O),light:Q,col:M};p&&p(le,O,R,P);let De=typeof y=="function"?y(le.y,R,P,le):y;f(le.x,le.y,le.z,P*(I-b)*T[Math.floor(T.length/2)][1]*A,D,le.col,le.light,De)},I-b>Di-1e-4)}function m(_,M,y,T,v,p,b,I,A,D=10,R=7,P=0){let F=[];for(let O=0;O<=R;O++){let H=O/R*ni,q=xe(H);F.push([v-We(H)*I,en(1e-4,b*q),en(1e-4,A*q),p,T,.94-.15*We(H)])}d(_,M,y,F,D,P?O=>{let H=O.x-T,q=O.y-v;O.x=T+We(P)*H-xe(P)*q,O.y=v+xe(P)*H+We(P)*q}:null)}function w(_,M,y,T,v=.004,p=6,b=0,I=1){let A=T.map(ie=>Wt(...ie)),D=T.length-1;b&&(A=new sl(A).getPoints(b));let R,P,F,O,H,q=0;u(en(3,Math.floor(p*e)),A.length,_,(ie,L,B)=>{if(!B){O=A[ie];let le=A[en(0,ie-1)];R=A[zr(ie+1,A.length-1)].clone().sub(le).normalize(),ie===0&&(P=Pi(R.z)<.88?Wt(0,0,1):Wt(0,1,0)),F=R.clone().cross(P).normalize(),P=F.clone().cross(R).normalize(),q+=O.distanceTo(le);let ee=ie/(A.length-1)*D,oe=Math.floor(ee);H=Zi(T[oe][3]??v,T[zr(D,oe+1)][3]??v,ee-oe)}let Q=O.clone().addScaledVector(P,We(L*Di)*H*I).addScaledVector(F,xe(L*Di)*H);f(Q.x,Q.y,Q.z,L*H*30,q*5,M,1,typeof y=="function"?y(Q.y,ie,L):y)})}function x(_,M,y,T,v,p,b,I,A,D=0,R=0){let P=new ai(b,I,A).rotateZ(D).rotateX(R).translate(T,v,p),F=P.attributes.position,O=t.length/3;for(let H=0;H<F.count;H++)f(F.getX(H),F.getY(H),F.getZ(H),P.attributes.uv.getX(H),P.attributes.uv.getY(H),M,1,y);for(let H of P.index.array)i[_].push(H+O);P.dispose()}function g(){let _=new Ht,M=[];i.forEach((T,v)=>{T.length&&(_.addGroup(M.length,T.length,v),M=M.concat(T))}),_.setIndex(M);for(let[T,v,p]of[["position",t,3],["uv",r,2],["color",s,3],["skinWeight",o,4]])_.setAttribute(T,new it(v,p));_.setAttribute("skinIndex",new ls(a,4)),_.computeVertexNormals();let y=_.attributes.normal;for(let T=0;T<l.length;T+=2){let v=l[T],p=l[T+1],b=Wt().fromBufferAttribute(y,v).add(Wt().fromBufferAttribute(y,p)).normalize();y.setXYZ(v,b.x,b.y,b.z),y.setXYZ(p,b.x,b.y,b.z)}return _.boundingSphere=new Ei(Wt(0,.94,0),1.37),_}return{loft:d,oval:m,line:w,slab:x,rings:u,vertex:f,finish:g,rand:h}}function Dv(n,e){let{npc:t,bram:i,female:r,lysa:s,skin:a,detail:o}=e,{line:l,loft:c,oval:h,rand:f}=n,u="head",d=i||t==="elric"||t==="nero",m=d?5589058:r?8865316:t==="falk"?7688503:[4336672,9977632,1578005,13146452][e.seed%4],w=d?8549996:r?11890745:7557433,x=i?1.12:r?.93:1;c(Ut,a,u,[[1.507,.026,.037,-.054,0,.61],[1.516,.044,.058,-.04,0,.76],[1.534,r?.052:.063,.073,-.024,0,.9],[1.55,.069,.083,-.016],[1.57,.076,.087,-.008],[1.584,.082,.09,-.006],[1.598,.084,.093,-.002],[1.612,.083,.09,.003],[1.624,.082,.091,.004],[1.639,.084,.1,.002],[1.658,.085,.103,.005],[1.675,.085,.102,.008],[1.695,.082,.098,.01],[1.715,.074,.088,.011],[1.731,.06,.073,.011],[1.745,.039,.045,.009],[1.75,.004,.006,.007]],30,(M,y,T)=>{if(M.x*=x,M.z<-.035){let v=Pi(M.x);M.z-=.012*en(0,xe((T-2)*.24))*(v/.065)**1.5,M.z+=.009*Math.exp(-((T-7.5)**2+((v-.033)/.024)**2)),M.z-=.005*Math.exp(-((T-5.8)**2+((v-.043)/.02)**2)),(T===7||T===8)&&(M.light*=.61),T===6&&v>.032&&(M.col=d?11365713:12747880)}});let g=i?11036234:12550756;c(Ut,a,u,[[1.566,.005,.01,-.096],[1.571,.012,.017,-.103],[1.579,.015,.022,-.107],[1.59,.011,.021,-.103],[1.61,.008,.016,-.097],[1.638,.012,.008,-.093],[1.646,.014,.004,-.089]],12,(M,y,T)=>{M.z*=r?.93:i?1:.965,r&&(M.x*=.8),T<3&&(M.light*=.85)});for(let M of[-1,1]){h(Ut,g,u,M*.083*x,1.596,-.001,.015,.032,.021,10,7,M*-.17),h(Ut,9653819,u,M*.089*x,1.598,-.016,.008,.019,.009),h(Ut,g,u,M*.011,1.574,-.102,.009,.006,.011),h(Ut,5515812,u,M*.01,1.571,-.116,.005,.0028,.003);let y=.033*M*x;h(Ut,7686455,u,y,1.611,-.087,.021,.009,.007,12,6),h(Ut,11902081,u,y,1.612,-.09,.015,.006,.0067,12,5),h(Ut,3483423,u,y,1.612,-.096,.006,.006,.0025,10,5),h(Ut,14143660,u,y+.002,1.614,-.098,.0013,.0013,.001,5,4),l(Ut,5058595,u,[[.016*M,1.612,-.094],[y,1.617,-.097],[y*1.54,1.612,-.092]],.0018,4,5),l(Ut,m,u,[[.012*M,1.627,-.099,r?.002:.004],[y,1.631,-.097,d?.007:.005],[.051*M,1.634,-.088,.004],[.065*M,1.628,-.074,.001]],.004,6,6),d&&l(Ut,9854280,u,[[M*.024,1.597,-.094],[M*.049,1.595,-.089],[M*.061,1.601,-.077]],.0015,4,5)}l(Ut,10049092,u,[[-.026,1.548,-.095,.0015],[-.008,1.551,-.103,.004],[0,1.55,-.103,.003],[.008,1.551,-.103,.004],[.026,1.548,-.095,.0015]],.003,6,10),l(Ut,5582632,u,[[-.025,1.548,-.096],[0,1.547,-.106],[.025,1.548,-.096]],.0013,5,6),l(Ut,11365464,u,[[-.02,1.546,-.097,.001],[0,1.543,-.104,.004],[.02,1.546,-.097,.001]],.002,6,6),c(Ut,m,u,[[1.566,.069,.072,.036],[1.6,.083,.095,.023],[1.637,.089,.104,.013],[1.665,.092,.107,.006],[1.692,.088,.107,.006],[1.727,.076,.09,.008],[1.75,.055,.064,.005],[1.765,.005,.012,.004]],24,(M,y,T)=>{M.x*=x,T<6&&(M.y+=en(0,-We(y))**2*(1-T/6)*.076),M.z+=en(0,-We(y))*(d?.044:.029)*(1-T/6)});let _=!d&&!r;for(let M=0;M<Math.floor(43*o);M++){let y=M/(43*o)*Di,T=xe(y)*x,v=We(y),p=1.583+en(0,-v)*.095,b=1.739+f()*.028,I=d?.015:.017,A=M%6===0?w:m,D=[[T*.01,b,-.008,.012],[T*.068,1.737,v*.08+.007,I],[T*.093,1.685,v*.111+.007,I],[T*.09,1.635+en(0,-v)*.04,v*.12+.013,I*.85],[T*.088,p,v*.114+.017,.003]];if(_&&v>-.42&&(D[3]=[T*.074,1.64,.101+v*.029,.017],D[4]=[T*.023,1.603,.122,.009]),v<-.15){let R=_s(-v*1.35,0,1);D[4][1]+=R*(.022+f()*.014),D[3][1]+=R*.029,D[4][0]-=.032*R,D[3][0]-=.018*R,d&&(D[4][1]+=.021,D[3][1]+=.019,D[2][1]+=.009)}l(Ut,A,u,D,.016,5,9)}if(_){for(let M=0;M<19;M++){let y=f()-.5;l(Ut,[m,m,w][M%3],u,[[y*.088,1.654,.111,.011],[y*.048,1.599,.125,.01],[y*.067,1.551,.15,.014],[.014+y*.08,1.487+f()*.056,.127+f()*.02,65e-5]],.014,5,7)}h(vt,On,u,0,1.595,.129,.036,.012,.025)}if(r){for(let y of[-1,1])for(let T=0;T<6;T++){let v=.065+f()*.028;l(Ut,T%2?m:w,u,[[y*.027,1.711,-.08,.007],[y*v,1.68,-.076,.01],[y*(v+.009),1.641,-.069,.008],[y*v,1.614,-.048,.006],[y*v,1.558+f()*.037,-.061,.001]],.008,5,11)}let M=s?Li:6440541;c(Mt,M,u,[[1.654,.11,.14,.012],[1.666,.109,.137,.02],[1.69,.106,.133,.018],[1.73,.105,.144,.04],[1.748,.101,.142,.051],[1.776,.084,.109,.053],[1.785,.073,.09,.061],[1.8,.022,.036,.065],[1.803,.001,.001,.063]],30,(y,T,v)=>{y.y+=(.022*(-We(T)-.36)+xe(T*5)*.004)*(1-v/8),y.x+=.044*v/8,y.z+=.021*We(T),y.z+=.004*We(T*8+v*.24)}),h(Mt,M,u,.059,1.631,.139,.076,.073,.061),l(Mt,M,u,[[.063,1.629,.146,.029],[.08,1.57,.142,.028],[.068,1.516,.123,.02],[.073,1.482,.143,.002]],.028,9,7)}if(d||t==="falk"||t==="elric"){let M=i?.065:d?.046:.024;for(let y=0;y<47*o;y++){let T=y/(47*o)*2-1,v=T*.08*x,p=-.109+Pi(T)**3*.092,b=1.535+T*T*.065;l(Ut,y%3?m:w,u,[[v,b,p,.009],[v*.97,b-.016,p-.006,.012],[v*.85,b-M*(.7+f()*.4),p+.025,.001]],.006,5)}for(let y of[-1,1])l(Ut,m,u,[[0,1.566,-.106,.008],[y*.021,1.555,-.111,.012],[y*.038,1.544,-.097,.006],[y*.044,1.532,-.092,9e-4]],.008,6,6)}}function gi(n,e,t,i){if(i&&n<.926&&Math.abs(i.x)>.01){let r=(1-Bn(n,.733,.936))*Bn(Math.abs(i.x),0,.085)*.95;return["hips","thigh"+Math.sign(i.x),r]}return["hips","chest",Bn(n,.986,1.21)]}function Lv(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:c,detail:h,steel:f,hunter:u,mage:d,jacket:m}=e,{line:w,loft:x,oval:g,slab:_,rand:M}=n,y=t||a>=2,T=t?{falk:5989186,nero:4739930,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Li:a<3?du:u?5005371:d?o===4?6895665:4086373:7945260,v="chest";x(Ut,c,P=>["chest","head",Bn(P,1.471,1.58)],[[1.359,.103,.08],[1.435,.079,.08],[1.49,.059,.064],[1.567,.058,.068],[1.612,.061,.061]]);let p=i?1.12:s?.94:1,b=!t&&a===0,I=[[.788,.216,.147,.002,0,.54],[.794,.214,.145,0,0,.67],[.812,.21,.145],[.855,.204,.137],[.927,.186,.126],[.99,.163,.119],[1.015,.145,.116,0,0,.64],[1.027,.149,.115],[1.048,.18,.13],[1.062,.172,.12,0,0,.72],[1.082,.182,.128],[1.113,.173,.12],[1.166,.177,.118],[1.226,.19,.124],[1.308,.213,.137],[1.375,.224,.128],[1.413,.232,.111],[1.444,.207,.102],[1.459,.161,.093],[1.472,.121,.092],[1.476,.094,.084],[1.463,.064,.069]],A=Array.from({length:96},M);function D(P,F,O,H){let q=H?.37:1,L=(xe(F*16+.54*xe(8*F+P.y*14))*.006+xe(F*8-P.y*8)*.005)*q*(1.3-.79*Bn(P.y,1.13,1.43));H||(L*=1.24,P.light*=.89+.1*xe(F*7+P.y*7)+.09*xe(13*F+.21*xe(P.y*37))),P.x=P.x*l+xe(F)*L,P.z=P.z*p+We(F)*L,s&&P.z<0&&(P.z-=.029*Math.exp(-((P.y-1.304)**2/.007))),P.y<1.135&&(P.y+=q*.012*xe(F*7+P.y*20)+.013*xe(F*2)),P.light*=1+L*10,b&&P.y<.868&&(P.light*=.72+.54*xe(7*F+4*P.y)**2),(f||d)&&P.y<.941&&(P.x*=.8,P.z*=.81),(s||i)&&P.y<1.432&&(P.x*=.83,P.z*=.84),O<2&&!H&&(P.y+=.028*xe(F)**2+.021*(A[Math.round(F/Di*93)%93]-.5),O===0&&(P.y-=.008*A[Math.round(F/Di*93)%93]))}let R=m?I.slice(0,5).map(P=>[P[0],P[1]*.957,P[2]*.94,...P.slice(3)]):I;if(x(Mt,Li,gi,R,76,(P,F,O)=>D(P,F,O,!1)),m){let O=function(B,Q,le,De){D(B,Q,le,!0),B.light*=.91+.094*We(Q*14+xe(B.y*8))+.09*We(Q*5)*xe(B.y*44),B.y<.85&&(B.light*=.76),B.y<.977&&!f&&!d&&(B.z*=1.061,B.x*=1.04),B.y>1.37&&Pi(B.x)>.182&&(B.y-=.032*Bn(Pi(B.x),.182,.25)),B.y>1.4&&a>=3&&(B.light*=.69),B.z<0&&B.y>1.3&&(B.y-=.083*en(0,-We(Q))**22*Bn(B.y,1.3,1.45))},L=function(B,Q){return[H+.095*B,q+.022*B+Q,ie+.057*B-Q*.28]},P=a>=3?.014:.006,F=[[.832,.22,.151,0,0,.78],[.84,.221,.152],[.853,.22,.15],[.917,.201,.137],[.992,.176,.129],[1.07,.17,.126],[1.098,.171,.128],[1.184,.184,.131],[1.265,.207,.144],[1.348,.225,.151],[1.403,.242,.131],[1.434,.218,.109],[1.461,.153,.1],[1.476,.087,.084],[1.46,.074,.072]];if(a>=3)for(let B=1;B<F.length;B++)F[B][1]+=P,F[B][2]+=P;x(Mt,T,gi,F,52,O);for(let B of[0,ni,1.07,-1.07]){let Q=F.slice(1,-1).map(([le,De,ee],oe)=>{let be={x:xe(B)*(De+.002),z:We(B)*(ee+.002),y:le,light:1};return O(be,B,oe+1),[be.x,be.y,be.z]});w(Mt,5123106,gi,Q,.0026,5)}if(a>=3)for(let B of[-1,1])for(let Q=-4;Q<=5;Q++){let le=[];for(let De=0;De<24;De++){let ee=1.048+De*.015,oe=F.findIndex(Ce=>Ce[0]>=ee),be=F[oe],ze=F[oe-1],ge=(ee-ze[0])/(be[0]-ze[0]),Le=Zi(ze[1],be[1],ge),wt=Zi(ze[2],be[2],ge),ke=B*((ee-1.226)*3.25+Q*.43);if(Pi(ke)>1.21)continue;let at={x:xe(ke)*(Le+.001),y:ee,z:We(ke)*(wt+.001),light:1};O(at,ke,oe),le.push([at.x,at.y,at.z])}le.length>1&&w(Mt,5450788,gi,le,.0017,3)}for(let B=0;B<6;B++)g(mt,An,gi,-.01,1.103+B*.047,-.134-B*.006-(a>=3?.015:0),.007,.007,.004,7,5);let H=-.112*l,q=1.36,ie=a>=3?.153:.142;w(Mt,fu,"chest",[L(-.57,0),L(.57,0)],.0037,5);for(let B=0;B<7;B++){let Q=B/7-.428;w(Mt,fu,"chest",[L(Q+.023,-.013),L(Q-.026,.013+M()*.007)],.00285,5)}if(!t&&e.insignia)for(let B of[-1,1])g(mt,An,"chest",H+.019,q+B*.011,ie+.018,.013,.012,.008);if(a<=2&&!t){x(Mt,4536113,gi,[[.848,.229,.168],[.868,.228,.168],[.923,.222,.16],[.944,.221,.158]],12,(B,Q,le)=>{B.y+=.035*Q-.018+.002*xe(Q*34),B.z+=.003*xe(Q*11)},.35,.794);for(let B=0;B<8;B++)for(let Q of[-1,1])w(Mt,10651491,gi,[[.078+.011*B,.893+.045*Q+.0014*B,.174-.007*B],[.078+.011*B,.899+.045*Q+.0014*B,.174-.007*B]],.0015,4)}}if(x(Mt,Li,v,[[1.441,.104,.101],[1.459,.121,.1],[1.47,.112,.098],[1.484,.102,.091],[1.49,.081,.082],[1.483,.067,.067]],29,(P,F,O)=>{P.y+=xe(F*4)*.005-.054*en(0,-We(F))**13}),a>=3&&m){let P=f&&!e.enemy;x(P?mt:vt,P?Yi:On,v,[[1.395,.243,.169],[1.41,.231,.169],[1.438,.176,.134],[1.485,.102,.104],[1.53,.1,.096],[1.536,.096,.092],[1.531,.09,.087]],36,(F,O,H)=>{F.y+=.043*Pi(xe(O))*(1-H/6)-.043*en(0,-We(O))**9}),w(mt,An,v,Array.from({length:36},(F,O)=>{let H=Di*O/35;return[.241*xe(H),1.401+.043*Pi(xe(H))-.043*en(0,-We(H))**9,.168*We(H)]}),.003,5)}if(!y&&a===0){for(let P=0;P<2;P++)w(Mt,[5849388,9728585][P],gi,Array.from({length:49},(F,O)=>{let H=O*Di/48;return[.174*xe(H),1.01+P*.011+xe(7*H+5)*.008+.012*xe(2*H),.135*We(H)]}),.007,7);for(let P of[-1,1])w(Mt,7558460,"hips",[[.035,1.02,-.134],[.021,.975,-.146],[P*.017,.912,-.16],[P*.019,.875+P*.029,-.171]],.005,6,9)}else if(y){let P=(a>=3?.195:.183)*l,F=i?.172:a>=3?.152:.143;x(vt,4928292,gi,[[.986,P,F],[.989,P+.003,F+.004],[1.047,P+.002,F+.004],[1.051,P,F]],34,(O,H)=>O.y+=.012*xe(H));for(let O of[1,-1]){let H=[[-.044,.993,O*F*1.04],[-.044,1.047,O*F*1.04],[.044,1.047,O*F*1.04],[.044,.993,O*F*1.04],[-.044,.993,O*F*1.04]];w(mt,An,"hips",H,.005,7),w(mt,An,"hips",[[0,1.02,O*F*1.06],[.048,1.02,O*F*1.06]],.004,6)}if(!f&&!r&&!i){for(let H of[1,-1]){let q=[[.164*l,1.451,H*.074],[.099*l,1.378,H*.141],[.025,1.313,H*.157],[-.068*l,1.218,H*.141],[-.151*l,1.116,H*.089],[-.182*l,1.025,H*.044]];q.forEach(ie=>ie[2]+=H*(a>=3?.016:.002)),w(vt,On,gi,q,.028,8,17,.245)}let O=-.21*l;for(let H of[-1,1])w(vt,On,"bag",[[O,1.04,H*.036],[O-.01,.932,H*.042]],.014,7);g(vt,7553834,"bag",O,.89,.036,.063,.095,.109,14),x(vt,6766890,"bag",[[.811,.036,.059,.03,O],[.834,.061,.099,.03,O],[.935,.07,.111,.03,O],[.954,.066,.094,.03,O],[.968,.039,.084,.03,O]],14),x(vt,4599329,"bag",[[.884,.067,.117,.03,O],[.952,.079,.114,.03,O],[.97,.048,.096,.03,O],[.974,.003,.011,.03,O]],18),_(vt,3284760,"bag",O-.022,.885,.117,.037,.139,.016),g(mt,An,"bag",O-.017,.89,.129,.012,.014,.006)}}}function Nv(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:c,detail:h,steel:f,hunter:u,mage:d,jacket:m}=e,{line:w,loft:x,oval:g,slab:_,rand:M}=n;for(let y of[-1,1]){let T="thigh"+y,v="calf"+y,p="foot"+y,b="arm"+y,I="elbow"+y,A="hand"+y,D=L=>[v,T,Bn(L,.443,.565)],R=L=>L>1.396?[b,"chest",Bn(L,1.396,1.487)]:[I,b,Bn(L,1.073,1.2)],P=.096*l*y;x(Mt,a>2?4207919:4798767,D,[[.307,.061],[.335,.078],[.345,.081],[.366,.063],[.38,.074],[.398,.079],[.422,.066],[.475,.081],[.489,.067],[.54,.08],[.63,.092],[.745,.106],[.815,.11],[.871,.111],[.941,.108],[.971,.083],[.977,.008]],18,(L,B,Q)=>{L.z=L.z*1.14+.005*xe(4*B+L.y*6)-.012*en(0,1-Pi(L.y-.487)/.09);let le=1-.33*Bn(L.y,.68,.86);L.z*=le,L.x=P+(L.x+.005*We(6*B-L.y*8))*le,(e.steel||e.mage)&&(L.x=P+(L.x-P)*.91,L.z*=.91),L.y<.35&&(L.y-=.036),L.y+=.018*We(B*2+L.y*23),[3,6,8].includes(Q)&&(L.light*=.57),L.light*=(1-.48*Bn(L.y,.647,.825))*(.91+.14*xe(6*B+L.y*4)),L.y<.38&&(L.light*=.72+.33*Bn(L.y,.304,.38)),s&&(L.x=P+(L.x-P)*.61,L.z*=.61)});for(let L=0;L<2;L++)x(vt,L?5454122:2629144,p,L?[[.023,.064,.148,-.045],[.04,.066,.148,-.045],[.069,.061,.14,-.045],[.078,.06,.114,-.033],[.094,.055,.091,-.011],[.118,.052,.061,.001],[.152,.049,.058],[.158,.032,.04]]:[[.002,.063,.149,-.046],[.012,.067,.153,-.046],[.024,.065,.151,-.047],[.028,.063,.147,-.046]],22,(le,De,ee)=>{le.x=P+le.x*(1-.15*We(De)),ee<2&&le.z<-.119&&(le.y+=.014*((le.z+.12)/.08)**2)});if(x(vt,On,v,[[.083,.054,.06],[.115,.056,.06],[.156,.057,.063],[.184,.054,.062]],15,L=>L.x+=P),a<2&&!t)for(let L=0;L<7;L++){let B=.121+L*.031,Q=.059+L*.003;x(Mt,L%2?10717804:12166794,v,[[B,Q,.009+Q,.003,0,.62],[B+.008,Q+.004,Q+.01],[B+.037,Q+.005,Q+.011],[B+.049,Q-.003,Q+.01]],15,(le,De)=>{le.x+=P,le.y+=.014*xe(De+L*.54)*y})}else{x(f?mt:vt,f?Yi:On,v,[[.116,.061,.069],[.143,.055,.067],[.214,.062,.077,.003],[.32,.081,.092,.01],[.383,.086,.084,.013],[.398,.078,.084]],17,(L,B)=>{L.x+=P,L.y+=.01*We(B)});for(let L of[0,1]){let B=L?.085:.061,Q=L?.354:.146;x(vt,3679513,v,[[Q,B+.002,B+.012],[Q+.025,B+.002,B+.012]],18,le=>le.x+=P),g(mt,An,v,P+y*B,Q+.011,-.019,.008,.01,.011,7,5)}}P=.208*l*y;let F=i&&y===-1?On:t?{falk:6446656,nero:5398373,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Li:a<3?du:u?5005371:d?o===4?6895665:4086373:7945260,O=r||i&&y>0,H=[[.857,.042],[.89,.046],[.908,.059],[.944,.066],[.962,.059],[.985,.069],[1.046,.072],[1.074,.065],[1.095,.071],[1.13,.061],[1.17,.071],[1.192,.067],[1.221,.079],[1.286,.079],[1.362,.084],[1.412,.087],[1.448,.071],[1.464,.05],[1.477,.001]];if(O?(x(Ut,c,R,[[.832,.036],[.892,.042],[1.008,.053],[1.092,.06],[1.17,.058],[1.205,.045]],15,L=>L.x+=P),x(Mt,Li,R,[[1.093,.072],[1.109,.088],[1.133,.084],[1.161,.076],[1.171,.064]],18,(L,B)=>{L.x+=P,L.y+=.018*xe(B)})):x(Mt,Li,I,[[.851,.039],[.855,.043],[.887,.045],[.892,.041]],16,L=>L.x+=P),x(i&&y<0?vt:Mt,m||i?F:Li,R,H.slice(O?8:1),20,(L,B,Q)=>{let le=.004*We(6*B+L.y*7)+.003*We(B*13+L.y*3);L.x=P+L.x*(i?1.14:s?.94:1)+xe(B)*le,L.z=L.z*1.09+We(B)*le;let De=_s((1.45-L.y)*8,0,1);L.y+=De*(.014*xe(2*B+L.y*21)-.017*We(B*3+4*L.y)),L.y>1.36&&(L.y-=.019*Bn(L.y,1.36,1.47),L.x-=y*.021*Bn(L.y,1.36,1.47)),L.y<1.07&&(a>=3&&!s||i&&y<0)&&(L.x=P+(L.x-P)*.74,L.z*=.72),L.light*=.97+.1*xe(L.y*86+xe(B*4))+.09*xe(B*7),L.y>1.416&&f&&(L.light*=.67),L.light*=.98+le*17}),!m&&!t&&y<0){g(Ut,8868157,I,P-.018,1.117,.068,.024,.021,.009);for(let L=0;L<9;L++){let B=L*Di/9;w(Mt,9204827,I,[[P-.018+.026*xe(B),1.116+.021*We(B),.067],[P-.018+.022*xe(B),1.111+.019*We(B),.078]],.002,4)}}if(f||i&&y<0||a>=3&&!s){let L=f;if(L||i){g(L?mt:vt,L?Yi:On,b,P,1.398,0,.104,.073,.106,20,10);for(let B=0;B<(i?1:3);B++){let Q=1.343-B*.055,le=.114-B*.008,De=(ee,oe)=>{ee.x=P+ee.x*y,ee.y+=.046*en(0,-xe(oe))+.01*xe(oe)};x(L?mt:vt,L?Yi:5781029,b,[[Q,le,.119],[Q+.008,le+.002,.119],[Q+.068,le*.92,.096],[Q+.105,le*.63,.067],[Q+.124,.001,.001]],22,De,-.57,ni+.57),x(mt,L?11515573:An,b,[[Q-.002,le+.004,.12],[Q+.006,le+.004,.12]],22,De,-.57,ni+.57);for(let ee of[-1,1])g(mt,An,b,P+y*.068,Q+.026,ee*.097,.007,.007,.007,6,5)}}x(L?mt:vt,L?Yi:On,I,[[.864,.052,.056],[.885,.056,.061],[1.033,.079,.084],[1.061,.079,.087],[1.073,.072,.077]],17,B=>B.x+=P);for(let B of[.893,1.028]){let Q=B<.96?.063:.082;x(vt,3679516,I,[[B,Q,Q+.005],[B+.023,Q+.001,Q+.006]],17,le=>le.x+=P),g(mt,An,I,P+y*Q,B+.014,-.012,.008,.008,.008,7,5)}}let q=t==="nero"||f||i&&y<0,ie=q?7227440:c;x(q?vt:Ut,ie,A,[[.765,.023,.042],[.796,.027,.049],[.838,.029,.045],[.861,.035,.039],[.879,.036,.037]],13,L=>L.x+=P);for(let L=0;L<4;L++){let B=(L-1.5)*.021,Q=[.071,.079,.075,.061][L];w(q?vt:Ut,ie,"finger"+y+"_"+L,[[P,.796,B,.012],[P+y*.004,.77,B,.011],[P-y*.004,.777-Q*.54,B*1.03,.01],[P-y*.015,.778-Q,B*1.11,.008],[P-y*.018,.775-Q,B*1.1,.003]],.01,6)}w(q?vt:Ut,ie,"thumb"+y,[[P,.836,-.032,.018],[P-.019*y,.812,-.05,.017],[P-.029*y,.784,-.059,.013],[P-.037*y,.769,-.053,.009]],.014,7)}}function Fv(n,e){let{loft:t,line:i,slab:r,oval:s,rand:a}=n,{width:o,stage:l,bram:c,lysa:h,female:f,steel:u,npc:d,mage:m,spec:w,hunter:x}=e;if(c||f){let g=c?5519916:h?6250045:4862792;if(f){t(Mt,g,gi,[[.19,.33,.31,0,0,.72],[.221,.331,.312],[.574,.287,.26],[.81,.238,.208],[.974,.198,.15],[1.099,.159,.129],[1.279,.197,.183,-.011],[1.364,.216,.16,-.01],[1.382,.215,.156,-.015]],38,(M,y)=>{let T=.013*We(y*13+M.y*4)*en(.15,1-M.y);M.z+=We(y)*T,M.x+=xe(y)*T,M.y<.3&&(M.y+=.016*xe(y*8))}),t(Mt,h?12026418:7623283,"chest",[[1.293,.301,.175],[1.309,.309,.176],[1.336,.296,.169],[1.347,.302,.178],[1.383,.288,.169],[1.43,.273,.151],[1.471,.18,.113],[1.508,.102,.107],[1.502,.076,.078]],36,(M,y,T)=>{M.y+=.027*en(0,-We(y))**4*(1-T/9)+.011*xe(3*y)-.029*en(0,-We(y))**4,M.z*=1.12,M.x*=1.044});for(let M=0;M<4;M++)for(let y of[-1,1])i(vt,On,"chest",[[.029*y,1.209+M*.038,-.185-M*.003],[-.029*y,1.245+M*.038,-.188-M*.002]],.0033,5)}t(c?vt:Mt,c?g:Li,gi,[[c?.51:.32,.314,.298],[.62,.29,.269],[.864,.267,.233],[.98,.232,.172],[1.02,.205,.157],[1.058,.222,.17],...c?[[1.259,.235,.185],[1.366,.247,.165],[1.382,.25,.165]]:[]],28,(_,M,y)=>{y===0&&(_.y+=a()*.026),f&&(_.z-=.032,_.x*=1.04),_.y+=.012*xe(M*7),_.z+=.008*xe(12*M),_.light*=.81+a()*.26},ni-(c?.86:.77),ni+(c?.86:.77));for(let _ of[-1,1])i(c?vt:Mt,c?Nf:Li,gi,[[_*.127,c?1.319:1.021,-.215],[_*.136,1.39,-.189],[_*.142,1.48,-.074],[_*.142,1.47,.085],[_*.122,1.358,.162],[_*.051,1.072,.141]],c?.029:.017,7,19,.52),s(mt,An,"chest",.131*_,1.37,-.187,.011,.011,.008,7,5);if(h){s(Mt,8729379,"elbow-1",-.216,.913,.048,.056,.044,.051);for(let _=-2;_<=2;_++){let M=-.22+_*.013;i(mt,Yi,"elbow-1",[[M,.925,.072],[M,.951,.117]],.0018,4),s(mt,An,"elbow-1",M,.951,.117,.004,.004,.004,6,4)}}}if(u||m){let g=m?.29:.236;if(t(u?mt:Mt,m?w===4?6964273:4543318:5659744,gi,[[m?.213:.701,g,g*.79],[m?.245:.735,g,g*.8],[.834,.229,.163],[.992,.181,.137]],34,(_,M,y)=>{_.y+=.019*xe(2*M),_.z+=.009*We(M*11)}),u)for(let _ of[-1,1])for(let M=0;M<3;M++){let y=.891-M*.073,T=.225+.017*M,v=(p,b)=>{p.x*=_,p.y+=.018*We(b)};t(mt,Yi,"hips",[[y,T,.187],[y+.081,T-.019,.174],[y+.101,T-.036,.156]],20,v,.58,2.58),t(mt,11974829,"hips",[[y,T+.001,.189],[y+.006,T+.001,.189]],20,v,.58,2.58)}}if(x||d==="nero"){let g=d==="nero";i(vt,On,"back",[[.064,1.02,.178,.059],[.191,1.42,.177,.068],[.219,1.521,.172,.07]],.073,16);for(let _ of[1.051,1.487])i(mt,An,"back",[[.064+(_-1)*.3,_,.18],[.068+(_-1)*.3,_+.017,.18]],.073,14);if(!g)for(let _=0;_<6;_++){let M=.214+xe(_)*.047,y=.17+We(_)*.045,T=1.63+a()*.127;i(vt,On,"back",[[M,1.45,y],[M+.07,T,y]],.0048,6),r(Mt,Li,"back",M+.054,T-.04,y,.011,.082,.022,-.28)}}}function zv(n,e){let{line:t,loft:i,oval:r,slab:s}=n,a=e.width;if((e.npc==="elric"||e.npc==="wachmann"||e.npc==="gegner")&&(i(e.enemy?vt:mt,e.enemy?Nf:Yi,"head",[[1.618,.121,.137,.018],[1.637,.133,.155,.018],[1.656,.124,.144,.012],[1.678,.117,.136,.013],[1.732,.103,.124,.016],[1.786,.07,.092,.008],[1.807,.004,.006]],28,(o,l,c)=>o.y+=.026*-We(l)*(1-c/6)),i(mt,An,"head",[[1.643,.134,.156,.016],[1.649,.134,.156,.016]],28,(o,l)=>o.y-=.022*We(l)),r(mt,An,"chest",-.083,1.303,-.167,.037,.04,.013),t(Mt,3428437,"chest",[[-.145,1.464,-.064],[-.086,1.296,-.173],[.1,1.14,-.143],[.182,1.046,-.06]],.034,9,10,.4)),e.npc==="nero"){s(vt,On,"back",-.022,1.227,.215,.289,.302,.163,-.14),s(vt,Nf,"back",-.042,1.296,.303,.306,.129,.036,-.14);for(let o of[-1,1])s(vt,9659971,"back",o*.074,1.217,.324,.028,.301,.018,-.14)}if(e.npc==="mara"||e.mage){for(let o=0;o<3;o++){let l=.076+.049*o;r(mt,[5538415,6497828,6977093][o],"belt",l,.942,-.141,.03,.041,.032),t(vt,On,"belt",[[l,.962,-.141],[l,.997,-.141]],.015,8)}s(vt,On,"belt",.13,.913,-.152,.178,.043,.082)}e.npc==="falk"&&(r(Mt,4539953,"chest",.193,1.381,.018,.137,.103,.172),t(Mt,6642495,"chest",[[.216,1.331,-.131],[.186,1.431,-.046],[.184,1.422,.129],[.078,1.319,.153]],.082,14,9))}function Uv(n,e,t){let i=ym(t),{loft:r,line:s,slab:a,oval:o}=i,l="hips";if(n==="load"){for(let c=0;c<3;c++){let d=function(m,w,x,g){r(Mt,x,l,[[m,.001],[m+.006,g],[w-.006,g],[w,.001]],25,(_,M,y)=>{let T=_.x;_.x=_.y,_.y=h-T,_.z+=f})},h=c===2?.07:-.053,f=c===2?0:c?-.077:.077,u=c===2?.079:.0815;d(-.238,.238,[Li,9532501,du][c],u);for(let m of[-1,1])d(.23*m-.012,m*.23+.011,11638899,u+.004)}for(let c of[-.125,.125])s(Mt,6768690,l,[[c,-.14,-.079],[c,-.14,.078],[c,-.058,.16],[c,.118,.074],[c,.149,-.039],[c,-.053,-.164],[c,-.14,-.079]],.009,7,27)}else if(n==="sample"){r(Mt,du,l,[[-.273,.303,.011],[-.268,.302,.012],[-.1,.312,.008],[0,.31,.007]],31,(c,h)=>{c.z+=.017*xe(h*12)+.042*c.y,c.y-=.043*We(h)**2});for(let c=0;c<6;c++)s(Mt,fu,l,[[-.247+c*.015,-.084,-.027],[-.238+c*.015,-.046,-.029]],.0033);s(Mt,fu,l,[[-.262,-.065,-.028],[-.141,-.065,-.028]],.0036)}else if(n==="hammer")s(vt,On,l,[[0,0,.108],[0,0,-.331]],.023,9),a(mt,Yi,l,0,.012,-.289,.085,.234,.088),a(mt,5656907,l,0,-.112,-.289,.091,.026,.097);else if(n==="tongs"){for(let c of[-1,1])s(mt,5327684,l,[[0,.032*c,.081],[0,0,-.19],[0,-.048*c,-.253],[0,-.016*c,-.309]],.0125,7);s(mt,An,l,[[-.017,0,-.189],[.018,0,-.189]],.015,9),s(mt,9324589,l,[[0,0,-.23],[0,0,-.46]],.02,6)}else if(n==="blade"){let c=.5+.065*e.rank;s(vt,On,l,[[0,0,.119],[0,0,-.107]],.017,9),s(mt,Yi,l,[[0,0,-.104,.038],[0,0,-.16,.041],[0,0,-c,.024],[0,0,-c-.086,.001]],.025,4,0,.29),s(mt,An,l,[[0,.125,-.129],[0,.071,-.107],[0,-.071,-.107],[0,-.125,-.129]],.013,6),o(mt,An,l,0,0,.116,.032,.032,.032)}else if(n==="shield"){for(let c of[-1,1])s(mt,Yi,l,[[0,0,.117],[0,0,-.104]],.015);for(let c=0;c<3;c++)o([vt,mt,mt][c],[7353895,Yi,An][c],l,[-.078,-.061,-.128][c],.008,0,.061,[.316,.328,.085][c],[.282,.287,.085][c],18,12)}else if(n==="bow")for(let c of[-1,1])s(vt,7356710,l,[[0,0,0,.019],[0,.219*c,-.026,.018],[0,.481*c,.094,.014],[0,.634*c,.228,.007]],.014,7,12),s(Mt,Li,l,[[0,.634*c,.226],[0,0,.226]],.002);else if(n==="staff"){s(vt,On,l,[[0,-.786,0],[0,.821,0]],.02,9);for(let c of[-1,1])s(mt,An,l,[[0,.693,0],[0,.845,.074*c],[0,.924,.027*c]],.014,7,11);o(mt,e.spec===5?11524532:13722937,l,0,.851,0,.058,.068,.058)}return i.finish()}function kv(n,e,t){let i=n+"#"+e.rank+"-"+e.spec,r=pm.get(i);r||(r=Uv(n,e,t.ids),pm.set(i,r));let s=new Gt(r,vm());return s.name=n,s.castShadow=s.receiveShadow=!0,s}function Bv(n){let e=String(n.npc||"").toLowerCase(),t=n.stage??0,i=e==="bram",r=e==="lysa",s=r||e==="mara",a=n.spec||0,o=e==="gegner";return e&&(t=i||s?1:e==="nero"?2:e==="falk"?3:4),{npc:e,stage:t,spec:a,bram:i,lysa:r,female:s,enemy:o,insignia:!!n.insignia,rank:Number((n.gear||"000000")[Math.floor(a/2)])||0,armed:n.armed??(e?!i&&!s&&e!=="nero":t>=2),width:i?1.19:s?.92:1,skin:i?12090716:s?14196091:12617316,seed:Math.abs(n.seed||0),jacket:!s&&!i&&t>0,hunter:e==="falk"||a>=2&&a<4&&t>=2,mage:!s&&a>=4&&t>=3,steel:t>=4&&a<2,detail:n.detail??1}}function gm(n){let e=Bv(n),t=Pv(e.width),i=[e.npc,e.stage,e.spec,e.seed%4,e.insignia,e.detail].join("/"),r=mm.get(i);if(!r){let c=ym(t.ids,e.detail);Dv(c,e),Nv(c,e),Lv(c,e),Fv(c,e),zv(c,e),r=c.finish(),r.name="Ashfall-Kleidung-"+i,mm.set(i,r)}let s=new $o(r,vm());s.name=e.npc||"Reisender",s.add(t.bones[0]),s.bind(new jo(t.bones)),s.receiveShadow=s.castShadow=!0;let a={};function o(c){let h=kv(c,e,t);return s.add(h),a[c]=h,h}e.lysa&&o("sample"),e.bram&&(o("hammer"),o("tongs")),e.armed&&(e.spec<2&&o("blade"),e.spec===0&&e.stage>=3&&o("shield"),(e.spec===2||e.spec===3)&&o("bow"),e.spec>=4&&o("staff")),e.npc||(o("load").visible=!1);let l={};for(let c in t.ids)l[c]=t.bones[t.ids[c]];return{mesh:s,o:e,r:t,joint:l,extra:a}}function Df(n,e=0,t=0){return Lf().setFromEuler(new Xi(n,e,t,"YXZ"))}function _m(n,e,t,i,r,s,a,o){let l=Wt().subVectors(r,i),c=e.position.length(),h=t.position.length(),f=_s(l.length(),Pi(c-h)+.001,c+h-1e-4);l.normalize();let u=(f*f+c*c-h*h)/(2*f),d=Math.sqrt(en(0,c*c-u*u)),m=s.addScaledVector(l,-s.dot(l)).normalize(),w=l.clone().multiplyScalar(u).addScaledVector(m,d),x=l.multiplyScalar(f).sub(w),g=Lf().setFromUnitVectors(xm,w.normalize()),_=Lf().setFromUnitVectors(xm,x.normalize());n.quaternion.copy(a).invert().multiply(g),e.quaternion.copy(g).invert().multiply(_),t.quaternion.copy(_).invert().multiply(o)}function Ov(n,e,t,i,r,s,a){let{o,joint:l,extra:c}=n,{bram:h,lysa:f,npc:u,width:d}=o,m=a.position.x-e.x,w=a.position.z-e.z,x=Iv(m,w),g=_s(t-e.t,0,.2),_=a.rotation.y;(!Number.isFinite(x)||x>2||!g)&&(x=0,m=w=0);let M=x/en(g,.001),y=e.yaw==null?0:Math.atan2(xe(_-e.yaw),We(_-e.yaw)),T=i&&x>1e-4?1:zr(1,Pi(y)*5),v=zr(1,g*11);e.moving=Zi(e.moving,T,v),e.speed=Zi(e.speed,zr(6,M),v),x>1e-4&&(e.dirX=(m*We(_)-w*xe(_))/x,e.dirZ=(w*We(_)+m*xe(_))/x);let p=Bn(e.speed,2.4,5.5),b=.69+p*.59;e.step+=ni*(x+Pi(y)*.12)/b,e.x=a.position.x,e.z=a.position.z,e.t=t,e.yaw=_;let I=e.moving,A=e.step,D=We(A)*I,R=Pi(xe(A))*I,P=t-e.started,F=(Ue,gt)=>e.action===Ue&&P<gt?xe(ni*_s(P/gt,0,1)):0,O=!!s.carry;e.action==="lift"&&P<.82&&(O=!0),e.action==="drop"&&P<.72&&(O=!1);let H=F("lift",.8),q=F("drop",.72),ie=F("dress",1.25),L=e.action==="rise"?1-Bn(P,0,1.22):0,B=s.talk||F("talk",2.8)>0,Q=en(H,q);e.carry=Zi(e.carry,O?1:0,zr(1,g*9)),e.talk=Zi(e.talk,B?1:0,zr(1,g*4)),r=en(r||0,F("strike",.47));let le=h?(t+1.23)%4.5/4.5:t%5.8/5.8,De=e.action==="work"?P%1.28/1.28:le,ee=h?(1-e.talk)*en(0,xe(De*Di*2.7))**2:0,oe=f?.5-.5*We(De*Di):0,be=f?Zi(oe,1,e.talk):0,ze=.003*xe(t*2.79+.1*o.seed),ge=h?.081:u?.048:.029,Le=[];for(let Ue of[-1,1]){let gt=(A/Di+(Ue<0?.5:0))%1,nn=.5-.11*p,zt=_s((gt-nn)/(1-nn),0,1),rn=(gt<nn?1-2*gt/nn:2*Bn(zt,0,1)-1)*I,fn=xe(ni*zt)*I,cn=zr(1,(s.air||0)*4),W=Ue*(.096*d+ge)+rn*e.dirX*b*nn,vn=Ue*.035+rn*e.dirZ*b*nn,Pt=0;if(s.ground){let nt=a.position.x+We(_)*W+xe(_)*vn,pe=a.position.z-xe(_)*W+We(_)*vn,N=s.ground(nt,pe)-s.ground(a.position.x,a.position.z);Number.isFinite(N)&&(Pt=_s(N,-.16,.19))}Le.push(Wt(W,.078+Pt+fn*(.165+.11*p)+cn*(Ue<0?.19:.09),vn+cn*Ue*.17))}let wt=l.hips,ke=zr(Le[0].y,Le[1].y)-.078;wt.position.set(.011*xe(A)*I+.008*xe(t*.79),.903+zr(.025,ke)*.7+ze-.074*I+.068*R-.229*Q-.468*L,.085*Q+.17*L),wt.rotation.set(0,.084*D,.023*D),l.chest.rotation.set(-.025-.14*p-.073*e.carry-.41*Q-.43*L-.16*r-.086*h+.005*xe(t*2.79),-.17*D-.49*r+.063*xe(t*1.12+o.seed),.023*xe(t*1.13)),l.head.rotation.set(-.012-.08*h-.165*f-.07*be+.119*e.talk+.039*xe(t*2)+.087*p,.17*xe(.8*t+.3*o.seed)+.18*D+.39*r,.038*xe(.97*t)),l.bag.rotation.set(.16*xe(A-.6)*I,.084*D,.034*xe(A*2));let at=wt.quaternion.clone().multiply(l.chest.quaternion),Ce=l.chest.position.clone().applyQuaternion(wt.quaternion).add(wt.position),tt=1.057+ze+.023*R-.42*Q,Tt=.984+.316*be+ze,_t=-.322-.071*Q;for(let Ue of[-1,1]){let gt=l["thigh"+Ue],nn=l["calf"+Ue],zt=l["foot"+Ue],rn=gt.position.clone().applyQuaternion(wt.quaternion).add(wt.position),fn=Le[Ue<0?0:1];_m(gt,nn,zt,rn,fn,Wt(.18*Ue,0,-1),wt.quaternion,Df(-.49*en(0,-Ue*xe(A))*I,-Ue*.088));let cn=l["arm"+Ue],W=l["elbow"+Ue],vn=l["hand"+Ue],Pt=cn.position.clone().applyQuaternion(at).add(Ce),nt=Wt(Ue*(.273*d+.027*I),.884+.043*R+.131*p+.13*D*D,-.053+Ue*D*(.259+.094*p)-p*.16),pe=0,N=.059+.53*p-.44*Ue*D,G=Ue*.038;if(o.armed){if(nt.x+=Ue*.071,nt.y+=.077,nt.z-=.105,pe=Ue>0||o.spec===0?.94:0,N=.03,o.spec>=2&&(N=0,nt.y+=.105),r){let S=o.spec<2?Ue>0?Wt(-.11,1.24,-.56):Wt(-.35,1.22,-.28):o.spec<4?Ue>0?Wt(.11,1.43,-.535):Wt(-.26,1.48,-.1):Wt(Ue*.225,Ue>0?1.63:1.28,-.48);nt.lerp(S,r),N+=(o.spec<2?1.02:o.spec<4?.06:.38)*r}}else r&&Ue>0&&(nt.lerp(Wt(.11,1.316,-.556),r),pe=r);h&&(nt=Ue>0?Wt(.239,1.034+.31*ee-.096*e.talk,-.309+.09*ee):Wt(-.197,.991+.02*xe(t*4)-.067*e.talk,-.311),pe=.95,N=Ue>0?.14+ee*.86-.72*e.talk:-.118-.91*e.talk),f&&(nt=Wt(Ue*.287,Tt+.019,-.336),pe=.68,N=.843,G=-Ue*.129),ie>.001&&(nt.lerp(Ue>0?Wt(-.16,1.182,-.22):Wt(-.277,1.32,-.33),ie),N=Zi(N,.85,ie)),e.carry>.001&&(nt.lerp(Wt(Ue*.253,tt-.012,_t+.031),e.carry),pe=Zi(pe,.48,e.carry),N=Zi(N,.78,e.carry)),nt.y-=L*.54;let ae=Wt(Ue*(.32+.41*e.carry),-.66,1);_m(cn,W,vn,Pt,nt,ae,at,Df(N,0,G));for(let S=0;S<4;S++)l["finger"+Ue+"_"+S].rotation.z=-Ue*(.08+pe*1.21+.04*S);if(l["thumb"+Ue].rotation.y=Ue*pe*.55,!o.armed&&!h)continue;let E=c[Ue<0?h?"tongs":"shield":h?"hammer":o.spec<2?"blade":o.spec<4?"bow":"staff"];E&&(E.visible=e.carry<.15,E.position.copy(nt).add(Wt(-.006*Ue,-.068,-.012).applyQuaternion(Df(N,0,G))),E.rotation.set(N+(o.spec<2&&!h&&Ue>0?-.64:0),-Ue*.153,0))}c.sample&&c.sample.position.set(0,Tt-.041,-.391),c.load&&(c.load.visible=e.carry>.14,c.load.position.set(0,tt,_t))}function bm(n,e,t,i,r={},s,a){let o={cloth:e,spec:t,gear:i,...r},l=gm(o),c=new Un;c.name=r.npc||"Reisender",c.add(l.mesh),n.add(c),a&&a(c,1.15);let h={t:0,x:NaN,z:NaN,action:"",started:-5,speed:0,moving:0,carry:0,talk:0,step:0,dirX:0,dirZ:-1};return c.setLook=f=>{Object.keys(f).every(u=>o[u]===f[u])||(Object.assign(o,f),c.remove(l.mesh),l.mesh.skeleton.dispose(),l=gm(o),c.add(l.mesh),c.animate(h.t,!1,0))},c.action=f=>{h.action=f,h.started=h.t},c.animate=(f,u,d=0,m={})=>Ov(l,h,f,u,d,{ground:s,...m},c),c.dispose=()=>l.mesh.skeleton.dispose(),c.animate(0,!1,0),c}function Sm(n){let e=hm(n);return e.traverse(t=>{t.isSkinnedMesh&&t.skeleton.pose()}),e}var Pi,xe,We,ni,en,zr,Iv,Di,_s,Bn,Wt,Lf,Zi,Li,du,On,Nf,Yi,An,fu,uu,Mt,vt,mt,Ut,Pv,fm,pm,mm,xm,QS,Mm=Zn(()=>{Zs();dm();({abs:Pi,sin:xe,cos:We,PI:ni,max:en,min:zr,hypot:Iv}=Math),Di=2*ni,{clamp:_s,smoothstep:Bn}=gr,Wt=(n=0,e=0,t=0)=>new X(n,e,t),Lf=()=>new Wi,Zi=(n,e,t)=>n+(e-n)*t,Li=13219995,du=9325108,On=5781798,Nf=2957853,Yi=7503232,An=12424283,fu=7645663;Mt=0,vt=1,mt=2,Ut=3,Pv=n=>{let e=[],t={},i={};function r(s,a,o,l,c){let h=new Ka;return h.name=s,i[s]=Wt(a,o,l),h.position.copy(i[s]),c&&(h.position.sub(i[c]),e[t[c]].add(h)),t[s]=e.length,e.push(h),h}r("hips",0,.919,0),r("chest",0,1.08,0,"hips"),r("head",0,1.525,0,"chest"),r("bag",-.203*n,1.013,.018,"hips"),r("back",0,1.38,.13,"chest"),r("belt",0,1.021,-.131,"hips");for(let s of[-1,1]){let a=.208*s*n;r("thigh"+s,.096*s*n,.916,0,"hips"),r("calf"+s,.096*s*n,.493,0,"thigh"+s),r("foot"+s,.096*s*n,.078,0,"calf"+s),r("arm"+s,a,1.433,0,"chest"),r("elbow"+s,a,1.128,0,"arm"+s),r("hand"+s,a,.862,0,"elbow"+s);for(let o=0;o<4;o++)r("finger"+s+"_"+o,a,.779,(o-1.5)*.021,"hand"+s);r("thumb"+s,a,.831,-.034,"hand"+s)}return{bones:e,ids:t,bind:i}},fm=new Map;pm=new Map,mm=new Map;xm=Wt(0,-1,0),QS=Wt(1,1,1)});function Fl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=wm(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let w=0;w<a[h].length;++w)d.push(a[h][w][u]);let m=wm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function wm(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Qn:h.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new fi(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let w=h.getComponent(u,m);o.setComponent(u+f,m,w)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var Hv,nM,Ff=Zn(()=>{Zs();Hv=new Float64Array(1),nM=new Int32Array(Hv.buffer)});function Uf(n={}){n.wheel&&!oi.wheel&&(zf=!0),Object.assign(oi,n)}function Am(n,e){if(xi(e-11.3)<.66&&xi(n)>3.92&&xi(n)<15.8&&!(n>4.65&&n<6.88)||n<-17.3&&xi(e+22)<6||n<-5.7&&n>-12.5&&e>-.5&&e<5.5||n<-3.76&&n>-5.38&&xi(e+2)<2.06||n>6.97&&n<12.66&&e>-.9&&e<6.46||n<-14.9&&n>-19&&e<-26.4&&e>-30)return!0;for(let[t,i,r,s,,a]of Tm){let o=n-t,l=e-i;if(xi(o*po(a)-l*Ni(a))<r/2+.18&&xi(l*po(a)+o*Ni(a))<s/2+.18)return!0}return!1}function Em(n,e){if(n>4.75&&n<6.88&&e>5.87&&e<10.3)return Math.min(9,Math.ceil((10.3-e)/.41))*.133;if(n>5.62&&n<7.2&&e>=.02&&e<=5.87)return Math.min(1.197,(n-5.62)*3.47,e*.9);if(e<-25.6&&e>-29.8&&n<-12&&n>-18)return .7}function Rm({scene:n,cam:e,height:t,map:i,smoke:r,flare:s,low:a}){let o=34161,l=()=>(o=o*16807%2147483647)/2147483647,c=new Un;n.add(c);function h(N,G=0,ae=0,E=0,S=0){let k=new Un;return k.position.set(G,ae,E),k.rotation.y=S,N.add(k),k}let f=(N,G,ae={})=>new wn({color:N,...G?{map:i(G)}:{},...ae}),u=f(8805183,"oakwoodplanks"),d=f(12224598,"oakwoodplanks"),m=f(5258033,"oakwoodplanks"),w=f(11378057,"castlebrick01"),x=f(11314586,"rockface03"),g=f(16770748,"roughplaster03"),_=f(14255703,"roofslates02"),M=f(2235160),y=f(5526355,null,{metalness:.43,roughness:.5}),T=f(11374690,"brownleather"),v=f(14995371,"roughplaster03"),p=f(9845797,"roughplaster03"),b=f(11965031,"roughplaster03"),I=f(7437627,"forestground04"),A=new hn({color:16761449});for(let N of[w,x,_,g,u,d])a||(N.bumpMap=N.map,N.bumpScale=.035);function D(N,G,ae,E,S,k){let K=new Gt(G,ae);return N.add(K),K.position.set(E,S,k),K}function R(N,G,ae,E,S,k,K,Z){let re=new ai(k,K,Z);if(G.map){let{uv:se}=re.attributes,j=l(),$=l(),fe=G===u||G===d||G===m?1.64:G===_?2.45:G===w?3.8:2.6;for(let Me=0;Me<24;Me++){let U=Me<8?Z:k,ne=Me>=8&&Me<16?Z:K,he=se.getX(Me)*U/fe,me=se.getY(Me)*ne/fe;ne>U&&(G===u||G===d||G===m)&&([he,me]=[me,he]),se.setXY(Me,j+he,$+me)}}return D(N,re,G,ae,E,S)}function P(N,G,ae,E,S,k,K,Z=k,re=12){return D(N,new Ri(k,Z,K,re),G,ae,E,S)}function F(N,G,ae,E,S,k=S,K=!1){let Z=new X(...E).sub(new X(...ae)),re=Z.length(),se=K?P(N,G,...ae,S/2,re,S/2,7):R(N,G,...ae,S,re,k);return se.position.addScaledVector(Z,.5),se.quaternion.setFromUnitVectors(new X(0,1,0),Z.normalize()),se}function O(N,G,ae,E,S,k,K){return D(N,new Ci(k,K,5,20),G,ae,E,S)}function H(N){N.updateWorldMatrix(!0,!0);let G=N.matrixWorld.clone().invert(),ae=new Map;N.traverse(E=>{if(!E.isMesh)return;let S=ae.get(E.material)||[],k=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone();k.applyMatrix4(G.clone().multiply(E.matrixWorld)),S.push(k),ae.set(E.material,S)}),N.clear();for(let[E,S]of ae){let k=D(N,Fl(S),E,0,0,0);k.castShadow=k.receiveShadow=!0}return N}function q(N,G,ae,E,S=1){let k=h(N,G,ae,E,l()*6);k.scale.setScalar(S),P(k,d,0,.24,0,.36,.48,.31,14),P(k,d,0,.72,0,.31,.48,.36,14);for(let K of[.07,.34,.64,.89])P(k,y,0,K,0,.369-.099*xi(K-.48),.06,.369-.099*xi(K-.48),14);P(k,m,0,.961,0,.28,.02)}function ie(N,G,ae,E,S=1){let k=h(N,G,ae,E,l()*.12);k.scale.setScalar(S),R(k,u,0,.4,0,1.05,.8,.82);for(let K of Xt){for(let Z of[.07,.75])R(k,d,0,Z,.43*K,1.16,.11,.07);for(let Z of Xt)R(k,d,Z*.51,.42,.43*K,.1,.76,.09);F(k,d,[-.42,.12,.445*K],[.42,.7,.445*K],.1,.05)}}function L(N,G,ae,E,S=1,k=!0){for(let K of Xt)R(N,m,G*K/2,ae/2,E,.2,ae,.21);for(let K=1;K<=S;K++){let Z=ae*K/S,re=Z-ae/S*.5;R(N,u,0,Z-.05,E,G+.14,.21,.23);let se=Math.max(2,Math.round(G/1.53));for(let j=0;j<se;j++){let $=G*((j+.5)/se-.5);if(R(N,u,$-G/(2*se),re,E,.13,ae/S,.17),j%2===0&&k){R(N,m,$,re,E+.033,.83,1.41,.2),R(N,M,$,re,E+.162,.67,1.24,.042);for(let fe of[-1,0,1])R(N,u,$,re+.32*fe,E+.19,.73,.041,.046);R(N,u,$,re,E+.196,.048,1.3,.063),R(N,d,$,re-.67,E+.13,1.04,.1,.36)}else j%2===1&&F(N,u,[$-G/(2*se)+.05,re-ae/S*.45,E],[$+G/(2*se)-.05,Z-.15,E],.13,.14)}}}function B(N,G,ae,E,S,k=!0){let K=Math.atan2(S,G/2),Z=Math.hypot(G/2,S);for(let re of Xt){if(R(N,_,re*G*.25,E+S*.5,0,Z+.65,.18,ae+.8).rotation.z=-re*K,R(N,m,re*(G*.5+.2),E-.23,0,.14,.23,ae+.89),k)for(let se=0;se<Math.floor(Z*2.7);se++){let j=se*.37+.17;R(N,_,re*(j*po(K)),E+S-j*Ni(K)+.11,0,.09,.04,ae+.78).rotation.z=-re*K}for(let se of Xt)R(N,u,G*.25*re,E+S*.5,(ae/2+.42)*se,Z+.72,.24,.14).rotation.z=-re*K}P(N,_,0,E+S+.09,0,.145,ae+1.05).rotation.x=Ft/2}function Q(N,G,ae,E,S,k,K,Z=0,re=!0){let se=h(N,G,ae,E,Z),j=S*(.4+l()*.16);R(se,w,0,.35,0,S,3.8,k),R(se,g,0,(K+1.96)/2,0,S+.12,K-1.96,k+.12);for(let $ of Xt){let fe=h(se,0,0,$*k*.5,$===1?0:Ft);if(L(fe,S,K,.12,Math.max(1,Math.round(K/2.5)),re&&$===1),re&&$===1){R(fe,m,.31,.99,.25,1.22,2.1,.15);for(let ne of[.33,1.5])R(fe,y,.31,ne,.34,.92,.07,.07);R(fe,w,.3,.03,.35,1.65,.18,.77)}let Me=new Ht;Me.setAttribute("position",new it([-S/2,K,.045,S/2,K,.045,0,K+j,.045],3)),Me.setAttribute("uv",new it([0,0,2,0,1,1],2)),Me.computeVertexNormals(),D(fe,Me,g,0,0,0);for(let ne=-2;ne<3;ne++)R(fe,m,ne*S/6,K+j*(.5-xi(ne)/6),.128,.14,j*(1-xi(ne)/3),.15);let U=h(se,S*.5*$,0,0,$*Ft/2);L(U,k,K,.1,Math.max(1,Math.round(K/2.5)),re)}return B(se,S,k,K,j,re),R(se,w,S*.21,K+j*.6,-.65,.81,j+.9,.86),R(se,x,S*.21,K+j*1.1+.45,-.65,.99,.18,1.01),se}function le(N,G,ae,E,S,k){for(let K=0;K<22;K++){let Z=(K+.5)*Ft/22;R(N,K%4?x:w,G+(S+k/2)*po(Z),ae+(S+k/2)*Ni(Z),E,k,Ft*(S+k*.58)/22,.63).rotation.z=Z}}function De(N,G,ae,E,S=1){let k=h(N,G,ae,E);k.scale.setScalar(S),P(k,v,0,.32,0,.32,1.15,.32,17).rotation.z=Ft/2;for(let K of Xt)P(k,T,.36*K,.32,0,.33,.06,.33,18).rotation.z=Ft/2;for(let K=0;K<4;K++)O(k,b,.578,.32,0,.065+.066*K,.012).rotation.y=Ft/2}function ee(N,G,ae,E,S,k){let K=h(N,G,ae,E);for(let Z=0;Z<28;Z++){let re=h(K);re.rotation.x=2*Ft*Z/28,R(re,Z%3===0?d:u,0,S-.11,0,k,.31,.13).rotation.x=.12,R(re,m,0,S-.265,0,k,.095,S*.232);for(let se of Xt)R(re,u,se*k*.48,S-.18,0,.136,.36,S*.23),R(re,y,se*k*.56,S-.035,0,.044,.045,S*.23),Z%2===0&&(P(re,y,se*(k*.5+.063),S-.17,0,.045,.089,.045,7).rotation.z=Ft/2)}for(let Z=0;Z<10;Z++){let re=h(K);re.rotation.x=Z*Ft/5;for(let se of Xt)R(re,d,se*k*.33,S*.46,0,.139,S*.88,.18)}P(K,m,0,0,0,.31,k+.68).rotation.z=Ft/2;for(let Z of Xt)P(K,y,Z*(k*.5+.26),0,0,.33,.124).rotation.z=Ft/2;return K}let oe=h(c,-8.12,.03,2.4,Ft/2);R(oe,w,0,-.25,0,6.08,.55,5.3),R(oe,w,0,1.58,-2.16,6.12,3.8,.46);for(let N of Xt){for(let G of[-2.08,.28,2.23])R(oe,u,N*2.9,1.61,G,.28,3.48,.28),R(oe,x,N*2.9,.2,G,.48,.46,.49),F(oe,d,[N*2.9,2.1,G],[N*1.93,3.13,G],.17,.2);R(oe,u,N*2.95,3.19,0,.24,.31,5.8);for(let G=0;G<7;G++){let ae=-2.7+G*.9;F(oe,u,[0,4.76,ae],[N*3.1,3.12,ae],.18,.16)}}R(oe,u,0,3.09,2.46,6.33,.23,.22);for(let N of[-1,0,1])R(oe,u,N,3.64,2.44,.15,1.53-xi(N)*.63,.18);B(oe,6.31,5.7,3.36,1.69),R(oe,w,.03,3.55,-.49,1.32,5.94,1.15),R(oe,x,0,6.55,-.5,1.55,.19,1.34);for(let N of Xt)R(oe,x,N*.96,1.44,.46,.46,1.6,1.47);R(oe,w,0,.35,.79,2.56,.86,1.81),R(oe,y,0,.76,.98,2.66,.15,1.7),R(oe,w,0,2.72,.26,2.43,1.21,1.76),R(oe,M,0,1.42,.3,1.62,1.2,.26),le(oe,0,1.61,1.19,.76,.43);for(let N=0;N<27;N++)R(oe,N%3?A:p,l()*1.14-.57,.86+l()*.16,.54+l()*.69,.21,.23,.21).rotation.z=l()*3;P(oe,m,-2,.39,2.88,.337,.82,.39),R(oe,y,-2,.93,2.88,.65,.14,.42),R(oe,y,-2,1.07,2.88,.37,.31,.32),R(oe,y,-2,1.22,2.88,.82,.12,.43),P(oe,y,-1.47,1.22,2.88,.016,.41,.154,8).rotation.z=-Ft/2,q(oe,1.98,.02,2.47,.97),ie(oe,-1.92,.025,1.03);for(let N=0;N<7;N++){let G=-2.39+N*.15;R(oe,y,G,.99,1.03,.067,1.66+l()*.41,.07).rotation.x=.15}H(oe);let be=new Pr(16742434,15,4.8);be.position.set(-6.48,1.34,2.31),c.add(be);let ze=s(c,-6.69,1.28,2.36,1.34,16750136),ge=H(ee(c,-4.63,2.1,-2,2.24,1.13));ge.rotation.y=-.34;let Le=h(c);P(Le,m,-6.25,1.86,-2,.19,5.62).rotation.z=Ft/2,R(Le,u,-5.65,1.1,-2,.33,2.53,.39);for(let N of[-5.13,-3.69]){R(Le,w,N,-.18,-.21,.39,.62,9.23);for(let G=0;G<13;G++)R(Le,G%4?x:w,N,.122+l()*.04,-4.8+.76*G,.4,.18,.73)}R(Le,f(3363162,null,{roughness:.27}),-4.41,.039,-.21,1.15,.06,9.5);for(let N=0;N<4;N++)R(Le,u,-4.41,.2,2.72+N*.31,1.88,.12,.29);for(let N of[-4.6,-2.5,-.4,1.7])R(Le,m,-3.67,.67,N,.14,1.11,.14);R(Le,d,-3.67,1.13,-1.45,.124,.13,6.7);for(let N=0;N<3;N++)R(Le,y,-3.65,1.26,-4.61+N*2.1,.12,.35,.14),R(Le,N===1?T:p,-3.45,1.44,-4.61+N*2.1,.53,.087,.102).rotation.z=.22;let wt=[[-4.43,4.34,-2.22],[-4.43,4.53,-5.8],[-8.23,4.68,-7.2],[-13.65,5.3,-13.6],[-20.82,6.7,-16.3],[-22.21,7.8,-26]];for(let N=1;N<wt.length;N++){let G=wt[N-1],ae=wt[N],E=Math.atan2(ae[0]-G[0],ae[2]-G[2]),S=Math.hypot(ae[0]-G[0],ae[2]-G[2]),k=h(Le,...G,E),K=Math.atan2(ae[1]-G[1],S),Z=h(k);Z.rotation.x=-K,R(Z,m,0,-.2,S/2,1.02,.16,S+.46);for(let se of Xt)R(Z,u,.46*se,.04,S/2,.13,.48,S+.61);let re=Math.ceil(S/2.95);for(let se=0;se<re;se++){let j=S*(se+1)/re,$=(ae[1]-G[1])*(se+1)/re;R(k,d,0,$-.33,j,1.47,.23,.19);for(let fe of Xt)R(k,m,fe*.58,$-2.85,j,.18,5.57,.18),F(k,u,[fe*.58,$-1.6,j],[fe*.58,$-.32,j-.99],.14)}}H(Le);let ke=h(c,-4.42,4.31,-1.91);for(let N=0;N<16;N++){let G=2.8+l()*1.43;F(ke,N%4?f(9218731):v,[l()*.66-.33,0,0],[l()*.86-.43,-G,1.94],.013+l()*.039)}H(ke);let at=h(c,-5.75,1.1,1.23);R(at,u,.49,0,0,1.73,.12,.12),R(at,y,1.31,-.015,0,.28,.46,.23),H(at);let Ce=h(c,9.92,0,2.71,-Ft/2);R(Ce,w,0,.46,0,6.78,1.51,5.85),R(Ce,m,0,2.76,-1.33,6.52,3.12,2.75);for(let N of Xt){R(Ce,u,N*3.22,2.71,1.55,.3,3.21,3.1),R(Ce,g,N*2.11,2.68,2.91,2.44,3.14,.28);for(let G of[-1,1])R(Ce,u,N*2.11+G*1.12,2.71,3.07,.2,3.21,.22);R(Ce,m,N*2.2,2.78,3.09,.98,1.3,.13);for(let G of[-1,0,1])R(Ce,d,N*2.2,2.78+G*.33,3.17,.92,.047,.05);R(Ce,u,N*2.2,2.8,3.17,.06,1.23,.07)}R(Ce,g,0,6.48,0,7.01,4.65,6.29);for(let N of Xt){L(h(Ce,0,4,3.17*N,N===1?0:Ft),6.87,4.81,0,2),L(h(Ce,3.55*N,4,0,N*Ft/2),6.39,4.81,0,2);let G=new Ht;G.setAttribute("position",new it([-3.53,8.75,0,3.53,8.75,0,0,11.67,0],3)),G.setAttribute("uv",new it([0,0,2,0,1,1],2)),G.computeVertexNormals(),D(Ce,G,g,0,0,N*3.17).rotation.y=N===1?0:Ft}B(Ce,7.24,6.77,8.91,2.85),R(Ce,u,0,4.08,3.7,6.97,.25,1.69);for(let N=0;N<12;N++){let G=N*.595-3.267;R(Ce,m,G,3.925,3.75,.16,.28,2.11),R(Ce,u,G,4.61,4.42,.11,1.04,.11)}R(Ce,d,0,5.06,4.41,6.96,.122,.16);for(let N=0;N<4;N++)R(Ce,N%2?v:b,2.3-.46*N,4.52,4.57,.46,1+l()*.65,.08);R(Ce,m,-1.07,6.87,4.82,.35,.36,4.83),F(Ce,u,[-1.07,5.29,3.38],[-1.07,6.84,5.65],.27);for(let N of[6.9,4.8,3.73])R(Ce,y,-1.07,6.87,N,.395,.4,.12);for(let N of Xt)P(Ce,y,-1.07+N*.123,6.32,6.88,.029,.97);R(Ce,p,-1.07,5.72,6.88,.39,.5,.34),P(Ce,y,-1.07,5.3,6.88,.051,.47),O(Ce,y,-1.07,4.96,6.88,.18,.045).rotation.y=Ft/2;for(let N=0;N<9;N++)R(Ce,w,6.67-N*.41,.0665*N,4.12,.42,.133*(N+1),2.13),R(Ce,x,6.67-N*.41,.133*(N+1),4.12,.44,.066,2.23);R(Ce,w,.59,.56,3.62,6.34,1.23,1.42);for(let N=0;N<5;N++){let G=h(Ce,2-N*.94,1.2,3.4);De(G,0,0,0,.83)}for(let N=0;N<8;N++){let G=2.7-N*.78;R(Ce,y,G,3.54,3.42,.055,.17,.14),N!==5&&R(Ce,N%3?b:v,G,3.03,3.42,.56,1.04,.112)}R(Ce,u,0,3.62,3.39,6.08,.089,.092),R(Ce,u,1.98,.99,5.85,1.79,.15,.65);for(let N of Xt)for(let G of Xt)R(Ce,m,1.98+.69*N,.47,5.85+.22*G,.094,.95,.1);De(Ce,1.97,1.045,5.82,.83);for(let N=0;N<3;N++)R(Ce,N%2?p:b,2.04,1.14-.1*N,6.13+N*.04,.75,.3,.04);q(Ce,4.57,0,2.34),H(Ce);let tt=h(c,6.96,1.22,1.89);R(tt,u,0,1.34,.83,.15,2.7,1.73);for(let N of[.23,2.35])R(tt,y,-.09,N,.83,.085,.134,1.66);H(tt);let Tt=h(c,0,-.015,11.3);for(let N of Xt){for(let G=0;G<11;G++)R(Tt,G%4?x:w,4.35*N,.16+.32*G,0,1.26+l()*.12,.304,1.44+l()*.14);if(R(Tt,m,N*3.71,1.72,-.38,.29,3.8,.26),N===-1)R(Tt,w,-9,2.18,0,8.65,5.46,1.13);else{R(Tt,w,10.73,2.18,0,7.44,5.46,1.13),R(Tt,u,5.83,3.31,0,2.49,.33,1.13);for(let G of Xt)R(Tt,m,5.83+G*.96,1.55,0,.2,3.21,1)}for(let G=0;G<16;G++){let ae=3.86*N*po((G+.5)*Ft/32),E=2.91+2.42*Ni((G+.5)*Ft/32);R(Tt,x,ae,E,0,.64,.44,1.52).rotation.z=N*(G+.5)*Ft/32,R(Tt,m,ae*.91,E-.29,.54,.42,.49,.35).rotation.z=N*(G+.5)*Ft/32}for(let G=4.3;G<13;G+=1.38)R(Tt,x,G*N,5.43,0,.84,1.25,1.26)}R(Tt,w,0,5.75,0,14.18,1.86,1.45),R(Tt,m,0,4.81,0,8.13,.37,1.66);for(let N=-9;N<=9;N++){let G=4.6-.017*N*N;R(Tt,u,.385*N,(G+5.23)/2,.28,.13,5.23-G,.21),P(Tt,y,.385*N,G-.16,.28,.145,.43,.015,4)}H(Tt);let _t=h(c,0,0,15);for(let N of Xt){for(let G of[-1.12,2.7])P(_t,m,N*1.82,1.75,G,.075,3.57,.097),F(_t,T,[N*1.82,3.54,G],[N*2.35,.04,G+.6],.044,.045,!0);R(_t,u,N*1.85,3.52,.8,.128,.16,4.03)}R(_t,w,-2,-.13,-1.23,1.53,.28,1.38);for(let N=0;N<12;N++)R(_t,y,-2.62+N*.113,.026,-1.23,.084,.066,1.25);for(let N of Xt)R(_t,y,-2,.04,-1.23+N*.42,1.32,.08,.063);R(_t,u,1.72,.76,-1.11,.22,1.63,.24);for(let N=0;N<5;N++)O(_t,T,1.72,1.26+N*.05,-1.11,.18,.033).rotation.x=Ft/2;for(let N=0;N<3;N++)ie(_t,-3.3,.04,.65+N*.9,.88);q(_t,2.7,.1,.78),H(_t);let Ue=h(c,0,3.56,13.86),gt=h(c,0,3.52,13.8);for(let N of Xt)R(gt,v,N*.94,.11,1.9,1.96,.07,4.06).rotation.z=-N*.1;for(let N=0;N<22;N++){let G=(N-10.5)*.177,ae=1.008+xi(G)*.24+.075*po(N*2.24);R(Ue,N%4?b:v,G,-ae/2,.055*Ni(N),.197,ae,.11)}H(gt),H(Ue);let nn=h(c,-2.52,.07,13.8);ie(nn,0,0,0,.98),H(nn);let zt=h(c,3,.06,13.46);De(zt,0,0,0),H(zt);let rn=h(c,-2,.1,13.12);R(rn,d,0,0,0,.63,.089,.29),P(rn,A,.08,.059,0,.118,.043),R(rn,f(5538744),-.17,.057,0,.045,.045,.32),H(rn);let fn=h(c);for(let[N,G,ae,E,S,k]of Tm)Q(fn,N,t(N,G)-.1,G,ae,E,S,k);for(let N of Xt)for(let G=0;G<7;G++){let ae=-7-G*5.4,E=N*(17+l()*3);N<0&&ae<-13&&ae>-32||Q(fn,E,t(E,ae)-.48,ae,4.7,4.2,3.6+l()*2.2,-N*(.5+l()*.85),!1)}for(let N of[-16,-7,4,13])Q(fn,N,t(N,-48.3),-48.3,5.7,5.3,4+l()*2.6,.37,!1);for(let[N,G,ae]of[[0,-45.47,6.6],[14,-36.92,4]]){let E=h(fn,N,t(N,G-1)-.37,G);R(E,w,0,1.31,0,ae,5.25,3.4),R(E,M,0,1.12,1.77,2.69,2.98,.22),R(E,u,0,1.12,1.94,2.48,2.76,.14);for(let S of Xt)R(E,x,S*1.42,.84,1.96,.37,2.73,.54);for(let S of[.1,1.86])R(E,y,0,S,2.04,2.62,.12,.08);le(E,0,2.21,1.94,1.23,.38),B(E,ae,3.77,4.16,2.57)}H(fn);let cn=h(c,-18.48,.67,-27.76,1.21);Q(cn,0,-.11,0,5.67,4.88,3.42,.09),ee(cn,-2.34,1.11,3.08,1.69,.67).rotation.y=-Ft/2,R(cn,p,1.37,1.89,2.79,.73,1.9,.05),H(cn);let W=h(c);for(let N=0;N<21;N++)R(W,N%3?u:d,-16.63+N*.31,.614,-27.64,.286,.15,1.87);for(let N of Xt){R(W,m,-13.7,.46,-27.64+N*.74,6.42,.19,.19);for(let G=0;G<5;G++)P(W,m,-16.28+G*1.23,.38,-27.64+N*.74,.079,2.35,.1);R(W,d,-13.8,1.39,-27.64+N*.74,5.08,.14,.12)}H(W);let vn=[];for(let[N,G,ae]of[[-8.52,6.54,2.4],[10,7.2,-10],[-18,6,-28],[-11,7,-9]])for(let E=0;E<8;E++){let S=new Us(new cs({map:r,depthWrite:!1,transparent:!0,color:12305862}));c.add(S),vn.push({o:S,x:N,y:G,z:ae,id:E*.125})}let Pt=-1e4,nt=0,pe=0;return function(G){let ae=mu(.17,pu(0,G-pe));pe=G,zf&&(Pt=G,zf=!1);let E=G-Pt,S=mu(1,pu(0,E/3.5));oi.permanent?ge.rotation.x+=ae*.46:E<3.6&&(ge.rotation.x=Ft*1.41*S*S*(3-2*S)),at.rotation.z=oi.permanent?.46*pu(0,Ni(G*3)):.57*pu(0,Ni(mu(1,S*1.5)*Ft)),ke.visible=oi.permanent||E<3.15,ke.scale.y=oi.permanent?1:mu(1,E*2),nt+=((oi.coverOpen?1:0)-nt)*(1-Math.exp(-ae*5.5));let k=e.position.z>13.3&&e.position.z<19.97&&xi(e.position.x)<3;Ue.visible=gt.visible=!k,Ue.scale.y=1-nt*.89,nn.position.x=oi.drained?-3.24:-2.52,zt.visible=!oi.carried,oi.delivered?(zt.visible=!0,zt.position.set(6.26,1.28,1.08)):zt.position.set(3,.06,13.46),rn.visible=!!oi.drained&&!oi.carried&&!oi.delivered,tt.rotation.y=oi.doorOpen?-1.42:0,be.intensity=7+1.3*Ni(G*13)+1.2*Ni(G*23.1),ze.material.opacity=.61+.093*Ni(G*16);for(let{o:K,x:Z,y:re,z:se,id:j}of vn){let $=(G*.18+j)%1;K.position.set(Z+$*$*1.42,re+$*3.85,se+$*.44+.23*Ni(G+j*9)),K.scale.setScalar(.85+$*2.58),K.material.opacity=.21*Ni($*Ft)}}}function Cm(){return oi.lowWater?-.31:0}var Ni,po,Ft,xi,pu,mu,Xt,oi,zf,Tm,kf=Zn(()=>{Zs();Ff();({sin:Ni,cos:po,PI:Ft,abs:xi,max:pu,min:mu}=Math),Xt=[-1,1],oi={coverOpen:!1,drained:!1,carried:!1,delivered:!1,doorOpen:!1,wheel:!1,permanent:!1,lowWater:!1},zf=!1;Tm=[[11,-10,5.6,5.65,5.2,-.8],[-11.4,-9,6.1,5,4.05,.8],[10.5,-18.5,5.1,5,4,-.23],[8.6,15,4.2,5.1,5,-1.23],[-10,16,5.3,6.3,3.8,1.87],[9.4,-43,6.4,5,6.5,-.4],[-10.8,-42.9,5.2,5.4,4,.27]]});function Gv(){if(window.loadStage?.("Grafik wird vorbereitet"),sessionStorage.flat!=="1")try{return new nu({antialias:!1})}catch(n){console.warn("WebGL 2 nicht verf\xFCgbar",n)}return document.body.classList.add("flat"),{domElement:document.createElement("canvas"),shadowMap:{},getContext:()=>null,setPixelRatio(){},setSize(n,e){this.domElement.width=n,this.domElement.height=e},render(){}}}function Qs(n){let e=["Auto","Performance","Balanced","High"],t=localStorage.quality||"Auto";return n&&(t=e[(e.indexOf(t)+1)%e.length],localStorage.quality=t,Hl(),an.shadowMap.enabled=t==="High"||t==="Auto"&&!_i,an.shadowMap.needsUpdate=!0),t}function Dm(){xu<=.55||(xu=Math.max(.55,xu-.15),an.shadowMap.enabled=!1,Hl())}function Hl(){xn.aspect=innerWidth/innerHeight,xn.updateProjectionMatrix(),an.setPixelRatio({Performance:Math.min(.55,Math.sqrt(51e4/(innerWidth*innerHeight))),Balanced:.85,High:Math.min(devicePixelRatio,1.5)}[Qs()]??xu*(_i?.72:Math.min(devicePixelRatio,1,Math.sqrt(23e5/(innerWidth*innerHeight))))),an.setSize(innerWidth,innerHeight)}function de(){return Bf=Bf*16807%2147483647,Bf/2147483647}function xr(n){return(2.6*Qe(n*.154)+1.4*Qe(n*.32))*gr.smoothstep(-1,13,-n)}function kl(n,e){return Math.hypot((n+16)/7,(e+22)/8)}function En(n,e,t=!1){if(!ea&&!t){let s=Em(n,e);if(s!==void 0)return s}let i=Vv(n,e);if(ea||kt)return i;let r=kl(n,e);return!t&&Math.abs(e+19)<1&&n<-8.2&&n>-13.2?.445:gr.lerp(-.98+Math.min(1,r)*.38,i,gr.smoothstep(r,.87,1.18))}function Vv(n,e){if(ea)return 0;if(e>=-5.3&&e<21&&tn(n)<13)return .012*Qe(n*2+e)+.009*on(e*2.7);if(!kt){let i=gr.smoothstep(tn(n-xr(e)),2,10);return .16*Qe(e*.49)+.11*Qe(e*.85+n*.59)+i*(.56*on(n*.63+e*.32)+.28*Qe(e*.87))+zl(0,tn(n)-11)*.54+zl(0,-e-39)*.43}n=Math.round(n),e=Math.round(e);let t=zl(0,tn(n)-5);return Math.round((Lm(1,t/4)*(.5*Qe(e*.48+n*.25)+.43*on(n*.85))+zl(0,tn(n)-11)*.38+zl(0,-e-39)*.43)*3)/3}function Yr(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let r=new tl(i);return r.colorSpace=Hn,r.wrapS=r.wrapT=Wr,r.repeat.set(t,t),r.anisotropy=1,r}function Ji(n,e=1,t=!1){let i=n+e+t;if(Of.has(i))return Of.get(i);let r=Wv.load(n+".webp",()=>{if(_i&&r.image.width>512){let s=document.createElement("canvas");s.width=512,s.height=Math.round(512*r.image.height/r.image.width),s.getContext("2d").drawImage(r.image,0,0,s.width,s.height),r.image=s,r.needsUpdate=!0}an.shadowMap.needsUpdate=!0});return r.colorSpace=t?mr:Hn,r.wrapS=r.wrapT=Wr,r.repeat.set(e,e),r.anisotropy=_i?2:6,Of.set(i,r),r}function ra(n,e,t=1,i=.045){let r=Ji(n,t);return new wn({map:r,color:e,bumpMap:_i?null:r,bumpScale:i,roughness:.89})}function qv(){let n=new dr(112,112,_i?144:256,_i?144:256).rotateX(-Fi/2),e=n.attributes.position,t=[];for(let g=0;g<e.count;g++){let _=e.getX(g),M=e.getZ(g),y=tn(_-xr(M));e.setY(g,En(_,M,!0));let T=gr.smoothstep(Lm(y-(M>-6?1.9:0),M<-13&&M>-32&&_<-4?tn(_+7.5+.24*Qe(M))+.84:100)+de()*.65+.22*Qe(M*1.6),1.55,3.35),v=.8+.22*de()+.17*Qe(_*.78+on(M*.8))+.09*Qe(M*1.22);for(let b of[-1,1])v*=1-.56*Math.exp(-((_-b*4.85)**2+(M-3.8)**2)*.6),v*=1-.62*Math.exp(-((_-b*9)**2+(M+10)**2)*.066);let p=(b,I,A,D,R)=>{v*=1-R*Math.exp(-((_-b)**2/A+(M-I)**2/D))};p(0,11.44,42,1.94,.76),p(-1.3,15,12,5,.45),p(-5,1.48,4.3,28,.86),p(-4.22,-1.7,1.2,5,.68),p(5.3,3.8,4,22,.86),p(5.3,8.12,3,3,.75),M>-6&&M<17&&_<-3.76&&_>-5.11&&M<4.2&&e.setY(g,-.23),t.push(T,gr.smoothstep(tn(_),10,16),v)}n.setAttribute("color",new it(t,3)),n.computeVertexNormals();let i=Ji("brownmudrocks01",33),r=new wn({map:i,vertexColors:!0,bumpMap:_i?null:i,bumpScale:.061});for(let g of["forestground04","mossycobblestone","rockface03"])Ji(g);r.onBeforeCompile=g=>{g.vertexShader=`varying vec3 wp;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;`),g.uniforms.leaves={value:Ji("forestground04")},g.uniforms.paving={value:Ji("mossycobblestone")},g.uniforms.cliff={value:Ji("rockface03")},g.fragmentShader=`varying vec3 wp;uniform sampler2D leaves,paving,cliff;
`+g.fragmentShader.replace("#include <color_fragment>",`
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
 diffuseColor.rgb=mix(mix(path,lawn,vColor.r),texture2D(cliff,vMapUv*.65).rgb*.66,vColor.g)*vColor.b;`)};let s=Yt(rt,n,r,0,0,0);s.castShadow=!1;let a=new al(1,1),o=a.attributes.position;for(let g=0;g<o.count;g++){let _=o.getX(g),M=o.getY(g),y=o.getZ(g),T=1+.14*Qe(_*11+M*32+y*13);o.setXYZ(g,_*T,M*T,y*T)}a.computeVertexNormals();for(let g=0;g<240;g++){let _=(g%2?1:-1)*(12.7+de()*12),M=de()*65-47,y=de()*3+1;kl(_,M)<1.46||tn(_)<17||(Yt(Zt,a,ys,_,En(_,M)-.63,M,y,y*(.42+de()),y*.94).rotation.y=de()*6)}for(let g=0;g<670;g++){let _=de()*57-44,M=xr(_)+(de()-.5)*8,y=de()**3*.17+.03;_>-6&&tn(M)<3.1||(Yt(Zt,Um,ys,M,En(M,_)-.016,_,y*1.42,y*.51,y).rotation.y=de()*6)}let l=new hn({map:Ji("twigdiff"),alphaMap:Ji("twigalpha",1,!0),side:sn,alphaTest:.37}),c=new hn({map:Ji("ferndiff"),alphaMap:Ji("fernalpha",1,!0),side:sn,alphaTest:.4});function h(g,_,M){let y=new dr(1,1,1,2).translate(0,.5,0),T=y.attributes.uv;for(let I=0;I<T.count;I++)T.setXY(I,_[0]+T.getX(I)*_[2],_[1]+T.getY(I)*_[3]);let v=new Ya(y,g,M),p=new Pn,b=0;return v.count=0,rt.add(v),(I,A,D,R,P,F,O,H)=>{b>=M||(p.position.set(I,A,D),p.rotation.set(P,R,0,"YXZ"),p.scale.set(F,O,1),p.updateMatrix(),v.setMatrixAt(b,p.matrix),v.setColorAt(b++,new Ye().setScalar(H)),v.count=b)}}let f=h(l,[.293,.223,.348,.38],22e3);for(let g=0;g<(_i?82:205);g++){let _=(g%2?1:-1)*(10.7+de()*27),M=de()*73-55;if(kl(_,M)<1.36||tn(_)<15||tn(M+10)<5&&tn(_)<15)continue;let y=En(_,M)-.52,T=6+de()*10;Ke(Zt,_u,_,y+T*.46,M,.058,T,.27,7);for(let v=0;v<(_i?35:94);v++){let p=v*2.399+g,b=de(),I=.15+.85*b,A=T*(.24-.195*b);f(_,y+T*I,M,p,1.49-I*.86+de()*.48,A*1.65,A*1.51,.11+b*.24+de()*.26)}}let u=Yr(256,g=>{for(let _=0;_<130;_++){let M=de()*6.28,y=98*Math.sqrt(de()),T=128+y*on(M),v=128+y*Qe(M);for(let p=0;p<52;p++)g.fillStyle=["#24311c","#435126","#697932","#3e5223","#72833a","#566b2f"][Math.floor(de()*6)],g.beginPath(),g.ellipse(T+de()*43-22,v+de()*43-22,de()*4+2,2.4,M+de(),0,6.3),g.fill()}}),d=h(new hn({map:u,side:sn,alphaTest:.47}),[0,0,1,1],3900);for(let[g,_,M]of[[-19,-13,7],[-14,-32,7],[-15,-14,8],[-22,-29,11],[-8,-31,6],[9,-21,8],[12,-24,8],[9,-36,10],[13,3,7],[-14,3,9],[-12,21,8],[16,20,7],[13,-16,8],[-10,-5,9],[13,-4,9]]){let y=En(g,_);Ke(Zt,_u,g,y+M*.38,_,.17,M*.85,.48,9);for(let T=0;T<8;T++){let v=T*2.39,p=It(Zt,g,y+M*.44+de()*M*.21,_);p.rotation.y=v,Ke(p,_u,0,1,1,.064,3,.18).rotation.x=.78;let b=g+Qe(v)*2.1,I=_+on(v)*2.1;for(let A=0;A<23;A++){let D=1.53+de()*1.83;d(b+de()*2-1,p.position.y+.1+de()*2,I+de()*2-1,de()*6.28,de()*1.5,D,D,.19+de()*.58)}}}let m=h(c,[.059,.02,.19,.945],7e3);for(let g=0;g<(_i?170:640);g++){let _=de()*57-42,M=xr(_)+(g%2?1:-1)*(2.18+de()*8),y=En(M,_);if(_>-5&&tn(M)<9.1||kl(M,_)<1.02||tn(_+19)<1.5&&M<-8||M<-11&&tn(_+27.5)<2.1)continue;let T=.33+de()*.86;for(let v=0;v<10;v++)m(M,y-.04,_,v*2.4+g,.35+de()*.99,T*.37,T*(.48+de()*.65),.37+de()*.76)}let w=Yr(128,g=>{for(let _=0;_<76;_++){let M=de()*128,y=de()*94;g.fillStyle=["#7b8231","#394d28","#a9a750","#989244"][_%4],g.beginPath(),g.moveTo(M,128),g.lineTo(M+de()*41-20,25+y),g.lineTo(M+3,128),g.fill()}}),x=h(new hn({map:w,side:sn,alphaTest:.48}),[0,0,1,1],15e3);for(let g=0;g<(_i?1900:7300);g++){let _=de()*64-44,M=xr(_)+(g%2?1:-1)*(1.79+de()*10),y=En(M,_);if(_>-6&&tn(M)<(_>10.9?3.9:8.7)||kl(M,_)<1.02||tn(_+19)<1.5&&M<-8||M<-11&&tn(_+27.5)<2.1||_<-13&&_>-32&&tn(M+7.5+.24*Qe(_))<1.17)continue;let T=.21+.76*de()**2;for(let v=0;v<2;v++)x(M,y-.06,_,g+v*1.57,.14,T*1.4,T,.49+de()*.79)}}function It(n=rt,e=0,t=0,i=0){let r=new Un;return n.add(r),r.position.set(e,t,i),r}function Kv(n){return n.isMaterial?n:(Hf.has(n)||Hf.set(n,new wn({color:n,roughness:.83})),Hf.get(n))}function Yt(n,e,t,i,r,s,a=1,o=1,l=1){let c=new Gt(e,Kv(t));return n.add(c),c.position.set(i,r,s),c.scale.set(a,o,l),c.castShadow=c.receiveShadow=!0,c}function He(n,e,...t){return Yt(n,zm,e,...t)}function dt(n,e,...t){return Yt(n,Um,e,...t)}function Ke(n,e,t,i,r,s,a,o=s,l=10){return Yt(n,new Ri(s,o,a,l),e,t,i,r)}function Bl(n,e,t,i,r){for(let s=0;s<t;s++)n.fillStyle=de()<.5?"rgba(255,235,195,"+de()*r+")":"rgba(15,9,6,"+de()*r+")",n.beginPath(),n.ellipse(de()*e,de()*e,de()*i,de()*i*.65,de(),0,7),n.fill()}function Yv(n,e,t,i){t*=.48,i*=.8;let r=It(Zt,n,2,e);Ke(r,bs,0,t/2,0,i,t,i*1.18,12);for(let s of[t-1,t,t*.61])Ke(r,4341309,0,s,0,i*1.19,.45,i*1.15,12);if(!kt)Yt(r,js,Xv,0,t+i*1.2,0,i*1.32,i*2.5,i*1.32);else for(let s=0;s<10;s++){let a=(10-s)*.25*i;He(r,s%2?2961474:3619152,0,t+(s+.5)*i*.36,0,a,i*.36,a)}Ke(r,bu,0,t+i*2.31,0,.05,3),He(r,8658201,.78,t+i*2.31+.78,0,1.6,.77,.1);for(let s=0;s<12;s++){let a=It(r);a.rotation.y=s*Fi/6,He(a,6050640,0,t+.5,i*1.07,i*.37,1,.65);for(let o=0;o<3;o++)He(a,o===0&&s%3===0?ta:1381660,0,t-2.7-o*4,i*(1.02+o*.036),.38,1.62,.35)}}function Jv(){let n=(e,t)=>{let i=(r,s)=>Qe(e*r+t*s);return 17+t*5+4*i(6,1.3)+2.5*i(9,.88)+1.55*i(18,1.2)+.75*i(55,.34)+.5*i(103,1.2)+3.6*(1-tn(on(e)))};for(let e=0;e<3;e++){let t=69+e*27,i=370,r=8,s=[],a=[],o=[];for(let u=0;u<=i;u++)for(let d=0;d<r;d++){let m=u/i*2*Fi,w=d/(r-1),x=t*(.83+w*.15)+de()*.83,g=w*n(m,e)+.65*de(),_=new Ye([4216929,5861502,7967141][e]);if(_.multiplyScalar((.81+de()*.27+.15*Qe(m*22+e))*w+.3),s.push(Qe(m)*x,g-1.6,on(m)*x),o.push(_.r,_.g,_.b),u&&d){let M=s.length/3-1;a.push(M,M-r,M-r-1,M,M-r-1,M-1)}}let l=new Ht;l.setAttribute("position",new it(s,3)),l.setAttribute("color",new it(o,3)),l.setIndex(a);let c=new Gt(l,new hn({side:sn,vertexColors:!0,fog:!1}));if(rt.add(c),e>0)continue;let h=[];for(let u=0;u<2e3;u++){let d=u*Fi/1e3,m=60+de()*1.9,w=n(d,e)-3.4+de()*2.2,x=.36+de()*.83,g=m*Qe(d),_=m*on(d);h.push(g-x,w-5,_,g,w+x*2,_,g+x,w-5,_)}let f=new Ht;f.setAttribute("position",new it(h,3)),rt.add(new Gt(f,new hn({side:sn,color:2112050})))}}function ji(n,e,t,i,r,s=16777215){let a=new Us(new cs({map:$v,blending:pl,depthWrite:!1,color:s}));return n.add(a),a.position.set(e,t,i),a.scale.setScalar(r),a}function Gl(n,e){return!ea&&Am(n,e)}function Hm(n){ea||(ey(n),Wf&&(Wf.position.y=-.31+Cm())),Fm.position.copy(xn.position),Bm.forEach((e,t)=>{let i=(n*.93+t*.618)%1;e.position.y=-.28+i*(.65+.65*Math.abs(Qe(t))),e.material.opacity=.044*(1-i)});for(let e of Vf)e.uniforms.time.value=n;if(Xf.position.y=Qe(n*.6)*.52,Xf.position.x=Qe(n*.32)*1.6,jv.forEach((e,t)=>e.intensity=16+Qe(n*9+t)*2),!ea)for(let[e,t]of Qv.entries()){for(let i=0;i<t.count;i++)t.setZ(i,(1.23-t.getY(i))*.063*Qe(n*3+t.getX(i)*8+t.getY(i)+e));t.needsUpdate=!0}Om.forEach((e,t)=>{e.position.set(17*Qe(n*.09+t*.084),12+Qe(t)*1.21,-33+on(n*.09+t)*7),e.children.forEach((i,r)=>i.rotation.z=(r?1:-1)*(.18+.43*Qe(n*6+t)))}),an.render(rt,xn)}function Ol(n,e){let t=Yt(n,new dr(e,e),new hn({map:Yr(64,i=>{let r=i.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#000c"),r.addColorStop(1,"#0000"),i.fillStyle=r,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),0,.073,0);t.rotation.x=-Fi/2,t.castShadow=!1}function sa(n=8920353,e=0,t="000000",i={}){if(!kt)return bm(rt,n,e,t,i,En,Ol);let[r,s,a,o,l,c]=Array.from(t,Number),h=[r,s,a][Math.floor(e/2)],f=[null,4421717,3435949,8402093,13981977],u=[14148589,8906655,6409215,13993215,16759630][h],d=o?f[o]:mo,m=c?f[c]:vs;l&&(n=f[l]);let w=It(),x=It(w),g=[],_=[];Ol(w,1.55);for(let p of[-1,1]){let b=It(x,p*.155,.92,0);g.push(b),kt?(He(b,$i,0,-.23,0,.255,.5,.28),He(b,d,0,-.48,-.02,.261,.23,.26),He(b,m,0,-.69,0,.23,.37,.229)):(Ke(b,$i,0,-.224,0,.14,.5,.114),dt(b,d,0,-.475,-.02,.135,.153,.143),Ke(b,m,0,-.69,0,.111,.42,.092)),He(b,m,0,-.843,-.048,.195,.16,.31);for(let I of[-.54,-.74])Ke(b,c?Dt:mo,0,I,0,.118,.053);if(b=It(x,p*.38,1.51,0),_.push(b),o>=2)for(let I=0;I<o-1;I++)Ke(b,Dt,p*.09,.19,I*.088-.07,.002,.22,.043).rotation.z=-p*.42;Ke(b,vs,0,-.33,0,.11,.58,.082);for(let I=0;I<3;I++){let A=It(b,0,-.07+I*.08,0);A.rotation.z=-p*.18,kt?(He(A,d,0,0,0,.37-I*.037,.13,.42-I*.024),He(A,Dt,0,-.05,0,.381-I*.037,.025,.432-I*.024)):(Ke(A,d,0,0,0,.15-I*.027,.138,.184-I*.016),Ke(A,Dt,0,-.053,0,.188-I*.016,.021))}if(Ke(b,mo,0,-.497,0,.11,.24,.08),Ke(b,Dt,0,-.394,0,.114,.032),dt(b,vs,0,-.67,0,.098,.127,.097),e===0&&p<0){let I=It(b,-.08,-.52,0);I.rotation.z=Math.PI/2,Ke(I,Dt,0,0,0,.445,.087,.445,12),Ke(I,6299683,0,.044,0,.398,.048,.398,12),dt(I,Dt,0,.08,0,.16,.09,.16);for(let A=0;A<10;A++)dt(I,Dt,.34*Qe(A*.628),.075,.34*on(A*.628),.033,.03,.033)}if(e>=4&&p>0){let I=It(b,.05,-.62,0);I.rotation.z=.14,h>1&&Yt(I,new Ci(.24,.022,6,12),Dt,0,1.61,0),h>2&&Yt(I,new Ci(.32,.021,6,8),u,0,1.61,0),Ke(I,Gf,0,.22,0,.037,2.26,.028);for(let A of[.13,1.18,1.33])Ke(I,Dt,0,A,0,.061,.084);for(let A of[-1,1])Ke(I,Dt,A*.095,1.48,0,.014,.45,.042).rotation.z=A*-.46;dt(I,new hn({color:h?u:e===4?16223487:16770950}),0,1.61,0,.112,.19,.112),ji(I,0,1.62,0,.88+h*.21,h?u:e===4?13387007:16766071)}else if((e===2||e===3)&&p>0){let I=It(b,0,-.64,0);I.rotation.z=.31;for(let A of[-1,1])h>1&&dt(I,u,0,A*.82,.23,.065,.09,.065),h>2&&ji(I,0,A*.84,.23,.66,u),Ke(I,vs,0,A*.28,0,.031,.6,.035),Ke(I,h?u:Dt,0,A*.69,.13,.024,.44,.032).rotation.x=.64*A;Ke(I,15658700,0,0,.266,.007,1.72)}else if(e<2&&p>0||e===1){let I=It(b,0,-.68,0);if(I.rotation.x=-.44,I.rotation.z=p*.51,Ke(I,vs,0,0,0,.028,.39),Ke(I,Dt,0,.18,0,.046,.069),He(I,Dt,0,-.16,0,.36,.043,.053),Ke(I,u,0,-.69,0,.066+.012*h,1.04,.008,4),h>0&&dt(I,u,0,-.16,.045,.057,.063,.029),h>1)for(let A of[-1,1])He(I,Dt,A*.175,-.21,0,.059,.18,.056).rotation.z=A*.43;h>2&&ji(I,0,-.27,.046,.74,u)}}kt?He(x,d,0,1.287,0,.607,.596,.399):Ke(x,d,0,1.287,0,.35,.61,.26).scale.z=.705,He(x,n,0,1.31,-.207,.24,.52,.021),He(x,Dt,0,1.365,-.227,.113,.113,.032).rotation.z=Fi/4,Ke(x,vs,0,.91,0,.25,.32,.37).scale.z=.76,Ke(x,bu,0,1.04,0,.292,.142).scale.z=.79;for(let p=0;p<13;p++)dt(x,Dt,.29*on(p*.483),1.04,.226*Qe(p*.483),.022,.022,.021);if(Ke(x,n,0,1.61,0,.216,.139,.31),e>=2){let p=It(x,0,1.8,0);if(!kt)dt(p,n,0,.04,.04,.26,.31,.29),Ke(p,n,0,-.06,0,.197,.26,.284),dt(p,$i,0,.01,-.177,.16,.195,.112),Ke(p,n,0,.19,.09,.04,.32,.231).rotation.x=.46;else{He(p,n,0,.05,.035,.53,.54,.51),He(p,$i,0,.01,-.231,.395,.362,.041);for(let b of[-1,1])He(p,ta,b*.09,.03,-.258,.069,.04,.022);He(p,n,0,.323,.119,.342,.085,.324)}if(e>=4)Ke(x,n,0,.552,0,.26,.85,.408),Ke(x,Dt,0,.181,0,.408,.051,.411),Ke(p,Dt,0,-.176,0,.284,.026,.29);else{let b=It(x,-.215,1.33,.27);b.rotation.z=.31,Ke(b,vs,0,0,0,.121,.81,.083),Ke(b,Dt,0,.39,0,.128,.052);for(let I=0;I<5;I++){let A=It(b,I*.036-.072,.45,.04*on(I));A.rotation.z=(2-I)*.067,Ke(A,Gf,0,.072,0,.011,.44),He(A,14471350,0,.225,0,.032,.11,.015)}}}else if(kt){He(x,mo,0,1.86,0,.502,.49,.48),He(x,$i,0,1.855,-.246,.477,.094,.031),He(x,Dt,0,1.884,0,.054,.465,.538),He(x,Dt,0,1.951,0,.527,.04,.509);for(let p of[-1,1]){He(x,ta,p*.105,1.855,-.266,.071,.032,.02),He(x,d,p*.227,1.78,-.131,.093,.26,.293);for(let b=0;b<3;b++)He(x,$i,p*(.07+b*.045),1.743,-.249,.021,.063,.021)}}else{Yt(x,new Qa(.191,16,12),mo,0,1.837,0,1,1.24,1.09),Ke(x,mo,0,1.785,0,.182,.239,.21,16),Ke(x,Dt,0,1.858,0,.2,.031,.2,16),He(x,$i,0,1.81,-.18,.285,.051,.041),He(x,Dt,0,1.9,0,.033,.23,.424);for(let p of[-1,1])for(let b=0;b<3;b++)He(x,$i,p*(.05+b*.037),1.732,-.186,.016,.06,.02)}let M=It(x,0,1.57,.196),y=new dr(1,1,24,18),T=y.attributes.position;for(let p=0;p<T.count;p++){let b=T.getX(p),I=.5-T.getY(p);T.setXYZ(p,b*(.57+.27*I),-I*(1.18+(.075*de()+.04*Qe(8*b))*I**8),.085+.258*I+.047*on(b*26+I*1.6))}y.computeVertexNormals();let v=Yr(256,(p,b)=>{if(p.fillStyle=new Ye(n).getStyle(),p.fillRect(0,0,b,b),Bl(p,b,18e3,1,.32),p.strokeStyle="#e2bc73",p.lineWidth=3,p.strokeRect(10,-10,236,255),l)for(let I=0;I<l;I++)p.strokeRect(21+7*I,0,214-14*I,236-5*I);p.translate(128,97);for(let I of[-1,1])p.scale(I,1),p.beginPath(),p.moveTo(0,-46),p.lineTo(31,0),p.lineTo(0,54),p.stroke(),p.beginPath(),p.moveTo(0,31),p.lineTo(0,-25),p.lineTo(13,-6),p.lineTo(54,-30),p.lineTo(30,-9),p.lineTo(44,-13),p.lineTo(0,10),p.fillStyle="#efc981",p.fill()});Yt(M,y,new wn({map:v,side:sn,color:16777215}),0,0,0);for(let p of[-1,1]){let b=He(M,vs,.128*p,-.12,.139,.039,.398,.016);b.rotation.z=-p*.85,dt(M,Dt,p*.245,-.02,.132,.047,.047,.036)}return dt(M,Dt,0,-.23,.158,.077,.077,.023),w.animate=(p,b,I)=>{let A=b?Qe(p*11)*.65:0;g[0].rotation.x=A,g[1].rotation.x=-A,_[0].rotation.x=-A*.7,_[1].rotation.x=A*.65+I*2.7,M.rotation.x=-.06-(b?.3:.03)+Qe(p*4)*.027,x.position.y=b?tn(A)*.11:Qe(p*2)*.008,x.rotation.y=I*-.6},w}function ny(n){let e=It(),t=n?2104346:5260606,i=[];Ol(e,1.9),dt(e,t,0,.69,0,.32,.38,.77),dt(e,3550762,0,.8,-.4,.385,.45,.44),dt(e,t,0,1.02,-.68,.275,.27,.325),dt(e,$i,0,.95,-.95,.145,.114,.22);for(let r of[-1,1]){Yt(e,js,t,r*.16,1.263,-.62,.12,.28,.112),dt(e,ta,r*.14,1.066,-.918,.037,.026,.027);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),dt(a,$i,0,-.55,-.03,.084,.093,.122)}}return dt(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function Gm(n){if(!kt)return ny(n);let e=It(),t=n?2104346:5260606,i=[];Ol(e,1.9),He(e,t,0,.68,0,.52,.56,1.29),He(e,3682090,0,.84,-.38,.66,.66,.6),He(e,t,0,1.02,-.68,.499,.48,.51),He(e,10059893,0,.94,-1,.29,.17,.21),He(e,$i,0,1,-1.127,.17,.086,.061);for(let r of[-1,1]){He(e,t,r*.17,1.32,-.63,.127,.218,.14),He(e,ta,r*.14,1.07,-.94,.075,.045,.02);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),dt(a,$i,0,-.55,-.03,.084,.093,.122)}}return dt(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function Vm(n){ea=n,iy.forEach(e=>e.visible=!n),n&&!gu&&(gu=sy()),gu&&(gu.visible=n),rt.background=new Ye(n?856097:16303503),rt.fog=n?new Ga(1513779,.026):ry,an.shadowMap.needsUpdate=!0}function sy(){let n=It(),e=It(n);n.add(new Hs(12177407,7824298,1.26));let t=new hn({color:7986943,fog:!1}),i=new wn({color:6362932,map:Zv}),r=new wn({map:bs.map.clone(),color:10065594});r.map.repeat.set(3,5),r.map.needsUpdate=!0,He(e,r,0,-.24,-18,27,.48,82),He(e,i,0,.01,-19,5,.02,72);for(let o of[-1,1]){He(e,11897435,o*2.35,.03,-19,.09,.02,72);for(let l=12;l>=-53;l-=8){He(e,bs,12*o,6,l,1,16,8);let c=It(e,o*9,0,l);Ke(c,4605530,0,4,0,.65,8,.88);for(let h of[.4,1,6.8,7.6])Ke(c,10323040,0,h,0,1.06,.31,1.03);for(let h=0;h<8;h++){let f=h*.785;Ke(c,6313061,on(f)*.71,4,Qe(f)*.71,.105,7,.13)}for(let h=0;h<12;h++){let f=h*Fi/24;He(c,5327715,-o*9*(1-on(f)),7.8+7*Qe(f),0,1.38,1.46,1.36).rotation.z=o*f}if(He(c,3222592,-o*1.65,1,0,.66,2,.66),Ke(c,Dt,-o*1.65,2.1,0,.57,.53,.27),Yt(c,js,ta,-o*1.65,2.74,0,.36,1.2,.36),ji(n,o*7.35,2.7,l,5.3),l%16===-12||l===4){let h=new Pr(16745016,48,13);h.position.set(6.6*o,3,l),n.add(h)}}}He(e,bs,0,9,-52,26,20,1.1);for(let o=0;o<24;o++){let l=It(e,0,8,-51.24);l.rotation.z=o*Fi/12,He(l,t,0,3.55,0,.13,1.36,.1),He(l,Dt,0,4.36,0,1.2,.21,.21),o%2===0&&He(l,t,0,1.63,0,.085,2,.1)}for(let o of[.69,2.66,4.17])Yt(e,new Ci(o,.077,6,48),t,0,8,-51);for(let o of[-8,-21,-31,-41])Yt(e,new Ci(2.18,.03,5,50),Dt,0,.063,o).rotation.x=Fi/2;ji(n,0,8,-50,13,4492031);let s=new Pr(4229887,480,32);s.position.set(0,7,-46),n.add(s);for(let o=0;o<96;o++){let l=(o%2?1:-1)*(3+de()*3.5),c=8-de()*54;Ke(e,16107142,l,.16,c,.063,.33),dt(e,ta,l,.39,c,.053,.105,.053)}e.updateMatrixWorld(!0);let a=new Map;e.traverse(o=>{if(!o.isMesh)return;let l=a.get(o.material)||[];l.push((o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld)),a.set(o.material,l)});for(let[o,l]of a)Yt(n,Fl(l),o,0,0,0);return n.remove(e),n}function Vl(n,e,t){let i=It(rt,n,En(n,e),e);if(t==="herb")for(let r=0;r<7;r++){let s=It(i);s.rotation.y=r*.9,dt(s,5411425,.15,.25,0,.09,.33,.068).rotation.z=-.49,dt(s,11436781,.27,.54,0,.095,.15,.084)}else if(t==="chest"){He(i,Gf,0,.36,0,1,.65,.64);for(let r of[-1,1])He(i,Dt,r*.36,.36,0,.064,.692,.682);He(i,Dt,0,.46,.344,.14,.18,.04)}else Ke(i,bs,0,.71,0,.24,1.56,.4,6),Ke(i,Dt,0,1.42,0,.39,.093,.37),Yt(i,new Os(.31),new hn({color:9562111}),0,1.93,0,1,1.54,1);return ji(i,0,t==="stone"?2:.71,0,1.91,t==="stone"?6937855:16762727),i}function Wm(n,e){return It(rt,n,En(n,e),e)}function Kf(n,e,t){let{width:i,height:r}=e;if(na){let h=e.getContext("2d");h.clearRect(0,0,i,r),h.textAlign="center",h.fillStyle="#dfbd79",h.font="100px Georgia",h.fillText("\u2694",i/2,r/2),h.font="22px Georgia",h.fillText("Kartenmodus \xB7 2D",i/2,r/2+62),h.font="16px Georgia",h.fillText("3D-Vorschau deaktiviert",i/2,r/2+96);return}Ul||(Ul=new si(i,r,{samples:0}),Ul.texture.colorSpace=Hn);let s=kt?n.clone():Sm(n);s.visible=!0,s.position.set(0,0,0),s.rotation.y=t,vu.add(s);let a=an.getClearAlpha();an.setClearAlpha(0),an.setRenderTarget(Ul),an.render(vu,qf);let o=new Uint8Array(i*r*4);an.readRenderTargetPixels(Ul,0,0,i,r,o),an.setRenderTarget(null),an.setClearAlpha(a),vu.remove(s),s.traverse(h=>{h.isSkinnedMesh&&h.skeleton.dispose()});let l=e.getContext("2d"),c=l.createImageData(i,r);for(let h=0;h<r;h++)c.data.set(o.subarray(h*i*4,(h+1)*i*4),(r-h-1)*i*4);l.putImageData(c,0,0)}function qm(){let n=It(),e=It(n,0,.91,0),t=It(e,0,.15,-.32),i=6108453,r=3159091,s=11162918,a=11831882;Ol(n,1.9),dt(e,i,0,.02,0,.44,.43,.72),dt(e,s,0,.05,-.27,.33,.41,.42),dt(t,s,0,.28,-.14,.18,.46,.18).rotation.x=-.44,dt(t,r,0,.61,-.3,.235,.22,.33),Yt(t,js,a,0,.55,-.72,.18,.5,.16).rotation.x=-1.85,Yt(t,js,3680800,0,.45,-.91,.068,.19,.075).rotation.x=-2.64;let o=[];for(let l of[-1,1]){dt(t,16760130,.198*l,.64,-.4,.046,.048,.045),dt(t,1512207,.228*l,.64,-.416,.018,.028,.021);for(let h=0;h<5;h++)dt(e,h%2?r:4540220,l*(.36-.018*h),.12-.045*h,.12+.12*h,.12,.19,.44).rotation.x=.18,Yt(e,js,h%2?i:r,l*(.06+h*.038),.19,.67,.085,.85,.115).rotation.x=1.28,Yt(t,js,h%2?10959908:s,l*.04,.81-h*.019,-.34+h*.074,.05,.33,.065).rotation.x=.71;let c=It(n,l*.2,.88,0);o.push(c),dt(c,i,0,-.17,-.03,.153,.29,.18),Ke(c,a,0,-.44,.023,.064,.31,.043).rotation.x=-.61,Ke(c,8872757,0,-.697,.047,.045,.32,.034).rotation.x=.39;for(let h=-1;h<=1;h++)dt(c,a,h*.046,-.83,-.1,.034,.037,.153).rotation.y=-h*.32}return n.animate=(l,c)=>{let h=c?Math.sin(11*l):0;e.position.y=.91+.047*Math.abs(h)+.013*Math.sin(l*3),t.rotation.x=.1*Math.sin(l*4)-.19*Math.abs(h),t.rotation.y=.27*Math.sin(l*1.6),o[0].rotation.x=h*.5,o[1].rotation.x=-h*.5},n}var rt,xn,an,na,Qi,kt,Pm,Im,_i,xu,Qe,on,tn,zl,Lm,Fi,Bf,ea,ia,Wv,Of,ys,Xv,Nm,cM,_u,Fm,Zt,Hf,zm,Um,js,Zv,Gf,bu,ta,bs,$v,jv,Qv,km,Bm,Vf,Wf,ey,Om,yu,ty,Xf,mo,Dt,vs,$i,iy,ry,gu,qf,vu,Xm,Ul,Su=Zn(()=>{Mm();kf();kf();Zs();Ff();rt=new Va,xn=new $n(54,1,.08,310),an=Gv();na=!an.isWebGLRenderer;window.loadStage?.(na?"2D-Karte wird vorbereitet":"Rabenpass wird aufgebaut");document.body.prepend(an.domElement);Qi=an.domElement,kt=localStorage.landscape==="blocks",Pm=an.getContext(),Im=Pm?.getExtension("WEBGL_debug_renderer_info"),_i=na||localStorage.quality==="Performance"||Im&&/swiftshader|llvmpipe/i.test(Pm.getParameter(Im.UNMASKED_RENDERER_WEBGL));xu=1;Hl();window.addEventListener("resize",Hl);Qi.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),document.getElementById("lost"))return;let e=document.createElement("dialog");e.id="lost",e.innerHTML="<p>Die Grafikkarte hat die Verbindung verloren.</p><button>Mit reduzierter Grafik neu laden</button>",e.querySelector("button").onclick=()=>{localStorage.quality="Performance",window.leaveGame()},document.body.append(e),e.showModal()});Qi.addEventListener("webglcontextrestored",()=>{document.getElementById("lost")?.remove(),an.shadowMap.needsUpdate=!0,Hl()});({sin:Qe,cos:on,abs:tn,max:zl,min:Lm,PI:Fi}=Math),Bf=123;ea=!1;rt.background=new Ye(16303503);rt.fog=new Ga(kt?14726794:10663112,kt?.014:.0115);ia=new no(16773335,kt?2.7:2.94);ia.position.set(-15,31,14);rt.add(ia,new Hs(kt?16774371:12769022,12234144,kt?1.53:2.21));an.shadowMap.enabled=Qs()==="High"||Qs()==="Auto"&&!_i;an.shadowMap.type=Vs;ia.castShadow=!0;ia.shadow.mapSize.set(1024,1024);Object.assign(ia.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.1,far:105});ia.shadow.normalBias=.035;ia.shadow.bias=-3e-4;an.shadowMap.autoUpdate=!1;an.shadowMap.needsUpdate=!0;Jh.onLoad=()=>{window.assetsReady=!0};Wv=new hl,Of=new Map;ys=ra("rockface03",11054525,1.3),Xv=ra("roofslates02",7889751,2),Nm=ra("oakwoodplanks",5520172),cM=ra("roughplaster03",15590086,2),_u=ra("pinebark",9861476,2);Fm=new Gt(new Qa(235,48,32),new pi({uniforms:{skyMap:{value:Ji("sky",1,!0)}},side:Vn,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D skyMap;
float r(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(12.99,78.233)))*43758.54);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
void main(){
vec3 d=normalize(v);float h=max(d.y,0.);float s=distance(d,normalize(vec3(-.405,.288,-1.)));
vec2 p=d.xz/(h+.09)*2.;float a=.54,c=0.;for(int i=0;i<6;i++){c+=a*n(p);a*=.5;p=p*2.08+4.;}
vec3 col=mix(vec3(1.,.71,.46),vec3(.18,.32,.45),smoothstep(.0,.56,h));
col=mix(col,mix(vec3(1.,.8,.63),vec3(.27,.29,.37),smoothstep(.43,.85,c+h*.38)),smoothstep(.38,.62,c));
col+=vec3(1.,.68,.34)*(.108/(s+.056)+1.-smoothstep(.025,.028,s));vec2 coords=vec2(.65+atan(d.x,-d.z)/6.283,.424+asin(d.y)/3.142);
 vec3 panorama=texture2D(skyMap,coords).rgb;
 gl_FragColor=vec4(mix(mix(vec3(.79,.85,.89),vec3(.27,.53,.81),smoothstep(.0,.35,h)),vec3(.99,.97,.94),smoothstep(.46,.79,c)*.85)+.055*panorama,1.);}`}));rt.add(Fm);Zt=new Un;rt.add(Zt);Hf=new Map;zm=new ai,Um=new ja(1),js=new rl(1,1,8);Zv=Yr(512,(n,e)=>{n.fillStyle="#b8a78d",n.fillRect(0,0,e,e),Bl(n,e,800,28,.2),Bl(n,e,25e3,3,.4),Bl(n,e,6e4,1,.5)},37);if(kt){let t=function(s){let a=new Ya(zm,e,s.length),o=new ct;s.forEach(([l,c,h,f,u,d,m],w)=>{a.setMatrixAt(w,o.makeScale(f,u,d).setPosition(l,c,h)),a.setColorAt(w,new Ye(m))}),a.receiveShadow=!0,a.castShadow=!0,rt.add(a)},n=Yr(16,s=>{for(let a=0;a<16;a++)for(let o=0;o<16;o++){let l=Math.floor(190+de()*65);s.fillStyle="rgb("+l+","+l+","+l+")",s.fillRect(a,o,1,1)}});n.magFilter=Qt,n.minFilter=xl;let e=new ll({map:n}),i=[],r=[];for(let s=-32;s<=32;s++)for(let a=-60;a<=26;a++){let o=En(s,a),l=tn(s-xr(a)),c=l+de()*.83<2.55,h=(c?[12685665,11501653,12555883,13935220]:tn(s)>16?[6906713,6574916,7562837,5591876]:[7439929,7311421,8229175,9213757])[Math.floor(de()*4)];if(i.push([s,o-.6,a,1,1.2,1,h]),!c&&l<10&&de()<.44){let f=s+de()*.5,u=a+de()*.5,d=.21+de()*.37;i.push([f-.07,o+d*.42,u,.15,.076,.085,5866806],[f+.08,o+d*.56,u,.14,.08,.096,7574580]),i.push([f,o+d/2,u,.055,d,.058,5796397],[f,o+d,u,.16,.14,.16,[16757557,16772832,11962879,14174509][Math.floor(de()*4)]])}}for(let s=0;s<1800;s++){let a=s%58-42,o=xr(a)+(s%3?1:-1)*(2.68+s*.382966%1*7),l=En(o,a),c=.06+.18*(.5+.5*Qe(s*8.35));i.push([o,l+c*.5,a,.085,c,.085,s%2?10660934:7442488])}t(i);for(let s=0;s<415;s++){let a=Math.round(de()*96-48),o=Math.round(de()*90-64);if(tn(a)<(o<-35?16:12+de()*4))continue;let l=En(a,o),c=.54+de()*.89,h=de()<.18?[9651481,13199905,14191141,16100155]:[1653038,2314307,3301444,4678446];r.push([a,l+3*c,o,c*.72,c*7,c*.72,4532771]);for(let f=0;f<7;f++){let u=[5,4,3,4,3,2,1][f]*c;r.push([a,l+(3.1+f)*c,o,u,c*1.04,u,h[Math.floor(f/2)]])}}t(r)}else qv();Gf=kt?3745567:Nm,bu=3156778,ta=new hn({color:16768389}),bs=kt?new wn({map:Yr(256,(n,e)=>{n.fillStyle="#282425",n.fillRect(0,0,e,e);for(let t=0;t<12;t++)for(let i=-1;i<6;i++){let r=55+de()*40;n.fillStyle="rgb("+r+","+r+","+(r-4)+")",n.fillRect((i+t%2*.5)*e/6,t*e/12,41,20)}Bl(n,e,9e3,3,.35)},2)}):ra("castlebrick01",10065045,2.7);for(let n of[[-9,-52,18,3],[6,-54,23,3.4],[1,-59,22,4],[12,-53,17,2.3],[-15,-54,22,2],[4,-50,13,2]])Yv(...n);He(Zt,bs,0,7,-54,28,8,6);Jv();$v=Yr(128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffac9"),e.addColorStop(.15,"#ff9124cc"),e.addColorStop(1,"#ff450000"),n.fillStyle=e,n.fillRect(0,0,128,128)});jv=[];Qv=[];if(!kt){for(let n=0;n<42;n++){let e=n*Fi/21,t=60+de()*12;Yt(Zt,new ja(10+de()*8,1),ys,Qe(e)*t,1,on(e)*t,1,.37+de()*.22,1)}for(let n of[-1,1]){let e=It(Zt,n*6.28,0,-29);e.scale.y=.74,He(e,bs,0,2.6,0,1.82,6.3,1.75);for(let t of[1,5.4,6.2])He(e,5260350,0,t,0,2.11,.37,2.13);for(let t=0;t<11;t++){let i=t*Fi/20;He(e,bs,-n*6.28*(1-on(i)),6+5.25*Qe(i),0,1.38,1.42,1.65).rotation.z=n*i}}He(Zt,1643546,0,5,-50.85,4.1,6.2,.3);for(let n=-1.85;n<2;n+=.31)He(Zt,bu,n,5,-50.6,.1,6.2,.13)}km=Yr(64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#ecffff"),e.addColorStop(1,"#eaffff00"),n.fillStyle=e,n.fillRect(0,0,64,64)}),Bm=[],Vf=[];if(!kt){let n=new pi({uniforms:{time:{value:0}},vertexShader:"varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform float time;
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
 gl_FragColor=vec4(base,1.);}`}),e=Yt(rt,new Bs(1,80),n,-16,-.31,-22,7.6,8.7,1);Wf=e,e.rotation.x=-Fi/2,e.castShadow=!1,Vf.push(n);for(let t=0;t<38;t++){let i=de()*18-31,r=-24+de()*1.95;dt(Zt,ys,r,1,i,2.65,6+de()*3,2.6).rotation.y=de()*5}for(let t of[-1,1]){let i=-21.65+t*1.22;dt(Zt,ys,-21.45,6.44,i,2.21,.68,2.47);for(let r=0;r<20;r++){let s=r*2.39;dt(Zt,ys,-20.4+.84*on(s),6.85+.22*Qe(r),i+Qe(s)*2.1,1.17,.54,.73),dt(Zt,4410657,-20.5+.88*on(s),7.21+.28*Qe(r),i+Qe(s)*2.1,1.15,.25,.79)}for(let r=0;r<10;r++)dt(Zt,ys,-18.8+on(r),.25+r*.52,i+t*(1.9+on(r)*.41),1.31,.96,.78);for(let r=0;r<3;r++){let s=new pi({transparent:!0,side:sn,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;vec3 p=position;p.z+=.45*(1.-v.y)*(v.y*3.)-.54*pow(v.y,18.);p.x*=.8+pow(1.-v.y,3.)*.63+sin(v.y*19.)*.036;p.x+=.094*sin(v.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float time;void main(){float y=v.y+time*.99;float x=v.x+.012*sin(y*13.+v.x*7.)+.01*sin(y*41.+v.x*8.);float n=sin(211.*x+sin(y*14.))+sin(74.*x+sin(y*4.))+sin(32.*x+sin(y*22.))+sin(y*69.+sin(x*21.)*3.)*.62;float a=smoothstep(.0,.24,min(x,1.-x)+n*.035);gl_FragColor=vec4(.68+n*.09,.75+n*.07,.81+n*.08,a*(.35+n*.122)*smoothstep(.0,.11,1.-v.y));}"}),a=Yt(rt,new dr((t>0?2.38:1.31)+r*.14,7.8,10,42),s,-18.08+r*.12,3.38,i+r*.11);a.rotation.order="YXZ",a.rotation.y=Fi/2,a.rotation.x=-.23-r*.036,a.castShadow=!1,Vf.push(s)}for(let r=0;r<34;r++){let s=ji(rt,-17+de()*1.7,-.2,i+de()*2.2-1.1,2.4,12641023);s.material.map=km,s.material.opacity=.044,Bm.push(s)}for(let r=0;r<20;r++)dt(Zt,12047051,-18+de()*1.4,-.23+de()*.19,i+de()*2-1,.46,.12+de()*.16,.28)}for(let t=0;t<120;t++){let i=de()*6.28,r=-16+on(i)*(7.3+de()*.5),s=-22+Qe(i)*(8.3+de()*.6);if(r<-17||En(r,s)>.85||Math.abs(s+19)<1.5)continue;let a=.09+de()**3*.49;dt(Zt,ys,r,En(r,s),s,a,a*.64,a*.93)}for(let t=0;t<570;t++){let i=de()*6.28,r=.9+de()*.13,s=-16+6.9*r*on(i),a=-22+8*r*Qe(i);Qe(i*7)<-.2||(Ke(Zt,t%2?5002789:8223021,s,-.01,a,.003,.48+de()*1.3,.034,4).rotation.z=de()*.42-.21)}for(let t=0;t<14;t++)He(Zt,Nm,-8.4-t*.38,.42+de()*.035,-19,.357,.14,1.86).rotation.y=de()*.04;for(let t of[-9,-11,-13])for(let i of[-1,1])Ke(Zt,_u,t,.06,-19+i*.94,.118,1.52,.146)}ey=Rm({scene:rt,cam:xn,height:En,map:Ji,smoke:km,flare:ji,low:_i}),Om=[];for(let n=0;n<12;n++){let e=It(rt);for(let t of[-1,1])He(e,bu,t*.28,0,0,.65,.045,.22);Om.push(e)}Zt.updateMatrixWorld();yu=new Map;Zt.traverse(n=>{if(n.isMesh){let e=yu.get(n.material)||[];e.push((n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld)),yu.set(n.material,e)}});for(let[n,e]of yu)Yt(rt,Fl(e),n,0,0,0);rt.remove(Zt);yu.clear();Zt=null;ty=new Ht().setFromPoints(Array.from({length:620},()=>new X(de()*36-18,de()*7,de()*50-40))),Xf=new Qo(ty,new Ja({color:16761178,size:.016,transparent:!0,opacity:.36}));rt.add(Xf);mo=new wn({color:10067368,metalness:.4,roughness:.43}),Dt=new wn({color:13736524,metalness:.45,roughness:.44}),vs=kt?3744027:ra("brownleather",13018769),$i=2236457;iy=[...rt.children],ry=rt.fog;qf=new Gs(-1.11,1.11,1.35,-1.35,.1,12);qf.position.set(0,1.42,5);qf.lookAt(0,1,0);vu=new Va,Xm=new no(16770750,3.8);Xm.position.set(-2,3,4);vu.add(Xm,new Hs(16775935,10191762,2))});var _r,Km=Zn(()=>{_r=[{order:"Vorhut",name:"Eisenwache",role:"Besch\xFCtzer",icon:"ShieldBash",color:"#a32525",range:4,power:1,blurb:"Schwere Platte und Schild. Mit 3 provozieren, mit 5 blocken."},{order:"Vorhut",name:"Duellant",role:"Nahkampf",icon:"CrossedSwords",color:"#b65523",range:4,power:1.5,blurb:"Zwei Klingen, Rundumschl\xE4ge und kr\xE4ftige Hiebe."},{order:"Waldl\xE4ufer",name:"Langbogen",role:"Fernkampf",icon:"BowArrow",color:"#336544",range:27,power:1.18,blurb:"Schie\xDFe aus der zweiten Reihe. Pfeilhagel trifft mehrere Gegner."},{order:"Waldl\xE4ufer",name:"Frostj\xE4ger",role:"Fernkampf",icon:"FrozenArrow",color:"#28758a",range:22,power:1.04,blurb:"Verlangsame deine Gegner mit 3 f\xFCr sechs Sekunden."},{order:"Zirkel",name:"Feuermagier",role:"Magieschaden",icon:"Fireball",color:"#703693",range:21,power:1.35,blurb:"Feuerst\xFCrme und explosive Geschosse. Hoher Schaden auf mittlere Distanz."},{order:"Zirkel",name:"Lichtrufer",role:"Heiler",icon:"Healing",color:"#bb903a",range:22,power:.83,blurb:"Mit 2 heilst du den schwersten Verwundeten, mit 3 die Gruppe. Klicke f\xFCr gezielte Heilung auf ein Mitglied."}]});var Ym,Zm=Zn(()=>{Ym={VisoredHelm:"M258.094 18.5c-74.34 0-138.073 62.498-156.188 148.438 52.758-7.697 102.23-22.044 153.938-45.094l4.125-1.813 3.967 2.064c49.424 25.667 97.648 41.026 150.657 46.406-17.66-86.744-81.71-150-156.5-150zm1.28 122.156c-57.41 25.148-112.883 39.993-172.53 47 6.724 32.847 6.91 65.935-.5 98.938 89.29 41.602 231.648 43.154 340.594-.125-10.762-32.516-11.727-65.66-1.188-98.408-59.03-4.235-112.628-20.06-166.375-47.406zm-13.5 33.125h18.72v127.75h-18.72V173.78zm-58.78 11.19h18.687v101.655h-18.686V184.97zm115.72 0h18.686v101.655h-18.688V184.97zm-171.72 14.905h18.687v79.28h-18.686v-79.28zm227.72 0h18.686v79.28h-18.688v-79.28zm38.748 116.75c-14.302 4.282-28.96 7.873-43.78 10.844l-19.22 64.06c26.114-17.337 48.002-43.31 63-74.905zm-277.53 2.875c13.95 28.257 33.448 51.85 56.562 68.53l-17.688-58.905c-13.397-2.61-26.387-5.826-38.875-9.625zm213.156 11.656c-51.63 8.175-104.745 8.588-153.72 1.438l20.845 69.5c18 8.52 37.49 13.187 57.78 13.187 18.588 0 36.507-3.92 53.22-11.124l21.875-73zm-195.5 47.156c-19.436 21.562-36.416 44.367-48.594 72.157 70.233-8.736 133.743 14.684 168.03 50.75 39.684-35.607 103.71-55.685 170.876-44.25-15.08-29.372-33.32-51.982-53.938-74-31.187 31.75-71.53 51-115.968 51-46.568 0-88.65-21.142-120.406-55.658z",Broadsword:"M491.844 22.533l-83.42 14.865L196.572 249.25c3.262 4.815 5.37 10.72 5.37 16.932 0 5.863-1.71 11.35-4.643 15.996-5.065-1.606-10.448-2.477-16.027-2.477-15.724 0-29.904 6.89-39.69 17.796l-9.112-9.113 17.237-17.237c-4.515-5.772-8.907-11.645-13.19-17.6l-19.443 19.44-13.215-13.215 21.828-21.827c-4.403-6.59-8.67-13.278-12.792-20.068l-40.802 40.803 58.314 58.314c-1.613 5.075-2.49 10.47-2.49 16.063 0 7.666 1.65 14.96 4.592 21.564l-72.14 72.14-14.56-14.56L21.013 437l14.558 14.56-8.607 8.608 27.246 27.246 8.606-8.61 14.56 14.56 24.798-24.8-14.557-14.556 72.158-72.16c6.586 2.922 13.858 4.562 21.498 4.562 5.593 0 10.988-.877 16.063-2.49l58.363 58.363L296.5 401.48c-6.797-4.127-13.486-8.395-20.068-12.793l-21.83 21.83L241.39 397.3l19.442-19.44c-5.962-4.29-11.835-8.683-17.603-13.194l-17.238 17.238-9.16-9.16c10.905-9.785 17.795-23.965 17.795-39.69 0-5.346-.806-10.51-2.285-15.39 4.703-3.04 10.288-4.817 16.265-4.816 6.21 0 11.776 1.77 16.52 4.955L476.98 105.95l14.864-83.417zm-66.227 53.012l13.215 13.215-191.684 191.68-13.214-13.213L425.617 75.545zM181.273 298.39c19.257 0 34.665 15.41 34.665 34.665 0 19.256-15.408 34.666-34.665 34.666-19.256 0-34.666-15.41-34.666-34.665s15.41-34.666 34.666-34.666z",SaberSlash:"M275.03 20c35.223 49.563 53.59 113.64 55.69 173.47C315.154 143 289.092 88.423 250.81 48.75c40.294 79.527 51.15 172.312 37.938 256.094-12.287-75.777-40.564-159.524-92.375-227.156 29.6 70.937 36.64 149.785 24.813 221.843-8.745-51.804-25.41-107.4-52.594-158.81 13.023 54.315 12.854 107.64 3.437 159.28l21.657 6.813 15 4.718-11.28 10.908c-10.68 10.332-19.868 21.905-27.345 34.343 93.614 35.486 232.952 64.53 298.032 41.376-41.02 56.466-210.332 13.822-309.313-18.687-1.514 3.775-2.918 7.594-4.124 11.467-3.014 9.686-5.023 19.61-6.062 29.657l176.47 66.375c98.5 31.095 150.5-24.62 158.655-81.72C505.253 254.472 485.016 105.66 426.06 20h-22.187c40.092 65.52 66.67 154.216 60.47 255.344-8.154-79.833-42.8-157.214-98.44-219.5 38.676 85.094 56.566 185.746 34.376 288.625.057-118.816-33.1-225.865-105.092-324.47H275.03zm-110.186 1.594c41.255 29.176 74.328 74.093 97.5 120.656-7.702-46.15-21.3-86.79-44-120.656h-53.5zm176.375 0c28.882 15.143 52.096 36.614 71.28 66.78-7.14-27.79-17.217-49.85-31.438-66.78H341.22zM123.686 304.406c2.528 21.65 1.07 43.31-4.062 64L18.812 336.344V366l91.938 29.094c-7.38 17.44-17.563 33.767-30.313 48.28l50.094 15.75c-3.038-24.898-1.136-49.885 6.282-73.718 7.446-23.92 20.223-46.108 37.032-65.22l-50.156-15.78z",ShieldBash:"M274.663 63.02L90.792 80.26l154.193 19.273c5.063-13.339 12.952-24.341 22.541-31.828a52.072 52.072 0 0 1 7.137-4.683zm19.832 12.803c-5.092.166-10.492 2.296-15.879 6.502-7.835 6.118-15.009 16.575-18.83 29.688-3.821 13.112-3.477 26.099-.289 35.927 3.188 9.829 8.73 16.071 15.633 18.395 6.903 2.324 14.766.596 22.601-5.522 7.835-6.117 15.01-16.574 18.83-29.687 3.822-13.113 3.48-26.1.292-35.928-3.189-9.828-8.73-16.07-15.633-18.394a19.017 19.017 0 0 0-6.725-.98zm166.85 9.485c-24.113 13.949-46.193 20.298-87.233 17.252L340.48 228.452c-.675 2.682-.318 6 1.922 10.87 2.243 4.876 6.355 10.89 11.836 17.607 9.99 12.242 24.527 27.16 39.573 44.238 14.56-5.5 28.23-12.828 38.972-20.19 11.841-8.113 20.234-16.95 21.965-19.939l42.027-118.22c-16.748-14.613-29.471-33.974-35.43-57.51zm-288.07 51.261L23.652 158.331l89.309 12.988 2.158-5.052zm286.265 2.325l16.941 6.078-39.123 109.037-37.212 19.181-8.247-15.998 30.913-15.933zm-259.842 4.394l-70.586 36.043-29.222 68.422 19.218 8.809 24.905-57.764 59.299-22.973-14.702 75.955-.963 1.477c-32.725 50.18-71.654 93.41-118.464 134.28L42.722 432.98l17.021 7.245 31.875-43.989 1.38-.906c45.476-29.872 75.93-62.333 112.255-94.492l4.533-4.012 5.426 2.686c23.365 11.571 42.934 24.117 62.107 37.705l8.924 6.324-69.006 65.643 24.649 39.794 17.67-10.308-20.078-28.477 8.224-5.004c29.884-18.186 49.986-39.43 71.938-66.039-23.653-35.6-42.006-49.433-71.592-71.267l9.908-7.227c34.703-25.312 38.132-54.476 41.61-79.449-9.203 4.441-19.498 5.772-29.473 2.414-13.488-4.54-22.924-16.472-27.465-30.473-.17-.522-.321-1.054-.479-1.584zm116.62 45.04c-1.355 7.027-3.324 14.17-6.092 21.349l14.056 9.666 5.938-22.223zm-174.243 97.476l-126.85 17.953 99.67 14.105a598.987 598.987 0 0 0 27.18-32.058zm91.781 82.73l-95.892 21.432 59.406 13.277z",Fireball:"M108.28 18.78c-1.2 6.05 1.1 13.32 9.095 19.876 15.883 13.01 36.716-3.12 27.875-19.875h-36.97zm174.564 0c13.572 15.575 25.36 48.026 21.687 77.22-3.915 31.118-22.083 59.048-73.624 67.094v.094c-1.964.284-3.904.743-5.812 1.343 4.17.89 8.657 2.86 13.344 6.22 24.482 17.577 3.918 55.804-26.125 36.47-8.196-5.266-12.213-12.31-13.032-19.19-4.615 11.776-2.376 25.68 12.47 37.126 42.122 32.48 76.872-19.863 48.844-50.437 35.076-12.994 54.042-38.53 60.594-65.97 17.85 2.145 40.616 8.678 58.156 22.22 19.867 15.337 34.025 38.73 29.844 79.25l-.032.405v.406c-.43 27.1 3.257 52.267 13.906 77.314-.175-.088-.355-.164-.53-.25 10.834 28.695-4.215 77.915-32.094 76.375-1.608-.09-3.144-.24-4.625-.47 10.87-3.895 19.736-14.11 20.187-31.47.57-21.935-30.486-31.816-48.688-21.28 1.853-10.077 5.738-19.852 11.125-27.53 2.282-2.24 4.347-4.612 6.188-7.095.204.627.43 1.27.72 1.906 9.98 22.058 34.89 7.416 25.186-11.405-4.35-8.457-11.074-10.648-16.686-9.03 3.504-11.767 3.415-24.225.406-35.72-3.952-15.098-13.013-28.82-26.625-37.03-7.976-4.812-17.48-7.51-27.844-7.44-.69.006-1.394.034-2.092.064-5.57.233-11.385 1.277-17.313 3.186-5.246.927-10.17 3.588-14.03 8.438-23.005 28.896 14.76 74.018 41.967 39.687 8.61-10.862 8.926-21.705 4.813-30.374 1.69.692 3.303 1.508 4.844 2.438 8.787 5.3 15.35 14.822 18.217 25.78 2.87 10.96 1.946 23.044-3.312 33.126-4.384 8.406-11.626 15.654-23.28 20.28-1.272.41-2.53.853-3.783 1.314 18.878 44.79-9.97 58.624-46.03 37.156-6.794 10.808-11.198 22.857-13.25 35.47 9.883-4.887 23.666-6.502 41.687-2.595 28.884 6.263 33.747 41 18.75 61.906.643-2.984 1.033-6.202 1.124-9.686.48-18.44-18.605-29.432-37-29.156-17.28.258-33.966 10.457-33.28 33.75.14 4.844 1.124 9.19 2.748 13.03-4.827-1.217-9.4-2.263-13.593-3.312-20.567-5.145-33.424-9.23-50.25-42.22-11.65-22.837-13.746-44.61-9.657-62.717.35-1.55.75-3.07 1.187-4.564.887-2.386 2.22-4.867 4.063-7.437 14.096-19.637 44.76-3.16 29.25 20.936-1.586 2.468-3.375 4.467-5.282 6.03 10.913-.16 22-6.1 29.69-20.56 13.784-25.93-8.35-51.58-31.5-51.688-1.84-.01-3.696.173-5.532.5-3.696-10.15-11.607-14.724-19.125-14.657-11.395.103-21.84 10.833-15.063 28.814 1.5 3.97 3.765 6.996 6.438 9.187-15.838 24.13-20.18 58.28-6.22 93.376-28.655 4.51-48 1-62.25-6.375-16.074-8.32-26.524-22.114-35.718-38.124-9.194-16.01-16.705-33.956-27.813-48.97-9.438-12.754-22.502-23.363-40.28-26.686v19c10.905 2.694 18.18 9.218 25.28 18.813 9.153 12.37 16.656 29.85 26.594 47.156 9.94 17.305 22.74 34.724 43.376 45.405 19.365 10.023 44.896 13.558 79.28 7.28 17.85 31.407 38.335 40.456 59 45.626 20.14 5.04 40.485 7.83 68.376 28.97 1.97 1.66 3.995 3.258 6.032 4.78.594.49 1.18.965 1.78 1.47l.095-.094c44.505 32.063 102.997 31.564 138.467-3.906 38.87-38.87 35.765-105.384-6.187-150.844-26.624-35.576-33.77-66.875-33.156-105.562h-.03c4.428-45.38-13.045-76.668-37.033-95.188-21.172-16.346-46.585-23.457-67-25.875 1.496-26.37-5.78-52.345-17.717-71.5h-23.22zM88.438 52.688c-3.178 0-6.483.374-9.907 1.188-5.71 1.356-10.715 4.073-15 7.75-.027.024-.064.038-.093.063-2.25 1.463-4.222 3.494-5.75 6.093-.033.058-.092.1-.124.157-2.415 4.2-3.617 9.88-2.907 17.063 2.628 26.407 40.834 27.546 39.313-3.875-.388-8.14-3.673-14.105-8.19-17.813 15.426 4.92 26.523 22.082 16.72 48.063-10.34 27.408-41.76 29.372-55.47 12.313 5.018 20.444 20.162 35.828 46.44 29.656 14.73-3.46 24.825-11.138 31-20.78.233 17.556-5.215 34.5-14.782 47.967-18.347 25.828-50.26 39.48-90.782 19.126v20.375c40.907 16.38 78.436 3.814 100.875-22.155 19.068 10 28.71 30.633 27.782 48.344-.462 8.83-3.42 16.56-8.75 22.25 1.273-11.394-3.145-22.947-14.906-28.064-35.92-15.636-71.766 35.453-29.125 53.906 2.805 1.213 5.5 2.042 8.095 2.563v.03c.085.01.165.024.25.033 3.398.657 6.63.743 9.625.375 14.957-.285 27.384-4.945 36.375-12.844 10.904-9.582 16.36-23.27 17.094-37.283 1.275-24.38-11.26-50.987-35.69-64.78 6.762-12.177 10.956-25.986 12.157-40.313 5.06 2.946 10.495 4.818 15.97 5.656 12.77 1.955 25.603-1.35 36.312-7.844 10.708-6.493 19.516-16.308 23.75-28.437 3.2-9.173 3.47-19.695-.032-30.064-3.167-14.78-14.114-27.622-29.438-27.625-2.21 0-4.495.248-6.875.814-30.3 7.19-32.07 68.89 1.625 70.062-7.1 3.967-15.24 5.71-22.53 4.594-7.578-1.16-14.436-4.948-20.095-13.906-2.58-13.888-8.185-27.66-17.25-40.344-7.554-12.997-20.047-22.31-35.688-22.313zm157.156 57.75c-4.71.03-9.694 2.802-13.156 9.532-9.705 18.82 15.205 33.46 25.187 11.405 5.02-11.105-3.04-20.995-12.03-20.938zm48.437 145.5c-19.927.602-18.62 25.754-.717 27.532 24.093 2.383 23.874-26.494 2.718-27.5-.686-.035-1.356-.052-2-.032z",WingedShield:"M133.813 37.28C103.96 66.698 96.25 109.353 110.28 145.47c-36.49-20.383-64.53-55.487-74.624-98.907-24.28 73.892 10.364 151.554 77.406 183.812-32.378 8.965-67.574-2.14-92.843-33.03 13.227 64.09 61.895 103.305 111.843 93.905-6.975 30.883-30.75 49.33-62.032 44.438 34.323 27.377 71.306 27 91.157 2.437 12.456 22.323 27.246 44.204 44.375 65.438l-23.125 12.062c16.96 26.955 42.62 53.035 75.907 77.125 31.79-23.093 55.416-48.452 72.437-74.28l-22.81-11.845c18.262-22.29 33.963-45.313 47.124-68.844 19.78 24.912 56.984 25.416 91.47-2.092-31.284 4.89-55.09-13.554-62.064-44.438 49.96 9.422 98.644-29.8 111.875-93.906-25.27 30.89-60.465 41.996-92.844 33.03 67.044-32.257 101.688-109.92 77.408-183.81-10.097 43.428-38.153 78.525-74.657 98.905 14.035-36.12 6.356-78.772-23.5-108.19 12.743 50.553-15.21 102.74-63.842 120.345-39.307 2.985-81.754 3.038-121.063.094-48.77-17.527-76.824-69.81-64.063-120.44zm252.156 130.595c-3.963 92.26-46.662 184.737-127.908 265.78-81.665-81.18-123.585-173.522-127.437-265.75 75.58 14.548 179.816 14.366 255.344-.03z",BootKick:"M364.2 78.46l-61.7 74.74-18.7-56.06-20.6 56.06c2.4 1.3 4.8 2.7 7.2 4-15.9 1.1-32.2 5.8-48.3 14.7 142.1 0 224.3 149.5 119.6 261.6 17.1-11.6 30.8-24.5 41.5-38.1-.1.3-.2.5-.3.8l54.2 18.6-26.2-56h67.3L424 321.4l69.1-37.4-71-18.7 67.3-74.7-89.7 18.7 46.7-93.5-91.6 56.1zM139 102.7c-1.6 0-3.4.7-6 2.2l-2 1.1h-2.3c-38.05 0-78.77 16.3-109.11 68.8-2.93 24.6 3.45 35 11.59 48.5 7.41 12.4 16.35 27.4 16.85 51.8 22.72-.4 52.37-3.6 82.27-31.7l-20.7-115 71.7 67.2c4.2-5.1 8.6-8.8 11.9-11.7 3.3-2.9 5.5-5 7-8-19.1-12.4-30-34.4-40.1-50.8-5.6-9.1-11-16.5-15.2-19.7-2.2-1.6-3.6-2.6-5.3-2.7zm-2.4 75.3l12.9 71.6-3.3 3.3C127 272.1 107 282 88.73 287.2L138 358.8l28.1 56c10.1 4.6 27.7 3.5 48.4-1.5l-3.6-35.8 33.3 26.6c59.1-21.7 126.1-65.4 123.7-101.4-24.3-51.9-86.9-103.8-139.1-51.9-14.2 16.5-22.3 34.9-30.5 67.4 1.7-32.8 1.9-51.3 12-67.9l-17-41.2c-.9 1.2-1.7 2.6-2.5 4.2l-5.3 10.6z",HealthPotion:"M192 17.65l16 34h96l16-34zm-9 53v51.95h32v22.2c-19.3-9-42.6-8.2-55-8.2-50.5 0-82.1 21.9-99.5 48-17.4 26.1-21.5 55.5-21.5 73 0 52.5 38.6 94.4 83.3 131C167 425.1 219 457.3 249.6 488l6.4 6.3 6.4-6.3c30.6-30.7 82.6-62.9 127.3-99.4 44.7-36.6 83.3-78.5 83.3-131 0-17.5-4.1-46.9-21.5-73s-49-48-99.5-48c-12.4 0-35.7-.8-55 8.2v-22.2h32V70.65zm18 18h110v15.95H201zm32 33.95h46v60.7l15.4-15.3c11.7-11.8 41.6-13.4 57.6-13.4 45.5 0 69.9 18.1 84.5 40 14.6 21.9 18.5 48.5 18.5 63 0 43.5-33.4 81.7-76.7 117-40.7 33.4-89 63.5-122.3 94.7-33.3-31.2-81.6-61.3-122.3-94.7-43.3-35.3-76.7-73.5-76.7-117 0-14.5 3.9-41.1 18.5-63s39-40 84.5-40c16 0 45.9 1.6 57.6 13.4l15.4 15.3zm-41 71c-64 0-80 48-80 80 0 64 80 96 144 144 64-48 144-80 144-144 0-32-16-80-80-80-32 0-48 0-64 48-16-48-32-48-64-48zm125.7 14.6c3.6-.1 5.9.3 5.8.6-16.5 7.3-33.9 24.4-44.6 41.7 0 0-3.2-17.7 9.9-31.9 7.4-8.1 21.1-10.3 28.9-10.4zM192 209.6c-24 21.5-41.3 58.2-47.2 90.4 0 0-19.5-23.7-7.7-53.4 9.8-24.5 50.1-36.5 54.9-37z",WolfHowl:"M255.563 22.094c-126.81 0-229.594 102.784-229.594 229.594 0 25.4 4.132 49.846 11.75 72.687 40.154-24.203 76.02-41.17 107.56-52.03-35.752 5.615-66.405 23.66-109.843 4 31.552-27.765 87.682-65.842 138.532-71.658 26.58-21.615 68.113-43.962 89.655-37.28 30.492-26.873 67.982-61.093 108.125-85.75 10.667 16.156 17.124 35.94 12.563 57.874-80.37 20.205-61.692 148.928 13.468 67.44 6.348 13.064 9.41 26.665 9.095 41.436-32.675 33.83-66.97 63.026-101.938 87.906.466 23.99-5.605 52.915-19 84.813-5.635 13.42-7.33 36.406 22.875 53.97 101.14-24.012 176.375-114.924 176.375-223.408 0-126.81-102.815-229.593-229.625-229.593zm3.312 164.375c-17.835 2.22-32.794 9.046-45.844 18.968 12.083-.036 25.612 2.882 37.5 6.156 6.208-6.698 10.236-18.52 8.345-25.125z",ShoulderBag:"M256 18.75c14.4 0 27.4 5.89 38.2 15.27 10.8 9.38 19.7 22.17 27.5 37.08C337.2 101 348 139.6 355.8 178c11.6 56.7 16.5 113 18.3 138.8H356c-1.8-25.8-6.7-80.5-17.8-135.2-7.7-37.6-18.4-75.1-32.5-102.2-7.1-13.59-15-24.55-23.3-31.79-8.4-7.25-16.8-10.86-26.4-10.86-9.6 0-18 3.61-26.4 10.86-8.3 7.24-16.2 18.2-23.3 31.79-14.1 27.1-24.8 64.6-32.5 102.2-11.1 54.7-16 109.4-17.8 135.2h-18.1c1.8-25.8 6.7-82.1 18.3-138.8 7.8-38.4 18.6-77 34.1-106.9 7.8-14.91 16.7-27.7 27.5-37.08 10.8-9.38 23.8-15.27 38.2-15.27zM374.9 334.8c0 11.3-.1 22-.3 32.1-80.2 18.9-159.1 18.1-237.2-.1-.2-10.2-.3-20.7-.3-32zm-1 50.6c-2.1 38.4-8.7 68.1-29.1 94.9v.1l-.1.1c.1-.1-2.7 2.1-7.8 4-5.2 1.8-12.4 3.5-20.8 4.8-16.8 2.6-38.5 4-60.1 4s-43.3-1.4-60.1-4c-8.4-1.3-15.6-3-20.8-4.8-5.1-1.9-7.9-4.1-7.8-4l-.1-.1v-.1c-20.4-26.8-27-56.7-29.1-94.9 77.6 17.4 156.3 18.2 235.8 0z",ScrollUnfurled:"M103.432 17.844c-1.118.005-2.234.032-3.348.08-2.547.11-5.083.334-7.604.678-20.167 2.747-39.158 13.667-52.324 33.67-24.613 37.4 2.194 98.025 56.625 98.025.536 0 1.058-.012 1.583-.022v.704h60.565c-10.758 31.994-30.298 66.596-52.448 101.43-2.162 3.4-4.254 6.878-6.29 10.406l34.878 35.733-56.263 9.423c-32.728 85.966-27.42 182.074 48.277 182.074v-.002l9.31.066c23.83-.57 46.732-4.298 61.325-12.887 4.174-2.458 7.63-5.237 10.467-8.42h-32.446c-20.33 5.95-40.8-6.94-47.396-25.922-8.956-25.77 7.52-52.36 31.867-60.452 5.803-1.93 11.723-2.834 17.565-2.834v-.406h178.33c-.57-44.403 16.35-90.125 49.184-126 23.955-26.176 42.03-60.624 51.3-94.846l-41.225-24.932 38.272-6.906-43.37-25.807h-.005l.002-.002.002.002 52.127-8.85c-5.232-39.134-28.84-68.113-77.37-68.113C341.14 32.26 222.11 35.29 149.34 28.496c-14.888-6.763-30.547-10.723-45.908-10.652zm.464 18.703c13.137.043 27.407 3.804 41.247 10.63l.033-.07c4.667 4.735 8.542 9.737 11.68 14.985H82.92l10.574 14.78c10.608 14.83 19.803 31.99 21.09 42.024.643 5.017-.11 7.167-1.814 8.836-1.705 1.67-6.228 3.875-15.99 3.875-40.587 0-56.878-44.952-41.012-69.06C66.238 46.64 79.582 39.22 95.002 37.12c2.89-.395 5.863-.583 8.894-.573zM118.5 80.78h46.28c4.275 15.734 3.656 33.07-.544 51.51H131.52c1.9-5.027 2.268-10.574 1.6-15.77-1.527-11.913-7.405-24.065-14.62-35.74zm101.553 317.095c6.44 6.84 11.192 15.31 13.37 24.914 3.797 16.736 3.092 31.208-1.767 43.204-4.526 11.175-12.576 19.79-22.29 26h237.19c14.448 0 24.887-5.678 32.2-14.318 7.312-8.64 11.2-20.514 10.705-32.352-.186-4.473-.978-8.913-2.407-13.18l-69.91-8.205 42.017-20.528c-8.32-3.442-18.64-5.537-31.375-5.537H220.053zm-42.668.506c-1.152-.003-2.306.048-3.457.153-2.633.242-5.256.775-7.824 1.63-15.11 5.02-25.338 21.54-20.11 36.583 3.673 10.57 15.347 17.71 25.654 13.938l1.555-.57h43.354c.946-6.36.754-13.882-1.358-23.192-3.71-16.358-20.543-28.483-37.815-28.54z",SpellBook:"M319.61 20.654c13.145 33.114 13.144 33.115-5.46 63.5 33.114-13.145 33.116-13.146 63.5 5.457-13.145-33.114-13.146-33.113 5.457-63.498-33.114 13.146-33.113 13.145-63.498-5.459zM113.024 38.021c-11.808 21.04-11.808 21.04-35.724 24.217 21.04 11.809 21.04 11.808 24.217 35.725 11.808-21.04 11.808-21.04 35.724-24.217-21.04-11.808-21.04-11.808-24.217-35.725zm76.55 56.184c-.952 50.588-.95 50.588-41.991 80.18 50.587.95 50.588.95 80.18 41.99.95-50.588.95-50.588 41.99-80.18-50.588-.95-50.588-.95-80.18-41.99zm191.177 55.885c-.046 24.127-.048 24.125-19.377 38.564 24.127.047 24.127.046 38.566 19.375.047-24.126.046-24.125 19.375-38.564-24.126-.047-24.125-.046-38.564-19.375zm-184.086 83.88c-1.191.024-2.36.07-3.492.134-18.591 1.064-41.868 8.416-77.445 22.556L76.012 433.582c78.487-20.734 132.97-21.909 170.99-4.615V247.71c-18.076-8.813-31.79-13.399-46.707-13.737a91.166 91.166 0 0 0-3.629-.002zm122.686 11.42c-2.916-.026-5.81.011-8.514.098-12.81.417-27.638 2.215-45.84 4.522V427.145c43.565-7.825 106.85-4.2 171.244 7.566l-39.78-177.197c-35.904-8.37-56.589-11.91-77.11-12.123zm2.289 16.95c18.889.204 36.852 2.768 53.707 5.02l4.437 16.523c-23.78-3.75-65.966-4.906-92.467-.98l-.636-17.805c11.959-2.154 23.625-2.88 34.959-2.758zm-250.483 4.658l-10.617 46.004h24.094l10.326-46.004H71.158zm345.881 0l39.742 177.031 2.239 9.973 22.591-.152-40.855-186.852h-23.717zm-78.857 57.82c16.993.026 33.67.791 49.146 2.223l3.524 17.174c-32.645-3.08-72.58-2.889-102.995 0l-.709-17.174c16.733-1.533 34.04-2.248 51.034-2.223zm-281.793 6.18l-6.924 30.004h24.394l6.735-30.004H56.389zm274.418 27.244c4.656.021 9.487.085 14.716.203l2.555 17.498c-19.97-.471-47.115.56-59.728 1.05l-.7-17.985c16.803-.493 29.189-.828 43.157-.766zm41.476.447c8.268.042 16.697.334 24.121.069l2.58 17.74c-8.653-.312-24.87-.83-32.064-.502l-2.807-17.234a257.25 257.25 0 0 1 8.17-.073zm-326.97 20.309l-17.985 77.928 25.035-.17 17.455-77.758H45.313zm303.164 11.848c19.608-.01 38.66.774 56.449 2.572l2.996 20.787c-34.305-4.244-85.755-7.697-119.1-3.244l-.14-17.922c20.02-1.379 40.186-2.183 59.795-2.193zm-166.606 44.05c-30.112.09-67.916 6.25-115.408 19.76l-7.22 2.053 187.759-1.27v-6.347c-16.236-9.206-37.42-14.278-65.13-14.196zm134.41 6.174c-19.63.067-37.112 1.439-51.283 4.182v10.064l177.594-1.203c-44.322-8.634-89.137-13.17-126.31-13.043zM26 475v18h460v-18H26z",TreasureMap:"M227.4 34.7c-10.1 0-20.2.2-30.2.5l6.1 65.6-61.1-62.5c-31.3 2.5-62.5 6.6-93.8 12.5l34.2 28.4-48-.6c35.1 100.2 6.9 182.6-.3 292.1L130 476.5c10-1.3 19.9-2.4 29.6-3.3l21.5-42.2 18.6 28.8 41.5-33.5.8 43c82.9-.2 157.7 9.1 235.7 7.9-28.2-73-31.2-143.6-31.9-209.2l-33.3-19.1 32.7-33.9c-.4-21.3-1.3-42-3.6-61.9l-57.4.7 50.2-41.7c-3.8-15.5-9-30.4-16.1-44.7l-29.5-23.9C335 38 281.2 34.6 227.4 34.7zm58.7 37c10.6 24.75 21.1 49.5 31.7 74.3 7.5-10.5 14.9-21 22.4-31.5 16 27.2 32 54.3 48 81.5l-16.2 9.5-33.3-56.7-42.5 59.4-15.2-10.9 24-33.5-21.9-51.5-24.6 40.1 12 22.6-16.5 8.8-18.3-34.5-24.8 58.2-17.2-7.4 32.5-76.2 7.7-18c4.8 9.2 9.6 18.3 14.5 27.4 12.5-20.6 25.1-41.11 37.7-61.6zM91.2 128c6.72 1.6 13.4 3.4 19.2 5.3-2.1 5.9-4.1 11.8-6.2 17.6-5.79-1.6-11.72-3.4-16.9-4.7 1.39-6 2.62-12.1 3.9-18.2zm37.9 13.4c6.3 3.8 12 7.2 17 12.8L132.6 167c-4-3.7-8.6-7-12.8-9.4zm28.7 32.3c2.1 7.4 2.1 15.7 1.6 22.5l-18.5-2.4c.1-5.1.3-10-1-14.5zm-21.2 35.7l17.2 7.1c-3.3 6.6-5.1 12.7-8.6 17.8l-16.3-9c2.6-5.4 5.6-10.8 7.7-15.9zm-16.5 34.1l17.7 6.1c-1.5 5.4-3 11.2-3.6 16.2l-18.6-2c1.3-7.5 2.1-14 4.5-20.3zm207.8 17.4c8.5 1 14.6 3 21.7 7.1l-9.8 16c-4.1-2.8-9.4-3.8-13.5-4.5zm-21.2 1.5c1.1 6.1 2.5 12.2 3.9 18.3-5.9 1.3-11.7 3.3-16.5 5.1l-6.8-17.4c6.7-2.4 13.5-4.7 19.4-6zm-37.9 15.9l11 15.1c-5.6 4-11.8 7.8-16.8 10.6l-8.9-16.4c5.1-2.9 10.6-6.3 14.7-9.3zM135.3 281c1.5 4.7 4.2 9.2 6.9 12.1l-13.8 12.6c-5.5-5.7-9.5-13.5-11.2-20.1zm230.3 3.3c3.5 6.4 6.8 12.7 8.7 19.1l-17.8 5.6c-2-5.4-4.3-10.8-6.8-14.8zm-127.4 10.9l6.9 17.3c-6.4 2.7-12.9 4.8-18.6 6.5l-5-18c5.9-1.6 11.3-3.8 16.7-5.8zm-83.8 6.2c5.3 1.7 10.8 3.4 15.7 4.2-1.2 6.1-2 12.3-2.8 18.5-7-1-14.5-3.3-20.5-5.7zm50 3.5l2.8 18.5c-7.2 1.3-13.4 1.6-19.8 1.9l-.4-18.7c5.9-.2 11.6-.8 17.4-1.7zm174.5 18c1 6.4 1.6 12.9 2.2 19.3l-18.7 1.5c-.4-6-.9-11.9-2-17.8zm-67.6 30.8c18.9 3.5 44.9 16.2 68.9 33.9 7.4-9.9 14.4-20.4 21.3-31.1l30.1 12.9c-4.7 12.3-15 25.6-28.6 37.2 17 16.2 30.9 34.5 37 53-13.8-18.1-31.1-31.8-50.3-42.8-23.4 15.8-52.7 25.9-79.6 20.4 22.9-4.4 40.6-16.6 55.8-32.6-16.5-7.5-33.8-13.9-51.3-20.1z",Cog:"M234.875 18.78c-26.087 2.367-51.557 8.56-74.875 18.782 15.37 32.763 14.222 66.706-6.72 82.407-20.835 15.617-54.055 7.965-81.124-15.69-16.246 19.452-29.336 41.36-38.875 65.626 33.83 12.333 56.635 37.665 52.94 63.5-3.698 25.835-32.697 43.74-68.626 46.094 2.338 25.796 8.91 50.778 18.937 73.875 17.81-8.182 35.793-11.09 51.095-8.938 13.032 1.87 23.927 7.015 31.156 16.657 15.817 21.097 7.603 54.713-16.78 81.97 19.516 16.35 42.216 29.444 66.594 39.03 12.33-33.828 37.655-56.634 63.5-52.938 25.844 3.697 43.74 32.696 46.094 68.625 26.087-2.365 51.557-8.555 74.875-18.78-15.766-32.997-14.26-67.588 6.843-83.406 9.64-7.23 22.568-9.022 35.594-7.125 15.112 2.16 31.19 10.25 45.563 22.78 16.088-19.345 29.4-41.51 38.875-65.594-33.83-12.332-56.635-37.653-52.938-63.5 3.697-25.846 32.665-43.772 68.594-46.125-2.36-25.944-8.774-50.663-18.906-73.874-32.612 15.117-66.66 13.145-82.282-7.687-15.696-20.944-7.252-53.86 16.688-81-19.52-16.352-42.248-29.447-66.625-39.032-12.332 33.828-37.657 56.66-63.5 52.968-25.846-3.693-43.744-32.696-46.095-68.625zm21.656 95.126c79.626 0 144.376 64.752 144.376 144.375 0 79.626-64.75 144.376-144.375 144.376-79.624 0-144.374-64.75-144.374-144.375 0-79.624 64.75-144.374 144.375-144.374zm0 18.688c-69.524 0-125.686 56.162-125.686 125.687 0 69.526 56.162 125.69 125.687 125.69 69.526 0 125.69-56.164 125.69-125.69 0-69.522-56.164-125.686-125.69-125.686zm.033 15.125c61.094 0 110.625 49.53 110.625 110.624 0 61.095-49.53 110.625-110.625 110.625s-110.625-49.53-110.625-110.626c0-61.095 49.53-110.625 110.625-110.625z",CrossedSwords:"M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75.063-.062c21.827 21.93 44.04 43.923 66.405 66.25-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53 68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593-43.852-43.8-86.462-85.842-130.125-125.47-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562 56.81-56.812 13.22 13.187-56.438 56.44 24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53c-4.36 4.443-8.84 8.793-13.405 13.032L148.875 153.53l13.22-13.186zm-76.69 113.28l-28.5 28.532 68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717 28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313 17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594-15.068-18.587-28.38-38.758-39.5-60.625z",WolfHead:"M179.3 38.94C154.7 77.7 142.7 139.7 168.4 185.9l-16.3 9.2c-6.7-11.9-11.2-24.4-13.9-37.2-34.5-6.3-69.42-7.5-104.98-2.1 34.07 10.1 52.77 23.7 76.68 46.7-26.82 9.7-60.25 30.2-92.93 70.2 35.47-8.8 64.83-11.5 89.43-6.3-36.94 22.5-64.06 56.1-88.34 114.1 35.9-17.2 64.89-18.8 102.94-18.8-23.07 32.7-35.27 77.2-36.31 112.8 24.51-26 57.61-60.2 87.21-79 3 29.9 15 58.3 35.9 85.3-.2-43.9 10.3-88.3 31.6-133.4-18.8 9-32.4 18.1-49.9 29.3 6.2-27.9 12.4-55.8 18.7-83.7-23.3 2.4-39 10-60.5 18.5 16.3-33.1 32.7-66.1 49.1-99.2l16.8 8.3-28.4 57.4c18.4-4.4 28.7-4.1 45.7-1.3-4.5 20.4-9 40.7-13.6 61 65.3-36.2 148.3-45.9 226.7-50 7.6-12.9 13.8-24.2 18.8-34.8l-6.3-24.4-24.4 30.8-7.8-27.5-22.5 29.2-7.5-26.1-23.9 31.5-7.7-28.2-23.8 31.4 1.2-41.1 22.6-42.7 7.6 28.3 23.9-31.5 7.6 28.2 23.5-30 6.5 26.9 24.5-30.8 7.8 27.5 24.6-32c2.3-10.8 4.6-22.4 7.4-35.7-55.5-3.7-106.3 4.8-154 9.8-38-20.8-80.8-26.8-121.9-18.5-13.6-29.69-27.2-59.38-40.9-89.06zM325.5 158.3c-4.5 14.2-13 18.3-24.7 20.6-16.1-4.4-28.3-15.5-34.4-30.2 20.4-3.8 42.4 3.4 59.1 9.6z",KnightBanner:"M256 23.57l-16.1 48.86h32.2zM73 90.43v15.97h366V90.43zm48 33.97V479l135-105 135 105V124.4zm87 37h96l-32 80 80-32v96l-80-32 32 80h-96l32-80-80 32v-96l80 32zm48 235.4l-23 17.9v73.7h46v-73.7z",FrozenArrow:"M16.37 29.06V52L193.3 154.3c19.7-14.4 39.3-28.8 58.9-43.1 66.2 81.7 123.6 152.7 182.7 225.5-97.5-15.7-199.6-31.9-286.9-45.5 2.8-24.7 5.6-49.4 8.5-74L16.38 136.1v63.5l24.5 141.1L66.94 190l22.18 106 17.38-83.4 25.5 14.7-9.9 84.7c8 40.9 15.5 83 23.1 124.3l10.7-58.5 19.9 117 28.5-167.4 21.5 117.4 20.4-111.1 17.7 36 16-32.7 18.8 3 22.1 132.9 20.8-126.1 12.8 2 24.5 63 14.8-38.1 18.1 98.4 17.6-96.3 16.8 23.5 22.9-32.3 25.6 4C413.2 270.3 327.5 165.2 257 78.41l-68.4 50.19zm0 44.53v40.91c53.31 31 106.83 61.6 160.03 92.6-2.6 22.8-5.2 45.7-7.8 68.5l221.1 35-44.9-55.4-9.6 31.3-20.4-66.1-13.3 46.5-19.3-72.2-16.2 79-28-110.2-15.5 51.9-13.9-46.5-12.4 67.6-12.1-66z",BowArrow:"M331.734 20.443a4.421 4.421 0 0 0-1.802.327c-27.736 11.543-47.295 57.495-29.899 76.671 33.52 38.946 72.835 55.573 90.147 128.434 2.607 20.15 1.218 40.094 0 60.25-17.312 72.861-56.627 89.488-90.147 128.434-17.396 19.176 2.163 65.128 29.899 76.671 9.038 3.762 28.025-26.165 21.752-25.209-16.34 2.491-37.8-20.941-28.387-28.93 38.47-32.65 105.49-100.055 100.277-135.552-2.211-15.057-9.35-30.36-15.574-45.539 6.225-15.18 13.363-30.482 15.574-45.54 5.214-35.496-61.806-102.901-100.277-135.552-9.412-7.988 12.047-31.42 28.387-28.93 5.881.897-10.44-25.35-19.95-25.535zM152 24.23l-21.441 53.602L152 99.273l21.441-21.441zm-9 91.497v296.546l9-9 9 9V115.727l-2.637 2.636-6.363 6.364zm160 9.847v260.824l18-17.53V143.104zM152 428.727l-23 23v38.546l23-23 23 23v-38.546z",Healing:"M250.9 18.9c-23.9 2.99-45.3 30.65-45.3 66.99 0 19.91 6.8 37.41 16.8 49.61l12.2 14.5-18.7 3.5c-13 2.5-22.6 9.5-30.7 20.8-8.5 11.5-14.8 26.9-19.1 45.2-8 32.7-9.9 72.7-9.9 108.2h43.6l11.7 160.5c30.4 7 63.1 6.5 92.3 0l10.7-160.5H356c0-35.7-.5-76.4-7.8-109.7-3.9-17.9-10-33.7-18.2-45.1-8.2-11.1-18.5-17.8-33.3-20.1l-18.9-3 11.9-14.9c9.9-12.1 16.4-29.6 16.4-49.01 0-38.54-24-66.99-50.3-66.99h-4.9zm145 3.59v41.85h-41.8v50.16h41.8v41.6h49.9v-41.6h41.9V64.34h-41.9V22.49h-49.9zM52.92 62.89v30.58H22.39v36.63h30.53v30.4h36.4v-30.4h30.58V93.47H89.32V62.89h-36.4zM92.63 199.7v21.8H70.75v26.3h21.88v21.9h26.27v-21.9h21.8v-26.3h-21.8v-21.8H92.63zm355.07 62.4v21.8h-21.9v26.3h21.9v21.9H474v-21.9h21.8v-26.3H474v-21.8h-26.3zm-307.5 99.4v15h-15v18h15v15h18.1v-15h15v-18h-15v-15h-18.1zm230 45.8v15h-15v18h15v15h18v-15h15v-18h-15v-15h-18zM49.32 431.8v15h-15v18h15v15h18.01v-15h15v-18h-15v-15H49.32z",DungeonGate:"M193.571 26.027l35.192 83.99c14.877 7.658 33.121 6.696 47.488-1.279l40.283-85.976c-45.582-7.268-84.512-4.945-122.963 3.265zm137.3 7.606l-32.038 71.38c12.536 12.349 37.237 18.872 47.033 15.448l31.172-64.691c-12.422-8.392-27.428-15.886-46.168-22.137zm-154.86-1.97c-21.814 6.55-40.982 16.35-56.099 28.591 14.941 15.844 28.861 34.184 38.194 52.832 24.477 6.133 35.479-6.849 47.475-18.55zm-74.245 34.831c-36.541 32.91-66.523 76.42-78.068 125.215l65.957 3.353c12.006-30.53 24.552-56.284 54.231-72.755-9.883-20.24-23.626-39.403-42.12-55.813zm292.503-.29l-31.852 61.044c32.54 21.007 43.572 41.348 52.597 69l72.464-8.43c-9.612-55.894-42.206-107.047-93.209-121.614zm-52.233 137.2c4.757 12.937-15.842 29.7-9.07 39.428-4.011.85-8.874 1.642-14.385-8.957-1.126 12.49 2.172 19.603 12.168 29.209-2.682.783-8.045 2.75-12.08.566-1.24 7.386 10.867 13.863 20.725 14.832l8.392-2.175c-6.09-1.106-7.881-3.315-10.627-6.13 2.97-1.32 12.554-7.117 2.149-14.751 12.634-2.752 6.035-14.89 4.14-21.862 7.525 7.798 15.243 22.54 21.862 7.084 4.176 12.604 6.561 12.12 13.614 9.107 1.054 9.196-2.957 14.791-8.792 22.518l12.494-4.992c6.018-5.026 20.16-25.502 6.428-35.5 2.603 12.443-5.563 14.388-18.672-10.937-4.377 30.773-12.236-7.49-28.346-17.44zm-321.668 2.108v66.242l72.842-11.858 1.592-49.873zm143.486.363c3.732 8.72-14.487 45.226-18.865 14.453-13.109 25.325-23.908 24.26-21.304 11.817-13.732 9.998-1.347 33.458 4.671 38.484l11.229 3.001c-5.835-7.727-11.565-13.614-10.512-22.81 7.053 3.013 10.492 5.604 14.668-7 6.618 15.456 17.32-4.378 24.846-12.175-1.554 11.494-6.282 22.427 7.303 25.197-9.13 10.082 1.899 19.99-12.694 22.812l8.393 2.176c9.857-.97 20.385-10.606 19.144-17.992-4.035 2.183-7.818 3.376-10.5 2.594 9.996-9.607 10.662-21.46 9.536-33.95-5.511 10.6-7.917 11.738-11.752 13.698 6.77-9.728-5.927-32.285-14.163-40.305zm327.512 1.172l-77.57 5.687 1.156 79.192 75.524 2.842zM98.313 279.81l-79.955 9.779 1.202 99.754 83.54 1.152zm280.659 7.347l-28.332 7.031 21.455 68.315 16.125-5.043zm-246.961 3.348l-9.248 70.303 16.125 5.043 21.455-68.315zM412.269 310.3v83.58l79.166-8.031 2.289-75.55zm84.605 91.656l-88.934 9.947-1.16 80.727 90.674.586zm-395.822 2.002l-81.848 2.322-4.658 86.184h90z",MagicSwirl:"M247.79 18.734C137.967 17.596 19.874 96.94 19.73 244.53l21.403-51.395c-9.485 72.28-7.75 147.236 38.79 202.502L38.2 377.355c39.24 69.774 126.333 90.976 200.855 92.51C124.11 429.9 67.87 342.277 63.912 246.492c-6.722-211.78 260.658-217.694 340.78-75.77-3.417-19.492-8.623-38.426-15.618-56.11 77.406 89.155 59.293 214.875-21.29 253.036-24.25 3.95-48.93 12.06-60.954 19-58.548 33.802-6.27 126.536 53.225 92.188 9.44-5.45 23.404-17.303 36.494-31.352 64.36-59.52 98.1-118.24 93.108-188.94-6.52 29.1-19.175 57.904-35.623 84.683 63.158-146.822 7.956-263.89-144.838-301.354 12.097 5.835 23.503 13.63 33.873 23.36-57.415-23.752-131.123-22.62-186.884 3.505 28.066-26.2 64.776-43.73 102.2-49.642-3.52-.205-7.054-.325-10.597-.362zm-19.74 160.202l-19.843 100.566c-2.958 3.81-5.64 6.852-9.033 9.94l-25.688-49.096-22.705 11.93 31.37 60.945c4.48 11.474 10.02 20.68 15.162 28.524 28.063 42.803 64.547 35.252 95.303 9.555l87.28-48.452-12.71-22.498-66.136 36.94c-1.517-3.154-3.266-6.552-5.056-9.51l67.818-64.96-17.54-18.695-66.47 63.762c-2.356-2.318-4.238-4.527-6.765-6.54l45.084-78.085-22.733-13.127-45.864 78.297c-3.79-1.31-7.72-2.2-11.595-2.745l15.656-81.896-25.533-4.854z",WizardStaff:"M335.656 19.53c-24.51.093-48.993 5.235-71.062 15.626-22.46 10.577-43.112 34.202-58.375 62.563-15.264 28.36-25.182 61.262-27.69 88.75-7.487 82.112-51.926 155.352-159.78 252.56l-.188 21.44C89.216 403.443 139.915 346.632 176.313 290l.063.03c-9.293 32.473-22.623 63.18-43.594 87.97-31.47 35.584-69.222 71.1-114.468 106.53l-.062 8.25 25 .064h.47l1.28-1.156c24.405-16.498 48.607-31.488 72.594-41.5l.187.187-46.436 42.5 28.937.063c48.372-41.685 94.714-90.58 129.626-137 33.587-44.658 56.02-87.312 60.688-116.844-1.268-2.32-2.552-4.628-3.656-7.094-18.833-42.06-4.273-96.424 40.218-116.063 32.73-14.45 74.854-3.165 90.438 31.344.15.333.324.634.47.97 13.302 24.062 6.175 49.48-9.345 61.97-7.866 6.328-18.442 9.528-28.75 6.56-10.31-2.966-19.043-11.772-24.5-25.124l17.28-7.062c3.992 9.764 8.667 13.15 12.375 14.22 3.708 1.066 7.767.148 11.875-3.158 8.216-6.61 14.282-21.91 4.406-39.03l-.28-.47-.22-.5c-10.7-24.82-41.96-33.333-66.22-22.625-34.063 15.037-45.594 58.052-30.686 91.345 20.527 45.846 77.97 61.177 122.375 40.875 60.157-27.5 80.13-103.328 53.094-161.813-24.737-53.503-81.41-82.484-138.908-83.843-1.633-.04-3.272-.07-4.906-.063zm-25.75 26.72c3.238.035 6.363.348 9.406.906 10.343 1.898 19.946 6.753 29.032 13.25-30.623-5.437-58.324 4.612-80.78 24.782-22.44 20.152-39.16 50.59-45.783 84.718-4.655-11.358-7.166-21.462-6.686-31.72.296-6.343 1.715-12.956 4.78-20.217 9.094-18.016 21.032-33.946 35.22-46.69 7.824-7.026 16.39-13.07 25.53-17.905 10.932-5.212 20.522-7.22 29.282-7.125zm122.938 62.313c22.583 13.167 34.365 41.86 32.937 70.656-.564 11.395-3.466 22.975-8.905 33.624-12.48 18.937-35.53 25.51-49.97 20.875l-.092-.25c27.943-10.365 39.18-32.377 40.312-55.19.124-2.5.115-4.994-.03-7.468 1.447-13.31-.412-28.793-5.47-43.437-2.244-6.496-5.15-12.89-8.844-18.72l.064-.093zm-135.563 1.312c-20.97 19.342-29.406 35.252-33.25 51.25-3.848 16.023-2.788 32.84-2.905 52.875-.14 23.79-2.56 51.542-18.438 85.688-.005.012-.025.018-.03.03-21.095 26.753-45.276 52.25-68.907 67.376l-.063-.03c64.195-71.545 68.527-114.792 68.75-153.19.112-19.197-1.253-37.594 3.438-57.124.57-2.37 1.233-4.742 2-7.125h.03c8.098-17.036 16.572-26.058 25.47-31.563 7.18-4.44 15.035-6.697 23.906-8.187z",SplitArrows:"M135.3 38.88L25.22 73.93l74.73 87.97 12.75-44.5c44.9 15 73.8 35.5 91.6 58.3 20.6 26.2 27.5 56.2 25.7 88.9-3.6 65.4-45.7 139.7-83.8 185.5l27.6 23c31.7-37.9 65.6-91.6 82.2-149.5 16.6 57.9 50.5 111.6 82.2 149.5l27.6-23C327.7 404.3 285.6 330 282 264.6c-1.8-32.7 5.1-62.7 25.7-88.9 17.8-22.8 46.7-43.3 91.5-58.3l12.8 44.5 74.8-87.97-110.1-35.05 12.6 43.94c-50.8 16.8-86.7 40.98-110 70.68-10.3 13.2-17.9 27.2-23.3 41.9-5.4-14.7-13-28.7-23.3-41.9-23.3-29.7-59.2-53.88-110-70.68z",RuneSword:"M495.063 17.063L323.375 64.374 19.03 368.72v56.155l297.47-297.47c22.103-22.1 44.235-31.255 61.656-30.53 38.327 1.594 54.864 49.01 5.844 98.03L85.312 493h54.72L446 187.03l49.063-169.968zM360.78 126l-18.686.313.375 22.968-22.97-.374-.313 18.688 23.594.406.408 23.594 18.687-.313-.375-22.968 22.97.375.31-18.687-23.592-.406L360.78 126zm-69.092 61.5l-18.22 4.125 7.188 31.906 1.313 5.876 5.874 1.22 31.22 6.593 3.873-18.282-13.593-2.875 12.53-12.5-13.218-13.22-13.312 13.313-3.656-16.156zm-49.72 38.25l-2.25 28.156-27.468 1.813 1.25 18.655 30.844-2.03 17.937 17.936 13.22-13.217-17.5-17.5 2.594-32.313-18.625-1.5zm-43.437 55.625l-18.28 3.875 7.22 34.125-34.845-6.875L149 330.844l48.72 9.594 13.874 2.718-2.938-13.844-10.125-47.937zm-57 76.094l-16.78 16.78L97.062 368l-4.093 18.25 26.06 5.875 5.345 25.344 18.313-3.845-5.375-25.53 17.437-17.408-13.22-13.218zm-57.155 44.936l-18.688.313.376 22.967-22.938-.375L42.812 444l23.563.375.406 23.594 18.69-.314-1.095-65.25zm-53.844 66.03l-11.5 11.533V493h13.407l11.313-11.344-13.22-13.22z",ChestArmor:"M156.7 25.83L89 39.38c-.1 58.57-1.74 119.32-43.49 167.22C104.4 246.5 189 260.7 247 248.8v-99L108.3 88.22l7.4-16.44L256 134.2l140.3-62.42 7.4 16.44L265 149.8v99c58 11.9 142.6-2.3 201.5-42.2-41.8-47.9-43.4-108.65-43.5-167.22l-67.7-13.55c-12.9 13.88-20.6 28.15-32.9 40.53C308.9 79.78 289.5 89 256 89c-33.5 0-52.9-9.22-66.4-22.64-12.3-12.38-20-26.65-32.9-40.53zM53.88 232.9C75.96 281 96.07 336.6 102.7 392.8l65 22.8c4.2-52.7 28.2-104 63.7-146.1-55.1 6.3-122.7-5.8-177.52-36.6zm404.22 0c-54.8 30.8-122.4 42.9-177.5 36.6 35.5 42.1 59.5 93.4 63.7 146.1l65.2-22.9c6.6-56.8 26.6-111.8 48.6-159.8zM256 269c-40.5 43.1-67.7 97.9-70.7 152.7l61.7 21.6V336h18v107.3l61.7-21.6c-3.1-54.8-30.2-109.6-70.7-152.7zm151.7 143.4L297 451.1v18.8l110.2-44.1c.1-4.5.3-8.9.5-13.4zm-303.3.1c.3 4.5.4 8.9.5 13.4l110.1 44v-18.7l-110.6-38.7zM279 457.4l-23 8.1-23-8v19.6l23 9.2 23-9.2v-19.7z",Cloak:"M256 23.316c-27.177 0-58.578 5.75-79.525 17.967-20.688 13.774-43.22 60.756-43.22 60.756-3.112 5.22-6.173 10.658-9.16 16.376-36.372 69.627-61.496 175.763-62.4 317.686 46.593 26.853 97.436 44.53 142.05 52.582-21.736-14.917-40.667-38.325-55.18-67.618 36.913-4.56 78.545-9.817 107.314-9.818 29.802 0 73.456 5.63 111.32 10.29-14.484 29.072-33.326 52.308-54.946 67.144 44.615-8.052 91.458-25.727 138.05-52.58-.903-141.923-26.027-248.06-62.4-317.686-2.986-5.718-6.047-11.156-9.16-16.375v-.003s-22.53-46.98-43.22-60.754c-23.52-11.95-52.347-17.967-79.524-17.967zm-.045 16.22c30.187 3.09 57.525 4.198 76.307 24.67-18.46 21.81-45.975 49.5-76.29 49.503-30.302.002-66.432-30.935-76.27-49.468 17.72-19.566 53.18-24.537 76.253-24.707zM170.57 80c5.43 12.588 52.522 49.167 85.375 49.25C289.09 129.333 336 91.16 342.32 80c0 0 12.28 18.68 18.594 31.057l4.55 10.906c20.518 45.148 32.614 92.753 32.614 158.1 0 45.65-8.408 88.144-22.873 123.724-32.45-4.387-73.958-7.39-119.205-7.39-43.513 0-83.54 2.78-115.408 6.896-14.34-35.48-22.67-77.792-22.67-123.23 0-65.347 8.096-112.952 28.613-158.1l4.55-10.906C157.378 98.725 170.57 80 170.57 80z",LeatherBoot:"M230.313 18.22c-38.374 0-65.98 2.768-85.032 8.5-19.05 5.73-29.247 13.7-35.874 25.468-12.14 21.562-10.572 61.474-8.375 120.593 19.884-8.89 47.444-11.333 78.19-10.905 35.384.493 74.694 5.72 109.31 14.375 18.682-46.793 28.3-91.058 38-135.344.553 43.798.98 87.61-9.655 131.406 26.36 9.144 45.587 23.717 56.53 39.438 11.877-31.154 20.094-58.353 23.626-81.094 4.292-27.623 1.972-48.605-6.874-64.406-8.846-15.8-24.57-27.567-50.656-35.75-26.087-8.183-62.19-12.28-109.188-12.28zM171.97 180.53c-9.123.087-17.842.61-25.94 1.47-9.856 77.77-11.774 156.56-4.468 254.563 26.544 23.08 66.735 31.19 105.47 40.906-32.55 1.308-65.25.195-98.5-9.595 8.33 17.868 23.528 25.03 44 25.03H450.5c37.102 0 22.515-40.208 3.094-66.936-22.223-30.585-65.654-34.498-101.22-58.533l.126.22c-38.968-15.458-77.94.41-116.906 31.562 20.12-29.928 48.293-56.017 80.187-56.47 3.742-.053 7.544.276 11.376.97-3.076-8.267-5.614-16.393-7.656-24.376-33.092-22.49-73.682-16.99-118 2.5 22.384-19.514 49.346-35.1 75.438-35.625 13.233-.267 26.238 3.352 38.312 12.28-5.426-35.452-1.14-68.74 9.438-102.47-4.554-2.32-9.476-4.46-14.782-6.31l-12.375-2.126-2.717 9.656c-35.354-9.928-78.42-16.166-115.875-16.688-2.34-.032-4.674-.052-6.97-.03z",TwoCoins:"M264.4 95.01c-35.6-.06-80.2 11.19-124.2 34.09C96.27 152 61.45 182 41.01 211.3c-20.45 29.2-25.98 56.4-15.92 75.8 10.07 19.3 35.53 30.4 71.22 30.4 35.69.1 80.29-11.2 124.19-34 44-22.9 78.8-53 99.2-82.2 20.5-29.2 25.9-56.4 15.9-75.8-10.1-19.3-35.5-30.49-71.2-30.49zm91.9 70.29c-3.5 15.3-11.1 31-21.8 46.3-22.6 32.3-59.5 63.8-105.7 87.8-46.2 24.1-93.1 36.2-132.5 36.2-18.6 0-35.84-2.8-50.37-8.7l10.59 20.4c10.08 19.4 35.47 30.5 71.18 30.5 35.7 0 80.3-11.2 124.2-34.1 44-22.8 78.8-52.9 99.2-82.2 20.4-29.2 26-56.4 15.9-75.7zm28.8 16.8c11.2 26.7 2.2 59.2-19.2 89.7-18.9 27.1-47.8 53.4-83.6 75.4 11.1 1.2 22.7 1.8 34.5 1.8 49.5 0 94.3-10.6 125.9-27.1 31.7-16.5 49.1-38.1 49.1-59.9 0-21.8-17.4-43.4-49.1-59.9-16.1-8.4-35.7-15.3-57.6-20zm106.7 124.8c-10.2 11.9-24.2 22.4-40.7 31-35 18.2-82.2 29.1-134.3 29.1-21.2 0-41.6-1.8-60.7-5.2-23.2 11.7-46.5 20.4-68.9 26.1 1.2.7 2.4 1.3 3.7 2 31.6 16.5 76.4 27.1 125.9 27.1s94.3-10.6 125.9-27.1c31.7-16.5 49.1-38.1 49.1-59.9z",ForestCamp:"M350.5 33.05c-13.9 30.58-29.4 61.29-61.6 85.35 7.3 3.4 20.7 6.2 27.9 8.5-12.2 18.7-33 36.4-52 52.3 11.1 5.7 22.1 10.3 33.1 14-14.1 22.2-30.9 43.3-51.9 62.4 16.7 9.3 33.3 16.6 49.8 21.8-17.9 25.4-40.4 49.6-72.1 76.1 51.5 26.5 97 38.8 142.2 37.4 1.8 0 3.7.1 5.5.1v-.3c39.9-2.2 79.6-15 123.2-38-38.8-24.5-62.9-47.7-81.4-73.2 17.8-5.2 35.6-12.9 53.3-23.1-25.8-17.7-44.2-38.6-58.9-61.5 12.1-3.7 24.1-8.7 36.1-15-23.2-14.6-44.1-32.3-56.7-51.4 8.8-2.4 22.8-5.3 31.5-9.4-38.5-21.76-48.9-53.16-68-86.05zM173.6 336.8c-.1.3-.4.8-.6 1.1l19.4 139 72.2 1.2c-38.2-44.9-66-91.1-91-141.3zm-.6 1.2c-23.8 47.8-44.8 94.2-86.44 137.2l76.84 1.3zm-20.7 1.1c-24.1 8.9-54.17 16.9-82.31 15.8-11.18 39.8-26.38 80-52.57 115.8l46.65 1.6c43.13-40.8 64.23-85 88.23-133.2zm186.5 68.8l-2.7 70.4 43 .6L373 409c-11.6 0-23.1-.3-34.2-1.1z",HandBandage:"M238 20c-8.6 1.31-16.5 5.4-20.7 9.7l26.1 158.7-17.6 5.6-73-148c-5.9-.8-14.3.61-22.2 4.81-8.1 4.3-14.4 11-17.2 17.39l69.1 142.9-15.2 10.5-94.55-100.2c-5.8 1.2-13.1 5.5-19.1 12.1-6.2 7-10.2 15.8-11 22.8l96.05 103.6c69.9-31.4 140.4-54.2 210.9-76.1l10.4-47.2c-8.5.6-16.6-.6-24.1-3.2-7.2-2.5-13.9-6.2-20.2-10.8l-11.7 53-18.3-.5-24.2-151.39c-8.2-4.02-15.2-4.5-23.5-3.71zm94.4 11.13l-16.1 68.34c8.4 8.03 16.9 13.93 25.5 16.93 8.6 3 17.5 3.3 27.8 0l16.9-69.73v-.11c-3.7-14.58-42.4-21.77-54.1-15.43zM438.2 196.1c-5.7.1-12.1 1.4-19.1 3.9-19 6.6-41.6 21.3-64.6 35.5l-.5-.4c-59.7 34.3-118.1 69.2-169.8 110.4v2.1c21.6 2.9 51.6 11.2 80.3 20.6 23 7.6 44.6 15.6 59.9 22.6-2.3-22-2.6-42.5-1.6-60.9-8.7 4.2-17 7.6-25.3 9.9-18.1 5.1-36.5 4.7-52.7-5.1l9.7-16c11.2 6.8 23.1 7.3 38 3.1 14.9-4.2 32.3-13.5 51.4-25.6 35.9-22.7 77.7-54.9 125.5-78.2-5.9-11.3-12.3-17.2-19.1-19.9-3.6-1.4-7.7-2.1-12.1-2zm-93.1 7.9c-43.3 13.6-86.5 27.6-129.3 43.7 16.3 4.3 32.8 11 45.4 21.7 26.2-16.5 53.1-32.3 80.1-47.8 1.5-6 2.5-11.6 3.8-17.6zm-160.7 56c-11 4.5-21.9 9.1-32.8 13.9l15.7 16.9.2.1c8.1 8.4 12.8 19.6 15.1 33 20.1-15.5 41-30.1 62.5-44.1-16.1-10.7-41.3-17.2-60.7-19.8zm-53.2 51.1c-4.7-.1-12.6 2-21 5.7-9.1 4.1-18.98 10-28.03 16-4.74 3.1-9.18 6.3-13.25 9.2 12.94.6 26.58 1.7 40.38 4.9 19.1 4.5 37.9 13.4 51 29.9 8.5-17.2 8.2-29.5 1.2-41-9.5-12.9-22.7-24.2-29.4-24.7zm52.1 54.6c-1.1 13.4-3.4 27.9-5.6 39.5 61.2 9.5 110.1 34.1 160.2 55.3-4.7-16.7-8.2-32.8-10.6-48.3-11.6-6.2-39.4-17.3-68.4-26.9-27.4-9-56.6-16.8-75.6-19.6zm-21.2 29.7c-18 9.3-39.4 17.1-69.54 17.8-6.97 17.7-14.01 37.1-31.64 55.6 22.6.7 37.95-3.1 51.38-11 16.5-9.7 27.2-27 46.9-51.4zm11.9 27.4c-3.5 15.6-7.9 32.1-12.8 49.3 20.7-13.2 44.9-27.1 71.9-34.8-18.7-6.2-38.2-11.3-59.1-14.5zm92.1 26.7c-38.4 2.9-73.6 23.8-103.1 42.9h185.3c-1.2-3.2-2.3-6.4-3.4-9.6-26.9-10.8-52.5-22.7-78.8-33.3z",Compass:"M203.97 23l-18.032 4.844 11.656 43.468c-25.837 8.076-50.32 21.653-71.594 40.75L94.53 80.594l-13.218 13.22 31.376 31.374c-19.467 21.125-33.414 45.53-41.813 71.343l-42.313-11.343-4.843 18.063 42.25 11.313c-6.057 27.3-6.157 55.656-.345 83L23.72 308.78l4.843 18.064 41.812-11.22c6.693 21.225 17.114 41.525 31.25 59.876l-29.97 52.688-16.81 29.593 29.56-16.842 52.657-29.97c18.41 14.216 38.784 24.69 60.094 31.407l-11.22 41.844 18.033 4.81 11.218-41.905c27.345 5.808 55.698 5.686 83-.375l11.312 42.28 18.063-4.81-11.344-42.376c25.812-8.4 50.217-22.315 71.342-41.78l31.375 31.373 13.22-13.218-31.47-31.47c19.09-21.266 32.643-45.738 40.72-71.563l43.53 11.657 4.813-18.063-43.625-11.686c5.68-27.044 5.576-55.06-.344-82.063l43.97-11.78-4.813-18.063L440.908 197c-6.73-20.866-17.08-40.79-31.032-58.844l29.97-52.656 16.842-29.563-29.593 16.844-52.656 29.97c-17.998-13.875-37.874-24.198-58.657-30.906l11.783-44L309.5 23l-11.78 43.97c-27-5.925-55.02-6.05-82.064-.376L203.97 23zm201.56 85L297.25 298.313l-.75.437-40.844-40.875-148.72 148.72-2.186 1.25 109.125-191.75 41.78 41.78L405.532 108zm-149.686 10.594c21.858 0 43.717 5.166 63.594 15.47l-116.625 66.342-2.22 1.28-1.28 2.22-66.25 116.406c-26.942-52.04-18.616-117.603 25.03-161.25 26.99-26.988 62.38-40.468 97.75-40.468zm122.72 74.594c26.994 52.054 18.67 117.672-25.002 161.343-43.66 43.662-109.263 52.005-161.312 25.033l116.438-66.282 2.25-1.25 1.25-2.25 66.375-116.592z",OldLantern:"M256 24c-10.1 0-19.2 1.92-26.7 5.64C221.9 33.35 215 39.72 215 49s6.9 15.65 14.3 19.36c5.2 2.58 11.2 4.27 17.7 5.08v11.28h18V73.44c6.5-.81 12.5-2.5 17.7-5.08C290.1 64.65 297 58.28 297 49s-6.9-15.65-14.3-19.36C275.2 25.92 266.1 24 256 24zm0 18c7.6 0 14.4 1.66 18.6 3.74 3.3 1.63 4.1 2.97 4.3 3.26.1-.1.1-.1.1 0s0 .1-.1 0c-.2.29-1 1.63-4.3 3.26-4.2 2.08-11 3.74-18.6 3.74-7.6 0-14.4-1.66-18.6-3.74-3.3-1.63-4.1-2.97-4.3-3.26-.1.1-.1.1-.1 0s0-.1.1 0c.2-.29 1-1.63 4.3-3.26 4.2-2.08 11-3.74 18.6-3.74zm-40.9 60.7L203.4 152h105.2l-11.7-49.3zm-18.9 1.7c-6.7.3-13.2.8-19.5 1.7-14.9 2.1-28.9 6.4-39.1 16.5-3.1 3.2-3.9 5.8-5.2 9.3-1.3 3.5-2.5 7.7-3.8 12.6-2.4 9.8-4.9 22.6-7.5 37.5-5 29.8-10 67.9-14.1 106.1-4 38.1-7 76.2-7.99 106.1-.51 14.9-.53 27.7.13 37.7.33 5 .82 9.2 1.56 12.9.8 3.7 1.3 6.9 4.9 10.6 7.1 7 15.4 11 24 13.3l6.8-16.9c-6.9-1.5-12.5-4-17.3-8.5-.1-.4-.5-1.1-.8-2.2-.4-2.3-.9-5.9-1.2-10.4-.6-8.9-.6-21.3-.1-35.9 1-29.1 4-67 8-104.9 3.9-37.8 8.9-75.7 13.9-104.9 2.4-14.6 4.9-27.1 7.2-36.1 1.1-4.5 2.2-8.2 3.2-10.7.6-1.8 1.4-3 1.5-3.1 5.9-5.7 15.7-9.4 28.5-11.2 3.9-.6 8.2-1 12.5-1.2zm119.6 0l4.3 18.3c4.4.2 8.6.6 12.6 1.2 12.8 1.8 22.6 5.5 28.5 11.2.1.1.9 1.3 1.5 3.1 1 2.5 2.1 6.2 3.2 10.7 2.3 9 4.8 21.5 7.2 36.1 5 29.2 10 67.1 13.9 104.9 4 37.9 7 75.8 8 104.9.5 14.6.5 27-.1 35.9-.3 4.5-.8 8.1-1.2 10.4-.3 1.1-.7 1.8-.8 2.2-4.8 4.5-10.4 7-17.3 8.5l6.8 16.9c8.6-2.3 16.9-6.3 24-13.3 3.6-3.7 4.1-6.9 4.9-10.6.7-3.7 1.2-7.9 1.6-12.9.6-10 .6-22.8.1-37.7-1-29.9-4-68-8-106.1-4.1-38.2-9.1-76.3-14.1-106.1-2.6-14.9-5.1-27.7-7.5-37.5-1.3-4.9-2.5-9.1-3.8-12.6-1.3-3.5-2.1-6.1-5.2-9.3-10.2-10.1-24.2-14.4-39.1-16.5-6.3-.9-12.9-1.4-19.5-1.7zM213.2 170c-2.9 4.9-11.6 19.8-21.6 41.1 21.9 10.3 43.8 25.6 64.4 42.7 20.7-17.1 42.5-32.4 64.4-42.7-10-21.3-18.7-36.2-21.6-41.1zm-28.8 57.7c-10 24.5-17.6 51.3-15.5 68.2 1 7.7 7.3 19.6 15.1 31 15.6-19.6 35.7-41.2 58.1-61.2-18.9-15.4-38.9-28.9-57.7-38zm143.2 0c-18.8 9.2-38.8 22.6-57.7 38 22.4 20.1 42.5 41.7 58.1 61.2 7.8-11.4 14.1-23.3 15.1-31 2.1-16.9-5.5-43.7-15.5-68.2zM256 277.5c-23.7 21-45.2 44.2-60.7 64.2 7.8 9.4 13.9 15.6 16.5 18.3h88.4c2.6-2.7 8.7-8.9 16.5-18.3-15.5-19.9-37-43.3-60.7-64.2zM225.4 378c2.3 4.8 3.6 9.8 3.6 15 0 5.2-1.3 10.2-3.6 15h61.2c-2.3-4.8-3.6-9.8-3.6-15 0-5.2 1.3-10.2 3.6-15zm-59.3 48l-24.8 62h229.4l-24.8-62z",MeepleGroup:"M128 32c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 181.213 28 192.827 28 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 38.582 140.442 32 128 32zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 181.213 284 192.827 284 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 38.582 396.442 32 384 32zM128 294c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 443.213 28 454.827 28 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 300.582 140.442 294 128 294zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.004-42.31 21.193-6.6 3.771-12.353 7.564-16.684 11.64-4.33 4.076-7.527 8.666-7.527 14.081 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 443.213 284 454.827 284 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.273 22.072-4.414 4.803-1.44 9.17-3.106 12.633-5.103 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 300.582 396.442 294 384 294z",FurShirt:"M172.4 27.63c-14.8 7.64-27.9 15.41-40 23.26l-35.02 5.23c6.82 1.77 14.22 3.27 17.02 7.08-8.4 6-16.36 12.08-24.08 18.08-15.9 2.5-27.27 9-38.31 15.7l15.28 2.7C50.7 110.1 42.85 119.9 32.89 135.6l27.97-1.4c4.13 2.5 8.56 5 7.89 8.2-3.07 6.7-3.43 11.4-3.99 17.2l16.09-4.6c10.11 9 12.6 23.1 17.28 35.4 11.37-6 22.97-11.9 29.97-19.9L118 189.6c22.3-10.8 30.5-21.1 48-36-1.4 16.5-2.2 32.8-2.6 49.1-13.8 22.7-17.9 44.9-16.6 68.1 5.5-6.3 11.1-18.3 16.6-12.9 0 4.3.2 8.6.3 12.8-7.2 4-10.2 16.4-14.8 25.5 5.1-2.9 5.1-6.7 15.3-8.7.5 12.1 1.1 24.3 1.8 36.4 22.2 4.6 44.4 6.9 67 7.5 11.7 3.6 19 8.9 25.1 14.7l1.2-14.7c16.1-2.3 29.3 3.8 45.2 8.6l19.3-14.3c4.2-.6 8.5-1.2 12.8-1.8l-1.9 13.2 8.2-14.2c3.1-.5 6.2-1 9.4-1.5.3-3.8.7-7.7 1.1-11.5l17.7 12.8-11.3-34.1 11.3 10.5-13.2-33.3c.5-4.9.9-9.8 1.3-14.6l13.4 14.1c-5.3-33.1-8.5-76.3-14.9-106l16 4.5 27.7 24.3-4-17.5c11.8 2.3 20.7 6 31.8 10.8 12-20.3 7.5-34.4 36.7-40.9l-6.2-29.3c5.3-3.8 13.1-5.2 19.4-7.4-16.3-4.62-30.9-15.02-50.7-31.12l10.2-5.69c-8.2-2.23-19.1.58-26.3-4.08l23.3-13.54c-1.4-.59-35.2-1.37-43.5 2.08-15.3-8.27-32.1-16.12-51.8-23.07-9.3 6.8-11.5 10.51-21.2 15.21l-5.6-10.61c-3.1 8.77-8.9 16.32-16.7 19 1.6-6.34 5.6-19 5.6-19-7.4 8.24-12.9 16.69-26.2 24.26-17.8 2.91-36.5 1.65-56.1-4.8-1.7 7.1.4 13.42 2.1 19.84-12.8-6.1-13.8-16.7-18-26.1-10.3-4.72-20.9-10.86-31.8-18.55zM364.1 357.5c-42.6 10.7-86.9 18.6-129.5 17.1l18.9 13.2-47.6-15.7c-17.7-2.6-35-7.1-51.6-14.1-7.3 10.7-27.3 17-39.7 23.2l26.5-1.3c-6.5 15.7-19.4 27.7-30.6 41 0 0 10.6-2.5 17.1-4.3 27.3 15 56.1 29 67.9 52.7 42.8 22.9 81.8 16.6 119.7 1.8 7.1-11.9 15.7-22.7 26.6-31.9 22.1-5.9 29.6-2 40.4-.3-5.7-5-6.3-11.8-17.4-15 10.8-5.6 23-10 36.9-13.2-3.6-6.5-7.4-13-11.6-19.4l22.3 6.7c-19.5-11.9-34.5-24.9-48.3-40.5z",Anvil:"M128.688 115.594v147.75h285v-147.75h-285zm-111.844 20.47c17.374 47.14 54.372 80.413 94.906 93.81v-93.81H16.844zm414.375 12.31v88.657c21.457-9.083 42.92-25.257 64.374-47.374-21.52-22.562-42.633-35.173-64.375-41.28zm-226.25 132.47c-12.15 38.536-33.897 71.5-60.595 100.47l257.844-.002c-28.705-29.016-49.952-62.054-61.5-100.468H204.97zM101.843 400v43.78h337.562V400H101.844z",SewingNeedle:"M56.813 18.438c-.47-.005-.938.014-1.407.03-.625.023-1.252.066-1.875.126-7.468.72-14.682 4.148-22.31 11.125-9.985 9.128-12.863 17.66-11.407 27.718 1.455 10.056 8.353 22.236 21.125 34.906 2.895 2.872 6.126 5.737 9.593 8.625 1.27 1.055 2.565 2.13 3.907 3.186 1.122.882 2.266 1.775 3.438 2.656.232.175.454.358.688.532C74.71 119.38 95.558 131.28 120.25 142.22c159.723 161.31 288.815 297.553 374.594 352.124-51.11-85.624-187.432-214.62-350-375.531-10.23-23.802-21.115-43.71-32.094-59.282 35.46-10.19 82.517-2.294 125.75 40.94 40.243 40.242 52.642 90.776 41.375 128.343 4.89 4.914 9.883 9.913 14.688 14.75 19.07-46.1 4.573-108.895-42.844-156.313-35.694-35.693-75.48-50.324-111.032-50.22-1.147.005-2.3.03-3.438.064-21.844.65-41.957 6.898-58.344 17.187-2.884 1.812-5.663 3.757-8.312 5.814 1.33 3.094 2.758 5.884 4.406 8.218 1.92 2.72 4.004 4.936 6.906 6.688 2.202-1.717 4.498-3.375 6.938-4.906 1.063-.668 2.145-1.34 3.25-1.97 8.196 10.088 15.465 24.624 25.47 47.25-23.907-10.568-38.822-18.04-49.033-27 .024-.03.04-.063.064-.093-.433-.33-.867-.655-1.28-1-.013-.008-.022-.02-.033-.03-11.215-10.375-16.532-22.934-22.31-44.5 5.988 1.605 11.256 3.19 16 4.844 8.53-6.46 17.51-11.71 26.81-15.875-9.5-7.738-18.552-11.93-26.686-12.97-1.443-.185-2.87-.3-4.282-.313zM493.28 64.374c-77.985 0-125.587 28.886-146.124 69.406-20.536 40.52-13.994 90.39 9.688 131.407 11.385 19.72 17.807 40.687 19.187 61.22 6.27 6.475 12.425 12.867 18.47 19.187 2.31-29.955-5.072-61.35-21.47-89.75-21.13-36.602-26.155-80.112-9.186-113.594 16.97-33.481 55.94-59.188 129.437-59.188V64.376zM37.907 114.938c-2.894 23.925 6.18 50.21 29.532 73.562l13.218-13.188c-15.97-15.97-23.188-31.833-24.437-46.593-6.646-4.51-12.754-9.102-18.314-13.782zM124.062 277c-24.466-.028-45.04 4.92-61.343 13.656-24.842 13.31-39.363 35.865-40.75 60.47-2.78 49.207 44.38 102.65 140.405 118.28 101.63 16.544 170.303-9.184 205.406-54.062 1.01-1.29 1.988-2.59 2.94-3.906-4.552-4.232-9.148-8.52-13.783-12.875-1.233 1.79-2.52 3.55-3.875 5.28-29.97 38.315-90.355 62.97-187.687 47.126-90.394-14.715-126.796-62.527-124.75-98.783 1.023-18.127 10.982-34.37 30.938-45.062 19.955-10.692 50.267-15.364 90.5-7.47 34.077 6.69 62.938 3.47 85.437-6.936-4.72-4.65-9.49-9.33-14.28-14.064-17.545 6.452-39.89 8.088-67.564 2.656-14.895-2.923-28.778-4.297-41.594-4.312z"}});var Fy=Cg(()=>{Wu();V1();Z1();ou();Pf();cm();Su();Zs();Su();Su();Km();Zm();var ce=n=>document.getElementById(n),{sin:vr,cos:Ms,min:Bt,max:dn,hypot:li,PI:ts}=Math,Pe=sa(),Cn=sa(2573883,0,"000000",{npc:"elric",stage:4,armed:!0}),ln=Array.from({length:7},(n,e)=>e===4?qm():Gm(e===6));function ir(n,e,t){n.position.set(e,En(e,t)+.04,t)}ir(Pe,0,5);ir(Cn,-2.8,-1);Cn.rotation.y=3.65;ln.forEach(n=>n.visible=!1);document.body.classList.toggle("wander",localStorage.wander==="1");var ag=JSON.parse(window.initialHero),Zf=!ag,z={name:"Aldric",level:1,xp:0,coins:Zf?0:12,points:0,power:0,armor:0,potions:Zf?0:4,kills:0,spec:0,pin:0,taken:{},stage:0,boss:!1,...Zf?{story:tm(),creating:!0}:ag},ci=()=>_r[z.spec],Re=z.story;document.body.classList.toggle("campaign",!!Re);var og=()=>kn(z)?Re&&!Re.done.H12&&z.chosen==null?ci().order:ci().name:"Durchreisender",Jr,ui=lm(z,{distance:([n,e])=>li(n-Pe.position.x,e-Pe.position.z),away:()=>!!_e,setWorkshop:Uf,save:_n,panel:$e,hud:(n,e)=>{document.body.classList.toggle("prologue",!kn(z)),document.body.classList.toggle("covered",!Re.cover),document.body.classList.toggle("carrying",!!Re.carry),document.body.classList.toggle("trained",!!Re.done.H12),ce("region").textContent=e},npc:n=>$e({Bram:13,Lysa:14,Elric:6,Falk:17,Mara:18,Nero:19}[n]),act:n=>Pe.action?.(n),message:n=>{Jt(n),st(n)},miss:()=>Bi("hurt"),complete:(n,e,t=0)=>{if(Rn(),t>z.level)for(;z.level<t;)z.level++,z.xp=0,st("Stufe "+z.level+" \xB7 2 Talentpunkte"),Bi("level");Pe.setLook?.({...ho(z),spec:z.spec,gear:z.gear.join("")}),da(),n||e?Du(n,e):_n(),t&&(Et=qt())},report:(n,e,t,i)=>{Jr={title:n,line:e,item:t,earned:i},Jt(e.split(`
`)[0],"#ffe7bb"),$e(21)}});W1(z);z.lessons??=[!1,!1,!1];var Fu=(n,e="000000",t=ho(z))=>sa(_r[n].color,n,e,t),_e="",Nn=0,Hi=null,lg=ln,Yf,hp=["Aschewachen","Bruder Veyr","Die Zwillingsw\xE4chter","F\xFCrst Malrec","Heiligtum befreit"],Xn=[["Bittere Medizin","Sammle f\xFCr das Lazarett drei Mondkr\xE4uter am S\xFCdweg.","herb",[[2,0],[-5,-5],[6,-8]]],["Der verschwundene Sold","Finde das gestohlene Silber des Zahlmeisters \xF6stlich von Elric.","chest",[[9,1]]],["Wachtfeuer","Erwecke die beiden blauen Steine an den Flanken des Passes.","stone",[[-6,-9],[11,-15]]],["Auf den Spuren der Schmuggler","Durchsuche die beiden Verstecke am Westhang.","chest",[[-10,-15],[-10,-25]]],["Ein Trunk f\xFCr den Winter","Pfl\xFCcke Frostbl\xFCten bei den W\xF6lfen im Norden.","herb",[[7,-20],[-4,-28],[6,-34]]],["Der letzte Bote","Hol die versiegelten Befehle unterhalb der Festung.","chest",[[4,-38]]],["Das gebrochene Siegel","Ber\xFChre die Obelisken im Norden, um die vergessene Kapelle zu finden.","stone",[[-7,-34],[8,-40]]],["Kopfgeld der Wache","Erlege sechs W\xF6lfe am Pass.",null,6],["Der gefallene Chor","Besiege beide Wachen im Versunkenen Chor. \xD6ffne das Verlies mit J.",null,2],["Ein Schwur in Asche","Bezwinge Bruder Veyr im Kirchenschiff. Weiche den roten Kreisen aus.",null,1],["Doppelter Verrat","Besiege die Zwillinge, die den Altar bewachen.",null,2],["Die hohle Krone","T\xF6te F\xFCrst Malrec am Altar und hole die verschollene Krone zur\xFCck.",null,1]],Io=[];Xn.forEach(([n,e,t,i],r)=>{t&&i.forEach(([s,a],o)=>{let l=Vl(s,a,t);l.job=r,l.key=r+"-"+o,Io.push(l)})});Xn.push(["W\xF6lfe vor dem Tor","Vertreibe drei Waldw\xF6lfe vom Nordweg. Das Rudel jagt gleich hinter den Laternen.",null,3],["Der schwarze Fang","Jage Schwarzfang unter der Festung am n\xF6rdlichen Ende des Weges.",null,1]);Xn.push(["Feuer und Eisen","Hol zwei Kisten mit Erz aus dem Osten. Eine liegt am alten Fachwerkhaus, die zweite weiter oben am Hang.","chest",[[7,-6],[13,-16]]],["Die Spur am Wasser","Suche Falks Jagdzeichen am Steg und am Nordufer des Sees.","stone",[[-12,-19],[-13,-30]]],["Der Atem des Sees","Pfl\xFCcke drei Wassersterne. Folge dem Schilf am \xF6stlichen Seeufer.","herb",[[-10,-17],[-9,-22],[-10,-27]]],["Ein Weg f\xFCr zwei Herren","Vermesse den Weg vom S\xFCdtor \xFCber den Seeweg bis zum alten Bogen. Entscheide danach bei Nero, wer deine Karte bekommt.","stone",[[0,16],[-6,-20],[4,-30]]]);for(let n=14;n<18;n++)Xn[n][3].forEach(([e,t],i)=>{let r=Vl(e,t,Xn[n][2]);r.job=n,r.key=n+"-"+i,Io.push(r)});var Ss=["Lysa","Bram","Elric","Bram","Lysa","Elric","Elric","Bram","Elric","Elric","Elric","Elric","Elric","Elric"];Ss.push("Bram","Falk","Mara","Nero");var ws=[12,13,14,15,16,17,0,1,2,3,4,5,6,7,8,9,10,11];function wo(n){return Xn[n][2]?Io.filter(e=>e.job===n&&z.taken[e.key]).length:z.taken[n]||0}function up(n){return Xn[n][2]?Xn[n][3].length:Xn[n][3]}if(!z.journal){z.journal={};for(let n=0;n<12;n++)wo(n)&&(z.journal[n]=wo(n)>=up(n)?"closed":"active");z.stage>0?z.journal[12]="closed":z.kills&&(z.taken[12]=z.kills,z.journal[12]="active"),z.stage>1?z.journal[13]="closed":z.boss&&(z.taken[13]=1,z.journal[13]="active")}function yn(n){return Re&&(n<14||n===17||!Re.done.H05)||n===13&&z.journal[12]!=="closed"?"locked":z.journal[n]?z.journal[n]==="closed"?"closed":wo(n)>=up(n)?"ready":"active":"available"}function ep(){return[z.pin,...ws].find(n=>yn(n)==="active"&&(!_e||n>=8&&n<12))}function Wl(n,e){yn(n)==="active"&&(e?z.taken[e]=!0:z.taken[n]=wo(n)+1,n===12&&(z.kills=wo(n)),n===13&&(z.boss=!0),Jt(Xn[n][0]+" \xB7 "+Au(n),"#ffdf87"),st(Au(n)),_n())}function Au(n){return yn(n)==="available"?"Sprich mit "+Ss[n]:yn(n)==="ready"?"Zur\xFCck zu "+Ss[n]:yn(n)==="closed"?"Erledigt":(Xn[n][2]?{stone:"Obelisken",herb:"Kr\xE4uter",chest:"Verstecke"}[Xn[n][2]]:n===12||n===7?"W\xF6lfe":n===13?"Schwarzfang":"Gegner")+" \xB7 "+wo(n)+" / "+up(n)}function tp(n){let e=ui?.marker(n);if(e)return"<b>"+e+"</b>";let t=ws.filter(s=>Ss[s]===n),i=t.some(s=>yn(s)==="active"),r=t.some(s=>yn(s)==="available");return t.some(s=>yn(s)==="ready")?"<b>?</b>":i?'<b class="pending">\u2026</b>':r?"<b>!</b>":""}function ly(){ui?.sync();for(let e of Io)e.visible=!_e&&yn(e.job)==="active"&&!z.taken[e.key];let n=[...new Set([...ws.filter(e=>yn(e)==="ready"),ep(),...ws.filter(e=>yn(e)==="active")])].filter(e=>e!=null);if(!n.length&&!Re){let e=ws.find(t=>yn(t)==="available");e!=null&&n.push(e)}ce("quests").innerHTML=(_e?"<button>\u25C6 "+hp[Nn]+"<small>"+(Nn===4?"Mit J verlassen":"Kampf "+(Nn+1)+" von 4")+"</small></button>":"")+(Re&&!_e&&ui.target?'<button class="mainTask"><span>'+ui.target.q.title+"</span><small>"+ui.target.label+'</small><small id="range"></small></button>':"")+n.slice(0,_e||Re?1:2).map(e=>"<button>\u25C6 "+Xn[e][0]+"<small>\u25C7 "+Au(e)+"</small></button>").join(""),fa.innerHTML=tp("Elric")+"W\xE4chter Elric"}function cy(n){return{id:n===12?"g"+ti(z)+1:n<8?"g"+[3,5,4,3,5,4,3,5][n]+(n>2?2:1):null,xp:n===12?50:n===13?100:n<8?45:80,coins:n===12?0:n===13?30:10}}function hy(n,e,t,i){let r=bi[n-17],s=r?.name??{6:"Elric",13:"Bram",14:"Lysa"}[n],a=()=>!_e&&(n===6?ft(Cn)<4:r?ft(r.actor)<3.4:s&&ft(Si[n-13].actor)<3.35);if(Re)e.classList.add("storyPanel"),ui.journal(s,t,i),s&&((n===13||n===14)&&i("Handeln",()=>{a()&&$e(n-2)}),Re.done.H05&&ng(s,t,i,a),e.querySelector(".chronicle,h3")||t("<p>\u201E"+{Bram:"H\xF6rst du das? Das Rad steht und im Fels klopft es trotzdem.",Lysa:"Wenn du trockenen Stoff suchst, komm unter das Dach.",Mara:"Bleib mit den nassen Stiefeln vor der Schwelle.",Falk:"Die W\xF6lfe laufen heute ganz ohne Scheu bis an den Steg.",Nero:"F\xFCr den Weg ins Tal bist du einen Tag zu sp\xE4t.",Elric:"Die Stra\xDFe ist f\xFCr Wagen gesperrt."}[s]+"\u201C</p>"));else if(s){let o=ws.some(c=>Ss[c]===s&&yn(c)==="active"),l=ws.some(c=>Ss[c]===s&&yn(c)==="ready");t("<p>"+(l?"\u201EDa bist du ja wieder. Hier ist dein Lohn.\u201C":o?"\u201EWie l\xE4uft\u2019s? Das hier fehlt mir noch.\u201C":n===6?"\u201EWir brauchen Leute, die den Nordweg sichern. Traust du dir das zu?\u201C":r?"\u201ESei gegr\xFC\xDFt, Wanderer.\u201C":"\u201ESuchst du Arbeit oder willst du handeln?\u201C")+"</p>"),r&&!o&&!l&&yn(14+bg.indexOf(s))!=="closed"&&t("<p>\u201E"+r.line+"\u201C</p>"),!r&&n!==6&&i("Handeln",()=>{a()&&$e(n-2)}),ng(s,t,i,a)}else t("<h3>Lehrmeister und Wege</h3><small>Bram am Markt \xB7 Falk vor dem See im Westen \xB7 Mara und Nero im S\xFCden. Mit Umschalt + M \xF6ffnest du die Karte.</small>"),yn(17)==="closed"&&!z.route&&t("<p>Entscheide bei Nero, wer die Karte bekommt.</p>"),t("<small>Hol dir die Auftr\xE4ge pers\xF6nlich ab. Elric bewacht die Stra\xDFe, Bram steht am Weststand und Lysa am Oststand.</small>");for(let[o,l]of[["ready","Zur Abgabe bereit"],["active","In Arbeit"],["available","Verf\xFCgbar"],["closed","Erledigt"]]){let c=ws.filter(h=>(!s||Ss[h]===s)&&yn(h)===o);if(!(!c.length||s&&o==="closed")){t("<h3>"+l+" \xB7 "+c.length+"</h3>");for(let h of c){let{id:f,xp:u,coins:d}=cy(h),m=Xn[h][0];if(o==="closed"){t("<small>\u2713 "+m+"</small><br>");continue}t('<section class="questCard"><strong>'+m+"</strong> \xB7 "+Ss[h]+"<p>"+Xn[h][1]+"</p><small>"+(s&&o==="available"?"Lohn":Au(h))+"<br>"+u+" EP"+(d?" \xB7 "+tr(d):"")+(f?" \xB7 "+At[f].name:"")+(h<12?" \xB7 Heiltrank":"")+"</small></section>"),s&&o==="available"?i("Annehmen \xB7 "+m,()=>{!a()||yn(h)!==o||(z.journal[h]="active",z.pin=h,Jt("Angenommen \xB7 "+m,"#ffe899"),_n(),Rn(),st(m))}):s&&o==="ready"?i("Abgeben \xB7 "+m,()=>{!a()||yn(h)!==o||(z.journal[h]="closed",(h===12||h===13)&&(z.stage=h-11),h<12&&z.potions++,f&&(Mo(f),h===12&&!z.gear[ti(z)]&&ua(f)),Jt("Abgeschlossen \xB7 "+m,"#ffce77"),Du(u,d),Rn(),h>=14&&$e(n))}):o==="active"&&i(h>=8&&h<12?"Verlies \xF6ffnen":"Auf Karte verfolgen",()=>{z.pin=h,_n(),$e(h>=8&&h<12?10:4)})}}}}var hi=[],Eu;function uy(n){let e=ln[n],t=_e?n===5||n===2:n===6,i=[ti(z),Re&&!Re.done.H15?5:3,4,5],r=i[Math.floor(Math.random()*4)],s=[];!_e&&n!==4&&!t&&z.lessons[1]&&s.push("pelt"),_e||s.push(t?"fang":n===4?"feder":"pelt"),(t||Math.random()<(_e?.48:.12))&&s.push("g"+(_e&&n===5?ti(z):r)+(_e?n===5?4:n===2?3:2:t?2:1));let a=Vl(e.position.x,e.position.z,"chest");a.scale.setScalar(.68),Object.assign(a,{contents:s,coins:_e?t?15:5:t?12:3,source:Ro(n),area:_e,expires:Date.now()+18e4}),hi.push(a),Jt(a.source+" hinterl\xE4sst Beute. In der N\xE4he F dr\xFCcken.","#ffd28d")}function dp(n){let e=hi.indexOf(n);e<0||(hi.splice(e,1),rt.remove(n),n===Eu&&(Eu=null,bn===15&&Rn()))}function Ru(){return hi.filter(n=>n.area===_e&&ft(n)<3.5).sort((n,e)=>ft(n)-ft(e))[0]}function cg(){let n=0,e=0;for(let i of[...hi])if(!(i.area!==_e||ft(i)>=3.5||Date.now()>=i.expires)){n++,e+=i.coins;for(let r of i.contents)mn(z,r),Jt("Erhalten "+At[r].name,Ki[At[r].rank]);dp(i)}if(!n)return st("Keine Beute in Reichweite");z.coins+=e,_n(),Bi("coin");let t=n+" \xD7 Beute \xB7 "+tr(e);st(t),Jt(t)}function fp(n){if(ft(n)>=3.5)return st("Geh n\xE4her an die Truhe heran");if(z.autoLoot)return cg();Eu=n,$e(15)}function dy(n,e){let t=Eu;if(!t)return Rn();n("<h3>"+t.source+"</h3><small>Pers\xF6nliche Beute \xB7 Bleibt bis zu 3 Minuten liegen</small>");function i(r){if(!hi.includes(t)||t.area!==_e||ft(t)>=3.5)return Rn();(!r||r==="coins")&&(z.coins+=t.coins,Jt("Erhalten "+tr(t.coins)),t.coins=0);for(let s=t.contents.length-1;s>=0;s--)(!r||t.contents[s]===r)&&Mo(t.contents.splice(s,1)[0]);_n(),!t.coins&&!t.contents.length?dp(t):(bn=-1,$e(15))}t.coins&&e(Fn("TwoCoins")+tr(t.coins),()=>i("coins"));for(let r of t.contents){let s=At[r];e(Fn(s.icon,Ki[s.rank])+s.name+" \xB7 "+Il[s.rank],()=>i(r))}e("Alles nehmen",()=>i())}var ca=()=>100+(z.level-1)*25;z.builds??={};function Cu(){return z.builds[z.spec]??={}}function nr(n){return Cu()[n]||0}function yo(){return 2*(z.level-1)-Object.values(Cu()).reduce((n,e)=>n+e,0)}function pp(n){return Re&&n<7&&!kn(z)||Re&&n>=2&&n<7&&!Re.done.H12&&[2,6].includes(n)?!1:n<2||n>=7||nr(n)>0}function mp(){return+(1.05-.05*Wn(z,ti(z)).rank-.045*nr("tempo")).toFixed(2)}function gp(n,e=1,t=Wn(z,ti(z))){return Bt(80,Math.round(ci().power*([17,26,21,32][n]+z.power*4+(z.honed?2:0)+nr("power")*3+t.bonus+z.level)*e))}function np(n=Wn(z,ti(z))){return(gp(0,1,n)/(1.05-.05*n.rank-.045*nr("tempo"))).toFixed(1)}function fy(){let n=e=>[e,un[e][0],un[e][1],un[e][5],1];return[[ci().name,n(2),["power","RuneSword","St\xE4rke","+3 Grundschaden je Rang",3],n(6)],["\xDCberleben",n(4),["guard","ChestArmor","Z\xE4higkeit","+20 Lebenspunkte je Rang",3],["ward","ShieldBash","Geh\xE4rtete Platte","\u22121 erlittener Schaden je Rang",3]],["Erkundung",n(3),n(5),["tempo","BootKick","Flinke H\xE4nde","Schnellere Grundangriffe je Rang",3]]]}function py(n,e,t,i){n.className="talents",e('<div class="points">Stufe '+z.level+" \xB7 "+z.xp+" / "+ca()+" EP &nbsp; \u25C6 &nbsp; "+yo()+' Punkte \xFCbrig</div><div id="paths"></div>'),fy().forEach(([r,...s])=>{let a=document.createElement("section");a.innerHTML="<h3>"+r+"</h3>",ce("paths").append(a),s.forEach(([o,l,c,h,f],u)=>{let d=document.createElement("button"),m=Re&&!Re.done.H12&&[2,6].includes(o)||u>0&&!nr(s[u-1][0]),w=nr(o)>=f;d.className=w?"learned":m?"blocked":"",d.disabled=m||w||yo()<1,d.innerHTML=Fn(l)+"<strong>"+c+"</strong><small>"+h+"</small><em>"+(m?Re&&!Re.done.H12&&[2,6].includes(o)?"Nach der Aussage":"Ben\xF6tigt "+s[u-1][2]:f===1?"Taste "+xy(o)+(w?" \xB7 Gelernt":" \xB7 1 Punkt"):nr(o)+" / "+f+(w?"":" \xB7 1 Punkt"))+"</em>",d.onclick=()=>{if(!yo()||m||w)return;let x=qt();Cu()[o]=nr(o)+1,Et=Math.round(Et*qt()/x),da(),i()},a.append(d)})}),e("<small>Jede Stufe bringt zwei Punkte. Lerne einen Rang des vorigen Talents, um das n\xE4chste freizuschalten. Jede Spezialisierung hat eigene Talente.</small>"),!_e&&Object.keys(Cu()).length&&t("Punkte zur\xFCcksetzen",()=>{let r=qt();Ao=Eo=So=0,z.builds[z.spec]={},Et=dn(1,Math.round(Et*qt()/r)),da(),i()})}var Jm=2.74;function my(n,e,t,i){n.className="sheet",e('<div class="sheetHead"><strong id="sheetName"></strong> \xB7 '+og()+" \xB7 Stufe "+z.level+'</div><div class="sheetBody"><div class="doll"><canvas id="model" width="420" height="510"></canvas><small>\u2194 Zum Drehen ziehen</small></div><div id="wear"></div><div id="numbers"></div></div><div id="swap"></div><div class="sheetLinks"></div>'),ce("sheetName").textContent=z.name;let r=ce("model"),s=()=>Kf(Pe,r,Jm);s(),r.onpointerdown=h=>r.setPointerCapture(h.pointerId),r.onpointermove=h=>{h.buttons&&(Jm+=h.movementX*.02,s())};let a=[["Leben",Math.ceil(Et)+" / "+qt()],["Schaden",kn(z)?gp(0):"\u2013"],["Angriffszeit",kn(z)?mp()+" s":"\u2013"],["Waffen-SPS",kn(z)?np():"\u2013"],["Abwehr",z.armor*2+Wn(z,4).bonus+nr("ward")],["Lauftempo","+"+Wn(z,5).bonus+"%"],["Erfahrung",z.xp+" / "+ca()],["Talentpunkte",yo()],["Geldbeutel",tr(z.coins)]];ce("numbers").innerHTML=a.map(([h,f])=>"<div>"+h+"<strong>"+f+"</strong></div>").join("");let o=h=>{let f=Object.keys(z.bag).map(u=>At[u]).filter(u=>u.type===h.type&&u.id!==h.id);h.type===3&&Re&&h.id!=="leinen"?f.push(At.leinen):h.rank&&f.push(At["g"+h.type+"0"]),ce("swap").innerHTML="<small>"+Pl[h.type]+" \xB7 "+(f.length?"Ersatz w\xE4hlen":"Kein Ersatz im Rucksack")+"</small>";for(let u of f){let d=document.createElement("button");d.style.color=Ki[u.rank],d.textContent=u.name+" \xB7 "+(u.type<3?np(u)+" SPS":"+"+u.bonus+(u.type===5?"% ":" ")+_g(u)),d.onclick=()=>{ua(u.id),i()},ce("swap").append(d)}};for(let h of su(z)){let f=document.createElement("button");f.innerHTML=Fn(h.icon,Ki[h.rank])+"<span>"+h.name+"<small>"+Pl[h.type]+" \xB7 "+Il[h.rank]+"</small></span>",f.style.color=Ki[h.rank],f.dataset.key=h.id,f.onclick=()=>o(h),ce("wear").append(f)}e('<h3>Beutel</h3><small>Zum Ausr\xFCsten auf den passenden Platz ziehen oder rechtsklicken. Zum Ablegen zur\xFCck in den Beutel ziehen.</small><div class="bagGrid pouch"></div>');let l=n.querySelector(".pouch");for(let h of Object.keys(z.bag).concat(z.potions?["potion"]:[])){let f=At[h];if(!f)continue;let u=document.createElement("button");u.dataset.key=h,u.title=f.name+" \xD7 "+Tn(z,h),u.innerHTML=Fn(f.icon,Ki[f.rank]),u.onclick=()=>f.type<6?o(Wn(z,f.type)):$e(1),l.append(u)}l.children.length||(l.textContent="Leerer Beutel"),Sf(n,z,ua,i,st),o(su(z)[Re?1:0]);let c=(h,f)=>{let u=document.createElement("button");u.textContent=h,u.onclick=f,n.querySelector(".sheetLinks").append(u)};c("Klassen [H]",()=>$e(9)),c("Rucksack [B]",()=>$e(1)),c("Umbenennen",()=>{ce("swap").innerHTML='<input id="rename" maxlength="14"><button>Namen speichern</button>',ce("rename").value=z.name,ce("rename").focus(),ce("swap").querySelector("button").onclick=()=>{z.name=ce("rename").value.replace(/[^a-zA-Z0-9 ]/g,"").trim()||"Aldric",i()}})}function ip(){return Io.filter(n=>n.visible&&ft(n)<2.9&&(!Co()||ft(n)<ft(Co().actor))).sort((n,e)=>ft(n)-ft(e))[0]}var zu="1234567890-=".split(""),$m=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"];z.hotbar??=zu.map((n,e)=>e);var go=-1,la=[],Sr=[],Xl=!1,ns=null,rp=0,jm,jr=null,hg=0,xo=localStorage.sound!=="off",$r,ha=new Pr(16752460,0,9);rt.add(ha);function ug(){xo&&(!$r&&window.AudioContext&&($r=new AudioContext),$r?.state==="suspended"&&$r.resume())}window.addEventListener("keydown",ug);window.addEventListener("pointerdown",ug);function Bi(n){if(!$r||!xo)return;({strike:[142,72],spell:[335,547,860],heal:[523,659,784],coin:[986,1318],level:[392,494,587,784],hurt:[100,56],select:[300]})[n].forEach((t,i)=>{let r=$r.createOscillator(),s=$r.createGain(),a=$r.currentTime+i*(n==="level"?.135:.056);r.type=["strike","hurt"].includes(n)?"sawtooth":"sine",r.frequency.setValueAtTime(t,a),r.frequency.exponentialRampToValueAtTime(t*(n==="strike"?.3:1.04),a+.16),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.041,a+.009),s.gain.exponentialRampToValueAtTime(1e-4,a+.23),r.connect(s),s.connect($r.destination),r.start(a),r.stop(a+.24)})}function dg(n){let e=ln.indexOf(n);return _e?[3,3,4,4,4,5][e]:e===6?3:e<3?1:2}function xp(){return Ie<rp||ln.some(n=>n.visible&&n.victim===zi)}function gy(){ha.intensity=ha.intensity?0:24,st(ha.intensity?"Laterne entz\xFCndet":"Laterne gel\xF6scht")}function fg(){Xl=!Xl,st(Xl?"Gegnernamen an":"Gegnernamen aus")}function _p(){ce("actions").replaceChildren(),z.hotbar.forEach((n,e)=>{gg("actions",un[n],zu[e],()=>As(n),n);let t=ce("actions").lastChild;Re&&(t.hidden=!pp(n)||!kn(z)&&n===7&&!z.potions),t.dataset.slot=e,t.draggable=!0,t.ondragstart=i=>{go=e,i.dataTransfer.setData("text/plain",e),ce("tip").style.display="none"},t.ondragover=i=>i.preventDefault(),t.ondrop=i=>{if(i.preventDefault(),go<0)return;let r=z.hotbar;[r[go],r[e]]=[r[e],r[go]],go=-1,_p(),_n()},t.ondragend=()=>go=-1})}function xy(n){return zu[z.hotbar.indexOf(n)]}function Ts(n){ns&&(ns=null,ce("casting").hidden=!0,n&&st(n))}function Qm(n,e){ns={i:n,duration:e,end:Ie+e,enemy:yt},ce("casting").hidden=!1,ce("castName").textContent=un[n][1]}function _y(n){if(!ns)return;let{i:e,duration:t,end:i,enemy:r}=ns;if(n||oa||e===3&&(!r?.visible||r!==yt))return Ts("Unterbrochen");ce("castFill").style.width=100*Bt(1,1-(i-Ie)/t)+"%",ce("secs").textContent=dn(0,i-Ie).toFixed(1)+"s",Ie>=i&&(Ts(),As(e,!1,!0))}function vy(){let n=xp();if(ce("player").classList.toggle("combat",n),ce("shade").classList.toggle("critical",Et<qt()*.28),yt){let i=la.find(r=>r.id===yt.victim);ce("victim").textContent=i?"Angriff auf "+(i.id===zi?"dich":i.name):"Wartet",ce("distance").textContent=Math.round(ft(yt))+" m",ce("enemyEffects").textContent=yt.slow>Ie?"Unterk\xFChlt \xB7 "+Math.ceil(yt.slow-Ie)+"s":yt.taunt>Ie?"Gereizt \xB7 "+Math.ceil(yt.taunt-Ie)+"s":""}let e=[[4,Ao],[5,Eo],[6,So]].filter(([i,r])=>r>Ie),t=e.map(([i,r])=>i+"-"+Math.ceil(r-Ie)).join();t!==ce("buffs").dataset.signature&&(ce("buffs").dataset.signature=t,ce("buffs").innerHTML=e.map(([i,r])=>'<div title="'+un[i][1]+'">'+Fn(un[i][0])+"<b>"+Math.ceil(r-Ie)+"</b></div>").join("")),ce("swing").hidden=!br||!yt,ce("swing").style.setProperty("--ready",100*Bt(1,(Ie-hg)/mp())+"%");for(let[i,r]of z.hotbar.entries()){let s=ce("actions").children[i],a=dn(vo[r],r<10?Kl:0)-Ie;s.lastChild.textContent=a>.01?a>=1?Math.ceil(a):a.toFixed(1):"",s.style.setProperty("--cool",Math.round(Bt(1,dn(0,a/dn(.5,un[r][4])))*360)+"deg"),s.classList.toggle("lit",r===0&&br||r===10&&Xl||r===11&&ha.intensity>0),s.classList.toggle("far",!!yt&&r<4&&!(z.spec===5&&[1,2].includes(r))&&ft(yt)>(r===3?24:ci().range)),s.classList.toggle("spent",yr<un[r][3]),r===7&&(s.dataset.count=z.potions)}}function yy(n,e,t){if(n("<small>Lade Spieler am Rabenpass ein. Im Umkreis von 30 Metern z\xE4hlen Siege f\xFCr alle Gruppenmitglieder. Jeder erh\xE4lt eigene Beute. Mit /p schreibst du der Gruppe.</small>"),Sr.length&&(n("<h3>Gruppe \xB7 "+Sr.length+" / 5</h3>"),Sr.forEach((i,r)=>{e(Fn(_r[i.spec].icon)+i.name+" \xB7 "+_r[i.spec].name+(i.id===Hi?" \u2713":""),()=>{vp(r),t()})}),_e?e("Zum Verlies",()=>$e(10)):e("Gruppe verlassen",()=>{Oi({invite:"leave"}),Rn()})),!_e){let i=la.filter(r=>r.id!==zi&&!r.group);n("<h3>Spieler am Pass</h3>"),i.length||n("<p>Keine freien Abenteurer in der N\xE4he. Mit J findest du Gef\xE4hrten f\xFCr das Verlies.</p>");for(let r of i)e("Einladen "+r.name+" #"+r.id+" \xB7 "+_r[r.spec].name,()=>{Oi({invite:r.id}),Rn()})}e("Liste aktualisieren",t)}function vp(n){let e=Sr[n];e&&(Hi=Hi===e.id?null:e.id,st(Hi?"Fokus \xB7 "+e.name:"Automatisch heilen"),mg(Sr))}function pg(){let n=Sr.find(t=>t.id===Hi);if(!n)return st("W\xE4hle zuerst ein Gruppenmitglied");let e=ln[n.aim];if(!e?.visible)return st("Dein Gef\xE4hrte hat kein Ziel");di(e)}function by(n){let e=ce("invitation");clearTimeout(jm),e.hidden=!1,e.firstElementChild.textContent=n+" l\xE4dt dich in eine Gruppe ein.";for(let t of e.querySelectorAll("button"))t.onclick=()=>{Oi({invite:t.dataset.answer}),e.hidden=!0};jm=setTimeout(()=>e.hidden=!0,3e4)}function da(){let n=[["Eisenhieb","Spalten","Schildprovokation"],["Doppelschnitt","Wirbelwind","Konter"],["Schnellschuss","Pfeilhagel","Durchbohren"],["Eisschuss","Hagelsturm","Frostfalle"],["Glut","Feuersturm","Sonneneruption"],["Sonnenlanze","Heilendes Licht","Zuflucht"]][z.spec];for(let t=0;t<3;t++)un[t][0]=[["Broadsword","SaberSlash","ShieldBash"],["CrossedSwords","SaberSlash","RuneSword"],["BowArrow","SplitArrows","RuneSword"],["BowArrow","SplitArrows","FrozenArrow"],["WizardStaff","MagicSwirl","Fireball"],["WizardStaff","Healing","WingedShield"]][z.spec][t],un[t][1]=n[t],un[t][2]=[ci().color,z.spec===5?"#27ac77":"#ce6830",ci().color][t],un[t][5]=[ci().range+" m \xB7 Beginnt den automatischen Angriff.",z.spec===5?"Heilt dein Ziel oder den schwersten Verwundeten um 62 LP.":"Trifft Gegner im Umkreis von 6 m um dein Ziel.",ci().blurb][t];let e=[["Letzte Bastion","Blockt 10 s lang fast allen Schaden und heilt 40 LP.","WingedShield"],["Klingenrausch","8 s lang doppelter Schaden und schnellere Hiebe.","CrossedSwords"],["Adlerauge","8 s lang doppelter Schaden und k\xFCrzere Abklingzeiten.","BowArrow"],["Wintersturm","8 s lang doppelter Schaden und Sprint.","FrozenArrow"],["Inferno","8 s lang doppelter Schaden und volles Mana.","Fireball"],["Strahlenkranz","Heilt nahe Verb\xFCndete und f\xFCllt Mana auf.","Healing"]][z.spec];un[6][0]=e[2],un[6][1]=e[0],un[6][5]=e[1],un[0][4]=mp(),un[2][5]=["Provoziert 6,5 s lang und sch\xFCtzt dich 3 s lang.","Trifft und sch\xFCtzt dich 3 s lang.","Durchbohrt ein Ziel in bis zu 27 m Entfernung.","Verlangsamt einen Gegner f\xFCr 6 s.","Trifft einen Gegner in bis zu 21 m Entfernung.","Heilt nahe Verb\xFCndete um 32 LP."][z.spec],un[3][1]=["Glutblitz","Flammenmesser","Feuerpfeil","Frostfeuer","Meteorsplitter","Morgenfunke"][z.spec],ce("tip").style.display="none",_p(),document.querySelector(".caption small").textContent=og(),ce("portrait").innerHTML=Fn(kn(z)?z.spec===0?"VisoredHelm":ci().icon:"FurShirt")}function Sy(n){if(Re&&!Re.done.H12)return st("Die Spezialisierung folgt nach der Aussage.");if(_e)return $e(10);let e=qt();Ao=Eo=So=0,Ts(),jr=null,z.spec=n,Et=Math.round(Et/e*qt());let t=Pe;t.dispose?.(),Pe=Fu(n,z.gear.join("")),Pe.position.copy(t.position),rt.remove(t),di(null),da(),_n(),Rn(),st(ci().name+" \xB7 "+ci().role)}var $l=G1(rt),es=!1,jl=0;function Uu(){return!!_e&&!!wr[Nn]&&!es&&ft($l.root)<2.95}function yp(){Uu()?Oi({operate:Nn}):st("Geh n\xE4her an das Handrad.")}function eg(n,e){es=!1,jl=0,Rs&&(Rs.visible=!1),Ts(),jr=null,ce("invitation").hidden=!0,Sr=[],la=[],ce("party").dataset.hash="",_e=n,Nn=e,Hi=null,di(null),Rn(),Vm(!!n);for(let t of hi)t.visible=t.area===n;n&&!Yf&&(Yf=[0,0,4,1,1,0].map((t,i)=>{let r=sa(3347511,t,"000000",{npc:"gegner",stage:4,armed:!0});return r.scale.setScalar(i===5?2.16:i===2?1.77:1.26),r.rotation.y=ts,r.title=document.createElement("div"),r.title.className="tag foe",ce("labels").append(r.title),ji(r,0,1.82,-.24,.68,16716322),r})),ln.forEach(t=>{t.visible=!1,t.title&&(t.title.style.display="none")}),ln=n?Yf:lg,ln.forEach(t=>{t.visible=!1,t.to=null});for(let t of Ur.values())t.dispose?.(),rt.remove(t),t.tag.remove();Ur.clear(),Cn.visible=!n,vi.visible=!1,document.querySelector(".orn").textContent=n?"Der versunkene Chor":"Rabenpass",ce("region").textContent=n?"Gruppe \xB7 "+n:"Die Aschenmark",ce("party").replaceChildren(),Mi=ki=0,bo=n?.16:.12,ir(Pe,0,5),_n(),Jt(n?"Im versunkenen Chor \xB7 "+n:"Zur\xFCck am Rabenpass.","#ffcb78")}function mg(n){let e=ce("party"),t=n.map(i=>[i.id,i.hp,i.max,i.spec,i.name,Hi].join()).join("|");if(e.dataset.hash!==t){e.dataset.hash=t,e.replaceChildren();for(let i of n){let r=document.createElement("button");r.className=Hi===i.id?"chosen":"",r.innerHTML=Fn(_r[i.spec].icon)+"<span></span><small></small>",r.querySelector("span").textContent=i.name+(i.id<0?" \xB7 KI":i.id===zi?" \xB7 Du":""),r.querySelector("small").textContent=i.hp+" / "+i.max,r.style.setProperty("--life",i.hp/i.max*100+"%"),r.title="Fokus "+i.name+" \xB7 F"+(n.indexOf(i)+2),r.onclick=()=>vp(Sr.findIndex(s=>s.id===i.id)),r.oncontextmenu=s=>{s.preventDefault(),Hi=i.id,pg()},e.append(r)}}}var vi=new Gt(new Bs(4,48),new hn({transparent:!0,opacity:.49,color:16720401,side:sn}));vi.rotation.x=-ts/2;vi.visible=!1;rt.add(vi);(Re||z.spec||z.gear.some(Boolean)||Pe.setLook)&&(Pe.dispose?.(),rt.remove(Pe),Pe=Fu(z.spec,z.gear.join("")),ir(Pe,0,Re&&!Re.cover?15:Re&&Re.carry?12:5));var un=[["Broadsword","Eisenhieb","#658ead",0,.8,"Trifft einen nahen Gegner und startet den automatischen Angriff."],["SaberSlash","Spalten","#f1691c",12,3,"Trifft alle Gegner in 4 m Entfernung."],["ShieldBash","Schildsto\xDF","#3677cc",10,4,"Trifft einen Gegner und sch\xFCtzt dich f\xFCr 3 s."],["Fireball","Glutblitz","#ec3713",18,2,"Schleudert Feuer bis zu 24 m weit."],["WingedShield","Bollwerk","#ba8220",15,12,"Verringert erlittenen Schaden 7 s lang."],["BootKick","Windschritt","#26aa86",8,9,"Verdoppelt das Lauftempo f\xFCr 5 s."],["WolfHowl","Schlachtruf","#9453ba",15,15,"Verdoppelt den Angriffsschaden f\xFCr 8 s."],["HealthPotion","Heiltrank","#ac1326",0,6,"Heilt 70 Lebenspunkte."],["HandBandage","Verband","#3d8b63",0,30,"Bleib au\xDFerhalb des Kampfes 2,5 s stehen, um 55 % Leben zu regenerieren."],["ForestCamp","Heimkehr","#635dba",0,60,"Bleib au\xDFerhalb des Kampfes 4 s stehen, um zum Rabenpass zur\xFCckzukehren."],["Compass","Gegnernamen","#7c573c",0,0,"Blendet Gegnernamen ein oder aus. Auch mit V."],["OldLantern","Reiselaterne","#bf7224",0,0,"Erhellt die Umgebung."]],Iu=[["VisoredHelm","Charakter","C"],["ShoulderBag","Rucksack","B"],["SpellBook","Talente","M"],["ScrollUnfurled","Tagebuch","L"],["TreasureMap","Karte","\u21E7M"],["Cog","Spielmen\xFC","Esc"]],My=0;function Fn(n,e="#e1be7e"){let t="grad"+My++;return'<svg viewBox="0 0 512 512"><linearGradient id="'+t+'" x2=".42" y2="1"><stop stop-color="#fffce8"/><stop offset=".51" stop-color="'+e+'"/><stop offset="1" stop-color="#786047"/></linearGradient><path fill="url(#'+t+')" d="'+Ym[n]+'"/></svg>'}ce("portrait").innerHTML=Fn("VisoredHelm","#c7cad0");function gg(n,e,t,i,r){let[s,a,o,l,c,h]=e,f=document.createElement("button");f.ariaLabel=a,f.innerHTML=Fn(s,n==="actions"?"#ffebc1":void 0)+"<kbd>"+t+"</kbd><span></span>",n==="actions"&&(f.className="skill",f.style.setProperty("--tone",o)),n==="actions"&&!pp(r)&&(a+=" \xB7 Gesperrt [M]",f.classList.add("sealed"),f.title=a+" \xB7 Unter Talente lernen [M]",i=()=>$e(2)),f.onclick=i,f.onmouseenter=()=>{let u=ce("tip");u.innerHTML="<strong>"+a+"</strong>"+(h?"<br>"+l+" Mana \xB7 "+c+"s Abklingzeit<br><small>"+h+"</small>":""),u.style.display="block";let d=wy();u.style.left=Bt((f.getBoundingClientRect().x+10)/d,innerWidth/d-u.offsetWidth-12)+"px"},f.onmouseleave=()=>ce("tip").style.display="none",ce(n).append(f)}function wy(){return ce("hud").getBoundingClientRect().width/ce("hud").offsetWidth}da();Iu.forEach(([n,e,t],i)=>gg("menus",[n,e],t,()=>$e(i)));var qt=()=>(z.spec===0?200:120)+z.level*20+(z.elixir?20:0)+(z.route==="watch"?15:0)+z.armor*25+nr("guard")*20+Wn(z,3).bonus,Et=qt(),yr=100;function To(n,e,t){let i=ce(n);i.style.setProperty("--p",100*e/t+"%"),i.textContent=Math.floor(e)+" / "+t}function xg(){ce("name").textContent=z.name,ce("level").textContent=z.level,ce("xp").textContent=z.xp+" / "+ca()+" EP"+(yo()?" \xB7 "+yo()+" Punkte [M]":""),To("hp",Et,qt()),To("mana",yr,100),ce("xp").style.setProperty("--p",100*z.xp/ca()+"%")}xg();var Ty=ce("map").getContext("2d"),fa=document.createElement("div");fa.className="tag";fa.innerHTML="<b>!</b>W\xE4chter Elric";ce("labels").append(fa);function _o(n,e,t){let i=e.position.clone();i.y+=t,i.project(xn),n.style.display=i.z>1||i.z<0?"none":"block",n.style.left=(i.x+1)*50+"%",n.style.top=(1-i.y)*50+"%"}var Mi=0,bo=Re?.095:.12,ql=Re?6.35:7.65;function Ay(){let n=Pe.position.clone();if(n.y+=1.36+Bt(1,ql/6)*.68,xn.position.copy(n).add(new X(vr(Mi)*Ms(bo),vr(bo),Ms(Mi)*Ms(bo)).multiplyScalar(ql)),!_e){let e=xn.position.clone().sub(n).normalize();for(let t=.8;t<ql;t+=.22)if(Gl(n.x+t*e.x,n.z+t*e.z)){xn.position.copy(n).addScaledVector(e,Math.max(.5,t-.28));break}}xn.position.y=dn(xn.position.y,En(xn.position.x,xn.position.z)+.6),_e&&(xn.position.x=dn(-10.6,Bt(10.6,xn.position.x))),xn.lookAt(n),xn.updateMatrixWorld(),_o(fa,Cn,2.24)}function _g(n){return{damage:"Schaden",health:"Leben",defense:"Abwehr",speed:"Lauftempo"}[n.stat]}var wu=[[],[]],Pu=0;function Jt(n,e="#efe2c9",t=0){let i=document.createElement("div");i.textContent=n,i.style.color=e,wu[t].push(i),wu[t].length>70&&wu[t].shift(),vg()}function vg(){ce("lines").replaceChildren(...wu[Pu]),ce("lines").scrollTop=99999,Array.from(ce("tabs").children).forEach((n,e)=>n.className=e===Pu?"active":"")}Array.from(ce("tabs").children).forEach((n,e)=>n.onclick=()=>{Pu=e,vg()});var tg;function st(n){clearTimeout(tg),ce("notice").textContent=n,tg=setTimeout(()=>ce("notice").textContent="",2300)}function _n(){xg(),ly(),window.storeHero(z)}_n();Jt("Willkommen in der Aschenmark.","#ffd47d");Jt("Umschalt + M \xF6ffnet die Karte mit den Lehrmeistern.","#b6d6a0");Jt(Re?"Mit F interagieren \xB7 L \xF6ffnet dein Tagebuch.":"Freies Spiel \xB7 Die achte Marke \xFCber die Charakterauswahl beginnen.");var ft=n=>li(Pe.position.x-n.position.x,Pe.position.z-n.position.z),yt=null,br=!1,Ie=0,sp=-1,Ao=0,Eo=0,So=0,Kl=0,vo=un.map(()=>0),Zl,zi,Ur=new Map,Yl=[],Ro=n=>_e?["Chorwache","Chorwache","Bruder Veyr","Aschew\xE4chter","Aschew\xE4chter","F\xFCrst Malrec"][n]:n===6?"Schwarzfang":n===4?"Rostl\xE4ufer":"Waldwolf";function Du(n,e){for(z.coins+=e,z.xp+=n,Jt("Erhalten "+n+" EP"+(e?" und "+tr(e):"")+".","#b7abff");z.xp>=ca()&&z.level<Cf(Re);)z.xp-=ca(),z.level++,Bi("level"),Et=qt(),st("Stufe "+z.level+" \u2022 2 neue Talentpunkte"),Jt("Mit M \xF6ffnest du die Talente.","#ffce64");Re&&z.level>=Cf(Re)&&(z.xp=Bt(z.xp,ca()-1)),_n()}function di(n){if(yt=n,br=!1,jr=null,ns?.i===3&&Ts(),ce("target").innerHTML="",!n)return;Bi("select");let e=ln.indexOf(n);ce("target").innerHTML='<div class="frame"><div class="caption"><strong>'+Ro(e)+'</strong><small id="distance"></small></div><div class="bar" id="enemyHP"></div><div id="victim"></div></div><div id="foeIcon">'+Fn(_e?"VisoredHelm":e===4?"BowArrow":"WolfHead","#e7b6a0")+'</div><b id="foeLevel">'+dg(n)+'</b><small id="enemyEffects"></small>',To("enemyHP",n.hp,n.max)}function Lu(){function n(e){let t=e.position.x-Pe.position.x,i=e.position.z-Pe.position.z,r=-(t*vr(Mi)+i*Ms(Mi))/dn(.01,ft(e));return ft(e)+(r<.15?35:0)-(e.victim===zi?9:0)}return ln.filter(e=>e.visible&&ft(e)<34).sort((e,t)=>n(e)-n(t))}function Oi(n){Zl?.readyState===1&&Zl.send(JSON.stringify(n))}function Jf(n,e){let t=document.createElement("div");t.className="tag hit",t.textContent=e,ce("labels").append(t),_o(t,n,1.5),setTimeout(()=>t.remove(),900)}function yg(){Zl=new WebSocket(location.origin.replace(/^http/,"ws")),Zl.onclose=()=>{_e&&eg("",0),Jt("Verbindung zum Rabenpass wird aufgebaut \u2026"),setTimeout(yg,1800)},Zl.onmessage=({data:n})=>{let e=JSON.parse(n);if(e.id&&(zi=e.id),e.invite&&by(e.invite),e.chat&&Jt(e.chat,"#c7e9ef"),e.error)if(Jt(e.error),bn===10){let t=ce("panel").querySelector(".error")||document.createElement("p");t.className="error",t.textContent=e.error,ce("panel").prepend(t)}else st(e.error);if(e.zone!==void 0&&eg(e.zone,e.wave),e.heal&&(Bi("heal"),Et=Bt(qt(),Et+e.heal)),e.mend){let t=e.mend===zi?Pe:Ur.get(e.mend);t&&(Jf(t,"+"+e.amount),Yl.push({start:Ie,dest:t,origin:t.position.clone(),sprite:ji(rt,0,0,0,3.8,4521864)}))}if(e.operated!==void 0&&_e){es=!0,Bi("spell");let t=wr[e.operated];Jt(e.operator+" \xB7 "+t.name+" \xB7 "+t.effect,"#98e2ca"),st(t.effect)}if(e.cleared&&(es=!1,jl=0,Nn=e.cleared,_n(),st(hp[Nn]),Nn===4&&(Rf(Re,"dungeon"),Du(95,40),Jt("Der Chor ist befreit! Mit J verlassen."))),e.mobs){Nn=e.wave,es=!!e.leverUsed,jl=e.effectMs||0,la=e.players;let t=la.find(i=>i.id===zi);Sr=_e?la:t?.group?la.filter(i=>i.group===t.group):[],Hi&&!Sr.some(i=>i.id===Hi)&&(Hi=null),mg(Sr),vi.visible=!!e.blast,e.blast&&(vi.position.set(e.blast.x,.096,e.blast.z),vi.userData.deadline=Ie+(e.blast.left??Math.max(0,e.blast.end-Date.now()))/1e3),e.mobs.forEach(({x:i,z:r,h:s,id:a,max:o,wave:l,victim:c,tauntLeft:h,slowLeft:f})=>{let u=ln[a];u.victim=c,u.taunt=Ie+h/1e3,u.slow=Ie+f/1e3,u.visible=s>0&&Nn===l,u.max=o,u.hp=s,!u.visible&&yt===u&&di(null),yt===u&&To("enemyHP",s,o),(!u.to||li(u.position.x-i,u.position.z-r)>6)&&ir(u,i,r),u.to={x:i,z:r}});for(let[i,r]of Ur)e.players.some(s=>s.id===i)||(r.dispose?.(),rt.remove(r),r.tag.remove(),Ur.delete(i));for(let i of e.players)if(i.id!==zi){let r=Ur.get(i.id);if((!r||r.spec!==i.spec||r.gear!==i.gear)&&(r&&(r.dispose?.(),rt.remove(r),r.tag.remove()),r=Fu(i.spec,i.gear,i.look??{stage:4,armed:!0}),r.gear=i.gear,r.spec=i.spec,r.tag=document.createElement("div"),r.tag.className="tag",r.tag.style.color="#87d5ff",ce("labels").append(r.tag),Ur.set(i.id,r),ir(r,i.x,i.z)),i.look){let s=JSON.stringify(i.look);s!==r.lookKey&&(r.setLook?.(i.look),r.lookKey=s)}r.visible=i.hp>0,r.tag.style.display=r.visible?"block":"none",r.tag.textContent=i.name+(i.id<0?" \xB7 KI":" \xB7 "+(i.look?.armed===!1?"Durchreisender":_r[i.spec].name)),r.to=i}}if(e.damage){let t=ln[e.mob];Jf(t,e.damage),e.source===zi&&(rp=Ie+4,Bi(e.skill===3||z.spec>=4?"spell":"strike")),e.source===zi&&Jt(un[e.skill][1]+" trifft "+Ro(e.mob)+" f\xFCr "+e.damage+".","#ffe4a8",1);let i=e.source===zi?Pe:Ur.get(e.source);i&&(i.attack=Ie,Yl.push({start:Ie,dest:t,origin:i.position.clone(),sprite:ji(rt,0,0,0,e.skill===3?2.3:1.25,[16768162,16746564,12844936,5623039,13850879,16772770][i===Pe?z.spec:i.spec])}))}if(e.hurt){rp=Ie+4,ns?.i>=8&&Ts("Unterbrochen"),Bi("hurt");let t=Math.max(1,Math.round((e.hurt-nr("ward")-z.armor*2-Wn(z,4).bonus)*(Ie<Ao?.22:1)));Et-=t,Jt("Erlittener Schaden "+t+" Schaden.","#ff8877",1),Jf(Pe,"\u2212"+t),Et<=0&&(Ts(),jr=null,Et=qt(),yr=100,ir(Pe,0,5),Mi=ki=0,di(null),Rn(),st("Am Eingang wiederbelebt"),Es.clear(),Qr=!1)}e.kill!==void 0&&(_e||kn(z))&&(uy(e.kill),_e?Wl([8,8,9,10,10,11][e.kill]):e.kill===6?Wl(13):e.kill!==4&&(Wl(7),Wl(12)),!_e&&e.kill!==4&&Rf(Re,e.kill===6?"boss":"wolf"),Jt(Ro(e.kill)+" besiegt.","#f9ce79"),Du(_e?12:e.kill===6?55:22,0))}}yg();function As(n,e=!1,t=!1){if(Re&&n<7&&!kn(z)){br=!1,e||st("Die erste Waffe erh\xE4ltst du am \xDCbungsplatz im zweiten Kapitel.");return}if(n===10)return fg();if(n===11)return gy();if(ns)return;if(n>=8&&!t)return xp()?st("Im Kampf nicht verf\xFCgbar"):Ie<vo[n]?st("Noch nicht bereit"):n===8&&Et>=qt()?st("Du bist bereits gesund"):n===9&&_e?st("Verlasse das Verlies mit J"):(br=!1,Qr=!1,Qm(n,n===8?2.5:4));if(n===8&&t&&(Et=Bt(qt(),Et+Math.ceil(qt()*.55)),Bi("heal")),n===9&&t&&(ir(Pe,0,5),Mi=ki=0,di(null),Bi("spell")),!pp(n))return st("Lerne diese F\xE4higkeit unter Talente [M]");n===0&&!e&&(yt||di(Lu()[0]),yt&&(br=!0));let[,i,,r]=un[n],s=a=>{e||st(a)};if(!t&&(Ie<vo[n]||Ie<Kl)){if(!e&&dn(vo[n],Kl)-Ie<=.4){jr={i:n,until:Ie+.51};return}return s("Noch nicht bereit")}if(yr<r)return s("Zu wenig Mana");if(z.spec===5&&(n===1||n===2))Oi({mend:n,focus:Hi}),sp=Ie;else if(n<4){let a=Lu();if((!yt||n===1&&ci().range===4)&&di(a[0]),!yt)return s("Kein Gegner in der N\xE4he");if(ft(yt)>(n===3?24:ci().range))return s("Au\xDFer Reichweite");if(n===3&&!t)return Qm(n,1.3);let o=gp(n,Ie<So?2:1);n===0&&(hg=Ie),!Es.size&&!yi&&(ki=Math.atan2(Pe.position.x-yt.position.x,Pe.position.z-yt.position.z)),Oi({id:ln.indexOf(yt),dmg:o,skill:n}),sp=Ie,br=!0}if((n===2&&z.spec<2||n===4)&&(Ao=Ie+(n===2?3:7)),n===5&&(Eo=Ie+5),n===6&&(z.spec?z.spec===5?(Oi({mend:2}),yr=100+r):(So=Ie+8,z.spec===3&&(Eo=Ie+8),z.spec===4&&(yr=100+r)):(Ao=Ie+10,Et=Bt(qt(),Et+40))),n===7){if(!z.potions)return s("Kaufe Heiltr\xE4nke bei Bram oder Lysa");if(Et>=qt())return s("Du bist bereits gesund");z.potions--,Et=Bt(qt(),Et+70),_n()}n>=4&&st(i),vo[n]=Ie+un[n][4]*(Ie<So&&[1,2].includes(z.spec)&&n<4?.72:1),Kl=Ie+.5,yr-=r}var aa,er;function Ey(){if(aa)return aa;aa=document.createElement("canvas"),aa.width=1400,aa.height=1680;let n=aa.getContext("2d"),e=553,t=()=>(e=e*16807%2147483647)/2147483647;n.setTransform(14,0,0,14,700,980),n.fillStyle="#dab779",n.fillRect(-50,-70,100,120);function i(o,l,c,h){n.beginPath();for(let[f,u]of o)n.lineTo(f,u);h&&(n.closePath(),n.fillStyle=h,n.fill()),n.lineWidth=c,n.strokeStyle=l,n.stroke()}let r="#56371d";for(let o=0;o<90;o++){let l=t()*63-31,c=t()*86-55,h=t()*10+3,f=n.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,o%2?"#8b622147":"#ffefab42"),f.addColorStop(1,"#e3bf8300"),n.fillStyle=f,n.fillRect(l-h,c-h,2*h,2*h)}for(let o=-60;o<33;o+=2.9)for(let l of[-1,1])for(let c=0;c<5;c++){let h=l*(21+4*c+1.9*vr(o*.29)+t()*4),f=o+t()*2,u=3+t()*5;i([[h-4,f],[h-1.6,f-u*.57],[h,f-u],[h+1,f-u*.58],[h+1.5,f-u*.64],[h+4,f]],"#74512e",.18,"#c49e60");for(let d=.1;d<.97;d+=.09)i([[h+d*2,f-u+u*d],[h+d*3+.4,f-u+u*d+.8]],r,.08)}for(let o=0;o<900;o++){let l=t()*45-22,c=t()*85-55;if(Math.abs(l)<6+t()*5||Math.hypot((l+16)/9,(c+22)/10)<1||Math.abs(l)<15&&c>-14)continue;let h=.65+t()*1.1;i([[l-.6,c],[l,c-h],[l+.6,c],[l,c-.16]],"#594827",.095,o%3?"#868039":"#a8964b")}if(!kt){for(let o=0;o<4;o++){let l=[];for(let c=0;c<83;c++){let h=c/13,f=1.03-o*.049+.038*Ms(7*h)+.014*vr(22*h);l.push([-16+7*f*Ms(h),-22+8*f*vr(h)])}i(l,o?"#f8eab46b":"#564329",o?.1:.22,o?null:"#568486")}i([[-13,-19],[-8,-19]],r,.6)}let s=[[],[[-1,4],[-5,4],[-6,0],[-5,-6],[-5,-14],[-8,-19],[-7,-25],[-11,-30],[-5,-35],[xr(-38),-38]],[[1,4],[5,4],[6,-4],[5,-12],[12,-16],[9,-19],[6,-27],[xr(-30),-30]],[[0,5],[5,10],[4,14],[0,17],[-4,12],[-5,9],[0,5]]];for(let o=-49;o<28;o+=.4)s[0].push([xr(o),o]);for(let[o,l]of s.entries())n.lineJoin="round",i(l,r,o?.91:1.75),i(l,"#ecd295",o?.62:1.33);function a(o,l,c,h){n.fillStyle="#4a3019",n.fillRect(o-c/2,l-h/2,c,h),n.fillStyle="#ab562c",n.fillRect(o-c/2+.24,l-h/2+.24,c-.48,h-.48),n.fillStyle="#75391c",n.fillRect(o-c/2+.24,l,c-.48,h/2-.24)}for(let o of[-1,1]){for(let l of[-10,10,17,23])a(10*o,l,5,4);a(5*o,3.55,3,2),a(6*o,-29,1.9,2.4)}a(0,-49,17,5);for(let o of[-9,-3,3,9])a(o,-47,3,3);for(let o=0;o<55e3;o++)n.fillStyle=o%2?"#3e2d1533":"#fff7c337",n.fillRect(t()*84-42,t()*90-60,.03+t()*.23,.09);return aa}function $f(n,e,t,i,r=2.2){n.font="bold "+r+"px Georgia",n.textAlign="center",n.lineWidth=.52,n.strokeStyle="#f1dba4",n.fillStyle="#382514",n.strokeText(e,t,i),n.fillText(e,t,i)}function Ry(n,e,t){n.className="atlas",e('<canvas id="big" width="1200" height="1200"></canvas><small>\u25B2 Standort &nbsp; \u25C6 Lehrmeister &nbsp; \u25CF Gegner &nbsp; \u25A0 Auftragsziel<br>Klicke auf die Karte, um einen Wegpunkt zu setzen.</small>');let i=ce("big"),r=()=>ku(i.getContext("2d"),!0);i.onclick=s=>{let a=i.getBoundingClientRect();er={x:dn(-19,Bt(19,((s.clientX-a.left)/a.width-.5)*300/3.8)),z:dn(-44,Bt(17,((s.clientY-a.top)/a.height-.5)*300/3.8-15))},r()},t("Wegpunkt entfernen",()=>{er=null,r()}),r()}var ap=()=>dn(12,Bt(32,innerHeight/36,innerWidth/42));function Cy(){let n=Qi.getContext("2d"),e=ap();n.fillStyle="#594d31",n.fillRect(0,0,Qi.width,Qi.height),n.save(),n.translate(innerWidth/2,innerHeight/2),n.scale(e/5.7,e/5.7),n.translate(-150,-150),ku(n),n.restore(),n.font="bold 15px Georgia",n.textAlign="center",n.lineWidth=4,n.strokeStyle="#16120d";let t=(i,r,s)=>{let a=innerWidth/2+(i.position.x-Pe.position.x)*e,o=innerHeight/2+(i.position.z-Pe.position.z-1.6)*e;n.fillStyle=s,n.strokeText(r,a,o),n.fillText(r,a,o)};if(!_e){t(Cn,"Elric","#ffe29b");for(let i of[...bi,...Si])t(i.actor,i.name,"#ffe29b")}ln.forEach((i,r)=>{i.visible&&t(i,Ro(r)+" \xB7 "+i.hp,i===yt?"white":"#ffb69e")}),_e&&vi.visible&&(n.strokeStyle="#ff5d49",n.beginPath(),n.arc(innerWidth/2+(vi.position.x-Pe.position.x)*e,innerHeight/2+(vi.position.z-Pe.position.z)*e,3*e,0,2*ts),n.stroke())}function ku(n,e=!1){let t=e?3.8:5.7,i=e?0:Pe.position.x,r=e?-15:Pe.position.z;if(n.save(),e&&n.scale(4,4),n.fillStyle="#594d31",n.fillRect(0,0,300,300),n.translate(150-i*t,150-r*t),n.scale(t,t),_e||n.drawImage(Ey(),-50,-70,100,120),_e){n.fillStyle="#151426",n.fillRect(-60,-65,120,125),n.fillStyle="#565066",n.fillRect(-9,-47,18,59),n.fillStyle="#833849",n.fillRect(-2,-47,4,59);let s=wr[Nn];s&&!es&&(n.strokeStyle="#95ffe6",n.lineWidth=.55,n.beginPath(),n.arc(s.x,s.z,1.2,0,Math.PI*2),n.stroke())}else for(let s of Io)if(s.visible){let a=s.job===ep()?1.65:.79;n.fillStyle=s.job===ep()?"#9cffff":"#eee0ae",n.fillRect(s.position.x-a,s.position.z-a,2*a,2*a)}for(let s of hi)s.area===_e&&(n.fillStyle="#ff9a28",n.fillRect(s.position.x-.72,s.position.z-.72,1.44,1.44));for(let s of[...ln,...Ur.values(),Cn])s.visible&&(n.fillStyle=s===Cn?"#ffcd31":ln.includes(s)?"#d94022":"#82c8ff",n.strokeStyle="#301b11",n.lineWidth=.27,n.beginPath(),n.arc(s.position.x,s.position.z,s===Cn?1.31:s===ln[6]?1.45:.84,0,7),n.fill(),n.stroke());if(!_e)for(let{actor:s}of Si)n.fillStyle="#ffd979",n.font="bold 4px Georgia",n.textAlign="center",n.fillText("\xA4",s.position.x,s.position.z+1);if(!_e){if(e){for(let[s,a,o,l]of[["RABENFESTE",0,-51,2.7],["Nordbogen",1,-32],["Wolfswald",14,-23],["Marktplatz",.5,8],["S\xFCdtor",0,20],["Osthang",17,-12],["Bram",-9,4],["Lysa",9,4],["Elric",-5,-3],["N",30,-45,3.2]])$f(n,s,a,o,l);$f(n,kt?"Westhang":"Spiegelsee",-16,-23);for(let s=0;s<8;s++){let a=s*ts/4;n.save(),n.translate(30,-39),n.rotate(a),n.beginPath(),n.moveTo(-.55,0),n.lineTo(0,s%2?2:4),n.lineTo(.55,0),n.fillStyle="#5c3921",n.fill(),n.restore()}}for(let s of bi){let{x:a,z:o}=s.actor.position;n.fillStyle="#214937",n.strokeStyle="#f9d697",n.lineWidth=.24,n.beginPath(),n.moveTo(a,o-1.25),n.lineTo(a+.9,o),n.lineTo(a,o+1.25),n.lineTo(a-.9,o),n.closePath(),n.fill(),n.stroke(),e&&$f(n,s.name,a+(a<0?-4:4),o+.5)}if(ui?.point){let[s,a]=ui.point,o=e?1:Math.min(1,21/Math.max(.1,li(s-i,a-r)));n.save(),n.translate(i+(s-i)*o,r+(a-r)*o),n.rotate(ts/4),n.fillStyle="#ffdf84",n.strokeStyle="#452808",n.lineWidth=.42,n.fillRect(-1.25,-1.25,2.5,2.5),n.strokeRect(-1.25,-1.25,2.5,2.5),n.restore()}if(er){let s=er.x-i,a=er.z-r,o=e?1:Bt(1,22/dn(.1,li(s,a)));n.lineWidth=.55,n.strokeStyle="#9f1612",n.beginPath();for(let l of[-1,1])n.moveTo(i+s*o-1.4,r+a*o-l*1.4),n.lineTo(i+s*o+1.4,r+a*o+l*1.4);n.stroke()}}n.strokeStyle="#33200d",n.lineWidth=.32,n.translate(Pe.position.x,Pe.position.z),n.rotate(-Mi),n.fillStyle="white",n.beginPath(),n.moveTo(0,-3),n.lineTo(2,2),n.lineTo(0,1.3),n.lineTo(-2,2),n.closePath(),n.fill(),n.stroke(),n.restore()}var bn=-1,Es=new Set,Qr=!1,yi=0,op=!1,oa=0,lp=0;function Rn(){bn=-1,ce("panel").hidden=!0}function $e(n){if(ce("panel").scrollTop=0,ce("tip").style.display="none",bn===n)return Rn();bn=n,Es.clear(),Qr=!1,yi=0;let e=ce("panel");e.hidden=!1,e.className=n===9?"specializations":"",e.innerHTML="<h2>"+(Iu[n]?.[1]||["W\xE4chter Elric","Tastenbelegung","Spielst\xE4nde","Klassen","Verlies",...Si.map(s=>s.name),"Bram","Lysa","Beute","Freunde und Gruppe",...bi.map(s=>s.name+" \xB7 "+s.title),"Die achte Marke",Jr?.title][n-6])+'</h2><button class="close">\xD7</button>',e.querySelector("button").onclick=Rn;function t(s){e.insertAdjacentHTML("beforeend",s)}function i(s,a){let o=document.createElement("button");o.innerHTML=s,o.onclick=a,e.append(o)}function r(){_n(),bn=-1,$e(n)}if(n===20||n===21){if(e.classList.add("storyPanel"),n===20)return ui.panel(t,i);let s=Jr.line.split(`
`);s.forEach((a,o)=>{o===2&&t("<h3>Beim ersten Schnee</h3>"),t("<p>"+a+"</p>")}),s.length>1&&t("<strong>Die achte Marke \xB7 17 von 17</strong><p>Im Tagebuch [L] findest du den Ausgang deiner Reise und offene Nebengeschichten.</p>"),Jr.earned&&t('<div class="wages">'+Jr.earned+"</div>"),Jr.item&&i("Anziehen \xB7 "+At[Jr.item].name,()=>{ua(Jr.item),Pe.action?.("dress"),Rn()}),i(Jr.item?"Im Rucksack lassen":"Weiter",Rn);return}if(n===16)return yy(t,i,r);if(n===1||n===11||n===12)return Py(e,n-11);if(n===2&&Re&&!kn(z)){t("<p>Spare deine Punkte f\xFCr die Waffenprobe im zweiten Kapitel. Danach kannst du hier deine ersten Talente erlernen.</p>"),i("Tagebuch [L]",()=>$e(3));return}if(n===9){if(Re&&!Re.done.H12){t("<p>Du w\xE4hlst deine erste Waffe im zweiten Kapitel am \xDCbungsplatz. Nach \u201EAussage gegen Aussage\u201C sind alle sechs Spezialisierungen der Aschenwacht verf\xFCgbar.</p>");for(let s of _r)t("<p><strong>"+s.name+" \xB7 "+s.role+"</strong><br>"+s.blurb+"</p>");return}t('<div class="faction">Die Aschenwacht</div><p>W\xE4hle am Rabenpass eine Spezialisierung. Stufe, Ausr\xFCstung und Talentpunkte bleiben erhalten.</p><div id="choices"></div>'),_r.forEach((s,a)=>{let o=document.createElement("button");o.style.setProperty("--hue",s.color),o.className=z.spec===a?"picked":"",o.innerHTML="<div>"+Fn(a===0?"VisoredHelm":s.icon)+"</div><small>"+s.order+" \xB7 "+s.role+"</small><strong>"+s.name+(z.spec===a?" \u2713":"")+"</strong><span>"+s.blurb+"</span>",o.onclick=()=>Sy(a),ce("choices").append(o)}),_e&&t("<small>Kehre f\xFCr den Klassenwechsel zum Rabenpass zur\xFCck.</small>")}if(n===10){if(Re&&!_e&&!Re.open.H16&&!Re.done.H16){t("<h3>Der versunkene Chor</h3><p>Im sechsten Kapitel \xF6ffnet Lysa die Kammer f\xFCr f\xFCnf Abenteurer. Nimm bei ihr den Auftrag zum Chor an.</p>"),i("Zum Tagebuch",()=>$e(3));return}[8,9,10,11].some(s=>yn(s)==="available")&&!_e&&t("<small>Elric vergibt Auftr\xE4ge f\xFCr das Verlies. Nimm sie vor dem Betreten an.</small>"),t("<h3>Der versunkene Chor</h3>F\xFCnf Abenteurer \xB7 Vier K\xE4mpfe<p>Bezwinge die Wachen und F\xFCrst Malrec. Verlasse die roten Kreise, bevor sie explodieren.</p>"),_e?(wr[Nn]&&t("<h3>"+wr[Nn].name+"</h3><p>"+wr[Nn].effect+"</p><small>Einmal pro Gruppe \xB7 Am Handrad F dr\xFCcken</small>"),t("Gruppencode <b>"+_e+"</b><p>"+hp[Nn]+"</p>"),i("Zur\xFCck zum Rabenpass",()=>Oi({join:""}))):(t('Gib deinen Freunden auf diesem Server den gleichen Code. Der vorgeschlagene Code startet eine neue Gruppe.<p><input aria-label="Gruppencode" id="code" maxlength="10" value="'+Math.random().toString(36).slice(2,8).toUpperCase()+'"></p>'),i("Mit Gef\xE4hrten betreten",()=>Oi({join:ce("code").value||" ",companions:!0})),i("Nur mit Spielern betreten",()=>Oi({join:ce("code").value||" "})),t("<small>Der erste Spieler w\xE4hlt den Modus. Gef\xE4hrten machen Platz f\xFCr Freunde. Wenn der letzte Spieler geht, schlie\xDFt sich das Verlies.</small>"))}if([3,6,13,14,17,18,19].includes(n))return hy(n,e,t,i);if(n===15)return dy(t,i);if(n===0)return my(e,t,i,r);if(n===2)return py(e,t,i,r);if(n===4&&!_e)return Ry(e,t,i);n===4&&(t('<canvas id="big" width="300" height="300" style="width:100%"></canvas><small>\u25B2 Du &nbsp; \u{1F7E1} W\xE4chter Elric &nbsp; \u{1F534} Gegner<br>'+(_e?"Im Norden liegt der Altar.":"Gold markiert H\xE4ndler. T\xFCrkise Quadrate zeigen das verfolgte Ziel, helle Quadrate weitere Ziele.")+"</small>"),ku(ce("big").getContext("2d"),!0)),n===5&&(i("Weiterspielen",Rn),i("Reisemodus [F8] \xB7 "+(document.body.classList.contains("wander")?"An":"Aus"),()=>{document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0",r()}),i("Grafik \xB7 "+{Auto:"Automatisch",High:"Hoch",Performance:"Leistung",Balanced:"Ausgewogen"}[Qs()]+" \xB7 "+Tu+" Bilder/s",()=>{Qs(!0),r()}),i("Landschaft \xB7 "+(kt?"Kl\xF6tze":"Bergland")+" \xB7 Wechseln und neu laden",()=>{localStorage.landscape=kt?"highlands":"blocks",window.leaveGame()}),i(ce("song").textContent,()=>ce("song").click()),e.lastElementChild.id="gameMusic",i("Effekte \xB7 "+(xo?"An":"Aus"),()=>{xo=!xo,localStorage.sound=xo?"on":"off",r()}),i("Beute in Reichweite automatisch nehmen \xB7 "+(z.autoLoot?"An":"Aus"),()=>{z.autoLoot=!z.autoLoot,r()}),i("Aktionsleiste zur\xFCcksetzen",()=>{z.hotbar=zu.map((s,a)=>a),_p(),r()}),i("Tastenbelegung",()=>$e(7)),i("Charakter",()=>$e(0)),i("Tagebuch",()=>$e(3)),i("Klassen [H]",()=>$e(9)),i("Verlies [J]",()=>$e(10)),i(_e?"Verlies verlassen":"Heimkehr",()=>{Rn(),_e?Oi({join:""}):As(9)}),i("Zur Charakterauswahl",window.leaveGame),t("<small>Automatisches Speichern \xB7 Gast lokal, Konto auf dem Server. Die Welt l\xE4uft im Men\xFC weiter.</small>")),n===7&&t("H &nbsp; Klassen \u2022 J &nbsp; Verlies<br>W / S &nbsp; Vorw\xE4rts / r\xFCckw\xE4rts<br>A / D &nbsp; Drehen \u2022 Q / E &nbsp; Seitw\xE4rts<br>Rechts ziehen &nbsp; Drehen und umsehen<br>Links ziehen &nbsp; Kamera schwenken<br>Beide Maustasten &nbsp; Vorw\xE4rts<br>Mausrad &nbsp; Abstand<br>Leertaste &nbsp; Springen \u2022 Num &nbsp; Dauerlauf \u2022 Num / &nbsp; Gehen<br>Tab / Umschalt Tab &nbsp; Ziel wechseln<br>Rechtsklick &nbsp; Angreifen oder ansprechen<br>F8 &nbsp; Reisemodus \u2022 Umschalt + M &nbsp; Karte<br>F &nbsp; Interagieren \u2022 Umschalt + F &nbsp; Beute im Umkreis \u2022 T &nbsp; Autoangriff<br>1 \u2013 = &nbsp; Aktionsleiste \xB7 Zum Sortieren ziehen<br>O &nbsp; Gruppe \u2022 /p &nbsp; Gruppenchat<br>F2 \u2013 F6 &nbsp; Heilziel \u2022 G &nbsp; Ziel \xFCbernehmen<br>V &nbsp; Gegnernamen \u2022 Umschalt + Rechtsklick &nbsp; Alles pl\xFCndern<br>Eingabe &nbsp; Chat \u2022 Esc &nbsp; Abbruch / Men\xFC<h3>Fenster</h3>"+Iu.map(s=>s[2]+" &nbsp; "+s[1]).join("<br>"))}ce("player").onclick=()=>$e(0);ce("mini").onclick=()=>$e(4);ce("quests").onclick=n=>$e(_e||n.target.closest(".mainTask")&&ui?.target?.step?.kill==="dungeon"?10:3);ce("qhead").onclick=()=>{ce("quests").hidden=!ce("quests").hidden,ce("qhead").firstElementChild.textContent=ce("quests").hidden?"+":"\u2212"};ce("social").onclick=()=>$e(16);ce("classes").onclick=()=>$e(9);ce("dungeon").onclick=()=>$e(10);var bi=[["Falk","J\xE4ger",-6,-15,2,5460771,"Die W\xF6lfe kommen bis an den Steg. Lies ihre F\xE4hrte, dann zeige ich dir, wie du ein Fell ohne L\xF6cher abziehst."],["Mara","Alchemistin",5,11,5,7690126,"Die Leute zahlen gutes Geld f\xFCr meine Tr\xE4nke. Sie wissen nur nicht, dass die wichtigste Zutat im Schilf w\xE4chst."],["Nero","Kartograf",-5.1,13.8,4,7953206,"Ich suche eine sichere Route f\xFCr die H\xE4ndler. Die Wache will den Weg sperren. Wem vertraust du die Karte an?"]].map(([n,e,t,i,r,s,a],o)=>{let l=sa(s,r,"000000",{npc:n.toLowerCase()}),c=document.createElement("button");return ir(l,t,i),l.rotation.y=t<0?-1.5:1.5,c.className="tag trader",c.onclick=()=>Bu(o),ce("labels").append(c),{name:n,title:e,actor:l,el:c,line:a}});function Bu(n){if(_e||ft(bi[n].actor)>3.4)return st("Geh n\xE4her zu "+bi[n].name);$e(17+n)}function Nu(){return!_e&&bi.find(n=>ft(n.actor)<3.4)}var bg=["Bram","Falk","Mara","Nero"],Iy=["Schmiedekunst","Jagd","Alchemie","Wege der Mark"];function ng(n,e,t,i){let r=bg.indexOf(n),s=14+r;if(r<0)return;r===1&&(e("<h3>Federn vom Osthang</h3><p>\u201EDie Rostl\xE4ufer jagen \xF6stlich des Sees. Drei Schwungfedern und ein Wolfsfell halten dir den Regen vom R\xFCcken.\u201C</p>"),t("Moosumhang n\xE4hen \xB7 "+Tn(z,"feder")+"/3 Federn \xB7 "+Tn(z,"pelt")+"/1 Fell",()=>{if(!i()||Tn(z,"feder")<3||!Tn(z,"pelt"))return st("Noch nicht genug Material");mn(z,"feder",-3),mn(z,"pelt",-1),Mo("g41"),o()}));let a=yn(s)==="closed",o=()=>{_n();let h=bn;bn=-1,$e(h)};function l(h,f,u,d=0){t(h+" \xB7 "+tr(f)+(d?" + "+d+" Wolfsfelle":""),()=>{if(!i())return st("Komm n\xE4her.");if(z.coins<f||Tn(z,"pelt")<d)return st("Dir fehlen Silber oder Felle.");d&&mn(z,"pelt",-d),z.coins-=f,u(),Bi("coin"),o()})}if(r===3){if(!a)return;if(z.route)e("<p>"+(z.route==="watch"?"Die Wache patrouilliert dank dir wieder. Du tr\xE4gst ihr Schutzzeichen (+15 Leben).":"Deine Abschrift hat die H\xE4ndler erreicht. Der S\xFCdweg ist wieder offen.")+"</p>");else{e("<p>Nur eine Abschrift ist \xFCbrig. Wer erh\xE4lt die Karte? Diese Wahl bleibt bestehen.</p>");for(let[h,f]of[["watch","Der Wache geben \xB7 dauerhaft +15 Leben"],["guild","An die H\xE4ndler verkaufen \xB7 35 Silber"]])t(f,()=>{!i()||z.route||(z.route=h,h==="watch"?Et+=15:z.coins+=35,o())})}return}let c=z.lessons[r];if(e("<h3>"+Iy[r]+" \xB7 "+(c?"Geselle":a?"Lehrprobe bestanden":"Lehrprobe offen")+"</h3>"),!a){e("<small>Erledige zuerst \u201E"+Xn[s][0]+"\u201C. Danach kostet die Lehre 8 Silber.</small>");return}if(!c){l(["Schmieden lernen \xB7 Waffen herstellen","Jagd lernen \xB7 doppelte Felle und Gerben","Alchemie lernen \xB7 Tr\xE4nke brauen"][r],8,()=>z.lessons[r]=!0);return}if(Re&&!Re.done.H06){e("<small>Weitere Rezepte nach der Waffenprobe.</small>");return}if(r===0){let h="g"+ti(z)+2;e("<small>Rohstahl und Holzkohle sind im Preis enthalten. Deine Waffe erh\xE4ltst du im Rucksack.</small>"),l("Herstellen \xB7 "+At[h].name,22,()=>Mo(h)),z.honed||l("Schleiftechnik lernen \xB7 dauerhaft +2 Schaden",15,()=>z.honed=!0)}r===1&&(e("<small>Du bekommst beim Pl\xFCndern jedes gew\xF6hnlichen Wolfs zwei Felle. Im Rucksack liegen "+Tn(z,"pelt")+".</small>"),l("N\xE4hen \xB7 "+At.g42.name,4,()=>Mo("g42"),2),Tn(z,"pelt")&&t("Ein Wolfsfell f\xFCr 5 Silber abgeben",()=>{i()&&Tn(z,"pelt")&&(mn(z,"pelt",-1),z.coins+=5,o())})),r===2&&(e("<small>Mara stellt dir ihren Kessel zur Verf\xFCgung. Du zahlst nur die Zutaten.</small>"),Re&&!Tn(z,"kraut")?e("<small>Ein Wasserstern fehlt. Suche am Ufer unterhalb von Falk.</small>"):l(Re?"Drei Heiltr\xE4nke brauen \xB7 1 Wasserstern":"Drei Heiltr\xE4nke brauen",4,()=>{Re&&mn(z,"kraut",-1),mn(z,"potion",3)}),z.elixir||l("Elixier der Kraft \xB7 dauerhaft +20 Leben",19,()=>{z.elixir=!0,Et+=20}))}var Si=["Bram \xB7 Schmied","Lysa \xB7 Schneiderin"].map((n,e)=>{let t=sa(e?2323822:10307623,e?4:1,"000000",{npc:e?"lysa":"bram"}),i=e?1:-1;ir(t,i*4.85,3.8),t.rotation.y=i*1.95;let r=Wm(i*5.45,3.55,e),s=document.createElement("button");return s.className="tag trader",s.innerHTML=Fn(e?"SewingNeedle":"Anvil")+n,s.onclick=()=>Ou(e),ce("labels").append(s),{name:n,actor:t,stand:r,labelEl:s,i:e}});function Co(){return Si.find(n=>!_e&&ft(n.actor)<3.35)}function Ou(n){if(_e||ft(Si[n].actor)>=3.35)return st("Geh n\xE4her zu "+Si[n].name);$e(13+n)}function tr(n){return(n>=100?Math.floor(n/100)+" Gold ":"")+(n%100||!n?n%100+" Silber":"")}function Mo(n){let e=At[n];mn(z,n),Bi("coin"),Jt("Erhalten "+e.name+" \xB7 "+Il[e.rank],Ki[e.rank]),_n()}function ua(n){let e=qt();if(X1(z,n)){if(Et=Math.max(1,Math.round(Et*qt()/e)),Pe.setLook)Pe.setLook({...ho(z),gear:z.gear.join(""),spec:z.spec});else{let t=Pe;Pe=Fu(z.spec,z.gear.join("")),Pe.position.copy(t.position),Pe.rotation.copy(t.rotation),rt.remove(t)}da(),_n()}}function Py(n,e){let t=Si[e],i=t?"Kaufen":"Tasche",r="",s="";n.className="market";function a(){let o=n.querySelector(".marketBody");o&&o.remove();let l=document.createElement("div");l.className="marketBody",n.append(l);let c='<div class="money">'+Fn("TwoCoins")+tr(z.coins)+"</div>",h=i==="Kaufen"?bf(e,z):Object.keys(z.bag).concat(z.potions?["potion"]:[]).map(D=>At[D]).filter(D=>D&&(!t||D.value));i==="Kaufen"&&h.sort((D,R)=>+(R.type===ti(z))-+(D.type===ti(z)));let f=su(z),u=t?h:[...h,...f];u.some(D=>D.id===r)||(r=u[0]?.id);let d=At[r];function m(D,R=!1){let P=Tn(z,D.id);return'<button class="tile '+(r===D.id?"selected":"")+'" data-key="'+D.id+'" aria-label="'+D.name+'" title="'+D.name+'" style="--tone:'+Ki[D.rank]+'">'+Fn(D.icon,Ki[D.rank])+(R?"<small>"+Pl[D.type]+"</small>":i!=="Kaufen"&&P>1?"<b>"+P+"</b>":"")+"</button>"}let w=t?'<div class="tradeTabs"><button data-mode="Kaufen">Kaufen</button><button data-mode="Verkaufen">Verkaufen</button></div>':"<h3>Angelegt</h3>",x=t?"":'<div class="gearRow">'+f.map(D=>m(D,!0)).join("")+"</div><h3>Rucksack <small> \xB7 "+h.length+" Stapel</small></h3>",g=h.map(D=>m(D)).join("")+"<i></i>".repeat(Math.max(0,(t?24:18)-h.length));l.innerHTML=c+'<div class="bagLayout"><div>'+w+x+'<div class="bagGrid">'+g+'</div></div><div class="inspect"></div></div><footer></footer>';let _=l.querySelector("footer");_.textContent=s||(t?"Angelegte Ausr\xFCstung beh\xE4ltst du. Verkaufe \xFCbersch\xFCssige Gegenst\xE4nde aus dem Rucksack.":"Besuche Bram und Lysa am Markt, um Ausr\xFCstung zu kaufen oder zu verkaufen.");for(let D of l.querySelectorAll("[data-key]"))D.onclick=()=>{r=D.dataset.key,s="",a()};for(let D of l.querySelectorAll("[data-mode]"))D.classList.toggle("picked",i===D.dataset.mode),D.onclick=()=>{i=D.dataset.mode,r="",s="",a()};t||Sf(n,z,ua,a,st);let M=l.querySelector(".inspect");if(!d){M.textContent="Dein Rucksack ist leer.";return}M.style.setProperty("--tone",Ki[d.rank]);let y=d.type<6,T=y?Wn(z,d.type):null,v=d.type>=3||d.type===ti(z),p=!t&&f.includes(d)&&!Tn(z,d.id),b=y?d.bonus-T.bonus:0,I=y?"+"+d.bonus+(d.type===5?"% Lauftempo":" "+_g(d)):d.id==="potion"?"Heilt 70 Lebenspunkte.":d.info||"Verkaufe diese Troph\xE4e f\xFCr Silber.";M.innerHTML=Fn(d.icon,Ki[d.rank])+"<strong>"+d.name+"</strong><small>"+Il[d.rank]+" \xB7 "+(Pl[d.type]||(d.type===8?"Geschichte":d.type===6?"Handelsware":"Verbrauchsgut"))+"</small><p>"+I+"</p>",y&&d.type<3&&v&&kn(z)&&M.insertAdjacentHTML("beforeend","<small>"+np(d)+" SPS \xB7 "+(1.05-.05*d.rank-.045*nr("tempo")).toFixed(2)+" s pro Schlag</small>"),y&&!v&&M.insertAdjacentHTML("beforeend","<small>Ben\xF6tigt "+["Vorhut","Waldl\xE4ufer","Zirkel"][d.type]+"</small>"),b&&v&&M.insertAdjacentHTML("beforeend",'<small class="'+(b>0?"up":"down")+'">'+(b>0?"+":"")+b+(d.type===5?"%":"")+" vs. "+T.name+"</small>"),!t&&d.value&&M.insertAdjacentHTML("beforeend","<small>Verkaufswert \xB7 "+tr(au(z,d))+"</small>");function A(D,R,P=!1){let F=document.createElement("button");F.textContent=D,F.disabled=P,F.onclick=R,M.append(F)}if(t){M.insertAdjacentHTML("beforeend","<small>Im Rucksack \xB7 "+Tn(z,d.id)+(f.includes(d)?" \xB7 Angelegt":"")+"</small>");let D=i==="Kaufen",R=D?d.price:au(z,d);A(i+" \xB7 "+tr(R),()=>{if(_e||ft(t.actor)>=3.35)return Rn();q1(z,e,d.id,D)&&(s=(D?"Gekauft ":"Verkauft ")+d.name+" f\xFCr "+tr(R)+".",Jt(s),_n(),a())},D&&z.coins<R),D&&z.coins<R&&M.insertAdjacentHTML("beforeend",'<small class="down">Ben\xF6tigt '+tr(R-z.coins)+" zus\xE4tzlich</small>"),D&&y&&v&&Tn(z,d.id)&&!f.includes(d)&&A("Aus Rucksack anlegen",()=>{ua(d.id),s="Angelegt "+d.name,a()})}else d.id==="spange"?A(Re.pin?"Spange ablegen":"Spange anstecken",()=>{Re.pin=!Re.pin,Pe.setLook?.(ho(z)),_n(),a()}):d.id==="potion"?A("Trank trinken",()=>{let D=z.potions;As(7),s=z.potions<D?"Du hast einen Heiltrank getrunken.":Et>=qt()?"Du bist bereits gesund.":"Noch nicht bereit.",a()}):y&&v&&(p&&!d.rank&&!d.look?M.insertAdjacentHTML("beforeend","<small>Grundausr\xFCstung</small>"):A(p?"Ablegen":"Anlegen",()=>{ua(p?"g"+d.type+"0":d.id),s=(p?"Abgelegt ":"Angelegt ")+d.name,a()}))}a()}var Rs=Re?Vl(-10,-17,"herb"):null;Rs&&(Rs.visible=!1);function bp(){return Rs?.visible&&ft(Rs)<2.1}function Dy(){bp()&&(Re.harvest=Date.now()+6e4,Rs.visible=!1,Mo("kraut"),st("Wasserstern gepfl\xFCckt"))}var Ui=document.createElement("button");Ui.id="clue";Ui.className="tag";Ui.innerHTML="\u25C6";Ui.hidden=!0;Ui.onclick=Hu;ce("labels").append(Ui);function Ly(){if(!Re)return;Rs.visible=!_e&&Re.done.H05&&!((Re.harvest||0)>Date.now());let n=ui.target,e=ce("range");if(!e||!n)return;if(n.step?.kill==="dungeon"){e.textContent="J \xB7 Verlies betreten";return}if(!n.pos)return;let[t,i]=n.pos,r=t-Pe.position.x,s=i-Pe.position.z,a=Math.atan2(r,-s)+Mi,o=li(r,s);e.textContent=n.step?.kill&&o<5?"Tab \xB7 Ziel w\xE4hlen, 1 \xB7 Angriff":!n.step?.kill&&o<(typeof n.at=="string"?3.25:2.05)?"In Reichweite \xB7 F":["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(a*4/ts)%8+8)%8]+"  "+Math.ceil(o)+" m"}function Ny(){let n=ui?.target;if(!n?.pos||_e||!n.step||n.step.kill||typeof n.at=="string"||bn>=0){Ui.hidden=!0;return}let[e,t]=n.pos,i=li(e-Pe.position.x,t-Pe.position.z);if(Ui.hidden=i<1.6||i>26,Ui.hidden)return;Ui.title=n.label;let r=new X(e,En(e,t)+1.08+vr(Ie*2)*.07,t).project(xn);Ui.hidden=r.z>1||r.z<0||Math.abs(r.x)>.95||Math.abs(r.y)>.9,Ui.style.left=50*(1+r.x)+"%",Ui.style.top=50*(1-r.y)+"%"}function Hu(){if(Ru())return fp(Ru());if(Uu())return yp();if(_e)return $e(10);if(ui?.talk())return;if(bp())return Dy();let n=ip();if(n)return Wl(n.job,n.key);if(Nu())return Bu(bi.indexOf(Nu()));if(Co())return Ou(Co().i);ft(Cn)<4?$e(6):st("Geh n\xE4her zu W\xE4chter Elric")}fa.onclick=ce("prompt").onclick=Hu;document.addEventListener("contextmenu",n=>{let e=n.target.closest?.("#labels .tag,#prompt");e&&(n.preventDefault(),bn<0&&e.click())});var Sg,Mg,ki=0;Qi.oncontextmenu=n=>n.preventDefault();Qi.onpointerdown=n=>{if(!z.creating){if(bn>=0){Rn();return}yi=n.buttons,Sg=n.clientX,Mg=n.clientY,Qi.setPointerCapture(n.pointerId)}};Qi.onpointermove=n=>{yi&&(yi=n.buttons,Mi-=n.movementX*.005,bo=dn(-.35,Bt(1.19,bo+n.movementY*.004)),yi&2&&(ki=Mi))};Qi.onpointerup=n=>{if(yi===1&&(Mi=ki),!yi||(yi=n.buttons,li(n.clientX-Sg,n.clientY-Mg)>5))return;if(na){let r=Pe.position.x+(n.clientX-innerWidth/2)/ap(),s=Pe.position.z+(n.clientY-innerHeight/2)/ap(),a=c=>li(c.position.x-r,c.position.z-s),l=[...ln.filter(c=>c.visible),...hi.filter(c=>c.area===_e),..._e?[]:[Cn,...bi.map(c=>c.actor),...Si.map(c=>c.actor)]].sort((c,h)=>a(c)-a(h))[0];return l&&a(l)<1.6?ig(l,n):n.button===2?Hu():di(null)}let e=new fl;if(e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},xn),n.button===2&&_e&&$l.root.visible&&!es&&e.intersectObject($l.root,!0).length)return yp();if(n.button===2){let r=[...hi.filter(o=>o.area===_e),..._e?[]:[Cn,...bi.map(o=>o.actor),...Si.map(o=>o.actor)]],s=null,a=1/0;for(let o of r){let l=hi.includes(o),c=new Ai().setFromCenterAndSize(o.position.clone().add(new X(0,l?.35:.93,0)),new X(1,l?.95:1.98,1)),h=e.ray.intersectBox(c,new X);h&&h.distanceTo(xn.position)<a&&(s=o,a=h.distanceTo(xn.position))}if(s){if(hi.includes(s)){fp(s),n.shiftKey&&bn===15&&ce("panel").lastElementChild.click();return}if(s===Cn)return ft(Cn)<4?$e(6):st("Geh n\xE4her zu Elric");let o=bi.findIndex(l=>l.actor===s);return o>=0?Bu(o):Ou(Si.findIndex(l=>l.actor===s))}}let t=e.intersectObjects([..._e?[]:[Cn,...bi.map(r=>r.actor),...Si.map(r=>r.actor)],...hi.filter(r=>r.area===_e),...ln.filter(r=>r.visible)],!0);if(!t.length)return di(null);let i=t[0].object;for(;i.parent!==rt;)i=i.parent;ig(i,n)};function ig(n,e){if(hi.includes(n)){fp(n),e.shiftKey&&e.button===2&&bn===15&&ce("panel").lastElementChild.click();return}if(n===Cn)return ft(Cn)<4?$e(6):st("Geh n\xE4her zu Elric");let t=bi.findIndex(r=>r.actor===n);if(t>=0)return Bu(t);let i=Si.find(r=>r.actor===n);if(i)return Ou(i.i);di(n),e.button===2&&(br=kn(z),As(0))}Qi.onwheel=n=>{ql=Bt(14,dn(2.4,ql+n.deltaY*.006))};window.onblur=()=>{Es.clear(),yi=0,Qr=!1};window.onkeyup=n=>Es.delete(n.code);window.onkeydown=n=>{let e=n.code;if(document.activeElement.tagName==="INPUT"){(e==="Enter"||e==="Escape")&&(e==="Enter"&&document.activeElement===ce("say")&&ce("say").value.trim()&&(Oi({chat:ce("say").value}),ce("say").value="",Pu=0),document.activeElement.blur());return}if(n.ctrlKey||n.altKey||n.metaKey||(n.preventDefault(),n.repeat))return;if(e==="Escape"){ns?Ts("Abgebrochen"):bn>=0?Rn():yt?di(null):$e(5);return}if(e==="F8"){document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0";return}if(e==="KeyM"&&n.shiftKey)return $e(4);let t=Iu.findIndex(i=>"Key"+i[2]===e);if(t>=0)return $e(t);if(e==="KeyP"||e==="KeyN"||e==="KeyK")return $e(2);if(e==="KeyI")return $e(1);if(e==="KeyO")return $e(16);if(e==="KeyH")return $e(9);if(e==="KeyJ")return $e(10);if(e==="F1")return $e(7);if(!(bn>=0)){if(Es.add(e),e==="Enter"&&(Es.clear(),Qr=!1,ce("say").focus()),e==="Tab"){let i=Lu(),r=i.indexOf(yt);di(i[(r<0?0:r+(n.shiftKey?-1:1)+i.length)%i.length]),yt||st("Kein Gegner in der N\xE4he")}e==="Space"&&!oa&&(lp=6),e==="KeyF"&&(n.shiftKey?cg():Hu()),e==="KeyX"&&ui?.drop(),e==="KeyT"&&kn(z)&&(yt||di(Lu()[0]),br=!br),e==="NumpadDivide"&&(op=!op),(e==="NumLock"||e==="Backquote")&&(Qr=!Qr),(e==="KeyW"||e==="KeyS")&&(Qr=!1),e==="KeyV"&&fg(),e==="KeyG"&&pg(),/^F[2-6]$/.test(e)&&vp(Number(e[1])-2),$m.includes(e)&&As(z.hotbar[$m.indexOf(e)])}};var Jl=new Gt(new ol(.78,.85,42),new hn({color:16730145,side:sn}));rt.add(Jl);Jl.rotation.x=-ts/2;var jf=0,rg=-1,sg=-1,Tu=0,Qf=0,Mu=0;function cp(n){if(document.hidden||z.creating){jf=n*.001,requestAnimationFrame(cp);return}Qf++,n-Mu>=1e3&&(Tu=Math.round(Qf*1e3/(n-Mu)),Mu&&Qs()==="Auto"&&Tu<28&&Tu>0&&Dm(),Mu=n,Qf=0),Ie=n*.001;let e=Bt(.14,Ie-jf);jf=Ie;let t=u=>Number(Es.has("Key"+u)),i=t("D")-t("A"),r=(t("W")||Qr||yi===3?1:0)-t("S"),s=t("E")-t("Q");yi&2?s+=i:Mi-=i*e*2.6,yi!==1&&(r||s||i||yi||!yt)&&(ki=Mi),Re&&!Re.cover&&(r||s)&&(Re.cover=!0,_n());let a=(Re?.carry?2.45:op?2.3:5.7)*(1+Wn(z,5).bonus/100)*(Eo>Ie?1.95:1)*e/dn(1,li(r,s)),o=dn(-19,Bt(19,Pe.position.x+a*(Ms(ki)*s-vr(ki)*r))),l=dn(-44,Bt(17,Pe.position.z-a*(Ms(ki)*r+vr(ki)*s)));if(_e&&(o=dn(-6.7,Bt(6.7,o)),l=Bt(8,dn([-14,-26,-35,-44,-44][Nn],l))),!_e&&!Gl(Pe.position.x,Pe.position.z)&&(Gl(o,Pe.position.z)&&(o=Pe.position.x),Gl(o,l)&&(l=Pe.position.z)),lp-=16*e,oa=dn(0,oa+lp*e),ir(Pe,o,l),Pe.position.y+=oa,ha.position.copy(Pe.position),ha.position.y+=1.55,_y(r||s),jr&&Ie>=Kl&&Ie>=vo[jr.i]){let u=jr;jr=null,Ie<=u.until&&As(u.i)}Pe.rotation.y=ki,Pe.animate(Ie,r||s,dn(0,vr(Bt(1,(Ie-sp)*1.98)*ts)),{air:oa,carry:!!Re?.carry}),!z.creating&&Ie-sg>.075&&(Oi({x:o,z:l,jump:oa,a:ki,name:z.name,spec:z.spec,level:z.level,aim:ln.indexOf(yt),mp:Math.ceil(yr),gear:z.gear.join(""),look:ho(z),hp:Math.ceil(Et),max:qt()}),sg=Ie),Ay(),Ny();for(let u of[...ln,...Ur.values()]){if(!u.visible||!u.to)continue;let d=u.to.x-u.position.x,m=u.to.z-u.position.z,w=Bt(1,e*10);ir(u,u.position.x+d*w,u.position.z+m*w),u.tag?(u.rotation.y=u.to.a,u.position.y+=u.to.jump||0,u.animate(Ie,li(d,m)>.1,Ie-(u.attack||-1)<.27?1:0,{carry:!!u.to.look?.carry}),_o(u.tag,u,2.2)):u===lg[4]&&li(d,m)<=.014?u.animate(Ie,!1):li(d,m)>.014&&(u.rotation.y=Math.atan2(-d,-m),u.animate(Ie,!0,0))}if(ln.forEach((u,d)=>{if(u.title||(u.title=document.createElement("div"),u.title.className="tag foe",ce("labels").append(u.title)),!_e&&!Xl&&u!==yt&&u.victim!==zi){u.title.style.display="none";return}if(!u.visible||ft(u)>28){u.title.style.display="none";return}_o(u.title,u,u.scale.y*(_e?2.35:1.55)),u.title.textContent=dg(u)+" \xB7 "+Ro(d),u.title.classList.toggle("marked",yt===u),u.title.style.setProperty("--life",u.hp/u.max*100+"%")}),ce("danger").hidden=!vi.visible,vi.visible){let u=dn(0,vi.userData.deadline-Ie),d=ft(vi)<4;ce("danger").textContent=(d?"Ausweichen!":"Au\xDFer Reichweite")+" \xB7 Ritual "+u.toFixed(1).replace(".",",")+" s",ce("danger").style.color=d?"#ff9479":"#b9efb2",ce("danger").style.background="linear-gradient(90deg,#71251ecd "+100*Bt(1,u/2.6)+"%,#160f13db 0)"}Jl.visible=!!yt,yt&&(Jl.position.copy(yt.position),Jl.position.y+=.21,br&&ft(yt)<ci().range&&As(0,!0),ft(yt)>38&&di(null));for(let u of[...hi])u.visible=u.area===_e,Date.now()>u.expires&&dp(u);for(let u of Si){let d=tp(u.i?"Lysa":"Bram");u.symbol!==d&&(u.symbol=d,u.labelEl.innerHTML=(d||Fn(u.i?"SewingNeedle":"Anvil"))+u.name),u.stand.visible=u.actor.visible=!_e,u.actor.animate(Ie,!1,0,{talk:bn===13+u.i}),_e||ft(u.actor)>(Re?8:14)?u.labelEl.style.display="none":_o(u.labelEl,u.actor,2.25)}for(let u of bi)if(u.actor.visible=!_e,_e||ft(u.actor)>(Re?5:12))u.el.style.display="none";else{u.actor.animate(Ie,!1,0);let d=tp(u.name);u.mark!==d&&(u.mark=d,u.el.innerHTML=d+u.name+" \xB7 "+u.title),_o(u.el,u.actor,2.4)}Cn.animate(Ie,!1,0),(_e||ft(Cn)>(Re?10:18))&&(fa.style.display="none"),$l.update(_e?Nn:-1,es,Ie);let c=wr[Nn],h=ce("lever");if(h.hidden=!_e||!c||bn>=0,!h.hidden){let u=es?jl>0?"Aktiv \xB7 "+Math.ceil(jl/1e3)+" s":"Benutzt":(c.x<0?"Westen":"Osten")+" \xB7 "+Math.ceil(ft($l.root))+" m",d=c.name+" \xB7 "+u;h.textContent!==d&&(h.textContent=d,h.title=c.effect)}let f=ui?.prompt();ce("prompt").textContent=bn<0&&Ru()?"[F]  Beute \xB7 "+Ru().source:bn<0&&Uu()?"[F]  "+c.action:_e||bn>=0?"":f?"[F]  "+f:bp()?"[F]  Wasserstern pfl\xFCcken":ip()?"[F]  "+Xn[ip().job][0]:Nu()?"[F]  Sprich mit "+Nu().name:Co()?"[F]  Sprich mit "+Co().name:ft(Cn)<4?"[F]  Sprich mit W\xE4chter Elric":"";for(let u=Yl.length-1;u>=0;u--){let d=Yl[u],m=(Ie-d.start)*3;m>=1?(rt.remove(d.sprite),d.sprite.material.dispose(),Yl.splice(u,1)):(d.sprite.position.lerpVectors(d.origin,d.dest.position,m),d.sprite.position.y+=1+.5*vr(m*ts))}if(vy(),Ie-rg>.2){if(ku(Ty),!_e){let{x:u,z:d}=Pe.position,m=d>8?"S\xFCdviertel":d<-35?"Rabenfeste":u<-7&&d<-13&&!kt?"Spiegelsee":d<-26?"Nordbogen":d<-12?"Wolfswald":"Rabenpass";document.querySelector(".orn").textContent=m,er&&li(er.x-u,er.z-d)<1.9&&(er=null,st("Wegpunkt erreicht")),ce("region").textContent=er?"Wegpunkt \xB7 "+Math.round(li(er.x-u,er.z-d))+" m":Re?Nl[Js(Re)]:"Die Aschenmark",Ly()}rg=Ie,ce("clock").textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})}yr=Bt(100,yr+e*5),!xp()&&!ln.some(u=>u.visible&&ft(u)<6)&&(Et=Bt(qt(),Et+e*4)),To("hp",Et,qt()),To("mana",yr,100),na?Cy():z.creating||Hm(Ie),ce("gate").hidden||window.readyFrame(),requestAnimationFrame(cp)}requestAnimationFrame(cp);window.loadStage?.(z.creating?"Charakterauswahl":"Erstes Bild");z.creating&&K1(z,_r,Pe,Kf,()=>{Et=qt(),da(),_n(),st("Willkommen am Rabenpass, "+z.name)},Fn);z.creating&&window.readyFrame();na&&Jt("Kartenmodus \xB7 W vorw\xE4rts, A/D drehen, F interagieren.");sessionStorage.create&&(sessionStorage.removeItem("create"),Re||$e(9));ce("lever").onclick=()=>Uu()?yp():$e(10)});Fy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
