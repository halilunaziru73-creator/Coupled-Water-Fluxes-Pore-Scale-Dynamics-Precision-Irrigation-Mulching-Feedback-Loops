/* SWAFL bridge: the workbench talks to the simulation engine (iframe, same origin) through this object only. */
'use strict';
const SEC0 = { v: '20261128v', d: {"sid":{"Layout in plan: the advance front, shaded by the depth already infiltrated":[418,620],"Longitudinal section: water running over your soil and soaking in":[650,620],"Hydrograph: inflow, infiltration and runoff through time":[1144,620],"Cross-section at the inlet: the wetted bulb in your soil, and the intake curve":[1422,620],"Advance and opportunity time":[1666,620],"Infiltrated depth along the field against the required depth Zn":[1930,620],"Performance indices and the water balance of one irrigation":[2212,620],"Design table: iterations toward an application efficiency of 85 % or more":[2444,620],"What the efficiency is most sensitive to":[2606,620],"What this means for the season and the farm":[2834,620],"Soil water in the days ahead (DSS): every day from the working date, coloured by phase":[3018,620],"Next irrigations: how the soil-water limits move and how the water is used up and refilled":[3777,620],"Depletion of the root zone and the stress factor Ks, against the thresholds":[4473,620],"Simulation of the crop life cycle":[4697,620],"Simulation of the irrigation days: when, how much and how far apart":[4971,620],"Irrigation schedule: when to irrigate with this design":[5251,620],"Check with the simple calculation method (net depth, interval, peak months)":[5343,620],"The season in numbers, and the advice in short":[5606,620]},"drip":{"Soil moisture around the emitter: the driest, the average and the wettest emitter":[516,620],"Uniformity along the lateral: pressure falls with friction, so far emitters deliver less":[1014.0327287271353,620],"How the wetted bulb grows with the run time":[1228.0327287271352,620],"Result for this design":[1442.0327287271352,620],"Layout and infrastructure: source, pump, filter, mainline, valves, submain and laterals":[1590.0327287271352,620],"Design table: iterations toward an application efficiency of 85 % or more":[2218.0327287271352,620],"What the efficiency is most sensitive to":[2332.0327287271352,620],"Design checks: pipe, working pressure, filtration, plant water volume and leaching":[2538.0327287271352,620],"What this means for the season and the farm":[2906.0327287271352,620],"Soil water in the days ahead (DSS): every day from the working date, coloured by phase":[3110.0327287271352,620],"When to plant wheat: the irrigation need for every sowing date of the year":[3851.0327287271352,620],"Next irrigations: how the soil-water limits move and how the water is used up and refilled":[4190.032728727136,620],"Depletion of the root zone and the stress factor Ks, against the thresholds":[4886.032728727136,620],"Simulation of the crop life cycle":[5110.032728727136,620],"Simulation of the irrigation days: when, how much and how far apart":[5384.032728727136,620],"Irrigation schedule: when to irrigate with this design":[5664.032728727136,620],"Check with the simple calculation method (net depth, interval, peak months)":[5756.032728727136,620],"The season in numbers, and the advice in short":[6019.032728727136,620]},"spr":{"Layout in plan: depth infiltrated so far, from the overlapping spray patterns":[1207,620],"Along the lateral: depth applied, depth infiltrated and where it ends up in the soil":[1493,620],"Soil intake against the application rate: when the soil cannot keep up, water runs off":[2089,620],"Result for this design":[2305,620],"Does your design pass? The course checks":[2511,620],"Kinds of sprinkler system":[2808,620],"The sprinkler: parts and pressure class":[3230,620],"The jet: trajectory angle, throw radius and droplet size":[3466,620],"The water pattern of one sprinkler, and how overlap evens it out":[4022,620],"Layouts: rectangular, square and triangular spacing for this sprinkler":[4500,620],"What wind and soil allow":[4784,620],"Catch-can test: measuring the uniformity the way it is done in the field":[5030,620],"Soil water as a reservoir: interval, sets per day and the flow the field needs":[5254,620],"Pipes, pump and the hydraulic grade line (the course sizing)":[5601,620],"Layout and infrastructure: source, pump, filter, mainline, valves, submain and sprinkler laterals":[5986,620],"Design table: iterations toward an application efficiency of 85 % or more":[6680,620],"What the efficiency is most sensitive to":[6794,620],"What this means for the season and the farm":[7110,620],"Soil water in the days ahead (DSS): every day from the working date, coloured by phase":[7314,620],"When to plant wheat: the irrigation need for every sowing date of the year":[8055,620],"Next irrigations: how the soil-water limits move and how the water is used up and refilled":[8394,620],"Depletion of the root zone and the stress factor Ks, against the thresholds":[9090,620],"Simulation of the crop life cycle":[9314,620],"Simulation of the irrigation days: when, how much and how far apart":[9588,620],"Irrigation schedule: when to irrigate with this design":[9868,620],"Check with the simple calculation method (net depth, interval, peak months)":[9960,620],"The season in numbers, and the advice in short":[10223,620]}} };   // the section headings of the three design layers of the engine of this version (made by visiting them once)
const E = (() => {
  const frame = document.getElementById('engine');
  const subs = {};
  const api = {
    frame, win: null, ready: false, snap: null, _last: '',
    on(ev, fn) { (subs[ev] = subs[ev] || []).push(fn); },
    emit(ev, a) { (subs[ev] || []).forEach(fn => { try { fn(a); } catch (e) { console.error(e); } }); },

    /* run code inside the engine (global scope, so let/const of the engine are visible) */
    ev(code) { try { return api.win.eval(code); } catch (e) { UI && UI.log('Engine: ' + e.message, 'err'); return undefined; } },
    json(expr) { const s = api.ev('JSON.stringify(' + expr + ')'); return s === undefined ? undefined : JSON.parse(s); },

    /* ---- navigation ---- */
    scene(id) { api.ev("window.__idleStart=false;switchScene(SCENES.find(function(s){return s.id==='" + id + "'})); window.__wake && window.__wake()"); api.poll(true); },
    scrollTo(sceneId, title) {
      const sec = api.json('window.__SEC||{}') || {}, m = (sec[sceneId] || {})[title]; if (!m) return false;
      const cv = api.win.document.getElementById('profileCanvas'), wrap = api.win.document.querySelector('.canvaswrap');
      if (cv && wrap) { wrap.scrollTo({ top: Math.max(0, m[0] * cv.clientWidth / m[1] - 34), behavior: 'instant' }); return true; }
      return false;
    },
    scrollTop() { const w = api.win && api.win.document.querySelector('.canvaswrap'); if (w) w.scrollTo({ top: 0, behavior: 'instant' }); },

    /* ---- state ---- */
    set(o) { api.ev('applyState(' + JSON.stringify(o) + ')'); api.poll(true); },
    setMulch(k) { api.ev("setMulch('" + k + "')"); api.poll(true); },
    setYear(v) { const s = api.win.document.getElementById('dssYear'); if (s) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } api.poll(true); },
    setDate(v) { const s = api.win.document.getElementById('dssDate'); if (s) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } api.poll(true); },
    preset(v) { const s = api.win.document.getElementById('guiPreset'); if (s) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } api.poll(true); },
    click(id) { const b = api.win.document.getElementById(id); if (b) b.click(); api.poll(true); },
    togglePlay() { api.click('playBtn'); },
    restart() { api.ev('play.t=0;play.on=true;play.hold=0;'); const b = api.win.document.getElementById('playBtn'); if (b) b.textContent = 'Pause'; api.poll(true); },
    reset() { api.ev('applyState(' + JSON.stringify(api.defaults) + ')'); api.poll(true); },
    setFit(m) { try { api.win.__setFit(m); } catch (e) {} },
    redraw() { api.ev('refresh()'); },
    canvasPNG() { const c = api.win.document.getElementById('profileCanvas'); return c ? c.toDataURL('image/png') : null; },
    print() { try { api.win.focus(); api.win.print(); } catch (e) { window.print(); } },

    /* ---- snapshot of everything the panels need ---- */
    take() {
      return api.json(`(function(){
        var g=function(i){var e=document.getElementById(i);return e?e.textContent:''};
        var o={state:state,scene:currentScene.id,sceneLabel:currentScene.label,playOn:play.on,playT:play.t,
          vals:{tc:g('tcVal'),vff:g('vffVal'),cap:g('capVal'),rain:g('rainVal'),temp:g('tempVal'),trig:g('trigVal'),z:g('zVal'),n:g('nVal')},
          ro:{evap:g('roEvap'),drain:g('roDrain'),irr:g('roIrr'),yield:g('roYield'),transp:g('roTransp'),et:g('roET'),nl:g('roNL'),ie:g('roIE'),rain:g('roRain'),baseIrr:g('roBaseIrr')},
          year:(document.getElementById('dssYear')||{}).value,date:isoDate(dateOfK(fclock.kd())),dateLbl:fmtDate(dateOfK(fclock.kd())),
          sec:window.__SEC||{},wx:(typeof wxStatus==='function'?wxStatus():{src:'record'})};
        return o;})()`);
    },
    poll(force) {
      if (!api.ready) return;
      let s; try { s = api.take(); } catch (e) { return; } if (!s) return;
      const str = JSON.stringify(s);
      if (!force && str === api._last) return;
      // while a layer plays its own season or sweep, the rest of the window keeps your settings and date: it follows again on pause
      let busy = false; try { busy = !!api.ev("(function(){var id=currentScene&&currentScene.id;return ((id==='n1'||id==='r1')&&n1ui.play)||(typeof SWEEPS!=='undefined'&&SWEEPS[id]&&SWEEPS[id].keys.length&&AUTO.on)})()"); } catch (e) {}
      if (busy && api.snap && !force) return;
      const prev = api.snap; api._last = str; api.snap = s;
      api.emit('snap', { s, prev });
      if (!prev || prev.scene !== s.scene) api.emit('scene', s);
      if (!prev || JSON.stringify(prev.state) !== JSON.stringify(s.state) || prev.year !== s.year || prev.date !== s.date || (prev.wx && prev.wx.key) !== (s.wx && s.wx.key)) api.emit('state', s);
    },

    /* ---- data from the engine ---- */
    meta() {
      return api.json(`({soils:DATA.soils,soilLabels:DATA.soil_labels,texture:DATA.texture,tills:TILL_LABELS,crops:Object.keys(CROPS).map(function(k){return[k,CROPS[k].label]}),
        cropGroups:window.CROP_GROUPS?CROP_GROUPS.map(function(g){return[g[0],g[1].filter(function(k){return CROPS[k]}).map(function(k){return[k,CROPS[k].label]})]}):null,
        methods:METHODS.map(function(m){return[m.k,m.label]}),mulches:MULCHES.map(function(m){return[m.k,m.label]}),
        scenes:SCENES.map(function(s){return[s.id,s.label,s.title||'']}),
        presets:[].map.call(document.querySelectorAll('#guiPreset option'),function(o){return[o.value,o.textContent]}),
        years:[].map.call(document.querySelectorAll('#dssYear option'),function(o){return[o.value,o.textContent]}),
        defaults:state,NYR:NYR,DPY:DPY})`);
    },
    day() {
      return api.json(`(function(){var sim=seasonSim(true),rows=dssRows(sim),adv=dssAdvice(sim,rows),k=fclock.kd(),r0=rows[0],nx=rows.slice(1),yt=yearTable(sim)[yearOf(k)]||{},dp=window.dayPlan?window.dayPlan(Math.floor(k)):null;
        if(dp){r0=Object.assign({},r0,{rain:dp.rain,evap:dp.evap,irr:dp.irr,tr:dp.tr,dr:dp.dr});}
        return{date:fmtDate(dateOfK(k)),like:1980+yearOf(k),mode:dss.mode,N:dss.ahead,head:adv.head,text:adv.text,tone:adv.tone,crop:dp?dp.crop:cropShown(sim,k),rd:dp?dp.rd:sim.rd[k],f:dp?dp.f:r0.f,fT:sim.fTrigRaw,
        rain:r0.rain,evap:r0.evap,irr:r0.irr,tr:r0.tr,dr:r0.dr,fc:(window.WXD&&WXD.on&&WXD.src==='online'&&WXD.fcStart!=null&&Math.abs(Date.UTC(dateOfK(k).getUTCFullYear(),dateOfK(k).getUTCMonth(),dateOfK(k).getUTCDate())-WXD.fcStart)<17*864e5)?1:0,next:dp?dp.next:{rain:sumKey(nx,'rain'),irr:sumKey(nx,'irr'),evap:sumKey(nx,'evap'),tr:sumKey(nx,'tr'),dr:sumKey(nx,'dr')},year:yt}})()`);
    },
    season() {
      return api.json(`(function(){var r=seasonSim(true);var f=function(a){return a?Array.prototype.slice.call(a):[]};
        return{yI:f(r.yI),yD:f(r.yD),yRain:f(r.yRain),yE:f(r.yE),yT:f(r.yT),yR:f(r.yR),meanIrr:r.meanIrr,meanDrain:r.meanDrain,cal0:CAL0}})()`);
    },
    // the day by day water of the twenty seasons, for the scientific figure of the Charts tab
    seasonDaily() {
      return api.json(`(function(){var r=seasonSim(true),n=NYR*DPY,a=AWC[state.soil]*DZ,k=24,o={rain:[],irr:[],drain:[],E:[],T:[],cover:[],wf:[]};var q=function(v){return Math.round(v*100)/100};
        for(var d=0;d<n;d++){o.rain.push(q(r.rain[d]));o.irr.push(q(r.irr[d]));o.drain.push(q(r.drain[d]));o.E.push(q(r.dE[d]));o.T.push(q(r.dT[d]));o.cover.push(q(r.cover[d]));var s=r.s[d],t=0;for(var i=0;i<k;i++)t+=s[i];o.wf.push(Math.round(1000*t/(k*a))/1000)}
        var y=(typeof dss!=='undefined'&&dss.ay0!=null)?dss.ay0:NYR-1;o.sel=Math.max(0,Math.min(NYR-1,y));o.cal0=CAL0;o.nyr=NYR;o.dpy=DPY;o.trig=r.fTrig;o.proj=(window.projPlan&&window.projN&&window.projN())?{n:window.projN(),F:window.projPlan(window.projN()),note:window.projNote()}:null;return o})()`);
    },
    design(scene) {
      const fn = { sid: 'sidRun', drip: 'drRun', spr: 'spRun' }[scene]; if (!fn) return null;
      return api.json(`(function(){var R=${fn}();var o={};for(var k in R){if(typeof R[k]==='number'&&isFinite(R[k]))o[k]=R[k];else if(typeof R[k]==='string')o[k]=R[k]}return o})()`);
    },
    optimiseSurface() { return api.ev('(function(){try{sidApply(SIDOPT.best.d);return true}catch(e){return false}})()'); },

    /* ---- start-up ---- */
    start() {
      return new Promise(res => {
        let t0 = Date.now(), doneAt = 0; const iv = setInterval(() => {
          try {
            const w = frame.contentWindow;
            if (w && w.document.getElementById('profileCanvas') && w.eval("typeof SCENES!=='undefined'&&typeof state!=='undefined'&&typeof switchScene==='function'&&typeof DATA!=='undefined'")) {
              clearInterval(iv); api.win = w; api.ready = true;
              api.defaults = JSON.parse(w.eval('JSON.stringify(state)')); api.setFit('window');
              // visit the three design scenes once so their section headings become layer sub-nodes
              const keep = w.eval('currentScene.id'), sw = id => { try { w.eval("switchScene(SCENES.find(function(s){return s.id==='" + id + "'})); try{currentScene.draw&&currentScene.draw();if(currentScene.id==='sid')currentScene.draw()}catch(e){}"); } catch (e) {} };
              /* The headings of the three design layers do not change between starts, so after the first start they are kept and the three drawings (about a second and a half of work at every start) are not repeated. */
              const verK = 'swafl.secs.' + ((new URL(frame.src, location.href)).searchParams.get('v') || '0'); let cached = null; try { cached = JSON.parse(localStorage.getItem(verK) || 'null'); } catch (e) {} if (!cached && verK === 'swafl.secs.' + SEC0.v) cached = SEC0.d;   /* the headings of this engine version ship with the program, so the first start is as fast as the next ones */
              const fin = () => setTimeout(() => { const t = new Date(), p = n => String(n).padStart(2, '0'); api.setDate(t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate())); api.ev('dssHold()'); api.poll(true); res(true); /* the crop calendar that the design layers show is worked out when the program is idle, so that opening a layer the first time does not wait for it */ const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 1500)); idle(() => { try { w.eval('typeof plantAdvice==="function"&&plantAdvice()'); } catch (e) {} }); }, cached ? 0 : 300);
              if (cached && cached.sid && cached.drip && cached.spr) { try { w.eval('window.__SEC=Object.assign(window.__SEC||{},' + JSON.stringify(cached) + ')'); fin(); return; } catch (e) { cached = null; } }
              const seq = ['sid', 'drip', 'spr', keep]; let i = 0;
              (function step() { sw(seq[i]); i++; if (i < seq.length) setTimeout(step, 20); else { try { const sc = JSON.parse(w.eval('JSON.stringify(window.__SEC||{})')); if (sc.sid && sc.drip && sc.spr) { for (const k in localStorage) if (k.indexOf('swafl.secs.') === 0 && k !== verK) localStorage.removeItem(k); localStorage.setItem(verK, JSON.stringify({ sid: sc.sid, drip: sc.drip, spr: sc.spr })); } } catch (e) {} fin(); } })();
            } else if (w && w.document && w.document.readyState === 'complete' && frame.getAttribute('src') && frame.getAttribute('src') !== 'about:blank' && (doneAt = doneAt || Date.now()) && Date.now() - doneAt > 8000) { clearInterval(iv); res(false); /* the page finished loading but the engine is missing: a script failed */ } else if (!frame.getAttribute('src')) { t0 = Date.now(); /* the engine has not been told to start yet (the licence window is open): the clock does not run */ } else if (Date.now() - t0 > 150000) { clearInterval(iv); res(false); }
          } catch (e) { /* not loaded yet; but a window that cannot be read for 20 s is a failed load (an error page), so the start gives up early and is tried again */ if (frame.getAttribute('src') && Date.now() - t0 > 20000) { clearInterval(iv); res(false); } }
        }, 150);
      });
    }
  };
  Guard.every(() => { if (!document.hidden) api.poll(false); }, 900, "bridge116");
  /* The picture of the engine is not drawn while something covers it (the Daisy workbench, a window, a menu) or the program is in the background:
     it was redrawn sixty times a second behind them, a third of the processor taken from the windows the person is working in. */
  const frameHit = () => { try { const fr = frame; if (!api.win) return; const r = fr.getBoundingClientRect(); let cov = document.hidden || r.width < 4 || r.height < 4; if (!cov) { const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); cov = !!e && e !== fr && !fr.contains(e); } if (api.win.__covered !== cov) api.win.__covered = cov; } catch (e) { } };
  Guard.every(frameHit, 300, "bridgeCover"); document.addEventListener('visibilitychange', frameHit);
  // what the person does in the program (not only in the picture) counts as activity, so the picture is drawn at full speed while settings change
  const act = () => { try { if (api.win) api.win.__lastInput = api.win.performance.now(); } catch (e) { } };
  ['pointerdown', 'input', 'change', 'keydown', 'wheel'].forEach(ev => document.addEventListener(ev, act, { capture: true, passive: true }));
  return api;
})();

/* a click anywhere in the program wakes the picture: it was drawn only every 0.3 to 0.6 s while the window around it had the focus, which made a layer appear late */
document.addEventListener('pointerdown', () => { try { const w = document.getElementById('engine').contentWindow; w.__wake && w.__wake(); } catch (e) {} }, true);
document.addEventListener('keydown', () => { try { const w = document.getElementById('engine').contentWindow; w.__wake && w.__wake(); } catch (e) {} }, true);
