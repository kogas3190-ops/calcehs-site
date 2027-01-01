// content.mjs — everything an editor (or the daily agent) changes lives here.
// build.mjs turns it into static pages. Run:  node build.mjs   (output: dist/)

const L = (en, de) => ({ en, de });

export const SITE = {
  name: 'calcehs',
  baseUrl: 'https://calcehs.com',
  updated: '2026-12-06',
  // Date of the last change to the home page; used as its sitemap lastmod.
  modified: '2026-12-19',
  verified: '2026-12-05',
  // German pages are built but NOT published until this is true AND the impressum below is filled in.
  enableDe: false,
  // Optional. If set, it is shown on the About page.
  contactEmail: 'contact@calcehs.com',
  // Required for German pages (the build stops if enableDe is true and a field is empty).
  impressum: { name: '', address: '', email: '' },
  // Google AdSense publisher ID. Adds the site-verification meta tag and /ads.txt. No ad code is loaded by this alone.
  adsenseClient: 'ca-pub-6314440172029214',
};

export const UI = {
  en: {
    htmlLang: 'en', locale: { dec: '.', th: ',' },
    skip: 'Skip to content',
    allCalcs: 'All calculators',
    onThisPage: 'On this page',
    menu: 'Menu',
    closeMenu: 'Close menu',
    searchCalcs: 'Search calculators',
    noMatch: 'No calculator matches.',
    browse: 'Browse calculators',
    result: 'Result',
    calculator: 'Calculator',
    formula: 'Formula',
    how: 'How it works',
    where: 'Where',
    notes: 'Notes',
    backToText: 'Back to the text',
    example: 'Worked example',
    mistakes: 'Check before you use the result',
    faq: 'Frequently asked questions',
    related: 'Related calculators',
    about: 'About',
    privacy: 'Privacy',
    methodology: 'How we verify',
    impressum: 'Legal notice',
    switchTo: 'Deutsch',
    disclaimer: 'Calculation aid only. Results are not a compliance determination. Check the reference conditions and methods required by your regulation, permit or standard before using a figure in a report.',
    updated: 'Last reviewed',
    sources: 'Sources',
    verdict: 'What the result means',
    checked: 'Figures and statements on this page were checked against these pages on',
    homeTitle: 'EPA Stack Test & OSHA Exposure Calculators | calcehs',
    homeH1: 'EPA stack testing and OSHA exposure calculators',
    homeAbout: `<h2>How to use this site</h2>
<p>calcehs is built for people who do the arithmetic of environmental, health and safety work: stack testers and emission engineers, industrial hygienists, safety officers, plant operators and students preparing for the same jobs. Pick a group below, open a calculator, and compare the result with the worked example on the same page before you rely on it.</p>
<p>The <strong>stack emissions</strong> group follows a test from field data to a reportable number: normal volume, wet and dry basis, oxygen correction, EPA Method 2, 4 and 5 calculations and emission rates. The <strong>gas concentration</strong> group converts between ppm, mg/m³ and vol-%, and compares vapor and lower explosive limits. <strong>Exposure and ventilation</strong> covers time-weighted averages, mixtures, air changes and duct airflow, and <strong>noise</strong> covers decibel addition and the OSHA noise dose.</p>
<p>Formulas come from primary sources such as US EPA test methods, the Code of Federal Regulations and the NIOSH Pocket Guide. How each calculator is checked is described on the <a href="/methodology/">methodology page</a>.</p>`,
    homeLead: 'Free, browser-based calculators for gas concentrations, stack emission corrections, ventilation, noise and exposure averages. Every page shows the formula it uses, the assumptions behind it and a worked example.',
    homeDesc: 'Free calculators for EPA Methods 2, 4, 5 and 19, O₂ correction, %LEL, noise dose and 8-hour TWA, each with formula, worked example and cited source.',
    pageNotFound: 'Page not found',
    backHome: 'Back to all calculators',
  },
  de: {
    htmlLang: 'de', locale: { dec: ',', th: '.' },
    skip: 'Zum Inhalt springen',
    allCalcs: 'Alle Rechner',
    onThisPage: 'Auf dieser Seite',
    menu: 'Menü',
    closeMenu: 'Menü schließen',
    searchCalcs: 'Rechner suchen',
    noMatch: 'Kein Rechner gefunden.',
    browse: 'Rechner durchsuchen',
    result: 'Ergebnis',
    calculator: 'Rechner',
    formula: 'Formel',
    how: 'So wird gerechnet',
    where: 'Dabei ist',
    notes: 'Anmerkungen',
    backToText: 'Zurück zum Text',
    example: 'Rechenbeispiel',
    mistakes: 'Vor der Verwendung prüfen',
    faq: 'Häufige Fragen',
    related: 'Weitere Rechner',
    about: 'Über calcehs',
    privacy: 'Datenschutz',
    methodology: 'Methodik',
    impressum: 'Impressum',
    switchTo: 'English',
    disclaimer: 'Nur eine Rechenhilfe. Die Ergebnisse sind keine Konformitätsbewertung. Prüfen Sie vor der Verwendung in einem Bericht die Bezugsbedingungen und Verfahren, die Ihre Vorschrift, Genehmigung oder Norm verlangt.',
    updated: 'Zuletzt geprüft',
    sources: 'Quellen',
    verdict: 'Was das Ergebnis bedeutet',
    checked: 'Zahlen und Aussagen auf dieser Seite wurden an diesen Seiten geprüft am',
    homeTitle: 'calcehs – Rechner für Gase, Emissionen, Lärm und Exposition',
    homeH1: 'Rechner für Umwelt- und Arbeitsschutz',
    homeAbout: `<h2>So nutzen Sie diese Seite</h2>
<p>calcehs richtet sich an alle, die im Umwelt- und Arbeitsschutz rechnen: Messstellen und Emissionsingenieure, Arbeitshygieniker, Sicherheitsfachkräfte, Anlagenbetreiber und Studierende. Gruppe wählen, Rechner öffnen und das Ergebnis mit dem Rechenbeispiel auf derselben Seite vergleichen, bevor Sie sich darauf verlassen.</p>
<p>Die Gruppe <strong>Abgas und Emissionen</strong> folgt einer Messung von den Felddaten bis zur berichtbaren Zahl. <strong>Gaskonzentration</strong> rechnet zwischen ppm, mg/m³ und Vol.-% um und vergleicht Dampfkonzentrationen mit der unteren Explosionsgrenze. <strong>Exposition und Lüftung</strong> umfasst Mittelwerte, Gemische, Luftwechsel und Kanalvolumenstrom, <strong>Lärm</strong> die Pegeladdition und die OSHA-Lärmdosis.</p>
<p>Formeln stammen aus Primärquellen wie den US-EPA-Prüfverfahren, dem Code of Federal Regulations und dem NIOSH Pocket Guide. Wie jeder Rechner geprüft wird, steht auf der <a href="/de/methodik/">Methodik-Seite</a>.</p>`,
    homeLead: 'Kostenlose Rechner im Browser für Gaskonzentrationen, Emissionsumrechnungen, Lüftung, Lärm und Expositionsmittelwerte. Jede Seite zeigt die verwendete Formel, ihre Annahmen und ein Rechenbeispiel.',
    homeDesc: 'Kostenlose Rechner für Arbeits- und Umweltschutz: ppm in mg/m³, Sauerstoffbezug, Normvolumen, Verdünnung, Dezibel addieren, Luftvolumenstrom, Druckeinheiten, Schichtmittelwert.',
    pageNotFound: 'Seite nicht gefunden',
    backHome: 'Zurück zu allen Rechnern',
  },
};

// Page texts for About / Privacy / Impressum (HTML allowed).
export const LEGAL = {
  methodology: {
    slug: L('methodology', 'methodik'),
    title: L('How we verify the calculators', 'So prüfen wir die Rechner'),
    html: L(
      `<p>This page explains how the numbers on calcehs are produced and checked, so that you can judge how far to rely on them.</p>
<h2>Where formulas and constants come from</h2>
<p>Every calculator is based on a primary source: a US EPA test method (40 CFR Part 60, Appendix A), a regulation in the Code of Federal Regulations such as 29 CFR 1910.95 or 1910.1000, the NIOSH Pocket Guide to Chemical Hazards, or a German or EU legal text where a page refers to one. Textbook relations such as Dalton's law are used only where a primary source applies them. The sources are listed at the bottom of each calculator page with the date they were last checked.</p>
<h2>Reference conditions differ</h2>
<p>The most common source of wrong results is a mismatch of reference conditions, not arithmetic. US EPA stack-testing methods work at 68 °F (528 °R) and 29.92 in. Hg. Many European rules use normal conditions of 0 °C and 101.325 kPa, and workplace limits are often stated at 20 °C or 25 °C. Where a calculator depends on such a choice it shows it as an input or states it in the formula, and the page for ppm and mg/m³ lets you choose 0, 20 or 25 °C. Always use the conditions written in the rule, permit or standard that applies to you.</p>
<h2>How a calculator is tested</h2>
<p>Before a page is published, its calculation code is run against reference values. A reference value is either printed in the source itself, for example the worked example in 29 CFR 1910.1000(d)(2) or Table A-1 of the OSHA noise standard, or calculated independently of the page code. If a calculator disagrees with one of its reference values, the site build stops and nothing is published. Results are rounded for display only; the calculation itself is not rounded.</p>
<h2>How the text is written</h2>
<p>Page text is drafted with the help of AI tools and then checked against the sources listed on the page. Equations are typeset from the source equations and must say the same as the calculation code. A page shows the date it was last reviewed and the date its sources were last checked.</p>
<h2>Corrections and limits</h2>
<p>When an error is confirmed, the page is corrected and its review date updated. Reports of errors are welcome at the contact address on the About page. Regulations change, so a calculator may lag behind a recent amendment; the document that sets your limit always takes precedence. The calculators are aids for engineering calculations. They are not legal advice and not a compliance determination.</p>`,
      `<p>Diese Seite erklärt, wie die Zahlen auf calcehs entstehen und geprüft werden, damit Sie beurteilen können, wie weit Sie sich darauf stützen.</p>
<h2>Woher Formeln und Konstanten stammen</h2>
<p>Jeder Rechner beruht auf einer Primärquelle: einem US-EPA-Prüfverfahren (40 CFR Part 60, Appendix A), einer Vorschrift im Code of Federal Regulations wie 29 CFR 1910.95 oder 1910.1000, dem NIOSH Pocket Guide to Chemical Hazards oder einem deutschen oder EU-Rechtstext, wenn eine Seite darauf verweist. Lehrbuchbeziehungen wie das Dalton-Gesetz werden nur verwendet, wenn eine Primärquelle sie anwendet. Die Quellen stehen am Ende jeder Rechnerseite mit dem Datum der letzten Prüfung.</p>
<h2>Bezugsbedingungen unterscheiden sich</h2>
<p>Die häufigste Ursache falscher Ergebnisse sind nicht die Rechenschritte, sondern uneinheitliche Bezugsbedingungen. US-EPA-Prüfverfahren rechnen mit 68 °F (528 °R) und 29,92 in. Hg. Viele europäische Vorschriften verwenden den Normzustand 0 °C und 101,325 kPa, Arbeitsplatzgrenzwerte beziehen sich oft auf 20 °C oder 25 °C. Hängt ein Rechner von einer solchen Wahl ab, ist sie eine Eingabe oder in der Formel genannt; beim Rechner für ppm und mg/m³ können Sie 0, 20 oder 25 °C wählen. Verwenden Sie stets die Bedingungen der für Sie geltenden Vorschrift, Genehmigung oder Norm.</p>
<h2>Wie ein Rechner getestet wird</h2>
<p>Vor der Veröffentlichung wird der Rechencode gegen Referenzwerte geprüft. Ein Referenzwert steht entweder in der Quelle selbst, etwa im Rechenbeispiel von 29 CFR 1910.1000(d)(2) oder in Tabelle A-1 der OSHA-Lärmnorm, oder wurde unabhängig vom Seitencode berechnet. Weicht ein Rechner von einem Referenzwert ab, bricht der Aufbau der Website ab und nichts wird veröffentlicht. Ergebnisse werden nur zur Anzeige gerundet, nicht in der Rechnung.</p>
<h2>Wie die Texte entstehen</h2>
<p>Die Seitentexte werden mit Hilfe von KI-Werkzeugen entworfen und anschließend mit den auf der Seite genannten Quellen abgeglichen. Gleichungen werden aus den Quellgleichungen gesetzt und müssen mit dem Rechencode übereinstimmen. Jede Seite zeigt das Datum der letzten Durchsicht und der letzten Quellenprüfung.</p>
<h2>Korrekturen und Grenzen</h2>
<p>Wird ein Fehler bestätigt, wird die Seite korrigiert und das Prüfdatum aktualisiert. Fehlermeldungen sind unter der Kontaktadresse auf der Seite „Über calcehs“ willkommen. Vorschriften ändern sich, ein Rechner kann deshalb einer neuen Änderung hinterherhinken; maßgeblich ist stets das Dokument, das Ihren Grenzwert festlegt. Die Rechner sind Hilfsmittel für technische Berechnungen, keine Rechtsberatung und keine Konformitätsbewertung.</p>`
    ),
  },
  about: {
    slug: L('about', 'ueber-uns'),
    title: L('About calcehs', 'Über calcehs'),
    html: L(
      `<p>calcehs is a small, independent collection of calculators for environmental, health and safety (EHS) work. Each calculator is a single page with the formula it applies, the assumptions behind it and a worked example, so that you can check the result by hand.</p>
<p>The calculators run in your browser. The numbers you type are not sent anywhere.</p>
<h2>What you will find here</h2>
<p>The calculators are grouped by topic: stack emission testing (normal volume, oxygen correction, wet and dry basis, F-factor emission rates, and the EPA Method 2, 4 and 5 calculations), gas concentration (ppm and mg/m³, lower explosive limit, dilution), exposure and ventilation (time-weighted averages, mixtures, air changes, duct airflow), noise (decibel addition, OSHA noise dose) and pressure units.</p>
<h2>Where the numbers come from</h2>
<p>Formulas and constants are taken from primary sources: US EPA test methods, the Code of Federal Regulations (29 CFR and 40 CFR), and German and EU legal texts where a page refers to them. Every calculator page lists the sources it used and the date they were checked. A test value is either printed in the source itself, such as the worked example in a regulation, or calculated independently of the page code. The site build stops if a calculator disagrees with its test values.</p>
<h2>How the content is made</h2>
<p>Page text is drafted with the help of AI tools and then reviewed. The calculation code is tested against known reference values before a page goes live. If you find a mistake, please tell us so that it can be corrected.</p>
<h2>Limits</h2>
<p>These pages are calculation aids. They are not legal advice and not a compliance determination. Regulations and permits define their own reference conditions and methods; the document that sets your limit always takes precedence.</p>`,
      `<p>calcehs ist eine kleine, unabhängige Sammlung von Rechnern für Umwelt- und Arbeitsschutz. Jeder Rechner hat eine eigene Seite mit der verwendeten Formel, ihren Annahmen und einem Rechenbeispiel, damit Sie das Ergebnis von Hand nachprüfen können.</p>
<p>Die Rechner laufen in Ihrem Browser. Die eingegebenen Zahlen werden nirgendwohin gesendet.</p>
<h2>Was Sie hier finden</h2>
<p>Die Rechner sind nach Themen geordnet: Abgasmessung (Normvolumen, Sauerstoffbezug, feucht und trocken, F-Faktor-Emissionsraten sowie die Berechnungen der EPA-Methoden 2, 4 und 5), Gaskonzentration (ppm und mg/m³, untere Explosionsgrenze, Verdünnung), Exposition und Lüftung (Mittelwerte, Gemische, Luftwechsel, Kanalvolumenstrom), Lärm (Pegeladdition, OSHA-Lärmdosis) und Druckeinheiten.</p>
<h2>Woher die Zahlen stammen</h2>
<p>Formeln und Konstanten stammen aus Primärquellen: US-EPA-Prüfverfahren, dem Code of Federal Regulations (29 CFR und 40 CFR) sowie deutschen und EU-Rechtstexten, wo eine Seite darauf verweist. Jede Rechnerseite nennt ihre Quellen und das Prüfdatum. Ein Testwert steht entweder in der Quelle selbst, etwa als Rechenbeispiel einer Vorschrift, oder wurde unabhängig vom Seitencode berechnet. Der Aufbau der Website bricht ab, wenn ein Rechner von seinen Testwerten abweicht.</p>
<h2>Wie die Inhalte entstehen</h2>
<p>Die Seitentexte werden mit Hilfe von KI-Werkzeugen entworfen und anschließend geprüft. Der Rechencode wird vor der Veröffentlichung gegen bekannte Referenzwerte getestet. Wenn Sie einen Fehler finden, teilen Sie ihn uns bitte mit, damit er korrigiert werden kann.</p>
<h2>Grenzen</h2>
<p>Diese Seiten sind Rechenhilfen. Sie sind keine Rechtsberatung und keine Konformitätsbewertung. Vorschriften und Genehmigungen legen eigene Bezugsbedingungen und Verfahren fest; maßgeblich ist stets das Dokument, das Ihren Grenzwert festlegt.</p>`
    ),
  },
  privacy: {
    slug: L('privacy', 'datenschutz'),
    title: L('Privacy', 'Datenschutz'),
    html: L(
      `<p>This site consists of static pages with calculators that run entirely in your browser. The values you enter are processed on your device and are not sent to our server.</p>
<h2>Hosting and server logs</h2>
<p>The site is delivered through Cloudflare. As with any web server, technical data such as your IP address, the requested page, the time and your browser type may be processed by the hosting provider to deliver the pages and to protect them against abuse.</p>
<h2>Cookies, analytics and advertising</h2>
<p>The calculators do not set cookies and do not store anything about you. The site has been submitted to Google AdSense for review. At this stage only a verification tag and an ads.txt file are published; no ads are shown, no advertising code is loaded and no advertising cookies are set. This page will be updated before any ads or analytics are switched on.</p>
<h2>Links to other sites</h2>
<p>Source references on the calculator pages link to external sites such as the US EPA, the eCFR and German government portals. Those sites have their own privacy policies; we have no influence on what they process.</p>
<h2>Contact by email</h2>
<p>If you write to the contact address on the About page, your message and your email address are forwarded by Cloudflare Email Routing to a mailbox that is used only for this site. We use them only to answer you and do not pass them on.</p>
<h2>What we do not collect</h2>
<p>There are no accounts, forms or comment fields. We do not ask for or store names or other personal data, and the values typed into a calculator never leave your browser.</p>
<h2>Changes to this page</h2>
<p>If the way the site works changes, for example when advertising or analytics are added, this page will be updated first and will describe which providers are involved, what data they process and how to opt out.</p>
<p>This text is a plain-language description of how the site works. It is not legal advice.</p>`,
      `<p>Diese Website besteht aus statischen Seiten mit Rechnern, die vollständig in Ihrem Browser laufen. Die eingegebenen Werte werden auf Ihrem Gerät verarbeitet und nicht an unseren Server übertragen.</p>
<h2>Hosting und Server-Logs</h2>
<p>Die Website wird über Cloudflare ausgeliefert. Wie bei jedem Webserver können technische Daten wie Ihre IP-Adresse, die aufgerufene Seite, der Zeitpunkt und der Browsertyp vom Hosting-Anbieter verarbeitet werden, um die Seiten auszuliefern und vor Missbrauch zu schützen.</p>
<h2>Cookies, Analyse und Werbung</h2>
<p>Die Rechner setzen keine Cookies und speichern nichts über Sie. Die Website wurde bei Google AdSense zur Prüfung eingereicht. Derzeit sind nur ein Bestätigungs-Tag und eine ads.txt-Datei veröffentlicht; es wird keine Werbung angezeigt, kein Werbecode geladen und es werden keine Werbe-Cookies gesetzt. Diese Seite wird aktualisiert, bevor Werbung oder Analysedienste eingeschaltet werden.</p>
<h2>Links zu anderen Websites</h2>
<p>Quellenangaben auf den Rechnerseiten verweisen auf externe Websites wie US EPA, eCFR und deutsche Behördenportale. Diese Websites haben eigene Datenschutzhinweise; auf deren Datenverarbeitung haben wir keinen Einfluss.</p>
<h2>Kontakt per E-Mail</h2>
<p>Wenn Sie an die Kontaktadresse auf der Seite „Über calcehs“ schreiben, werden Ihre Nachricht und Ihre E-Mail-Adresse über Cloudflare Email Routing an ein Postfach weitergeleitet, das nur für diese Website genutzt wird. Wir verwenden sie nur, um Ihnen zu antworten, und geben sie nicht weiter.</p>
<h2>Was wir nicht erfassen</h2>
<p>Es gibt keine Konten, Formulare oder Kommentarfelder. Wir fragen weder Namen noch andere personenbezogene Daten ab oder speichern sie, und die in einen Rechner eingegebenen Werte verlassen Ihren Browser nicht.</p>
<h2>Änderungen dieser Seite</h2>
<p>Ändert sich die Funktionsweise der Website, etwa durch Werbung oder Analysedienste, wird diese Seite zuerst aktualisiert und nennt die beteiligten Anbieter, welche Daten sie verarbeiten und wie Sie widersprechen können.</p>
<p>Dieser Text beschreibt in einfachen Worten, wie die Website funktioniert. Er ist keine Rechtsberatung.</p>`
    ),
  },
};

const GASES = [
  ['Benzene', 'Benzol', 78.11], ['Toluene', 'Toluol', 92.14], ['Xylene, mixed', 'Xylol (Isomerengemisch)', 106.17],
  ['Styrene', 'Styrol', 104.15], ['Formaldehyde', 'Formaldehyd', 30.03], ['Methanol', 'Methanol', 32.04],
  ['Acetone', 'Aceton', 58.08], ['Dichloromethane', 'Dichlormethan', 84.93], ['Ammonia', 'Ammoniak', 17.03],
  ['Carbon monoxide', 'Kohlenmonoxid', 28.01], ['Carbon dioxide', 'Kohlendioxid', 44.01],
  ['Nitrogen dioxide', 'Stickstoffdioxid', 46.01], ['Sulfur dioxide', 'Schwefeldioxid', 64.06],
  ['Hydrogen sulfide', 'Schwefelwasserstoff', 34.08], ['Chlorine', 'Chlor', 70.90],
  ['Hydrogen chloride', 'Chlorwasserstoff', 36.46], ['Ozone', 'Ozon', 48.00],
];

// ---------------------------------------------------------------------------
// Calculators. `compute` must be a self-contained function(v, F): it is copied
// into the page as-is. v = input values (number | null | string), F = number formatter.
// It returns rows [{k, v, u, minor, t}] or null when inputs are not usable.
// ---------------------------------------------------------------------------
export const CALCS = [
  // 1 ------------------------------------------------------------------------
  {
    id: 'gas',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('ppm-to-mg-m3-calculator', 'ppm-in-mg-m3-rechner'),
    nav: L('ppm ↔ mg/m³', 'ppm ↔ mg/m³'),
    short: L('Convert gas concentrations between ppm and mg/m³ at any temperature and pressure.',
             'Gaskonzentrationen zwischen ppm und mg/m³ bei beliebiger Temperatur und beliebigem Druck umrechnen.'),
    title: L('ppm to mg/Nm³ and mg/m³ Calculator (0, 20, 25 °C)', 'ppm in mg/m³ umrechnen – Rechner für Gaskonzentrationen'),
    h1: L('ppm to mg/Nm³ and mg/m³ calculator', 'ppm in mg/m³ umrechnen'),
    desc: L('Convert ppm to mg/m³ at 25 °C or 20 °C, or to mg/Nm³ at 0 °C, for 17 preset gases or any molar mass. Explains why converters disagree.',
            'Gaskonzentrationen zwischen ppm und mg/m³ umrechnen, bei beliebiger Temperatur und beliebigem Druck. 17 Stoffe voreingestellt, mit Formel und Rechenbeispiel.'),
    lead: L('Gas analysers usually read in ppm, while exposure limits and emission limits are often written in mg/m³. The conversion depends on the molar mass of the substance and on the temperature and pressure of the gas.',
            'Messgeräte zeigen Gase meist in ppm an, Grenzwerte stehen dagegen oft in mg/m³. Die Umrechnung hängt von der molaren Masse des Stoffes sowie von Temperatur und Druck des Gases ab.'),
    fields: [
      { id: 'sub', type: 'select', span: true, sets: 'mw', def: 78.11, label: L('Substance', 'Stoff'),
        options: [...GASES.map(g => ({ v: g[2], t: L(`${g[0]} · ${g[2].toFixed(2)}`, `${g[1]} · ${g[2].toFixed(2)}`) })),
                  { v: '', t: L('Other – enter molar mass', 'Anderer Stoff – molare Masse eingeben') }] },
      { id: 'mw', type: 'number', def: 78.11, resetSel: 'sub', label: L('Molar mass, g/mol', 'Molare Masse, g/mol') },
      { id: 'dir', type: 'select', def: 'toMass', label: L('Direction', 'Richtung'),
        options: [{ v: 'toMass', t: L('ppm → mg/m³', 'ppm → mg/m³') }, { v: 'toPpm', t: L('mg/m³ → ppm', 'mg/m³ → ppm') }] },
      { id: 'val', type: 'number', def: 1, label: L('Value to convert', 'Umzurechnender Wert') },
      { id: 'pre', type: 'select', sets: 't', def: 25, label: L('Reference temperature', 'Bezugstemperatur'),
        options: [{ v: 25, t: L('25 °C', '25 °C') }, { v: 20, t: L('20 °C', '20 °C') }, { v: 0, t: L('0 °C', '0 °C') },
                  { v: '', t: L('Custom', 'Eigener Wert') }] },
      { id: 't', type: 'number', def: 25, resetSel: 'pre', label: L('Temperature, °C', 'Temperatur, °C') },
      { id: 'p', type: 'number', def: 101.325, label: L('Absolute pressure, kPa', 'Absoluter Druck, kPa') },
    ],
    rows: { result: L('Result', 'Ergebnis'), vm: L('Molar volume', 'Molares Volumen') },
    compute: function (v, F) {
      var mw = v.mw, val = v.val, t = v.t, p = v.p;
      if (mw === null || val === null || t === null || p === null || mw <= 0 || p <= 0 || t <= -273.15) return null;
      var vm = 22.414 * ((t + 273.15) / 273.15) * (101.325 / p);
      var toMass = v.dir !== 'toPpm';
      return [
        { k: 'result', v: F(toMass ? val * mw / vm : val * vm / mw, 3), u: toMass ? 'mg/m³' : 'ppm', n: toMass ? val : val * vm / mw },
        { k: 'vm', v: F(vm, 3), u: 'L/mol', minor: true },
      ];
    },
    judge: function (v, R, F) {
      if (R.result === undefined) return null;
      var T = { '78.11': ['TWA 1 ppm, ST 5 ppm (29 CFR 1910.1028)', 'Ca, TWA 0.1 ppm, ST 1 ppm', 1, 'T'],
        '92.14': ['TWA 200 ppm, C 300 ppm, 500 ppm 10-minute maximum peak', 'TWA 100 ppm, ST 150 ppm', 200, 'T'],
        '106.17': ['TWA 100 ppm (o-xylene entry)', 'TWA 100 ppm, ST 150 ppm (o-xylene entry)', 100, 'T'],
        '104.15': ['TWA 100 ppm, C 200 ppm, 600 ppm 5-minute maximum peak in any 3 hours', 'TWA 50 ppm, ST 100 ppm', 100, 'T'],
        '30.03': ['TWA 0.75 ppm, ST 2 ppm (29 CFR 1910.1048)', 'Ca, TWA 0.016 ppm, C 0.1 ppm (15-minute)', 0.75, 'T'],
        '32.04': ['TWA 200 ppm', 'TWA 200 ppm, ST 250 ppm, skin', 200, 'T'],
        '58.08': ['TWA 1000 ppm', 'TWA 250 ppm', 1000, 'T'],
        '84.93': ['TWA 25 ppm, ST 125 ppm (29 CFR 1910.1052)', 'Ca (NIOSH Appendix A)', 25, 'T'],
        '17.03': ['TWA 50 ppm', 'TWA 25 ppm, ST 35 ppm', 50, 'T'],
        '28.01': ['TWA 50 ppm', 'TWA 35 ppm, C 200 ppm', 50, 'T'],
        '44.01': ['TWA 5000 ppm', 'TWA 5000 ppm, ST 30,000 ppm', 5000, 'T'],
        '46.01': ['C 5 ppm', 'ST 1 ppm', 5, 'C'],
        '64.06': ['TWA 5 ppm', 'TWA 2 ppm, ST 5 ppm', 5, 'T'],
        '34.08': ['C 20 ppm, 50 ppm 10-minute maximum peak', 'C 10 ppm (10-minute)', 20, 'C'],
        '70.9': ['C 1 ppm', 'C 0.5 ppm (15-minute)', 1, 'C'],
        '36.46': ['C 5 ppm', 'C 5 ppm', 5, 'C'],
        '48': ['TWA 0.1 ppm', 'C 0.1 ppm', 0.1, 'T'] };
      var e = v.sub !== '' && Number(v.sub) === v.mw ? T[String(v.mw)] : null;
      if (!e) return [{ tone: 'info', key: 'other' }];
      var ppm = R.result, r = ppm / e[2];
      var x = { ppm: F(ppm, 3, true), p: F(r * 100, 0), pl: F(e[2], 3, true), pel: e[0], rel: e[1] };
      var out = [{ tone: 'info', key: 'lim', x: x }];
      if (e[3] === 'C') out.push({ tone: r > 1 ? 'bad' : 'info', key: r > 1 ? 'ceilover' : 'ceilund', x: x });
      else out.push({ tone: r > 1 ? 'warn' : 'info', key: r > 1 ? 'twaover' : 'twaund', x: x });
      return out;
    },
    jt: L({ lim: 'OSHA PEL: {pel}. NIOSH REL: {rel}. Values from the NIOSH Pocket Guide.', twaund: '{ppm} ppm is {p} % of the OSHA 8-hour PEL of {pl} ppm. The PEL applies to an 8-hour time-weighted average, so compare a full-shift average with it, not a single reading.', twaover: '{ppm} ppm is {p} % of the OSHA 8-hour PEL of {pl} ppm. If this is a full-shift average, the exposure is above the limit.', ceilund: '{ppm} ppm is {p} % of the OSHA ceiling of {pl} ppm. A ceiling may not be exceeded at any time during the workday (29 CFR 1910.1000(a)(1)).', ceilover: '{ppm} ppm is above the OSHA ceiling of {pl} ppm ({p} %). A ceiling may not be exceeded at any time during the workday (29 CFR 1910.1000(a)(1)).', other: 'Pick one of the preset substances to see its OSHA PEL and NIOSH REL next to the result.' },
          { lim: 'OSHA-PEL: {pel}. NIOSH-REL: {rel}. Werte aus dem NIOSH Pocket Guide (US-Grenzwerte).', twaund: '{ppm} ppm sind {p} % des OSHA-8-Stunden-Grenzwerts von {pl} ppm. Der Grenzwert gilt für einen Schichtmittelwert; damit vergleichen, nicht mit einem einzelnen Messwert.', twaover: '{ppm} ppm sind {p} % des OSHA-8-Stunden-Grenzwerts von {pl} ppm. Ist das ein Schichtmittelwert, liegt die Exposition über dem Grenzwert.', ceilund: '{ppm} ppm sind {p} % des OSHA-Spitzenwerts (ceiling) von {pl} ppm. Ein ceiling darf zu keinem Zeitpunkt des Arbeitstags überschritten werden (29 CFR 1910.1000(a)(1)).', ceilover: '{ppm} ppm liegen über dem OSHA-Spitzenwert (ceiling) von {pl} ppm ({p} %). Ein ceiling darf zu keinem Zeitpunkt des Arbeitstags überschritten werden (29 CFR 1910.1000(a)(1)).', other: 'Einen der voreingestellten Stoffe wählen, um OSHA-PEL und NIOSH-REL neben dem Ergebnis zu sehen.' }),
    how: L([
      `One mole of an ideal gas occupies 22.414 L at 0 °C and 101.325 kPa. The molar volume grows with temperature and shrinks with pressure, which is why the same reading in ppm corresponds to different mg/m³ values in a cold stack and in a warm laboratory. M is the molar mass in g/mol, T the gas temperature in kelvin and P the absolute pressure.`,
      `Many tables use 24.45 L/mol, a rounded value for 25 °C and one atmosphere (the ideal-gas value is 24.465 L/mol, so the difference is 0.06 %). Reference conditions differ between sources. The NIOSH Pocket Guide converts at 25 °C and 1 atmosphere. Germany's TRGS 900 relates the molar volume to 20 °C and 101.3 kPa (24.1 L/mol) for gases and vapours, and gives mg/m³ values for particulates at workplace conditions instead. Use the conditions stated in the document that sets your limit. Here ppm means parts per million by volume.`,
    ], [
      `Ein Mol eines idealen Gases nimmt bei 0 °C und 101,325 kPa 22,414 l ein. Das molare Volumen steigt mit der Temperatur und sinkt mit dem Druck. Deshalb entspricht dieselbe Anzeige in ppm in einem kalten Abgaskanal einem anderen mg/m³-Wert als in einem warmen Labor. M ist die molare Masse in g/mol, T die Gastemperatur in Kelvin und P der absolute Druck.`,
      `Viele Tabellen verwenden 24,45 l/mol; das ist ein gerundeter Wert für 25 °C und eine Atmosphäre (der Wert für ein ideales Gas beträgt 24,465 l/mol, der Unterschied also 0,06 %). Die Bezugsbedingungen unterscheiden sich je nach Quelle. Der NIOSH Pocket Guide rechnet bei 25 °C und 1 Atmosphäre um. Die TRGS 900 bezieht das Molvolumen für Gase und Dämpfe auf 20 °C und 101,3 kPa (24,1 l/mol); bei Schwebstoffen gelten die mg/m³-Werte für die Bedingungen am Arbeitsplatz. Maßgeblich sind die Bedingungen des Dokuments, das Ihren Grenzwert festlegt. ppm bedeutet hier Volumenanteile in Millionstel.`,
    ]),
    example: { inputs: {}, text: L(
      `Benzene (M = 78.11 g/mol) at 25 °C and 101.325 kPa has a molar volume of {vm}. One ppm therefore equals 78.11 / 24.465 = {result}.`,
      `Benzol (M = 78,11 g/mol) hat bei 25 °C und 101,325 kPa ein molares Volumen von {vm}. Ein ppm entspricht daher 78,11 / 24,465 = {result}.`) },
    mistakes: L([
      `24.45 L/mol applies only at 25 °C and one atmosphere. At other conditions, enter the actual temperature and pressure.`,
      `The formula needs absolute pressure. Add the barometric pressure to a gauge reading before entering it.`,
      `The conversion is valid for gases and vapours only, not for dust or aerosols.`,
      `Convert at the same reference temperature as the limit you compare with (for example 20 °C rather than 25 °C).`,
    ], [
      `24,45 L/mol gilt nur bei 25 °C und einer Atmosphäre. Bei anderen Bedingungen die tatsächliche Temperatur und den Druck eingeben.`,
      `Die Formel braucht den absoluten Druck. Zu einem Überdruck-Messwert vorher den Luftdruck addieren.`,
      `Die Umrechnung gilt nur für Gase und Dämpfe, nicht für Staub oder Aerosole.`,
      `Bei derselben Bezugstemperatur umrechnen, für die der verglichene Grenzwert gilt (zum Beispiel 20 °C statt 25 °C).`,
    ]),
    faq: L([
      { q: 'How do I convert ppm to mg/m³?', a: 'Multiply the ppm value by the molar mass in g/mol and divide by the molar volume in L/mol at the gas temperature and pressure. At 25 °C and 101.325 kPa the molar volume is 24.465 L/mol.' },
      { q: 'Why does another converter give a different number?', a: 'Most differences come from the reference temperature (0, 20 or 25 °C) or from a rounded molar volume. Set the same temperature and the results agree.' },
      { q: 'Can I convert mg/m³ to ppm?', a: 'Yes. Switch the direction to mg/m³ → ppm. The calculator then uses ppm = mg/m³ × V_m / M.' },
      { q: 'How do I convert ppm to µg/m³?', a: 'Convert to mg/m³ first, then multiply by 1,000, because 1 mg/m³ is 1,000 µg/m³.' },
      { q: 'What is the conversion factor between ppm and mg/m³?', a: 'The factor is the molar mass in g/mol divided by the molar volume in L/mol. For a substance with a molar mass of 100 g/mol, 1 ppm is 4.09 mg/m³ at 25 °C, 4.16 mg/m³ at 20 °C and 4.46 mg/m³ at 0 °C.' },
      { q: 'How do I convert ppm to mg/Nm³?', a: 'Use the normal-condition temperature that your limit or regulation refers to. Normal conditions are not defined the same way everywhere, so check the reference. The calculator offers 0, 20 and 25 °C, and at 0 °C the molar volume is 22.414 L/mol.' },
      { q: 'How do I convert ppm to atm?', a: 'A ppm value by volume is a mole fraction. Multiply it by 10⁻⁶ and by the total pressure to get the partial pressure. At 1 atm total pressure, 1 ppm is 10⁻⁶ atm.' },
    ], [
      { q: 'Wie rechne ich ppm in mg/m³ um?', a: 'Den ppm-Wert mit der molaren Masse in g/mol multiplizieren und durch das molare Volumen in l/mol bei Gastemperatur und Gasdruck teilen. Bei 25 °C und 101,325 kPa beträgt das molare Volumen 24,465 l/mol.' },
      { q: 'Warum liefert ein anderer Rechner einen anderen Wert?', a: 'Meist unterscheiden sich die Bezugstemperatur (0, 20 oder 25 °C) oder ein gerundetes molares Volumen. Mit gleicher Temperatur stimmen die Ergebnisse überein.' },
      { q: 'Kann ich auch mg/m³ in ppm umrechnen?', a: 'Ja. Stellen Sie die Richtung auf mg/m³ → ppm. Der Rechner verwendet dann ppm = mg/m³ × V_m / M.' },
      { q: 'Wie rechne ich ppm in µg/m³ um?', a: 'Zuerst in mg/m³ umrechnen und dann mit 1.000 multiplizieren, denn 1 mg/m³ sind 1.000 µg/m³.' },
      { q: 'Wie groß ist der Umrechnungsfaktor zwischen ppm und mg/m³?', a: 'Der Faktor ist die molare Masse in g/mol geteilt durch das molare Volumen in l/mol. Für einen Stoff mit 100 g/mol molarer Masse sind 1 ppm bei 25 °C 4,09 mg/m³, bei 20 °C 4,16 mg/m³ und bei 0 °C 4,46 mg/m³.' },
      { q: 'Wie rechne ich ppm in mg/Nm³ um?', a: 'Die Normtemperatur verwenden, auf die sich Ihr Grenzwert oder Ihre Vorschrift bezieht. Normbedingungen sind nicht überall gleich definiert, deshalb den Bezug prüfen. Der Rechner bietet 0, 20 und 25 °C an; bei 0 °C beträgt das molare Volumen 22,414 l/mol.' },
      { q: 'Wie rechne ich ppm in atm um?', a: 'Ein ppm-Wert nach Volumen ist ein Stoffmengenanteil. Mit 10⁻⁶ und dem Gesamtdruck multipliziert ergibt er den Partialdruck. Bei 1 atm Gesamtdruck sind 1 ppm gleich 10⁻⁶ atm.' },
    ]),
    sources: [
      { t: 'NIOSH Pocket Guide to Chemical Hazards, introduction (conversion at 25 °C and 1 atmosphere)', u: 'https://www.cdc.gov/niosh/npg/pgintrod.html' },
      { t: 'TRGS 900, section 1 (molar volume at 20 °C and 101.3 kPa; BGN copy of the text)', u: 'https://vorschriften.bgn-branchenwissen.de/daten/tr/trgs900/1.htm' },
      { t: 'Molar volume of an ideal gas at 0 °C and 25 °C (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Molar_volume' },
      { t: 'NIOSH Pocket Guide, CAS index: OSHA PEL and NIOSH REL of the 17 preset substances (each entry opened on 2026-12-22; mixed xylene shown with the o-xylene entry)', u: 'https://www.cdc.gov/niosh/npg/npgdcas.html' },
      { t: '29 CFR 1910.1000(a)(1): ceiling values may at no time be exceeded', u: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1000' },
    ],
    related: ['norm', 'o2', 'twa', 'lel'],
  },

  // 2 ------------------------------------------------------------------------
  {
    id: 'o2',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('oxygen-correction-calculator', 'sauerstoffbezug-umrechnen'),
    nav: L('Oxygen correction', 'Sauerstoffbezug'),
    short: L('Correct a measured emission concentration to the reference oxygen content.',
             'Eine gemessene Emissionskonzentration auf den Bezugs-Sauerstoffgehalt umrechnen.'),
    title: L('Correct to 15%, 6% or 3% O2 – Oxygen Correction Calculator', 'Sauerstoffbezug umrechnen – Emissionskonzentration auf Bezugs-O₂'),
    h1: L('Oxygen correction calculator (correct to 15 %, 6 % or 3 % O₂)', 'Sauerstoffbezug umrechnen'),
    desc: L('Correct a measured ppm or mg/Nm³ value to a reference O₂ such as 15 %, 6 % or 3 %, with 20.9 or 21 % for air. EPA Method 3B and EU formula, worked example.',
            'Gemessene Emissionskonzentration auf den Bezugs-Sauerstoffgehalt umrechnen. Sauerstoffgehalt der Luft wählbar (20,9 oder 21 %); mit Formel, Beispiel und Prüfhinweisen.'),
    lead: L('Emission limits for combustion plants are stated at a reference oxygen content. A concentration measured at a different oxygen level has to be corrected before it can be compared with the limit.',
            'Emissionsgrenzwerte für Feuerungsanlagen gelten bei einem Bezugs-Sauerstoffgehalt. Eine bei anderem Sauerstoffgehalt gemessene Konzentration muss umgerechnet werden, bevor man sie mit dem Grenzwert vergleicht.'),
    fields: [
      { id: 'c', type: 'number', def: 50, label: L('Measured concentration', 'Gemessene Konzentration') },
      { id: 'meas', type: 'number', def: 8, label: L('Measured O₂, vol-%', 'Gemessener O₂-Gehalt, Vol.-%') },
      { id: 'ref', type: 'number', def: 6, label: L('Reference O₂, vol-%', 'Bezugs-O₂-Gehalt, Vol.-%') },
      { id: 'air', type: 'select', span: true, def: 20.9, label: L('Oxygen content of air used in the formula', 'Sauerstoffgehalt der Luft in der Formel'),
        options: [{ v: 20.9, t: L('20.9 % (US EPA methods)', '20,9 % (US-EPA-Verfahren)') }, { v: 21, t: L('21 % (rounded; check your regulation)', '21 % (gerundet; Vorschrift prüfen)') }] },
      { id: 'unit', type: 'text', def: 'mg/Nm³', label: L('Unit label', 'Einheit (Beschriftung)') },
      { id: 'lim', type: 'number', def: '', label: L('Your limit at the reference O₂ (optional)', 'Ihr Grenzwert beim Bezugs-O₂ (optional)') },
    ],
    rows: { corrected: L('Corrected concentration', 'Umgerechnete Konzentration'), factor: L('Correction factor', 'Umrechnungsfaktor') },
    compute: function (v, F) {
      var c = v.c, m = v.meas, r = v.ref, a = Number(v.air) || 20.9;
      if (c === null || m === null || r === null || m >= a || r >= a || m < 0 || r < 0) return null;
      var f = (a - r) / (a - m);
      return [
        { k: 'corrected', v: F(c * f, 3), u: v.unit || '', n: c * f },
        { k: 'factor', v: F(f, 4), u: '', minor: true, n: f },
      ];
    },
    judge: function (v, R, F) {
      if (R.corrected === undefined) return null;
      var a = Number(v.air) || 20.9, out = [];
      if (v.lim !== null && v.lim > 0) {
        var r = R.corrected / v.lim;
        var x = { c: F(R.corrected, 3), l: F(v.lim, 3, true), u: v.unit || '', p: F(r * 100, 0), ref: F(v.ref, 1, true) };
        out.push({ tone: r <= 1 ? 'ok' : 'bad', key: r <= 1 ? 'under' : 'over', x: x });
      } else out.push({ tone: 'info', key: 'nolim' });
      var s = 10 / (a - v.meas);
      out.push(s >= 2 ? { tone: 'warn', key: 'senshi', x: { s: F(s, 1) } } : { tone: 'info', key: 'sens', x: { s: F(s, 1) } });
      return out;
    },
    jt: L({ under: 'Below your limit: {c} {u} at {ref} % O₂ is {p} % of the limit of {l} {u}.', over: 'Above your limit: {c} {u} at {ref} % O₂ is {p} % of the limit of {l} {u}.', nolim: 'Enter the limit from your permit, stated at the same reference O₂, to compare the corrected value with it.', sens: 'An O₂ reading 0.1 percentage point off changes the corrected value by about {s} %.', senshi: 'Sensitive result: an O₂ reading 0.1 percentage point off changes the corrected value by about {s} %. Check the O₂ analyser calibration and look for air in-leakage before you rely on the figure.' },
          { under: 'Unter Ihrem Grenzwert: {c} {u} bei {ref} % O₂ sind {p} % des Grenzwerts von {l} {u}.', over: 'Über Ihrem Grenzwert: {c} {u} bei {ref} % O₂ sind {p} % des Grenzwerts von {l} {u}.', nolim: 'Den Grenzwert aus der Genehmigung beim selben Bezugs-O₂ eingeben, um den umgerechneten Wert damit zu vergleichen.', sens: 'Ein um 0,1 Prozentpunkte falscher O₂-Messwert ändert den umgerechneten Wert um etwa {s} %.', senshi: 'Empfindliches Ergebnis: Ein um 0,1 Prozentpunkte falscher O₂-Messwert ändert den umgerechneten Wert um etwa {s} %. Vor der Verwendung die Kalibrierung des O₂-Analysators prüfen und nach Falschluft suchen.' }),
    how: L([
      `The formula scales the measured value by the amount of dilution air in the flue gas. Air contains about 20.9 % oxygen, and US EPA methods use 20.9 in this equation. The calculator lets you choose 20.9 or 21, because the constant is part of the wording of each regulation. The German ordinances for large combustion plants and for waste incineration (13. and 17. BImSchV, Anlage 5), for example, define the conversion with the symbols E_B, E_M, O_B and O_M, so take the constant from the text of the rule that applies to you. The more oxygen the measurement shows, the more the flue gas has been diluted, and the larger the correction becomes.`,
      `Limits are usually written for dry gas at normal conditions. If your measurement was made wet or at actual conditions, convert it to a dry normal basis first (see the normal volume calculator), then apply the oxygen correction. Concentration and oxygen must refer to the same basis.`,
    ], [
      `Die Formel skaliert den Messwert um den Anteil an Verdünnungsluft im Abgas. Luft enthält rund 20,9 % Sauerstoff, und die US-EPA-Verfahren verwenden 20,9 in dieser Gleichung. Der Rechner lässt Ihnen die Wahl zwischen 20,9 und 21, weil die Konstante zum Wortlaut der jeweiligen Vorschrift gehört. Die deutschen Verordnungen für Großfeuerungsanlagen und für die Abfallverbrennung (13. und 17. BImSchV, Anlage 5) legen die Umrechnung zum Beispiel mit den Formelzeichen E_B, E_M, O_B und O_M fest; entnehmen Sie die Konstante dem Text der für Sie geltenden Vorschrift. Je mehr Sauerstoff gemessen wird, desto stärker ist das Abgas verdünnt und desto größer wird die Umrechnung.`,
      `Grenzwerte beziehen sich meist auf trockenes Abgas im Normzustand. Wurde feucht oder im Betriebszustand gemessen, rechnen Sie zuerst auf trockenen Normzustand um (siehe Rechner für Normvolumen) und wenden danach den Sauerstoffbezug an. Konzentration und Sauerstoffgehalt müssen sich auf dieselbe Basis beziehen.`,
    ]),
    example: { inputs: {}, text: L(
      `A concentration of 50 mg/Nm³ measured at 8 % O₂, corrected to 6 % O₂: 50 × (20.9 − 6) / (20.9 − 8) = {corrected}. The correction factor is {factor}.`,
      `Eine bei 8 % O₂ gemessene Konzentration von 50 mg/Nm³, umgerechnet auf 6 % O₂: 50 × (20,9 − 6) / (20,9 − 8) = {corrected}. Der Umrechnungsfaktor beträgt {factor}.`) },
    mistakes: L([
      `Oxygen and concentration must be on the same basis: both dry or both wet.`,
      `The reference oxygen content depends on the plant type and fuel and is stated in the permit or regulation that sets the limit (Annex V of the EU Industrial Emissions Directive names 6 %, 3 % and 15 % for different combustion plant types, for example).`,
      `If the measured oxygen is close to 21 %, the corrected value is unreliable. A reading like that usually points to leaking duct work or dilution air, not to clean combustion.`,
      `Enter oxygen in vol-% (6), not as a fraction (0.06).`,
    ], [
      `Sauerstoff und Konzentration müssen auf derselben Basis stehen: beide trocken oder beide feucht.`,
      `Der Bezugs-Sauerstoffgehalt hängt von Anlagentyp und Brennstoff ab und steht in der Genehmigung oder Vorschrift, die den Grenzwert festlegt (Anhang V der EU-Richtlinie über Industrieemissionen nennt zum Beispiel 6 %, 3 % und 15 % für verschiedene Feuerungsanlagen).`,
      `Liegt der gemessene Sauerstoffgehalt nahe 21 %, ist der umgerechnete Wert unzuverlässig. Das deutet meist auf Undichtigkeiten oder Falschluft hin.`,
      `Sauerstoff in Vol.-% (6) eingeben, nicht als Anteil (0,06).`,
    ]),
    faq: L([
      { q: 'Which reference oxygen content should I use?', a: 'The one written into the limit you are comparing against. It differs by plant type and fuel, so take it from the permit, regulation or standard that sets the limit.' },
      { q: 'Why can the measured oxygen not reach the oxygen content of air?', a: 'At that value the formula divides by zero. Physically there is no combustion gas left, only air, so no meaningful correction exists.' },
      { q: 'Does the correction change the concentration up or down?', a: 'If the measured oxygen is higher than the reference, the corrected value is higher than the measured one. If it is lower, the corrected value is lower.' },
    ], [
      { q: 'Welchen Bezugs-Sauerstoffgehalt muss ich verwenden?', a: 'Den, der beim Grenzwert angegeben ist, mit dem Sie vergleichen. Er richtet sich nach Anlagentyp und Brennstoff und steht in der Genehmigung, Vorschrift oder Norm.' },
      { q: 'Warum darf der gemessene Sauerstoffgehalt den Wert der Luft nicht erreichen?', a: 'Bei diesem Wert wird in der Formel durch null geteilt. Physikalisch bleibt nur Luft und kein Verbrennungsgas übrig, eine sinnvolle Umrechnung gibt es nicht.' },
      { q: 'Wird die Konzentration durch die Umrechnung größer oder kleiner?', a: 'Liegt der gemessene Sauerstoffgehalt über dem Bezugswert, ist der umgerechnete Wert höher als der gemessene. Liegt er darunter, ist er niedriger.' },
    ]),
    sources: [
      { t: 'US EPA Method 3B (uses 20.9 as the oxygen content of ambient air)', u: 'https://19january2021snapshot.epa.gov/sites/static/files/2016-06/documents/m-03b.pdf' },
      { t: 'Texas Register rule text with the correction Ci = 20.9 Cx / (20.9 − Co)', u: 'https://texreg.sos.state.tx.us/fids/30_0112_0001-2.html' },
      { t: '13. BImSchV, Anlage 5, Umrechnungsformel (formula defined with E_B, E_M, O_B, O_M)', u: 'https://www.gesetze-im-internet.de/bimschv_13_2021/anlage_5.html' },
      { t: 'Directive 2010/75/EU, Annex V, Part 1 (reference oxygen contents 6 %, 3 %, 15 %; UK-retained text)', u: 'https://legislation.gov.uk/eudr/2010/75/annex/V/part/1/division/1' },
    ],
    related: ['norm', 'gas', 'f19', 'rate'],
  },

  // 3 ------------------------------------------------------------------------
  {
    id: 'norm',
    modified: '2026-12-19',
    slug: L('actual-to-normal-volume-calculator', 'betriebsvolumen-in-normvolumen-rechner'),
    nav: L('Normal volume (Nm³)', 'Normvolumen (Nm³)'),
    short: L('Convert a gas volume or flow from actual to normal conditions, wet and dry.',
             'Gasvolumen oder Volumenstrom vom Betriebszustand in den Normzustand umrechnen, feucht und trocken.'),
    title: L('Am³/h to Nm³/h Calculator – Actual to Normal Volume', 'Betriebsvolumen in Normvolumen (Nm³) umrechnen – Rechner'),
    h1: L('Actual to normal volume calculator (Am³/h to Nm³/h)', 'Betriebsvolumen in Normvolumen umrechnen (Nm³)'),
    desc: L('Convert actual m³/h to Nm³/h (0 °C, 101.325 kPa) or to 20 °C or 25 °C from temperature, pressure and moisture. Formula and worked example.',
            'Betriebsvolumen oder Volumenstrom aus Temperatur, Druck und Feuchte in Normkubikmeter (Nm³) umrechnen, feucht und trocken. Bezug 0, 20 oder 25 °C.'),
    lead: L('Gas flows measured in a duct depend on temperature, pressure and moisture. To compare flows, or to apply emission limits, the volume is converted to normal conditions, usually on a dry basis.',
            'Im Kanal gemessene Gasvolumenströme hängen von Temperatur, Druck und Feuchte ab. Um sie zu vergleichen oder Emissionsgrenzwerte anzuwenden, wird das Volumen auf Normbedingungen umgerechnet, meist auf trockenes Gas.'),
    fields: [
      { id: 'v', type: 'number', def: 1000, label: L('Actual volume or flow (m³ or m³/h)', 'Betriebsvolumen oder Volumenstrom (m³ oder m³/h)') },
      { id: 't', type: 'number', def: 150, label: L('Gas temperature, °C', 'Gastemperatur, °C') },
      { id: 'p', type: 'number', def: 99.5, label: L('Absolute pressure, kPa', 'Absoluter Druck, kPa') },
      { id: 'h2o', type: 'number', def: 12, label: L('Moisture, vol-%', 'Feuchte, Vol.-%') },
      { id: 'ref', type: 'select', span: true, def: 273.15, label: L('Reference temperature', 'Bezugstemperatur'),
        options: [{ v: 273.15, t: L('0 °C (Nm³, common in EU stack practice)', '0 °C (Nm³, üblich bei Emissionsmessungen)') },
                  { v: 293.15, t: L('20 °C', '20 °C') }, { v: 298.15, t: L('25 °C', '25 °C') }] },
    ],
    rows: { wet: L('Normal volume, wet', 'Normvolumen, feucht'), dry: L('Normal volume, dry', 'Normvolumen, trocken') },
    compute: function (v, F) {
      var V = v.v, t = v.t, p = v.p, h = v.h2o, tref = Number(v.ref);
      if (V === null || t === null || p === null || p <= 0 || t <= -273.15 || !(tref > 0)) return null;
      var wet = V * (tref / (t + 273.15)) * (p / 101.325);
      var rows = [{ k: 'wet', v: F(wet, 1), u: '' }];
      if (h !== null && h >= 0 && h < 100) rows.push({ k: 'dry', v: F(wet * (100 - h) / 100, 1), u: '', minor: true });
      return rows;
    },
    how: L([
      `T is the actual gas temperature in kelvin (°C + 273.15) and P the absolute pressure in kPa. A gauge reading must first be corrected with the barometric pressure. T<sub>ref</sub> is the reference temperature of the chosen normal condition; the reference pressure is 101.325 kPa.`,
      `“Normal” is not one single definition. The EU Industrial Emissions Directive (Annex V) states emission limit values at 273.15 K and 101.3 kPa after correction for the water vapour content of the waste gases. US federal rules define standard conditions as 293 K (68 °F) and 101.3 kPa (40 CFR 60.2). The calculator uses 101.325 kPa as reference pressure, which differs from 101.3 kPa by 0.025 %, and offers 0, 20 and 25 °C as reference temperature. Use the one your regulation or permit names, and state it next to the result.`,
    ], [
      `T ist die tatsächliche Gastemperatur in Kelvin (°C + 273,15) und P der absolute Druck in kPa. Ein Manometerwert muss zuvor mit dem Luftdruck korrigiert werden. T<sub>ref</sub> ist die Bezugstemperatur des gewählten Normzustands; der Bezugsdruck beträgt 101,325 kPa.`,
      `„Normzustand“ ist keine einheitliche Definition. Die EU-Richtlinie über Industrieemissionen (Anhang V) bezieht die Emissionsgrenzwerte auf 273,15 K und 101,3 kPa nach Korrektur um den Wasserdampfgehalt des Abgases. Die US-Bundesvorschriften definieren den Standardzustand mit 293 K (68 °F) und 101,3 kPa (40 CFR 60.2). Der Rechner verwendet 101,325 kPa als Bezugsdruck, das weicht um 0,025 % von 101,3 kPa ab, und bietet 0, 20 und 25 °C als Bezugstemperatur an. Wählen Sie die Bedingung, die Ihre Vorschrift oder Genehmigung nennt, und geben Sie sie beim Ergebnis an.`,
    ]),
    example: { inputs: {}, text: L(
      `A flow of 1,000 m³/h at 150 °C, 99.5 kPa and 12 % moisture, referred to 0 °C, is {wet} Nm³/h wet and {dry} Nm³/h dry.`,
      `Ein Volumenstrom von 1.000 m³/h bei 150 °C, 99,5 kPa und 12 % Feuchte entspricht, bezogen auf 0 °C, {wet} Nm³/h feucht und {dry} Nm³/h trocken.`) },
    mistakes: L([
      `Enter absolute pressure, not gauge pressure.`,
      `If the limit is defined for dry gas, use the dry result.`,
      `Compare volumes at the same reference temperature, for example Nm³ at 0 °C with Nm³ at 0 °C, not with a volume at 20 °C.`,
      `Enter the temperature in °C; the calculator converts to kelvin itself.`,
    ], [
      `Absoluten Druck eingeben, nicht Überdruck.`,
      `Gilt der Grenzwert für trockenes Gas, das trockene Ergebnis verwenden.`,
      `Volumina bei derselben Bezugstemperatur vergleichen, zum Beispiel Nm³ bei 0 °C mit Nm³ bei 0 °C, nicht mit einem Volumen bei 20 °C.`,
      `Die Temperatur in °C eingeben; der Rechner rechnet selbst in Kelvin um.`,
    ]),
    faq: L([
      { q: 'What does Nm³ mean?', a: 'A normal cubic metre is the volume the gas would occupy at normal conditions, usually 0 °C and 101.325 kPa. The “N” only has a meaning when the reference conditions are stated, so always state them.' },
      { q: 'Is Nm³ the same as Sm³ or scm?', a: 'Not necessarily. Standard volumes are often defined with another reference temperature, such as 15 °C or 20 °C. Check the definition before comparing numbers.' },
      { q: 'How do I get the dry volume?', a: 'Multiply the wet normal volume by (100 − moisture in vol-%) / 100. The calculator shows both values.' },
    ], [
      { q: 'Was bedeutet Nm³?', a: 'Ein Normkubikmeter ist das Volumen, das das Gas im Normzustand einnehmen würde, meist bei 0 °C und 101,325 kPa. Das „N“ hat nur Bedeutung, wenn die Bezugsbedingungen angegeben sind; nennen Sie sie deshalb immer.' },
      { q: 'Ist Nm³ dasselbe wie Sm³ oder scm?', a: 'Nicht unbedingt. Standardvolumen sind oft mit anderer Bezugstemperatur definiert, etwa 15 °C oder 20 °C. Prüfen Sie die Definition, bevor Sie Zahlen vergleichen.' },
      { q: 'Wie erhalte ich das Trockenvolumen?', a: 'Das feuchte Normvolumen mit (100 − Feuchte in Vol.-%) / 100 multiplizieren. Der Rechner zeigt beide Werte an.' },
    ]),
    sources: [
      { t: 'Directive 2010/75/EU, Annex V, Part 1 (273.15 K, 101.3 kPa, water vapour correction; UK-retained text)', u: 'https://legislation.gov.uk/eudr/2010/75/annex/V/part/1/division/1' },
      { t: '40 CFR 60.2, definition of standard conditions (293 K, 101.3 kPa)', u: 'https://www.law.cornell.edu/cfr/text/40/60.2' },
    ],
    related: ['o2', 'gas', 'rate', 'f19', 'duct'],
  },

  // 4 ------------------------------------------------------------------------
  {
    id: 'dil',
    modified: '2026-12-19',
    slug: L('dilution-calculator-c1v1-c2v2', 'verduennungsrechner-c1v1-c2v2'),
    nav: L('Dilution (C1V1 = C2V2)', 'Verdünnung (C1V1 = C2V2)'),
    short: L('Stock volume and diluent needed for a target concentration.',
             'Benötigtes Stammlösungsvolumen und Verdünnungsmittel für eine Zielkonzentration.'),
    title: L('Dilution Calculator (C1V1 = C2V2) and Dilution Factor', 'Verdünnungsrechner (C1V1 = C2V2)'),
    h1: L('Dilution calculator (C1V1 = C2V2)', 'Verdünnungsrechner (C1V1 = C2V2)'),
    desc: L('Calculate a dilution with C1V1 = C2V2: stock volume, diluent volume and dilution factor for a target concentration and final volume. Worked example.',
            'Berechnen Sie mit C1V1 = C2V2, wie viel Stammlösung und Verdünnungsmittel für eine Zielkonzentration und ein Zielvolumen nötig sind. Mit Verdünnungsfaktor.'),
    lead: L('Work out how much stock solution you need to prepare a given volume of a weaker solution, and how much diluent to add.',
            'Berechnen Sie, wie viel Stammlösung Sie für ein bestimmtes Volumen einer schwächeren Lösung brauchen und wie viel Verdünnungsmittel dazukommt.'),
    fields: [
      { id: 'c1', type: 'number', def: 1000, label: L('Stock concentration C₁', 'Konzentration der Stammlösung C₁') },
      { id: 'c2', type: 'number', def: 25, label: L('Target concentration C₂', 'Zielkonzentration C₂') },
      { id: 'v2', type: 'number', span: true, def: 100, label: L('Final volume V₂, mL', 'Endvolumen V₂, mL') },
    ],
    rows: { v1: L('Stock solution to take', 'Stammlösung entnehmen'), dil: L('Diluent to add', 'Verdünnungsmittel zugeben'), f: L('Dilution factor', 'Verdünnungsfaktor') },
    compute: function (v, F) {
      var c1 = v.c1, c2 = v.c2, v2 = v.v2;
      if (c1 === null || c2 === null || v2 === null || c1 <= 0 || c2 <= 0 || v2 <= 0 || c2 > c1) return null;
      var v1 = c2 * v2 / c1;
      return [
        { k: 'v1', v: F(v1, 3), u: 'mL' },
        { k: 'dil', v: F(v2 - v1, 3), u: 'mL', minor: true },
        { k: 'f', v: F(c1 / c2, 1), u: '', minor: true },
      ];
    },
    how: L([
      `The amount of solute is the same before and after dilution, so concentration times volume is conserved. Both concentrations must be in the same unit (mg/L, mol/L, % and so on) and both volumes in the same unit. The target concentration cannot be higher than the stock concentration.`,
      `The diluent figure assumes that volumes add up. Strong acids, alcohol–water mixtures and some other solutions contract on mixing. In practice, pipette the stock into a volumetric flask and fill up to the mark instead of measuring out the diluent separately.`,
    ], [
      `Die Stoffmenge des gelösten Stoffes ist vor und nach der Verdünnung gleich, deshalb bleibt das Produkt aus Konzentration und Volumen erhalten. Beide Konzentrationen müssen dieselbe Einheit haben (mg/l, mol/l, % usw.), ebenso beide Volumina. Die Zielkonzentration kann nicht höher sein als die der Stammlösung.`,
      `Der Wert für das Verdünnungsmittel setzt voraus, dass sich Volumina addieren. Starke Säuren, Alkohol-Wasser-Mischungen und einige andere Lösungen ziehen sich beim Mischen zusammen. Pipettieren Sie in der Praxis die Stammlösung in einen Messkolben und füllen Sie bis zur Marke auf, statt das Verdünnungsmittel getrennt abzumessen.`,
    ]),
    example: { inputs: {}, text: L(
      `To make 100 mL of a 25 mg/L standard from a 1000 mg/L stock: V₁ = 25 × 100 / 1000 = {v1}. Add {dil} of diluent. The dilution factor is {f}.`,
      `Für 100 mL eines 25-mg/L-Standards aus einer Stammlösung mit 1000 mg/L: V₁ = 25 × 100 / 1000 = {v1}. Dazu kommen {dil} Verdünnungsmittel. Der Verdünnungsfaktor beträgt {f}.`) },
    mistakes: L([
      `Use the same unit for stock and target, for example mg/L for both.`,
      `Make up to the mark in a volumetric flask. Adding the two volumes is inaccurate when the mixture contracts.`,
      `For a very large dilution factor, dilute in several steps. Serial dilutions are more accurate; their factors multiply.`,
      `The target concentration must be below the stock concentration.`,
    ], [
      `Für Stamm- und Zielkonzentration dieselbe Einheit verwenden, zum Beispiel beide in mg/L.`,
      `Im Messkolben bis zur Marke auffüllen. Die beiden Volumina zu addieren ist ungenau, wenn sich die Mischung zusammenzieht.`,
      `Bei sehr großem Verdünnungsfaktor in mehreren Schritten verdünnen. Reihenverdünnungen sind genauer; ihre Faktoren multiplizieren sich.`,
      `Die Zielkonzentration muss unter der Stammkonzentration liegen.`,
    ]),
    faq: L([
      { q: 'How do I calculate a dilution factor?', a: 'Divide the stock concentration by the target concentration. A 1000 mg/L stock diluted to 25 mg/L has a dilution factor of 40.' },
      { q: 'How do serial dilutions work?', a: 'Each step has its own dilution factor. The total factor is the product of all steps, so two 1:10 steps give 1:100.' },
      { q: 'Can I use any concentration unit?', a: 'Yes, as long as the stock and target concentrations use the same unit. The volume result is in mL; the inputs only need to be consistent.' },
    ], [
      { q: 'Wie berechne ich einen Verdünnungsfaktor?', a: 'Die Konzentration der Stammlösung durch die Zielkonzentration teilen. Eine Stammlösung mit 1000 mg/l, verdünnt auf 25 mg/l, hat den Verdünnungsfaktor 40.' },
      { q: 'Wie funktionieren Verdünnungsreihen?', a: 'Jeder Schritt hat einen eigenen Verdünnungsfaktor. Der Gesamtfaktor ist das Produkt aller Schritte; zwei Schritte 1:10 ergeben 1:100.' },
      { q: 'Kann ich jede Konzentrationseinheit verwenden?', a: 'Ja, solange Stamm- und Zielkonzentration dieselbe Einheit haben. Das Volumen wird in mL ausgegeben; die Eingaben müssen nur zueinander passen.' },
    ]),
    sources: [],
    related: ['gas', 'pres', 'twa'],
  },

  // 5 ------------------------------------------------------------------------
  {
    id: 'db',
    modified: '2026-12-19',
    slug: L('decibel-addition-calculator', 'dezibel-addieren-rechner'),
    nav: L('Decibel addition', 'Dezibel addieren'),
    short: L('Combine sound levels from several sources running at the same time.',
             'Schallpegel mehrerer gleichzeitig laufender Quellen zu einem Summenpegel zusammenfassen.'),
    title: L('Adding Decibels Calculator – Combine Two or More dB Levels', 'Dezibel addieren – Rechner für Summenpegel'),
    h1: L('Decibel addition calculator (adding decibels)', 'Dezibel addieren – Summenpegel berechnen'),
    desc: L('Add two or more sound levels in dB by energy sum: two equal sources add 3 dB. Formula and worked example.',
            'Schallpegel in Dezibel richtig addieren: bis zu vier Quellen mit L = 10·lg(Σ 10^(Li/10)). Mit 3-dB-Regel und Rechenbeispiel.'),
    lead: L('Sound levels in decibels are logarithmic, so two machines at 85 dB do not produce 170 dB. This calculator combines up to four sources that run at the same time.',
            'Schallpegel in Dezibel sind logarithmisch, zwei Maschinen mit je 85 dB ergeben deshalb nicht 170 dB. Dieser Rechner fasst bis zu vier gleichzeitig laufende Quellen zusammen.'),
    fields: [
      { id: 'a', type: 'number', def: 85, label: L('Source 1, dB', 'Quelle 1, dB') },
      { id: 'b', type: 'number', def: 85, label: L('Source 2, dB', 'Quelle 2, dB') },
      { id: 'c', type: 'number', def: 78, label: L('Source 3, dB', 'Quelle 3, dB') },
      { id: 'd', type: 'number', def: '', label: L('Source 4, dB (optional)', 'Quelle 4, dB (optional)') },
    ],
    rows: { total: L('Combined level', 'Summenpegel'), max: L('Loudest single source', 'Lauteste Einzelquelle'), inc: L('Increase over loudest', 'Zunahme gegenüber der lautesten') },
    compute: function (v, F) {
      var vals = [v.a, v.b, v.c, v.d].filter(function (x) { return x !== null; });
      if (!vals.length) return null;
      var sum = 0, mx = -Infinity;
      for (var i = 0; i < vals.length; i++) { sum += Math.pow(10, vals[i] / 10); if (vals[i] > mx) mx = vals[i]; }
      var tot = 10 * Math.log10(sum);
      return [
        { k: 'total', v: F(tot, 1), u: 'dB' },
        { k: 'max', v: F(mx, 1), u: 'dB', minor: true },
        { k: 'inc', v: F(tot - mx, 1), u: 'dB', minor: true },
      ];
    },
    how: L([
      `Each level is converted back to a relative sound energy (10<sup>L/10</sup>), the energies are added, and the sum is converted to decibels again. Two equal levels give +3 dB, ten equal levels +10 dB. A source that is 10 dB below the loudest one adds less than 0.5 dB.`,
      `The method applies to uncorrelated sources measured or calculated at the same position and with the same frequency weighting. Do not mix dB(A) with dB(C) or with unweighted levels. Removing background noise from a measurement is a subtraction of energies, which is a different calculation.`,
    ], [
      `Jeder Pegel wird in eine relative Schallenergie zurückgerechnet (10<sup>L/10</sup>), die Energien werden addiert und die Summe wieder in Dezibel umgerechnet. Zwei gleiche Pegel ergeben +3 dB, zehn gleiche +10 dB. Eine Quelle, die 10 dB unter der lautesten liegt, erhöht den Pegel um weniger als 0,5 dB.`,
      `Das Verfahren gilt für unkorrelierte Quellen, die am selben Ort und mit derselben Frequenzbewertung gemessen oder berechnet wurden. Mischen Sie nicht dB(A) mit dB(C) oder unbewerteten Pegeln. Das Herausrechnen von Fremdgeräuschen ist eine Subtraktion der Energien und damit eine andere Rechnung.`,
    ]),
    example: { inputs: {}, text: L(
      `Sources of 85 dB, 85 dB and 78 dB combine to {total}. The loudest source alone is {max}, so the other two add {inc}.`,
      `Quellen mit 85 dB, 85 dB und 78 dB ergeben zusammen {total}. Die lauteste Quelle allein hat {max}, die beiden anderen erhöhen den Pegel also um {inc}.`) },
    mistakes: L([
      `Decibels do not add arithmetically: two sources of 85 dB give about 88 dB, not 170 dB.`,
      `Combine only levels with the same frequency weighting, for example dB(A) with dB(A).`,
      `Combine only levels measured at the same position.`,
      `A source more than 10 dB below the loudest one barely changes the total.`,
    ], [
      `Dezibel werden nicht arithmetisch addiert: zwei Quellen mit 85 dB ergeben etwa 88 dB, nicht 170 dB.`,
      `Nur Pegel mit derselben Frequenzbewertung zusammenfassen, zum Beispiel dB(A) mit dB(A).`,
      `Nur Pegel zusammenfassen, die an derselben Position gemessen wurden.`,
      `Eine Quelle, die mehr als 10 dB unter der lautesten liegt, verändert die Summe kaum.`,
    ]),
    faq: L([
      { q: 'What is 80 dB plus 80 dB?', a: 'About 83 dB. Two equal sources add 3 dB to the single-source level.' },
      { q: 'What does 3 dB mean physically?', a: 'A change of 3 dB is a doubling or halving of sound energy. It is a small but clearly measurable change; it is usually heard as only slightly louder.' },
      { q: 'How do I subtract background noise?', a: 'Convert both levels to energy, subtract the background energy from the total and convert back: L = 10·log10(10^(L_total/10) − 10^(L_background/10)). This calculator does not do that step.' },
    ], [
      { q: 'Was ergeben 80 dB plus 80 dB?', a: 'Rund 83 dB. Zwei gleiche Quellen erhöhen den Pegel einer einzelnen Quelle um 3 dB.' },
      { q: 'Was bedeuten 3 dB physikalisch?', a: 'Eine Änderung um 3 dB ist eine Verdopplung oder Halbierung der Schallenergie. Sie ist klein, aber gut messbar, und wird meist nur als geringfügig lauter wahrgenommen.' },
      { q: 'Wie ziehe ich Fremdgeräusche ab?', a: 'Beide Pegel in Energien umrechnen, die Fremdgeräuschenergie von der Gesamtenergie abziehen und zurückrechnen: L = 10·lg(10^(L_gesamt/10) − 10^(L_Fremd/10)). Dieser Rechner führt diesen Schritt nicht aus.' },
    ]),
    sources: [
      { t: 'Combining sound levels: University of Manchester, Basic Acoustics, section 5 (80 dB + 80 dB = 83 dB)', u: 'https://personalpages.manchester.ac.uk/staff/richard.baker/BasicAcoustics/5_addition_of_sound_intensities.html' },
      { t: 'OSHA Technical Manual, Section III, Chapter 5 (decibels cannot be added arithmetically)', u: 'https://osha.gov/otm/section-3-health-hazards/chapter-5' },
    ],
    related: ['ndose', 'twa', 'duct', 'pres'],
  },

  // 6 ------------------------------------------------------------------------
  {
    id: 'duct',
    modified: '2026-12-19',
    slug: L('duct-airflow-calculator', 'luftvolumenstrom-kanal-rechner'),
    nav: L('Duct airflow', 'Luftvolumenstrom im Kanal'),
    short: L('Convert duct air velocity to flow in m³/h, m³/s and CFM.',
             'Strömungsgeschwindigkeit im Kanal in Volumenstrom (m³/h, m³/s, CFM) umrechnen.'),
    title: L('Duct CFM Calculator – Velocity to CFM, Round or Rectangular', 'Luftvolumenstrom im Kanal berechnen – m³/h, m³/s und CFM'),
    h1: L('Duct CFM calculator (air velocity to CFM)', 'Luftvolumenstrom im Kanal berechnen'),
    desc: L('How to calculate CFM in a duct: airflow = velocity × duct area. Enter mean velocity and duct size, round or rectangular, to get CFM and m³/h.',
            'Strömungsgeschwindigkeit in einem runden oder rechteckigen Kanal in Volumenstrom umrechnen: m³/h, m³/s und CFM. Mit Formel, Beispiel und Messhinweisen.'),
    lead: L('Convert an air velocity measured in a round or rectangular duct to volumetric flow in m³/h, m³/s and CFM.',
            'Rechnen Sie eine in einem runden oder rechteckigen Kanal gemessene Luftgeschwindigkeit in den Volumenstrom um, in m³/h, m³/s und CFM.'),
    fields: [
      { id: 'shape', type: 'select', def: 'round', label: L('Duct shape', 'Kanalform'),
        options: [{ v: 'round', t: L('Round', 'Rund') }, { v: 'rect', t: L('Rectangular', 'Rechteckig') }] },
      { id: 'vel', type: 'number', def: 12, label: L('Mean velocity, m/s', 'Mittlere Geschwindigkeit, m/s') },
      { id: 'd', type: 'number', def: 400, showIf: ['shape', 'round'], label: L('Inside diameter, mm', 'Innendurchmesser, mm') },
      { id: 'w', type: 'number', def: 500, showIf: ['shape', 'rect'], label: L('Inside width, mm', 'Innenbreite, mm') },
      { id: 'h', type: 'number', def: 300, showIf: ['shape', 'rect'], label: L('Inside height, mm', 'Innenhöhe, mm') },
    ],
    rows: { area: L('Cross-section area', 'Querschnittsfläche'), m3h: L('Flow', 'Volumenstrom'), m3s: L('Flow', 'Volumenstrom'), cfm: L('Flow', 'Volumenstrom') },
    compute: function (v, F) {
      var vel = v.vel, area;
      if (vel === null) return null;
      if (v.shape === 'rect') {
        if (v.w === null || v.h === null || v.w <= 0 || v.h <= 0) return null;
        area = (v.w / 1000) * (v.h / 1000);
      } else {
        if (v.d === null || v.d <= 0) return null;
        area = Math.PI * Math.pow(v.d / 1000, 2) / 4;
      }
      var m3h = vel * area * 3600;
      return [
        { k: 'm3h', v: F(m3h, 0), u: 'm³/h' },
        { k: 'm3s', v: F(m3h / 3600, 4), u: 'm³/s', minor: true },
        { k: 'cfm', v: F(m3h * 0.588578, 0), u: 'CFM', minor: true },
        { k: 'area', v: F(area, 4), u: 'm²', minor: true },
      ];
    },
    how: L([
      `Volumetric flow equals mean velocity times cross-sectional area. Enter the inside dimensions of the duct in millimetres; the calculator converts them to square metres and returns the flow per hour and per second, plus the US unit CFM (cubic feet per minute).`,
      `Velocity in a duct is not uniform: it is highest near the centre and lower near the walls, so a centre-line reading is higher than the mean. The ratio depends on the flow and on disturbances upstream, which is why a single reading cannot be converted reliably. Measurement methods use a traverse of several points laid out over equal areas, and they differ in the number of points: a US Bureau of Reclamation guide describes a 10-point system for circular pipes and at least 16 equal rectangles for rectangular sections, an ASHRAE-based paper describes 20 velocities on two diameters, and a manufacturer guide recommends at least 25 points. Follow the method named in your regulation.`,
    ], [
      `Der Volumenstrom ist das Produkt aus mittlerer Geschwindigkeit und Querschnittsfläche. Geben Sie die Innenmaße des Kanals in Millimetern ein; der Rechner wandelt sie in Quadratmeter um und gibt den Volumenstrom pro Stunde und pro Sekunde aus, dazu die US-Einheit CFM (Kubikfuß pro Minute).`,
      `Die Geschwindigkeit im Kanal ist nicht gleichmäßig: In der Mitte ist sie am höchsten, an den Wänden niedriger, ein Messwert aus der Kanalmitte liegt also über dem Mittelwert. Das Verhältnis hängt von der Strömung und von Störungen stromaufwärts ab; ein einzelner Messwert lässt sich deshalb nicht zuverlässig umrechnen. Messverfahren arbeiten mit einer Traverse aus mehreren Punkten über gleich große Flächen und unterscheiden sich in der Punktzahl: Ein Leitfaden des US Bureau of Reclamation beschreibt ein 10-Punkt-System für Rundrohre und mindestens 16 gleiche Rechtecke für Rechteckquerschnitte, ein auf ASHRAE beruhender Aufsatz 20 Geschwindigkeiten auf zwei Durchmessern, ein Herstellerleitfaden mindestens 25 Punkte. Folgen Sie dem Verfahren, das Ihre Vorschrift nennt.`,
    ]),
    example: { inputs: {}, text: L(
      `Air at 12 m/s in a round duct with 400 mm inside diameter: the area is {area}, the flow is {m3h}, which equals {cfm}.`,
      `Luft mit 12 m/s in einem runden Kanal mit 400 mm Innendurchmesser: Die Fläche beträgt {area}, der Volumenstrom {m3h}, das entspricht {cfm}.`) },
    mistakes: L([
      `Use the inside dimension of the duct, not the outside of insulation or flanges.`,
      `Enter dimensions in millimetres where the field asks for millimetres.`,
      `Use a mean velocity from a traverse, not a single centre-line reading.`,
      `The result is the flow at duct conditions, not normal volume. Convert it with the normal volume calculator if needed.`,
    ], [
      `Den Innenquerschnitt des Kanals verwenden, nicht das Außenmaß von Dämmung oder Flanschen.`,
      `Maße in Millimetern eingeben, wo das Feld Millimeter verlangt.`,
      `Eine mittlere Geschwindigkeit aus einer Netzmessung verwenden, nicht einen einzelnen Wert in Kanalmitte.`,
      `Das Ergebnis ist der Volumenstrom im Betriebszustand, nicht im Normzustand. Bei Bedarf mit dem Normvolumen-Rechner umrechnen.`,
    ]),
    faq: L([
      { q: 'How do I convert m³/h to CFM?', a: 'Multiply by 0.588578. A flow of 1,000 m³/h is about 589 CFM.' },
      { q: 'Which diameter do I enter?', a: 'The inside diameter, because the air flows through the inside cross-section. Wall thickness and insulation are not part of it.' },
      { q: 'Is the result actual or normal flow?', a: 'Actual flow at the conditions in the duct. Temperature and pressure are not corrected here.' },
      { q: 'What is the duct velocity formula?', a: 'Velocity = flow / cross-section area. 600 CFM through a 12 in round duct (0.785 ft²) is 764 ft/min, which is 3.88 m/s.' },
      { q: 'How do I convert CFM to mph?', a: '1 mph is 88 ft/min, so divide the velocity in ft/min by 88. 764 ft/min is about 8.7 mph. CFM itself is a flow, not a speed, so you need the duct cross-section first.' },
    ], [
      { q: 'Wie rechne ich m³/h in CFM um?', a: 'Mit 0,588578 multiplizieren. 1.000 m³/h entsprechen etwa 589 CFM.' },
      { q: 'Welchen Durchmesser muss ich eingeben?', a: 'Den Innendurchmesser, denn die Luft strömt durch den Innenquerschnitt. Wanddicke und Dämmung gehören nicht dazu.' },
      { q: 'Ist das Ergebnis Betriebs- oder Normvolumenstrom?', a: 'Es ist der Volumenstrom im Betriebszustand. Temperatur und Druck werden hier nicht korrigiert.' },
      { q: 'Wie lautet die Formel für die Strömungsgeschwindigkeit im Kanal?', a: 'Geschwindigkeit = Volumenstrom / Querschnittsfläche. 600 CFM durch einen runden Kanal von 12 in (0,785 ft²) ergeben 764 ft/min, das sind 3,88 m/s.' },
      { q: 'Wie rechne ich CFM in mph um?', a: '1 mph sind 88 ft/min, die Geschwindigkeit in ft/min also durch 88 teilen. 764 ft/min sind etwa 8,7 mph. CFM selbst ist ein Volumenstrom und keine Geschwindigkeit, deshalb braucht man zuerst den Kanalquerschnitt.' },
    ]),
    sources: [
      { t: 'US Bureau of Reclamation, Water Measurement Manual, chapter 14 (pitot traverse, equal-area point layouts)', u: 'https://www.usbr.gov/tsc/techreferences/mands/wmm/chap14_11.html' },
      { t: 'Fluke, duct traversal airflow measurement (minimum of 25 points)', u: 'https://fluke.com/en-gb/learn/blog/hvac/duct-traversal-airflow-measurement' },
      { t: 'AIVC, ASHRAE-based paper on pitot traverse and velocity ratios (20-point traverse)', u: 'https://www.aivc.org/sites/default/files/airbase_4800.pdf' },
    ],
    related: ['norm', 'm2', 'pres', 'ach', 'rate'],
  },

  // 7 ------------------------------------------------------------------------
  {
    id: 'pres',
    modified: '2026-12-19',
    slug: L('pressure-unit-converter', 'druckeinheiten-umrechnen'),
    nav: L('Pressure units', 'Druckeinheiten'),
    short: L('One pressure value in kPa, bar, psi, mmHg, inH₂O and more.',
             'Ein Druckwert in kPa, bar, psi, mmHg, mmWS und weiteren Einheiten.'),
    title: L('inH2O to Pa, kPa and psi Converter – Pressure Units', 'Druckeinheiten umrechnen – kPa, bar, psi, mmHg, mmWS'),
    h1: L('Pressure unit converter (inH₂O, Pa, kPa, psi, mmHg)', 'Druckeinheiten umrechnen'),
    desc: L('Convert one pressure value to Pa, kPa, bar, psi, mmHg and inches of water at once. Formula and worked example.',
            'Druck zwischen Pa, kPa, bar, psi, mmHg, inH₂O, mmWS, kgf/cm² und atm umrechnen. Alle Einheiten auf einmal, mit aufgeführten Umrechnungsfaktoren.'),
    lead: L('Enter a pressure in any common unit and see it in all the others. Useful when gauges, test reports and ventilation drawings all use different units.',
            'Geben Sie einen Druck in einer gängigen Einheit ein und sehen Sie ihn in allen anderen. Praktisch, wenn Manometer, Prüfberichte und Lüftungszeichnungen unterschiedliche Einheiten verwenden.'),
    fields: [
      { id: 'val', type: 'number', def: 1, label: L('Value', 'Wert') },
      { id: 'unit', type: 'select', def: 100000, label: L('Unit', 'Einheit'),
        options: [{ v: 1, t: L('Pa', 'Pa') }, { v: 1000, t: L('kPa', 'kPa') }, { v: 100000, t: L('bar', 'bar') },
                  { v: 6894.757, t: L('psi', 'psi') }, { v: 133.3224, t: L('mmHg (torr)', 'mmHg (Torr)') },
                  { v: 249.0889, t: L('inH₂O', 'inH₂O') }, { v: 9.80665, t: L('mmH₂O (mm water column)', 'mmWS (mm Wassersäule)') },
                  { v: 98066.5, t: L('kgf/cm²', 'kgf/cm²') }, { v: 101325, t: L('atm', 'atm') }] },
    ],
    rows: {},
    compute: function (v, F) {
      if (v.val === null || typeof v.unit !== 'number') return null;
      var pa = v.val * v.unit;
      var U = [['pa', 'Pa', 1, 3], ['kpa', 'kPa', 1000, 4], ['bar', 'bar', 100000, 6], ['psi', 'psi', 6894.757, 4],
               ['mmhg', 'mmHg', 133.3224, 3], ['inh2o', 'inH₂O', 249.0889, 3], ['mmh2o', 'mmH₂O', 9.80665, 2],
               ['kgf', 'kgf/cm²', 98066.5, 5], ['atm', 'atm', 101325, 5]];
      return U.map(function (u) { return { k: u[0], t: u[1], v: F(pa / u[2], u[3], true), u: '' }; });
    },
    how: L([
      `All conversions go through pascal. Atmosphere, bar, kgf/cm² and the water-column units are exact by definition (the water-column units use the conventional 9.80665 Pa per mmH₂O). The factors for psi and mmHg are rounded to seven significant digits.`,
      `Gauge pressure is measured relative to the surrounding atmosphere; absolute pressure includes it. The gas volume calculators on this site need absolute pressure, so add the barometric pressure (about 101.3 kPa at sea level) to a gauge reading first. In US notation the same distinction appears as psig and psia.`,
    ], [
      `Alle Umrechnungen laufen über Pascal. Atmosphäre, bar, kgf/cm² und die Wassersäulen-Einheiten sind per Definition exakt (die Wassersäulen-Einheiten verwenden die konventionellen 9,80665 Pa je mmWS). Die Faktoren für psi und mmHg sind auf sieben signifikante Stellen gerundet.`,
      `Überdruck wird relativ zur umgebenden Atmosphäre gemessen, absoluter Druck schließt sie ein. Die Rechner für Gasvolumen auf dieser Seite brauchen den absoluten Druck; addieren Sie deshalb zu einem Manometerwert zuerst den Luftdruck (etwa 101,3 kPa auf Meereshöhe). In US-Schreibweise heißt derselbe Unterschied psig und psia.`,
    ]),
    example: { inputs: {}, text: L(
      `One bar equals {kpa}, {psi}, {mmhg} and {atm}.`,
      `Ein bar entspricht {kpa}, {psi}, {mmhg} und {atm}.`) },
    mistakes: L([
      `Gas volume calculations need absolute pressure, not gauge pressure.`,
      `mmH₂O and mmHg are different units: one mmHg is about 13.6 mmH₂O.`,
      `Check whether a value is gauge (psig) or absolute (psia).`,
    ], [
      `Gasvolumen-Berechnungen brauchen den absoluten Druck, nicht den Überdruck.`,
      `mmWS und mmHg sind verschiedene Einheiten: 1 mmHg sind etwa 13,6 mmWS.`,
      `Prüfen, ob ein Wert Überdruck (psig) oder Absolutdruck (psia) ist.`,
    ]),
    faq: L([
      { q: 'How many kPa is one bar?', a: 'One bar is exactly 100 kPa.' },
      { q: 'How do I convert psi to kPa?', a: 'Multiply by 6.894757. 10 psi is about 68.95 kPa.' },
      { q: 'What is the difference between mmH₂O and inH₂O?', a: 'Both measure pressure as the height of a water column. One inch is 25.4 mm, so 1 inH₂O is about 249 Pa and 1 mmH₂O about 9.81 Pa.' },
      { q: 'What is the difference between psig and psia?', a: 'Gauge pressure (psig) is measured relative to the surrounding atmosphere, absolute pressure (psia) relative to vacuum. Absolute = gauge + atmospheric pressure, and standard atmosphere is 14.696 psi: 30 psig is 44.696 psia.' },
      { q: 'How do I convert psig to kPa gauge and absolute?', a: '30 psi × 6.894757 = 206.84 kPa gauge. Adding 101.325 kPa gives 308.17 kPa absolute.' },
      { q: 'How many mmHg is one kPa?', a: 'One kPa is 7.50062 mmHg, because 760 mmHg equal 101.325 kPa. So 103 kPa is about 772.6 mmHg.' },
    ], [
      { q: 'Wie viel kPa sind ein bar?', a: 'Ein bar sind genau 100 kPa.' },
      { q: 'Wie rechne ich psi in kPa um?', a: 'Mit 6,894757 multiplizieren. 10 psi sind etwa 68,95 kPa.' },
      { q: 'Was ist der Unterschied zwischen mmWS und inH₂O?', a: 'Beide geben den Druck als Höhe einer Wassersäule an. Ein Zoll sind 25,4 mm; 1 inH₂O sind daher etwa 249 Pa und 1 mmWS etwa 9,81 Pa.' },
      { q: 'Was ist der Unterschied zwischen psig und psia?', a: 'Überdruck (psig) wird gegenüber der Umgebung gemessen, Absolutdruck (psia) gegenüber dem Vakuum. Absolutdruck = Überdruck + Atmosphärendruck; die Normatmosphäre beträgt 14,696 psi: 30 psig sind 44,696 psia.' },
      { q: 'Wie rechne ich psig in kPa Überdruck und Absolutdruck um?', a: '30 psi × 6,894757 = 206,84 kPa Überdruck. Mit 101,325 kPa addiert ergeben sich 308,17 kPa absolut.' },
      { q: 'Wie viele mmHg sind ein kPa?', a: 'Ein kPa sind 7,50062 mmHg, weil 760 mmHg 101,325 kPa entsprechen. 103 kPa sind also etwa 772,6 mmHg.' },
    ]),
    sources: [
      { t: 'Standard atmosphere: 1 atm = 101.325 kPa = 14.69595 psi = 760 mmHg (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Standard_atmosphere_(unit)' },
      { t: 'NIST SP 811, Appendix B.8, conversion factors (psi, mmHg, atm, bar, kgf/cm²)', u: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8' },
      { t: 'NIST SP 811, Appendix B.9, conversion factors (water-column units, cubic foot)', u: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9' },
    ],
    related: ['duct', 'norm', 'gas'],
  },

  // 8 ------------------------------------------------------------------------
  {
    id: 'twa',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('time-weighted-average-calculator', 'schichtmittelwert-rechner'),
    nav: L('8-hour TWA', '8-Stunden-Schichtmittelwert'),
    short: L('Average sampled exposures across a shift against an eight-hour reference period.',
             'Gemessene Expositionen einer Schicht zu einem Achtstunden-Mittelwert zusammenfassen.'),
    title: L('Time-Weighted Average (TWA) Calculator – 8-Hour Exposure', 'Schichtmittelwert (8-Stunden-TWA) berechnen – Rechner'),
    h1: L('8-hour time-weighted average (TWA) calculator', 'Schichtmittelwert (8-Stunden-TWA) berechnen'),
    desc: L('How to calculate an 8-hour TWA: add concentration × time for each period and divide by 480 min. Choose how unsampled time counts. Worked example.',
            'Schichtmittelwert (8-Stunden-TWA) aus Konzentrationen verschiedener Zeitabschnitte berechnen. Nicht gemessene Zeit lässt sich auf zwei Arten berücksichtigen.'),
    lead: L('Combine measured concentrations from different periods of a shift into one eight-hour time-weighted average (TWA), the figure that is compared with an occupational exposure limit.',
            'Fassen Sie gemessene Konzentrationen aus verschiedenen Abschnitten einer Schicht zu einem Schichtmittelwert über acht Stunden (TWA) zusammen, den Wert, der mit einem Arbeitsplatzgrenzwert verglichen wird.'),
    fields: [
      { id: 'c1', type: 'number', def: 120, label: L('Period 1 concentration', 'Abschnitt 1, Konzentration') },
      { id: 'd1', type: 'number', def: 180, label: L('Period 1 duration, min', 'Abschnitt 1, Dauer, min') },
      { id: 'c2', type: 'number', def: 35, label: L('Period 2 concentration', 'Abschnitt 2, Konzentration') },
      { id: 'd2', type: 'number', def: 240, label: L('Period 2 duration, min', 'Abschnitt 2, Dauer, min') },
      { id: 'c3', type: 'number', def: 0, label: L('Period 3 concentration', 'Abschnitt 3, Konzentration') },
      { id: 'd3', type: 'number', def: 60, label: L('Period 3 duration, min', 'Abschnitt 3, Dauer, min') },
      { id: 'c4', type: 'number', def: '', label: L('Period 4 concentration', 'Abschnitt 4, Konzentration') },
      { id: 'd4', type: 'number', def: '', label: L('Period 4 duration, min', 'Abschnitt 4, Dauer, min') },
      { id: 'gap', type: 'select', span: true, def: 'zero', label: L('Time that was not sampled counts as', 'Nicht gemessene Zeit zählt als'),
        options: [{ v: 'zero', t: L('zero exposure (divide by 480 min)', 'keine Exposition (Division durch 480 min)') },
                  { v: 'avg', t: L('the sampled average, as an estimate (divide by sampled min)', 'dem Mittelwert der gemessenen Zeit, als Schätzung (Division durch gemessene min)') }] },
      { id: 'sub', type: 'select', span: true, sets: 'lim', def: '', label: L('Compare with an OSHA 8-hour PEL (concentrations in ppm)', 'Mit einem OSHA-8-Stunden-Grenzwert vergleichen (Konzentrationen in ppm)'),
        options: [{ v: '', t: L('None, or enter your own limit below', 'Keiner, oder eigenen Grenzwert unten eingeben') },
          { v: 1, t: L('Benzene · 1 ppm (1910.1028)', 'Benzol · 1 ppm (1910.1028)') },
          { v: 200, t: L('Toluene · 200 ppm', 'Toluol · 200 ppm') },
          { v: 100, t: L('o-Xylene · 100 ppm', 'o-Xylol · 100 ppm') },
          { v: 100, t: L('Styrene · 100 ppm', 'Styrol · 100 ppm') },
          { v: 0.75, t: L('Formaldehyde · 0.75 ppm (1910.1048)', 'Formaldehyd · 0,75 ppm (1910.1048)') },
          { v: 200, t: L('Methanol · 200 ppm', 'Methanol · 200 ppm') },
          { v: 1000, t: L('Acetone · 1000 ppm', 'Aceton · 1000 ppm') },
          { v: 25, t: L('Methylene chloride · 25 ppm (1910.1052)', 'Dichlormethan · 25 ppm (1910.1052)') },
          { v: 50, t: L('Ammonia · 50 ppm', 'Ammoniak · 50 ppm') },
          { v: 50, t: L('Carbon monoxide · 50 ppm', 'Kohlenmonoxid · 50 ppm') },
          { v: 5000, t: L('Carbon dioxide · 5000 ppm', 'Kohlendioxid · 5000 ppm') },
          { v: 5, t: L('Sulfur dioxide · 5 ppm', 'Schwefeldioxid · 5 ppm') },
          { v: 0.1, t: L('Ozone · 0.1 ppm', 'Ozon · 0,1 ppm') },
        ] },
      { id: 'lim', type: 'number', span: true, def: '', resetSel: 'sub', label: L('Limit, same unit as the concentrations (optional)', 'Grenzwert, gleiche Einheit wie die Konzentrationen (optional)') },
    ],
    rows: { twa: L('8-hour TWA', '8-Stunden-Mittelwert'), cov: L('Time sampled', 'Gemessene Zeit') },
    compute: function (v, F) {
      var pairs = [[v.c1, v.d1], [v.c2, v.d2], [v.c3, v.d3], [v.c4, v.d4]];
      var tot = 0, mins = 0;
      for (var i = 0; i < pairs.length; i++) {
        var c = pairs[i][0], d = pairs[i][1];
        if (c !== null && d !== null && d > 0 && c >= 0) { tot += c * d; mins += d; }
      }
      if (mins <= 0) return null;
      var twa = v.gap === 'avg' ? tot / mins : tot / 480;
      return [
        { k: 'twa', v: F(twa, 1), u: '', n: twa },
        { k: 'cov', v: F(mins, 0), u: 'min', minor: true },
      ];
    },
    judge: function (v, R, F) {
      if (R.twa === undefined) return null;
      var out = [];
      if (v.lim !== null && v.lim > 0) {
        var r = R.twa / v.lim, x = { t: F(R.twa, 1), l: F(v.lim, 3, true), p: F(r * 100, 0) };
        out.push(r > 1 ? { tone: 'bad', key: 'over', x: x } : r >= 0.5 ? { tone: 'warn', key: 'half', x: x } : { tone: 'ok', key: 'under', x: x });
      } else out.push({ tone: 'info', key: 'nolim' });
      if (v.gap === 'avg') out.push({ tone: 'info', key: 'est' });
      return out;
    },
    jt: L({ under: 'Below the limit: the 8-hour TWA of {t} is {p} % of {l}.', half: 'Below the limit, but at {p} % of it: the 8-hour TWA of {t} against {l}. Several OSHA substance standards set an action level at half the PEL (benzene: 0.5 ppm as an 8-hour TWA, 29 CFR 1910.1028), so check the standard for your substance.', over: 'Above the limit: the 8-hour TWA of {t} is {p} % of {l}. Under 29 CFR 1910.1000(e) administrative or engineering controls come first wherever feasible; protective equipment covers the gap until they work.', nolim: 'Pick a substance or enter a limit in the same unit as your concentrations to compare the TWA with it.', est: 'Unsampled time was counted at the sampled average, so the TWA is an estimate. For an OSHA comparison, divide by 480 minutes (29 CFR 1910.1000(d)(1)).' },
          { under: 'Unter dem Grenzwert: Der 8-Stunden-Mittelwert von {t} sind {p} % von {l}.', half: 'Unter dem Grenzwert, aber bei {p} % davon: 8-Stunden-Mittelwert {t} gegenüber {l}. Mehrere OSHA-Stoffnormen setzen eine Auslöseschwelle (action level) bei der Hälfte des PEL (Benzol: 0,5 ppm als 8-Stunden-Mittelwert, 29 CFR 1910.1028); die Norm für Ihren Stoff prüfen.', over: 'Über dem Grenzwert: Der 8-Stunden-Mittelwert von {t} sind {p} % von {l}. Nach 29 CFR 1910.1000(e) gehen organisatorische und technische Maßnahmen vor, wo immer machbar; Schutzausrüstung überbrückt, bis sie wirken.', nolim: 'Einen Stoff wählen oder einen Grenzwert in derselben Einheit wie die Konzentrationen eingeben, um den Mittelwert damit zu vergleichen.', est: 'Nicht gemessene Zeit wurde mit dem gemessenen Mittelwert angesetzt, der Mittelwert ist daher eine Schätzung. Für einen OSHA-Vergleich durch 480 Minuten teilen (29 CFR 1910.1000(d)(1)).' }),
    how: L([
      `Each concentration is multiplied by its duration; the products are added and divided by the 480 minutes of the reference period. The unit of the result is the unit of the input concentrations (ppm, mg/m³ and so on). A TWA is an average: it does not replace short-term or ceiling limits, which apply to peaks.`,
      `Time that was not sampled can be treated in different ways. In an interpretation letter from 1997, OSHA calculates the balance of the exposure period as zero exposure when sampling covered most of the shift (seven of eight hours in the case discussed). Assuming that the unsampled time equals the sampled average is a different and usually higher estimate; the calculator offers it for comparison, and it is not an OSHA convention. Which treatment is appropriate depends on the standard or measurement method you follow, so check it before reporting a number.`,
    ], [
      `Jede Konzentration wird mit ihrer Dauer multipliziert; die Produkte werden addiert und durch die 480 Minuten des Bezugszeitraums geteilt. Die Einheit des Ergebnisses entspricht der Einheit der eingegebenen Konzentrationen (ppm, mg/m³ usw.). Ein Schichtmittelwert ist ein Durchschnitt: Er ersetzt keine Kurzzeitwerte oder Spitzenbegrenzungen, die für Spitzen gelten.`,
      `Nicht gemessene Zeit kann unterschiedlich behandelt werden. In einem Auslegungsschreiben von 1997 rechnet die US-Behörde OSHA den Rest des Expositionszeitraums als Zeit ohne Exposition, wenn die Messung den größten Teil der Schicht abdeckte (im behandelten Fall sieben von acht Stunden). Die Annahme, die nicht gemessene Zeit entspreche dem Mittelwert der gemessenen Zeit, ist eine andere und meist höhere Schätzung; der Rechner bietet sie zum Vergleich an, sie ist keine OSHA-Konvention. Welche Behandlung passt, hängt von der Norm oder dem Messverfahren ab, nach dem Sie vorgehen; prüfen Sie das, bevor Sie einen Wert berichten.`,
    ]),
    example: { inputs: {}, text: L(
      `120 for 180 min, 35 for 240 min and 0 for 60 min: (120 × 180 + 35 × 240 + 0 × 60) / 480 = {twa}. The sampled time is {cov}.`,
      `120 für 180 min, 35 für 240 min und 0 für 60 min: (120 × 180 + 35 × 240 + 0 × 60) / 480 = {twa}. Die gemessene Zeit beträgt {cov}.`) },
    mistakes: L([
      `A TWA below the limit does not cover short peaks. Check short-term limits separately.`,
      `Use the same concentration unit for every period.`,
      `Decide how unsampled time is treated; it can raise or lower the result.`,
      `Check whether your regulation uses the 8-hour reference for your shift pattern.`,
    ], [
      `Annehmen, dass ein Schichtmittelwert unter dem Grenzwert kurze Spitzen zulässt.`,
      `Konzentrationseinheiten zwischen den Abschnitten vermischen.`,
      `Nicht gemessene Zeit ignorieren; je nach Behandlung kann sie das Ergebnis erhöhen oder senken.`,
      `Den 8-Stunden-Bezug für ein Schichtmodell verwenden, das die Vorschrift anders behandelt.`,
    ]),
    faq: L([
      { q: 'What is an 8-hour TWA?', a: 'The average exposure over an eight-hour working shift, weighted by how long each concentration lasted. It is compared with the long-term occupational exposure limit.' },
      { q: 'What is the difference to a short-term limit?', a: 'A short-term limit applies to a much shorter averaging period, commonly 15 minutes, and protects against peaks that an eight-hour average would hide.' },
      { q: 'What if the shift is longer than eight hours?', a: 'This calculator always divides by 480 minutes (or by the sampled minutes). Some regimes adjust limits for longer shifts; follow the rule that applies to you.' },
    ], [
      { q: 'Was ist ein Schichtmittelwert (8-Stunden-TWA)?', a: 'Die durchschnittliche Exposition über eine achtstündige Schicht, gewichtet nach der Dauer der einzelnen Konzentrationen. Er wird mit dem Langzeit-Arbeitsplatzgrenzwert verglichen.' },
      { q: 'Wo liegt der Unterschied zu einem Kurzzeitwert?', a: 'Ein Kurzzeitwert gilt für einen viel kürzeren Mittelungszeitraum, häufig 15 Minuten, und schützt vor Spitzen, die ein Achtstundenmittel verdecken würde.' },
      { q: 'Was gilt bei Schichten über acht Stunden?', a: 'Dieser Rechner teilt immer durch 480 Minuten (oder durch die gemessenen Minuten). Manche Regelwerke passen die Grenzwerte für längere Schichten an; beachten Sie die für Sie geltende Regel.' },
    ]),
    sources: [
      { t: '29 CFR 1910.1000(d)(1), computing an 8-hour time-weighted average', u: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1000' },
      { t: '29 CFR 1910.1000(e): administrative or engineering controls first; OSHA PELs of the preset substances (via NIOSH Pocket Guide entries opened 2026-12-22)', u: 'https://www.cdc.gov/niosh/npg/npgdcas.html' },
      { t: '29 CFR 1910.1028(b): benzene action level 0.5 ppm as an 8-hour TWA', u: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1028' },
      { t: 'OSHA interpretation letter, 23 January 1997 (balance of the period calculated as zero exposure)', u: 'https://www.osha.gov/laws-regs/standardinterpretations/1997-01-23' },
      { t: 'ACGIH, TLV chemical substances introduction (definition of TLV-STEL, 15-minute TWA)', u: 'https://www.acgih.org/tlv-chemical-substances-introduction/' },
    ],
    related: ['ndose', 'gas', 'db', 'lel', 'dil'],
  },

  // 9 ------------------------------------------------------------------------
  {
    id: 'rate',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('emission-rate-calculator', 'emissionsmassenstrom-rechner'),
    nav: L('Emission rate (kg/h, t/yr)', 'Emissionsmassenstrom'),
    short: L('Turn a stack concentration and flow into an emission rate in g/h, kg/h and tonnes per year.',
             'Aus Konzentration und Abgasvolumenstrom den Massenstrom in g/h, kg/h und Tonnen pro Jahr berechnen.'),
    title: L('mg/Nm³ to kg/h Calculator – Emission Rate and t/yr', 'Emissionsmassenstrom berechnen – mg/m³ und Volumenstrom in kg/h und t/a'),
    h1: L('Emission rate calculator (mg/Nm³ to kg/h and t/yr)', 'Emissionsmassenstrom berechnen (kg/h, t/a)'),
    desc: L('Turn a stack concentration in mg/m³ or mg/Nm³ and the gas flow into kg/h and t/yr, using operating hours per year. Formula and worked example.',
            'Emissionsmassenstrom aus Konzentration (mg/m³) und Volumenstrom (m³/h) berechnen: Ergebnis in g/h, kg/h, kg/Tag und t/a, mit Formel und Rechenbeispiel.'),
    lead: L('A concentration tells you how much pollutant is in each cubic metre of gas; the emission rate tells you how much leaves the stack per hour or per year. You get it by multiplying the concentration by the gas flow, provided both refer to the same gas condition.',
            'Die Konzentration sagt, wie viel Schadstoff in jedem Kubikmeter Abgas steckt; der Massenstrom sagt, wie viel pro Stunde oder pro Jahr den Schornstein verlässt. Man erhält ihn, indem man die Konzentration mit dem Volumenstrom multipliziert – vorausgesetzt, beide beziehen sich auf denselben Gaszustand.'),
    fields: [
      { id: 'c', type: 'number', def: 50, label: L('Concentration, mg/m³', 'Konzentration, mg/m³') },
      { id: 'q', type: 'number', def: 20000, label: L('Gas flow, m³/h (same basis as the concentration)', 'Volumenstrom, m³/h (gleiche Basis wie die Konzentration)') },
      { id: 'hrs', type: 'number', span: true, def: 8000, label: L('Operating hours per year', 'Betriebsstunden pro Jahr') },
      { id: 'lim', type: 'number', def: '', label: L('Your permit limit (optional)', 'Ihr Genehmigungswert (optional)') },
      { id: 'limu', type: 'select', def: 'tyr', label: L('Unit of the limit', 'Einheit des Grenzwerts'),
        options: [{ v: 'tyr', t: L('t/yr', 't/a') }, { v: 'kgh', t: L('kg/h', 'kg/h') }] },
    ],
    rows: { kgh: L('Emission rate', 'Massenstrom'), gh: L('Emission rate', 'Massenstrom'), kgd: L('Per 24 h of operation', 'Pro 24 h Betrieb'), tyr: L('Per year', 'Pro Jahr') },
    compute: function (v, F) {
      var c = v.c, q = v.q, h = v.hrs;
      if (c === null || q === null || h === null || c < 0 || q < 0 || h < 0 || h > 8784) return null;
      var gh = c * q / 1000;
      return [
        { k: 'kgh', v: F(gh / 1000, 3), u: 'kg/h', n: gh / 1000 },
        { k: 'gh', v: F(gh, 1), u: 'g/h', minor: true },
        { k: 'kgd', v: F(gh * 24 / 1000, 2), u: 'kg', minor: true },
        { k: 'tyr', v: F(gh * h / 1e6, 3), u: 't', minor: true, n: gh * h / 1e6 },
      ];
    },
    judge: function (v, R, F) {
      if (R.kgh === undefined) return null;
      var out = [];
      if (v.lim !== null && v.lim > 0) {
        var yr = v.limu !== 'kgh', e = yr ? R.tyr : R.kgh, r = e / v.lim;
        var x = { e: F(e, 3), l: F(v.lim, 3, true), u: yr ? 't/yr' : 'kg/h', p: F(r * 100, 0) };
        out.push({ tone: r <= 1 ? 'ok' : 'bad', key: r <= 1 ? 'under' : 'over', x: x });
      } else out.push({ tone: 'info', key: 'nolim' });
      out.push({ tone: 'info', key: 'basis' });
      return out;
    },
    jt: L({ under: 'Below your permit limit: {e} {u} is {p} % of {l} {u}.', over: 'Above your permit limit: {e} {u} is {p} % of {l} {u}. Check the hours, the flow basis and the concentration before you report it.', nolim: 'Enter the mass limit from your permit, in t/yr or kg/h, to compare this result with it.', basis: 'Concentration and flow must be on the same basis. EU limits refer to dry gas at 273.15 K and 101.3 kPa; US standard conditions in 40 CFR 60.2 are 293 K and 101.3 kPa.' },
          { under: 'Unter Ihrem Genehmigungswert: {e} {u} sind {p} % von {l} {u}.', over: 'Über Ihrem Genehmigungswert: {e} {u} sind {p} % von {l} {u}. Vor einer Meldung Betriebsstunden, Bezug des Volumenstroms und Konzentration prüfen.', nolim: 'Den Massengrenzwert aus der Genehmigung in t/a oder kg/h eingeben, um das Ergebnis damit zu vergleichen.', basis: 'Konzentration und Volumenstrom müssen dieselbe Basis haben. EU-Grenzwerte gelten für trockenes Abgas bei 273,15 K und 101,3 kPa; die US-Standardbedingungen nach 40 CFR 60.2 sind 293 K und 101,3 kPa.' }),
    how: L([
      `The calculation is a unit conversion: milligrams per cubic metre times cubic metres per hour gives milligrams per hour, and dividing by 1,000 gives grams per hour. The yearly figure multiplies the hourly rate by the operating hours you enter; a year has 8,760 hours (8,784 in a leap year), so continuous operation uses that number and a plant that runs part of the year uses its actual hours.`,
      `Concentration and flow must describe the same gas. If the concentration is given for dry gas at normal conditions, use the dry normal flow; if it is corrected to a reference oxygen content, do not multiply it by the measured flow, because the correction changes the concentration but not the gas that actually left the stack. For a mass balance use the measured (uncorrected) concentration with the matching flow. The normal volume calculator converts an actual flow to dry normal conditions.`,
    ], [
      `Die Rechnung ist eine Einheitenumrechnung: Milligramm pro Kubikmeter mal Kubikmeter pro Stunde ergibt Milligramm pro Stunde, geteilt durch 1.000 Gramm pro Stunde. Der Jahreswert multipliziert den Stundenwert mit den eingegebenen Betriebsstunden; ein Jahr hat 8.760 Stunden (8.784 im Schaltjahr), bei Dauerbetrieb also diese Zahl, bei Teilbetrieb die tatsächlichen Stunden.`,
      `Konzentration und Volumenstrom müssen dasselbe Gas beschreiben. Gilt die Konzentration für trockenes Abgas im Normzustand, verwenden Sie den trockenen Normvolumenstrom. Ist sie auf einen Bezugs-Sauerstoffgehalt umgerechnet, multiplizieren Sie sie nicht mit dem gemessenen Volumenstrom: Die Umrechnung ändert die Konzentration, nicht aber das Gas, das tatsächlich den Schornstein verlassen hat. Für eine Massenbilanz gehört die gemessene (nicht umgerechnete) Konzentration zum passenden Volumenstrom. Der Rechner für Normvolumen rechnet einen Betriebsvolumenstrom in den trockenen Normzustand um.`,
    ]),
    example: { inputs: {}, text: L(
      `A stack with 50 mg/m³ of dust and a flow of 20,000 m³/h (both dry, normal conditions) emits 50 × 20,000 / 1000 = {gh}, which is {kgh}. Over 8,000 operating hours that is {tyr} per year.`,
      `Ein Schornstein mit 50 mg/m³ Staub und 20.000 m³/h Volumenstrom (beides trocken, Normzustand) emittiert 50 × 20.000 / 1000 = {gh}, also {kgh}. Bei 8.000 Betriebsstunden sind das {tyr} pro Jahr.`) },
    mistakes: L([
      `Use the measured (uncorrected) concentration with the measured flow. An oxygen-corrected value is for comparison with a limit, not for a mass balance.`,
      `Concentration and flow must be on the same basis: both dry or both wet, and both at normal conditions or both at actual conditions.`,
      `Enter the hours the plant actually runs, not 8,760 hours by default.`,
      `Enter the flow in m³/h. A flow in m³/s has to be multiplied by 3,600 first.`,
    ], [
      `Eine auf Bezugs-Sauerstoff umgerechnete Konzentration mit dem gemessenen Volumenstrom multiplizieren. Der umgerechnete Wert dient dem Vergleich mit dem Grenzwert, nicht der Massenbilanz.`,
      `Eine trockene Konzentration mit einem feuchten Volumenstrom kombinieren oder eine Konzentration im Normzustand mit einem Betriebsvolumenstrom.`,
      `8.760 Stunden ansetzen, obwohl die Anlage nicht das ganze Jahr läuft.`,
      `m³/h und m³/s verwechseln. Ein Volumenstrom in m³/s muss zuerst mit 3.600 multipliziert werden.`,
    ]),
    faq: L([
      { q: 'How do I convert mg/m³ to kg/h?', a: 'Multiply the concentration in mg/m³ by the gas flow in m³/h and divide by 1,000,000. For example, 50 mg/m³ at 20,000 m³/h is 1 kg/h.' },
      { q: 'How do I get tonnes per year?', a: 'Multiply the rate in kg/h by the operating hours per year and divide by 1,000. At 1 kg/h and 8,000 hours that is 8 t per year.' },
      { q: 'Which flow should I use, actual or normal?', a: 'The one that matches the concentration. If the concentration is per normal cubic metre, use the normal flow; if it is at actual conditions, use the actual flow.' },
    ], [
      { q: 'Wie rechne ich mg/m³ in kg/h um?', a: 'Die Konzentration in mg/m³ mit dem Volumenstrom in m³/h multiplizieren und durch 1.000.000 teilen. 50 mg/m³ bei 20.000 m³/h ergeben zum Beispiel 1 kg/h.' },
      { q: 'Wie komme ich auf Tonnen pro Jahr?', a: 'Den Massenstrom in kg/h mit den Betriebsstunden pro Jahr multiplizieren und durch 1.000 teilen. Bei 1 kg/h und 8.000 Stunden sind das 8 t pro Jahr.' },
      { q: 'Welchen Volumenstrom nehme ich, Betriebs- oder Normzustand?', a: 'Den, der zur Konzentration passt. Bezieht sich die Konzentration auf Normkubikmeter, nehmen Sie den Normvolumenstrom; gilt sie im Betriebszustand, den Betriebsvolumenstrom.' },
    ]),
    sources: [
      { t: 'Directive 2010/75/EU, Annex V, Part 1 (273.15 K, 101.3 kPa, dry gas; UK-retained text)', u: 'https://legislation.gov.uk/eudr/2010/75/annex/V/part/1/division/1' },
      { t: '40 CFR 60.2, definition of standard conditions (293 K, 101.3 kPa)', u: 'https://www.law.cornell.edu/cfr/text/40/60.2' },
    ],
    related: ['norm', 'o2', 'f19', 'm2', 'duct'],
  },

  // 10 -----------------------------------------------------------------------
  {
    id: 'lel',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('lel-to-ppm-calculator', 'ueg-in-ppm-rechner'),
    nav: L('%LEL ↔ ppm', '% UEG ↔ ppm'),
    short: L('Convert a combustible gas reading between %LEL, vol-% and ppm for a given lower explosive limit.',
             'Messwert für brennbare Gase zwischen % UEG, Vol.-% und ppm umrechnen, für eine gegebene untere Explosionsgrenze.'),
    title: L('LEL Calculator – %LEL to ppm and ppm to %LEL', '% UEG in ppm umrechnen – Rechner für Explosionsgrenzen-Messwerte'),
    h1: L('%LEL to ppm calculator (LEL calculator)', '% UEG in ppm umrechnen'),
    desc: L('1 %LEL = LEL in vol-% × 100 ppm, so 10 %LEL propane is 2,100 ppm. Convert %LEL, ppm and vol-% with NIOSH LEL values preset.',
            '% UEG in ppm und Vol.-% umrechnen oder ppm in % UEG. Beispiel: 10 % UEG Propan (UEG 2,1 Vol.-%) sind 2.100 ppm. Mit Formel und Prüfhinweisen.'),
    lead: L('A reading in %LEL says how far the gas concentration has gone towards its lower explosive limit (LEL). To compare it with a ppm value you need the LEL of the gas in vol-%; the rest is arithmetic.',
            'Eine Anzeige in % UEG gibt an, welchen Anteil der unteren Explosionsgrenze (UEG) die Gaskonzentration erreicht hat. Um sie mit einem ppm-Wert zu vergleichen, braucht man die UEG des Gases in Vol.-%; der Rest ist Rechnen.'),
    fields: [
      { id: 'gas', type: 'select', span: true, sets: 'lel', def: 2.1, label: L('Gas (LEL from the NIOSH Pocket Guide)', 'Gas (UEG laut NIOSH Pocket Guide)'),
        options: [
          { v: 2.5, t: L('Acetone · 2.5 vol-%', 'Aceton · 2,5 Vol.-%') },
          { v: 15, t: L('Ammonia · 15 vol-%', 'Ammoniak · 15 Vol.-%') },
          { v: 1.6, t: L('n-Butane · 1.6 vol-%', 'n-Butan · 1,6 Vol.-%') },
          { v: 12.5, t: L('Carbon monoxide · 12.5 vol-%', 'Kohlenmonoxid · 12,5 Vol.-%') },
          { v: 3.3, t: L('Ethanol · 3.3 vol-%', 'Ethanol · 3,3 Vol.-%') },
          { v: 2, t: L('Ethyl acetate · 2.0 vol-%', 'Ethylacetat · 2,0 Vol.-%') },
          { v: 1.1, t: L('n-Hexane · 1.1 vol-%', 'n-Hexan · 1,1 Vol.-%') },
          { v: 4, t: L('Hydrogen sulfide · 4.0 vol-%', 'Schwefelwasserstoff · 4,0 Vol.-%') },
          { v: 2, t: L('Isopropyl alcohol · 2.0 vol-%', 'Isopropanol · 2,0 Vol.-%') },
          { v: 6, t: L('Methanol · 6.0 vol-%', 'Methanol · 6,0 Vol.-%') },
          { v: 1.5, t: L('n-Pentane · 1.5 vol-%', 'n-Pentan · 1,5 Vol.-%') },
          { v: 2.1, t: L('Propane · 2.1 vol-%', 'Propan · 2,1 Vol.-%') },
          { v: 1.1, t: L('Toluene · 1.1 vol-%', 'Toluol · 1,1 Vol.-%') },
          { v: 0.9, t: L('o-Xylene · 0.9 vol-%', 'o-Xylol · 0,9 Vol.-%') },
          { v: '', t: L('Other – enter the LEL', 'Anderes Gas – UEG eingeben') },
        ] },
      { id: 'lel', type: 'number', def: 2.1, resetSel: 'gas', label: L('Lower explosive limit (LEL) of the gas, vol-%', 'Untere Explosionsgrenze (UEG) des Gases, Vol.-%') },
      { id: 'dir', type: 'select', def: 'toPpm', label: L('Direction', 'Richtung'),
        options: [{ v: 'toPpm', t: L('%LEL → ppm', '% UEG → ppm') }, { v: 'toLel', t: L('ppm → %LEL', 'ppm → % UEG') }] },
      { id: 'val', type: 'number', span: true, def: 10, label: L('Value to convert (%LEL or ppm)', 'Umzurechnender Wert (% UEG oder ppm)') },
    ],
    rows: { ppm: L('Concentration', 'Konzentration'), vol: L('Concentration', 'Konzentration'), pct: L('Share of LEL', 'Anteil an der UEG') },
    compute: function (v, F) {
      var lel = v.lel, x = v.val;
      if (lel === null || x === null || lel <= 0 || lel > 100 || x < 0) return null;
      var ppm, pct;
      if (v.dir === 'toLel') { ppm = x; pct = x / 10000 / lel * 100; }
      else { pct = x; ppm = x / 100 * lel * 10000; }
      var rows = [
        { k: 'ppm', v: F(ppm, 0), u: 'ppm' },
        { k: 'vol', v: F(ppm / 10000, 3), u: 'vol-%', minor: true },
        { k: 'pct', v: F(pct, 2), u: '% LEL', minor: true, n: pct },
      ];
      if (v.dir === 'toLel') rows = [rows[2], rows[1], rows[0]];
      rows[0].minor = false; rows[1].minor = true; rows[2].minor = true;
      return rows;
    },
    judge: function (v, R, F) {
      if (R.pct === undefined) return null;
      var x = { p: F(R.pct, 1, true) };
      var out = [R.pct >= 100 ? { tone: 'bad', key: 'flam', x: x } : R.pct > 10 ? { tone: 'bad', key: 'haz', x: x } : { tone: 'ok', key: 'below', x: x }];
      out.push({ tone: 'info', key: 'ox' });
      return out;
    },
    jt: L({ flam: 'At or above the LEL ({p} % LEL): the mixture can ignite. Under 29 CFR 1910.146(b) any reading above 10 % of the lower flammable limit is a hazardous atmosphere in a confined space.', haz: 'Hazardous atmosphere for confined space entry: {p} % LEL is above 10 % of the lower flammable limit (29 CFR 1910.146(b)).', below: '{p} % LEL is not above 10 % of the lower flammable limit, the confined space threshold for a hazardous atmosphere in 29 CFR 1910.146(b).', ox: 'Check oxygen and toxic gases too: oxygen below 19.5 % or above 23.5 %, or a toxic gas above its PEL, also makes a hazardous atmosphere (29 CFR 1910.146(b)).' },
          { flam: 'Bei oder über der UEG ({p} % UEG): Das Gemisch kann sich entzünden. Nach 29 CFR 1910.146(b) gilt in engen Räumen jeder Wert über 10 % der unteren Explosionsgrenze als gefährliche Atmosphäre.', haz: 'Gefährliche Atmosphäre für das Befahren enger Räume: {p} % UEG liegen über 10 % der unteren Explosionsgrenze (29 CFR 1910.146(b), US-Vorschrift).', below: '{p} % UEG liegen nicht über 10 % der unteren Explosionsgrenze, der Schwelle für eine gefährliche Atmosphäre in engen Räumen nach 29 CFR 1910.146(b).', ox: 'Auch Sauerstoff und giftige Gase prüfen: Sauerstoff unter 19,5 % oder über 23,5 % oder ein giftiges Gas über seinem PEL ergibt ebenfalls eine gefährliche Atmosphäre (29 CFR 1910.146(b)).' }),
    how: L([
      `100 %LEL means the gas has reached its lower explosive limit. A reading of 10 %LEL therefore corresponds to one tenth of the LEL concentration. Multiply that share by the LEL in vol-% to get the gas concentration in vol-%, and multiply by 10,000 to get ppm, because 1 vol-% is 10,000 parts per million by volume.`,
      `The result is only as good as the LEL you enter. Use the value your detector is calibrated for, or the value from the safety data sheet of the substance, because published LEL figures for the same substance can differ between references. A detector calibrated on one gas and exposed to another does not show the true %LEL of the second gas; the manufacturer's cross-sensitivity or correction factors apply then, not this conversion.`,
    ], [
      `100 % UEG bedeutet, dass das Gas seine untere Explosionsgrenze erreicht hat. Eine Anzeige von 10 % UEG entspricht also einem Zehntel der UEG-Konzentration. Diesen Anteil mit der UEG in Vol.-% multiplizieren ergibt die Gaskonzentration in Vol.-%; mal 10.000 ergibt ppm, denn 1 Vol.-% sind 10.000 Volumenanteile pro Million.`,
      `Das Ergebnis ist nur so gut wie die eingegebene UEG. Verwenden Sie den Wert, auf den Ihr Gerät kalibriert ist, oder den Wert aus dem Sicherheitsdatenblatt des Stoffes, denn veröffentlichte UEG-Werte für denselben Stoff können je nach Quelle abweichen. Ein auf ein Gas kalibriertes Gerät zeigt bei einem anderen Gas nicht dessen wahren % UEG-Wert an; dann gelten die Querempfindlichkeits- oder Korrekturfaktoren des Herstellers, nicht diese Umrechnung.`,
    ]),
    example: { inputs: {}, text: L(
      `Propane, LEL 2.1 vol-% in the NIOSH Pocket Guide, and a reading of 10 %LEL: 10 / 100 × 2.1 = {vol}, which is {ppm}.`,
      `Propan, UEG 2,1 Vol.-% laut NIOSH Pocket Guide, und eine Anzeige von 10 % UEG: 10 / 100 × 2,1 = {vol}, also {ppm}.`) },
    mistakes: L([
      `%LEL and vol-% are different: 10 %LEL is a tenth of the LEL, not 10 vol-% of gas.`,
      `Use the LEL of the gas the detector is calibrated for.`,
      `Convert a %LEL reading to ppm before comparing it with an occupational exposure limit. Exposure limits are usually far below the LEL.`,
      `Enter the LEL in vol-% (2.1), not as a fraction (0.021).`,
    ], [
      `% UEG und Vol.-% gleichsetzen. 10 % UEG sind ein Zehntel der UEG, nicht 10 Vol.-% Gas.`,
      `Die UEG eines anderen Gases verwenden als des Gases, auf das das Gerät kalibriert ist.`,
      `Einen % UEG-Wert direkt mit einem Arbeitsplatzgrenzwert vergleichen. Arbeitsplatzgrenzwerte liegen meist weit unter der UEG; rechnen Sie zuerst in ppm um.`,
      `Die UEG als Anteil (0,021) statt in Vol.-% (2,1) eingeben.`,
    ]),
    faq: L([
      { q: 'How many ppm is 1 %LEL?', a: 'It depends on the gas: 1 %LEL equals the LEL in vol-% times 100 ppm. For a gas with an LEL of 5 vol-%, 1 %LEL is 500 ppm. For propane (LEL 2.1 vol-%), 1 %LEL is 210 ppm and 10 %LEL is 2,100 ppm.' },
      { q: 'How do I convert ppm to %LEL?', a: 'Divide the ppm value by 10,000 to get vol-%, then divide by the LEL in vol-% and multiply by 100.' },
      { q: 'Where do I find the LEL of my gas?', a: 'The gas list above takes LEL values from the NIOSH Pocket Guide to Chemical Hazards. The safety data sheet of the substance and the documentation of your gas detector also give it. When you convert detector readings, use the value the detector is calibrated for, because references can differ.' },
    ], [
      { q: 'Wie viele ppm sind 1 % UEG?', a: 'Das hängt vom Gas ab: 1 % UEG entspricht der UEG in Vol.-% mal 100 ppm. Bei einer UEG von 5 Vol.-% sind 1 % UEG also 500 ppm. Bei Propan (UEG 2,1 Vol.-%) sind 1 % UEG 210 ppm und 10 % UEG 2.100 ppm.' },
      { q: 'Wie rechne ich ppm in % UEG um?', a: 'Den ppm-Wert durch 10.000 teilen, um Vol.-% zu erhalten, dann durch die UEG in Vol.-% teilen und mit 100 multiplizieren.' },
      { q: 'Wo finde ich die UEG meines Gases?', a: 'Im Sicherheitsdatenblatt des Stoffes oder in der Dokumentation Ihres Gaswarngeräts. Für die Umrechnung von Anzeigen gilt der Wert, auf den das Gerät kalibriert ist.' },
    ]),
    sources: [
      { t: 'NIOSH Pocket Guide to Chemical Hazards – lower explosive limits (LEL) of the listed gases and vapours, e.g. propane', u: 'https://www.cdc.gov/niosh/npg/npgd0524.html' },
      { t: 'NIOSH Pocket Guide – acetone', u: 'https://www.cdc.gov/niosh/npg/npgd0004.html' },
      { t: 'NIOSH Pocket Guide – toluene', u: 'https://www.cdc.gov/niosh/npg/npgd0619.html' },
      { t: 'NIOSH Pocket Guide – hydrogen sulfide', u: 'https://www.cdc.gov/niosh/npg/npgd0337.html' },
      { t: '29 CFR 1910.146(b), definition of hazardous atmosphere (above 10 % of the LFL; O₂ below 19.5 % or above 23.5 %; above a PEL)', u: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146' },
    ],
    related: ['gas', 'twa', 'ach', 'dil'],
  },

  // 11 -----------------------------------------------------------------------
  {
    id: 'ach',
    modified: '2026-12-19',
    slug: L('air-changes-per-hour-calculator', 'luftwechselrate-rechner'),
    nav: L('Air changes per hour', 'Luftwechselrate'),
    short: L('Calculate air changes per hour from room size and ventilation flow, and the time to clear a contaminant.',
             'Luftwechselrate aus Raumgröße und Zuluftvolumenstrom berechnen, dazu die Zeit, bis eine Verunreinigung abgebaut ist.'),
    title: L('Air Changes per Hour Calculator & Formula (ACH to CFM)', 'Luftwechselrate berechnen – Luftwechsel pro Stunde aus Raumvolumen und Volumenstrom'),
    h1: L('Air changes per hour calculator and formula (ACH, CFM)', 'Luftwechselrate berechnen (Luftwechsel pro Stunde)'),
    desc: L('Calculate air changes per hour: ACH = airflow ÷ room volume. Convert to CFM or m³/h and estimate the time to clear a contaminant by 90 or 99 %.',
            'Luftwechselrate (Luftwechsel pro Stunde) aus Raummaßen und Volumenstrom in m³/h berechnen, dazu die Zeit, bis eine Konzentration um einen gewählten Anteil sinkt.'),
    lead: L('Air changes per hour (ACH) express how often the ventilation supplies a volume of air equal to the room volume in one hour. From the same two numbers you can estimate how long it takes to clear a contaminant once its source has stopped.',
            'Die Luftwechselrate gibt an, wie oft die Lüftung in einer Stunde eine Luftmenge zuführt, die dem Raumvolumen entspricht. Aus denselben zwei Zahlen lässt sich abschätzen, wie lange es dauert, bis eine Verunreinigung nach Abschalten der Quelle abgebaut ist.'),
    fields: [
      { id: 'l', type: 'number', def: 10, label: L('Room length, m', 'Raumlänge, m') },
      { id: 'w', type: 'number', def: 8, label: L('Room width, m', 'Raumbreite, m') },
      { id: 'h', type: 'number', def: 3, label: L('Room height, m', 'Raumhöhe, m') },
      { id: 'q', type: 'number', def: 1200, label: L('Ventilation airflow, m³/h', 'Zuluftvolumenstrom, m³/h') },
      { id: 'red', type: 'number', span: true, def: 90, label: L('Reduction to estimate the clearance time for, %', 'Abnahme, für die die Abklingzeit geschätzt wird, %') },
    ],
    rows: { ach: L('Air changes per hour', 'Luftwechsel pro Stunde'), vol: L('Room volume', 'Raumvolumen'), min: L('Minutes per air change', 'Minuten pro Luftwechsel'), t: L('Time for the chosen reduction (well-mixed room)', 'Zeit für die gewählte Abnahme (ideal durchmischter Raum)') },
    compute: function (v, F) {
      var l = v.l, w = v.w, h = v.h, q = v.q, r = v.red;
      if (l === null || w === null || h === null || q === null || l <= 0 || w <= 0 || h <= 0 || q <= 0) return null;
      var vol = l * w * h, ach = q / vol;
      var rows = [
        { k: 'ach', v: F(ach, 2), u: '1/h' },
        { k: 'vol', v: F(vol, 1), u: 'm³', minor: true },
        { k: 'min', v: F(60 / ach, 1), u: 'min', minor: true },
      ];
      if (r !== null && r > 0 && r < 100) rows.push({ k: 't', v: F(60 / ach * Math.log(100 / (100 - r)), 1), u: 'min', minor: true });
      return rows;
    },
    how: L([
      `Divide the airflow in m³/h by the room volume in m³ to get air changes per hour. One air change takes 60 / ACH minutes.`,
      `The clearance time comes from a simple mass balance for a room in which supply air is clean and mixes instantly and completely with the room air, and in which the source has stopped. The concentration then falls exponentially: C(t) = C₀ × e^(−ACH × t). Solving for the time to reach a given reduction gives the formula above, so a 90 % reduction takes about 2.3 air changes and a 99 % reduction about 4.6. Real rooms are not perfectly mixed; corners, partitions and short-circuiting between supply and exhaust slow the clearance, so treat the result as a lower bound, not a guarantee.`,
    ], [
      `Den Volumenstrom in m³/h durch das Raumvolumen in m³ teilen ergibt die Luftwechselrate pro Stunde. Ein Luftwechsel dauert 60 / Luftwechselrate Minuten.`,
      `Die Abklingzeit folgt aus einer einfachen Massenbilanz für einen Raum, in dem die Zuluft sauber ist, sich sofort und vollständig mit der Raumluft mischt und die Quelle abgeschaltet ist. Die Konzentration fällt dann exponentiell: C(t) = C₀ × e^(−n × t), mit n als Luftwechselrate. Löst man nach der Zeit für eine bestimmte Abnahme auf, ergibt sich die Formel oben: Eine Abnahme um 90 % dauert etwa 2,3 Luftwechsel, um 99 % etwa 4,6. Reale Räume sind nicht ideal durchmischt; Ecken, Einbauten und Kurzschlussströmungen zwischen Zu- und Abluft verlangsamen das Abklingen. Behandeln Sie das Ergebnis daher als Untergrenze, nicht als Zusage.`,
    ]),
    example: { inputs: {}, text: L(
      `A room of 10 m × 8 m × 3 m has a volume of {vol}. With 1,200 m³/h of supply air it gets {ach} air changes per hour, one every {min}. In a well-mixed room a 90 % reduction of a contaminant takes about {t}.`,
      `Ein Raum mit 10 m × 8 m × 3 m hat ein Volumen von {vol}. Bei 1.200 m³/h Zuluft ergibt sich eine Luftwechselrate von {ach}, also ein Luftwechsel alle {min}. In einem ideal durchmischten Raum dauert eine Abnahme um 90 % etwa {t}.`) },
    mistakes: L([
      `Use the room volume, not the floor area.`,
      `Use the measured fan flow; ducts, filters and dampers reduce it below the nameplate value.`,
      `Count only fresh air, or recirculated air that passes through a filter that removes the contaminant.`,
      `Treat the clearance time as a lower estimate. Poor mixing makes the real time longer.`,
    ], [
      `Die Grundfläche statt des Raumvolumens verwenden.`,
      `Den Nennvolumenstrom des Ventilators statt des gemessenen Volumenstroms verwenden; Kanäle, Filter und Klappen verringern ihn.`,
      `Umluft als Frischluft zählen. Umluft baut eine Verunreinigung nur ab, wenn sie durch einen Filter strömt, der sie entfernt.`,
      `Die Abklingzeit als exakt ansehen. Schlechte Durchmischung verlängert die tatsächliche Zeit.`,
    ]),
    faq: L([
      { q: 'How do I calculate air changes per hour?', a: 'Divide the ventilation airflow in m³/h by the room volume in m³. A 240 m³ room with 1,200 m³/h has 5 air changes per hour.' },
      { q: 'How do I convert CFM to air changes per hour?', a: 'Multiply the CFM by 60 to get cubic feet per hour, then divide by the room volume in cubic feet.' },
      { q: 'How long does it take to clear the air in a room?', a: 'In a well-mixed room a 90 % reduction takes about 2.3 air changes and a 99 % reduction about 4.6. Real rooms usually take longer.' },
      { q: 'What is the air change rate formula?', a: 'ACH = Q / V, with Q in m³/h and V in m³. Rearranged, the airflow you need is Q = ACH × V: 4 air changes per hour in a 150 m³ room need 600 m³/h.' },
      { q: 'How do I calculate air changes per hour from room size and CFM?', a: 'Multiply length, width and height to get the volume. A 20 ft × 15 ft × 9 ft room is 2,700 ft³. With 450 CFM the flow is 450 × 60 = 27,000 ft³/h, so the room has 27,000 / 2,700 = 10 air changes per hour.' },
    ], [
      { q: 'Wie berechne ich die Luftwechselrate?', a: 'Den Volumenstrom der Lüftung in m³/h durch das Raumvolumen in m³ teilen. Ein Raum mit 240 m³ und 1.200 m³/h hat eine Luftwechselrate von 5 pro Stunde.' },
      { q: 'Wie rechne ich CFM in Luftwechsel pro Stunde um?', a: 'CFM mit 60 multiplizieren, um Kubikfuß pro Stunde zu erhalten, und durch das Raumvolumen in Kubikfuß teilen.' },
      { q: 'Wie lange dauert es, bis die Raumluft wieder sauber ist?', a: 'In einem ideal durchmischten Raum dauert eine Abnahme um 90 % etwa 2,3 Luftwechsel, um 99 % etwa 4,6. In realen Räumen meist länger.' },
      { q: 'Wie lautet die Formel für die Luftwechselrate?', a: 'ACH = Q / V, mit Q in m³/h und V in m³. Umgestellt ergibt sich der nötige Volumenstrom aus Q = ACH × V: 4 Luftwechsel pro Stunde in einem Raum mit 150 m³ brauchen 600 m³/h.' },
      { q: 'Wie berechne ich die Luftwechselrate aus Raumgröße und CFM?', a: 'Länge, Breite und Höhe multiplizieren ergibt das Volumen. Ein Raum von 20 ft × 15 ft × 9 ft hat 2.700 ft³. Bei 450 CFM beträgt der Volumenstrom 450 × 60 = 27.000 ft³/h, der Raum hat also 27.000 / 2.700 = 10 Luftwechsel pro Stunde.' },
    ]),
    sources: [],
    related: ['duct', 'twa', 'lel', 'dil'],
  },
  {
    id: 'f19',
    modified: '2026-12-22',
    updated: '2026-12-22',
    slug: L('lb-mmbtu-f-factor-calculator', 'lb-mmbtu-f-faktor-rechner'),
    nav: L('lb/MMBtu (F factor)', 'lb/MMBtu (F-Faktor)'),
    short: L('Convert a stack concentration (ppm NOx, ppm SO₂ or mg/scm) to an emission rate in lb/MMBtu with EPA Method 19 F factors.',
             'Eine Abgaskonzentration (ppm NOx, ppm SO₂ oder mg/m³) mit den F-Faktoren der EPA-Methode 19 in eine Emissionsrate in lb/MMBtu umrechnen.'),
    title: L('ppm to lb/MMBtu Calculator (EPA Method 19 F Factor)', 'lb/MMBtu-Rechner – Emissionsrate mit F-Faktor nach EPA-Methode 19'),
    h1: L('ppm to lb/MMBtu calculator (EPA Method 19 F factor)', 'lb/MMBtu-Rechner (F-Faktor nach EPA-Methode 19)'),
    desc: L('Convert NOx, SO₂ or CO ppm at measured O₂ to lb/MMBtu with Method 19 Fd factors for natural gas, oil and coal. Formula, F factor table, worked example.',
            'ppm NOx, ppm SO₂ oder mg/m³ mit den F-Faktoren der EPA-Methode 19 (Fd oder Fc) in lb/MMBtu und ng/J umrechnen, für Gas, Öl, Kohle und Holz. Gleichungen 19-1 und 19-6.'),
    lead: L('US emission limits for boilers and other combustion units are often written in pounds per million Btu of heat input (lb/MMBtu). EPA Method 19 turns a measured stack concentration into that rate with an F factor, the volume of combustion gas produced per unit of fuel heat, so you do not need the stack flow or the fuel rate.',
            'US-Emissionsgrenzwerte für Kessel und andere Feuerungen sind oft in Pfund je Million Btu Wärmezufuhr (lb/MMBtu) angegeben. Die EPA-Methode 19 rechnet eine gemessene Abgaskonzentration mit einem F-Faktor – dem Abgasvolumen je Wärmeeinheit des Brennstoffs – in diese Rate um; Abgasvolumenstrom und Brennstoffmenge werden dafür nicht gebraucht.'),
    fields: [
      { id: 'fuel', type: 'select', span: true, def: 'ng', label: L('Fuel (EPA Method 19, Table 19-2)', 'Brennstoff (EPA-Methode 19, Tabelle 19-2)'),
        options: [
          { v: 'ng', t: L('Natural gas (Fd 8,710 / Fc 1,040)', 'Erdgas (Fd 8.710 / Fc 1.040)') },
          { v: 'pr', t: L('Propane (Fd 8,710 / Fc 1,190)', 'Propan (Fd 8.710 / Fc 1.190)') },
          { v: 'bu', t: L('Butane (Fd 8,710 / Fc 1,250)', 'Butan (Fd 8.710 / Fc 1.250)') },
          { v: 'oil', t: L('Oil – crude, residual or distillate (Fd 9,190 / Fc 1,420)', 'Öl – Roh-, Rückstands- oder Destillatöl (Fd 9.190 / Fc 1.420)') },
          { v: 'bit', t: L('Coal, bituminous (Fd 9,780 / Fc 1,800)', 'Steinkohle, bituminös (Fd 9.780 / Fc 1.800)') },
          { v: 'ant', t: L('Coal, anthracite (Fd 10,100 / Fc 1,970)', 'Anthrazit (Fd 10.100 / Fc 1.970)') },
          { v: 'lig', t: L('Coal, lignite (Fd 9,860 / Fc 1,910)', 'Braunkohle (Fd 9.860 / Fc 1.910)') },
          { v: 'wood', t: L('Wood (Fd 9,240 / Fc 1,830)', 'Holz (Fd 9.240 / Fc 1.830)') },
          { v: 'bark', t: L('Wood bark (Fd 9,600 / Fc 1,920)', 'Rinde (Fd 9.600 / Fc 1.920)') },
          { v: 'msw', t: L('Municipal solid waste (Fd 9,570 / Fc 1,820)', 'Siedlungsabfall (Fd 9.570 / Fc 1.820)') },
          { v: 'custom', t: L('Other – enter my own F factor', 'Anderer – eigenen F-Faktor eingeben') },
        ] },
      { id: 'fcus', type: 'number', span: true, def: 8710, showIf: ['fuel', 'custom'], label: L('Your F factor, scf/MMBtu (Fd for the O₂ basis, Fc for the CO₂ basis)', 'Eigener F-Faktor, scf/MMBtu (Fd bei O₂-Bezug, Fc bei CO₂-Bezug)') },
      { id: 'cu', type: 'select', def: 'nox', label: L('Concentration unit (dry basis)', 'Einheit der Konzentration (trocken)'),
        options: [
          { v: 'nox', t: L('ppm NOx (as NO₂)', 'ppm NOx (als NO₂)') },
          { v: 'so2', t: L('ppm SO₂', 'ppm SO₂') },
          { v: 'mg', t: L('mg/scm (at 20 °C, 760 mm Hg)', 'mg/m³ (bei 20 °C, 760 mm Hg)') },
        ] },
      { id: 'c', type: 'number', def: 30, label: L('Measured concentration, dry', 'Gemessene Konzentration, trocken') },
      { id: 'basis', type: 'select', def: 'o2', label: L('Diluent measured', 'Gemessenes Bezugsgas'),
        options: [{ v: 'o2', t: L('O₂, dry (Eq. 19-1)', 'O₂, trocken (Gl. 19-1)') }, { v: 'co2', t: L('CO₂, dry (Eq. 19-6)', 'CO₂, trocken (Gl. 19-6)') }] },
      { id: 'dil', type: 'number', def: 3, label: L('O₂ or CO₂ reading, vol-% dry', 'O₂- bzw. CO₂-Messwert, Vol.-% trocken') },
      { id: 'lim', type: 'number', def: '', label: L('Your limit, lb/MMBtu (optional)', 'Ihr Grenzwert, lb/MMBtu (optional)') },
    ],
    rows: { e: L('Emission rate', 'Emissionsrate'), ng: L('Emission rate', 'Emissionsrate'), f: L('F factor used', 'Verwendeter F-Faktor'), k: L('Diluent factor', 'Bezugsfaktor') },
    compute: function (v, F) {
      var T = { ng: [8710, 1040], pr: [8710, 1190], bu: [8710, 1250], oil: [9190, 1420], bit: [9780, 1800], ant: [10100, 1970],
        lig: [9860, 1910], wood: [9240, 1830], bark: [9600, 1920], msw: [9570, 1820] };
      var co2 = v.basis === 'co2';
      var f = v.fuel === 'custom' ? v.fcus : (T[v.fuel] ? T[v.fuel][co2 ? 1 : 0] : null);
      var c = v.c, d = v.dil;
      if (f === null || c === null || d === null || f <= 0 || c < 0 || d <= 0) return null;
      var perUnit = { nox: 1.194e-7, so2: 1.660e-7, mg: 1e6 / 1.602e13 }[v.cu];
      if (!perUnit) return null;
      var k;
      if (co2) { if (d > 100) return null; k = 100 / d; }
      else { if (d >= 20.9) return null; k = 20.9 / (20.9 - d); }
      var e = c * perUnit * f * k;
      return [
        { k: 'e', v: F(e, 4), u: 'lb/MMBtu', n: e },
        { k: 'ng', v: F(e * 453.59237 / 1055.05585262 * 1000, 2), u: 'ng/J', minor: true },
        { k: 'f', v: F(f, 0), u: 'scf/MMBtu', minor: true },
        { k: 'k', v: F(k, 4), u: '', minor: true },
      ];
    },
    judge: function (v, R, F) {
      if (R.e === undefined) return null;
      var out = [];
      if (v.lim !== null && v.lim > 0) {
        var r = R.e / v.lim;
        out.push({ tone: r <= 1 ? 'ok' : 'bad', key: r <= 1 ? 'under' : 'over', x: { e: F(R.e, 4), l: F(v.lim, 4, true), p: F(r * 100, 0) } });
      } else out.push({ tone: 'info', key: 'nolim' });
      out.push({ tone: 'info', key: v.basis === 'co2' ? 'fc' : 'fd' });
      return out;
    },
    jt: L({ under: 'Below your limit: {e} lb/MMBtu is {p} % of the limit of {l} lb/MMBtu.', over: 'Above your limit: {e} lb/MMBtu is {p} % of the limit of {l} lb/MMBtu.', nolim: 'Enter the lb/MMBtu limit from your permit or the applicable subpart to compare the result with it.', fd: 'This result pairs Fd with a dry O₂ reading (Eq. 19-1). If you measured CO₂ instead, switch the diluent so the calculator uses Fc (Eq. 19-6).', fc: 'This result pairs Fc with a dry CO₂ reading (Eq. 19-6). If you measured O₂ instead, switch the diluent so the calculator uses Fd (Eq. 19-1).' },
          { under: 'Unter Ihrem Grenzwert: {e} lb/MMBtu sind {p} % des Grenzwerts von {l} lb/MMBtu.', over: 'Über Ihrem Grenzwert: {e} lb/MMBtu sind {p} % des Grenzwerts von {l} lb/MMBtu.', nolim: 'Den Grenzwert in lb/MMBtu aus Genehmigung oder Vorschrift eingeben, um das Ergebnis damit zu vergleichen.', fd: 'Dieses Ergebnis verbindet Fd mit einem trockenen O₂-Messwert (Gl. 19-1). Wurde stattdessen CO₂ gemessen, das Bezugsgas umstellen, damit der Rechner Fc verwendet (Gl. 19-6).', fc: 'Dieses Ergebnis verbindet Fc mit einem trockenen CO₂-Messwert (Gl. 19-6). Wurde stattdessen O₂ gemessen, das Bezugsgas umstellen, damit der Rechner Fd verwendet (Gl. 19-1).' }),
    how: L([
      `An F factor is the volume of flue gas that burning a fuel produces per million Btu of heat. Method 19 gives a dry factor F<sub>d</sub> (all combustion products except water) and a carbon factor F<sub>c</sub> (carbon dioxide only), in standard cubic feet per million Btu at 20 °C and 760 mm Hg. Multiplying a pollutant concentration in lb/scf by F<sub>d</sub> gives pounds of pollutant per million Btu for gas that contains no excess air.`,
      `Real flue gas is diluted with excess air. The term 20.9 / (20.9 − %O₂) scales the result back to zero excess air, using the dry oxygen reading measured with the pollutant. With a CO₂ analyser instead, 100 / %CO₂ does the same with F<sub>c</sub>. This calculator covers the two dry-basis equations; Method 19 has further equations for wet or mixed wet/dry readings, for fuel mixtures and for fuel-sampling methods.`,
      `The concentration must be in lb/scf, so ppm and mg/scm values are converted with the factors of Table 19-1. The table values for ppm already include the molar mass of SO₂ or of NOx expressed as NO₂, which is why the unit choice matters. The ng/J line is the same result converted with 1 lb = 453.59237 g and 1 Btu = 1055.056 J.`,
    ], [
      `Ein F-Faktor ist das Abgasvolumen, das bei der Verbrennung eines Brennstoffs je Million Btu Wärme entsteht. Die Methode 19 nennt einen trockenen Faktor F<sub>d</sub> (alle Verbrennungsprodukte außer Wasser) und einen Kohlenstofffaktor F<sub>c</sub> (nur Kohlendioxid), in Standard-Kubikfuß je Million Btu bei 20 °C und 760 mm Hg. Konzentration in lb/scf mal F<sub>d</sub> ergibt Pfund Schadstoff je Million Btu für Abgas ohne Luftüberschuss.`,
      `Echtes Abgas ist durch Luftüberschuss verdünnt. Der Term 20,9 / (20,9 − %O₂) rechnet mit dem zugleich gemessenen trockenen Sauerstoffgehalt auf null Luftüberschuss zurück. Mit einem CO₂-Analysator leistet 100 / %CO₂ dasselbe mit F<sub>c</sub>. Der Rechner deckt die beiden Gleichungen für trockene Messwerte ab; die Methode 19 enthält weitere Gleichungen für feuchte oder gemischte Messwerte, für Brennstoffgemische und für Verfahren mit Brennstoffproben.`,
      `Die Konzentration muss in lb/scf vorliegen; ppm- und mg/m³-Werte werden daher mit den Faktoren der Tabelle 19-1 umgerechnet. Die ppm-Faktoren enthalten bereits die molare Masse von SO₂ bzw. von NOx als NO₂ – deshalb kommt es auf die gewählte Einheit an. Die Zeile in ng/J ist dasselbe Ergebnis, umgerechnet mit 1 lb = 453,59237 g und 1 Btu = 1055,056 J. In Europa werden Grenzwerte für Feuerungen meist in mg/m³ bei Bezugs-O₂ angegeben; dafür ist der Rechner für den Sauerstoffbezug gedacht.`,
    ]),
    example: { inputs: {}, text: L(
      `A natural gas boiler with 30 ppm NOx and 3 % O₂, both dry: C = 30 × 1.194 × 10⁻⁷ = 3.582 × 10⁻⁶ lb/scf. E = 3.582 × 10⁻⁶ × 8,710 × 20.9 / (20.9 − 3) = {e}, or {ng}.`,
      `Ein Erdgaskessel mit 30 ppm NOx und 3 % O₂, beides trocken: C = 30 × 1,194 × 10⁻⁷ = 3,582 × 10⁻⁶ lb/scf. E = 3,582 × 10⁻⁶ × 8.710 × 20,9 / (20,9 − 3) = {e} bzw. {ng}.`) },
    mistakes: L([
      `Equations 19-1 and 19-6 need concentration and O₂ (or CO₂) both on a dry basis.`,
      `Enter mg/scm at 20 °C and 760 mm Hg, the Method 19 standard conditions. A value in mg/m³ at 0 °C (Nm³) gives a result about 7 % high unless it is converted first.`,
      `Pair F<sub>d</sub> with an O₂ reading and F<sub>c</sub> with a CO₂ reading. The fuel list picks the right one for the basis you choose.`,
      `Choose the unit that matches the pollutant: ppm SO₂ for SO₂, ppm NOx for NOx. The Table 19-1 factors differ because the molar masses differ.`,
    ], [
      `Die Gleichungen 19-1 und 19-6 verlangen Konzentration und O₂ (bzw. CO₂) beide trocken.`,
      `mg/m³ bei 20 °C und 760 mm Hg eingeben, den Standardbedingungen der Methode 19. Ein Wert in mg/m³ bei 0 °C (Nm³) ergibt ohne vorherige Umrechnung ein etwa 7 % zu hohes Ergebnis.`,
      `F<sub>d</sub> mit einem O₂-Wert und F<sub>c</sub> mit einem CO₂-Wert verwenden. Die Brennstoffliste wählt den passenden Faktor zum gewählten Bezugsgas.`,
      `Die Einheit passend zum Schadstoff wählen: ppm SO₂ für SO₂, ppm NOx für NOx. Die Faktoren der Tabelle 19-1 unterscheiden sich, weil die molaren Massen verschieden sind.`,
    ]),
    faq: L([
      { q: 'How do I convert ppm NOx to lb/MMBtu?', a: 'Multiply ppm NOx by 1.194 × 10⁻⁷ to get lb/scf, then by the dry F factor of the fuel and by 20.9 / (20.9 − %O₂ dry). For natural gas the F factor is 8,710 scf/MMBtu.' },
      { q: 'What F factor should I use for natural gas?', a: 'EPA Method 19 Table 19-2 lists Fd = 8,710 dscf/MMBtu and Fc = 1,040 scf/MMBtu for natural gas. The rule or permit that applies to your unit may require a fuel-specific F factor instead.' },
      { q: 'What does 20.9 / (20.9 − %O₂) do?', a: 'It removes the dilution caused by excess air. 20.9 is the oxygen content of dry air used in Method 19; at 0 % O₂ the factor is 1.' },
    ], [
      { q: 'Wie rechne ich ppm NOx in lb/MMBtu um?', a: 'ppm NOx mal 1,194 × 10⁻⁷ ergibt lb/scf; das mit dem trockenen F-Faktor des Brennstoffs und mit 20,9 / (20,9 − %O₂ trocken) multiplizieren. Für Erdgas beträgt der F-Faktor 8.710 scf/MMBtu.' },
      { q: 'Welchen F-Faktor verwende ich für Erdgas?', a: 'Die Tabelle 19-2 der EPA-Methode 19 nennt für Erdgas Fd = 8.710 dscf/MMBtu und Fc = 1.040 scf/MMBtu. Die für Ihre Anlage geltende Vorschrift kann stattdessen einen brennstoffspezifischen F-Faktor verlangen.' },
      { q: 'Was bewirkt 20,9 / (20,9 − %O₂)?', a: 'Er rechnet die Verdünnung durch Luftüberschuss heraus. 20,9 ist der in der Methode 19 verwendete Sauerstoffgehalt trockener Luft; bei 0 % O₂ ist der Faktor 1.' },
    ]),
    sources: [
      { t: 'US EPA, Method 19 (40 CFR Part 60, Appendix A-7): Eq. 19-1, Eq. 19-6, Table 19-1, Table 19-2', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_19.pdf' },
      { t: 'eCFR, 40 CFR Part 60, Appendix A-7 (official current text)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-60/appendix-Appendix%20A-7%20to%20Part%2060' },
    ],
    related: ['o2', 'gas', 'rate', 'm2', 'norm'],
  },
  {
    id: 'm2',
    modified: '2026-12-22',
    verified: '2026-12-09', updated: '2026-12-22',
    slug: L('stack-gas-velocity-calculator', 'abgasgeschwindigkeit-rechner'),
    nav: L('Stack gas velocity (Method 2)', 'Abgasgeschwindigkeit (Methode 2)'),
    short: L('Stack gas velocity and dry standard flow (dscfm) from a pitot velocity head, with EPA Method 2 equations 2-6 to 2-8.',
             'Abgasgeschwindigkeit und trockener Normvolumenstrom (dscfm) aus dem Staudruck eines Pitotrohrs, mit den Gleichungen 2-6 bis 2-8 der EPA-Methode 2.'),
    title: L('EPA Method 2 Calculator – Stack Velocity and dscfm', 'Abgasgeschwindigkeit-Rechner – Pitotrohr nach EPA-Methode 2 (ft/s, dscfm)'),
    h1: L('EPA Method 2 stack velocity calculator (ft/s, dscfm)', 'Abgasgeschwindigkeit-Rechner (EPA-Methode 2)'),
    desc: L('Calculate stack gas velocity from pitot ΔP, stack temperature and pressure, then actual and dry standard flow (dscfm) per EPA Method 2.',
            'Abgasgeschwindigkeit (ft/s, m/s) und trockener Normvolumenstrom (dscfm) aus Pitot-Δp, Temperatur, Druck, Feuchte und Molmasse. EPA-Methode 2, Gl. 2-6 bis 2-8.'),
    lead: L('EPA Method 2 measures how fast gas moves up a stack with a Type S pitot tube, then turns that velocity into a dry flow rate at standard conditions. That flow is what you multiply by a concentration to get an emission rate in lb/h. Enter your field readings in US units; the results are shown in US and metric units.',
            'Die EPA-Methode 2 misst mit einem Pitotrohr Typ S, wie schnell das Abgas im Kamin strömt, und rechnet diese Geschwindigkeit in einen trockenen Volumenstrom bei Standardbedingungen um. Diesen Volumenstrom multipliziert man mit einer Konzentration, um eine Emissionsrate zu erhalten. Die Eingaben erfolgen in US-Einheiten wie im Messprotokoll; die Ergebnisse stehen in US- und SI-Einheiten.'),
    fields: [
      { id: 'dp', type: 'number', def: 0.5, label: L('Velocity head Δp, in. H₂O', 'Staudruck Δp, in. H₂O') },
      { id: 'ts', type: 'number', def: 300, label: L('Stack temperature, °F', 'Abgastemperatur, °F') },
      { id: 'cp', type: 'number', def: 0.84, label: L('Pitot coefficient Cp', 'Pitot-Beiwert Cp') },
      { id: 'pbar', type: 'number', def: 29.92, label: L('Barometric pressure, in. Hg', 'Luftdruck, in. Hg') },
      { id: 'pg', type: 'number', def: -0.5, label: L('Stack static pressure, in. H₂O (negative = suction)', 'Statischer Druck im Kamin, in. H₂O (negativ = Unterdruck)') },
      { id: 'bws', type: 'number', def: 10, label: L('Moisture Bws, vol-%', 'Feuchte Bws, Vol.-%') },
      { id: 'mdm', type: 'select', span: true, def: 'air', label: L('Dry molecular weight Md', 'Trockene Molmasse Md'),
        options: [{ v: 'air', t: L('Essentially air: 29.0 (Method 2, section 8.6)', 'Im Wesentlichen Luft: 29,0 (Methode 2, Abschnitt 8.6)') },
                  { v: 'calc', t: L('Combustion gas: from CO₂ and O₂ (Method 3, Eq. 3-1)', 'Verbrennungsabgas: aus CO₂ und O₂ (Methode 3, Gl. 3-1)') }] },
      { id: 'co2', type: 'number', def: 12, showIf: ['mdm', 'calc'], label: L('CO₂, vol-% dry', 'CO₂, Vol.-% trocken') },
      { id: 'o2', type: 'number', def: 6, showIf: ['mdm', 'calc'], label: L('O₂, vol-% dry', 'O₂, Vol.-% trocken') },
      { id: 'shape', type: 'select', def: 'round', label: L('Stack shape', 'Kaminquerschnitt'),
        options: [{ v: 'round', t: L('Round', 'Rund') }, { v: 'rect', t: L('Rectangular', 'Rechteckig') }] },
      { id: 'd', type: 'number', def: 48, showIf: ['shape', 'round'], label: L('Inside diameter, in.', 'Innendurchmesser, in.') },
      { id: 'w', type: 'number', def: 48, showIf: ['shape', 'rect'], label: L('Inside width, in.', 'Innenbreite, in.') },
      { id: 'h', type: 'number', def: 36, showIf: ['shape', 'rect'], label: L('Inside length, in.', 'Innenlänge, in.') },
    ],
    rows: { vs: L('Stack gas velocity', 'Abgasgeschwindigkeit'), vm: L('Stack gas velocity', 'Abgasgeschwindigkeit'), q: L('Dry standard flow', 'Trockener Normvolumenstrom'),
            qm: L('Dry standard flow', 'Trockener Normvolumenstrom'), ms: L('Wet molecular weight Ms', 'Feuchte Molmasse Ms'), ps: L('Absolute stack pressure Ps', 'Absoluter Druck im Kamin Ps') },
    compute: function (v, F) {
      var dp = v.dp, ts = v.ts, cp = v.cp, pbar = v.pbar, pg = v.pg, b = v.bws;
      if (dp === null || ts === null || cp === null || pbar === null || pg === null || b === null) return null;
      if (dp < 0 || cp <= 0 || pbar <= 0 || b < 0 || b >= 100 || ts <= -460) return null;
      var md;
      if (v.mdm === 'calc') {
        if (v.co2 === null || v.o2 === null || v.co2 < 0 || v.o2 < 0 || v.co2 + v.o2 > 100) return null;
        md = 0.440 * v.co2 + 0.320 * v.o2 + 0.280 * (100 - v.co2 - v.o2);
      } else md = 29.0;
      var area;
      if (v.shape === 'rect') { if (v.w === null || v.h === null || v.w <= 0 || v.h <= 0) return null; area = (v.w / 12) * (v.h / 12); }
      else { if (v.d === null || v.d <= 0) return null; area = Math.PI * Math.pow(v.d / 12, 2) / 4; }
      var bws = b / 100, ps = pbar + pg / 13.6, T = ts + 460;
      if (ps <= 0) return null;
      var ms = md * (1 - bws) + 18.0 * bws;
      var vs = 85.49 * cp * Math.sqrt(dp) * Math.sqrt(T / (ps * ms));
      var qh = 3600 * (1 - bws) * vs * area * (528 / T) * (ps / 29.92);
      return [
        { k: 'vs', v: F(vs, 2), u: 'ft/s' },
        { k: 'q', v: F(qh / 60, 0), u: 'dscfm', n: qh / 60 },
        { k: 'vm', v: F(vs * 0.3048, 2), u: 'm/s', minor: true },
        { k: 'qm', v: F(qh * Math.pow(0.3048, 3), 0), u: 'dscm/h (20 °C)', minor: true },
        { k: 'ms', v: F(ms, 2), u: 'lb/lb-mol', minor: true },
        { k: 'ps', v: F(ps, 3), u: 'in. Hg', minor: true },
      ];
    },
    judge: function (v, R, F) {
      if (R.q === undefined) return null;
      var out = [];
      var x = { dp: F(v.dp, 3) };
      out.push(v.dp < 0.05 ? { tone: 'warn', key: 'lowdp', x: x } : { tone: 'ok', key: 'dpok', x: x });
      out.push({ tone: 'info', key: 'next', x: { q: F(R.q, 0) } });
      return out;
    },
    jt: L({ lowdp: 'Low velocity head: Δp = {dp} in. H₂O is below 0.05 in. H₂O. If the average of your traverse readings is this low, Method 2 (section 6.2) calls for a differential pressure gauge of greater sensitivity, and section 8.3 says to remeasure Δp and temperature at each traverse point with it.', dpok: 'Δp = {dp} in. H₂O is at or above 0.05 in. H₂O. Method 2 (section 6.2) still calls for a more sensitive gauge if, in a traverse of 12 or more points, more than 10 % of the individual readings are below 0.05 in. H₂O.', next: 'Next step: multiply a dry concentration by this flow of {q} dscfm to get a mass rate, for example with the particulate concentration or emission rate calculator.' },
          { lowdp: 'Niedriger Staudruck: Δp = {dp} in. H₂O liegt unter 0,05 in. H₂O. Ist der Mittelwert Ihrer Netzmessung so niedrig, verlangt Methode 2 (Abschnitt 6.2) ein empfindlicheres Differenzdruckmessgerät; nach Abschnitt 8.3 werden Δp und Temperatur damit an jedem Messpunkt neu gemessen.', dpok: 'Δp = {dp} in. H₂O liegt bei oder über 0,05 in. H₂O. Methode 2 (Abschnitt 6.2) verlangt trotzdem ein empfindlicheres Gerät, wenn bei 12 oder mehr Messpunkten mehr als 10 % der Einzelwerte unter 0,05 in. H₂O liegen.', next: 'Nächster Schritt: eine trockene Konzentration mit diesem Volumenstrom von {q} dscfm multiplizieren, um einen Massenstrom zu erhalten, zum Beispiel mit dem Rechner für die Staubkonzentration oder den Massenstrom.' }),
    how: L([
      `A pitot tube reads velocity head, the pressure difference between the opening facing the flow and the opening facing away. Velocity is proportional to the square root of that difference and to the square root of absolute temperature divided by pressure and molecular weight (Eq. 2-7). The constant 85.49 makes the units come out in ft/s; C<sub>p</sub> corrects for the shape of the Type S tube. Method 2 allows a baseline C<sub>p</sub> of 0.84 for a Type S tube built to its dimensions, otherwise the calibrated value.`,
      `In a full traverse you read Δp at every Method 1 point and average the square roots, not the Δp values. To use this calculator for a traverse, enter the square of the average √Δp. The difference matters when the flow profile is uneven: averaging Δp first overstates the velocity.`,
      `The molecular weight of the wet gas (Eq. 2-6) mixes the dry molecular weight with water at 18.0. For gas that is essentially air Method 2 lets you use 29.0; for combustion gas the dry value comes from Method 3: 0.440 %CO₂ + 0.320 %O₂ + 0.280 (%N₂ + %CO), with N₂ + CO taken as 100 minus CO₂ and O₂.`,
      `The dry standard flow (Eq. 2-8) removes the water fraction and scales the actual flow to 68 °F (528 °R) and 29.92 in. Hg. Static pressure is entered in in. H₂O, as gauges show it, and converted with 13.6 in. H₂O per in. Hg (the specific gravity of mercury used in Method 5).`,
    ], [
      `Ein Pitotrohr misst den Staudruck, also den Druckunterschied zwischen der Öffnung gegen die Strömung und der abgewandten Öffnung. Die Geschwindigkeit ist proportional zur Wurzel dieses Unterschieds und zur Wurzel aus absoluter Temperatur geteilt durch Druck und Molmasse (Gl. 2-7). Die Konstante 85,49 liefert das Ergebnis in ft/s; C<sub>p</sub> korrigiert die Bauform des Typ-S-Rohrs. Die Methode 2 erlaubt für ein maßgerecht gebautes Typ-S-Rohr den Grundwert 0,84, sonst den kalibrierten Wert.`,
      `Bei einer Netzmessung wird Δp an jedem Messpunkt nach Methode 1 abgelesen und der Mittelwert der Wurzeln gebildet, nicht der Mittelwert der Δp. Für eine Netzmessung geben Sie hier das Quadrat des mittleren √Δp ein. Bei ungleichmäßigem Strömungsprofil ergibt das vorherige Mitteln von Δp eine zu hohe Geschwindigkeit.`,
      `Die Molmasse des feuchten Gases (Gl. 2-6) mischt die trockene Molmasse mit Wasser (18,0). Für Gas, das im Wesentlichen Luft ist, erlaubt die Methode 2 den Wert 29,0; für Verbrennungsabgas kommt der trockene Wert aus der Methode 3: 0,440 %CO₂ + 0,320 %O₂ + 0,280 (%N₂ + %CO), wobei N₂ + CO als 100 minus CO₂ und O₂ gilt.`,
      `Der trockene Normvolumenstrom (Gl. 2-8) zieht den Wasseranteil ab und rechnet den Betriebsvolumenstrom auf 68 °F (528 °R) und 29,92 in. Hg um. Der statische Druck wird wie am Manometer in in. H₂O eingegeben und mit 13,6 in. H₂O je in. Hg umgerechnet (Dichteverhältnis von Quecksilber, wie in der Methode 5). In Deutschland gelten für Abgasmessungen eigene Normbedingungen (273,15 K, 101,3 kPa); der hier gezeigte Wert in m³/h bezieht sich auf 20 °C.`,
    ]),
    example: { inputs: {}, text: L(
      `A 48-inch round stack at 300 °F with Δp = 0.50 in. H₂O, C<sub>p</sub> = 0.84, 29.92 in. Hg barometric, −0.5 in. H₂O static and 10 % moisture, gas essentially air: P<sub>s</sub> = 29.92 − 0.5 / 13.6 = 29.883 in. Hg and M<sub>s</sub> = 29.0 × 0.9 + 18.0 × 0.1 = 27.90. v<sub>s</sub> = 85.49 × 0.84 × √0.50 × √(760 / (29.883 × 27.90)) = {vs} ft/s, and the dry standard flow is {q} dscfm.`,
      `Ein runder Kamin mit 48 Zoll Durchmesser, 300 °F, Δp = 0,50 in. H₂O, C<sub>p</sub> = 0,84, Luftdruck 29,92 in. Hg, statischer Druck −0,5 in. H₂O und 10 % Feuchte, Gas im Wesentlichen Luft: P<sub>s</sub> = 29,92 − 0,5 / 13,6 = 29,883 in. Hg und M<sub>s</sub> = 29,0 × 0,9 + 18,0 × 0,1 = 27,90. v<sub>s</sub> = 85,49 × 0,84 × √0,50 × √(760 / (29,883 × 27,90)) = {vs} ft/s; der trockene Normvolumenstrom beträgt {q} dscfm.`) },
    mistakes: L([
      `For a traverse, average √Δp over all points and enter its square here. Averaging the Δp readings gives a higher velocity.`,
      `Use the C<sub>p</sub> of your own pitot tube. 0.84 applies only to a Type S tube that meets the Method 2 dimensions and is not affected by a probe assembly.`,
      `Moisture is a percentage by volume from Method 4 or Method 5, not relative humidity.`,
      `Enter the stack temperature in °F; the calculator adds 460 to get °R as Method 2 does.`,
      `The diameter is the inside diameter at the sampling location. Method 2 asks you to measure it rather than take it from drawings.`,
    ], [
      `Bei einer Netzmessung √Δp über alle Punkte mitteln und hier das Quadrat eingeben. Das Mitteln der Δp-Werte ergibt eine höhere Geschwindigkeit.`,
      `Den C<sub>p</sub>-Wert des eigenen Pitotrohrs verwenden. 0,84 gilt nur für ein Typ-S-Rohr nach den Maßen der Methode 2, das nicht durch eine Sondenanordnung beeinflusst wird.`,
      `Die Feuchte ist ein Volumenanteil aus Methode 4 oder 5, keine relative Luftfeuchte.`,
      `Die Abgastemperatur in °F eingeben; der Rechner addiert 460 für °R wie die Methode 2.`,
      `Der Durchmesser ist der Innendurchmesser an der Messstelle. Die Methode 2 verlangt, ihn zu messen statt aus Zeichnungen zu übernehmen.`,
    ]),
    faq: L([
      { q: 'What is the Method 2 velocity equation?', a: 'v<sub>s</sub> = K<sub>p</sub> × C<sub>p</sub> × (√Δp)<sub>avg</sub> × √(T<sub>s</sub> / (P<sub>s</sub> × M<sub>s</sub>)), with K<sub>p</sub> = 85.49 for ft/s, T<sub>s</sub> in °R, P<sub>s</sub> in in. Hg and M<sub>s</sub> in lb/lb-mol (EPA Method 2, Eq. 2-7).' },
      { q: 'What pitot coefficient should I use for a Type S pitot tube?', a: 'Method 2 allows a baseline value of 0.84 for a Type S tube that meets its dimensional specifications; otherwise use the coefficient from calibration against a standard pitot tube (0.99 for a standard tube built to the method).' },
      { q: 'How do I convert stack velocity to dscfm?', a: 'Multiply velocity by the stack area and by 60 to get actual cfm, then by (1 − Bws), by 528 / T<sub>s</sub> and by P<sub>s</sub> / 29.92. That is Method 2 Eq. 2-8 expressed per minute.' },
    ], [
      { q: 'Wie lautet die Geschwindigkeitsgleichung der Methode 2?', a: 'v<sub>s</sub> = K<sub>p</sub> × C<sub>p</sub> × (√Δp)<sub>Mittel</sub> × √(T<sub>s</sub> / (P<sub>s</sub> × M<sub>s</sub>)), mit K<sub>p</sub> = 85,49 für ft/s, T<sub>s</sub> in °R, P<sub>s</sub> in in. Hg und M<sub>s</sub> in lb/lb-mol (EPA-Methode 2, Gl. 2-7).' },
      { q: 'Welchen Pitot-Beiwert verwende ich für ein Typ-S-Rohr?', a: 'Die Methode 2 erlaubt für ein maßgerechtes Typ-S-Rohr den Grundwert 0,84; sonst den Wert aus der Kalibrierung gegen ein Standard-Pitotrohr (0,99 für ein nach der Methode gebautes Standardrohr).' },
      { q: 'Wie rechne ich die Geschwindigkeit in dscfm um?', a: 'Geschwindigkeit mal Querschnittsfläche mal 60 ergibt den Betriebsvolumenstrom in cfm; dann mal (1 − Bws), mal 528 / T<sub>s</sub> und mal P<sub>s</sub> / 29,92. Das ist Gl. 2-8 der Methode 2 je Minute.' },
    ]),
    sources: [
      { t: 'US EPA, Method 2 (40 CFR Part 60, Appendix A-1): sections 6.1, 6.2, 8.3, 8.6, 12.1, Eq. 2-6, 2-7, 2-8', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_2.pdf' },
      { t: 'US EPA, Method 3: Eq. 3-1, dry molecular weight', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_3.pdf' },
      { t: 'US EPA, Method 5: nomenclature, 13.6 = specific gravity of mercury', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_5.pdf' },
      { t: 'eCFR, 40 CFR Part 60, Appendix A-1 (official current text)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-60/appendix-Appendix%20A-1%20to%20Part%2060' },
    ],
    related: ['m4', 'iso', 'f19', 'rate', 'duct', 'norm'],
  },
  {
    id: 'm4',
    modified: '2026-12-22',
    verified: '2026-12-10', updated: '2026-12-22',
    slug: L('stack-moisture-calculator', 'abgasfeuchte-rechner'),
    nav: L('Stack moisture Bws (Method 4)', 'Abgasfeuchte Bws (Methode 4)'),
    short: L('Water vapour fraction Bws of stack gas from impinger and silica gel catch and dry gas meter volume, with EPA Method 4 equations 4-1 to 4-4.',
             'Wasserdampfanteil Bws im Abgas aus Impinger- und Silicagel-Zunahme und Gaszählervolumen, mit den Gleichungen 4-1 bis 4-4 der EPA-Methode 4.'),
    title: L('EPA Method 4 Calculator – Stack Gas Moisture (Bws)', 'Abgasfeuchte-Rechner – Bws nach EPA-Methode 4 (% H₂O)'),
    h1: L('EPA Method 4 moisture calculator (Bws)', 'Abgasfeuchte-Rechner (EPA-Methode 4)'),
    desc: L('Calculate stack gas moisture Bws from impinger and silica gel weight gain and dry gas meter volume, per EPA Method 4. Formula and worked example.',
            'Abgasfeuchte Bws aus Kondensat (ml), Silicagel-Zunahme (g) und Gaszählervolumen berechnen. EPA-Methode 4, Gl. 4-1 bis 4-4, US- oder SI-Einheiten.'),
    lead: L('EPA Method 4 finds the water content of stack gas by pulling a measured volume of gas through chilled impingers and a silica gel tube, then weighing or measuring the water caught. The result, B<sub>ws</sub>, is needed for the stack velocity and the dry flow in Method 2 and for every concentration reported on a dry basis.',
            'Die EPA-Methode 4 bestimmt den Wassergehalt des Abgases: Ein gemessenes Gasvolumen wird durch gekühlte Impinger und ein Silicagelrohr gesaugt, das abgeschiedene Wasser wird gemessen oder gewogen. Das Ergebnis B<sub>ws</sub> braucht man für Geschwindigkeit und trockenen Volumenstrom nach Methode 2 und für jede Konzentration im trockenen Zustand.'),
    fields: [
      { id: 'u', type: 'select', span: true, def: 'us', label: L('Units', 'Einheiten'),
        options: [{ v: 'us', t: L('US: dcf, in. Hg, °F', 'US: dcf, in. Hg, °F') }, { v: 'si', t: L('Metric: dcm, mm Hg, °C', 'Metrisch: m³, mm Hg, °C') }] },
      { id: 'w', type: 'number', def: 45, label: L('Water condensed in impingers, Vf − Vi, ml', 'Kondensat in den Impingern, Vf − Vi, ml') },
      { id: 'sg', type: 'number', def: 5, label: L('Silica gel weight gain, Wf − Wi, g', 'Gewichtszunahme Silicagel, Wf − Wi, g') },
      { id: 'vmus', type: 'number', def: 30, showIf: ['u', 'us'], label: L('Dry gas meter volume Vm, dcf', 'Gaszählervolumen Vm, dcf') },
      { id: 'vmsi', type: 'number', def: 0.85, showIf: ['u', 'si'], label: L('Dry gas meter volume Vm, dcm', 'Gaszählervolumen Vm, m³') },
      { id: 'y', type: 'number', def: 1.0, label: L('Meter calibration factor Y', 'Kalibrierfaktor des Gaszählers Y') },
      { id: 'pmus', type: 'number', def: 29.92, showIf: ['u', 'us'], label: L('Barometric pressure Pm, in. Hg', 'Luftdruck Pm, in. Hg') },
      { id: 'pmsi', type: 'number', def: 760, showIf: ['u', 'si'], label: L('Barometric pressure Pm, mm Hg', 'Luftdruck Pm, mm Hg') },
      { id: 'tmus', type: 'number', def: 68, showIf: ['u', 'us'], label: L('Average meter temperature, °F', 'Mittlere Gaszählertemperatur, °F') },
      { id: 'tmsi', type: 'number', def: 20, showIf: ['u', 'si'], label: L('Average meter temperature, °C', 'Mittlere Gaszählertemperatur, °C') },
    ],
    rows: { b: L('Moisture Bws', 'Feuchte Bws'), bf: L('Moisture Bws, fraction', 'Feuchte Bws, Anteil'), vwc: L('Condensed water vapour Vwc(std)', 'Kondensierter Wasserdampf Vwc(std)'),
            vsg: L('Silica gel water vapour Vwsg(std)', 'Wasserdampf im Silicagel Vwsg(std)'), vms: L('Dry gas sample Vm(std)', 'Trockenes Probegas Vm(std)') },
    compute: function (v, F) {
      var si = v.u === 'si';
      var K1 = si ? 0.001333 : 0.04706, K3 = si ? 0.001335 : 0.04715, K4 = si ? 0.3855 : 17.64, add = si ? 273 : 460, vu = si ? 'scm' : 'scf';
      var w = v.w, sg = v.sg, y = v.y, vm = si ? v.vmsi : v.vmus, pm = si ? v.pmsi : v.pmus, tm = si ? v.tmsi : v.tmus;
      if (w === null || sg === null || y === null || vm === null || pm === null || tm === null) return null;
      if (w < 0 || sg < 0 || y <= 0 || vm <= 0 || pm <= 0 || tm + add <= 0) return null;
      var vwc = K1 * w, vsg = K3 * sg, vms = K4 * y * vm * pm / (tm + add);
      var b = (vwc + vsg) / (vwc + vsg + vms);
      return [
        { k: 'b', v: F(b * 100, 2), u: '%', n: b * 100 },
        { k: 'bf', v: F(b, 4), u: '', minor: true },
        { k: 'vwc', v: F(vwc, 4), u: vu, minor: true },
        { k: 'vsg', v: F(vsg, 4), u: vu, minor: true },
        { k: 'vms', v: F(vms, 3), u: si ? 'dscm' : 'dscf', minor: true },
      ];
    },
    judge: function (v, R, F) {
      if (R.b === undefined) return null;
      return [
        { tone: 'info', key: 'sat' },
        { tone: 'info', key: 'leak' },
        { tone: 'info', key: 'next', x: { b: F(R.b, 2) } },
      ];
    },
    jt: L({ sat: 'If the stack gas may be saturated or carries water droplets, also work out the moisture at saturation for the stack temperature. Method 4 (section 12.1.7) counts the lower of the two Bws values as correct.', leak: 'Check that the post-test leak rate was no more than 0.020 cfm or 4 % of the average sampling rate, whichever is less (Method 4, section 8.1.3.4).', next: 'Next step: enter Bws = {b} % in the stack velocity calculator (Method 2) to get the dry flow, and use it for every dry-basis concentration.' },
          { sat: 'Kann das Abgas gesättigt sein oder Tröpfchen enthalten, zusätzlich die Feuchte bei Sättigung für die Abgastemperatur bestimmen. Methode 4 (Abschnitt 12.1.7) wertet den kleineren der beiden Bws-Werte als richtig.', leak: 'Prüfen, ob die Leckrate nach der Messung höchstens 0,020 cfm oder 4 % der mittleren Absaugrate betrug, je nachdem, welcher Wert kleiner ist (Methode 4, Abschnitt 8.1.3.4).', next: 'Nächster Schritt: Bws = {b} % im Rechner für die Abgasgeschwindigkeit (Methode 2) eingeben, um den trockenen Volumenstrom zu erhalten, und für jede Konzentration im trockenen Zustand verwenden.' }),
    how: L([
      `Each millilitre of water caught becomes a volume of water vapour at standard conditions (20 °C, 760 mm Hg). Method 4 builds this from the ideal gas law with water at 18.0 g/mol and a density of 0.9982 g/ml, which gives K<sub>1</sub> = 0.04706 ft³ per ml (0.001333 m³ per ml). Silica gel is weighed, so its factor K<sub>3</sub> = 0.04715 ft³ per g (0.001335 m³ per g) works on grams.`,
      `The gas that went through the dry gas meter is corrected to standard conditions with the meter calibration factor Y, the meter pressure and the meter temperature (Eq. 4-3); K<sub>4</sub> = 17.64 °R per in. Hg (0.3855 K per mm Hg) is 528 °R divided by 29.92 in. Hg. Method 4 takes the meter pressure as the barometric pressure.`,
      `B<sub>ws</sub> is the water vapour divided by water vapour plus dry gas (Eq. 4-4). In saturated gas or gas with water droplets, Method 4 asks for a second value from the saturation vapour pressure at stack temperature and uses the lower of the two; this calculator gives the impinger value only.`,
    ], [
      `Jeder Milliliter abgeschiedenes Wasser entspricht einem Wasserdampfvolumen bei Standardbedingungen (20 °C, 760 mm Hg). Die Methode 4 leitet das aus dem idealen Gasgesetz mit Wasser bei 18,0 g/mol und einer Dichte von 0,9982 g/ml ab: K<sub>1</sub> = 0,001333 m³ je ml (0,04706 ft³ je ml). Silicagel wird gewogen; sein Faktor K<sub>3</sub> = 0,001335 m³ je g (0,04715 ft³ je g) bezieht sich auf Gramm.`,
      `Das über den Gaszähler gemessene Gas wird mit dem Kalibrierfaktor Y, dem Druck und der Temperatur am Zähler auf Standardbedingungen umgerechnet (Gl. 4-3); K<sub>4</sub> = 0,3855 K je mm Hg (17,64 °R je in. Hg) ist 293 K geteilt durch 760 mm Hg. Die Methode 4 setzt den Zählerdruck gleich dem Luftdruck.`,
      `B<sub>ws</sub> ist Wasserdampf geteilt durch Wasserdampf plus trockenes Gas (Gl. 4-4). Bei gesättigtem oder tröpfchenhaltigem Gas verlangt die Methode 4 einen zweiten Wert aus dem Sättigungsdampfdruck bei Abgastemperatur und verwendet den kleineren; dieser Rechner liefert nur den Impingerwert. In Deutschland wird die Abgasfeuchte nach DIN EN 14790 bestimmt.`,
    ]),
    example: { inputs: {}, text: L(
      `45 ml condensed, 5 g on the silica gel and 30 dcf through a meter with Y = 1.00 at 29.92 in. Hg and 68 °F: V<sub>wc(std)</sub> = 0.04706 × 45 = 2.1177 scf, V<sub>wsg(std)</sub> = 0.04715 × 5 = 0.2358 scf, V<sub>m(std)</sub> = 17.64 × 1.00 × 30 × 29.92 / 528 = 29.988 dscf. B<sub>ws</sub> = 2.3535 / (2.3535 + 29.988) = {b}.`,
      `45 ml Kondensat, 5 g im Silicagel und 30 dcf über einen Zähler mit Y = 1,00 bei 29,92 in. Hg und 68 °F: V<sub>wc(std)</sub> = 0,04706 × 45 = 2,1177 scf, V<sub>wsg(std)</sub> = 0,04715 × 5 = 0,2358 scf, V<sub>m(std)</sub> = 17,64 × 1,00 × 30 × 29,92 / 528 = 29,988 dscf. B<sub>ws</sub> = 2,3535 / (2,3535 + 29,988) = {b}.`) },
    mistakes: L([
      `Enter the water gained during the run (final minus initial), not the total in the impingers.`,
      `Use the average dry gas meter temperature over the run, not the stack temperature.`,
      `If the stack gas is saturated or carries droplets, compare with the saturation moisture at stack temperature and use the lower value (Method 4, section 12.1.7).`,
      `Enter B<sub>ws</sub> in the stack velocity calculator as a percentage, as shown in the first result line.`,
    ], [
      `Die während der Messung hinzugekommene Wassermenge eingeben (End- minus Anfangswert), nicht den Gesamtinhalt der Impinger.`,
      `Die mittlere Temperatur am Gaszähler verwenden, nicht die Abgastemperatur.`,
      `Ist das Abgas gesättigt oder tröpfchenhaltig, mit der Sättigungsfeuchte bei Abgastemperatur vergleichen und den kleineren Wert nehmen (Methode 4, Abschnitt 12.1.7).`,
      `B<sub>ws</sub> im Rechner für die Abgasgeschwindigkeit als Prozentwert eingeben, wie in der ersten Ergebniszeile.`,
    ]),
    faq: L([
      { q: 'How do I calculate Bws from Method 4 data?', a: 'Convert the condensed water (ml × 0.04706) and the silica gel gain (g × 0.04715) to standard cubic feet, correct the meter volume to standard conditions (17.64 × Y × Vm × Pm / Tm), then divide water vapour by water vapour plus dry gas.' },
      { q: 'What standard conditions does Method 4 use?', a: '528 °R (68 °F, 20 °C) and 29.92 in. Hg (760 mm Hg), the same as Method 2 and Method 5.' },
      { q: 'Why is Bws needed?', a: 'Method 2 uses it for the wet molecular weight and to convert the actual flow to dry standard flow, and every dry-basis concentration depends on it.' },
    ], [
      { q: 'Wie berechne ich Bws aus Messdaten der Methode 4?', a: 'Kondensat (ml × 0,001333) und Silicagel-Zunahme (g × 0,001335) in Norm-m³ umrechnen, das Zählervolumen auf Standardbedingungen korrigieren (0,3855 × Y × Vm × Pm / Tm) und Wasserdampf durch Wasserdampf plus trockenes Gas teilen.' },
      { q: 'Welche Standardbedingungen verwendet die Methode 4?', a: '293 K (20 °C) und 760 mm Hg, wie die Methoden 2 und 5.' },
      { q: 'Wofür braucht man Bws?', a: 'Die Methode 2 verwendet ihn für die feuchte Molmasse und für die Umrechnung auf trockenen Normvolumenstrom; jede Konzentration im trockenen Zustand hängt davon ab.' },
    ]),
    sources: [
      { t: 'US EPA, Method 4 (40 CFR Part 60, Appendix A-3): sections 8.1.3.4, 12.1, 12.1.7, Eq. 4-1 to 4-4, K1 to K4', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_4_0.pdf' },
      { t: 'eCFR, 40 CFR Part 60, Appendix A-3 (official current text)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-60/appendix-Appendix%20A-3%20to%20Part%2060' },
    ],
    related: ['m2', 'iso', 'norm', 'f19', 'rate'],
  },
  {
    id: 'ndose',
    modified: '2026-12-22',
    verified: '2026-12-10', updated: '2026-12-22',
    slug: L('noise-dose-calculator', 'laermdosis-rechner'),
    nav: L('Noise dose (OSHA)', 'Lärmdosis (OSHA)'),
    short: L('Daily noise dose in percent and the 8-hour TWA in dBA from up to four periods at different levels, with the OSHA 1910.95 formulas.',
             'Tägliche Lärmdosis in Prozent und 8-Stunden-Mittelwert in dB(A) aus bis zu vier Zeitabschnitten, mit den Formeln aus OSHA 1910.95.'),
    title: L('Noise Exposure Calculator – OSHA Noise Dose and 8-Hour TWA', 'Lärmdosis-Rechner – OSHA-Dosis in % und 8-Stunden-Mittelwert (dB(A))'),
    h1: L('Noise exposure calculator (OSHA noise dose and TWA)', 'Lärmdosis-Rechner (OSHA 1910.95)'),
    desc: L('Calculate OSHA noise dose (%) and 8-hour TWA (dBA) from sound levels and hours, per 1910.95 Appendix A with the 5 dB exchange rate.',
            'Lärmdosis (%) und 8-Stunden-Mittelwert (dB(A)) aus Pegeln und Stunden nach OSHA 29 CFR 1910.95, Anhang A: Halbierungsparameter 5 dB, Kriterium 90 dB(A).'),
    lead: L('Under the US OSHA noise standard, exposure is expressed as a dose: the share of the allowed daily exposure that a worker has used up. 100 % equals 8 hours at 90 dBA, the permissible exposure limit; 50 %, or a TWA of 85 dBA, is the action level that starts a hearing conservation programme. Enter the sound level and the time spent at it for each part of the shift.',
            'Nach der US-Lärmschutznorm der OSHA wird die Belastung als Dosis angegeben: der Anteil der zulässigen Tagesbelastung, den ein Beschäftigter verbraucht hat. 100 % entsprechen 8 Stunden bei 90 dB(A), dem zulässigen Grenzwert; 50 % oder ein Mittelwert von 85 dB(A) ist der Auslösewert für ein Gehörschutzprogramm. Für jeden Abschnitt der Schicht Pegel und Dauer eingeben.'),
    fields: [
      { id: 'l1', type: 'number', def: 92, label: L('Period 1 sound level, dBA', 'Abschnitt 1, Pegel, dB(A)') },
      { id: 'h1', type: 'number', def: 4, label: L('Period 1 duration, h', 'Abschnitt 1, Dauer, h') },
      { id: 'l2', type: 'number', def: 85, label: L('Period 2 sound level, dBA', 'Abschnitt 2, Pegel, dB(A)') },
      { id: 'h2', type: 'number', def: 4, label: L('Period 2 duration, h', 'Abschnitt 2, Dauer, h') },
      { id: 'l3', type: 'number', def: '', label: L('Period 3 sound level, dBA', 'Abschnitt 3, Pegel, dB(A)') },
      { id: 'h3', type: 'number', def: '', label: L('Period 3 duration, h', 'Abschnitt 3, Dauer, h') },
      { id: 'l4', type: 'number', def: '', label: L('Period 4 sound level, dBA', 'Abschnitt 4, Pegel, dB(A)') },
      { id: 'h4', type: 'number', def: '', label: L('Period 4 duration, h', 'Abschnitt 4, Dauer, h') },
    ],
    rows: { d: L('Noise dose', 'Lärmdosis'), twa: L('8-hour TWA', '8-Stunden-Mittelwert'), hrs: L('Hours entered', 'Eingegebene Stunden'), skip: L('Hours below 80 dBA (not counted)', 'Stunden unter 80 dB(A) (nicht gezählt)') },
    compute: function (v, F) {
      var sum = 0, hrs = 0, skip = 0, n = 0;
      for (var i = 1; i <= 4; i++) {
        var L1 = v['l' + i], h = v['h' + i];
        if (L1 === null && h === null) continue;
        if (L1 === null || h === null || h < 0 || L1 < 0 || L1 > 140) return null;
        n++; hrs += h;
        if (L1 < 80) { skip += h; continue; }
        sum += h / (8 / Math.pow(2, (L1 - 90) / 5));
      }
      if (!n || hrs > 24) return null;
      var d = 100 * sum;
      var out = [{ k: 'd', v: F(d, 1), u: '%', n: d }];
      if (d > 0) out.push({ k: 'twa', v: F(16.61 * Math.log10(d / 100) + 90, 1), u: 'dBA', n: 16.61 * Math.log10(d / 100) + 90 });
      out.push({ k: 'hrs', v: F(hrs, 2), u: 'h', minor: true });
      out.push({ k: 'skip', v: F(skip, 2), u: 'h', minor: true });
      return out;
    },
    judge: function (v, R, F) {
      if (R.d === undefined) return null;
      var x = { d: F(R.d, 1), t: R.twa === undefined ? '—' : F(R.twa, 1) };
      if (R.d > 100) return [{ tone: 'bad', key: 'over', x: x }, { tone: 'info', key: 'hcp2' }];
      if (R.d >= 50) return [{ tone: 'warn', key: 'hcp', x: x }];
      return [{ tone: 'ok', key: 'under', x: x }];
    },
    jt: L({ over: 'Above the OSHA limit: a dose of {d} % (TWA {t} dBA) is more than 100 %. Feasible administrative or engineering controls are required, and hearing protection where they do not bring the exposure within Table G-16 (29 CFR 1910.95(b)(1)).', hcp2: 'The exposure is also above the 85 dBA action level, so a hearing conservation program is required as well (29 CFR 1910.95(c)(1)).', hcp: 'Hearing conservation program required: a dose of {d} % (TWA {t} dBA) is at or above 50 %, the 85 dBA action level of 29 CFR 1910.95(c)(1). Employees at this level who have no baseline audiogram yet, or who show a standard threshold shift, must wear hearing protectors (1910.95(i)(2)(ii)).', under: 'Below the action level: a dose of {d} % is under 50 % (an 8-hour TWA below 85 dBA).' },
          { over: 'Über dem OSHA-Grenzwert: Eine Dosis von {d} % (Mittelwert {t} dB(A)) liegt über 100 %. Machbare organisatorische oder technische Maßnahmen sind vorgeschrieben, Gehörschutz dort, wo sie die Exposition nicht unter Tabelle G-16 bringen (29 CFR 1910.95(b)(1)).', hcp2: 'Die Exposition liegt auch über der Auslöseschwelle von 85 dB(A); ein Gehörschutzprogramm ist ebenfalls vorgeschrieben (29 CFR 1910.95(c)(1)).', hcp: 'Gehörschutzprogramm vorgeschrieben: Eine Dosis von {d} % (Mittelwert {t} dB(A)) liegt bei oder über 50 %, der Auslöseschwelle von 85 dB(A) nach 29 CFR 1910.95(c)(1). Beschäftigte auf diesem Niveau ohne Ausgangsaudiogramm oder mit Hörschwellenverschiebung müssen Gehörschutz tragen (1910.95(i)(2)(ii)).', under: 'Unter der Auslöseschwelle: Eine Dosis von {d} % liegt unter 50 % (8-Stunden-Mittelwert unter 85 dB(A)).' }),
    how: L([
      `OSHA gives every sound level a reference duration T, the time that alone would make a 100 % dose: T = 8 / 2<sup>(L − 90)/5</sup> hours. That is 8 hours at 90 dBA, and the time halves for every 5 dB increase (the 5 dB exchange rate): 4 hours at 95 dBA, 16 hours at 85 dBA. The formula reproduces Table G-16a of Appendix A.`,
      `The dose adds up the time at each level as a fraction of its reference duration: D = 100 (C<sub>1</sub>/T<sub>1</sub> + C<sub>2</sub>/T<sub>2</sub> + …). Paragraph (d)(2)(i) of 1910.95 integrates sound levels from 80 to 130 dBA, so time below 80 dBA is listed but not counted.`,
      `The 8-hour TWA is the constant level that would give the same dose over 8 hours: TWA = 16.61 log<sub>10</sub>(D/100) + 90. 16.61 is 5 / log<sub>10</sub>2, the same 5 dB exchange rate written as a logarithm. Appendix A, Table A-1 lists the same conversion, for example 91 % → 89.3 dBA.`,
    ], [
      `Die OSHA ordnet jedem Pegel eine Bezugsdauer T zu, die allein eine Dosis von 100 % ergibt: T = 8 / 2<sup>(L − 90)/5</sup> Stunden. Das sind 8 Stunden bei 90 dB(A); je 5 dB mehr halbiert sich die Zeit (Halbierungsparameter 5 dB): 4 Stunden bei 95 dB(A), 16 Stunden bei 85 dB(A). Die Formel ergibt die Tabelle G-16a aus Anhang A.`,
      `Die Dosis summiert die Zeit bei jedem Pegel als Anteil seiner Bezugsdauer: D = 100 (C<sub>1</sub>/T<sub>1</sub> + C<sub>2</sub>/T<sub>2</sub> + …). Nach Absatz (d)(2)(i) von 1910.95 werden Pegel von 80 bis 130 dB(A) erfasst; Zeit unter 80 dB(A) wird angezeigt, aber nicht gezählt.`,
      `Der 8-Stunden-Mittelwert ist der konstante Pegel, der in 8 Stunden dieselbe Dosis ergibt: TWA = 16,61 log<sub>10</sub>(D/100) + 90. 16,61 ist 5 / log<sub>10</sub>2. In der EU und in Deutschland (LärmVibrationsArbSchV) gilt dagegen der Halbierungsparameter 3 dB mit dem Tages-Lärmexpositionspegel L<sub>EX,8h</sub>; dieser Rechner bildet nur die OSHA-Regel ab.`,
    ]),
    example: { inputs: {}, text: L(
      `4 hours at 92 dBA and 4 hours at 85 dBA: T<sub>1</sub> = 8 / 2<sup>0.4</sup> = 6.06 h and T<sub>2</sub> = 16 h, so D = 100 × (4 / 6.06 + 4 / 16) = {d} and TWA = 16.61 log<sub>10</sub>(0.91) + 90 = {twa}. That is above the 85 dBA action level and below the 90 dBA limit.`,
      `4 Stunden bei 92 dB(A) und 4 Stunden bei 85 dB(A): T<sub>1</sub> = 8 / 2<sup>0,4</sup> = 6,06 h und T<sub>2</sub> = 16 h, also D = 100 × (4 / 6,06 + 4 / 16) = {d} und TWA = 16,61 log<sub>10</sub>(0,91) + 90 = {twa}. Das liegt über dem Auslösewert 85 dB(A) und unter dem Grenzwert 90 dB(A).`) },
    mistakes: L([
      `Enter A-weighted levels measured with slow response, as 1910.95 specifies.`,
      `The dose ignores hearing protection: OSHA computes exposure without regard to the attenuation of protectors (1910.95(c)(1)).`,
      `For a shift longer than 8 hours, enter all of it. The TWA is still normalised to 8 hours, so a long shift at a constant level gives a TWA above the measured level.`,
      `A dose over 100 % exceeds the OSHA permissible exposure; 50 % or more (TWA 85 dBA) requires a hearing conservation programme.`,
    ], [
      `A-bewertete Pegel mit Zeitbewertung „slow“ eingeben, wie 1910.95 vorschreibt.`,
      `Die Dosis berücksichtigt keinen Gehörschutz: Die OSHA berechnet die Belastung ohne Dämmwirkung (1910.95(c)(1)).`,
      `Bei Schichten über 8 Stunden alle Stunden eingeben. Der Mittelwert bleibt auf 8 Stunden bezogen; eine lange Schicht bei konstantem Pegel ergibt daher einen Mittelwert über dem Messwert.`,
      `Eine Dosis über 100 % überschreitet den OSHA-Grenzwert; ab 50 % (85 dB(A)) ist ein Gehörschutzprogramm erforderlich.`,
    ]),
    faq: L([
      { q: 'How do I convert noise dose to TWA?', a: 'TWA = 16.61 × log₁₀(D / 100) + 90, with D in percent (OSHA 1910.95 Appendix A). A 50 % dose is 85 dBA, 100 % is 90 dBA, 200 % is 95 dBA.' },
      { q: 'What is the OSHA exchange rate?', a: 'OSHA uses a 5 dB exchange rate: each 5 dB increase halves the allowed time. NIOSH and EU rules use 3 dB, which gives higher doses for the same exposure.' },
      { q: 'What does a 100 % noise dose mean?', a: 'It is the OSHA permissible exposure: the equivalent of 8 hours at 90 dBA. Above 100 % the exposure exceeds the limit and engineering or administrative controls are required.' },
    ], [
      { q: 'Wie rechne ich die Lärmdosis in einen Mittelwert um?', a: 'TWA = 16,61 × log₁₀(D / 100) + 90, D in Prozent (OSHA 1910.95, Anhang A). 50 % entsprechen 85 dB(A), 100 % 90 dB(A), 200 % 95 dB(A).' },
      { q: 'Welchen Halbierungsparameter verwendet die OSHA?', a: '5 dB: Je 5 dB mehr halbiert sich die zulässige Zeit. NIOSH und das EU-Recht verwenden 3 dB, was bei gleicher Belastung höhere Dosen ergibt.' },
      { q: 'Was bedeutet eine Lärmdosis von 100 %?', a: 'Den OSHA-Grenzwert: das Äquivalent von 8 Stunden bei 90 dB(A). Darüber ist der Grenzwert überschritten, und technische oder organisatorische Maßnahmen sind erforderlich.' },
    ]),
    sources: [
      { t: 'eCFR, 29 CFR 1910.95 Occupational noise exposure: (b)(1), (c)(1), (d)(2)(i), (i)(2)(ii), Table G-16, Appendix A (Table G-16a, Table A-1)', u: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-G/section-1910.95' },
    ],
    related: ['db', 'twa', 'pres', 'ach'],
  },
  {
    id: 'iso',
    modified: '2026-12-22',
    verified: '2026-12-10', updated: '2026-12-22',
    slug: L('isokinetic-sampling-rate-calculator', 'isokinetische-probenahme-rechner'),
    nav: L('Isokinetic sampling % (Method 5)', 'Isokinetik in % (Methode 5)'),
    short: L('Percent isokinetic sampling I from the run data of a particulate test, with EPA Method 5 equation 5-7 and the 90 to 110 % acceptance range.',
             'Isokinetik I in Prozent aus den Messdaten einer Staubmessung, mit Gleichung 5-7 der EPA-Methode 5 und dem Gültigkeitsbereich 90 bis 110 %.'),
    title: L('Percent Isokinetic Calculator – EPA Method 5 (%I)', 'Isokinetik-Rechner – Prozent Isokinetik nach EPA-Methode 5 (%I)'),
    h1: L('Percent isokinetic calculator (EPA Method 5)', 'Isokinetik-Rechner (EPA-Methode 5, %I)'),
    desc: L('Calculate percent isokinetic (%I) from nozzle diameter, stack velocity, sample volume and moisture, per EPA Method 5. Pass range 90–110 %, worked example.',
            'Prozent Isokinetik (%I) aus Probevolumen, Zählerdaten, Kondensat, Messdauer, Abgasgeschwindigkeit und Düsengröße berechnen. EPA-Methode 5, Gl. 5-7; gültig 90 bis 110 %.'),
    lead: L('In a particulate test the sampling nozzle must draw gas at the same speed as the gas moves in the stack, otherwise the dust it collects is not representative. Method 5 checks this after the run with the percent isokinetic variation, I. A run is acceptable when I is between 90 and 110 percent. Enter the run totals from your data sheet in US units.',
            'Bei einer Staubmessung muss die Entnahmesonde das Gas mit derselben Geschwindigkeit ansaugen, mit der es im Kamin strömt, sonst ist der gesammelte Staub nicht repräsentativ. Die Methode 5 prüft das nach der Messung mit der isokinetischen Abweichung I in Prozent. Ein Lauf gilt als gültig, wenn I zwischen 90 und 110 Prozent liegt. Die Summenwerte des Messprotokolls in US-Einheiten eingeben.'),
    fields: [
      { id: 'vm', type: 'number', def: 75, label: L('Dry gas meter volume Vm, dcf', 'Gaszählervolumen Vm, dcf') },
      { id: 'y', type: 'number', def: 0.995, label: L('Meter calibration factor Y', 'Kalibrierfaktor des Gaszählers Y') },
      { id: 'dh', type: 'number', def: 1.8, label: L('Average orifice pressure drop ΔH, in. H₂O', 'Mittlerer Blendendruckabfall ΔH, in. H₂O') },
      { id: 'pbar', type: 'number', def: 29.92, label: L('Barometric pressure, in. Hg', 'Luftdruck, in. Hg') },
      { id: 'tm', type: 'number', def: 85, label: L('Average meter temperature, °F', 'Mittlere Gaszählertemperatur, °F') },
      { id: 'vlc', type: 'number', def: 120, label: L('Liquid collected in impingers and silica gel, Vlc, ml (g)', 'In Impingern und Silicagel gesammelte Flüssigkeit, Vlc, ml (g)') },
      { id: 'theta', type: 'number', def: 120, label: L('Total sampling time θ, min', 'Gesamte Messdauer θ, min') },
      { id: 'ts', type: 'number', def: 300, label: L('Average stack temperature, °F', 'Mittlere Abgastemperatur, °F') },
      { id: 'vs', type: 'number', def: 48.5, label: L('Stack gas velocity vs, ft/s', 'Abgasgeschwindigkeit vs, ft/s') },
      { id: 'ps', type: 'number', def: 29.88, label: L('Absolute stack pressure Ps, in. Hg', 'Absoluter Druck im Kamin Ps, in. Hg') },
      { id: 'dn', type: 'number', def: 0.25, label: L('Nozzle inside diameter, in.', 'Düseninnendurchmesser, in.') },
    ],
    rows: { i: L('Isokinetic variation I', 'Isokinetische Abweichung I'), vms: L('Dry sample volume Vm(std)', 'Trockenes Probevolumen Vm(std)'), vws: L('Water vapour Vw(std)', 'Wasserdampf Vw(std)'), b: L('Moisture Bws', 'Feuchte Bws') },
    compute: function (v, F) {
      var k = ['vm', 'y', 'dh', 'pbar', 'tm', 'vlc', 'theta', 'ts', 'vs', 'ps', 'dn'];
      for (var i = 0; i < k.length; i++) if (v[k[i]] === null) return null;
      if (v.vm <= 0 || v.y <= 0 || v.pbar <= 0 || v.vlc < 0 || v.theta <= 0 || v.vs <= 0 || v.ps <= 0 || v.dn <= 0 || v.tm <= -460 || v.ts <= -460) return null;
      var Tm = v.tm + 460, Ts = v.ts + 460, pm = v.pbar + v.dh / 13.6;
      var an = Math.PI * Math.pow(v.dn / 12, 2) / 4;
      var vms = 17.64 * v.y * v.vm * pm / Tm, vws = 0.04706 * v.vlc;
      var I = 100 * Ts * (0.002669 * v.vlc + (v.vm * v.y / Tm) * pm) / (60 * v.theta * v.vs * v.ps * an);
      return [
        { k: 'i', v: F(I, 2), u: '%', n: I },
        { k: 'vms', v: F(vms, 3), u: 'dscf', minor: true },
        { k: 'vws', v: F(vws, 3), u: 'scf', minor: true },
        { k: 'b', v: F(100 * vws / (vws + vms), 2), u: '%', minor: true },
      ];
    },
    judge: function (v, R, F) {
      var I = R.i;
      if (I === undefined) return null;
      var x = { i: F(I, 2) };
      var out = [I >= 90 && I <= 110 ? { tone: 'ok', key: 'pass', x: x } : { tone: 'bad', key: I < 90 ? 'low' : 'high', x: x }];
      out.push({ tone: 'info', key: 'leak' });
      return out;
    },
    jt: L({ pass: 'Acceptable run: I = {i} % is inside the 90 to 110 % range of Method 5, section 12.11.3.', low: 'Not acceptable as it stands: I = {i} % is below 90 %. Method 5 (section 12.11.3) accepts a run only between 90 and 110 %, so plan a repeat run. The Administrator may accept it only if the particulate result is low in comparison to the standard.', high: 'Not acceptable as it stands: I = {i} % is above 110 %. Method 5 (section 12.11.3) accepts a run only between 90 and 110 %, so plan a repeat run. The Administrator may accept it only if the particulate result is low in comparison to the standard.', leak: 'Before you report the run, check that the post-test leak rate was no more than 0.020 cfm or 4 % of the average sampling rate, whichever is less (Method 5, section 8.4.4).' },
          { pass: 'Gültiger Lauf: I = {i} % liegt im Bereich von 90 bis 110 % nach Methode 5, Abschnitt 12.11.3.', low: 'So nicht gültig: I = {i} % liegt unter 90 %. Methode 5 (Abschnitt 12.11.3) erkennt einen Lauf nur zwischen 90 und 110 % an, also einen Wiederholungslauf einplanen. Die Behörde kann ihn nur anerkennen, wenn das Staubergebnis im Vergleich zum Grenzwert niedrig ist.', high: 'So nicht gültig: I = {i} % liegt über 110 %. Methode 5 (Abschnitt 12.11.3) erkennt einen Lauf nur zwischen 90 und 110 % an, also einen Wiederholungslauf einplanen. Die Behörde kann ihn nur anerkennen, wenn das Staubergebnis im Vergleich zum Grenzwert niedrig ist.', leak: 'Vor dem Bericht prüfen, ob die Leckrate nach der Messung höchstens 0,020 cfm oder 4 % der mittleren Absaugrate betrug, je nachdem, welcher Wert kleiner ist (Methode 5, Abschnitt 8.4.4).' }),
    how: L([
      `Isokinetic means the nozzle takes in gas at the stack velocity. Equation 5-7 compares what the sampling train actually drew, the metered dry gas plus the water vapour from the condensate, with what an isokinetic nozzle of that size would have drawn in the same time at the stack velocity. 100 % is a perfect match.`,
      `The sample leaves the stack at stack temperature T<sub>s</sub> and enters the meter at meter temperature T<sub>m</sub>, so the metered volume is scaled by T<sub>s</sub> / T<sub>m</sub>. The meter volume is also corrected with the calibration factor Y and the pressure at the meter, P<sub>bar</sub> + ΔH / 13.6. The constant 0.002669 turns the condensate volume into the equivalent gas volume at the same conditions.`,
      `Method 5 accepts a run when 90 % ≤ I ≤ 110 %. Outside that range the run is normally repeated, although the regulator may accept a run whose particulate result is low compared with the limit. The velocity must be the average from the same run, calculated with Method 2 (see the stack gas velocity calculator).`,
    ], [
      `Isokinetisch heißt, dass die Düse das Gas mit der Kamingeschwindigkeit ansaugt. Gleichung 5-7 vergleicht, was die Probenahmeeinrichtung tatsächlich gezogen hat – das gemessene trockene Gas plus der Wasserdampf aus dem Kondensat –, mit dem, was eine isokinetische Düse dieser Größe in derselben Zeit bei der Kamingeschwindigkeit gezogen hätte. 100 % bedeutet vollständige Übereinstimmung.`,
      `Die Probe verlässt den Kamin bei der Abgastemperatur T<sub>s</sub> und tritt bei der Zählertemperatur T<sub>m</sub> in den Zähler ein; das gemessene Volumen wird daher mit T<sub>s</sub> / T<sub>m</sub> umgerechnet. Zusätzlich wird es mit dem Kalibrierfaktor Y und dem Druck am Zähler, P<sub>bar</sub> + ΔH / 13,6, korrigiert. Die Konstante 0,002669 rechnet das Kondensatvolumen in das entsprechende Gasvolumen um.`,
      `Die Methode 5 akzeptiert einen Lauf bei 90 % ≤ I ≤ 110 %. Außerhalb wird der Lauf in der Regel wiederholt; die Behörde kann einen Lauf akzeptieren, dessen Staubergebnis im Vergleich zum Grenzwert niedrig ist. Die Geschwindigkeit muss der Mittelwert desselben Laufs nach Methode 2 sein (siehe Rechner für die Abgasgeschwindigkeit). In Deutschland gilt für die isokinetische Entnahme DIN EN 13284-1; die Prüfung dort wird anders formuliert.`,
    ]),
    example: { inputs: {}, text: L(
      `75 dcf through a meter with Y = 0.995, ΔH = 1.8 in. H₂O, 29.92 in. Hg and 85 °F, 120 ml of condensate, a 120 min run, 300 °F and 48.5 ft/s in the stack at 29.88 in. Hg, and a 0.25 in. nozzle (A<sub>n</sub> = 0.000341 ft²): I = {i}. The run is within 90 to 110 %. The meter volume corrected to standard conditions is {vms} and the stack moisture is {b}.`,
      `75 dcf über einen Zähler mit Y = 0,995, ΔH = 1,8 in. H₂O, 29,92 in. Hg und 85 °F, 120 ml Kondensat, 120 min Messdauer, 300 °F und 48,5 ft/s im Kamin bei 29,88 in. Hg und eine Düse von 0,25 Zoll (A<sub>n</sub> = 0,000341 ft²): I = {i}. Der Lauf liegt im Bereich 90 bis 110 %. Das auf Standardbedingungen umgerechnete Zählervolumen beträgt {vms}, die Abgasfeuchte {b}.`) },
    mistakes: L([
      `Use the average stack temperature and the stack velocity from the same run. A velocity from an earlier traverse changes I directly.`,
      `The nozzle diameter is the measured inside diameter, not the nominal size. It enters I squared.`,
      `Vlc is the total liquid gained in the impingers plus the silica gel gain, in ml (1 g of gain counts as 1 ml).`,
      `Meter temperature is the average at the meter, not the stack temperature.`,
      `If a post-test leak check failed the allowed rate, correct the meter volume as described in Method 5 section 12.3 before using this result.`,
    ], [
      `Mittlere Abgastemperatur und Abgasgeschwindigkeit desselben Laufs verwenden. Eine Geschwindigkeit aus einer früheren Netzmessung verändert I direkt.`,
      `Als Düsendurchmesser den gemessenen Innendurchmesser verwenden, nicht die Nenngröße. Er geht quadratisch in I ein.`,
      `Vlc ist die gesamte Flüssigkeitszunahme in den Impingern plus die Gewichtszunahme des Silicagels, in ml (1 g zählt als 1 ml).`,
      `Als Zählertemperatur den Mittelwert am Zähler verwenden, nicht die Abgastemperatur.`,
      `Hat die Dichtheitsprüfung nach der Messung die zulässige Leckrate überschritten, vor der Nutzung dieses Ergebnisses das Zählervolumen nach Methode 5, Abschnitt 12.3, korrigieren.`,
    ]),
    faq: L([
      { q: 'What is an acceptable isokinetic percentage?', a: 'Method 5 accepts a run when I is between 90 and 110 percent (section 12.11.3). Outside that range the run is normally rejected and repeated.' },
      { q: 'What happens if sampling is not isokinetic?', a: 'If the nozzle draws gas slower than the stack velocity, too many large particles enter and the result is biased high; if it draws faster, large particles are under-sampled and the result is biased low.' },
      { q: 'What is the isokinetic equation in Method 5?', a: 'I = 100 T<sub>s</sub> [K<sub>4</sub> V<sub>lc</sub> + (V<sub>m</sub> Y / T<sub>m</sub>)(P<sub>bar</sub> + ΔH / 13.6)] / (60 θ v<sub>s</sub> P<sub>s</sub> A<sub>n</sub>), with K<sub>4</sub> = 0.002669 in US units (Eq. 5-7).' },
    ], [
      { q: 'Welcher isokinetische Wert ist zulässig?', a: 'Die Methode 5 akzeptiert einen Lauf bei I zwischen 90 und 110 Prozent (Abschnitt 12.11.3). Außerhalb wird der Lauf normalerweise verworfen und wiederholt.' },
      { q: 'Was passiert bei nicht isokinetischer Probenahme?', a: 'Saugt die Düse langsamer als die Kamingeschwindigkeit, gelangen zu viele große Partikel hinein, und das Ergebnis ist zu hoch; saugt sie schneller, werden große Partikel unterrepräsentiert und das Ergebnis ist zu niedrig.' },
      { q: 'Wie lautet die Isokinetik-Gleichung der Methode 5?', a: 'I = 100 T<sub>s</sub> [K<sub>4</sub> V<sub>lc</sub> + (V<sub>m</sub> Y / T<sub>m</sub>)(P<sub>bar</sub> + ΔH / 13,6)] / (60 θ v<sub>s</sub> P<sub>s</sub> A<sub>n</sub>), mit K<sub>4</sub> = 0,002669 in US-Einheiten (Gl. 5-7).' },
    ]),
    sources: [
      { t: 'US EPA, Method 5 (40 CFR Part 60, Appendix A-3): sections 8.4.4, 12.1, 12.3, 12.11, 12.11.3, Eq. 5-1, 5-2, 5-7, K1, K2, K4', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_5.pdf' },
      { t: 'eCFR, 40 CFR Part 60, Appendix A-3 (official current text)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-60/appendix-Appendix%20A-3%20to%20Part%2060' },
    ],
    related: ['pmc', 'm2', 'm4', 'f19'],
  },
  {
    id: 'pmc',
    modified: '2026-12-22',
    verified: '2026-12-10', updated: '2026-12-22',
    slug: L('particulate-concentration-calculator', 'staubkonzentration-rechner'),
    nav: L('Particulate concentration (Method 5)', 'Staubkonzentration (Methode 5)'),
    short: L('Particulate concentration in gr/dscf and mg/dscm, and the mass rate in lb/h, from the filter catch and the dry sample volume, with EPA Method 5 equations 5-1 and 5-6.',
             'Staubkonzentration in gr/dscf und mg/dscm sowie Massenstrom in lb/h aus der Filtermasse und dem trockenen Probevolumen, mit den Gleichungen 5-1 und 5-6 der EPA-Methode 5.'),
    title: L('EPA Method 5 Particulate Calculator – gr/dscf, mg/dscm', 'Staubkonzentration-Rechner – EPA-Methode 5 gr/dscf, mg/dscm, lb/h'),
    h1: L('EPA Method 5 particulate concentration calculator', 'Staubkonzentration-Rechner (EPA-Methode 5)'),
    desc: L('Convert particulate mass and dry gas meter volume to gr/dscf, mg/dscm and lb/h per EPA Method 5. Formula, unit factors and worked example.',
            'Staubkonzentration im Abgas (gr/dscf, mg/dscm) und lb/h aus Filtermasse, Probevolumen und Zählerdaten berechnen. EPA-Methode 5, Gl. 5-1 und 5-6.'),
    lead: L('After a Method 5 run the filter and the probe wash are dried and weighed. The collected mass divided by the sample volume, corrected to standard dry conditions, is the particulate concentration. Multiplying by the dry flow from Method 2 gives the mass emission rate in pounds per hour.',
            'Nach einem Lauf nach Methode 5 werden Filter und Sondenspülung getrocknet und gewogen. Die gesammelte Masse geteilt durch das auf trockene Standardbedingungen umgerechnete Probevolumen ist die Staubkonzentration. Mit dem trockenen Volumenstrom nach Methode 2 ergibt sich der Massenstrom in Pfund je Stunde.'),
    fields: [
      { id: 'mn', type: 'number', def: 24, label: L('Total particulate catch mn (net of acetone blank), mg', 'Gesamte Staubmasse mn (nach Abzug des Acetonblindwerts), mg') },
      { id: 'vm', type: 'number', def: 75, label: L('Dry gas meter volume Vm, dcf', 'Gaszählervolumen Vm, dcf') },
      { id: 'y', type: 'number', def: 0.995, label: L('Meter calibration factor Y', 'Kalibrierfaktor des Gaszählers Y') },
      { id: 'dh', type: 'number', def: 1.8, label: L('Average orifice pressure drop ΔH, in. H₂O', 'Mittlerer Blendendruckabfall ΔH, in. H₂O') },
      { id: 'pbar', type: 'number', def: 29.92, label: L('Barometric pressure, in. Hg', 'Luftdruck, in. Hg') },
      { id: 'tm', type: 'number', def: 85, label: L('Average meter temperature, °F', 'Mittlere Gaszählertemperatur, °F') },
      { id: 'q', type: 'number', def: 22828, label: L('Dry stack flow Qsd, dscfm (optional, for lb/h)', 'Trockener Abgasvolumenstrom Qsd, dscfm (optional, für lb/h)') },
      { id: 'lim', type: 'number', def: '', label: L('Your limit (optional)', 'Ihr Grenzwert (optional)') },
      { id: 'limu', type: 'select', def: 'gr', label: L('Unit of the limit', 'Einheit des Grenzwerts'),
        options: [{ v: 'gr', t: L('gr/dscf', 'gr/dscf') }, { v: 'mg', t: L('mg/dscm', 'mg/dscm') }] },
    ],
    rows: { c: L('Concentration', 'Konzentration'), mg: L('Concentration', 'Konzentration'), lbh: L('Mass rate', 'Massenstrom'), vms: L('Dry sample volume Vm(std)', 'Trockenes Probevolumen Vm(std)') },
    compute: function (v, F) {
      if (v.mn === null || v.vm === null || v.y === null || v.dh === null || v.pbar === null || v.tm === null) return null;
      if (v.mn < 0 || v.vm <= 0 || v.y <= 0 || v.pbar <= 0 || v.tm <= -460) return null;
      var vms = 17.64 * v.y * v.vm * (v.pbar + v.dh / 13.6) / (v.tm + 460);
      var cs = 0.0154 * v.mn / vms;
      var out = [
        { k: 'c', v: F(cs, 5), u: 'gr/dscf', n: cs },
        { k: 'mg', v: F(cs * 2288.4, 2), u: 'mg/dscm', n: cs * 2288.4 },
      ];
      if (v.q !== null && v.q >= 0) out.push({ k: 'lbh', v: F(cs * v.q * 60 * 1.429e-4, 2), u: 'lb/h' });
      out.push({ k: 'vms', v: F(vms, 3), u: 'dscf', minor: true });
      return out;
    },
    judge: function (v, R, F) {
      if (R.c === undefined) return null;
      var out = [];
      if (v.lim !== null && v.lim > 0) {
        var mg = v.limu === 'mg', c = mg ? R.mg : R.c, r = c / v.lim;
        var x = { c: F(c, mg ? 2 : 5), l: F(v.lim, mg ? 2 : 5), u: mg ? 'mg/dscm' : 'gr/dscf', p: F(r * 100, 0) };
        out.push({ tone: r <= 1 ? 'ok' : 'bad', key: r <= 1 ? 'under' : 'over', x: x });
      } else out.push({ tone: 'info', key: 'nolim' });
      out.push({ tone: 'info', key: 'iso' });
      out.push({ tone: 'info', key: 'o2' });
      return out;
    },
    jt: L({ under: 'Below your limit: {c} {u} is {p} % of the limit of {l} {u}.', over: 'Above your limit: {c} {u} is {p} % of the limit of {l} {u}. Check the run data and the blank correction before you report an exceedance.', nolim: 'Enter the limit from your permit or standard, in gr/dscf or mg/dscm, to see whether this run is below it.', iso: 'The concentration only counts if the run was isokinetic within 90 to 110 % (Method 5, section 12.11.3). Check it with the percent isokinetic calculator.', o2: 'If your limit is stated at a reference O₂ or CO₂ content, correct the concentration with the oxygen correction calculator before you compare.' },
          { under: 'Unter Ihrem Grenzwert: {c} {u} sind {p} % des Grenzwerts von {l} {u}.', over: 'Über Ihrem Grenzwert: {c} {u} sind {p} % des Grenzwerts von {l} {u}. Vor einer Meldung Messdaten und Blindwertabzug prüfen.', nolim: 'Den Grenzwert aus Genehmigung oder Vorschrift in gr/dscf oder mg/dscm eingeben, um zu sehen, ob dieser Lauf darunter liegt.', iso: 'Die Konzentration zählt nur, wenn der Lauf mit 90 bis 110 % isokinetisch war (Methode 5, Abschnitt 12.11.3). Mit dem Rechner für die Isokinetik prüfen.', o2: 'Gilt Ihr Grenzwert bei einem Bezugs-O₂- oder -CO₂-Gehalt, die Konzentration vor dem Vergleich mit dem Rechner für den Sauerstoffbezug umrechnen.' }),
    how: L([
      `The dry gas meter reads gas at meter conditions, so Method 5 first corrects it to 68 °F and 29.92 in. Hg (Eq. 5-1): V<sub>m(std)</sub> = 17.64 × Y × V<sub>m</sub> × (P<sub>bar</sub> + ΔH / 13.6) / T<sub>m</sub>. The orifice pressure drop ΔH is added to the barometric pressure because the gas in the meter is slightly above atmospheric.`,
      `The concentration is the catch mass over that standard volume (Eq. 5-6): c<sub>s</sub> = 0.0154 × m<sub>n</sub> / V<sub>m(std)</sub> in grains per dry standard cubic foot. Method 5 lists the conversion 1 gr/ft³ = 2288.4 mg/m³, used for the mg/dscm line.`,
      `The mass rate multiplies the concentration by the dry flow rate from Method 2 and by 60 min/h, and converts grains to pounds with 1 gr = 1.429 × 10<sup>−4</sup> lb. The sample mass m<sub>n</sub> must already have the acetone blank subtracted; Method 5 limits that blank to 0.001 percent of the weight of acetone used.`,
    ], [
      `Der Gaszähler misst das Gas bei Zählerbedingungen; die Methode 5 rechnet es daher zunächst auf 68 °F und 29,92 in. Hg um (Gl. 5-1): V<sub>m(std)</sub> = 17,64 × Y × V<sub>m</sub> × (P<sub>bar</sub> + ΔH / 13,6) / T<sub>m</sub>. Der Blendendruckabfall ΔH wird zum Luftdruck addiert, weil das Gas im Zähler etwas über dem Atmosphärendruck liegt.`,
      `Die Konzentration ist die Staubmasse geteilt durch dieses Standardvolumen (Gl. 5-6): c<sub>s</sub> = 0,0154 × m<sub>n</sub> / V<sub>m(std)</sub> in Grains je trockenem Standardkubikfuß. Die Methode 5 nennt die Umrechnung 1 gr/ft³ = 2288,4 mg/m³, die für die Zeile in mg/dscm verwendet wird.`,
      `Der Massenstrom multipliziert die Konzentration mit dem trockenen Volumenstrom nach Methode 2 und mit 60 min/h und rechnet Grains mit 1 gr = 1,429 × 10<sup>−4</sup> lb in Pfund um. Von der Staubmasse m<sub>n</sub> muss der Acetonblindwert bereits abgezogen sein; die Methode 5 begrenzt ihn auf 0,001 Prozent der Acetonmasse. Beachten Sie: Das Volumen bezieht sich hier auf 20 °C (68 °F); deutsche Messberichte nach DIN EN 13284-1 beziehen sich auf 273,15 K.`,
    ]),
    example: { inputs: {}, text: L(
      `A run with 24 mg of particulate and 75 dcf through a meter with Y = 0.995, ΔH = 1.8 in. H₂O, 29.92 in. Hg and 85 °F: V<sub>m(std)</sub> = 17.64 × 0.995 × 75 × (29.92 + 1.8 / 13.6) / 545 = {vms}. c<sub>s</sub> = 0.0154 × 24 / 72.588 = {c}, which is {mg}. With a dry flow of 22,828 dscfm the mass rate is {lbh}.`,
      `Ein Lauf mit 24 mg Staub und 75 dcf über einen Zähler mit Y = 0,995, ΔH = 1,8 in. H₂O, 29,92 in. Hg und 85 °F: V<sub>m(std)</sub> = 17,64 × 0,995 × 75 × (29,92 + 1,8 / 13,6) / 545 = {vms}. c<sub>s</sub> = 0,0154 × 24 / 72,588 = {c}, also {mg}. Bei einem trockenen Volumenstrom von 22.828 dscfm beträgt der Massenstrom {lbh}.`) },
    mistakes: L([
      `Enter the catch after the acetone blank has been subtracted (Method 5 section 12.8).`,
      `The result is on a dry basis at 68 °F and 29.92 in. Hg. Limits stated at 0 °C, at a reference oxygen level or on a wet basis need a further conversion; see the oxygen correction and normal volume calculators.`,
      `The dry flow in dscfm must come from the same run (Method 2, or the stack velocity calculator on this site). Leave it blank if you only need the concentration.`,
      `Check the isokinetic variation of the run first; Method 5 results are valid only for 90 to 110 %.`,
    ], [
      `Die Staubmasse nach Abzug des Acetonblindwerts eingeben (Methode 5, Abschnitt 12.8).`,
      `Das Ergebnis gilt trocken bei 68 °F und 29,92 in. Hg. Grenzwerte bei 0 °C, bei einem Bezugs-Sauerstoffgehalt oder feucht erfordern eine weitere Umrechnung; siehe die Rechner für Sauerstoffbezug und Normvolumen.`,
      `Der trockene Volumenstrom in dscfm muss aus demselben Lauf stammen (Methode 2 oder der Rechner für die Abgasgeschwindigkeit auf dieser Seite). Das Feld leer lassen, wenn nur die Konzentration gebraucht wird.`,
      `Zuerst die isokinetische Abweichung des Laufs prüfen; Ergebnisse nach Methode 5 sind nur bei 90 bis 110 % gültig.`,
    ]),
    faq: L([
      { q: 'How do I calculate particulate concentration in gr/dscf?', a: 'Correct the meter volume to standard conditions with Eq. 5-1, then c<sub>s</sub> = 0.0154 × m<sub>n</sub> / V<sub>m(std)</sub>, with m<sub>n</sub> in mg and V<sub>m(std)</sub> in dscf (Eq. 5-6).' },
      { q: 'How do I convert gr/dscf to mg/dscm?', a: 'Multiply by 2288.4. Method 5 gives this factor in its table of conversion factors (1 gr/ft³ = 2288.4 mg/m³).' },
      { q: 'How do I get lb/h from gr/dscf?', a: 'Multiply the concentration in gr/dscf by the dry flow in dscfm and by 60, then convert grains to pounds with 1.429 × 10<sup>−4</sup> lb per grain.' },
    ], [
      { q: 'Wie berechne ich die Staubkonzentration in gr/dscf?', a: 'Das Zählervolumen mit Gl. 5-1 auf Standardbedingungen umrechnen, dann c<sub>s</sub> = 0,0154 × m<sub>n</sub> / V<sub>m(std)</sub>, mit m<sub>n</sub> in mg und V<sub>m(std)</sub> in dscf (Gl. 5-6).' },
      { q: 'Wie rechne ich gr/dscf in mg/dscm um?', a: 'Mit 2288,4 multiplizieren. Die Methode 5 nennt diesen Faktor in ihrer Tabelle der Umrechnungsfaktoren (1 gr/ft³ = 2288,4 mg/m³).' },
      { q: 'Wie komme ich von gr/dscf auf lb/h?', a: 'Die Konzentration in gr/dscf mit dem trockenen Volumenstrom in dscfm und mit 60 multiplizieren und Grains mit 1,429 × 10<sup>−4</sup> lb je Grain in Pfund umrechnen.' },
    ]),
    sources: [
      { t: 'US EPA, Method 5 (40 CFR Part 60, Appendix A-3): sections 12.3, 12.8, 12.9, 12.10, 12.11.3, Eq. 5-1, 5-6, K1, K3, conversion table', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_5.pdf' },
      { t: 'eCFR, 40 CFR Part 60, Appendix A-3 (official current text)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-60/appendix-Appendix%20A-3%20to%20Part%2060' },
    ],
    related: ['iso', 'm2', 'm4', 'rate', 'o2'],
  },

  // wd -----------------------------------------------------------------------
  {
    id: 'wd',
    modified: '2026-12-19',
    verified: '2026-12-11', updated: '2026-12-11',
    slug: L('wet-to-dry-concentration-calculator', 'feucht-trocken-umrechnen-rechner'),
    nav: L('Wet / dry basis', 'Feucht / trocken'),
    short: L('Convert a gas concentration and an oxygen reading between wet and dry basis using the moisture fraction of the flue gas.',
             'Gaskonzentration und Sauerstoffwert mit dem Feuchtegehalt des Abgases zwischen feuchter und trockener Basis umrechnen.'),
    title: L('Wet to Dry Basis Calculator – Flue Gas ppm and O₂', 'Feucht-trocken-Umrechnung – Abgaskonzentration und Sauerstoff'),
    h1: L('Wet to dry basis calculator (flue gas)', 'Feucht-trocken-Umrechnung für Abgaskonzentrationen'),
    desc: L('Convert flue gas ppm or O₂ between wet and dry basis using moisture Bws, as in EPA Method 19. Formula and worked example.',
            'Abgaskonzentration oder O₂-Wert mit dem Feuchtegehalt (Bws) zwischen feucht und trocken umrechnen. Beziehung nach US-EPA-Methode 19; mit Beispiel.'),
    lead: L('Some analysers measure the gas as it is in the stack (wet), others dry it first. Limits and reference oxygen corrections are normally stated for dry gas, so a wet reading has to be converted before you compare it. The only extra input is the moisture content of the gas.',
            'Manche Messgeräte messen das Gas, wie es im Kamin vorliegt (feucht), andere trocknen es zuerst. Grenzwerte und Sauerstoffbezug gelten meist für trockenes Gas; ein feuchter Messwert muss daher vor dem Vergleich umgerechnet werden. Zusätzlich wird nur der Feuchtegehalt des Gases gebraucht.'),
    fields: [
      { id: 'dir', type: 'select', def: 'toDry', span: true, label: L('Direction', 'Richtung'),
        options: [{ v: 'toDry', t: L('Measured wet → dry', 'Gemessen feucht → trocken') }, { v: 'toWet', t: L('Measured dry → wet', 'Gemessen trocken → feucht') }] },
      { id: 'c', type: 'number', def: 100, label: L('Concentration', 'Konzentration') },
      { id: 'bws', type: 'number', def: 12, label: L('Moisture Bws, vol-%', 'Feuchte Bws, Vol.-%') },
      { id: 'o2', type: 'number', def: 7, label: L('O₂ on the same basis, vol-% (optional)', 'O₂ auf derselben Basis, Vol.-% (optional)') },
      { id: 'unit', type: 'text', def: 'ppm', label: L('Unit label', 'Einheit (Beschriftung)') },
    ],
    rows: { c2: L('Converted concentration', 'Umgerechnete Konzentration'), o2c: L('Converted O₂', 'Umgerechneter O₂-Gehalt'), f: L('Factor', 'Faktor') },
    compute: function (v, F) {
      var c = v.c, b = v.bws;
      if (c === null || b === null || c < 0 || b < 0 || b >= 100) return null;
      var o = v.o2;
      if (o !== null && (o < 0 || o > 100)) return null;
      var w = 1 - b / 100, toDry = v.dir !== 'toWet';
      var f = toDry ? 1 / w : w;
      if (o !== null && o * f > 100) return null;
      var out = [{ k: 'c2', v: F(c * f, 3), u: v.unit || '' }];
      if (o !== null) out.push({ k: 'o2c', v: F(o * f, 2), u: 'vol-%' });
      out.push({ k: 'f', v: F(f, 4), u: '', minor: true });
      return out;
    },
    how: L([
      `Water vapour is part of the gas volume in the stack. When a sample is dried before it reaches the analyser, the water is removed and every other component takes up a larger share of what is left. A reading on a dry basis is therefore higher than the same gas measured wet. US EPA Method 19 writes this in Eq. 19-4 and Eq. 19-5, which combine a wet pollutant concentration with a dry oxygen reading and the other way round: they use the factor (1 − B<sub>ws</sub>) to move between the two bases.`,
      `The moisture fraction B<sub>ws</sub> is the volume of water vapour divided by the total wet gas volume. Enter it in percent. It comes from a moisture measurement such as Method 4 (see the stack moisture calculator) or from a continuous moisture analyser. A humidity figure from a weather station is not the same thing.`,
      `The oxygen reading changes in the same way as the concentration, so the optional O₂ field is converted with the same factor. After both values are on a dry basis you can apply the oxygen correction to the reference oxygen content (see the oxygen correction calculator).`,
    ], [
      `Wasserdampf gehört zum Gasvolumen im Kamin. Wird die Probe vor dem Messgerät getrocknet, fällt das Wasser weg und jede andere Komponente hat einen größeren Anteil am Rest. Ein trockener Messwert ist deshalb höher als derselbe Wert, feucht gemessen. Die US-EPA-Methode 19 schreibt das in Gl. 19-4 und Gl. 19-5 auf, die eine feuchte Schadstoffkonzentration mit einem trockenen Sauerstoffwert verbinden und umgekehrt: Sie verwenden den Faktor (1 − B<sub>ws</sub>), um zwischen beiden Bezügen zu wechseln.`,
      `Der Feuchteanteil B<sub>ws</sub> ist das Volumen des Wasserdampfs geteilt durch das gesamte feuchte Gasvolumen. Er wird in Prozent eingegeben und stammt aus einer Feuchtemessung, etwa nach Methode 4 (siehe Rechner für Abgasfeuchte), oder aus einem kontinuierlichen Feuchtemessgerät. Eine Luftfeuchte der Wetterstation ist etwas anderes.`,
      `Der Sauerstoffwert ändert sich auf dieselbe Weise wie die Konzentration; das optionale O₂-Feld wird deshalb mit demselben Faktor umgerechnet. Liegen beide Werte trocken vor, kann der Sauerstoffbezug auf den Bezugs-Sauerstoffgehalt angewendet werden (siehe Rechner für den Sauerstoffbezug).`,
    ]),
    example: { inputs: {}, text: L(
      `A wet reading of 100 ppm at 12 % moisture and 7 % O₂ (wet): the factor is 1 / (1 − 0.12) = {f}. The dry concentration is 100 / 0.88 = {c2}, and the dry oxygen is 7 / 0.88 = {o2c}.`,
      `Ein feuchter Messwert von 100 ppm bei 12 % Feuchte und 7 % O₂ (feucht): Der Faktor ist 1 / (1 − 0,12) = {f}. Die trockene Konzentration beträgt 100 / 0,88 = {c2}, der trockene Sauerstoffgehalt 7 / 0,88 = {o2c}.`) },
    mistakes: L([
      `Concentration and oxygen must be on the same basis before you apply the oxygen correction. Check how your analyser conditions the sample.`,
      `Moisture is a volume percentage of the gas (B<sub>ws</sub> × 100), not relative humidity and not a mass fraction.`,
      `The conversion applies to concentrations given as a volume fraction (ppm, vol-%). A mass concentration in mg/m³ has its own basis stated with the volume; do not convert it twice.`,
      `Do not use the moisture of the sample line after a cooler for this: B<sub>ws</sub> is the moisture of the gas in the stack.`,
    ], [
      `Konzentration und Sauerstoff müssen auf derselben Basis stehen, bevor der Sauerstoffbezug angewendet wird. Prüfen Sie, wie Ihr Messgerät die Probe aufbereitet.`,
      `Die Feuchte ist ein Volumenanteil des Gases (B<sub>ws</sub> × 100), keine relative Luftfeuchte und kein Massenanteil.`,
      `Die Umrechnung gilt für Konzentrationen als Volumenanteil (ppm, Vol.-%). Eine Massenkonzentration in mg/m³ hat ihre Basis beim Volumen angegeben; nicht doppelt umrechnen.`,
      `Nicht die Feuchte der Messgasleitung nach dem Kühler verwenden: B<sub>ws</sub> ist die Feuchte des Gases im Kamin.`,
    ]),
    faq: L([
      { q: 'How do I convert a wet concentration to dry?', a: 'Divide the wet value by (1 − B<sub>ws</sub>), where B<sub>ws</sub> is the moisture fraction of the gas. At 12 % moisture the dry value is 1 / 0.88 = 1.136 times the wet value.' },
      { q: 'How do I convert dry to wet?', a: 'Multiply the dry value by (1 − B<sub>ws</sub>). The wet value is always lower than the dry value for the same gas.' },
      { q: 'Does oxygen need the same correction?', a: 'Yes. A wet oxygen reading is converted to dry in the same way: O₂ dry = O₂ wet / (1 − B<sub>ws</sub>). Method 19 uses this in Eq. 19-5.' },
    ], [
      { q: 'Wie rechne ich eine feuchte Konzentration auf trocken um?', a: 'Den feuchten Wert durch (1 − B<sub>ws</sub>) teilen, wobei B<sub>ws</sub> der Feuchteanteil des Gases ist. Bei 12 % Feuchte ist der trockene Wert 1 / 0,88 = 1,136-mal so groß wie der feuchte.' },
      { q: 'Wie rechne ich von trocken auf feucht um?', a: 'Den trockenen Wert mit (1 − B<sub>ws</sub>) multiplizieren. Der feuchte Wert ist für dasselbe Gas immer kleiner als der trockene.' },
      { q: 'Muss der Sauerstoff genauso umgerechnet werden?', a: 'Ja. Ein feuchter Sauerstoffwert wird auf dieselbe Weise trocken umgerechnet: O₂ trocken = O₂ feucht / (1 − B<sub>ws</sub>). Die Methode 19 verwendet das in Gl. 19-5.' },
    ]),
    sources: [
      { t: 'US EPA, Method 19 (40 CFR Part 60, Appendix A-7): section 12.2, Eq. 19-3, 19-4, 19-5 (relations with 1 − Bws)', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_19.pdf' },
      { t: 'US EPA, Method 4: moisture content of stack gas (source of Bws)', u: 'https://www.epa.gov/sites/default/files/2017-08/documents/method_4_0.pdf' },
    ],
    related: ['o2', 'm4', 'norm', 'f19', 'm2'],
  },

  // mix ----------------------------------------------------------------------
  {
    id: 'mix',
    modified: '2026-12-22',
    verified: '2026-12-11', updated: '2026-12-22',
    slug: L('mixture-exposure-calculator', 'schadstoffgemisch-expositionsindex-rechner'),
    nav: L('Mixture exposure (ΣC/L)', 'Gemisch (ΣC/L)'),
    short: L('Combined exposure index for several substances with similar effects: the sum of each concentration divided by its limit.',
             'Kombinationsindex für mehrere Stoffe mit gleichartiger Wirkung: Summe aus Konzentration geteilt durch Grenzwert.'),
    title: L('OSHA Mixture Exposure Calculator (C1/L1 + C2/L2)', 'Gemisch-Rechner – Kombinierte Exposition Σ C/L'),
    h1: L('Mixture exposure calculator (OSHA 1910.1000(d))', 'Gemisch-Rechner für Stoffe mit gleichartiger Wirkung (ΣC/L)'),
    desc: L('Add exposures to several chemicals as Em = C1/L1 + C2/L2 + … per 29 CFR 1910.1000(d)(2). Em above 1 exceeds the limit. Worked example.',
            'Kombinierte Exposition gegenüber mehreren Stoffen mit additiver Wirkung: Σ C/L, wie in OSHA 29 CFR 1910.1000(d)(2). Überschritten, wenn der Wert über 1 liegt.'),
    lead: L('When a worker is exposed to several substances that act on the same organ, their effects are added. The OSHA rule for air contaminants asks for the sum of each concentration divided by its own limit, and the result must not exceed 1. Enter up to five substances; each concentration and its limit must use the same unit.',
            'Wirken mehrere Stoffe auf dasselbe Organ, addieren sich ihre Wirkungen. Die OSHA-Vorschrift für Luftschadstoffe verlangt die Summe aus Konzentration geteilt durch den jeweiligen Grenzwert; das Ergebnis darf 1 nicht überschreiten. Bis zu fünf Stoffe eingeben; Konzentration und Grenzwert eines Stoffes müssen dieselbe Einheit haben.'),
    fields: [
      { id: 'c1', type: 'number', def: 500, label: L('Substance 1, concentration C', 'Stoff 1, Konzentration C') },
      { id: 'l1', type: 'number', def: 1000, label: L('Substance 1, limit L', 'Stoff 1, Grenzwert L') },
      { id: 'c2', type: 'number', def: 45, label: L('Substance 2, concentration C', 'Stoff 2, Konzentration C') },
      { id: 'l2', type: 'number', def: 200, label: L('Substance 2, limit L', 'Stoff 2, Grenzwert L') },
      { id: 'c3', type: 'number', def: 40, label: L('Substance 3, concentration C', 'Stoff 3, Konzentration C') },
      { id: 'l3', type: 'number', def: 200, label: L('Substance 3, limit L', 'Stoff 3, Grenzwert L') },
      { id: 'c4', type: 'number', def: '', label: L('Substance 4, concentration C', 'Stoff 4, Konzentration C') },
      { id: 'l4', type: 'number', def: '', label: L('Substance 4, limit L', 'Stoff 4, Grenzwert L') },
      { id: 'c5', type: 'number', def: '', label: L('Substance 5, concentration C', 'Stoff 5, Konzentration C') },
      { id: 'l5', type: 'number', def: '', label: L('Substance 5, limit L', 'Stoff 5, Grenzwert L') },
    ],
    rows: { em: L('Combined exposure Em', 'Kombinierte Exposition Em'), pct: L('Share of the limit', 'Anteil am Grenzwert'), n: L('Substances counted', 'Berücksichtigte Stoffe'), top: L('Largest single share C/L', 'Größter Einzelanteil C/L') },
    compute: function (v, F) {
      var sum = 0, n = 0, top = 0;
      for (var i = 1; i <= 5; i++) {
        var c = v['c' + i], l = v['l' + i];
        if (c === null && l === null) continue;
        if (c === null || l === null || c < 0 || l <= 0) return null;
        n++; sum += c / l; if (c / l > top) top = c / l;
      }
      if (!n) return null;
      return [
        { k: 'em', v: F(sum, 3), u: '', n: sum },
        { k: 'pct', v: F(sum * 100, 1), u: '%' },
        { k: 'n', v: F(n, 0), u: '', minor: true, n: n },
        { k: 'top', v: F(top, 3), u: '', minor: true, n: top },
      ];
    },
    judge: function (v, R, F) {
      if (R.em === undefined) return null;
      var x = { em: F(R.em, 3), top: F(R.top, 3) };
      var out = [R.em > 1 ? { tone: 'bad', key: 'over', x: x } : { tone: 'ok', key: 'under', x: x }];
      if (R.n > 1) out.push({ tone: 'info', key: 'top', x: x });
      return out;
    },
    jt: L({ over: 'Above the limit: Em = {em}. Under 29 CFR 1910.1000(d)(2)(i) the equivalent exposure of the mixture may not exceed 1.', under: 'Within the limit: Em = {em} does not exceed 1 (29 CFR 1910.1000(d)(2)(i)).', top: 'The largest single share is {top} of Em = {em}, so that substance moves the total most.' },
          { over: 'Über dem Grenzwert: Em = {em}. Nach 29 CFR 1910.1000(d)(2)(i) darf die Summenexposition des Gemischs 1 nicht überschreiten.', under: 'Innerhalb des Grenzwerts: Em = {em} überschreitet 1 nicht (29 CFR 1910.1000(d)(2)(i)).', top: 'Der größte Einzelanteil beträgt {top} von Em = {em}; dieser Stoff bestimmt die Summe am stärksten.' }),
    how: L([
      `The rule is written for substances whose effects on the body are additive, for example solvents that all irritate the airways or all act on the central nervous system. For each substance the measured concentration is divided by its limit, which gives the fraction of that substance's allowance that is used. The fractions are added, and the mixture is within the limit when the sum does not exceed unity (29 CFR 1910.1000(d)(2)(i)).`,
      `Concentration and limit must be in the same unit and refer to the same averaging time, for example both as 8-hour TWA in ppm. You can mix units between substances, because each fraction is dimensionless. If the effects are not additive, the sum has no meaning. For substances that act on different organs, each is judged on its own.`,
      `The standard itself says that the equation applies unless the Secretary of Labor has determined that the combined effect is not additive. The calculator does not decide which substances belong together; that comes from the toxicological data in the safety data sheets or the regulation.`,
    ], [
      `Die Regel gilt für Stoffe, deren Wirkungen auf den Körper additiv sind, zum Beispiel Lösemittel, die alle die Atemwege reizen oder alle auf das zentrale Nervensystem wirken. Für jeden Stoff wird die gemessene Konzentration durch seinen Grenzwert geteilt; das ergibt den ausgeschöpften Anteil seines Spielraums. Die Anteile werden addiert, und das Gemisch liegt im Grenzwert, wenn die Summe 1 nicht überschreitet (29 CFR 1910.1000(d)(2)(i)).`,
      `Konzentration und Grenzwert müssen dieselbe Einheit und denselben Mittelungszeitraum haben, zum Beispiel beide als 8-Stunden-Mittelwert in ppm. Zwischen den Stoffen dürfen die Einheiten verschieden sein, weil jeder Anteil dimensionslos ist. Sind die Wirkungen nicht additiv, hat die Summe keine Bedeutung. Stoffe, die auf verschiedene Organe wirken, werden einzeln beurteilt.`,
      `Die Norm selbst nennt die Gleichung anwendbar, sofern nicht festgestellt wurde, dass die Wirkungen nicht additiv sind. Der Rechner entscheidet nicht, welche Stoffe zusammengehören; das ergibt sich aus den toxikologischen Daten in den Sicherheitsdatenblättern oder der Vorschrift.`,
    ]),
    example: { inputs: {}, text: L(
      `The OSHA standard gives this example: substance B at 500 ppm with a limit of 1000 ppm, substance C at 45 ppm with a limit of 200 ppm, and substance D at 40 ppm with a limit of 200 ppm. E<sub>m</sub> = 0.500 + 0.225 + 0.200 = {em}. This is below 1, so the exposure is within the limit.`,
      `Die OSHA-Norm nennt dieses Beispiel: Stoff B mit 500 ppm bei einem Grenzwert von 1000 ppm, Stoff C mit 45 ppm bei 200 ppm und Stoff D mit 40 ppm bei 200 ppm. E<sub>m</sub> = 0,500 + 0,225 + 0,200 = {em}. Das liegt unter 1, die Exposition hält den Grenzwert ein.`) },
    mistakes: L([
      `Use the limit for the same averaging period as the concentration. Do not divide a short-term value by an 8-hour limit.`,
      `A result close to 1 is not a safe margin when the individual measurements are uncertain; consider the measurement uncertainty.`,
      `Leave unused rows empty. A concentration without a limit, or a limit of zero, is rejected.`,
      `Do not add substances with different target organs unless the regulation tells you to.`,
    ], [
      `Den Grenzwert für denselben Mittelungszeitraum wie die Konzentration verwenden. Einen Kurzzeitwert nicht durch einen 8-Stunden-Grenzwert teilen.`,
      `Ein Ergebnis nahe 1 ist bei unsicheren Einzelmessungen keine sichere Reserve; die Messunsicherheit berücksichtigen.`,
      `Nicht benutzte Zeilen leer lassen. Eine Konzentration ohne Grenzwert oder ein Grenzwert von null wird abgelehnt.`,
      `Stoffe mit unterschiedlichen Zielorganen nicht addieren, außer die Vorschrift verlangt es.`,
    ]),
    faq: L([
      { q: 'What does a mixture index above 1 mean?', a: 'The combined exposure exceeds the limit for the mixture, even if each single substance is below its own limit.' },
      { q: 'Which substances can I add together?', a: 'Those whose effects on the same organ system are additive, as stated in the safety data sheets or the regulation. The sum is not meaningful for substances with different effects.' },
      { q: 'Can I use different units for different substances?', a: 'Yes, as long as each concentration and its own limit use the same unit. Each C/L ratio is dimensionless.' },
    ], [
      { q: 'Was bedeutet ein Gemischindex über 1?', a: 'Die kombinierte Exposition überschreitet den Grenzwert für das Gemisch, auch wenn jeder Einzelstoff unter seinem eigenen Grenzwert liegt.' },
      { q: 'Welche Stoffe darf ich addieren?', a: 'Solche, deren Wirkungen auf dasselbe Organsystem additiv sind, wie im Sicherheitsdatenblatt oder in der Vorschrift angegeben. Für Stoffe mit verschiedener Wirkung ist die Summe nicht aussagekräftig.' },
      { q: 'Dürfen die Stoffe verschiedene Einheiten haben?', a: 'Ja, solange Konzentration und zugehöriger Grenzwert dieselbe Einheit haben. Jeder Quotient C/L ist dimensionslos.' },
    ]),
    sources: [
      { t: 'eCFR, 29 CFR 1910.1000(d)(2): mixtures, Eq. Em = (C1/L1 + C2/L2 + … Cn/Ln) and worked example', u: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-Z/section-1910.1000' },
    ],
    related: ['twa', 'ndose', 'gas', 'ach', 'lel'],
  },

  // sat ----------------------------------------------------------------------
  {
    id: 'sat',
    modified: '2026-12-22',
    verified: '2026-12-12', updated: '2026-12-22',
    slug: L('saturated-vapor-concentration-calculator', 'saettigungskonzentration-dampfdruck-rechner'),
    nav: L('Saturated vapor (ppm)', 'Sättigung aus Dampfdruck'),
    short: L('Highest vapor concentration above a pure liquid, in ppm and vol-%, from its vapor pressure, compared with the LEL and an exposure limit.',
             'Höchste Dampfkonzentration über einer reinen Flüssigkeit in ppm und Vol.-% aus dem Dampfdruck, im Vergleich mit UEG und Grenzwert.'),
    title: L('Vapor Pressure to ppm Calculator – Saturated Vapor', 'Sättigungskonzentration aus Dampfdruck berechnen – Rechner in ppm'),
    h1: L('Saturated vapor concentration calculator (vapor pressure to ppm)', 'Sättigungskonzentration aus dem Dampfdruck'),
    desc: L('Turn vapor pressure into saturated vapor concentration in ppm (Dalton’s law) and compare it with the LEL and an exposure limit.',
            'Höchstkonzentration eines Dampfes in Luft über einer Flüssigkeit aus dem Dampfdruck: ppm = p_Dampf / p_gesamt × 10⁶. Vergleich mit UEG und Grenzwert; Toluol-Beispiel.'),
    lead: L('Air above a pure liquid in a closed space can hold only as much vapor as the liquid\'s vapor pressure allows. That saturation concentration is the upper bound for what you can measure in the headspace of a tank, drum or open container at that temperature, and it shows at a glance whether the vapor can reach the flammable range or exceed an exposure limit.',
            'Luft über einer reinen Flüssigkeit in einem geschlossenen Raum kann nur so viel Dampf aufnehmen, wie der Dampfdruck der Flüssigkeit zulässt. Diese Sättigungskonzentration ist die Obergrenze für das, was im Gasraum eines Tanks, Fasses oder offenen Behälters bei dieser Temperatur zu messen ist. Sie zeigt auf einen Blick, ob der Dampf den Explosionsbereich erreichen oder einen Grenzwert überschreiten kann.'),
    fields: [
      { id: 'unit', type: 'select', def: 'mmHg', span: true, label: L('Pressure unit', 'Druckeinheit'),
        options: [{ v: 'mmHg', t: L('mmHg', 'mmHg') }, { v: 'kPa', t: L('kPa', 'kPa') }] },
      { id: 'pv', type: 'number', def: 21, label: L('Vapor pressure of the liquid', 'Dampfdruck der Flüssigkeit') },
      { id: 'pt', type: 'number', def: '', label: L('Total pressure (empty = 1 atm)', 'Gesamtdruck (leer = 1 atm)') },
      { id: 'lel', type: 'number', def: 1.1, label: L('LEL, vol-% (optional)', 'UEG, Vol.-% (optional)') },
      { id: 'lim', type: 'number', def: 100, label: L('Exposure limit, ppm (optional)', 'Grenzwert, ppm (optional)') },
    ],
    rows: { ppm: L('Saturation concentration', 'Sättigungskonzentration'), pct: L('Saturation concentration', 'Sättigungskonzentration'),
            xlel: L('Multiple of the LEL', 'Vielfaches der UEG'), xlim: L('Multiple of the exposure limit', 'Vielfaches des Grenzwerts') },
    compute: function (v, F) {
      var pv = v.pv, pt = v.pt, atm = v.unit === 'kPa' ? 101.325 : 760;
      if (pt === null) pt = atm;
      if (pv === null || pv < 0 || pt <= 0 || pv > pt) return null;
      var f = pv / pt;
      var out = [{ k: 'ppm', v: F(f * 1e6, 0), u: 'ppm' }, { k: 'pct', v: F(f * 100, 2), u: 'vol-%' }];
      if (v.lel !== null && v.lel > 0 && v.lel < 100) out.push({ k: 'xlel', v: F(f * 100 / v.lel, 2), u: '', minor: true, n: f * 100 / v.lel });
      if (v.lim !== null && v.lim > 0) out.push({ k: 'xlim', v: F(f * 1e6 / v.lim, 1), u: '', minor: true, n: f * 1e6 / v.lim });
      return out;
    },
    judge: function (v, R, F) {
      var out = [];
      if (R.xlel !== undefined) {
        var x = { x: F(R.xlel, 2), p: F(R.xlel * 100, 0) };
        out.push(R.xlel >= 1 ? { tone: 'bad', key: 'flam', x: x } : R.xlel > 0.1 ? { tone: 'warn', key: 'cs', x: x } : { tone: 'ok', key: 'low', x: x });
      }
      if (R.xlim !== undefined) out.push(R.xlim > 1 ? { tone: 'warn', key: 'lim', x: { x: F(R.xlim, 1) } } : { tone: 'ok', key: 'limok', x: { x: F(R.xlim, 2) } });
      if (!out.length) out.push({ tone: 'info', key: 'none' });
      return out;
    },
    jt: L({ flam: 'The saturated vapour reaches {x} times the LEL, so the headspace of a closed container can hold a flammable mixture at this temperature.', cs: 'The saturated vapour reaches {p} % of the LEL. That is above 10 % of the lower flammable limit, the hazardous-atmosphere threshold for confined spaces (29 CFR 1910.146(b)).', low: 'The saturated vapour stays at {p} % of the LEL, not above the 10 % confined space threshold of 29 CFR 1910.146(b).', lim: 'Saturated air holds {x} times the exposure limit. Spills and open containers can therefore produce exposures above the limit; the actual concentration in the room depends on ventilation.', limok: 'Even saturated air holds only {x} times the exposure limit, so evaporation alone cannot exceed it at this temperature.', none: 'Enter the LEL and an exposure limit to see whether the saturated vapour can reach them.' },
          { flam: 'Der Sättigungsdampf erreicht das {x}-Fache der UEG; im Gasraum eines geschlossenen Behälters kann sich bei dieser Temperatur ein zündfähiges Gemisch bilden.', cs: 'Der Sättigungsdampf erreicht {p} % der UEG. Das liegt über 10 % der unteren Explosionsgrenze, der Schwelle für eine gefährliche Atmosphäre in engen Räumen (29 CFR 1910.146(b)).', low: 'Der Sättigungsdampf bleibt bei {p} % der UEG und damit nicht über der Schwelle von 10 % für enge Räume nach 29 CFR 1910.146(b).', lim: 'Gesättigte Luft enthält das {x}-Fache des Grenzwerts. Verschüttete Flüssigkeit und offene Behälter können daher Expositionen über dem Grenzwert verursachen; die tatsächliche Raumkonzentration hängt von der Lüftung ab.', limok: 'Selbst gesättigte Luft enthält nur das {x}-Fache des Grenzwerts; Verdunstung allein kann ihn bei dieser Temperatur nicht überschreiten.', none: 'UEG und Grenzwert eingeben, um zu sehen, ob der Sättigungsdampf sie erreichen kann.' }),
    how: L([
      `A liquid in a closed space evaporates until the vapor pressure of the liquid is reached. At that point the vapor is a gas component whose partial pressure equals the vapor pressure. By Dalton's law the partial pressure of a component is the total pressure times its volume concentration, so the saturation concentration is the vapor pressure divided by the total pressure. Multiply by one million for ppm or by 100 for vol-%.`,
      `The vapor pressure depends strongly on temperature. The NIOSH Pocket Guide, for example, lists vapor pressures at 68 °F (20 °C) unless another temperature is noted. Enter the value for the temperature of your liquid, not just the room temperature on the data sheet. A liquid that is warmer than the surrounding air gives a higher concentration.`,
      `The result is an upper bound for a pure liquid in a closed headspace with no air exchange. In ventilated rooms, open tanks or mixtures the real concentration is lower: for a mixture, the partial pressure of a component is its mole fraction times its pure-liquid vapor pressure. A saturation concentration above the lower explosive limit means the headspace can be flammable if an ignition source is present and the temperature is above the flash point; the comparison with the LEL is only a first screening.`,
    ], [
      `Eine Flüssigkeit in einem geschlossenen Raum verdampft, bis der Dampfdruck der Flüssigkeit erreicht ist. Dann ist der Dampf eine Gaskomponente, deren Partialdruck dem Dampfdruck entspricht. Nach dem Dalton-Gesetz ist der Partialdruck einer Komponente gleich dem Gesamtdruck mal ihrer Volumenkonzentration; die Sättigungskonzentration ist also der Dampfdruck geteilt durch den Gesamtdruck. Mit einer Million multipliziert ergibt sich ppm, mit 100 Vol.-%.`,
      `Der Dampfdruck hängt stark von der Temperatur ab. Der NIOSH Pocket Guide nennt Dampfdrücke zum Beispiel bei 68 °F (20 °C), sofern keine andere Temperatur angegeben ist. Geben Sie den Wert für die Temperatur Ihrer Flüssigkeit ein, nicht nur die Raumtemperatur aus dem Datenblatt. Eine Flüssigkeit, die wärmer ist als die Umgebungsluft, ergibt eine höhere Konzentration.`,
      `Das Ergebnis ist eine Obergrenze für eine reine Flüssigkeit in einem geschlossenen Gasraum ohne Luftaustausch. In belüfteten Räumen, offenen Behältern oder bei Gemischen ist die tatsächliche Konzentration niedriger: Bei einem Gemisch ist der Partialdruck einer Komponente ihr Stoffmengenanteil mal dem Dampfdruck der reinen Flüssigkeit. Liegt die Sättigungskonzentration über der unteren Explosionsgrenze, kann der Gasraum bei vorhandener Zündquelle und Temperatur über dem Flammpunkt explosionsfähig sein; der Vergleich mit der UEG ist nur eine erste Abschätzung.`,
    ]),
    example: { inputs: {}, text: L(
      `Toluene has a vapor pressure of 21 mmHg at 68 °F (NIOSH Pocket Guide). At 760 mmHg total pressure: 21 / 760 = 0.02763, which is {ppm} or {pct}. Against the NIOSH LEL of 1.1 vol-% this is {xlel} times the LEL, and against the NIOSH REL of 100 ppm it is {xlim} times the limit.`,
      `Toluol hat bei 68 °F einen Dampfdruck von 21 mmHg (NIOSH Pocket Guide). Bei 760 mmHg Gesamtdruck: 21 / 760 = 0,02763, das sind {ppm} oder {pct}. Gegenüber der NIOSH-UEG von 1,1 Vol.-% ist das das {xlel}-Fache, gegenüber dem NIOSH-REL von 100 ppm das {xlim}-Fache des Grenzwerts.`) },
    mistakes: L([
      `Use the vapor pressure at the temperature of the liquid. A table value at 20 °C understates the result for a liquid at 35 °C.`,
      `Vapor pressure and total pressure must be in the same unit (both mmHg or both kPa). The calculator uses 760 mmHg or 101.325 kPa when you leave the total pressure empty.`,
      `The result applies to a pure liquid in a closed space. It is not the concentration you will measure in a ventilated workplace.`,
      `Exposure limits are time-weighted averages. Comparing them with a saturation value shows how far above the limit the headspace can be, not whether the 8-hour limit is exceeded.`,
    ], [
      `Den Dampfdruck bei der Temperatur der Flüssigkeit verwenden. Ein Tabellenwert bei 20 °C unterschätzt das Ergebnis für eine Flüssigkeit mit 35 °C.`,
      `Dampfdruck und Gesamtdruck müssen dieselbe Einheit haben (beide mmHg oder beide kPa). Bleibt der Gesamtdruck leer, rechnet der Rechner mit 760 mmHg beziehungsweise 101,325 kPa.`,
      `Das Ergebnis gilt für eine reine Flüssigkeit im geschlossenen Raum. Es ist nicht die Konzentration, die an einem belüfteten Arbeitsplatz gemessen wird.`,
      `Arbeitsplatzgrenzwerte sind Mittelwerte über eine Zeit. Der Vergleich mit einem Sättigungswert zeigt, wie weit der Gasraum über dem Grenzwert liegen kann, nicht ob der 8-Stunden-Grenzwert überschritten ist.`,
    ]),
    faq: L([
      { q: 'How do I calculate the saturation concentration from vapor pressure?', a: 'Divide the vapor pressure by the total pressure and multiply by 10<sup>6</sup> for ppm. Toluene at 21 mmHg and 760 mmHg gives 21 / 760 × 10<sup>6</sup> = 27,632 ppm.' },
      { q: 'Why does the result change with temperature?', a: 'Vapor pressure rises steeply with temperature, so a warmer liquid can hold more vapor in the air above it. Always use the vapor pressure for the actual liquid temperature.' },
      { q: 'What does a multiple of the LEL above 1 mean?', a: 'The saturated vapor is richer than the lower explosive limit, so the headspace of a closed container can be in the flammable range if the temperature is high enough. This is a screening value, not a flammability assessment.' },
    ], [
      { q: 'Wie berechne ich die Sättigungskonzentration aus dem Dampfdruck?', a: 'Den Dampfdruck durch den Gesamtdruck teilen und mit 10<sup>6</sup> multiplizieren, das ergibt ppm. Toluol mit 21 mmHg bei 760 mmHg ergibt 21 / 760 × 10<sup>6</sup> = 27.632 ppm.' },
      { q: 'Warum ändert sich das Ergebnis mit der Temperatur?', a: 'Der Dampfdruck steigt mit der Temperatur stark an; eine wärmere Flüssigkeit kann mehr Dampf in der Luft darüber halten. Immer den Dampfdruck für die tatsächliche Flüssigkeitstemperatur verwenden.' },
      { q: 'Was bedeutet ein Vielfaches der UEG über 1?', a: 'Der gesättigte Dampf ist reicher als die untere Explosionsgrenze, sodass der Gasraum eines geschlossenen Behälters bei ausreichender Temperatur im Explosionsbereich liegen kann. Das ist ein Orientierungswert, keine Explosionsbewertung.' },
    ]),
    sources: [
      { t: 'NIOSH Pocket Guide to Chemical Hazards: toluene (vapor pressure 21 mmHg, LEL 1.1 %, REL 100 ppm)', u: 'https://www.cdc.gov/niosh/npg/npgd0619.html' },
      { t: 'NIOSH Pocket Guide, introduction: key to abbreviations (VP at 68 °F unless noted, in mmHg)', u: 'https://www.cdc.gov/niosh/npg/pgintrod.html' },
      { t: '29 CFR 1910.146(b), hazardous atmosphere above 10 % of the lower flammable limit', u: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146' },
      { t: 'Dalton\'s law: partial pressure p_i = p_total × c_i (volume-based concentration)', u: 'https://en.wikipedia.org/wiki/Dalton%27s_law' },
    ],
    related: ['lel', 'gas', 'twa', 'mix', 'dil'],
  },

  // dist ---------------------------------------------------------------------
  {
    id: 'dist',
    modified: '2026-12-19',
    verified: '2026-12-13', updated: '2026-12-13',
    slug: L('sound-level-distance-calculator', 'schallpegel-entfernung-rechner'),
    nav: L('Sound level vs distance', 'Schallpegel und Entfernung'),
    short: L('Sound level at another distance from a point source, or the distance at which a target level is reached, with 6 dB per doubling.',
             'Schallpegel in anderer Entfernung von einer Punktquelle oder die Entfernung für einen Zielpegel, mit 6 dB je Verdopplung.'),
    title: L('Inverse Square Law dB Calculator – Sound Level vs Distance', 'Schallpegel und Entfernung berechnen – Pegelabnahme bei Punktquelle'),
    h1: L('Sound level vs distance calculator (inverse square law)', 'Schallpegel und Entfernung: Pegelabnahme einer Punktquelle'),
    desc: L('Estimate dB at a new distance from a point source: about 6 dB less per doubling of distance (inverse square law). Formula and worked example.',
            'Schallpegel in anderer Entfernung von einer Punktquelle im Freifeld abschätzen: L2 = L1 − 20 lg(r2/r1), 6 dB je Verdopplung. Oder die Entfernung für einen Zielpegel finden.'),
    lead: L('A noise level is only meaningful together with the distance it was measured at. For a small source in open space the level falls by about 6 dB each time the distance doubles. This calculator moves a measured level to another distance, or tells you how far away you must be to reach a target level.',
            'Ein Schallpegel ist nur zusammen mit dem Messabstand aussagekräftig. Bei einer kleinen Quelle im freien Raum sinkt der Pegel bei jeder Verdopplung der Entfernung um etwa 6 dB. Der Rechner überträgt einen gemessenen Pegel auf eine andere Entfernung oder zeigt, in welchem Abstand ein Zielpegel erreicht wird.'),
    fields: [
      { id: 'l1', type: 'number', def: 90, label: L('Sound level at the reference distance, dB', 'Schallpegel im Bezugsabstand, dB') },
      { id: 'r1', type: 'number', def: 1, label: L('Reference distance (any unit)', 'Bezugsabstand (beliebige Einheit)') },
      { id: 'mode', type: 'select', def: 'level', span: true, label: L('What do you want to find?', 'Was soll berechnet werden?'),
        options: [{ v: 'level', t: L('Level at a new distance', 'Pegel in neuer Entfernung') }, { v: 'dist', t: L('Distance for a target level', 'Entfernung für einen Zielpegel') }] },
      { id: 'r2', type: 'number', def: 8, showIf: ['mode', 'level'], label: L('New distance (same unit)', 'Neue Entfernung (gleiche Einheit)') },
      { id: 'lt', type: 'number', def: 85, showIf: ['mode', 'dist'], label: L('Target level, dB', 'Zielpegel, dB') },
    ],
    rows: { l2: L('Level at the new distance', 'Pegel in der neuen Entfernung'), drop: L('Change in level', 'Pegeländerung'), r2: L('Distance for the target level', 'Entfernung für den Zielpegel') },
    compute: function (v, F) {
      var l1 = v.l1, r1 = v.r1;
      if (l1 === null || r1 === null || r1 <= 0) return null;
      if (v.mode === 'dist') {
        if (v.lt === null) return null;
        var rt = r1 * Math.pow(10, (l1 - v.lt) / 20);
        return [{ k: 'r2', v: F(rt, 2), u: '' }, { k: 'drop', v: F(v.lt - l1, 2), u: 'dB', minor: true }];
      }
      if (v.r2 === null || v.r2 <= 0) return null;
      var d = -20 * Math.log10(v.r2 / r1);
      return [{ k: 'l2', v: F(l1 + d, 2), u: 'dB' }, { k: 'drop', v: F(d, 2), u: 'dB', minor: true }];
    },
    how: L([
      `A small source in open space radiates its sound power outward over the surface of a sphere. The surface grows with the square of the distance, so the sound intensity falls with the square of the distance. Sound pressure is inversely proportional to distance, and a level in decibels is 20 times the logarithm of the pressure ratio. Doubling the distance therefore lowers the level by 20 log<sub>10</sub>(2) = 6.02 dB.`,
      `The relation assumes a point source in a free field, without reflecting surfaces, and a receiver far enough from the source that its size does not matter. Indoors, near walls or in a reverberant hall, the level falls more slowly than 6 dB per doubling because reflected sound adds to the direct sound. Long sources such as a road or a pipe run behave differently from a point source, and barriers, ground and air absorption add further reductions that this calculator does not include.`,
      `Use the result as a first estimate to plan measurement positions or to judge how far people must stay from a machine. It does not replace a measurement at the position that matters. For several sources, convert each to the same position first and then add the levels with the decibel addition calculator.`,
    ], [
      `Eine kleine Quelle im freien Raum strahlt ihre Schallleistung über die Oberfläche einer Kugel ab. Die Oberfläche wächst mit dem Quadrat der Entfernung, deshalb fällt die Schallintensität mit dem Quadrat der Entfernung. Der Schalldruck ist umgekehrt proportional zur Entfernung, und ein Pegel in Dezibel ist das 20-Fache des Logarithmus des Druckverhältnisses. Eine Verdopplung der Entfernung senkt den Pegel daher um 20 lg(2) = 6,02 dB.`,
      `Die Beziehung setzt eine Punktquelle im Freifeld ohne reflektierende Flächen voraus und einen Empfänger, der weit genug entfernt ist, dass die Größe der Quelle keine Rolle spielt. In Räumen, nahe Wänden oder in einer Halle mit Nachhall sinkt der Pegel langsamer als 6 dB je Verdopplung, weil reflektierter Schall zum Direktschall hinzukommt. Lange Quellen wie eine Straße oder eine Rohrleitung verhalten sich anders als eine Punktquelle, und Schirme, Boden und Luftabsorption bringen weitere Minderungen, die der Rechner nicht enthält.`,
      `Das Ergebnis ist ein erster Anhaltswert, um Messpunkte zu planen oder zu beurteilen, wie weit Personen von einer Maschine entfernt bleiben müssen. Es ersetzt keine Messung am maßgebenden Ort. Bei mehreren Quellen zuerst jede auf denselben Ort umrechnen und die Pegel dann mit dem Rechner für Pegeladdition addieren.`,
    ]),
    example: { inputs: {}, text: L(
      `A machine measures 90 dB at 1 m. At 8 m the level is 90 − 20 × log<sub>10</sub>(8 / 1) = 90 − 18.06 = {l2}, a change of {drop}. Switch to the second mode to find the distance at which the same machine falls to 85 dB: 1 × 10<sup>(90 − 85) / 20</sup> = 1.78 m.`,
      `Eine Maschine misst 90 dB in 1 m Abstand. In 8 m beträgt der Pegel 90 − 20 × lg(8 / 1) = 90 − 18,06 = {l2}, eine Änderung um {drop}. Im zweiten Modus finden Sie die Entfernung, in der dieselbe Maschine auf 85 dB fällt: 1 × 10<sup>(90 − 85) / 20</sup> = 1,78 m.`) },
    mistakes: L([
      `Use the same unit for the reference and the new distance. Only their ratio matters.`,
      `The 6 dB rule is for a point source in free field. Indoors or near walls the real level is higher than the estimate.`,
      `Measure the reference level close enough to the source to be dominated by it, but far enough that the source looks like a point, not in its near field.`,
      `Do not add levels in dB arithmetically. For two sources use the decibel addition calculator.`,
    ], [
      `Für Bezugs- und neue Entfernung dieselbe Einheit verwenden. Nur das Verhältnis zählt.`,
      `Die 6-dB-Regel gilt für eine Punktquelle im Freifeld. In Räumen oder nahe Wänden liegt der tatsächliche Pegel über dem Schätzwert.`,
      `Den Bezugspegel nahe genug an der Quelle messen, damit sie dominiert, aber weit genug, dass sie wie ein Punkt wirkt und nicht im Nahfeld.`,
      `Pegel nicht arithmetisch addieren. Für zwei Quellen den Rechner für Pegeladdition verwenden.`,
    ]),
    faq: L([
      { q: 'How much does sound drop when the distance doubles?', a: 'For a point source in free field by 6.02 dB, because the intensity falls with the square of the distance and the sound pressure with the distance.' },
      { q: 'Why is the real drop often smaller indoors?', a: 'Reflections from walls, floor and ceiling add reflected sound to the direct sound, so the level falls more slowly than in open space.' },
      { q: 'Can I use A-weighted levels with this formula?', a: 'Yes as a first estimate, as the distance law applies to the level as a whole. Air absorption depends on frequency, so over long distances high-frequency sound is reduced more than this estimate shows.' },
    ], [
      { q: 'Um wie viel sinkt der Schall bei Verdopplung der Entfernung?', a: 'Bei einer Punktquelle im Freifeld um 6,02 dB, weil die Intensität mit dem Quadrat der Entfernung und der Schalldruck mit der Entfernung abnimmt.' },
      { q: 'Warum ist die tatsächliche Abnahme in Räumen oft kleiner?', a: 'Reflexionen von Wänden, Boden und Decke fügen dem Direktschall reflektierten Schall hinzu; der Pegel fällt langsamer als im freien Raum.' },
      { q: 'Kann ich A-bewertete Pegel mit der Formel verwenden?', a: 'Ja, als erste Abschätzung, weil das Abstandsgesetz für den Pegel insgesamt gilt. Die Luftabsorption hängt von der Frequenz ab; über große Entfernungen werden hohe Frequenzen stärker gemindert, als die Schätzung zeigt.' },
    ]),
    sources: [
      { t: 'Inverse-square law: sound in a gas, 6.02 dB per doubling of distance, pressure inversely proportional to distance (secondary source)', u: 'https://en.wikipedia.org/wiki/Inverse-square_law' },
    ],
    related: ['db', 'ndose', 'twa', 'mix'],
  },

  // bg -----------------------------------------------------------------------
  {
    id: 'bg',
    modified: '2026-12-19',
    verified: '2026-12-14', updated: '2026-12-14',
    slug: L('background-noise-correction-calculator', 'fremdgeraeuschkorrektur-rechner'),
    nav: L('Background noise correction', 'Fremdgeräuschkorrektur'),
    short: L('Remove the background level from a measured sound level to estimate the level of the source alone.',
             'Den Fremdgeräuschpegel von einem gemessenen Pegel abziehen, um den Pegel der Quelle allein abzuschätzen.'),
    title: L('Background Noise Correction Calculator (dB Subtraction)', 'Fremdgeräuschkorrektur berechnen – Hintergrundpegel abziehen'),
    h1: L('Background noise correction calculator', 'Fremdgeräuschkorrektur: Pegel der Quelle allein'),
    desc: L('Subtract background noise from a measured total level by energy subtraction, and see how uncertain the result gets when the gap is small.',
            'Fremdgeräusch von einem gemessenen Schallpegel abziehen: L = 10 lg(10^(Lt/10) − 10^(Lb/10)). Mit Korrektur in dB und Warnung bei zu geringem Abstand.'),
    lead: L('When you measure a machine, the meter also picks up everything else in the room. Measure the total with the machine running, measure the background with it switched off, and this calculator estimates the level of the machine alone by subtracting sound energies, not decibels.',
            'Bei der Messung einer Maschine erfasst das Messgerät auch alles andere im Raum. Messen Sie den Gesamtpegel bei laufender Maschine und den Fremdgeräuschpegel bei ausgeschalteter Maschine; der Rechner schätzt dann den Pegel der Maschine allein, indem er Schallenergien statt Dezibel abzieht.'),
    fields: [
      { id: 'lt', type: 'number', def: 80, label: L('Total level, source running, dB', 'Gesamtpegel bei laufender Quelle, dB') },
      { id: 'lb', type: 'number', def: 70, label: L('Background level, source off, dB', 'Fremdgeräuschpegel bei ausgeschalteter Quelle, dB') },
    ],
    rows: { ls: L('Level of the source alone', 'Pegel der Quelle allein'), corr: L('Correction', 'Korrektur'), diff: L('Total minus background', 'Gesamtpegel minus Fremdgeräusch') },
    compute: function (v, F) {
      if (v.lt === null || v.lb === null) return null;
      var e = Math.pow(10, v.lt / 10) - Math.pow(10, v.lb / 10);
      if (!(e > 0)) return null;
      var ls = 10 * Math.log10(e);
      return [
        { k: 'ls', v: F(ls, 2), u: 'dB' },
        { k: 'corr', v: F(ls - v.lt, 2), u: 'dB', minor: true },
        { k: 'diff', v: F(v.lt - v.lb, 2), u: 'dB', minor: true },
      ];
    },
    how: L([
      `A level in decibels is ten times the logarithm of an energy ratio. Sound energies from separate sources add, so the total measured with the source running is the energy of the source plus the energy of the background. Solving for the source gives L = 10 log<sub>10</sub>(10<sup>Lt/10</sup> − 10<sup>Lb/10</sup>). Subtracting the decibel values directly would be wrong.`,
      `The smaller the gap between total and background, the larger the correction and the more uncertain the result. With a gap of 10 dB the correction is only 0.46 dB, with 6 dB it is 1.26 dB, and with 3 dB it is about 3 dB. If the background is almost as loud as the total, the source cannot be measured reliably at that position; move closer to it, reduce the background, or use the method required by the relevant measurement standard.`,
      `Use the same frequency weighting, the same instrument settings and the same position for both measurements, and keep the background steady between them. If the background is equal to or higher than the total, the calculator returns no result.`,
    ], [
      `Ein Pegel in Dezibel ist das Zehnfache des Logarithmus eines Energieverhältnisses. Schallenergien getrennter Quellen addieren sich; der bei laufender Quelle gemessene Gesamtpegel ist also die Energie der Quelle plus die Energie des Fremdgeräuschs. Aufgelöst nach der Quelle ergibt sich L = 10 lg(10<sup>Lt/10</sup> − 10<sup>Lb/10</sup>). Die Dezibelwerte direkt zu subtrahieren wäre falsch.`,
      `Je kleiner der Abstand zwischen Gesamtpegel und Fremdgeräusch, desto größer die Korrektur und desto unsicherer das Ergebnis. Bei 10 dB Abstand beträgt die Korrektur nur 0,46 dB, bei 6 dB 1,26 dB und bei 3 dB etwa 3 dB. Liegt das Fremdgeräusch fast so hoch wie der Gesamtpegel, lässt sich die Quelle an dieser Position nicht zuverlässig messen; näher an die Quelle gehen, das Fremdgeräusch verringern oder das in der maßgebenden Messnorm geforderte Verfahren anwenden.`,
      `Für beide Messungen dieselbe Frequenzbewertung, dieselben Geräteeinstellungen und denselben Ort verwenden und das Fremdgeräusch dazwischen konstant halten. Ist das Fremdgeräusch gleich hoch oder höher als der Gesamtpegel, liefert der Rechner kein Ergebnis.`,
    ]),
    example: { inputs: {}, text: L(
      `A machine running gives 80 dB and the room alone gives 70 dB. The gap is {diff}, so the correction is {corr} and the machine alone is {ls}. With 85 dB total and 79 dB background the gap is 6 dB and the result is 83.74 dB, a correction of −1.26 dB.`,
      `Bei laufender Maschine werden 80 dB gemessen, der Raum allein liegt bei 70 dB. Der Abstand beträgt {diff}, die Korrektur {corr}, die Maschine allein hat {ls}. Bei 85 dB gesamt und 79 dB Fremdgeräusch beträgt der Abstand 6 dB, das Ergebnis 83,74 dB, die Korrektur −1,26 dB.`) },
    mistakes: L([
      `Do not subtract decibel values from each other. Convert to energy first, as this calculator does.`,
      `Measure the total and the background at the same position with the same weighting, for example dB(A) for both.`,
      `If the total is less than a few decibels above the background, treat the corrected value as a rough indication only.`,
      `Do not use a corrected value as the result of a compliance measurement unless the applicable standard allows this correction.`,
    ], [
      `Dezibelwerte nicht voneinander abziehen. Erst in Energie umrechnen, wie es der Rechner tut.`,
      `Gesamtpegel und Fremdgeräusch am selben Ort mit derselben Bewertung messen, zum Beispiel beide in dB(A).`,
      `Liegt der Gesamtpegel nur wenige Dezibel über dem Fremdgeräusch, den korrigierten Wert nur als grobe Angabe betrachten.`,
      `Einen korrigierten Wert nicht als Ergebnis einer Konformitätsmessung verwenden, wenn die maßgebende Norm diese Korrektur nicht vorsieht.`,
    ]),
    faq: L([
      { q: 'How much is the correction when the background is 10 dB below the total?', a: 'About 0.46 dB. The source level is then almost equal to the total.' },
      { q: 'What if the background is only 3 dB below the total?', a: 'The correction is about 3 dB. The source then supplies half of the total energy, and the result is sensitive to small errors in either measurement.' },
      { q: 'Can I use this for a noise-exposure measurement at work?', a: 'Use it as an estimate. For regulatory measurements follow the measurement standard that applies to your case, which defines when a background correction is allowed.' },
    ], [
      { q: 'Wie groß ist die Korrektur, wenn das Fremdgeräusch 10 dB unter dem Gesamtpegel liegt?', a: 'Etwa 0,46 dB. Der Pegel der Quelle ist dann fast gleich dem Gesamtpegel.' },
      { q: 'Und wenn das Fremdgeräusch nur 3 dB darunter liegt?', a: 'Die Korrektur beträgt etwa 3 dB. Die Quelle liefert dann die Hälfte der Gesamtenergie, und das Ergebnis reagiert empfindlich auf kleine Messfehler.' },
      { q: 'Kann ich das für eine Lärmexpositionsmessung am Arbeitsplatz verwenden?', a: 'Als Abschätzung ja. Für Messungen mit rechtlicher Bedeutung gilt die jeweils maßgebende Messnorm, die festlegt, wann eine Fremdgeräuschkorrektur zulässig ist.' },
    ]),
    sources: [
      { t: 'Decibel: level as ten times the base-10 logarithm of a power (energy) ratio', u: 'https://en.wikipedia.org/wiki/Decibel' },
      { t: 'Combining sound levels by adding energies: University of Manchester, Basic Acoustics, section 5', u: 'https://personalpages.manchester.ac.uk/staff/richard.baker/BasicAcoustics/5_addition_of_sound_intensities.html' },
    ],
    related: ['db', 'dist', 'ndose', 'twa'],
  },

  // swl ----------------------------------------------------------------------
  {
    id: 'swl',
    modified: '2026-12-19',
    verified: '2026-12-15', updated: '2026-12-15',
    slug: L('sound-power-to-sound-pressure-level-calculator', 'schallleistungspegel-schalldruckpegel-rechner'),
    nav: L('Sound power and sound pressure', 'Schallleistung und Schalldruck'),
    short: L('Convert a sound power level to the sound pressure level at a distance, or the other way round, for a source in free field.',
             'Schallleistungspegel in den Schalldruckpegel in einer Entfernung umrechnen oder umgekehrt, für eine Quelle im Freifeld.'),
    title: L('SPL Calculator – Sound Power Level to Sound Pressure Level', 'Schallleistungspegel in Schalldruckpegel umrechnen (Lw zu Lp)'),
    h1: L('Sound power level to sound pressure level (SPL) calculator', 'Schallleistungspegel und Schalldruckpegel umrechnen'),
    desc: L('Convert sound power level Lw to sound pressure level Lp (SPL) at a distance, or back, for hemispherical or spherical spreading. Formula and worked example.',
            'Schallleistungspegel Lw in Schalldruckpegel Lp in der Entfernung r umrechnen oder Lp in Lw: Lp = Lw − 10 lg(S/1 m²), mit Kugel (4πr²) oder Halbkugel (2πr²).'),
    lead: L('Machine data sheets give a sound power level, which belongs to the machine, while a noise measurement gives a sound pressure level, which depends on where you stand. For a source in free field the two are linked by the area of an imaginary surface around the source. This calculator converts in both directions.',
            'Datenblätter von Maschinen nennen einen Schallleistungspegel, der zur Maschine gehört, eine Lärmmessung liefert dagegen einen Schalldruckpegel, der vom Standort abhängt. Für eine Quelle im Freifeld sind beide über die Fläche einer gedachten Hüllfläche um die Quelle verbunden. Der Rechner rechnet in beide Richtungen um.'),
    fields: [
      { id: 'mode', type: 'select', def: 'lp', span: true, label: L('What do you want to find?', 'Was soll berechnet werden?'),
        options: [{ v: 'lp', t: L('Sound pressure level Lp from Lw', 'Schalldruckpegel Lp aus Lw') }, { v: 'lw', t: L('Sound power level Lw from Lp', 'Schallleistungspegel Lw aus Lp') }] },
      { id: 'lv', type: 'number', def: 100, label: L('Known level (Lw or Lp), dB', 'Bekannter Pegel (Lw oder Lp), dB') },
      { id: 'r', type: 'number', def: 3, label: L('Distance r from the source, m', 'Entfernung r von der Quelle, m') },
      { id: 'sf', type: 'select', def: 'hemi', label: L('Radiation into', 'Abstrahlung in'),
        options: [{ v: 'hemi', t: L('Hemisphere (source on a hard floor)', 'Halbkugel (Quelle auf hartem Boden)') }, { v: 'sph', t: L('Full sphere (free in the air)', 'Vollkugel (frei im Raum)') }] },
    ],
    rows: { lp: L('Sound pressure level at r', 'Schalldruckpegel in der Entfernung r'), lw: L('Sound power level', 'Schallleistungspegel'), area: L('Surface area S', 'Hüllfläche S'), corr: L('Level difference Lw − Lp', 'Pegeldifferenz Lw − Lp') },
    compute: function (v, F) {
      if (v.lv === null || v.r === null || v.r <= 0) return null;
      var S = (v.sf === 'sph' ? 4 : 2) * Math.PI * v.r * v.r;
      var d = 10 * Math.log10(S);
      var out = v.mode === 'lw' ? { k: 'lw', v: F(v.lv + d, 2), u: 'dB' } : { k: 'lp', v: F(v.lv - d, 2), u: 'dB' };
      return [out, { k: 'area', v: F(S, 2), u: 'm²', minor: true }, { k: 'corr', v: F(d, 2), u: 'dB', minor: true }];
    },
    how: L([
      `The sound power level Lw describes the total acoustic power the source radiates, compared with 1 pW. The sound pressure level Lp describes the sound at one point. For a source in free field the power spreads over a surface around it, so Lp = Lw − 10 log<sub>10</sub>(S / 1 m²), where S is the area of that surface. A full sphere at distance r has S = 4πr². A source standing on a hard, reflecting floor radiates into a hemisphere with S = 2πr².`,
      `On a sphere of radius 0.2821 m the area is exactly 1 m², so there Lp equals Lw. At 1 m from a source on a hard floor the sound pressure level is about 8 dB below the sound power level. The result is an estimate for a small source far enough away from reflecting surfaces other than the floor. Indoors, in a reverberant room, close to walls, or very near the source, the real level is higher than the estimate.`,
      `Compare sound power levels from data sheets only if they use the same weighting, for example A-weighted LWA. For the level at another distance from the same source, use the sound level versus distance calculator; to add several sources use the decibel addition calculator.`,
    ], [
      `Der Schallleistungspegel Lw beschreibt die gesamte abgestrahlte Schallleistung der Quelle im Vergleich zu 1 pW. Der Schalldruckpegel Lp beschreibt den Schall an einem Punkt. Für eine Quelle im Freifeld verteilt sich die Leistung auf eine Fläche um die Quelle, also gilt Lp = Lw − 10 lg(S / 1 m²), wobei S die Fläche dieser Hüllfläche ist. Eine Vollkugel im Abstand r hat S = 4πr². Eine Quelle auf hartem, reflektierendem Boden strahlt in eine Halbkugel mit S = 2πr² ab.`,
      `Auf einer Kugel mit dem Radius 0,2821 m beträgt die Fläche genau 1 m², dort ist Lp gleich Lw. In 1 m Abstand von einer Quelle auf hartem Boden liegt der Schalldruckpegel etwa 8 dB unter dem Schallleistungspegel. Das Ergebnis ist eine Abschätzung für eine kleine Quelle, die weit genug von reflektierenden Flächen außer dem Boden entfernt ist. In Räumen, mit Nachhall, nahe Wänden oder sehr nahe an der Quelle liegt der tatsächliche Pegel höher als der Schätzwert.`,
      `Schallleistungspegel aus Datenblättern nur vergleichen, wenn dieselbe Bewertung gilt, zum Beispiel A-bewertet LWA. Für den Pegel in anderer Entfernung von derselben Quelle den Rechner für Schallpegel und Entfernung nutzen; mehrere Quellen addieren Sie mit dem Rechner für Pegeladdition.`,
    ]),
    example: { inputs: {}, text: L(
      `A machine on a hard floor has a sound power level of 100 dB. At 3 m the hemisphere area is {area}, the difference is {corr} and the sound pressure level is {lp}. For a source hanging free in the air at the same distance the area is 113.10 m² and the level is 79.47 dB.`,
      `Eine Maschine auf hartem Boden hat einen Schallleistungspegel von 100 dB. In 3 m Abstand beträgt die Halbkugelfläche {area}, die Differenz {corr} und der Schalldruckpegel {lp}. Für eine frei im Raum hängende Quelle im selben Abstand beträgt die Fläche 113,10 m² und der Pegel 79,47 dB.`) },
    mistakes: L([
      `Do not compare a sound power level with a measured sound pressure level directly. They are different quantities that happen to share the unit dB.`,
      `Choose hemisphere for a machine on a hard floor and sphere only for a source free in the air.`,
      `Use the same weighting for both levels, for example dB(A).`,
      `The estimate does not include walls, a reverberant room or barriers. Near them, the real level is higher.`,
    ], [
      `Einen Schallleistungspegel nicht direkt mit einem gemessenen Schalldruckpegel vergleichen. Es sind verschiedene Größen, die nur dieselbe Einheit dB haben.`,
      `Halbkugel für eine Maschine auf hartem Boden wählen, Vollkugel nur für eine frei im Raum befindliche Quelle.`,
      `Für beide Pegel dieselbe Bewertung verwenden, zum Beispiel dB(A).`,
      `Die Abschätzung berücksichtigt weder Wände noch Nachhall oder Schirme. In deren Nähe liegt der tatsächliche Pegel höher.`,
    ]),
    faq: L([
      { q: 'What is the difference between sound power level and sound pressure level?', a: 'The sound power level describes the source and does not depend on distance. The sound pressure level is what a person or microphone measures at one position and falls with distance.' },
      { q: 'Why is the sound pressure level at 1 m lower than the sound power level?', a: 'Because the power is spread over a surface of several square metres. At 1 m the hemisphere area is 6.28 m², which is 7.98 dB, so Lp is about 8 dB below Lw.' },
      { q: 'Can I use this to check a noise limit at the workplace?', a: 'Only as a first estimate. Inside a hall the reflected sound raises the level above the free-field value, so measure at the workplace to assess exposure.' },
    ], [
      { q: 'Was ist der Unterschied zwischen Schallleistungspegel und Schalldruckpegel?', a: 'Der Schallleistungspegel beschreibt die Quelle und hängt nicht von der Entfernung ab. Der Schalldruckpegel ist das, was ein Mensch oder Mikrofon an einer Position misst, und nimmt mit der Entfernung ab.' },
      { q: 'Warum ist der Schalldruckpegel in 1 m kleiner als der Schallleistungspegel?', a: 'Weil sich die Leistung auf eine Fläche von mehreren Quadratmetern verteilt. In 1 m Abstand beträgt die Halbkugelfläche 6,28 m², das sind 7,98 dB; Lp liegt also etwa 8 dB unter Lw.' },
      { q: 'Kann ich damit einen Lärmgrenzwert am Arbeitsplatz prüfen?', a: 'Nur als erste Abschätzung. In einer Halle erhöht reflektierter Schall den Pegel über den Freifeldwert, zur Beurteilung der Exposition deshalb am Arbeitsplatz messen.' },
    ]),
    sources: [
      { t: 'Sound power: relationship with sound pressure level, Lw = Lp + 10 log10(S/A0), hemisphere 2πr², sphere 4πr², 0.2821 m', u: 'https://en.wikipedia.org/wiki/Sound_power' },
    ],
    related: ['dist', 'db', 'bg', 'ndose'],
  },

  // btu ----------------------------------------------------------------------
  {
    id: 'btu',
    modified: '2026-12-19',
    verified: '2026-12-17', updated: '2026-12-17',
    slug: L('mmbtu-to-cfh-calculator', 'mmbtu-in-cfh-rechner'),
    nav: L('MMBtu ↔ CFH (natural gas)', 'MMBtu ↔ CFH (Erdgas)'),
    short: L('Convert natural-gas heat input in MMBtu/h to gas flow in CFH and MMscfd, or back, for a given heating value.',
             'Erdgas-Feuerungswärmeleistung in MMBtu/h in Gasvolumenstrom in CFH und MMscfd umrechnen oder zurück, für einen gegebenen Heizwert.'),
    title: L('MMBtu/h to CFH Calculator – Natural Gas Burner Flow', 'MMBtu in CFH umrechnen – Erdgas-Wärmeleistung in Volumenstrom'),
    h1: L('MMBtu/h to CFH calculator (natural gas)', 'MMBtu in CFH umrechnen (Erdgas)'),
    desc: L('Convert burner heat input in MMBtu/h to natural gas flow in CFH and MMscfd, or back, from the heating value. Formula and worked example.',
            'Erdgas: MMBtu/h in CFH, MMscfd in MMBtu/h oder CFH in MMBtu/h umrechnen: Volumenstrom = Wärmeleistung × 10⁶ / Heizwert. Beispiel: 10 MMBtu/h bei 1.000 Btu/scf sind 10.000 CFH.'),
    lead: L('Burner and boiler ratings are given in MMBtu per hour, gas meters and permits in cubic feet per hour or million standard cubic feet per day. The link between them is the heating value of the gas. This calculator converts between the three, for any heating value you enter.',
            'Brenner- und Kesselleistungen werden in MMBtu pro Stunde angegeben, Gaszähler und Genehmigungen dagegen in Kubikfuß pro Stunde oder Millionen Standardkubikfuß pro Tag. Das Bindeglied ist der Heizwert des Gases. Der Rechner rechnet zwischen allen dreien um, für jeden Heizwert, den Sie eingeben.'),
    fields: [
      { id: 'from', type: 'select', def: 'mmbtuh', span: true, label: L('I know the value in', 'Bekannt ist der Wert in'),
        options: [{ v: 'mmbtuh', t: L('MMBtu per hour', 'MMBtu pro Stunde') }, { v: 'cfh', t: L('CFH (standard cubic feet per hour)', 'CFH (Standardkubikfuß pro Stunde)') }, { v: 'mmscfd', t: L('MMscfd (million standard cubic feet per day)', 'MMscfd (Mio. Standardkubikfuß pro Tag)') }] },
      { id: 'val', type: 'number', def: 10, label: L('Value', 'Wert') },
      { id: 'hv', type: 'number', def: 1000, label: L('Heating value, Btu per standard cubic foot', 'Heizwert, Btu pro Standardkubikfuß') },
    ],
    rows: { mmbtuh: L('Heat input', 'Wärmeleistung'), cfh: L('Gas flow', 'Gasvolumenstrom'), mmscfd: L('Gas flow', 'Gasvolumenstrom'), mmbtud: L('Heat per day', 'Wärmemenge pro Tag') },
    compute: function (v, F) {
      if (v.val === null || v.hv === null || v.hv <= 0 || v.val < 0) return null;
      var cfh;
      if (v.from === 'cfh') cfh = v.val;
      else if (v.from === 'mmscfd') cfh = v.val * 1e6 / 24;
      else cfh = v.val * 1e6 / v.hv;
      var mmbtuh = cfh * v.hv / 1e6;
      return [
        { k: 'mmbtuh', v: F(mmbtuh, 3), u: 'MMBtu/h' },
        { k: 'cfh', v: F(cfh, 1), u: 'CFH', minor: true },
        { k: 'mmscfd', v: F(cfh * 24 / 1e6, 4), u: 'MMscfd', minor: true },
        { k: 'mmbtud', v: F(mmbtuh * 24, 2), u: 'MMBtu/day', minor: true },
      ];
    },
    how: L([
      `MMBtu means one million British thermal units (1 MMBtu = 1,000,000 Btu). The heating value tells you how many Btu one standard cubic foot of the gas releases when burned. Gas flow in cubic feet per hour is therefore the heat input in Btu per hour divided by the heating value: CFH = MMBtu/h × 10<sup>6</sup> / HV. In the other direction, MMBtu/h = CFH × HV / 10<sup>6</sup>.`,
      `Million standard cubic feet per day (MMscfd) is a daily flow, so one MMscfd is 10<sup>6</sup> / 24 = 41,667 CFH. Multiply by the heating value to get the heat input: at 1,000 Btu/scf, 1 MMscfd is 41.667 MMBtu/h or 1,000 MMBtu per day.`,
      `The heating value is not a constant. Commercial natural gas is around 39 MJ/m³ with variations of several percent, and engines are often specified for gas of roughly 950 to 1,050 Btu/ft³. Use the value from your gas supplier or your permit, and check whether it is the gross (higher) or net (lower) heating value and which standard conditions it refers to. The default of 1,000 Btu/scf is a round number for estimates.`,
    ], [
      `MMBtu steht für eine Million British Thermal Units (1 MMBtu = 1.000.000 Btu). Der Heizwert gibt an, wie viele Btu ein Standardkubikfuß des Gases bei der Verbrennung freisetzt. Der Gasstrom in Kubikfuß pro Stunde ist daher die Wärmeleistung in Btu pro Stunde geteilt durch den Heizwert: CFH = MMBtu/h × 10<sup>6</sup> / HV. In Gegenrichtung gilt MMBtu/h = CFH × HV / 10<sup>6</sup>.`,
      `Millionen Standardkubikfuß pro Tag (MMscfd) sind ein Tagesvolumenstrom; ein MMscfd entspricht also 10<sup>6</sup> / 24 = 41.667 CFH. Mit dem Heizwert multipliziert ergibt sich die Wärmeleistung: Bei 1.000 Btu/scf sind 1 MMscfd gleich 41,667 MMBtu/h oder 1.000 MMBtu pro Tag.`,
      `Der Heizwert ist keine Konstante. Handelsübliches Erdgas liegt bei etwa 39 MJ/m³ mit Schwankungen von einigen Prozent, und Motoren sind oft für Gas mit etwa 950 bis 1.050 Btu/ft³ spezifiziert. Verwenden Sie den Wert Ihres Gasversorgers oder Ihrer Genehmigung und prüfen Sie, ob es der Brennwert (oberer) oder der Heizwert (unterer) ist und auf welche Normbedingungen er sich bezieht. Der Standardwert 1.000 Btu/scf ist eine runde Zahl für Abschätzungen.`,
    ]),
    example: { inputs: {}, text: L(
      `A burner rated at 10 MMBtu/h on gas of 1,000 Btu/scf needs {cfh}, which is {mmscfd}. With a heating value of 1,037 Btu/scf the same burner needs 9,643.2 CFH. In the other direction, 5,000 CFH at 1,000 Btu/scf is 5.000 MMBtu/h, and 1 MMscfd is 41.667 MMBtu/h.`,
      `Ein Brenner mit 10 MMBtu/h bei Gas mit 1.000 Btu/scf benötigt {cfh}, das sind {mmscfd}. Bei einem Heizwert von 1.037 Btu/scf braucht derselbe Brenner 9.643,2 CFH. In Gegenrichtung sind 5.000 CFH bei 1.000 Btu/scf gleich 5,000 MMBtu/h und 1 MMscfd gleich 41,667 MMBtu/h.`) },
    mistakes: L([
      `Do not use one heating value for all gases. It changes by several percent between suppliers and sources.`,
      `Check whether the heating value is gross or net, and its reference conditions, before comparing with a permit limit.`,
      `Do not mix a daily flow (MMscfd) with an hourly one (CFH) without dividing by 24.`,
      `CFH here means standard cubic feet per hour. Flow at actual temperature and pressure is a different volume.`,
    ], [
      `Nicht einen Heizwert für alle Gase verwenden. Er unterscheidet sich zwischen Versorgern und Quellen um einige Prozent.`,
      `Vor dem Vergleich mit einem Genehmigungswert prüfen, ob der Heizwert ein Brenn- oder Heizwert ist und auf welche Bedingungen er sich bezieht.`,
      `Einen Tagesvolumenstrom (MMscfd) nicht ohne Teilen durch 24 mit einem Stundenwert (CFH) mischen.`,
      `CFH bedeutet hier Standardkubikfuß pro Stunde. Der Volumenstrom bei Betriebstemperatur und -druck ist ein anderes Volumen.`,
    ]),
    faq: L([
      { q: 'How do I convert MMBtu/h to CFH?', a: 'Multiply the heat input in MMBtu/h by 1,000,000 and divide by the heating value in Btu per standard cubic foot. 10 MMBtu/h at 1,000 Btu/scf is 10,000 CFH.' },
      { q: 'How do I convert MMscfd to MMBtu?', a: 'Multiply the daily flow in MMscfd by the heating value in Btu/scf to get MMBtu per day. At 1,000 Btu/scf, 1 MMscfd is 1,000 MMBtu per day, or 41.667 MMBtu/h.' },
      { q: 'What heating value should I use for natural gas?', a: 'Use the value from your gas supplier or permit. Commercial natural gas is typically around 950 to 1,050 Btu/ft³ and varies by several percent, so 1,000 Btu/scf is only a round-number estimate.' },
    ], [
      { q: 'Wie rechne ich MMBtu/h in CFH um?', a: 'Die Wärmeleistung in MMBtu/h mit 1.000.000 multiplizieren und durch den Heizwert in Btu je Standardkubikfuß teilen. 10 MMBtu/h bei 1.000 Btu/scf sind 10.000 CFH.' },
      { q: 'Wie rechne ich MMscfd in MMBtu um?', a: 'Den Tagesvolumenstrom in MMscfd mit dem Heizwert in Btu/scf multiplizieren, das ergibt MMBtu pro Tag. Bei 1.000 Btu/scf sind 1 MMscfd gleich 1.000 MMBtu pro Tag oder 41,667 MMBtu/h.' },
      { q: 'Welchen Heizwert soll ich für Erdgas verwenden?', a: 'Den Wert Ihres Gasversorgers oder Ihrer Genehmigung. Handelsübliches Erdgas liegt meist bei etwa 950 bis 1.050 Btu/ft³ und schwankt um einige Prozent; 1.000 Btu/scf ist nur eine runde Schätzzahl.' },
    ]),
    sources: [
      { t: 'British thermal unit: MMBtu = 1,000,000 Btu; natural gas quoted per MMBtu (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/British_thermal_unit' },
      { t: 'Natural gas: gross heat of combustion around 39 MJ/m³ with several percent variation; engines specified for 950–1,050 Btu/ft³ (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Natural_gas' },
    ],
    related: ['rate', 'norm', 'pres', 'duct'],
  },
  // gabs ---------------------------------------------------------------------
  {
    id: 'gabs',
    modified: '2026-12-19',
    verified: '2026-12-18', updated: '2026-12-18',
    slug: L('gauge-to-absolute-pressure-calculator', 'ueberdruck-absolutdruck-rechner'),
    nav: L('Gauge ↔ absolute pressure (psig, kPag)', 'Überdruck ↔ Absolutdruck (psig, kPag)'),
    short: L('Convert gauge pressure (psig, kPag, barg) to absolute pressure (psia, kPa abs, bara) and back, for the atmospheric pressure at your site.',
             'Überdruck (psig, kPag, barg) in Absolutdruck (psia, kPa abs, bara) umrechnen und zurück, für den Atmosphärendruck an Ihrem Standort.'),
    title: L('psig to psia and kPag to kPa abs Calculator', 'Überdruck in Absolutdruck umrechnen – psig in psia, kPag in kPa abs'),
    h1: L('Gauge to absolute pressure calculator', 'Überdruck in Absolutdruck umrechnen (psig ↔ psia, kPag ↔ kPa abs)'),
    desc: L('Convert psig to psia and kPag to kPa absolute with sea-level atmospheric pressure or your local value. Formula and worked example.',
            'psig in psia, kPag in kPa absolut, barg in bara umrechnen und zurück: Absolutdruck = Überdruck + Atmosphärendruck (101,325 kPa auf Meereshöhe). 30 psig sind 44,70 psia.'),
    lead: L('A gauge reads pressure above the surrounding air, while gas laws, vapor pressures and many permits need absolute pressure measured from a vacuum. The two differ by the atmospheric pressure, which is about 101.325 kPa at sea level and lower at altitude. Enter a reading and the local atmospheric pressure to get both.',
            'Ein Manometer zeigt den Druck über der Umgebungsluft, Gasgesetze, Dampfdrücke und viele Genehmigungen brauchen dagegen den Absolutdruck, gemessen vom Vakuum. Beide unterscheiden sich um den Atmosphärendruck, der auf Meereshöhe etwa 101,325 kPa beträgt und mit der Höhe sinkt. Geben Sie einen Messwert und den örtlichen Atmosphärendruck ein, dann erhalten Sie beide Werte.'),
    fields: [
      { id: 'from', type: 'select', def: 'gauge', span: true, label: L('My reading is', 'Mein Messwert ist'),
        options: [{ v: 'gauge', t: L('Gauge pressure (psig, kPag, barg)', 'Überdruck (psig, kPag, barg)') }, { v: 'abs', t: L('Absolute pressure (psia, kPa abs, bara)', 'Absolutdruck (psia, kPa abs, bara)') }] },
      { id: 'val', type: 'number', def: 30, label: L('Pressure reading', 'Druckwert') },
      { id: 'unit', type: 'select', def: 'psi', label: L('Unit', 'Einheit'),
        options: [{ v: 'psi', t: L('psi', 'psi') }, { v: 'kpa', t: L('kPa', 'kPa') }, { v: 'bar', t: L('bar', 'bar') }] },
      { id: 'atm', type: 'number', def: 101.325, label: L('Atmospheric pressure, kPa (absolute)', 'Atmosphärendruck, kPa (absolut)') },
    ],
    rows: { gauge: L('Gauge pressure', 'Überdruck'), abs: L('Absolute pressure', 'Absolutdruck'), psig: L('Gauge', 'Überdruck'), psia: L('Absolute', 'Absolutdruck'), kpag: L('Gauge', 'Überdruck'), kpaa: L('Absolute', 'Absolutdruck'), barg: L('Gauge', 'Überdruck'), bara: L('Absolute', 'Absolutdruck') },
    compute: function (v, F) {
      if (v.val === null || v.atm === null || v.atm <= 0) return null;
      var PSI = 6.894757293168;
      var f = v.unit === 'psi' ? PSI : v.unit === 'bar' ? 100 : 1;
      var kin = v.val * f;
      var absk = v.from === 'abs' ? kin : kin + v.atm;
      if (absk < 0) return null;
      var gk = absk - v.atm;
      var sel = v.unit === 'psi' ? ['psig', 'psia'] : v.unit === 'bar' ? ['barg', 'bara'] : ['kPag', 'kPa abs'];
      return [
        { k: 'gauge', v: F(gk / f, 3), u: sel[0] },
        { k: 'abs', v: F(absk / f, 3), u: sel[1] },
        { k: 'psig', v: F(gk / PSI, 3), u: 'psig', minor: true },
        { k: 'psia', v: F(absk / PSI, 3), u: 'psia', minor: true },
        { k: 'kpag', v: F(gk, 2), u: 'kPag', minor: true },
        { k: 'kpaa', v: F(absk, 2), u: 'kPa abs', minor: true },
        { k: 'barg', v: F(gk / 100, 4), u: 'barg', minor: true },
        { k: 'bara', v: F(absk / 100, 4), u: 'bara', minor: true },
      ];
    },
    how: L([
      `Absolute pressure is measured from a perfect vacuum, while gauge pressure is measured from the ambient air pressure, so absolute = gauge + atmospheric. A tire gauge that reads zero is therefore at atmospheric pressure, not at zero absolute pressure.`,
      `The atmospheric pressure is about 101.325 kPa at sea level (14.696 psi, 1.01325 bar), but it varies with altitude and weather. If the absolute pressure of a fluid stays constant, its gauge reading changes when the atmospheric pressure changes, so for accurate work enter the pressure at your site instead of the sea-level value.`,
      `Units are converted first, using 1 psi = 6.894757 kPa and 1 bar = 100 kPa. A letter after the unit, such as psig or psia, marks the zero reference; NIST discourages this practice and prefers a note such as "gauge" or "abs", but the suffixes are still common on drawings and instruments. A gauge reading below zero (vacuum) is allowed as long as the absolute pressure stays above zero.`,
    ], [
      `Der Absolutdruck wird vom perfekten Vakuum aus gemessen, der Überdruck dagegen von der Umgebungsluft, also gilt Absolutdruck = Überdruck + Atmosphärendruck. Ein Reifenmanometer, das null anzeigt, steht deshalb unter Atmosphärendruck und nicht bei null Absolutdruck.`,
      `Der Atmosphärendruck beträgt auf Meereshöhe etwa 101,325 kPa (14,696 psi, 1,01325 bar), schwankt aber mit Höhe und Wetter. Bleibt der Absolutdruck eines Fluids konstant, ändert sich dessen Überdruckanzeige mit dem Atmosphärendruck; für genaue Rechnungen geben Sie deshalb den Druck an Ihrem Standort statt des Wertes für Meereshöhe ein.`,
      `Zuerst werden die Einheiten umgerechnet, mit 1 psi = 6,894757 kPa und 1 bar = 100 kPa. Ein Buchstabe hinter der Einheit, etwa psig oder psia, kennzeichnet den Nullpunkt; das NIST rät davon ab und bevorzugt einen Zusatz wie „gauge“ oder „abs“, die Suffixe sind auf Zeichnungen und Messgeräten aber weiterhin üblich. Ein negativer Überdruck (Unterdruck) ist zulässig, solange der Absolutdruck über null bleibt.`,
    ]),
    example: { inputs: {}, text: L(
      `A vessel reading 30 psig at sea level is at {abs}, which is {kpaa} or {bara}; the gauge value in SI units is {kpag}. For the reverse, 14.7 psia is about 0.004 psig, so a vessel at normal air pressure shows almost zero on a gauge. At a site where the atmosphere is only 95 kPa, a reading of 5 barg is 595 kPa abs.`,
      `Ein Behälter mit 30 psig auf Meereshöhe steht bei {abs}, das sind {kpaa} oder {bara}; der Überdruck in SI-Einheiten beträgt {kpag}. Umgekehrt sind 14,7 psia etwa 0,004 psig, ein Behälter unter normalem Luftdruck zeigt am Manometer also fast null an. An einem Standort mit nur 95 kPa Luftdruck sind 5 barg gleich 595 kPa abs.`) },
    mistakes: L([
      `Do not use a gauge value in a gas-law or vapor-pressure equation; those need absolute pressure.`,
      `Do not assume 14.7 psi at altitude. Enter the local atmospheric pressure.`,
      `Check which reference a drawing or datasheet means when the unit has no suffix. "psi" alone is ambiguous.`,
      `A vacuum gauge reading and an absolute low-pressure value are different numbers for the same state: 26 inHg vacuum is about 4 inHg absolute.`,
    ], [
      `Keinen Überdruckwert in Gasgesetzen oder Dampfdruckgleichungen verwenden; diese brauchen den Absolutdruck.`,
      `Nicht in der Höhe mit 14,7 psi rechnen. Den örtlichen Atmosphärendruck eingeben.`,
      `Bei Einheiten ohne Suffix prüfen, welchen Nullpunkt eine Zeichnung oder ein Datenblatt meint. „psi“ allein ist mehrdeutig.`,
      `Ein Unterdruckwert am Vakuummeter und ein absoluter Niederdruckwert sind verschiedene Zahlen für denselben Zustand: 26 inHg Unterdruck sind etwa 4 inHg absolut.`,
    ]),
    faq: L([
      { q: 'How do I convert psig to psia?', a: 'Add the atmospheric pressure to the gauge reading. At sea level that is 14.696 psi, so 30 psig is 44.70 psia. At higher altitude the atmospheric pressure is lower and so is the result.' },
      { q: 'How do I convert kPag to kPa absolute?', a: 'Add the atmospheric pressure in kPa, 101.325 at sea level. 100 kPag is 201.325 kPa absolute, which is 2.01325 bar absolute.' },
      { q: 'Can a gauge pressure be negative?', a: 'Yes. A negative gauge value is a vacuum, a pressure below the surrounding air. It is valid as long as the absolute pressure, gauge plus atmosphere, stays above zero.' },
    ], [
      { q: 'Wie rechne ich psig in psia um?', a: 'Zum Überdruck den Atmosphärendruck addieren. Auf Meereshöhe sind das 14,696 psi, 30 psig sind also 44,70 psia. In größerer Höhe ist der Luftdruck und damit das Ergebnis niedriger.' },
      { q: 'Wie rechne ich kPag in kPa absolut um?', a: 'Den Atmosphärendruck in kPa addieren, auf Meereshöhe 101,325. 100 kPag sind 201,325 kPa absolut, also 2,01325 bar absolut.' },
      { q: 'Kann ein Überdruck negativ sein?', a: 'Ja. Ein negativer Überdruck ist ein Unterdruck, also ein Druck unter dem der Umgebungsluft. Er ist gültig, solange der Absolutdruck, Überdruck plus Atmosphäre, über null bleibt.' },
    ]),
    sources: [
      { t: 'Pressure measurement: absolute = gauge + atmospheric; psig/psia suffixes; 26 inHg vacuum = 4 inHg absolute; NIST discourages suffixes (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Pressure_measurement' },
      { t: 'Standard atmosphere: 101.325 kPa = 14.69595 psi = 760 mmHg (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Standard_atmosphere_(unit)' },
    ],
    related: ['pres', 'norm', 'gas', 'btu'],
  },
  // trir ---------------------------------------------------------------------
  {
    id: 'trir',
    modified: '2026-12-19',
    verified: '2026-12-19', updated: '2026-12-19',
    slug: L('trir-calculator', 'trir-rechner'),
    nav: L('TRIR (incident rate)', 'TRIR (Unfallrate)'),
    short: L('Calculate the total recordable incident rate from case count and hours worked, and compare it with a benchmark rate.',
             'Die Unfallrate (TRIR) aus Fallzahl und Arbeitsstunden berechnen und mit einem Vergleichswert vergleichen.'),
    title: L('TRIR Calculator – Total Recordable Incident Rate Formula', 'TRIR-Rechner – Unfallrate je 200.000 Arbeitsstunden'),
    h1: L('TRIR calculator (total recordable incident rate)', 'TRIR-Rechner (Total Recordable Incident Rate)'),
    desc: L('How to calculate TRIR, the total recordable incident (injury) rate: cases × 200,000 / hours worked. 3 cases in 400,000 hours is 1.50, vs the US average.',
            'TRIR = erfasste Fälle × 200.000 / Arbeitsstunden berechnen, Fälle je 100 Vollzeitkräfte. Beispiel: 3 Fälle in 400.000 Stunden ergeben eine Rate von 1,50.'),
    lead: L('The total recordable incident rate scales a count of injury and illness cases to a standard workforce of 100 full-time workers, so that sites of different sizes can be compared. Enter your case count and the hours your employees worked, and the calculator returns the rate and how it compares with a benchmark you choose.',
            'Die Total Recordable Incident Rate rechnet eine Zahl von Verletzungs- und Erkrankungsfällen auf eine Standardbelegschaft von 100 Vollzeitkräften um, damit Standorte unterschiedlicher Größe vergleichbar sind. Geben Sie Fallzahl und geleistete Arbeitsstunden ein, dann erhalten Sie die Rate und den Vergleich mit einem frei wählbaren Vergleichswert.'),
    fields: [
      { id: 'cases', type: 'number', def: 3, label: L('Recordable cases in the period', 'Erfasste Fälle im Zeitraum') },
      { id: 'hours', type: 'number', def: 400000, label: L('Total hours worked by all employees', 'Gesamte Arbeitsstunden aller Beschäftigten') },
      { id: 'bench', type: 'number', def: 2.3, label: L('Benchmark rate to compare with', 'Vergleichsrate') },
    ],
    rows: { rate: L('Incident rate', 'Unfallrate'), fte: L('Equivalent full-time workers', 'Entsprechende Vollzeitkräfte'), vs: L('Compared with the benchmark', 'Verglichen mit dem Vergleichswert'), exp: L('Cases expected at the benchmark', 'Erwartete Fälle beim Vergleichswert') },
    compute: function (v, F) {
      if (v.cases === null || v.hours === null || v.bench === null || v.hours <= 0 || v.cases < 0 || v.bench < 0) return null;
      var rate = v.cases * 200000 / v.hours;
      var out = [
        { k: 'rate', v: F(rate, 2), u: 'per 100 FTE' },
        { k: 'fte', v: F(v.hours / 2000, 1), u: 'FTE', minor: true },
        { k: 'exp', v: F(v.bench * v.hours / 200000, 2), u: 'cases', minor: true },
      ];
      if (v.bench > 0) out.splice(2, 0, { k: 'vs', v: F(rate / v.bench * 100, 1), u: '%', minor: true });
      return out;
    },
    how: L([
      `The rate is the number of recordable cases multiplied by 200,000 and divided by the hours worked: TRIR = cases × 200,000 / hours. The constant 200,000 is the number of hours that 100 employees work in a year at 40 hours a week for 50 weeks, so the result reads as cases per 100 full-time workers.`,
      `Hours worked means the hours actually worked by all employees in the period, not the paid hours or the headcount times a nominal year. If you only know the number of workers, 2,000 hours per full-time worker and year is the same assumption that sits behind the constant. The calculator shows the full-time equivalent as hours divided by 2,000.`,
      `A rate is only comparable when the case definition, the period and the hours are the same. In the United States the private-industry rate was reported as 2.3 cases per 100 full-time workers in 2024, with 1.6 in real estate and rental and 3.2 in public administration; the default benchmark in the calculator is 2.3, and you can replace it with the rate of your own industry. Small hour counts make the rate swing strongly, so one more case at a small site changes it a lot.`,
    ], [
      `Die Rate ist die Zahl der erfassten Fälle mal 200.000, geteilt durch die Arbeitsstunden: TRIR = Fälle × 200.000 / Stunden. Die Konstante 200.000 ist die Stundenzahl, die 100 Beschäftigte bei 40 Stunden pro Woche und 50 Wochen im Jahr leisten; das Ergebnis lässt sich also als Fälle je 100 Vollzeitkräfte lesen.`,
      `Arbeitsstunden sind die tatsächlich von allen Beschäftigten im Zeitraum geleisteten Stunden, nicht die bezahlten Stunden und nicht die Kopfzahl mal einem Nennjahr. Kennen Sie nur die Beschäftigtenzahl, steht 2.000 Stunden je Vollzeitkraft und Jahr hinter derselben Annahme wie die Konstante. Der Rechner zeigt die Vollzeitäquivalente als Stunden geteilt durch 2.000.`,
      `Eine Rate ist nur vergleichbar, wenn Falldefinition, Zeitraum und Stunden übereinstimmen. In den USA wurde die Rate der Privatwirtschaft für 2024 mit 2,3 Fällen je 100 Vollzeitkräfte angegeben, bei 1,6 im Bereich Immobilien und Vermietung und 3,2 in der öffentlichen Verwaltung; der Standard-Vergleichswert im Rechner ist 2,3 und lässt sich durch die Rate Ihrer Branche ersetzen. Bei kleinen Stundenzahlen schwankt die Rate stark, ein zusätzlicher Fall an einem kleinen Standort verändert sie deutlich.`,
    ]),
    example: { inputs: {}, text: L(
      `A site with 3 recordable cases in 400,000 hours worked has a rate of {rate}. That equals {fte}, and {vs} of the 2.3 benchmark, at which about {exp} would be expected. With 12 cases in 1,000,000 hours the rate is 2.40, and 5 cases in 250,000 hours give 4.00.`,
      `Ein Standort mit 3 erfassten Fällen in 400.000 Arbeitsstunden hat eine Rate von {rate}. Das entspricht {fte} und {vs} des Vergleichswerts 2,3, bei dem etwa {exp} zu erwarten wären. Mit 12 Fällen in 1.000.000 Stunden beträgt die Rate 2,40, mit 5 Fällen in 250.000 Stunden 4,00.`) },
    mistakes: L([
      `Do not use headcount times 2,080 or paid hours without saying so. Use the hours actually worked, and keep the same method every period.`,
      `Do not compare your rate with an industry figure that counts different cases, for example only lost-time cases.`,
      `Do not read much into a rate from a few hundred thousand hours. One case moves it a lot.`,
      `Do not mix periods. A rate for six months and a benchmark for a full year use different hours, so use the rate and the hours of the same period.`,
    ], [
      `Nicht Kopfzahl mal 2.080 oder bezahlte Stunden ohne Hinweis verwenden. Die tatsächlich geleisteten Stunden nehmen und die Methode jede Periode beibehalten.`,
      `Die Rate nicht mit einer Branchenzahl vergleichen, die andere Fälle zählt, etwa nur Fälle mit Ausfalltagen.`,
      `Aus einer Rate über wenige hunderttausend Stunden nicht zu viel ableiten. Ein Fall verschiebt sie stark.`,
      `Zeiträume nicht mischen. Eine Rate für sechs Monate und ein Vergleichswert für ein ganzes Jahr nutzen unterschiedliche Stunden, also Rate und Stunden desselben Zeitraums verwenden.`,
    ]),
    faq: L([
      { q: 'How do I calculate TRIR?', a: 'Multiply the number of recordable cases by 200,000 and divide by the total hours worked. 3 cases in 400,000 hours gives 3 × 200,000 / 400,000 = 1.50.' },
      { q: 'Why 200,000 hours?', a: 'It is the yearly hours of 100 full-time workers at 40 hours a week for 50 weeks, so the rate reads as cases per 100 full-time workers.' },
      { q: 'What is a good TRIR?', a: 'Compare with your own industry, not a general number. The US private-industry rate was reported as 2.3 in 2024, but industries range from about 1.6 to 3.2 in the examples published, so a rate is only meaningful against a comparable group.' },
    ], [
      { q: 'Wie berechne ich die TRIR?', a: 'Die Zahl der erfassten Fälle mit 200.000 multiplizieren und durch die gesamten Arbeitsstunden teilen. 3 Fälle in 400.000 Stunden ergeben 3 × 200.000 / 400.000 = 1,50.' },
      { q: 'Warum 200.000 Stunden?', a: 'Das sind die Jahresstunden von 100 Vollzeitkräften bei 40 Stunden pro Woche und 50 Wochen, die Rate liest sich also als Fälle je 100 Vollzeitkräfte.' },
      { q: 'Was ist eine gute TRIR?', a: 'Vergleichen Sie mit Ihrer eigenen Branche, nicht mit einer allgemeinen Zahl. Die Rate der US-Privatwirtschaft wurde für 2024 mit 2,3 angegeben, die veröffentlichten Branchenbeispiele reichen aber von etwa 1,6 bis 3,2; eine Rate ist nur gegenüber einer vergleichbaren Gruppe aussagekräftig.' },
    ]),
    sources: [
      { t: 'Total recordable incident rate: cases × 200,000 / hours worked; 200,000 = 100 workers × 40 h × 50 weeks; US private industry 2.3 in 2024 (Wikipedia, secondary source citing BLS and industry pages)', u: 'https://en.wikipedia.org/wiki/Total_recordable_incident_rate' },
    ],
    related: ['twa', 'ndose', 'mix', 'ach'],
  },
  // wbgt ---------------------------------------------------------------------
  {
    id: 'wbgt',
    verified: '2026-12-20', updated: '2026-12-20',
    slug: L('wbgt-calculator', 'wbgt-rechner'),
    nav: L('WBGT (heat stress)', 'WBGT (Hitzebelastung)'),
    short: L('Calculate the wet-bulb globe temperature (WBGT) from natural wet-bulb, globe and air temperature, outdoors in sun or indoors.',
             'Den WBGT-Index aus natürlicher Feuchtkugel-, Globe- und Lufttemperatur berechnen, im Freien bei Sonne oder in Innenräumen.'),
    title: L('WBGT Calculator – Wet Bulb Globe Temperature (Outdoor and Indoor)', 'WBGT-Rechner – Wet Bulb Globe Temperature (außen und innen)'),
    h1: L('WBGT calculator (wet bulb globe temperature)', 'WBGT-Rechner (Wet Bulb Globe Temperature)'),
    desc: L('Calculate WBGT in °C or °F: outdoors 0.7 × wet bulb + 0.2 × globe + 0.1 × air, indoors 0.7 × wet bulb + 0.3 × globe. Example: 25, 40 and 32 °C give 28.7 °C.',
            'WBGT in °C oder °F berechnen: außen 0,7 × Feuchtkugel + 0,2 × Globe + 0,1 × Luft, innen 0,7 × Feuchtkugel + 0,3 × Globe. Beispiel: 25, 40 und 32 °C ergeben 28,7 °C.'),
    lead: L('The wet-bulb globe temperature combines humidity, radiant heat and air temperature into one number that is used to judge heat stress at work. Enter the three readings from a WBGT meter or the three sensors, choose outdoor or indoor, and read the index and the heat category it falls in.',
            'Der WBGT-Index fasst Luftfeuchte, Strahlungswärme und Lufttemperatur in einer Zahl zusammen, mit der Hitzebelastung am Arbeitsplatz beurteilt wird. Geben Sie die drei Messwerte eines WBGT-Messgeräts oder der drei Fühler ein, wählen Sie außen oder innen und lesen Sie Index und Hitzekategorie ab.'),
    fields: [
      { id: 'mode', type: 'select', def: 'out', span: true, label: L('Setting', 'Situation'),
        options: [{ v: 'out', t: L('Outdoors in sunshine', 'Im Freien bei Sonne') }, { v: 'in', t: L('Indoors, or outdoors without a solar load', 'Innen oder im Freien ohne Sonneneinstrahlung') }] },
      { id: 'unit', type: 'select', def: 'c', label: L('Temperature unit', 'Temperatureinheit'),
        options: [{ v: 'c', t: L('°C', '°C') }, { v: 'f', t: L('°F', '°F') }] },
      { id: 'tw', type: 'number', def: 25, label: L('Natural wet-bulb temperature', 'Natürliche Feuchtkugeltemperatur') },
      { id: 'tg', type: 'number', def: 40, label: L('Globe temperature', 'Globetemperatur') },
      { id: 'td', type: 'number', def: 32, label: L('Air (dry-bulb) temperature, outdoors only', 'Lufttemperatur (trocken), nur im Freien') },
    ],
    rows: { wbgt: L('WBGT', 'WBGT'), flag: L('Heat category (US military flag)', 'Hitzekategorie (US-Militärflagge)') },
    compute: function (v, F) {
      if (v.tw === null || v.tg === null) return null;
      var out = v.mode !== 'in';
      if (out && v.td === null) return null;
      var w = out ? 0.7 * v.tw + 0.2 * v.tg + 0.1 * v.td : 0.7 * v.tw + 0.3 * v.tg;
      var r = Math.round(w * 10) / 10;
      var f = v.unit === 'f';
      var cut = f ? [82, 85, 88, 90] : [27.8, 29.5, 31.1, 32.2];
      var cat = r < cut[0] ? 'White (below the low band)' : r < cut[1] ? 'Green (low)' : r < cut[2] ? 'Yellow (moderate)' : r < cut[3] ? 'Red (severe)' : 'Black (extreme)';
      return [
        { k: 'wbgt', v: F(w, 1), u: f ? '°F' : '°C' },
        { k: 'flag', v: cat, u: '' },
      ];
    },
    how: L([
      `Outdoors in sunshine the index is WBGT = 0.7 × natural wet-bulb + 0.2 × globe + 0.1 × air temperature. Indoors, or outdoors without a solar load, the air temperature drops out and the index is WBGT = 0.7 × natural wet-bulb + 0.3 × globe. The weights add up to one, so the formula works in °C or °F as long as all three readings use the same unit.`,
      `The natural wet-bulb reading carries humidity and air movement, the black globe reflects radiant heat, and the dry-bulb air temperature only matters in sunshine. Use a natural (unventilated) wet bulb and a standard black globe. A psychrometric wet-bulb from a fan-ventilated sling psychrometer is not the same measurement and gives a different result.`,
      `The result is the raw index. Clothing, work rate and acclimatization change what is acceptable, and these are handled with adjustments and limit values from NIOSH, ACGIH or ISO 7243, not by this formula. The heat category shown here follows the US military flag bands used in the NIOSH criteria document for fluid replacement: below 82 °F (27.8 °C) white, 82–84.9 °F green, 85–87.9 °F yellow, 88–89.9 °F red and 90 °F (32.2 °C) or more black.`,
    ], [
      `Im Freien bei Sonne gilt WBGT = 0,7 × natürliche Feuchtkugel + 0,2 × Globe + 0,1 × Lufttemperatur. Innen oder im Freien ohne Sonneneinstrahlung entfällt die Lufttemperatur, es gilt WBGT = 0,7 × natürliche Feuchtkugel + 0,3 × Globe. Die Gewichte ergeben zusammen eins, die Formel gilt daher in °C wie in °F, solange alle drei Messwerte dieselbe Einheit haben.`,
      `Die natürliche Feuchtkugel erfasst Luftfeuchte und Luftbewegung, das schwarze Globe die Strahlungswärme, und die trockene Lufttemperatur zählt nur bei Sonne. Verwenden Sie eine natürliche (unbelüftete) Feuchtkugel und ein Standard-Schwarzkugelthermometer. Eine psychrometrische Feuchtkugel aus einem belüfteten Schleuderpsychrometer ist nicht dieselbe Messung und liefert ein anderes Ergebnis.`,
      `Das Ergebnis ist der Rohwert. Kleidung, Arbeitsintensität und Akklimatisierung verändern das Zulässige und werden über Korrekturen und Grenzwerte von NIOSH, ACGIH oder ISO 7243 berücksichtigt, nicht über diese Formel. Die angezeigte Hitzekategorie folgt den Flaggenbereichen des US-Militärs, die auch im NIOSH-Kriteriendokument für die Flüssigkeitszufuhr verwendet werden: unter 82 °F (27,8 °C) weiß, 82–84,9 °F grün, 85–87,9 °F gelb, 88–89,9 °F rot und ab 90 °F (32,2 °C) schwarz.`,
    ]),
    example: { inputs: {}, text: L(
      `Outdoors in sunshine with a natural wet-bulb of 25 °C, a globe of 40 °C and an air temperature of 32 °C the index is {wbgt}, category {flag}. The same readings indoors give 0.7 × 25 + 0.3 × 40 = 29.5 °C, which is in the yellow band. In °F, 77, 104 and 90 °F outdoors give 83.7 °F.`,
      `Im Freien bei Sonne mit natürlicher Feuchtkugel 25 °C, Globe 40 °C und Lufttemperatur 32 °C beträgt der Index {wbgt}, Kategorie {flag}. Dieselben Messwerte innen ergeben 0,7 × 25 + 0,3 × 40 = 29,5 °C, das liegt im gelben Bereich. In °F ergeben 77, 104 und 90 °F im Freien 83,7 °F.`) },
    mistakes: L([
      `Do not use a ventilated or psychrometric wet-bulb value. The formula needs the natural wet-bulb.`,
      `Do not use the outdoor formula in the shade or indoors. Use the indoor formula when there is no solar load.`,
      `Do not mix °C and °F between the three readings.`,
      `Do not treat the heat category as a work limit. Work/rest schedules depend on workload, clothing and acclimatization, so use the limit values of your standard.`,
    ], [
      `Keine belüftete oder psychrometrische Feuchtkugeltemperatur verwenden. Die Formel braucht die natürliche Feuchtkugel.`,
      `Die Außenformel nicht im Schatten oder innen verwenden. Ohne Sonneneinstrahlung gilt die Innenformel.`,
      `°C und °F nicht zwischen den drei Messwerten mischen.`,
      `Die Hitzekategorie nicht als Arbeitsgrenze lesen. Arbeits-/Ruhezeiten hängen von Arbeitsschwere, Kleidung und Akklimatisierung ab, nutzen Sie also die Grenzwerte Ihrer Norm.`,
    ]),
    faq: L([
      { q: 'How do I calculate WBGT?', a: 'Outdoors in sunshine: 0.7 × natural wet-bulb + 0.2 × globe + 0.1 × air temperature. Indoors or without sun: 0.7 × natural wet-bulb + 0.3 × globe. For 25, 40 and 32 °C outdoors that is 17.5 + 8 + 3.2 = 28.7 °C.' },
      { q: 'Can I use WBGT in °F?', a: 'Yes. The weights add up to one, so the same formula works in °C or °F if all three readings use the same unit. 77, 104 and 90 °F outdoors give 83.7 °F.' },
      { q: 'What is the difference between WBGT and the heat index?', a: 'WBGT also includes radiant heat from the sun or hot equipment through the globe reading, while the heat index uses only air temperature and humidity. WBGT is the index used by NIOSH, OSHA and ACGIH for workplace heat stress.' },
    ], [
      { q: 'Wie berechne ich den WBGT?', a: 'Im Freien bei Sonne: 0,7 × natürliche Feuchtkugel + 0,2 × Globe + 0,1 × Lufttemperatur. Innen oder ohne Sonne: 0,7 × natürliche Feuchtkugel + 0,3 × Globe. Für 25, 40 und 32 °C im Freien ergibt das 17,5 + 8 + 3,2 = 28,7 °C.' },
      { q: 'Kann ich den WBGT in °F verwenden?', a: 'Ja. Die Gewichte ergeben zusammen eins, dieselbe Formel gilt in °C oder °F, wenn alle drei Messwerte dieselbe Einheit haben. 77, 104 und 90 °F im Freien ergeben 83,7 °F.' },
      { q: 'Was unterscheidet WBGT vom Hitzeindex?', a: 'Der WBGT berücksichtigt über die Globetemperatur auch Strahlungswärme von Sonne oder heißen Anlagen, der Hitzeindex nur Lufttemperatur und Feuchte. Der WBGT ist der Index, den NIOSH, OSHA und ACGIH für die Hitzebelastung am Arbeitsplatz verwenden.' },
    ]),
    sources: [
      { t: 'NIOSH Criteria for a Recommended Standard: Occupational Exposure to Heat and Hot Environments (2016-106): WBGT indoors = 0.7 tnwb + 0.3 tg, outdoors = 0.7 tnwb + 0.2 tg + 0.1 ta; Table 8-1 WBGT bands in °F', u: 'https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf' },
      { t: 'Wet-bulb globe temperature: sensors, formulas, ISO 7243 and heat flag colors by WBGT (Wikipedia, secondary source; its indoor formula text shows air temperature, which differs from the NIOSH formula above, so the NIOSH formula is used)', u: 'https://en.wikipedia.org/wiki/Wet-bulb_globe_temperature' },
    ],
    related: ['hsl', 'twa', 'trir', 'ach'],
  },
  // hi -----------------------------------------------------------------------
  {
    id: 'hi',
    verified: '2026-12-23', updated: '2026-12-23',
    slug: L('heat-index-calculator', 'hitzeindex-rechner'),
    nav: L('Heat index (feels-like)', 'Hitzeindex (gefühlte Temperatur)'),
    short: L('Calculate the heat index from air temperature and relative humidity with the Rothfusz regression, in °F or °C, with the caution category.',
             'Den Hitzeindex aus Lufttemperatur und relativer Feuchte mit der Rothfusz-Regression berechnen, in °F oder °C, mit Warnstufe.'),
    title: L('Heat Index Calculator – Rothfusz Regression in °F and °C', 'Hitzeindex-Rechner – Rothfusz-Regression in °F und °C'),
    h1: L('Heat index calculator (air temperature and humidity)', 'Hitzeindex-Rechner (Lufttemperatur und Luftfeuchte)'),
    desc: L('Calculate the heat index from air temperature and relative humidity with the Rothfusz regression, in °F or °C. Example: 96 °F and 65% give 121 °F (49.5 °C).',
            'Den Hitzeindex aus Lufttemperatur und relativer Feuchte mit der Rothfusz-Regression berechnen, in °F oder °C. Beispiel: 96 °F und 65 % ergeben 121 °F (49,5 °C).'),
    lead: L('The heat index is the temperature the body seems to feel when humidity is added to the air temperature. Enter the air temperature and the relative humidity, and the calculator returns the heat index and the caution category. It uses the Rothfusz regression, which is fitted for temperatures from 80 °F and humidity from 40%.',
            'Der Hitzeindex ist die Temperatur, die der Körper empfindet, wenn man die Luftfeuchte zur Lufttemperatur hinzunimmt. Geben Sie Lufttemperatur und relative Feuchte ein, der Rechner liefert den Hitzeindex und die Warnstufe. Er nutzt die Rothfusz-Regression, die für Temperaturen ab 80 °F und Feuchten ab 40 % angepasst ist.'),
    fields: [
      { id: 'unit', type: 'select', def: 'f', label: L('Temperature unit', 'Temperatureinheit'),
        options: [{ v: 'f', t: L('°F', '°F') }, { v: 'c', t: L('°C', '°C') }] },
      { id: 't', type: 'number', def: 96, label: L('Air (dry-bulb) temperature', 'Lufttemperatur (trocken)') },
      { id: 'rh', type: 'number', def: 65, label: L('Relative humidity, %', 'Relative Feuchte, %') },
    ],
    rows: { hi: L('Heat index', 'Hitzeindex'), alt: L('Heat index in the other unit', 'Hitzeindex in der anderen Einheit'), cat: L('Category (shade values)', 'Stufe (Werte im Schatten)'), fit: L('Fit range', 'Gültigkeitsbereich') },
    compute: function (v, F) {
      if (v.t === null || v.rh === null || v.rh < 0 || v.rh > 100) return null;
      var f = v.unit !== 'c';
      var k = f
        ? [-42.379, 2.04901523, 10.14333127, -0.22475541, -6.83783e-3, -5.481717e-2, 1.22874e-3, 8.5282e-4, -1.99e-6]
        : [-8.78469475556, 1.61139411, 2.33854883889, -0.14611605, -0.012308094, -0.0164248277778, 2.211732e-3, 7.2546e-4, -3.582e-6];
      var T = v.t, R = v.rh;
      var h = k[0] + k[1] * T + k[2] * R + k[3] * T * R + k[4] * T * T + k[5] * R * R + k[6] * T * T * R + k[7] * T * R * R + k[8] * T * T * R * R;
      var hc = f ? (h - 32) / 1.8 : h;
      var r = Math.round(hc * 10) / 10;
      var cat = r < 27 ? 'Below the caution band' : r < 32 ? 'Caution' : r < 41 ? 'Extreme caution' : r < 54 ? 'Danger' : 'Extreme danger';
      var tf = f ? T : T * 1.8 + 32;
      var fit = tf >= 80 && R >= 40 ? 'Inside (80 °F and 40% or more)' : 'Outside: treat as a rough estimate';
      return [
        { k: 'hi', v: F(h, 1), u: f ? '°F' : '°C' },
        { k: 'alt', v: F(f ? hc : h * 1.8 + 32, 1), u: f ? '°C' : '°F', minor: true },
        { k: 'cat', v: cat, u: '' },
        { k: 'fit', v: fit, u: '', minor: true },
      ];
    },
    how: L([
      `The heat index combines air temperature T and relative humidity R in one regression: HI = c1 + c2·T + c3·R + c4·T·R + c5·T² + c6·R² + c7·T²·R + c8·T·R² + c9·T²·R². In °F the coefficients are c1 = −42.379, c2 = 2.04901523, c3 = 10.14333127, c4 = −0.22475541, c5 = −6.83783×10⁻³, c6 = −5.481717×10⁻², c7 = 1.22874×10⁻³, c8 = 8.5282×10⁻⁴ and c9 = −1.99×10⁻⁶. A separate set of coefficients works directly in °C.`,
      `The regression is a fit to a model of the human body and is stated to be accurate to about 1.3 °F, within a temperature of at least 80 °F and a relative humidity of at least 40%. Outside that range the calculator still evaluates the formula but marks the result as a rough estimate. The categories use the °C bands for values in the shade: 27 to 32 °C caution, 32 to 41 °C extreme caution, 41 to 54 °C danger and above 54 °C extreme danger.`,
      `Full sunshine can raise the heat index by up to 8 °C (14 °F). The heat index assumes a healthy person with easy access to water and shade, and it does not include radiant heat from the sun or hot equipment. For work in the sun or near heat sources use the WBGT, and for work limits use the NIOSH limits, not this index.`,
    ], [
      `Der Hitzeindex verknüpft Lufttemperatur T und relative Feuchte R in einer Regression: HI = c1 + c2·T + c3·R + c4·T·R + c5·T² + c6·R² + c7·T²·R + c8·T·R² + c9·T²·R². In °F lauten die Koeffizienten c1 = −42,379, c2 = 2,04901523, c3 = 10,14333127, c4 = −0,22475541, c5 = −6,83783×10⁻³, c6 = −5,481717×10⁻², c7 = 1,22874×10⁻³, c8 = 8,5282×10⁻⁴ und c9 = −1,99×10⁻⁶. Ein eigener Koeffizientensatz gilt direkt in °C.`,
      `Die Regression ist eine Anpassung an ein Modell des menschlichen Körpers und gilt als auf etwa 1,3 °F genau, bei einer Temperatur von mindestens 80 °F und einer relativen Feuchte von mindestens 40 %. Außerhalb dieses Bereichs wertet der Rechner die Formel trotzdem aus, kennzeichnet das Ergebnis aber als grobe Schätzung. Die Stufen nutzen die °C-Bänder für Werte im Schatten: 27 bis 32 °C Vorsicht, 32 bis 41 °C erhöhte Vorsicht, 41 bis 54 °C Gefahr und über 54 °C extreme Gefahr.`,
      `Volle Sonne kann den Hitzeindex um bis zu 8 °C (14 °F) erhöhen. Der Hitzeindex setzt eine gesunde Person mit leichtem Zugang zu Wasser und Schatten voraus und enthält keine Strahlungswärme von Sonne oder heißen Anlagen. Für Arbeit in der Sonne oder nahe Wärmequellen nutzen Sie den WBGT, für Arbeitsgrenzen die NIOSH-Grenzwerte, nicht diesen Index.`,
    ]),
    example: { inputs: {}, text: L(
      `At an air temperature of 96 °F and a relative humidity of 65% the heat index is {hi}, which is {alt}, category {cat}. At 90 °F and 70% it is about 105.9 °F, and at 32 °C and 70% about 40.4 °C. In full sun add up to 14 °F.`,
      `Bei einer Lufttemperatur von 96 °F und einer relativen Feuchte von 65 % beträgt der Hitzeindex {hi}, das sind {alt}, Stufe {cat}. Bei 90 °F und 70 % sind es etwa 105,9 °F, bei 32 °C und 70 % etwa 40,4 °C. In voller Sonne kommen bis zu 14 °F hinzu.`) },
    mistakes: L([
      `Do not use the heat index for work in the sun or near hot equipment. It has no radiant heat term.`,
      `Do not trust values below 80 °F or 40% humidity. The regression is not fitted there.`,
      `Do not mix units. Choose °F or °C and enter the temperature in that unit.`,
      `Do not treat the category as a work limit. Use the WBGT and the NIOSH limits for that.`,
    ], [
      `Den Hitzeindex nicht für Arbeit in der Sonne oder nahe heißer Anlagen verwenden. Er hat keinen Strahlungsterm.`,
      `Werten unter 80 °F oder 40 % Feuchte nicht trauen. Die Regression ist dort nicht angepasst.`,
      `Einheiten nicht mischen. °F oder °C wählen und die Temperatur in dieser Einheit eingeben.`,
      `Die Stufe nicht als Arbeitsgrenze lesen. Dafür gelten WBGT und die NIOSH-Grenzwerte.`,
    ]),
    faq: L([
      { q: 'How do you calculate the heat index?', a: 'With the Rothfusz regression HI = c1 + c2·T + c3·R + c4·T·R + c5·T² + c6·R² + c7·T²·R + c8·T·R² + c9·T²·R², where T is the air temperature in °F and R the relative humidity in percent. For 96 °F and 65% it gives 121 °F.' },
      { q: 'What is the difference between heat index and WBGT?', a: 'The heat index uses only air temperature and humidity, while the WBGT also includes radiant heat through the globe reading. For work in the sun or near hot equipment the WBGT is the better measure.' },
      { q: 'Does sunshine change the heat index?', a: 'Yes. Full sunshine can increase heat index values by up to 8 °C (14 °F). The calculator gives the value for the shade.' },
    ], [
      { q: 'Wie berechnet man den Hitzeindex?', a: 'Mit der Rothfusz-Regression HI = c1 + c2·T + c3·R + c4·T·R + c5·T² + c6·R² + c7·T²·R + c8·T·R² + c9·T²·R², mit T als Lufttemperatur in °F und R als relativer Feuchte in Prozent. Für 96 °F und 65 % ergibt sie 121 °F.' },
      { q: 'Was unterscheidet Hitzeindex und WBGT?', a: 'Der Hitzeindex nutzt nur Lufttemperatur und Feuchte, der WBGT berücksichtigt über die Globetemperatur auch Strahlungswärme. Für Arbeit in der Sonne oder nahe heißer Anlagen ist der WBGT das bessere Maß.' },
      { q: 'Ändert Sonne den Hitzeindex?', a: 'Ja. Volle Sonne kann den Hitzeindex um bis zu 8 °C (14 °F) erhöhen. Der Rechner liefert den Wert für den Schatten.' },
    ]),
    sources: [
      { t: 'Heat index (Wikipedia, secondary source): Rothfusz regression and coefficients in °F and °C, fit range of 80 °F and 40% humidity, accuracy of ±1.3 °F, shade category bands, up to 8 °C increase in full sun, worked example 96 °F and 65% = 121 °F. The National Weather Service pages could not be opened, so its table was not checked directly', u: 'https://en.wikipedia.org/wiki/Heat_index' },
    ],
    related: ['wbgt', 'hsl', 'twa', 'ach'],
  },
  // rnle ---------------------------------------------------------------------
  {
    id: 'rnle',
    verified: '2026-12-24', updated: '2026-12-24',
    slug: L('niosh-lifting-equation-calculator', 'niosh-hebeformel-rechner'),
    nav: L('NIOSH lifting equation (RWL, LI)', 'NIOSH-Hebeformel (RWL, LI)'),
    short: L('Calculate the recommended weight limit (RWL) and lifting index (LI) of the revised NIOSH lifting equation for one manual lifting task, in kg and cm or lb and inches.',
             'Das empfohlene Lastgewicht (RWL) und den Lifting Index (LI) der überarbeiteten NIOSH-Hebeformel für eine manuelle Hebeaufgabe berechnen, in kg und cm oder lb und Zoll.'),
    title: L('NIOSH Lifting Equation Calculator – RWL and Lifting Index', 'NIOSH-Hebeformel-Rechner – RWL und Lifting Index'),
    h1: L('NIOSH lifting equation calculator (RWL and lifting index)', 'NIOSH-Hebeformel-Rechner (RWL und Lifting Index)'),
    desc: L('Calculate the revised NIOSH lifting equation: RWL = LC × HM × VM × DM × AM × FM × CM and LI = load / RWL. Example: 15 kg lifted at H 35 cm, V 60 cm gives RWL 13.9 kg.',
            'Die überarbeitete NIOSH-Hebeformel berechnen: RWL = LC × HM × VM × DM × AM × FM × CM und LI = Last / RWL. Beispiel: 15 kg bei H 35 cm, V 60 cm ergibt RWL 13,9 kg.'),
    lead: L('The revised NIOSH lifting equation gives the recommended weight limit (RWL) for a two-handed manual lift: a load constant that is reduced by multipliers for how far away, how high, how far and how twisted the lift is, how often it is repeated and how good the grip is. The lifting index (LI) divides the load by the RWL. Enter one lift at the origin or the destination, and read the RWL and the LI.',
            'Die überarbeitete NIOSH-Hebeformel liefert das empfohlene Lastgewicht (RWL) für ein beidhändiges manuelles Heben: eine Lastkonstante, die durch Faktoren für Entfernung, Höhe, Hubweg, Verdrehung, Häufigkeit und Griffqualität verringert wird. Der Lifting Index (LI) teilt die Last durch den RWL. Geben Sie ein Heben am Anfang oder am Ende ein und lesen Sie RWL und LI ab.'),
    fields: [
      { id: 'unit', type: 'select', def: 'm', label: L('Units', 'Einheiten'),
        options: [{ v: 'm', t: L('kg and cm', 'kg und cm') }, { v: 'u', t: L('lb and inches', 'lb und Zoll') }] },
      { id: 'l', type: 'number', def: 15, label: L('Load weight L, kg or lb', 'Lastgewicht L, kg oder lb') },
      { id: 'h', type: 'number', def: 35, label: L('Horizontal distance H of the hands from the ankles, cm or in', 'Horizontaler Abstand H der Hände zu den Knöcheln, cm oder Zoll') },
      { id: 'vv', type: 'number', def: 60, label: L('Vertical height V of the hands above the floor, cm or in', 'Vertikale Höhe V der Hände über dem Boden, cm oder Zoll') },
      { id: 'd', type: 'number', def: 40, label: L('Vertical travel distance D, cm or in', 'Vertikaler Hubweg D, cm oder Zoll') },
      { id: 'a', type: 'number', def: 0, label: L('Asymmetry angle A, degrees', 'Asymmetriewinkel A, Grad') },
      { id: 'fm', type: 'number', def: 1, label: L('Frequency multiplier FM from Table 5 (1.00 if rare)', 'Frequenzfaktor FM aus Tabelle 5 (1,00 bei seltenem Heben)') },
      { id: 'cp', type: 'select', def: 'fair', label: L('Coupling quality', 'Griffqualität'),
        options: [{ v: 'good', t: L('Good', 'Gut') }, { v: 'fair', t: L('Fair', 'Mittel') }, { v: 'poor', t: L('Poor', 'Schlecht') }] },
    ],
    rows: { rwl: L('Recommended weight limit (RWL)', 'Empfohlenes Lastgewicht (RWL)'), li: L('Lifting index (LI)', 'Lifting Index (LI)'), hm: L('Horizontal multiplier HM', 'Horizontalfaktor HM'), vm: L('Vertical multiplier VM', 'Vertikalfaktor VM'), dm: L('Distance multiplier DM', 'Hubwegfaktor DM'), am: L('Asymmetric multiplier AM', 'Asymmetriefaktor AM'), cm: L('Coupling multiplier CM', 'Griffaktor CM') },
    compute: function (v, F) {
      if ([v.l, v.h, v.vv, v.d, v.a, v.fm].some(function (x) { return x === null; })) return null;
      if (v.l <= 0 || v.h <= 0 || v.vv < 0 || v.d < 0 || v.a < 0 || v.fm < 0 || v.fm > 1) return null;
      var us = v.unit === 'u';
      var lc = us ? 51 : 23;
      var hMin = us ? 10 : 25, hMax = us ? 25 : 63, vMax = us ? 70 : 175, v0 = us ? 30 : 75, dMin = us ? 10 : 25;
      var hm = v.h <= hMin ? 1 : v.h > hMax ? 0 : (us ? 10 : 25) / v.h;
      var vm = v.vv > vMax ? 0 : 1 - (us ? 0.0075 : 0.003) * Math.abs(v.vv - v0);
      var dm = 0.82 + (us ? 1.8 : 4.5) / Math.max(v.d, dMin);
      var am = v.a > 135 ? 0 : 1 - 0.0032 * v.a;
      var cm = v.cp === 'poor' ? 0.9 : v.cp === 'fair' ? (v.vv < v0 ? 0.95 : 1) : 1;
      var rwl = lc * hm * vm * dm * am * v.fm * cm;
      return [
        { k: 'rwl', v: F(rwl, 1), u: us ? 'lb' : 'kg' },
        { k: 'li', v: rwl > 0 ? F(v.l / rwl, 2) : 'not defined (RWL is zero)', u: '' },
        { k: 'hm', v: F(hm, 2), u: '', minor: true },
        { k: 'vm', v: F(vm, 2), u: '', minor: true },
        { k: 'dm', v: F(dm, 2), u: '', minor: true },
        { k: 'am', v: F(am, 2), u: '', minor: true },
        { k: 'cm', v: F(cm, 2), u: '', minor: true },
      ];
    },
    how: L([
      `The revised NIOSH lifting equation is RWL = LC × HM × VM × DM × AM × FM × CM. The load constant LC is 23 kg (51 lb). The horizontal multiplier is HM = 25/H in cm (10/H in inches), the vertical multiplier VM = 1 − 0.003 |V − 75| in cm (1 − 0.0075 |V − 30| in inches), the distance multiplier DM = 0.82 + 4.5/D in cm (0.82 + 1.8/D in inches) and the asymmetric multiplier AM = 1 − 0.0032 A. The frequency multiplier FM comes from Table 5 of the manual and the coupling multiplier CM from Table 7.`,
      `Limits apply: HM is 1.0 when H is 25 cm (10 in) or less and 0 when H is greater than 63 cm (25 in); VM is 0 when V is greater than 70 in (175 cm); D below 25 cm (10 in) is treated as 25 cm (10 in); and AM is 0 when A is greater than 135°, which makes the RWL zero. The coupling multiplier is 1.00 for a good coupling, 0.90 for a poor one and, for a fair one, 0.95 when V is below 75 cm (30 in) and 1.00 at or above it. Enter FM from Table 5 of the manual: it depends on lifts per minute, the work duration and V.`,
      `The lifting index is LI = load weight / RWL. NIOSH regards lifting tasks with an LI above 1.0 as posing an increased risk of lifting-related low back pain for some of the workforce, and the goal is to design jobs for an LI of 1.0 or less. Some experts agree that nearly all workers are at increased risk above an LI of 3.0. This calculator covers one single task at one point of the lift. For multiple tasks, use the composite lifting index of the manual.`,
    ], [
      `Die überarbeitete NIOSH-Hebeformel lautet RWL = LC × HM × VM × DM × AM × FM × CM. Die Lastkonstante LC beträgt 23 kg (51 lb). Der Horizontalfaktor ist HM = 25/H in cm (10/H in Zoll), der Vertikalfaktor VM = 1 − 0,003 |V − 75| in cm (1 − 0,0075 |V − 30| in Zoll), der Hubwegfaktor DM = 0,82 + 4,5/D in cm (0,82 + 1,8/D in Zoll) und der Asymmetriefaktor AM = 1 − 0,0032 A. Der Frequenzfaktor FM stammt aus Tabelle 5 des Handbuchs, der Griffaktor CM aus Tabelle 7.`,
      `Es gelten Grenzen: HM ist 1,0 bei H bis 25 cm (10 Zoll) und 0 bei H über 63 cm (25 Zoll); VM ist 0 bei V über 70 Zoll (175 cm); D unter 25 cm (10 Zoll) wird als 25 cm (10 Zoll) behandelt; und AM ist 0 bei A über 135°, wodurch der RWL null wird. Der Griffaktor beträgt 1,00 bei gutem Griff, 0,90 bei schlechtem und bei mittlerem 0,95, wenn V unter 75 cm (30 Zoll) liegt, sonst 1,00. Tragen Sie FM aus Tabelle 5 des Handbuchs ein: Er hängt von Hüben pro Minute, Arbeitsdauer und V ab.`,
      `Der Lifting Index ist LI = Lastgewicht / RWL. NIOSH sieht Hebeaufgaben mit einem LI über 1,0 als erhöhtes Risiko für hebebedingte Rückenschmerzen für einen Teil der Beschäftigten, und das Ziel ist, Arbeitsplätze auf einen LI von höchstens 1,0 zu gestalten. Einige Fachleute stimmen zu, dass nahezu alle Beschäftigten über einem LI von 3,0 ein erhöhtes Risiko tragen. Dieser Rechner deckt eine einzelne Aufgabe an einem Punkt des Hubs ab. Für mehrere Aufgaben nutzen Sie den zusammengesetzten Lifting Index des Handbuchs.`,
    ]),
    example: { inputs: {}, text: L(
      `For a 15 kg load lifted with the hands 35 cm from the ankles, 60 cm above the floor, over a 40 cm travel, without twisting and a fair grip, the RWL is {rwl} and the lifting index is {li}, just above 1.0. In the NIOSH manual a 44 lb reel lifted at H 23 in, V 15 in and D 48 in with a fair grip has an RWL of 16.3 lb on the worksheet; the exact formula gives 16.0 lb because the worksheet rounds each multiplier to two decimals.`,
      `Bei einer Last von 15 kg, die mit den Händen 35 cm von den Knöcheln und 60 cm über dem Boden über einen Hubweg von 40 cm ohne Verdrehung und mit mittlerem Griff gehoben wird, beträgt der RWL {rwl} und der Lifting Index {li}, knapp über 1,0. Im NIOSH-Handbuch hat eine 44-lb-Rolle bei H 23 Zoll, V 15 Zoll und D 48 Zoll mit mittlerem Griff auf dem Arbeitsblatt einen RWL von 16,3 lb; die exakte Formel ergibt 16,0 lb, weil das Arbeitsblatt jeden Faktor auf zwei Dezimalstellen rundet.`) },
    mistakes: L([
      `Do not mix units. Use kg with cm or lb with inches.`,
      `Do not use one number for a lift that needs control at the destination. Compute the RWL at the origin and at the destination and use the lower.`,
      `Do not guess the frequency multiplier. Look it up in Table 5 for the lifts per minute, duration and height.`,
      `Do not use the equation for one-handed lifting, seated or kneeling lifting, or lifting of unstable loads. The manual lists such limits.`,
    ], [
      `Einheiten nicht mischen. kg mit cm oder lb mit Zoll verwenden.`,
      `Nicht eine Zahl für ein Heben verwenden, das am Ende Kontrolle braucht. RWL am Anfang und am Ende berechnen und den niedrigeren nehmen.`,
      `Den Frequenzfaktor nicht schätzen. In Tabelle 5 nach Hüben pro Minute, Dauer und Höhe nachschlagen.`,
      `Die Formel nicht für einhändiges Heben, Heben im Sitzen oder Knien oder instabile Lasten verwenden. Das Handbuch nennt solche Grenzen.`,
    ]),
    faq: L([
      { q: 'What is the NIOSH lifting equation?', a: 'RWL = LC × HM × VM × DM × AM × FM × CM, where LC is 23 kg (51 lb) and the multipliers reduce it for horizontal distance, vertical height, travel distance, asymmetry, frequency and coupling.' },
      { q: 'What does a lifting index above 1.0 mean?', a: 'NIOSH considers that tasks with a lifting index above 1.0 pose an increased risk of lifting-related low back pain for some workers and aims for 1.0 or less. Nearly all workers are at increased risk above 3.0 according to experts cited in the manual.' },
      { q: 'Why does my RWL differ from the worksheet in the manual?', a: 'The manual worksheets round each multiplier to two decimals. Computing the multipliers exactly from the formulas gives slightly different values, for example 16.0 lb instead of 16.3 lb in its first example.' },
    ], [
      { q: 'Was ist die NIOSH-Hebeformel?', a: 'RWL = LC × HM × VM × DM × AM × FM × CM, mit LC gleich 23 kg (51 lb) und Faktoren, die sie für horizontalen Abstand, Höhe, Hubweg, Asymmetrie, Häufigkeit und Griff verringern.' },
      { q: 'Was bedeutet ein Lifting Index über 1,0?', a: 'NIOSH sieht bei Aufgaben mit einem Lifting Index über 1,0 ein erhöhtes Risiko für hebebedingte Rückenschmerzen bei einem Teil der Beschäftigten und strebt 1,0 oder weniger an. Nach im Handbuch zitierten Fachleuten sind über 3,0 nahezu alle Beschäftigten gefährdet.' },
      { q: 'Warum weicht mein RWL vom Arbeitsblatt im Handbuch ab?', a: 'Die Arbeitsblätter des Handbuchs runden jeden Faktor auf zwei Dezimalstellen. Berechnet man die Faktoren exakt aus den Formeln, ergeben sich leicht andere Werte, im ersten Beispiel etwa 16,0 lb statt 16,3 lb.' },
    ]),
    sources: [
      { t: 'NIOSH Applications Manual for the Revised NIOSH Lifting Equation (94-110, revised 2021): equation and multipliers in metric and US units, limits, Table 5 frequency multiplier, Table 7 coupling multiplier, lifting index and its interpretation, Example 1 worksheet', u: 'https://www.cdc.gov/niosh/publications/numbered/94-110.html' },
    ],
    related: ['trir', 'hsl', 'twa', 'ach'],
  },
  // muc ----------------------------------------------------------------------
  {
    id: 'muc',
    verified: '2026-12-25', updated: '2026-12-25',
    slug: L('respirator-maximum-use-concentration-calculator', 'atemschutz-hoechstkonzentration-rechner'),
    nav: L('Respirator MUC (APF)', 'Atemschutz-Höchstkonzentration (APF)'),
    short: L('Calculate the maximum use concentration of a respirator from its assigned protection factor and the exposure limit, and the protection factor a given concentration requires.',
             'Die Höchstkonzentration eines Atemschutzgeräts aus Schutzfaktor und Grenzwert berechnen und den Schutzfaktor, den eine gegebene Konzentration verlangt.'),
    title: L('Respirator Maximum Use Concentration (MUC) Calculator – APF × Exposure Limit', 'Atemschutz-Höchstkonzentration berechnen (MUC) – Schutzfaktor × Grenzwert'),
    h1: L('Respirator maximum use concentration calculator (MUC and required APF)', 'Atemschutz-Rechner: Höchstkonzentration (MUC) und erforderlicher Schutzfaktor'),
    desc: L('Calculate respirator MUC = APF × exposure limit and the APF a concentration requires. Example: 25 ppm against a 5 ppm limit needs APF 5; a half mask (APF 10) allows 50 ppm.',
            'Atemschutz-MUC = APF × Grenzwert und den nötigen APF berechnen. Beispiel: 25 ppm bei 5 ppm Grenzwert verlangt APF 5; eine Halbmaske (APF 10) erlaubt 50 ppm.'),
    lead: L('A respirator is rated by an assigned protection factor (APF), the ratio of the outside concentration to the one the wearer breathes. The highest concentration in which a given respirator may be used, the maximum use concentration (MUC), is the APF times the exposure limit. Enter the measured concentration, the exposure limit and the respirator type, and see whether its APF is enough.',
            'Ein Atemschutzgerät wird über einen Schutzfaktor (APF) bewertet, das Verhältnis der Außenkonzentration zu der, die der Träger einatmet. Die höchste Konzentration, in der ein Gerät eingesetzt werden darf, die Höchstkonzentration (MUC), ist der APF mal Grenzwert. Geben Sie gemessene Konzentration, Grenzwert und Gerätetyp ein und prüfen Sie, ob sein APF ausreicht.'),
    fields: [
      { id: 'u', type: 'select', def: 'ppm', label: L('Unit of concentration and limit', 'Einheit von Konzentration und Grenzwert'),
        options: [{ v: 'ppm', t: L('ppm', 'ppm') }, { v: 'mg/m³', t: L('mg/m³', 'mg/m³') }] },
      { id: 'c', type: 'number', def: 25, label: L('Measured airborne concentration', 'Gemessene Konzentration in der Luft') },
      { id: 'lim', type: 'number', def: 5, label: L('Exposure limit (same unit)', 'Grenzwert (gleiche Einheit)') },
      { id: 'apf', type: 'select', def: '10', span: true, label: L('Respirator type (assigned protection factor)', 'Gerätetyp (Schutzfaktor)'),
        options: [
          { v: '10', t: L('N95 or FFP2 half mask, filtering facepiece or elastomeric (APF 10)', 'N95 oder FFP2 Halbmaske, Filtrierende Halbmaske oder Elastomer (APF 10)') },
          { v: '20', t: L('FFP3 filtering facepiece or half mask with P3 filters, UK/EU table (APF 20)', 'FFP3 Filtrierende Halbmaske oder Halbmaske mit P3-Filter, UK/EU-Tabelle (APF 20)') },
          { v: '25', t: L('Powered air-purifying respirator with loose-fitting hood or helmet and P100 filters, US (APF 25)', 'Gebläsefiltergerät mit Haube oder Helm und P100-Filtern, US (APF 25)') },
          { v: '40', t: L('Full face mask with P3 filters, UK/EU table (APF 40)', 'Vollmaske mit P3-Filtern, UK/EU-Tabelle (APF 40)') },
          { v: '50', t: L('Negative-pressure full facepiece with P100 filters, US (APF 50)', 'Unterdruck-Vollmaske mit P100-Filtern, US (APF 50)') },
          { v: '1000', t: L('Supplied-air respirator, full mask, pressure demand, US (APF 1,000)', 'Frischluftgerät, Vollmaske, Überdruck, US (APF 1.000)') },
          { v: '10000', t: L('SCBA, full mask, pressure demand, US (APF 10,000)', 'Behältergerät, Vollmaske, Überdruck, US (APF 10.000)') },
        ] },
    ],
    rows: { req: L('Required APF (concentration ÷ limit)', 'Erforderlicher APF (Konzentration ÷ Grenzwert)'), muc: L('Maximum use concentration (MUC)', 'Höchstkonzentration (MUC)'), ok: L('APF sufficient?', 'APF ausreichend?') },
    compute: function (v, F) {
      if (v.c === null || v.lim === null || v.c < 0 || v.lim <= 0) return null;
      var apf = parseFloat(v.apf);
      var req = v.c / v.lim;
      var muc = apf * v.lim;
      return [
        { k: 'req', v: F(req, 1), u: '' },
        { k: 'muc', v: F(muc, 1), u: v.u },
        { k: 'ok', v: apf >= req ? 'Yes, the APF covers this concentration' : 'No, a higher APF is needed', u: '' },
      ];
    },
    how: L([
      `The assigned protection factor (APF) is the workplace protection a respirator is expected to give: the concentration outside divided by the one inside the facepiece. The maximum use concentration is MUC = APF × exposure limit, and the protection factor a situation needs is the required APF = measured concentration ÷ exposure limit. The respirator is adequate by this test when its APF is at least the required APF.`,
      `The APF values in the list come from published comparison tables: 10 for N95 and FFP2 half masks, 25 for loose-fitting powered hoods and 50 for negative-pressure full facepieces with P100 filters, 1,000 for pressure-demand supplied-air respirators and 10,000 for pressure-demand SCBA in the US column, and 20 for FFP3 half masks and 40 for full face masks with P3 filters in the UK and EU column. Local rules differ, so check the APF in force where you work.`,
      `An APF is predicated on a trained, fit-tested wearer who wears the respirator correctly, and field tests may show lower performance. Air-purifying respirators are recommended by NIOSH logic for concentrations above the exposure limit but below the level immediately dangerous to life or health. This calculator checks the APF only. It does not check the cartridge or filter type, its service life, oxygen deficiency, the IDLH or the fit test.`,
    ], [
      `Der Schutzfaktor (APF) ist der am Arbeitsplatz erwartete Schutz eines Atemschutzgeräts: die Konzentration außen geteilt durch die in der Maske. Die Höchstkonzentration ist MUC = APF × Grenzwert, und der erforderliche Schutzfaktor einer Situation ist der erforderliche APF = gemessene Konzentration ÷ Grenzwert. Das Gerät genügt in diesem Test, wenn sein APF mindestens dem erforderlichen APF entspricht.`,
      `Die APF-Werte der Liste stammen aus veröffentlichten Vergleichstabellen: 10 für N95- und FFP2-Halbmasken, 25 für Gebläsehauben ohne dichten Sitz und 50 für Unterdruck-Vollmasken mit P100-Filtern, 1.000 für Frischluftgeräte mit Überdruck und 10.000 für Behältergeräte mit Überdruck in der US-Spalte sowie 20 für FFP3-Halbmasken und 40 für Vollmasken mit P3-Filtern in der UK- und EU-Spalte. Lokale Vorschriften weichen ab, prüfen Sie den bei Ihnen geltenden APF.`,
      `Ein APF setzt einen geschulten, auf Dichtsitz geprüften Träger voraus, der das Gerät richtig trägt, und Feldtests können geringere Leistung zeigen. Nach der NIOSH-Auswahllogik sind Filtergeräte für Konzentrationen über dem Grenzwert, aber unter dem unmittelbar lebens- oder gesundheitsgefährdenden Wert empfohlen. Dieser Rechner prüft nur den APF. Er prüft nicht Filtertyp, Standzeit, Sauerstoffmangel, den IDLH-Wert oder den Dichtsitztest.`,
    ]),
    example: { inputs: {}, text: L(
      `At a measured 25 ppm against a limit of 5 ppm the required APF is {req}. A half mask with APF 10 has an MUC of {muc}, so the answer is: {ok}. At 600 ppm against a limit of 10 ppm the required APF is 60, which a negative-pressure full facepiece (APF 50, MUC 500 ppm) does not cover but a pressure-demand supplied-air respirator (APF 1,000) does.`,
      `Bei gemessenen 25 ppm und einem Grenzwert von 5 ppm beträgt der erforderliche APF {req}. Eine Halbmaske mit APF 10 hat eine MUC von {muc}, die Antwort lautet: {ok}. Bei 600 ppm und einem Grenzwert von 10 ppm beträgt der erforderliche APF 60, den eine Unterdruck-Vollmaske (APF 50, MUC 500 ppm) nicht abdeckt, ein Frischluftgerät mit Überdruck (APF 1.000) aber schon.`) },
    mistakes: L([
      `Do not mix units. Use the same unit (ppm or mg/m³) for the measurement and the limit.`,
      `Do not use a short-term or ceiling limit with an 8-hour average measurement. Compare like with like.`,
      `Do not treat the MUC as the only test. Filter or cartridge type, oxygen content, IDLH and fit testing also decide whether a respirator is allowed.`,
      `Do not assume the APF holds without fit testing and training.`,
    ], [
      `Einheiten nicht mischen. Für Messwert und Grenzwert dieselbe Einheit verwenden (ppm oder mg/m³).`,
      `Keinen Kurzzeit- oder Spitzengrenzwert mit einem 8-Stunden-Mittelwert vergleichen. Gleiches mit Gleichem vergleichen.`,
      `Die MUC nicht als einzige Prüfung sehen. Filtertyp, Sauerstoffgehalt, IDLH und Dichtsitztest entscheiden ebenfalls, ob ein Gerät zulässig ist.`,
      `Nicht annehmen, dass der APF ohne Dichtsitztest und Unterweisung gilt.`,
    ]),
    faq: L([
      { q: 'How do you calculate the maximum use concentration of a respirator?', a: 'Multiply its assigned protection factor by the exposure limit: MUC = APF × limit. With an APF of 10 and a limit of 5 ppm, the MUC is 50 ppm.' },
      { q: 'How do I find the APF I need?', a: 'Divide the measured concentration by the exposure limit. 25 ppm against 5 ppm needs an APF of at least 5, so a half mask with APF 10 is enough by this test.' },
      { q: 'Is a high enough APF all I need to check?', a: 'No. Filter or cartridge type and life, oxygen deficiency, IDLH and a fit test also matter, and APFs assume trained wearers who use the respirator correctly.' },
    ], [
      { q: 'Wie berechnet man die Höchstkonzentration eines Atemschutzgeräts?', a: 'Multiplizieren Sie seinen Schutzfaktor mit dem Grenzwert: MUC = APF × Grenzwert. Bei APF 10 und 5 ppm Grenzwert beträgt die MUC 50 ppm.' },
      { q: 'Wie finde ich den benötigten APF?', a: 'Teilen Sie die gemessene Konzentration durch den Grenzwert. 25 ppm bei 5 ppm verlangen einen APF von mindestens 5, eine Halbmaske mit APF 10 genügt in diesem Test also.' },
      { q: 'Reicht ein ausreichender APF als einzige Prüfung?', a: 'Nein. Filter- oder Kartuschentyp und Standzeit, Sauerstoffmangel, IDLH und ein Dichtsitztest zählen ebenfalls, und APFs setzen geschulte Träger voraus, die das Gerät richtig verwenden.' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1910.134, Respiratory protection: Table 1 Assigned Protection Factors (half mask 10, full facepiece 50, loose-fitting hood PAPR 25, pressure-demand supplied-air and SCBA full facepiece 1,000 and 10,000) and the condition of an effective respirator program with training and fit testing', u: 'https://www.ecfr.gov/current/title-29/section-1910.134' },
      { t: 'Respirator assigned protection factors (Wikipedia, secondary source): APF definition, US and UK/EU comparison table including the FFP3 (20) and P3 full face (40) values used', u: 'https://en.wikipedia.org/wiki/Respirator_assigned_protection_factors' },
      { t: 'Respirator (Wikipedia, secondary source): NIOSH respirator selection logic for air-purifying respirators between the exposure limit and the IDLH.', u: 'https://en.wikipedia.org/wiki/Respirator' },
    ],
    related: ['twa', 'gas', 'dil', 'nrr'],
  },
  // fall -----------------------------------------------------------------------
  {
    id: 'fall',
    verified: '2026-12-26', updated: '2026-12-26',
    slug: L('fall-clearance-calculator', 'absturz-freiraum-rechner'),
    nav: L('Fall clearance (PFAS)', 'Freiraum unter Auffangsystem'),
    short: L('Add free fall, deceleration distance, harness stretch and a safety margin to get the clearance a personal fall arrest system needs, and check it against OSHA limits.',
             'Freifall, Bremsweg, Gurtdehnung und Sicherheitsreserve zum nötigen Freiraum eines Auffangsystems addieren und mit den OSHA-Grenzen vergleichen.'),
    title: L('Fall Clearance Calculator – Required Clearance for a Fall Arrest System', 'Absturz-Freiraum berechnen – nötiger Freiraum unter einem Auffangsystem'),
    h1: L('Fall clearance calculator (personal fall arrest system)', 'Freiraum-Rechner für Auffangsysteme (Absturzsicherung)'),
    desc: L('Calculate the clearance a fall arrest system needs: free fall + deceleration + stretch + margin, checked against the OSHA 6 ft free fall and 3.5 ft deceleration limits.',
            'Den nötigen Freiraum eines Auffangsystems berechnen: Freifall + Bremsweg + Dehnung + Reserve, geprüft gegen die OSHA-Grenzen von 1,8 m Freifall und 1,1 m Bremsweg.'),
    lead: L('Before anyone works at height with a personal fall arrest system, the space below must be large enough to stop a fall before the worker hits a lower level. The required clearance is the free fall, plus the distance the energy absorber needs to stop the fall, plus harness and D-ring stretch, plus a safety margin. Enter the values from your equipment and see whether the available clearance is enough.',
            'Bevor jemand mit einem Auffangsystem in der Höhe arbeitet, muss der Raum darunter groß genug sein, um einen Sturz zu stoppen, bevor die Person auf eine tiefere Ebene trifft. Der nötige Freiraum ist der Freifall plus der Weg, den der Falldämpfer zum Abbremsen braucht, plus Gurt- und Ösendehnung, plus Sicherheitsreserve. Geben Sie die Werte Ihrer Ausrüstung ein und prüfen Sie, ob der vorhandene Freiraum reicht.'),
    fields: [
      { id: 'unit', type: 'select', def: 'ft', label: L('Units', 'Einheiten'),
        options: [{ v: 'ft', t: L('feet', 'Fuß') }, { v: 'm', t: L('metres', 'Meter') }] },
      { id: 'ff', type: 'number', def: 6, label: L('Free fall distance', 'Freifallhöhe') },
      { id: 'dec', type: 'number', def: 3.5, label: L('Deceleration distance (from the equipment label)', 'Bremsweg (laut Kennzeichnung der Ausrüstung)') },
      { id: 'st', type: 'number', def: 1, label: L('Harness and D-ring stretch', 'Dehnung von Gurt und Öse') },
      { id: 'mg', type: 'number', def: 2, label: L('Safety margin', 'Sicherheitsreserve') },
      { id: 'av', type: 'number', def: 15, label: L('Available clearance below the working surface', 'Vorhandener Freiraum unter der Arbeitsfläche') },
    ],
    rows: { req: L('Required clearance', 'Nötiger Freiraum'), left: L('Clearance left over', 'Verbleibender Freiraum'), ok: L('Enough clearance?', 'Freiraum ausreichend?'), ffc: L('Free fall against the OSHA limit', 'Freifall gegen OSHA-Grenze'), dc: L('Deceleration distance against the OSHA limit', 'Bremsweg gegen OSHA-Grenze') },
    compute: function (v, F) {
      if ([v.ff, v.dec, v.st, v.mg, v.av].some(function (x) { return x === null || x < 0; })) return null;
      var m = v.unit === 'm';
      var req = v.ff + v.dec + v.st + v.mg;
      var left = v.av - req;
      var ffMax = m ? 1.8 : 6, dcMax = m ? 1.1 : 3.5;
      return [
        { k: 'req', v: F(req, 2), u: m ? 'm' : 'ft' },
        { k: 'left', v: F(left, 2), u: m ? 'm' : 'ft' },
        { k: 'ok', v: left >= 0 ? 'Yes, the available clearance is enough' : 'No, the available clearance is too small', u: '' },
        { k: 'ffc', v: v.ff <= ffMax ? 'Within the limit of ' + (m ? '1.8 m' : '6 ft') : 'Above the limit of ' + (m ? '1.8 m' : '6 ft'), u: '', minor: true },
        { k: 'dc', v: v.dec <= dcMax ? 'Within the limit of ' + (m ? '1.1 m' : '3.5 ft') : 'Above the limit of ' + (m ? '1.1 m' : '3.5 ft'), u: '', minor: true },
      ];
    },
    how: L([
      `The clearance a personal fall arrest system needs below the working surface is the sum of four distances: the free fall before the system begins to arrest the fall, the deceleration distance over which the energy absorber stops the worker, the stretch of the harness and the D-ring, and a safety margin. The free fall depends on how far the lanyard or line lets the worker drop before it loads, and the deceleration distance is given on the equipment label or in the manufacturer's instructions.`,
      `OSHA's rule for personal fall arrest systems, 29 CFR 1910.140(d), sets limits that the calculator checks. The system must limit the maximum arresting force on the worker to 1,800 pounds (8 kN), and bring the worker to a complete stop with a deceleration distance of no more than 3.5 feet (1.1 m). It must withstand twice the impact energy of a free fall of 6 feet (1.8 m), or the free fall the system permits, and the free fall may be more than 6 feet only if the manufacturer designed and tested the system for it. Self-retracting lanyards that limit the free fall to 2 feet (0.61 m) or less are treated separately in the rule.`,
      `The rule does not set a number for the harness and D-ring stretch or for the safety margin. Take them from the manufacturer's instructions and your fall protection plan, and enter them here. Compare the required clearance with the clearance measured from the working surface down to the first obstruction or lower level, and remember that swing hazards and anchor position change the real fall path. This is a screening calculation, not a fall protection plan.`,
    ], [
      `Der Freiraum, den ein Auffangsystem unter der Arbeitsfläche braucht, ist die Summe aus vier Strecken: dem Freifall, bevor das System den Sturz aufzufangen beginnt, dem Bremsweg, auf dem der Falldämpfer die Person stoppt, der Dehnung von Gurt und Öse und einer Sicherheitsreserve. Der Freifall hängt davon ab, wie weit das Verbindungsmittel die Person fallen lässt, bevor es belastet wird, und der Bremsweg steht auf der Kennzeichnung der Ausrüstung oder in der Herstelleranleitung.`,
      `Die OSHA-Regel für Auffangsysteme, 29 CFR 1910.140(d), setzt Grenzen, die der Rechner prüft. Das System muss die maximale Fangstoßkraft auf 1.800 Pfund (8 kN) begrenzen und die Person mit einem Bremsweg von höchstens 3,5 Fuß (1,1 m) vollständig stoppen. Es muss der doppelten Aufprallenergie eines Freifalls von 6 Fuß (1,8 m) oder des vom System zugelassenen Freifalls standhalten, und der Freifall darf nur dann mehr als 6 Fuß betragen, wenn der Hersteller das System dafür ausgelegt und getestet hat. Rückholbare Verbindungsmittel, die den Freifall auf 2 Fuß (0,61 m) oder weniger begrenzen, behandelt die Regel gesondert.`,
      `Die Regel nennt keine Zahl für die Dehnung von Gurt und Öse oder für die Sicherheitsreserve. Entnehmen Sie sie der Herstelleranleitung und Ihrem Absturzschutzkonzept und tragen Sie sie hier ein. Vergleichen Sie den nötigen Freiraum mit dem Maß von der Arbeitsfläche bis zum ersten Hindernis oder zur tieferen Ebene, und bedenken Sie, dass Pendelsturz und Anschlagpunkt den tatsächlichen Sturzweg verändern. Das ist eine Überschlagsrechnung und kein Absturzschutzkonzept. Die Zahlen folgen der US-Regel, in Deutschland und der EU gelten die dort anzuwendenden Normen und Herstellerangaben.`,
    ]),
    example: { inputs: {}, text: L(
      `With a free fall of 6 ft, a deceleration distance of 3.5 ft, 1 ft of harness and D-ring stretch and a 2 ft safety margin, the required clearance is {req}. With 15 ft available, {left} remains, so the answer is: {ok}. Both the free fall and the deceleration distance are at the OSHA limits. With a 2 ft free fall instead, the clearance needed drops to 8.5 ft.`,
      `Bei 6 ft Freifall, 3,5 ft Bremsweg, 1 ft Dehnung von Gurt und Öse und 2 ft Sicherheitsreserve beträgt der nötige Freiraum {req}. Bei 15 ft vorhandenem Freiraum bleiben {left}, die Antwort lautet also: {ok}. Freifall und Bremsweg liegen genau an den OSHA-Grenzen. Bei nur 2 ft Freifall sinkt der nötige Freiraum auf 8,5 ft.`) },
    mistakes: L([
      `Do not use the free fall of a standard lanyard from a low anchor. Anchored below the D-ring level, the free fall grows.`,
      `Do not use the maximum deceleration distance from the rule when the label gives a different value. Use the equipment's own figure.`,
      `Do not forget the stretch and the margin. Clearance without them is too small.`,
      `Do not ignore swing falls. This calculation assumes a vertical fall below the anchor.`,
    ], [
      `Nicht den Freifall eines Standard-Verbindungsmittels an einem niedrigen Anschlagpunkt verwenden. Bei Anschlag unterhalb der Öse wächst der Freifall.`,
      `Nicht den Höchstwert des Bremswegs aus der Regel nehmen, wenn die Kennzeichnung einen anderen Wert nennt. Der Wert der Ausrüstung gilt.`,
      `Dehnung und Reserve nicht vergessen. Ein Freiraum ohne sie ist zu knapp.`,
      `Pendelstürze nicht ignorieren. Diese Rechnung nimmt einen senkrechten Sturz unter dem Anschlagpunkt an.`,
    ]),
    faq: L([
      { q: 'How do you calculate fall clearance?', a: 'Add the free fall distance, the deceleration distance, the harness and D-ring stretch and a safety margin. With 6 ft, 3.5 ft, 1 ft and 2 ft the required clearance is 12.5 ft.' },
      { q: 'What are the OSHA limits for a personal fall arrest system?', a: '29 CFR 1910.140(d) limits the maximum arresting force to 1,800 pounds (8 kN) and the deceleration distance to 3.5 feet (1.1 m), and the system must withstand twice the impact energy of a 6 foot (1.8 m) free fall unless it is designed and tested for a longer one.' },
      { q: 'Does OSHA set the safety margin?', a: 'No. The rule does not give a number for the harness and D-ring stretch or the safety margin. Take them from the manufacturer instructions and your fall protection plan.' },
    ], [
      { q: 'Wie berechnet man den Absturz-Freiraum?', a: 'Addieren Sie Freifallhöhe, Bremsweg, Dehnung von Gurt und Öse und eine Sicherheitsreserve. Mit 6 ft, 3,5 ft, 1 ft und 2 ft beträgt der nötige Freiraum 12,5 ft.' },
      { q: 'Welche OSHA-Grenzen gelten für ein Auffangsystem?', a: '29 CFR 1910.140(d) begrenzt die maximale Fangstoßkraft auf 1.800 Pfund (8 kN) und den Bremsweg auf 3,5 Fuß (1,1 m), und das System muss der doppelten Aufprallenergie eines Freifalls von 6 Fuß (1,8 m) standhalten, sofern es nicht für einen längeren ausgelegt und getestet ist.' },
      { q: 'Legt OSHA die Sicherheitsreserve fest?', a: 'Nein. Die Regel nennt keine Zahl für die Dehnung von Gurt und Öse oder für die Sicherheitsreserve. Entnehmen Sie sie der Herstelleranleitung und Ihrem Absturzschutzkonzept.' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1910.140, Personal fall protection systems: paragraph (d) performance criteria (1,800 lb arresting force, 3.5 ft deceleration distance, strength for a 6 ft free fall), 2 ft self-retracting lanyards, 5,000 lb anchorages, definition of deceleration distance', u: 'https://www.ecfr.gov/current/title-29/section-1910.140' },
      { t: 'Fall arrest (Wikipedia, secondary source): fall clearance and the 6 ft free fall limit, energy absorbers', u: 'https://en.wikipedia.org/wiki/Fall_arrest' },
    ],
    related: ['trir', 'rnle', 'hsl', 'wbgt'],
  },
  // o3a ----------------------------------------------------------------------
  {
    id: 'o3a',
    verified: '2027-01-02', updated: '2027-01-02',
    slug: L('osha-300a-posting-and-retention-deadline-calculator', 'osha-300a-aushang-aufbewahrung-fristen-rechner'),
    nav: L('OSHA 300A posting, submission and retention dates', 'OSHA 300A Aushang, Übermittlung und Aufbewahrung (US)'),
    short: L('Get the dates to post the OSHA 300A summary, submit it electronically and keep the injury records for the calendar year covered.',
             'Die Fristen für Aushang und elektronische Übermittlung der OSHA-300A-Zusammenfassung und die Aufbewahrung der Aufzeichnungen für ein Kalenderjahr bestimmen.'),
    title: L('OSHA 300A Deadline Calculator – Posting, Electronic Submission and Record Retention Dates', 'OSHA-300A-Fristen berechnen – Aushang, elektronische Übermittlung und Aufbewahrung'),
    h1: L('OSHA 300A posting, submission and retention deadline calculator', 'Rechner für OSHA-300A-Fristen zu Aushang, Übermittlung und Aufbewahrung'),
    desc: L('OSHA 300A dates for a calendar year: post by Feb 1 until Apr 30, submit online by Mar 2, keep the records five years after year end (29 CFR 1904.32, 1904.33, 1904.41).',
            'OSHA-300A-Termine je Kalenderjahr: Aushang bis 1. Februar bis 30. April, Online-Übermittlung bis 2. März, Aufbewahrung fünf Jahre nach Jahresende (29 CFR 1904.32, .33, .41).'),
    lead: L('After the end of each calendar year an employer must post the OSHA 300A annual summary by February 1 and keep it up until April 30. Covered establishments must also submit the form electronically by March 2, and every record must be kept for five years after the end of the year it covers. Enter the calendar year covered to get all the dates.',
            'Nach Ende jedes Kalenderjahres muss ein Arbeitgeber die OSHA-300A-Jahreszusammenfassung bis zum 1. Februar aushängen und bis zum 30. April hängen lassen. Betroffene Betriebe müssen das Formular außerdem bis zum 2. März elektronisch übermitteln, und alle Aufzeichnungen sind fünf Jahre nach Ende des erfassten Jahres aufzubewahren. Geben Sie das erfasste Kalenderjahr ein, um alle Termine zu erhalten.'),
    fields: [
      { id: 'y', type: 'number', def: 2026, label: L('Calendar year covered by the records', 'Erfasstes Kalenderjahr') },
      { id: 'sub', type: 'select', def: 'yes', label: L('Establishment must submit the 300A electronically', 'Betrieb muss das 300A elektronisch übermitteln'),
        options: [{ v: 'yes', t: L('Yes', 'Ja') }, { v: 'no', t: L('No', 'Nein') }] },
    ],
    rows: { post: L('Post the summary no later than', 'Aushang spätestens am'), keep: L('Keep the posting in place until', 'Aushang belassen bis'), subm: L('Electronic submission no later than', 'Elektronische Übermittlung spätestens am'), ret: L('Keep the records through (five years after the year ends)', 'Aufbewahren bis (fünf Jahre nach Jahresende)') },
    compute: function (v, F) {
      if (v.y === null || Math.floor(v.y) !== v.y || v.y < 1971 || v.y > 2200) return null;
      var n = v.y + 1;
      return [
        { k: 'post', v: n + '-02-01', u: '' },
        { k: 'keep', v: n + '-04-30', u: '' },
        { k: 'subm', v: v.sub === 'yes' ? n + '-03-02' : 'Not required unless OSHA notifies you', u: '' },
        { k: 'ret', v: (v.y + 5) + '-12-31', u: '' },
      ];
    },
    how: L([
      `At the end of each calendar year an employer with injury and illness records must review the OSHA 300 Log, create the annual summary, have a company executive certify it and post it. Under 29 CFR 1904.32(b)(6) the summary must be posted no later than February 1 of the year following the year covered and kept in place until April 30. For the 2026 records the posting date is therefore 1 February 2027 and the posting stays up until 30 April 2027.`,
      `Some establishments must also send information from the Form 300A to OSHA electronically. Under 29 CFR 1904.41 this applies to establishments with 250 or more employees that are required to keep records, and to establishments with 20 to 249 employees in the industries listed in appendix A of that subpart. The deadline is March 2 of the year after the year covered, for example March 2, 2024 for the 2023 form. Establishments with 100 or more employees in the industries listed in appendix B must also submit the Forms 300 and 301. Other employers submit only if OSHA notifies them.`,
      `Under 29 CFR 1904.33(a) the OSHA 300 Log, the privacy case list, the annual summary and the 301 Incident Reports must be saved for five years following the end of the calendar year they cover. For the 2026 records that means keeping them through 31 December 2031. During that period the Log has to be updated for newly discovered recordable cases and for changes in classification. This calculator does not decide whether your establishment must submit electronically, so check the employee count and industry lists. State OSHA programs can have their own rules.`,
    ], [
      `Am Ende jedes Kalenderjahres muss ein Arbeitgeber mit Aufzeichnungspflicht das OSHA 300 Log prüfen, die Jahreszusammenfassung erstellen, von einer Führungskraft bestätigen lassen und aushängen. Nach 29 CFR 1904.32(b)(6) muss der Aushang spätestens am 1. Februar des Folgejahres erfolgen und bis zum 30. April hängen bleiben. Für die Aufzeichnungen 2026 ist der Aushang also am 1. Februar 2027 fällig und bleibt bis zum 30. April 2027 hängen.`,
      `Manche Betriebe müssen Angaben aus dem Formular 300A außerdem elektronisch an OSHA senden. Nach 29 CFR 1904.41 gilt das für Betriebe mit 250 oder mehr Beschäftigten, die aufzeichnungspflichtig sind, und für Betriebe mit 20 bis 249 Beschäftigten in den Branchen des Anhangs A dieses Unterabschnitts. Die Frist ist der 2. März des Folgejahres, zum Beispiel der 2. März 2024 für das Formular 2023. Betriebe mit 100 oder mehr Beschäftigten in den Branchen des Anhangs B müssen auch die Formulare 300 und 301 übermitteln. Andere Arbeitgeber übermitteln nur auf Aufforderung von OSHA.`,
      `Nach 29 CFR 1904.33(a) sind das OSHA 300 Log, die Liste der Datenschutzfälle, die Jahreszusammenfassung und die 301-Unfallberichte fünf Jahre nach Ende des erfassten Kalenderjahres aufzubewahren. Für die Aufzeichnungen 2026 bedeutet das bis zum 31. Dezember 2031. In dieser Zeit ist das Log um neu entdeckte aufzeichnungspflichtige Fälle und Änderungen der Einstufung zu ergänzen. Dieser Rechner entscheidet nicht, ob Ihr Betrieb elektronisch übermitteln muss, prüfen Sie dazu Beschäftigtenzahl und Branchenlisten. Landesprogramme können eigene Regeln haben. In Deutschland und der EU gelten andere Aufbewahrungs- und Meldepflichten.`,
    ]),
    example: { inputs: {}, text: L(
      `For the records of calendar year 2026 the 300A summary must be posted no later than {post} and stay up until {keep}. An establishment that has to submit electronically does so by {subm}, and all the records are kept through {ret}. For the year 2023 the same rules give a submission date of 2 March 2024.`,
      `Für die Aufzeichnungen des Kalenderjahres 2026 muss die 300A-Zusammenfassung spätestens am {post} ausgehängt werden und bis {keep} hängen bleiben. Ein Betrieb mit Übermittlungspflicht übermittelt bis {subm}, und alle Aufzeichnungen werden bis {ret} aufbewahrt. Für das Jahr 2023 ergeben dieselben Regeln den Übermittlungstermin 2. März 2024.`) },
    mistakes: L([
      `Do not use the year of the deadline. The dates fall in the year after the year covered.`,
      `Do not take down the posting before April 30.`,
      `Do not count the five years from the date of the injury. The count starts at the end of the calendar year covered.`,
      `Do not assume every employer submits electronically. Check the employee count and the industry lists.`,
    ], [
      `Nicht das Jahr der Frist eingeben. Die Termine liegen im Jahr nach dem erfassten Jahr.`,
      `Den Aushang nicht vor dem 30. April abnehmen.`,
      `Die fünf Jahre nicht ab dem Verletzungsdatum zählen. Die Zählung beginnt am Ende des erfassten Kalenderjahres.`,
      `Nicht annehmen, dass jeder Arbeitgeber elektronisch übermittelt. Beschäftigtenzahl und Branchenlisten prüfen.`,
    ]),
    faq: L([
      { q: 'When must the OSHA 300A be posted?', a: 'No later than February 1 of the year after the year covered, and it must stay up until April 30 (29 CFR 1904.32(b)(6)).' },
      { q: 'When is the OSHA 300A electronic submission due?', a: 'By March 2 of the year after the year covered, for establishments that must submit (29 CFR 1904.41(c)).' },
      { q: 'How long must OSHA injury records be kept?', a: 'Five years following the end of the calendar year that the records cover (29 CFR 1904.33(a)).' },
    ], [
      { q: 'Wann muss das OSHA 300A ausgehängt werden?', a: 'Spätestens am 1. Februar des Jahres nach dem erfassten Jahr, und es muss bis zum 30. April hängen bleiben (29 CFR 1904.32(b)(6)).' },
      { q: 'Wann ist die elektronische Übermittlung des OSHA 300A fällig?', a: 'Bis zum 2. März des Jahres nach dem erfassten Jahr, für Betriebe mit Übermittlungspflicht (29 CFR 1904.41(c)).' },
      { q: 'Wie lange müssen OSHA-Verletzungsaufzeichnungen aufbewahrt werden?', a: 'Fünf Jahre nach Ende des Kalenderjahres, das die Aufzeichnungen abdecken (29 CFR 1904.33(a)).' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1904.32, Annual summary: (b)(6) post no later than February 1 and keep until April 30', u: 'https://www.ecfr.gov/current/title-29/section-1904.32' },
      { t: 'eCFR 29 CFR 1904.33, Retention and updating: (a) five years following the end of the calendar year', u: 'https://www.ecfr.gov/current/title-29/section-1904.33' },
      { t: 'eCFR 29 CFR 1904.41, Electronic submission of injury and illness records to OSHA: (c) reporting date March 2', u: 'https://www.ecfr.gov/current/title-29/section-1904.41' },
    ],
    related: ['osr', 'trir', 'daw', 'acc'],
  },
  // osr ----------------------------------------------------------------------
  {
    id: 'osr',
    verified: '2027-01-01', updated: '2027-01-01',
    slug: L('osha-severe-injury-reporting-deadline-calculator', 'osha-meldefrist-schwere-verletzung-rechner'),
    nav: L('OSHA 8 and 24 hour reporting deadline', 'OSHA-Meldefrist 8 und 24 Stunden (US)'),
    short: L('Find the time by which a work-related death, in-patient hospitalization, amputation or loss of an eye must be reported to OSHA.',
             'Frist bestimmen, bis zu der ein arbeitsbedingter Todesfall, eine stationäre Aufnahme, Amputation oder ein Augenverlust an OSHA gemeldet werden muss.'),
    title: L('OSHA Reporting Deadline Calculator – 8 Hour Fatality and 24 Hour Injury Report', 'OSHA-Meldefrist berechnen – 8 Stunden Todesfall, 24 Stunden schwere Verletzung'),
    h1: L('OSHA severe injury and fatality reporting deadline calculator', 'OSHA-Rechner für die Meldefrist bei Todesfall und schwerer Verletzung'),
    desc: L('OSHA reporting deadline: fatality within 8 hours, hospitalization, amputation or loss of an eye within 24 hours of learning of it. Shows when to report (29 CFR 1904.39).',
            'OSHA-Meldefrist: Todesfall binnen 8 Stunden, stationäre Aufnahme, Amputation oder Augenverlust binnen 24 Stunden nach Kenntnis. Zeigt den Meldezeitpunkt (29 CFR 1904.39).'),
    lead: L('An employer must report a work-related death to OSHA within 8 hours, and an in-patient hospitalization, an amputation or a loss of an eye within 24 hours, after learning of it. Enter the event type and the date and time you learned of it to get the time to report by, and check whether the event falls inside the reporting window.',
            'Ein Arbeitgeber muss einen arbeitsbedingten Todesfall binnen 8 Stunden und eine stationäre Aufnahme, eine Amputation oder einen Augenverlust binnen 24 Stunden nach Kenntnis an OSHA melden. Geben Sie Ereignisart sowie Datum und Uhrzeit der Kenntnis ein, um den Meldezeitpunkt zu erhalten und zu prüfen, ob das Ereignis im Meldezeitraum liegt.'),
    fields: [
      { id: 'ev', type: 'select', def: 'fat', label: L('Event type', 'Ereignisart'),
        options: [{ v: 'fat', t: L('Fatality', 'Todesfall') }, { v: 'inj', t: L('In-patient hospitalization, amputation or loss of an eye', 'Stationäre Aufnahme, Amputation oder Augenverlust') }] },
      { id: 'gap', type: 'number', def: 0, label: L('Hours from the work incident to the death or injury event', 'Stunden vom Arbeitsunfall bis zum Todesfall bzw. zur Verletzung') },
      { id: 'y', type: 'number', def: 2027, label: L('Date you learned of it: year', 'Datum der Kenntnis: Jahr') },
      { id: 'm', type: 'number', def: 1, label: L('Month (1 to 12)', 'Monat (1 bis 12)') },
      { id: 'd', type: 'number', def: 4, label: L('Day', 'Tag') },
      { id: 'h', type: 'number', def: 14, label: L('Hour (0 to 23)', 'Stunde (0 bis 23)') },
      { id: 'n', type: 'number', def: 30, label: L('Minute (0 to 59)', 'Minute (0 bis 59)') },
    ],
    rows: { lim: L('Reporting time limit', 'Meldefrist'), dead: L('Report to OSHA by (local time)', 'Meldung an OSHA bis (Ortszeit)'), win: L('Reportable window', 'Meldezeitraum'), st: L('Within the reporting window?', 'Im Meldezeitraum?') },
    compute: function (v, F) {
      var a = [v.y, v.m, v.d, v.h, v.n];
      if (a.some(function (x) { return x === null || Math.floor(x) !== x; }) || v.gap === null || v.gap < 0) return null;
      if (v.m < 1 || v.m > 12 || v.h < 0 || v.h > 23 || v.n < 0 || v.n > 59 || v.y < 1900 || v.y > 2200) return null;
      var t0 = Date.UTC(v.y, v.m - 1, v.d, v.h, v.n);
      if (new Date(t0).getUTCDate() !== v.d) return null;
      var lim = v.ev === 'fat' ? 8 : 24;
      var win = v.ev === 'fat' ? 720 : 24;
      var e = new Date(t0 + lim * 3600000).toISOString();
      return [
        { k: 'lim', v: F(lim, 0), u: 'hours' },
        { k: 'dead', v: e.slice(0, 10) + ' ' + e.slice(11, 16), u: '' },
        { k: 'win', v: v.ev === 'fat' ? 'Death within 30 days of the incident' : 'Event within 24 hours of the incident', u: '', minor: true },
        { k: 'st', v: v.gap <= win ? 'Yes, report it' : 'No, record it but do not report', u: '', minor: true },
      ];
    },
    how: L([
      `Under 29 CFR 1904.39(a), an employer must report a work-related fatality to OSHA within 8 hours, and a work-related in-patient hospitalization of one or more employees, an amputation or a loss of an eye within 24 hours. The report goes by telephone or in person to the nearest OSHA Area Office, by calling 1-800-321-OSHA (1-800-321-6742), or through the online reporting application.`,
      `The clock starts when the event is reported to you or to any of your agents. If you do not learn of it at the time it happens, or do not learn right away that it was work-related, the period runs from the time you or an agent learn of it, as 1904.39(b)(7) and (b)(8) say. This calculator adds 8 or 24 hours to the date and time you enter and shows the result in the same local time. A fatality is reportable only if the death occurs within 30 days of the work-related incident. An in-patient hospitalization, amputation or loss of an eye is reportable only if it occurs within 24 hours of the incident, as 1904.39(b)(6) says.`,
      `An event that is outside the window still has to be recorded on the injury and illness records if the employer must keep them. Hospitalization for observation or diagnostic testing only does not have to be reported, and a motor vehicle accident on a public street or highway outside a construction work zone, or an event on a commercial or public transportation system, does not have to be reported. This calculator does not check those cases, and state OSHA programs can have their own rules.`,
    ], [
      `Nach 29 CFR 1904.39(a) muss ein Arbeitgeber einen arbeitsbedingten Todesfall binnen 8 Stunden und eine arbeitsbedingte stationäre Aufnahme eines oder mehrerer Beschäftigter, eine Amputation oder einen Augenverlust binnen 24 Stunden an OSHA melden. Die Meldung erfolgt telefonisch oder persönlich beim nächsten OSHA-Area-Office, unter 1-800-321-OSHA (1-800-321-6742) oder über die Online-Meldeanwendung.`,
      `Die Frist beginnt, wenn das Ereignis Ihnen oder einem Ihrer Beauftragten gemeldet wird. Erfahren Sie nicht sofort davon oder nicht sofort, dass es arbeitsbedingt war, läuft die Frist ab dem Zeitpunkt der Kenntnis, wie 1904.39(b)(7) und (b)(8) bestimmen. Dieser Rechner addiert 8 oder 24 Stunden zu Datum und Uhrzeit und gibt das Ergebnis in derselben Ortszeit aus. Ein Todesfall ist nur meldepflichtig, wenn der Tod innerhalb von 30 Tagen nach dem Arbeitsunfall eintritt. Eine stationäre Aufnahme, Amputation oder ein Augenverlust ist nur meldepflichtig, wenn sie innerhalb von 24 Stunden nach dem Unfall eintreten, wie 1904.39(b)(6) bestimmt.`,
      `Ein Ereignis außerhalb des Zeitraums muss dennoch in den Verletzungs- und Erkrankungsaufzeichnungen erfasst werden, wenn der Arbeitgeber diese führen muss. Eine stationäre Aufnahme nur zur Beobachtung oder Diagnostik muss nicht gemeldet werden, ebenso wenig ein Verkehrsunfall auf öffentlicher Straße außerhalb einer Baustellenzone oder ein Ereignis in einem öffentlichen oder gewerblichen Verkehrsmittel. Dieser Rechner prüft diese Fälle nicht, und Landesprogramme können eigene Regeln haben. In Deutschland und der EU gelten andere Meldepflichten.`,
    ]),
    example: { inputs: {}, text: L(
      `A fatality that an employer learns of on 4 January 2027 at 14:30 has a time limit of {lim}, and must be reported to OSHA by {dead}. The same time for an in-patient hospitalization, an amputation or a loss of an eye gives a deadline of 14:30 on 5 January. A fatality that occurs 800 hours after the incident, more than 30 days, falls outside the window and is recorded but not reported.`,
      `Ein Todesfall, von dem ein Arbeitgeber am 4. Januar 2027 um 14:30 Uhr erfährt, hat eine Meldefrist von {lim} und muss bis {dead} an OSHA gemeldet werden. Dieselbe Uhrzeit bei einer stationären Aufnahme, Amputation oder einem Augenverlust ergibt die Frist 5. Januar, 14:30 Uhr. Ein Todesfall 800 Stunden nach dem Unfall, also nach mehr als 30 Tagen, liegt außerhalb des Zeitraums und wird aufgezeichnet, aber nicht gemeldet.`) },
    mistakes: L([
      `Do not count from the time of the incident when you learned of it later. The clock starts when you or an agent learn of it.`,
      `Do not mix up the two limits: 8 hours for a fatality, 24 hours for an in-patient hospitalization, an amputation or a loss of an eye.`,
      `Do not skip the record. An event that is not reportable can still be recordable.`,
      `Do not report only observation or testing stays as hospitalizations. Only care or treatment counts.`,
    ], [
      `Nicht ab dem Unfallzeitpunkt zählen, wenn Sie später davon erfahren haben. Die Frist beginnt mit Ihrer Kenntnis oder der eines Beauftragten.`,
      `Die beiden Fristen nicht verwechseln: 8 Stunden bei Todesfall, 24 Stunden bei stationärer Aufnahme, Amputation oder Augenverlust.`,
      `Die Aufzeichnung nicht auslassen. Ein nicht meldepflichtiges Ereignis kann dennoch aufzeichnungspflichtig sein.`,
      `Aufenthalte nur zur Beobachtung oder Untersuchung nicht als stationäre Aufnahme melden. Nur Behandlung oder Versorgung zählt.`,
    ]),
    faq: L([
      { q: 'How fast must a workplace fatality be reported to OSHA?', a: 'Within 8 hours after the death of any employee as a result of a work-related incident (29 CFR 1904.39(a)(1)). The death must occur within 30 days of the incident.' },
      { q: 'How fast must an amputation or hospitalization be reported?', a: 'Within 24 hours after the in-patient hospitalization of one or more employees, an amputation or a loss of an eye (29 CFR 1904.39(a)(2)). The event must occur within 24 hours of the work-related incident.' },
      { q: 'When does the 8 or 24 hour clock start?', a: 'When the event is reported to you or to any of your agents. If you do not learn right away that it was work-related, it starts when you learn that.' },
    ], [
      { q: 'Wie schnell muss ein tödlicher Arbeitsunfall an OSHA gemeldet werden?', a: 'Binnen 8 Stunden nach dem Tod eines Beschäftigten infolge eines arbeitsbedingten Vorfalls (29 CFR 1904.39(a)(1)). Der Tod muss innerhalb von 30 Tagen nach dem Vorfall eintreten.' },
      { q: 'Wie schnell müssen Amputation oder stationäre Aufnahme gemeldet werden?', a: 'Binnen 24 Stunden nach der stationären Aufnahme eines oder mehrerer Beschäftigter, einer Amputation oder einem Augenverlust (29 CFR 1904.39(a)(2)). Das Ereignis muss innerhalb von 24 Stunden nach dem Arbeitsunfall eintreten.' },
      { q: 'Wann beginnt die Frist von 8 oder 24 Stunden?', a: 'Wenn Ihnen oder einem Ihrer Beauftragten das Ereignis gemeldet wird. Erfahren Sie nicht sofort, dass es arbeitsbedingt war, beginnt sie mit dieser Kenntnis.' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1904.39, Reporting fatalities, hospitalizations, amputations, and losses of an eye as a result of work-related incidents to OSHA', u: 'https://www.ecfr.gov/current/title-29/section-1904.39' },
    ],
    related: ['daw', 'trir', 'acc', 'fall'],
  },
  // acc ----------------------------------------------------------------------
  {
    id: 'acc',
    verified: '2026-12-31', updated: '2026-12-31',
    slug: L('hazardous-waste-accumulation-time-calculator', 'gefaehrliche-abfaelle-lagerfrist-rechner'),
    nav: L('Hazardous waste accumulation time', 'Lagerfrist gefährlicher Abfälle (US)'),
    short: L('Find the deadline and the days left to ship hazardous waste off site for a small or large quantity generator, with the 90, 180 and 270-day limits.',
             'Frist und verbleibende Tage für die Abgabe gefährlicher Abfälle bei kleinen und großen Erzeugern bestimmen, mit den Grenzen von 90, 180 und 270 Tagen.'),
    title: L('Hazardous Waste Accumulation Time Calculator – 90, 180 and 270 Day Deadline', 'Lagerfrist gefährlicher Abfälle berechnen – Frist nach 90, 180 und 270 Tagen (US-EPA)'),
    h1: L('Hazardous waste accumulation time calculator (90, 180, 270 days)', 'Rechner für die Lagerfrist gefährlicher Abfälle (90, 180, 270 Tage)'),
    desc: L('Hazardous waste storage deadline: LQG 90 days, SQG 180 days, or 270 if the disposal site is 200 miles or more away. Shows deadline and days left (40 CFR 262.16, 262.17).',
            'Lagerfrist gefährlicher Abfälle: LQG 90 Tage, SQG 180 oder 270 Tage bei 200 Meilen und mehr Entfernung. Zeigt Frist und verbleibende Tage (40 CFR 262.16, 262.17).'),
    lead: L('A small quantity generator may keep hazardous waste on site for no more than 180 days, or 270 days if the treatment or disposal site is 200 miles or more away, and a large quantity generator for no more than 90 days. Enter the date the waste began to accumulate and the date to check to get the deadline, the days left and whether the limit is exceeded.',
            'Ein kleiner Erzeuger darf gefährliche Abfälle höchstens 180 Tage vor Ort lagern, oder 270 Tage, wenn die Behandlungs- oder Entsorgungsanlage 200 Meilen oder mehr entfernt ist, ein großer Erzeuger höchstens 90 Tage. Geben Sie das Datum des Lagerbeginns und das Prüfdatum ein, um Frist, verbleibende Tage und eine mögliche Überschreitung zu erhalten.'),
    fields: [
      { id: 'cat', type: 'select', def: 'sqg', label: L('Generator category', 'Erzeugerkategorie'),
        options: [{ v: 'sqg', t: L('Small quantity generator (SQG)', 'Kleiner Erzeuger (SQG)') }, { v: 'lqg', t: L('Large quantity generator (LQG)', 'Großer Erzeuger (LQG)') }] },
      { id: 'far', type: 'select', def: 'no', label: L('Disposal site 200 miles or more away (SQG only)', 'Entsorgungsanlage 200 Meilen oder mehr entfernt (nur SQG)'),
        options: [{ v: 'no', t: L('No', 'Nein') }, { v: 'yes', t: L('Yes', 'Ja') }] },
      { id: 'sy', type: 'number', def: 2026, label: L('Accumulation start: year', 'Lagerbeginn: Jahr') },
      { id: 'sm', type: 'number', def: 1, label: L('Accumulation start: month (1 to 12)', 'Lagerbeginn: Monat (1 bis 12)') },
      { id: 'sd', type: 'number', def: 10, label: L('Accumulation start: day', 'Lagerbeginn: Tag') },
      { id: 'cy', type: 'number', def: 2026, label: L('Check date: year', 'Prüfdatum: Jahr') },
      { id: 'cm', type: 'number', def: 3, label: L('Check date: month (1 to 12)', 'Prüfdatum: Monat (1 bis 12)') },
      { id: 'cd', type: 'number', def: 20, label: L('Check date: day', 'Prüfdatum: Tag') },
    ],
    rows: { lim: L('Time limit', 'Lagerfrist'), dead: L('Deadline (start date plus the limit)', 'Frist (Lagerbeginn plus Lagerfrist)'), left: L('Days left (negative if exceeded)', 'Verbleibende Tage (negativ bei Überschreitung)'), st: L('Status on the check date', 'Stand am Prüfdatum') },
    compute: function (v, F) {
      var a = [v.sy, v.sm, v.sd, v.cy, v.cm, v.cd];
      if (a.some(function (x) { return x === null || Math.floor(x) !== x; })) return null;
      if (v.sm < 1 || v.sm > 12 || v.cm < 1 || v.cm > 12 || v.sy < 1900 || v.cy < 1900 || v.sy > 2200 || v.cy > 2200) return null;
      var ds = Date.UTC(v.sy, v.sm - 1, v.sd), dc = Date.UTC(v.cy, v.cm - 1, v.cd);
      if (new Date(ds).getUTCDate() !== v.sd || new Date(dc).getUTCDate() !== v.cd) return null;
      var lim = v.cat === 'lqg' ? 90 : (v.far === 'yes' ? 270 : 180);
      var elapsed = Math.round((dc - ds) / 86400000);
      if (elapsed < 0) return null;
      var left = lim - elapsed;
      var dead = new Date(ds + lim * 86400000).toISOString().slice(0, 10);
      return [
        { k: 'lim', v: F(lim, 0), u: 'days' },
        { k: 'dead', v: dead, u: '' },
        { k: 'left', v: F(left, 0), u: 'days' },
        { k: 'st', v: left >= 0 ? 'Within the time limit' : 'Over the time limit', u: '', minor: true },
      ];
    },
    how: L([
      `A small quantity generator may accumulate hazardous waste on site for no more than 180 days under 40 CFR 262.16(b). A small quantity generator that must transport or offer the waste for transport over a distance of 200 miles or more for off-site treatment, storage or disposal may accumulate for 270 days or less under 262.16(c). A large quantity generator may accumulate for no more than 90 days under 262.17(a).`,
      `The limit is a number of days from the start of accumulation. This calculator takes the start date as day zero and puts the deadline at the start date plus the limit, so waste that began on 10 January with a 180-day limit has a deadline of 9 July. The rule does not say whether the start day itself counts, so treat the date as the last day on which the waste should still be on site, and ship earlier if there is any doubt. Days left is the limit minus the days since the start, and a negative number means the limit is exceeded.`,
      `Accumulating longer is allowed only under the extension rules. A small quantity generator that accumulates for more than 180 days, or 270 days where that applies, becomes subject to the storage facility requirements unless it has an extension granted by the agency. A large quantity generator that keeps waste for more than 90 days is subject to the permitting rules unless it has been granted an extension of up to 30 days by the Regional Administrator for unforeseen, temporary and uncontrollable circumstances. Special rules exist for F006 electroplating sludge and for satellite accumulation areas, which this calculator does not handle. The rule is federal, and states can set shorter limits.`,
    ], [
      `Ein kleiner Erzeuger darf gefährliche Abfälle nach 40 CFR 262.16(b) höchstens 180 Tage vor Ort lagern. Ein kleiner Erzeuger, der die Abfälle über eine Entfernung von 200 Meilen oder mehr zur Behandlung, Lagerung oder Entsorgung außerhalb des Standorts transportieren muss, darf nach 262.16(c) bis zu 270 Tage lagern. Ein großer Erzeuger darf nach 262.17(a) höchstens 90 Tage lagern.`,
      `Die Frist ist eine Zahl von Tagen ab Lagerbeginn. Dieser Rechner nimmt das Startdatum als Tag null und setzt die Frist auf Startdatum plus Lagerfrist, ein am 10. Januar begonnenes Lager mit 180 Tagen hat also die Frist 9. Juli. Die Vorschrift sagt nicht, ob der Starttag mitzählt, behandeln Sie das Datum daher als letzten Tag, an dem die Abfälle noch vor Ort sein sollten, und liefern Sie im Zweifel früher ab. Verbleibende Tage sind die Frist minus die Tage seit Beginn, eine negative Zahl bedeutet Überschreitung.`,
      `Längeres Lagern ist nur nach den Verlängerungsregeln erlaubt. Ein kleiner Erzeuger, der länger als 180 Tage lagert, oder 270 Tage, wo diese gelten, unterliegt den Anforderungen an Lageranlagen, sofern die Behörde keine Verlängerung gewährt hat. Ein großer Erzeuger, der Abfälle länger als 90 Tage aufbewahrt, unterliegt den Genehmigungsvorschriften, sofern ihm der Regionalverwalter nicht wegen unvorhergesehener, vorübergehender und unkontrollierbarer Umstände eine Verlängerung um bis zu 30 Tage gewährt hat. Sonderregeln gelten für F006-Galvanikschlamm und für Satellitenlager, die dieser Rechner nicht abbildet. Die Regel ist bundesweit, Bundesstaaten können kürzere Fristen setzen. In Deutschland und der EU gelten andere Regeln.`,
    ]),
    example: { inputs: {}, text: L(
      `A small quantity generator that started accumulating on 10 January 2026 has a limit of {lim} and a deadline of {dead}. On 20 March 2026 {left} remain, and the status is: {st}. A large quantity generator starting on 1 January 2026 has a deadline of 1 April 2026, and on 2 April the waste is one day over the limit. With a disposal site 200 miles or more away the small quantity generator limit becomes 270 days.`,
      `Ein kleiner Erzeuger, der am 10. Januar 2026 mit der Lagerung begonnen hat, hat eine Lagerfrist von {lim} und die Frist {dead}. Am 20. März 2026 bleiben {left}, der Stand lautet: {st}. Ein großer Erzeuger mit Beginn am 1. Januar 2026 hat die Frist 1. April 2026, und am 2. April liegen die Abfälle einen Tag über der Frist. Bei einer Entsorgungsanlage in 200 Meilen oder mehr Entfernung wird die Frist des kleinen Erzeugers 270 Tage.`) },
    mistakes: L([
      `Do not start the count from the shipping date. The clock starts when the waste begins to accumulate.`,
      `Do not use the 270-day limit unless the disposal site is 200 miles or more away. The default for a small quantity generator is 180 days.`,
      `Do not apply these limits to satellite accumulation areas or to F006 sludge. They follow their own conditions.`,
      `Do not assume the state agrees. State programs can set shorter limits.`,
    ], [
      `Die Zählung nicht ab dem Versanddatum beginnen. Die Frist läuft ab Beginn der Lagerung.`,
      `Die 270 Tage nur verwenden, wenn die Entsorgungsanlage 200 Meilen oder mehr entfernt ist. Für kleine Erzeuger gelten sonst 180 Tage.`,
      `Diese Fristen nicht auf Satellitenlager oder F006-Schlamm anwenden. Dafür gelten eigene Bedingungen.`,
      `Nicht annehmen, dass das Bundesland dasselbe regelt. Landesprogramme können kürzere Fristen setzen.`,
    ]),
    faq: L([
      { q: 'How long can hazardous waste be stored on site?', a: 'A small quantity generator may accumulate hazardous waste for up to 180 days, or 270 days if the disposal site is 200 miles or more away (40 CFR 262.16). A large quantity generator may accumulate for up to 90 days (40 CFR 262.17(a)).' },
      { q: 'Can the 90-day limit be extended?', a: 'Yes, in limited cases. The Regional Administrator may grant an extension of up to 30 days for unforeseen, temporary and uncontrollable circumstances (40 CFR 262.17(b)).' },
      { q: 'When does the accumulation clock start?', a: 'It starts when the waste begins to accumulate on site. The rule counts days of accumulation and does not say whether the start day itself counts, so ship before the deadline.' },
    ], [
      { q: 'Wie lange dürfen gefährliche Abfälle vor Ort gelagert werden?', a: 'Ein kleiner Erzeuger darf gefährliche Abfälle bis zu 180 Tage lagern, oder 270 Tage bei einer Entsorgungsanlage in 200 Meilen oder mehr Entfernung (40 CFR 262.16). Ein großer Erzeuger darf bis zu 90 Tage lagern (40 CFR 262.17(a)).' },
      { q: 'Kann die Frist von 90 Tagen verlängert werden?', a: 'Ja, in begrenzten Fällen. Der Regionalverwalter kann bei unvorhergesehenen, vorübergehenden und unkontrollierbaren Umständen eine Verlängerung um bis zu 30 Tage gewähren (40 CFR 262.17(b)).' },
      { q: 'Wann beginnt die Frist zu laufen?', a: 'Sie beginnt, wenn die Abfälle vor Ort zu lagern beginnen. Die Vorschrift zählt Lagertage und sagt nicht, ob der Starttag mitzählt, liefern Sie daher vor der Frist ab.' },
    ]),
    sources: [
      { t: 'eCFR 40 CFR 262.16, Conditions for exemption for a small quantity generator that accumulates hazardous waste: (b) 180 days, (c) 270 days when transporting 200 miles or more, (d) time limit extension', u: 'https://www.ecfr.gov/current/title-40/section-262.16' },
      { t: 'eCFR 40 CFR 262.17, Conditions for exemption for a large quantity generator that accumulates hazardous waste: (a) 90 days, (b) extension of up to 30 days by the Regional Administrator', u: 'https://www.ecfr.gov/current/title-40/section-262.17' },
    ],
    related: ['gen', 'daw', 'lux', 'lad'],
  },
  // gen ----------------------------------------------------------------------
  {
    id: 'gen',
    verified: '2026-12-30', updated: '2026-12-30',
    slug: L('hazardous-waste-generator-category-calculator', 'gefaehrliche-abfaelle-erzeugerkategorie-rechner'),
    nav: L('Hazardous waste generator category', 'Erzeugerkategorie gefährliche Abfälle (US)'),
    short: L('Find the US EPA generator category, very small, small or large quantity, from the monthly hazardous waste you generate under 40 CFR 262.13.',
             'Die US-EPA-Erzeugerkategorie (sehr klein, klein oder groß) aus der monatlich anfallenden Menge gefährlicher Abfälle nach 40 CFR 262.13 bestimmen.'),
    title: L('Hazardous Waste Generator Category Calculator – VSQG, SQG or LQG (40 CFR 262.13)', 'Erzeugerkategorie für gefährliche Abfälle bestimmen – VSQG, SQG oder LQG (40 CFR 262.13)'),
    h1: L('Hazardous waste generator category calculator (VSQG, SQG, LQG)', 'Rechner für die Erzeugerkategorie gefährlicher Abfälle (VSQG, SQG, LQG)'),
    desc: L('Find your EPA generator category from the month\'s hazardous waste: VSQG up to 100 kg, SQG 100 to 1,000 kg, LQG 1,000 kg or more, or acute waste above 1 kg (40 CFR 262.13).',
            'EPA-Erzeugerkategorie aus der Monatsmenge bestimmen: VSQG bis 100 kg, SQG 100 bis 1.000 kg, LQG ab 1.000 kg oder akut gefährlicher Abfall über 1 kg (40 CFR 262.13).'),
    lead: L('Under the US federal hazardous waste rules, a facility is a very small, small or large quantity generator depending on how much hazardous waste it generates in a calendar month, and the category can change from month to month. Enter the quantities for the month, after subtracting the amounts that do not count, to get the category and the reason for it.',
            'Nach den US-Bundesvorschriften für gefährliche Abfälle ist ein Betrieb je nach der in einem Kalendermonat anfallenden Menge ein sehr kleiner, kleiner oder großer Erzeuger, und die Kategorie kann sich von Monat zu Monat ändern. Geben Sie die Mengen des Monats ein, nach Abzug der nicht zählenden Mengen, und lesen Sie Kategorie und Grund ab.'),
    fields: [
      { id: 'unit', type: 'select', def: 'kg', label: L('Units', 'Einheiten'),
        options: [{ v: 'kg', t: L('kilograms', 'Kilogramm') }, { v: 'lb', t: L('pounds', 'Pfund') }] },
      { id: 'na', type: 'number', def: 450, label: L('Non-acute hazardous waste generated in the month', 'Im Monat angefallener nicht akut gefährlicher Abfall') },
      { id: 'nx', type: 'number', def: 50, label: L('Part of it that does not count (exempt or already counted)', 'Davon nicht zählend (ausgenommen oder bereits gezählt)') },
      { id: 'ac', type: 'number', def: 0, label: L('Acute hazardous waste generated in the month', 'Im Monat angefallener akut gefährlicher Abfall') },
      { id: 'ax', type: 'number', def: 0, label: L('Part of the acute waste that does not count', 'Davon nicht zählender akuter Abfall') },
      { id: 'rs', type: 'number', def: 0, label: L('Residues from a cleanup of acute hazardous waste', 'Rückstände aus der Beseitigung akut gefährlicher Abfälle') },
    ],
    rows: { cat: L('Generator category for the month', 'Erzeugerkategorie für den Monat'), why: L('Reason', 'Grund'), nn: L('Non-acute waste counted', 'Gezählter nicht akuter Abfall'), an: L('Acute waste counted', 'Gezählter akuter Abfall') },
    compute: function (v, F) {
      var raw = [v.na, v.nx, v.ac, v.ax, v.rs];
      if (raw.some(function (x) { return x === null || x < 0; }) || v.nx > v.na || v.ax > v.ac) return null;
      var k = v.unit === 'lb' ? 0.45359237 : 1;
      var nn = (v.na - v.nx) * k, an = (v.ac - v.ax) * k, rs = v.rs * k;
      var cat, why;
      if (an > 1) { cat = 'Large quantity generator (LQG)'; why = 'Acute hazardous waste above 1 kg in the month'; }
      else if (nn >= 1000) { cat = 'Large quantity generator (LQG)'; why = 'Non-acute hazardous waste of 1,000 kg or more in the month'; }
      else if (rs > 100) { cat = 'Large quantity generator (LQG)'; why = 'Acute cleanup residues above 100 kg in the month'; }
      else if (nn > 100) { cat = 'Small quantity generator (SQG)'; why = 'Non-acute hazardous waste above 100 kg and below 1,000 kg'; }
      else { cat = 'Very small quantity generator (VSQG)'; why = 'All quantities within the very small quantity limits'; }
      return [
        { k: 'cat', v: cat, u: '' },
        { k: 'why', v: why, u: '', minor: true },
        { k: 'nn', v: F(nn, 1), u: 'kg' },
        { k: 'an', v: F(an, 2), u: 'kg' },
      ];
    },
    how: L([
      `40 CFR 262.13 sets the generator category from the hazardous waste generated in a calendar month. Count the total, subtract the amounts that are exempt from counting, and compare the result with Table 1. A facility is a large quantity generator if it generates more than 1 kg of acute hazardous waste, or 1,000 kg or more of non-acute hazardous waste, or more than 100 kg of residues from the cleanup of acute hazardous waste. It is a small quantity generator if it generates 1 kg or less of acute waste, more than 100 kg and less than 1,000 kg of non-acute waste, and 100 kg or less of cleanup residues. It is a very small quantity generator if all three are at or below 1 kg, 100 kg and 100 kg.`,
      `A generator of both acute and non-acute waste counts them separately and applies the more stringent of the resulting categories, which is what the order of tests in this calculator does. Waste that does not count includes, among others, used oil managed under the used oil rules, spent lead-acid batteries under the battery rules, universal waste, waste managed immediately in an on-site elementary neutralization or wastewater treatment unit, and waste managed as part of an episodic event. Waste removed from on-site accumulation is not counted again if it was already counted once, and the same goes for waste produced by treating counted waste on site.`,
      `The category is decided for each month and may change from month to month. It determines which requirements of the generator rules apply, such as storage time, training, contingency planning and reporting. Pounds are converted at 0.45359237 kilograms per pound. This is the federal rule. Many states have stricter or different categories, so check the state program as well. The calculator counts quantities only and does not decide whether a waste is hazardous.`,
    ], [
      `40 CFR 262.13 legt die Erzeugerkategorie anhand der in einem Kalendermonat anfallenden gefährlichen Abfälle fest. Man zählt die Gesamtmenge, zieht die von der Zählung ausgenommenen Mengen ab und vergleicht das Ergebnis mit Tabelle 1. Ein Betrieb ist ein großer Erzeuger (LQG), wenn er mehr als 1 kg akut gefährlichen Abfall, 1.000 kg oder mehr nicht akut gefährlichen Abfall oder mehr als 100 kg Rückstände aus der Beseitigung akut gefährlicher Abfälle erzeugt. Er ist ein kleiner Erzeuger (SQG), wenn er höchstens 1 kg akuten Abfall, mehr als 100 kg und weniger als 1.000 kg nicht akuten Abfall und höchstens 100 kg Rückstände erzeugt. Er ist ein sehr kleiner Erzeuger (VSQG), wenn alle drei Mengen höchstens 1 kg, 100 kg und 100 kg betragen.`,
      `Wer sowohl akute als auch nicht akute Abfälle erzeugt, zählt sie getrennt und wendet die strengere der beiden Kategorien an, was die Reihenfolge der Prüfungen in diesem Rechner abbildet. Nicht gezählt werden unter anderem Altöl nach den Altölvorschriften, Altbleibatterien nach den Batterievorschriften, Universalabfälle, sofort in einer Neutralisations- oder Abwasserbehandlungsanlage vor Ort behandelte Abfälle und Abfälle aus einem Ausnahmeereignis. Aus dem Zwischenlager entnommene Abfälle werden nicht erneut gezählt, wenn sie bereits einmal gezählt wurden, ebenso Abfälle aus der Behandlung bereits gezählter Abfälle vor Ort.`,
      `Die Kategorie wird für jeden Monat bestimmt und kann sich ändern. Sie bestimmt, welche Anforderungen der Erzeugervorschriften gelten, etwa Lagerzeit, Schulung, Notfallplanung und Berichte. Pfund werden mit 0,45359237 Kilogramm je Pfund umgerechnet. Dies ist die Bundesvorschrift. Viele Bundesstaaten haben strengere oder andere Kategorien, prüfen Sie daher auch das Landesprogramm. Der Rechner zählt nur Mengen und entscheidet nicht, ob ein Abfall gefährlich ist. In Deutschland und der EU gelten andere Regeln, etwa das Kreislaufwirtschaftsgesetz und die Abfallverzeichnis-Verordnung.`,
    ]),
    example: { inputs: {}, text: L(
      `A shop that generates 450 kg of non-acute hazardous waste in a month, of which 50 kg does not count, counts {nn}. That is above 100 kg and below 1,000 kg, so the category is {cat}. The reason is: {why}. At 1,000 kg counted it would be a large quantity generator, and at 100 kg or less a very small quantity generator. More than 1 kg of acute waste makes it a large quantity generator at any non-acute quantity.`,
      `Eine Werkstatt, die in einem Monat 450 kg nicht akut gefährlichen Abfall erzeugt, davon 50 kg nicht zählend, zählt {nn}. Das liegt über 100 kg und unter 1.000 kg, die Kategorie ist also {cat}. Der Grund lautet: {why}. Bei 1.000 kg gezählt wäre es ein großer Erzeuger, bei höchstens 100 kg ein sehr kleiner Erzeuger. Mehr als 1 kg akuter Abfall macht den Betrieb bei jeder nicht akuten Menge zum großen Erzeuger.`) },
    mistakes: L([
      `Do not use the yearly total. The category is set for each calendar month.`,
      `Do not count waste twice. Waste removed from accumulation, or produced by treating counted waste, is not counted again.`,
      `Do not forget the acute waste limit. Only 1 kg of acute hazardous waste in a month makes it a large quantity generator.`,
      `Do not assume the state agrees. State programs can use other categories and limits.`,
    ], [
      `Nicht die Jahressumme verwenden. Die Kategorie gilt je Kalendermonat.`,
      `Abfälle nicht doppelt zählen. Aus dem Zwischenlager entnommene oder durch Behandlung gezählter Abfälle entstandene Mengen werden nicht erneut gezählt.`,
      `Die Grenze für akute Abfälle nicht vergessen. Schon mehr als 1 kg akuter gefährlicher Abfall im Monat macht den Betrieb zum großen Erzeuger.`,
      `Nicht annehmen, dass das Bundesland dasselbe regelt. Landesprogramme können andere Kategorien und Grenzen haben.`,
    ]),
    faq: L([
      { q: 'What are the EPA generator category limits?', a: 'Under 40 CFR 262.13, a very small quantity generator generates 100 kg or less of non-acute hazardous waste per month, a small quantity generator more than 100 kg and less than 1,000 kg, and a large quantity generator 1,000 kg or more. More than 1 kg of acute hazardous waste per month makes a facility a large quantity generator.' },
      { q: 'Can the generator category change from month to month?', a: 'Yes. The category is based on the amount generated in the calendar month and may change from month to month.' },
      { q: 'What waste does not count toward the monthly quantity?', a: 'Among others, used oil managed under the used oil rules, spent lead-acid batteries, universal waste, and waste managed immediately in on-site neutralization or wastewater treatment units (40 CFR 262.13(c)). Waste already counted once is not counted again (262.13(d)).' },
    ], [
      { q: 'Welche Grenzen gelten für die EPA-Erzeugerkategorien?', a: 'Nach 40 CFR 262.13 erzeugt ein sehr kleiner Erzeuger höchstens 100 kg nicht akut gefährlichen Abfall im Monat, ein kleiner Erzeuger mehr als 100 kg und weniger als 1.000 kg, ein großer Erzeuger 1.000 kg oder mehr. Mehr als 1 kg akut gefährlicher Abfall im Monat macht einen Betrieb zum großen Erzeuger.' },
      { q: 'Kann sich die Erzeugerkategorie von Monat zu Monat ändern?', a: 'Ja. Die Kategorie richtet sich nach der im Kalendermonat angefallenen Menge und kann sich von Monat zu Monat ändern.' },
      { q: 'Welche Abfälle zählen nicht zur Monatsmenge?', a: 'Unter anderem Altöl nach den Altölvorschriften, Altbleibatterien, Universalabfälle und sofort in Anlagen vor Ort neutralisierte oder abwasserbehandelte Abfälle (40 CFR 262.13(c)). Bereits gezählte Abfälle werden nicht erneut gezählt (262.13(d)).' },
    ]),
    sources: [
      { t: 'eCFR 40 CFR 262.13, Generator category determination: Table 1 (acute above 1 kg, non-acute 1,000 kg or more, cleanup residues above 100 kg for a large quantity generator; more than 100 kg and less than 1,000 kg for a small quantity generator), the exclusions in paragraphs (c) and (d), and the monthly determination', u: 'https://www.ecfr.gov/current/title-40/section-262.13' },
    ],
    related: ['lad', 'lux', 'daw', 'trir'],
  },
  // lux ----------------------------------------------------------------------
  {
    id: 'lux',
    verified: '2026-12-29', updated: '2026-12-29',
    slug: L('work-area-lighting-calculator', 'arbeitsbereich-beleuchtung-rechner'),
    nav: L('Work area lighting (foot-candles)', 'Beleuchtung Arbeitsbereich (Foot-Candles)'),
    short: L('Find the lumens and the number of fixtures needed to reach the OSHA minimum illumination for a construction area, with the lumen method.',
             'Lumen und Leuchtenzahl bestimmen, die für die OSHA-Mindestbeleuchtung einer Baustelle nötig sind, mit dem Lumenverfahren.'),
    title: L('Work Area Lighting Calculator – OSHA Minimum Foot-Candles and Fixtures', 'Beleuchtung im Arbeitsbereich berechnen – OSHA-Mindestwerte und Leuchtenzahl'),
    h1: L('Work area lighting calculator (OSHA 1926.56 foot-candles)', 'Rechner für Arbeitsbereichsbeleuchtung (OSHA 1926.56, Foot-Candles)'),
    desc: L('Lumens and fixtures needed to meet OSHA minimum illumination (Table D-3, 3 to 30 foot-candles) with the lumen method. Example: 2,000 ft2 at 5 fc needs 3 fixtures of 10,000 lm.',
            'Lumen und Leuchten für die OSHA-Mindestbeleuchtung (Tabelle D-3, 3 bis 30 Foot-Candles) nach dem Lumenverfahren. Beispiel: 2.000 ft2 bei 5 fc = 3 Leuchten à 10.000 lm.'),
    lead: L('OSHA sets minimum illumination levels for construction areas in foot-candles, from 3 for excavation areas and accessways up to 30 for first aid stations and offices. Choose the area type and enter the area, the lumens of one fixture and your own utilization and light loss factors to get the total lumens required, the number of fixtures and the illumination that number of fixtures delivers.',
            'OSHA legt Mindestbeleuchtungsstärken für Baustellenbereiche in Foot-Candles fest, von 3 für Ausgrabungen und Zugänge bis 30 für Erste-Hilfe-Stationen und Büros. Wählen Sie die Bereichsart und geben Sie die Fläche, die Lumen einer Leuchte und Ihre eigenen Nutzungs- und Wartungsfaktoren ein. Sie erhalten die nötigen Gesamtlumen, die Leuchtenzahl und die Beleuchtungsstärke, die diese Zahl liefert.'),
    fields: [
      { id: 'unit', type: 'select', def: 'ft', label: L('Units', 'Einheiten'),
        options: [{ v: 'ft', t: L('feet (area in ft2)', 'Fuß (Fläche in ft2)') }, { v: 'm', t: L('metres (area in m2)', 'Meter (Fläche in m2)') }] },
      { id: 'type', type: 'select', def: 'gen', label: L('Area or operation (Table D-3)', 'Bereich oder Tätigkeit (Tabelle D-3)'),
        options: [
          { v: 'civ', t: L('Excavation, concrete placement, accessways, loading platforms (3 fc)', 'Ausgrabung, Betonieren, Zugänge, Laderampen (3 fc)') },
          { v: 'gen', t: L('General construction area lighting (5 fc)', 'Allgemeine Baustellenbeleuchtung (5 fc)') },
          { v: 'ind', t: L('Indoor warehouses, corridors, exitways (5 fc)', 'Lager innen, Flure, Fluchtwege (5 fc)') },
          { v: 'tun', t: L('Tunnels, shafts, underground work areas (5 fc)', 'Tunnel, Schächte, Untertagearbeitsbereiche (5 fc)') },
          { v: 'thd', t: L('Tunnel or shaft heading during drilling, mucking, scaling (10 fc)', 'Tunnel- oder Schachtortsbrust beim Bohren, Laden, Beräumen (10 fc)') },
          { v: 'shp', t: L('Construction plant, shops, equipment rooms, workrooms (10 fc)', 'Baustellenanlagen, Werkstätten, Technikräume, Arbeitsräume (10 fc)') },
          { v: 'aid', t: L('First aid stations, infirmaries, offices (30 fc)', 'Erste-Hilfe-Stationen, Krankenräume, Büros (30 fc)') },
        ] },
      { id: 'a', type: 'number', def: 2000, label: L('Floor area to light', 'Zu beleuchtende Grundfläche') },
      { id: 'lm', type: 'number', def: 10000, label: L('Lumens of one fixture', 'Lumen einer Leuchte') },
      { id: 'cu', type: 'number', def: 0.6, label: L('Utilization factor (0 to 1, from the fixture data)', 'Nutzungsgrad (0 bis 1, aus den Leuchtendaten)') },
      { id: 'llf', type: 'number', def: 0.8, label: L('Light loss factor (0 to 1, dirt and lamp ageing)', 'Wartungsfaktor (0 bis 1, Verschmutzung und Lampenalterung)') },
    ],
    rows: { fc: L('OSHA minimum illumination', 'OSHA-Mindestbeleuchtungsstärke'), lx: L('Same in lux', 'Dasselbe in Lux'), tot: L('Total lumens required', 'Nötige Gesamtlumen'), n: L('Fixtures needed (rounded up)', 'Nötige Leuchten (aufgerundet)'), dl: L('Illumination delivered by that number of fixtures', 'Beleuchtungsstärke mit dieser Leuchtenzahl') },
    compute: function (v, F) {
      var TAB = { civ: 3, gen: 5, ind: 5, tun: 5, thd: 10, shp: 10, aid: 30 };
      var fc = TAB[v.type];
      if (fc === undefined) return null;
      if ([v.a, v.lm, v.cu, v.llf].some(function (x) { return x === null || !(x > 0); }) || v.cu > 1 || v.llf > 1) return null;
      var m = v.unit === 'm';
      var lux = fc * 10.7639;
      var E = m ? lux : fc;
      var tot = E * v.a / (v.cu * v.llf);
      var n = Math.ceil(tot / v.lm - 1e-9);
      var del = n * v.lm * v.cu * v.llf / v.a;
      return [
        { k: 'fc', v: F(fc, 0), u: 'fc' },
        { k: 'lx', v: F(lux, 1), u: 'lux', minor: true },
        { k: 'tot', v: F(tot, 0), u: 'lm' },
        { k: 'n', v: F(n, 0), u: 'fixtures' },
        { k: 'dl', v: F(del, m ? 1 : 2), u: m ? 'lux' : 'fc' },
      ];
    },
    how: L([
      `29 CFR 1926.56 requires construction areas, ramps, runways, corridors, offices, shops and storage areas to be lighted to not less than the minimum intensities in Table D-3 while work is in progress. The table lists 3 foot-candles for general construction areas such as concrete placement, excavation and waste areas, accessways, active storage, loading platforms, refueling and field maintenance areas; 5 for general construction area lighting, for indoor warehouses, corridors, hallways and exitways, and for tunnels, shafts and general underground work areas; 10 for general construction plant and shops, and at a tunnel or shaft heading during drilling, mucking and scaling; and 30 for first aid stations, infirmaries and offices.`,
      `The lumen method turns a target illumination into a lamp count. The total lumens required equal the illumination multiplied by the floor area, divided by the utilization factor and the light loss factor. The utilization factor is the share of the lamp lumens that reach the work plane and depends on the fixture, the room and the mounting height. The light loss factor allows for dirt on the fixtures and lamp ageing. Both are your inputs and come from the fixture data, not from the rule. A foot-candle is one lumen per square foot, and one foot-candle is 10.7639 lux.`,
      `Divide the total lumens by the lumens of one fixture and round up to get the number of fixtures. Because of the rounding, the illumination delivered is higher than the minimum. For areas the table does not cover, paragraph (b) refers to the American National Standard A11.1 for recommended values. The lumen method gives an average and does not show dark spots near edges, shadows or glare, so check the layout with a light meter at the work plane after installation.`,
    ], [
      `29 CFR 1926.56 verlangt, dass Baustellenbereiche, Rampen, Fahrwege, Flure, Büros, Werkstätten und Lagerbereiche bei laufender Arbeit mindestens mit den Beleuchtungsstärken der Tabelle D-3 beleuchtet werden. Die Tabelle nennt 3 Foot-Candles für allgemeine Baustellenbereiche wie Betonieren, Ausgrabungs- und Abfallbereiche, Zugänge, aktive Lager, Laderampen sowie Betankungs- und Wartungsbereiche; 5 für allgemeine Baustellenbeleuchtung, für Lager innen, Flure und Fluchtwege sowie für Tunnel, Schächte und Untertagearbeitsbereiche; 10 für Baustellenanlagen und Werkstätten und an der Ortsbrust eines Tunnels oder Schachts beim Bohren, Laden und Beräumen; und 30 für Erste-Hilfe-Stationen, Krankenräume und Büros.`,
      `Das Lumenverfahren macht aus einer Zielbeleuchtungsstärke eine Leuchtenzahl. Die nötigen Gesamtlumen sind die Beleuchtungsstärke mal Grundfläche, geteilt durch Nutzungsgrad und Wartungsfaktor. Der Nutzungsgrad ist der Anteil des Lampenlichtstroms, der die Nutzebene erreicht, und hängt von Leuchte, Raum und Montagehöhe ab. Der Wartungsfaktor berücksichtigt Verschmutzung und Lampenalterung. Beide sind Ihre Eingaben und stammen aus den Leuchtendaten, nicht aus der Vorschrift. Ein Foot-Candle ist ein Lumen pro Quadratfuß, und ein Foot-Candle sind 10,7639 Lux.`,
      `Teilen Sie die Gesamtlumen durch die Lumen einer Leuchte und runden Sie auf, um die Leuchtenzahl zu erhalten. Wegen der Aufrundung liegt die erreichte Beleuchtungsstärke über dem Mindestwert. Für Bereiche, die die Tabelle nicht abdeckt, verweist Absatz (b) auf den amerikanischen Standard A11.1 mit Richtwerten. Das Lumenverfahren liefert einen Mittelwert und zeigt keine dunklen Stellen am Rand, Schatten oder Blendung. Prüfen Sie die Anordnung nach der Installation mit einem Luxmeter auf der Nutzebene. Die Vorschrift ist US-amerikanisch, in Deutschland gelten für Arbeitsstätten andere Werte, etwa nach ASR A3.4.`,
    ]),
    example: { inputs: {}, text: L(
      `A general construction area of 2,000 ft2 needs {fc} ({lx}). With a utilization factor of 0.6 and a light loss factor of 0.8, the total required is {tot}, which is {n} when each fixture gives 10,000 lm, and they deliver {dl}. A first aid station of 400 ft2 at 30 fc would need 25,000 lm.`,
      `Ein allgemeiner Baustellenbereich von 2.000 ft2 braucht {fc} ({lx}). Mit einem Nutzungsgrad von 0,6 und einem Wartungsfaktor von 0,8 sind insgesamt {tot} nötig, das sind {n}, wenn jede Leuchte 10.000 lm liefert, und sie erreichen {dl}. Eine Erste-Hilfe-Station von 400 ft2 bei 30 fc bräuchte 25.000 lm.`) },
    mistakes: L([
      `Do not use the lamp wattage. Use the lumens of the fixture from its data sheet.`,
      `Do not leave out the utilization and light loss factors. Without them the result is too low.`,
      `Do not read the average as a minimum at every point. Dark spots can sit below the table value even when the average is above it.`,
      `Do not apply the construction table to a permanent workplace. Other rules and standards set those levels.`,
    ], [
      `Nicht die Lampenleistung in Watt verwenden. Verwenden Sie den Lichtstrom der Leuchte aus dem Datenblatt.`,
      `Nutzungsgrad und Wartungsfaktor nicht weglassen. Ohne sie ist das Ergebnis zu niedrig.`,
      `Den Mittelwert nicht als Mindestwert an jedem Punkt lesen. Dunkle Stellen können unter dem Tabellenwert liegen, obwohl der Mittelwert darüber liegt.`,
      `Die Baustellentabelle nicht auf einen dauerhaften Arbeitsplatz anwenden. Dafür gelten andere Vorschriften und Normen.`,
    ]),
    faq: L([
      { q: 'What is the OSHA minimum illumination for a construction site?', a: 'Table D-3 of 29 CFR 1926.56 sets 5 foot-candles for general construction area lighting, 3 for areas such as excavation and accessways, 10 for plants and shops and 30 for first aid stations and offices.' },
      { q: 'How many lumens do I need for a work area?', a: 'Multiply the required foot-candles by the area in square feet and divide by the utilization factor and the light loss factor. For 2,000 ft2 at 5 fc with 0.6 and 0.8 that gives 20,833 lm.' },
      { q: 'How many lux is one foot-candle?', a: 'One foot-candle is one lumen per square foot, which is 10.7639 lux. So 5 fc is about 53.8 lux.' },
    ], [
      { q: 'Wie hoch ist die OSHA-Mindestbeleuchtung auf einer Baustelle?', a: 'Tabelle D-3 in 29 CFR 1926.56 nennt 5 Foot-Candles für allgemeine Baustellenbeleuchtung, 3 für Bereiche wie Ausgrabungen und Zugänge, 10 für Anlagen und Werkstätten und 30 für Erste-Hilfe-Stationen und Büros.' },
      { q: 'Wie viele Lumen brauche ich für einen Arbeitsbereich?', a: 'Multiplizieren Sie die geforderten Foot-Candles mit der Fläche in Quadratfuß und teilen Sie durch Nutzungsgrad und Wartungsfaktor. Für 2.000 ft2 bei 5 fc mit 0,6 und 0,8 ergibt das 20.833 lm.' },
      { q: 'Wie viel Lux ist ein Foot-Candle?', a: 'Ein Foot-Candle ist ein Lumen pro Quadratfuß, das sind 10,7639 Lux. 5 fc sind also etwa 53,8 Lux.' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1926.56, Illumination: Table D-3 minimum illumination intensities in foot-candles (3, 5, 10 and 30 by area or operation) and paragraph (b) referring to ANSI A11.1 for other areas', u: 'https://www.ecfr.gov/current/title-29/section-1926.56' },
    ],
    related: ['lad', 'fall', 'daw', 'dist'],
  },
  // lad ----------------------------------------------------------------------
  {
    id: 'lad',
    verified: '2026-12-28', updated: '2026-12-28',
    slug: L('ladder-angle-setback-calculator', 'leiter-anstellwinkel-rechner'),
    nav: L('Ladder setback (4 to 1)', 'Leiter-Abstand (4 zu 1)'),
    short: L('Find the base distance, ladder length and angle for a portable ladder from the height of the top support, using the OSHA one-quarter rule.',
             'Fußabstand, Leiterlänge und Winkel einer Anlegeleiter aus der Höhe des oberen Auflagepunkts bestimmen, nach der OSHA-Viertelregel.'),
    title: L('Ladder Angle and Setback Calculator – OSHA 4 to 1 Rule', 'Leiter-Anstellwinkel und Fußabstand berechnen – OSHA-Regel 4 zu 1'),
    h1: L('Ladder angle and setback calculator (OSHA 4 to 1 rule)', 'Rechner für Anstellwinkel und Fußabstand einer Leiter (OSHA 4 zu 1)'),
    desc: L('Ladder setback and angle from the height of the top support: base distance is one quarter of the working length (75.5 degrees). 12 ft up needs 3.10 ft out.',
            'Leiter-Fußabstand und Winkel aus der Höhe des Auflagepunkts: ein Viertel der Arbeitslänge (75,5 Grad). Bei 12 ft Höhe sind 3,10 ft Abstand nötig.'),
    lead: L('OSHA requires a non-self-supporting ladder to be set so that the horizontal distance from the top support to the foot is about one quarter of the working length, the distance along the ladder between the foot and the top support. Enter the height of the top support to get the base distance, the working length, the angle and the shortest ladder that still gives the required 3 ft above the landing.',
            'OSHA verlangt, dass eine Anlegeleiter so aufgestellt wird, dass der waagerechte Abstand vom oberen Auflagepunkt zum Fuß etwa ein Viertel der Arbeitslänge beträgt, also der Strecke entlang der Leiter zwischen Fuß und Auflagepunkt. Geben Sie die Höhe des Auflagepunkts ein und lesen Sie Fußabstand, Arbeitslänge, Winkel und die kürzeste Leiter ab, die noch die geforderten 0,9 m über dem Absatz hat.'),
    fields: [
      { id: 'unit', type: 'select', def: 'ft', label: L('Units', 'Einheiten'),
        options: [{ v: 'ft', t: L('feet', 'Fuß') }, { v: 'm', t: L('metres', 'Meter') }] },
      { id: 'h', type: 'number', def: 12, label: L('Height of the top support above the ground', 'Höhe des oberen Auflagepunkts über dem Boden') },
      { id: 'type', type: 'select', def: 'std', label: L('Ladder type', 'Leiterart'),
        options: [{ v: 'std', t: L('Portable, non-self-supporting (one quarter)', 'Anlegeleiter (ein Viertel)') }, { v: 'wood', t: L('Wood job-made with spliced side rails (one eighth)', 'Selbstgebaute Holzleiter mit gestoßenen Holmen (ein Achtel)') }] },
    ],
    rows: { sb: L('Distance from the wall to the foot', 'Abstand der Wand zum Fuß'), wl: L('Working length (foot to top support)', 'Arbeitslänge (Fuß bis Auflagepunkt)'), ang: L('Angle from the horizontal', 'Winkel zur Waagerechten'), min: L('Shortest ladder with the rails 3 ft above the landing', 'Kürzeste Leiter mit Holmen 0,9 m über dem Absatz') },
    compute: function (v, F) {
      if (v.h === null || !(v.h > 0)) return null;
      var m = v.unit === 'm';
      var r = v.type === 'wood' ? 0.125 : 0.25;
      var wl = v.h / Math.sqrt(1 - r * r);
      var sb = r * wl;
      var ang = Math.acos(r) * 180 / Math.PI;
      var u = m ? 'm' : 'ft';
      return [
        { k: 'sb', v: F(sb, 2), u: u },
        { k: 'wl', v: F(wl, 2), u: u },
        { k: 'ang', v: F(ang, 1), u: 'degrees' },
        { k: 'min', v: F(wl + (m ? 0.9 : 3), 2), u: u, minor: true },
      ];
    },
    how: L([
      `29 CFR 1926.1053(b)(5)(i) says a non-self-supporting ladder shall be used at an angle such that the horizontal distance from the top support to the foot is approximately one quarter of the working length of the ladder. The working length is measured along the ladder between the foot and the top support. With the ratio r equal to one quarter, the ladder, the wall and the ground form a right triangle: the base distance is r times the working length, and the height of the top support is the working length times the square root of one minus r squared.`,
      `Solving for the working length gives the height divided by the square root of 1 minus r squared, which is 1.0328 times the height for r = 1/4. The base distance is then 0.2582 times the height, and the angle with the ground is the arc cosine of r, 75.5 degrees. The common 4 to 1 rule of thumb of one unit out for four units up is slightly steeper than the rule, because it uses the height and not the working length; the exact figure for 12 ft of height is 3.10 ft, not 3.00 ft.`,
      `For a wood job-made ladder with spliced side rails, paragraph (b)(5)(ii) sets the ratio at one eighth, which gives 82.8 degrees. Paragraph (b)(1) requires the side rails of a portable ladder used for access to an upper landing to extend at least 3 feet (0.9 m) above that landing, or the ladder to be secured at its top and fitted with a grasping device. The last row adds 3 ft to the working length as the shortest ladder, and a real ladder must also have enough overlap if it is an extension ladder. The rule says approximately, so treat the result as the setting to aim for, not a tolerance.`,
    ], [
      `29 CFR 1926.1053(b)(5)(i) verlangt, dass eine Anlegeleiter in einem Winkel benutzt wird, bei dem der waagerechte Abstand vom oberen Auflagepunkt zum Fuß etwa ein Viertel der Arbeitslänge der Leiter beträgt. Die Arbeitslänge wird entlang der Leiter zwischen Fuß und Auflagepunkt gemessen. Mit dem Verhältnis r gleich einem Viertel bilden Leiter, Wand und Boden ein rechtwinkliges Dreieck: Der Fußabstand ist r mal Arbeitslänge, und die Höhe des Auflagepunkts ist die Arbeitslänge mal Wurzel aus eins minus r zum Quadrat.`,
      `Aufgelöst nach der Arbeitslänge ergibt sich die Höhe geteilt durch die Wurzel aus 1 minus r zum Quadrat, bei r = 1/4 also das 1,0328-Fache der Höhe. Der Fußabstand ist dann das 0,2582-Fache der Höhe, und der Winkel zum Boden ist der Arkuskosinus von r, 75,5 Grad. Die gängige Faustregel 4 zu 1, eine Einheit Abstand auf vier Einheiten Höhe, ist etwas steiler als die Regel, weil sie die Höhe und nicht die Arbeitslänge verwendet. Bei 12 ft Höhe ergibt die genaue Rechnung 3,10 ft und nicht 3,00 ft.`,
      `Für selbstgebaute Holzleitern mit gestoßenen Holmen setzt Absatz (b)(5)(ii) das Verhältnis auf ein Achtel, was 82,8 Grad ergibt. Absatz (b)(1) verlangt, dass die Holme einer Anlegeleiter, die zum Zugang zu einem höheren Absatz dient, mindestens 3 Fuß (0,9 m) über den Absatz hinausragen, oder dass die Leiter oben gesichert und mit einem Haltegriff versehen wird. Die letzte Zeile addiert 3 ft zur Arbeitslänge als kürzeste Leiter, und eine Schiebeleiter braucht zusätzlich genug Überlappung. Die Regel sagt etwa, das Ergebnis ist also der Sollwert zum Anpeilen und keine Toleranz. Die Regel ist US-amerikanisch, in Deutschland gelten andere Leiternormen.`,
    ]),
    example: { inputs: {}, text: L(
      `A top support 12 ft above the ground gives a working length of {wl}, a base distance of {sb} and an angle of {ang}. The shortest ladder that also gives the 3 ft above a landing at that height is {min}. For a wood job-made ladder with spliced rails the base distance would be 1.51 ft.`,
      `Ein Auflagepunkt 12 ft über dem Boden ergibt eine Arbeitslänge von {wl}, einen Fußabstand von {sb} und einen Winkel von {ang}. Die kürzeste Leiter, die dabei auch 3 ft über dem Absatz hat, ist {min}. Bei einer selbstgebauten Holzleiter mit gestoßenen Holmen wäre der Fußabstand 1,51 ft.`) },
    mistakes: L([
      `Do not measure the base distance as one quarter of the height. The rule uses one quarter of the working length along the ladder.`,
      `Do not forget the 3 ft of rail above the landing. The working length ends at the top support, not at the end of the ladder.`,
      `Do not set up on a soft or sloping base. The ladder must stand on a stable and level surface or be secured against slipping.`,
      `Do not apply the one quarter ratio to a fixed ladder or a stepladder. Those follow other paragraphs.`,
    ], [
      `Den Fußabstand nicht als ein Viertel der Höhe messen. Die Regel verwendet ein Viertel der Arbeitslänge entlang der Leiter.`,
      `Die 3 ft Holm über dem Absatz nicht vergessen. Die Arbeitslänge endet am Auflagepunkt, nicht am Ende der Leiter.`,
      `Nicht auf weichem oder schrägem Untergrund aufstellen. Die Leiter muss auf stabilem, ebenem Grund stehen oder gegen Wegrutschen gesichert sein.`,
      `Das Verhältnis ein Viertel nicht auf feste Leitern oder Stehleitern anwenden. Dafür gelten andere Absätze.`,
    ]),
    faq: L([
      { q: 'What is the OSHA 4 to 1 ladder rule?', a: 'A non-self-supporting ladder is set so that the horizontal distance from the top support to the foot is about one quarter of the working length along the ladder (29 CFR 1926.1053(b)(5)(i)). That is an angle of 75.5 degrees.' },
      { q: 'How far from the wall should a 12 ft high ladder be?', a: 'About 3.10 ft. The working length is 12.39 ft and one quarter of it is 3.10 ft. The rule of thumb of 3 ft for 12 ft of height is close, but the exact figure is slightly larger.' },
      { q: 'How far should a ladder extend above the roof or landing?', a: 'At least 3 feet (0.9 m) above the upper landing surface, or the ladder must be secured at its top with a grasping device such as a grabrail (29 CFR 1926.1053(b)(1)).' },
    ], [
      { q: 'Was ist die OSHA-Regel 4 zu 1 für Leitern?', a: 'Eine Anlegeleiter wird so aufgestellt, dass der waagerechte Abstand vom oberen Auflagepunkt zum Fuß etwa ein Viertel der Arbeitslänge entlang der Leiter beträgt (29 CFR 1926.1053(b)(5)(i)). Das entspricht einem Winkel von 75,5 Grad.' },
      { q: 'Wie weit von der Wand muss eine Leiter bei 12 ft Höhe stehen?', a: 'Etwa 3,10 ft. Die Arbeitslänge ist 12,39 ft, ein Viertel davon 3,10 ft. Die Faustregel von 3 ft auf 12 ft Höhe liegt nah dran, der genaue Wert ist etwas größer.' },
      { q: 'Wie weit muss eine Leiter über das Dach oder den Absatz hinausragen?', a: 'Mindestens 3 Fuß (0,9 m) über die obere Standfläche, oder die Leiter muss oben gesichert werden und einen Haltegriff haben, etwa einen Handlauf (29 CFR 1926.1053(b)(1)).' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR 1926.1053, Ladders: (b)(1) rails 3 feet above the upper landing, (b)(5) one quarter of the working length for non-self-supporting ladders and one eighth for wood job-made ladders with spliced rails, (b)(6) stable and level surface', u: 'https://www.ecfr.gov/current/title-29/section-1926.1053' },
    ],
    related: ['fall', 'daw', 'rnle', 'trir'],
  },
  // daw ----------------------------------------------------------------------
  {
    id: 'daw',
    verified: '2026-12-27', updated: '2026-12-27',
    slug: L('osha-days-away-from-work-calculator', 'osha-ausfalltage-rechner'),
    nav: L('OSHA days away from work', 'OSHA-Ausfalltage (Days away)'),
    short: L('Count the calendar days away from work for an OSHA 300 Log entry from the injury date and the return date, with the 180-day cap.',
             'Die Kalendertage der Arbeitsunfähigkeit für einen Eintrag im OSHA-300-Log aus Unfalldatum und Rückkehrdatum zählen, mit der 180-Tage-Grenze.'),
    title: L('OSHA Days Away From Work Calculator – 300 Log Day Count and 180-Day Cap', 'OSHA-Ausfalltage berechnen – Tageszählung für das 300 Log mit 180-Tage-Grenze'),
    h1: L('OSHA days away from work calculator (300 Log day count)', 'OSHA-Rechner für Ausfalltage (Tageszählung im 300 Log)'),
    desc: L('Count OSHA 300 Log days away from work: calendar days from the day after the injury to the day before the return, capped at 180. Injured 2 Mar, back 12 Mar = 9 days.',
            'OSHA-300-Log-Ausfalltage zählen: Kalendertage vom Tag nach dem Unfall bis zum Tag vor der Rückkehr, begrenzt auf 180. Beispiel: Unfall 2.3., zurück 12.3. = 9 Tage.'),
    lead: L('When a work-related injury or illness keeps a worker away from work, OSHA recordkeeping counts calendar days, not working days, starting the day after the injury, and allows the count to stop at 180. Enter the injury date and the date the worker returns, or the date a physician recommends the return, and read the number to enter in the days away column.',
            'Wenn eine arbeitsbedingte Verletzung oder Erkrankung eine Person von der Arbeit fernhält, zählt die OSHA-Aufzeichnung Kalendertage und keine Arbeitstage, beginnend am Tag nach dem Unfall, und erlaubt, die Zählung bei 180 zu beenden. Geben Sie das Unfalldatum und das Rückkehrdatum ein, oder das vom Arzt empfohlene Rückkehrdatum, und lesen Sie die Zahl für die Spalte der Ausfalltage ab.'),
    fields: [
      { id: 'iy', type: 'number', def: 2026, label: L('Injury date: year', 'Unfalldatum: Jahr') },
      { id: 'im', type: 'number', def: 3, label: L('Injury date: month (1 to 12)', 'Unfalldatum: Monat (1 bis 12)') },
      { id: 'id', type: 'number', def: 2, label: L('Injury date: day', 'Unfalldatum: Tag') },
      { id: 'ry', type: 'number', def: 2026, label: L('Return date: year', 'Rückkehrdatum: Jahr') },
      { id: 'rm', type: 'number', def: 3, label: L('Return date: month (1 to 12)', 'Rückkehrdatum: Monat (1 bis 12)') },
      { id: 'rd', type: 'number', def: 12, label: L('Return date: day (first day back or recommended return)', 'Rückkehrdatum: Tag (erster Arbeitstag oder empfohlene Rückkehr)') },
    ],
    rows: { days: L('Calendar days away', 'Kalendertage der Abwesenheit'), rec: L('Days to enter on the 300 Log (cap 180)', 'Einzutragende Tage im 300 Log (Grenze 180)'), cat: L('Case type', 'Fallart') },
    compute: function (v, F) {
      var a = [v.iy, v.im, v.id, v.ry, v.rm, v.rd];
      if (a.some(function (x) { return x === null || Math.floor(x) !== x; })) return null;
      var di = Date.UTC(v.iy, v.im - 1, v.id), dr = Date.UTC(v.ry, v.rm - 1, v.rd);
      var ci = new Date(di), cr = new Date(dr);
      if (v.im < 1 || v.im > 12 || v.rm < 1 || v.rm > 12 || v.iy < 1900 || v.ry < 1900 || v.iy > 2200 || v.ry > 2200) return null;
      if (ci.getUTCDate() !== v.id || cr.getUTCDate() !== v.rd) return null;
      var days = Math.round((dr - di) / 86400000) - 1;
      if (days < 0) return null;
      var rec = Math.min(days, 180);
      var cat = days === 0 ? 'No calendar day away: not a days-away case' : days > 180 ? 'Days-away case, count capped at 180' : 'Days-away case';
      return [
        { k: 'days', v: F(days, 0), u: 'days' },
        { k: 'rec', v: F(rec, 0), u: 'days' },
        { k: 'cat', v: cat, u: '' },
      ];
    },
    how: L([
      `OSHA's recordkeeping rule, 29 CFR 1904.7(b)(3), counts calendar days away from work. The day on which the injury occurred or the illness began is not counted, and the count begins on the day after. Weekend days, holidays, vacation days and other days off are included if the worker would not have been able to work on those days because of the injury or illness. The number of days is therefore the calendar days between the day after the injury and the day before the worker returns.`,
      `If a physician or other licensed health care professional recommends days away, they are recorded whether or not the worker follows the recommendation. If the professional recommends a return to work but the worker stays at home anyway, the count ends on the date the return was recommended. For a case with a long absence, the employer may cap the total at 180 calendar days and enter 180 in the days away column. The employer may also stop counting when the worker leaves the company for a reason unrelated to the injury or illness.`,
      `A worker injured on a Friday who returns on Monday and was not scheduled to work on the weekend is recorded only if a physician or other licensed health care professional indicates that the worker should not have worked on the weekend. This calculator counts calendar days between the two dates you give it and does not decide whether a case is recordable. Days of restricted work or job transfer are counted in a separate column, which this calculator does not handle.`,
    ], [
      `Die OSHA-Aufzeichnungsregel 29 CFR 1904.7(b)(3) zählt Kalendertage der Abwesenheit von der Arbeit. Der Tag, an dem sich die Verletzung ereignete oder die Erkrankung begann, wird nicht gezählt, die Zählung beginnt am Tag danach. Wochenenden, Feiertage, Urlaubstage und andere freie Tage werden mitgezählt, wenn die Person an diesen Tagen wegen der Verletzung oder Erkrankung nicht hätte arbeiten können. Die Zahl der Tage ist also die Zahl der Kalendertage vom Tag nach dem Unfall bis zum Tag vor der Rückkehr.`,
      `Empfiehlt ein Arzt oder eine andere zugelassene Fachkraft Tage der Abwesenheit, werden sie eingetragen, unabhängig davon, ob die Person der Empfehlung folgt. Empfiehlt die Fachkraft die Rückkehr zur Arbeit und bleibt die Person trotzdem zu Hause, endet die Zählung am Tag der empfohlenen Rückkehr. Bei langer Abwesenheit darf der Arbeitgeber die Summe bei 180 Kalendertagen begrenzen und 180 in die Spalte der Ausfalltage eintragen. Er darf auch aufhören zu zählen, wenn die Person aus einem Grund, der nichts mit der Verletzung zu tun hat, das Unternehmen verlässt.`,
      `Eine Person, die an einem Freitag verletzt wird, am Montag zurückkehrt und am Wochenende nicht eingeplant war, wird nur eingetragen, wenn ein Arzt oder eine andere zugelassene Fachkraft angibt, dass die Person am Wochenende nicht hätte arbeiten sollen. Dieser Rechner zählt Kalendertage zwischen den beiden Daten und entscheidet nicht, ob ein Fall aufzeichnungspflichtig ist. Tage mit eingeschränkter Arbeit oder Arbeitsplatzwechsel werden in einer eigenen Spalte gezählt, die dieser Rechner nicht abdeckt. Die Regel ist eine US-Vorschrift, in Deutschland gelten andere Meldepflichten.`,
    ]),
    example: { inputs: {}, text: L(
      `A worker injured on 2 March 2026 who returns on 12 March 2026 has {days} away (3 March to 11 March, weekend included), so the entry on the 300 Log is {rec}. A worker injured on 1 January 2026 who returns on 31 July 2026 has 210 calendar days away, and 180 may be entered because of the cap. A worker injured on 1 January 2026 who is back on 2 January 2026 has 0 days away.`,
      `Eine Person, die am 2. März 2026 verletzt wird und am 12. März 2026 zurückkehrt, hat {days} Abwesenheit (3. bis 11. März, Wochenende eingeschlossen), der Eintrag im 300 Log lautet also {rec}. Eine Person, die am 1. Januar 2026 verletzt wird und am 31. Juli 2026 zurückkehrt, hat 210 Kalendertage Abwesenheit, und wegen der Grenze dürfen 180 eingetragen werden. Eine Person, die am 1. Januar 2026 verletzt wird und am 2. Januar 2026 wieder da ist, hat 0 Tage Abwesenheit.`) },
    mistakes: L([
      `Do not count the day of the injury. The count starts the next day.`,
      `Do not count working days only. Weekends and holidays are counted if the worker could not have worked.`,
      `Do not end the count on the date the worker returns. The last day counted is the day before the return.`,
      `Do not use this for days of restricted work or job transfer. Those go in their own column.`,
    ], [
      `Den Unfalltag nicht mitzählen. Die Zählung beginnt am Folgetag.`,
      `Nicht nur Arbeitstage zählen. Wochenenden und Feiertage zählen mit, wenn die Person nicht hätte arbeiten können.`,
      `Die Zählung nicht am Rückkehrtag enden lassen. Der letzte gezählte Tag ist der Tag vor der Rückkehr.`,
      `Nicht für Tage mit eingeschränkter Arbeit oder Arbeitsplatzwechsel verwenden. Diese stehen in einer eigenen Spalte.`,
    ]),
    faq: L([
      { q: 'How do you count days away from work for the OSHA 300 Log?', a: 'Count calendar days from the day after the injury until the day before the worker returns, including weekends and holidays when the worker could not have worked. Injured 2 March and back 12 March gives 9 days.' },
      { q: 'Is there a limit to the days away that must be counted?', a: 'Yes. 29 CFR 1904.7(b)(3) lets the employer cap the total at 180 calendar days and enter 180 in the days away column.' },
      { q: 'Is the day of the injury counted?', a: 'No. The count of days away begins on the day after the injury occurred or the illness began.' },
    ], [
      { q: 'Wie zählt man die Ausfalltage für das OSHA 300 Log?', a: 'Zählen Sie Kalendertage vom Tag nach dem Unfall bis zum Tag vor der Rückkehr, einschließlich Wochenenden und Feiertagen, wenn die Person nicht hätte arbeiten können. Unfall am 2. März und Rückkehr am 12. März ergibt 9 Tage.' },
      { q: 'Gibt es eine Obergrenze für die zu zählenden Ausfalltage?', a: 'Ja. 29 CFR 1904.7(b)(3) erlaubt dem Arbeitgeber, die Summe bei 180 Kalendertagen zu begrenzen und 180 in die Spalte der Ausfalltage einzutragen.' },
      { q: 'Wird der Unfalltag mitgezählt?', a: 'Nein. Die Zählung der Ausfalltage beginnt am Tag nach der Verletzung oder dem Beginn der Erkrankung.' },
    ]),
    sources: [
      { t: 'eCFR 29 CFR Part 1904, Recording and Reporting Occupational Injuries and Illnesses: 1904.7(b)(3) counting days away from work (day after the injury, calendar days, weekends and holidays, recommended return, 180-day cap, leaving the company) and the general recording criteria', u: 'https://www.ecfr.gov/current/title-29/part-1904' },
    ],
    related: ['trir', 'rnle', 'fall', 'hsl'],
  },





  // nrr ----------------------------------------------------------------------
  {
    id: 'nrr',
    verified: '2026-12-21', updated: '2026-12-21',
    slug: L('hearing-protection-nrr-calculator', 'gehoerschutz-nrr-rechner'),
    nav: L('Hearing protection NRR', 'Gehörschutz NRR'),
    short: L('Estimate the real noise reduction of earplugs or earmuffs from the NRR with OSHA or NIOSH derating, and the resulting level at the ear.',
             'Die reale Dämmung von Gehörschutz aus dem NRR mit OSHA- oder NIOSH-Abschlag schätzen und den resultierenden Pegel am Ohr berechnen.'),
    title: L('Hearing Protection NRR Calculator – OSHA and NIOSH Derating', 'Gehörschutz-NRR-Rechner – Abschlag nach OSHA und NIOSH'),
    h1: L('Hearing protection NRR calculator (OSHA and NIOSH derating)', 'Gehörschutz-NRR-Rechner (Abschlag nach OSHA und NIOSH)'),
    desc: L('Estimate protected noise level from the NRR with OSHA (half) or NIOSH derating (25 % muffs, 50 % formable plugs, 70 % other plugs). NRR 25 at 95 dBA gives 82.5 dBA with OSHA.',
            'Geschützten Pegel aus dem NRR mit OSHA-Abschlag (halb) oder NIOSH-Abschlag (25 % Kapsel, 50 % formbar, 70 % sonst) schätzen. NRR 25 bei 95 dBA ergibt mit OSHA 82,5 dBA.'),
    lead: L('The noise reduction rating printed on a hearing protector is a laboratory value, and real wearers get less. OSHA and NIOSH therefore reduce the rating before it is used. Enter the noise level and the NRR, choose the derating method, and see the attenuation you can count on and the level that reaches the ear.',
            'Der auf dem Gehörschutz aufgedruckte Noise Reduction Rating ist ein Laborwert, in der Praxis erreichen Träger weniger. OSHA und NIOSH verringern den Wert deshalb, bevor er verwendet wird. Geben Sie Lärmpegel und NRR ein, wählen Sie das Abschlagsverfahren, dann sehen Sie die anrechenbare Dämmung und den Pegel am Ohr.'),
    fields: [
      { id: 'lvl', type: 'number', def: 95, label: L('Noise level, dBA', 'Lärmpegel, dB(A)') },
      { id: 'nrr', type: 'number', def: 25, label: L('NRR of the protector, dB', 'NRR des Gehörschützers, dB') },
      { id: 'type', type: 'select', def: 'osha', span: true, label: L('Derating method', 'Abschlagsverfahren'),
        options: [{ v: 'osha', t: L('OSHA: half of the NRR', 'OSHA: die Hälfte des NRR') }, { v: 'muff', t: L('NIOSH: earmuffs, minus 25 %', 'NIOSH: Kapselgehörschutz, minus 25 %') }, { v: 'form', t: L('NIOSH: formable earplugs, minus 50 %', 'NIOSH: formbare Stöpsel, minus 50 %') }, { v: 'pre', t: L('NIOSH: other (pre-formed) earplugs, minus 70 %', 'NIOSH: sonstige (vorgeformte) Stöpsel, minus 70 %') }] },
      { id: 'nrr2', type: 'number', def: 0, label: L('NRR of a second protector worn with it, dB (0 = none)', 'NRR eines zweiten, zusätzlich getragenen Gehörschützers, dB (0 = keiner)') },
    ],
    rows: { att: L('Attenuation to count on', 'Anrechenbare Dämmung'), prot: L('Level at the ear', 'Pegel am Ohr'), margin: L('Margin below 85 dBA', 'Abstand unter 85 dB(A)'), base: L('Rating used before derating', 'Wert vor dem Abschlag') },
    compute: function (v, F) {
      if (v.lvl === null || v.nrr === null || v.nrr < 0 || v.lvl < 0) return null;
      var n2 = v.nrr2 === null ? 0 : v.nrr2;
      if (n2 < 0) return null;
      var base = n2 > 0 ? Math.max(v.nrr, n2) + 5 : v.nrr;
      var fac = v.type === 'muff' ? 0.75 : v.type === 'form' ? 0.5 : v.type === 'pre' ? 0.3 : 0.5;
      var att = base * fac;
      var prot = v.lvl - att;
      return [
        { k: 'prot', v: F(prot, 2), u: 'dBA' },
        { k: 'att', v: F(att, 2), u: 'dB', minor: true },
        { k: 'margin', v: F(85 - prot, 2), u: 'dB', minor: true },
        { k: 'base', v: F(base, 1), u: 'dB', minor: true },
      ];
    },
    how: L([
      `A hearing protector is labelled with a noise reduction rating, the NRR, which comes from a laboratory test with carefully fitted devices. Real wearers get less, so the rating is derated: protected level = noise level − NRR × derating factor. OSHA applies half of the NRR. NIOSH reduces it by 25 % for earmuffs, by 50 % for formable earplugs and by 70 % for all other earplugs.`,
      `When two protectors are worn together, for example earplugs under earmuffs, the ratings are not added. A rule of thumb is to add 5 dB to the higher of the two ratings. This calculator then applies the selected derating to that combined value. The sources do not say how the two steps should be combined, so check what your hearing conservation program prescribes.`,
      `Adequate protection brings the exposure below 85 dBA over an 8-hour shift, which is the margin shown. The result is an estimate for a typical wearer: the label value comes from a laboratory test and no derating predicts the attenuation of a particular model for a particular worker. Another point is the frequency weighting. The NRR was developed for C-weighted levels, and many workplace levels are given in dBA, so check whether your method needs a weighting correction; none is applied here.`,
    ], [
      `Ein Gehörschützer trägt einen Noise Reduction Rating, den NRR, der aus einem Labortest mit sorgfältig angepassten Geräten stammt. Reale Träger erreichen weniger, deshalb wird der Wert abgeschlagen: geschützter Pegel = Lärmpegel − NRR × Abschlagsfaktor. OSHA verwendet die Hälfte des NRR. NIOSH zieht 25 % für Kapselgehörschutz, 50 % für formbare Gehörschutzstöpsel und 70 % für alle anderen Stöpsel ab.`,
      `Werden zwei Schützer gemeinsam getragen, etwa Stöpsel unter Kapseln, addieren sich die Werte nicht. Als Faustregel gibt man 5 dB auf den höheren der beiden Werte. Der Rechner wendet den gewählten Abschlag dann auf diesen kombinierten Wert an. Die Quellen sagen nicht, wie beide Schritte zu kombinieren sind, prüfen Sie also die Vorgabe Ihres Gehörschutzprogramms.`,
      `Ausreichender Schutz bringt die Belastung über eine 8-Stunden-Schicht unter 85 dB(A), das ist der angezeigte Abstand. Das Ergebnis ist eine Schätzung für einen typischen Träger: Der Etikettenwert stammt aus einem Labortest, und kein Abschlag sagt die Dämmung eines bestimmten Modells für einen bestimmten Beschäftigten voraus. Ein weiterer Punkt ist die Frequenzbewertung. Der NRR wurde für C-bewertete Pegel entwickelt, viele Arbeitsplatzpegel liegen aber in dB(A) vor, prüfen Sie also, ob Ihr Verfahren eine Bewertungskorrektur verlangt; hier wird keine angewendet.`,
    ]),
    example: { inputs: {}, text: L(
      `At 95 dBA with an NRR 25 protector and OSHA derating, the attenuation to count on is {att}, so the level at the ear is {prot} and the margin below 85 dBA is {margin}. With NIOSH derating for earmuffs the attenuation is 18.75 dB and the level 76.25 dBA. Earplugs with NRR 25 under earmuffs with NRR 20 start from 30 dB (25 + 5) before derating.`,
      `Bei 95 dB(A) mit einem Schützer NRR 25 und OSHA-Abschlag beträgt die anrechenbare Dämmung {att}, der Pegel am Ohr {prot} und der Abstand unter 85 dB(A) {margin}. Mit NIOSH-Abschlag für Kapselgehörschutz sind es 18,75 dB Dämmung und 76,25 dB(A). Stöpsel mit NRR 25 unter Kapseln mit NRR 20 starten vor dem Abschlag bei 30 dB (25 + 5).`) },
    mistakes: L([
      `Do not subtract the full NRR from the noise level. The label value is a laboratory best case.`,
      `Do not add the NRR of two protectors. Two protectors give much less than the sum.`,
      `Do not use the result as a guarantee for one worker. Fit and use change the real attenuation a lot.`,
      `Do not forget the weighting. The NRR is based on C-weighted levels, and your measurement may be in dBA.`,
    ], [
      `Nicht den vollen NRR vom Lärmpegel abziehen. Der Etikettenwert ist ein Laborbestfall.`,
      `Die NRR zweier Schützer nicht addieren. Zwei Schützer ergeben deutlich weniger als die Summe.`,
      `Das Ergebnis nicht als Garantie für einen einzelnen Beschäftigten lesen. Sitz und Anwendung verändern die reale Dämmung stark.`,
      `Die Bewertung nicht vergessen. Der NRR beruht auf C-bewerteten Pegeln, Ihre Messung kann in dB(A) vorliegen.`,
    ]),
    faq: L([
      { q: 'How do I derate an NRR?', a: 'OSHA uses half of the NRR. NIOSH reduces the NRR by 25 % for earmuffs, 50 % for formable earplugs and 70 % for other earplugs. An NRR 25 earmuff then counts as 25 × 0.75 = 18.75 dB.' },
      { q: 'How much do two hearing protectors give?', a: 'Not the sum of the two ratings. A rule of thumb is to add 5 dB to the higher NRR, so NRR 25 earplugs under NRR 20 earmuffs are estimated at 30 dB before any derating.' },
      { q: 'Is 85 dBA the target at the ear?', a: 'Adequate protection reduces the exposure to below 85 dBA over an average 8-hour shift, so the protected level should be at or under 85 dBA. OSHA sets the action level at 85 dBA and the permissible exposure limit at 90 dBA.' },
    ], [
      { q: 'Wie schlage ich einen NRR ab?', a: 'OSHA nimmt die Hälfte des NRR. NIOSH zieht 25 % für Kapselgehörschutz, 50 % für formbare Stöpsel und 70 % für andere Stöpsel ab. Ein Kapselgehörschutz mit NRR 25 zählt dann 25 × 0,75 = 18,75 dB.' },
      { q: 'Wie viel bringen zwei Gehörschützer zusammen?', a: 'Nicht die Summe der beiden Werte. Als Faustregel gibt man 5 dB auf den höheren NRR, Stöpsel NRR 25 unter Kapseln NRR 20 werden also vor jedem Abschlag auf 30 dB geschätzt.' },
      { q: 'Ist 85 dB(A) das Ziel am Ohr?', a: 'Ausreichender Schutz senkt die Belastung über eine durchschnittliche 8-Stunden-Schicht unter 85 dB(A), der geschützte Pegel sollte also bei höchstens 85 dB(A) liegen. OSHA setzt den Auslösewert bei 85 dB(A) und den zulässigen Expositionswert bei 90 dB(A).' },
    ]),
    sources: [
      { t: 'Hearing protection device: NRR, OSHA half derating, NIOSH 25/50/70 % derating (citing NIOSH 98-126), 85 dBA adequate protection, OSHA action level 85 and PEL 90 dBA (Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Hearing_protection_device' },
      { t: 'Earmuffs: dual protection is not the sum of the NRRs, add 5 dB to the higher NRR (CSA Z94.2, via Wikipedia, secondary source)', u: 'https://en.wikipedia.org/wiki/Earmuffs' },
    ],
    related: ['ndose', 'db', 'bg', 'twa'],
  },
  // hsl ----------------------------------------------------------------------
  {
    id: 'hsl',
    verified: '2026-12-22', updated: '2026-12-22',
    slug: L('niosh-heat-stress-limit-calculator', 'niosh-hitzebelastung-grenzwert-rechner'),
    nav: L('NIOSH heat limits (REL, RAL)', 'NIOSH-Hitzegrenzwerte (REL, RAL)'),
    short: L('Calculate the NIOSH heat stress limits REL and RAL in WBGT from the metabolic rate, with a clothing adjustment, and compare them with a measured WBGT.',
             'Die NIOSH-Hitzegrenzwerte REL und RAL als WBGT aus der Stoffwechselrate berechnen, mit Kleidungskorrektur, und mit einem gemessenen WBGT vergleichen.'),
    title: L('NIOSH Heat Stress Limit Calculator – REL and RAL from Metabolic Rate', 'NIOSH-Hitzebelastung-Grenzwertrechner – REL und RAL aus der Stoffwechselrate'),
    h1: L('NIOSH heat stress limit calculator (REL and RAL, WBGT)', 'NIOSH-Grenzwertrechner Hitzebelastung (REL und RAL, WBGT)'),
    desc: L('Calculate the NIOSH RAL = 59.9 − 14.1 log₁₀ M and REL = 56.7 − 11.5 log₁₀ M in °C-WBGT from metabolic rate M in watts. Example: 300 W gives REL 28.2 °C and RAL 25.0 °C.',
            'NIOSH-RAL = 59,9 − 14,1 log₁₀ M und REL = 56,7 − 11,5 log₁₀ M in °C-WBGT aus der Stoffwechselrate M in Watt berechnen. Beispiel: 300 W ergibt REL 28,2 °C und RAL 25,0 °C.'),
    lead: L('NIOSH sets heat stress limits as a WBGT value that depends on how hard people work: the harder the work, the lower the limit. The Recommended Exposure Limit (REL) is for acclimatized workers and the Recommended Alert Limit (RAL) for unacclimatized workers. Enter the metabolic rate and the clothing, and compare the limits with the WBGT you measured.',
            'NIOSH legt Hitzebelastungsgrenzen als WBGT-Wert fest, der von der Arbeitsschwere abhängt: Je schwerer die Arbeit, desto niedriger der Grenzwert. Der Recommended Exposure Limit (REL) gilt für akklimatisierte, der Recommended Alert Limit (RAL) für nicht akklimatisierte Beschäftigte. Geben Sie Stoffwechselrate und Kleidung ein und vergleichen Sie die Grenzwerte mit Ihrem gemessenen WBGT.'),
    fields: [
      { id: 'm', type: 'number', def: 300, label: L('Metabolic rate M, W', 'Stoffwechselrate M, W') },
      { id: 'clo', type: 'select', def: '0', span: true, label: L('Clothing', 'Kleidung'),
        options: [{ v: '0', t: L('One-layer work clothes (no adjustment)', 'Einlagige Arbeitskleidung (keine Korrektur)') }, { v: '2', t: L('Two-layer clothing ensemble (limits lowered by 2 °C)', 'Zweilagige Kleidung (Grenzwerte um 2 °C gesenkt)') }, { v: '4', t: L('Partly vapor-impermeable clothing, aprons, leggings or gauntlets (lowered by 4 °C)', 'Teilweise dampfundurchlässige Kleidung, Schürzen, Beinlinge oder Handschuhe (um 4 °C gesenkt)') }] },
      { id: 'w', type: 'number', def: 27, label: L('Measured WBGT, °C', 'Gemessener WBGT, °C') },
    ],
    rows: { rel: L('REL (acclimatized workers)', 'REL (akklimatisierte Beschäftigte)'), ral: L('RAL (unacclimatized workers)', 'RAL (nicht akklimatisierte Beschäftigte)'), relm: L('Margin to the REL', 'Abstand zum REL'), ralm: L('Margin to the RAL', 'Abstand zum RAL'), relf: L('REL in °F', 'REL in °F'), ralf: L('RAL in °F', 'RAL in °F') },
    compute: function (v, F) {
      if (v.m === null || v.w === null || v.m <= 0) return null;
      var adj = v.clo === '2' ? 2 : v.clo === '4' ? 4 : 0;
      var lg = Math.log(v.m) / Math.LN10;
      var rel = 56.7 - 11.5 * lg - adj;
      var ral = 59.9 - 14.1 * lg - adj;
      return [
        { k: 'rel', v: F(rel, 1), u: '°C-WBGT' },
        { k: 'ral', v: F(ral, 1), u: '°C-WBGT' },
        { k: 'relm', v: F(rel - v.w, 1), u: '°C', minor: true },
        { k: 'ralm', v: F(ral - v.w, 1), u: '°C', minor: true },
        { k: 'relf', v: F(rel * 1.8 + 32, 1), u: '°F-WBGT', minor: true },
        { k: 'ralf', v: F(ral * 1.8 + 32, 1), u: '°F-WBGT', minor: true },
      ];
    },
    how: L([
      `NIOSH gives the heat stress limits as equations of the metabolic rate M in watts, in °C of WBGT: RAL = 59.9 − 14.1 log<sub>10</sub> M and REL = 56.7 − 11.5 log<sub>10</sub> M. The REL is the exposure limit for acclimatized workers and the RAL the alert limit for unacclimatized workers. Because the logarithm of M enters, the limit falls as work gets harder, and the RAL is always the lower of the two.`,
      `The limits are meant for healthy workers in conventional one-layer work clothing. NIOSH suggests lowering the RAL and REL by 2 °C for a two-layer ensemble and by 4 °C for partly vapor-impermeable clothing or protective aprons, leggings or gauntlets, and it states that these corrections are scientific judgments that have not been substantiated by controlled laboratory studies. The calculator applies them as a subtraction from both limits.`,
      `Compare the limits with a measured WBGT: a positive margin means the measured value is below the limit. The metabolic rate is the estimate that matters most, and the same document also shows limits for shorter work periods per hour (60, 45, 30 and 15 minutes) that this calculator does not compute. The limits are a screening tool and not a substitute for the full standard, a heat illness prevention program and medical judgment.`,
    ], [
      `NIOSH gibt die Hitzebelastungsgrenzen als Gleichungen der Stoffwechselrate M in Watt an, in °C WBGT: RAL = 59,9 − 14,1 log<sub>10</sub> M und REL = 56,7 − 11,5 log<sub>10</sub> M. Der REL ist der Expositionsgrenzwert für akklimatisierte, der RAL der Warngrenzwert für nicht akklimatisierte Beschäftigte. Da der Logarithmus von M eingeht, sinkt der Grenzwert mit der Arbeitsschwere, und der RAL ist immer der niedrigere von beiden.`,
      `Die Grenzwerte sind für gesunde Beschäftigte in üblicher einlagiger Arbeitskleidung gedacht. NIOSH empfiehlt, RAL und REL bei einer zweilagigen Kleidung um 2 °C und bei teilweise dampfundurchlässiger Kleidung oder Schutzschürzen, Beinlingen und Handschuhen um 4 °C zu senken, und weist darauf hin, dass diese Korrekturen wissenschaftliche Einschätzungen sind, die nicht durch kontrollierte Laborstudien belegt wurden. Der Rechner wendet sie als Abzug von beiden Grenzwerten an.`,
      `Vergleichen Sie die Grenzwerte mit einem gemessenen WBGT: Ein positiver Abstand bedeutet, dass der Messwert unter dem Grenzwert liegt. Die Stoffwechselrate ist die wichtigste Schätzgröße, und dasselbe Dokument zeigt auch Grenzwerte für kürzere Arbeitszeiten pro Stunde (60, 45, 30 und 15 Minuten), die dieser Rechner nicht berechnet. Die Grenzwerte sind ein Screening-Werkzeug und ersetzen weder die vollständige Norm noch ein Hitzeschutzprogramm oder ärztliche Beurteilung.`,
    ]),
    example: { inputs: {}, text: L(
      `For a metabolic rate of 300 W the REL is {rel} and the RAL is {ral}. A measured WBGT of 27 °C is {relm} below the REL, but the margin to the RAL is {ralm}, so it is above the alert limit for unacclimatized workers. In two-layer clothing both limits drop by 2 °C to 26.2 °C and 23.0 °C, and at 500 W the REL is 25.7 °C.`,
      `Bei einer Stoffwechselrate von 300 W beträgt der REL {rel} und der RAL {ral}. Ein gemessener WBGT von 27 °C liegt {relm} unter dem REL, der Abstand zum RAL beträgt aber {ralm}, der Wert liegt also über dem Warngrenzwert für nicht akklimatisierte Beschäftigte. In zweilagiger Kleidung sinken beide Grenzwerte um 2 °C auf 26,2 °C und 23,0 °C, bei 500 W beträgt der REL 25,7 °C.`) },
    mistakes: L([
      `Do not use the REL for workers who are not acclimatized. Use the lower RAL.`,
      `Do not take the metabolic rate from a job title. Estimate it from the actual work and check it against a table.`,
      `Do not ignore clothing. Two-layer or impermeable ensembles lower the limits by 2 or 4 °C.`,
      `Do not use the numbers for a work/rest schedule in the heat. Shorter work periods allow higher values, and these are not calculated here.`,
    ], [
      `Den REL nicht für nicht akklimatisierte Beschäftigte verwenden. Dafür gilt der niedrigere RAL.`,
      `Die Stoffwechselrate nicht aus der Berufsbezeichnung ableiten. Aus der tatsächlichen Arbeit schätzen und mit einer Tabelle prüfen.`,
      `Die Kleidung nicht ignorieren. Zweilagige oder undurchlässige Kleidung senkt die Grenzwerte um 2 oder 4 °C.`,
      `Die Zahlen nicht für einen Arbeits-/Ruheplan in der Hitze verwenden. Kürzere Arbeitszeiten erlauben höhere Werte, diese werden hier nicht berechnet.`,
    ]),
    faq: L([
      { q: 'What is the NIOSH REL for heat stress?', a: 'The REL is the NIOSH exposure limit for acclimatized workers: REL = 56.7 − 11.5 log₁₀ M in °C-WBGT with M in watts. For 300 W that is 28.2 °C-WBGT.' },
      { q: 'What is the difference between REL and RAL?', a: 'The REL applies to acclimatized workers and the RAL, which is lower, to unacclimatized workers: RAL = 59.9 − 14.1 log₁₀ M. For 300 W the RAL is 25.0 °C-WBGT.' },
      { q: 'How does clothing change the limits?', a: 'For a two-layer ensemble NIOSH suggests lowering the RAL and REL by 2 °C, and by 4 °C for partly vapor-impermeable clothing or protective aprons, leggings or gauntlets. NIOSH describes these corrections as scientific judgments.' },
    ], [
      { q: 'Was ist der NIOSH-REL für Hitzebelastung?', a: 'Der REL ist der NIOSH-Expositionsgrenzwert für akklimatisierte Beschäftigte: REL = 56,7 − 11,5 log₁₀ M in °C-WBGT mit M in Watt. Für 300 W sind das 28,2 °C-WBGT.' },
      { q: 'Was ist der Unterschied zwischen REL und RAL?', a: 'Der REL gilt für akklimatisierte, der niedrigere RAL für nicht akklimatisierte Beschäftigte: RAL = 59,9 − 14,1 log₁₀ M. Für 300 W beträgt der RAL 25,0 °C-WBGT.' },
      { q: 'Wie verändert die Kleidung die Grenzwerte?', a: 'Bei zweilagiger Kleidung empfiehlt NIOSH, RAL und REL um 2 °C zu senken, bei teilweise dampfundurchlässiger Kleidung oder Schutzschürzen, Beinlingen und Handschuhen um 4 °C. NIOSH beschreibt diese Korrekturen als wissenschaftliche Einschätzungen.' },
    ]),
    sources: [
      { t: 'NIOSH Criteria for a Recommended Standard: Occupational Exposure to Heat and Hot Environments (2016-106): RAL and REL equations in °C-WBGT, definitions (RAL unacclimatized, REL acclimatized), clothing corrections of 2 and 4 °C', u: 'https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf' },
    ],
    related: ['wbgt', 'twa', 'ach', 'trir'],
  },
];

// Categories for the sidebar and the home page. Every calculator must be in exactly one group
// (checked in build.mjs). Within the site, stack-testing pages come first because that is where the
// large general-purpose calculator sites are weakest; generic conversions come last.
export const GROUPS = [
  { id: 'stack', name: L('Stack emissions', 'Abgas und Emissionen'), ids: ['norm', 'o2', 'wd', 'f19', 'm2', 'm4', 'iso', 'pmc', 'rate', 'btu'] },
  { id: 'gas', name: L('Gas concentration', 'Gaskonzentration'), ids: ['gas', 'sat', 'lel', 'dil'] },
  { id: 'work', name: L('Exposure and ventilation', 'Exposition und Lüftung'), ids: ['twa', 'mix', 'ach', 'duct', 'wbgt', 'hsl', 'hi', 'muc'] },
  { id: 'noise', name: L('Noise', 'Lärm'), ids: ['ndose', 'db', 'dist', 'bg', 'swl', 'nrr'] },
  { id: 'units', name: L('Units', 'Einheiten'), ids: ['pres', 'gabs'] },
  { id: 'safety', name: L('Safety performance', 'Sicherheitskennzahlen'), ids: ['trir', 'rnle', 'fall', 'daw', 'lad', 'lux', 'gen', 'acc', 'osr', 'o3a'] },
];
const ORDER = GROUPS.flatMap((g) => g.ids);
CALCS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
