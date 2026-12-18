import { pick, demo as coreDemo } from "./core.ts";
export const TITLES={en:"ARA 1565 — Open Source License Picker (demo, 2026-12-18)",
 pt:"ARA 1565 — Seletor de Licenças de Código Aberto (demo, 2026-12-18)",
 es:"ARA 1565 — Selector de Licencias de Código Abierto (demo, 2026-12-18)"};
export function demo(){ return coreDemo(); }
export function runMain(input:unknown){ return pick(input); }
