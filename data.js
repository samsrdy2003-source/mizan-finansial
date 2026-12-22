const modules = [
  {
    id: "mod1",
    tag: "Modul 1 • Fondasi Universal",
    title: "Arus Kas Pribadi, Dana Darurat & Keseimbangan",
    theory: "Aturan emas finansial global: jangan pernah berinvestasi menggunakan uang kebutuhan pokok atau utang konsumtif. Pisahkan tegas dana perlindungan (darurat) dari dana pertumbuhan.",
    points: [
      "Sisihkan minimal 20% penghasilan di awal bulan untuk tabungan & aset produktif.",
      "Dana darurat (6–12x pengeluaran bulanan) wajib ditempatkan di instrumen likuid & rendah risiko.",
      "Lunasi utang berbunga tinggi sebelum mengejar imbal hasil pasar modal."
    ],
    q: "Studi Kasus: Budi punya tabungan Rp 15 jt, pengeluaran Rp 3 jt/bln, dan belum punya dana darurat. Langkah tepat:",
    opts: ["Langsung beli saham berisiko tinggi agar cepat untung", "Jadikan Rp 15 jt sebagai dana darurat dulu, mulai investasi dari gaji bulan depan"],
    correct: 1,
    explain: "Benar! Dana darurat mencegah investor terpaksa menjual rugi aset saat terjadi kebutuhan mendadak."
  },
  {
    id: "mod2",
    tag: "Modul 2 • Makroekonomi Global",
    title: "Membaca Suku Bunga (BI Rate/The Fed) & Inflasi",
    theory: "Arah kebijakan suku bunga bank sentral menentukan biaya modal perusahaan, imbal hasil obligasi, dan arus likuiditas pasar keuangan global.",
    points: [
      "Suku bunga naik -> biaya pinjaman naik, obligasi/deposito menarik, tekanan jangka pendek pada saham.",
      "Suku bunga turun -> likuiditas melonggar, biaya ekspansi murah, mendorong kenaikan pasar ekuitas.",
      "Inflasi menggerus daya beli uang tunai; aset produktif mampu mengalahkan inflasi jangka panjang."
    ],
    q: "Studi Kasus: Saat bank sentral menaikkan suku bunga acuan secara agresif, emiten mana yang paling tertekan?",
    opts: ["Perusahaan dengan rasio utang berbunga sangat besar", "Perusahaan dengan kas bersih melimpah dan bebas utang"],
    correct: 0,
    explain: "Tepat! Kenaikan suku bunga membuat beban bunga pinjaman melonjak sehingga menggerus laba bersih."
  },
  {
    id: "mod3",
    tag: "Modul 3 • Instrumen & Filter Syariah",
    title: "Memilih Instrumen: Konvensional vs Syariah (DES)",
    theory: "Investor dapat memilih instrumen konvensional (deposito, obligasi negara/korporasi, saham umum) maupun syariah (sukuk, reksa dana syariah, saham DES OJK) sesuai prinsip masing-masing.",
    points: [
      "Instrumen pendapatan tetap (Obligasi/Sukuk) cocok untuk stabilitas arus kas; Saham cocok untuk pertumbuhan jangka panjang.",
      "Pada jalur syariah (DES OJK), perusahaan wajib memiliki bisnis halal dan rasio utang berbunga terhadap aset maksimal 45%.",
      "Perbankan konvensional atau emiten leverage tinggi tetap dapat dianalisis secara fundamental menggunakan rasio profitabilitas & valuasi universal."
    ],
    q: "Studi Kasus: Mengapa investor jangka panjang perlu memahami karakter risiko tiap instrumen?",
    opts: ["Agar tidak panik saat fluktuasi pasar dan menyesuaikan dengan tujuan waktu", "Agar bisa menebak harga tertinggi setiap hari"],
    correct: 0,
    explain: "Benar! Kesesuaian profil risiko dan horizon waktu adalah kunci keberhasilan portofolio."
  },
  {
    id: "mod4",
    tag: "Modul 4 • Laporan Keuangan",
    title: "Membedah Neraca, Laba Rugi & Arus Kas",
    theory: "Laporan keuangan adalah rapor objektif kesehatan bisnis untuk mencegah keputusan berdasarkan rumor atau ikut-ikutan (FOMO).",
    points: [
      "Neraca: Pastikan aset lancar mampu menutup utang jangka pendek dan struktur modal tetap terkendali.",
      "Laba Rugi: Periksa konsistensi pertumbuhan pendapatan serta ROE di atas 12–15%.",
      "Arus Kas Operasi (CFO): Laba bersih berkualitas wajib diikuti arus kas masuk yang positif."
    ],
    q: "Studi Kasus: Laba bersih perusahaan Rp 500 M, tapi Arus Kas Operasinya minus Rp 300 M selama 3 tahun beruntun. Artinya:",
    opts: ["Perusahaan sangat kaya uang tunai", "Waspada! Laba tertahan di piutang tanpa kas nyata masuk"],
    correct: 1,
    explain: "Akurat! Arus kas operasi yang terus negatif meski laba positif adalah sinyal bahaya kualitas laba."
  },
  {
    id: "mod5",
    tag: "Modul 5 • Valuasi & Risiko",
    title: "Menghitung Harga Wajar & Margin of Safety",
    theory: "Perusahaan bagus tetap berisiko jika dibeli terlalu mahal. Valuasi mengukur kewajaran harga pasar dibandingkan kinerja fundamentalnya.",
    points: [
      "PER & PBV membantu membandingkan harga saham terhadap laba dan nilai buku ekuitasnya.",
      "Rumus Benjamin Graham menggabungkan EPS dan BVPS untuk mengukur nilai intrinsik konservatif.",
      "Margin of Safety: beli di bawah estimasi harga wajar (diskon 20–30%) sebagai bantalan keamanan."
    ],
    q: "Studi Kasus: Estimasi harga wajar saham ABCD Rp 2.000. Dengan Margin of Safety 25%, harga beli idealnya:",
    opts: ["Rp 1.500 atau di bawahnya", "Rp 2.500 karena sedang tren naik"],
    correct: 0,
    explain: "Sempurna! Diskon 25% dari Rp 2.000 memberi batas aman pembelian di Rp 1.500."
  },
  {
    id: "mod6",
    tag: "Modul 6 • Strategi Pasar & Portofolio",
    title: "Arus Dana Institusi (Smart Money) & Diversifikasi",
    theory: "Pergerakan besar pasar digerakkan oleh institusi (dana pensiun, manajer investasi, dana asing). Investor ritel perlu mengelola portofolio secara terukur.",
    points: [
      "Perhatikan tren akumulasi volume jangka menengah dan rotasi sektor sesuai siklus ekonomi.",
      "Diversifikasi lintas sektor (misal perbankan, konsumer, energi, pendapatan tetap) meredam risiko gejolak satu sektor.",
      "Lakukan evaluasi berkala (rebalancing) setiap 6–12 bulan agar bobot risiko tetap terjaga."
    ],
    q: "Studi Kasus: Mengapa menaruh 100% modal hanya pada satu saham berisiko tinggi berbahaya?",
    opts: ["Jika perusahaan mengalami masalah mendadak, seluruh modal terancam tergerus", "Karena keuntungan jadi terlalu besar"],
    correct: 0,
    explain: "Tepat! Diversifikasi melindungi investor dari risiko spesifik satu perusahaan atau satu sektor."
  }
];

