
    (function () {
      const TOTAL_SLIDES = 18;
      let currentSlide = 1;
      let currentTheme = 'light';

      const SLIDE_META = [
        { title: 'Hero & 4-State Intelligence Map', note: 'Lead with "bankable, year-round industrial fuel." Click Punjab/Haryana/UP/MP on the SVG map to show the 19.7 Mt ex-situ pool and phased rollout.' },
        { title: 'The Problem (Verified 2026 Data)', note: 'Highlight the 15-day harvest-to-wheat asymmetry. Cite CEEW Sept 2025 (15–25% storage collapse) and Outlook Business Dec 2026 (+34% YoY Punjab fires).' },
        { title: 'Why Existing Solutions Fail', note: 'Explain the mechanism: CHC capital is subsidized, but avg 1.9-acre plots cannot justify baler dispatch; bio-decomposers take 20–25 days in field conditions.' },
        { title: 'Our Solution & Grade Simulator', note: 'Emphasize the Gold Box: StrawSetu takes farm-gate possession. Adjust the acreage & moisture sliders live to show ₹2,420/t blended realization and farmer savings.' },
        { title: '4-Layer AI & IoT Operating System', note: 'Click through Stages 1–4. Highlight 72-hr offline edge-logging fallback for rural 4G outages and the NBFC Collateral Health Score API.' },
        { title: 'Live IoT Hub Digital Twin', note: 'Showstopper demo! Click 45°C Alert, 60°C Vent, and 90°C Fire presets, then toggle 4G Outage to prove rural resilience and live NBFC LTV scoring.' },
        { title: 'Online Benchmarks & Inspiration', note: 'Show judges we studied BiofuelCircle, PRESPL, Takachar, and Godaam/Fasal — adopting their best mechanics while owning the farm-gate + telemetry-credit wedge.' },
        { title: 'Asset-Light Partnership Stack', note: 'PACs = trust, CHCs = balers, FPOs = aggregation, Buyers+NBFC = demand & 65% LTV credit. Lean ops = 1 seasonal lead per 500 acres.' },
        { title: '2026 Subsidies & Land Strategy', note: 'Name exact schemes: DA&FW CRM 80% CHC (up to ₹30L) & NABARD SPV 65% (up to ₹1.50 Cr, PIB Mar 2026). Disclose back-ended bridge & PB/HR first sequencing.' },
        { title: 'Market Opportunity & Funnel', note: 'Zero denominator confusion: ~75–90+ Mt total pool → 19.7 Mt ex-situ SAM (₹4,770 Cr) → Y5–6 25% SAM (4.93 Mt / ₹1,192 Cr) vs Y1 Pilot (12,500 t / ₹3.03 Cr).' },
        { title: 'Year-Round Asset Utilization', note: 'Explain why paddy is ₹0 (zero alternative value, burned) while wheat turi is a paid service (has fodder value). IoT kits earn ₹41,250/mo vs ₹3,500/mo rental.' },
        { title: 'Business & Revenue Model (84/16)', note: 'Y3+ steady-state mix: 84% B2B, 14% Hub/Off-season storage, 2% IoT kit rental. Carbon is strictly off-P&L upside bonus.' },
        { title: 'Interactive COGS & CHC Simulator', note: 'Toggle between Baseline (₹2,200/t, 9.1% GM) and 80% CRM CHC (₹2,008/t, 17.0% GM, ₹51.5L GP). Check the 50% storage box to show ₹79.6L GP.' },
        { title: 'Pilot P&L, WC & Seed Ask', note: 'Audit-corrected math: CHC subsidy flips Pilot EBITDA from -₹8.5L to +₹15.5L (B2B) or +₹43.6L (w/ storage). Net Seed Ask ₹2.34 Cr (or ₹1.5–2 Cr if leasing kits).' },
        { title: '4-State GTM & 5-Year Ramp', note: 'Toggle Revenue (₹ Cr) vs Volume (kt/Mt). Reconciles Y1 Pilot (₹3.03 Cr) cleanly to Y5–6 Steady State (₹1,192 Cr B2B).' },
        { title: 'Competitive Advantage Matrix', note: 'Highlight the Working Capital row: 65% LTV NBFC telemetry credit line is our true defensible moat over rental apps and informal aggregators.' },
        { title: '6-Shield Risk Matrix & Team', note: 'Owns all 6 operational risks (rain, CHC breakdown, fire, yard access, farmer dispute, thin margin) with honest Ready / In Build / Pilot SOP tags.' },
        { title: 'Climate Impact & Reconciled Close', note: 'Close on the two-horizon summary and 4–5 Mt CO₂e / Delhi-NCR PM2.5 impact. Offer to jump back to Slide 6 Live IoT Twin for Q&A.' }
      ];

      // ---------- 1. NAVIGATION ----------
      const dockDots = document.getElementById('dock-dots');
      const gridItems = document.getElementById('grid-items');

      SLIDE_META.forEach((m, idx) => {
        const num = idx + 1;
        // Dock dot
        const dot = document.createElement('button');
        dot.title = `${String(num).padStart(2, '0')}. ${m.title}`;
        dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-gold-400 transition-all';
        dot.dataset.slide = num;
        dot.addEventListener('click', () => goToSlide(num));
        dockDots.appendChild(dot);

        // Grid item
        const card = document.createElement('button');
        card.className = 'text-left p-3 rounded-xl bg-navy-800 hover:bg-navy-700 border border-slate-700 hover:border-gold-400 transition';
        card.innerHTML = `<div class="font-mono text-xs font-bold text-gold-400">${String(num).padStart(2, '0')}</div><div class="text-xs font-semibold text-white mt-1 line-clamp-2">${m.title}</div>`;
        card.addEventListener('click', () => {
          goToSlide(num);
          document.getElementById('grid-modal').classList.add('hidden');
        });
        gridItems.appendChild(card);
      });

      function goToSlide(n) {
        if (n < 1) n = 1;
        if (n > TOTAL_SLIDES) n = TOTAL_SLIDES;
        currentSlide = n;

        document.querySelectorAll('.slide').forEach((s) => s.classList.remove('active'));
        document.getElementById('slide-' + n).classList.add('active');

        const pad = String(n).padStart(2, '0');
        document.getElementById('slide-counter').textContent = `${pad} / ${TOTAL_SLIDES}`;
        document.getElementById('slide-title-chip').textContent = SLIDE_META[n - 1].title;
        document.getElementById('progress-bar').style.width = `${(n / TOTAL_SLIDES) * 100}%`;

        // Update dots
        dockDots.querySelectorAll('button').forEach((b) => {
          const isAct = Number(b.dataset.slide) === n;
          b.className = isAct
            ? 'w-6 h-2.5 rounded-full bg-gold-400 transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-gold-400/70 transition-all';
        });

        // Update notes drawer
        document.getElementById('notes-slide-heading').textContent = `Slide ${pad} — ${SLIDE_META[n - 1].title}`;
        document.getElementById('notes-body').innerHTML = `<p>${SLIDE_META[n - 1].note}</p>`;

        // Ensure Chart.js resizes cleanly on active slide
        setTimeout(() => {
          Object.values(charts).forEach((c) => c && c.resize());
        }, 60);

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.getElementById('dock-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
      document.getElementById('dock-next').addEventListener('click', () => goToSlide(currentSlide + 1));
      document.getElementById('btn-jump-s13').addEventListener('click', () => goToSlide(13));
      document.getElementById('btn-launch-twin').addEventListener('click', () => goToSlide(6));
      document.getElementById('btn-close-pdf').addEventListener('click', () => window.print());
      document.getElementById('btn-print').addEventListener('click', () => window.print());

      // Modals & Keyboard
      document.getElementById('btn-grid').addEventListener('click', () => document.getElementById('grid-modal').classList.toggle('hidden'));
      document.getElementById('close-grid').addEventListener('click', () => document.getElementById('grid-modal').classList.add('hidden'));
      document.getElementById('btn-notes').addEventListener('click', () => document.getElementById('notes-drawer').classList.toggle('hidden'));
      document.getElementById('close-notes').addEventListener('click', () => document.getElementById('notes-drawer').classList.add('hidden'));

      document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
        else if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
        else if (e.key.toLowerCase() === 'g') document.getElementById('grid-modal').classList.toggle('hidden');
        else if (e.key.toLowerCase() === 'n') document.getElementById('notes-drawer').classList.toggle('hidden');
        else if (e.key === 'Escape') {
          document.getElementById('grid-modal').classList.add('hidden');
          document.getElementById('notes-drawer').classList.add('hidden');
        }
      });

      // ---------- 2. 7-MIN PITCH TIMER ----------
      let timerSec = 420;
      let timerInt = null;
      const timerDisplay = document.getElementById('timer-display');
      const btnTimer = document.getElementById('btn-timer');

      function renderTimer() {
        const m = String(Math.floor(timerSec / 60)).padStart(2, '0');
        const s = String(timerSec % 60).padStart(2, '0');
        timerDisplay.textContent = `${m}:${s}`;
        btnTimer.classList.toggle('text-tele-crit', timerSec <= 60);
        btnTimer.classList.toggle('text-emerald-400', timerSec > 60);
      }

      btnTimer.addEventListener('click', () => {
        if (timerInt) {
          clearInterval(timerInt);
          timerInt = null;
        } else {
          timerInt = setInterval(() => {
            if (timerSec > 0) { timerSec--; renderTimer(); }
            else { clearInterval(timerInt); timerInt = null; }
          }, 1000);
        }
      });
      btnTimer.addEventListener('dblclick', () => {
        clearInterval(timerInt);
        timerInt = null;
        timerSec = 420;
        renderTimer();
      });

      // ---------- 3. INTERACTIVE #1: SLIDE 1 4-STATE MAP ----------
      const STATE_DATA = {
        PB: { name: 'Punjab (Y1 Launch Pilot)', tonnage: '10.6 Mt Ex-Situ', districts: 'Jalandhar, Ludhiana, Amritsar', subsidy: '80% CRM CHC + 65% NABARD SPV' },
        HR: { name: 'Haryana (Y2 Expansion)', tonnage: '2.7 Mt Ex-Situ', districts: 'Karnal, Kurukshetra, Sirsa', subsidy: '80% CRM CHC + State Bio-Energy' },
        UP: { name: 'Uttar Pradesh (Y3 Scale)', tonnage: '3.9 Mt Ex-Situ', districts: 'Sitapur, Gorakhpur, Ballia', subsidy: '80% CRM CHC + UP Bioenergy Policy' },
        MP: { name: 'Madhya Pradesh (Y4 Scale)', tonnage: '2.5 Mt Ex-Situ', districts: 'Narmadapuram, Sheopur', subsidy: 'NABARD 65% SPV (Verify State CRM)' }
      };

      document.querySelectorAll('.map-state').forEach((el) => {
        el.addEventListener('click', () => {
          const code = el.dataset.state;
          document.querySelectorAll('.map-state').forEach((p) => {
            const isSel = p.dataset.state === code;
            p.setAttribute('fill', isSel ? '#D4A843' : '#1B325E');
            p.setAttribute('stroke', isSel ? '#0B162C' : '#94A3B8');
            p.setAttribute('stroke-width', isSel ? '2.5' : '1.8');
          });
          const d = STATE_DATA[code];
          document.getElementById('intel-name').textContent = d.name;
          document.getElementById('intel-tonnage').textContent = d.tonnage;
          document.getElementById('intel-districts').textContent = d.districts;
          document.getElementById('intel-subsidy').textContent = d.subsidy;
        });
      });

      // ---------- 4. INTERACTIVE #2: SLIDE 4 GRADE & FARMER CALCULATOR ----------
      const calcAcres = document.getElementById('calc-acres');
      const calcPrem = document.getElementById('calc-prem');
      const calcBoil = document.getElementById('calc-boil');

      function updateGradeCalc() {
        const ac = Number(calcAcres.value);
        const tonnes = ac * 2.5;
        let prem = Number(calcPrem.value);
        let boil = Number(calcBoil.value);
        if (prem + boil > 100) {
          boil = 100 - prem;
          calcBoil.value = boil;
        }
        const wet = 100 - prem - boil;

        document.getElementById('calc-acres-val').textContent = `${ac} acres (${tonnes.toFixed(1)} t)`;
        document.getElementById('calc-prem-val').textContent = `${prem}%`;
        document.getElementById('calc-boil-val').textContent = `${boil}%`;
        document.getElementById('calc-wet-val').textContent = `${wet}%`;

        const savedLow = ac * 1.5;
        const savedHigh = ac * 3;
        document.getElementById('calc-saved').textContent =
          `₹${savedLow % 1 === 0 ? savedLow.toFixed(0) : savedLow.toFixed(1)}k – ₹${savedHigh.toFixed(0)}k`;

        const avgShare = (prem * 0.30 + boil * 0.25 + wet * 0.15) / 100;
        const carbLow = Math.round(tonnes * 300 * avgShare);
        const carbHigh = Math.round(tonnes * 600 * avgShare);
        document.getElementById('calc-carbon').textContent =
          `₹${carbLow.toLocaleString('en-IN')} – ₹${carbHigh.toLocaleString('en-IN')}`;

        const blended = Math.round((prem * 2700 + boil * 2420 + wet * 2100) / 100);
        document.getElementById('calc-blended').textContent = `₹${blended.toLocaleString('en-IN')}/t`;
      }

      calcAcres.addEventListener('input', updateGradeCalc);
      calcPrem.addEventListener('input', updateGradeCalc);
      calcBoil.addEventListener('input', updateGradeCalc);

      // ---------- 5. INTERACTIVE: SLIDE 5 4-LAYER AI & IOT ARCHITECTURE ----------
      const LAYERS = {
        1: {
          badge: 'STAGE 01 • SATELLITE GIS & DISPATCH AI',
          title: 'Sentinel-2 NDVI Maturity & Contiguous 50-Acre Clustering',
          desc: 'Combines Sentinel-2 NDVI crop-maturity indices with hyperlocal weather APIs to predict harvest readiness 10 days ahead. Automatically clusters fragmented 1.9-acre farms into contiguous 50-acre CHC baling blocks via WhatsApp slot booking — eliminating deadhead baler travel.',
          specs: ['• 10-day harvest lead-time forecast', '• 50-acre contiguous CHC blocks', '• WhatsApp ₹0 farmer slot lock']
        },
        2: {
          badge: 'STAGE 02 • EDGE IOT DEEP-STACK TELEMETRY',
          title: 'Solar-Powered LoRaWAN Probes with 72-Hr Offline Edge Logging',
          desc: 'Each kit deploys 4 deep-stack temperature & moisture probes covering 250–300 tonnes of baled straw. Designed for rural connectivity: LoRaWAN + 4G backhaul with local flash buffering ensures zero data loss during cellular outages.',
          specs: ['• 1 kit = 4 probes + solar gateway', '• Covers 250–300 t (~₹3,500/kit/mo)', '• 72-hr offline edge-logging fallback']
        },
        3: {
          badge: 'STAGE 03 • PREDICTIVE AI FIRE & SPOILAGE ENGINE',
          title: '3-Tier Thermal Escalation Protocol (45°C / 60°C / 90°C)',
          desc: 'Time-series anomaly detection flags internal microbial heating days before smoke appears. Automated WhatsApp SOPs dispatch hub crews at 45°C (inspect), 60°C (vent & turn stack), and 90°C (extinguish & isolate) — cutting losses from 15–25% to <4%.',
          specs: ['• 45°C Alert → 60°C Vent → 90°C Extinguish', '• <4% target spoilage vs 15–25% CEEW', '• Telemetry-verified fire insurance']
        },
        4: {
          badge: 'STAGE 04 • AI DIGITAL TWIN & NBFC COLLATERAL API',
          title: 'Real-Time Collateral Health Score Unlocking 65% LTV Credit',
          desc: 'Transforms physical straw stacks into bankable working-capital collateral. Partner NBFCs query StrawSetu’s live API for stack moisture grade, thermal risk score (0–100), and weighbridge receipts to extend 65% LTV inventory financing.',
          specs: ['• 0–100 live Collateral Health Score', '• 65% LTV NBFC inventory credit line', '• Digital moisture cert for factory gate']
        }
      };

      document.querySelectorAll('.layer-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.layer;
          document.querySelectorAll('.layer-btn').forEach((b) => {
            const act = b.dataset.layer === id;
            b.className = act
              ? 'layer-btn text-left rounded-xl p-4 border-2 border-gold-500 bg-navy-900 text-white shadow-md transition'
              : 'layer-btn text-left rounded-xl p-4 exec-subtle hover:border-gold-500/60 transition';
          });
          const d = LAYERS[id];
          document.getElementById('layer-badge').textContent = d.badge;
          document.getElementById('layer-title').textContent = d.title;
          document.getElementById('layer-desc').textContent = d.desc;
          document.getElementById('layer-spec-1').textContent = d.specs[0];
          document.getElementById('layer-spec-2').textContent = d.specs[1];
          document.getElementById('layer-spec-3').textContent = d.specs[2];
        });
      });

      // ---------- 6. INTERACTIVE #3: SLIDE 6 LIVE IOT HUB DIGITAL TWIN ----------
      const twinTemp = document.getElementById('twin-temp');
      const twinMoist = document.getElementById('twin-moist');
      const twinConnBtn = document.getElementById('twin-conn-toggle');
      let twinOffline = false;

      function updateTwin() {
        const temp = Number(twinTemp.value);
        const moist = Number(twinMoist.value);

        document.getElementById('twin-temp-val').textContent = `${temp}°C`;
        document.getElementById('twin-moist-val').textContent = `${moist}%`;

        // Determine moisture grade
        let gradeLabel = 'Premium Dry';
        if (moist > 20) gradeLabel = 'Wet-Bale Risk';
        else if (moist > 16) gradeLabel = 'Boiler Grade';

        // Determine thermal escalation tier
        let statusText = 'STATUS: OPTIMAL — BANKABLE COLLATERAL';
        let sopText = 'No intervention required. Continuous 15-min LoRaWAN telemetry active.';
        let bannerCls = 'rounded-xl p-4 border bg-tele-safe/15 border-tele-safe/50 flex items-center justify-between gap-3';
        let statusCls = 'font-mono text-xs font-extrabold uppercase text-tele-safe';
        let tagCls = 'font-mono text-xs font-bold px-3 py-1 rounded-lg bg-tele-safe text-navy-950 whitespace-nowrap';
        let tempCls = 'font-mono font-extrabold text-base text-tele-safe';
        let hexColor = '#10B981';

        if (temp >= 90) {
          statusText = 'CRITICAL 90°C — EXTINGUISH & ISOLATE PROTOCOL';
          sopText = 'Immediate stack breach & water-mist suppression dispatched; insurance telemetry snapshot locked.';
          bannerCls = 'rounded-xl p-4 border bg-tele-crit/20 border-tele-crit flex items-center justify-between gap-3 pulse-crit';
          statusCls = 'font-mono text-xs font-extrabold uppercase text-tele-crit';
          tagCls = 'font-mono text-xs font-bold px-3 py-1 rounded-lg bg-tele-crit text-white whitespace-nowrap';
          tempCls = 'font-mono font-extrabold text-base text-tele-crit';
          hexColor = '#EF4444';
        } else if (temp >= 60) {
          statusText = 'WARNING 60°C — VENT & TURN STACK SOP';
          sopText = 'WhatsApp crew dispatch triggered: unseal breathable tarp & turn Core Zone B within 2 hours.';
          bannerCls = 'rounded-xl p-4 border bg-tele-warn/20 border-tele-warn flex items-center justify-between gap-3';
          statusCls = 'font-mono text-xs font-extrabold uppercase text-tele-warn';
          tagCls = 'font-mono text-xs font-bold px-3 py-1 rounded-lg bg-tele-warn text-navy-950 whitespace-nowrap';
          tempCls = 'font-mono font-extrabold text-base text-tele-warn';
          hexColor = '#F59E0B';
        } else if (temp >= 45 || moist > 20) {
          statusText = 'ADVISORY 45°C / HIGH RH — EARLY VENTING ALERT';
          sopText = 'Automated WhatsApp advisory sent to Hub-01 supervisor for probe verification & airflow venting.';
          bannerCls = 'rounded-xl p-4 border bg-gold-500/20 border-gold-500 flex items-center justify-between gap-3';
          statusCls = 'font-mono text-xs font-extrabold uppercase text-gold-400';
          tagCls = 'font-mono text-xs font-bold px-3 py-1 rounded-lg bg-gold-500 text-navy-950 whitespace-nowrap';
          tempCls = 'font-mono font-extrabold text-base text-gold-400';
          hexColor = '#D4A843';
        }

        document.getElementById('twin-temp-val').className = tempCls;
        document.getElementById('twin-banner').className = bannerCls;
        document.getElementById('twin-status-label').className = statusCls;
        document.getElementById('twin-status-label').textContent = statusText;
        document.getElementById('twin-sop-text').textContent = sopText;
        document.getElementById('twin-grade-tag').className = tagCls;
        document.getElementById('twin-grade-tag').textContent = gradeLabel;

        // 4-zone heatmap temperatures & colors
        const zTemps = [Math.max(22, temp - 2), temp, Math.max(22, temp - 3), Math.max(22, temp - 1)];
        ['1', '2', '3', '4'].forEach((idx, i) => {
          const zt = zTemps[i];
          const zCol = zt >= 90 ? '#EF4444' : zt >= 60 ? '#F59E0B' : zt >= 45 ? '#D4A843' : '#10B981';
          document.getElementById('hm-z' + idx).setAttribute('fill', zCol);
          document.getElementById('hm-t' + idx).textContent = `${zt}°C`;
        });

        // NBFC Collateral Health Score (0-100) & Projected Spoilage
        const tempPenalty = Math.max(0, temp - 38) * 1.35;
        const moistPenalty = Math.max(0, moist - 15) * 2.2;
        const score = Math.max(12, Math.min(99, Math.round(98 - tempPenalty - moistPenalty)));
        const projSpoil = Math.min(24.5, Math.max(1.8, 2.0 + Math.max(0, temp - 38) * 0.28 + Math.max(0, moist - 15) * 0.65)).toFixed(1);

        const scoreBar = document.getElementById('twin-score-bar');
        const scoreNum = document.getElementById('twin-score-num');
        const ltvEl = document.getElementById('twin-ltv');

        scoreNum.textContent = `${score} / 100`;
        scoreBar.style.width = `${score}%`;
        scoreBar.style.backgroundColor = hexColor;
        scoreNum.style.color = hexColor;

        if (score >= 75) {
          ltvEl.textContent = '65% LTV Approved';
          ltvEl.className = 'font-mono font-bold text-tele-safe';
        } else if (score >= 50) {
          ltvEl.textContent = '50% LTV — Watchlist';
          ltvEl.className = 'font-mono font-bold text-tele-warn';
        } else {
          ltvEl.textContent = 'Credit Freeze — Action Req.';
          ltvEl.className = 'font-mono font-bold text-tele-crit';
        }
        document.getElementById('twin-spoilage').textContent = `${projSpoil}% (vs 15–25%)`;

        // WhatsApp alert preview
        const connPrefix = twinOffline ? '[EDGE BUFFERED • SYNC ON 4G] ' : '';
        const alertTag = temp >= 90 ? '[CRIT 90°C]' : temp >= 60 ? '[VENT 60°C]' : temp >= 45 ? '[ALERT 45°C]' : '[OK]';
        document.getElementById('twin-wa-time').textContent = twinOffline ? 'OFFLINE EDGE LOGGING' : 'LIVE TELEMETRY';
        document.getElementById('twin-wa-msg').textContent =
          `${connPrefix}${alertTag} Hub-01 Jalandhar: Core ${temp}°C, RH ${moist}% (${gradeLabel}). Collateral Score ${score}/100. ${sopText}`;
      }

      twinTemp.addEventListener('input', updateTwin);
      twinMoist.addEventListener('input', updateTwin);

      twinConnBtn.addEventListener('click', () => {
        twinOffline = !twinOffline;
        const sub = document.getElementById('twin-conn-sub');
        if (twinOffline) {
          twinConnBtn.textContent = 'Restore 4G Link';
          sub.textContent = '4G Down — Local 72-Hr Edge Flash Logging Active';
          sub.className = 'text-[11px] font-mono text-tele-warn';
        } else {
          twinConnBtn.textContent = 'Simulate 4G Outage';
          sub.textContent = '4G + LoRaWAN Cloud Sync Active';
          sub.className = 'text-[11px] font-mono text-tele-safe';
        }
        updateTwin();
      });

      document.querySelectorAll('.twin-preset').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.preset;
          if (p === 'normal') { twinTemp.value = 34; twinMoist.value = 14; }
          else if (p === 'warn45') { twinTemp.value = 47; twinMoist.value = 19; }
          else if (p === 'vent60') { twinTemp.value = 64; twinMoist.value = 23; }
          else if (p === 'fire90') { twinTemp.value = 92; twinMoist.value = 26; }
          updateTwin();
        });
      });

      // ---------- 7. INTERACTIVE #4: SLIDE 13 CHC SUBSIDY COGS SIMULATOR (11-BAR VERTICAL + ACTIVE SENSORS) ----------
      const SUB_MODES = {
        baseline: { label: 'Baseline (No Subsidy)', baling: 400, hub: 300 },
        partner:  { label: 'Partner CHC (-30%)',    baling: 280, hub: 300 },
        crm80:    { label: '80% CRM CHC (Base)',    baling: 208, hub: 300 },
        stacked:  { label: 'Stacked CRM + NABARD',  baling: 208, hub: 222 }
      };
      let activeSub = 'crm80';
      let addStorageRev = false;
      const spoilSlider = document.getElementById('s13-spoil-slider');
      const revBtnB2B = document.getElementById('rev-btn-b2b');
      const revBtnStor = document.getElementById('rev-btn-stor');

      // Custom Chart.js plugin to draw crisp ₹/t & % margin labels directly above/below every bar
      const s13BarLabelsPlugin = {
        id: 's13BarLabels',
        afterDatasetsDraw(chart) {
          const { ctx } = chart;
          const meta = chart.getDatasetMeta(0);
          const data = chart.data.datasets[0].data;
          const labelsMeta = chart.$barAnnotations || [];
          const textColor = currentTheme === 'dark' ? '#F8FAFC' : '#0B162C';

          ctx.save();
          ctx.textAlign = 'center';
          meta.data.forEach((bar, i) => {
            const val = data[i];
            const isNeg = val < 0;
            const yPos = isNeg ? bar.y + 13 : bar.y - 6;
            const isProfitBar = i === 9 || i === 10;

            ctx.font = isProfitBar
              ? '700 11px "JetBrains Mono", monospace'
              : '600 10px "JetBrains Mono", monospace';
            ctx.fillStyle = isProfitBar
              ? (i === 10 && isNeg ? '#dc2626' : (i === 9 ? '#059669' : '#0d9488'))
              : textColor;
            if (currentTheme === 'dark' && isProfitBar) {
              ctx.fillStyle = i === 10 && isNeg ? '#f87171' : (i === 9 ? '#34d399' : '#2dd4bf');
            }

            const topLine = labelsMeta[i] ? labelsMeta[i].line1 : `₹${val}`;
            ctx.fillText(topLine, bar.x, yPos);

            if (labelsMeta[i] && labelsMeta[i].line2) {
              ctx.font = '700 9.5px "JetBrains Mono", monospace';
              ctx.fillText(labelsMeta[i].line2, bar.x, isNeg ? yPos + 12 : yPos - 13);
            }
          });
          ctx.restore();
        }
      };

      function updateSubSim() {
        const m = SUB_MODES[activeSub];
        const spoilPct = Number(spoilSlider.value);
        const extraSpoilCost = Math.round(Math.max(0, spoilPct - 4) * 24.20);
        const wcSpoilBar = 600 + extraSpoilCost;
        const rev = addStorageRev ? 2645 : 2420;
        const opex = 288; // ₹36.0 L / 12,500 t

        const directCogs = m.baling + 350 + m.hub + 150 + 250 + 150 + wcSpoilBar;
        const totalExp = directCogs + opex;
        const gp = rev - directCogs;
        const gpPct = ((gp / rev) * 100).toFixed(1);
        const np = gp - opex;
        const npPct = ((np / rev) * 100).toFixed(1);

        const y1WcLakhs = ((directCogs * 12500) / 100000).toFixed(1);
        const y1GpLakhs = ((gp * 12500) / 100000).toFixed(1);
        const y1NpLakhs = ((np * 12500) / 100000).toFixed(1);

        // Update Sensor 1: Total Expenses
        document.getElementById('s13-tot-exp').textContent = `₹${totalExp.toLocaleString('en-IN')}/t`;
        document.getElementById('s13-wc-sub').textContent = `COGS ₹${directCogs.toLocaleString('en-IN')} + OpEx ₹288 • WC ₹${y1WcLakhs} L`;

        // Update Sensor 2: Gross Profit
        document.getElementById('s13-gp').textContent = `₹${gp.toLocaleString('en-IN')}/t (${gpPct}%)`;
        document.getElementById('s13-y1gp').textContent = `Y1 Pilot GP: ₹${y1GpLakhs} L`;

        // Update Sensor 3: Net Profit (EBITDA) — switches to Red if negative
        const isLoss = np < 0;
        const npSign = np >= 0 ? '+' : '-';
        const npAbs = Math.abs(np).toLocaleString('en-IN');
        const y1NpAbs = Math.abs(Number(y1NpLakhs)).toFixed(1);

        document.getElementById('s13-np').textContent = `${npSign}₹${npAbs}/t (${np >= 0 ? '+' : ''}${npPct}%)`;
        document.getElementById('s13-y1np').textContent = `Y1 Pilot EBITDA: ${npSign}₹${y1NpAbs} L`;

        const npCard = document.getElementById('card-np-sensor');
        const npTitle = document.getElementById('s13-np-title');
        const npValEl = document.getElementById('s13-np');
        const npDot = document.getElementById('s13-np-dot');

        if (isLoss) {
          npCard.className = 'rounded-xl bg-red-500/10 border border-red-500/50 border-l-4 border-l-red-600 p-3';
          npTitle.className = 'text-[10px] font-mono font-bold uppercase text-red-600 dark:text-red-400';
          npValEl.className = 'font-mono text-xl sm:text-2xl font-extrabold text-red-600 dark:text-red-400 mt-0.5';
          npDot.className = 'w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse';
        } else {
          npCard.className = 'rounded-xl bg-teal-500/10 border border-teal-500/40 border-l-4 border-l-teal-600 p-3';
          npTitle.className = 'text-[10px] font-mono font-bold uppercase text-teal-600 dark:text-teal-400';
          npValEl.className = 'font-mono text-xl sm:text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-0.5';
          npDot.className = 'w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse';
        }

        // Update Sensor 4: IoT Shield Sensor + Slider Badge
        const spoilDot = document.getElementById('spoil-dot');
        const spoilBadge = document.getElementById('spoil-badge');
        const iotCard = document.getElementById('card-iot-sensor');
        const iotDot = document.getElementById('s13-iot-dot');
        const iotStatus = document.getElementById('s13-iot-status');
        const iotSaved = document.getElementById('s13-iot-saved');

        const maxPenalty = Math.round((15 - 4) * 24.20); // ₹266/t at 15%
        const savedVs15 = Math.max(0, maxPenalty - extraSpoilCost);

        if (spoilPct <= 4) {
          spoilDot.className = 'w-2 h-2 rounded-full bg-tele-safe animate-pulse';
          spoilBadge.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-tele-safe/15 text-tele-safe';
          spoilBadge.textContent = `${spoilPct}% OPTIMAL`;
          iotCard.className = 'rounded-xl bg-navy-900 text-white border border-tele-safe/50 border-l-4 border-l-tele-safe p-3';
          iotDot.className = 'w-2.5 h-2.5 rounded-full bg-tele-safe animate-pulse';
          iotStatus.className = 'font-mono text-lg sm:text-xl font-extrabold text-tele-safe mt-0.5';
          iotStatus.textContent = `${spoilPct}% (OPTIMAL)`;
          iotSaved.textContent = `Saved ₹${savedVs15}/t vs 15% stack`;
        } else if (spoilPct <= 9) {
          spoilDot.className = 'w-2 h-2 rounded-full bg-tele-warn animate-pulse';
          spoilBadge.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-tele-warn/15 text-tele-warn';
          spoilBadge.textContent = `${spoilPct}% WARNING`;
          iotCard.className = 'rounded-xl bg-navy-900 text-white border border-tele-warn/50 border-l-4 border-l-tele-warn p-3';
          iotDot.className = 'w-2.5 h-2.5 rounded-full bg-tele-warn animate-pulse';
          iotStatus.className = 'font-mono text-lg sm:text-xl font-extrabold text-tele-warn mt-0.5';
          iotStatus.textContent = `${spoilPct}% (WARNING)`;
          iotSaved.textContent = `+₹${extraSpoilCost}/t spoilage drag`;
        } else {
          spoilDot.className = 'w-2 h-2 rounded-full bg-tele-crit animate-pulse';
          spoilBadge.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-tele-crit/15 text-tele-crit';
          spoilBadge.textContent = `${spoilPct}% CRITICAL`;
          iotCard.className = 'rounded-xl bg-navy-900 text-white border border-tele-crit/60 border-l-4 border-l-tele-crit p-3';
          iotDot.className = 'w-2.5 h-2.5 rounded-full bg-tele-crit animate-pulse';
          iotStatus.className = 'font-mono text-lg sm:text-xl font-extrabold text-tele-crit mt-0.5';
          iotStatus.textContent = `${spoilPct}% (CRITICAL)`;
          iotSaved.textContent = `+₹${extraSpoilCost}/t unmonitored loss`;
        }

        // Update 11-Bar Vertical Chart
        if (charts.s13) {
          const barVals = [rev, m.baling, 350, m.hub, 150, 250, 150, wcSpoilBar, opex, gp, np];
          const barColors = [
            '#d97706', // 1. Revenue (Gold)
            '#e11d48', // 2. Baling (Coral Red)
            '#e11d48', // 3. Transport
            '#e11d48', // 4. Hub & Covers
            '#e11d48', // 5. IoT Sensors
            '#e11d48', // 6. Dispatch & WB
            '#e11d48', // 7. Platform Ops
            spoilPct > 4 ? '#f97316' : '#e11d48', // 8. WC & Spoilage (Amber when spiked)
            '#6366f1', // 9. Lean OpEx (Indigo Slate)
            '#10b981', // 10. GROSS PROFIT (Emerald)
            isLoss ? '#dc2626' : '#0d9488' // 11. NET PROFIT (Teal or Alert Red)
          ];

          charts.s13.data.datasets[0].data = barVals;
          charts.s13.data.datasets[0].backgroundColor = barColors;
          charts.s13.$barAnnotations = [
            { line1: `₹${rev}` },
            { line1: `₹${m.baling}` },
            { line1: '₹350' },
            { line1: `₹${m.hub}` },
            { line1: '₹150' },
            { line1: '₹250' },
            { line1: '₹150' },
            { line1: `₹${wcSpoilBar}` },
            { line1: '₹288' },
            { line1: `₹${gp}`, line2: `${gpPct}% GM` },
            { line1: `${npSign}₹${Math.abs(np)}`, line2: `${np >= 0 ? '+' : ''}${npPct}% NM` }
          ];
          charts.s13.options.scales.y.min = isLoss ? -350 : 0;
          charts.s13.options.scales.y.max = addStorageRev ? 3050 : 2850;
          charts.s13.update();
        }
      }

      document.querySelectorAll('.sub-tab').forEach((b) => {
        b.addEventListener('click', () => {
          activeSub = b.dataset.sub;
          document.querySelectorAll('.sub-tab').forEach((t) => {
            const act = t.dataset.sub === activeSub;
            t.className = act
              ? 'sub-tab px-3 py-2 rounded-xl text-left text-xs font-bold bg-navy-900 text-white border-2 border-gold-500 shadow transition'
              : 'sub-tab px-3 py-2 rounded-xl text-left text-xs font-semibold exec-subtle hover:border-gold-500/60 transition';
          });
          updateSubSim();
        });
      });

      spoilSlider.addEventListener('input', updateSubSim);

      revBtnB2B.addEventListener('click', () => {
        addStorageRev = false;
        revBtnB2B.className = 'px-3 py-1.5 rounded-lg bg-navy-900 text-white font-bold shadow transition';
        revBtnStor.className = 'px-3 py-1.5 rounded-lg text-sec hover:text-gold-600 transition';
        updateSubSim();
      });
      revBtnStor.addEventListener('click', () => {
        addStorageRev = true;
        revBtnStor.className = 'px-3 py-1.5 rounded-lg bg-navy-900 text-white font-bold shadow transition';
        revBtnB2B.className = 'px-3 py-1.5 rounded-lg text-sec hover:text-gold-600 transition';
        updateSubSim();
      });

      // ---------- 8. CHART.JS INSTANCES & THEME RE-COLORING ----------
      const charts = {};

      function getChartColors() {
        const dark = currentTheme === 'dark';
        return {
          grid: dark ? 'rgba(226,232,240,0.1)' : 'rgba(15,23,42,0.08)',
          text: dark ? '#CBD5E1' : '#475569'
        };
      }

      function initCharts() {
        const c = getChartColors();

        // Slide 2: 12-Month Harvest Glut vs Demand
        charts.s2 = new Chart(document.getElementById('chart-s2-glut'), {
          type: 'bar',
          data: {
            labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            datasets: [
              { label: 'Harvest Supply (Mt)', data: [0.79, 10.84, 7.49, 0.59, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: '#D4A843', borderRadius: 4 },
              { label: 'Constant Industrial Demand (1.64 Mt/mo)', type: 'line', data: Array(12).fill(1.64), borderColor: '#06B6D4', borderWidth: 2.5, pointRadius: 2, tension: 0 }
            ]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: c.text, font: { size: 11 } } } },
            scales: {
              x: { grid: { display: false }, ticks: { color: c.text } },
              y: { grid: { color: c.grid }, ticks: { color: c.text, callback: (v) => v + ' Mt' } }
            }
          }
        });

        // Slide 10: 4-State Biomass Pool to Pilot Funnel (Log Scale Horizontal Bar)
        charts.s10 = new Chart(document.getElementById('chart-s10-funnel'), {
          type: 'bar',
          data: {
            labels: ['4-State Total Pool (~75.2 Mt)', 'Ex-Situ SAM (19.7 Mt)', 'Y5–6 25% SAM (4.93 Mt)', 'Y1 PB Pilot (12.5 kt)'],
            datasets: [{
              label: 'Million Tonnes / Year',
              data: [75.2, 19.7, 4.93, 0.0125],
              backgroundColor: ['#475569', '#1B325E', '#D4A843', '#10B981'],
              borderRadius: 6
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (ctx) => ctx.raw < 0.1 ? `${(ctx.raw * 1000).toFixed(1)} kt/yr` : `${ctx.raw} Mt/yr`
                }
              }
            },
            scales: {
              x: {
                type: 'logarithmic',
                grid: { color: c.grid },
                ticks: { color: c.text, callback: (v) => v >= 1 ? v + ' Mt' : (v * 1000) + ' kt' }
              },
              y: { grid: { display: false }, ticks: { color: c.text, font: { size: 11, weight: '600' } } }
            }
          }
        });

        // Slide 12: Y3+ Steady-State Revenue Mix Doughnut (84 / 14 / 2)
        charts.s12 = new Chart(document.getElementById('chart-s12-mix'), {
          type: 'doughnut',
          data: {
            labels: ['B2B Biomass Sales (84%)', 'Hub & Off-Season Storage (14%)', 'IoT Kit Rental (2%)'],
            datasets: [{
              data: [84, 14, 2],
              backgroundColor: ['#0B162C', '#D4A843', '#06B6D4'],
              borderWidth: 2,
              borderColor: currentTheme === 'dark' ? '#0F1D38' : '#FFFFFF'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '62%',
            plugins: {
              legend: { position: 'bottom', labels: { color: c.text, font: { size: 11 }, padding: 12 } }
            }
          }
        });

        // Slide 13: 11-Bar Vertical Financial Breakdown (Revenue, Direct COGS, OpEx, GP, Net Profit)
        charts.s13 = new Chart(document.getElementById('chart-s13-cogs'), {
          type: 'bar',
          data: {
            labels: [
              'Revenue',
              'Baling (CHC)',
              'Transport',
              'Hub & Covers',
              'IoT Sensors',
              'Dispatch & WB',
              'Platform Ops',
              'WC & Spoilage',
              'Lean OpEx',
              'GROSS PROFIT',
              'NET PROFIT'
            ],
            datasets: [{
              label: '₹ / Tonne',
              data: [2420, 208, 350, 300, 150, 250, 150, 600, 288, 412, 124],
              backgroundColor: ['#d97706', '#e11d48', '#e11d48', '#e11d48', '#e11d48', '#e11d48', '#e11d48', '#e11d48', '#6366f1', '#10b981', '#0d9488'],
              borderRadius: 6,
              maxBarThickness: 46
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { top: 28, bottom: 8 } },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (ctx) => `${ctx.label}: ₹${ctx.raw.toLocaleString('en-IN')}/t`
                }
              }
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: c.text, font: { size: 10.5, weight: '600' }, maxRotation: 25, minRotation: 0 }
              },
              y: {
                min: 0,
                max: 2850,
                grid: { color: c.grid },
                ticks: { color: c.text, font: { family: 'JetBrains Mono', size: 10 }, callback: (v) => '₹' + v }
              }
            }
          },
          plugins: [s13BarLabelsPlugin]
        });

        // Slide 14: Capital Stack Horizontal Bar
        charts.s14 = new Chart(document.getElementById('chart-s14-stack'), {
          type: 'bar',
          data: {
            labels: ['Pilot Capital (₹491 L)'],
            datasets: [
              { label: 'Net Seed Equity (₹233.6L)', data: [233.6], backgroundColor: '#D4A843', borderRadius: 4 },
              { label: 'NBFC 65% Telemetry Line (₹163.2L)', data: [163.15], backgroundColor: '#06B6D4', borderRadius: 4 },
              { label: 'NABARD 65% SPV Grant (₹94.3L)', data: [94.25], backgroundColor: '#10B981', borderRadius: 4 }
            ]
          },
          options: {
            indexAxis: 'y', responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: c.text, font: { size: 10 } } } },
            scales: {
              x: { stacked: true, grid: { color: c.grid }, ticks: { color: c.text, callback: (v) => '₹' + v + 'L' } },
              y: { stacked: true, grid: { display: false }, ticks: { color: c.text } }
            }
          }
        });

        // Slide 15: 5-Year Ramp
        charts.s15 = new Chart(document.getElementById('chart-s15-ramp'), {
          type: 'bar',
          data: {
            labels: ['Y1 Pilot (PB)', 'Y2 (+HR)', 'Y3 (+UP)', 'Y4 (+MP)', 'Y5–6 (25% SAM)'],
            datasets: [{ label: 'Total Revenue (₹ Cr)', data: [3.31, 16.54, 43.05, 114.8, 1192], backgroundColor: ['#06B6D4', '#1B325E', '#1B325E', '#10B981', '#D4A843'], borderRadius: 6 }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: c.text, font: { size: 11 } } },
              y: { type: 'logarithmic', grid: { color: c.grid }, ticks: { color: c.text, callback: (v) => '₹' + v + ' Cr' } }
            }
          }
        });
      }

      // Slide 15 Ramp Toggle
      document.getElementById('ramp-btn-rev').addEventListener('click', () => {
        document.getElementById('ramp-btn-rev').className = 'px-3 py-1 rounded-md text-xs font-bold bg-navy-900 text-white';
        document.getElementById('ramp-btn-vol').className = 'px-3 py-1 rounded-md text-xs font-semibold text-sec';
        charts.s15.data.datasets[0].label = 'Total Revenue (₹ Cr)';
        charts.s15.data.datasets[0].data = [3.31, 16.54, 43.05, 114.8, 1192];
        charts.s15.options.scales.y.ticks.callback = (v) => '₹' + v + ' Cr';
        charts.s15.update();
      });

      document.getElementById('ramp-btn-vol').addEventListener('click', () => {
        document.getElementById('ramp-btn-vol').className = 'px-3 py-1 rounded-md text-xs font-bold bg-navy-900 text-white';
        document.getElementById('ramp-btn-rev').className = 'px-3 py-1 rounded-md text-xs font-semibold text-sec';
        charts.s15.data.datasets[0].label = 'Volume (kt)';
        charts.s15.data.datasets[0].data = [12.5, 60, 150, 400, 4930];
        charts.s15.options.scales.y.ticks.callback = (v) => v >= 1000 ? (v / 1000) + ' Mt' : v + ' kt';
        charts.s15.update();
      });

      // ---------- 9. LIGHT / DARK THEME TOGGLE ----------
      document.getElementById('btn-theme').addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        document.getElementById('theme-icon').textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        document.getElementById('theme-label').textContent = currentTheme === 'dark' ? 'Light' : 'Dark';

        const c = getChartColors();
        Object.values(charts).forEach((ch) => {
          if (!ch) return;
          if (ch.options.plugins?.legend?.labels) ch.options.plugins.legend.labels.color = c.text;
          if (ch.options.scales?.x) {
            if (ch.options.scales.x.ticks) ch.options.scales.x.ticks.color = c.text;
            if (ch.options.scales.x.grid) ch.options.scales.x.grid.color = c.grid;
          }
          if (ch.options.scales?.y) {
            if (ch.options.scales.y.ticks) ch.options.scales.y.ticks.color = c.text;
            if (ch.options.scales.y.grid) ch.options.scales.y.grid.color = c.grid;
          }
          ch.update();
        });
      });

      // Initialize on load
      window.addEventListener('load', () => {
        initCharts();
        updateGradeCalc();
        updateTwin();
        updateSubSim();
        goToSlide(1);
      });
    })();
  