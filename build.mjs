// build.mjs — static site generator for calcehs.com. No dependencies.
//   node build.mjs          -> writes the site to ./dist
// Cloudflare: build command "node build.mjs", output directory "dist".
import fs from 'node:fs';
import path from 'node:path';
import { SITE, UI, LEGAL, CALCS, GROUPS } from './content.mjs';
import { EXPLAIN } from './explain.mjs';

const OUT = process.env.CALCEHS_OUT || 'dist';
const ENABLE_DE = process.env.CALCEHS_ENABLE_DE ? process.env.CALCEHS_ENABLE_DE === '1' : SITE.enableDe;
const TEST_MODE = process.env.CALCEHS_TEST === '1'; // skips the impressum completeness check
const LANGS = ENABLE_DE ? ['en', 'de'] : ['en'];
const errors = [];
const fail = (m) => errors.push(m);

// ---- number formatting (same code runs in Node for the SSR output and in the browser) ----
const F_FACTORY = `function(DEC,TH){return function(n,d,trim){
  if(n===null||n===undefined||!isFinite(n))return '—';
  if(n!==0&&(Math.abs(n)<1e-3||Math.abs(n)>=1e9))return n.toExponential(3).replace('.',DEC);
  var s=Math.abs(n).toFixed(d),p=s.split('.');
  p[0]=p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g,TH);
  if(trim&&p[1]){p[1]=p[1].replace(/0+$/,'');if(!p[1])p.length=1;}
  return (n<0&&Number(s)!==0?'-':'')+p.join(DEC);}}`;
const mkF = (loc) => (0, eval)('(' + F_FACTORY + ')')(loc.dec, loc.th);

