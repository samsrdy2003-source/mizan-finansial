const modules = [
  {
    id: "mod1",
    tag: "Modul 1 • Fondasi Global",
    title: "Arus Kas Pribadi, Dana Darurat & Keseimbangan",
    theory: "Aturan emas finansial lintas negara: jangan berinvestasi memakai dana kebutuhan pokok atau utang konsumtif. Pisahkan dana perlindungan (darurat) dari dana pertumbuhan.",
    points: [
      "Sisihkan minimal 20% penghasilan di awal bulan untuk tabungan & aset produktif.",
      "Dana darurat (6–12x pengeluaran bulanan) wajib berada di instrumen likuid & rendah risiko.",
      "Lunasi utang berbunga tinggi sebelum mengejar imbal hasil pasar modal."
    ],
    q: "Studi Kasus: Tabungan setara 5 bulan pengeluaran, belum ada dana darurat terpisah. Langkah tepat:",
    opts: ["Langsung beli aset berisiko tinggi agar cepat untung", "Jadikan dana darurat dulu, mulai investasi dari penghasilan bulan berikutnya"],
    correct: 1,
    explain: "Benar! Dana darurat mencegah penjualan paksa saat kebutuhan mendadak."
  },
  {
    id: "mod2",
    tag: "Modul 2 • Makroekonomi Global",
    title: "Membaca Suku Bunga Bank Sentral & Inflasi",
    theory: "Kebijakan suku bunga bank sentral (The Fed, ECB, BoJ, BI, SAMA, dll.) menentukan biaya modal, imbal hasil obligasi, dan arus likuiditas lintas negara.",
    points: [
      "Suku bunga naik -> biaya pinjaman naik, obligasi/deposito lebih menarik, tekanan jangka pendek pada saham.",
      "Suku bunga turun -> likuiditas melonggar, biaya ekspansi turun, mendorong aset pertumbuhan.",
      "Inflasi menggerus daya beli kas; aset produktif membantu menjaga nilai riil jangka panjang."
    ],
    q: "Studi Kasus: Saat bank sentral menaikkan suku bunga acuan secara agresif, emiten mana yang paling tertekan?",
    opts: ["Perusahaan dengan utang berbunga besar", "Perusahaan dengan kas bersih kuat dan utang rendah"],
    correct: 0,
    explain: "Tepat! Kenaikan suku bunga menaikkan beban bunga dan menekan laba bersih."
  },
  {
    id: "mod3",
    tag: "Modul 3 • Instrumen & Filter Syariah",
    title: "Instrumen Global: Konvensional vs Syariah",
    theory: "Investor di berbagai negara dapat memilih instrumen konvensional (deposito, obligasi, ETF/saham umum) maupun syariah (sukuk, reksa dana syariah, saham tersaring sesuai standar lokal/AAOIFI/DES).",
    points: [
      "Pendapatan tetap (obligasi/sukuk) menjaga stabilitas arus kas; saham cocok untuk pertumbuhan jangka panjang.",
      "Filter syariah umumnya mensyaratkan usaha halal dan batas rasio utang/aset (misal ≤ 45% pada acuan DES atau batas konservatif pasar lain).",
      "Emiten keuangan/leverage tinggi tetap bisa dievaluasi secara fundamental dengan rasio profitabilitas & valuasi universal."
    ],
    q: "Studi Kasus: Mengapa investor jangka panjang perlu memahami karakter risiko tiap instrumen?",
    opts: ["Agar tidak panik saat volatilitas dan menyesuaikan horizon waktu", "Agar bisa menebak puncak harga setiap hari"],
    correct: 0,
    explain: "Benar! Kesesuaian profil risiko dan horizon waktu menjaga konsistensi portofolio."
  },
  {
    id: "mod4",
    tag: "Modul 4 • Laporan Keuangan",
    title: "Neraca, Laba Rugi & Arus Kas",
    theory: "Laporan keuangan adalah rapor objektif lintas negara untuk menghindari keputusan berbasis rumor atau FOMO.",
    points: [
      "Neraca: pastikan likuiditas jangka pendek dan struktur modal terkendali.",
      "Laba Rugi: cek konsistensi pendapatan serta ROE di atas 12–15%.",
      "Arus Kas Operasi (CFO): laba berkualitas perlu didukung kas masuk yang sehat."
    ],
    q: "Studi Kasus: Laba bersih tinggi, tetapi Arus Kas Operasi negatif 3 tahun beruntun. Artinya:",
    opts: ["Kas perusahaan melimpah", "Waspada! Laba belum terkonversi menjadi kas nyata"],
    correct: 1,
    explain: "Akurat! Arus kas operasi negatif berulang adalah sinyal kehati-hatian kualitas laba."
  },
  {
    id: "mod5",
    tag: "Modul 5 • Valuasi & Risiko",
    title: "Harga Wajar & Margin of Safety",
    theory: "Bisnis yang kuat tetap berisiko jika dibeli terlalu mahal. Valuasi menguji harga pasar terhadap fundamental.",
    points: [
      "P/E dan P/B membandingkan harga terhadap laba dan nilai buku ekuitas.",
      "Rumus Benjamin Graham menggabungkan EPS dan BVPS sebagai estimasi konservatif.",
      "Margin of Safety: beli di bawah estimasi nilai wajar (diskon 20–30%) sebagai bantalan."
    ],
    q: "Studi Kasus: Estimasi nilai wajar 100 unit. Dengan Margin of Safety 25%, batas beli idealnya:",
    opts: ["75 atau di bawahnya", "125 karena harga sedang naik"],
    correct: 0,
    explain: "Sempurna! Diskon 25% memberi ruang pengaman terhadap kesalahan proyeksi."
  },
  {
    id: "mod6",
    tag: "Modul 6 • Strategi Portofolio",
    title: "Arus Institusi (Smart Money) & Diversifikasi",
    theory: "Pergerakan besar pasar dipengaruhi dana institusi (dana pensiun, manajer aset, arus lintas negara). Investor ritel perlu mengatur bobot risiko.",
    points: [
      "Pantau akumulasi volume menengah dan rotasi sektor lintas siklus ekonomi.",
      "Diversifikasi lintas negara, mata uang, dan sektor meredam guncangan tunggal.",
      "Lakukan rebalancing berkala (6–12 bulan) agar alokasi tetap sesuai tujuan."
    ],
    q: "Studi Kasus: Mengapa menaruh 100% modal pada satu aset berisiko tinggi berbahaya?",
    opts: ["Satu guncangan bisa menggerus sebagian besar modal", "Karena potensi imbal hasilnya terlalu besar"],
    correct: 0,
    explain: "Tepat! Diversifikasi mengurangi risiko konsentrasi pada satu emiten atau negara."
  }
];

