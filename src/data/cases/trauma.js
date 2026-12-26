// Kategori 5: Gawat Darurat, Trauma & Medikolegal (KLL, Luka Bakar, KDRT, Begal, Klitih) (5 kasus)
export const TRAUMA_CASES = [
  {
    id: 'kll_fraktur_terbuka',
    title: 'KLL: Fraktur Terbuka & Cedera Kepala',
    category: 'trauma',
    storyDay: 3,
    difficulty: 3,
    icd10: 'S82.2',
    skdi: '3B',
    patient: {
      name: 'Rendi Kurniawan',
      age: 24,
      sex: 'L',
      job: 'Pengendara Motor',
      payment: 'Jasa Raharja / BPJS',
      address: 'Jl. Ringroad Utara',
      expression: 'pain',
      traits: ['blood', 'bandage', 'sweat'],
      greeting: 'Dok tolong! Saya barusan kecelakaan motor ditabrak mobil, kaki kanan saya berdarah parah dan kepala pusing!',
      greetingRemote: 'Dok tolong! Baru jatuh motor di jalan tanah berbatu, tulang betis keluar berdarah terus!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'KLL motor: luka terbuka betis kanan dengan deformitas & pusing',
    topics: [
      {
        id: 'moi',
        label: 'Mekanisme Trauma (MOI)',
        keywords: ['kapan', 'kecelakaan', 'kll', 'helm', 'kecepatan', 'pingsan', 'muntah', 'kepala', 'leher', 'tabrak'],
        answer: 'Sekitar 30 menit lalu Dok, terserempet mobil dari samping. Pakai helm tapi sempat kepentok aspal, tidak pingsan, tidak muntah proyektil.',
        answerRemote: 'Tadi 30 menit lalu jatuh miring, helm lepas sedikit tapi masih sadar terus.'
      },
      {
        id: 'riwayat',
        label: 'AMPLED (Alergi/Tetanus/Makan)',
        keywords: ['alergi', 'obat', 'tetanus', 'imunisasi', 'makan', 'terakhir', 'darah', 'sakit', 'kencing'],
        answer: 'Tidak ada alergi obat, terakhir makan 3 jam lalu, nggak ingat kapan terakhir suntik tetanus.',
        answerRemote: 'Tra ada alergi Dok, belum pernah suntik tetanus.'
      }
    ],
    pf: {
      required: ['abcde', 'ttv', 'status_lokalis_luka'],
      optional: ['keadaan_umum', 'pupil_refleks', 'akral_crt'],
      findings: {
        abcde: { text: 'A: paten (pasang collar C-spine) | B: RR 24x/m, vesikuler +/+ | C: perdarahan aktif dari tungkai kanan! | D: GCS 14 (E4M6V4) | E: paparan luka terbuka kruris', abnormal: true },
        ttv: { text: 'TD 98/64 | N 116x/m | RR 24x/m | S 36.6°C | SpO2 96%', abnormal: true },
        keadaan_umum: { text: 'Tampak kesakitan berat, gelisah ringan, GCS 14 (E4M6V4)', abnormal: true },
        status_lokalis_luka: { text: 'Regio kruris dextra: luka robek 8 cm terkontaminasi tanah, deformitas (+), tampak ujung tulang menonjol (fraktur terbuka Gustilo II), perdarahan aktif (+), pulsasi DP teraba melemah', abnormal: true },
        pupil_refleks: { text: 'Pupil isokor 3mm/3mm, refleks cahaya (+/+)', abnormal: false },
        akral_crt: { text: 'Akral mulai dingin, CRT 2.5 detik', abnormal: true }
      }
    },
    labs: {
      required: [],
      optional: ['xray_ekstremitas', 'darah_rutin'],
      results: {
        xray_ekstremitas: { text: 'Fraktur kominutif 1/3 tengah tibia-fibula dextra displaced', abnormal: true },
        darah_rutin: { text: 'Hb 10.8 g/dL | Leu 11.400/µL', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Kecelakaan Lalu Lintas (KLL) — Fraktur Terbuka Tibia-Fibula & Cedera Kepala Ringan',
      aliases: ['kll', 'fraktur terbuka', 'open fracture', 'kecelakaan lalu lintas', 'fraktur tibia', 'patah tulang terbuka', 'trauma kepala', 'ckr']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'ceftriaxone_inj', substitutes: ['amoxicillin'] }],
      optionalMeds: ['asam_traneksamat', 'paracetamol'],
      forbiddenMeds: [],
      requiredProcs: ['abcde_stabilisasi', 'balut_tekan', 'ivfd_rl', 'bidai_fraktur', 'ats_tt'],
      optionalProcs: ['o2_terapi', 'irigasi_rawat_luka'],
      pearl: 'Prinsip KLL / Fraktur Terbuka (SKDI 3B): (1) Primary Survey ABCDE + c-spine control, (2) Kontrol perdarahan (balut tekan), (3) IVFD RL/NaCl 0.9% untuk atasi syok dini, (4) Bidai melewati 2 sendi, (5) Profilaksis Tetanus (TT/ATS) + Antibiotik IV dini (Ceftriaxone), (6) RUJUK SEGERA ke IGD RS (Ortopedi)!'
    }
  },

  {
    id: 'luka_bakar',
    title: 'Luka Bakar Termal Derajat II Luas',
    category: 'trauma',
    storyDay: 2,
    difficulty: 3,
    icd10: 'T30.2',
    skdi: '3B',
    patient: {
      name: 'Ibu Lastri',
      age: 34,
      sex: 'P',
      job: 'Koki Warung (BB 60 kg)',
      payment: 'BPJS',
      address: 'Jl. Veteran Gang 3',
      expression: 'pain',
      traits: ['burn', 'sweat', 'hijab'],
      greeting: 'Dok perih banget!! Tadi panci kuah panas sama minyak goreng tumpah kena dada dan kedua lengan saya!',
      greetingRemote: 'Dok panas pedih sekali! Tadi kompor meledak kena badan depan sama tangan saya!',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Tersiram kuah panas di dada & kedua lengan',
    topics: [
      {
        id: 'kejadian',
        label: 'Penyebab, Waktu & Inhalasi',
        keywords: ['kapan', 'lama', 'penyebab', 'minyak', 'api', 'ruang', 'tertutup', 'asap', 'sesak', 'suara', 'serak', 'air'],
        answer: 'Baru 20 menit lalu Dok, tersiram kuah panas dan minyak di dapur terbuka. Tidak menghirup asap pekat, suara tidak serak. Sempat diolesin pasta gigi sama tetangga!',
        answerRemote: 'Tadi 20 menit lalu, bukan ruang tertutup. Tadi dioles odol di rumah.'
      },
      {
        id: 'riwayat',
        label: 'Berat Badan & Alergi',
        keywords: ['berat', 'bb', 'alergi', 'tetanus', 'obat', 'riwayat', 'kencing'],
        answer: 'Berat badan saya 60 kg Dok. Tidak ada alergi obat.',
        answerRemote: 'Berat 60 kg Dok, tak ada alergi.'
      }
    ],
    pf: {
      required: ['abcde', 'ttv', 'luas_bakar'],
      optional: ['paru', 'tht_faring'],
      findings: {
        abcde: { text: 'A: paten, TIDAK ada bulu hidung hangus/jelaga/stridor | B: RR 24x/m, vesikuler +/+ | C: TD 110/70, N 108x/m | D: GCS 15', abnormal: true },
        ttv: { text: 'TD 110/70 | N 108x/m | RR 24x/m | S 36.8°C | SpO2 98%', abnormal: true },
        luas_bakar: { text: 'Luka bakar derajat II (bula +, dasar merah muda lembab, sangat nyeri) pada dada anterior (9%) + lengan kanan anterior (4.5%) + lengan kiri anterior (4.5%) → TOTAL ≈ 18–20% LPB (TBSA)!', abnormal: true },
        tht_faring: { text: 'Tidak ada jelaga/edema faring (trauma inhalasi negatif)', abnormal: false },
        paru: { text: 'Vesikuler +/+, wheezing (-), stridor (-)', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: ['darah_rutin'],
      results: {
        darah_rutin: { text: 'Hb 13.8 | Ht 42% (awal)', abnormal: false }
      }
    },
    diagnosis: {
      canonical: 'Luka Bakar Termal Derajat II (TBSA ±18-20%)',
      aliases: ['luka bakar', 'combustio', 'luka bakar derajat 2', 'burn', 'thermal burn', 'combustio grade 2', 'luka bakar sedang berat']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'paracetamol' }],
      optionalMeds: ['ibuprofen'],
      forbiddenMeds: [],
      requiredProcs: ['pendinginan_bakar', 'rule_of_nines', 'ivfd_rl', 'ats_tt'],
      optionalProcs: ['pasang_kateter', 'o2_terapi'],
      pearl: 'Luka bakar derajat II dewasa ≥15–20% TBSA = indikasi RUJUK & resusitasi cairan Parkland! Rumus Parkland = 4 mL × BB (60 kg) × %TBSA (20%) = 4.800 mL RL/24 jam (½ diberikan dalam 8 jam pertama sejak kejadian!). Guyur air mengalir 15–20 mnt (edukasi STOP oles pasta gigi/odol!), beri analgesik & profilaksis tetanus!'
    }
  },

  {
    id: 'kdrt',
    title: 'Kekerasan Dalam Rumah Tangga (KDRT)',
    category: 'trauma',
    storyDay: 4,
    difficulty: 2,
    icd10: 'T74.1',
    skdi: '3A',
    patient: {
      name: 'Ibu Ratna (nama disamarkan)',
      age: 31,
      sex: 'P',
      job: 'Ibu Rumah Tangga',
      payment: 'Umum',
      address: 'Dirahasiakan sementara',
      expression: 'anxious',
      traits: ['bruised', 'hijab', 'sweat'],
      greeting: 'Dok... saya cuma kepeleset di kamar mandi kok... tolong obatin memar di pipi sama tangan saya aja.',
      greetingRemote: 'Dok... jangan bilang siapa-siapa ya... ini luka kena pintu di rumah...',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Memar multipel wajah & lengan (tidak sesuai mekanisme)',
    topics: [
      {
        id: 'mekanisme',
        label: 'Gali Konsistensi Cerita (Empati)',
        keywords: ['jatuh', 'kepeleset', 'cerita', 'sebenarnya', 'siapa', 'suami', 'pukul', 'kekerasan', 'kdrt', 'jujur', 'aman', 'rumah'],
        answer: '(Menangis pelan setelah dipastikan ruang periksa aman & tertutup) ...Sebenarnya bukan jatuh Dok. Suami saya memukul wajah dan mencengkeram lengan saya tadi malam karena masalah uang. Ini sudah ketiga kalinya...',
        answerRemote: '(Suara bergetar) ...Maaf Dok, beta takut. Suami mabuk lalu pukul beta pakai tangan dan sapu tadi malam...'
      },
      {
        id: 'keamanan',
        label: 'Skrining Keamanan & Anak',
        keywords: ['anak', 'ancam', 'senjata', 'takut', 'keluarga', 'lapor', 'polisi', 'visum', 'bantu', 'p2tp2a', 'aman'],
        answer: 'Anak saya usia 4 tahun tadi ikut nangis tapi untung tidak dipukul. Saya bingung dan takut mau pulang ke rumah hari ini Dok...',
        answerRemote: 'Ada anak kecil di rumah Dok, beta takut sekali kalau pulang sekarang.'
      },
      {
        id: 'cedera',
        label: 'Gejala Cedera Kepala/Organ',
        keywords: ['pingsan', 'muntah', 'pusing', 'penglihatan', 'sesak', 'nyeri perut', 'hamil', 'alergi'],
        answer: 'Tidak sampai pingsan atau muntah Dok, cuma pipi kiri, lengan dan punggung nyeri sekali. Tidak sedang hamil, tidak alergi obat.',
        answerRemote: 'Tra pingsan Dok, cuma badan deng muka sakit sekali.'
      }
    ],
    pf: {
      required: ['ttv', 'status_lokalis_luka', 'keadaan_umum'],
      optional: ['mata_konjungtiva', 'abdomen'],
      findings: {
        ttv: { text: 'TD 128/82 | N 104x/m | RR 20x/m | S 36.6°C | SpO2 99%', abnormal: false },
        keadaan_umum: { text: 'Tampak cemas, kontak mata kurang, menangis pelan', abnormal: true },
        status_lokalis_luka: { text: 'Regio zigoma sinistra: memar kebiruan 4×3 cm. Lengan bawah kiri-kanan: memar pola genggaman jari (berbagai usia/warna — lama & baru!). Sesuai trauma tumpul berulang!', abnormal: true },
        mata_konjungtiva: { text: 'Visus baik, tidak ada hifema', abnormal: false },
        abdomen: { text: 'Supel, nyeri tekan (-)', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Kekerasan Dalam Rumah Tangga (KDRT) — Trauma Tumpul Multipel',
      aliases: ['kdrt', 'kekerasan dalam rumah tangga', 'domestic violence', 'kekerasan fisik', 'penganiayaan', 'trauma tumpul kdrt', 'vulnus kontusum', 'hematoma kdrt']
    },
    management: {
      disposition: 'RUJUK',
      allowedDispositions: ['RUJUK', 'OBSERVASI'],
      requiredMeds: [{ id: 'paracetamol' }],
      optionalMeds: ['ibuprofen'],
      forbiddenMeds: [],
      requiredProcs: ['visum', 'skrining_kdrt'],
      optionalProcs: ['lapor_polisi'],
      pearl: 'Kasus KDRT membutuhkan penanganan MEDIS + PSIKOSOSIAL + MEDIKOLEGAL! (1) Pastikan ruang aman & kerahasiaan pasien, (2) Obati cedera & periksa tanda trauma dalam, (3) DOKUMENTASI luka lengkap (ukuran, warna, lokasi, usia luka) untuk persiapan Visum et Repertum bila ada SPV polisi, (4) Skrining keamanan, dukungan empati, & rujuk ke layanan perlindungan (UPTD PPA/P2TP2A/rumah aman/Polisi).'
    }
  },

  {
    id: 'begal_luka_bacok',
    title: 'Korban Begal: Luka Bacok Lengan',
    category: 'trauma',
    storyDay: 4,
    difficulty: 3,
    icd10: 'S51.9',
    skdi: '3B',
    patient: {
      name: 'Andi Setiawan',
      age: 26,
      sex: 'L',
      job: 'Ojek Online',
      payment: 'Umum / BPJS',
      address: 'Jl. Raya Bogor Km 18',
      expression: 'pain',
      traits: ['blood', 'bandage', 'sweat', 'pale'],
      greeting: 'Dok tolong!! Saya dibegal di jalan sepi tadi, lengan kiri saya kena sabetan celurit darahnya nyemprot!',
      greetingRemote: 'Dok tolong! Beta dihadang orang pakai parang di jalan, tangan kiri luka dalam darah keluar terus!',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Luka bacok tajam lengan bawah kiri, perdarahan aktif',
    topics: [
      {
        id: 'kejadian',
        label: 'Mekanisme & Senjata Tajam',
        keywords: ['kapan', 'dimana', 'begal', 'senjata', 'celurit', 'parang', 'bacok', 'luka lain', 'dada', 'perut', 'kepala'],
        answer: 'Sekitar 25 menit lalu Dok, waktu narik penumpang ada 2 motor memepet pakai celurit. Saya tangkis pakai lengan kiri. Tidak kena dada, perut, atau kepala.',
        answerRemote: 'Tadi 25 menit lalu, saya tangkis parang pakai tangan kiri. Badan lain tak kena.'
      },
      {
        id: 'neurovask',
        label: 'Fungsi Jari & Tetanus',
        keywords: ['kebas', 'baal', 'gerak', 'jari', 'tetanus', 'alergi', 'pusing', 'lemas', 'polisi'],
        answer: 'Kepala agak pusing kunang-kunang karena banyak keluar darah! Jari masih bisa gerak sedikit tapi agak kebas. Tidak ada alergi obat.',
        answerRemote: 'Kepala berkunang lemas karena darah banyak, jari agak kesemutan.'
      }
    ],
    pf: {
      required: ['abcde', 'ttv', 'status_lokalis_luka'],
      optional: ['akral_crt'],
      findings: {
        abcde: { text: 'A: paten | B: RR 24x/m | C: PERDARAHAN AKTIF masif (arteri/vena) dari antebrachii sinistra! | D: GCS 15 namun pucat gelisah', abnormal: true },
        ttv: { text: 'TD 92/60 | N 122x/m (syok hipovolemik kelas II!) | RR 24x/m | S 36.4°C | SpO2 96%', abnormal: true },
        status_lokalis_luka: { text: 'Antebrachii sinistra: vulnus scissum (luka sayat/bacok) 12 cm dalam hingga otot, tepi rata tajam, perdarahan aktif (+), curiga cedera vaskuler/tendon', abnormal: true },
        akral_crt: { text: 'Akral dingin pucat, CRT 3 detik', abnormal: true }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: [],
      results: {
        darah_rutin: { text: 'Hb 9.6 g/dL | Ht 29%', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Luka Bacok (Vulnus Scissum) dengan Syok Hipovolemik',
      aliases: ['begal', 'luka bacok', 'vulnus scissum', 'luka tajam', 'trauma tajam', 'luka sabetan', 'syok hemoragik', 'syok hipovolemik', 'luka robek dalam']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'ceftriaxone_inj', substitutes: ['amoxicillin'] }],
      optionalMeds: ['asam_traneksamat', 'paracetamol'],
      forbiddenMeds: ['aspirin', 'ibuprofen'],
      requiredProcs: ['balut_tekan', 'ivfd_rl', 'ats_tt', 'visum'],
      optionalProcs: ['abcde_stabilisasi', 'lapor_polisi', 'o2_terapi'],
      pearl: 'Trauma akibat tindak pidana begal = EMERGENSI + MEDIKOLEGAL! (1) Hentikan perdarahan SEGERA (balut tekan / tourniquet proksimal bila gagal & catat jam!), (2) Resusitasi IVFD RL/NaCl 0.9%, (3) Antibiotik IV + ATS/TT, (4) Dokumentasi deskripsi luka akurat (vulnus scissum, ukuran, tepi rata) untuk Visum et Repertum + lapor polisi, (5) RUJUK ke IGD RS untuk eksplorasi bedah vaskuler/tendon!'
    }
  },

  {
    id: 'klitih_luka_sayat',
    title: 'Korban Klitih: Luka Sayat Punggung & Tangan',
    category: 'trauma',
    storyDay: 2,
    difficulty: 2,
    icd10: 'S21.2',
    skdi: '3A',
    patient: {
      name: 'Bagas Pramudya',
      age: 18,
      sex: 'L',
      job: 'Pelajar SMA',
      payment: 'BPJS / Umum',
      address: 'Jl. Kaliurang Km 7',
      expression: 'anxious',
      traits: ['blood', 'bandage', 'sweat'],
      greeting: 'Dok, saya baru jadi korban klitih pas pulang les malam! Punggung sama lengan kanan saya disabet gir/pisau!',
      greetingRemote: 'Dok tolong, baru diserang remaja geng motor pakai senjata tajam di jalan pulang!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Luka sayat di punggung & lengan akibat serangan senjata tajam (klitih)',
    topics: [
      {
        id: 'kejadian',
        label: 'Kronologi & Kedalaman Luka',
        keywords: ['kapan', 'klitih', 'senjata', 'sesak', 'napas', 'dada', 'perut', 'kepala', 'tusuk', 'pingsan'],
        answer: 'Sekitar 40 menit lalu Dok, dipepet 2 orang berboncengan. Tidak sesak napas, tidak batuk darah, tidak kena perut atau kepala. Lukanya dangkal-sedang tapi cukup lebar dan masih merembes.',
        answerRemote: 'Tadi 40 menit lalu, tra sesak, tra batuk darah, cuma luka di lengan dan punggung.'
      },
      {
        id: 'riwayat',
        label: 'Alergi, Tetanus & Keluarga',
        keywords: ['alergi', 'tetanus', 'imunisasi', 'obat', 'polisi', 'orang tua', 'keluarga'],
        answer: 'Tidak ada alergi obat, terakhir suntik tetanus waktu SD kelas 5. Orang tua sudah di jalan menuju ke sini Dok.',
        answerRemote: 'Tra ada alergi Dok, keluarga su ditelepon.'
      }
    ],
    pf: {
      required: ['abcde', 'ttv', 'status_lokalis_luka', 'paru'],
      optional: ['akral_crt'],
      findings: {
        abcde: { text: 'A: paten | B: RR 20x/m, napas simetris (menyingkirkan pneumotoraks!) | C: TD stabil, perdarahan rembesan | D: GCS 15', abnormal: false },
        ttv: { text: 'TD 118/76 | N 96x/m | RR 20x/m | S 36.7°C | SpO2 98%', abnormal: false },
        paru: { text: 'Vesikuler +/+, TIDAK ada suara napas menurun, hipersonor (-), emfisema subkutis (-)', abnormal: false },
        status_lokalis_luka: { text: 'Luka sayat dangkal-sedang (subkutis, tidak tembus rongga toraks!) di regio skapula kanan 5 cm & lengan kanan 4 cm, perdarahan merembes terkontrol', abnormal: true },
        akral_crt: { text: 'Akral hangat, CRT < 2 detik', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Luka Sayat Multipel Akibat Kekerasan Jalanan (Klitih)',
      aliases: ['klitih', 'luka sayat', 'vulnus scissum', 'luka tusuk', 'vulnus laceratum', 'trauma tajam', 'luka robek', 'penganiayaan senjata tajam']
    },
    management: {
      disposition: 'PULANG',
      allowedDispositions: ['PULANG', 'OBSERVASI', 'RUJUK'],
      requiredMeds: [{ id: 'amoxicillin', substitutes: ['cefadroxil', 'eritromisin'] }, { id: 'paracetamol' }],
      optionalMeds: ['asam_mefenamat', 'ibuprofen'],
      forbiddenMeds: [],
      requiredProcs: ['irigasi_rawat_luka', 'hecting', 'ats_tt', 'visum'],
      optionalProcs: ['lapor_polisi'],
      pearl: 'Pada luka sayat punggung/toraks, WAJIB periksa ABCDE & auskultasi paru untuk menyingkirkan trauma tembus toraks (pneumotoraks/hemotoraks)! Jika stabil & tidak tembus rongga: irigasi NaCl 0.9%, debridemen, hecting primer, profilaksis tetanus (TT), antibiotik oral, dan DOKUMENTASI LUKA + edukasi lapor polisi untuk SPV / Visum et Repertum!'
    }
  }
];