// ---- reference tests: the build stops if a calculator disagrees with known values ----
function runTests() {
  const plain = (n, d) => (n === null ? '—' : Number(n).toFixed(d));
  const calc = (id) => CALCS.find((c) => c.id === id);
  const defaults = (c) => {
    const v = {};
    for (const f of c.fields) v[f.id] = f.type === 'number' ? (f.def === '' ? null : f.def) : f.def;
    return v;
  };
  const run = (id, over = {}) => {
    const c = calc(id);
    const rows = c.compute({ ...defaults(c), ...over }, plain);
    if (!rows) return null;
    return Object.fromEntries(rows.map((r) => [r.k, r.v]));
  };
  const expect = (label, got, want) => { if (got !== want) fail(`TEST ${label}: got ${got}, expected ${want}`); };
  // verdict keys for given inputs, joined with commas (texts are checked separately)
  const judged = (id, over = {}) => {
    const c = calc(id), v = { ...defaults(c), ...over };
    const rows = c.compute(v, plain);
    if (!rows || !c.judge) return null;
    const R = {}; rows.forEach((x) => { if (x.n !== undefined) R[x.k] = x.n; });
    const it = c.judge(v, R, plain);
    return it ? it.map((x) => x.key).join(',') : null;
  };
  let r;
  r = run('gas'); expect('gas 25C result', r.result, '3.193'); expect('gas 25C Vm', r.vm, '24.465');
  r = run('gas', { t: 0 }); expect('gas 0C result', r.result, '3.485');
  r = run('gas', { t: 20 }); expect('gas 20C Vm', r.vm, '24.055'); expect('gas 20C result', r.result, '3.247');
  r = run('gas', { dir: 'toPpm', val: 3.193 }); expect('gas back to ppm', r.result, '1.000');
  r = run('o2'); expect('o2 corrected (20.9)', r.corrected, '57.752'); expect('o2 factor (20.9)', r.factor, '1.1550');
  r = run('o2', { air: 21 }); expect('o2 corrected (21)', r.corrected, '57.692'); expect('o2 factor (21)', r.factor, '1.1538');
  expect('o2 measured = air', run('o2', { meas: 20.9 }), null);
  expect('o2 measured above air', run('o2', { meas: 21 }), null);
  r = run('norm'); expect('norm wet', r.wet, '633.9'); expect('norm dry', r.dry, '557.8');
  r = run('dil'); expect('dil v1', r.v1, '2.500'); expect('dil diluent', r.dil, '97.500'); expect('dil factor', r.f, '40.0');
  expect('dil c2>c1', run('dil', { c2: 2000 }), null);
  r = run('db'); expect('db 85/85/78', r.total, '88.4');
  r = run('db', { a: 80, b: 80, c: null }); expect('db 80+80', r.total, '83.0');
  r = run('duct'); expect('duct m3/h', r.m3h, '5429'); expect('duct cfm', r.cfm, '3195'); expect('duct area', r.area, '0.1257');
  r = run('duct', { shape: 'rect', vel: 5 }); expect('duct rect m3/h', r.m3h, '2700');
  r = run('pres'); expect('pres kPa', r.kpa, '100.0000'); expect('pres psi', r.psi, '14.5038'); expect('pres atm', r.atm, '0.98692');
  r = run('twa'); expect('twa', r.twa, '62.5'); expect('twa sampled', r.cov, '480');
  r = run('twa', { c2: null, d2: null, c3: null, d3: null, gap: 'avg' }); expect('twa avg', r.twa, '120.0');
  // rate/lel/ach: expected values from an independent Python calculation (2026-12-06)
  r = run('rate'); expect('rate kg/h', r.kgh, '1.000'); expect('rate g/h', r.gh, '1000.0'); expect('rate kg/d', r.kgd, '24.00'); expect('rate t/yr', r.tyr, '8.000');
  r = run('rate', { hrs: 8760 }); expect('rate t/yr 8760 h', r.tyr, '8.760');
  expect('rate hours above leap year', run('rate', { hrs: 9000 }), null);
  r = run('lel'); expect('lel 10% of 2.1 -> ppm', r.ppm, '2100'); expect('lel vol', r.vol, '0.210');
  r = run('lel', { dir: 'toLel', val: 2100 }); expect('lel ppm -> %LEL', r.pct, '10.00');
  r = run('lel', { lel: 5, val: 1 }); expect('lel 1% of 5 vol-% -> ppm', r.ppm, '500');
  expect('lel zero LEL', run('lel', { lel: 0 }), null);
  // lel presets: values from the NIOSH Pocket Guide pages opened 2026-12-08 (npgd0524, 0619, 0028, 0105, 0668, 0397)
  { const opt = (name) => { const o = calc('lel').fields.find((f) => f.id === 'gas').options.find((x) => x.t.en.startsWith(name + ' ·')); return o ? String(o.v) : null; };
    expect('lel preset propane', opt('Propane'), '2.1'); expect('lel preset toluene', opt('Toluene'), '1.1'); expect('lel preset ammonia', opt('Ammonia'), '15');
    expect('lel preset CO', opt('Carbon monoxide'), '12.5'); expect('lel preset o-xylene', opt('o-Xylene'), '0.9'); expect('lel preset methanol', opt('Methanol'), '6'); }
  r = run('lel', { lel: 15 }); expect('lel ammonia 10%LEL', r.ppm, '15000');
  r = run('lel', { lel: 0.9, val: 50 }); expect('lel o-xylene 50%LEL', r.ppm, '4500'); expect('lel o-xylene vol', r.vol, '0.450');
  r = run('ach'); expect('ach', r.ach, '5.00'); expect('ach vol', r.vol, '240.0'); expect('ach min', r.min, '12.0'); expect('ach t90', r.t, '27.6');
  r = run('ach', { red: 99 }); expect('ach t99', r.t, '55.3');
  // f19: EPA Method 19 Eq. 19-1/19-6 with Table 19-1/19-2 values; expected values from an independent Python calculation (2026-12-07)
  r = run('f19'); expect('f19 NOx gas 3% O2', r.e, '0.0364'); expect('f19 ng/J', r.ng, '15.66'); expect('f19 Fd gas', r.f, '8710'); expect('f19 O2 factor', r.k, '1.1676');
  r = run('f19', { dil: 15 }); expect('f19 NOx gas 15% O2', r.e, '0.1105');
  r = run('f19', { fuel: 'bit', cu: 'so2', c: 200, basis: 'co2', dil: 12 }); expect('f19 SO2 coal CO2 basis', r.e, '0.4980'); expect('f19 Fc bituminous', r.f, '1800');
  r = run('f19', { fuel: 'oil', cu: 'mg', c: 50 }); expect('f19 mg/scm oil', r.e, '0.0335');
  expect('f19 O2 at air', run('f19', { dil: 20.9 }), null);
  // m2: EPA Method 2 Eq. 2-6/2-7/2-8 (Kp 85.49, 528 °R, 29.92 in. Hg), Method 3 Eq. 3-1, 13.6 from Method 5; expected values from an independent Python calculation (2026-12-09)
  r = run('m2'); expect('m2 vs', r.vs, '48.48'); expect('m2 dscfm', r.q, '22828'); expect('m2 m/s', r.vm, '14.78'); expect('m2 dscm/h', r.qm, '38784'); expect('m2 Ms', r.ms, '27.90'); expect('m2 Ps', r.ps, '29.883');
  r = run('m2', { mdm: 'calc', co2: 12, o2: 6, bws: 15, dp: 1.2, ts: 400, d: 60 }); expect('m2 combustion vs', r.vs, '79.28'); expect('m2 combustion dscfm', r.q, '48680'); expect('m2 combustion Ms', r.ms, '28.34');
  expect('m2 moisture 100%', run('m2', { bws: 100 }), null);
  // m4: EPA Method 4 Eq. 4-1 to 4-4 with K1-K4 from section 12.1; expected values from an independent Python calculation (2026-12-09)
  r = run('m4'); expect('m4 Bws %', r.b, '7.28'); expect('m4 Vwc', r.vwc, '2.1177'); expect('m4 Vwsg', r.vsg, '0.2357'); expect('m4 Vm(std)', r.vms, '29.988');
  r = run('m4', { u: 'si', w: 120, sg: 12, vmsi: 0.9, y: 0.99, pmsi: 760, tmsi: 20 }); expect('m4 metric Bws %', r.b, '16.49'); expect('m4 metric Vm(std)', r.vms, '0.891');
  expect('m4 zero meter volume', run('m4', { vmus: 0 }), null);
  // wd: US EPA Method 19 Eq. 19-4/19-5 (1 - Bws); independent arithmetic 100/0.88, 7/0.88 (2026-12-11)
  r = run('wd'); expect('wd dry conc', r.c2, '113.636'); expect('wd dry O2', r.o2c, '7.95'); expect('wd factor', r.f, '1.1364');
  r = run('wd', { dir: 'toWet', c: 113.636, o2: 7.9545 }); expect('wd back to wet', r.c2, '100.000'); expect('wd back O2', r.o2c, '7.00');
  r = run('wd', { o2: null }); expect('wd without O2', r.o2c, undefined);
  expect('wd moisture 100', run('wd', { bws: 100 }), null);
  // mix: 29 CFR 1910.1000(d)(2)(ii) worked example: 0.500 + 0.225 + 0.200 = 0.925 (2026-12-11)
  r = run('mix'); expect('mix OSHA example Em', r.em, '0.925'); expect('mix pct', r.pct, '92.5'); expect('mix n', r.n, '3'); expect('mix top', r.top, '0.500');
  r = run('mix', { c4: 100, l4: 400 }); expect('mix four substances', r.em, '1.175');
  expect('mix conc without limit', run('mix', { c4: 5 }), null);
  expect('mix zero limit', run('mix', { l1: 0 }), null);
  // sat: NIOSH NPG toluene VP 21 mmHg; independent arithmetic 21/760 (2026-12-12)
  r = run('sat'); expect('sat ppm', r.ppm, '27632'); expect('sat pct', r.pct, '2.76'); expect('sat x LEL', r.xlel, '2.51'); expect('sat x limit', r.xlim, '276.3');
  r = run('sat', { unit: 'kPa', pv: 2.7998 }); expect('sat kPa ppm', r.ppm, '27632');
  r = run('sat', { pt: 380 }); expect('sat half pressure', r.ppm, '55263');
  r = run('sat', { lel: null, lim: null }); expect('sat without LEL', r.xlel, undefined);
  expect('sat vapor pressure above total', run('sat', { pv: 800 }), null);
  // dist: inverse distance law, 20 log10(r2/r1); independent arithmetic (2026-12-13)
  r = run('dist'); expect('dist 90dB 1m->8m', r.l2, '71.94'); expect('dist drop', r.drop, '-18.06');
  r = run('dist', { r2: 2 }); expect('dist doubling', r.l2, '83.98'); expect('dist doubling drop', r.drop, '-6.02');
  r = run('dist', { r2: 10 }); expect('dist decade', r.l2, '70.00');
  r = run('dist', { r2: 0.5 }); expect('dist half distance', r.l2, '96.02');
  r = run('dist', { mode: 'dist' }); expect('dist target 85', r.r2, '1.78');
  r = run('dist', { mode: 'dist', lt: 70, r1: 2 }); expect('dist target 70 from 2 m', r.r2, '20.00');
  expect('dist zero distance', run('dist', { r2: 0 }), null);
  // bg: energy subtraction, independent arithmetic (2026-12-14)
  r = run('bg'); expect('bg 80/70', r.ls, '79.54'); expect('bg 80/70 corr', r.corr, '-0.46'); expect('bg diff', r.diff, '10.00');
  r = run('bg', { lt: 85, lb: 79 }); expect('bg 85/79', r.ls, '83.74'); expect('bg 85/79 corr', r.corr, '-1.26');
  r = run('bg', { lt: 80, lb: 77 }); expect('bg 80/77', r.ls, '76.98');
  r = run('bg', { lt: 75, lb: 60 }); expect('bg 75/60', r.ls, '74.86');
  expect('bg equal levels', run('bg', { lt: 70, lb: 70 }), null);
  expect('bg background higher', run('bg', { lt: 60, lb: 70 }), null);
  // swl: Lp = Lw - 10 log10(S/1 m2), S = 2 pi r2 or 4 pi r2; independent arithmetic (2026-12-15)
  r = run('swl'); expect('swl hemi 3 m', r.lp, '82.48'); expect('swl hemi area', r.area, '56.55'); expect('swl hemi corr', r.corr, '17.52');
  r = run('swl', { sf: 'sph' }); expect('swl sphere 3 m', r.lp, '79.47'); expect('swl sphere area', r.area, '113.10');
  r = run('swl', { r: 1 }); expect('swl hemi 1 m', r.lp, '92.02');
  r = run('swl', { sf: 'sph', r: 10 }); expect('swl sphere 10 m', r.lp, '69.01');
  r = run('swl', { sf: 'sph', r: 0.2821 }); expect('swl sphere 0.2821 m equals Lw', r.lp, '100.00');
  r = run('swl', { mode: 'lw', lv: 80, r: 5 }); expect('swl Lw from Lp', r.lw, '101.96'); expect('swl area 5 m', r.area, '157.08');
  expect('swl zero distance', run('swl', { r: 0 }), null);
  // gabs: absolute = gauge + atm; 1 psi = 6.894757293 kPa; independent Python arithmetic (2026-12-18)
  r = run('gabs'); expect('gabs 30 psig -> kPag', r.kpag, '206.84'); expect('gabs 30 psig -> kPa abs', r.kpaa, '308.17'); expect('gabs 30 psig -> psia', r.psia, '44.696'); expect('gabs bara', r.bara, '3.0817');
  r = run('gabs', { unit: 'kpa', val: 100, atm: 101 }); expect('gabs 100 kPag at 101 kPa -> kPa abs', r.kpaa, '201.00'); expect('gabs 100 kPag at 101 kPa -> bara', r.bara, '2.0100');
  r = run('gabs', { from: 'abs', val: 14.7 }); expect('gabs 14.7 psia -> psig', r.psig, '0.004'); expect('gabs 14.7 psia -> kPag', r.kpag, '0.03');
  r = run('gabs', { unit: 'bar', val: 5, atm: 95 }); expect('gabs 5 barg at 95 kPa -> kPa abs', r.kpaa, '595.00'); expect('gabs 5 barg at 95 kPa -> psia', r.psia, '86.297');
  r = run('gabs', { from: 'abs', unit: 'kpa', val: 50 }); expect('gabs 50 kPa abs -> kPag', r.kpag, '-51.33'); expect('gabs 50 kPa abs -> psig', r.psig, '-7.444');
  expect('gabs below absolute zero', run('gabs', { from: 'gauge', unit: 'kpa', val: -200 }), null);
  // trir: cases * 200000 / hours; independent Python arithmetic (2026-12-19)
  r = run('trir'); expect('trir 3 cases 400k h', r.rate, '1.50'); expect('trir fte', r.fte, '200.0'); expect('trir vs 2.3', r.vs, '65.2'); expect('trir expected cases', r.exp, '4.60');
  r = run('trir', { cases: 12, hours: 1000000 }); expect('trir 12 cases 1M h', r.rate, '2.40');
  r = run('trir', { cases: 5, hours: 250000 }); expect('trir 5 cases 250k h', r.rate, '4.00'); expect('trir 5 cases vs', r.vs, '173.9');
  expect('trir zero cases', run('trir', { cases: 0 }).rate, '0.00');
  expect('trir zero hours', run('trir', { hours: 0 }), null);
  // wbgt: NIOSH 2016-106 formulas (outdoor 0.7/0.2/0.1, indoor 0.7/0.3); flag bands per Wikipedia/NIOSH Table 8-1; independent arithmetic (2026-12-20)
  r = run('wbgt'); expect('wbgt outdoor C', r.wbgt, '28.7'); expect('wbgt outdoor C flag', r.flag, 'Green (low)');
  r = run('wbgt', { mode: 'in' }); expect('wbgt indoor C', r.wbgt, '29.5'); expect('wbgt indoor C flag', r.flag, 'Yellow (moderate)');
  r = run('wbgt', { unit: 'f', tw: 77, tg: 104, td: 90 }); expect('wbgt outdoor F', r.wbgt, '83.7'); expect('wbgt outdoor F flag', r.flag, 'Green (low)');
  r = run('wbgt', { mode: 'in', unit: 'f', tw: 80, tg: 110 }); expect('wbgt indoor F', r.wbgt, '89.0'); expect('wbgt indoor F flag', r.flag, 'Red (severe)');
  r = run('wbgt', { tw: 30, tg: 45, td: 38 }); expect('wbgt extreme', r.wbgt, '33.8'); expect('wbgt extreme flag', r.flag, 'Black (extreme)');
  r = run('wbgt', { tw: 20, tg: 25, td: 25 }); expect('wbgt low', r.wbgt, '21.5'); expect('wbgt low flag', r.flag, 'White (below the low band)');
  // nrr: derating per Wikipedia (OSHA half; NIOSH 25/50/70 %); dual +5 dB on the higher NRR; independent arithmetic (2026-12-21)
  r = run('nrr'); expect('nrr osha att', r.att, '12.50'); expect('nrr osha prot', r.prot, '82.50'); expect('nrr osha margin', r.margin, '2.50');
  r = run('nrr', { type: 'muff' }); expect('nrr muff att', r.att, '18.75'); expect('nrr muff prot', r.prot, '76.25');
  r = run('nrr', { type: 'form' }); expect('nrr formable att', r.att, '12.50');
  r = run('nrr', { type: 'pre' }); expect('nrr pre-formed att', r.att, '7.50'); expect('nrr pre-formed prot', r.prot, '87.50'); expect('nrr pre-formed margin', r.margin, '-2.50');
  r = run('nrr', { type: 'muff', nrr2: 20 }); expect('nrr dual base', r.base, '30.0'); expect('nrr dual att', r.att, '22.50'); expect('nrr dual prot', r.prot, '72.50');
  expect('nrr negative nrr', run('nrr', { nrr: -1 }), null);
  // hsl: NIOSH 2016-106 RAL = 59.9 - 14.1 log10 M, REL = 56.7 - 11.5 log10 M (+ clothing -2/-4 C); independent Python arithmetic (2026-12-22)
  r = run('hsl'); expect('hsl REL 300 W', r.rel, '28.2'); expect('hsl RAL 300 W', r.ral, '25.0'); expect('hsl REL margin', r.relm, '1.2'); expect('hsl RAL margin', r.ralm, '-2.0'); expect('hsl REL F', r.relf, '82.8');
  r = run('hsl', { m: 180 }); expect('hsl REL 180 W', r.rel, '30.8'); expect('hsl RAL 180 W', r.ral, '28.1');
  r = run('hsl', { m: 500 }); expect('hsl REL 500 W', r.rel, '25.7'); expect('hsl RAL 500 W', r.ral, '21.8');
  r = run('hsl', { clo: '2' }); expect('hsl REL two-layer', r.rel, '26.2'); expect('hsl RAL two-layer', r.ral, '23.0');
  r = run('hsl', { clo: '4' }); expect('hsl REL impermeable', r.rel, '24.2'); expect('hsl RAL impermeable', r.ral, '21.0');
  expect('hsl zero metabolic rate', run('hsl', { m: 0 }), null);
  // hi: Rothfusz regression with the Wikipedia coefficients; expected values from independent Python evaluation (2026-12-23); worked example 96 F, 65% = 121 F is in the source
  r = run('hi'); expect('hi 96F 65%', r.hi, '121.0'); expect('hi 96F in C', r.alt, '49.5'); expect('hi 96F category', r.cat, 'Danger'); expect('hi fit inside', r.fit, 'Inside (80 °F and 40% or more)');
  r = run('hi', { t: 90, rh: 70 }); expect('hi 90F 70%', r.hi, '105.9'); expect('hi 90F category', r.cat, 'Danger');
  r = run('hi', { t: 100, rh: 50 }); expect('hi 100F 50%', r.hi, '118.3');
  r = run('hi', { unit: 'c', t: 32, rh: 70 }); expect('hi 32C 70%', r.hi, '40.4'); expect('hi 32C in F', r.alt, '104.7'); expect('hi 32C category', r.cat, 'Extreme caution');
  r = run('hi', { unit: 'c', t: 40, rh: 50 }); expect('hi 40C 50%', r.hi, '54.8'); expect('hi 40C category', r.cat, 'Extreme danger');
  r = run('hi', { t: 82, rh: 45 }); expect('hi 82F 45%', r.hi, '82.1'); expect('hi 82F category', r.cat, 'Caution');
  r = run('hi', { t: 75, rh: 30 }); expect('hi outside fit range', r.fit, 'Outside: treat as a rough estimate');
  expect('hi humidity above 100', run('hi', { rh: 120 }), null);
  // rnle: NIOSH 94-110 formulas; expected values from independent Python evaluation (2026-12-24). The manual worksheet gives 16.3 lb and 14.5 lb for Example 1 because it rounds each multiplier to two decimals; exact formulas give 16.0 and 14.3.
  r = run('rnle', { unit: 'u', l: 44, h: 23, vv: 15, d: 48, a: 0, fm: 1, cp: 'fair' }); expect('rnle ex1 origin RWL', r.rwl, '16.0'); expect('rnle ex1 origin LI', r.li, '2.74'); expect('rnle ex1 CM', r.cm, '0.95'); expect('rnle ex1 HM', r.hm, '0.43'); expect('rnle ex1 AM', r.am, '1.00');
  r = run('rnle', { unit: 'u', l: 44, h: 23, vv: 63, d: 48, a: 0, fm: 1, cp: 'fair' }); expect('rnle ex1 destination RWL', r.rwl, '14.3'); expect('rnle ex1 destination LI', r.li, '3.08'); expect('rnle ex1 destination CM', r.cm, '1.00');
  r = run('rnle', { unit: 'm', l: 23, h: 25, vv: 75, d: 25, a: 0, fm: 1, cp: 'good' }); expect('rnle ideal lift RWL', r.rwl, '23.0'); expect('rnle ideal lift LI', r.li, '1.00');
  r = run('rnle', { unit: 'm', l: 20, h: 40, vv: 30, d: 50, a: 30, fm: 0.88, cp: 'poor' }); expect('rnle metric RWL', r.rwl, '8.1'); expect('rnle metric LI', r.li, '2.47'); expect('rnle metric AM', r.am, '0.90'); expect('rnle metric DM', r.dm, '0.91'); expect('rnle metric CM', r.cm, '0.90');
  r = run('rnle'); expect('rnle default RWL', r.rwl, '13.9'); expect('rnle default LI', r.li, '1.08'); expect('rnle default HM', r.hm, '0.71');
  r = run('rnle', { unit: 'u', l: 20, h: 30, vv: 10, d: 10, a: 0, fm: 1, cp: 'fair' }); expect('rnle H above 25 in RWL', r.rwl, '0.0'); expect('rnle H above 25 in LI', r.li, 'not defined (RWL is zero)');
  r = run('rnle', { a: 140 }); expect('rnle asymmetry above 135', r.rwl, '0.0');
  expect('rnle zero load', run('rnle', { l: 0 }), null);
  // muc: MUC = APF x limit, required APF = concentration / limit; expected values by independent arithmetic (2026-12-25)
  r = run('muc'); expect('muc default required APF', r.req, '5.0'); expect('muc default MUC', r.muc, '50.0'); expect('muc default verdict', r.ok, 'Yes, the APF covers this concentration');
  r = run('muc', { c: 600, lim: 10, apf: '50' }); expect('muc 600/10 required', r.req, '60.0'); expect('muc 600/10 APF 50 MUC', r.muc, '500.0'); expect('muc 600/10 APF 50 verdict', r.ok, 'No, a higher APF is needed');
  r = run('muc', { c: 600, lim: 10, apf: '1000' }); expect('muc 600/10 APF 1000 MUC', r.muc, '10000.0'); expect('muc 600/10 APF 1000 verdict', r.ok, 'Yes, the APF covers this concentration');
  r = run('muc', { c: 4, lim: 0.5, apf: '20' }); expect('muc 4/0.5 required', r.req, '8.0'); expect('muc 4/0.5 APF 20 MUC', r.muc, '10.0');
  r = run('muc', { c: 50, lim: 5, apf: '10' }); expect('muc equal to MUC verdict', r.ok, 'Yes, the APF covers this concentration');
  expect('muc zero limit', run('muc', { lim: 0 }), null);
  // fall: clearance = free fall + deceleration + stretch + margin (arithmetic); limits 6 ft, 3.5 ft from 29 CFR 1910.140(d) via eCFR (opened 2026-12-26)
  r = run('fall'); expect('fall default required', r.req, '12.50'); expect('fall default left', r.left, '2.50'); expect('fall default verdict', r.ok, 'Yes, the available clearance is enough'); expect('fall default free fall check', r.ffc, 'Within the limit of 6 ft'); expect('fall default decel check', r.dc, 'Within the limit of 3.5 ft');
  r = run('fall', { av: 10 }); expect('fall short clearance left', r.left, '-2.50'); expect('fall short clearance verdict', r.ok, 'No, the available clearance is too small');
  r = run('fall', { ff: 2 }); expect('fall 2 ft free fall required', r.req, '8.50');
  r = run('fall', { ff: 8, dec: 4 }); expect('fall above limits required', r.req, '15.00'); expect('fall above free fall limit', r.ffc, 'Above the limit of 6 ft'); expect('fall above decel limit', r.dc, 'Above the limit of 3.5 ft');
  r = run('fall', { unit: 'm', ff: 1.8, dec: 1.1, st: 0.3, mg: 0.6, av: 5 }); expect('fall metric required', r.req, '3.80'); expect('fall metric left', r.left, '1.20'); expect('fall metric free fall check', r.ffc, 'Within the limit of 1.8 m'); expect('fall metric decel check', r.dc, 'Within the limit of 1.1 m');
  expect('fall negative input', run('fall', { st: -1 }), null);
  // daw: 29 CFR 1904.7(b)(3) (eCFR, opened 2026-12-27): days counted from the day after the injury, calendar days, 180 cap; expected values from independent Python date arithmetic
  r = run('daw'); expect('daw default days', r.days, '9'); expect('daw default recorded', r.rec, '9'); expect('daw default case type', r.cat, 'Days-away case');
  r = run('daw', { iy: 2026, im: 1, id: 1, ry: 2026, rm: 1, rd: 5 }); expect('daw 1 Jan to 5 Jan', r.days, '3');
  r = run('daw', { iy: 2026, im: 1, id: 1, ry: 2026, rm: 1, rd: 2 }); expect('daw next day return', r.days, '0'); expect('daw next day case type', r.cat, 'No calendar day away: not a days-away case');
  r = run('daw', { iy: 2026, im: 1, id: 1, ry: 2026, rm: 7, rd: 1 }); expect('daw exactly 180', r.days, '180'); expect('daw exactly 180 recorded', r.rec, '180'); expect('daw exactly 180 type', r.cat, 'Days-away case');
  r = run('daw', { iy: 2026, im: 1, id: 1, ry: 2026, rm: 7, rd: 31 }); expect('daw over cap days', r.days, '210'); expect('daw over cap recorded', r.rec, '180'); expect('daw over cap type', r.cat, 'Days-away case, count capped at 180');
  r = run('daw', { iy: 2028, im: 2, id: 27, ry: 2028, rm: 3, rd: 2 }); expect('daw leap year', r.days, '3');
  r = run('daw', { iy: 2026, im: 12, id: 30, ry: 2027, rm: 1, rd: 3 }); expect('daw across new year', r.days, '3');
  expect('daw return before injury', run('daw', { ry: 2026, rm: 3, rd: 1 }), null); expect('daw invalid date', run('daw', { im: 2, id: 30 }), null);
  // lad: 29 CFR 1926.1053(b)(5) one quarter (one eighth wood job-made) of working length, (b)(1) 3 ft above landing (eCFR, opened 2026-12-28); expected values from independent Python trigonometry
  r = run('lad'); expect('lad default base distance', r.sb, '3.10'); expect('lad default working length', r.wl, '12.39'); expect('lad default angle', r.ang, '75.5'); expect('lad default shortest ladder', r.min, '15.39');
  r = run('lad', { type: 'wood' }); expect('lad wood base', r.sb, '1.51'); expect('lad wood working length', r.wl, '12.09'); expect('lad wood angle', r.ang, '82.8'); expect('lad wood ladder', r.min, '15.09');
  r = run('lad', { unit: 'm', h: 3.6 }); expect('lad metric base', r.sb, '0.93'); expect('lad metric working length', r.wl, '3.72'); expect('lad metric ladder', r.min, '4.62');
  r = run('lad', { h: 20 }); expect('lad 20 ft base', r.sb, '5.16'); expect('lad 20 ft working length', r.wl, '20.66');
  expect('lad zero height', run('lad', { h: 0 }), null);
  // lux: Table D-3 minimum foot-candles from 29 CFR 1926.56 via eCFR (opened 2026-12-29); lumen method and 1 fc = 10.7639 lux are definitions; expected values from independent Python arithmetic
  r = run('lux'); expect('lux default fc', r.fc, '5'); expect('lux default lux', r.lx, '53.8'); expect('lux default lumens', r.tot, '20833'); expect('lux default fixtures', r.n, '3'); expect('lux default delivered', r.dl, '7.20');
  r = run('lux', { type: 'aid', a: 400 }); expect('lux first aid lumens', r.tot, '25000'); expect('lux first aid fixtures', r.n, '3'); expect('lux first aid delivered', r.dl, '36.00');
  r = run('lux', { unit: 'm', type: 'shp', a: 100 }); expect('lux metric lumens', r.tot, '22425'); expect('lux metric fixtures', r.n, '3'); expect('lux metric delivered', r.dl, '144.0');
  r = run('lux', { type: 'civ', a: 5000, lm: 8000, cu: 0.5, llf: 0.7 }); expect('lux excavation lumens', r.tot, '42857'); expect('lux excavation fixtures', r.n, '6'); expect('lux excavation delivered', r.dl, '3.36');
  r = run('lux', { type: 'thd' }); expect('lux tunnel heading fc', r.fc, '10');
  expect('lux zero utilization', run('lux', { cu: 0 }), null); expect('lux utilization above one', run('lux', { cu: 1.2 }), null);
  // gen: 40 CFR 262.13 Table 1 (eCFR, opened 2026-12-30); lb to kg factor 0.45359237 is the exact definition; expected values from independent reading of the table
  r = run('gen'); expect('gen default category', r.cat, 'Small quantity generator (SQG)'); expect('gen default counted non-acute', r.nn, '400.0'); expect('gen default reason', r.why, 'Non-acute hazardous waste above 100 kg and below 1,000 kg');
  r = run('gen', { na: 100, nx: 0 }); expect('gen exactly 100 kg is very small', r.cat, 'Very small quantity generator (VSQG)'); expect('gen very small reason', r.why, 'All quantities within the very small quantity limits');
  r = run('gen', { na: 100.5, nx: 0 }); expect('gen 100.5 kg is small', r.cat, 'Small quantity generator (SQG)');
  r = run('gen', { na: 1000, nx: 0 }); expect('gen exactly 1000 kg is large', r.cat, 'Large quantity generator (LQG)'); expect('gen large reason', r.why, 'Non-acute hazardous waste of 1,000 kg or more in the month');
  r = run('gen', { na: 999.9, nx: 0 }); expect('gen 999.9 kg is small', r.cat, 'Small quantity generator (SQG)');
  r = run('gen', { na: 0, nx: 0, ac: 1 }); expect('gen acute exactly 1 kg is very small', r.cat, 'Very small quantity generator (VSQG)');
  r = run('gen', { na: 0, nx: 0, ac: 1.2 }); expect('gen acute 1.2 kg is large', r.cat, 'Large quantity generator (LQG)'); expect('gen acute reason', r.why, 'Acute hazardous waste above 1 kg in the month');
  r = run('gen', { na: 0, nx: 0, rs: 100 }); expect('gen residues 100 kg is very small', r.cat, 'Very small quantity generator (VSQG)');
  r = run('gen', { na: 0, nx: 0, rs: 101 }); expect('gen residues 101 kg is large', r.cat, 'Large quantity generator (LQG)'); expect('gen residue reason', r.why, 'Acute cleanup residues above 100 kg in the month');
  r = run('gen', { unit: 'lb', na: 220, nx: 0 }); expect('gen 220 lb is very small', r.cat, 'Very small quantity generator (VSQG)'); expect('gen 220 lb in kg', r.nn, '99.8');
  r = run('gen', { unit: 'lb', na: 221, nx: 0 }); expect('gen 221 lb is small', r.cat, 'Small quantity generator (SQG)'); expect('gen 221 lb in kg', r.nn, '100.2');
  r = run('gen', { unit: 'lb', na: 0, nx: 0, ac: 2.5 }); expect('gen 2.5 lb acute is large', r.cat, 'Large quantity generator (LQG)');
  r = run('gen', { na: 1500, nx: 600 }); expect('gen exempt brings large down to small', r.cat, 'Small quantity generator (SQG)');
  expect('gen exempt above generated', run('gen', { na: 10, nx: 20 }), null); expect('gen negative', run('gen', { na: -1 }), null);
  // acc: 40 CFR 262.16(b)(c) 180 and 270 days, 262.17(a) 90 days (eCFR, opened 2026-12-31); expected dates from independent Python date arithmetic with the start date as day zero
  r = run('acc'); expect('acc default limit', r.lim, '180'); expect('acc default deadline', r.dead, '2026-07-09'); expect('acc default days left', r.left, '111'); expect('acc default status', r.st, 'Within the time limit');
  r = run('acc', { cat: 'sqg', far: 'yes' }); expect('acc 270 days limit', r.lim, '270'); expect('acc 270 days deadline', r.dead, '2026-10-07');
  r = run('acc', { cat: 'lqg', sy: 2026, sm: 1, sd: 1, cy: 2026, cm: 4, cd: 1 }); expect('acc lqg limit', r.lim, '90'); expect('acc lqg deadline', r.dead, '2026-04-01'); expect('acc lqg last day left', r.left, '0'); expect('acc lqg last day status', r.st, 'Within the time limit');
  r = run('acc', { cat: 'lqg', sy: 2026, sm: 1, sd: 1, cy: 2026, cm: 4, cd: 2 }); expect('acc lqg one day over', r.left, '-1'); expect('acc lqg over status', r.st, 'Over the time limit');
  r = run('acc', { cat: 'lqg', sy: 2028, sm: 1, sd: 1, cy: 2028, cm: 1, cd: 2 }); expect('acc leap year deadline', r.dead, '2028-03-31');
  r = run('acc', { cat: 'lqg', sy: 2026, sm: 12, sd: 1, cy: 2026, cm: 12, cd: 2 }); expect('acc across new year deadline', r.dead, '2027-03-01');
  expect('acc check before start', run('acc', { cy: 2025, cm: 12, cd: 31 }), null); expect('acc invalid date', run('acc', { sm: 2, sd: 30 }), null);
  // osr: 29 CFR 1904.39(a)(1)(2) 8 h and 24 h, (b)(6) 30 days and 24 h windows, (b)(7)(8) clock starts on knowledge (eCFR, opened 2027-01-01); expected times from independent Python datetime arithmetic
  r = run('osr'); expect('osr default limit', r.lim, '8'); expect('osr default fatality deadline', r.dead, '2027-01-04 22:30'); expect('osr default status', r.st, 'Yes, report it');
  r = run('osr', { ev: 'inj' }); expect('osr injury limit', r.lim, '24'); expect('osr injury deadline', r.dead, '2027-01-05 14:30');
  r = run('osr', { h: 20, n: 0 }); expect('osr fatality crosses midnight', r.dead, '2027-01-05 04:00');
  r = run('osr', { ev: 'inj', y: 2028, m: 2, d: 28, h: 23, n: 59 }); expect('osr leap day', r.dead, '2028-02-29 23:59');
  r = run('osr', { y: 2026, m: 12, d: 31, h: 22, n: 15 }); expect('osr across new year', r.dead, '2027-01-01 06:15');
  r = run('osr', { gap: 720 }); expect('osr death at 30 days', r.st, 'Yes, report it'); r = run('osr', { gap: 800 }); expect('osr death after 30 days', r.st, 'No, record it but do not report');
  r = run('osr', { ev: 'inj', gap: 24 }); expect('osr injury at 24 hours', r.st, 'Yes, report it'); r = run('osr', { ev: 'inj', gap: 25 }); expect('osr injury after 24 hours', r.st, 'No, record it but do not report');
  expect('osr invalid hour', run('osr', { h: 24 }), null); expect('osr invalid date', run('osr', { m: 2, d: 30 }), null);
  // o3a: 29 CFR 1904.32(b)(6) Feb 1 and Apr 30, 1904.41(c) Mar 2 (its own example: 2023 forms, March 2, 2024), 1904.33(a) five years after year end (eCFR, opened 2027-01-02)
  r = run('o3a'); expect('o3a post date', r.post, '2027-02-01'); expect('o3a keep until', r.keep, '2027-04-30'); expect('o3a submit date', r.subm, '2027-03-02'); expect('o3a retain through', r.ret, '2031-12-31');
  r = run('o3a', { y: 2023 }); expect('o3a source example submit', r.subm, '2024-03-02'); expect('o3a 2023 retain', r.ret, '2028-12-31');
  r = run('o3a', { sub: 'no' }); expect('o3a not submitting', r.subm, 'Not required unless OSHA notifies you');
  expect('o3a bad year', run('o3a', { y: 2026.5 }), null);
  // btu: CFH = MMBtu/h * 1e6 / HV; 1 MMscfd = 1e6/24 CFH; independent arithmetic (2026-12-17)
  r = run('btu'); expect('btu 10 MMBtu/h', r.cfh, '10000.0'); expect('btu 10 MMBtu/h MMscfd', r.mmscfd, '0.2400'); expect('btu per day', r.mmbtud, '240.00');
  r = run('btu', { hv: 1037 }); expect('btu hv 1037', r.cfh, '9643.2');
  r = run('btu', { from: 'cfh', val: 5000 }); expect('btu 5000 cfh', r.mmbtuh, '5.000');
  r = run('btu', { from: 'mmscfd', val: 1 }); expect('btu 1 mmscfd cfh', r.cfh, '41666.7'); expect('btu 1 mmscfd mmbtu/h', r.mmbtuh, '41.667'); expect('btu 1 mmscfd per day', r.mmbtud, '1000.00');
  expect('btu zero heating value', run('btu', { hv: 0 }), null);
  // ndose: OSHA 1910.95 App. A; Table G-16a reference durations and Table A-1 (91 % -> 89.3 dBA) as independent checks (2026-12-09)
  r = run('ndose'); expect('ndose dose 92/85', r.d, '91.0'); expect('ndose TWA 92/85 (Table A-1: 91% -> 89.3)', r.twa, '89.3');
  r = run('ndose', { l1: 95, h1: 8, l2: null, h2: null }); expect('ndose 95 dBA 8 h', r.d, '200.0'); expect('ndose TWA 95', r.twa, '95.0');
  r = run('ndose', { l1: 85, h1: 8, l2: null, h2: null }); expect('ndose 85 dBA 8 h = 50%', r.d, '50.0'); expect('ndose TWA 85', r.twa, '85.0');
  r = run('ndose', { l1: 101, h1: 1.7, l2: null, h2: null }); expect('ndose Table G-16a 101 dBA 1.7 h', r.d, '97.6');
  r = run('ndose', { l3: 75, h3: 1 }); expect('ndose below 80 not counted', r.d, '91.0'); expect('ndose skipped hours', r.skip, '1.00');
  expect('ndose level without hours', run('ndose', { l3: 90 }), null);
  // iso/pmc: EPA Method 5 Eq. 5-1, 5-2, 5-3, 5-6, 5-7 (K1 17.64, K2 0.04706, K3 0.0154, K4 0.002669, 2288.4 gr/ft3 -> mg/m3, 1.429e-4 lb/gr), read from the PDF pages 20-22;
  // expected values from an independent Python calculation, which also gave Eq. 5-7 = Eq. 5-8 (K5 0.09450) within rounding (2026-12-10)
  r = run('iso'); expect('iso I', r.i, '94.77'); expect('iso Vm(std)', r.vms, '72.588'); expect('iso Vw(std)', r.vws, '5.647'); expect('iso Bws', r.b, '7.22');
  r = run('iso', { vm: 60, y: 1, dh: 1, tm: 70, vlc: 60, theta: 96, ts: 250, vs: 60, ps: 29.9, dn: 0.3 }); expect('iso I run 2', r.i, '49.77'); expect('iso Vm(std) run 2', r.vms, '59.897');
  expect('iso zero velocity', run('iso', { vs: 0 }), null);
  r = run('pmc'); expect('pmc gr/dscf', r.c, '0.00509'); expect('pmc mg/dscm', r.mg, '11.65'); expect('pmc lb/h', r.lbh, '1.00'); expect('pmc Vm(std)', r.vms, '72.588');
  r = run('pmc', { mn: 10, vm: 30, y: 1, dh: 1, tm: 70, q: 10000 }); expect('pmc run 2 gr/dscf', r.c, '0.00514'); expect('pmc run 2 mg/dscm', r.mg, '11.77'); expect('pmc run 2 lb/h', r.lbh, '0.44');
  expect('pmc no flow gives no lb/h', run('pmc', { q: null }).lbh, undefined);

  // verdicts (2026-12-22): thresholds from Method 5 12.11.3, Method 2 6.2, 29 CFR 1910.146(b), 1910.95(c)(1), 1910.1000(a)(1), (d)(2)(i)
  expect('J iso default 94.77 %', judged('iso'), 'pass,leak');
  expect('J iso low', judged('iso', { vs: 60 }), 'low,leak');
  expect('J iso high', judged('iso', { vs: 38 }), 'high,leak');
  expect('J pmc no limit', judged('pmc'), 'nolim,iso,o2');
  expect('J pmc under gr', judged('pmc', { lim: 0.01 }), 'under,iso,o2');
  expect('J pmc over mg', judged('pmc', { lim: 10, limu: 'mg' }), 'over,iso,o2');
  expect('J m4', judged('m4'), 'sat,leak,next');
  expect('J m2 ok', judged('m2'), 'dpok,next');
  expect('J m2 low dp', judged('m2', { dp: 0.03 }), 'lowdp,next');
  expect('J o2 default', judged('o2'), 'nolim,sens');
  expect('J o2 over', judged('o2', { lim: 50 }), 'over,sens');
  expect('J o2 high O2 sensitive', judged('o2', { meas: 17, lim: 200 }), 'under,senshi');
  expect('J f19 under', judged('f19', { lim: 0.05 }), 'under,fd');
  expect('J f19 co2', judged('f19', { basis: 'co2', dil: 10 }), 'nolim,fc');
  expect('J gas benzene 1 ppm = PEL', judged('gas'), 'lim,twaund');
  expect('J gas benzene 2 ppm', judged('gas', { val: 2 }), 'lim,twaover');
  expect('J gas H2S ceiling', judged('gas', { sub: 34.08, mw: 34.08, val: 25 }), 'lim,ceilover');
  expect('J gas custom', judged('gas', { sub: '', mw: 50 }), 'other');
  expect('J twa no limit', judged('twa'), 'nolim');
  expect('J twa half', judged('twa', { lim: 100 }), 'half');
  expect('J twa over', judged('twa', { lim: 50 }), 'over');
  expect('J twa under est', judged('twa', { lim: 1000, gap: 'avg' }), 'under,est');
  expect('J mix OSHA example', judged('mix'), 'under,top');
  expect('J mix over', judged('mix', { c1: 900 }), 'over,top');
  expect('J lel 10 % not above', judged('lel'), 'below,ox');
  expect('J lel 11 %', judged('lel', { val: 11 }), 'haz,ox');
  expect('J lel 100 %', judged('lel', { val: 100 }), 'flam,ox');
  expect('J sat toluene', judged('sat'), 'flam,lim');
  expect('J sat none', judged('sat', { lel: null, lim: null }), 'none');
  expect('J ndose 91 %', judged('ndose'), 'hcp');
  expect('J ndose 200 %', judged('ndose', { l1: 95, h1: 8, l2: null, h2: null }), 'over,hcp2');
  expect('J ndose 40 %', judged('ndose', { l1: 85, h1: 6, l2: null, h2: null }), 'under');
  expect('J rate no limit', judged('rate'), 'nolim,basis');
  expect('J rate over t/yr', judged('rate', { lim: 5 }), 'over,basis');
  expect('J rate under kg/h', judged('rate', { lim: 2, limu: 'kgh' }), 'under,basis');
}

