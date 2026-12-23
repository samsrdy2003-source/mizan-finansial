const APP_I18N = {
  id: {
    locale: 'id-ID', keyPoints: 'Poin Kunci Praktis:', doneBtn: 'Modul Selesai Dipelajari ✓',
    markDoneBtn: 'Tandai Modul Selesai', quizWrong: 'Kurang tepat. Tinjau kembali poin kunci di atas lalu pilih opsi lain.',
    progressFmt: (pct, done, total) => `${pct}% (${done}/${total} Modul)`, analysisMode: 'Mode Analisis',
    modeGeneral: 'Universal / Global', modeShariah: 'Filter Syariah (Batas Acuan ≤ 45%)',
    sampleBank: 'Contoh: Emiten Keuangan Global', sampleRetail: 'Contoh: Emiten Syariah / Konsumer',
    sampleBankName: 'Global Bank (Simulasi)', sampleRetailName: 'Shariah Retail (Simulasi)',
    lblName: 'Nama / Ticker Emiten', phName: 'Contoh: AAPL, 2222.SR, BBCA',
    lblPrice: (c) => `Harga Saham Saat Ini (${c})`, lblEps: (c) => `EPS / Laba per Saham (${c})`,
    lblBvps: (c) => `BVPS / Nilai Buku per Saham (${c})`, lblRoe: 'ROE / Imbal Hasil Ekuitas (%)',
    lblDebt: (c) => `Total Utang (Miliar ${c})`, lblAssets: (c) => `Total Aset (Miliar ${c})`,
    runLabBtn: 'Jalankan Analisis Fundamental', missingInputs: 'Mohon isi semua kolom angka.',
    shariahPass: (d) => `✓ Lolos Batas Acuan Syariah (≤ 45%, DAR ${d}%)`,
    shariahFail: (d) => `✕ Melebihi Batas Acuan Syariah (> 45%, DAR ${d}%)`,
    generalOk: (d) => `✓ Struktur Aset Terkendali (DAR ${d}%)`, generalWarn: (d) => `! Leverage Tinggi (DAR ${d}%)`,
    valStrong: '✓ Valuasi & ROE Kuat', valLoss: '✕ Perusahaan Rugi', valCheck: '! Cek Valuasi / Pertumbuhan',
    lossLabel: 'Rugi', naLabel: 'N/A', grahamLabel: 'Nilai Wajar (Graham)', darLabel: 'Rasio Utang / Aset',
    defaultTicker: 'Emiten Uji', copyBtn: '📋 Salin Ringkasan Analisis', copiedMsg: 'Ringkasan analisis berhasil disalin!',
    summaryFmt: ({ name, mode, priceStr, perStr, pbvStr, roe, darStr, grahamStr }) =>
      `Mizan Finansial (${name} - ${mode.toUpperCase()}): Harga ${priceStr} | P/E ${perStr} | P/B ${pbvStr} | ROE ${roe}% | DAR ${darStr}% | Graham: ${grahamStr}.`
  },
  en: {
    locale: 'en-US', keyPoints: 'Practical Key Takeaways:', doneBtn: 'Module Completed ✓',
    markDoneBtn: 'Mark Module Complete', quizWrong: 'Not quite. Review the key points above and try another option.',
    progressFmt: (pct, done, total) => `${pct}% (${done}/${total} Modules)`, analysisMode: 'Analysis Mode',
    modeGeneral: 'Universal / Global', modeShariah: 'Shariah Screen (Benchmark ≤ 45%)',
    sampleBank: 'Sample: Global Financial', sampleRetail: 'Sample: Shariah / Consumer',
    sampleBankName: 'Global Bank (Sim)', sampleRetailName: 'Shariah Retail (Sim)',
    lblName: 'Company / Ticker', phName: 'e.g. AAPL, 2222.SR, HSBA',
    lblPrice: (c) => `Current Share Price (${c})`, lblEps: (c) => `EPS / Earnings per Share (${c})`,
    lblBvps: (c) => `BVPS / Book Value per Share (${c})`, lblRoe: 'ROE / Return on Equity (%)',
    lblDebt: (c) => `Total Debt (Billion ${c})`, lblAssets: (c) => `Total Assets (Billion ${c})`,
    runLabBtn: 'Run Fundamental Analysis', missingInputs: 'Please fill in all numeric fields.',
    shariahPass: (d) => `✓ Within Shariah Benchmark (≤ 45%, DAR ${d}%)`,
    shariahFail: (d) => `✕ Above Shariah Benchmark (> 45%, DAR ${d}%)`,
    generalOk: (d) => `✓ Controlled Asset Structure (DAR ${d}%)`, generalWarn: (d) => `! High Leverage (DAR ${d}%)`,
    valStrong: '✓ Strong Valuation & ROE', valLoss: '✕ Net Loss', valCheck: '! Check Valuation / Growth',
    lossLabel: 'Loss', naLabel: 'N/A', grahamLabel: 'Fair Value (Graham)', darLabel: 'Debt-to-Assets Ratio',
    defaultTicker: 'Test Ticker', copyBtn: '📋 Copy Analysis Summary', copiedMsg: 'Analysis summary copied!',
    summaryFmt: ({ name, mode, priceStr, perStr, pbvStr, roe, darStr, grahamStr }) =>
      `Mizan Finansial (${name} - ${mode.toUpperCase()}): Price ${priceStr} | P/E ${perStr} | P/B ${pbvStr} | ROE ${roe}% | DAR ${darStr}% | Graham: ${grahamStr}.`
  },
  ar: {
    locale: 'ar-SA', keyPoints: 'نقاط عملية أساسية:', doneBtn: 'تم إكمال الوحدة ✓',
    markDoneBtn: 'تحديد الوحدة كمكتملة', quizWrong: 'غير دقيق. راجع النقاط أعلاه ثم اختر إجابة أخرى.',
    progressFmt: (pct, done, total) => `${pct}% (${done}/${total} وحدات)`, analysisMode: 'نمط التحليل',
    modeGeneral: 'عام / عالمي', modeShariah: 'فحص شرعي (معيار ≤ 45%)',
    sampleBank: 'مثال: مؤسسة مالية عالمية', sampleRetail: 'مثال: شركة متوافقة شرعياً',
    sampleBankName: 'عينة مالية (محاكاة)', sampleRetailName: 'شركة متوافقة (محاكاة)',
    lblName: 'الاسم / رمز السهم', phName: 'مثال: 2222.SR أو AAPL',
    lblPrice: (c) => `سعر السهم الحالي (${c})`, lblEps: (c) => `ربحية السهم EPS (${c})`,
    lblBvps: (c) => `القيمة الدفترية للسهم (${c})`, lblRoe: 'العائد على حقوق الملكية ROE (%)',
    lblDebt: (c) => `إجمالي الديون (مليار ${c})`, lblAssets: (c) => `إجمالي الأصول (مليار ${c})`,
    runLabBtn: 'تشغيل التحليل الأساسي', missingInputs: 'يرجى تعبئة جميع الحقول الرقمية.',
    shariahPass: (d) => `✓ ضمن المعيار الشرعي (≤ 45%، النسبة ${d}%)`,
    shariahFail: (d) => `✕ يتجاوز المعيار الشرعي (> 45%، النسبة ${d}%)`,
    generalOk: (d) => `✓ هيكل أصول منضبط (${d}%)`, generalWarn: (d) => `! رافعة مالية مرتفعة (${d}%)`,
    valStrong: '✓ تقييم وعائد قوي', valLoss: '✕ خسارة صافية', valCheck: '! راجع التقييم أو النمو',
    lossLabel: 'خسارة', naLabel: 'غير متاح', grahamLabel: 'القيمة العادلة (غراهام)', darLabel: 'نسبة الديون إلى الأصول',
    defaultTicker: 'سهم تجريبي', copyBtn: '📋 نسخ ملخص التحليل', copiedMsg: 'تم نسخ ملخص التحليل!',
    summaryFmt: ({ name, mode, priceStr, perStr, pbvStr, roe, darStr, grahamStr }) =>
      `ميزان فاينانشال (${name} - ${mode.toUpperCase()}): السعر ${priceStr} | P/E ${perStr} | P/B ${pbvStr} | ROE ${roe}% | DAR ${darStr}% | غراهام: ${grahamStr}.`
  }
};

