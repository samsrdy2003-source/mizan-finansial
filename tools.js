const MARKET_CACHE_KEY = 'mizan_market_cache_v1';
const MARKET_TTL_MS = 1000 * 60 * 30; // 30 menit

const MARKET_FALLBACK = {
  updatedAt: null,
  source: 'Baseline Simulasi',
  items: [
    { label: 'USD/IDR', value: 'Referensi Manual' },
    { label: 'USD/EUR', value: 'Referensi Manual' },
    { label: 'BTC/USD', value: 'Referensi Manual' },
    { label: 'Inflasi Simulasi', value: '3.5%/thn' }
  ]
};

const TOOLS_I18N = {
  id: {
    locale: 'id-ID',
    staleLabel: 'Cache / Fallback',
    noFeed: 'Belum ada feed live',
    updatePrefix: 'Update: ',
    inflationLabel: 'Inflasi Simulasi',
    inflationVal: '3.5%/thn',
    statusLbl: 'Status Tanggungan',
    singleOpt: 'Lajang (Ideal 6x Pengeluaran)',
    familyOpt: 'Menikah / Berkeluarga (12x)',
    expenseLbl: (c) => `Pengeluaran Wajib/Bulan (${c})`,
    investLbl: (c) => `Investasi Rutin/Bulan (${c})`,
    returnLbl: 'Target Imbal Hasil / Nisbah (%/thn)',
    inflationLbl: 'Asumsi Inflasi (%/thn)',
    yearsLbl: 'Durasi Investasi (Tahun)',
    calcBtn: 'Hitung Proyeksi Keuangan',
    dictPh: 'Ketik kata kunci: P/E, Sukuk, Inflasi, DES...',
    dictNotFound: 'Istilah tidak ditemukan.',
    simMissing: 'Mohon isi pengeluaran, investasi, dan durasi tahun.',
    efLbl: 'Target Dana Darurat',
    principalLbl: 'Total Modal Disetor',
    nominalLbl: 'Nilai Aset (Nominal)',
    realLbl: 'Daya Beli Riil (Inflasi)',
    simNote: (ef, real) => `Amankan ${ef} untuk dana darurat. Daya beli riil aset akhir setara ${real} uang hari ini.`
  },
  en: {
    locale: 'en-US',
    staleLabel: 'Cache / Fallback',
    noFeed: 'No live feed yet',
    updatePrefix: 'Updated: ',
    inflationLabel: 'Simulated Inflation',
    inflationVal: '3.5%/yr',
    statusLbl: 'Household Status',
    singleOpt: 'Single (Ideal 6x Expenses)',
    familyOpt: 'Married / Family (12x)',
    expenseLbl: (c) => `Essential Expenses/Mo (${c})`,
    investLbl: (c) => `Recurring Invest/Mo (${c})`,
    returnLbl: 'Target Return / Profit Share (%/yr)',
    inflationLbl: 'Inflation Assumption (%/yr)',
    yearsLbl: 'Investment Horizon (Years)',
    calcBtn: 'Calculate Projection',
    dictPh: 'Search terms: P/E, Sukuk, Inflation, Screen...',
    dictNotFound: 'No matching terms found.',
    simMissing: 'Please enter expenses, monthly investment, and years.',
    efLbl: 'Emergency Target',
    principalLbl: 'Total Principal',
    nominalLbl: 'Nominal Value',
    realLbl: 'Real Purchasing Power',
    simNote: (ef, real) => `Secure ${ef} as an emergency fund. Real ending value equals ${real} in today's purchasing power.`
  },
  ar: {
    locale: 'ar-SA',
    staleLabel: 'ذاكرة مؤقتة / احتياطي',
    noFeed: 'لا يوجد بث مباشر بعد',
    updatePrefix: 'تحديث: ',
    inflationLabel: 'تضخم افتراضي',
    inflationVal: '3.5%/سنة',
    statusLbl: 'الحالة العائلية',
    singleOpt: 'أعزب (6 أضعاف المصروفات)',
    familyOpt: 'متزوج / عائلة (12 ضعفاً)',
    expenseLbl: (c) => `المصروفات الأساسية/شهر (${c})`,
    investLbl: (c) => `الاستثمار الدوري/شهر (${c})`,
    returnLbl: 'العائد المستهدف (%/سنة)',
    inflationLbl: 'افتراض التضخم (%/سنة)',
    yearsLbl: 'مدة الاستثمار (سنوات)',
    calcBtn: 'احسب التوقعات المالية',
    dictPh: 'ابحث عن مصطلح: P/E، صكوك، تضخم...',
    dictNotFound: 'لم يتم العثور على مصطلح.',
    simMissing: 'يرجى إدخال المصروفات والاستثمار والمدة.',
    efLbl: 'هدف صندوق الطوارئ',
    principalLbl: 'إجمالي رأس المال',
    nominalLbl: 'القيمة الاسمية',
    realLbl: 'القوة الشرائية الحقيقية',
    simNote: (ef, real) => `أمّن ${ef} لصندوق الطوارئ. القوة الشرائية النهائية تعادل ${real} بأسعار اليوم.`
  }
};