// ---- helpers ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escSub = (s) => esc(s).replace(/&lt;(\/?)(sub|sup)&gt;/g, '<$1$2>'); // keep subscripts
const jsonForScript = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, '');
const abs = (p) => SITE.baseUrl + p;
const calcPath = (c, lang) => (lang === 'en' ? '/' : '/de/') + c.slug[lang] + '/';
const homePath = (lang) => (lang === 'en' ? '/' : '/de/');
const legalPath = (key, lang) => (lang === 'en' ? '/' : '/de/') + LEGAL[key].slug[lang] + '/';
const impressumPath = () => '/de/impressum/';
const calcById = (id) => CALCS.find((c) => c.id === id);

function defaultValues(c) {
  const v = {};
  for (const f of c.fields) v[f.id] = f.type === 'number' ? (f.def === '' ? null : f.def) : f.def;
  return v;
}

function rowsHtml(rows, c, lang) {
  if (!rows) return '<div class="line"><span class="k">—</span></div>';
  return rows.map((r) => {
    const label = r.t || (c.rows[r.k] && c.rows[r.k][lang]) || r.k;
    return `<div class="line${r.minor ? ' minor' : ''}"><span class="k">${esc(label)}</span><span class="v">${esc(r.v)}${r.u ? `<small> ${esc(r.u)}</small>` : ''}</span></div>`;
  }).join('');
}

