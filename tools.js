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
