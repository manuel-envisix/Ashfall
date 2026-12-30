// CPU triangle renderer using the same camera, terrain and actors as the GPU scene.
import * as T from "three";
import {homes} from "./pass";
const {min,max,sin,cos,PI,round}=Math;
const v=(x,y,z)=>new T.Vector3(x,y,z);
function tint(rgb,f){
 return (min(255,round((rgb>>16)*f))<<16)|(min(255,round(((rgb>>8)&255)*f))<<8)|min(255,round((rgb&255)*f));
}
function model(){
 const faces=[];
 function tri(a,b,c,color){faces.push([a,b,c,color])}
 function quad(a,b,c,d,color){tri(a,b,c,color);tri(a,c,d,color)}
 function column(a,b,r,s,color,n=6){
  const axis=b.clone().sub(a).normalize();
  const u=v(0,0,1).cross(axis);
  if(u.lengthSq()<.01)u.copy(v(1,0,0).cross(axis));
  u.normalize();const w=axis.clone().cross(u);
  const p=(t,i,r)=>t.clone().addScaledVector(u,r*cos(i*2*PI/n)).addScaledVector(w,r*sin(i*2*PI/n));
  for(let i=0;i<n;i++){
   const C=p(b,i,s),D=p(b,i+1,s);
   quad(p(a,i,r),p(a,i+1,r),D,C,tint(color,.8+.21*cos(i*2*PI/n)));
   if(s)tri(b,C,D,tint(color,1.14));
  }
 }
 function box(x,y,z,w,h,d,color,angle=0,roof=false){
  const p=(i,t)=>{const a=(i<2?-1:1)*w/2,b=(i===1||i===2?1:-1)*d/2*(roof&&t?0:1);
   return v(x+a*cos(angle)+b*sin(angle),y+t*h,z-a*sin(angle)+b*cos(angle))};
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(p(i,0),p(j,0),p(j,1),p(i,1),tint(color,[.69,.86,1,.95][i]))}
  if(!roof)quad(p(0,1),p(1,1),p(2,1),p(3,1),tint(color,1.1));
 }
 return {faces,tri,quad,column,box};
}
function landscape(height,road,zone){
 const m=model(),{box,column,quad}=m;
 if(zone){
  box(0,-.3,-17,16,.3,60,0x514b49);
  for(const s of [-1,1]){
   box(8*s,0,-17,1,7,60,0x443d45);
   for(let z=8;z>-46;z-=5){
    column(v(s*7,0,z),v(s*7,6,z),.7,.54,0x787272);
    box(s*6.4,2,z,.33,.64,.33,0xffac48);
   }
  }
  for(const z of [-14,-26,-35,-44])box(0,.01,z,14,.01,.28,0xb88749);
  return m.faces;
 }
 let seed=127;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const point=(x,z)=>v(x,height(x,z),z);
 for(let x=-32;x<32;x+=2)for(let z=-60;z<30;z+=2){
  const lawn=Math.abs(x+1-road(z))>2.6;
  const col=z>-5&&z<11&&Math.abs(x)<12?0x998365:lawn?0x627039:0x9d7951;
  quad(point(x,z),point(x+2,z),point(x+2,z+2),point(x,z+2),tint(col,.86+.22*rand()));
  if(lawn&&Math.abs(x)>14&&rand()<.31){
   const y=height(x,z),h=4+rand()*7;
   column(v(x,y-.8,z),v(x,y+h*.6,z),.28,.14,0x4d3726,4);
   for(let j=0;j<3;j++)column(v(x,y+h*(.18+.21*j),z),v(x,y+h*(.65+.21*j),z),h*(.27-.044*j),0,0x284536+j*0x050905,5);
  }
 }
 box(-16,-.33,-22,13,.04,15,0x497b83);
 box(-11,.34,-19,6,.12,1.9,0x895e38);
 for(const [x,z,w,d,h,a] of [...homes,[-9,2.5,6.6,6,3.8,0],[9.8,2.8,5.6,6.9,4.4,0]]){
  const y=height(x,z);
  box(x,y-1,z,w,h+1,d,0xc3a57b,a);
  box(x,y+h,z,w+.64,2.45,d+.88,0x654032,a,true);
  for(const t of [0,h*.54,h-.18])box(x,y+t,z,w+.14,.19,d+.14,0x4a3022,a);
  for(const i of [-1,1])for(const j of [-1,1]){
   const X=x+i*w*.5*cos(a)+j*d*.5*sin(a),Z=z-i*w*.5*sin(a)+j*d*.5*cos(a);
   box(X,y,Z,.26,h,.26,0x422b20,a);
   for(const k of [.28,.72]){
    box(x+i*(w*.5+.03)*cos(a)+j*d*.23*sin(a),y+k*h-.43,z-i*(w*.5+.03)*sin(a)+j*d*.23*cos(a),.12,.84,.68,0x51392b,a);
    box(x+i*w*.23*cos(a)+j*(d*.5+.03)*sin(a),y+k*h-.43,z-i*w*.23*sin(a)+j*(d*.5+.03)*cos(a),.7,.84,.12,0x493729,a);
   }
  }
  box(x,y,z+0,w+.18,2,1.18,0x52341e,a);
 }
 for(const s of [-1,1]){
  for(let i=0;i<24;i++){
   const x=s*(4+i*.49);if(x>4.65&&x<6.88)continue;
   box(x,-.3,11.3,.46,3.4+rand()*.32,.7,0x755137);
  }
  box(s*4,0,11.3,.64,4.7,.9,0x473326);
  box(s*4.85,0,3.1,2.3,.88,.68,0x795133);
  box(s*4.85,2.63,3.1,2.9,.15,2,s===1?0x91342a:0x475465);
  for(const i of [-1,1])box(s*4.85+i*1.1,0,3.1,.12,2.7,.12,0x483120);
 }
 box(0,4.1,11.3,9,.55,1,0x523321);
 for(let i=0;i<35;i++){
  const a=i*2*PI/35,x=39*cos(a),z=-16+53*sin(a);
  column(v(x,-3,z),v(x+3,10+rand()*14,z),13,1,0x747782,6);
 }
 return m.faces;
}
function person(m,o,cloth,angle=null){
 const {column}=m;
 const joints={};
 o.updateMatrixWorld(true);
 const transform=angle==null?null:new T.Matrix4().makeRotationY(angle).multiply(o.matrixWorld.clone().invert());
 o.traverse(child=>{
  if(!child.isBone)return;
  const p=v().setFromMatrixPosition(child.matrixWorld);
  joints[child.name]=transform?p.applyMatrix4(transform):p;
 });
 const at=(x,y,z)=>angle==null?v(x,y,z).applyMatrix4(o.matrixWorld):v(x,y,z).applyAxisAngle(v(0,1,0),angle);
 if(angle==null){
  const pos=o.position;
  column(v(pos.x,pos.y-.025,pos.z),v(pos.x,pos.y-.018,pos.z),.395,.395,0x483a26,10);
 }
 const hip=joints.hips||at(0,.92,0),neck=joints.head||at(0,1.52,0),skin=0xc38d66;
 column(hip,neck,.19,.26,cloth,9);
 column(hip,hip.clone().lerp(neck,.14),.205,.21,0x563222);
 column(neck,at(0,1.81,0),.128,.136,skin,8);
 column(at(0,1.71,0),at(0,1.88,.01),.16,.104,0x43281e,8);
 for(const s of [-1,1]){
  const a=joints['arm'+s]||at(.22*s,1.44,0),el=joints['elbow'+s]||at(.32*s,1.15,0),hand=joints['hand'+s]||at(.33*s,.86,0);
  column(a,el,.106,.075,cloth);column(el,hand,.079,.055,skin);
  const thigh=joints['thigh'+s]||at(.11*s,.91,0),knee=joints['calf'+s]||at(.11*s,.48,0),foot=joints['foot'+s]||at(.11*s,.08,0);
  column(thigh,knee,.116,.085,0x533d33);column(knee,foot,.095,.073,0x392b24);
  column(foot,foot.clone().add(at(0,0,-.17).sub(at(0,0,0))),.088,.065,0x33231a);
  if(s>0&&o.userData.weapon)column(hand,hand.clone().add(at(0,.4,-.78).sub(at(0,0,0))),.044,.01,0xc3c9c6);
 }
}
function raster(ctx,camera,sets,sky){
 const {width:w,height:h}=ctx.canvas;
 if(ctx.frame?.width!==w||ctx.frame?.height!==h){
  ctx.frame=ctx.createImageData(w,h);ctx.depth=new Float32Array(w*h);
 }
 const depth=ctx.depth,pixels=new Uint32Array(ctx.frame.data.buffer);
 const pack=c=>0xff000000|((c&255)<<16)|(c&65280)|(c>>>16);
 depth.fill(0);
 for(let y=0;y<h;y++)pixels.fill(pack(tint(sky,.76+.45*y/h)),y*w,(y+1)*w);
 const M=camera.matrixWorldInverse.elements,F=camera.projectionMatrix.elements[5]*h/2;
 function view(p){
  const {x,y,z}=p;
  return [M[0]*x+M[4]*y+M[8]*z+M[12],M[1]*x+M[5]*y+M[9]*z+M[13],-(M[2]*x+M[6]*y+M[10]*z+M[14])];
 }
 function project(p){
  const d=1/p[2];return [w*.5+p[0]*F*d,h*.5-p[1]*F*d,d];
 }
 function triangle(a,b,c,rgb){
  if(a[1]>b[1])[a,b]=[b,a];
  if(b[1]>c[1])[b,c]=[c,b];
  if(a[1]>b[1])[a,b]=[b,a];
  const y0=max(0,Math.ceil(a[1])),y1=min(h,Math.ceil(c[1]));
  if(y1<=y0||max(a[0],b[0],c[0])<0||min(a[0],b[0],c[0])>=w)return;
  const color=pack(rgb);
  for(let y=y0;y<y1;y++){
   const l=y<b[1]?a:b,r=y<b[1]?b:c;
   const t=(y-a[1])/(c[1]-a[1]),s=(y-l[1])/(r[1]-l[1]);
   let x0=a[0]+(c[0]-a[0])*t,x1=l[0]+(r[0]-l[0])*s;
   let d0=a[2]+(c[2]-a[2])*t,d1=l[2]+(r[2]-l[2])*s;
   if(x1<x0){const x=x0;x0=x1;x1=x;const d=d0;d0=d1;d1=d}
   const start=max(0,Math.ceil(x0)),end=min(w,Math.ceil(x1)),dd=(d1-d0)/(x1-x0);
   let d=d0+dd*(start-x0);
   for(let i=y*w+start,to=y*w+end;i<to;i++,d+=dd)if(d>depth[i]){depth[i]=d;pixels[i]=color}
  }
 }
 for(const faces of sets)for(const [a,b,c,color] of faces){
  const A=view(a),B=view(b),C=view(c),near=.085;
  if(max(A[2],B[2],C[2])<near)continue;
  if(min(A[2],B[2],C[2])>=near){triangle(project(A),project(B),project(C),color);continue}
  const out=[];let last=C;
  for(const p of [A,B,C]){
   if((p[2]<near)!==(last[2]<near)){
    const t=(near-last[2])/(p[2]-last[2]);
    out.push(project([last[0]+t*(p[0]-last[0]),last[1]+t*(p[1]-last[1]),near]));
   }
   if(p[2]>=near)out.push(project(p));last=p;
  }
  for(let i=2;i<out.length;i++)triangle(out[0],out[i-1],out[i],color);
 }
 ctx.putImageData(ctx.frame,0,0);
}
export function paper(hero,canvas,angle){
 const c=new T.PerspectiveCamera(36,canvas.width/canvas.height,.08,10);
 c.position.set(0,1,3.55);c.lookAt(0,.98,0);c.updateMatrixWorld();
 const m=model();person(m,hero,0xb09971,angle);raster(canvas.getContext("2d"),c,[m.faces],0x342b23);
}
let outside,inside;
export function softwareFrame(canvas,camera,height,road,zone,self,actors,enemies,drops,warning,lever,goal,armed,coat){
 const m=model();
 const ground=zone?(inside??=landscape(height,road,true)):(outside??=landscape(height,road,false));
 self.userData.weapon=armed;
 person(m,self,coat==="leinen"?0xc4b491:coat==="panzer"?0x889097:0x95623c);
 actors.forEach((o,i)=>{if(o.visible)person(m,o,[0x485d65,0x844732,0xa46e40,0x44583e,0x6a484b][i%5])});
 for(const o of enemies){
  if(!o.visible)continue;
  const {x,y,z}=o.position,k=zone?1.5:1,a=o.rotation.y;
  for(const s of [-1,1])for(const t of [-1,1]){
   const X=x+k*(s*.19*cos(a)+t*.39*sin(a)),Z=z+k*(t*.39*cos(a)-s*.19*sin(a));
   m.box(X,y,Z,.14*k,.4*k,.14*k,0x352c27,a);
  }
  m.box(x,y+.28*k,z,.55*k,.56*k,1.12*k,0x544943,a);
  m.box(x-.55*k*sin(a),y+.63*k,z-.55*k*cos(a),.44*k,.42*k,.43*k,0x362d2c,a);
 }
 for(const d of drops)if(d.area===zone)m.box(d.position.x,d.position.y,d.position.z,.68,.5,.5,0xc18029);
 if(zone&&lever)m.box(lever.x,0,lever.z,.45,1.4,.45,0x57c6bf);
 if(goal&&!zone){
  const [x,z]=goal,y=height(x,z)+2.4;
  m.column(v(x,y,z),v(x,y+.28,z),0,.16,0xffd24f);
  m.column(v(x,y+.28,z),v(x,y+.48,z),.16,0,0xffdc68);
 }
 if(warning.visible){
  const {x,z}=warning.position;
  m.column(v(x,.02,z),v(x,.04,z),4,4,0xc53621,24);
 }
 raster(canvas.getContext("2d"),camera,[ground,m.faces],zone?0x241d2c:0xadc2d1);
}