function getToolsLocale() {
  const loc = window.MIZAN_LOCALE || {};
  const lang = TOOLS_I18N[loc.lang] ? loc.lang : 'id';
  const currency = loc.currency || (lang === 'ar' ? 'SAR' : lang === 'en' ? 'USD' : 'IDR');
  return { lang, currency, t: TOOLS_I18N[lang] };
}

function fmtToolMoney(amount, currency, locale) {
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

function setMizanLocale(lang, currency) {
  const nextLang = TOOLS_I18N[lang] ? lang : 'id';
  const nextCurrency = currency || (nextLang === 'ar' ? 'SAR' : nextLang === 'en' ? 'USD' : 'IDR');
  window.MIZAN_LOCALE = { lang: nextLang, currency: nextCurrency };
  document.documentElement.lang = nextLang;
  document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('mizan_locale_v1', JSON.stringify(window.MIZAN_LOCALE));
  } catch {}
  syncToolsLabels();
  renderDict();
  window.dispatchEvent(new CustomEvent('mizan:locale-change', { detail: window.MIZAN_LOCALE }));
}
window.setMizanLocale = setMizanLocale;

function renderMarketBar(payload, isStale) {
  const { t } = getToolsLocale();
  const tickersEl = document.getElementById('market-tickers');
  const statusEl = document.getElementById('market-status');
  const updatedEl = document.getElementById('market-updated');
  if (!tickersEl || !statusEl || !updatedEl) return;

  tickersEl.innerHTML = '';
  payload.items.forEach(item => {
    tickersEl.appendChild(el('div', { className: 'ticker-chip' }, [
      el('strong', { textContent: item.label + ': ' }),
      el('span', { textContent: item.value })
    ]));
  });

  statusEl.textContent = isStale ? t.staleLabel : payload.source;
  statusEl.className = 'market-pill' + (isStale ? ' stale' : '');
  updatedEl.textContent = payload.updatedAt
    ? t.updatePrefix + new Date(payload.updatedAt).toLocaleString(t.locale)
    : t.noFeed;
}

