import {resident,portraitClone} from "./figuren";
import {constructPass, flagHeight, pondOffset, solid} from "./pass";
export {setWorkshop} from "./pass";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(54, 1, 0.08, 310),
  renderer = createRenderer();
function createRenderer(){
 window.loadStage?.("Grafik wird vorbereitet");
 if(sessionStorage.flat!=="1"){
  try{return new T.WebGLRenderer({antialias:false})}
  catch(error){console.warn("WebGL 2 nicht verfügbar",error)}
 }
 document.body.classList.add("flat");
 return {domElement:document.createElement("canvas"),shadowMap:{},getContext:()=>null,
   setPixelRatio(){},setSize(w,h){this.domElement.width=w;this.domElement.height=h},
   render(){}};
}
export const flat=!renderer.isWebGLRenderer;
window.loadStage?.(flat?"2D-Karte wird vorbereitet":"Rabenpass wird aufgebaut");
document.body.prepend(renderer.domElement);
export const canvas = renderer.domElement;
export const blocks = localStorage.landscape === "blocks";
const gl = renderer.getContext(),
  info = gl?.getExtension("WEBGL_debug_renderer_info"),
  low = flat || localStorage.quality==="Performance" ||
    info &&
    /swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
export function quality(next) {
  const modes = ["Auto", "Performance", "Balanced", "High"];
  let mode = localStorage.quality || "Auto";
  if (next) {
    mode = modes[(modes.indexOf(mode) + 1) % modes.length];
    localStorage.quality = mode;
    size();
    renderer.shadowMap.enabled = mode === "High" || (mode === "Auto" && !low);
    renderer.shadowMap.needsUpdate = true;
  }
  return mode;
}
let autoScale=1;
export function reduceLoad(){
 if(autoScale<=.55)return;
 autoScale=Math.max(.55,autoScale-.15);
 renderer.shadowMap.enabled=false;
 size();
}
function size() {
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();

  renderer.setPixelRatio(
    {
      Performance: Math.min(.55,Math.sqrt(510000/(innerWidth*innerHeight))),
      Balanced: 0.85,
      High: Math.min(devicePixelRatio, 1.5),
    }[quality()] ?? autoScale*(low ? 0.72 : Math.min(devicePixelRatio, 1, Math.sqrt(2300000/(innerWidth*innerHeight)))),
  );
  renderer.setSize(innerWidth, innerHeight);
}
size();
window.addEventListener("resize", size);
canvas.addEventListener("webglcontextlost",event=>{
 event.preventDefault();
 if(document.getElementById("lost"))return;
 const overlay=document.createElement("dialog");
 overlay.id="lost";
 overlay.innerHTML="<p>Die Grafikkarte hat die Verbindung verloren.</p><button>Mit reduzierter Grafik neu laden</button>";
 overlay.querySelector("button").onclick=()=>{localStorage.quality="Performance";window.leaveGame()};
 document.body.append(overlay);overlay.showModal();
});
canvas.addEventListener("webglcontextrestored",()=>{document.getElementById("lost")?.remove();renderer.shadowMap.needsUpdate=true;size()});
const { sin, cos, abs, max, min, PI } = Math;
let seed = 123;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
export function road(z) {
  return (2.6 * sin(z * 0.154) + 1.4 * sin(z * 0.32))*T.MathUtils.smoothstep(-1,13,-z);
}
let inside = false;
function basin(x, z) {
  return Math.hypot((x + 16) / 7, (z + 22) / 8);
}
export function height(x, z, bare=false) {
  if(!inside&&!bare){
    let h=flagHeight(x,z)
    if(h!==undefined)return h
  }
  const base = ground(x, z);
  if (inside || blocks) return base;
  let d = basin(x, z);
  if (!bare && Math.abs(z + 19) < 1 && x < -8.2 && x > -13.2) return 0.445;
  return T.MathUtils.lerp(
    -0.98 + Math.min(1, d) * 0.38,
    base,
    T.MathUtils.smoothstep(d, 0.87, 1.18),
  );
}
function ground(x, z) {
  if (inside) return 0;
  if (z>=-5.3&&z<21&&abs(x)<13)return .012*sin(x*2+z)+.009*cos(z*2.7);
  if (!blocks) {
    let margin = T.MathUtils.smoothstep(abs(x - road(z)), 2, 10);
    return (
      0.16 * sin(z * 0.49) +
      0.11 * sin(z * 0.85 + x * 0.59) +
      margin * (0.56 * cos(x * 0.63 + z * 0.32) + 0.28 * sin(z * 0.87)) +
      max(0, abs(x) - 11) * 0.54 +
      max(0, -z - 39) * 0.43
    );
  }
  x = Math.round(x);
  z = Math.round(z);
  const rim = max(0, abs(x) - 5);
  return (
    Math.round(
      (min(1, rim / 4) *
        (0.5 * sin(z * 0.48 + x * 0.25) + 0.43 * cos(x * 0.85)) +
        max(0, abs(x) - 11) * 0.38 +
        max(0, -z - 39) * 0.43) *
        3,
    ) / 3
  );
}
scene.background = new T.Color(0xf8c58f);
scene.fog = new T.FogExp2(blocks ? 0xe0b68a : 0xa2b4c8, blocks ? 0.014 : 0.0115);
const sun = new T.DirectionalLight(0xfff0d7, blocks ? 2.7 : 2.94);
sun.position.set(-15, 31, 14);
scene.add(
  sun,
  new T.HemisphereLight(
    blocks ? 0xfff4e3 : 0xc2d6fe,
    0xbaada0,
    blocks ? 1.53 : 2.21,
  ),
);
renderer.shadowMap.enabled =
  quality() === "High" || (quality() === "Auto" && !low);
renderer.shadowMap.type = T.PCFShadowMap;
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, {
  left: -26,
  right: 26,
  top: 26,
  bottom: -26,
  near: 0.1,
  far: 105,
});
sun.shadow.normalBias = 0.035;
sun.shadow.bias = -0.0003;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
function texture(n, draw, repeat = 1) {
  let c = document.createElement("canvas");
  c.width = c.height = n;
  draw(c.getContext("2d"), n);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 1;
  return t;
}
T.DefaultLoadingManager.onLoad = () => {
  window.assetsReady = true;
};
const loader = new T.TextureLoader();
const files = new Map();
function materialMap(name, repeat = 1, linear = false) {
  const key = name + repeat + linear;
  if (files.has(key)) return files.get(key);
  let t = loader.load(name + ".webp", () => {
    if(low && t.image.width>512){
      const small=document.createElement("canvas");
      small.width=512;small.height=Math.round(512*t.image.height/t.image.width);
      small.getContext("2d").drawImage(t.image,0,0,small.width,small.height);
      t.image=small;t.needsUpdate=true;
    }
    renderer.shadowMap.needsUpdate = true;
  });
  t.colorSpace = linear ? T.NoColorSpace : T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = low ? 2 : 6;
  files.set(key, t);
  return t;
}
function surfaceMap(name, color, repeat = 1, bump = 0.045) {
  const map = materialMap(name, repeat);
  return new T.MeshStandardMaterial({
    map,
    color,
    bumpMap: low ? null : map,
    bumpScale: bump,
    roughness: 0.89,
  });
}
const shale = surfaceMap("rockface03", 0xa8adbd, 1.3),
  slate = surfaceMap("roofslates02", 0x786357, 2);
const timber = surfaceMap("oakwoodplanks", 0x543b2c),
  plaster = surfaceMap("roughplaster03", 0xede2c6, 2);