const dictionary = [
  { term: "P/E (Price to Earnings)", cat: "Valuasi", def: "Harga saham dibagi laba per saham (EPS) untuk memperkirakan periode balik modal." },
  { term: "P/B (Price to Book Value)", cat: "Valuasi", def: "Harga saham dibagi nilai buku bersih per saham." },
  { term: "ROE (Return on Equity)", cat: "Profitabilitas", def: "Persentase laba bersih terhadap ekuitas pemegang saham." },
  { term: "DAR (Debt to Asset Ratio)", cat: "Kesehatan", def: "Total utang dibagi total aset untuk mengukur tingkat leverage dan solvabilitas." },
  { term: "Shariah Screen / DES", cat: "Syariah", def: "Penyaringan emiten berbasis kepatuhan usaha halal serta batas rasio utang dan pendapatan non-halal." },
  { term: "Bonds & Sukuk", cat: "Pendapatan Tetap", def: "Obligasi adalah instrumen utang berbunga; sukuk berbasis aset/manfaat yang selaras prinsip syariah." },
  { term: "Smart Money / Institutional Flow", cat: "Pasar", def: "Aliran modal institusi besar yang memengaruhi tren utama pasar." },
  { term: "Margin of Safety (MoS)", cat: "Manajemen Risiko", def: "Selisih diskon antara nilai wajar dan harga beli untuk meredam kesalahan analisis." },
  { term: "DCA (Dollar Cost Averaging)", cat: "Strategi", def: "Investasi nominal tetap secara berkala tanpa bergantung pada tebakan puncak atau dasar pasar." }
];

