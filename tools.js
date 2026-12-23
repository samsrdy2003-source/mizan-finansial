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

function renderMarketBar(payload, isStale) {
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

  statusEl.textContent = isStale ? 'Cache / Fallback' : payload.source;
  statusEl.className = 'market-pill' + (isStale ? ' stale' : '');
  updatedEl.textContent = payload.updatedAt
    ? 'Update: ' + new Date(payload.updatedAt).toLocaleString('id-ID')
    : 'Belum ada feed live';
}

async function initMarketBar() {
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

  if (cached) {
    renderMarketBar(cached.data, true);
  } else {
    renderMarketBar(MARKET_FALLBACK, true);
  }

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
        { label: 'BTC/USD', value: '$' + Math.round(btc.bitcoin.usd).toLocaleString('id-ID') },
        { label: 'Inflasi Simulasi', value: '3.5%/thn' }
      ]
    };

    try {
      localStorage.setItem(MARKET_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {
      // Abaikan jika storage penuh
    }
    renderMarketBar(data, false);
  } catch {
    if (!cached) renderMarketBar(MARKET_FALLBACK, true);
  }
}

function initTools() {
  const simArea = document.getElementById('sim-form-area');
  const selWrap = el('div', { className: 'form-group' }, [el('label', { textContent: 'Status Tanggungan' })]);
  selWrap.appendChild(el('select', { id: 'sim-status' }, [
    el('option', { value: '6', textContent: 'Lajang (Ideal 6x Pengeluaran)' }),
    el('option', { value: '12', textContent: 'Menikah / Berkeluarga (12x)' })
  ]));

  simArea.appendChild(el('div', { className: 'grid-2' }, [
    makeInput('sim-expense', 'Pengeluaran Wajib/Bulan (Rp)', 'number', '3000000'),
    makeInput('sim-invest', 'Investasi Rutin/Bulan (Rp)', 'number', '1000000'),
    makeInput('sim-return', 'Target Imbal Hasil / Nisbah (%/thn)', 'number', '', '10'),
    makeInput('sim-inflation', 'Asumsi Inflasi (%/thn)', 'number', '', '3.5'),
    makeInput('sim-years', 'Durasi Investasi (Tahun)', 'number', '', '10'),
    selWrap
  ]));
  simArea.appendChild(el('button', { className: 'btn', textContent: 'Hitung Proyeksi Keuangan', onclick: runSimulator }));

  const dictArea = document.getElementById('dict-search-area');
  dictArea.appendChild(el('div', { className: 'form-group' }, [
    el('input', { id: 'dict-search', type: 'text', placeholder: 'Ketik kata kunci: PER, Sukuk, Inflasi, DES...', oninput: renderDict })
  ]));
}

function runSimulator() {
  const expense = parseFloat(document.getElementById('sim-expense').value);
  const invest = parseFloat(document.getElementById('sim-invest').value);
  const ret = parseFloat(document.getElementById('sim-return').value) / 100;
  const inf = parseFloat(document.getElementById('sim-inflation').value) / 100;
  const years = parseInt(document.getElementById('sim-years').value);
  const mult = parseInt(document.getElementById('sim-status').value);
  if (!expense || !invest || !years) return alert('Mohon isi pengeluaran, investasi, dan durasi tahun.');

  const emergency = expense * mult, months = years * 12, r = ret / 12, principal = invest * months;
  const nominalFV = r > 0 ? invest * ((Math.pow(1 + r, months) - 1) / r) : principal;
  const realFV = nominalFV / Math.pow(1 + inf, years);

  const res = document.getElementById('sim-result');
  res.innerHTML = '';
  res.appendChild(el('div', { className: 'metric-grid' }, [
    makeMetric('Target Dana Darurat', 'Rp ' + Math.round(emergency).toLocaleString('id-ID')),
    makeMetric('Total Modal Disetor', 'Rp ' + Math.round(principal).toLocaleString('id-ID')),
    makeMetric('Nilai Aset (Nominal)', 'Rp ' + Math.round(nominalFV).toLocaleString('id-ID')),
    makeMetric('Daya Beli Riil (Inflasi)', 'Rp ' + Math.round(realFV).toLocaleString('id-ID'))
  ]));
  res.appendChild(el('p', {
    style: 'font-size:0.88rem;color:#334155;margin-top:8px;',
    textContent: 'Amankan Rp ' + Math.round(emergency).toLocaleString('id-ID') + ' untuk dana darurat. Daya beli riil aset akhir setara Rp ' + Math.round(realFV).toLocaleString('id-ID') + ' uang hari ini.'
  }));
  res.style.display = 'block';
}

function renderDict() {
  const inp = document.getElementById('dict-search');
  const q = inp ? inp.value.toLowerCase() : '';
  const list = document.getElementById('dict-list');
  list.innerHTML = '';
  const filtered = dictionary.filter(d => d.term.toLowerCase().includes(q) || d.def.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q));
  if (!filtered.length) return list.appendChild(el('p', { style: 'color:var(--muted);font-size:0.9rem;', textContent: 'Istilah tidak ditemukan.' }));
  filtered.forEach(d => {
    list.appendChild(el('div', { className: 'dict-item' }, [
      el('div', {}, [el('span', { className: 'dict-term', textContent: d.term }), el('span', { className: 'dict-cat', textContent: d.cat })]),
      el('div', { className: 'dict-def', textContent: d.def })
    ]));
  });
}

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