function getLocaleCfg() {
  const loc = window.MIZAN_LOCALE || {};
  const lang = APP_I18N[loc.lang] ? loc.lang : 'id';
  const currency = loc.currency || (lang === 'ar' ? 'SAR' : lang === 'en' ? 'USD' : 'IDR');
  return { lang, currency, t: APP_I18N[lang] };
}

function fmtMoney(amount, currency, locale) {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: currency === 'IDR' ? 0 : 2
    }).format(amount);
  } catch {
    return `${currency} ${Number(amount).toLocaleString(locale)}`;
  }
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  btn.classList.add('active');
}

function el(tag, props, children) {
  const node = document.createElement(tag);
  if (props) Object.assign(node, props);
  if (children) children.forEach(c => node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
  return node;
}

function makeInput(id, labelText, type, placeholder, val) {
  const wrap = el('div', { className: 'form-group' });
  wrap.appendChild(el('label', { id: 'lbl-' + id, textContent: labelText }));
  const inp = el('input', { id, type: type || 'number', placeholder: placeholder || '' });
  if (val !== undefined) inp.value = val;
  wrap.appendChild(inp);
  return wrap;
}

function makeMetric(label, val) {
  return el('div', { className: 'metric-card' }, [
    el('div', { className: 'metric-label', textContent: label }),
    el('div', { className: 'metric-val', textContent: val })
  ]);
}

let completed = JSON.parse(localStorage.getItem('mizan_progress_v2') || '[]');

function renderKurikulum() {
  const { lang, t } = getLocaleCfg();
  const activeModules = typeof getLocalizedData === 'function' ? getLocalizedData(lang).modules : modules;
  const list = document.getElementById('curriculum-list');
  list.innerHTML = '';

  activeModules.forEach(mod => {
    const isDone = completed.includes(mod.id);
    const body = el('div', { className: 'module-body', id: 'body-' + mod.id });
    body.appendChild(el('p', { textContent: mod.theory }));
    body.appendChild(el('h4', { textContent: t.keyPoints }));
    body.appendChild(el('ul', {}, mod.points.map(p => el('li', { textContent: p }))));
    const fb = el('div', { className: 'quiz-feedback', id: 'fb-' + mod.id });
    body.appendChild(el('div', { className: 'quiz-box' }, [
      el('div', { className: 'quiz-q', textContent: mod.q }),
      ...mod.opts.map((opt, idx) => el('button', { className: 'quiz-opt', textContent: opt, onclick: () => checkQuiz(mod, idx, fb) })),
      fb
    ]));
    body.appendChild(el('button', {
      className: 'btn btn-outline' + (isDone ? ' done' : ''),
      textContent: isDone ? t.doneBtn : t.markDoneBtn,
      onclick: () => toggleDone(mod.id)
    }));
    const head = el('div', { className: 'module-head', onclick: () => body.classList.toggle('open') }, [
      el('div', {}, [el('span', { className: 'badge', textContent: mod.tag }), el('div', { className: 'module-title', textContent: mod.title })]),
      el('span', { textContent: isDone ? '✅' : '▼' })
    ]);
    list.appendChild(el('div', { className: 'module-item' }, [head, body]));
  });

  const total = activeModules.length || 1;
  const pct = Math.round((completed.length / total) * 100);
  document.getElementById('progress-text').textContent = t.progressFmt(pct, completed.length, activeModules.length);
  document.getElementById('progress-fill').style.width = pct + '%';
}

function checkQuiz(mod, idx, fb) {
  const { t } = getLocaleCfg();
  fb.style.display = 'block';
  fb.style.background = idx === mod.correct ? 'var(--success-bg)' : 'var(--danger-bg)';
  fb.style.color = idx === mod.correct ? 'var(--success)' : 'var(--danger)';
  fb.textContent = idx === mod.correct ? mod.explain : t.quizWrong;
}

function toggleDone(id) {
  completed = completed.includes(id) ? completed.filter(x => x !== id) : [...completed, id];
  localStorage.setItem('mizan_progress_v2', JSON.stringify(completed));
  renderKurikulum();
  const opened = document.getElementById('body-' + id);
  if (opened) opened.classList.add('open');
}

function fillSample(type) {
  const { t } = getLocaleCfg();
  const s = type === 'bank'
    ? [t.sampleBankName, 185, 16.5, 112, 19, 420, 1200, 'umum']
    : [t.sampleRetailName, 140, 11.2, 84, 17, 180, 950, 'syariah'];
  document.getElementById('in-name').value = s[0];
  document.getElementById('in-price').value = s[1];
  document.getElementById('in-eps').value = s[2];
  document.getElementById('in-bvps').value = s[3];
  document.getElementById('in-roe').value = s[4];
  document.getElementById('in-debt').value = s[5];
  document.getElementById('in-assets').value = s[6];
  document.getElementById('in-mode').value = s[7];
}

function syncLabLabels() {
  const { currency, t } = getLocaleCfg();
  const setText = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
  setText('lbl-lab-mode', t.analysisMode);
  setText('btn-sample-bank', t.sampleBank);
  setText('btn-sample-retail', t.sampleRetail);
  setText('lbl-in-name', t.lblName);
  setText('lbl-in-price', t.lblPrice(currency));
  setText('lbl-in-eps', t.lblEps(currency));
  setText('lbl-in-bvps', t.lblBvps(currency));
  setText('lbl-in-roe', t.lblRoe);
  setText('lbl-in-debt', t.lblDebt(currency));
  setText('lbl-in-assets', t.lblAssets(currency));
  setText('btn-run-lab', t.runLabBtn);
  const nameInp = document.getElementById('in-name');
  if (nameInp) nameInp.placeholder = t.phName;
  const modeSel = document.getElementById('in-mode');
  if (modeSel && modeSel.options.length >= 2) {
    modeSel.options[0].textContent = t.modeGeneral;
    modeSel.options[1].textContent = t.modeShariah;
  }
}

function initLab() {
  const { currency, t } = getLocaleCfg();
  const area = document.getElementById('lab-form-area');
  area.innerHTML = '';
  const modeWrap = el('div', { className: 'form-group' }, [el('label', { id: 'lbl-lab-mode', textContent: t.analysisMode })]);
  modeWrap.appendChild(el('select', { id: 'in-mode' }, [
    el('option', { value: 'umum', textContent: t.modeGeneral }),
    el('option', { value: 'syariah', textContent: t.modeShariah })
  ]));
  area.appendChild(el('div', { className: 'grid-2', style: 'margin-bottom:10px' }, [
    el('button', { id: 'btn-sample-bank', className: 'btn btn-outline', style: 'margin-top:0;font-size:.82rem', textContent: t.sampleBank, onclick: () => fillSample('bank') }),
    el('button', { id: 'btn-sample-retail', className: 'btn btn-outline', style: 'margin-top:0;font-size:.82rem', textContent: t.sampleRetail, onclick: () => fillSample('ritel') })
  ]));
  area.appendChild(el('div', { className: 'grid-2' }, [
    makeInput('in-name', t.lblName, 'text', t.phName),
    modeWrap,
    makeInput('in-price', t.lblPrice(currency), 'number', '100'),
    makeInput('in-eps', t.lblEps(currency), 'number', '8'),
    makeInput('in-bvps', t.lblBvps(currency), 'number', '65'),
    makeInput('in-roe', t.lblRoe, 'number', '16'),
    makeInput('in-debt', t.lblDebt(currency), 'number', '250'),
    makeInput('in-assets', t.lblAssets(currency), 'number', '1000')
  ]));
  area.appendChild(el('button', { id: 'btn-run-lab', className: 'btn', textContent: t.runLabBtn, onclick: runFundamentalLab }));
}

function runFundamentalLab() {
  const { currency, t } = getLocaleCfg();
  const name = document.getElementById('in-name').value || t.defaultTicker;
  const mode = document.getElementById('in-mode').value;
  const price = parseFloat(document.getElementById('in-price').value);
  const eps = parseFloat(document.getElementById('in-eps').value);
  const bvps = parseFloat(document.getElementById('in-bvps').value);
  const roe = parseFloat(document.getElementById('in-roe').value);
  const debt = parseFloat(document.getElementById('in-debt').value);
  const assets = parseFloat(document.getElementById('in-assets').value);
  if (!price || !eps || !bvps || isNaN(roe) || isNaN(debt) || !assets) return alert(t.missingInputs);

  const per = price / eps, pbv = price / bvps, dar = (debt / assets) * 100, darStr = dar.toFixed(1);
  const graham = eps > 0 && bvps > 0 ? Math.sqrt(22.5 * eps * bvps) : 0;
  const priceStr = fmtMoney(price, currency, t.locale);
  const grahamStr = graham > 0 ? fmtMoney(Math.round(graham), currency, t.locale) : t.naLabel;
  const perStr = eps > 0 ? per.toFixed(2) + 'x' : t.lossLabel;
  const pbvStr = pbv.toFixed(2) + 'x';

  const res = document.getElementById('lab-result');
  res.innerHTML = '';
  if (mode === 'syariah') {
    res.appendChild(el('span', { className: 'status-pill ' + (dar <= 45 ? 'st-ok' : 'st-bad'), textContent: dar <= 45 ? t.shariahPass(darStr) : t.shariahFail(darStr) }));
  } else {
    res.appendChild(el('span', { className: 'status-pill ' + (dar <= 70 ? 'st-ok' : 'st-warn'), textContent: dar <= 70 ? t.generalOk(darStr) : t.generalWarn(darStr) }));
  }
  res.appendChild(el('span', {
    className: 'status-pill ' + (eps > 0 && per <= 15 && roe >= 12 ? 'st-ok' : (eps <= 0 ? 'st-bad' : 'st-warn')),
    textContent: eps > 0 && per <= 15 && roe >= 12 ? t.valStrong : (eps <= 0 ? t.valLoss : t.valCheck)
  }));
  res.appendChild(el('div', { className: 'metric-grid' }, [
    makeMetric('P/E', perStr),
    makeMetric('P/B', pbvStr),
    makeMetric(t.grahamLabel, grahamStr),
    makeMetric(t.darLabel, darStr + '%')
  ]));

  const summary = t.summaryFmt({ name, mode, priceStr, perStr, pbvStr, roe, darStr, grahamStr });
  res.appendChild(el('p', { style: 'font-size:0.86rem;color:#334155;margin-top:8px;', textContent: summary }));
  res.appendChild(el('button', {
    className: 'btn btn-outline',
    textContent: t.copyBtn,
    onclick: () => { if (navigator.clipboard) navigator.clipboard.writeText(summary); alert(t.copiedMsg); }
  }));
  res.style.display = 'block';
}

window.addEventListener('mizan:locale-change', () => {
  syncLabLabels();
  if (document.getElementById('curriculum-list')) renderKurikulum();
});
