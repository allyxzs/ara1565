
// core.ts — ARA 1565 Open Source License Picker.
// Simplified educational catalog; only the full license text is authoritative.
export class Erro extends Error {}
export interface LicenseInfo { id:string; name:string; copyleft:number; patent:boolean; attribution:boolean; permissiveness:number; note:string }
export const CATALOG: LicenseInfo[] = [
  {id:"MIT",name:"MIT License",copyleft:0,patent:false,attribution:true,permissiveness:95,note:"short permissive, keep notices"},
  {id:"Unlicense",name:"The Unlicense",copyleft:0,patent:false,attribution:false,permissiveness:100,note:"public-domain dedication"},
  {id:"BSD-3-Clause",name:"BSD 3-Clause",copyleft:0,patent:false,attribution:true,permissiveness:90,note:"permissive, no endorsement"},
  {id:"Apache-2.0",name:"Apache License 2.0",copyleft:0,patent:true,attribution:true,permissiveness:85,note:"permissive with patent grant"},
  {id:"MPL-2.0",name:"Mozilla Public License 2.0",copyleft:1,patent:true,attribution:true,permissiveness:65,note:"file-level copyleft"},
  {id:"LGPL-3.0",name:"GNU LGPL v3",copyleft:1,patent:true,attribution:true,permissiveness:55,note:"library-level copyleft"},
  {id:"GPL-3.0",name:"GNU GPL v3",copyleft:2,patent:true,attribution:true,permissiveness:40,note:"strong copyleft"},
  {id:"AGPL-3.0",name:"GNU AGPL v3",copyleft:3,patent:true,attribution:true,permissiveness:30,note:"network copyleft"},
];
export interface Prefs { project:string; copyleft:string; patentGrant:boolean; closedSource:boolean; networkService:boolean; attributionOk:boolean }
const LEVELS: Record<string,number> = {none:0,weak:1,strong:2,network:3};
function bool(v:unknown,name:string):boolean{ if(typeof v!=="boolean") throw new Erro(name+" must be a boolean"); return v; }
export function validatePrefs(input:unknown):Prefs{
  if(!input||typeof input!=="object"||Array.isArray(input)) throw new Erro("preferences must be a JSON object");
  const o=input as Record<string,unknown>;
  if(typeof o.project!=="string"||!o.project.trim()) throw new Erro("project must be a non-empty string");
  if(typeof o.copyleft!=="string"||!(o.copyleft in LEVELS)) throw new Erro("copyleft must be none|weak|strong|network");
  return {project:o.project.trim(),copyleft:o.copyleft,
    patentGrant:bool(o.patentGrant??false,"patentGrant"),closedSource:bool(o.closedSource??false,"closedSource"),
    networkService:bool(o.networkService??false,"networkService"),attributionOk:bool(o.attributionOk??true,"attributionOk")};
}
const round2=(x:number)=>Math.round(x*100)/100;
export function pick(input:unknown){
  const p=validatePrefs(input); const want=LEVELS[p.copyleft];
  const items=CATALOG.map(lic=>{
    let score=50; const flags:string[]=[];
    const diff=Math.abs(lic.copyleft-want);
    if(diff===0)score+=25; else if(diff===1)score+=4; else {score-=12*diff;flags.push("copyleft_mismatch");}
    if(p.patentGrant){ if(lic.patent)score+=15; else {score-=15;flags.push("patent_missing");} }
    if(lic.attribution&&!p.attributionOk){score-=12;flags.push("attribution_required");}
    else if(lic.attribution)flags.push("attribution_required");
    if(p.closedSource&&lic.copyleft>0){score-=30;flags.push("closed_source_conflict");}
    if(p.networkService&&lic.copyleft===3){ flags.push("network_copyleft"); score+= want===3?8:-18; }
    if(p.networkService&&want===3&&lic.copyleft<3)score-=10;
    score=Math.max(0,Math.min(100,round2(score)));
    const status=score>=75?"strong_fit":score>=50?"possible":"poor_fit";
    return {id:lic.id,name:lic.name,score,status,flags,
      metrics:{copyleftLevel:lic.copyleft,patentGrant:lic.patent,attribution:lic.attribution,permissiveness:lic.permissiveness,note:lic.note}};
  }).sort((a,b)=>b.score-a.score||b.metrics.permissiveness-a.metrics.permissiveness||a.id.localeCompare(b.id));
  const flagged=items.filter(i=>i.status==="poor_fit").length;
  const recommendations=["read_full_text","add_notice","check_dependencies","keep_license_file","seek_counsel"];
  return {project:p.project,preferences:p,items,
    summary:{count:items.length,averageScore:round2(items.reduce((s,i)=>s+i.score,0)/items.length),
      flagged,top:items[0].name,recommendations}};
}
export const DEMO_PREFS:Prefs={project:"Aurora Library (fictional)",copyleft:"none",patentGrant:true,closedSource:false,networkService:true,attributionOk:true};
export function demo(){ return pick(DEMO_PREFS); }
