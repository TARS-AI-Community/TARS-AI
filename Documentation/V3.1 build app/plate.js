// Builds ready-arranged plates as 3MF files, in the browser. Part shapes are in files/mesh, layouts in files/plates.js.
(() => {
const got = {}, wait = {};
window.MESH = (id, b64) => {
  const raw = atob(b64), z = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) z[i] = raw.charCodeAt(i);
  const b = fflate.inflateSync(z), h = new Int32Array(b.buffer.slice(b.byteOffset, b.byteOffset + 24)), [nv, nt, q] = h, v = new Float64Array(nv * 3), t = new Uint32Array(nt * 3), n = nv * 3;
  for (let a = 0; a < 3; a++) for (let i = 0; i < nv; i++) { const k = a * nv + i; v[i * 3 + a] = ((b[24 + k] | b[24 + n + k] << 8 | b[24 + 2 * n + k] << 16) + h[3 + a]) / q; }
  let p = 24 + 3 * n, hw = 0; for (let i = 0; i < t.length; i++) { let x = 0, s = 0, c; do { c = b[p++]; x |= (c & 127) << s; s += 7; } while (c & 128); t[i] = hw - x; if (!x) hw++; }
  got[id] = { v, t }; wait[id]?.ok(got[id]);
};
const load = id => got[id] ? Promise.resolve(got[id]) : (wait[id] ||= (() => { let ok, no; const p = new Promise((a, b) => { ok = a; no = b; }), s = document.createElement('script'); s.src = 'files/mesh/' + id + '.js'; s.onerror = () => { delete wait[id]; s.remove(); no(new Error(id)); }; document.head.append(s); return Object.assign(p, { ok }); })());
const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const HEAD = '<?xml version="1.0" encoding="UTF-8"?>';
// items: [{ name, id, turn (degrees), x, y, walls, fill, layer, sup, h }]
function make(items, title) {
  const M = [], A = [], B = [], C = [], D = [], names = [];
  items.forEach((it, i) => {
    const { v, t } = got[it.id], a = it.turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), n = v.length / 3, w = new Float64Array(n * 2); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let k = 0; k < n; k++) { const X = v[k * 3] * c - v[k * 3 + 1] * s, Y = v[k * 3] * s + v[k * 3 + 1] * c; w[k * 2] = X; w[k * 2 + 1] = Y; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    const dx = it.x - (x0 + x1) / 2, dy = it.y - (y0 + y1) / 2, V = new Array(n), T = new Array(t.length / 3), id = i + 2, nm = x(it.name), solid = it.fill == 100;
    for (let k = 0; k < n; k++) V[k] = `<vertex x="${(w[k * 2] + dx).toFixed(4)}" y="${(w[k * 2 + 1] + dy).toFixed(4)}" z="${v[k * 3 + 2].toFixed(4)}"/>`;
    for (let k = 0; k < T.length; k++) T[k] = `<triangle v1="${t[k * 3]}" v2="${t[k * 3 + 1]}" v3="${t[k * 3 + 2]}"/>`;
    names.push(`<base name="${nm}" displaycolor="${it.color || '#a9b0b7'}"/>`);
    M.push(`<object id="${id}" name="${nm}" type="model" pid="1" pindex="${i}"><metadatagroup><metadata name="cura:wall_line_count">${it.walls}</metadata><metadata name="cura:infill_sparse_density">${it.fill}</metadata>${it.sup ? '<metadata name="cura:support_enable">True</metadata>' : ''}</metadatagroup><mesh><vertices>`, V.join(''), '</vertices><triangles>', T.join(''), '</triangles></mesh></object>');
    B.push(`<item objectid="${id}"/>`);
    const m = o => Object.entries(o).map(([k, q]) => `<metadata key="${k}" value="${q}"/>`).join(''), p = o => Object.entries(o).map(([k, q]) => `<metadata type="object" key="${k}" value="${q}"/>`).join('');
    A.push(`<object id="${id}">${m({ name: nm, wall_loops: it.walls, sparse_infill_density: it.fill + '%', sparse_infill_pattern: solid ? 'zig-zag' : 'gyroid', top_shell_layers: 5, bottom_shell_layers: 5, layer_height: it.layer, brim_type: it.brim ? 'outer_only' : 'no_brim', ...(it.brim ? { brim_width: 5 } : {}), ...(it.sup ? { enable_support: 1, ...(it.sup == 2 ? { support_type: 'normal(auto)', support_style: 'snug' } : { support_type: 'tree(auto)' }), support_threshold_angle: 10 } : { enable_support: 0 }) })}<part id="${id}" subtype="normal_part"><metadata key="name" value="${nm}"/></part></object>`);
    C.push(`<object id="${id}">${p({ name: nm, perimeters: it.walls, fill_density: it.fill + '%', fill_pattern: solid ? 'rectilinear' : 'gyroid', top_solid_layers: 5, bottom_solid_layers: 5, layer_height: it.layer, brim_type: it.brim ? 'outer_only' : 'no_brim', ...(it.brim ? { brim_width: 5 } : {}), ...(it.sup ? { support_material: 1, support_material_auto: 1, support_material_threshold: 10, support_material_style: it.sup == 2 ? 'snug' : 'organic' } : { support_material: 0 }) })}<volume firstid="0" lastid="${T.length - 1}"><metadata type="volume" key="name" value="${nm}"/></volume></object>`);
    D.push(`<object id="${i + 1}"><range min_z="0" max_z="${Math.ceil(it.h) + 1}"><option opt_key="extruder">0</option><option opt_key="wall_loops">${it.walls}</option><option opt_key="sparse_infill_density">${it.fill}%</option><option opt_key="layer_height">${it.layer}</option></range></object>`);
  });
  const model = `${HEAD}<model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02" xmlns:cura="http://software.ultimaker.com/xml/cura/3mf/2015/10"><metadata name="Title">${x(title)}</metadata><metadata name="Copyright">Contains contributions by Charles-Olivier Dion (AtomikSpace). TARS V3.1, a fork of TARS-AI V3 with upgraded parts.</metadata><metadata name="LicenseTerms">CC BY-NC 4.0. Credit the original. No commercial use.</metadata><resources><basematerials id="1">${names.join('')}</basematerials>${M.join('')}</resources><build>${B.join('')}</build></model>`;
  const u = fflate.strToU8;
  return fflate.zipSync({
    '[Content_Types].xml': u(HEAD + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="application/xml"/><Default Extension="xml" ContentType="application/xml"/></Types>'),
    '_rels/.rels': u(HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="model" Target="/3D/3dmodel.model" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
    '3D/3dmodel.model': u(model), 'Metadata/model_settings.config': u(`${HEAD}<config>${A.join('')}</config>`), 'Metadata/Slic3r_PE_model.config': u(`${HEAD}<config>${C.join('')}</config>`), 'Metadata/layer_config_ranges.xml': u(`${HEAD}<objects>${D.join('')}</objects>`),
  }, { level: 6 });
}
window.PLATE = { async build(items, title) { await Promise.all([...new Set(items.map(i => i.id))].map(load)); await new Promise(r => setTimeout(r, 30)); return make(items, title); }, zip: files => fflate.zipSync(files, { level: 0 }), make };
})();
