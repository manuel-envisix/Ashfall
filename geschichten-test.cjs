// Story data integration checks. Run with node geschichten-test.cjs, no server or renderer.
const { buildSync } = require("esbuild");
const assert = require("node:assert/strict");
const bundle = buildSync({
  stdin: {
    contents: 'export * from "./kampagne";export {solid} from "./pass";',
    resolveDir: __dirname,
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
}).outputFiles[0].text;
const out = {};
new Function("module", "require", bundle)(out, require);
const {
  missions,epilogue,
  solid,
  begin,
  accept,
  finish,
  advanceStory,
  onKill,
  mainId,
  current,
  words,
  point,
  main,
  statusOf,
} = out.exports;
const ids = Object.keys(missions);
assert.equal(main.length, 17);
assert.equal(ids.length, 37);
const side = ids.filter((id) => id.startsWith("N"));
const seen = new Set(),
  variants = new Set();
function checkText(text, choices) {
  const msg = words(text, choices);
  assert.equal(typeof msg, "string");
  assert(msg.trim() && !msg.includes("undefined"), msg);
}
// Flood-fill the same collision map and bounds used by player movement.
const reachable=new Set(), queue=[[0,60]];
for(const [x,z] of queue){
  const key=x+","+z;
  if(reachable.has(key)||Math.abs(x)>76||z< -176||z>68||solid(x/4,z/4))continue;
  reachable.add(key);
  queue.push([x+1,z],[x-1,z],[x,z+1],[x,z-1]);
}
function checkRoute([x,z],id){
  assert(reachable.has(Math.round(x*4)+","+Math.round(z*4)),id+" unerreichbar "+x+","+z);
}
for (const id of ids) {
  const q = missions[id];
  checkRoute(point(q.owner),id);
  assert(
    q.steps.length > 0 && q.steps.filter((t) => t.choices).length <= 1,
    id,
  );
  for (const step of q.steps) {
    if (step.sequence) assert.equal(new Set(step.sequence).size, 3);
    if (step.kill) {
      assert(step.count > 0 && ["boss", "dungeon", "wolf"].includes(step.kill));
      continue;
    }
    const [x, z] = point(step.at);
    checkRoute([x,z],id);
    assert(
      x >= -19 && x <= 19 && z >= -44 && z <= 17 && !solid(x, z),
      id + " · " + step.label + " · " + x + "," + z,
    );
  }
}
for (let route = 0; route < 4; route++) {
  const s = begin();
  assert(!accept(s, "H16"));
  assert(!onKill(s, "wolf"));
  function play(id) {
    const q = missions[id];
    checkText(q.intro, s.choices);
    assert(accept(s, id), id);
    assert(!accept(s, id));
    let visits = 0;
    while (current(s, id)) {
      assert(++visits <= q.steps.length + 5, id);
      const step = current(s, id);
      seen.add(step);
      checkText(step.label, s.choices);
      if (step.kill) {
        assert(!onKill(s, step.kill === "wolf" ? "boss" : "wolf"));
        assert(onKill(s, step.kill));
        continue;
      }
      checkText(step.text, s.choices);
      if (step.choices) assert(!advanceStory(s, id, step, "?"));
      const choice = step.choices?.[route % step.choices.length];
      if (choice) {
        checkText(choice.label, s.choices);
        checkText(choice.text, s.choices);
        variants.add(choice);
      }
      assert(advanceStory(s, id, step, choice?.value));
      assert(!advanceStory(s, id, step, choice?.value));
    }
    assert.equal(statusOf(s, id), "ready");
    checkText(q.end, s.choices);
    assert(finish(s, id));
    assert(!finish(s, id));
  }
  for (const id of main) {
    assert.equal(mainId(s), id);
    play(id);
    if (route !== 3)
      for (const n of side) if (!s.done[n] && s.done[missions[n].after]) play(n);
  }
  const ending=epilogue(s);
  assert.equal(s.seatAtDawn,route!==3);
  if (route === 3) for (const n of side) play(n);
  assert.deepEqual(epilogue(JSON.parse(JSON.stringify(s))),ending);
  assert.equal(mainId(s), undefined);
  assert.equal(Object.keys(s.done).length, 37);
}
for (const q of Object.values(missions))
  for (const step of q.steps) {
    assert(seen.has(step), step.label);
    for (const choice of step.choices || [])
      assert(variants.has(choice), choice.label);
  }
console.log(
  "Alle 37 Geschichten mit " +
    seen.size +
    " Schritten und " +
    variants.size +
    " Wahloptionen geprüft. Hauptpfad auch ohne Nebenaufträge abschließbar.",
);