const trunk = surfaceMap("pinebark", 0x967964, 2);
function highlands() {
  let terrain = new T.PlaneGeometry(112, 112, low?144:256, low?144:256).rotateX(-PI / 2);
  const v = terrain.attributes.position,
    col = [];
  for (let i = 0; i < v.count; i++) {
    let x = v.getX(i),
      z = v.getZ(i),
      d = abs(x - road(z));
    v.setY(i, height(x, z,true));
    const edge = T.MathUtils.smoothstep(
      min(d-(z>-6?1.9:0),z< -13&&z>-32&&x< -4?abs(x+7.5+.24*sin(z))+.84:100) + rand() * 0.65 + 0.22 * sin(z * 1.6),
      1.55,
      3.35,
    );
    let ao =
      0.80 +
      0.22 * rand() +
      0.17 * sin(x * 0.78 + cos(z * 0.8)) +
      0.09 * sin(z * 1.22);
    for (let s of [-1, 1]) {
      ao *= 1 - 0.56 * Math.exp(-((x - s * 4.85) ** 2 + (z - 3.8) ** 2) * 0.6);
      ao *= 1 - 0.62 * Math.exp(-((x - s * 9) ** 2 + (z + 10) ** 2) * 0.066);
    }
    const aoSpot=(px,pz,w,h,v)=>{ao*=1-v*Math.exp(-((x-px)**2/w+(z-pz)**2/h))};
    aoSpot(0,11.44,42,1.94,.76);aoSpot(-1.3,15,12,5,.45);
    aoSpot(-5,1.48,4.3,28,.86);aoSpot(-4.22,-1.7,1.2,5,.68);
    aoSpot(5.3,3.8,4,22,.86);aoSpot(5.3,8.12,3,3,.75);
    if(z>-6&&z<17&&x< -3.76&&x>-5.11&&z<4.2)v.setY(i,-.23);
    col.push(edge, T.MathUtils.smoothstep(abs(x), 10, 16), ao);
  }
  terrain.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  terrain.computeVertexNormals();
  let map = materialMap("brownmudrocks01", 33);
  let m = new T.MeshStandardMaterial({
    map,
    vertexColors: true,
    bumpMap: low ? null : map,
    bumpScale: 0.061,
  });
  for (let name of ["forestground04", "mossycobblestone", "rockface03"])
    materialMap(name);
  m.onBeforeCompile = (shader) => {
    shader.vertexShader="varying vec3 wp;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nwp=position;")

    shader.uniforms.leaves = { value: materialMap("forestground04") };
    shader.uniforms.paving = { value: materialMap("mossycobblestone") };
    shader.uniforms.cliff = { value: materialMap("rockface03") };
    shader.fragmentShader =
      "varying vec3 wp;uniform sampler2D leaves,paving,cliff;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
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
 diffuseColor.rgb=mix(mix(path,lawn,vColor.r),texture2D(cliff,vMapUv*.65).rgb*.66,vColor.g)*vColor.b;`,
      );
  };
  const land = mesh(scene, terrain, m, 0, 0, 0);
  land.castShadow = false;
  const cliff = new T.IcosahedronGeometry(1, 1);
  let points = cliff.attributes.position;
  for (let i = 0; i < points.count; i++) {
    let x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i),
      d = 1 + 0.14 * sin(x * 11 + y * 32 + z * 13);
    points.setXYZ(i, x * d, y * d, z * d);
  }
  cliff.computeVertexNormals();
  for (let i = 0; i < 240; i++) {
    let x = (i % 2 ? 1 : -1) * (12.7 + rand() * 12),
      z = rand() * 65 - 47,
      s = rand() * 3 + 1;
    if (basin(x, z) < 1.46||abs(x)<17) continue;
    mesh(
      staticGroup,
      cliff,
      shale,
      x,
      height(x, z) - 0.63,
      z,
      s,
      s * (0.42 + rand()),
      s * 0.94,
    ).rotation.y = rand() * 6;
  }
  for (let i = 0; i < 670; i++) {
    let z = rand() * 57 - 44,
      x = road(z) + (rand() - 0.5) * 8,
      s = rand() ** 3 * 0.17 + 0.03;
    if(z>-6&&abs(x)<3.1)continue;
    mesh(
      staticGroup,
      stoneG,
      shale,
      x,
      height(x, z) - 0.016,
      z,
      s * 1.42,
      s * 0.51,
      s,
    ).rotation.y = rand() * 6;
  }
  const twigs = new T.MeshBasicMaterial({
    map: materialMap("twigdiff"),
    alphaMap: materialMap("twigalpha", 1, true),
    side: T.DoubleSide,
    alphaTest: 0.37,
  });
  const fern = new T.MeshBasicMaterial({
    map: materialMap("ferndiff"),
    alphaMap: materialMap("fernalpha", 1, true),
    side: T.DoubleSide,
    alphaTest: 0.4,
  });
  function patch(mat, uv, count) {
    const g = new T.PlaneGeometry(1, 1, 1, 2).translate(0, 0.5, 0);
    const v = g.attributes.uv;
    for (let j = 0; j < v.count; j++)
      v.setXY(j, uv[0] + v.getX(j) * uv[2], uv[1] + v.getY(j) * uv[3]);
    const leaf = new T.InstancedMesh(g, mat, count),
      o = new T.Object3D();
    let n = 0;
    leaf.count = 0;
    scene.add(leaf);
    return (x, y, z, angle, lean, w, h, light) => {
      if (n >= count) return;
      o.position.set(x, y, z);
      o.rotation.set(lean, angle, 0, "YXZ");
      o.scale.set(w, h, 1);
      o.updateMatrix();
      leaf.setMatrixAt(n, o.matrix);
      leaf.setColorAt(n++, new T.Color().setScalar(light));
      leaf.count = n;
    };
  }
  let branch = patch(twigs, [0.293, 0.223, 0.348, 0.38], 22000);
  for (let j = 0; j < (low ? 82 : 205); j++) {
    let x = (j % 2 ? 1 : -1) * (10.7 + rand() * 27),
      z = rand() * 73 - 55;
    if (basin(x, z) < 1.36||abs(x)<15) continue;
    if (abs(z + 10) < 5 && abs(x) < 15) continue;
    let y = height(x, z) - 0.52,
      h = 6 + rand() * 10;
    cyl(staticGroup, trunk, x, y + h * 0.46, z, 0.058, h, 0.27, 7);
    for (let b = 0; b < (low ? 35 : 94); b++) {
      let a = b * 2.399 + j,
        k = rand(),
        u = 0.15 + 0.85 * k;
      let w = h * (0.24 - 0.195 * k);
      branch(
        x,
        y + h * u,
        z,
        a,
        1.49 - u * 0.86 + rand() * 0.48,
        w * 1.65,
        w * 1.51,
        0.11 + k * 0.24 + rand() * 0.26,
      );
    }
  }
  // Laubkronen aus geschichteten Zweigen und einzelnen Blättern.
  const crown = texture(256, (c) => {
    for (let i = 0; i < 130; i++) {
      let a = rand() * 6.28,
        d = 98 * Math.sqrt(rand()),
        x = 128 + d * cos(a),
        y = 128 + d * sin(a);
      for (let j = 0; j < 52; j++) {
        c.fillStyle = [
          "#24311c",
          "#435126",
          "#697932",
          "#3e5223",
          "#72833a",
          "#566b2f",
        ][Math.floor(rand() * 6)];
        c.beginPath();
        c.ellipse(
          x + rand() * 43 - 22,
          y + rand() * 43 - 22,
          rand() * 4 + 2,
          2.4,
          a + rand(),
          0,
          6.3,
        );
        c.fill();
      }
    }
  });
  const leaves = patch(
    new T.MeshBasicMaterial({
      map: crown,
      side: T.DoubleSide,
      alphaTest: 0.47,
    }),
    [0, 0, 1, 1],
    3900,
  );
  for (let [x, z, h] of [
    [-19, -13, 7],
    [-14, -32, 7],
    [-15, -14, 8],
    [-22, -29, 11],
    [-8, -31, 6],
    [9, -21, 8],
    [12, -24, 8],
    [9, -36, 10],
    [13, 3, 7],
    [-14, 3, 9],
    [-12, 21, 8],
    [16, 20, 7],
    [13, -16, 8],
    [-10,-5,9],
    [13,-4,9],
  ]) {
    let y = height(x, z);
    cyl(staticGroup, trunk, x, y + h * 0.38, z, 0.17, h * 0.85, 0.48, 9);
    for (let j = 0; j < 8; j++) {
      let a = j * 2.39,
        b = group(staticGroup, x, y + h * 0.44 + rand() * h * 0.21, z);
      b.rotation.y = a;
      cyl(b, trunk, 0, 1, 1, 0.064, 3, 0.18).rotation.x = 0.78;
      let px = x + sin(a) * 2.1,
        pz = z + cos(a) * 2.1;
      for (let k = 0; k < 23; k++) {
        let w = 1.53 + rand() * 1.83;
        leaves(
          px + rand() * 2 - 1,
          b.position.y + 0.1 + rand() * 2,
          pz + rand() * 2 - 1,
          rand() * 6.28,
          rand() * 1.5,
          w,
          w,
          0.19 + rand() * 0.58,
        );
      }
    }
  }

  let frond = patch(fern, [0.059, 0.02, 0.19, 0.945], 7000);
  for (let i = 0; i < (low ? 170 : 640); i++) {
    let z = rand() * 57 - 42,
      x = road(z) + (i % 2 ? 1 : -1) * (2.18 + rand() * 8),
      y = height(x, z);
    if(z>-5&&abs(x)<9.1)continue;
    if(basin(x,z)<1.02||abs(z+19)<1.5&&x< -8||x< -11&&abs(z+27.5)<2.1)continue;
    let scale = 0.33 + rand() * 0.86;
    for (let j = 0; j < 10; j++)
      frond(
        x,
        y - 0.04,
        z,
        j * 2.4 + i,
        0.35 + rand() * 0.99,
        scale * 0.37,
        scale * (0.48 + rand() * 0.65),
        0.37 + rand() * 0.76,
      );
  }
  const weed = texture(128, (c) => {
    for (let i = 0; i < 76; i++) {
      let x = rand() * 128,
        h = rand() * 94;
      c.fillStyle = ["#7b8231", "#394d28", "#a9a750", "#989244"][i % 4];
      c.beginPath();
      c.moveTo(x, 128);
      c.lineTo(x + rand() * 41 - 20, 25 + h);
      c.lineTo(x + 3, 128);
      c.fill();
    }
  });
  let tuft = patch(
    new T.MeshBasicMaterial({ map: weed, side: T.DoubleSide, alphaTest: 0.48 }),
    [0, 0, 1, 1],
    15000,
  );
  for (let i = 0; i < (low ? 1900 : 7300); i++) {
    let z = rand() * 64 - 44,
      x = road(z) + (i % 2 ? 1 : -1) * (1.79 + rand() * 10),
      y = height(x, z);
    if(z>-6&&abs(x)<(z>10.9?3.9:8.7))continue;
    if(basin(x,z)<1.02||abs(z+19)<1.5&&x< -8||x< -11&&abs(z+27.5)<2.1)continue;
    if(z< -13&&z>-32&&abs(x+7.5+.24*sin(z))<1.17)continue;
    let s = 0.21 + 0.76 * rand() ** 2;
    for (let j = 0; j < 2; j++)
      tuft(
        x,
        y - 0.06,
        z,
        i + j * 1.57,
        0.14,
        s * 1.4,
        s,
        0.49 + rand() * 0.79,
      );
  }
}

const sky = new T.Mesh(
  new T.SphereGeometry(235, 48, 32),
  new T.ShaderMaterial({
    uniforms: { skyMap: { value: materialMap("sky", 1, true) } },
    side: T.BackSide,
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;uniform sampler2D skyMap;
float r(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(12.99,78.233)))*43758.54);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
void main(){
vec3 d=normalize(v);float h=max(d.y,0.);float s=distance(d,normalize(vec3(-.405,.288,-1.)));
vec2 p=d.xz/(h+.09)*2.;float a=.54,c=0.;for(int i=0;i<6;i++){c+=a*n(p);a*=.5;p=p*2.08+4.;}
vec3 col=mix(vec3(1.,.71,.46),vec3(.18,.32,.45),smoothstep(.0,.56,h));
col=mix(col,mix(vec3(1.,.8,.63),vec3(.27,.29,.37),smoothstep(.43,.85,c+h*.38)),smoothstep(.38,.62,c));
col+=vec3(1.,.68,.34)*(.108/(s+.056)+1.-smoothstep(.025,.028,s));vec2 coords=vec2(.65+atan(d.x,-d.z)/6.283,.424+asin(d.y)/3.142);
 vec3 panorama=texture2D(skyMap,coords).rgb;
 gl_FragColor=vec4(mix(mix(vec3(.79,.85,.89),vec3(.27,.53,.81),smoothstep(.0,.35,h)),vec3(.99,.97,.94),smoothstep(.46,.79,c)*.85)+.055*panorama,1.);}`,
  }),
);
scene.add(sky);
let staticGroup = new T.Group();
scene.add(staticGroup);
export function group(parent = scene, x = 0, y = 0, z = 0) {
  let a = new T.Group();
  parent.add(a);
  a.position.set(x, y, z);
  return a;
}
let mats = new Map();
function mat(c) {
  if (c.isMaterial) return c;
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.83 }));
  return mats.get(c);
}
const boxG = new T.BoxGeometry(),
  stoneG = new T.DodecahedronGeometry(1),
  coneG = new T.ConeGeometry(1, 1, 8);
