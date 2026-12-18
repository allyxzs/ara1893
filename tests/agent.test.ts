import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plan, demoData } from "../src/core.ts";
import { demoChart } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("break-even and pass choice", () => {
  const r = plan(demoData);
  const canyon = r.items[0];
  assert.equal(canyon.break_even_days, 3); // ceil(80/35)
  assert.equal(canyon.use_annual_pass, true); // 4 days: 140 daily vs 80 pass
  assert.equal(canyon.total, 80 + 95 * 4);
  const lagoa = r.items[1];
  assert.equal(lagoa.use_annual_pass, false); // 2 days: 56 < 70
  assert.equal(lagoa.total, 56 + 80 * 2);
});
test("trails and hardest", () => {
  const r = plan(demoData);
  assert.equal(r.items[0].trail_km, 36);
  assert.equal(r.items[0].hardest_trail, "Canyon Floor");
  assert.equal(r.cheapest, "Lagoa Azul");
});
test("invalid input throws", () => {
  assert.throws(() => plan({ parks: [] }));
});
test("chart deterministic", () => {
  assert.equal(demoChart(), demoChart());
  assert.ok(demoChart().includes("Canyon Verde"));
});
test("i18n parity, selector, readmes", () => {
  const blocks = [...PAGE.matchAll(/"(en|pt|es)": \{([^}]*)\}/g)];
  assert.deepEqual(blocks.map((b) => b[1]), ["en", "pt", "es"]);
  const keys = blocks.map((b) => new Set([...b[2].matchAll(/"(\w+)":/g)].map((m) => m[1])));
  assert.deepEqual([...keys[0]].sort(), [...keys[1]].sort());
  assert.deepEqual([...keys[0]].sort(), [...keys[2]].sort());
  assert.ok(PAGE.includes("localStorage") && PAGE.includes('data-lang="es"'));
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const o of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(t.includes(o), f + " links " + o);
  }
});
test("health and demo endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const h = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as any;
    assert.equal(h.porta, 18930);
    const d = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as any;
    assert.equal(d.items.length, 4);
    const bad = await fetch("http://127.0.0.1:" + port + "/api/plan", { method: "POST", body: '{"parks":[]}' });
    assert.equal(bad.status, 400);
  } finally { srv.close(); }
});
