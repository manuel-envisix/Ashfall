import { stories } from "./geschichten";

export const missions = {
  H01: {
    title: "Etwas im Gitter", owner: "Lysa", xp: 20, coins: 0,
    intro: "Sieh dich an. Dein Hemd tropft noch. Hilfst du mir, den Ablauf am Südtor freizubekommen? Sonst geht mir der ganze Stoff drauf.",
    steps: [
      { at: [-1, 13.8], label: "Den Ablauf am Südtor öffnen",
        text:"Das Gitter klappert. Ein abgerissener Deckel steckt zwischen Kiste und Pfosten. Wie löst du ihn?",
        choices:[
          {value:"crate",label:"Kiste zur Seite stemmen",text:"Das Wasser reißt den Deckel los. Etwas klopft von innen."},
          {value:"rope",label:"Zugseil über den Pfosten legen",text:"Das Seil strafft sich. Ein Stück Holz schlägt gegen das Gitter."}
        ]},
      { at:[-2,13.8], label:"Holz aus dem Gitter ziehen",text:"Aus dem Rohr kommen zwei Schläge. An einem Stück Holz hängt eine Messingmarke mit einer Acht. Blauer Faden hält sie fest."}
    ],
    end:"Lass den Faden dran. Meine Schwester Ilva bindet so, wenn sie den Knoten im Dunkeln wiederfinden muss. Nimm die Decke, bis du etwas Trockenes hast.",
  },
  H02: {
    title:"Ein trockener Platz",owner:"Lysa",xp:35,coins:0,
    intro:"Bring mir den letzten Ballen vom Wagen durch den Speicher. Nimm die Lastentreppe oder versuch es mit der Seitentür. Das gute Ende vom Stoff reicht noch für eine Jacke.",
    steps:[
      {at:[3,13.4],label:"Stoffballen beim Wagen aufnehmen",text:"Der Ballen ist schwer. Wähle einen Weg. Mit X kannst du die Last absetzen und später wieder aufnehmen.",choices:[
        {label:"Über die Lastentreppe",value:"stairs",text:"Halte dich rechts und folge den Stufen nach oben."},
        {label:"Mit dem Hebel durch die Seitentür",value:"door",text:"Das flache Ende passt unter die Klinke."}]},
      {when:c=>c.H02==="stairs",at:[5.8,7.8],label:"Den Ballen über die Treppe tragen",text:"Über dir quietscht die Winde. Vom Absatz aus siehst du die Dächer bis zum Turm."},
      {when:c=>c.H02==="door",at:[4.8,4],label:"Seitentür aufhebeln",text:"Der Splint im Holz ist gebrochen. Im Spalt stecken blasse Fasern."},
      {at:[6.5,2],label:"Ballen am Hakenbrett ablegen",text:"Sieben feuchte Hemden, acht Haken. Der freie Haken hat die gleiche Kerbe wie deine Marke."}
    ],
    end:"Der achte Haken gehört Ilva. Sie ist nicht zurückgekommen. Hier, gib mir die Decke. Den Riss am Rücken habe ich dir mit ihrem Garn gestopft.",
  },
  H03: {
    title:"Ein Schlag zu viel", owner:"Bram", xp:45,coins:6,
    intro:"Einen Probehub. Mehr hält die Welle nicht aus. Erst den Riemen prüfen, dann die Bremse lösen. Ganz zuletzt lassen wir einen Schwall Wasser ein. Hast du das?",
    steps:[
      {at:[-3.2,-2.5],label:"Riemen am Rad prüfen",text:"Das Leder liegt an. Der Sperrkeil ist frisch gesplittert."},
      {at:[-3.2,0],label:"Sperre am Bremshebel prüfen",text:"Drei Handgriffe, genau in Brams Reihenfolge.",sequence:["Riemen spannen","Bremse lösen","Einlass öffnen"]},
      {at:[-3.5,-4.7],label:"Wasser zum Probehub einlassen",text:"Das Rad setzt sich in Bewegung. Der Hammer fällt einmal. Aus dem Berg kommt ein zweiter Schlag. Im Ablauf schwimmt blaues Garn."},
    ],
    end:"Den zweiten Schlag hast du auch gehört? Hier sind sechs Silber und der Schlüssel zum Werkhof. Such das Lohnbuch. Ich will wissen, wer gestern am Rad war.",
  },
  ...stories,
};
const ids=Object.keys(missions).sort();
export const main=ids.filter(id=>id.startsWith("H"));
export const chapterNames=["Nach dem Sturm","Sieben Löhne","Der trockene Fall","Der Preis der Wache","Vor der Flut","Die letzte Schicht"];
export const people={Bram:[-4.85,3.8],Lysa:[4.85,3.8],Elric:[-2.8,-1],Falk:[-6,-15],Mara:[5,11],Nero:[-5.1,13.8]};
export const point=at=>typeof at==="string"?people[at]:at;
export const words=(s,c)=>typeof s==="function"?s(c):s;
export function begin(){
  return {version:1,open:{},done:{},choices:{},tracked:"H01",cover:false,carry:false,coat:"leinen",pin:false};
}
export function mainId(s){return main.find(id=>!s.done[id]);}
export function chapter(s){return Math.min(5,Math.floor(main.indexOf(mainId(s)??"H17")/3));}
export function current(s,id){
  const progress=s.open[id];
  if(!progress)return;
  return missions[id].steps.filter(a=>!a.when||a.when(s.choices))[progress.step];
}
export function statusOf(s,id){
  const q=missions[id];
  if(!q||!s)return "locked";
  if(s.done[id])return "done";
  if(s.open[id])return current(s,id)?"active":"ready";
  return (id===mainId(s)||(id.startsWith("N")&&s.done[q.after]))?"available":"locked";
}
export function missionView(s,id){
  const state=statusOf(s,id);
  if(state==="locked"||state==="done")return;
  const q=missions[id], step=current(s,id);
  const at=step?.kill?({wolf:[0,-15],boss:[0,-39],dungeon:null})[step.kill]:(step?.at??q.owner);
  const pos=point(at);
  const label=step?words(step.label,s.choices)+(step.kill?" · "+s.open[id].count+"/"+step.count:""):
    (state==="ready"?"Zurück zu ":"Sprich mit ")+q.owner;
  return {id,q,state,step,at,pos,label};
}
export function tasks(s){
  if(!s)return [];
  return [...new Set([s.tracked,mainId(s),...ids])].map(id=>missionView(s,id)).filter(Boolean);
}
export function accept(s,id){
  if(statusOf(s,id)!=="available")return false;
  s.open[id]={step:0,count:0};
  s.tracked=id;
  return true;
}
export function advanceStory(s,id,step,value){
  if(!step||step!==current(s,id))return false;
  if(step.choices){
    if(!step.choices.some(c=>c.value===value))return false;
    s.choices[id]=value;
  }
  let p=s.open[id];
  if(step.kill&&++p.count<step.count)return true;
  p.count=0;
  p.step++;
  if(id==="H02")s.carry=p.step<3;
  return true;
}
export function onKill(s,kind){
  if(!s)return false;
  let changed=false;
  for(let id of Object.keys(s.open)){
    const a=current(s,id);
    if(a?.kill===kind)changed=advanceStory(s,id,a)||changed;
  }
  return changed;
}
export function finish(s,id){
  if(statusOf(s,id)!=="ready")return false;
  if(id==="H17")s.seatAtDawn=!!s.done.N10;
  s.done[id]=true;
  delete s.open[id];
  s.tracked=mainId(s)||Object.keys(s.open)[0]||"";
  return true;
}
export function leaveLoad(s){
  if(!s.carry||!s.open.H02)return false;
  s.carry=false;
  s.open.H02.step=0;
  delete s.choices.H02;
  s.tracked="H02";
  return true;
}
const checks=["H03","H05","H06","H08","H09","H11","H12","H15","H16"];
export const guaranteedLevel=s=>1+checks.filter(id=>s.done[id]).length;
export const levelCap=s=>s?(s.done.H16?10:[2,4,6,8,9,9][chapter(s)]):Infinity;
export function workshop(s) {
  return {
    coverOpen:s.cover,
    drained:!!(s.open.H01?.step||s.done.H01),
    carried:s.carry,delivered:s.done.H02||s.open.H02?.step===3,
    doorOpen:s.choices.H02==="door"&&(s.done.H02||s.open.H02?.step>=2),
    wheel:s.open.H03?.step===3, lowWater:!!(s.done.H09||s.open.H09?.step>=2),
    permanent:s.done.H17&&s.choices.H17==="flood",
  };
}

