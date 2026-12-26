// Kategori 2: Penyakit Kronis & Program Prolanis (5 kasus)
export const KRONIS_CASES = [
  {
    id: 'hipertensi',
    title: 'Hipertensi Esensial Derajat II',
    category: 'kronis',
    storyDay: 1,
    difficulty: 1,
    icd10: 'I10',
    skdi: '4A',
    patient: {
      name: 'Ibu Sri Wahyuni',
      age: 54,
      sex: 'P',
      job: 'Ibu Rumah Tangga',
      payment: 'BPJS Prolanis',
      address: 'Jl. Diponegoro No. 41',
      expression: 'dizzy',
      traits: ['hijab', 'elderly'],
      greeting: 'Dok, tengkuk saya terasa kencang dan kepala pusing berat sejak 2 hari, katanya tensi saya sering tinggi.',
      greetingRemote: 'Dok, leher belakang tegang sekali deng kepala pusing, waktu posyandu tensi tinggi.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Tengkuk kencang & sakit kepala sejak 2 hari',
    topics: [
      {
        id: 'nyeri',
        label: 'Ciri Nyeri Kepala & Red Flag',
        keywords: ['pusing', 'sakit kepala', 'tengkuk', 'nyeri dada', 'sesak', 'pandangan', 'kabur', 'lemas', 'bicara', 'pelo'],
        answer: 'Tengkuk kencang dan kepala berat aja Dok. Tidak nyeri dada, tidak sesak, pandangan tidak kabur, tangan kaki tidak ada yang lemas.',
        answerRemote: 'Cuma kepala berat deng leher tegang. Tra ada sesak, tra ada sakit dada atau mata kabur.'
      },
      {
        id: 'riwayat',
        label: 'Riwayat HT & Pengobatan',
        keywords: ['riwayat', 'tensi', 'sebelumnya', 'obat', 'rutin', 'keluarga', 'gula', 'alergi'],
        answer: 'Dulu di posyandu pernah dibilang 150/90 tapi belum pernah rutin minum obat. Ibu saya juga darah tinggi. Tidak ada alergi.',
        answerRemote: 'Pernah tinggi waktu cek di posyandu tapi beta tra minum obat. Tra ada alergi.'
      },
      {
        id: 'gaya_hidup',
        label: 'Pola Makan & Garam',
        keywords: ['makan', 'garam', 'asin', 'kopi', 'olahraga', 'tidur', 'stres'],
        answer: 'Saya hobi banget makan ikan asin sama gorengan Dok, jarang olahraga.',
        answerRemote: 'Suka makan asin-asin deng gorengan, jarang olahraga.'
      }
    ],
    pf: {
      required: ['ttv', 'jantung', 'paru'],
      optional: ['antropometri', 'neurologis'],
      findings: {
        ttv: { text: 'TD 166/102 (ulang 5 mnt: 164/100) | N 80x/m | RR 18x/m | S 36.6°C | SpO2 99%', abnormal: true },
        jantung: { text: 'BJ I-II reguler, murmur (-), gallop (-), tidak ada kardiomegali klinis', abnormal: false },
        paru: { text: 'Vesikuler +/+, ronkhi (-)', abnormal: false },
        neurologis: { text: 'Defisit neurologis fokal (-), motorik 5/5 semua ekstremitas', abnormal: false },
        antropometri: { text: 'BB 72 kg | TB 156 cm | IMT 29.6 (obesitas grade I)', abnormal: true }
      }
    },
    labs: {
      required: ['gds'],
      optional: ['lipid', 'urinalisis', 'ekg'],
      results: {
        gds: { text: 'GDS 118 mg/dL (normal)', abnormal: false },
        lipid: { text: 'Kolesterol Total 214 mg/dL (borderline)', abnormal: true },
        urinalisis: { text: 'Proteinurin negatif (-)', abnormal: false },
        ekg: { text: 'Irama sinus normal, belum tampak LVH', abnormal: false }
      }
    },
    diagnosis: {
      canonical: 'Hipertensi Esensial Derajat II (Tanpa Krisis)',
      aliases: ['hipertensi', 'hipertensi esensial', 'hipertensi derajat 2', 'hipertensi grade 2', 'ht', 'ht grade 2', 'darah tinggi', 'hypertension']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'amlodipine', substitutes: ['captopril'] }],
      optionalMeds: ['captopril', 'paracetamol'],
      forbiddenMeds: ['nifedipine'],
      requiredProcs: ['edukasi_gaya_hidup'],
      optionalProcs: [],
      pearl: 'TD 164/100 tanpa tanda kerusakan organ target = Hipertensi Grade II (bukan krisis hipertensi!). Mulai monoterapi/kombinasi Fornas: Amlodipine 5–10 mg 1x1 (atau Captopril) + restriksi garam (<5g/hari), diet DASH, aktivitas fisik 150 mnt/mgg. JANGAN turunkan tensi drastis dengan Nifedipine SL!'
    }
  },

  {
    id: 'dm_tipe2',
    title: 'Diabetes Melitus Tipe 2 Baru',
    category: 'kronis',
    storyDay: 2,
    difficulty: 2,
    icd10: 'E11',
    skdi: '4A',
    patient: {
      name: 'Pak Agus Salim',
      age: 49,
      sex: 'L',
      job: 'Sopir Angkot',
      payment: 'BPJS Mandiri',
      address: 'Jl. Merdeka No. 92',
      expression: 'weak',
      traits: ['glasses', 'peci'],
      greeting: 'Dok, akhir-akhir ini saya kok gampang haus, sering kencing malam, tapi badan malah kurusan terus.',
      greetingRemote: 'Dok, malam sering bangun kencing 5 kali, haus terus, makan banyak tapi badan turun terus.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Sering kencing malam, mudah haus & penurunan BB',
    topics: [
      {
        id: 'trias',
        label: '3P (Poliuria/Polidipsia/Polifagia)',
        keywords: ['kencing', 'pipis', 'haus', 'makan', 'lapar', 'berat', 'bb', 'turun', 'kapan', 'lama'],
        answer: 'Sudah 2 bulan Dok! Malam bangun kencing 4-5 kali, haus terus walau sudah minum banyak, makan lahap tapi berat turun 6 kg.',
        answerRemote: 'Sudah 2 bulan Dok, malam kencing terus, haus betul, berat badan susut.'
      },
      {
        id: 'komplikasi',
        label: 'Komplikasi / Red Flag (DKA)',
        keywords: ['kesemutan', 'kebas', 'luka', 'kabur', 'mata', 'mual', 'muntah', 'nyeri perut', 'sesak', 'koma'],
        answer: 'Telapak kaki kadang agak kesemutan Dok. Tidak ada luka yang susah sembuh, tidak mual muntah, tidak sesak.',
        answerRemote: 'Kaki agak kebas sedikit, tak ada luka, tak ada mual muntah.'
      },
      {
        id: 'keluarga',
        label: 'Riwayat Keluarga & Gaya Hidup',
        keywords: ['keluarga', 'ayah', 'ibu', 'gula', 'manis', 'teh', 'riwayat', 'alergi', 'obat'],
        answer: 'Ayah saya dulu punya kencing manis. Saya tiap narik angkot pasti minum teh manis dingin 3 gelas sehari. Tidak ada alergi obat.',
        answerRemote: 'Orang tua ada kencing manis, saya tiap hari suka minum kopi manis.'
      }
    ],
    pf: {
      required: ['ttv', 'antropometri'],
      optional: ['kulit_ekstremitas', 'status_hidrasi'],
      findings: {
        ttv: { text: 'TD 134/84 | N 82x/m | RR 18x/m | S 36.7°C | SpO2 98%', abnormal: false },
        antropometri: { text: 'BB 74 kg | TB 166 cm | IMT 26.9 (overweight/obesitas sentral, LP 96 cm)', abnormal: true },
        kulit_ekstremitas: { text: 'Tidak ada ulkus/luka diabetik pada kedua kaki, pulsasi DP teraba baik', abnormal: false },
        status_hidrasi: { text: 'Turgor baik, tidak ada napas Kussmaul/bau aseton', abnormal: false }
      }
    },
    labs: {
      required: ['gds'],
      optional: ['gdp_hba1c', 'urinalisis', 'lipid'],
      results: {
        gds: { text: 'GDS 286 mg/dL (TINGGI!)', abnormal: true },
        gdp_hba1c: { text: 'GDP 184 mg/dL | HbA1c 8.6%', abnormal: true },
        urinalisis: { text: 'Glukosuria (+++), Keton NEGATIF', abnormal: true },
        lipid: { text: 'Trigliserida 220 mg/dL | LDL 142 mg/dL', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Diabetes Melitus (DM) Tipe 2',
      aliases: ['dm', 'dm tipe 2', 'diabetes', 'diabetes melitus', 'diabetes melitus tipe 2', 'kencing manis', 'dm2', 't2dm', 'type 2 diabetes']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'metformin' }],
      optionalMeds: ['glimepiride'],
      forbiddenMeds: ['dexamethasone'],
      requiredProcs: ['edukasi_gaya_hidup'],
      optionalProcs: [],
      pearl: 'Kriteria diagnosis DM (PERKENI): gejala klasik 3P + GDS ≥ 200 mg/dL (286 mg/dL) sudah menegakkan diagnosis! Lini pertama FKTP tanpa kontraindikasi ginjal adalah Metformin 500 mg (dimulai 1x–2x/hari sesudah makan) + edukasi 4 pilar DM (edukasi, diet, olahraga, obat) dan kontrol Prolanis!'
    }
  },

  {
    id: 'asma_ringan_sedang',
    title: 'Asma Bronkial Eksaserbasi Ringan-Sedang',
    category: 'kronis',
    storyDay: 2,
    difficulty: 2,
    icd10: 'J45.9',
    skdi: '4A',
    patient: {
      name: 'Rina Marlina',
      age: 26,
      sex: 'P',
      job: 'Guru SD',
      payment: 'BPJS',
      address: 'Jl. Cempaka No. 19',
      expression: 'cough',
      traits: ['hijab', 'sweat'],
      greeting: 'Dok, dada saya bunyi ngik-ngik dan sesak sejak subuh habis beresin gudang berdebu.',
      greetingRemote: 'Dok, dada rasa sempit bunyi mengi sejak pagi tadi kena debu di rumah.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Sesak napas & mengi sejak subuh',
    topics: [
      {
        id: 'pemicu',
        label: 'Pemicu & Onset',
        keywords: ['kapan', 'sejak', 'pemicu', 'debu', 'dingin', 'alergi', 'malam', 'aktivitas'],
        answer: 'Sejak subuh tadi Dok, habis bersih-bersih rumah yang banyak debu. Memang sering kambuh kalau kena debu atau udara dingin.',
        answerRemote: 'Tadi pagi habis sapu debu langsung sesak dan bunyi ngik-ngik.'
      },
      {
        id: 'berat',
        label: 'Derajat Serangan Asma',
        keywords: ['bicara', 'kalimat', 'berat', 'biru', 'pingsan', 'batuk', 'dahak', 'demam'],
        answer: 'Saya masih bisa bicara dalam kalimat/frasa pendek Dok, tidak demam, tidak ada dahak hijau. Lebih nyaman duduk tegak.',
        answerRemote: 'Masih bisa ngomong kalimat, tra ada demam, lebih enak duduk tegak.'
      },
      {
        id: 'riwayat',
        label: 'Riwayat Asma & Inhaler',
        keywords: ['riwayat', 'asma', 'inhaler', 'salbutamol', 'obat', 'sebelumnya', 'keluarga', 'icu'],
        answer: 'Punya riwayat asma sejak kecil Dok, inhaler di rumah kebetulan habis tadi malam. Belum pernah sampai masuk ICU.',
        answerRemote: 'Memang ada asma dari kecil, obat semprot habis.'
      }
    ],
    pf: {
      required: ['ttv', 'paru'],
      optional: ['keadaan_umum', 'jantung'],
      findings: {
        ttv: { text: 'TD 120/78 | N 108x/m | RR 24x/m | S 36.8°C | SpO2 95%', abnormal: true },
        keadaan_umum: { text: 'Tampak sesak ringan-sedang, bicara frasa penuh, duduk agak membungkuk', abnormal: true },
        paru: { text: 'Ekspirasi memanjang, wheezing ekspiratoir bilateral (+/+), retraksi minimal', abnormal: true },
        jantung: { text: 'Takikardia ringan reguler, tidak ada murmur', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Asma Bronkial Eksaserbasi Ringan-Sedang',
      aliases: ['asma', 'asma bronkial', 'serangan asma', 'asma akut', 'asma eksaserbasi', 'asthma', 'asma ringan sedang']
    },
    management: {
      disposition: 'OBSERVASI',
      allowedDispositions: ['OBSERVASI', 'PULANG'],
      requiredMeds: [{ id: 'salbutamol_neb' }],
      optionalMeds: ['dexamethasone'],
      forbiddenMeds: [],
      requiredProcs: ['nebulisasi', 'o2_terapi'],
      optionalProcs: ['monitor_ttv'],
      pearl: 'Asma eksaserbasi ringan-sedang (SpO2 95%, bicara kalimat, N <120): berikan SABA (Salbutamol nebulisasi 2.5 mg / MDI 4–10 puff) dapat diulang tiap 20 mnt jam pertama, oksigen target SpO2 93–95%, dan kortikosteroid sistemik bila respons parsial. Edukasi kontrol & hindari pencetus!'
    }
  },

  {
    id: 'gerd_dispepsia',
    title: 'GERD / Sindrom Dispepsia',
    category: 'kronis',
    storyDay: 1,
    difficulty: 1,
    icd10: 'K21.9',
    skdi: '4A',
    patient: {
      name: 'Farah Diba',
      age: 28,
      sex: 'P',
      job: 'Desainer Grafis',
      payment: 'BPJS',
      address: 'Jl. Setiabudi No. 11',
      expression: 'pain',
      traits: ['glasses'],
      greeting: 'Dok, ulu hati saya perih dan dada terasa panas terbakar habis makan pedas, mulut juga terasa asam.',
      greetingRemote: 'Dok, dada rasa panas naik ke leher, mulut pahit asam habis makan malam langsung tidur.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Nyeri ulu hati, rasa terbakar di dada & mulut asam',
    topics: [
      {
        id: 'ciri',
        label: 'Heartburn & Regurgitasi',
        keywords: ['nyeri', 'perih', 'panas', 'dada', 'ulu hati', 'asam', 'pahit', 'kapan', 'makan', 'tidur'],
        answer: 'Sudah 1 minggu ini sering kambuh Dok. Terasa panas di tengah dada naik ke tenggorok, mulut pahit asam terutama kalau habis makan langsung rebahan.',
        answerRemote: 'Sudah seminggu Dok, rasa panas di dada naik ke tenggorokan habis makan.'
      },
      {
        id: 'redflag_gi',
        label: 'Alarm Signs GI / Jantung',
        keywords: ['bab', 'hitam', 'darah', 'muntah', 'berat', 'turun', 'menelan', 'sesak', 'keringat', 'menjalar', 'lengan'],
        answer: 'Tidak pernah muntah darah, BAB tidak hitam, tidak nyeri menjalar ke lengan/rahang, tidak keringat dingin. Berat badan stabil.',
        answerRemote: 'Tak ada muntah darah, tak ada BAB hitam, tak ada menjalar ke tangan kiri.'
      },
      {
        id: 'pemicu',
        label: 'Pola Makan & Obat',
        keywords: ['pedas', 'kopi', 'asam', 'telat', 'stres', 'nsaid', 'obat', 'alergi', 'hamil'],
        answer: 'Sering telat makan karena deadline, minum kopi 3 gelas sehari, hobi seblak pedas. Tidak rutin minum jamu/NSAID, tidak alergi.',
        answerRemote: 'Sering telat makan, hobi kopi dan pedas.'
      }
    ],
    pf: {
      required: ['ttv', 'abdomen'],
      optional: ['jantung', 'paru'],
      findings: {
        ttv: { text: 'TD 114/74 | N 78x/m | RR 16x/m | S 36.5°C | SpO2 99%', abnormal: false },
        abdomen: { text: 'Supel, nyeri tekan ringan epigastrium (+), defans (-), BU normal', abnormal: true },
        jantung: { text: 'BJ I-II reguler, normal', abnormal: false },
        paru: { text: 'Vesikuler +/+, normal', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'GERD (Gastroesophageal Reflux Disease) / Dispepsia',
      aliases: ['gerd', 'gastroesophageal reflux', 'dispepsia', 'sindrom dispepsia', 'dyspepsia', 'maag', 'gastritis', 'refluks asam lambung']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'omeprazole', substitutes: ['antasida'] }],
      optionalMeds: ['antasida', 'domperidone'],
      forbiddenMeds: ['ibuprofen', 'asam_mefenamat', 'na_diklofenak', 'aspirin', 'dexamethasone'],
      requiredProcs: ['edukasi_gaya_hidup'],
      optionalProcs: [],
      pearl: 'Terdapat heartburn & regurgitasi asam tanpa alarm signs (usia <55 thn, tanpa melena/hematemesis/penurunan BB). Lini pertama Fornas = PPI (Omeprazole 20 mg 1x1 ac pagi 2–4 minggu) ± antasida/prokinetik + hindari makan pedas/kopi/tidur <2–3 jam pasca makan. HINDARI NSAID!'
    }
  },

  {
    id: 'gout_akut',
    title: 'Artritis Gout Akut',
    category: 'kronis',
    storyDay: 3,
    difficulty: 2,
    icd10: 'M10.9',
    skdi: '4A',
    patient: {
      name: 'Pak Darmawan',
      age: 48,
      sex: 'L',
      job: 'Pedagang Kuliner',
      payment: 'BPJS',
      address: 'Jl. Pasar Baru No. 7',
      expression: 'pain',
      traits: ['peci'],
      greeting: 'Dok, jempol kaki kanan saya mendadak bengkak merah dan nyeri banget sejak tadi subuh, kena sprei aja sakit!',
      greetingRemote: 'Dok, ibu jari kaki kanan bengkak merah menyala sakit sekali sejak subuh, jalan tra bisa.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Jempol kaki kanan bengkak merah & nyeri hebat akut',
    topics: [
      {
        id: 'nyeri',
        label: 'Onset & Lokasi Sendi',
        keywords: ['kapan', 'sejak', 'sendi', 'mana', 'bengkak', 'merah', 'panas', 'demam', 'jatuh', 'trauma'],
        answer: 'Bangun tidur subuh tadi langsung nyeri luar biasa di pangkal jempol kaki kanan (MTP-1), bengkak merah dan terasa panas. Tidak ada jatuh/trauma.',
        answerRemote: 'Tiba-tiba subuh tadi bengkak merah panas di jempol kaki kanan, tra pernah terbentur.'
      },
      {
        id: 'pemicu',
        label: 'Pola Makan & Riwayat',
        keywords: ['makan', 'jeroan', 'emping', 'kacang', 'seafood', 'alkohol', 'obat', 'riwayat', 'ginjal', 'lambung', 'alergi'],
        answer: 'Kemarin malam habis pesta soto jeroan sapi sama kerupuk emping Dok. Dulu pernah begini sekali setahun lalu. Tidak ada sakit maag/ginjal/alergi.',
        answerRemote: 'Semalam habis makan jeroan deng kacang banyak. Tra ada sakit lambung atau ginjal.'
      }
    ],
    pf: {
      required: ['ttv', 'sendi'],
      optional: ['antropometri'],
      findings: {
        ttv: { text: 'TD 132/82 | N 88x/m | RR 18x/m | S 37.1°C | SpO2 99%', abnormal: false },
        sendi: { text: 'Podagra (+): sendi MTP-1 dextra eritema, edema, teraba hangat, nyeri tekan berat, ROM terbatas', abnormal: true },
        antropometri: { text: 'BB 82 kg | TB 169 cm | IMT 28.7', abnormal: true }
      }
    },
    labs: {
      required: ['asam_urat'],
      optional: [],
      results: {
        asam_urat: { text: 'Asam Urat Darah 9.4 mg/dL (TINGGI!)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Artritis Gout Akut (Podagra)',
      aliases: ['gout', 'artritis gout', 'gout akut', 'asam urat', 'podagra', 'gouty arthritis', 'hiperurisemia']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'kolkisin', substitutes: ['na_diklofenak', 'ibuprofen'] }],
      optionalMeds: ['na_diklofenak', 'ibuprofen', 'omeprazole'],
      forbiddenMeds: ['aspirin'],
      requiredProcs: ['edukasi_gaya_hidup'],
      optionalProcs: [],
      pearl: 'Serangan akut gout (podagra MTP-1): terapi lini pertama adalah Kolkisin (1 mg lalu 0.5 mg) atau NSAID (Diklofenak/Ibuprofen). JANGAN berikan Aspirin dosis rendah karena menghambat ekskresi asam urat! Hindari memulai Allopurinol di fase akut kecuali pasien sudah rutin sebelumnya.'
    }
  }
];
