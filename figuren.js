// Ashfall. Character source in metres, upright +Y, forward -Z. Independent
// skinned instances share bind-pose geometry and a small set of tile materials.
import * as T from "three";
import {clone as copySkeleton} from "three/addons/utils/SkeletonUtils.js";

const {abs,sin,cos,PI,max,min,hypot}=Math, tau=2*PI;
const {clamp,smoothstep}=T.MathUtils;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),q=()=>new T.Quaternion(),mix=(a,b,t)=>a+(b-a)*t;
const linen=0xc9b89b, russet=0x8e4a34, saddle=0x583926, coal=0x2d221d, iron=0x727d80, bronze=0xbd945b, thread=0x74a9df;
let materials;
function matLibrary(){
 if(materials)return materials;
 let seed=5;const noise=()=>((seed=seed*16807%2147483647)/2147483647);
 // Seamless woven fields. Surface value controls dye AND fibre relief.
 function surface(name,size,tone,bump,roughness,metalness=0){
  const rgb=new Uint8Array(size*size*4)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   let f=clamp(tone(x,y,noise())*255,0,255),i=4*(y*size+x);
   rgb[i]=rgb[i+1]=rgb[i+2]=f;rgb[i+3]=255;
  }
  let map=new T.DataTexture(rgb,size,size);map.name=name;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
  return new T.MeshStandardMaterial({name,map,bumpMap:localStorage.quality==="Performance"?null:map,bumpScale:bump,metalness,roughness,vertexColors:true,side:T.DoubleSide});
 }
 const fabric=surface('Leinen und Wolle',256,(x,y,r)=>.53+.47*r+.082*cos(x*PI*.5)+.07*sin(y*PI*.5)+.045*sin(x*PI/8+sin(y*PI/16))+.05*sin(y*PI/32)*cos(x*PI/16),.005,.94)
 const leather=surface('Leder',256,(x,y,r)=>.64+r*.35+.08*sin(.19635*y+sin(x*.14726)*3)*cos(.14726*x+sin(y*.24544)*3),.003,.64);
 const steel=surface('Geschmiedet',128,(x,y,r)=>.68+.26*r+.06*cos(.34361*x),.0014,.42,.58)
 const body=surface('Haut und Haar',128,(x,y,r)=>.81+.19*r,.00055,.8)
 materials=[fabric,leather,steel,body];
 return materials
}
const F=0,L=1,M=2,S=3;
const rig=(width)=>{
 let bones=[],ids={},bind={}
 function bone(id,x,y,z,parent){
  let b=new T.Bone();b.name=id;
  bind[id]=v(x,y,z);b.position.copy(bind[id]);
  if(parent){b.position.sub(bind[parent]);bones[ids[parent]].add(b)}
  ids[id]=bones.length;bones.push(b);return b
 }
 bone('hips',0,.919,0);
 bone('chest',0,1.08,0,'hips');bone('head',0,1.525,0,'chest')
 bone('bag',-.203*width,1.013,.018,'hips');
 bone('back',0,1.38,.13,'chest');bone('belt',0,1.021,-.131,'hips')
 for(let s of [-1,1]){
  let x=.208*s*width
  bone('thigh'+s,.096*s*width,.916,0,'hips')
  bone('calf'+s,.096*s*width,.493,0,'thigh'+s)
  bone('foot'+s,.096*s*width,.078,0,'calf'+s)
  bone('arm'+s,x,1.433,0,'chest')
  bone('elbow'+s,x,1.128,0,'arm'+s)
  bone('hand'+s,x,.862,0,'elbow'+s)
  for(let f=0;f<4;f++)bone('finger'+s+'_'+f,x,.779,(f-1.5)*.021,'hand'+s)
  bone('thumb'+s,x,.831,-.034,'hand'+s)
 }
 return {bones,ids,bind}
}
const palettes=new Map();
function makeMesh(ids,detail=1){
 const points=[],indices=[[],[],[],[]],uv=[],colors=[],bones=[],weights=[],seams=[];
 let seed=39;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function vertex(x,y,z,u,w,col,light,j){
  let c=palettes.get(col)
  if(!c)palettes.set(col,c=new T.Color(col))
  points.push(x,y,z);colors.push(c.r*light,c.g*light,c.b*light);uv.push(u,w);
  if(Array.isArray(j)){
   let [a,b,t]=j;bones.push(ids[a],ids[b],0,0);weights.push(1-t,t,0,0)
  }else{bones.push(ids[j],0,0,0);weights.push(1,0,0,0)}
 }
 function rings(n,m,mat,point,closed=true){
  const k=points.length/3,ix=indices[mat]
  for(let a=0;a<m;a++){
   let b=k+a*(n+1)
   if(closed)seams.push(b,b+n)
   for(let i=0;i<=n;i++){
    point(a,i/n,i)
    if(i<n&&a<m-1){
     let j=b+i;ix.push(j,j+1,j+n+1,j+n+1,j+1,j+n+2)
    }
   }
  }
 }
 // rows [height, xRadius, zRadius, centerZ, centerX, value], ascending
 function loft(mat,col,bone,rows,n=20,deform=null,start=0,end=tau){
  n=max(4,Math.round(n*detail))
  let scale=4.9,ws=0
  rings(n,rows.length,mat,(k,t,i)=>{
   let a=mix(start,end,t),[y,rx,rz=rx,cz=0,cx=0,c=1]=rows[k]
   if(!i&&k)ws+=Math.hypot(y-rows[k-1][0],rx-rows[k-1][1])*scale
   let p={x:cx+rx*sin(a),y,z:cz+rz*cos(a),light:c,col}
   if(deform)deform(p,a,k,t)
   let joint=typeof bone==="function"?bone(p.y,k,t,p):bone
   vertex(p.x,p.y,p.z,t*(end-start)*rows[Math.floor(rows.length/2)][1]*scale,ws,p.col,p.light,joint)
  },end-start>tau-.0001)
 }
 function oval(mat,col,j,x,y,z,w,h,d,n=10,slices=7,angle=0){
  let list=[]
  for(let i=0;i<=slices;i++){
    let t=i/slices*PI,r=sin(t)
    list.push([y-cos(t)*h,max(.0001,w*r),max(.0001,d*r),z,x,.94-.15*cos(t)])
  }
  loft(mat,col,j,list,n,angle?(p)=>{let a=p.x-x,b=p.y-y;p.x=x+cos(angle)*a-sin(angle)*b;p.y=y+sin(angle)*a+cos(angle)*b}:null)
 }
 // swept rounded tubing on a path. radius can vary at each control point.
 function line(mat,col,j,path,r=.004,n=6,smooth=0,flat=1){
  let path3=path.map(t=>v(...t)),steps=path.length-1
  if(smooth)path3=new T.CatmullRomCurve3(path3).getPoints(smooth)
  let N,U,V,mid,radius,length=0
  rings(max(3,Math.floor(n*detail)),path3.length,mat,(k,t,i)=>{
   if(!i){
    mid=path3[k]
    let back=path3[max(0,k-1)],fwd=path3[min(k+1,path3.length-1)]
    N=fwd.clone().sub(back).normalize()
    if(k===0)U=abs(N.z)<.88?v(0,0,1):v(0,1,0)
    V=N.clone().cross(U).normalize();U=V.clone().cross(N).normalize()
    length+=mid.distanceTo(back)
    let id=k/(path3.length-1)*steps,a=Math.floor(id)
    radius=mix(path[a][3]??r,path[min(steps,a+1)][3]??r,id-a)
   }
   let p=mid.clone().addScaledVector(U,cos(t*tau)*radius*flat).addScaledVector(V,sin(t*tau)*radius)
   vertex(p.x,p.y,p.z,t*radius*30,length*5,col,1,typeof j==="function"?j(p.y,k,t):j)
  })
 }
 function slab(mat,col,j,x,y,z,w,h,d,angle=0,tilt=0){
  const g=new T.BoxGeometry(w,h,d).rotateZ(angle).rotateX(tilt).translate(x,y,z),p=g.attributes.position
  let k=points.length/3
  for(let i=0;i<p.count;i++)vertex(p.getX(i),p.getY(i),p.getZ(i),g.attributes.uv.getX(i),g.attributes.uv.getY(i),col,1,j)
  for(let i of g.index.array)indices[mat].push(i+k)
  g.dispose()
 }
 function finish(){
  let g=new T.BufferGeometry(),idx=[]
  indices.forEach((ls,i)=>{if(ls.length){g.addGroup(idx.length,ls.length,i);idx=idx.concat(ls)}})
  g.setIndex(idx)
  for(let [key,data,size] of [['position',points,3],['uv',uv,2],['color',colors,3],['skinWeight',weights,4]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4));g.computeVertexNormals()
  const normal=g.attributes.normal
  for(let i=0;i<seams.length;i+=2){
    let a=seams[i],b=seams[i+1]
    let p=v().fromBufferAttribute(normal,a).add(v().fromBufferAttribute(normal,b)).normalize()
    normal.setXYZ(a,p.x,p.y,p.z);normal.setXYZ(b,p.x,p.y,p.z)
  }
  g.boundingSphere=new T.Sphere(v(0,.94,0),1.37)
  return g
 }
 return {loft,oval,line,slab,rings,vertex,finish,rand}
}
function headMesh(m,opt){
 const {npc,bram,female,lysa,skin,detail}=opt
 const {line,loft,oval,rand}=m,head="head", old=bram||npc==="elric"||npc==="nero"
 const hair=old?0x554842:female?0x874624:npc==="falk"?0x755137:[0x422c20,0x983f20,0x181415,0xc89954][opt.seed%4]
 const lock=old?0x82766c:female?0xb57039:0x735139
 const w=bram?1.12:female?.93:1
 loft(S,skin,head,[
  [1.507,.026,.037,-.054,0,.61],[1.516,.044,.058,-.04,0,.76],[1.534,female?.052:.063,.073,-.024,0,.9],
  [1.55,.069,.083,-.016],[1.57,.076,.087,-.008],[1.584,.082,.09,-.006],[1.598,.084,.093,-.002],
  [1.612,.083,.09,.003],[1.624,.082,.091,.004],[1.639,.084,.1,.002],[1.658,.085,.103,.005],
  [1.675,.085,.102,.008],[1.695,.082,.098,.01],[1.715,.074,.088,.011],[1.731,.06,.073,.011],[1.745,.039,.045,.009],[1.75,.004,.006,.007]],30,(p,a,k)=>{
   p.x*=w
   if(p.z<-.035){
    let x=abs(p.x)
    p.z-=.012*max(0,sin((k-2)*.24))*(x/.065)**1.5
    p.z+=.009*Math.exp(-((k-7.5)**2+((x-.033)/.024)**2))
    p.z-=.005*Math.exp(-((k-5.8)**2+((x-.043)/.02)**2))
    if(k===7||k===8)p.light*=.61
    if(k===6&&x>.032)p.col=old?0xad6d51:0xc28468
   }
  })
 // tapered jaw, ears, broad bridge, lips and eyelids
 const flushed=bram?0xa8664a:0xbf8264
 loft(S,skin,head,[[1.566,.005,.01,-.096],[1.571,.012,.017,-.103],[1.579,.015,.022,-.107],[1.59,.011,.021,-.103],[1.61,.008,.016,-.097],[1.638,.012,.008,-.093],[1.646,.014,.004,-.089]],12,(p,a,k)=>{
   p.z*=female?.93:bram?1:.965;if(female)p.x*=.8
   if(k<3)p.light*=.85
  })
 for(let s of [-1,1]){
  oval(S,flushed,head,s*.083*w,1.596,-.001,.015,.032,.021,10,7,s*-.17)
  oval(S,0x934e3b,head,s*.089*w,1.598,-.016,.008,.019,.009)
  oval(S,flushed,head,s*.011,1.574,-.102,.009,.006,.011)
  oval(S,0x542a24,head,s*.01,1.571,-.116,.005,.0028,.003)
  let x=.033*s*w
  oval(S,0x754937,head,x,1.611,-.087,.021,.009,.007,12,6)
  oval(S,0xb59c81,head,x,1.612,-.090,.015,.006,.0067,12,5)
  oval(S,0x35271f,head,x,1.612,-.096,.006,.006,.0025,10,5)
  oval(S,0xd7d0ac,head,x+.002,1.614,-.098,.0013,.0013,.001,5,4)
  line(S,0x4d3023,head,[[.016*s,1.612,-.094],[x,1.617,-.097],[x*1.54,1.612,-.092]],.0018,4,5)
  line(S,hair,head,[[.012*s,1.627,-.099,female?.002:.004],[x,1.631,-.097,old?.007:.005],[.051*s,1.634,-.088,.004],[.065*s,1.628,-.074,.001]],.004,6,6)
  if(old)line(S,0x965d48,head,[[s*.024,1.597,-.094],[s*.049,1.595,-.089],[s*.061,1.601,-.077]],.0015,4,5)
 }
 line(S,0x995644,head,[[-.026,1.548,-.095,.0015],[-.008,1.551,-.103,.004],[0,1.55,-.103,.003],[.008,1.551,-.103,.004],[.026,1.548,-.095,.0015]],.003,6,10)
 line(S,0x552f28,head,[[-.025,1.548,-.096],[0,1.547,-.106],[.025,1.548,-.096]],.0013,5,6)
 line(S,0xad6c58,head,[[-.02,1.546,-.097,.001],[0,1.543,-.104,.004],[.02,1.546,-.097,.001]],.002,6,6)
 // hair caps, swept locks and loose ends
 loft(S,hair,head,[[1.566,.069,.072,.036],[1.6,.083,.095,.023],[1.637,.089,.104,.013],[1.665,.092,.107,.006],[1.692,.088,.107,.006],[1.727,.076,.09,.008],[1.75,.055,.064,.005],[1.765,.005,.012,.004]],24,(p,a,k)=>{
  p.x*=w
  if(k<6)p.y+=max(0,-cos(a))**2*(1-k/6)*.076
  p.z+=max(0,-cos(a))*(old?.044:.029)*(1-k/6)
 })
 let tied=!old&&!female
 for(let i=0;i<Math.floor(43*detail);i++){
  let a=(i/(43*detail))*tau,x=sin(a)*w,z=cos(a),y=1.583+max(0,-z)*.095
  let root=1.739+rand()*.028
  let spread=old?.015:.017
  let color0=i%6===0?lock:hair
  const path=[
  [x*.01,root,-.008,.012],
  [x*.068,1.737,z*.08+.007,spread],
  [x*.093,1.685,z*.111+.007,spread],
  [x*.09,1.635+max(0,-z)*.04,z*.12+.013,spread*.85],
  [x*.088,y,z*.114+.017,.003]]
  if(tied&&z>-.42){
   path[3]=[x*.074,1.64,.101+z*.029,.017];path[4]=[x*.023,1.603,.122,.009]
  }
  if(z<-.15){
   const swept=clamp(-z*1.35,0,1)
   path[4][1]+=swept*(.022+rand()*.014);path[3][1]+=swept*.029
   path[4][0]-=.032*swept;path[3][0]-=.018*swept
   if(old){path[4][1]+=.021;path[3][1]+=.019;path[2][1]+=.009}
   }
  line(S,color0,head,path,.016,5,9)
 }
 if(tied){
  for(let i=0;i<19;i++){
   let x=rand()-.5
   line(S,[hair,hair,lock][i%3],head,[[x*.088,1.654,.111,.011],[x*.048,1.599,.125,.01],[x*.067,1.551,.15,.014],[.014+x*.08,1.487+rand()*.056,.127+rand()*.02,.00065]],.014,5,7)
  }
  oval(L,saddle,head,0,1.595,.129,.036,.012,.025)
 }
 if(female){
  for(let s of [-1,1])for(let n=0;n<6;n++){
   let x=.065+rand()*.028
   line(S,n%2?hair:lock,head,[[s*.027,1.711,-.08,.007],[s*x,1.68,-.076,.01],[s*(x+.009),1.641,-.069,.008],[s*x,1.614,-.048,.006],[s*x,1.558+rand()*.037,-.061,.001]],.008,5,11)
  }
  let color=lysa?linen:0x62465d
  loft(F,color,head,[[1.654,.11,.14,.012],[1.666,.109,.137,.02],[1.69,.106,.133,.018],[1.73,.105,.144,.04],[1.748,.101,.142,.051],[1.776,.084,.109,.053],[1.785,.073,.09,.061],[1.80,.022,.036,.065],[1.803,.001,.001,.063]],30,(p,a,k)=>{
   p.y+=(.022*(-cos(a)-.36)+sin(a*5)*.004)*(1-k/8);p.x+=.044*k/8;p.z+=.021*cos(a)
   p.z+=.004*cos(a*8+k*.24)
  })
  oval(F,color,head,.059,1.631,.139,.076,.073,.061)
  line(F,color,head,[[.063,1.629,.146,.029],[.08,1.57,.142,.028],[.068,1.516,.123,.02],[.073,1.482,.143,.002]],.028,9,7)
 }
 if(old||npc==="falk"||npc==="elric"){
  let length=bram?.065:old?.046:.024
  for(let i=0;i<47*detail;i++){
   let t=i/(47*detail)*2-1,x=t*.08*w,z=-.109+abs(t)**3*.092,y=1.535+t*t*.065
   line(S,i%3?hair:lock,head,[[x,y,z,.009],[x*.97,y-.016,z-.006,.012],[x*.85,y-length*(.7+rand()*.4),z+.025,.001]],.006,5)
  }
  for(let s of [-1,1])line(S,hair,head,[[0,1.566,-.106,.008],[s*.021,1.555,-.111,.012],[s*.038,1.544,-.097,.006],[s*.044,1.532,-.092,.0009]],.008,6,6)
 }
}
function torsoBone(y,k,t,p){
 if(p&&y<.926&&Math.abs(p.x)>.01){
  const shift=(1-smoothstep(y,.733,.936))*smoothstep(Math.abs(p.x),0,.085)*.95
  return ['hips','thigh'+Math.sign(p.x),shift]
 }
 return ['hips','chest',smoothstep(y,.986,1.21)]
}
function clothes(m,o){
 const {npc,bram,lysa,female,stage,spec,width:w,skin,detail,steel,hunter,mage,jacket}=o
 const {line,loft,oval,slab,rand}=m
 const belt=npc||stage>=2
 const coat=npc?({falk:0x5b6342,nero:0x48535a,mara:0x6e5141,elric:0x50615d,gegner:0x442d37,wachmann:0x495049}[npc]||linen):stage<3?russet:hunter?0x4c603b:mage?(spec===4?0x693831:0x3e5a65):0x793c2c
 const neck='chest'
 loft(S,skin,y=>['chest','head',smoothstep(y,1.471,1.58)],[[1.359,.103,.08],[1.435,.079,.08],[1.49,.059,.064],[1.567,.058,.068],[1.612,.061,.061]])
 const spread=bram?1.12:female?.94:1
 const wear=(!npc&&stage===0)
 // The hem lifts by the outer seam and bunches just above the cord.
 const blouse=[[.788,.216,.147,.002,0,.54],[.794,.214,.145,0,0,.67],[.812,.21,.145],[.855,.204,.137],[.927,.186,.126],[.99,.163,.119],[1.015,.145,.116,0,0,.64],[1.027,.149,.115],[1.048,.18,.13],[1.062,.172,.12,0,0,.72],[1.082,.182,.128],[1.113,.173,.12],[1.166,.177,.118],[1.226,.19,.124],[1.308,.213,.137],[1.375,.224,.128],[1.413,.232,.111],[1.444,.207,.102],[1.459,.161,.093],[1.472,.121,.092],[1.476,.094,.084],[1.463,.064,.069]]
 const jitter=Array.from({length:96},rand)
 function shape(p,a,k,j){
   let r=j?.37:1
   let pleat=sin(a*16+.54*sin(8*a+p.y*14))*.006+sin(a*8-p.y*8)*.005
   let f=pleat*r*(1.3-.79*smoothstep(p.y,1.13,1.43))
   if(!j){f*=1.24;p.light*=.89+.10*sin(a*7+p.y*7)+.09*sin(13*a+.21*sin(p.y*37))}
   p.x=p.x*w+sin(a)*f
   p.z=p.z*spread+cos(a)*f
   if(female&&p.z<0)p.z-=.029*Math.exp(-((p.y-1.304)**2/.007))
   if(p.y<1.135)p.y+=r*.012*sin(a*7+p.y*20)+.013*sin(a*2)
   p.light*=1+f*10
   if(wear&&p.y<.868)p.light*=.72+.54*sin(7*a+4*p.y)**2
   if(steel||mage){
    if(p.y<.941){p.x*=.8;p.z*=.81}
   }
   if((female||bram)&&p.y<1.432){p.x*=.83;p.z*=.84}
   if(k<2&&!j){
    p.y+=.028*sin(a)**2+.021*(jitter[Math.round(a/tau*93)%93]-.5)
    if(k===0)p.y-=.008*jitter[Math.round(a/tau*93)%93]
   }
 }
 // Jacket occludes the underlying shirt except for collar, cuffs and bottom.
 let shirtRows=jacket?blouse.slice(0,5).map(row=>[row[0],row[1]*.957,row[2]*.94,...row.slice(3)]):blouse
 loft(F,linen,torsoBone,shirtRows,76,(p,a,k)=>shape(p,a,k,false))
 if(jacket){
   let thick=stage>=3?.014:.006
   const rows=[[.832,.22,.151,0,0,.78],[.84,.221,.152],[.853,.22,.15],[.917,.201,.137],[.992,.176,.129],[1.07,.17,.126],[1.098,.171,.128],[1.184,.184,.131],[1.265,.207,.144],[1.348,.225,.151],[1.403,.242,.131],[1.434,.218,.109],[1.461,.153,.1],[1.476,.087,.084],[1.46,.074,.072]]
   if(stage>=3){
    for(let i=1;i<rows.length;i++){rows[i][1]+=thick;rows[i][2]+=thick}
   }
   function front(p,a,k,j){
    shape(p,a,k,true)
    p.light*=.91+.094*cos(a*14+sin(p.y*8))+.09*cos(a*5)*sin(p.y*44)
    if(p.y<.85)p.light*=.76
    if(p.y<.977&&!steel&&!mage) {p.z*=1.061;p.x*=1.04}
    if(p.y>1.37&&abs(p.x)>.182){p.y-=.032*smoothstep(abs(p.x),.182,.25)}
    if(p.y>1.4&&stage>=3)p.light*=.69
    if(p.z<0&&p.y>1.3)p.y-=.083*max(0,-cos(a))**22*smoothstep(p.y,1.3,1.45)
   }
   loft(F,coat,torsoBone,rows,52,front)
   for(let a of [0,PI,1.07,-1.07]){
    let pts=rows.slice(1,-1).map(([y,rx,rz],k)=>{
     let p={x:sin(a)*(rx+.002),z:cos(a)*(rz+.002),y,light:1}
     front(p,a,k+1);return [p.x,p.y,p.z]
    })
    line(F,0x4e2c22,torsoBone,pts,.0026,5)
   }
   if(stage>=3){
    // Visible diamond quilting, embedded just inside the turning cloth.
    for(let a of [-1,1]) for(let n=-4;n<=5;n++){
     let pts=[]
     for(let i=0;i<24;i++){
      let y=1.048+i*.015
      let k=rows.findIndex(r=>r[0]>=y)
      let r=rows[k],prev=rows[k-1],t=(y-prev[0])/(r[0]-prev[0])
      let r1=mix(prev[1],r[1],t),r2=mix(prev[2],r[2],t),u=a*((y-1.226)*3.25+n*.43)
      if(abs(u)>1.21)continue
      let p={x:sin(u)*(r1+.001),y,z:cos(u)*(r2+.001),light:1};front(p,u,k)
      pts.push([p.x,p.y,p.z])
     }
     if(pts.length>1)line(F,0x532c24,torsoBone,pts,.0017,3)
    }
   }
   for(let i=0;i<6;i++)oval(M,bronze,torsoBone,-.01,1.103+i*.047,-.134-i*.006-(stage>=3?.015:0),.007,.007,.004,7,5)
   // stop-stitch on the wearer's left shoulder. It follows the chest bones.
   let x=-.112*w,y=1.36,z=stage>=3?.153:.142
   function patchPoint(t,u){return [x+.095*t,y+.022*t+u,z+.057*t-u*.28]}
   line(F,thread,'chest',[patchPoint(-.57,0),patchPoint(.57,0)],.0037,5)
   for(let i=0;i<7;i++){
    let t=i/7-.428
    line(F,thread,'chest',[patchPoint(t+.023,-.013),patchPoint(t-.026,.013+rand()*.007)],.00285,5)
   }
   if(!npc&&o.insignia)for(let k of [-1,1])oval(M,bronze,'chest',x+.019,y+k*.011,z+.018,.013,.012,.008)
   if(stage<=2&&!npc){
    loft(F,0x453731,torsoBone,[[.848,.229,.168],[.868,.228,.168],[.923,.222,.16],[.944,.221,.158]],12,(p,a,k)=>{p.y+=.035*a-.018+.002*sin(a*34);p.z+=.003*sin(a*11)},.35,.794)
    for(let i=0;i<8;i++)for(let d of [-1,1])line(F,0xa28763,torsoBone,[[.078+.011*i,.893+.045*d+.0014*i,.174-.007*i],[.078+.011*i,.899+.045*d+.0014*i,.174-.007*i]],.0015,4)
   }
 }
 loft(F,linen,neck,[[1.441,.104,.101],[1.459,.121,.1],[1.47,.112,.098],[1.484,.102,.091],[1.49,.081,.082],[1.483,.067,.067]],29,(p,a,k)=>{
  p.y+=sin(a*4)*.005-.054*max(0,-cos(a))**13
 })
 if(stage>=3&&jacket){
  let metal=steel&&!o.enemy
  loft(metal?M:L,metal?iron:saddle,neck,[[1.395,.243,.169],[1.41,.231,.169],[1.438,.176,.134],[1.485,.102,.104],[1.53,.1,.096],[1.536,.096,.092],[1.531,.09,.087]],36,(p,a,k)=>{
    p.y+=.043*abs(sin(a))*(1-k/6)-.043*max(0,-cos(a))**9
  })
  line(M,bronze,neck,Array.from({length:36},(_,k)=>{let a=tau*k/35;return [.241*sin(a),1.401+.043*abs(sin(a))-.043*max(0,-cos(a))**9,.168*cos(a)]}),.003,5)
 }
 if(!belt&&stage===0){
  for(let k=0;k<2;k++)line(F,[0x59412c,0x947249][k],torsoBone,Array.from({length:49},(_,i)=>{let a=i*tau/48;return [.174*sin(a),1.01+k*.011+sin(7*a+5)*.008+.012*sin(2*a),.135*cos(a)]}),.007,7)
  for(let s of [-1,1])line(F,0x73553c,'hips',[[.035,1.02,-.134],[.021,.975,-.146],[s*.017,.912,-.16],[s*.019,.875+s*.029,-.171]],.005,6,9)
 }else if(belt){
  let radius=(stage>=3?.195:.183)*w, rz=bram?.172:stage>=3?.152:.143
  loft(L,0x4b3324,torsoBone,[[.986,radius,rz],[.989,radius+.003,rz+.004],[1.047,radius+.002,rz+.004],[1.051,radius,rz]],34,(p,a)=>p.y+=.012*sin(a))
  for(let z of [1,-1]){
   let pts=[[-.044,.993,z*rz*1.04],[-.044,1.047,z*rz*1.04],[.044,1.047,z*rz*1.04],[.044,.993,z*rz*1.04],[-.044,.993,z*rz*1.04]]
   line(M,bronze,'hips',pts,.005,7)
   line(M,bronze,'hips',[[0,1.02,z*rz*1.06],[.048,1.02,z*rz*1.06]],.004,6)
  }
  if(!steel&&!lysa&&!bram){
   for(let s of [1,-1]){
    let path=[[.164*w,1.451,s*.074],[.099*w,1.378,s*.141],[.025,1.313,s*.157],[-.068*w,1.218,s*.141],[-.151*w,1.116,s*.089],[-.182*w,1.025,s*.044]]
    path.forEach(a=>a[2]+=s*(stage>=3?.016:.002))
    line(L,saddle,torsoBone,path,.028,8,17,.245)
   }
   let x=-.21*w
   for(let k of [-1,1])line(L,saddle,'bag',[[x,1.04,k*.036],[x-.01,.932,k*.042]],.014,7)
   oval(L,0x73432a,'bag',x,.89,.036,.063,.095,.109,14)
   loft(L,0x67412a,'bag',[[.811,.036,.059,.03,x],[.834,.061,.099,.03,x],[.935,.07,.111,.03,x],[.954,.066,.094,.03,x],[.968,.039,.084,.03,x]],14)
   loft(L,0x462e21,'bag',[[.884,.067,.117,.03,x],[.952,.079,.114,.03,x],[.97,.048,.096,.03,x],[.974,.003,.011,.03,x]],18)
   slab(L,0x321f18,'bag',x-.022,.885,.117,.037,.139,.016)
   oval(M,bronze,'bag',x-.017,.89,.129,.012,.014,.006)
  }
 }
}
function limbs(m,o){
 const {npc,bram,lysa,female,stage,spec,width:w,skin,detail,steel,hunter,mage,jacket}=o
 const {line,loft,oval,slab,rand}=m
 for(let s of [-1,1]){
  const thigh='thigh'+s,calf='calf'+s,foot='foot'+s,arm='arm'+s,elbow='elbow'+s,hand='hand'+s
  let leg=y=>[calf,thigh,smoothstep(y,.443,.565)]
  let sleeve=y=>y>1.396?[arm,'chest',smoothstep(y,1.396,1.487)]:[elbow,arm,smoothstep(y,1.073,1.20)]
  let x=.096*w*s
  loft(F,stage>2?0x40352f:0x49392f,leg,[[.307,.061],[.335,.078],[.345,.081],[.366,.063],[.38,.074],[.398,.079],[.422,.066],[.475,.081],[.489,.067],[.54,.08],[.63,.092],[.745,.106],[.815,.11],[.871,.111],[.941,.108],[.971,.083],[.977,.008]],18,(p,a,k)=>{
   p.z=p.z*1.14+.005*sin(4*a+p.y*6)-.012*max(0,1-abs(p.y-.487)/.09)
   let taper=1-.33*smoothstep(p.y,.68,.86)
   p.z*=taper;p.x=x+(p.x+.005*cos(6*a-p.y*8))*taper
   if(o.steel||o.mage){p.x=x+(p.x-x)*.91;p.z*=.91}
   if(p.y<.35)p.y-=.036
   p.y+=.018*cos(a*2+p.y*23)
   if([3,6,8].includes(k))p.light*=.57
   p.light*=(1-.48*smoothstep(p.y,.647,.825))*(.91+.14*sin(6*a+p.y*4))
   if(p.y<.38)p.light*=.72+.33*smoothstep(p.y,.304,.38)
   if(female){p.x=x+(p.x-x)*.61;p.z*=.61}
  })
  // articulated foot and stitched welt
  for(let i=0;i<2;i++){
   let c=i?0x53392a:0x281e18
   let profile=i?[[.023,.064,.148,-.045],[.04,.066,.148,-.045],[.069,.061,.14,-.045],[.078,.06,.114,-.033],[.094,.055,.091,-.011],[.118,.052,.061,.001],[.152,.049,.058],[.158,.032,.04]]:[[.002,.063,.149,-.046],[.012,.067,.153,-.046],[.024,.065,.151,-.047],[.028,.063,.147,-.046]]
   loft(L,c,foot,profile,22,(p,a,k)=>{
    p.x=x+p.x*(1-.15*cos(a));if(k<2&&p.z<-.119)p.y+=.014*((p.z+.12)/.08)**2
   })
  }
  loft(L,saddle,calf,[[.083,.054,.06],[.115,.056,.06],[.156,.057,.063],[.184,.054,.062]],15,p=>p.x+=x)
  if(stage<2&&!npc){
   for(let j=0;j<7;j++){
    let y=.121+j*.031,r=.059+j*.003
    loft(F,j%2?0xa38a6c:0xb9a68a,calf,[[y,r,.009+r,.003,0,.62],[y+.008,r+.004,r+.01],[y+.037,r+.005,r+.011],[y+.049,r-.003,r+.01]],15,(p,a)=>{p.x+=x;p.y+=.014*sin(a+j*.54)*s})
   }
  }else{
   loft(steel?M:L,steel?iron:saddle,calf,[[.116,.061,.069],[.143,.055,.067],[.214,.062,.077,.003],[.32,.081,.092,.01],[.383,.086,.084,.013],[.398,.078,.084]],17,(p,a)=>{p.x+=x;p.y+=.01*cos(a)})
   for(let k of [0,1]){
    let r=k?.085:.061,y=k?.354:.146
    loft(L,0x382519,calf,[[y,r+.002,r+.012],[y+.025,r+.002,r+.012]],18,p=>p.x+=x)
    oval(M,bronze,calf,x+s*r,y+.011,-.019,.008,.01,.011,7,5)
   }
  }
  x=.208*w*s
  let color=bram&&s===-1?saddle:npc?({falk:0x625e40,nero:0x525f65,mara:0x6e5141,elric:0x50615d,gegner:0x442d37,wachmann:0x495049}[npc]||linen):stage<3?russet:hunter?0x4c603b:mage?(spec===4?0x693831:0x3e5a65):0x793c2c
  const bare=lysa||(bram&&s>0)
  const rows=[[.857,.042],[.89,.046],[.908,.059],[.944,.066],[.962,.059],[.985,.069],[1.046,.072],[1.074,.065],[1.095,.071],[1.13,.061],[1.17,.071],[1.192,.067],[1.221,.079],[1.286,.079],[1.362,.084],[1.412,.087],[1.448,.071],[1.464,.05],[1.477,.001]]
  if(bare){
   loft(S,skin,sleeve,[[.832,.036],[.892,.042],[1.008,.053],[1.092,.06],[1.17,.058],[1.205,.045]],15,p=>p.x+=x)
   loft(F,linen,sleeve,[[1.093,.072],[1.109,.088],[1.133,.084],[1.161,.076],[1.171,.064]],18,(p,a)=>{p.x+=x;p.y+=.018*sin(a)})
  }else loft(F,linen,elbow,[[.851,.039],[.855,.043],[.887,.045],[.892,.041]],16,p=>p.x+=x)
  loft(bram&&s<0?L:F,jacket||bram?color:linen,sleeve,rows.slice(bare?8:1),20,(p,a,k)=>{
   let r=.004*cos(6*a+p.y*7)+.003*cos(a*13+p.y*3)
   p.x=x+p.x*(bram?1.14:female?.94:1)+sin(a)*r
   p.z=p.z*1.09+cos(a)*r
   let factor=clamp((1.45-p.y)*8,0,1)
   p.y+=factor*(.014*sin(2*a+p.y*21)-.017*cos(a*3+4*p.y))
   if(p.y>1.36){p.y-=.019*smoothstep(p.y,1.36,1.47);p.x-=s*.021*smoothstep(p.y,1.36,1.47)}
   if(p.y<1.070&&(stage>=3&&!female||bram&&s<0)){p.x=x+(p.x-x)*.74;p.z*=.72}
   p.light*=.97+.1*sin(p.y*86+sin(a*4))+.09*sin(a*7)
   if(p.y>1.416&&steel)p.light*=.67
   p.light*=.98+r*17
  })
  if(!jacket&&!npc&&s<0){
   oval(S,0x87513d,elbow,x-.018,1.117,.068,.024,.021,.009)
   for(let i=0;i<9;i++){
    let a=i*tau/9
    line(F,0x8c745b,elbow,[[x-.018+.026*sin(a),1.116+.021*cos(a),.067],[x-.018+.022*sin(a),1.111+.019*cos(a),.078]],.002,4)
   }
  }
  if(steel||bram&&s<0||stage>=3&&!female){
   let plate=steel
   if(plate||bram){
    oval(plate?M:L,plate?iron:saddle,arm,x,1.398,0,.104,.073,.106,20,10)
    for(let i=0;i<(bram?1:3);i++){
     let y=1.343-i*.055,r=.114-i*.008
     let shape=(p,a)=>{p.x=x+p.x*s;p.y+=.046*max(0,-sin(a))+.01*sin(a)}
     loft(plate?M:L,plate?iron:0x583625,arm,[[y,r,.119],[y+.008,r+.002,.119],[y+.068,r*.92,.096],[y+.105,r*.63,.067],[y+.124,.001,.001]],22,shape,-.57,PI+.57)
     loft(M,plate?0xafb6b5:bronze,arm,[[y-.002,r+.004,.12],[y+.006,r+.004,.12]],22,shape,-.57,PI+.57)
     for(let j of [-1,1])oval(M,bronze,arm,x+s*.068,y+.026,j*.097,.007,.007,.007,6,5)
    }
   }
   loft(plate?M:L,plate?iron:saddle,elbow,[[.864,.052,.056],[.885,.056,.061],[1.033,.079,.084],[1.061,.079,.087],[1.073,.072,.077]],17,p=>p.x+=x)
   for(let y of [.893,1.028]){
     let r=y<.96?.063:.082
     loft(L,0x38251c,elbow,[[y,r,r+.005],[y+.023,r+.001,r+.006]],17,p=>p.x+=x)
     oval(M,bronze,elbow,x+s*r,y+.014,-.012,.008,.008,.008,7,5)
   }
  }
  const glove=npc==="nero"||steel||bram&&s<0
  let handColor=glove?0x6e4830:skin
  loft(glove?L:S,handColor,hand,[[.765,.023,.042],[.796,.027,.049],[.838,.029,.045],[.861,.035,.039],[.879,.036,.037]],13,p=>p.x+=x)
  for(let j=0;j<4;j++){
   let a=(j-1.5)*.021,dy=[.071,.079,.075,.061][j]
   line(glove?L:S,handColor,'finger'+s+'_'+j,[[x,.796,a,.012],[x+s*.004,.77,a,.011],[x-s*.004,.777-dy*.54,a*1.03,.01],[x-s*.015,.778-dy,a*1.11,.008],[x-s*.018,.775-dy,a*1.1,.003]],.01,6)
  }
  line(glove?L:S,handColor,'thumb'+s,[[x,.836,-.032,.018],[x-.019*s,.812,-.05,.017],[x-.029*s,.784,-.059,.013],[x-.037*s,.769,-.053,.009]],.014,7)
 }
}
function trimmings(m,o){
 const {loft,line,slab,oval,rand}=m
 let {width:w,stage,bram,lysa,female,steel,npc,mage,spec,hunter}=o
 if(bram||female){
  const front=bram?0x543a2c:lysa?0x5f5e3d:0x4a3348
  if(female){
   loft(F,front,torsoBone,[[.19,.33,.31,0,0,.72],[.221,.331,.312],[.574,.287,.26],[.81,.238,.208],[.974,.198,.15],[1.099,.159,.129],[1.279,.197,.183,-.011],[1.364,.216,.16,-.01],[1.382,.215,.156,-.015]],38,(p,a)=>{
    let f=.013*cos(a*13+p.y*4)*max(.15,1-p.y)
    p.z+=cos(a)*f;p.x+=sin(a)*f
    if(p.y<.3)p.y+=.016*sin(a*8)
   })
   let shawl=lysa?0xb78232:0x745273
   loft(F,shawl,'chest',[[1.293,.301,.175],[1.309,.309,.176],[1.336,.296,.169],[1.347,.302,.178],[1.383,.288,.169],[1.43,.273,.151],[1.471,.18,.113],[1.508,.102,.107],[1.502,.076,.078]],36,(p,a,k)=>{
    p.y+=.027*max(0,-cos(a))**4*(1-k/9)+.011*sin(3*a)-.029*max(0,-cos(a))**4
    p.z*=1.12;p.x*=1.044
   })
   for(let j=0;j<4;j++)for(let s of [-1,1])line(L,saddle,'chest',[[.029*s,1.209+j*.038,-.185-j*.003],[-.029*s,1.245+j*.038,-.188-j*.002]],.0033,5)
  }
  loft(bram?L:F,bram?front:linen,torsoBone,[[bram?.51:.32,.314,.298],[.62,.29,.269],[.864,.267,.233],[.98,.232,.172],[1.02,.205,.157],[1.058,.222,.17],...(bram?[[1.259,.235,.185],[1.366,.247,.165],[1.382,.25,.165]]:[])],28,(p,a,k)=>{
   if(k===0)p.y+=rand()*.026
   if(female){p.z-=.032;p.x*=1.04}
   p.y+=.012*sin(a*7)
   p.z+=.008*sin(12*a)
   p.light*=.81+rand()*.26
  },PI-(bram?.86:.77),PI+(bram?.86:.77))
  for(let s of [-1,1]){
   line(bram?L:F,bram?coal:linen,torsoBone,[[s*.127,bram?1.319:1.021,-.215],[s*.136,1.39,-.189],[s*.142,1.48,-.074],[s*.142,1.47,.085],[s*.122,1.358,.162],[s*.051,1.072,.141]],bram?.029:.017,7,19,.52)
   oval(M,bronze,'chest',.131*s,1.37,-.187,.011,.011,.008,7,5)
  }
  if(lysa){
   oval(F,0x853323,'elbow-1',-.216,.913,.048,.056,.044,.051)
   for(let i=-2;i<=2;i++){
    let x=-.22+i*.013
    line(M,iron,'elbow-1',[[x,.925,.072],[x,.951,.117]],.0018,4)
    oval(M,bronze,'elbow-1',x,.951,.117,.004,.004,.004,6,4)
   }
  }
 }
 if(steel||mage){
  let r=mage?.29:.236
  loft(steel?M:F,mage?(spec===4?0x6a4431:0x455356):0x565c60,torsoBone,[[mage?.213:.701,r,r*.79],[mage?.245:.735,r,r*.8],[.834,.229,.163],[.992,.181,.137]],34,(p,a,k)=>{p.y+=.019*sin(2*a);p.z+=.009*cos(a*11)})
  if(steel)for(let s of [-1,1]){
    for(let i=0;i<3;i++){
     let y=.891-i*.073,r=.225+.017*i
     let shape=(p,a)=>{p.x*=s;p.y+=.018*cos(a)}
     loft(M,iron,'hips',[[y,r,.187],[y+.081,r-.019,.174],[y+.101,r-.036,.156]],20,shape,.58,2.58)
     loft(M,0xb6b8ad,'hips',[[y,r+.001,.189],[y+.006,r+.001,.189]],20,shape,.58,2.58)
    }
  }
 }
 if(hunter||npc==='nero'){
  const tube=npc==='nero'
  line(L,saddle,'back',[[.064,1.02,.178,.059],[.191,1.42,.177,.068],[.219,1.521,.172,.07]],.073,16)
  for(let y of [1.051,1.487])line(M,bronze,'back',[[.064+(y-1)*.3,y,.18],[.068+(y-1)*.3,y+.017,.18]],.073,14)
  if(!tube)for(let i=0;i<6;i++){
   let x=.214+sin(i)*.047,z=.17+cos(i)*.045,h=1.63+rand()*.127
   line(L,saddle,'back',[[x,1.45,z],[x+.07,h,z]],.0048,6)
   slab(F,linen,'back',x+.054,h-.04,z,.011,.082,.022,-.28)
  }
 }
}
function props(m,o){
 const {line,loft,oval,slab}=m,w=o.width
 if(o.npc==="elric"||o.npc==="wachmann"||o.npc==="gegner"){
  loft(o.enemy?L:M,o.enemy?coal:iron,"head",[[1.618,.121,.137,.018],[1.637,.133,.155,.018],[1.656,.124,.144,.012],[1.678,.117,.136,.013],[1.732,.103,.124,.016],[1.786,.07,.092,.008],[1.807,.004,.006]],28,(p,a,k)=>p.y+=.026*(-cos(a))*(1-k/6))
  loft(M,bronze,"head",[[1.643,.134,.156,.016],[1.649,.134,.156,.016]],28,(p,a)=>p.y-=.022*cos(a))
  oval(M,bronze,'chest',-.083,1.303,-.167,.037,.04,.013)
  line(F,0x345055,'chest',[[-.145,1.464,-.064],[-.086,1.296,-.173],[.1,1.14,-.143],[.182,1.046,-.06]],.034,9,10,.4)
 }
 if(o.npc==="nero"){
  slab(L,saddle,'back',-.022,1.227,.215,.289,.302,.163,-.14)
  slab(L,coal,'back',-.042,1.296,.303,.306,.129,.036,-.14)
  for(let s of [-1,1])slab(L,0x936643,'back',s*.074,1.217,.324,.028,.301,.018,-.14)
 }
 if(o.npc==="mara"||o.mage){
  for(let i=0;i<3;i++){
   let x=.076+.049*i
   oval(M,[0x54826f,0x632624,0x6a7645][i],'belt',x,.942,-.141,.03,.041,.032)
   line(L,saddle,'belt',[[x,.962,-.141],[x,.997,-.141]],.015,8)
  }
  slab(L,saddle,'belt',.13,.913,-.152,.178,.043,.082)
 }
 if(o.npc==="falk"){
  oval(F,0x454631,'chest',.193,1.381,.018,.137,.103,.172)
  line(F,0x655b3f,'chest',[[.216,1.331,-.131],[.186,1.431,-.046],[.184,1.422,.129],[.078,1.319,.153]],.082,14,9)
 }
}
// Carry objects and tools stay independent of the outfit.
function accessory(kind,o,ids){
 let m=makeMesh(ids),{loft,line,slab,oval}=m,H='hips'
 if(kind==='load'){
  // Cylinder follows X. Each roll has its own linen binding and cord.
  for(let t=0;t<3;t++){
   let y=t===2?.07:-.053,z=t===2?0:(t?-.077:.077),r=t===2?.079:.0815
   function roll(a,b,col,r1){loft(F,col,H,[[a,.001],[a+.006,r1],[b-.006,r1],[b,.001]],25,(p,u,k)=>{let x=p.x;p.x=p.y;p.y=y-x;p.z+=z})}
   roll(-.238,.238,[linen,0x917455,russet][t],r)
   for(let s of [-1,1])roll(.23*s-.012,s*.23+.011,0xb19873,r+.004)
  }
  for(let x of [-.125,.125]){
   let pts=[[x,-.14,-.079],[x,-.14,.078],[x,-.058,.16],[x,.118,.074],[x,.149,-.039],[x,-.053,-.164],[x,-.14,-.079]]
   line(F,0x674832,H,pts,.009,7,27)
  }
 }else if(kind==='sample'){
  loft(F,russet,H,[[-.273,.303,.011],[-.268,.302,.012],[-.1,.312,.008],[0,.31,.007]],31,(p,a)=>{p.z+=.017*sin(a*12)+.042*p.y;p.y-=.043*cos(a)**2})
  for(let i=0;i<6;i++)line(F,thread,H,[[-.247+i*.015,-.084,-.027],[-.238+i*.015,-.046,-.029]],.0033)
  line(F,thread,H,[[-.262,-.065,-.028],[-.141,-.065,-.028]],.0036)
 }else if(kind==='hammer'){
  line(L,saddle,H,[[0,0,.108],[0,0,-.331]],.023,9)
  slab(M,iron,H,0,.012,-.289,.085,.234,.088)
  slab(M,0x56514b,H,0,-.112,-.289,.091,.026,.097)
 }else if(kind==='tongs'){
  for(let s of [-1,1])line(M,0x514b44,H,[[0,.032*s,.081],[0,0,-.19],[0,-.048*s,-.253],[0,-.016*s,-.309]],.0125,7)
  line(M,bronze,H,[[-.017,0,-.189],[.018,0,-.189]],.015,9)
  line(M,0x8e482d,H,[[0,0,-.23],[0,0,-.46]],.02,6)
 }else if(kind==='blade'){
  let length=.5+.065*o.rank
  line(L,saddle,H,[[0,0,.119],[0,0,-.107]],.017,9)
  line(M,iron,H,[[0,0,-.104,.038],[0,0,-.16,.041],[0,0,-length,.024],[0,0,-length-.086,.001]],.025,4,0,.29)
  line(M,bronze,H,[[0,.125,-.129],[0,.071,-.107],[0,-.071,-.107],[0,-.125,-.129]],.013,6)
  oval(M,bronze,H,0,0,.116,.032,.032,.032)
 }else if(kind==='shield'){
  for(let s of [-1,1])line(M,iron,H,[[0,0,.117],[0,0,-.104]],.015)
  for(let n=0;n<3;n++)oval([L,M,M][n],[0x703627,iron,bronze][n],H,[ -.078,-.061,-.128 ][n],.008,0,.061,[.316,.328,.085][n],[.282,.287,.085][n],18,12)
 }else if(kind==='bow'){
  for(let s of [-1,1]){
   line(L,0x704126,H,[[0,0,0,.019],[0,.219*s,-.026,.018],[0,.481*s,.094,.014],[0,.634*s,.228,.007]],.014,7,12)
   line(F,linen,H,[[0,.634*s,.226],[0,0,.226]],.002)
  }
 }else if(kind==='staff'){
  line(L,saddle,H,[[0,-.786,0],[0,.821,0]],.02,9)
  for(let s of [-1,1])line(M,bronze,H,[[0,.693,0],[0,.845,.074*s],[0,.924,.027*s]],.014,7,11)
  oval(M,o.spec===5?0xafd9b4:0xd16539,H,0,.851,0,.058,.068,.058)
 }
 return m.finish()
}
function renderProp(kind,o,r){
 const key=kind+'#'+o.rank+'-'+o.spec
 let g=propCache.get(key)
 if(!g){g=accessory(kind,o,r.ids);propCache.set(key,g)}
 let a=new T.Mesh(g,matLibrary());a.name=kind;a.castShadow=a.receiveShadow=true
 return a
}
const propCache=new Map(),templates=new Map()
function personData(opt){
 let npc=String(opt.npc||'').toLowerCase(),stage=opt.stage??0,bram=npc==='bram',lysa=npc==='lysa',female=lysa||npc==='mara',spec=opt.spec||0
 let enemy=npc==='gegner'
 if(npc)stage=bram||female?1:npc==='nero'?2:npc==='falk'?3:4
 return {npc,stage,spec,bram,lysa,female,enemy,insignia:!!opt.insignia,rank:Number((opt.gear||'000000')[Math.floor(spec/2)])||0,armed:opt.armed??(npc?!bram&&!female&&npc!=='nero':stage>=2),
  width:bram?1.19:female?.92:1,skin:bram?0xb87d5c:female?0xd89d7b:0xc08664,seed:Math.abs(opt.seed||0),jacket:!female&&!bram&&stage>0,
  hunter:npc==='falk'||spec>=2&&spec<4&&stage>=2,mage:!female&&spec>=4&&stage>=3,steel:stage>=4&&spec<2,
  detail:opt.detail??1}
}
function assemble(opt){
 const o=personData(opt),r=rig(o.width)
 let key=[o.npc,o.stage,o.spec,o.seed%4,o.insignia,o.detail].join('/')
 let geometry=templates.get(key)
 if(!geometry){
  let m=makeMesh(r.ids,o.detail)
  headMesh(m,o);limbs(m,o);clothes(m,o);trimmings(m,o);props(m,o)
  geometry=m.finish();geometry.name="Ashfall-Kleidung-"+key;templates.set(key,geometry)
 }
 let mesh=new T.SkinnedMesh(geometry,matLibrary())
 mesh.name=o.npc||'Reisender';mesh.add(r.bones[0]);mesh.bind(new T.Skeleton(r.bones))
 mesh.receiveShadow=mesh.castShadow=true
 let extra={}
 function equip(kind){
  let a=renderProp(kind,o,r);mesh.add(a);extra[kind]=a;return a
 }
 if(o.lysa)equip("sample")
 if(o.bram){equip("hammer");equip("tongs")}
 if(o.armed){
  if(o.spec<2)equip("blade")
  if(o.spec===0&&o.stage>=3)equip("shield")
  if(o.spec===2||o.spec===3)equip("bow")
  if(o.spec>=4)equip("staff")
 }
 if(!o.npc)equip("load").visible=false
 let joint={}
 for(let id in r.ids)joint[id]=r.bones[r.ids[id]]
 return {mesh,o,r,joint,extra}
}
const down=v(0,-1,0),one=v(1,1,1)
function rot(x,y=0,z=0){return q().setFromEuler(new T.Euler(x,y,z,'YXZ'))}
// Two-segment inverse kinematics. All distances in the local coordinate
// system of the figure, so camera/world changes do not perturb a planted foot.
function solve(a,b,c,origin,target,pole,parent,end){
 const from=v().subVectors(target,origin)
 let A=b.position.length(),B=c.position.length(),d=clamp(from.length(),abs(A-B)+.001,A+B-.0001)
 from.normalize()
 let u=(d*d+A*A-B*B)/(2*d),h=Math.sqrt(max(0,A*A-u*u))
 let dir=pole.addScaledVector(from,-pole.dot(from)).normalize()
 let first=from.clone().multiplyScalar(u).addScaledVector(dir,h)
 let second=from.multiplyScalar(d).sub(first)
 let p1=q().setFromUnitVectors(down,first.normalize()),p2=q().setFromUnitVectors(down,second.normalize())
 a.quaternion.copy(parent).invert().multiply(p1)
 b.quaternion.copy(p1).invert().multiply(p2)
 c.quaternion.copy(p2).invert().multiply(end)
}
function pose(data,s,t,moving,attack,args,actor){
 const {o,joint:b,extra}=data
 const {bram,lysa,npc,width:w}=o
 let dx=actor.position.x-s.x,dz=actor.position.z-s.z
 let d=hypot(dx,dz),dt=clamp(t-s.t,0,.2)
 let yaw=actor.rotation.y
 if(!Number.isFinite(d)||d>2||!dt){d=0;dx=dz=0}
 const speed=d/max(dt,.001)
 let turn=s.yaw==null?0:Math.atan2(sin(yaw-s.yaw),cos(yaw-s.yaw))
 let effort=moving&&d>.0001?1:min(1,abs(turn)*5)
 let blend=min(1,dt*11)
 s.moving=mix(s.moving,effort,blend)
 s.speed=mix(s.speed,min(6,speed),blend)
 if(d>.0001){
  s.dirX=(dx*cos(yaw)-dz*sin(yaw))/d
  s.dirZ=(dz*cos(yaw)+dx*sin(yaw))/d
 }
 let run=smoothstep(s.speed,2.4,5.5)
 let stride=.69+run*.59
 s.step+=PI*(d+abs(turn)*.12)/stride
 s.x=actor.position.x;s.z=actor.position.z;s.t=t;s.yaw=yaw
 let motion=s.moving,phase=s.step,wave=cos(phase)*motion,step=abs(sin(phase))*motion
 let elapsed=t-s.started
 let during=(name,duration)=>s.action===name&&elapsed<duration?sin(PI*clamp(elapsed/duration,0,1)):0
 let carry=!!args.carry
 if(s.action==="lift"&&elapsed<.82)carry=true
 if(s.action==="drop"&&elapsed<.72)carry=false
 let lift=during('lift',.8),drop=during('drop',.72),dress=during('dress',1.25)
 let rise=s.action==='rise'?1-smoothstep(elapsed,0,1.22):0
 let talk=args.talk||during('talk',2.8)>0
 let bend=max(lift,drop)
 s.carry=mix(s.carry,carry?1:0,min(1,dt*9))
 s.talk=mix(s.talk,talk?1:0,min(1,dt*4))
 attack=max(attack||0,during('strike',.47))
 let active=bram?((t+1.23)%4.5)/4.5:(t%5.8)/5.8
 let work=s.action==='work'?elapsed%1.28/1.28:active
 let heat=bram?(1-s.talk)*max(0,sin(work*tau*2.7))**2:0
 let sewing=lysa?.5-.5*cos(work*tau):0
 let check=lysa?mix(sewing,1,s.talk):0
 const heave=.003*sin(t*2.79+.1*o.seed)
 const stance=bram?.081:npc?.048:.029
 let targetFeet=[]
 for(let side of [-1,1]){
  // Grounded foot travels backwards at walking speed, the other recovers in the air.
  const cycle=(phase/tau+(side<0?.5:0))%1
  const support=.5-.11*run, swing=clamp((cycle-support)/(1-support),0,1)
  let lead=(cycle<support?1-2*cycle/support:2*smoothstep(swing,0,1)-1)*motion
  let off=sin(PI*swing)*motion
  const air=min(1,(args.air||0)*4)
  let wx=side*(.096*w+stance)+lead*s.dirX*stride*support
  let wz=side*.035+lead*s.dirZ*stride*support
  let dy=0
  if(args.ground){
   let hx=actor.position.x+cos(yaw)*wx+sin(yaw)*wz,hz=actor.position.z-sin(yaw)*wx+cos(yaw)*wz
   let delta=args.ground(hx,hz)-args.ground(actor.position.x,actor.position.z)
   if(Number.isFinite(delta))dy=clamp(delta,-.16,.19)
  }
  targetFeet.push(v(wx,.078+dy+off*(.165+.11*run)+air*(side<0?.19:.09),wz+air*side*.17))
 }
 let hips=b.hips
 let floor=min(targetFeet[0].y,targetFeet[1].y)-.078
 hips.position.set(.011*sin(phase)*motion+.008*sin(t*.79),.903+min(.025,floor)*.7+heave-.074*motion+.068*step-.229*bend-.468*rise,.085*bend+.17*rise)
 hips.rotation.set(0,.084*wave,.023*wave)
 b.chest.rotation.set(-.025-.14*run-.073*s.carry-.41*bend-.43*rise-.16*attack-.086*bram+.005*sin(t*2.79),-.17*wave-.49*attack+.063*sin(t*1.12+o.seed),.023*sin(t*1.13))
 b.head.rotation.set(-.012-.08*bram-.165*lysa-.07*check+.119*s.talk+.039*sin(t*2)+.087*run,.17*sin(.8*t+.3*o.seed)+.18*wave+.39*attack,.038*sin(.97*t))
 b.bag.rotation.set(.16*sin(phase-.6)*motion,.084*wave,.034*sin(phase*2))
 let chestRot=hips.quaternion.clone().multiply(b.chest.quaternion)
 let chestPos=b.chest.position.clone().applyQuaternion(hips.quaternion).add(hips.position)
 let itemY=1.057+heave+.023*step-.42*bend
 let clothY=.984+.316*check+heave
 let itemZ=-.322-.071*bend
 for(let side of [-1,1]){
  let thigh=b['thigh'+side],calf=b['calf'+side],foot=b['foot'+side]
  let origin=thigh.position.clone().applyQuaternion(hips.quaternion).add(hips.position)
  let ftarget=targetFeet[side<0?0:1]
  solve(thigh,calf,foot,origin,ftarget,v(.18*side,0,-1),hips.quaternion,rot(-.49*max(0,-side*sin(phase))*motion,-side*.088))
  const arm=b['arm'+side],elbow=b['elbow'+side],hand=b['hand'+side]
  let shoulder=arm.position.clone().applyQuaternion(chestRot).add(chestPos)
  let wrist=v(side*(.273*w+.027*motion),.884+.043*step+.131*run+.13*wave*wave,-.053+side*wave*(.259+.094*run)-run*.16)
  let grip=0,pitch=.059+.53*run-.44*side*wave,roll=side*.038
  if(o.armed){
   wrist.x+=side*.071;wrist.y+=.077;wrist.z-=.105
   grip=side>0||o.spec===0?.94:0;pitch=.03
   if(o.spec>=2){pitch=0;wrist.y+=.105}
   if(attack){
    const goal=o.spec<2?(side>0?v(-.11,1.24,-.56):v(-.35,1.22,-.28)):
      o.spec<4?(side>0?v(.11,1.43,-.535):v(-.26,1.48,-.10)):
      v(side*.225,side>0?1.63:1.28,-.48)
    wrist.lerp(goal,attack)
    pitch+=(o.spec<2?1.02:o.spec<4?.06:.38)*attack
   }
  }else if(attack&&side>0){wrist.lerp(v(.11,1.316,-.556),attack);grip=attack}
  if(bram){
   wrist=side>0?v(.239,1.034+.31*heat-.096*s.talk,-.309+.09*heat):v(-.197,.991+.02*sin(t*4)-.067*s.talk,-.311)
   grip=.95;pitch=side>0?.14+heat*.86-.72*s.talk:-.118-.91*s.talk
  }
  if(lysa){
   wrist=v(side*.287,clothY+.019,-.336)
   grip=.68;pitch=.843;roll=-side*.129
  }
  if(dress>.001){
   wrist.lerp(side>0?v(-.16,1.182,-.22):v(-.277,1.32,-.33),dress)
   pitch=mix(pitch,.85,dress)
  }
  if(s.carry>.001){
   wrist.lerp(v(side*.253,itemY-.012,itemZ+.031),s.carry)
   grip=mix(grip,.48,s.carry);pitch=mix(pitch,.78,s.carry)
  }
  wrist.y-=rise*.54
  let pole=v(side*(.32+.41*s.carry),-.66,1)
  solve(arm,elbow,hand,shoulder,wrist,pole,chestRot,rot(pitch,0,roll))
  for(let i=0;i<4;i++)b['finger'+side+'_'+i].rotation.z=-side*(.08+grip*1.21+.04*i)
  b['thumb'+side].rotation.y=side*grip*.55
  if(!o.armed&&!bram)continue
  let tool=extra[side<0?(bram?'tongs':'shield'):(bram?'hammer':o.spec<2?'blade':o.spec<4?'bow':'staff')]
  if(tool){
   tool.visible=s.carry<.15
   tool.position.copy(wrist).add(v(-.006*side,-.068,-.012).applyQuaternion(rot(pitch,0,roll)))
   tool.rotation.set(pitch+(o.spec<2&&!bram&&side>0?-.64:0),-side*.153,0)
  }
 }
 if(extra.sample)extra.sample.position.set(0,clothY-.041,-.391)
 if(extra.load){
  extra.load.visible=s.carry>.14
  extra.load.position.set(0,itemY,itemZ)
 }
}
export function resident(scene,cloth,spec,gear,options={},ground,shadow){
 let opts={cloth,spec,gear,...options}
 let current=assemble(opts)
 const actor=new T.Group()
 actor.name=options.npc||'Reisender'
 actor.add(current.mesh);scene.add(actor)
 if(shadow)shadow(actor,1.15)
 const movement={t:0,x:NaN,z:NaN,action:'',started:-5,speed:0,moving:0,carry:0,talk:0,step:0,dirX:0,dirZ:-1}
 actor.setLook=patch=>{
  if(Object.keys(patch).every(k=>opts[k]===patch[k]))return
  Object.assign(opts,patch)
  actor.remove(current.mesh);current.mesh.skeleton.dispose()
  current=assemble(opts);actor.add(current.mesh)
  actor.animate(movement.t,false,0)
 }
 actor.action=name=>{movement.action=name;movement.started=movement.t}
 actor.animate=(t,moving,attack=0,args={})=>pose(current,movement,t,moving,attack,{ground,...args},actor)
 actor.dispose=()=>current.mesh.skeleton.dispose()
 actor.animate(0,false,0)
 return actor
}
export function portraitClone(hero){
 const model=copySkeleton(hero)
 model.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.pose()})
 return model
}
