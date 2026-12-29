{
const $ = s => document.querySelector(s), panel = $('#panel');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const V3 = 'https://github.com/TARS-AI-Community/TARS-AI/blob/V3/3d%20Printer%20Files/';
const VIEWS = [['build', 'Build'], ['print', 'Print'], ['parts', 'Parts'], ['wiring', 'Wiring'], ['servos', 'Servos'], ['fix', 'Fix'], ['setup', 'Setup']];

// ---------- saved state: every value is [value, time], so two devices merge by the newer one
const KEY = 'tars-v3-build';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const get = (k, d) => S[k] ? S[k][0] : d;
let push = null, timer = 0;
function set(k, v) {
  S[k] = [v, Date.now()];
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (push) { clearTimeout(timer); timer = setTimeout(push, 900); }
}
function merge(o) {
  let ch = false;
  for (const k in o) if (Array.isArray(o[k]) && (!S[k] || o[k][1] > S[k][1])) { ch = ch || !S[k] || S[k][0] !== o[k][0]; S[k] = o[k]; }
  if (ch) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  return ch;
}
const opts = () => ({ arms: get('o.arms', true), sensor: get('o.sensor', true), screen: get('o.screen', 'w') });
const ok = c => !c || c(opts());
const val = v => typeof v == 'function' ? v(opts()) : v;
const steps = () => STEPS.filter(s => ok(s.when));
const tasks = s => s.tasks.map((t, i) => Array.isArray(t) ? [t[2] ?? i, t[0], t[1]] : [i, t]).filter(t => ok(t[2]));
const sides = s => s.both ? ['left', 'right'] : [''];
const tk = (s, i, side) => `t.${s.id}.${i}${side && '.' + side}`;
const count = s => { let n = 0, d = 0; for (const x of sides(s)) for (const [i] of tasks(s)) { n++; if (get(tk(s, i, x))) d++; } return [d, n]; };
const done = s => { const [d, n] = count(s); return d == n; };

let eachOpen = false, marksOpen = false, grp = 'power', view = 'build', side = 'left', pick = null, showList = false, query = '';
const cur = () => { const L = steps(); return L.find(s => s.id == get('step')) || L[0]; };

// ---------- pages
const tick = (key, html) => `<label class="tick"><input type="checkbox" data-k="${esc(key)}" ${get(key) ? 'checked' : ''}><span>${html}</span></label>`;
// ---------- plates arranged for each bed size
const BEDS = [[256, 'Elegoo Centauri Carbon, Bambu Lab A1, P1S and X1 Carbon'], [220, 'Creality Ender-3 V3 SE and K1, Elegoo Neptune 4'], [300, 'Creality K1 Max and other large beds'], [180, 'Bambu Lab A1 mini']];
const bed = () => { const b = +get('o.bed', 256); return BEDS.some(x => x[0] == b) ? b : 256; };
const SCREENS = { h: 'screen_support_hosyond_800x480', u: 'screen_support_ueekkoo_1024x600', w: 'screen_support_waveshare_800x480' };
const plates = () => { const seen = {}; return PLATES[bed()][opts().arms ? 'arms' : 'plain'].map(([mat, test, g, q], n) => {
  const parts = q.map(([id, k, x, y]) => { id = id == 'screen' ? SCREENS[opts().screen] : id; seen[id] ??= n; const [name, tick1, turn, walls, fill, layer, sup, h, size, d] = PARTS[id], key = tick1 + (seen[id] == n ? '' : '.2'); return { id, name, key, k, x, y, turn: turn + 90 * k, walls, fill, layer, sup, h, size, d, brim: /grip_pad/.test(id), got: !!get(key) }; }).sort((a, b) => b.size[0] * b.size[1] - a.size[0] * a.size[1]);
  return { mat, test, g, parts, done: parts.every(p => p.got) }; }); };
const plateRepo = () => 'https://github.com/DaftNinja/TARS-AI/tree/V3/' + ['3d Printer Files', 'v3.1 build plates', `${bed()} x ${bed()} mm bed`, opts().arms ? 'With arms' : 'No arms'].map(encodeURIComponent).join('/');
const plateName = (i, n, p) => `TARS ${bed()} mm bed, plate ${i + 1} of ${n}, ${p.test ? 'test pieces' : p.mat}`;
function plateCard(p, i, b, n) {
  const skip = get('o.skip'), low = s => /^(PCA|UeeKKoo|Hosyond|Raspberry)/i.test(s) ? s : s[0].toLowerCase() + s.slice(1), big = p.parts.filter(q => !skip || !q.got);
  return `<section class="plate"><svg viewBox="0 0 ${b} ${b}" role="img" aria-label="Plate ${i + 1} from above"><rect width="${b}" height="${b}"/>${[...Array(Math.ceil(b / 50) - 1)].map((_, k) => `<path class="g" d="M${(k + 1) * 50} 0V${b}M0 ${b - (k + 1) * 50}H${b}"/>`).join('')}
    ${p.parts.map((q, k) => `<g transform="translate(${q.x} ${b - q.y})" class="${q.got ? 'got' : ''}${skip && q.got ? ' out' : ''}"><path d="${q.d}" transform="scale(1 -1) rotate(${q.k * 90})" fill-rule="evenodd"/>${Math.min(...q.size) > 9 ? `<text dy=".35em" style="font-size:${b / 256 * (Math.min(...q.size) > 24 ? 13 : 9)}px">${k + 1}</text>` : ''}</g>`).join('')}</svg>
    <div><h3>Plate ${i + 1}${p.test ? ', test pieces' : p.mat == 'TPU' ? ', TPU' : ''}</h3><p class="note">${p.test ? 'Print this one first and check your fits. ' : big.length ? `${esc(big[0].name)}${big[1] ? ' and ' + esc(low(big[1].name)) : ''}. ` : ''}${p.parts.length} parts, about ${p.g} g of ${p.mat}.</p>
    <p class="do"><button class="go" data-plate="${i}" ${skip && p.done ? 'disabled' : ''}>Save plate ${i + 1}</button><button class="alt" data-plated="${i}">${p.done ? 'Not printed after all' : 'Mark as printed'}</button></p>
    <ol>${p.parts.map(q => { const x = [q.walls != 3 ? q.walls + ' walls' : '', q.fill != 20 ? q.fill + '%' : '', q.layer != .2 ? q.layer + ' mm layers' : '', q.brim ? 'brim' : '', q.sup == 2 ? 'snug supports' : ''].filter(Boolean).join(', '); return `<li class="${q.got ? 'got' : ''}">${esc(q.name)}${x ? ` <small>${x}</small>` : ''}</li>`; }).join('')}</ol>
</div></section>`;
}
const linkName = { wiring: 'wiring', servos: 'servos' };
const PAGES = {
  build() {
    const L = steps(), s = cur(), n = L.indexOf(s), T = tasks(s), sd = s.both ? side : '';
    const hw = [...(s.hw || []), ...(s.hwIf || []).filter(h => ok(h[0])).map(h => h.slice(1))];
    const rail = STAGES.filter(g => L.some(x => x.stage == g[0])).map(([id, name]) => {
      let a = 0, b = 0; L.filter(x => x.stage == id).forEach(x => { const c = count(x); a += c[0]; b += c[1]; });
      return `<button data-stage="${id}" title="${name}" aria-label="${name}, ${Math.round(a / b * 100)}% done" ${id == s.stage ? 'aria-current="step"' : ''}><i style="--p:${a / b * 100}%"></i></button>`; }).join('');
    if (showList) return `<div class="top"><span>${L.filter(done).length} of ${L.length} steps done</span><button class="alt" data-act="list">Back to the step</button></div><h2>All steps</h2>` +
      STAGES.map(([id, name]) => { const x = L.filter(y => y.stage == id); return x.length ? `<h3>${name}</h3><ul class="list">${x.map(y => { const [d, m] = count(y); return `<li><button data-go="${y.id}" ${y == s ? 'aria-current="step"' : ''}><span>${esc(y.title)}</span><small>${d == m ? 'Done' : d ? d + ' of ' + m : ''}</small></button></li>`; }).join('')}</ul>` : ''; }).join('');
    return `<div class="rail">${rail}</div><div class="top"><span>${STAGES.find(g => g[0] == s.stage)[1]}, step ${n + 1} of ${L.length}</span><button class="alt" data-act="list">All steps</button></div>
      <h2>${esc(s.title)}</h2>
      ${s.both ? `<div class="seg" role="group" aria-label="Side">${sides(s).map(x => `<button data-side="${x}" aria-pressed="${x == side}">${cap(x)}${T.every(([i]) => get(tk(s, i, x))) ? ', done' : ''}</button>`).join('')}</div>` : ''}
      ${s.warn ? `<p class="warn">${esc(s.warn)}</p>` : ''}
      ${hw.length ? `<ul class="hw">${hw.map(h => `<li><b>${h[1]} ×</b> ${esc(h[0])}</li>`).join('')}</ul>` : ''}
      <div>${T.map(([i, t]) => tick(tk(s, i, sd), esc(t))).join('')}</div>
      ${(s.code || []).filter(c => ok(c[2])).map(c => `<div class="code"><div>${c[0]}<button data-act="copy">Copy</button></div><pre>${esc(c[1])}</pre></div>`).join('')}
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
      ${[...(s.link ? [s.link] : []), ...(s.links || [])].filter(l => ok(l[2])).map(l => `<p><a href="${/^https/.test(l[0]) ? l[0] + '" target="_blank" rel="noopener' : '#' + l[0]}">${esc(l[1])}</a></p>`).join('')}
      <div class="foot"><button class="alt" data-act="prev" ${n || (s.both && side == 'right') ? '' : 'disabled'}>Back</button>
      <button class="go" data-act="next">${T.every(([i]) => get(tk(s, i, sd))) ? '' : 'Mark done, '}${s.both && side == 'left' ? 'then the right side' : n < L.length - 1 ? 'next step' : 'finish'}</button></div>`.replace(/>next step</, '>Next step<').replace(/>then the/, '>Now the').replace(/>finish</, '>Finish<');
  },
  print() {
    let tot = 0, dn = 0;
    const body = PRINTS.filter(g => ok(g[2])).map(([name, items]) => `<section><h3>${name}</h3><div class="rows">${items.map(([n, src, file, q, m, x]) => {
      const f = val(file), k = 'p.' + (src == 'up' ? f : n); tot++; if (get(k)) dn++;
      const bits = [q > 1 ? 'Print ' + q : '', m == 'TPU' ? 'TPU' : '', x || '', src == 'up' && markOf(f) ? 'marked ' + markOf(f) : ''].filter(Boolean).join(', ');
      return `<div class="item">${tick(k, esc(n) + (bits ? `<small>${esc(bits)}</small>` : ''))}${src == 'up' ? `<button class="get" data-stl="${f}">Save STL</button>` : `<a class="get" href="${V3 + f.split('/').map(encodeURIComponent).join('/')}" target="_blank" rel="noopener">On GitHub</a>`}</div>`; }).join('')}</div></section>`).join('');
    const b = bed(), L = plates(), g = t => L.reduce((a, p) => a + (p.mat == t ? p.g : 0), 0), left = L.filter(p => !p.done).length;
    return `<h2>Print the parts</h2><p class="lead">Pick the size of your print bed. Every part you need comes already arranged to fit it, so you can open a plate and slice it.</p>
      <div class="beds" role="group" aria-label="Print bed size">${BEDS.map(([k, who]) => `<button data-bed="${k}" aria-pressed="${k == b}"><svg viewBox="0 0 300 300" aria-hidden="true"><rect x="${(300 - k) / 2}" y="${300 - k}" width="${k}" height="${k}" rx="8"/></svg><span><b>${k} × ${k} mm</b><small>${who}</small></span></button>`).join('')}</div>
      <p class="note">Bed not listed? Pick the largest size that fits inside yours.</p>
      <div class="big"><div>${left} of ${L.length}<span>plates left to print</span></div><div>${Math.round(g('PETG') / 10) * 10} g<span>PETG, roughly</span></div><div>${Math.round(g('TPU') / 10) * 10} g<span>TPU, roughly</span></div><div>0.2 mm<span>layers</span></div></div>
      <p class="lead">Choose your own printer and filament in the slicer first, then open the plate and keep the layout as it is. Each file carries the walls, infill and supports for every part. Some slicers only read the shapes, so check those before you print: ${['3 walls and 20% gyroid infill unless the list below says otherwise', 'automatic tree supports at a 10° threshold, or normal snug supports for the leg cases', 'no supports inside screw holes'].join(', ')}. If the small links and gears come loose, add a 1.5 mm brim. There is room for it. These plates were rearranged on 27 December 2026. Don’t mix them with files you saved before then, because parts have moved between plates.</p>
      ${b == 180 ? '<p class="warn">The leg cases are 178.5 mm long, so they come within 1 mm of the edge of this bed. Turn off the skirt and brim for those plates, and check that your slicer accepts them.</p>' : ''}
      ${tick('o.skip', 'Leave out parts I’ve already ticked as printed')}
      <p id="say" role="status" class="note"></p><p><button class="alt" data-all="1">Save every plate</button></p><p class="note"><a id="ghplates" href="${plateRepo()}" target="_blank" rel="noopener">See the ${bed()} mm plates on GitHub</a>. They’re the same plates, ${opts().arms ? 'with arms' : 'without arms'}.${opts().screen == 'w' ? '' : ' For your screen, use the plate in “Other screens”.'}</p>
      <details ${marksOpen ? 'open' : ''} id="marks"><summary>What the letters on the parts mean</summary><p class="lead">Most upgrade parts have a short code cut into them, 0.3 to 0.4 mm deep. The codes are all on inside faces, so none show on the outer walls of the finished robot. L and R match “left” and “right” in the print file names and the build steps. A code without L or R fits both sides, because those parts are identical. The hinge gears and hinge links have no code. They are the same on both sides too, and the two kinds of link differ in width: the inner one is 8.9 mm and the outer one is 7.5 mm. Parts taken unchanged from V3 aren’t marked, and nor are upgrade parts printed before 29 December 2026.</p>
        <table class="marks"><thead><tr><th>Mark</th><th>Part</th><th>Where to look</th></tr></thead><tbody>${MARKS.filter(m => ok(m[4])).map(m => `<tr><td><b>${m[0].includes('#') ? m[0].replace('#', 'L') + '</b> or <b>' + m[0].replace('#', 'R') : m[0]}</b></td><td>${esc(m[1])}</td><td>${esc(m[2])}</td></tr>`).join('')}</tbody></table></details>
      <div class="plates">${L.map((p, i) => plateCard(p, i, b, L.length)).join('')}</div>
      <details ${eachOpen ? 'open' : ''} id="each"><summary>Print parts one at a time instead</summary><p class="lead">${dn} of ${tot} files printed. Use PETG with 3 walls, 5 top and bottom layers and 20% gyroid infill unless a part says otherwise. Print each file the way round it loads.</p>
      <p class="lead">Save STL gives you an upgrade part. On GitHub opens an unchanged V3 part. Don’t print the V3 version of anything listed as an upgrade.</p><div class="cols">${body}</div></details>`;
  },
  parts() {
    let tot = 0, dn = 0;
    const body = SHOP.map(([g, items]) => { const x = items.filter(i => ok(i[3])); return `<section><h3>${g}</h3><div class="rows">${x.map(i => { const k = 's.' + i[0]; tot++; if (get(k)) dn++; const n = val(i[2]); return tick(k, `<b>${esc(val(i[1]))}${typeof val(i[1]) == 'number' ? ' ×' : ''}</b> ${esc(i[0])}${n ? `<small class="note" style="display:block;margin:0;font-size:14px">${esc(n)}</small>` : ''}`); }).join('')}</div></section>`; }).join('');
    return `<h2>Get the parts</h2><div class="big"><div>${dn} of ${tot}<span>items ready</span></div></div><p class="lead">For the build you chose in <a href="#setup">Setup</a>. Servo horns and self-tapping screws come with the servos. Screw counts are the V3 list plus the upgrades, so buy a few spare.</p><div class="cols">${body}</div>`;
  },
  wiring() {
    const col = { red: '#c8322b', black: '#1b1d20', grey: '#7f878d', green: '#43a35c', yellow: '#e3b93a', blue: '#1e90ff', white: '#f2f3ef', orange: '#d9822b' };
    return `<h2>Check the wiring</h2><p class="warn">Unplug the battery before you change any wire. Check polarity with a meter before you plug it back in.</p><div class="seg" role="group" aria-label="Wiring group">${Object.entries(GROUPS).filter(([, g]) => ok(g.when)).map(([k, g]) => `<button data-grp="${k}" aria-pressed="${k == grp}">${g.name}</button>`).join('')}</div>
      ${grp == 'sensor' ? '<p class="lead">The INA260 has two sets of connections. The two big Vin joints on the left carry the battery current. The row of eight pins on the right is for data, and only four of them are used, the four nearest the front. If your board is printed differently from this model, go by the names on it.</p><p class="lead">Bridge A0 with solder and leave A1 open. After you install the software, set <b>battery_enabled = True</b> in src/config.ini.</p>' : ''}${grp == 'servos' ? `<p class="lead">Each servo has its own port on the servo board. Port 0 is at the bottom${opts().arms ? ', and ports 10 to 15 stay empty' : '. Ports 4 to 9 are for arms, if you add them later'}. The brown wire goes to the GND pin, on the outer edge. Colours show the job, to help you follow a lead. Real leads all look the same, so label both ends.</p>` : ''}<p class="lead">Press Show to trace a wire in the model. Tick it once you have checked it. Wire paths and part heights are approximate, but the connections follow the V3 wiring diagrams.</p>
      <div class="rows">${WIRES.filter(w => ok(w[6]) && GROUPS[grp].has(w[0])).map(w => `<div class="wire ${pick == w[0] ? 'on' : ''}"><label class="tick" style="padding:0"><input type="checkbox" data-k="w.${w[0]}" ${get('w.' + w[0]) ? 'checked' : ''} aria-label="${esc(w[1] + ' to ' + w[2])} checked"></label><span class="sw" style="background:${col[w[3]] || w[3]}"></span><span>${esc(w[1])} to ${esc(w[2])}<small>${col[w[3]] ? cap(w[3]) + '. ' : ''}${esc(w[4])}</small></span><button class="alt" data-wire="${w[0]}" aria-pressed="${pick == w[0]}">${pick == w[0] ? 'Hide' : 'Show'}</button></div>`).join('')}</div>`;
  },
  servos() {
    const L = SERVOS.filter(s => ok(s[5]));
    return `<h2>Set up the servos</h2><p class="lead">Plug each servo into the port with its number (the V3 guide calls it a channel). <a href="#wiring-servos">See the ports in 3D</a>. Presets are what command 1 in the servo tester sends.</p><p class="lead">If a joint sits slightly off at its preset, correct it in the servo tester with an offset. The tester saves each offset into <b>src/config.ini</b> for you, so there is nothing to copy. <a href="#power-test">See the calibration step</a>, or <a href="${CALIB}" target="_blank" rel="noopener">watch atomikspace calibrate one</a>.</p>
      <div class="rows">${L.map(s => `<div class="sv"><b>${s[0]}</b><span>${s[1]}<small>${s[2]}</small></span><span>${s[3]}<small>preset</small></span></div>`).join('')}</div>
      ${opts().arms ? `<h3>Hand opening</h3><p class="lead">Start limited to half open. Switch to full once the hands run freely.</p><div class="seg" role="group"><button data-hand="0" aria-pressed="${!get('hand', false)}">First test</button><button data-hand="1" aria-pressed="${get('hand', false)}">Full opening</button></div>` : ''}
      <h3>Settings to change</h3><p class="lead">Find ${opts().arms ? 'these lines' : 'this line'} in the [SERVO] section of src/config.ini and change ${opts().arms ? 'them' : 'it'} there. Don’t add second copies. Leave the offset lines alone. Close the servo tester first, because it only reads these when it starts.</p>
      <div class="code"><div>config.ini, [SERVO] section<button data-act="copy">Copy</button></div><pre id="ini">${esc(ini())}</pre></div>
      <p class="note">Move one step at a time after a change. If a servo buzzes at rest, back its offset off a little in the tester.</p>`;
  },
  fix() {
    const w = query.toLowerCase().split(/\s+/).filter(Boolean), L = FIXES.filter(f => ok(f[5]) && w.every(x => f.slice(0, 4).join(' ').toLowerCase().includes(x)));
    return `<h2>Fix a problem</h2><label class="fld">What’s going wrong?<input type="search" id="q" value="${esc(query)}" placeholder="buzz, stiff, screen…"></label><div class="rows" id="fixes">${fixRows(L)}</div>`;
  },
  setup() {
    const o = opts(), c = (k, v, a) => `<option value="${a[0]}" ${String(v) == String(a[0]) ? 'selected' : ''}>${a[1]}</option>`;
    return `<h2>Choose your build</h2><p class="lead">Steps, prints and parts change to match. Your ticks are kept.</p><div class="opts">
      <label>Arms<select id="o-arms">${[[true, 'With arms and gripping hands'], [false, 'Legs only']].map(a => c('', o.arms, a)).join('')}</select></label>
      <label>Battery sensor<select id="o-sensor">${[[true, 'INA260 fitted'], [false, 'No sensor']].map(a => c('', o.sensor, a)).join('')}</select></label>
      <label>Screen<select id="o-screen">${[['w', 'Waveshare, 800 x 480'], ['h', 'Hosyond, 800 x 480'], ['u', 'UeeKKoo, 1024 x 600']].map(a => c('', o.screen, a)).join('')}</select></label></div>
      <h3>Start again</h3><p class="lead">Clears every tick and option on this build.</p><button class="alt" data-act="reset">Clear my progress</button>
      <h3>About this build</h3><p class="lead">This is TARS V3.1, a fork of TARS-AI V3 with redesigned hands, arms, shoulders and leg mounts. It isn’t part of the official project yet. None of the new parts has been through a full build yet, so dry fit each one, and have someone who knows electronics check your wiring before first power. The shoulder crank is meant to be stronger than V3’s but could still break if the arm is held shut while its servo pushes.</p>
      <p class="lead">Based on TARS-AI V3 by AtomikSpace, licensed CC BY-NC 4.0. Credit the original, and don’t use it commercially. <a href="https://github.com/TARS-AI-Community/TARS-AI/wiki/V3" target="_blank" rel="noopener">Original V3 guide</a></p><p class="lead"><a href="https://github.com/DaftNinja" target="_blank" rel="noopener">V3.1 by Daft Ninja</a></p>`;
  },
};
const fixRows = L => L.length ? L.map(f => `<div class="fix"><b>${esc(f[1])}</b><p>${esc(f[2])}.</p><p>${esc(f[3])}.</p><button class="alt" data-go="${f[4]}">See the step</button></div>`).join('') : '<p class="note">No match. Try one word, such as buzz or stiff.</p>';
function ini() {
  const full = get('hand', false);
  return opts().arms ? `arms_present = True\nleftHandMax = ${full ? 300 : 360}\nrightHandMax = ${full ? 420 : 360}` : 'arms_present = False';
}

function draw(top) {
  $('#nav').innerHTML = VIEWS.map(([k, n]) => `<a href="#${k}" ${k == view ? 'aria-current="page"' : ''}>${n}</a>`).join('');
  const y = panel.scrollTop, f = document.activeElement, key = f && panel.contains(f) && (f.dataset.k ? `[data-k="${CSS.escape(f.dataset.k)}"]` : f.dataset.act ? `[data-act="${f.dataset.act}"]` : f.dataset.wire ? `[data-wire="${f.dataset.wire}"]` : f.id ? '#' + f.id : null);
  panel.innerHTML = PAGES[view]();
  $('#main').classList.toggle('flat', view != 'build' && view != 'wiring');
  panel.scrollTop = top ? 0 : y;
  if (key) panel.querySelector(key)?.focus({ preventScroll: true });
}
function route() {
  const h = location.hash.slice(1), st = steps().find(s => s.id == h);
  if (st) { view = 'build'; if (get('step') != h) { set('step', h); side = 'left'; } showList = false; }
  else if (h.startsWith('wiring')) { view = 'wiring'; const g = Object.keys(GROUPS).find(k => GROUPS[k].hash == h && ok(GROUPS[k].when)) || 'power'; if (g != grp) pick = null; grp = g; }
  else view = VIEWS.some(v => v[0] == h) ? h : 'build';
  draw(true); size(); scene3(true);
}
function go(id, sd) { set('step', id); side = sd || 'left'; showList = false; if (location.hash.slice(1) == id) { view = 'build'; draw(true); scene3(true); } else location.hash = id; }

document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.k) { set(t.dataset.k, t.checked); draw(); }
  else if (t.id.startsWith('o-')) { set('o.' + t.id.slice(2), t.value == 'true' ? true : t.value == 'false' ? false : t.value); draw(); }
});
document.addEventListener('input', e => {
  if (e.target.id == 'q') { query = e.target.value; const w = query.toLowerCase().split(/\s+/).filter(Boolean); $('#fixes').innerHTML = fixRows(FIXES.filter(f => ok(f[5]) && w.every(x => f.slice(0, 4).join(' ').toLowerCase().includes(x)))); }
});
let sure = 0;
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.go) go(d.go);
  else if (d.stage) { const x = steps().filter(s => s.stage == d.stage); go((x.find(s => !done(s)) || x[0]).id); }
  else if (d.side) { side = d.side; draw(); scene3(true); }
  else if (d.grp) location.hash = GROUPS[d.grp].hash;
  else if (d.wire) { pick = pick == d.wire ? null : d.wire; draw(); scene3(true); }
  else if (d.hand) { set('hand', d.hand == '1'); draw(); }
  else if (d.stl) save(d.stl, b);
  else if (d.bed) { set('o.bed', +d.bed); draw(); }
  else if (d.plate) savePlate(+d.plate, b);
  else if (d.all) savePlate(-1, b);
  else if (d.plated) { const p = plates()[+d.plated], v = !p.done; for (const q of p.parts) set(q.key, v); draw(); }
  else if (d.act == 'list') { showList = !showList; draw(true); }
  else if (d.act == 'copy') { const t = b.closest('.code').querySelector('pre').textContent; navigator.clipboard.writeText(t).then(() => b.textContent = 'Copied', () => b.textContent = 'Select and copy it'); setTimeout(() => b.textContent = 'Copy', 2000); }
  else if (d.act == 'reset') { if (Date.now() - sure > 5000) { sure = Date.now(); b.textContent = 'Press again to clear everything'; } else { for (const k in S) set(k, k.startsWith('o.') ? S[k][0] : null); set('step', STEPS[0].id); go(STEPS[0].id); } }
  else if (d.act == 'prev') { const L = steps(), s = cur(), n = L.indexOf(s); if (s.both && side == 'right') { side = 'left'; draw(true); scene3(true); } else if (n) go(L[n - 1].id, L[n - 1].both ? 'right' : 'left'); }
  else if (d.act == 'next') { const L = steps(), s = cur(), n = L.indexOf(s); for (const [i] of tasks(s)) if (!get(tk(s, i, s.both ? side : ''))) set(tk(s, i, s.both ? side : ''), true);
    if (s.both && side == 'left') { side = 'right'; draw(true); scene3(true); } else if (n < L.length - 1) go(L[n + 1].id); else { showList = true; draw(true); } }
});

