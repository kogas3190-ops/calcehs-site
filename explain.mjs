// Formulas as typeset math (MathML, shown natively by current browsers) plus a short
// explanation for each calculator. The longer explanation stays in `how` in content.mjs and is
// shown as numbered notes; {1}, {2} … in a summary point to those notes.
// Every formula here must say the same thing as the calculator's compute() in content.mjs.

const L = (en, de) => ({ en, de });

// ---- tiny MathML helpers (no dependencies) ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mi = (x) => `<mi>${esc(x)}</mi>`;
const mn = (x) => `<mn>${esc(x)}</mn>`;
const mo = (x) => `<mo>${esc(x)}</mo>`;
const tx = (x) => `<mtext>${esc(x)}</mtext>`;
const row = (...a) => `<mrow>${a.join('')}</mrow>`;
const frac = (a, b) => `<mfrac>${a}${b}</mfrac>`;
const sub = (a, b) => `<msub>${a}${b}</msub>`;
const sup = (a, b) => `<msup>${a}${b}</msup>`;
const par = (...a) => row(mo('('), ...a, mo(')'));
const mspace = () => '<mspace width="1.5em"/>';
const sqrt = (...a) => `<msqrt>${row(...a)}</msqrt>`;
const v = (base, s) => sub(mi(base), tx(s));            // C_ref
const o2 = (s) => sub(mi('O'), row(mn('2'), mo(','), tx(s)));                 // O2,ref
const pct = (gas, s) => row(mo('%'), sub(mi(gas), row(mn('2'), mo(','), tx(s)))); // %O2,d
const times = mo('×'), minus = mo('−'), plus = mo('+'), eqs = mo('=');
const unit = (u) => tx(' ' + u);                     // thin space + unit text
const eq = (...a) => `<math display="block">${row(...a)}</math>`;
const sym = (...a) => `<math>${row(...a)}</math>`;        // inline symbol for the legend

