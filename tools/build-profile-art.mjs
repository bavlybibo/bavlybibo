/**
 * Rebuild the self-contained SVG art in this GitHub profile.
 * No external font, network request, script, fake activity metric or API key.
 * Visual system: editorial navy/ivory/coral/lavender.
 * See THIRD_PARTY_NOTICES.md for folio-layout inspiration and attribution.
 */
import { mkdirSync, writeFileSync } from 'node:fs';

const ink = '#151B29';
const ivory = '#F7F3EB';
const violet = '#B9BCF6';
const coral = '#F5AA92';
const sage = '#BBDBC9';
const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const sans = "Inter, 'Segoe UI', Arial, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";

const animation = `<style>
  .rise{animation:rise .85s cubic-bezier(.2,.7,.2,1) both}
  .r2{animation-delay:.12s}.r3{animation-delay:.24s}.r4{animation-delay:.36s}
  .orbit{transform-origin:870px 205px;animation:orbit 36s linear infinite}
  .signal{animation:signal 3.7s ease-in-out infinite}
  @keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes orbit{to{transform:rotate(360deg)}}
  @keyframes signal{0%,100%{opacity:.32}50%{opacity:1}}
  @media(prefers-reduced-motion:reduce){.rise,.orbit,.signal{animation:none}}
</style>`;

const grid = (width, height, step = 74) => {
  let s = '';
  for (let x = step; x < width; x += step) s += `<path d="M${x} 0V${height}" stroke="#FFFFFF" stroke-opacity=".025"/>`;
  for (let y = step; y < height; y += step) s += `<path d="M0 ${y}H${width}" stroke="#FFFFFF" stroke-opacity=".025"/>`;
  return s;
};

function coverDesktop(staticMode) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="420" viewBox="0 0 1120 420" role="img" aria-labelledby="cover-title">
<title id="cover-title">Bavly Wagyh — security research, systems engineering and digital forensics. Editorial illustration; no live metrics.</title>
${staticMode ? '' : animation}
<rect width="1120" height="420" fill="${ink}"/>${grid(1120,420)}
<path d="M46 54H1074M46 389H1074" stroke="${ivory}" stroke-opacity=".23"/>
<rect x="46" y="45" width="35" height="6" fill="${coral}"/>
<text x="95" y="49" fill="${ivory}" font-family="${mono}" font-size="12" letter-spacing="2.6">B/W   /   RESEARCH ATLAS</text>
<text x="1074" y="49" fill="${violet}" font-family="${mono}" font-size="11" letter-spacing="2" text-anchor="end">CAIRO · 2026</text>
<g class="rise"><text x="45" y="177" fill="${ivory}" font-family="${sans}" font-weight="800" font-size="119" letter-spacing="-7">BAVLY</text></g>
<g class="rise r2"><text x="45" y="289" fill="${ivory}" font-family="${sans}" font-weight="800" font-size="119" letter-spacing="-7">WAGYH<tspan fill="${coral}">.</tspan></text></g>
<g class="rise r3"><text x="49" y="336" fill="${sage}" font-family="${serif}" font-size="28" font-style="italic">Research made inspectable.</text></g>
<text x="48" y="405" fill="${ivory}" font-family="${mono}" font-size="10.8" letter-spacing="1.7">WEB / API    ·    SECURITY ENGINEERING    ·    DIGITAL FORENSICS</text>
<text x="1072" y="405" text-anchor="end" fill="${ivory}" fill-opacity=".65" font-family="${mono}" font-size="10" letter-spacing="1.2">EVIDENCE BEFORE ASSERTION  /  001</text>
<g transform="translate(0,0)">
  <circle cx="870" cy="205" r="138" fill="none" stroke="${ivory}" stroke-opacity=".1"/>
  <circle cx="870" cy="205" r="106" fill="none" stroke="${violet}" stroke-opacity=".27" stroke-dasharray="3 9"/>
  <circle cx="870" cy="205" r="73" fill="none" stroke="${ivory}" stroke-opacity=".22"/>
  <circle cx="870" cy="205" r="35" fill="none" stroke="${sage}" stroke-opacity=".55"/>
  <path d="M727 205H1013M870 62V348" stroke="${ivory}" stroke-opacity=".12"/>
  <g class="orbit"><path d="M870 99A106 106 0 0 1 976 205" fill="none" stroke="${coral}" stroke-width="2.5" stroke-linecap="round"/><circle cx="870" cy="99" r="6" fill="${coral}"/></g>
  <circle cx="870" cy="205" r="9" fill="${violet}" class="signal"/>
  <circle cx="940" cy="275" r="4" fill="${sage}"/>
  <circle cx="789" cy="153" r="4" fill="${coral}"/>
  <path d="M789 153L870 205L940 275" fill="none" stroke="${violet}" stroke-opacity=".55"/>
  <text x="870" y="218" text-anchor="middle" fill="${ivory}" font-family="${mono}" font-size="10" letter-spacing="1.9">TRACE</text>