function mesh(p, g, c, x, y, z, w = 1, h = 1, d = 1) {
  let m = new T.Mesh(g, mat(c));
  p.add(m);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function box(p, c, ...v) {
  return mesh(p, boxG, c, ...v);
}
function orb(p, c, ...v) {
  return mesh(p, stoneG, c, ...v);
}
function cyl(p, c, x, y, z, r, h, b = r, n = 10) {
  return mesh(p, new T.CylinderGeometry(r, b, h, n), c, x, y, z);
}
function speck(ctx, n, count, r, s) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle =
      rand() < 0.5
        ? "rgba(255,235,195," + rand() * s + ")"
        : "rgba(15,9,6," + rand() * s + ")";
    ctx.beginPath();
    ctx.ellipse(
      rand() * n,
      rand() * n,
      rand() * r,
      rand() * r * 0.65,
      rand(),
      0,
      7,
    );
    ctx.fill();
  }
}
let dirt = texture(
  512,
  (c, n) => {
    c.fillStyle = "#b8a78d";
    c.fillRect(0, 0, n, n);
    speck(c, n, 800, 28, 0.2);
    speck(c, n, 25000, 3, 0.4);
    speck(c, n, 60000, 1, 0.5);
  },
  37,
);
if (blocks) {
  const pixels = texture(16, (c) => {
    for (let x = 0; x < 16; x++)
      for (let y = 0; y < 16; y++) {
        let grey = Math.floor(190 + rand() * 65);
        c.fillStyle = "rgb(" + grey + "," + grey + "," + grey + ")";
        c.fillRect(x, y, 1, 1);
      }
  });
  pixels.magFilter = T.NearestFilter;
  pixels.minFilter = T.NearestMipmapLinearFilter;
  const blockMat = new T.MeshLambertMaterial({ map: pixels });
  function field(data) {
    const set = new T.InstancedMesh(boxG, blockMat, data.length),
      matrix = new T.Matrix4();
    data.forEach(([x, y, z, w, h, d, c], i) => {
      set.setMatrixAt(i, matrix.makeScale(w, h, d).setPosition(x, y, z));
      set.setColorAt(i, new T.Color(c));
    });
    set.receiveShadow = true;
    set.castShadow = true;
    scene.add(set);
  }
  const tiles = [],
    grove = [];
  for (let x = -32; x <= 32; x++)
    for (let z = -60; z <= 26; z++) {
      const h = height(x, z),
        d = abs(x - road(z));
      let soil = d + rand() * 0.83 < 2.55;
      let c = (
        soil
          ? [0xc19161, 0xaf8055, 0xbf966b, 0xd4a274]
          : abs(x) > 16
            ? [0x696359, 0x645344, 0x736655, 0x555344]
            : [0x718639, 0x6f903d, 0x7d9137, 0x8c973d]
      )[Math.floor(rand() * 4)];
      tiles.push([x, h - 0.6, z, 1, 1.2, 1, c]);
      if (!soil && d < 10 && rand() < 0.44) {
        let a = x + rand() * 0.5,
          b = z + rand() * 0.5,
          f = 0.21 + rand() * 0.37;
        tiles.push(
          [a - 0.07, h + f * 0.42, b, 0.15, 0.076, 0.085, 0x598536],
          [a + 0.08, h + f * 0.56, b, 0.14, 0.08, 0.096, 0x739434],
        );
        tiles.push(
          [a, h + f / 2, b, 0.055, f, 0.058, 0x58722d],
          [
            a,
            h + f,
            b,
            0.16,
            0.14,
            0.16,
            [0xffb335, 0xffeee0, 0xb689ff, 0xd8492d][Math.floor(rand() * 4)],
          ],
        );
      }
    }
  for (let i = 0; i < 1800; i++) {
    let z = (i % 58) - 42,
      x = road(z) + (i % 3 ? 1 : -1) * (2.68 + ((i * 0.382966) % 1) * 7);
    let h = height(x, z),
      g = 0.06 + 0.18 * (0.5 + 0.5 * sin(i * 8.35));
    tiles.push([
      x,
      h + g * 0.5,
      z,
      0.085,
      g,
      0.085,
      i % 2 ? 0xa2ac46 : 0x719038,
    ]);
  }
  field(tiles);
  for (let i = 0; i < 415; i++) {
    let x = Math.round(rand() * 96 - 48),
      z = Math.round(rand() * 90 - 64);
    if (abs(x) < (z < -35 ? 16 : 12 + rand() * 4)) continue;
    let h = height(x, z),
      size = 0.54 + rand() * 0.89;
    let palette =
      rand() < 0.18
        ? [0x934519, 0xc96a21, 0xd88a25, 0xf5ab3b]
        : [0x19392e, 0x235043, 0x326044, 0x47632e];
    grove.push([
      x,
      h + 3 * size,
      z,
      size * 0.72,
      size * 7,
      size * 0.72,
      0x452a23,
    ]);
    for (let j = 0; j < 7; j++) {
      let w = [5, 4, 3, 4, 3, 2, 1][j] * size;
      grove.push([
        x,
        h + (3.1 + j) * size,
        z,
        w,
        size * 1.04,
        w,
        palette[Math.floor(j / 2)],
      ]);
    }
  }
  field(grove);
} else highlands();

const bark = blocks ? 0x39271f : timber,
  iron = 0x302b2a,
  rock = [0x675e55, 0x564f49, 0x746753, 0x443f3d];