// Verdict box: c.judge(v, R, F) returns [{tone, key, x}] or null; R maps row keys to the raw numbers (row.n).
// c.jt holds the texts per language; {name} is replaced by x.name. Texts are plain (no HTML).
function rowNumbers(rows) {
  const R = {};
  (rows || []).forEach((r) => { if (r.n !== undefined) R[r.k] = r.n; });
  return R;
}
function judgeHtml(c, lang, vals, rows, F) {
  if (!c.judge || !rows) return '';
  let items = null;
  try { items = c.judge(vals, rowNumbers(rows), F); } catch (e) { fail(`${c.id}: judge threw ${e.message}`); }
  if (!items || !items.length) return '';
  return items.map((it) => {
    const tpl = c.jt && c.jt[lang] && c.jt[lang][it.key];
    if (!tpl) { fail(`${c.id}/${lang}: verdict text "${it.key}" missing`); return ''; }
    const t = esc(tpl).replace(/\{(\w+)\}/g, (m, k) => {
      if (!it.x || !(k in it.x)) { fail(`${c.id}/${lang}: verdict "${it.key}" placeholder ${m} has no value`); return m; }
      return esc(it.x[k]);
    });
    return `<p class="j ${esc(it.tone)}">${t}</p>`;
  }).join('');
}