</g>
<text x="870" y="76" fill="${ivory}" fill-opacity=".7" text-anchor="middle" font-family="${mono}" font-size="10" letter-spacing="1.3">INVESTIGATE</text>
<text x="870" y="345" fill="${ivory}" fill-opacity=".7" text-anchor="middle" font-family="${mono}" font-size="10" letter-spacing="1.3">REPRODUCE  /  VERIFY</text>
</svg>`;
}

function coverMobile(staticMode) {
  const mobileStyle = staticMode ? '' : `<style>
  .rise{animation:rise .9s ease-out both}.r2{animation-delay:.12s}.r3{animation-delay:.24s}
  .halo{transform-origin:214px 379px;animation:turn 24s linear infinite}
  @keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes turn{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){.rise,.halo{animation:none}}
 </style>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="530" viewBox="0 0 430 530" role="img" aria-labelledby="cover-title">
<title id="cover-title">Bavly Wagyh — evidence-led security researcher and engineer.</title>
${mobileStyle}<rect width="430" height="530" fill="${ink}"/>${grid(430,530,53)}
<path d="M24 48H406M24 508H406" stroke="${ivory}" stroke-opacity=".25"/>
<rect x="24" y="37" width="28" height="6" fill="${coral}"/>
<text x="64" y="42" fill="${ivory}" font-family="${mono}" font-size="11" letter-spacing="2">B/W / RESEARCH ATLAS</text>
<g class="rise"><text x="18" y="142" fill="${ivory}" font-family="${sans}" font-weight="800" font-size="94" letter-spacing="-5">BAVLY</text></g>
<g class="rise r2"><text x="18" y="229" fill="${ivory}" font-family="${sans}" font-weight="800" font-size="91" letter-spacing="-5">WAGYH<tspan fill="${coral}">.</tspan></text></g>
<g class="rise r3"><text x="25" y="267" fill="${sage}" font-family="${serif}" font-style="italic" font-size="22">Research made inspectable.</text></g>
<circle cx="214" cy="379" r="92" fill="none" stroke="${ivory}" stroke-opacity=".13"/>
<circle cx="214" cy="379" r="66" fill="none" stroke="${violet}" stroke-opacity=".45" stroke-dasharray="4 8"/>
<circle cx="214" cy="379" r="29" fill="none" stroke="${sage}" stroke-opacity=".6"/>
<g class="halo"><path d="M214 313A66 66 0 0 1 280 379" fill="none" stroke="${coral}" stroke-width="3"/><circle cx="214" cy="313" r="5" fill="${coral}"/></g>
<path d="M136 379H292M214 301V457" stroke="${ivory}" stroke-opacity=".16"/>
<circle cx="214" cy="379" r="5" fill="${violet}"/>
<text x="214" y="388" text-anchor="middle" fill="${ivory}" font-family="${mono}" font-size="9" letter-spacing="1.5">TRACE</text>
<text x="25" y="493" fill="${ivory}" font-family="${mono}" font-size="10" letter-spacing="1.35">WEB / API  ·  SYSTEMS  ·  FORENSICS</text>
<text x="406" y="42" fill="${violet}" text-anchor="end" font-family="${mono}" font-size="9">2026</text>
</svg>`;
}

function ledgerDesktop() {
  const rows = [
    ['01','INSIDER LENS','SATELLITE EVIDENCE  /  NASA SPACE APPS','568 CELL-DAY KEYS',coral],
    ['02','PRINCIPAL MIRAGE','AUTHORIZATION CONTEXT  /  REPRODUCTION','5 FAILURE MODES',violet],
    ['03','CYBERVAULT X','LOCAL SECURITY  /  THREAT MODEL','AES-GCM / PROOF',sage],
    ['04','GEOTRACE FORENSICS X','EVIDENCE PROVENANCE  /  DESKTOP TOOL','GPS ≠ OCR LEAD',coral],
  ];
  const rowSvg = rows.map((r,i) => {
    const y=194+i*87;
    return `<line x1="45" y1="${y-42}" x2="668" y2="${y-42}" stroke="${ink}" stroke-opacity=".18"/>