const glow = new T.MeshBasicMaterial({ color: 0xffdd85 });
const masonry = blocks
  ? new T.MeshStandardMaterial({
      map: texture(
        256,
        (c, n) => {
          c.fillStyle = "#282425";
          c.fillRect(0, 0, n, n);
          for (let i = 0; i < 12; i++)
            for (let j = -1; j < 6; j++) {
              let v = 55 + rand() * 40;
              c.fillStyle = "rgb(" + v + "," + v + "," + (v - 4) + ")";
              c.fillRect(((j + (i % 2) * 0.5) * n) / 6, (i * n) / 12, 41, 20);
            }
          speck(c, n, 9000, 3, 0.35);
        },
        2,
      ),
    })
  : surfaceMap("castlebrick01", 0x999495, 2.7);
function tower(x, z, h, r) {
  h *= 0.48;
  r *= 0.8;
  let p = group(staticGroup, x, 2, z);
  cyl(p, masonry, 0, h / 2, 0, r, h, r * 1.18, 12);
  for (let y of [h - 1, h, h * 0.61])
    cyl(p, 0x423e3d, 0, y, 0, r * 1.19, 0.45, r * 1.15, 12);
  if (!blocks)
    mesh(p, coneG, slate, 0, h + r * 1.2, 0, r * 1.32, r * 2.5, r * 1.32);
  else
    for (let i = 0; i < 10; i++) {
      let w = (10 - i) * 0.25 * r;
      box(
        p,
        i % 2 ? 0x2d3042 : 0x373950,
        0,
        h + (i + 0.5) * r * 0.36,
        0,
        w,
        r * 0.36,
        w,
      );
    }
  cyl(p, iron, 0, h + r * 2.31, 0, 0.05, 3);
  box(p, 0x841d19, 0.78, h + r * 2.31 + 0.78, 0, 1.6, 0.77, 0.1);
  for (let i = 0; i < 12; i++) {
    let a = group(p);
    a.rotation.y = (i * PI) / 6;
    box(a, 0x5c5350, 0, h + 0.5, r * 1.07, r * 0.37, 1, 0.65);
    for (let j = 0; j < 3; j++)
      box(
        a,
        j === 0 && i % 3 === 0 ? glow : 0x15151c,
        0,
        h - 2.7 - j * 4,
        r * (1.02 + j * 0.036),
        0.38,
        1.62,
        0.35,
      );
  }
}
for (let t of [
  [-9, -52, 18, 3],
  [6, -54, 23, 3.4],
  [1, -59, 22, 4],

  [12, -53, 17, 2.3],
  [-15, -54, 22, 2],
  [4, -50, 13, 2],

])
  tower(...t);