// ---------- saving STL files
let dl = null; const C = window.claude, host = !!(C && C.use);
if (host) C.use('downloads').then(x => dl = x, () => {});
async function save(f, b) {
  const say = t => { const s = $('#say'); if (s) s.textContent = t; b.textContent = t.length < 14 ? t : 'Not saved'; setTimeout(() => b.textContent = 'Save STL', 2500); };
  try {
    if (!host) { const a = document.createElement('a'); a.href = 'files/stl/' + f + '.stl'; a.download = f + '.stl'; a.click(); return say('Saved'); }
    if (!dl) return say('This view can’t save files. Open the page in Claude while signed in.');
    const r = await fetch('files/stl/' + f + '.stl'); if (!r.ok) throw 0;
    await dl.save({ filename: f + '.stl', data: await r.blob() }); say('Saved');
  } catch (e) { say(e && e.code == 'declined' ? 'Not saved' : e && e.code == 'rate_limited' ? 'Another save is still open. Finish it, then try again.' : 'That file couldn’t be saved. Try again.'); }
}

// one plate as a 3MF, or every plate in a zip. The files are made here from the options on this page
let making = false;
document.addEventListener('toggle', e => { if (e.target.id == 'each') eachOpen = e.target.open; if (e.target.id == 'marks') marksOpen = e.target.open; }, true);
async function savePlate(i, b) {
  const say = t => { const s = $('#say'); if (s) s.textContent = t; }, old = b.textContent; if (making) return say('Still making the last file.');
  if (host && !dl) return say('This view can’t save files. Open the page in Claude while signed in.');
  making = true; b.textContent = 'Making the file…';
  try {
    const L = plates(), skip = get('o.skip'), one = async k => PLATE.build(L[k].parts.filter(q => !skip || !q.got), plateName(k, L.length, L[k])); let data, name;
    if (i >= 0) { data = await one(i); name = plateName(i, L.length, L[i]).replace(/,/g, '') + '.3mf'; }
    else { const f = {}; for (let k = 0; k < L.length; k++) if (!(skip && L[k].done)) { say(`Making plate ${k + 1} of ${L.length}…`); f[plateName(k, L.length, L[k]).replace(/,/g, '') + '.3mf'] = await one(k); } if (!Object.keys(f).length) throw { code: 'none' }; data = PLATE.zip(f); name = `TARS ${bed()} mm bed plates.zip`; }
    const file = new Blob([data], { type: i >= 0 ? 'model/3mf' : 'application/zip' });
    if (host) await dl.save({ filename: name, data: file }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
    say('Saved ' + name + '. Have someone qualified check the parts before you rely on them.');
  } catch (e) { say(e && e.code == 'none' ? 'Every plate is already ticked as printed.' : e && e.code == 'declined' ? 'Not saved.' : e && e.code == 'rate_limited' ? 'Another save is still open. Finish it, then try again.' : 'That file couldn’t be made. Reload the page and try again.'); }
  making = false; b.textContent = old;
}

// ---------- the same build on every device the person signs in on
if (host) (async () => {
  const [db, user] = await Promise.all([C.use('db'), C.use('user')]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  const doc = db.doc('data/users/' + id + '/build'); let busy = false, again = false, seen = false;
  const write = async () => { if (!seen) return; if (busy) { again = true; return; } busy = true; try { await doc.set({ s: JSON.parse(JSON.stringify(S)) }); $('#sync').textContent = 'Saved to your account'; } catch (e) { $('#sync').textContent = 'Saved on this device only'; } busy = false; if (again) { again = false; write(); } };
  push = write;
  doc.onSnapshot(sn => { const d = sn.exists ? sn.data().s || {} : {}; if (sn.metadata?.fromCache && !sn.exists) return; const step = get('step'), first = !seen; seen = true;
    if (merge(d)) { if (!first && step) S.step = [step, Date.now()]; if (!panel.contains(document.activeElement) || !/number|search/.test(document.activeElement.type)) { draw(); scene3(); } }
    if (first && Object.keys(S).some(k => !d[k] || S[k][1] > d[k][1])) write(); }, () => { $('#sync').textContent = 'Saved on this device only'; });
})().catch(() => {});

// ---------- 3D
let P = null, R, cam, scn, need = true, az = 20, el = 15, dist = 400, tgt, goal = null, mv = [], t0 = 0, solo = false, xray = false, home = null;
const stage = $('#stage'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const css = v => { const p = document.createElement('i'); p.style.color = `var(${v})`; document.body.append(p); const c = getComputedStyle(p).color; p.remove(); return new THREE.Color(c); };
async function load() {
  // make the renderer first, so a browser without 3D falls back before the model is unpacked
  try { R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { R = new THREE.WebGLRenderer({ alpha: true }); }
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); flat('The 3D view stopped. Reload the page to bring it back.'); });
  THREE.ColorManagement.legacyMode = false;
  const m = window.ROBOT, raw = atob(m.data), buf = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) buf[i] = raw.charCodeAt(i); m.data = '';
  const G = []; P = {};
  m.parts.forEach((q, i) => {
    let g, low, mir = q[4] == -1;
    // a screw is a shared shape put in its place. low = the same screw with no thread, for the ones already in
    if (q[4] == -2) { const M = new THREE.Matrix4().set(...[0, 1, 2].flatMap(k => [q[9][k * 3], q[9][k * 3 + 1], q[9][k * 3 + 2], q[9][9 + k]]), 0, 0, 0, 1); [g, low] = [q[3], q[5]].map(k => G[k].clone().applyMatrix4(M)); }
    else if (mir) g = G[q[3]]; else {
      g = new THREE.BufferGeometry(); const a = new Uint16Array(buf.buffer, q[4], q[3] * 3), v = new Float32Array(a.length); for (let k = 0; k < a.length; k++) v[k] = a[k] * m.scale + m.off[k % 3];
      g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf.buffer, q[5], q[3] * 3), 3, true));
      g.setIndex(new THREE.BufferAttribute(new (q[8] ? Uint32Array : Uint16Array)(buf.buffer, q[7], q[6]), 1)); g.computeBoundingBox(); g.computeBoundingSphere(); }
    G[i] = g; if (q[0][0] == '#') return; if (low) low.computeBoundingBox(), low.computeBoundingSphere(), g.computeBoundingBox();
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: q[1], roughness: .62, metalness: .08, side: THREE.DoubleSide })); mesh.visible = false;
    if (mir) { mesh.scale.x = -1; mesh.userData.x0 = 109.524; mesh.position.x = 109.524; } else mesh.userData.x0 = 0;
    mesh.userData.name = q[2]; if (low) mesh.userData.lod = [low, g]; mesh.userData.col = new THREE.Color(q[1]);
    const bx = g.boundingBox.clone(); if (mir) { const a = 109.524 - bx.max.x, b = 109.524 - bx.min.x; bx.min.x = a; bx.max.x = b; } mesh.userData.box = bx; P[q[0]] = mesh; });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.outputEncoding = THREE.sRGBEncoding; stage.prepend(R.domElement);
  scn = new THREE.Scene(); cam = new THREE.PerspectiveCamera(28, 1, 5, 6000); tgt = new THREE.Vector3(55, 100, -58);
  scn.add(new THREE.HemisphereLight(0xffffff, 0x7c868c, .62)); const a = new THREE.DirectionalLight(0xffffff, .62), b = new THREE.DirectionalLight(0xffffff, .22); a.position.set(-.5, 1, 1.2); b.position.set(1, .3, -1); cam.add(a, b); scn.add(cam);
  Object.values(P).forEach(x => scn.add(x)); $('#load').hidden = true; bindOrbit(); size(); new ResizeObserver(size).observe(stage);
  new MutationObserver(() => scene3()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => scene3());
  scene3(true); requestAnimationFrame(loop);
}
const names = (str, sd) => { const o = [], r = sd == 'right'; for (const n of str.split(' ')) { if (/[@%]/.test(n) && !sd) { o.push(...names(n, 'left'), ...names(n, 'right')); continue; } o.push(n.replace(/@/g, r ? 'right' : 'left').replace(/%/g, r ? 'r' : 'l')); } return o.filter(n => P[n] && (opts().sensor || !/ina_/.test(n))); };
// names and connection points drawn over the model
let labels = true;
const layer = document.createElement('div'); layer.id = 'labels'; layer.setAttribute('aria-hidden', 'true');
function label(p) {
  if (!layer.parentNode) $('#stage').insertBefore(layer, $('#tag'));
  const s = cur(), wire = view == 'wiring', g = GROUPS[grp], V3 = a => new THREE.Vector3(...a);
  const here = wire ? grp : s.id, sens = SENSOR.filter(q => P['inside.ina_board'].visible && q[5].split(' ').includes(here));
  const dev = s.quiet && !wire ? [] : Object.keys(DEVICES).filter(n => P[n]?.visible && (!/screw_(?!opt)/.test(n) || p.turn?.includes(n) && p.nw.has(n)) && (p.nw.has(n) || (wire && g.names.includes(n.slice(7))) || (!wire && p.keep?.includes(n))));
  const pts = (wire ? grp == 'power' : ['converters', 'power-wires'].includes(s.id)) ? POINTS.filter(q => P[q[0]]?.visible) : [];
  const all = (wire && grp == 'servos') || s.id == 'servo-board' && !wire, ports = all ? PORTS.filter(q => P[q.part]?.visible && (!wire || !pick || p.nw.has(q.part))) : [];
  // every screw being driven gets its size, once for each kind
  const kind = {}; for (const n of p.turn || []) if (P[n]?.visible) (kind[P[n].userData.name] ||= []).push(n);
  const L = [...dev.map(n => ({ m: P[n], c: P[n].userData.box.getCenter(new THREE.Vector3()), html: `${esc(DEVICES[n][0])}<small>${esc(DEVICES[n][1])}</small>` })),
    ...Object.entries(kind).map(([k, a]) => ({ m: P[a[0]], c: P[a[0]].userData.box.getCenter(new THREE.Vector3()), sd: +(p.nw.get(a[0])[0] > 0), html: `${a.length > 1 ? a.length + ' × ' : ''}${esc(k.replace(/ (countersunk screw|screw from the \w+ \w+|screw)$/, '').replace(' x ', ' × '))}<small>${/ from the /.test(k) ? k.replace(/.* from/, 'From') : /countersunk/.test(k) ? 'Countersunk screw' : 'Screw'}</small>` })),
    ...pts.filter(q => !q[3]).map(q => ({ m: P[q[0]], c: V3(q[1]), html: q[2] })),
    ...ports.map(q => ({ m: P[q.part], c: V3(q.at), html: `<u style="background:${q.hue}">${q.n}</u>${esc(q.name)}`, sd: +q.right, hue: q.hue })),
    ...sens.map(q => ({ m: P['inside.ina_board'], c: V3(q[3]), html: `${q[2] ? `<s style="background:${q[2]}"></s>` : ''}${q[0]}<small>${q[1]}</small>`, sd: here == 'sensor' ? q[4] : undefined, hue: q[2] || '#8a9199', dim: !q[2] }))];
  const T = [...pts.filter(q => q[3]), ...(ports.length > 1 ? [[PORTS[2].part, [5, 200, -77], 'To left leg', 1], [PORTS[3].part, [104.5, 200, -77], 'To right leg', -1]] : [])];
  layer.innerHTML = '<svg>' + L.map(o => `<path ${o.hue ? 'style="stroke-width:1;opacity:.75"' : ''}/><circle r="${o.hue ? 3 : 3.5}"/>`).join('') + '</svg>' + L.map(o => `<b ${o.dim ? 'class="dim"' : ''}>${o.html}</b>`).join('') + T.map(q => `<i>${q[2]}</i>`).join('');
  const b = layer.querySelectorAll('b'), e = layer.querySelectorAll('i'), ln = layer.querySelectorAll('path'), ds = layer.querySelectorAll('circle');
  layer.items = L.map((o, i) => ({ ...o, el: b[i], ln: ln[i], dot: ds[i], w: b[i].offsetWidth, h: b[i].offsetHeight }));
  layer.pts = T.map((q, i) => ({ m: P[q[0]], c: V3(q[1]), el: e[i], d: q[3], w: e[i].offsetWidth, t: q[2] }));
  layer.hidden = !labels;
}
function place() {
  if (!layer.items || !labels) return; const W = stage.clientWidth, H = stage.clientHeight, v = new THREE.Vector3(), low = H - $('#tools').offsetHeight - 16;
  const at = o => { v.copy(o.c); if (o.m.scale.x < 0) v.x = o.m.userData.x0 - v.x; o.m.updateMatrix(); v.applyMatrix4(o.m.matrix); v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
  for (const o of layer.items) { [o.x, o.y] = at(o); o.off = o.x < 0 || o.x > W || o.y < 0 || o.y > H; o.el.style.visibility = o.ln.style.visibility = o.dot.style.visibility = o.off ? 'hidden' : ''; }
  const on = layer.items.filter(o => !o.off), mid = on.reduce((a, o) => a + o.x, 0) / (on.length || 1);
  for (const sd of [0, 1]) { const L = on.filter(o => (o.sd ?? +(o.x > (on.length > 1 ? mid : W / 2 - 1))) == sd).sort((a, b) => a.y - b.y); let y = $('#tag').textContent ? 44 : 12; const gp = Math.max(1, Math.min(6, (low - y - L.reduce((a, o) => a + o.h, 0)) / L.length));
    L.forEach(o => { o.ty = Math.max(y, o.y - o.h / 2); y = o.ty + o.h + gp; }); let lim = low; for (const o of L.slice().reverse()) { o.ty = Math.min(o.ty, lim - o.h); lim = o.ty - gp; }
    L.forEach(o => { const x = sd ? W - o.w - 10 : 10, ex = sd ? x : x + o.w; o.el.style.transform = `translate(${x}px,${o.ty}px)`; o.ln.setAttribute('d', `M${ex} ${o.ty + o.h / 2}L${o.x} ${o.y}`); o.dot.setAttribute('cx', o.x); o.dot.setAttribute('cy', o.y); }); }
  // + and − sit one above the other, pushed apart when the view is small
  layer.pts.forEach((o, i) => { [o.x, o.y] = at(o); const p = layer.pts[i - 1]; if (o.t.endsWith('−') && p) { const g = Math.max(0, 21 - Math.abs(o.y - p.y)) / 2, up = o.y > p.y ? 1 : -1; o.y += g * up; p.y -= g * up; } });
  const ex = layer.pts.filter(o => /leg$/.test(o.t)); if (ex.length) { const tight = Math.abs(ex[0].x - ex[1].x) < 330; ex.forEach(o => o.el.style.visibility = tight ? 'hidden' : ''); }
  for (const o of layer.pts) o.el.style.transform = `translate(${o.x + (o.d < 0 ? -o.w - 4 : 4)}px,${o.y - 11}px)`;
}
// every part that is on the given benches before step n
function benchParts(L, n, benches, sd) {
  const B = new Set(benches), use = [], out = new Set();
  for (let j = n - 1; j >= 0; j--) if (B.has(L[j].bench)) { use.unshift(L[j]); (L[j].join || []).forEach(x => B.add(x)); }
  for (const t of use) { for (const a of t.add || []) if (ok(a[2])) for (const w of a[0].split(' ')) if (w[0] != '*') names(w, sd).forEach(x => out.add(x)); for (const w of t.drop || []) names(w, sd).forEach(x => out.delete(x)); }
  return out;
}
function plan() {
  if (view == 'wiring') { const g = GROUPS[grp], w = WIRES.find(x => x[0] == pick), nw = new Map(); if (w) names(w[5]).forEach(n => nw.set(n, [0, 0, 0]));
    const extra = /^inside\.(screen_|camera_|battery|straps|sound_|usb_sound|usb_plug|ribbon_|charge_lead)/;
    const show = new Set(Object.keys(P).filter(n => nw.has(n) || ((n == 'upper' || n == 'chassis') && !g.hide.test(n)) || (/^inside\./.test(n) && !g.hide.test(n) && !extra.test(n) && (opts().sensor || !/ina_/.test(n)) && (opts().arms || !/ch[4-9]$/.test(n)))));
    return { show, nw, cam: g.cam || [0, 6], all: true, look: g.look, ghost: new Set(w ? [...show].filter(n => !nw.has(n)) : []), tag: w ? w[1] + ' to ' + w[2] : '', wire: true, turn: [] }; }
  const L = steps(), s = cur(), n = L.indexOf(s), rob = s.bench == 'robot', sd = s.both ? side : '';
  let show = s.only ? new Set(names(s.only, sd)) : benchParts(L, n, [s.bench], rob ? '' : sd); const nw = new Map();
  const put = (sd2, f) => { for (const a of s.add || []) if (ok(a[2])) for (const w of a[0].split(' ')) (w[0] == '*' ? [...benchParts(L, n, [w.slice(1)], sd2)].filter(x => !nw.has(x) && !show.has(x)) : names(w, sd2)).forEach(x => f(x, a, sd2)); };
  // each entry in a step is one group: it moves as one piece, and the groups take turns
  const seq = [], pts = p => Array.isArray(p[0]) ? p : [p], flip = (p, q) => pts(p).map(o => q == 'right' ? [-o[0], o[1], o[2]] : o);
  for (const w of s.drop || []) names(w, '').forEach(x => show.delete(x));
  if (rob && sd == 'right') put('left', x => show.add(x));
  const groups = new Map();
  put(sd, (x, a, q) => { const p = flip(a[1], q), key = a, end = flip(a[3] || [0, 0, 0], q)[0]; if (!nw.has(x)) nw.set(x, p[0]); if (!p.flat().some(Boolean)) return; if (!groups.has(key)) { groups.set(key, { names: [], spin: a[4]?.spin, hold: a[4]?.hold, view: a[4]?.view && [q == 'right' ? -a[4].view[0] : a[4].view[0], a[4].view[1], a[4].view[2]], tilt: a[4]?.at && { deg: q == 'right' ? -a[4].deg : a[4].deg, x: q == 'right' ? 109.524 - a[4].at[0] : a[4].at[0], z: a[4].at[1] }, turn: names(s.turn || '', sd).includes(x) }); seq.push(groups.get(key)); } groups.get(key).names.push([x, [...p, end]]); });
  // a jointed part that turns out of the way, or back, at its place in the order
  for (const w of s.swing || []) seq.splice(w.pos ?? seq.length, 0, { names: w.who.split(' ').flatMap(o => o[0] == '*' ? [...benchParts(L, n, [o.slice(1)], sd)] : names(o, sd)).map(x => [x, null]), swing: w });
  if (s.focus) names(s.focus).forEach(x => nw.set(x, [0, 0, 0]));
  return { show, nw, cam: sd == 'right' ? [-s.cam[0], s.cam[1]] : s.cam, all: s.fit == 'all' || (s.only && s.bench == 'hand'), ghost: new Set(s.ghost ? names(s.ghost, sd) : []), tag: '', look: s.look, keep: s.tag ? names(s.tag, sd) : [], turn: s.turn ? names(s.turn, sd) : [], seq };
}
// pictures of each step, for browsers that can't draw 3D
let still = '';
function flat(why) { still = why; R?.domElement.remove(); P = null; $('#tools').hidden = true; layer.remove(); picture(); }
function picture() {
  const s = cur(), b = view == 'build'; $('#load').hidden = false; $('#load').className = 'flat';
  $('#load').innerHTML = `${b ? `<img src="files/steps/${s.id}.jpg" alt="The new parts for this step, shown apart: ${esc(s.title)}">` : ''}<p>${b && s.both && side == 'right' ? 'Left side shown. The right side is its mirror image. ' : ''}${esc(still)}${b ? '' : ' The list still shows every connection.'}</p>`;
}
function scene3(play) {
  if (still) return picture();
  if (!P || (view != 'build' && view != 'wiring')) return;
  const p = plan(), old = css('--old'); mv = [];
  for (const n in P) { const m = P[n], k = p.nw.get(n), u = m.userData, M = m.material; m.visible = k ? true : p.show.has(n) && !(solo && !p.wire); if (!m.visible) continue;
    const ghost = p.ghost.has(n) || (xray && !k), hsl = {}; u.col.getHSL(hsl);
    if (p.wire || !p.nw.size || p.keep.some(t => n.startsWith(t))) M.color.copy(u.col); else if (k) hsl.s < .3 && !/^inside|speaker|servo|pin|screw|nut_|bearing|foot|\.pad$|fan$/.test(n) ? M.color.set('#ee5a1c') : M.color.copy(u.col); else M.color.copy(old).lerp(u.col, hsl.s > .3 ? .35 : .1);
    if (u.lod) m.geometry = u.lod[+p.turn.includes(n)]; M.transparent = ghost; M.opacity = ghost ? (p.wire ? .13 : .22) : 1; M.depthWrite = !ghost; M.needsUpdate = true; m.renderOrder = ghost ? 1 : 0; m.position.set(u.x0, 0, 0); u.now = null; u.spun = null; m.quaternion.identity();
  }
  mv = (p.seq || []).map(g => ({ ...g, items: g.names.filter(([n]) => P[n].visible).map(([n, w]) => [P[n], w]) })).filter(g => g.items.length); let W = 0; for (const g of mv) { g.w = g.turn ? 1.8 : g.tilt ? 2.2 : g.items[0][1]?.length > 2 ? 1.5 : 1; g.from = W; W += g.w; } mv.all = W || 1;
  $('#tag').textContent = p.tag; label(p);
  if (play) { const b = new THREE.Box3(); for (const n in P) if (P[n].visible && (p.all || p.nw.has(n))) b.union(P[n].userData.box); if (p.nw.size) for (const [n, k] of p.nw) if (P[n]) b.union(P[n].userData.box.clone().translate(new THREE.Vector3(...k).multiplyScalar(.85)));
    if (p.look) { b.makeEmpty(); for (const n of names(p.look)) b.union(P[n].userData.box); b.max.y += 10; b.max.x += 4; b.min.x -= 4; }
    if (p.wire && pick && grp != 'servos' && grp != 'sensor') { b.makeEmpty(); for (const n of p.nw.keys()) b.union(P[n].userData.box); }
    if (!b.isEmpty()) { const c = b.getCenter(new THREE.Vector3()), r = Math.max(p.look ? 19 : 28, b.getSize(new THREE.Vector3()).length() / 2); home = { az: p.cam[0], el: p.cam[1], r, c }; fly(); }
    $('#fit').value = 0; t0 = calm.matches ? 0 : performance.now() + 700; }
  $('#slide').hidden = !mv.length; $('#solo').hidden = view == 'wiring'; pose();
  need = true;
}
const need0 = r => { const v = Math.tan(cam.fov * Math.PI / 360), h = v * cam.aspect; return r * 1.12 / Math.sin(Math.atan(Math.min(v, h))); };
function fly(h = home) { goal = { az: h.az, el: h.el, d: need0(h.r), c: h.c.clone() }; if (calm.matches || !need0.ran) { az = goal.az; el = goal.el; dist = goal.d; tgt.copy(goal.c); goal = null; need0.ran = 1; } else while (Math.abs(goal.az - az) > 180) az += goal.az > az ? 360 : -360; need = true; }
// the slider runs from apart (0) to together (100); each group takes its turn
function pose() {
  const v = $('#fit').value / 100 * (mv.all || 1), set = new Set();
  for (const g of mv) { const t = Math.max(0, Math.min(1, (v - g.from) / g.w)), e = t * t * (3 - 2 * t);
    for (const [m, w] of g.items) {
      if (!t && set.has(m)) continue; set.add(m);
      if (g.swing) { const r = (g.swing.from + (g.swing.to - g.swing.from) * e) * Math.PI / 180, [y, z] = g.swing.at, S = Math.sin(r), C = Math.cos(r); m.rotation.x = r; m.position.set(m.userData.x0, y - (C * y - S * z), z - (S * y + C * z)); }
      else if (g.turn) { drive(m, w[0], w[w.length - 1], t); if (g.hold) lean(m, g.hold); }
      else if (g.spin) { // slides in while held part-way round the shaft
        const o = along(w, e), a = g.spin.deg * Math.PI / 180, S = Math.sin(a), C = Math.cos(a), [y, z] = g.spin.at;
        m.rotation.x = a; m.position.set(m.userData.x0 + o[0], y - (C * y - S * z) + o[1], z - (S * y + C * z) + o[2]); }
      else if (g.tilt) { // slides in at a slant, then drops level
        const o = along(w, Math.min(1, e / .85)), a = g.tilt.deg * Math.min(1, (1 - e) / .15) * Math.PI / 180, S = Math.sin(a), C = Math.cos(a), dx = m.userData.x0 - g.tilt.x, dz = -g.tilt.z;
        m.rotation.y = a; m.position.set(g.tilt.x + C * dx + S * dz + o[0], o[1], g.tilt.z - S * dx + C * dz + o[2]); }
      else { const o = along(w, e); m.position.set(m.userData.x0 + o[0], o[1], o[2]); } } }
  // turn the view when a group goes in from another side, and back again afterwards
  if (home) { let i = 0; mv.forEach((x, k) => { if (v >= x.from - .25) i = k; }); while (mv[i]?.swing && mv[i + 1]) i++; const g = mv[i], w = g?.view, k = w ? i + '' : 'home';
    if (k != (mv.seen || 'home')) { mv.seen = k; if (!w) fly(); else { const b = new THREE.Box3(); if (w[2]) for (const [m] of g.items) b.union(m.userData.box); fly({ az: w[0], el: w[1], r: w[2] || home.r, c: w[2] ? b.getCenter(new THREE.Vector3()) : home.c }); } } }
  need = true;
}
// a point part-way along a path of straight runs
function along(p, e) {
  const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1], q[2] - p[i][2])); let s = e * d.reduce((a, b) => a + b, 0);
  for (let i = 0; i < d.length; i++) { if (s <= d[i] || i == d.length - 1) { const f = d[i] ? Math.min(1, s / d[i]) : 1; return p[i].map((c, j) => c + (p[i + 1][j] - c) * f); } s -= d[i]; }
}
// a point on a screw's axis: the average of its points, which lies on it whichever way it leans
function axis(m) { const a = m.geometry.attributes.position, c = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { c.x += a.getX(i); c.y += a.getY(i); c.z += a.getZ(i); } return c.divideScalar(a.count); }
// a screw slides up to its hole, then turns clockwise (seen from its head) over its last 10 mm
// a part held part-way round the leg's shaft
function lean(m, h) { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), h.deg * Math.PI / 180), a = new THREE.Vector3(0, ...h.at); m.position.sub(a).applyQuaternion(q).add(a); m.quaternion.premultiply(q); }
function drive(m, w, end, t) {
  const k = w.map((c, i) => c - end[i]), u = m.userData, far = Math.hypot(...k), d = new THREE.Vector3(...k).divideScalar(far), s = .3, near = Math.min(10, far), a = Math.min(1, t / s), left = t < s ? far - (far - near) * a * a * (3 - 2 * a) : near * (1 - (t - s) / (1 - s));
  const c = u.mid ||= axis(m); m.quaternion.setFromAxisAngle(d, Math.min(left, 10) * 1.2 * Math.PI);
  u.now = d.clone().multiplyScalar(left).add(new THREE.Vector3(...end)); m.position.copy(c).sub(c.clone().applyQuaternion(m.quaternion)).add(u.now);
}
function size() { if (!R) return; const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (home) { dist = need0(home.r); goal = null; } need = true; }
function loop(now) {
  requestAnimationFrame(loop); if (view != 'build' && view != 'wiring') return;
  if (goal) { const k = .14; az += (goal.az - az) * k; el += (goal.el - el) * k; dist += (goal.d - dist) * k; tgt.lerp(goal.c, k); need = true; if (Math.abs(goal.az - az) + Math.abs(goal.el - el) + Math.abs(goal.d - dist) < .4) goal = null; }
  if (t0) { const t = Math.max(0, Math.min(1, (now - t0) / Math.max(1600, 1000 * mv.all))); $('#fit').value = t * 100; pose(); if (t == 1) t0 = 0; }
  if (!need) return; need = false;
  const a = az * Math.PI / 180, b = el * Math.PI / 180; cam.position.set(tgt.x + dist * Math.sin(a) * Math.cos(b), tgt.y + dist * Math.sin(b), tgt.z + dist * Math.cos(a) * Math.cos(b)); cam.near = Math.max(1, dist / 20); cam.far = dist + 2000; cam.updateProjectionMatrix(); cam.lookAt(tgt); R.render(scn, cam); place();
}
function bindOrbit() {
  const c = R.domElement, pt = new Map(); let mid = null, gap = 0, moved = 0;
  const pan = (dx, dy) => { const k = dist * Math.tan(cam.fov * Math.PI / 360) * 2 / c.clientHeight, e = cam.matrixWorld.elements; tgt.x -= (e[0] * dx - e[4] * dy) * k; tgt.y -= (e[1] * dx - e[5] * dy) * k; tgt.z -= (e[2] * dx - e[6] * dy) * k; };
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); mid = null; if (pt.size == 1) moved = 0; });
  c.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); goal = null;
    if (pt.size == 1) { if (e.shiftKey || e.buttons == 2) pan(dx, dy); else { az -= dx * .4; el = Math.max(-85, Math.min(85, el + dy * .4)); } }
    else { const [a, b] = [...pt.values()], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (mid) { pan(m[0] - mid[0], m[1] - mid[1]); dist = Math.max(40, Math.min(3000, dist * gap / g)); } mid = m; gap = g; } need = true; });
  const up = e => { pt.delete(e.pointerId); mid = null; if (moved < 6 && e.type == 'pointerup') { const r = c.getBoundingClientRect(), q = new THREE.Raycaster(); q.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const h = q.intersectObjects(Object.values(P).filter(m => m.visible && m.material.opacity == 1))[0]; $('#tag').textContent = h ? h.object.userData.name.replace(/ \((V3|optional)\)/, '') : ''; } };
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('contextmenu', e => e.preventDefault());
  c.addEventListener('wheel', e => { e.preventDefault(); goal = null; dist = Math.max(40, Math.min(3000, dist * Math.exp(e.deltaY * .001))); need = true; }, { passive: false });
  $('#play').onclick = () => { $('#fit').value = 0; t0 = performance.now(); }; $('#fit').oninput = () => { t0 = 0; pose(); }; $('#home').onclick = () => fly(); $('#names').onclick = e => { labels = !labels; e.target.setAttribute('aria-pressed', labels); layer.hidden = !labels; need = true; };
  $('#solo').onclick = e => { solo = !solo; e.target.setAttribute('aria-pressed', solo); scene3(); }; $('#xray').onclick = e => { xray = !xray; e.target.setAttribute('aria-pressed', xray); scene3(); };
}
addEventListener('hashchange', route); route();
const script = src => new Promise((ok, no) => { const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = no; document.body.append(t); });
Promise.all([script('files/three.min.js'), script('files/robot.js')]).then(load).catch(() => flat(window.THREE && window.ROBOT ? 'This browser can’t show 3D, so you’re seeing pictures. Turning on hardware acceleration in its settings usually fixes that.' : 'The 3D model didn’t download, so you’re seeing pictures. Reload the page to try again.'));
window.__t = { steps, plan: () => plan(), get P() { return P; } };
}