function fieldHtml(f, c, lang, vals) {
  const id = 'f-' + f.id;
  const hidden = f.showIf && String(vals[f.showIf[0]]) !== String(f.showIf[1]) ? ' hidden' : '';
  let ctl;
  if (f.type === 'select') {
    const opts = f.options.map((o) => `<option value="${esc(o.v)}"${String(o.v) === String(f.def) ? ' selected' : ''}>${esc(o.t[lang])}</option>`).join('');
    ctl = `<select id="${id}">${opts}</select>`;
  } else if (f.type === 'text') {
    ctl = `<input id="${id}" type="text" value="${esc(f.def)}" autocomplete="off">`;
  } else {
    ctl = `<input id="${id}" type="number" step="any" inputmode="decimal" value="${f.def === '' ? '' : esc(f.def)}">`;
  }
  return `<div class="f${f.span ? ' span' : ''}" id="w-${f.id}"${hidden}><label for="${id}">${esc(f.label[lang])}</label>${ctl}</div>`;
}

function clientScript(c, lang) {
  const fields = c.fields.map((f) => ({ id: f.id, type: f.type, showIf: f.showIf || null, sets: f.sets || null, resetSel: f.resetSel || null }));
  const rows = {};
  for (const [k, v] of Object.entries(c.rows)) rows[k] = v[lang];
  const judge = c.judge ? `var JUDGE=(${c.judge.toString()});
var JT=${jsonForScript(c.jt[lang])};
var jb=document.getElementById('jdg-b');
function renderJ(v,rows){if(!jb)return;jb.textContent='';if(!rows)return;
  var R={};rows.forEach(function(r){if(r.n!==undefined)R[r.k]=r.n;});
  var it=null;try{it=JUDGE(v,R,F);}catch(e){it=null;}
  if(!it)return;
  it.forEach(function(x){var t=(JT[x.key]||'').replace(/\\{(\\w+)\\}/g,function(m,k){return x.x&&(k in x.x)?x.x[k]:m;});
    jb.appendChild(node('p','j '+x.tone,t));});}` : 'function renderJ(){}';
  return `(function(){
var FIELDS=${jsonForScript(fields)};
var ROWS=${jsonForScript(rows)};
var F=(${F_FACTORY})(${JSON.stringify(UI[lang].locale.dec)},${JSON.stringify(UI[lang].locale.th)});
var COMPUTE=(${c.compute.toString()});
var out=document.getElementById('out');
function el(id){return document.getElementById('f-'+id)}
function val(f){var e=el(f.id);
  if(f.type==='number'){var x=parseFloat(e.value);return isNaN(x)?null:x;}
  if(f.type==='text')return e.value;
  var s=e.value,n=Number(s);return(s!==''&&!isNaN(n))?n:s;}
function node(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function render(rows){
  out.textContent='';
  if(!rows){out.appendChild(node('div','line')).appendChild(node('span','k','—'));return;}
  rows.forEach(function(r){
    var line=node('div','line'+(r.minor?' minor':''));
    line.appendChild(node('span','k',r.t||ROWS[r.k]||r.k));
    var v=node('span','v',r.v);
    if(r.u){v.appendChild(node('small','',' '+r.u));}
    line.appendChild(v);out.appendChild(line);});}
${judge}
function update(){
  FIELDS.forEach(function(f){if(f.showIf){document.getElementById('w-'+f.id).hidden=el(f.showIf[0]).value!==String(f.showIf[1]);}});
  var v={};FIELDS.forEach(function(f){v[f.id]=val(f);});
  var rows=null;try{rows=COMPUTE(v,F);}catch(e){rows=null;}
  render(rows);renderJ(v,rows);}
function openTo(h){if(!h||h.charAt(0)!=='#')return;var t=document.getElementById(h.slice(1));if(!t)return;
  var d=t.closest?t.closest('details'):null;while(d){d.open=true;d=d.parentElement?d.parentElement.closest('details'):null;}
  var inner=t.querySelector?t.querySelector(':scope>details'):null;if(inner)inner.open=true;}
window.addEventListener('hashchange',function(){openTo(location.hash);});openTo(location.hash);
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="#"]'):null;if(a)openTo(a.getAttribute('href'));});
FIELDS.forEach(function(f){
  var e=el(f.id);
  e.addEventListener(f.type==='select'?'change':'input',function(){
    if(f.sets&&e.value!==''){el(f.sets).value=e.value;}
    if(f.resetSel){el(f.resetSel).value='';}
    update();});});
update();
})();`;
}