<text x="47" y="${y}" fill="${ink}" font-family="${serif}" font-size="29" font-weight="700">${r[0]}</text>
<rect x="103" y="${y-22}" width="9" height="27" fill="${r[4]}"/>
<text x="130" y="${y-6}" fill="${ink}" font-family="${sans}" font-size="26" font-weight="740">${r[1]}</text>
<text x="130" y="${y+17}" fill="#60656A" font-family="${mono}" font-size="12.5" letter-spacing=".6">${r[2]}</text>
<text x="665" y="${y+17}" fill="${ink}" text-anchor="end" font-family="${mono}" font-size="11.8">${r[3]}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="570" viewBox="0 0 1120 570" role="img" aria-labelledby="folio-title">
<title id="folio-title">Selected work index: Insider Lens, Principal Mirage, CyberVault X and GeoTrace Forensics X, plus three project-specific proof labels.</title>
<rect width="1120" height="570" fill="${ivory}"/><rect x="715" width="405" height="570" fill="${ink}"/>
<text x="46" y="53" fill="${ink}" font-family="${mono}" font-size="12" letter-spacing="2.2">B/W  /  WORK INDEX</text>
<text x="665" y="53" text-anchor="end" fill="#60656A" font-family="${mono}" font-size="11" letter-spacing="1.5">FOLIO 01—04</text>
<path d="M45 68H668" stroke="${ink}" stroke-opacity=".4"/>
<text x="44" y="122" fill="${ink}" font-family="${serif}" font-size="46" font-weight="700">Selected investigations<tspan fill="#EF8D72">.</tspan></text>
${rowSvg}<path d="M45 506H668" stroke="${ink}" stroke-opacity=".3"/>
<text x="46" y="537" fill="#62676A" font-family="${mono}" font-size="12">OPEN SOURCE · TESTABLE WORK · EXPLICIT LIMITS</text>
<text x="751" y="53" fill="${sage}" font-family="${mono}" font-size="12" letter-spacing="2">02 / PROOF DESK</text>
<path d="M751 68H1080" stroke="${sage}" stroke-opacity=".65"/>
<text x="750" y="115" fill="${ivory}" font-family="${serif}" font-size="31" font-style="italic">Claims with a trail.</text>
<text x="750" y="183" fill="${ivory}" font-family="${sans}" font-size="68" font-weight="750">568</text>
<text x="751" y="207" fill="${ivory}" fill-opacity=".72" font-family="${mono}" font-size="12">INSIDER LENS / POSITIVE CELL-DAY KEYS</text>
<path d="M750 225H1080" stroke="${ivory}" stroke-opacity=".2"/>
<text x="750" y="299" fill="${ivory}" font-family="${sans}" font-size="63" font-weight="750">10,524</text>
<text x="751" y="323" fill="${ivory}" fill-opacity=".72" font-family="${mono}" font-size="12">INSIDER LENS / RETAINED SOURCE RECORDS</text>
<path d="M750 341H1080" stroke="${ivory}" stroke-opacity=".2"/>
<text x="750" y="415" fill="${violet}" font-family="${sans}" font-size="65" font-weight="750">05</text>
<text x="751" y="439" fill="${ivory}" fill-opacity=".72" font-family="${mono}" font-size="12">PRINCIPAL MIRAGE / REPRODUCED CHAINS</text>
<rect x="750" y="484" width="330" height="51" fill="${sage}"/>
<text x="768" y="505" fill="${ink}" font-family="${mono}" font-size="11.5" letter-spacing="1.2">READ THE SOURCE AND THE LIMITS</text>
<text x="768" y="522" fill="${ink}" font-family="${sans}" font-size="12.5" font-weight="700">The evidence is the story.</text>
</svg>`;
}

function ledgerMobile() {
  const rows=[['01','Insider Lens','NASA / SATELLITE EVIDENCE'],['02','Principal Mirage','AUTHORIZATION RESEARCH'],['03','CyberVault X','LOCAL SECURITY CONTROLS'],['04','GeoTrace Forensics X','FORENSIC PROVENANCE']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="794" viewBox="0 0 430 794" role="img" aria-labelledby="folio-title">
<title id="folio-title">Selected public projects and their evidence: Insider Lens, Principal Mirage, CyberVault X and GeoTrace.</title>
<rect width="430" height="794" fill="${ivory}"/><rect y="512" width="430" height="282" fill="${ink}"/>
<text x="23" y="38" fill="${ink}" font-family="${mono}" font-size="12" letter-spacing="1.5">B/W  /  WORK INDEX</text><path d="M23 49H407" stroke="${ink}" stroke-opacity=".3"/>
<text x="22" y="94" fill="${ink}" font-family="${serif}" font-size="36" font-weight="700">Selected work<tspan fill="#EF8D72">.</tspan></text>
${rows.map((r,i)=>{const y=145+i*90;return `<path d="M23 ${y-30}H407" stroke="${ink}" stroke-opacity=".18"/><text x="24" y="${y}" fill="${ink}" font-family="${serif}" font-size="27" font-weight="700">${r[0]}</text><text x="78" y="${y-2}" fill="${ink}" font-family="${sans}" font-size="23" font-weight="700">${r[1]}</text><text x="78" y="${y+22}" fill="#666A6F" font-family="${mono}" font-size="12">${r[2]}</text>`}).join('')}
<text x="23" y="493" fill="#64696E" font-family="${mono}" font-size="11">OPEN SOURCE / TESTABLE / BOUNDED</text>
<text x="23" y="545" fill="${sage}" font-family="${mono}" font-size="13" letter-spacing="1.3">PROOF DESK / 2026</text>
<path d="M23 558H407" stroke="${ivory}" stroke-opacity=".35"/>
<text x="24" y="635" fill="${ivory}" font-family="${sans}" font-size="57" font-weight="800">568</text>
<text x="24" y="654" fill="${ivory}" fill-opacity=".74" font-family="${mono}" font-size="11.5">CELL-DAY KEYS / INSIDER LENS</text>
<path d="M227 585V750" stroke="${ivory}" stroke-opacity=".19"/>
<text x="246" y="635" fill="${violet}" font-family="${sans}" font-size="57" font-weight="800">05</text>
<text x="246" y="654" fill="${ivory}" fill-opacity=".74" font-family="${mono}" font-size="11.5">AUTH FAILURE</text>
<text x="246" y="669" fill="${ivory}" fill-opacity=".74" font-family="${mono}" font-size="11.5">MODES / MIRAGE</text>
<text x="24" y="747" fill="${ivory}" font-family="${sans}" font-size="25" font-weight="750">10,524</text>
<text x="112" y="747" fill="${ivory}" fill-opacity=".75" font-family="${mono}" font-size="10">SOURCE RECORDS RETAINED / INSIDER LENS</text>
<path d="M23 771H407" stroke="${ivory}" stroke-opacity=".2"/>
</svg>`;
}