const DATA_I18N = {
  en: {
    modules: [
      {
        id: "mod1",
        tag: "Module 1 • Global Foundation",
        title: "Personal Cash Flow, Emergency Fund & Balance",
        theory: "Global golden rule: never invest essential living funds or high-cost consumer debt. Separate emergency protection from growth capital.",
        points: [
          "Allocate at least 20% of income at the start of the month to savings & productive assets.",
          "Keep an emergency fund (6–12x monthly expenses) in liquid, low-risk instruments.",
          "Clear high-interest debt before chasing capital market returns."
        ],
        q: "Case Study: Savings cover 5 months of expenses with no separate emergency fund. Best step:",
        opts: ["Buy high-risk assets immediately for fast gains", "Ring-fence the emergency fund first, invest from next month's income"],
        correct: 1,
        explain: "Correct! Emergency reserves prevent forced selling during shocks."
      },
      {
        id: "mod2",
        tag: "Module 2 • Global Macro",
        title: "Central Bank Rates & Inflation",
        theory: "Central bank policy rates (Fed, ECB, BoJ, BI, SAMA, etc.) shape borrowing costs, bond yields, and cross-border liquidity.",
        points: [
          "Rate hikes -> higher borrowing costs, firmer yields, near-term equity pressure.",
          "Rate cuts -> looser liquidity, cheaper financing, supporting risk assets.",
          "Inflation erodes idle cash; productive assets help preserve real value."
        ],
        q: "Case Study: During aggressive rate hikes, which issuer faces the heaviest pressure?",
        opts: ["High debt-load issuers", "Net-cash issuers with low leverage"],
        correct: 0,
        explain: "Spot on! Higher rates increase interest burdens and compress earnings."
      },
      {
        id: "mod3",
        tag: "Module 3 • Instruments & Shariah Screen",
        title: "Global Instruments: Conventional vs Shariah",
        theory: "Investors worldwide can use conventional instruments (deposits, bonds, broad ETFs/equities) or Shariah-aligned options (sukuk, Islamic funds, screened equities under local/AAOIFI/DES standards).",
        points: [
          "Fixed income (bonds/sukuk) stabilizes cash flow; equities support long-term growth.",
          "Shariah screens require halal core operations and debt/asset ceilings (e.g., ≤ 45% DES or local benchmarks).",
          "Financials and leveraged firms can still be reviewed via universal profitability & valuation metrics."
        ],
        q: "Case Study: Why map each instrument's risk profile to your horizon?",
        opts: ["To avoid panic during volatility and match time goals", "To predict daily peaks"],
        correct: 0,
        explain: "Right! Horizon alignment keeps allocation disciplined."
      },
      {
        id: "mod4",
        tag: "Module 4 • Financial Statements",
        title: "Balance Sheet, Income Statement & Cash Flow",
        theory: "Financial statements provide an objective cross-market check against rumors and FOMO.",
        points: [
          "Balance sheet: verify near-term liquidity and capital structure.",
          "Income statement: check revenue consistency and ROE above 12–15%.",
          "Operating cash flow (CFO): quality earnings should be backed by cash generation."
        ],
        q: "Case Study: Strong earnings, but negative CFO for 3 straight years. What does it signal?",
        opts: ["Excess idle cash", "Caution! Earnings may not be converting into cash"],
        correct: 1,
        explain: "Accurate! Persistent negative CFO is a warning sign for earnings quality."
      },
      {
        id: "mod5",
        tag: "Module 5 • Valuation & Risk",
        title: "Fair Value & Margin of Safety",
        theory: "Strong businesses can still be risky if overpaid. Valuation tests market price against fundamentals.",
        points: [
          "P/E and P/B benchmark price against earnings and book equity.",
          "Benjamin Graham's formula blends EPS and BVPS for a conservative estimate.",
          "Margin of Safety: buy below fair value (20–30% discount) as a buffer."
        ],
        q: "Case Study: Fair value is 100 units. With a 25% Margin of Safety, ideal entry is:",
        opts: ["75 or below", "125 due to upward momentum"],
        correct: 0,
        explain: "Exactly! A 25% discount cushions estimation error."
      },
      {
        id: "mod6",
        tag: "Module 6 • Portfolio Strategy",
        title: "Institutional Flow & Diversification",
        theory: "Major moves reflect institutional capital (pensions, asset managers, cross-border flows). Retail investors need structured risk weights.",
        points: [
          "Track medium-term volume accumulation and sector rotation across cycles.",
          "Diversify across countries, currencies, and sectors to reduce single-point risk.",
          "Rebalance every 6–12 months to keep risk weights intact."
        ],
        q: "Case Study: Why is 100% allocation to one high-risk asset dangerous?",
        opts: ["One shock can impair most of the capital", "Because upside becomes too large"],
        correct: 0,
        explain: "True! Diversification limits single-issuer and country concentration."
      }
    ],
    dictionary: [
      { term: "P/E (Price to Earnings)", cat: "Valuation", def: "Share price divided by EPS to gauge approximate payback years." },
      { term: "P/B (Price to Book Value)", cat: "Valuation", def: "Share price divided by net book value per share." },
      { term: "ROE (Return on Equity)", cat: "Profitability", def: "Net income as a percentage of shareholders' equity." },
      { term: "DAR (Debt to Asset Ratio)", cat: "Health", def: "Total debt divided by total assets, measuring leverage and solvency." },
      { term: "Shariah Screen / DES", cat: "Shariah", def: "Equity screening based on halal operations plus debt and non-halal income limits." },
      { term: "Bonds & Sukuk", cat: "Fixed Income", def: "Bonds are interest-bearing debt; sukuk represent asset/usufruct-linked Shariah claims." },
      { term: "Smart Money / Institutional Flow", cat: "Market", def: "Large institutional capital flows shaping primary market trends." },
      { term: "Margin of Safety (MoS)", cat: "Risk Management", def: "Discount between estimated intrinsic value and entry price." },
      { term: "DCA (Dollar Cost Averaging)", cat: "Strategy", def: "Investing a fixed amount periodically regardless of short-term price swings." }
    ]
  },
  ar: {
    modules: [
      {
        id: "mod1",
        tag: "الوحدة 1 • الأساسيات العالمية",
        title: "التدفق النقدي الشخصي وصندوق الطوارئ",
        theory: "قاعدة عالمية: لا تستثمر أموال المعيشة الأساسية أو الديون الاستهلاكية المرتفعة. افصل صندوق الطوارئ عن رأس مال النمو.",
        points: [
          "خصص 20% على الأقل من الدخل بداية الشهر للادخار والأصول المنتجة.",
          "احتفظ بصندوق طوارئ (6–12 ضعف المصروفات الشهرية) في أدوات سائلة منخفضة المخاطر.",
          "خفّض الديون عالية التكلفة قبل مطاردة عوائد السوق."
        ],
        q: "حالة: الادخار يغطي 5 أشهر من المصروفات دون صندوق طوارئ مستقل. الخطوة الأنسب:",
        opts: ["شراء أصول عالية المخاطر فوراً", "اعتماد صندوق الطوارئ أولاً والبدء من دخل الشهر التالي"],
        correct: 1,
        explain: "صحيح! صندوق الطوارئ يمنع البيع الاضطراري عند الطوارئ."
      }
    ],
    dictionary: [
      { term: "مكرر الربحية (P/E)", cat: "التقييم", def: "سعر السهم مقسوماً على ربحية السهم (EPS)." },
      { term: "القيمة الدفترية (P/B)", cat: "التقييم", def: "سعر السهم مقسوماً على صافي حقوق الملكية للسهم." },
      { term: "العائد على حقوق الملكية (ROE)", cat: "الربحية", def: "نسبة صافي الربح إلى حقوق المساهمين." },
      { term: "نسبة الديون إلى الأصول", cat: "السلامة المالية", def: "إجمالي الديون مقسوماً على إجمالي الأصول." }
    ]
  }
};