async function initMarketBar() {
  const { t } = getToolsLocale();
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(MARKET_CACHE_KEY) || 'null');
  } catch {
    cached = null;
  }

  if (cached && Date.now() - cached.savedAt < MARKET_TTL_MS) {
    renderMarketBar(cached.data, false);
    return;
  }

  renderMarketBar(cached ? cached.data : MARKET_FALLBACK, true);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const [fxRes, btcRes] = await Promise.all([
      fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=IDR,EUR', { signal: controller.signal }),
      fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', { signal: controller.signal })
    ]);
    clearTimeout(timer);

    if (!fxRes.ok || !btcRes.ok) throw new Error('Feed tidak tersedia');

    const fx = await fxRes.json();
    const btc = await btcRes.json();

    const data = {
      updatedAt: Date.now(),
      source: 'Feed Publik (Cached 30m)',
      items: [
        { label: 'USD/IDR', value: 'Rp ' + Math.round(fx.rates.IDR).toLocaleString('id-ID') },
        { label: 'USD/EUR', value: Number(fx.rates.EUR).toFixed(3) },
        { label: 'BTC/USD', value: '$' + Math.round(btc.bitcoin.usd).toLocaleString('en-US') },
        { label: t.inflationLabel, value: t.inflationVal }
      ]
    };

    try {
      localStorage.setItem(MARKET_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {}
    renderMarketBar(data, false);
  } catch {
    if (!cached) renderMarketBar(MARKET_FALLBACK, true);
  }
}

function syncToolsLabels() {
  const { currency, t } = getToolsLocale();
  const setText = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
  setText('lbl-sim-status', t.statusLbl);
  setText('lbl-sim-expense', t.expenseLbl(currency));
  setText('lbl-sim-invest', t.investLbl(currency));
  setText('lbl-sim-return', t.returnLbl);
  setText('lbl-sim-inflation', t.inflationLbl);
  setText('lbl-sim-years', t.yearsLbl);
  setText('btn-run-sim', t.calcBtn);

  const sel = document.getElementById('sim-status');
  if (sel && sel.options.length >= 2) {
    sel.options[0].textContent = t.singleOpt;
    sel.options[1].textContent = t.familyOpt;
  }

  const dictInp = document.getElementById('dict-search');
  if (dictInp) dictInp.placeholder = t.dictPh;
}

function initTools() {
  const { currency, t } = getToolsLocale();
  const simArea = document.getElementById('sim-form-area');
  simArea.innerHTML = '';

  const selWrap = el('div', { className: 'form-group' }, [el('label', { id: 'lbl-sim-status', textContent: t.statusLbl })]);
  selWrap.appendChild(el('select', { id: 'sim-status' }, [
    el('option', { value: '6', textContent: t.singleOpt }),
    el('option', { value: '12', textContent: t.familyOpt })
  ]));

  simArea.appendChild(el('div', { className: 'grid-2' }, [
    makeInput('sim-expense', t.expenseLbl(currency), 'number', '3000000'),
    makeInput('sim-invest', t.investLbl(currency), 'number', '1000000'),
    makeInput('sim-return', t.returnLbl, 'number', '', '10'),
    makeInput('sim-inflation', t.inflationLbl, 'number', '', '3.5'),
    makeInput('sim-years', t.yearsLbl, 'number', '', '10'),
    selWrap
  ]));
  simArea.appendChild(el('button', { id: 'btn-run-sim', className: 'btn', textContent: t.calcBtn, onclick: runSimulator }));

  const dictArea = document.getElementById('dict-search-area');
  dictArea.innerHTML = '';
  dictArea.appendChild(el('div', { className: 'form-group' }, [
    el('input', { id: 'dict-search', type: 'text', placeholder: t.dictPh, oninput: renderDict })
  ]));
}

function runSimulator() {
  const { currency, t } = getToolsLocale();
  const expense = parseFloat(document.getElementById('sim-expense').value);
  const invest = parseFloat(document.getElementById('sim-invest').value);
  const ret = parseFloat(document.getElementById('sim-return').value) / 100;
  const inf = parseFloat(document.getElementById('sim-inflation').value) / 100;
  const years = parseInt(document.getElementById('sim-years').value, 10);
  const mult = parseInt(document.getElementById('sim-status').value, 10);
  if (!expense || !invest || !years) return alert(t.simMissing);

  const emergency = expense * mult;
  const months = years * 12;
  const r = ret / 12;
  const principal = invest * months;
  const nominalFV = r > 0 ? invest * ((Math.pow(1 + r, months) - 1) / r) : principal;
  const realFV = nominalFV / Math.pow(1 + inf, years);

  const efStr = fmtToolMoney(Math.round(emergency), currency, t.locale);
  const principalStr = fmtToolMoney(Math.round(principal), currency, t.locale);
  const nominalStr = fmtToolMoney(Math.round(nominalFV), currency, t.locale);
  const realStr = fmtToolMoney(Math.round(realFV), currency, t.locale);

  const res = document.getElementById('sim-result');
  res.innerHTML = '';
  res.appendChild(el('div', { className: 'metric-grid' }, [
    makeMetric(t.efLbl, efStr),
    makeMetric(t.principalLbl, principalStr),
    makeMetric(t.nominalLbl, nominalStr),
    makeMetric(t.realLbl, realStr)
  ]));
  res.appendChild(el('p', {
    style: 'font-size:0.88rem;color:#334155;margin-top:8px;',
    textContent: t.simNote(efStr, realStr)
  }));
  res.style.display = 'block';
}

