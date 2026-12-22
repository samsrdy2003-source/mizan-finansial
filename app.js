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
  wrap.appendChild(el('label', { textContent: labelText }));
  const inp = el('input', { id: id, type: type || 'number', placeholder: placeholder || '' });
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
  const list = document.getElementById('curriculum-list');
  list.innerHTML = '';
  modules.forEach(mod => {
    const isDone = completed.includes(mod.id);
    const body = el('div', { className: 'module-body', id: 'body-' + mod.id });
    body.appendChild(el('p', { textContent: mod.theory }));
    body.appendChild(el('h4', { textContent: 'Poin Kunci Praktis:' }));
    body.appendChild(el('ul', {}, mod.points.map(p => el('li', { textContent: p }))));
    const fb = el('div', { className: 'quiz-feedback', id: 'fb-' + mod.id });
    body.appendChild(el('div', { className: 'quiz-box' }, [
      el('div', { className: 'quiz-q', textContent: mod.q }),
      ...mod.opts.map((opt, idx) => el('button', { className: 'quiz-opt', textContent: opt, onclick: () => checkQuiz(mod, idx, fb) })),
      fb
    ]));
    body.appendChild(el('button', {
      className: 'btn btn-outline' + (isDone ? ' done' : ''),
      textContent: isDone ? 'Modul Selesai Dipelajari ✓' : 'Tandai Modul Selesai',
      onclick: () => toggleDone(mod.id)
    }));
    const head = el('div', { className: 'module-head', onclick: () => body.classList.toggle('open') }, [
      el('div', {}, [el('span', { className: 'badge', textContent: mod.tag }), el('div', { className: 'module-title', textContent: mod.title })]),
      el('span', { textContent: isDone ? '✅' : '▼' })
    ]);
    list.appendChild(el('div', { className: 'module-item' }, [head, body]));
  });
  const pct = Math.round((completed.length / modules.length) * 100);
  document.getElementById('progress-text').textContent = pct + '% (' + completed.length + '/' + modules.length + ' Modul)';
  document.getElementById('progress-fill').style.width = pct + '%';
}

function checkQuiz(mod, idx, fb) {
  fb.style.display = 'block';
  fb.style.background = idx === mod.correct ? 'var(--success-bg)' : 'var(--danger-bg)';
  fb.style.color = idx === mod.correct ? 'var(--success)' : 'var(--danger)';
  fb.textContent = idx === mod.correct ? mod.explain : 'Kurang tepat. Tinjau kembali poin kunci di atas lalu pilih opsi lain.';
}

function toggleDone(id) {
  completed = completed.includes(id) ? completed.filter(x => x !== id) : [...completed, id];
  localStorage.setItem('mizan_progress_v2', JSON.stringify(completed));
  renderKurikulum();
  document.getElementById('body-' + id).classList.add('open');
}

function fillSample(type) {
  const s = type === 'bank' ? ['BBCA (Simulasi)', 9500, 440, 2100, 21, 1150, 1400, 'umum'] : ['Ritel Konsumer (Simulasi)', 3200, 310, 1950, 18, 900, 4200, 'syariah'];
  document.getElementById('in-name').value = s[0];
  document.getElementById('in-price').value = s[1];
  document.getElementById('in-eps').value = s[2];
  document.getElementById('in-bvps').value = s[3];
  document.getElementById('in-roe').value = s[4];
  document.getElementById('in-debt').value = s[5];
  document.getElementById('in-assets').value = s[6];
  document.getElementById('in-mode').value = s[7];
}

function initLab() {
  const area = document.getElementById('lab-form-area');
  const modeWrap = el('div', { className: 'form-group' }, [el('label', { textContent: 'Mode Analisis' })]);
  modeWrap.appendChild(el('select', { id: 'in-mode' }, [
    el('option', { value: 'umum', textContent: 'Universal / Konvensional' }),
    el('option', { value: 'syariah', textContent: 'Filter Syariah (DES Maks. 45%)' })
  ]));
  area.appendChild(el('div', { className: 'grid-2', style: 'margin-bottom:10px' }, [
    el('button', { className: 'btn btn-outline', style: 'margin-top:0;font-size:.82rem', textContent: 'Isi Contoh: Bank Konvensional', onclick: () => fillSample('bank') }),
    el('button', { className: 'btn btn-outline', style: 'margin-top:0;font-size:.82rem', textContent: 'Isi Contoh: Emiten Ritel Syariah', onclick: () => fillSample('ritel') })
  ]));
  area.appendChild(el('div', { className: 'grid-2' }, [
    makeInput('in-name', 'Nama / Kode Saham', 'text', 'Contoh: ASII / BBCA'),
    modeWrap,
    makeInput('in-price', 'Harga Saham Saat Ini (Rp)', 'number', '4200'),
    makeInput('in-eps', 'EPS / Laba per Saham (Rp)', 'number', '450'),
    makeInput('in-bvps', 'BVPS / Nilai Buku per Saham (Rp)', 'number', '2800'),
    makeInput('in-roe', 'ROE / Imbal Hasil Ekuitas (%)', 'number', '16'),
    makeInput('in-debt', 'Total Utang (Miliar Rp)', 'number', '1200'),
    makeInput('in-assets', 'Total Aset (Miliar Rp)', 'number', '5000')
  ]));
  area.appendChild(el('button', { className: 'btn', textContent: 'Jalankan Analisis Fundamental', onclick: runFundamentalLab }));
}