function getLocalizedData(lang) {
  const code = (lang || (window.MIZAN_LOCALE && window.MIZAN_LOCALE.lang) || "id").toLowerCase();
  if (code === "id") return { modules, dictionary };
  const pack = DATA_I18N[code] || DATA_I18N.en;
  const mergedModules = modules.map(base => {
    const hit = (pack.modules || []).find(m => m.id === base.id) || (DATA_I18N.en.modules || []).find(m => m.id === base.id) || {};
    return {
      ...base,
      tag: hit.tag || base.tag,
      title: hit.title || base.title,
      theory: hit.theory || base.theory,
      points: Array.isArray(hit.points) && hit.points.length ? hit.points : base.points,
      q: hit.q || base.q,
      opts: Array.isArray(hit.opts) && hit.opts.length ? hit.opts : base.opts,
      correct: typeof hit.correct === "number" ? hit.correct : base.correct,
      explain: hit.explain || base.explain
    };
  });
  const mergedDict = dictionary.map((base, idx) => {
    const hit = (pack.dictionary && pack.dictionary[idx]) || (DATA_I18N.en.dictionary && DATA_I18N.en.dictionary[idx]) || {};
    return { term: hit.term || base.term, cat: hit.cat || base.cat, def: hit.def || base.def };
  });
  return { modules: mergedModules, dictionary: mergedDict };
}