export const EXPLAIN = {
  gas: {
    math: [
      eq(v('C', 'mg/m³'), eqs, frac(row(v('C', 'ppm'), times, mi('M')), v('V', 'm'))),
      eq(v('V', 'm'), eqs, mn('22.414'), unit('L/mol'), times, frac(mi('T'), row(mn('273.15'), unit('K'))), times, frac(row(mn('101.325'), unit('kPa')), mi('P'))),
    ],
    where: L(
      [[sym(v('C', 'mg/m³')), 'concentration in mg/m³'], [sym(v('C', 'ppm')), 'concentration in ppm by volume'], [sym(mi('M')), 'molar mass, g/mol'],
       [sym(v('V', 'm')), 'molar volume of the gas, L/mol'], [sym(mi('T')), 'temperature in kelvin (°C + 273.15)'], [sym(mi('P')), 'absolute pressure, kPa']],
      [[sym(v('C', 'mg/m³')), 'Konzentration in mg/m³'], [sym(v('C', 'ppm')), 'Konzentration in ppm (Volumenanteil)'], [sym(mi('M')), 'molare Masse, g/mol'],
       [sym(v('V', 'm')), 'Molvolumen des Gases, L/mol'], [sym(mi('T')), 'Temperatur in Kelvin (°C + 273,15)'], [sym(mi('P')), 'absoluter Druck, kPa']]),
    summary: L('Multiply ppm by the molar mass and divide by the molar volume.{1} The molar volume depends on temperature and pressure, so pick the same conditions as the limit you compare with.{2}',
               'ppm mit der molaren Masse multiplizieren und durch das Molvolumen teilen.{1} Das Molvolumen hängt von Temperatur und Druck ab; wählen Sie dieselben Bedingungen wie beim verglichenen Grenzwert.{2}'),
  },
  o2: {
    math: [eq(v('C', 'ref'), eqs, v('C', 'meas'), times, frac(row(o2('air'), minus, o2('ref')), row(o2('air'), minus, o2('meas'))))],
    where: L(
      [[sym(v('C', 'ref')), 'concentration at the reference oxygen content'], [sym(v('C', 'meas')), 'measured concentration'],
       [sym(o2('meas')), 'measured oxygen, vol-%'], [sym(o2('ref')), 'reference oxygen, vol-%'], [sym(o2('air')), 'oxygen in air: 20.9 or 21 vol-%']],
      [[sym(v('C', 'ref')), 'Konzentration beim Bezugs-Sauerstoffgehalt'], [sym(v('C', 'meas')), 'gemessene Konzentration'],
       [sym(o2('meas')), 'gemessener Sauerstoff, Vol.-%'], [sym(o2('ref')), 'Bezugs-Sauerstoff, Vol.-%'], [sym(o2('air')), 'Sauerstoff in Luft: 20,9 oder 21 Vol.-%']]),
    summary: L('The correction removes the effect of extra air in the flue gas, so a value can be compared with a limit set at a reference oxygen content.{1} Use dry oxygen with a dry concentration.{2}',
               'Die Umrechnung rechnet den Einfluss zusätzlicher Luft im Abgas heraus, damit der Wert mit einem Grenzwert beim Bezugs-Sauerstoffgehalt vergleichbar ist.{1} Trockenen Sauerstoff mit trockener Konzentration verwenden.{2}'),
  },
  norm: {
    math: [
      eq(v('V', 'N'), eqs, mi('V'), times, frac(v('T', 'ref'), mi('T')), times, frac(mi('P'), row(mn('101.325'), unit('kPa')))),
      eq(v('V', 'N,dry'), eqs, v('V', 'N'), times, frac(row(mn('100'), minus, mi('h')), mn('100'))),
    ],
    where: L(
      [[sym(mi('V')), 'actual volume or flow'], [sym(v('V', 'N')), 'volume at reference conditions (wet)'], [sym(mi('T')), 'gas temperature, K (°C + 273.15)'],
       [sym(v('T', 'ref')), 'reference temperature, K'], [sym(mi('P')), 'absolute pressure, kPa'], [sym(mi('h')), 'moisture, vol-%']],
      [[sym(mi('V')), 'Betriebsvolumen oder -volumenstrom'], [sym(v('V', 'N')), 'Volumen im Bezugszustand (feucht)'], [sym(mi('T')), 'Gastemperatur, K (°C + 273,15)'],
       [sym(v('T', 'ref')), 'Bezugstemperatur, K'], [sym(mi('P')), 'absoluter Druck, kPa'], [sym(mi('h')), 'Feuchte, Vol.-%']]),
    summary: L('Gas shrinks when it cools and expands when pressure drops, so the actual volume is scaled to the reference temperature and to 101.325 kPa.{1} Check which reference temperature your limit uses.{2}',
               'Gas schrumpft beim Abkühlen und dehnt sich bei sinkendem Druck aus; das Betriebsvolumen wird daher auf die Bezugstemperatur und 101,325 kPa umgerechnet.{1} Prüfen Sie, welche Bezugstemperatur Ihr Grenzwert verwendet.{2}'),
  },
  dil: {
    math: [
      eq(v('C', '1'), v('V', '1'), eqs, v('C', '2'), v('V', '2')),
      eq(v('V', '1'), eqs, frac(row(v('C', '2'), v('V', '2')), v('C', '1')), mo(', '), v('V', 'diluent'), eqs, v('V', '2'), minus, v('V', '1')),
    ],
    where: L(
      [[sym(v('C', '1')), 'stock concentration'], [sym(v('V', '1')), 'volume of stock to take'], [sym(v('C', '2')), 'target concentration'], [sym(v('V', '2')), 'final volume']],
      [[sym(v('C', '1')), 'Stammkonzentration'], [sym(v('V', '1')), 'zu entnehmendes Stammvolumen'], [sym(v('C', '2')), 'Zielkonzentration'], [sym(v('V', '2')), 'Endvolumen']]),
    summary: L('The amount of substance stays the same, so concentration times volume is equal before and after dilution.{1} Fill up to the final volume rather than adding the two volumes.{2}',
               'Die Stoffmenge bleibt gleich, daher ist Konzentration mal Volumen vor und nach dem Verdünnen gleich.{1} Auf das Endvolumen auffüllen, statt die beiden Volumina zu addieren.{2}'),
  },
  db: {
    math: [eq(v('L', 'total'), eqs, mn('10'), mo('⁢'), sub(mi('log'), mn('10')), par(row(mo('∑'), sup(mn('10'), row(v('L', 'i'), mo('/'), mn('10'))))), unit('dB'))],
    where: L(
      [[sym(v('L', 'i')), 'level of each source, dB'], [sym(v('L', 'total')), 'combined level, dB']],
      [[sym(v('L', 'i')), 'Pegel jeder Quelle, dB'], [sym(v('L', 'total')), 'Gesamtpegel, dB']]),
    summary: L('Decibels are logarithmic, so they are turned back into sound energy, added, and converted to dB again.{1} Only combine levels with the same weighting measured at the same place.{2}',
               'Dezibel sind logarithmisch; sie werden in Schallenergie zurückgerechnet, addiert und wieder in dB umgerechnet.{1} Nur Pegel mit gleicher Bewertung am selben Ort zusammenfassen.{2}'),
  },
  duct: {
    math: [
      eq(mi('Q'), eqs, mi('v'), times, mi('A'), times, mn('3600')),
      eq(v('A', 'round'), eqs, frac(row(mi('π'), sup(mi('d'), mn('2'))), mn('4')), mo(', '), v('A', 'rect'), eqs, mi('w'), times, mi('h')),
    ],
    where: L(
      [[sym(mi('Q')), 'airflow, m³/h (1 m³/h = 0.588578 CFM)'], [sym(mi('v')), 'mean air velocity, m/s'], [sym(mi('A')), 'inside cross-section, m²'],
       [sym(mi('d')), 'inside diameter, m'], [sym(row(mi('w'), mo(','), mi('h'))), 'inside width and height, m']],
      [[sym(mi('Q')), 'Volumenstrom, m³/h (1 m³/h = 0,588578 CFM)'], [sym(mi('v')), 'mittlere Luftgeschwindigkeit, m/s'], [sym(mi('A')), 'lichter Querschnitt, m²'],
       [sym(mi('d')), 'Innendurchmesser, m'], [sym(row(mi('w'), mo(','), mi('h'))), 'Innenbreite und -höhe, m']]),
    summary: L('Airflow is mean velocity times the inside cross-section.{1} Use a mean velocity from a traverse, not a single reading in the centre.{2}',
               'Der Volumenstrom ist mittlere Geschwindigkeit mal lichter Querschnitt.{1} Eine mittlere Geschwindigkeit aus einer Netzmessung verwenden, nicht einen Einzelwert in Kanalmitte.{2}'),
  },
  pres: {
    math: [eq(v('p', 'to'), eqs, v('p', 'from'), times, frac(v('k', 'from'), v('k', 'to')))],
    where: L(
      [[sym(mi('k')), 'size of the unit in pascal: 1 atm = 101 325 Pa, 1 bar = 100 000 Pa, 1 psi = 6 894.757 Pa, 1 mmHg = 133.3224 Pa, 1 inH₂O = 249.0889 Pa, 1 mmH₂O = 9.80665 Pa, 1 kgf/cm² = 98 066.5 Pa']],
      [[sym(mi('k')), 'Größe der Einheit in Pascal: 1 atm = 101 325 Pa, 1 bar = 100 000 Pa, 1 psi = 6 894,757 Pa, 1 mmHg = 133,3224 Pa, 1 inH₂O = 249,0889 Pa, 1 mmWS = 9,80665 Pa, 1 kgf/cm² = 98 066,5 Pa']]),
    summary: L('Every value is converted to pascal first and then to the other units.{1} The conversion does not change gauge pressure into absolute pressure.{2}',
               'Jeder Wert wird zuerst in Pascal und dann in die anderen Einheiten umgerechnet.{1} Die Umrechnung macht aus Überdruck keinen Absolutdruck.{2}'),
  },
  twa: {
    math: [eq(mi('TWA'), eqs, frac(row(mo('∑'), par(v('C', 'i'), times, v('t', 'i'))), row(mn('480'), unit('min'))))],
    where: L(
      [[sym(v('C', 'i')), 'concentration in period i'], [sym(v('t', 'i')), 'duration of period i, min'], [sym(mn('480')), 'minutes in an 8-hour shift (or the sampled minutes, if you choose to average over sampled time only)']],
      [[sym(v('C', 'i')), 'Konzentration im Zeitraum i'], [sym(v('t', 'i')), 'Dauer des Zeitraums i, min'], [sym(mn('480')), 'Minuten einer 8-Stunden-Schicht (oder die gemessenen Minuten, wenn nur über die Messzeit gemittelt wird)']]),
    summary: L('Each concentration is weighted by how long it lasted and the total is spread over 8 hours.{1} Decide how unsampled time is treated before comparing with a limit.{2}',
               'Jede Konzentration wird mit ihrer Dauer gewichtet und die Summe auf 8 Stunden verteilt.{1} Vor dem Vergleich mit einem Grenzwert festlegen, wie nicht gemessene Zeit behandelt wird.{2}'),
  },
  rate: {
    math: [
      eq(v('E', 'g/h'), eqs, frac(row(mi('C'), times, mi('Q')), mn('1000'))),
      eq(v('E', 't/yr'), eqs, frac(row(v('E', 'g/h'), times, mi('h')), sup(mn('10'), mn('6')))),
    ],
    where: L(
      [[sym(mi('C')), 'concentration, mg/m³'], [sym(mi('Q')), 'gas flow, m³/h, on the same basis as C'], [sym(mi('h')), 'operating hours per year'], [sym(mi('E')), 'emission rate']],
      [[sym(mi('C')), 'Konzentration, mg/m³'], [sym(mi('Q')), 'Volumenstrom, m³/h, auf derselben Basis wie C'], [sym(mi('h')), 'Betriebsstunden pro Jahr'], [sym(mi('E')), 'Emissionsmassenstrom']]),
    summary: L('Concentration times flow gives the mass emitted per hour; times operating hours gives the yearly total.{1} Concentration and flow must describe the same gas, dry or wet, normal or actual.{2}',
               'Konzentration mal Volumenstrom ergibt die Masse pro Stunde, mal Betriebsstunden die Jahresfracht.{1} Konzentration und Volumenstrom müssen dasselbe Gas beschreiben, trocken oder feucht, Norm- oder Betriebszustand.{2}'),
  },
  lel: {
    math: [
      eq(tx('vol-%'), eqs, frac(tx('%LEL'), mn('100')), times, tx('LEL')),
      eq(tx('ppm'), eqs, tx('vol-%'), times, mn('10 000')),
    ],
    where: L(
      [[sym(tx('%LEL')), 'detector reading as a share of the lower explosive limit'], [sym(tx('LEL')), 'lower explosive limit of the gas, vol-%']],
      [[sym(tx('%UEG')), 'Anzeige als Anteil der unteren Explosionsgrenze'], [sym(tx('UEG')), 'untere Explosionsgrenze des Gases, Vol.-%']]),
    summary: L('A %LEL reading is a share of the lower explosive limit; multiply by the LEL to get vol-%, and by 10,000 to get ppm.{1} Use the LEL the detector is calibrated for.{2}',
               'Eine % UEG-Anzeige ist ein Anteil der unteren Explosionsgrenze; mal UEG ergibt Vol.-%, mal 10.000 ergibt ppm.{1} Die UEG verwenden, auf die das Gerät kalibriert ist.{2}'),
  },
  ach: {
    math: [
      eq(tx('ACH'), eqs, frac(mi('Q'), mi('V')), mo(', '), mi('V'), eqs, mi('L'), times, mi('W'), times, mi('H')),
      eq(mi('t'), eqs, frac(mn('60'), tx('ACH')), times, mi('ln'), mo('⁡'), par(frac(mn('100'), row(mn('100'), minus, mi('R'))))),
    ],
    where: L(
      [[sym(mi('Q')), 'airflow, m³/h'], [sym(mi('V')), 'room volume, m³'], [sym(mi('t')), 'time to remove the contaminant, min'], [sym(mi('R')), 'reduction to reach, %']],
      [[sym(mi('Q')), 'Volumenstrom, m³/h'], [sym(mi('V')), 'Raumvolumen, m³'], [sym(mi('t')), 'Zeit bis zur Absenkung, min'], [sym(mi('R')), 'angestrebte Absenkung, %']]),
    summary: L('Air changes per hour is airflow divided by room volume.{1} The clearance time assumes clean supply air and perfect mixing, so the real time is longer.{2}',
               'Die Luftwechselrate ist Volumenstrom geteilt durch Raumvolumen.{1} Die Abklingzeit setzt saubere Zuluft und ideale Durchmischung voraus; in der Praxis dauert es länger.{2}'),
  },
  f19: {
    math: [
      eq(mi('E'), eqs, v('C', 'd'), times, v('F', 'd'), times, frac(mn('20.9'), row(mn('20.9'), minus, pct('O', 'd')))),
      eq(mi('E'), eqs, v('C', 'd'), times, v('F', 'c'), times, frac(mn('100'), pct('CO', 'd'))),
    ],
    where: L(
      [[sym(mi('E')), 'emission rate, lb/MMBtu (× 429.92 = ng/J)'], [sym(v('C', 'd')), 'dry concentration, lb/scf: ppm NOx × 1.194 × 10⁻⁷, ppm SO₂ × 1.660 × 10⁻⁷, mg/scm × 6.242 × 10⁻⁸'],
       [sym(v('F', 'd')), 'dry F factor, scf/MMBtu (O₂ basis, Eq. 19-1)'], [sym(v('F', 'c')), 'carbon F factor, scf/MMBtu (CO₂ basis, Eq. 19-6)'], [sym(row(pct('O', 'd'), mo(','), pct('CO', 'd'))), 'dry O₂ or CO₂ reading, vol-%']],
      [[sym(mi('E')), 'Emissionsrate, lb/MMBtu (× 429,92 = ng/J)'], [sym(v('C', 'd')), 'trockene Konzentration, lb/scf: ppm NOx × 1,194 × 10⁻⁷, ppm SO₂ × 1,660 × 10⁻⁷, mg/m³ × 6,242 × 10⁻⁸'],
       [sym(v('F', 'd')), 'trockener F-Faktor, scf/MMBtu (O₂-Bezug, Gl. 19-1)'], [sym(v('F', 'c')), 'Kohlenstoff-F-Faktor, scf/MMBtu (CO₂-Bezug, Gl. 19-6)'], [sym(row(pct('O', 'd'), mo(','), pct('CO', 'd'))), 'trockener O₂- bzw. CO₂-Messwert, Vol.-%']]),
    summary: L('The F factor is the flue gas volume a fuel produces per million Btu; multiplied by the concentration it gives pounds per million Btu.{1} The O₂ or CO₂ term removes the dilution by excess air.{2} Concentrations are first converted to lb/scf.{3}',
               'Der F-Faktor ist das Abgasvolumen je Million Btu Brennstoffwärme; mal Konzentration ergibt er Pfund je Million Btu.{1} Der O₂- bzw. CO₂-Term rechnet die Verdünnung durch Luftüberschuss heraus.{2} Konzentrationen werden zuerst in lb/scf umgerechnet.{3}'),
  },
  m2: {
    math: [
      eq(v('v', 's'), eqs, v('K', 'p'), times, v('C', 'p'), times, sub(par(sqrt(mi('Δp'))), tx('avg')), times, sqrt(frac(v('T', 's'), row(v('P', 's'), times, v('M', 's'))))),
      eq(v('M', 's'), eqs, v('M', 'd'), par(mn('1'), minus, v('B', 'ws')), plus, mn('18.0'), times, v('B', 'ws')),
      eq(v('Q', 'sd'), eqs, mn('3600'), par(mn('1'), minus, v('B', 'ws')), times, v('v', 's'), times, mi('A'), times, frac(row(mn('528'), unit('°R')), v('T', 's')), times, frac(v('P', 's'), row(mn('29.92'), unit('in. Hg')))),
    ],
    where: L(
      [[sym(v('v', 's')), 'stack gas velocity, ft/s'], [sym(v('K', 'p')), '85.49, the Method 2 constant for US units'], [sym(v('C', 'p')), 'pitot tube coefficient (0.84 baseline for a Type S tube)'],
       [sym(mi('Δp')), 'velocity head, in. H₂O'], [sym(v('T', 's')), 'stack temperature, °R (°F + 460)'], [sym(v('P', 's')), 'absolute stack pressure, in. Hg (barometric + static ÷ 13.6)'],
       [sym(v('M', 's')), 'molecular weight of the wet gas, lb/lb-mol'], [sym(v('M', 'd')), 'dry molecular weight: 29.0 for air, or 0.440 %CO₂ + 0.320 %O₂ + 0.280 (%N₂ + %CO)'],
       [sym(v('B', 'ws')), 'water vapour fraction by volume'], [sym(mi('A')), 'stack cross-section, ft²'], [sym(v('Q', 'sd')), 'dry standard flow, dscf/h (÷ 60 = dscfm)']],
      [[sym(v('v', 's')), 'Abgasgeschwindigkeit, ft/s'], [sym(v('K', 'p')), '85,49, Konstante der Methode 2 für US-Einheiten'], [sym(v('C', 'p')), 'Pitot-Beiwert (Grundwert 0,84 für ein Typ-S-Rohr)'],
       [sym(mi('Δp')), 'Staudruck, in. H₂O'], [sym(v('T', 's')), 'Abgastemperatur, °R (°F + 460)'], [sym(v('P', 's')), 'absoluter Druck im Kamin, in. Hg (Luftdruck + statischer Druck ÷ 13,6)'],
       [sym(v('M', 's')), 'Molmasse des feuchten Gases, lb/lb-mol'], [sym(v('M', 'd')), 'trockene Molmasse: 29,0 für Luft oder 0,440 %CO₂ + 0,320 %O₂ + 0,280 (%N₂ + %CO)'],
       [sym(v('B', 'ws')), 'Wasserdampfanteil (Volumen)'], [sym(mi('A')), 'Kaminquerschnitt, ft²'], [sym(v('Q', 'sd')), 'trockener Normvolumenstrom, dscf/h (÷ 60 = dscfm)']]),
    summary: L('Velocity grows with the square root of the pitot reading and of temperature, and falls with pressure and gas density.{1} For a traverse, average √Δp, not Δp.{2} The wet molecular weight combines the dry gas with water.{3} The flow is then reduced to dry gas at 68 °F and 29.92 in. Hg.{4}',
               'Die Geschwindigkeit steigt mit der Wurzel aus Staudruck und Temperatur und sinkt mit Druck und Gasdichte.{1} Bei einer Netzmessung √Δp mitteln, nicht Δp.{2} Die feuchte Molmasse kombiniert trockenes Gas und Wasser.{3} Der Volumenstrom wird dann auf trockenes Gas bei 68 °F und 29,92 in. Hg umgerechnet.{4}'),
  },
  m4: {
    math: [
      eq(v('V', 'wc(std)'), eqs, v('K', '1'), par(v('V', 'f'), minus, v('V', 'i')), mo(','), mspace(), v('V', 'wsg(std)'), eqs, v('K', '3'), par(v('W', 'f'), minus, v('W', 'i'))),
      eq(v('V', 'm(std)'), eqs, v('K', '4'), times, mi('Y'), times, frac(row(v('V', 'm'), times, v('P', 'm')), v('T', 'm'))),
      eq(v('B', 'ws'), eqs, frac(row(v('V', 'wc(std)'), plus, v('V', 'wsg(std)')), row(v('V', 'wc(std)'), plus, v('V', 'wsg(std)'), plus, v('V', 'm(std)')))),
    ],
    where: L(
      [[sym(row(v('V', 'f'), minus, v('V', 'i'))), 'water condensed in the impingers, ml'], [sym(row(v('W', 'f'), minus, v('W', 'i'))), 'silica gel weight gain, g'],
       [sym(v('K', '1')), '0.04706 ft³/ml (0.001333 m³/ml)'], [sym(v('K', '3')), '0.04715 ft³/g (0.001335 m³/g)'], [sym(v('K', '4')), '17.64 °R/in. Hg (0.3855 K/mm Hg)'],
       [sym(mi('Y')), 'dry gas meter calibration factor'], [sym(v('V', 'm')), 'dry gas meter volume, dcf (dcm)'], [sym(v('P', 'm')), 'meter pressure = barometric pressure, in. Hg (mm Hg)'],
       [sym(v('T', 'm')), 'average meter temperature, °R (K)'], [sym(v('B', 'ws')), 'water vapour fraction of the stack gas']],
      [[sym(row(v('V', 'f'), minus, v('V', 'i'))), 'Kondensat in den Impingern, ml'], [sym(row(v('W', 'f'), minus, v('W', 'i'))), 'Gewichtszunahme Silicagel, g'],
       [sym(v('K', '1')), '0,001333 m³/ml (0,04706 ft³/ml)'], [sym(v('K', '3')), '0,001335 m³/g (0,04715 ft³/g)'], [sym(v('K', '4')), '0,3855 K/mm Hg (17,64 °R/in. Hg)'],
       [sym(mi('Y')), 'Kalibrierfaktor des Gaszählers'], [sym(v('V', 'm')), 'Gaszählervolumen, m³ (dcf)'], [sym(v('P', 'm')), 'Druck am Zähler = Luftdruck, mm Hg (in. Hg)'],
       [sym(v('T', 'm')), 'mittlere Zählertemperatur, K (°R)'], [sym(v('B', 'ws')), 'Wasserdampfanteil im Abgas']]),
    summary: L('Turn the water caught into a vapour volume at standard conditions.{1} Correct the metered dry gas to the same conditions.{2} Moisture is vapour divided by vapour plus dry gas.{3}',
               'Das abgeschiedene Wasser in ein Dampfvolumen bei Standardbedingungen umrechnen.{1} Das gemessene trockene Gas auf dieselben Bedingungen korrigieren.{2} Die Feuchte ist Dampf geteilt durch Dampf plus trockenes Gas.{3}'),
  },
  wd: {
    math: [
      eq(v('C', 'dry'), eqs, frac(v('C', 'wet'), row(mn('1'), minus, v('B', 'ws')))),
      eq(v('C', 'wet'), eqs, v('C', 'dry'), times, par(mn('1'), minus, v('B', 'ws'))),
    ],
    where: L(
      [[sym(v('C', 'wet')), 'concentration (or O₂) on a wet basis'], [sym(v('C', 'dry')), 'concentration (or O₂) on a dry basis'], [sym(v('B', 'ws')), 'moisture fraction of the gas (percent ÷ 100)']],
      [[sym(v('C', 'wet')), 'Konzentration (oder O₂) feucht'], [sym(v('C', 'dry')), 'Konzentration (oder O₂) trocken'], [sym(v('B', 'ws')), 'Feuchteanteil des Gases (Prozent ÷ 100)']]),
    summary: L('Drying the gas removes the water, so the other components take up a larger share: dry = wet ÷ (1 − Bws).{1} Take the moisture of the gas in the stack.{2} Oxygen is converted the same way.{3}',
               'Beim Trocknen fällt das Wasser weg, die übrigen Komponenten haben einen größeren Anteil: trocken = feucht ÷ (1 − Bws).{1} Die Feuchte des Gases im Kamin verwenden.{2} Sauerstoff wird genauso umgerechnet.{3}'),
  },
  mix: {
    math: [eq(v('E', 'm'), eqs, frac(v('C', '1'), v('L', '1')), plus, frac(v('C', '2'), v('L', '2')), plus, mo('…'), plus, frac(v('C', 'n'), v('L', 'n')))],
    where: L(
      [[sym(v('E', 'm')), 'combined exposure index (limit exceeded above 1)'], [sym(v('C', 'n')), 'measured concentration of substance n'], [sym(v('L', 'n')), 'limit of substance n, same unit and averaging time']],
      [[sym(v('E', 'm')), 'kombinierter Expositionsindex (über 1 überschritten)'], [sym(v('C', 'n')), 'gemessene Konzentration des Stoffes n'], [sym(v('L', 'n')), 'Grenzwert des Stoffes n, gleiche Einheit und Mittelungszeit']]),
    summary: L('Each substance uses up a share of its own limit; the shares are added.{1} Use the same unit and averaging time for C and L.{2} Only add substances whose effects are additive.{3}',
               'Jeder Stoff schöpft einen Anteil seines eigenen Grenzwerts aus; die Anteile werden addiert.{1} Für C und L dieselbe Einheit und Mittelungszeit verwenden.{2} Nur Stoffe mit additiver Wirkung addieren.{3}'),
  },
  sat: {
    math: [eq(v('C', 'sat'), eqs, frac(v('P', 'vap'), v('P', 'total')), times, mn('10⁶'), unit('ppm'))],
    where: L(
      [[sym(v('C', 'sat')), 'saturation concentration, ppm by volume'], [sym(v('P', 'vap')), 'vapor pressure of the pure liquid at its temperature'], [sym(v('P', 'total')), 'total pressure, same unit (1 atm = 760 mmHg = 101.325 kPa)']],
      [[sym(v('C', 'sat')), 'Sättigungskonzentration, ppm (Volumenanteil)'], [sym(v('P', 'vap')), 'Dampfdruck der reinen Flüssigkeit bei ihrer Temperatur'], [sym(v('P', 'total')), 'Gesamtdruck, gleiche Einheit (1 atm = 760 mmHg = 101,325 kPa)']]),
    summary: L('At saturation the vapor pressure equals the partial pressure of the vapor, so its share of the air is vapor pressure ÷ total pressure.{1} Use the vapor pressure at the liquid temperature.{2} The result is an upper bound for a closed headspace.{3}',
               'Bei Sättigung entspricht der Dampfdruck dem Partialdruck des Dampfes; sein Anteil an der Luft ist Dampfdruck ÷ Gesamtdruck.{1} Den Dampfdruck bei der Flüssigkeitstemperatur verwenden.{2} Das Ergebnis ist eine Obergrenze für einen geschlossenen Gasraum.{3}'),
  },
  dist: {
    math: [eq(v('L', '2'), eqs, v('L', '1'), minus, mn('20'), sub(mi('log'), mn('10')), par(frac(v('r', '2'), v('r', '1'))))],
    where: L(
      [[sym(v('L', '1')), 'sound level at the reference distance, dB'], [sym(v('L', '2')), 'sound level at the new distance, dB'], [sym(v('r', '1')), 'reference distance'], [sym(v('r', '2')), 'new distance, same unit']],
      [[sym(v('L', '1')), 'Schallpegel im Bezugsabstand, dB'], [sym(v('L', '2')), 'Schallpegel in der neuen Entfernung, dB'], [sym(v('r', '1')), 'Bezugsabstand'], [sym(v('r', '2')), 'neue Entfernung, gleiche Einheit']]),
    summary: L('Sound intensity falls with the square of the distance from a point source, which is 6.02 dB per doubling.{1} The rule needs free field and a point-like source.{2} Use it for a first estimate only.{3}',
               'Die Schallintensität nimmt mit dem Quadrat der Entfernung von einer Punktquelle ab, das sind 6,02 dB je Verdopplung.{1} Die Regel setzt Freifeld und eine punktförmige Quelle voraus.{2} Nur als erste Abschätzung verwenden.{3}'),
  },
  bg: {
    math: [eq(v('L', 's'), eqs, mn('10'), sub(mi('log'), mn('10')), par(row(sup(mn('10'), row(v('L', 't'), mo('/'), mn('10'))), mo('−'), sup(mn('10'), row(v('L', 'b'), mo('/'), mn('10'))))), unit('dB'))],
    where: L(
      [[sym(v('L', 't')), 'total level with the source running, dB'], [sym(v('L', 'b')), 'background level with the source off, dB'], [sym(v('L', 's')), 'level of the source alone, dB']],
      [[sym(v('L', 't')), 'Gesamtpegel bei laufender Quelle, dB'], [sym(v('L', 'b')), 'Fremdgeräuschpegel bei ausgeschalteter Quelle, dB'], [sym(v('L', 's')), 'Pegel der Quelle allein, dB']]),
    summary: L('Sound energies add, so the background is removed by subtracting energies, not decibel values.{1} The closer the background is to the total, the larger and less certain the correction.{2} Use the same weighting and position for both measurements.{3}',
               'Schallenergien addieren sich, deshalb wird das Fremdgeräusch durch Abziehen von Energien entfernt, nicht von Dezibelwerten.{1} Je näher das Fremdgeräusch am Gesamtpegel liegt, desto größer und unsicherer die Korrektur.{2} Für beide Messungen dieselbe Bewertung und Position verwenden.{3}'),
  },
  swl: {
    math: [eq(v('L', 'p'), eqs, v('L', 'W'), minus, mn('10'), sub(mi('log'), mn('10')), par(frac(mi('S'), row(mn('1'), mo(' '), sup(tx('m'), mn('2'))))), unit('dB')), eq(v('S', 'sphere'), eqs, mn('4'), mi('π'), sup(mi('r'), mn('2')), mo(', '), v('S', 'hemisphere'), eqs, mn('2'), mi('π'), sup(mi('r'), mn('2')))],
    where: L(
      [[sym(v('L', 'W')), 'sound power level of the source, dB'], [sym(v('L', 'p')), 'sound pressure level at distance r, dB'], [sym(mi('S')), 'area of the surface around the source, m²'], [sym(mi('r')), 'distance from the source, m']],
      [[sym(v('L', 'W')), 'Schallleistungspegel der Quelle, dB'], [sym(v('L', 'p')), 'Schalldruckpegel in der Entfernung r, dB'], [sym(mi('S')), 'Fläche der Hüllfläche um die Quelle, m²'], [sym(mi('r')), 'Entfernung von der Quelle, m']]),
    summary: L('The power of the source spreads over a surface around it, so the pressure level is the power level minus 10 log of that area.{1} Use a hemisphere for a source on a hard floor and a sphere in free air.{2} Indoors the real level is higher.{3}',
               'Die Leistung der Quelle verteilt sich auf eine Hüllfläche, der Druckpegel ist also der Leistungspegel minus 10 lg dieser Fläche.{1} Halbkugel für eine Quelle auf hartem Boden, Vollkugel im freien Raum.{2} In Räumen liegt der tatsächliche Pegel höher.{3}'),
  },
  btu: {
    math: [eq(v('Q', 'CFH'), eqs, frac(row(v('H', 'MMBtu/h'), times, sup(mn('10'), mn('6'))), v('HV', 'Btu/scf')))],
    where: L(
      [[sym(v('Q', 'CFH')), 'gas flow, standard cubic feet per hour'], [sym(v('H', 'MMBtu/h')), 'heat input, million Btu per hour'], [sym(v('HV', 'Btu/scf')), 'heating value of the gas, Btu per standard cubic foot']],
      [[sym(v('Q', 'CFH')), 'Gasvolumenstrom, Standardkubikfuß pro Stunde'], [sym(v('H', 'MMBtu/h')), 'Wärmeleistung, Mio. Btu pro Stunde'], [sym(v('HV', 'Btu/scf')), 'Heizwert des Gases, Btu pro Standardkubikfuß']]),
    summary: L('Heat input divided by the heating value gives the gas volume, with 1 MMBtu equal to 1,000,000 Btu.{1} A daily flow in MMscfd is divided by 24 to get CFH.{2} The heating value varies by several percent, so use the supplier or permit value.{3}',
               'Wärmeleistung geteilt durch den Heizwert ergibt das Gasvolumen, wobei 1 MMBtu gleich 1.000.000 Btu ist.{1} Ein Tagesvolumenstrom in MMscfd wird durch 24 geteilt, um CFH zu erhalten.{2} Der Heizwert schwankt um einige Prozent, deshalb den Wert des Versorgers oder der Genehmigung verwenden.{3}'),
  },
  gabs: {
    math: [eq(v('p', 'abs'), eqs, v('p', 'gauge'), plus, v('p', 'atm'))],
    where: L(
      [[sym(v('p', 'abs')), 'absolute pressure, measured from a vacuum'], [sym(v('p', 'gauge')), 'gauge pressure, measured from the surrounding air'], [sym(v('p', 'atm')), 'atmospheric pressure at the site, 101.325 kPa at sea level']],
      [[sym(v('p', 'abs')), 'Absolutdruck, vom Vakuum aus gemessen'], [sym(v('p', 'gauge')), 'Überdruck, von der Umgebungsluft aus gemessen'], [sym(v('p', 'atm')), 'Atmosphärendruck am Standort, 101,325 kPa auf Meereshöhe']]),
    summary: L('Absolute pressure is gauge pressure plus the atmospheric pressure.{1} The atmosphere is 101.325 kPa at sea level and lower at altitude, so use your site value.{2} Units are converted first, with 1 psi = 6.894757 kPa.{3}',
               'Der Absolutdruck ist der Überdruck plus der Atmosphärendruck.{1} Die Atmosphäre beträgt auf Meereshöhe 101,325 kPa und ist in der Höhe niedriger, also den Wert Ihres Standorts verwenden.{2} Die Einheiten werden zuerst umgerechnet, mit 1 psi = 6,894757 kPa.{3}'),
  },
  trir: {
    math: [eq(tx('TRIR'), eqs, frac(row(tx('cases'), times, mn('200,000')), tx('hours worked')))],
    where: L(
      [[sym(tx('cases')), 'number of recordable injury and illness cases in the period'], [sym(tx('hours worked')), 'total hours worked by all employees in the same period'], [sym(mn('200,000')), 'hours worked by 100 full-time workers in a year']],
      [[sym(tx('cases')), 'Zahl der erfassten Verletzungs- und Erkrankungsfälle im Zeitraum'], [sym(tx('hours worked')), 'gesamte Arbeitsstunden aller Beschäftigten im selben Zeitraum'], [sym(mn('200,000')), 'Jahresarbeitsstunden von 100 Vollzeitkräften']]),
    summary: L('The rate is the case count scaled to 200,000 hours, the yearly hours of 100 full-time workers.{1} Use the hours actually worked, and divide by 2,000 for full-time equivalents.{2} Compare only with a rate that counts the same cases over the same period.{3}',
               'Die Rate rechnet die Fallzahl auf 200.000 Stunden hoch, die Jahresstunden von 100 Vollzeitkräften.{1} Die tatsächlich geleisteten Stunden verwenden und für Vollzeitäquivalente durch 2.000 teilen.{2} Nur mit einer Rate vergleichen, die dieselben Fälle im selben Zeitraum zählt.{3}'),
  },
  wbgt: {
    math: [eq(v('WBGT', 'out'), eqs, mn('0.7'), v('t', 'nwb'), plus, mn('0.2'), v('t', 'g'), plus, mn('0.1'), v('t', 'a')), eq(v('WBGT', 'in'), eqs, mn('0.7'), v('t', 'nwb'), plus, mn('0.3'), v('t', 'g'))],
    where: L(
      [[sym(v('t', 'nwb')), 'natural wet-bulb temperature'], [sym(v('t', 'g')), 'black globe temperature'], [sym(v('t', 'a')), 'air (dry-bulb) temperature, used outdoors in sunshine only']],
      [[sym(v('t', 'nwb')), 'natürliche Feuchtkugeltemperatur'], [sym(v('t', 'g')), 'Schwarzkugel-(Globe-)Temperatur'], [sym(v('t', 'a')), 'Lufttemperatur (trocken), nur im Freien bei Sonne verwendet']]),
    summary: L('Outdoors in sun the index weights wet-bulb 0.7, globe 0.2 and air 0.1; indoors it is wet-bulb 0.7 and globe 0.3.{1} The wet bulb must be the natural, unventilated one.{2} The result is the raw index; clothing, workload and acclimatization are handled by the limit values.{3}',
               'Im Freien bei Sonne gewichtet der Index Feuchtkugel 0,7, Globe 0,2 und Luft 0,1; innen sind es Feuchtkugel 0,7 und Globe 0,3.{1} Die Feuchtkugel muss die natürliche, unbelüftete sein.{2} Das Ergebnis ist der Rohwert; Kleidung, Arbeitsintensität und Akklimatisierung regeln die Grenzwerte.{3}'),
  },
  nrr: {
    math: [eq(v('L', 'ear'), eqs, mi('L'), minus, tx('NRR'), times, mi('f'))],
    where: L(
      [[sym(v('L', 'ear')), 'protected level at the ear, dBA'], [sym(mi('L')), 'workplace noise level, dBA'], [sym(tx('NRR')), 'noise reduction rating on the label, dB'], [sym(mi('f')), 'derating factor: 0.5 (OSHA), 0.75 (muffs), 0.5 (formable plugs), 0.3 (other plugs) (NIOSH)']],
      [[sym(v('L', 'ear')), 'geschützter Pegel am Ohr, dB(A)'], [sym(mi('L')), 'Arbeitsplatz-Lärmpegel, dB(A)'], [sym(tx('NRR')), 'Noise Reduction Rating vom Etikett, dB'], [sym(mi('f')), 'Abschlagsfaktor: 0,5 (OSHA), 0,75 (Kapsel), 0,5 (formbare Stöpsel), 0,3 (sonstige Stöpsel) (NIOSH)']]),
    summary: L('The label NRR is derated before use, to half for OSHA or by 25, 50 or 70 % for NIOSH depending on the device.{1} Two protectors give the higher NRR plus 5 dB, not the sum.{2} The goal is a level under 85 dBA, and the result is an estimate for a typical wearer.{3}',
               'Der NRR vom Etikett wird vor der Verwendung abgeschlagen, bei OSHA auf die Hälfte, bei NIOSH je nach Gerät um 25, 50 oder 70 %.{1} Zwei Schützer ergeben den höheren NRR plus 5 dB, nicht die Summe.{2} Ziel ist ein Pegel unter 85 dB(A), das Ergebnis ist eine Schätzung für einen typischen Träger.{3}'),
  },
  hi: {
    math: [eq(tx('HI'), eqs, sub(mi('c'), mn('1')), plus, sub(mi('c'), mn('2')), mi('T'), plus, sub(mi('c'), mn('3')), mi('R'), plus, sub(mi('c'), mn('4')), mi('T'), mi('R'), plus, mi('…'))],
    where: L(
      [[sym(tx('HI')), 'heat index, °F or °C'], [sym(mi('T')), 'air (dry-bulb) temperature'], [sym(mi('R')), 'relative humidity, %'], [sym(sub(mi('c'), mi('i'))), 'regression coefficients, one set for °F and one for °C']],
      [[sym(tx('HI')), 'Hitzeindex, °F oder °C'], [sym(mi('T')), 'Lufttemperatur (trocken)'], [sym(mi('R')), 'relative Feuchte, %'], [sym(sub(mi('c'), mi('i'))), 'Regressionskoeffizienten, ein Satz für °F und einer für °C']]),
    summary: L('The heat index is a nine-term regression of air temperature and relative humidity.{1} It is fitted for 80 °F and 40% or more and accurate to about 1.3 °F, and the calculator marks results outside that range as rough.{2} It leaves out sun and radiant heat, so use the WBGT for outdoor work.{3}',
               'Der Hitzeindex ist eine Regression mit neun Termen aus Lufttemperatur und relativer Feuchte.{1} Sie ist für ab 80 °F und 40 % angepasst und auf etwa 1,3 °F genau, außerhalb dieses Bereichs kennzeichnet der Rechner das Ergebnis als grob.{2} Sonne und Strahlungswärme fehlen, für Arbeit im Freien nutzen Sie den WBGT.{3}'),
  },
  rnle: {
    math: [eq(tx('RWL'), eqs, tx('LC'), times, tx('HM'), times, tx('VM'), times, tx('DM'), times, tx('AM'), times, tx('FM'), times, tx('CM')), eq(tx('LI'), eqs, frac(mi('L'), tx('RWL')))],
    where: L(
      [[sym(tx('RWL')), 'recommended weight limit, kg or lb'], [sym(tx('LC')), 'load constant, 23 kg or 51 lb'], [sym(tx('HM'), mo(','), tx('VM'), mo(','), tx('DM'), mo(','), tx('AM')), 'multipliers for horizontal distance, vertical height, travel distance and asymmetry'], [sym(tx('FM'), mo(','), tx('CM')), 'frequency and coupling multipliers from the manual tables'], [sym(mi('L')), 'load weight, kg or lb']],
      [[sym(tx('RWL')), 'empfohlenes Lastgewicht, kg oder lb'], [sym(tx('LC')), 'Lastkonstante, 23 kg oder 51 lb'], [sym(tx('HM'), mo(','), tx('VM'), mo(','), tx('DM'), mo(','), tx('AM')), 'Faktoren für horizontalen Abstand, Höhe, Hubweg und Asymmetrie'], [sym(tx('FM'), mo(','), tx('CM')), 'Frequenz- und Griffaktor aus den Tabellen des Handbuchs'], [sym(mi('L')), 'Lastgewicht, kg oder lb']]),
    summary: L('A load constant of 23 kg is reduced by six multipliers, four of which come from formulas and two from tables.{1} Limits for H, V and A set the RWL to zero when they are exceeded.{2} The lifting index is the load divided by the RWL, and NIOSH aims for 1.0 or less.{3}',
               'Eine Lastkonstante von 23 kg wird durch sechs Faktoren verringert, vier aus Formeln und zwei aus Tabellen.{1} Grenzen für H, V und A setzen den RWL bei Überschreitung auf null.{2} Der Lifting Index ist die Last geteilt durch den RWL, und NIOSH strebt 1,0 oder weniger an.{3}'),
  },
  muc: {
    math: [eq(tx('MUC'), eqs, tx('APF'), times, mi('L')), eq(tx('APF'), sub(mi(''), tx('req')), eqs, frac(mi('C'), mi('L')))],
    where: L(
      [[sym(tx('MUC')), 'maximum use concentration'], [sym(tx('APF')), 'assigned protection factor of the respirator'], [sym(mi('L')), 'exposure limit'], [sym(mi('C')), 'measured airborne concentration']],
      [[sym(tx('MUC')), 'Höchstkonzentration'], [sym(tx('APF')), 'Schutzfaktor des Atemschutzgeräts'], [sym(mi('L')), 'Grenzwert'], [sym(mi('C')), 'gemessene Konzentration in der Luft']]),
    summary: L('The maximum use concentration is the protection factor times the limit, and the factor a situation needs is the concentration divided by the limit.{1} The factors come from published US and UK/EU tables and local rules differ.{2} The test covers the APF only, not filters, fit or IDLH.{3}',
               'Die Höchstkonzentration ist Schutzfaktor mal Grenzwert, und der in einer Situation nötige Faktor ist die Konzentration geteilt durch den Grenzwert.{1} Die Faktoren stammen aus veröffentlichten US- und UK/EU-Tabellen, lokale Vorschriften weichen ab.{2} Der Test deckt nur den APF ab, nicht Filter, Dichtsitz oder IDLH.{3}'),
  },
  fall: {
    math: [eq(sub(mi('D'), tx('req')), eqs, sub(mi('D'), tx('free fall')), plus, sub(mi('D'), tx('decel')), plus, sub(mi('D'), tx('stretch')), plus, sub(mi('D'), tx('margin')))],
    where: L(
      [[sym(sub(mi('D'), tx('req'))), 'required clearance below the working surface'], [sym(sub(mi('D'), tx('free fall'))), 'free fall distance before the system loads'], [sym(sub(mi('D'), tx('decel'))), 'deceleration distance of the energy absorber'], [sym(sub(mi('D'), tx('stretch'))), 'harness and D-ring stretch'], [sym(sub(mi('D'), tx('margin'))), 'safety margin']],
      [[sym(sub(mi('D'), tx('req'))), 'nötiger Freiraum unter der Arbeitsfläche'], [sym(sub(mi('D'), tx('free fall'))), 'Freifallhöhe, bevor das System belastet wird'], [sym(sub(mi('D'), tx('decel'))), 'Bremsweg des Falldämpfers'], [sym(sub(mi('D'), tx('stretch'))), 'Dehnung von Gurt und Öse'], [sym(sub(mi('D'), tx('margin'))), 'Sicherheitsreserve']]),
    summary: L('The required clearance is the sum of free fall, deceleration distance, stretch and a margin.{1} OSHA caps the arresting force at 1,800 lb and the deceleration distance at 3.5 ft, with a 6 ft free fall as the design basis.{2} Stretch and margin are not set by the rule, so take them from the manufacturer.{3}',
               'Der nötige Freiraum ist die Summe aus Freifall, Bremsweg, Dehnung und Reserve.{1} OSHA begrenzt die Fangstoßkraft auf 1.800 lb und den Bremsweg auf 3,5 ft, mit 6 ft Freifall als Bemessungsgrundlage.{2} Dehnung und Reserve legt die Regel nicht fest, nehmen Sie sie vom Hersteller.{3}'),
  },
  o3a: {
    math: [eq(sub(mi('D'), tx('post')), eqs, tx('Feb 1'), sub(mi('Y'), tx('+1')), mo(','), mspace(), sub(mi('D'), tx('submit')), eqs, tx('Mar 2'), sub(mi('Y'), tx('+1')), mo(','), mspace(), sub(mi('D'), tx('keep')), eqs, tx('Dec 31'), mo(' '), par(mi('Y'), plus, mn('5')))],
    where: L(
      [[sym(mi('Y')), 'calendar year covered by the records'], [sym(sub(mi('D'), tx('post'))), 'latest posting date, kept up until April 30'], [sym(sub(mi('D'), tx('submit'))), 'electronic submission date for covered establishments'], [sym(sub(mi('D'), tx('keep'))), 'last day of the five-year retention period']],
      [[sym(mi('Y')), 'Kalenderjahr der Aufzeichnungen'], [sym(sub(mi('D'), tx('post'))), 'spätester Aushangtermin, Aushang bis 30. April'], [sym(sub(mi('D'), tx('submit'))), 'Termin der elektronischen Übermittlung für betroffene Betriebe'], [sym(sub(mi('D'), tx('keep'))), 'letzter Tag der fünfjährigen Aufbewahrung']]),
    summary: L('The annual summary must be posted by February 1 of the next year and kept up until April 30.{1} Covered establishments submit it electronically by March 2.{2} Records are kept for five years after the end of the calendar year they cover.{3}',
               'Die Jahreszusammenfassung muss bis 1. Februar des Folgejahres ausgehängt werden und bis 30. April hängen bleiben.{1} Betroffene Betriebe übermitteln sie bis 2. März elektronisch.{2} Aufzeichnungen werden fünf Jahre nach Ende des erfassten Kalenderjahres aufbewahrt.{3}'),
  },
  osr: {
    math: [eq(sub(mi('T'), tx('report')), eqs, sub(mi('T'), tx('learned')), plus, sub(mi('N'), tx('limit')), mo(','), mspace(), sub(mi('N'), tx('limit')), eqs, mn('8'), mo(' '), tx('h (fatality)'), mo(','), mspace(), mn('24'), mo(' '), tx('h (other)'))],
    where: L(
      [[sym(sub(mi('T'), tx('learned'))), 'date and time the employer or an agent learned of the event'], [sym(sub(mi('N'), tx('limit'))), 'reporting limit in hours'], [sym(sub(mi('T'), tx('report'))), 'time by which the report must be made']],
      [[sym(sub(mi('T'), tx('learned'))), 'Datum und Uhrzeit der Kenntnis des Arbeitgebers oder Beauftragten'], [sym(sub(mi('N'), tx('limit'))), 'Meldefrist in Stunden'], [sym(sub(mi('T'), tx('report'))), 'Zeitpunkt, bis zu dem gemeldet werden muss']]),
    summary: L('A work-related fatality must be reported to OSHA within 8 hours, and an in-patient hospitalization, amputation or loss of an eye within 24 hours.{1} The clock starts when the employer or an agent learns of the event.{2} A death counts only within 30 days of the incident, the other events only within 24 hours of it.{3}',
               'Ein arbeitsbedingter Todesfall muss binnen 8 Stunden, eine stationäre Aufnahme, Amputation oder ein Augenverlust binnen 24 Stunden an OSHA gemeldet werden.{1} Die Frist beginnt mit der Kenntnis des Arbeitgebers oder Beauftragten.{2} Ein Todesfall zählt nur innerhalb von 30 Tagen nach dem Vorfall, die übrigen Ereignisse nur innerhalb von 24 Stunden.{3}'),
  },
  acc: {
    math: [eq(sub(mi('D'), tx('deadline')), eqs, sub(mi('D'), tx('start')), plus, sub(mi('N'), tx('limit')), mo(','), mspace(), sub(mi('N'), tx('left')), eqs, sub(mi('N'), tx('limit')), minus, par(sub(mi('D'), tx('check')), minus, sub(mi('D'), tx('start'))))],
    where: L(
      [[sym(sub(mi('D'), tx('start'))), 'date the waste began to accumulate'], [sym(sub(mi('N'), tx('limit'))), 'time limit in days: 90 (LQG), 180 or 270 (SQG)'], [sym(sub(mi('D'), tx('check'))), 'date being checked'], [sym(sub(mi('N'), tx('left'))), 'days left, negative if the limit is exceeded']],
      [[sym(sub(mi('D'), tx('start'))), 'Datum des Lagerbeginns'], [sym(sub(mi('N'), tx('limit'))), 'Lagerfrist in Tagen: 90 (LQG), 180 oder 270 (SQG)'], [sym(sub(mi('D'), tx('check'))), 'geprüftes Datum'], [sym(sub(mi('N'), tx('left'))), 'verbleibende Tage, negativ bei Überschreitung']]),
    summary: L('A small quantity generator may accumulate for 180 days, or 270 days if the disposal site is 200 miles or more away.{1} A large quantity generator may accumulate for 90 days, with an extension of up to 30 days only by the Regional Administrator.{2} The calculator counts the start date as day zero and does not cover satellite areas or F006.{3}',
               'Ein kleiner Erzeuger darf 180 Tage lagern, oder 270 Tage bei einer Entsorgungsanlage in 200 Meilen oder mehr Entfernung.{1} Ein großer Erzeuger darf 90 Tage lagern, eine Verlängerung um bis zu 30 Tage gewährt nur der Regionalverwalter.{2} Der Rechner zählt das Startdatum als Tag null und deckt weder Satellitenlager noch F006 ab.{3}'),
  },
  gen: {
    math: [eq(sub(mi('M'), tx('counted')), eqs, sub(mi('M'), tx('generated')), minus, sub(mi('M'), tx('exempt')), mo(','), mspace(), tx('LQG if acute > 1 kg, non-acute ≥ 1,000 kg or residues > 100 kg'))],
    where: L(
      [[sym(sub(mi('M'), tx('generated'))), 'waste generated in the calendar month'], [sym(sub(mi('M'), tx('exempt'))), 'amounts that do not count under 262.13(c) and (d)'], [sym(sub(mi('M'), tx('counted'))), 'quantity compared with Table 1']],
      [[sym(sub(mi('M'), tx('generated'))), 'im Kalendermonat angefallener Abfall'], [sym(sub(mi('M'), tx('exempt'))), 'nach 262.13(c) und (d) nicht zählende Mengen'], [sym(sub(mi('M'), tx('counted'))), 'mit Tabelle 1 verglichene Menge']]),
    summary: L('The counted quantity is what is generated in the month minus what does not count.{1} Acute waste above 1 kg, non-acute waste of 1,000 kg or more, or cleanup residues above 100 kg make a large quantity generator.{2} The category is set monthly and states may differ.{3}',
               'Die gezählte Menge ist die im Monat angefallene Menge minus die nicht zählenden Mengen.{1} Akuter Abfall über 1 kg, nicht akuter Abfall ab 1.000 kg oder Rückstände über 100 kg machen einen großen Erzeuger.{2} Die Kategorie gilt monatlich, Bundesstaaten können abweichen.{3}'),
  },
  lux: {
    math: [eq(sub(mi('Φ'), tx('total')), eqs, frac(mi('E'), times, mi('A'), row(sub(mi('C'), tx('U')), times, sub(mi('L'), tx('LF')))), mo(','), mspace(), mi('n'), eqs, mi('⌈'), frac(sub(mi('Φ'), tx('total')), sub(mi('Φ'), tx('fixture'))), mi('⌉'))],
    where: L(
      [[sym(mi('E')), 'required illumination from Table D-3 (foot-candles, or lux)'], [sym(mi('A')), 'floor area to light'], [sym(sub(mi('C'), tx('U'))), 'utilization factor'], [sym(sub(mi('L'), tx('LF'))), 'light loss factor'], [sym(sub(mi('Φ'), tx('fixture'))), 'lumens of one fixture'], [sym(mi('n')), 'number of fixtures, rounded up']],
      [[sym(mi('E')), 'geforderte Beleuchtungsstärke aus Tabelle D-3 (Foot-Candles oder Lux)'], [sym(mi('A')), 'zu beleuchtende Grundfläche'], [sym(sub(mi('C'), tx('U'))), 'Nutzungsgrad'], [sym(sub(mi('L'), tx('LF'))), 'Wartungsfaktor'], [sym(sub(mi('Φ'), tx('fixture'))), 'Lumen einer Leuchte'], [sym(mi('n')), 'Leuchtenzahl, aufgerundet']]),
    summary: L('OSHA sets 3, 5, 10 or 30 foot-candles by area type.{1} The lumen method divides illumination times area by the utilization and light loss factors, then rounds the fixtures up.{2} It gives an average, so check the layout with a light meter.{3}',
               'OSHA nennt je nach Bereich 3, 5, 10 oder 30 Foot-Candles.{1} Das Lumenverfahren teilt Beleuchtungsstärke mal Fläche durch Nutzungs- und Wartungsfaktor und rundet die Leuchten auf.{2} Es liefert einen Mittelwert, prüfen Sie die Anordnung mit einem Luxmeter.{3}'),
  },
  lad: {
    math: [eq(sub(mi('L'), tx('work')), eqs, frac(mi('h'), sqrt(mn('1'), minus, sup(mi('r'), mn('2')))), mo(','), mspace(), sub(mi('S'), tx('base')), eqs, mi('r'), times, sub(mi('L'), tx('work')), mo(','), mspace(), mi('θ'), eqs, mi('arccos'), mi('r'))],
    where: L(
      [[sym(mi('h')), 'height of the top support above the ground'], [sym(mi('r')), 'ratio of base distance to working length: 1/4, or 1/8 for wood job-made ladders with spliced rails'], [sym(sub(mi('L'), tx('work'))), 'working length along the ladder from the foot to the top support'], [sym(sub(mi('S'), tx('base'))), 'horizontal distance from the top support to the foot'], [sym(mi('θ')), 'angle between the ladder and the ground']],
      [[sym(mi('h')), 'Höhe des oberen Auflagepunkts über dem Boden'], [sym(mi('r')), 'Verhältnis von Fußabstand zu Arbeitslänge: 1/4, bei selbstgebauten Holzleitern mit gestoßenen Holmen 1/8'], [sym(sub(mi('L'), tx('work'))), 'Arbeitslänge entlang der Leiter vom Fuß bis zum Auflagepunkt'], [sym(sub(mi('S'), tx('base'))), 'waagerechter Abstand vom Auflagepunkt zum Fuß'], [sym(mi('θ')), 'Winkel zwischen Leiter und Boden']]),
    summary: L('The base distance is one quarter of the working length along the ladder, so the angle is 75.5 degrees and the working length is 1.0328 times the height.{1} Wood job-made ladders with spliced rails use one eighth.{2} The side rails must extend 3 ft above the landing.{3}',
               'Der Fußabstand ist ein Viertel der Arbeitslänge entlang der Leiter, der Winkel also 75,5 Grad und die Arbeitslänge das 1,0328-Fache der Höhe.{1} Selbstgebaute Holzleitern mit gestoßenen Holmen verwenden ein Achtel.{2} Die Holme müssen 0,9 m über den Absatz hinausragen.{3}'),
  },
  daw: {
    math: [eq(tx('days away'), eqs, par(sub(mi('D'), tx('return')), minus, sub(mi('D'), tx('injury'))), minus, mn('1'), mo(','), mspace(), tx('recorded'), eqs, mi('min'), par(tx('days away'), mo(','), mn('180')))],
    where: L(
      [[sym(sub(mi('D'), tx('injury'))), 'date of the injury or the start of the illness (not counted)'], [sym(sub(mi('D'), tx('return'))), 'date of the return to work or of the recommended return'], [sym(tx('days away')), 'calendar days from the day after the injury to the day before the return']],
      [[sym(sub(mi('D'), tx('injury'))), 'Datum der Verletzung oder des Erkrankungsbeginns (wird nicht gezählt)'], [sym(sub(mi('D'), tx('return'))), 'Datum der Rückkehr oder der empfohlenen Rückkehr'], [sym(tx('days away')), 'Kalendertage vom Tag nach dem Unfall bis zum Tag vor der Rückkehr']]),
    summary: L('The days away are the calendar days between the injury and the return, minus one, because the day of the injury is not counted.{1} The count ends on the recommended return, and the employer may cap it at 180.{2} The calculator does not decide recordability or count restricted days.{3}',
               'Die Ausfalltage sind die Kalendertage zwischen Unfall und Rückkehr minus eins, weil der Unfalltag nicht mitzählt.{1} Die Zählung endet bei der empfohlenen Rückkehr, und der Arbeitgeber darf sie bei 180 begrenzen.{2} Der Rechner entscheidet weder über die Aufzeichnungspflicht noch zählt er Tage mit eingeschränkter Arbeit.{3}'),
  },
  hsl: {
    math: [eq(tx('RAL'), eqs, mn('59.9'), minus, mn('14.1'), sub(mi('log'), mn('10')), mi('M')), eq(tx('REL'), eqs, mn('56.7'), minus, mn('11.5'), sub(mi('log'), mn('10')), mi('M'))],
    where: L(
      [[sym(tx('RAL')), 'recommended alert limit for unacclimatized workers, °C-WBGT'], [sym(tx('REL')), 'recommended exposure limit for acclimatized workers, °C-WBGT'], [sym(mi('M')), 'metabolic rate, W']],
      [[sym(tx('RAL')), 'empfohlener Warngrenzwert für nicht akklimatisierte Beschäftigte, °C-WBGT'], [sym(tx('REL')), 'empfohlener Expositionsgrenzwert für akklimatisierte Beschäftigte, °C-WBGT'], [sym(mi('M')), 'Stoffwechselrate, W']]),
    summary: L('NIOSH gives the limits as a WBGT that falls with the logarithm of the metabolic rate, lower for unacclimatized workers.{1} Two-layer or impermeable clothing lowers both limits by 2 or 4 °C, a judgment rather than a tested value.{2} A positive margin means the measured WBGT is below the limit; shorter work periods are not calculated.{3}',
               'NIOSH gibt die Grenzwerte als WBGT an, der mit dem Logarithmus der Stoffwechselrate sinkt und für nicht akklimatisierte Beschäftigte niedriger liegt.{1} Zweilagige oder undurchlässige Kleidung senkt beide Grenzwerte um 2 oder 4 °C, eine Einschätzung und kein getesteter Wert.{2} Ein positiver Abstand heißt, der gemessene WBGT liegt unter dem Grenzwert; kürzere Arbeitszeiten werden nicht berechnet.{3}'),
  },
  ndose: {
    math: [
      eq(mi('T'), eqs, frac(row(mn('8'), unit('h')), sup(mn('2'), row(par(mi('L'), minus, mn('90')), mo('/'), mn('5'))))),
      eq(mi('D'), eqs, mn('100'), times, par(frac(v('C', '1'), v('T', '1')), plus, frac(v('C', '2'), v('T', '2')), plus, mo('…'))),
      eq(tx('TWA'), eqs, mn('16.61'), times, sub(mi('log'), mn('10')), par(frac(mi('D'), mn('100'))), plus, mn('90')),
    ],
    where: L(
      [[sym(mi('L')), 'A-weighted sound level, dBA (slow)'], [sym(mi('T')), 'reference duration for that level, h'], [sym(v('C', 'n')), 'hours spent at level n'],
       [sym(mi('D')), 'noise dose, % (100 % = OSHA limit)'], [sym(tx('TWA')), '8-hour time-weighted average, dBA']],
      [[sym(mi('L')), 'A-bewerteter Schallpegel, dB(A) (slow)'], [sym(mi('T')), 'Bezugsdauer für diesen Pegel, h'], [sym(v('C', 'n')), 'Stunden bei Pegel n'],
       [sym(mi('D')), 'Lärmdosis, % (100 % = OSHA-Grenzwert)'], [sym(tx('TWA')), '8-Stunden-Mittelwert, dB(A)']]),
    summary: L('Each level has an allowed time that halves for every 5 dB above 90 dBA.{1} The dose adds the time at each level as a share of its allowed time.{2} The TWA turns the dose back into one level over 8 hours.{3}',
               'Jeder Pegel hat eine zulässige Zeit, die sich je 5 dB über 90 dB(A) halbiert.{1} Die Dosis summiert die Zeit bei jedem Pegel als Anteil der zulässigen Zeit.{2} Der Mittelwert rechnet die Dosis in einen Pegel über 8 Stunden zurück.{3}'),
  },
  iso: {
    math: [
      eq(mi('I'), eqs, frac(
        row(mn('100'), v('T', 's'), mo('['), v('K', '4'), v('V', 'lc'), plus, par(frac(row(v('V', 'm'), mi('Y')), v('T', 'm'))), par(v('P', 'bar'), plus, frac(mi('ΔH'), mn('13.6'))), mo(']')),
        row(mn('60'), mi('θ'), v('v', 's'), v('P', 's'), v('A', 'n')))),
    ],
    where: L(
      [[sym(mi('I')), 'percent isokinetic (accept 90 to 110 %)'], [sym(v('T', 's')), 'average stack temperature, °R (°F + 460)'], [sym(v('T', 'm')), 'average meter temperature, °R'],
       [sym(v('K', '4')), '0.002669 (in. Hg)(ft³)/(ml)(°R)'], [sym(v('V', 'lc')), 'liquid collected in impingers and silica gel, ml'], [sym(v('V', 'm')), 'dry gas meter volume, dcf'],
       [sym(mi('Y')), 'meter calibration factor'], [sym(v('P', 'bar')), 'barometric pressure, in. Hg'], [sym(mi('ΔH')), 'average orifice pressure drop, in. H₂O'],
       [sym(mi('θ')), 'sampling time, min'], [sym(v('v', 's')), 'stack gas velocity, ft/s'], [sym(v('P', 's')), 'absolute stack pressure, in. Hg'], [sym(v('A', 'n')), 'nozzle cross-section, ft²']],
      [[sym(mi('I')), 'Prozent Isokinetik (gültig 90 bis 110 %)'], [sym(v('T', 's')), 'mittlere Abgastemperatur, °R (°F + 460)'], [sym(v('T', 'm')), 'mittlere Zählertemperatur, °R'],
       [sym(v('K', '4')), '0,002669 (in. Hg)(ft³)/(ml)(°R)'], [sym(v('V', 'lc')), 'in Impingern und Silicagel gesammelte Flüssigkeit, ml'], [sym(v('V', 'm')), 'Gaszählervolumen, dcf'],
       [sym(mi('Y')), 'Kalibrierfaktor des Gaszählers'], [sym(v('P', 'bar')), 'Luftdruck, in. Hg'], [sym(mi('ΔH')), 'mittlerer Blendendruckabfall, in. H₂O'],
       [sym(mi('θ')), 'Messdauer, min'], [sym(v('v', 's')), 'Abgasgeschwindigkeit, ft/s'], [sym(v('P', 's')), 'absoluter Druck im Kamin, in. Hg'], [sym(v('A', 'n')), 'Düsenquerschnitt, ft²']]),
    summary: L('I compares the gas the train really drew with what a nozzle of that size would draw at the stack velocity.{1} The meter volume is corrected for temperature and pressure, and the condensate is added as vapour.{2} A run is valid at 90 to 110 %.{3}',
               'I vergleicht das tatsächlich gezogene Gas mit dem, was eine Düse dieser Größe bei der Kamingeschwindigkeit ziehen würde.{1} Das Zählervolumen wird für Temperatur und Druck korrigiert, das Kondensat als Dampf addiert.{2} Ein Lauf ist bei 90 bis 110 % gültig.{3}'),
  },
  pmc: {
    math: [
      eq(v('V', 'm(std)'), eqs, v('K', '1'), mi('Y'), frac(row(v('V', 'm'), par(v('P', 'bar'), plus, frac(mi('ΔH'), mn('13.6')))), v('T', 'm'))),
      eq(v('c', 's'), eqs, frac(row(v('K', '3'), v('m', 'n')), v('V', 'm(std)')), mo(','), mspace(), v('E', 'm'), eqs, v('c', 's'), times, v('Q', 'sd'), times, mn('60'), times, mn('1.429'), times, sup(mn('10'), row(minus, mn('4')))),
    ],
    where: L(
      [[sym(v('V', 'm(std)')), 'dry sample volume at 68 °F and 29.92 in. Hg, dscf'], [sym(v('K', '1')), '17.64 °R/in. Hg'], [sym(v('K', '3')), '0.0154 gr/mg'],
       [sym(v('m', 'n')), 'particulate catch, mg (acetone blank subtracted)'], [sym(v('c', 's')), 'concentration, gr/dscf (× 2288.4 = mg/dscm)'], [sym(v('Q', 'sd')), 'dry flow, dscfm'],
       [sym(v('E', 'm')), 'mass rate, lb/h'], [sym(v('V', 'm')), 'dry gas meter volume, dcf'], [sym(mi('Y')), 'meter calibration factor'],
       [sym(v('P', 'bar')), 'barometric pressure, in. Hg'], [sym(mi('ΔH')), 'orifice pressure drop, in. H₂O'], [sym(v('T', 'm')), 'meter temperature, °R']],
      [[sym(v('V', 'm(std)')), 'trockenes Probevolumen bei 68 °F und 29,92 in. Hg, dscf'], [sym(v('K', '1')), '17,64 °R/in. Hg'], [sym(v('K', '3')), '0,0154 gr/mg'],
       [sym(v('m', 'n')), 'Staubmasse, mg (nach Abzug des Acetonblindwerts)'], [sym(v('c', 's')), 'Konzentration, gr/dscf (× 2288,4 = mg/dscm)'], [sym(v('Q', 'sd')), 'trockener Volumenstrom, dscfm'],
       [sym(v('E', 'm')), 'Massenstrom, lb/h'], [sym(v('V', 'm')), 'Gaszählervolumen, dcf'], [sym(mi('Y')), 'Kalibrierfaktor des Gaszählers'],
       [sym(v('P', 'bar')), 'Luftdruck, in. Hg'], [sym(mi('ΔH')), 'Blendendruckabfall, in. H₂O'], [sym(v('T', 'm')), 'Zählertemperatur, °R']]),
    summary: L('First correct the metered gas to standard conditions.{1} The concentration is the catch mass divided by that volume.{2} With the dry flow it becomes a mass rate.{3}',
               'Zuerst das gemessene Gas auf Standardbedingungen umrechnen.{1} Die Konzentration ist die Staubmasse geteilt durch dieses Volumen.{2} Mit dem trockenen Volumenstrom ergibt sich ein Massenstrom.{3}'),
  },
};