// ---- layout ----
function layout({ lang, title, desc, path: pagePath, alts, body, script, noindex, side, crumb }) {
  const u = UI[lang];
  const altLinks = alts
    ? Object.entries(alts).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}">`).join('\n') +
      `\n<link rel="alternate" hreflang="x-default" href="${abs(alts.en)}">`
    : '';
  const switchLink = ENABLE_DE && alts && alts[lang === 'en' ? 'de' : 'en']
    ? `<a href="${alts[lang === 'en' ? 'de' : 'en']}" hreflang="${lang === 'en' ? 'de' : 'en'}" lang="${lang === 'en' ? 'de' : 'en'}">${esc(u.switchTo)}</a>` : '';
  const footLinks = [
    `<a href="${legalPath('about', lang)}">${esc(u.about)}</a>`,
    `<a href="${legalPath('methodology', lang)}">${esc(u.methodology)}</a>`,
    `<a href="${legalPath('privacy', lang)}">${esc(u.privacy)}</a>`,
    lang === 'de' ? `<a href="${impressumPath()}">${esc(u.impressum)}</a>` : '',
  ].filter(Boolean).join(' · ');
  return `<!doctype html>
<html lang="${u.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(pagePath)}">
${SITE.adsenseClient ? `<meta name="google-adsense-account" content="${esc(SITE.adsenseClient)}">` : ''}
${altLinks}
${noindex ? '<meta name="robots" content="noindex">' : ''}
${crumb ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: SITE.name, item: abs(homePath(lang)) }, { '@type': 'ListItem', position: 2, name: crumb, item: abs(pagePath) }] }).replace(/</g, '\\u003c')}</script>` : ''}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(pagePath)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="skip" href="#main">${esc(u.skip)}</a>
<header class="top"><div class="wrap bar">
${side ? `<button type="button" class="menu-btn" id="menu-btn" aria-controls="side" aria-expanded="false"><span aria-hidden="true">☰</span> ${esc(u.menu)}</button>` : ''}
<a class="brand" href="${homePath(lang)}">calc<b>ehs</b></a>
<nav aria-label="Main"><a href="${homePath(lang)}#calculators">${esc(u.allCalcs)}</a> ${switchLink}</nav>
</div></header>
${side ? `<div class="wrap shell">
<main id="main" class="content">
${body}
</main>
${side}
</div>` : `<main id="main" class="wrap">
${body}
</main>`}
<footer class="foot"><div class="wrap">
<p>${esc(u.disclaimer)}</p>
<p>${footLinks} · © ${new Date().getFullYear()} ${esc(SITE.name)}</p>
</div></footer>
${script || side ? `<script>${[script, side ? SIDE_SCRIPT : ''].filter(Boolean).join('\n')}</script>` : ''}
</body>
</html>
`;
}

// ---- pages ----
// ---- sidebar: search, calculators by group, and (on calculator pages) the page's sections ----
const SIDE_SCRIPT = `(function(){var b=document.getElementById('menu-btn'),sd=document.getElementById('side'),bd=document.getElementById('backdrop'),cl=document.getElementById('side-close');
function setOpen(o){document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);bd.hidden=!o;if(o){var f=sd.querySelector('input');}else b.focus();}
if(b&&sd){b.addEventListener('click',function(){setOpen(!document.body.classList.contains('menu-open'));});bd.addEventListener('click',function(){setOpen(false);});cl.addEventListener('click',function(){setOpen(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('menu-open'))setOpen(false);});
sd.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.toc a');if(a)setOpen(false);});}
var q=document.getElementById('side-q');if(!q)return;var none=document.getElementById('side-none');
q.addEventListener('input',function(){var t=q.value.trim().toLowerCase(),any=false;
document.querySelectorAll('.side details').forEach(function(d){var hit=0;d.querySelectorAll('li').forEach(function(li){var ok=!t||li.textContent.toLowerCase().indexOf(t)>=0;li.hidden=!ok;if(ok)hit++;});
d.hidden=t&&!hit;if(t&&hit)d.open=true;if(hit)any=true;});none.hidden=any||!t;});})();`;

function sidebar(lang, current, toc) {
  const u = UI[lang];
  const groups = GROUPS.map((g) => {
    const open = !current || g.ids.includes(current) ? ' open' : '';
    const items = g.ids.map((id) => {
      const c = calcById(id);
      const cur = id === current ? ' aria-current="page"' : '';
      return `<li><a href="${calcPath(c, lang)}"${cur}>${esc(c.nav[lang])}</a></li>`;
    }).join('');
    return `<details${open}><summary>${esc(g.name[lang])} <span class="n">(${g.ids.length})</span></summary><ul>${items}</ul></details>`;
  }).join('');
  const tocHtml = toc ? `<nav class="toc" aria-label="${esc(u.onThisPage)}"><p class="toc-h">${esc(u.onThisPage)}</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>` : '';
  return `<div class="backdrop" id="backdrop" hidden></div>