box(staticGroup, masonry, 0, 7, -54, 28, 8, 6);
// Layered contours instead of oversized polyhedral rocks on the horizon.
function skyline(){
  const profile=(a,k)=>{
    let f=(n,v)=>sin(a*n+k*v)
    return 17+k*5+4*f(6,1.3)+2.5*f(9,.88)+1.55*f(18,1.2)+.75*f(55,.34)+.5*f(103,1.2)+3.6*(1-abs(cos(a)))
  }
  for(let k=0;k<3;k++){
    const R=69+k*27,N=370,V=8,coords=[],indices=[],colors=[]
    for(let i=0;i<=N;i++)for(let j=0;j<V;j++){
      const a=i/N*2*PI,s=j/(V-1),r=R*(.83+s*.15)+rand()*.83
      const y=s*profile(a,k)+.65*rand()
      const d=new T.Color([0x405861,0x59707e,0x7991a5][k])
      d.multiplyScalar((.81+rand()*.27+.15*sin(a*22+k))*s+.3)
      coords.push(sin(a)*r,y-1.6,cos(a)*r);colors.push(d.r,d.g,d.b)
      if(i&&j){
       const n=coords.length/3-1;indices.push(n,n-V,n-V-1,n,n-V-1,n-1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute("position",new T.Float32BufferAttribute(coords,3))
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.setIndex(indices)
    const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,fog:false}))
    scene.add(m)
    if(k>0)continue
    const points=[]
    for(let i=0;i<2000;i++){
      const a=i*PI/1000,d=60+rand()*1.9,h=profile(a,k)-3.4+rand()*2.2,s=.36+rand()*.83
      const x=d*sin(a),z=d*cos(a)
      points.push(x-s,h-5,z,x,h+s*2,z,x+s,h-5,z)
    }
    const g2=new T.BufferGeometry()
    g2.setAttribute("position",new T.Float32BufferAttribute(points,3))
    scene.add(new T.Mesh(g2,new T.MeshBasicMaterial({side:T.DoubleSide,color:0x203a32})))
  }
}
skyline()
let flareTex = texture(128, (c) => {
  let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fffac9");
  g.addColorStop(0.15, "#ff9124cc");
  g.addColorStop(1, "#ff450000");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
export function flare(p, x, y, z, r, color = 0xffffff) {
  let f = new T.Sprite(
    new T.SpriteMaterial({
      map: flareTex,
      blending: T.AdditiveBlending,
      depthWrite: false,
      color,
    }),
  );
  p.add(f);
  f.position.set(x, y, z);
  f.scale.setScalar(r);
  return f;
}
const lights = [];
export function obstructed(x,z){
 return !inside&&solid(x,z)
}
const flags=[];
if (!blocks) {
  for (let j = 0; j < 42; j++) {
    let a = (j * PI) / 21,
      rad = 60 + rand() * 12;
    mesh(
      staticGroup,
      new T.DodecahedronGeometry(10 + rand() * 8, 1),
      shale,
      sin(a) * rad,
      1,
      cos(a) * rad,
      1,
      0.37 + rand() * 0.22,
      1,
    );
  }
  for (let s of [-1, 1]) {
    const arch = group(staticGroup, s * 6.28, 0, -29);arch.scale.y=.74;
    box(arch, masonry, 0, 2.6, 0, 1.82, 6.3, 1.75);
    for (let i of [1, 5.4, 6.2]) box(arch, 0x50443e, 0, i, 0, 2.11, 0.37, 2.13);
    for (let i = 0; i < 11; i++) {
      let a = (i * PI) / 20;
      box(
        arch,
        masonry,
        -s * 6.28 * (1 - cos(a)),
        6 + 5.25 * sin(a),
        0,
        1.38,
        1.42,
        1.65,
      ).rotation.z = s * a;
    }
  }
  box(staticGroup, 0x19141a, 0, 5, -50.85, 4.1, 6.2, 0.3);
  for (let x = -1.85; x < 2; x += 0.31)
    box(staticGroup, iron, x, 5, -50.6, 0.1, 6.2, 0.13);
}
const mistTex = texture(64, (c) => {
  let g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#ecffff");
  g.addColorStop(1, "#eaffff00");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
});
const sprays = [],
  flowing = [];
let mirrorLake;
if (!blocks) {
  const pond = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
    fragmentShader: `varying vec3 world;uniform float time;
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
 gl_FragColor=vec4(base,1.);}`,
  });
  const lake = mesh(
    scene,
    new T.CircleGeometry(1, 80),
    pond,
    -16,
    -0.31,
    -22,
    7.6,
    8.7,
    1,
  );
  mirrorLake=lake;
  lake.rotation.x = -PI / 2;
  lake.castShadow = false;
  flowing.push(pond);
  for (let i = 0; i < 38; i++) {
    let z = rand() * 18 - 31,
      x = -24 + rand() * 1.95;
    orb(staticGroup, shale, x, 1, z, 2.65, 6 + rand() * 3, 2.6).rotation.y =
      rand() * 5;
  }
  for (let side of [-1, 1]) {
    const z = -21.65 + side * 1.22;
    orb(staticGroup, shale, -21.45, 6.44, z, 2.21, 0.68, 2.47);
    for (let j = 0; j < 20; j++) {
      let a = j * 2.39;
      orb(
        staticGroup,
        shale,
        -20.4 + 0.84 * cos(a),
        6.85 + 0.22 * sin(j),
        z + sin(a) * 2.1,
        1.17,
        0.54,
        0.73,
      );
      orb(
        staticGroup,
        0x434d21,
        -20.5 + 0.88 * cos(a),
        7.21 + 0.28 * sin(j),
        z + sin(a) * 2.1,
        1.15,
        0.25,
        0.79,
      );
    }
    for (let j = 0; j < 10; j++)
      orb(
        staticGroup,
        shale,
        -18.8 + cos(j),
        0.25 + j * 0.52,
        z + side * (1.9 + cos(j) * 0.41),
        1.31,
        0.96,
        0.78,
      );

    for (let k = 0; k < 3; k++) {
      const falls = new T.ShaderMaterial({
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
        uniforms: { time: { value: 0 } },
        vertexShader: `varying vec2 v;void main(){v=uv;vec3 p=position;p.z+=.45*(1.-v.y)*(v.y*3.)-.54*pow(v.y,18.);p.x*=.8+pow(1.-v.y,3.)*.63+sin(v.y*19.)*.036;p.x+=.094*sin(v.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
        fragmentShader: `varying vec2 v;uniform float time;void main(){float y=v.y+time*.99;float x=v.x+.012*sin(y*13.+v.x*7.)+.01*sin(y*41.+v.x*8.);float n=sin(211.*x+sin(y*14.))+sin(74.*x+sin(y*4.))+sin(32.*x+sin(y*22.))+sin(y*69.+sin(x*21.)*3.)*.62;float a=smoothstep(.0,.24,min(x,1.-x)+n*.035);gl_FragColor=vec4(.68+n*.09,.75+n*.07,.81+n*.08,a*(.35+n*.122)*smoothstep(.0,.11,1.-v.y));}`,
      });
      let o = mesh(
        scene,
        new T.PlaneGeometry((side > 0 ? 2.38 : 1.31) + k * 0.14, 7.8, 10, 42),
        falls,
        -18.08 + k * 0.12,
        3.38,
        z + k * 0.11,
      );
      o.rotation.order = "YXZ";
      o.rotation.y = PI / 2;
      o.rotation.x = -0.23 - k * 0.036;
      o.castShadow = false;
      flowing.push(falls);
    }
    for (let j = 0; j < 34; j++) {
      let mist = flare(
        scene,
        -17 + rand() * 1.7,
        -0.2,
        z + rand() * 2.2 - 1.1,
        2.4,
        0xc0e2ff,
      );
      mist.material.map = mistTex;
      mist.material.opacity = 0.044;
      sprays.push(mist);
    }
    for (let j = 0; j < 20; j++)
      orb(
        staticGroup,
        0xb7d2cb,
        -18 + rand() * 1.4,
        -0.23 + rand() * 0.19,
        z + rand() * 2 - 1,
        0.46,
        0.12 + rand() * 0.16,
        0.28,
      );
  }
  for (let j = 0; j < 120; j++) {
    let t = rand() * 6.28,
      x = -16 + cos(t) * (7.3 + rand() * 0.5),
      z = -22 + sin(t) * (8.3 + rand() * 0.6);
    if (x < -17 || height(x, z) > 0.85 || Math.abs(z + 19) < 1.5) continue;
    let w = 0.09 + rand() ** 3 * 0.49;
    orb(staticGroup, shale, x, height(x, z), z, w, w * 0.64, w * 0.93);
  }
  for (let j = 0; j < 570; j++) {
    let a = rand() * 6.28,
      r = 0.9 + rand() * 0.13,
      x = -16 + 6.9 * r * cos(a),
      z = -22 + 8 * r * sin(a);
    if (sin(a * 7) < -0.2) continue;
    cyl(
      staticGroup,
      j % 2 ? 0x4c5625 : 0x7d792d,
      x,
      -0.01,
      z,
      0.003,
      0.48 + rand() * 1.3,
      0.034,
      4,
    ).rotation.z = rand() * 0.42 - 0.21;
  }
  // Leicht schiefer Steg über dem Schilf
  for (let i = 0; i < 14; i++)
    box(
      staticGroup,
      timber,
      -8.4 - i * 0.38,
      0.42 + rand() * 0.035,
      -19,
      0.357,
      0.14,
      1.86,
    ).rotation.y = rand() * 0.04;
  for (let x of [-9, -11, -13])
    for (let a of [-1, 1])
      cyl(staticGroup, trunk, x, 0.06, -19 + a * 0.94, 0.118, 1.52, 0.146);
 }
const updatePass=constructPass({scene,cam,height,map:materialMap,smoke:mistTex,flare,low});
const birds = [];
for (let i = 0; i < 12; i++) {
  let p = group(scene);
  for (let a of [-1, 1]) box(p, iron, a * 0.28, 0, 0, 0.65, 0.045, 0.22);
  birds.push(p);
}
staticGroup.updateMatrixWorld();
let batches = new Map();
staticGroup.traverse((o) => {
  if (o.isMesh) {
    let arr = batches.get(o.material) || [];
    arr.push(
      (o.geometry.index
        ? o.geometry.toNonIndexed()
        : o.geometry.clone()
      ).applyMatrix4(o.matrixWorld),
    );
    batches.set(o.material, arr);
  }
});
for (let [m, gs] of batches) mesh(scene, mergeGeometries(gs), m, 0, 0, 0);
scene.remove(staticGroup);
batches.clear();
staticGroup = null;
let motes = new T.BufferGeometry().setFromPoints(
  Array.from(
    { length: 620 },
    () => new T.Vector3(rand() * 36 - 18, rand() * 7, rand() * 50 - 40),
  ),
);
let fireflies = new T.Points(
  motes,
  new T.PointsMaterial({
    color: 0xffc15a,
    size: 0.016,
    transparent: true,
    opacity: 0.36,
  }),
);
scene.add(fireflies);
export function draw(t) {
  if(!inside){updatePass(t);if(mirrorLake)mirrorLake.position.y=-.31+pondOffset()}
  sky.position.copy(cam.position);
  sprays.forEach((v, i) => {
    let r = (t * 0.93 + i * 0.618) % 1;
    v.position.y = -0.28 + r * (0.65 + 0.65 * Math.abs(sin(i)));
    v.material.opacity = 0.044 * (1 - r);
  });
  for (let m of flowing) m.uniforms.time.value = t;
  fireflies.position.y = sin(t * 0.6) * 0.52;
  fireflies.position.x = sin(t * 0.32) * 1.6;
  lights.forEach((l, i) => (l.intensity = 16 + sin(t * 9 + i) * 2));
  if (!inside)
    for (let [j, v] of flags.entries()) {
      for (let i = 0; i < v.count; i++)
        v.setZ(
          i,
          (1.23 - v.getY(i)) *
            0.063 *
            sin(t * 3 + v.getX(i) * 8 + v.getY(i) + j),
        );
      v.needsUpdate = true;
    }
  birds.forEach((p, i) => {
    p.position.set(
      17 * sin(t * 0.09 + i * 0.084),
      12 + sin(i) * 1.21,
      -33 + cos(t * 0.09 + i) * 7,
    );
    p.children.forEach(
      (b, j) => (b.rotation.z = (j ? 1 : -1) * (0.18 + 0.43 * sin(t * 6 + i))),
    );
  });
  renderer.render(scene, cam);
}
const steel = new T.MeshStandardMaterial({
    color: 0x999da8,
    metalness: 0.4,
    roughness: 0.43,
  }),
  gold = new T.MeshStandardMaterial({
    color: 0xd19a4c,
    metalness: 0.45,
    roughness: 0.44,
  }),
  leather = blocks ? 0x39211b : surfaceMap("brownleather", 0xc6a691),
  dark = 0x222029;
function shadow(p, w) {
  let m = mesh(
    p,
    new T.PlaneGeometry(w, w),
    new T.MeshBasicMaterial({
      map: texture(64, (c) => {
        let g = c.createRadialGradient(32, 32, 1, 32, 32, 32);
        g.addColorStop(0, "#000c");
        g.addColorStop(1, "#0000");
        c.fillStyle = g;
        c.fillRect(0, 0, 64, 64);
      }),
      transparent: true,
      depthWrite: false,
    }),
    0,
    0.073,
    0,
  );
  m.rotation.x = -PI / 2;
  m.castShadow = false;
}
export function knight(cloth = 0x881d21, spec = 0, gear = "000000", options = {}) {
  if (!blocks) return resident(scene, cloth, spec, gear, options, height, shadow);
  const [blade, bowRank, rod, coat, mantle, shoes] = Array.from(gear, Number);
  let rank = [blade, bowRank, rod][Math.floor(spec / 2)];
  let dye = [null, 0x437855, 0x346dad, 0x8034ad, 0xd55919];
  let gem = [0xd7e3ed, 0x87e79f, 0x61cbff, 0xd584ff, 0xffbb4e][rank];
  let mail = coat ? dye[coat] : steel,
    boots = shoes ? dye[shoes] : leather;
  if (mantle) cloth = dye[mantle];
  let p = group(),
    body = group(p),
    legs = [],
    arms = [];
  shadow(p, 1.55);
  for (let s of [-1, 1]) {
    let a = group(body, s * 0.155, 0.92, 0);
    legs.push(a);
    if (!blocks) {
      cyl(a, dark, 0, -0.224, 0, 0.14, 0.5, 0.114);
      orb(a, mail, 0, -0.475, -0.02, 0.135, 0.153, 0.143);
      cyl(a, boots, 0, -0.69, 0, 0.111, 0.42, 0.092);
    } else {
      box(a, dark, 0, -0.23, 0, 0.255, 0.5, 0.28);
      box(a, mail, 0, -0.48, -0.02, 0.261, 0.23, 0.26);
      box(a, boots, 0, -0.69, 0, 0.23, 0.37, 0.229);
    }
    box(a, boots, 0, -0.843, -0.048, 0.195, 0.16, 0.31);
    for (let y of [-0.54, -0.74])
      cyl(a, shoes ? gold : steel, 0, y, 0, 0.118, 0.053);
    a = group(body, s * 0.38, 1.51, 0);
    arms.push(a);
    if (coat >= 2)
      for (let i = 0; i < coat - 1; i++)
        cyl(
          a,
          gold,
          s * 0.09,
          0.19,
          i * 0.088 - 0.07,
          0.002,
          0.22,
          0.043,
        ).rotation.z = -s * 0.42;
    cyl(a, leather, 0, -0.33, 0, 0.11, 0.58, 0.082);
    for (let j = 0; j < 3; j++) {
      let b = group(a, 0, -0.07 + j * 0.08, 0);
      b.rotation.z = -s * 0.18;
      if (!blocks) {
        cyl(b, mail, 0, 0, 0, 0.15 - j * 0.027, 0.138, 0.184 - j * 0.016);
        cyl(b, gold, 0, -0.053, 0, 0.188 - j * 0.016, 0.021);
      } else {
        box(b, mail, 0, 0, 0, 0.37 - j * 0.037, 0.13, 0.42 - j * 0.024);
        box(b, gold, 0, -0.05, 0, 0.381 - j * 0.037, 0.025, 0.432 - j * 0.024);
      }
    }
    cyl(a, steel, 0, -0.497, 0, 0.11, 0.24, 0.08);
    cyl(a, gold, 0, -0.394, 0, 0.114, 0.032);
    orb(a, leather, 0, -0.67, 0, 0.098, 0.127, 0.097);
    if (spec === 0 && s < 0) {
      const shield = group(a, -0.08, -0.52, 0);
      shield.rotation.z = Math.PI / 2;
      cyl(shield, gold, 0, 0, 0, 0.445, 0.087, 0.445, 12);
      cyl(shield, 0x602023, 0, 0.044, 0, 0.398, 0.048, 0.398, 12);
      orb(shield, gold, 0, 0.08, 0, 0.16, 0.09, 0.16);
      for (let j = 0; j < 10; j++)
        orb(
          shield,
          gold,
          0.34 * sin(j * 0.628),
          0.075,
          0.34 * cos(j * 0.628),
          0.033,
          0.03,
          0.033,
        );
    }
    if (spec >= 4 && s > 0) {
      let staff = group(a, 0.05, -0.62, 0);
      staff.rotation.z = 0.14;
      if (rank > 1)
        mesh(staff, new T.TorusGeometry(0.24, 0.022, 6, 12), gold, 0, 1.61, 0);
      if (rank > 2)
        mesh(staff, new T.TorusGeometry(0.32, 0.021, 6, 8), gem, 0, 1.61, 0);
      cyl(staff, bark, 0, 0.22, 0, 0.037, 2.26, 0.028);
      for (let y of [0.13, 1.18, 1.33]) cyl(staff, gold, 0, y, 0, 0.061, 0.084);
      for (let d of [-1, 1])
        cyl(staff, gold, d * 0.095, 1.48, 0, 0.014, 0.45, 0.042).rotation.z =
          d * -0.46;
      orb(
        staff,
        new T.MeshBasicMaterial({
          color: rank ? gem : spec === 4 ? 0xf78cff : 0xffe786,
        }),
        0,
        1.61,
        0,
        0.112,
        0.19,
        0.112,
      );
      flare(
        staff,
        0,
        1.62,
        0,
        0.88 + rank * 0.21,
        rank ? gem : spec === 4 ? 0xcc44ff : 0xffd477,
      );
    } else if ((spec === 2 || spec === 3) && s > 0) {
      let bow = group(a, 0, -0.64, 0);
      bow.rotation.z = 0.31;
      for (let d of [-1, 1]) {
        if (rank > 1) orb(bow, gem, 0, d * 0.82, 0.23, 0.065, 0.09, 0.065);
        if (rank > 2) flare(bow, 0, d * 0.84, 0.23, 0.66, gem);
        cyl(bow, leather, 0, d * 0.28, 0, 0.031, 0.6, 0.035);
        cyl(
          bow,
          rank ? gem : gold,
          0,
          d * 0.69,
          0.13,
          0.024,
          0.44,
          0.032,
        ).rotation.x = 0.64 * d;
      }
      cyl(bow, 0xeeeecc, 0, 0, 0.266, 0.007, 1.72);
    } else if ((spec < 2 && s > 0) || spec === 1) {
      let sword = group(a, 0, -0.68, 0);
      sword.rotation.x = -0.44;
      sword.rotation.z = s * 0.51;
      cyl(sword, leather, 0, 0, 0, 0.028, 0.39);
      cyl(sword, gold, 0, 0.18, 0, 0.046, 0.069);
      box(sword, gold, 0, -0.16, 0, 0.36, 0.043, 0.053);
      cyl(sword, gem, 0, -0.69, 0, 0.066 + 0.012 * rank, 1.04, 0.008, 4);
      if (rank > 0) orb(sword, gem, 0, -0.16, 0.045, 0.057, 0.063, 0.029);
      if (rank > 1)
        for (let d of [-1, 1])
          box(sword, gold, d * 0.175, -0.21, 0, 0.059, 0.18, 0.056).rotation.z =
            d * 0.43;
      if (rank > 2) flare(sword, 0, -0.27, 0.046, 0.74, gem);
    }
  }
  if (!blocks) cyl(body, mail, 0, 1.287, 0, 0.35, 0.61, 0.26).scale.z = 0.705;
  else box(body, mail, 0, 1.287, 0, 0.607, 0.596, 0.399);
  box(body, cloth, 0, 1.31, -0.207, 0.24, 0.52, 0.021);
  box(body, gold, 0, 1.365, -0.227, 0.113, 0.113, 0.032).rotation.z = PI / 4;
  cyl(body, leather, 0, 0.91, 0, 0.25, 0.32, 0.37).scale.z = 0.76;
  cyl(body, iron, 0, 1.04, 0, 0.292, 0.142).scale.z = 0.79;
  for (let i = 0; i < 13; i++)
    orb(
      body,
      gold,
      0.29 * cos(i * 0.483),
      1.04,
      0.226 * sin(i * 0.483),
      0.022,
      0.022,
      0.021,
    );
  cyl(body, cloth, 0, 1.61, 0, 0.216, 0.139, 0.31);
  if (spec >= 2) {
    let hood = group(body, 0, 1.8, 0);
    if (!blocks) {
      orb(hood, cloth, 0, 0.04, 0.04, 0.26, 0.31, 0.29);
      cyl(hood, cloth, 0, -0.06, 0, 0.197, 0.26, 0.284);
      orb(hood, dark, 0, 0.01, -0.177, 0.16, 0.195, 0.112);
      cyl(hood, cloth, 0, 0.19, 0.09, 0.04, 0.32, 0.231).rotation.x = 0.46;
    } else {
      box(hood, cloth, 0, 0.05, 0.035, 0.53, 0.54, 0.51);
      box(hood, dark, 0, 0.01, -0.231, 0.395, 0.362, 0.041);
      for (let d of [-1, 1])
        box(hood, glow, d * 0.09, 0.03, -0.258, 0.069, 0.04, 0.022);
      box(hood, cloth, 0, 0.323, 0.119, 0.342, 0.085, 0.324);
    }
    if (spec >= 4) {
      cyl(body, cloth, 0, 0.552, 0, 0.26, 0.85, 0.408);
      cyl(body, gold, 0, 0.181, 0, 0.408, 0.051, 0.411);
      cyl(hood, gold, 0, -0.176, 0, 0.284, 0.026, 0.29);
    } else {
      let quiver = group(body, -0.215, 1.33, 0.27);
      quiver.rotation.z = 0.31;
      cyl(quiver, leather, 0, 0, 0, 0.121, 0.81, 0.083);
      cyl(quiver, gold, 0, 0.39, 0, 0.128, 0.052);
      for (let j = 0; j < 5; j++) {
        let a = group(quiver, j * 0.036 - 0.072, 0.45, 0.04 * cos(j));
        a.rotation.z = (2 - j) * 0.067;
        cyl(a, bark, 0, 0.072, 0, 0.011, 0.44);
        box(a, 0xdcd0b6, 0, 0.225, 0, 0.032, 0.11, 0.015);
      }
    }
  } else {
    if (!blocks) {
      mesh(
        body,
        new T.SphereGeometry(0.191, 16, 12),
        steel,
        0,
        1.837,
        0,
        1,
        1.24,
        1.09,
      );
      cyl(body, steel, 0, 1.785, 0, 0.182, 0.239, 0.21, 16);
      cyl(body, gold, 0, 1.858, 0, 0.2, 0.031, 0.2, 16);
      box(body, dark, 0, 1.81, -0.18, 0.285, 0.051, 0.041);
      box(body, gold, 0, 1.9, 0, 0.033, 0.23, 0.424);
      for (let d of [-1, 1])
        for (let n = 0; n < 3; n++)
          box(
            body,
            dark,
            d * (0.05 + n * 0.037),
            1.732,
            -0.186,
            0.016,
            0.06,
            0.02,
          );
    } else {
      box(body, steel, 0, 1.86, 0, 0.502, 0.49, 0.48);
      box(body, dark, 0, 1.855, -0.246, 0.477, 0.094, 0.031);
      box(body, gold, 0, 1.884, 0, 0.054, 0.465, 0.538);
      box(body, gold, 0, 1.951, 0, 0.527, 0.04, 0.509);
      for (let d of [-1, 1]) {
        box(body, glow, d * 0.105, 1.855, -0.266, 0.071, 0.032, 0.02);
        box(body, mail, d * 0.227, 1.78, -0.131, 0.093, 0.26, 0.293);
        for (let n = 0; n < 3; n++)
          box(
            body,
            dark,
            d * (0.07 + n * 0.045),
            1.743,
            -0.249,
            0.021,
            0.063,
            0.021,
          );
      }
    }
  }
  let cape = group(body, 0, 1.57, 0.196);
  let g = new T.PlaneGeometry(1, 1, 24, 18),
    v = g.attributes.position;
  for (let i = 0; i < v.count; i++) {
    let u = v.getX(i),
      t = 0.5 - v.getY(i);
    v.setXYZ(
      i,
      u * (0.57 + 0.27 * t),
      -t * (1.18 + (0.075 * rand() + 0.04 * sin(8 * u)) * t ** 8),
      0.085 + 0.258 * t + 0.047 * cos(u * 26 + t * 1.6),
    );
  }
  g.computeVertexNormals();
  let fabric = texture(256, (c, n) => {
    c.fillStyle = new T.Color(cloth).getStyle();
    c.fillRect(0, 0, n, n);
    speck(c, n, 18000, 1, 0.32);
    c.strokeStyle = "#e2bc73";
    c.lineWidth = 3;
    c.strokeRect(10, -10, 236, 255);
    if (mantle)
      for (let i = 0; i < mantle; i++)
        c.strokeRect(21 + 7 * i, 0, 214 - 14 * i, 236 - 5 * i);
    c.translate(128, 97);
    for (let s of [-1, 1]) {
      c.scale(s, 1);
      c.beginPath();
      c.moveTo(0, -46);
      c.lineTo(31, 0);
      c.lineTo(0, 54);
      c.stroke();
      c.beginPath();
      c.moveTo(0, 31);
      c.lineTo(0, -25);
      c.lineTo(13, -6);
      c.lineTo(54, -30);
      c.lineTo(30, -9);
      c.lineTo(44, -13);
      c.lineTo(0, 10);
      c.fillStyle = "#efc981";
      c.fill();
    }
  });
  mesh(
    cape,
    g,
    new T.MeshStandardMaterial({
      map: fabric,
      side: T.DoubleSide,
      color: 0xffffff,
    }),
    0,
    0,
    0,
  );
  // Gilded clasp and cross straps
  for (let s of [-1, 1]) {
    let b = box(cape, leather, 0.128 * s, -0.12, 0.139, 0.039, 0.398, 0.016);
    b.rotation.z = -s * 0.85;
    orb(cape, gold, s * 0.245, -0.02, 0.132, 0.047, 0.047, 0.036);
  }
  orb(cape, gold, 0, -0.23, 0.158, 0.077, 0.077, 0.023);
  p.animate = (t, moving, attack) => {
    let a = moving ? sin(t * 11) * 0.65 : 0;
    legs[0].rotation.x = a;
    legs[1].rotation.x = -a;
    arms[0].rotation.x = -a * 0.7;
    arms[1].rotation.x = a * 0.65 + attack * 2.7;
    cape.rotation.x = -0.06 - (moving ? 0.3 : 0.03) + sin(t * 4) * 0.027;
    body.position.y = moving ? abs(a) * 0.11 : sin(t * 2) * 0.008;
    body.rotation.y = attack * -0.6;
  };
  return p;
}
function wildWolf(boss) {
  let p = group(),
    fur = boss ? 0x201c1a : 0x50453e,
    legs = [];
  shadow(p, 1.9);
  orb(p, fur, 0, 0.69, 0, 0.32, 0.38, 0.77);
  orb(p, 0x362e2a, 0, 0.8, -0.4, 0.385, 0.45, 0.44);
  orb(p, fur, 0, 1.02, -0.68, 0.275, 0.27, 0.325);
  orb(p, dark, 0, 0.95, -0.95, 0.145, 0.114, 0.22);
  for (let s of [-1, 1]) {
    mesh(p, coneG, fur, s * 0.16, 1.263, -0.62, 0.12, 0.28, 0.112);
    orb(p, glow, s * 0.14, 1.066, -0.918, 0.037, 0.026, 0.027);
    for (let z of [-0.42, 0.45]) {
      let l = group(p, s * 0.163, 0.64, z);
      legs.push(l);
      cyl(l, fur, 0, -0.27, 0, 0.126, 0.61, 0.05);
      orb(l, dark, 0, -0.55, -0.03, 0.084, 0.093, 0.122);
    }
  }
  orb(p, fur, 0, 0.612, 0.87, 0.146, 0.15, 0.49).rotation.x = 0.6;
  if (boss) p.scale.setScalar(1.46);
  p.animate = (t) =>
    legs.forEach(
      (l, i) =>
        (l.rotation.x = sin(t * 10) * (i === 0 || i === 3 ? 0.34 : -0.34)),
    );
  return p;
}

export function wolf(boss) {
  if (!blocks) return wildWolf(boss);
  let p = group(),
    fur = boss ? 0x201c1a : 0x50453e,
    legs = [];
  shadow(p, 1.9);
  box(p, fur, 0, 0.68, 0, 0.52, 0.56, 1.29);
  box(p, 0x382f2a, 0, 0.84, -0.38, 0.66, 0.66, 0.6);
  box(p, fur, 0, 1.02, -0.68, 0.499, 0.48, 0.51);
  box(p, 0x998075, 0, 0.94, -1, 0.29, 0.17, 0.21);
  box(p, dark, 0, 1, -1.127, 0.17, 0.086, 0.061);
  for (let s of [-1, 1]) {
    box(p, fur, s * 0.17, 1.32, -0.63, 0.127, 0.218, 0.14);
    box(p, glow, s * 0.14, 1.07, -0.94, 0.075, 0.045, 0.02);
    for (let z of [-0.42, 0.45]) {
      let l = group(p, s * 0.163, 0.64, z);
      legs.push(l);
      cyl(l, fur, 0, -0.27, 0, 0.126, 0.61, 0.05);
      orb(l, dark, 0, -0.55, -0.03, 0.084, 0.093, 0.122);
    }
  }
  orb(p, fur, 0, 0.612, 0.87, 0.146, 0.15, 0.49).rotation.x = 0.6;
  if (boss) p.scale.setScalar(1.46);
  p.animate = (t) =>
    legs.forEach(
      (l, i) =>
        (l.rotation.x = sin(t * 10) * (i === 0 || i === 3 ? 0.34 : -0.34)),
    );
  return p;
}
const outdoor = [...scene.children],
  dayFog = scene.fog;
let crypt;
export function changeWorld(on) {
  inside = on;
  outdoor.forEach((o) => (o.visible = !on));
  if (on && !crypt) crypt = cathedral();
  if (crypt) crypt.visible = on;
  scene.background = new T.Color(on ? 0x0d1021 : 0xf8c58f);
  scene.fog = on ? new T.FogExp2(0x171933, 0.026) : dayFog;
  renderer.shadowMap.needsUpdate = true;
}
function cathedral() {
  let root = group(),
    p = group(root);
  root.add(new T.HemisphereLight(0xb9cfff, 0x7763aa, 1.26));
  const blue = new T.MeshBasicMaterial({ color: 0x79deff, fog: false }),
    crimson = new T.MeshStandardMaterial({ color: 0x611734, map: dirt });
  const floor = new T.MeshStandardMaterial({
    map: masonry.map.clone(),
    color: 0x9996ba,
  });
  floor.map.repeat.set(3, 5);
  floor.map.needsUpdate = true;
  box(p, floor, 0, -0.24, -18, 27, 0.48, 82);
  box(p, crimson, 0, 0.01, -19, 5, 0.02, 72);
  for (let s of [-1, 1]) {
    box(p, 0xb58a5b, s * 2.35, 0.03, -19, 0.09, 0.02, 72);
    for (let z = 12; z >= -53; z -= 8) {
      box(p, masonry, 12 * s, 6, z, 1, 16, 8);
      let b = group(p, s * 9, 0, z);
      cyl(b, 0x46465a, 0, 4, 0, 0.65, 8, 0.88);
      for (let y of [0.4, 1, 6.8, 7.6])
        cyl(b, 0x9d8460, 0, y, 0, 1.06, 0.31, 1.03);
      for (let i = 0; i < 8; i++) {
        let ang = i * 0.785;
        cyl(b, 0x605465, cos(ang) * 0.71, 4, sin(ang) * 0.71, 0.105, 7, 0.13);
      }
      for (let j = 0; j < 12; j++) {
        let a = (j * PI) / 24;
        box(
          b,
          0x514b63,
          -s * 9 * (1 - cos(a)),
          7.8 + 7 * sin(a),
          0,
          1.38,
          1.46,
          1.36,
        ).rotation.z = s * a;
      }
      box(b, 0x312c40, -s * 1.65, 1, 0, 0.66, 2, 0.66);
      cyl(b, gold, -s * 1.65, 2.1, 0, 0.57, 0.53, 0.27);
      mesh(b, coneG, glow, -s * 1.65, 2.74, 0, 0.36, 1.2, 0.36);
      flare(root, s * 7.35, 2.7, z, 5.3);
      if (z % 16 === -12 || z === 4) {
        let l = new T.PointLight(0xff8238, 48, 13);
        l.position.set(6.6 * s, 3, z);
        root.add(l);
      }
    }
  }
  box(p, masonry, 0, 9, -52, 26, 20, 1.1);
  for (let i = 0; i < 24; i++) {
    let b = group(p, 0, 8, -51.24);
    b.rotation.z = (i * PI) / 12;
    box(b, blue, 0, 3.55, 0, 0.13, 1.36, 0.1);
    box(b, gold, 0, 4.36, 0, 1.2, 0.21, 0.21);
    if (i % 2 === 0) box(b, blue, 0, 1.63, 0, 0.085, 2, 0.1);
  }
  for (let r of [0.69, 2.66, 4.17])
    mesh(p, new T.TorusGeometry(r, 0.077, 6, 48), blue, 0, 8, -51);
  for (let z of [-8, -21, -31, -41])
    mesh(
      p,
      new T.TorusGeometry(2.18, 0.03, 5, 50),
      gold,
      0,
      0.063,
      z,
    ).rotation.x = PI / 2;
  flare(root, 0, 8, -50, 13, 0x448aff);
  let moon = new T.PointLight(0x408aff, 480, 32);
  moon.position.set(0, 7, -46);
  root.add(moon);
  for (let i = 0; i < 96; i++) {
    let x = (i % 2 ? 1 : -1) * (3 + rand() * 3.5),
      z = 8 - rand() * 54;
    cyl(p, 0xf5c686, x, 0.16, z, 0.063, 0.33);
    orb(p, glow, x, 0.39, z, 0.053, 0.105, 0.053);
  }
  p.updateMatrixWorld(true);
  const byMat = new Map();
  p.traverse((o) => {
    if (!o.isMesh) return;
    let parts = byMat.get(o.material) || [];
    parts.push(
      (o.geometry.index
        ? o.geometry.toNonIndexed()
        : o.geometry.clone()
      ).applyMatrix4(o.matrixWorld),
    );
    byMat.set(o.material, parts);
  });
  for (let [m, parts] of byMat) mesh(root, mergeGeometries(parts), m, 0, 0, 0);
  root.remove(p);
  return root;
}
export function relic(x, z, kind) {
  let p = group(scene, x, height(x, z), z);
  if (kind === "herb") {
    for (let j = 0; j < 7; j++) {
      let b = group(p);
      b.rotation.y = j * 0.9;
      orb(b, 0x529261, 0.15, 0.25, 0, 0.09, 0.33, 0.068).rotation.z = -0.49;
      orb(b, 0xae82ed, 0.27, 0.54, 0, 0.095, 0.15, 0.084);
    }
  } else if (kind === "chest") {
    box(p, bark, 0, 0.36, 0, 1, 0.65, 0.64);
    for (let s of [-1, 1]) box(p, gold, s * 0.36, 0.36, 0, 0.064, 0.692, 0.682);
    box(p, gold, 0, 0.46, 0.344, 0.14, 0.18, 0.04);
  } else {
    cyl(p, masonry, 0, 0.71, 0, 0.24, 1.56, 0.4, 6);
    cyl(p, gold, 0, 1.42, 0, 0.39, 0.093, 0.37);
    mesh(
      p,
      new T.OctahedronGeometry(0.31),
      new T.MeshBasicMaterial({ color: 0x91e7ff }),
      0,
      1.93,
      0,
      1,
      1.54,
      1,
    );
  }
  flare(
    p,
    0,
    kind === "stone" ? 2 : 0.71,
    0,
    1.91,
    kind === "stone" ? 0x69dcff : 0xffc767,
  );
  return p;
}
export function marketStand(x,z){
 // The two counters form part of the continuous workshop and warehouse.
 return group(scene,x,height(x,z),z);
}
const paperCam = new T.OrthographicCamera(-1.11, 1.11, 1.35, -1.35, 0.1, 12);
paperCam.position.set(0, 1.42, 5);
paperCam.lookAt(0, 1, 0);
const paperScene = new T.Scene(),
  keyLight = new T.DirectionalLight(0xffe6be, 3.8);
keyLight.position.set(-2, 3, 4);
paperScene.add(keyLight, new T.HemisphereLight(0xfffaff, 0x9b8392, 2));
let sheetTarget;
export function portrait(hero, canvas, angle) {
  const { width: w, height: h } = canvas;
  if(flat){
    const c=canvas.getContext("2d");
    c.clearRect(0,0,w,h);
    c.textAlign="center";c.fillStyle="#dfbd79";c.font="100px Georgia";
    c.fillText("⚔",w/2,h/2);
    c.font="22px Georgia";c.fillText("Kartenmodus · 2D",w/2,h/2+62);
    c.font="16px Georgia";c.fillText("3D-Vorschau deaktiviert",w/2,h/2+96);
    return;
  }
  if (!sheetTarget) {
    sheetTarget = new T.WebGLRenderTarget(w, h, { samples: 0 });
    sheetTarget.texture.colorSpace = T.SRGBColorSpace;
  }
  let model = blocks ? hero.clone() : portraitClone(hero);
  model.visible=true;
  model.position.set(0, 0, 0);
  model.rotation.y = angle;
  paperScene.add(model);
  const old = renderer.getClearAlpha();
  renderer.setClearAlpha(0);
  renderer.setRenderTarget(sheetTarget);
  renderer.render(paperScene, paperCam);
  let data = new Uint8Array(w * h * 4);
  renderer.readRenderTargetPixels(sheetTarget, 0, 0, w, h, data);
  renderer.setRenderTarget(null);
  renderer.setClearAlpha(old);
  paperScene.remove(model);
  model.traverse(o=>{ if(o.isSkinnedMesh)o.skeleton.dispose() });
  let ctx = canvas.getContext("2d"),
    out = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++)
    out.data.set(
      data.subarray(y * w * 4, (y + 1) * w * 4),
      (h - y - 1) * w * 4,
    );
  ctx.putImageData(out, 0, 0);
}

// Rostläufer · ein flugunfähiger Räuber an den östlichen Geröllhängen
export function ridgeRunner(){
  const root=group(), body=group(root,0,.91,0), neck=group(body,0,.15,-.32);
  const feathers=0x5d3525, mantle=0x303433, rust=0xaa5526, horn=0xb48a4a;
  shadow(root,1.9);
  orb(body,feathers,0,.02,0,.44,.43,.72);
  orb(body,rust,0,.05,-.27,.33,.41,.42);
  orb(neck,rust,0,.28,-.14,.18,.46,.18).rotation.x=-.44;
  orb(neck,mantle,0,.61,-.3,.235,.22,.33);
  mesh(neck,coneG,horn,0,.55,-.72,.18,.5,.16).rotation.x=-1.85;
  mesh(neck,coneG,0x382a20,0,.45,-.91,.068,.19,.075).rotation.x=-2.64;
  const legs=[];
  for(const s of [-1,1]){
    orb(neck,0xffbd42,.198*s,.64,-.4,.046,.048,.045);
    orb(neck,0x17130f,.228*s,.64,-.416,.018,.028,.021);
    for(let i=0;i<5;i++){
      orb(body,i%2?mantle:0x45473c,s*(.36-.018*i),.12-.045*i,.12+.12*i,.12,.19,.44).rotation.x=.18;
      mesh(body,coneG,i%2?feathers:mantle,s*(.06+i*.038),.19,.67,.085,.85,.115).rotation.x=1.28;
      mesh(neck,coneG,i%2?0xa73c24:rust,s*.04,.81-i*.019,-.34+i*.074,.05,.33,.065).rotation.x=.71;
    }
    const leg=group(root,s*.2,.88,0);legs.push(leg);
    orb(leg,feathers,0,-.17,-.03,.153,.29,.18);
    cyl(leg,horn,0,-.44,.023,.064,.31,.043).rotation.x=-.61;
    cyl(leg,0x876335,0,-.697,.047,.045,.32,.034).rotation.x=.39;
    for(let t=-1;t<=1;t++)orb(leg,horn,t*.046,-.83,-.1,.034,.037,.153).rotation.y=-t*.32;
  }
  root.animate=(t,moving)=>{
    const stride=moving?Math.sin(11*t):0;
    body.position.y=.91+.047*Math.abs(stride)+.013*Math.sin(t*3);
    neck.rotation.x=.1*Math.sin(t*4)-.19*Math.abs(stride);
    neck.rotation.y=.27*Math.sin(t*1.6);
    legs[0].rotation.x=stride*.5;legs[1].rotation.x=-stride*.5;
  };
  return root;
}