function renderDict() {
  const { lang, t } = getToolsLocale();
  const dictItems = typeof getLocalizedData === 'function' ? getLocalizedData(lang).dictionary : dictionary;
  const inp = document.getElementById('dict-search');
  const q = inp ? inp.value.toLowerCase() : '';
  const list = document.getElementById('dict-list');
  if (!list) return;
  list.innerHTML = '';

  const filtered = dictItems.filter(d =>
    d.term.toLowerCase().includes(q) || d.def.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q)
  );
  if (!filtered.length) {
    return list.appendChild(el('p', { style: 'color:var(--muted);font-size:0.9rem;', textContent: t.dictNotFound }));
  }
  filtered.forEach(d => {
    list.appendChild(el('div', { className: 'dict-item' }, [
      el('div', {}, [el('span', { className: 'dict-term', textContent: d.term }), el('span', { className: 'dict-cat', textContent: d.cat })]),
      el('div', { className: 'dict-def', textContent: d.def })
    ]));
  });
}

try {
  const savedLoc = JSON.parse(localStorage.getItem('mizan_locale_v1') || 'null');
  if (savedLoc && savedLoc.lang) {
    window.MIZAN_LOCALE = savedLoc;
    document.documentElement.lang = savedLoc.lang;
    document.documentElement.dir = savedLoc.lang === 'ar' ? 'rtl' : 'ltr';
  }
} catch {}

initLab();
initTools();
renderKurikulum();
renderDict();
initMarketBar();

(() => {
  const initSponsorSlot = () => {
    const slot = document.getElementById('sponsor-slot');
    const link = document.getElementById('sponsor-link');
    if (!slot || !link) return;

    const KEY = 'mizan_sponsor_shown_at';
    const COOLDOWN_MS = 24 * 60 * 60 * 1000;
    const now = Date.now();
    const lastShown = Number(localStorage.getItem(KEY) || 0);

    const ALLOWED_HOSTS = ['samsrdy2003-source.github.io'];
    const BLOCKED_PATTERNS = [
      /slot|casino|judi|togel|poker|bet|spin|zeus/i,
      /xxx|porn|sex|dewasa|bokep/i,
      /pinjol|cuan\s*instan|wd\s*pasti|signal\s*vip/i
    ];

    let parsed;
    try {
      parsed = new URL(link.href);
    } catch {
      slot.hidden = true;
      return;
    }

    const combinedText = `${parsed.hostname} ${parsed.pathname} ${link.textContent || ''}`;
    const isSafe =
      parsed.protocol === 'https:' &&
      ALLOWED_HOSTS.includes(parsed.hostname) &&
      !BLOCKED_PATTERNS.some((rx) => rx.test(combinedText));

    if (!isSafe) {
      slot.hidden = true;
      return;
    }

    link.setAttribute('rel', 'sponsored noopener noreferrer');

    if (!lastShown || now - lastShown > COOLDOWN_MS) {
      localStorage.setItem(KEY, String(now));
      slot.hidden = false;
    } else {
      slot.hidden = true;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSponsorSlot, { once: true });
  } else {
    initSponsorSlot();
  }
})();