function boundaryDesktop() {
  const steps=[['01','JWT','VERIFY'],['02','PRINCIPAL','RESOLVE'],['03','CACHE KEY','SUB ONLY'],['04','POLICY','DECIDE'],['05','ROUTE','AUTHORIZE']];
  const boxes=steps.map((v,i)=>{const x=46+i*208;const stroke=i===2?coral:'#596174';return `<rect x="${x}" y="121" width="184" height="100" rx="4" fill="#202839" stroke="${stroke}"/><text x="${x+16}" y="145" fill="${i===2?coral:violet}" font-family="${mono}" font-size="11">${v[0]} / ${v[2]}</text><text x="${x+16}" y="184" fill="${ivory}" font-family="${sans}" font-size="25" font-weight="700">${v[1]}</text>${i<4?`<path d="M${x+187} 171H${x+203}m-5-5 5 5-5 5" fill="none" stroke="${violet}" stroke-width="1.5"/>`:''}`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="390" viewBox="0 0 1120 390" role="img" aria-labelledby="auth-title">
<title id="auth-title">Principal Mirage authorization cache-collapse reproduction: verified JWT passes through resolver, vulnerable cache key using only subject, policy and route. Reference fix isolates authorization-equivalent security contexts.</title>
<rect width="1120" height="390" fill="${ink}"/>${grid(1120,390,72)}
<text x="46" y="45" fill="${sage}" font-family="${mono}" font-size="12" letter-spacing="2">RESEARCH NOTE / 02</text>
<text x="45" y="92" fill="${ivory}" font-family="${serif}" font-size="39" font-style="italic">A verified identity can still authorize incorrectly.</text>
${boxes}
<path d="M46 247H1074" stroke="${ivory}" stroke-opacity=".2"/>
<text x="46" y="273" fill="${coral}" font-family="${mono}" font-size="12" letter-spacing=".4">VULNERABLE EQUIVALENCE</text>
<text x="46" y="304" fill="${ivory}" font-family="${sans}" font-size="19" font-weight="600">Same subject ≠ same issuer, tenant, MFA, delegation, role or authz version.</text>
<text x="46" y="346" fill="${sage}" font-family="${mono}" font-size="12" letter-spacing=".4">REFERENCE FIX</text>
<text x="194" y="346" fill="${ivory}" font-family="${sans}" font-size="18">Only reuse cached state for authorization-equivalent contexts.</text>
<text x="1073" y="376" text-anchor="end" fill="${ivory}" fill-opacity=".6" font-family="${mono}" font-size="11">5 REPRODUCED CHAINS / FIXED CONTROL</text>
</svg>`;
}

function boundaryMobile() {
  const steps=[['01','JWT verified'],['02','Principal resolved'],['03','Cache key = sub'],['04','Policy evaluated'],['05','Route authorized']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="662" viewBox="0 0 430 662" role="img" aria-labelledby="auth-title">
<title id="auth-title">Principal Mirage reproduces authorization context collapse caused by caching principals by subject alone. Fix isolates equivalent security contexts.</title>
<rect width="430" height="662" fill="${ink}"/>${grid(430,662,60)}
<text x="24" y="37" fill="${sage}" font-family="${mono}" font-size="12" letter-spacing="1.5">RESEARCH NOTE / 02</text>
<text x="23" y="83" fill="${ivory}" font-family="${serif}" font-size="29" font-style="italic">Identity verified.</text>
<text x="23" y="117" fill="${ivory}" font-family="${serif}" font-size="29" font-style="italic">Authority confused.</text>
${steps.map((v,i)=>{const y=155+i*68;return `<rect x="24" y="${y}" width="382" height="49" rx="3" fill="#202839" stroke="${i===2?coral:'#536076'}"/><text x="40" y="${y+20}" fill="${i===2?coral:violet}" font-family="${mono}" font-size="11">${v[0]}</text><text x="81" y="${y+31}" fill="${ivory}" font-family="${sans}" font-size="23" font-weight="650">${v[1]}</text>${i<4?`<path d="M215 ${y+49}v19" stroke="${violet}" stroke-width="2"/>`:''}`}).join('')}
<text x="24" y="518" fill="${coral}" font-family="${mono}" font-size="12">THE BAD ASSUMPTION</text>
<text x="24" y="544" fill="${ivory}" font-family="${sans}" font-size="18" font-weight="620">Same subject does not mean</text>
<text x="24" y="566" fill="${ivory}" font-family="${sans}" font-size="18" font-weight="620">same authorization context.</text>
<path d="M24 585H406" stroke="${ivory}" stroke-opacity=".2"/>
<text x="24" y="611" fill="${sage}" font-family="${mono}" font-size="12">REFERENCE FIX</text>
<text x="24" y="636" fill="${ivory}" font-family="${sans}" font-size="17">Cache only equivalent contexts.</text>
</svg>`;
}

const assets={
  'cover-editorial.svg':coverDesktop(false),
  'cover-editorial-static.svg':coverDesktop(true),
  'cover-editorial-mobile.svg':coverMobile(false),
  'cover-editorial-mobile-static.svg':coverMobile(true),
  'work-ledger.svg':ledgerDesktop(),
  'work-ledger-mobile.svg':ledgerMobile(),
  'authorization-boundary.svg':boundaryDesktop(),
  'authorization-boundary-mobile.svg':boundaryMobile(),
};
mkdirSync('assets',{recursive:true});
for(const [name,svg] of Object.entries(assets)){
  writeFileSync(`assets/${name}`,svg+'\n','utf8');
  process.stdout.write(`generated assets/${name}\n`);
}