// Keep the last night in the ledger intact when errands are finished later.
export function epilogue(s){
  const c=s.choices;
  const winter=c.H17==="flood"
    ?"Beim ersten Schnee kommt ein Wagen mit Holzkohle durch das Südtor. Auf dem Bock sitzt einer der sieben. Er hat Falks Karte noch. Wo die Köhlerei lag, sind jetzt sieben Namen eingetragen."
    :"Beim ersten Schnee liegt ein Paket vor Lysas Tür. Acht kleine Hämmer, geschmiedet aus dem Eisenring des alten Hammerbaums. Auf jedem Stiel steht der Name eines Lehrlings.";
  const book=c.H12==="public"
    ?"Am Tor hängt die erste Lohnliste, die jeder lesen darf. Ilva hat den Nagel so tief gesetzt, dass auch Jost die Zahlen prüfen kann."
    :"Elric kommt ohne Abzeichen zum Zahltag. Er wartet, bis der Letzte sein Geld gezählt hat. Dann trägt er selbst die leere Truhe zurück.";
  return [words(missions.H17.end,c),s.seatAtDawn
    ?"Am Ofen dreht Ilva ihren Hocker um. Sie will endlich einmal mit dem Rücken zur Tür sitzen."
    :"Jost rückt auf der Bank zur Seite. Ilva stellt ihre nassen Stiefel neben seine.",winter,book];
}
