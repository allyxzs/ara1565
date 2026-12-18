
import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, pick, demo, Erro } from "../src/core.ts";
import { gerarGrafico } from "../src/grafico.ts";
test("catalog has 8 licenses with permissiveness spread",()=>{
  assert.equal(CATALOG.length,8);
  assert.ok(CATALOG.find(l=>l.id==="Unlicense")!.permissiveness===100);
  assert.ok(CATALOG.find(l=>l.id==="AGPL-3.0")!.copyleft===3);
});
test("permissive + patent wish ranks Apache-2.0 first",()=>{
  const r=pick({project:"Lib",copyleft:"none",patentGrant:true,closedSource:false,networkService:false,attributionOk:true});
  assert.equal(r.items[0].id,"Apache-2.0"); assert.equal(r.items[0].status,"strong_fit");
});
test("strong copyleft wish ranks GPL-3.0 first",()=>{
  const r=pick({project:"App",copyleft:"strong",patentGrant:false,closedSource:false,networkService:false,attributionOk:true});
  assert.equal(r.items[0].id,"GPL-3.0");
});
test("network copyleft wish ranks AGPL-3.0 first and flags network duty",()=>{
  const r=pick({project:"SaaS",copyleft:"network",patentGrant:true,closedSource:false,networkService:true,attributionOk:true});
  assert.equal(r.items[0].id,"AGPL-3.0");
  assert.ok(r.items[0].flags.includes("network_copyleft"));
});
test("closed source conflicts with copyleft licenses",()=>{
  const r=pick({project:"Closed",copyleft:"none",patentGrant:false,closedSource:true,networkService:false,attributionOk:true});
  const gpl=r.items.find(i=>i.id==="GPL-3.0")!;
  assert.ok(gpl.flags.includes("closed_source_conflict")); assert.equal(gpl.status,"poor_fit");
});
test("patent wish flags MIT as patent_missing",()=>{
  const r=pick({project:"Lib",copyleft:"none",patentGrant:true,closedSource:false,networkService:false,attributionOk:true});
  assert.ok(r.items.find(i=>i.id==="MIT")!.flags.includes("patent_missing"));
});
test("invalid preferences throw",()=>{
  assert.throws(()=>pick({project:"x",copyleft:"maybe"}),Erro);
  assert.throws(()=>pick({project:"",copyleft:"none"}),Erro);
  assert.throws(()=>pick({project:"x",copyleft:"none",patentGrant:"yes"}),Erro);
  assert.throws(()=>pick(null),Erro);
});
test("demo and chart are deterministic, recommendations honest",()=>{
  assert.deepEqual(demo(),demo());
  assert.equal(gerarGrafico(),gerarGrafico());
  assert.ok(gerarGrafico().includes("Apache License 2.0"));
  assert.ok(demo().summary.recommendations.includes("seek_counsel"));
  assert.ok(demo().summary.recommendations.includes("read_full_text"));
});