const dictionary = [
  { term: "PER (Price to Earnings)", cat: "Valuasi", def: "Harga saham dibagi laba per lembar saham (EPS). Mengukur perkiraan tahun balik modal berdasarkan laba saat ini." },
  { term: "PBV (Price to Book Value)", cat: "Valuasi", def: "Harga saham dibagi nilai ekuitas bersih per lembar saham." },
  { term: "ROE (Return on Equity)", cat: "Profitabilitas", def: "Persentase laba bersih dibandingkan total modal pemegang saham." },
  { term: "DAR (Debt to Asset Ratio)", cat: "Kesehatan", def: "Rasio total utang dibanding total aset perusahaan untuk mengukur tingkat leverage dan risiko gagal bayar." },
  { term: "DES (Daftar Efek Syariah)", cat: "Syariah", def: "Daftar efek OJK: kegiatan usaha halal, utang bunga/aset maksimal 45%, pendapatan non-halal maksimal 10%." },
  { term: "Obligasi & Sukuk", cat: "Pendapatan Tetap", def: "Obligasi adalah surat utang berbunga/kupon; Sukuk adalah bukti kepemilikan aset atau hak manfaat proyek berbasis syariah." },
  { term: "Smart Money / Institutional Flow", cat: "Pasar", def: "Aliran modal berskala besar dari investor institusi (manajer investasi, dana pensiun, asing) yang membentuk tren utama pasar." },
  { term: "Margin of Safety (MoS)", cat: "Manajemen Risiko", def: "Selisih diskon antara estimasi harga wajar dan harga beli untuk melindungi modal dari kesalahan analisis." },
  { term: "DCA (Dollar Cost Averaging)", cat: "Strategi", def: "Strategi investasi nominal tetap secara rutin tiap bulan tanpa menebak titik tertinggi atau terendah pasar." }
];
