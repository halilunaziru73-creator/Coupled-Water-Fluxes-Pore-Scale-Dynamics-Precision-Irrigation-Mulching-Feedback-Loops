/* Daisy workbench: the crops of the rotation, chosen by the person.
   The built-in farm grows spring barley, winter barley, winter rape and winter wheat. Here any crop of the Daisy library can be put in the rotation, in any order,
   with its own dates of tillage, sowing, fertiliser and harvest. The actions are written the way the built-in ones are (so nitrogen factor, tillage, fertiliser type,
   fertiliser timing and irrigation keep working on them). The four crops of the built-in farm are tested; the other templates are starting values to check against
   your own practice. */
'use strict';
(typeof window !== "undefined" ? window : globalThis).DaisyCrops = (() => {
  const C = {};
  // id: [Daisy name, label, tillage, sowing, fertiliser (date:kg N/ha), latest harvest, stop at maturity (DS 2), extra harvest settings, tested]
  const T = {
    sbarley: ['Spring Barley', 'Spring barley', '03-20', '04-05', '04-05:160', '09-01', 1, '', 1], wbarley: ['Winter Barley', 'Winter barley', '09-10', '09-25', '03-25:160,04-25:80', '08-09', 1, '', 1],
    wrape: ['Winter Rape', 'Winter rape', '08-15', '08-20', '08-20:125,03-05:130', '08-09', 1, '(stem 0.0)(leaf 0.0)', 1], wwheat: ['Winter Wheat', 'Winter wheat', '09-10', '09-25', '04-05:155,05-05:74', '09-01', 1, '(stem 0.0)(leaf 0.0)', 1],
    wwheat2: ['Winter Wheat', 'Winter wheat (second year, more nitrogen)', '09-10', '09-25', '04-05:160,05-05:101', '09-01', 1, '(stem 0.0)(leaf 0.0)', 1],
    swheat: ['Spring Wheat', 'Spring wheat', '03-20', '04-05', '04-05:150', '09-01', 1, '', 0], srape: ['Spring Rape', 'Spring rape', '03-25', '04-10', '04-10:140', '09-10', 1, '(stem 0.0)(leaf 0.0)', 0],
    rye: ['Rye', 'Rye', '09-10', '09-25', '03-25:100,04-25:40', '08-05', 0, '', 0], maize: ['Maize', 'Maize', '04-10', '05-01', '04-25:150', '10-05', 0, '', 0], pea: ['Pea', 'Pea (no fertiliser)', '03-25', '04-05', '', '08-10', 0, '', 0],
    potato: ['Potato; V1', 'Potato', '04-10', '04-20', '04-20:140', '09-25', 0, '', 0], sugarbeet: ['Sugar Beet', 'Sugar beet', '03-25', '04-10', '04-10:120', '10-20', 0, '', 0], fodderbeet: ['Fodder Beet', 'Fodder beet', '03-25', '04-10', '04-10:120', '10-20', 0, '', 0],
    grass: ['Grass', 'Grass (one cut at the end)', '03-20', '04-01', '04-05:150', '10-15', 0, '', 0]
  };
  // every crop the Daisy library of this version defines
  C.LIBRARY = ['Beet; V1', 'Beetroot', 'Broccoli', 'Brussels sprouts', 'Celeriac', 'Early potato', 'Fodder Beet', 'Grass', 'Green Pea', 'Maize', 'Onion', 'Pea', 'Potato; Agria', 'Potato; Folva', 'Potato; Koege', 'Potato; Triada', 'Potato; V1', 'Red fescue', 'Rye', 'Ryegrass', 'Silage Maize', 'Spring Barley', 'Spring Barley; Foulum', 'Spring Rape', 'Spring Wheat', 'Sugar Beet', 'White cabbage', 'Winter Barley', 'Winter Barley; Foulum', 'Winter Rape', 'Winter Wheat', 'Winter Wheat; Foulum'];
  C.CATALOG = Object.keys(T).map(id => ({ id, name: T[id][0], label: T[id][1], tested: !!T[id][8] }));
  const entry = id => { const t = T[id]; return { c: t[0], label: t[1], till: t[2], sow: t[3], fert: t[4], harv: t[5], ds: t[6], extra: t[7] }; };
  C.entry = entry;
  C.generic = name => ({ c: name, label: name, till: '04-01', sow: '04-15', fert: '04-15:100', harv: '09-30', ds: 0, extra: '' });
  C.DEFAULT = () => ['sbarley', 'wbarley', 'wrape', 'wwheat', 'wwheat2'].map(entry);
  const md = s => { const m = String(s || '').match(/^(\d{1,2})[-\/.](\d{1,2})$/); if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1 || +m[2] > 31) return null; return [+m[1], +m[2]]; };
  const off = (a, from) => { const d = (Date.UTC(2001, a[0] - 1, a[1]) - Date.UTC(2001, from[0] - 1, from[1])) / 864e5; return d < 0 ? d + 365 : d; };
  const two = n => (n < 10 ? '0' : '') + n;
  // the text of the actions of one crop, in time order from its tillage
  function action(c, i) {
    // a tree, vine or palm: planted once, then fertilised every year and never harvested (the stand stays for the whole run)
    if (c.stand) { const s0 = md(c.sow), e0 = md(c.harv); if (!s0 || !e0) throw new Error('crop ' + (i + 1) + ' (' + c.c + '): the start and end dates must be month-day');
      const f = String(c.fert || '').match(/^(\d{1,2}[-\/.]\d{1,2}):\s*([\d.]+)$/), fd = f && md(f[1]), nx = [e0[0] % 12 + 1, 1];
      // every year: fertiliser in spring, and at the end of the season the leaves that fall (deciduous) or a light pruning (evergreen) are cut, with the stand left in place
      const yr = '(activity ' + (fd ? '(wait_mm_dd ' + fd[0] + ' ' + two(fd[1]) + ')(fertilize (N25S (weight ' + (+f[2]) + ' [kg N/ha])))\n      (spray "Tracer"   ' + (+f[2]) + ' [kg/ha])\n      ' : '') + '(wait_mm_dd ' + e0[0] + ' ' + two(e0[1]) + ')(cut "' + c.c + '" (stub ' + (c.stub || 50) + ' [cm]) (stem 0.0) (leaf ' + (c.leafCut != null ? c.leafCut : 1) + ') (sorg 1.0))\n      (wait_mm_dd ' + nx[0] + ' ' + two(nx[1]) + '))';
      return (c.def ? c.def + '\n' : '') + ';; ' + (c.label || c.c) + ' setup (a permanent stand).\n(defaction "crop' + (i + 1) + '_A_F_R" activity\n  (wait_mm_dd ' + s0[0] + ' ' + two(s0[1]) + ')(sow "' + c.c + '")\n  (repeat ' + yr + ')\n)\n'; }
    const t = md(c.till), s = md(c.sow), h = md(c.harv); if (!t || !s || !h) throw new Error('crop ' + (i + 1) + ' (' + c.c + '): the dates must be month-day, for example 04-05');
    const ev = [{ o: off(t, t), x: c.notill ? '(wait_mm_dd ' + t[0] + ' ' + two(t[1]) + ')' : '(wait_mm_dd ' + t[0] + ' ' + two(t[1]) + ')(plowing)' }];
    String(c.fert || '').split(',').map(x => x.trim()).filter(Boolean).forEach(f => { const m = f.match(/^(\d{1,2}[-\/.]\d{1,2}):\s*([\d.]+)$/); const d = m && md(m[1]); if (!d) throw new Error('crop ' + (i + 1) + ' (' + c.c + '): fertiliser must be like 04-05:160,05-05:70 (month-day and kg N/ha)'); ev.push({ o: off(d, t), x: '(wait_mm_dd ' + d[0] + ' ' + two(d[1]) + ')(fertilize (N25S (weight ' + (+m[2]) + ' [kg N/ha])))\n    (spray "Tracer"   ' + (+m[2]) + ' [kg/ha])' }); });
    ev.push({ o: off(s, t) + 0.5, x: '(wait_mm_dd ' + s[0] + ' ' + two(s[1]) + ')(seed_bed_preparation)(sow "' + c.c + '")' });
    ev.sort((a, b) => a.o - b.o);
    const end = c.ds ? '(wait (or (crop_ds_after "' + c.c + '" 2.0)(mm_dd ' + h[0] + ' ' + h[1] + ')))' : '(wait_mm_dd ' + h[0] + ' ' + h[1] + ')';
    return (c.def ? c.def + '\n' : '') + ';; ' + (c.label || c.c) + ' setup.\n(defaction "crop' + (i + 1) + '_A_F_R" activity\n  ' + ev.map(e => e.x).join('\n  ') + '\n  ' + end + '\n    (harvest "' + c.c + '" (stub 8 [cm])' + (c.extra || '') + ')\n)\n';
  }
  // the rotation file of the built-in farm with the crops of the person in its place; everything else of the file (tracer, irrigation action) is kept
  C.rotation = function (rot, crops) {
    const i0 = rot.indexOf(';; Spring Barley setup.'), i1 = rot.indexOf('(defaction irrigate_'), i2 = rot.indexOf(';; Arable Farm Rotation'); if (i0 < 0 || i1 < 0 || i2 < 0) throw new Error('the rotation file has no crop section to replace');
    const m = rot.match(/\(while \("sbarley_A_F_R"\)(\([^()]*\))\)/), inner = m ? m[1] : '(irrigate_30_tensiometer_overhead)';
    if (!crops || !crops.length) throw new Error('choose at least one crop');
    return rot.slice(0, i0) + crops.map(action).join('\n') + '\n' + rot.slice(i1, i2) + ';; Arable Farm Rotation (the crops chosen in SWAFL)\n(defaction "A_F_R" activity\n' + crops.map((c, i) => '  (while ("crop' + (i + 1) + '_A_F_R")' + inner + ')\n').join('') + ')\n';
  };
  // ---- every crop of the SWAFL layers as a Daisy crop ----
  // Daisy has no parameters of its own for most of the 75 crops of SWAFL. Each one runs with the physiology of the nearest Daisy crop (the proxy),
  // made into a crop of its own with the inputs of the SWAFL crop: its root depth (Root MaxPen), its height (Canopy HvsDS), its crop coefficient
  // (Canopy EpFac, scaled from the FAO-56 Kc mid of the crop) and its season (the sum of its four FAO-56 stages), with legumes left without fertiliser.
  const PX = { rice: 'Spring Wheat', maize: 'Maize', pearlmillet: 'Maize', sorghum: 'Maize', cassava: 'Potato', yam: 'Potato', cowpea: 'Pea', greengram: 'Pea', soybean: 'Pea', groundnut: 'Pea', cotton: 'Maize', wheat: 'Spring Wheat', chickpea: 'Pea', mustard: 'Spring Rape', tomato: 'Potato', potato: 'Potato', onion: 'Onion', cabbage: 'White cabbage', pepper: 'Potato', carrot: 'Celeriac', garlic: 'Onion', sweetpotato: 'Potato', lettuce: 'Broccoli', spinach: 'Broccoli', broccoli: 'Broccoli', cauliflower: 'Broccoli', cucumber: 'Potato', eggplant: 'Potato', melon: 'Potato', watermelon: 'Potato', pumpkin: 'Potato', zucchini: 'Potato', barley: 'Spring Barley', oats: 'Spring Barley', durumwheat: 'Spring Wheat', sweetmaize: 'Maize', sunflower: 'Maize', canola: 'Spring Rape', sesame: 'Spring Rape', safflower: 'Spring Rape', flax: 'Spring Rape', sugarbeet: 'Sugar Beet', lentil: 'Pea', pea: 'Pea', commonbean: 'Pea', favabean: 'Pea' };
  const SAME = { maize: 1, sweetmaize: 1, wheat: 1, durumwheat: 1, barley: 1, potato: 1, onion: 1, cabbage: 1, broccoli: 1, pea: 1, sugarbeet: 1, canola: 1 };
  const LEG = { cowpea: 1, greengram: 1, soybean: 1, groundnut: 1, chickpea: 1, lentil: 1, pea: 1, commonbean: 1, favabean: 1 };
  const WARM = { rice: 1, maize: 1, pearlmillet: 1, sorghum: 1, cassava: 1, yam: 1, cowpea: 1, greengram: 1, soybean: 1, groundnut: 1, cotton: 1, tomato: 1, pepper: 1, sweetpotato: 1, cucumber: 1, eggplant: 1, melon: 1, watermelon: 1, pumpkin: 1, zucchini: 1, sweetmaize: 1, sunflower: 1, sesame: 1, commonbean: 1 };
  const mmdd = d => { const t = new Date(Date.UTC(2001, 0, 1 + d)); return two(t.getUTCMonth() + 1) + '-' + two(t.getUTCDate()); }, doy = s => { const m = md(s); return Math.round((Date.UTC(2001, m[0] - 1, m[1]) - Date.UTC(2001, 0, 1)) / 864e5); };
  C.proxyOf = key => PX[key] || 'Grass';
  // typical nitrogen of each crop, kg N/ha a season (legumes fix their own)
  const NRATE = { rice: 100, maize: 160, pearlmillet: 80, sorghum: 100, cassava: 80, yam: 80, cotton: 120, wheat: 140, mustard: 120, tomato: 150, potato: 160, onion: 120, cabbage: 180, pepper: 150, carrot: 90, garlic: 120, sweetpotato: 80, lettuce: 100, spinach: 120, broccoli: 180, cauliflower: 180, cucumber: 120, eggplant: 150, melon: 100, watermelon: 100, pumpkin: 100, zucchini: 120, barley: 110, oats: 90, durumwheat: 140, sweetmaize: 150, sunflower: 90, canola: 160, sesame: 60, safflower: 80, flax: 70, sugarbeet: 120 };
  // the crop of SWAFL made a crop of Daisy. Its own characteristics are used, not a generic crop:
  // - development: the FAO-56 stages of the crop (initial, development, mid, late) turned into the temperature sums of the Daisy TSum phenology,
  //   counted from the planting date of the crop in SWAFL over the daily temperature of the weather of SWAFL, above the base temperature of the crop
  //   (10 dg C for warm-season crops, 0 dg C for the others; Daisy adds the whole temperature of each day above the threshold); emergence in the first part of the initial stage, flowering a quarter into the mid stage, maturity at the end of the late stage
  // - root depth (Root MaxPen), height at flowering (Canopy HvsDS), crop coefficient (Canopy EpFac, scaled from the FAO-56 Kc mid), nitrogen of the crop,
  //   harvest at maturity (DS 2) or at the end of its season
  // - the physiology (photosynthesis C3 or C4, partitioning, nitrogen) of the nearest crop that Daisy has parameters for
  C.fromSwafl = function (key, cr, ctx) {
    if (!cr) throw new Error('unknown crop ' + key); ctx = ctx || {};
    // the parameters SWAFL itself uses for this crop now (planting density of a tree, planting date of a field crop), when given; else the library values
    const pp = ctx.pp || {}; cr = Object.assign({}, cr, { kcIni: pp.kcIni != null ? pp.kcIni : cr.kcIni, kcMid: pp.kcMid != null ? pp.kcMid : cr.kcMid, kcEnd: pp.kcEnd != null ? pp.kcEnd : cr.kcEnd, height: pp.height != null ? pp.height : cr.height, root: pp.root != null ? pp.root : cr.root, stages: pp.st || cr.stages });
    if (ctx.sowDoy == null && pp.sow != null) { ctx = Object.assign({}, ctx, { sowDoy: pp.sow, sowFrom: ctx.sowFrom || (cr.habit !== 'annual' ? 'start of the season of the crop in SWAFL' : 'planting date of the crop in SWAFL') }); }
    const per = cr.habit !== 'annual', proxy = per ? 'Grass' : (PX[key] || 'Spring Barley'), clean = String(cr.label || key).replace(/[^A-Za-z0-9 ,.-]+/g, ' ').replace(/\s+/g, ' ').trim(), name = 'SWAFL ' + clean;
    const stg = (cr.stages && cr.stages.length === 4 ? cr.stages : [30, 40, 50, 30]).map(v => Math.max(1, Math.round(+v || 0))), season = cr.habit === 'evergreen' ? 365 : stg.reduce((a, b) => a + b, 0);
    const sow = Math.round(((ctx.sowDoy != null && isFinite(ctx.sowDoy) ? ctx.sowDoy : (per ? 59 : WARM[key] ? 120 : 90)) % 365 + 365) % 365);
    const base = WARM[key] ? 10 : 0, Tc = ctx.Tc && ctx.Tc.length >= 365 ? ctx.Tc : null;
    const tAt = d => { if (!Tc) return NaN; for (let r = 0; r < 20; r++) { const v = Tc[(d + r) % 365]; if (isFinite(v)) return v; } return NaN; };
    const gdd = (a, b) => { let t = 0; for (let d = a; d < b; d++) { const v = tAt((sow + d) % 365); if (isFinite(v) && v > base) t += v; } return Math.round(t); };   /* as Daisy counts them (phenology TSum): the whole temperature of every day warmer than the threshold */
    const emr = Math.max(4, Math.min(15, Math.round(stg[0] * 0.4))), flo = stg[0] + stg[1] + Math.round(stg[2] * 0.25);
    const ts = Tc ? { emr: gdd(0, emr), veg: gdd(emr, flo), rep: gdd(flo, season) } : null, cold = ts && (ts.veg + ts.rep < 150); if (ts) { ts.emr = Math.max(15, ts.emr); ts.veg = Math.max(60, ts.veg); ts.rep = Math.max(60, ts.rep); }   /* the smallest sums Daisy is given, so that a cold spring cannot stop a phase */
    const root = Math.max(20, Math.min(250, Math.round(cr.root || 80))), h = Math.max(10, Math.min(1500, Math.round((cr.height || 0.6) * 100))), ep = Math.max(0.5, Math.min(1.6, +(1.2 * (cr.habit === 'evergreen' && cr.kcEnd != null ? (cr.kcMid + cr.kcEnd) / 2 : (cr.kcMid || 1.1)) / 1.15).toFixed(2)));
    const devel = !per && ts && !cold ? '\n  (Devel TSum (EmrTSum ' + Math.max(15, ts.emr) + ' [dg C d]) (EmrThrs ' + base + ' [dg C]) (VegTSum ' + Math.max(60, ts.veg) + ' [dg C d]) (VegThrs ' + base + ' [dg C]) (RepTSum ' + Math.max(60, ts.rep) + ' [dg C d]) (RepThrs ' + base + ' [dg C]))' : '';
    const def = '(defcrop "' + name + '" "' + proxy + '"\n  (description "' + clean + ' of the SWAFL crop library: FAO-56 stages ' + stg.join(', ') + ' d, Kc ' + [cr.kcIni, cr.kcMid, cr.kcEnd].map(v => v == null ? '-' : v).join('/') + ', root ' + root + ' cm, height ' + h + ' cm; physiology of ' + proxy + '")' + devel + '\n  (Root (MaxPen ' + root + ' [cm]))\n  (Canopy (EpFac ' + ep + ') (HvsDS (0.00 1) (1.00 ' + h + ') (2.00 ' + h + '))))';
    const nr = LEG[key] ? 0 : per ? 80 : (NRATE[key] || 120), harv = per ? (cr.habit === 'evergreen' ? sow + 330 : Math.min(sow + season, sow + 330)) : Math.min(sow + season + 25, sow + 330), late = mmdd(harv % 365);
    const fert = nr ? (per ? mmdd((sow + 30) % 365) + ':' + nr : nr > 100 ? mmdd(sow) + ':' + Math.round(nr * 0.6) + ',' + mmdd((sow + stg[0] + Math.round(stg[1] / 2)) % 365) + ':' + Math.round(nr * 0.4) : mmdd(sow) + ':' + nr) : '';
    const own = !!SAME[key];   // Daisy has calibrated parameters for this crop: its own development, roots and canopy are kept
    const e = { c: own ? proxy : name, label: clean + (own ? '' : ' (physiology of ' + proxy + ')'), till: per ? mmdd(sow) : mmdd((sow - 14 + 365) % 365), sow: mmdd(sow), fert, harv: late, ds: per ? 0 : (own || devel ? 1 : 0), extra: '', notill: per ? 1 : 0, stand: per ? 1 : 0, stub: Math.max(20, Math.min(150, Math.round(h * 0.4))), leafCut: cr.habit === 'evergreen' ? 0.15 : 1, def: own ? '' : def };
    const chars = { stages: stg, season, kc: [cr.kcIni, cr.kcMid, cr.kcEnd], root, height: h, p: cr.p, ky: cr.ky, epfac: ep, base, tsum: ts, sow: mmdd(sow), harvestBy: late, nitrogen: nr, legume: !!LEG[key], ponded: !!cr.ponded, proxy, same: !!SAME[key], perennial: per, cold: !!cold, fromWeather: !!Tc, sowFrom: ctx.sowFrom || null };
    const nTxt = nr ? nr + ' kg N/ha' + (fert.indexOf(',') > 0 ? ' in two dressings' : '') : (LEG[key] ? 'no nitrogen (a legume)' : 'no nitrogen');
    const parts = own ? [clean + ': planted ' + e.sow + (ctx.sowFrom ? ' (' + ctx.sowFrom + ')' : ''), nTxt, 'harvest at maturity (at the latest ' + late + ')']
      : [clean + (pp.dens ? ' (' + String(pp.dens).toLowerCase() + ')' : '') + ': ' + (per ? 'season from ' : 'planted ') + e.sow + (ctx.sowFrom ? ' (' + ctx.sowFrom + ')' : ''), (cr.habit === 'evergreen' ? 'evergreen, all year; FAO-56 stages ' : 'FAO-56 stages ') + stg.join(' + ') + ' = ' + season + ' days', 'Kc ' + chars.kc.map(v => v == null ? '-' : v).join(' / ') + ' (EpFac ' + ep + ')', 'roots to ' + root + ' cm', 'height ' + h + ' cm', nTxt];
    if (ts && !per && !own) parts.push(cold ? 'the weather is too cold for its season, so the development of ' + proxy + ' is kept' : 'development by temperature sums of the days warmer than ' + base + ' dg C: sowing to emergence ' + ts.emr + ', emergence to flowering ' + ts.veg + ', flowering to maturity ' + ts.rep + ' dg C d (the FAO-56 stages over the daily temperature of the SWAFL weather), harvest at maturity (at the latest ' + late + ')');
    return { entries: [e], proxy, same: !!SAME[key], perennial: per, chars, root, height: h, epfac: ep, season, sow: e.sow, harvest: late,
      note: parts.join('; ') + '. ' + (own ? 'Daisy has calibrated parameters for ' + clean.toLowerCase() + ' (' + proxy + '): its own development, roots, canopy and photosynthesis are used, with the planting date and nitrogen of SWAFL.' : per ? 'Daisy has no tree, vine or palm model: it runs as a permanent stand, planted once, fertilised every year and with its leaves cut at the end of each season (all of them for a deciduous crop, 15 % for an evergreen one), with the roots, height and crop coefficient of ' + clean + ' (and the physiology of ' + proxy + '), so the water balance follows the crop but there is no fruit yield.' : 'Daisy has no ' + clean.toLowerCase() + ': photosynthesis and partitioning come from ' + proxy + ', everything listed here from ' + clean + '.') + (cr.ponded ? ' Daisy does not keep a flooded paddy: the field is irrigated, not ponded.' : '') + (ctx.adv && ctx.adv.none ? ' Note: in this weather SWAFL finds no planting week where ' + clean.toLowerCase() + ' grows well' + (ctx.adv.why ? ' (' + ctx.adv.why + ')' : '') + ', so expect a poor crop.' : '') };
  };
  // the chooser: host element, current value (null = the built-in farm), a function that receives the new value
  C.editor = function (host, value, set) {
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const draw = () => {
      const on = Array.isArray(value), list = on ? value : [];
      host.innerHTML = '<div class="dzrow"><label><input type="checkbox" data-cr="on"' + (on ? ' checked' : '') + '> <b>Choose the crops of the rotation myself</b></label><span class="pnote">' + (on ? list.length + ' crop' + (list.length === 1 ? '' : 's') + ', grown one after the other and then again' : 'off: the built-in farm (spring barley, winter barley, winter rape, winter wheat twice)') + '</span></div>' +
        (on ? '<table class="dztab" style="font-size:12px;border-collapse:collapse"><tr><th>#</th><th>Crop</th><th>Tillage</th><th>Sowing</th><th>Fertiliser (month-day:kg N/ha, ...)</th><th>Harvest by</th><th title="harvest when the crop is ripe (DS 2), or at the latest on the date">at maturity</th><th></th></tr>' +
          list.map((c, i) => '<tr data-r="' + i + '"><td>' + (i + 1) + '</td><td><select data-f="c">' + C.CATALOG.map(k => '<option value="cat:' + k.id + '"' + (k.name === c.c && (c.label || '') === k.label ? ' selected' : '') + '>' + esc(k.label) + (k.tested ? '' : ' (template)') + '</option>').join('') + '<optgroup label="Any crop of the Daisy library">' + C.LIBRARY.map(n => '<option value="lib:' + esc(n) + '"' + (!C.CATALOG.some(k => k.name === c.c && (c.label || '') === k.label) && n === c.c ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</optgroup></select></td>' +
            ['till', 'sow'].map(f => '<td><input data-f="' + f + '" value="' + esc(c[f]) + '" size="5"></td>').join('') + '<td><input data-f="fert" value="' + esc(c.fert) + '" size="22"></td><td><input data-f="harv" value="' + esc(c.harv) + '" size="5"></td><td><input type="checkbox" data-f="ds"' + (c.ds ? ' checked' : '') + '></td><td><button class="btn" data-a="up">↑</button><button class="btn" data-a="dn">↓</button><button class="btn" data-a="rm">remove</button></td></tr>').join('') + '</table>' +
          '<div class="dzrow"><select data-cr="addsel">' + C.CATALOG.map(k => '<option value="cat:' + k.id + '">' + esc(k.label) + '</option>').join('') + '<optgroup label="Any crop of the Daisy library">' + C.LIBRARY.map(n => '<option value="lib:' + esc(n) + '">' + esc(n) + '</option>').join('') + '</optgroup></select><button class="btn" data-cr="add">Add this crop</button><button class="btn" data-cr="std">Back to the built-in farm crops</button><span class="pnote">Dates are month-day (04-05). Crops marked template are starting values: check the dates and the nitrogen against your own practice.</span></div>' : '');
      const pick = v => v.indexOf('cat:') === 0 ? entry(v.slice(4)) : C.generic(v.slice(4));
      host.querySelector('[data-cr="on"]').onchange = e => { value = e.target.checked ? C.DEFAULT() : null; set(value); draw(); };
      if (!on) return;
      host.querySelectorAll('tr[data-r]').forEach(tr => { const i = +tr.dataset.r; tr.querySelectorAll('[data-f]').forEach(inp => inp.onchange = () => { const f = inp.dataset.f; if (f === 'c') { const n = pick(inp.value); value[i] = n; draw(); } else value[i][f] = inp.type === 'checkbox' ? (inp.checked ? 1 : 0) : inp.value.trim(); set(value); });
        tr.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; if (a === 'rm' && value.length > 1) value.splice(i, 1); else if (a === 'up' && i > 0) value.splice(i - 1, 0, value.splice(i, 1)[0]); else if (a === 'dn' && i < value.length - 1) value.splice(i + 1, 0, value.splice(i, 1)[0]); set(value); draw(); }); });
      host.querySelector('[data-cr="add"]').onclick = () => { value.push(pick(host.querySelector('[data-cr="addsel"]').value)); set(value); draw(); };
      host.querySelector('[data-cr="std"]').onclick = () => { value = C.DEFAULT(); set(value); draw(); };
    };
    draw();
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
  return C;
})();