<aside class="side" id="side" aria-label="${esc(u.browse)}">
<button type="button" class="side-close" id="side-close" aria-label="${esc(u.closeMenu)}">×</button>
<div class="side-box"><label class="sr" for="side-q">${esc(u.searchCalcs)}</label><input id="side-q" type="search" placeholder="${esc(u.searchCalcs)}" autocomplete="off">
<p id="side-none" class="small" hidden>${esc(u.noMatch)}</p>
<nav aria-label="${esc(u.allCalcs)}">${groups}</nav></div>
${tocHtml}
</aside>`;
}

function calcPage(c, lang) {
  const u = UI[lang];
  const vals = defaultValues(c);
  const F = mkF(u.locale);
  const rows = c.compute(vals, F);
  if (!rows) fail(`${c.id}: default inputs give no result`);
  const rowMap = {};
  (rows || []).forEach((r) => { rowMap[r.k] = r.v + (r.u ? ' ' + r.u : ''); });
  let example = escSub(c.example.text[lang]);
  example = example.replace(/\{(\w+)\}/g, (m, k) => {
    if (!(k in rowMap)) { fail(`${c.id}/${lang}: example placeholder ${m} has no matching row`); return m; }
    return rowMap[k];
  });
  const x = EXPLAIN[c.id];
  if (!x) fail(`${c.id}: no entry in explain.mjs`);
  const seen = new Set();
  const summary = esc(x.summary[lang]).replace(/\{(\d+)\}/g, (m, n) => {
    if (Number(n) < 1 || Number(n) > c.how[lang].length) fail(`${c.id}/${lang}: summary note ${m} has no matching paragraph in how`);
    const id = seen.has(n) ? '' : ` id="ref-${n}"`; seen.add(n);
    return `<sup class="fn"><a href="#note-${n}"${id}>${n}</a></sup>`;
  });
  for (let i = 1; i <= c.how[lang].length; i++) if (!seen.has(String(i))) fail(`${c.id}/${lang}: note ${i} is never referenced in the summary`);
  const alts = {}; for (const l of LANGS) alts[l] = calcPath(c, l);
  const related = c.related.map((id) => {
    const r = calcById(id);
    return `<li><a href="${calcPath(r, lang)}">${esc(r.h1[lang])}</a><span>${esc(r.short[lang])}</span></li>`;
  }).join('');
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">calcehs</a> / <span>${esc(c.nav[lang])}</span></nav>
<h1>${esc(c.h1[lang])}</h1>
<p class="lead">${escSub(c.lead[lang])}</p>
<section class="tool" id="calculator" aria-labelledby="tool-h">
<h2 id="tool-h" class="sr">${esc(u.calculator)}</h2>
<form class="fields" onsubmit="return false">${c.fields.map((f) => fieldHtml(f, c, lang, vals)).join('')}</form>
<div class="read" id="out" aria-live="polite" aria-label="${esc(u.result)}">${rowsHtml(rows, c, lang)}</div>
</section>
${c.judge ? `<section class="verdict" id="verdict" aria-labelledby="jdg-h"><h2 id="jdg-h">${esc(u.verdict)}</h2><div id="jdg-b" aria-live="polite">${judgeHtml(c, lang, vals, rows, F)}</div></section>` : ''}
<section id="check"><h2>${esc(u.mistakes)}</h2><ul>${c.mistakes[lang].map((m) => `<li>${m}</li>`).join('')}</ul></section>
<section id="formula"><h2>${esc(u.formula)}</h2><div class="eq">${x.math.join('')}</div>
<table class="where"><caption>${esc(u.where)}</caption>${x.where[lang].map(([s, t]) => `<tr><th scope="row">${s}</th><td>${t}</td></tr>`).join('')}</table></section>
<section id="how"><h2>${esc(u.how)}</h2><p>${summary}</p></section>
<section id="example"><h2>${esc(u.example)}</h2><p>${example}</p></section>
<section id="faq" class="fold"><details><summary><h2>${esc(u.faq)}</h2></summary>${c.faq[lang].map((f) => `<h3>${escSub(f.q)}</h3><p>${escSub(f.a)}</p>`).join('')}</details></section>
<section id="notes" class="fold"><details><summary><h2>${esc(u.notes)}</h2></summary><ol class="notes">${c.how[lang].map((p, i) => `<li id="note-${i + 1}">${p} <a class="back" href="#ref-${i + 1}" aria-label="${esc(u.backToText)}">↩</a></li>`).join('')}</ol></details></section>
${c.sources.length ? `<section id="sources"><h2>${esc(u.sources)}</h2><p class="small">${esc(u.checked)} ${esc(c.verified || SITE.verified)}.</p><ul class="src">${c.sources.map((s) => `<li><a href="${esc(s.u)}" rel="noopener" target="_blank">${esc(s.t)}</a></li>`).join('')}</ul></section>` : ''}
<section id="related"><h2>${esc(u.related)}</h2><ul class="rel">${related}</ul></section>
<p class="stamp">${esc(u.updated)}: ${esc(c.updated || SITE.updated)}</p>`;
  const toc = [['calculator', u.calculator]];
  if (c.judge) toc.push(['verdict', u.verdict]);
  toc.push(['check', u.mistakes], ['formula', u.formula], ['how', u.how], ['example', u.example], ['faq', u.faq], ['notes', u.notes]);
  if (c.sources.length) toc.push(['sources', u.sources]);
  toc.push(['related', u.related]);
  return layout({ lang, title: `${c.title[lang]} | ${SITE.name}`, desc: c.desc[lang], path: calcPath(c, lang), alts, body, crumb: c.nav[lang], script: clientScript(c, lang), side: sidebar(lang, c.id, toc) });
}

function homePage(lang) {
  const u = UI[lang];
  const alts = {}; for (const l of LANGS) alts[l] = homePath(l);
  const card = (c) => `<li><a href="${calcPath(c, lang)}"><strong>${esc(c.nav[lang])}</strong><span>${esc(c.short[lang])}</span></a></li>`;
  const groups = GROUPS.map((g) => `<section class="grp" id="${g.id}"><h3>${esc(g.name[lang])} <span class="n">(${g.ids.length})</span></h3><ul class="cards">${g.ids.map((id) => card(calcById(id))).join('')}</ul></section>`).join('');
  const body = `
<h1>${esc(u.homeH1)}</h1>
<p class="lead">${esc(u.homeLead)}</p>
<section id="calculators"><h2>${esc(u.allCalcs)}</h2>${groups}</section>
<section class="prose" id="about-site">${u.homeAbout}</section>
<p class="stamp">${esc(u.updated)}: ${esc(SITE.updated)}</p>`;
  return layout({ lang, title: u.homeTitle, desc: u.homeDesc, path: homePath(lang), alts, body, side: sidebar(lang, null, null) });
}

function legalPage(key, lang) {
  const alts = {}; for (const l of LANGS) alts[l] = legalPath(key, l);
  let html = LEGAL[key].html[lang];
  if (key === 'about' && SITE.contactEmail) {
    const label = lang === 'en' ? 'Contact' : 'Kontakt';
    html += `<h2>${label}</h2><p>${esc(SITE.contactEmail)}</p>`;
  }
  const body = `<h1>${esc(LEGAL[key].title[lang])}</h1><div class="prose">${html}</div>`;
  return layout({ lang, title: `${LEGAL[key].title[lang]} | ${SITE.name}`, desc: LEGAL[key].title[lang], path: legalPath(key, lang), alts, body, crumb: LEGAL[key].title[lang], side: sidebar(lang, null, null) });
}

function impressumPage() {
  const im = SITE.impressum;
  const body = `<h1>Impressum</h1><div class="prose"><p>Anbieter dieser Website:</p><p>${esc(im.name)}<br>${esc(im.address).replace(/\n/g, '<br>')}</p><p>E-Mail: ${esc(im.email)}</p></div>`;
  return layout({ lang: 'de', title: `Impressum | ${SITE.name}`, desc: 'Impressum', path: impressumPath(), alts: null, body });
}

const CSS = `:root{--bg:#f6f7f9;--panel:#fff;--ink:#14191f;--ink2:#56626f;--rule:#d5dbe2;--accent:#1f4d8f;--accent-ink:#fff}
@media (prefers-color-scheme:dark){:root{--bg:#12161a;--panel:#1a2026;--ink:#e6eaee;--ink2:#98a3ae;--rule:#2d3640;--accent:#82b2e8;--accent-ink:#0d1722}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
.wrap{max-width:860px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left));padding-right:max(16px,env(safe-area-inset-right))}
.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;background:var(--panel);padding:8px;z-index:9}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.top{border-bottom:1px solid var(--rule);background:var(--panel)}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:56px;flex-wrap:wrap}
.brand{font-weight:700;font-size:1.15rem;color:var(--ink);text-decoration:none;letter-spacing:-.02em}.brand b{color:var(--accent)}
.top nav{display:flex;gap:16px;font-size:.92rem}.top nav a{color:var(--ink2);text-decoration:none}.top nav a:hover{color:var(--accent)}
main{padding-top:24px;padding-bottom:40px}
.top .wrap,.foot .wrap{max-width:1180px}
.shell{max-width:1180px;display:grid;grid-template-columns:250px minmax(0,1fr);gap:32px;align-items:start}
.shell .content{grid-column:2;grid-row:1;min-width:0}
.side{grid-column:1;grid-row:1;position:sticky;top:12px;max-height:calc(100vh - 24px);overflow-y:auto;padding:24px 0 24px;font-size:.92rem}
.side-box{background:var(--panel);border:1px solid var(--rule);border-radius:10px;overflow:hidden}
.side input{width:100%;border:0;border-bottom:1px solid var(--rule);border-radius:0;background:var(--panel);padding:11px 12px}
.side #side-none{padding:8px 12px;margin:0}
.side details{border-bottom:1px solid var(--rule)}.side details:last-child{border-bottom:0}
.side summary{cursor:pointer;padding:10px 12px;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:6px}
.side summary::-webkit-details-marker{display:none}
.side summary::after{content:'▾';color:var(--ink2);transition:transform .15s}.side details:not([open]) summary::after{transform:rotate(-90deg)}
.side .n{color:var(--ink2);font-weight:400;margin-right:auto}
.side ul{list-style:none;margin:0;padding:0 0 8px}.side li{margin:0}
.side ul a{display:block;padding:5px 12px 5px 20px;color:var(--ink);text-decoration:none;border-left:3px solid transparent}
.side ul a:hover{color:var(--accent)}
.side a[aria-current]{color:var(--accent);font-weight:600;border-left-color:var(--accent);background:var(--bg)}
.toc{margin-top:16px;padding:0 4px}.toc-h{font-size:.78rem;text-transform:uppercase;letter-spacing:.06em;color:var(--ink2);margin:0 0 4px}
.toc ol{list-style:none;padding:0;margin:0}.toc li{margin:0}.toc a{display:block;padding:3px 0;color:var(--ink2);text-decoration:none}.toc a:hover{color:var(--accent)}
.grp h3{font-size:1rem;margin:1.4em 0 .6em}.grp .n{color:var(--ink2);font-weight:400}
section[id]{scroll-margin-top:12px}
.menu-btn,.side-close{display:none}
.backdrop{display:none}
@media (max-width:900px){
.shell{grid-template-columns:minmax(0,1fr);gap:0}.shell .content{grid-column:1}
.menu-btn{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:.92rem;font-weight:600;color:var(--ink);background:var(--bg);border:1px solid var(--rule);border-radius:8px;padding:7px 12px;cursor:pointer}
.side{position:fixed;left:0;top:0;bottom:0;width:min(86vw,320px);max-height:none;z-index:30;background:var(--bg);padding:14px 12px 24px;transform:translateX(-102%);transition:transform .2s ease;visibility:hidden;box-shadow:2px 0 16px rgba(0,0,0,.2);grid-column:auto}
.menu-open .side{transform:none;visibility:visible}
.side-close{display:block;margin:0 0 8px auto;font-size:1.6rem;line-height:1;background:none;border:0;color:var(--ink2);cursor:pointer;padding:2px 10px}
.backdrop{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:20}.menu-open .backdrop{display:block}
.menu-open{overflow:hidden}
.top nav{margin-left:auto}
@media (prefers-reduced-motion:reduce){.side{transition:none}}
}
h1{font-size:clamp(1.55rem,4.5vw,2.1rem);line-height:1.2;letter-spacing:-.02em;margin:.3em 0 .4em}
h2{font-size:1.2rem;margin:1.8em 0 .5em;letter-spacing:-.01em}
h3{font-size:1rem;margin:1.2em 0 .2em}
p{margin:.5em 0;max-width:68ch}
.lead{font-size:1.06rem;color:var(--ink2)}
a{color:var(--accent)}
.crumbs{font-size:.85rem;color:var(--ink2)}.crumbs a{color:var(--ink2)}
.tool{background:var(--panel);border:1px solid var(--rule);border-radius:10px;padding:18px;margin:18px 0 8px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px;align-items:start}
.fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;min-width:0}
.f{display:flex;flex-direction:column;gap:4px;min-width:0}.f[hidden]{display:none}.f.span{grid-column:1/-1}
label{font-size:.82rem;color:var(--ink2);font-weight:600}
input,select{font:inherit;font-size:1rem;padding:8px 10px;border:1px solid var(--rule);border-radius:6px;background:var(--bg);color:var(--ink);width:100%;min-width:0}
input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.read{min-width:0;border-top:3px solid var(--accent);align-self:stretch}
.line{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:9px 0;border-bottom:1px solid var(--rule)}
.line .k{font-size:.85rem;color:var(--ink2)}
.line .v{font-variant-numeric:tabular-nums;font-weight:700;font-size:1.45rem;text-align:right;overflow-wrap:anywhere}
.line.minor .v{font-size:1.05rem;font-weight:600}
.line small{font-size:.8rem;font-weight:500;color:var(--ink2)}
.eq{background:var(--panel);border-left:3px solid var(--accent);padding:6px 14px;overflow-x:auto}
.eq math{display:block;font-size:1.3rem;margin:12px 0;text-align:left}
math{font-family:'Cambria Math','STIX Two Math','Latin Modern Math',math}
.where{border-collapse:collapse;margin:10px 0 0;font-size:.95rem}
.where caption{text-align:left;font-weight:600;padding-bottom:4px}
.where th{text-align:left;font-weight:400;padding:3px 14px 3px 0;white-space:nowrap;vertical-align:top}
.where td{padding:3px 0;vertical-align:top}
.fn{font-size:.75em;line-height:0}
.fn a{text-decoration:none;padding:0 1px}
.notes{font-size:.95rem;color:var(--ink2)}
.notes li{margin:0 0 8px}
.notes .back{text-decoration:none}
ul{padding-left:1.2em;max-width:68ch}li{margin:.3em 0}
.rel,.cards{list-style:none;padding:0;max-width:none}
.rel li{display:flex;flex-direction:column;border-bottom:1px solid var(--rule);padding:8px 0}.rel span{font-size:.88rem;color:var(--ink2)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.cards a{display:block;height:100%;background:var(--panel);border:1px solid var(--rule);border-radius:10px;padding:14px;text-decoration:none;color:var(--ink)}
.cards a:hover{border-color:var(--accent)}.cards strong{display:block;margin-bottom:4px}.cards span{font-size:.9rem;color:var(--ink2)}
.verdict{background:var(--panel);border:1px solid var(--rule);border-radius:10px;padding:12px 16px;margin:16px 0}
.verdict h2{font-size:1rem;margin:0 0 6px}
.j{margin:.45em 0;padding:2px 0 2px 12px;border-left:4px solid var(--rule);max-width:72ch}
.j.ok{border-color:#2e7d32}.j.warn{border-color:#c77700}.j.bad{border-color:#c62828}.j.info{border-color:var(--accent)}
.fold>details>summary{cursor:pointer;list-style-position:outside}
.fold>details>summary h2{display:inline;margin:0}
.fold>details{margin:1.2em 0}
.small{font-size:.88rem;color:var(--ink2)}.src li{overflow-wrap:anywhere}
.stamp{font-size:.82rem;color:var(--ink2);margin-top:2em}
.prose h2{font-size:1.1rem}
.foot{border-top:1px solid var(--rule);background:var(--panel);font-size:.85rem;color:var(--ink2);padding:18px 0 28px}.foot a{color:var(--ink2)}
@media (max-width:720px){.tool{grid-template-columns:minmax(0,1fr);padding:14px}.fields{gap:10px}}
@media (max-width:420px){.fields{grid-template-columns:minmax(0,1fr)}}
`;

