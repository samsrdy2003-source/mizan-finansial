const modules = [
  {
    id: "mod1",
    tag: "Modul 1 • Fondasi",
    title: "Arus Kas Pribadi, Dana Darurat & Prinsip Mizan",
    theory: "Investasi tidak boleh memakai uang kebutuhan pokok atau utang. Prinsip Mizan menuntut pemisahan tegas antara dana darurat dan dana pertumbuhan.",
    points: [
      "Alokasikan minimal 20% penghasilan untuk tabungan & investasi di awal gajian.",
      "Dana darurat wajib di instrumen likuid & rendah risiko (reksa dana pasar uang / tabungan wadiah).",
      "Lunasi utang konsumtif berbunga tinggi sebelum membeli aset berisiko."
    ],
    q: "Studi Kasus: Budi punya tabungan Rp 15 juta, pengeluaran Rp 3 juta/bulan, dan belum punya dana darurat. Langkah tepat adalah:",
    opts: [
      "Langsung beli saham agar cepat untung besar",
      "Amankan Rp 15 juta sebagai dana darurat, lalu mulai investasi dari gaji bulan depan"
    ],
    correct: 1,
    explain: "Benar! Tanpa dana darurat, kebutuhan mendadak saat harga turun memaksa investor menjual rugi."
  },
  {
    id: "mod2",
    tag: "Modul 2 • Makroekonomi",
    title: "Membaca Suku Bunga (BI Rate/The Fed) & Inflasi",
    theory: "Harga aset dipengaruhi biaya uang (suku bunga) dan likuiditas global. Memahami kebijakan bank sentral membantu investor tidak melawan arus pasar.",
    points: [
      "Suku bunga naik -> beban bunga perusahaan naik, tekanan jangka pendek pada saham.",
      "Suku bunga turun -> likuiditas melonggar, mendorong ekspansi bisnis & harga saham.",
      "Inflasi menggerus nilai uang diam; aset produktif mampu mengalahkan inflasi."
    ],
    q: "Studi Kasus: Saat bank sentral menaikkan suku bunga acuan secara agresif, sektor mana yang paling tertekan?",
    opts: [
      "Perusahaan dengan rasio utang berbunga sangat besar",
      "Perusahaan dengan kas bersih melimpah dan bebas utang"
    ],
    correct: 0,
    explain: "Tepat! Kenaikan suku bunga membuat beban bunga pinjaman melonjak dan menggerus laba bersih."
  },
  {
    id: "mod3",
    tag: "Modul 3 • Keuangan Syariah",
    title: "Penyaringan Efek Syariah (DES / ISSI) & Akad",
    theory: "Investasi syariah melarang bisnis haram sekaligus membatasi struktur utang berbasis bunga melalui Daftar Efek Syariah (DES).",
    points: [
      "Kriteria DES OJK: Total utang berbasis bunga dibanding total aset maksimal 45%.",
      "Pendapatan non-halal dibanding total pendapatan maksimal 10%.",
      "Akad utama: Musyarakah/Mudharabah (bagi hasil), Sukuk (kepemilikan aset/manfaat), dan Wakalah."
    ],
    q: "Studi Kasus: PT XYZ menjual pakaian halal, total aset Rp 1.000 M, utang bank konvensional Rp 600 M. Apakah lolos saham syariah?",
    opts: [
      "Ya, karena produknya halal",
      "Tidak lolos, karena rasio utang berbunga mencapai 60% (melebihi batas 45%)"
    ],
    correct: 1,
    explain: "Benar! Screening syariah memeriksa kehalalan bisnis sekaligus batasan rasio utang ribawi."
  },
  {
    id: "mod4",
    tag: "Modul 4 • Laporan Keuangan",
    title: "Membedah Neraca, Laba Rugi & Arus Kas",
    theory: "Laporan keuangan adalah rapor kesehatan bisnis untuk mencegah pembelian saham berdasarkan rumor (FOMO).",
    points: [
      "Neraca: Pastikan Aset Lancar > Utang Jangka Pendek (Current Ratio > 1x).",
      "Laba Rugi: Cek konsistensi pertumbuhan laba dan ROE di atas 12–15%.",
      "Arus Kas Operasi (CFO): Laba sehat wajib diikuti arus kas operasi positif."
    ],
    q: "Studi Kasus: Perusahaan A mencetak laba Rp 500 M, tetapi Arus Kas Operasinya minus Rp 300 M selama 3 tahun beruntun. Artinya:",
    opts: [
      "Perusahaan sangat kaya uang tunai",
      "Waspada! Laba kemungkinan hanya tercatat di atas kertas tanpa kas nyata masuk"
    ],
    correct: 1,
    explain: "Akurat! Arus kas operasi negatif terus-menerus adalah sinyal bahaya kualitas laba."
  },
  {
    id: "mod5",
    tag: "Modul 5 • Valuasi & Risiko",
    title: "Menghitung Harga Wajar & Margin of Safety",
    theory: "Perusahaan bagus bisa menjadi investasi buruk jika dibeli terlalu mahal. Valuasi mengukur kewajaran harga saham dibanding kinerjanya.",
    points: [
      "PER: Perbandingan harga saham dengan laba per lembar saham (EPS).",
      "PBV: Perbandingan harga pasar dengan nilai modal bersih (ekuitas) per lembar saham.",
      "Margin of Safety: Beli di bawah estimasi harga wajar (diskon 20–30%) sebagai bantalan aman."
    ],
    q: "Studi Kasus: Harga wajar saham ABCD adalah Rp 2.000. Dengan Margin of Safety 25%, di harga berapa Anda mulai membeli?",
    opts: [
      "Rp 1.500 atau di bawahnya",
      "Rp 2.500 karena sedang tren naik"
    ],
    correct: 0,
    explain: "Sempurna! Diskon 25% dari Rp 2.000 adalah Rp 1.500 sebagai batas aman pembelian."
  }
];

const dictionary = [
  { term: "PER (Price to Earnings)", cat: "Valuasi", def: "Harga saham dibagi laba per lembar saham (EPS). Mengukur perkiraan tahun balik modal berdasarkan laba saat ini." },
  { term: "PBV (Price to Book Value)", cat: "Valuasi", def: "Harga saham dibagi nilai modal bersih (ekuitas) per lembar saham." },
  { term: "ROE (Return on Equity)", cat: "Profitabilitas", def: "Persentase laba bersih dibandingkan total modal pemegang saham." },
  { term: "DES (Daftar Efek Syariah)", cat: "Syariah", def: "Daftar efek syariah OJK: bisnis halal, utang bunga/aset maksimal 45%, pendapatan non-halal maksimal 10%." },
  { term: "Sukuk", cat: "Syariah", def: "Surat berharga syariah bukti kepemilikan aset atau hak manfaat proyek, bukan surat utang berbunga." },
  { term: "Gharar & Maysir", cat: "Syariah", def: "Gharar adalah ketidakjelasan akad; Maysir adalah spekulasi untung-untungan tanpa analisis." },
  { term: "Margin of Safety (MoS)", cat: "Risiko", def: "Selisih diskon antara harga wajar aset dan harga belinya untuk melindungi modal." },
  { term: "DCA (Dollar Cost Averaging)", cat: "Strategi", def: "Investasi nominal tetap secara rutin tiap bulan tanpa menebak puncak atau dasar harga." }
];