function runFundamentalLab() {
  const name = document.getElementById('in-name').value || 'Emiten Uji';
  const mode = document.getElementById('in-mode').value;
  const price = parseFloat(document.getElementById('in-price').value);
  const eps = parseFloat(document.getElementById('in-eps').value);
  const bvps = parseFloat(document.getElementById('in-bvps').value);
  const roe = parseFloat(document.getElementById('in-roe').value);
  const debt = parseFloat(document.getElementById('in-debt').value);
  const assets = parseFloat(document.getElementById('in-assets').value);
  if (!price || !eps || !bvps || isNaN(roe) || isNaN(debt) || !assets) return alert('Mohon isi semua kolom angka.');

  const per = price / eps, pbv = price / bvps, dar = (debt / assets) * 100;
  const graham = eps > 0 && bvps > 0 ? Math.sqrt(22.5 * eps * bvps) : 0;
  const res = document.getElementById('lab-result');
  res.innerHTML = '';

  if (mode === 'syariah') {
    res.appendChild(el('span', { className: 'status-pill ' + (dar <= 45 ? 'st-ok' : 'st-bad'), textContent: dar <= 45 ? '✓ Lolos Filter Utang Syariah (≤ 45%)' : '✕ Melebihi Batas Syariah (> 45%)' }));
  } else {
    res.appendChild(el('span', { className: 'status-pill ' + (dar <= 70 ? 'st-ok' : 'st-warn'), textContent: dar <= 70 ? '✓ Struktur Aset Terkendali (DAR ' + dar.toFixed(1) + '%)' : '! Leverage Tinggi (DAR ' + dar.toFixed(1) + '%)' }));
  }
  res.appendChild(el('span', { className: 'status-pill ' + (eps > 0 && per <= 15 && roe >= 12 ? 'st-ok' : (eps <= 0 ? 'st-bad' : 'st-warn')), textContent: eps > 0 && per <= 15 && roe >= 12 ? '✓ Valuasi & ROE Kuat' : (eps <= 0 ? '✕ Perusahaan Rugi' : '! Cek Valuasi / Pertumbuhan') }));

  res.appendChild(el('div', { className: 'metric-grid' }, [
    makeMetric('PER', eps > 0 ? per.toFixed(2) + 'x' : 'Rugi'),
    makeMetric('PBV', pbv.toFixed(2) + 'x'),
    makeMetric('Nilai Wajar (Graham)', graham > 0 ? 'Rp ' + Math.round(graham).toLocaleString('id-ID') : 'N/A'),
    makeMetric('Rasio Utang / Aset', dar.toFixed(1) + '%')
  ]));

  const summary = `Hasil Mizan Finansial (${name} - Mode ${mode.toUpperCase()}): Harga Rp ${price.toLocaleString('id-ID')} | PER ${eps > 0 ? per.toFixed(2) + 'x' : 'Rugi'} | PBV ${pbv.toFixed(2)}x | ROE ${roe}% | DAR ${dar.toFixed(1)}% | Estimasi Graham: ${graham > 0 ? 'Rp ' + Math.round(graham).toLocaleString('id-ID') : 'N/A'}.`;
  res.appendChild(el('p', { style: 'font-size:0.86rem;color:#334155;margin-top:8px;', textContent: summary }));
  res.appendChild(el('button', { className: 'btn btn-outline', textContent: '📋 Salin Ringkasan Analisis', onclick: () => { navigator.clipboard.writeText(summary); alert('Ringkasan analisis berhasil disalin!'); } }));
  res.style.display = 'block';
}