// ---- build ----
function main() {
  runTests();
  if (ENABLE_DE && !TEST_MODE) {
    for (const k of ['name', 'address', 'email']) if (!SITE.impressum[k]) fail(`Impressum: "${k}" is empty. German pages cannot be published without it (SITE.impressum in content.mjs).`);
  }
  // required texts
  for (const c of CALCS) {
    for (const l of ['en', 'de']) {
      for (const key of ['title', 'h1', 'desc', 'lead', 'short', 'nav', 'slug', 'how', 'mistakes', 'faq', 'example']) {
        const val = key === 'example' ? c.example.text : c[key];
        if (!val || !val[l] || (Array.isArray(val[l]) && !val[l].length)) fail(`${c.id}: missing ${key}.${l}`);
      }
      if (c.desc[l] && c.desc[l].length > 175) fail(`${c.id}: desc.${l} is ${c.desc[l].length} chars (max 175)`);
      for (const f of c.fields) if (!f.label[l]) fail(`${c.id}.${f.id}: missing label.${l}`);
    }
    if (c.judge) {
      if (!c.jt || !c.jt.en || !c.jt.de) fail(`${c.id}: judge without jt texts`);
      else {
        const ke = Object.keys(c.jt.en).sort().join(','), kd = Object.keys(c.jt.de).sort().join(',');
        if (ke !== kd) fail(`${c.id}: verdict keys differ between en and de`);
        for (const l of ['en', 'de']) for (const [k, t] of Object.entries(c.jt[l])) if (/[<>]/.test(t)) fail(`${c.id}/${l}: verdict "${k}" must be plain text`);
      }
    }
    c.related.forEach((id) => { if (!calcById(id)) fail(`${c.id}: unknown related id ${id}`); });
    if (!Array.isArray(c.sources)) fail(`${c.id}: sources list missing (use [] only if the page makes no factual claims from outside sources)`);
    else c.sources.forEach((s) => { if (!/^https:\/\//.test(s.u) || !s.t) fail(`${c.id}: bad source entry ${JSON.stringify(s)}`); });
  }
  // every calculator in exactly one sidebar group
  const inGroups = GROUPS.flatMap((g) => g.ids);
  for (const c of CALCS) { const n = inGroups.filter((id) => id === c.id).length; if (n !== 1) fail(`${c.id}: listed in ${n} groups in GROUPS (must be exactly 1)`); }
  inGroups.forEach((id) => { if (!calcById(id)) fail(`GROUPS: unknown calculator id ${id}`); });
  if (errors.length) return;

  fs.rmSync(OUT, { recursive: true, force: true });
  const urls = []; // {path, alts}
  const write = (p, content) => {
    const file = p.endsWith('/') ? path.join(OUT, p, 'index.html') : path.join(OUT, p);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  for (const lang of LANGS) {
    write(homePath(lang), homePage(lang));
    const alts = (fn) => Object.fromEntries(LANGS.map((l) => [l, fn(l)]));
    urls.push({ path: homePath(lang), lastmod: SITE.modified, alts: alts(homePath) });
    for (const c of CALCS) { write(calcPath(c, lang), calcPage(c, lang)); urls.push({ path: calcPath(c, lang), lastmod: c.modified || c.updated, alts: alts((l) => calcPath(c, l)) }); }
    for (const key of ['about', 'methodology', 'privacy']) { write(legalPath(key, lang), legalPage(key, lang)); urls.push({ path: legalPath(key, lang), alts: alts((l) => legalPath(key, l)) }); }
  }
  if (ENABLE_DE) { write(impressumPath(), impressumPage()); urls.push({ path: impressumPath(), alts: null }); }

  // duplicate path check
  const seen = new Set();
  for (const u of urls) { if (seen.has(u.path)) fail(`duplicate URL ${u.path}`); seen.add(u.path); }

  const sm = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  for (const u of urls) {
    sm.push(`<url><loc>${abs(u.path)}</loc><lastmod>${u.lastmod || SITE.updated}</lastmod>`);
    if (u.alts && LANGS.length > 1) {
      for (const [l, p] of Object.entries(u.alts)) sm.push(`<xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`);
      sm.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${abs(u.alts.en)}"/>`);
    }
    sm.push('</url>');
  }
  sm.push('</urlset>');
  write('/sitemap.xml', sm.join('\n') + '\n');
  if (SITE.adsenseClient) {
    if (!/^ca-pub-\d{16}$/.test(SITE.adsenseClient)) throw new Error('SITE.adsenseClient must look like ca-pub-0000000000000000');
    write('/ads.txt', `google.com, ${SITE.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
  }
  write('/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
  for (const sel of ['.verdict{', '.j.ok{', '.fold>details>summary{', '.tool{', '.eq{', '.eq math{', '.cards a{', '.line{', '.where{', '.notes{', '.side{', '.menu-btn{', 'h1{', 'input,select{']) {
    if (!CSS.includes(sel)) fail(`style.css: expected rule "${sel}" is missing (an edit may have removed CSS)`);
  }
  write('/style.css', CSS);
  write('/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#1f4d8f"/><text x="16" y="22" font-family="Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">cE</text></svg>\n');
  write('/_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/style.css\n  Cache-Control: public, max-age=3600\n`);
  // No 404.html: the host serves any file named 404.html at /404 with status 200, which Search Console reports as a soft 404. Unknown paths already return a real 404.

  // link check: every internal href must exist in the output
  const files = [];
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(p); } })(OUT);
  for (const f of files.filter((x) => x.endsWith('.html'))) {
    const html = fs.readFileSync(f, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const t = m[1];
      const target = t.endsWith('/') ? path.join(OUT, t, 'index.html') : path.join(OUT, t);
      if (!fs.existsSync(target)) fail(`${f}: broken internal link ${t}`);
    }
    if (/undefined|\[object|\{\w+\}/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(`${f}: leftover placeholder or undefined in text`);
  }
}

main();
if (errors.length) {
  console.error('\nBUILD FAILED:\n' + errors.map((e) => ' - ' + e).join('\n') + '\n');
  process.exit(1);
}
console.log(`OK: built ${LANGS.join('+')} to ./${OUT}`);
