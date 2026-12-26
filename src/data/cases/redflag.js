// Kategori 3: Red Flag & Indikasi Rujuk Segera (SKDI 3B / 3A / 2) (5 kasus)
export const REDFLAG_CASES = [
  {
    id: 'dss_syok_dengue',
    title: 'Sindrom Syok Dengue (DSS)',
    category: 'redflag',
    storyDay: 3,
    difficulty: 3,
    icd10: 'A91',
    skdi: '3B',
    patient: {
      name: 'Raka (Ayah: Dedi)',
      age: 11,
      sex: 'L',
      job: 'Pelajar SD (BB 32 kg)',
      payment: 'BPJS',
      address: 'Jl. Anggrek No. 22',
      expression: 'weak',
      traits: ['child', 'pale', 'sweat'],
      greeting: 'Dok, tolong! Anak saya demam 5 hari, tadi pagi demamnya turun tapi sekarang tangannya dingin banget dan ngantuk terus!',
      greetingRemote: 'Dok tolong! Anak saya panas su 5 hari, sekarang badan dingin sekali macam es, lemas pucat!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Demam 5 hari, ekstremitas dingin & letargi',
    topics: [
      {
        id: 'demam',
        label: 'Fase Penyakit',
        keywords: ['kapan', 'demam', 'hari', 'turun', 'panas', 'pola'],
        answer: 'Sudah hari ke-5 Dok! Kemarin masih tinggi 39°C, pagi ini turun jadi dingin banget malah anak makin lemas.',
        answerRemote: 'Hari ke-5 Dok, pagi tadi turun tapi langsung lemas dingin sekali.'
      },
      {
        id: 'syok',
        label: 'Tanda Perdarahan & Syok',
        keywords: ['kencing', 'pipis', 'bak', 'muntah', 'perut', 'darah', 'mimisan', 'sadar', 'gelisah', 'nyeri'],
        answer: 'Nyeri perut hebat, muntah terus 4 kali sejak semalam, ada mimisan sedikit. Belum kencing sejak tadi malam!',
        answerRemote: 'Perut sakit sekali, muntah terus, belum kencing dari semalam.'
      }
    ],
    pf: {
      required: ['ttv', 'akral_crt', 'keadaan_umum', 'abdomen'],
      optional: ['tourniquet', 'status_hidrasi'],
      findings: {
        ttv: { text: 'TD 82/66 (tekanan nadi 16 mmHg!) | N 132x/m kecil cepat | RR 30x/m | S 36.2°C | SpO2 93%', abnormal: true },
        akral_crt: { text: 'Akral DINGIN, lembab, sianosis perifer ringan, CRT > 3 detik!', abnormal: true },
        keadaan_umum: { text: 'Somnolen/letargi ringan, tampak sakit berat', abnormal: true },
        abdomen: { text: 'Nyeri tekan kuadran kanan atas (+), hepatomegali 3 cm bac', abnormal: true },
        tourniquet: { text: 'Tampak petekie spontan di lengan & tungkai', abnormal: true },
        status_hidrasi: { text: 'Mata cekung, mukosa kering', abnormal: true }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['ns1_dengue'],
      results: {
        darah_rutin: { text: 'Hb 17.2 g/dL | Ht 52% (hemokonsentrasi berat!) | Trombo 24.000/µL', abnormal: true },
        ns1_dengue: { text: 'IgM Dengue POSITIF (+)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Sindrom Syok Dengue (DSS / DBD Derajat III)',
      aliases: ['dss', 'dengue shock syndrome', 'sindrom syok dengue', 'syok dengue', 'dbd derajat 3', 'dbd grade 3', 'dbd derajat 4', 'syok hipovolemik dbd']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [],
      optionalMeds: [],
      forbiddenMeds: ['ibuprofen', 'asam_mefenamat', 'na_diklofenak', 'aspirin', 'paracetamol'],
      requiredProcs: ['o2_terapi', 'ivfd_rl', 'monitor_ttv'],
      optionalProcs: ['abcde_stabilisasi', 'pasang_kateter'],
      pearl: 'GAWAT DARURAT (SKDI 3B)! Tekanan nadi ≤20 mmHg (16 mmHg), akral dingin, CRT >3 dtk, Ht 52%, trombo 24.000 = DSS! Stabilisasi PRE-RUJUK wajib: O2 + loading kristaloid IV RL/NaCl 10–20 mL/kgBB cepat, pantau TTV/urin output, lalu RUJUK SEGERA ke RS dengan PICU!'
    }
  },

  {
    id: 'acs_stemi',
    title: 'Sindrom Koroner Akut (ACS / STEMI)',
    category: 'redflag',
    storyDay: 2,
    difficulty: 3,
    icd10: 'I21.9',
    skdi: '3B',
    patient: {
      name: 'Pak Hartono',
      age: 57,
      sex: 'L',
      job: 'Pegawai Negeri',
      payment: 'BPJS',
      address: 'Jl. Ahmad Yani No. 3',
      expression: 'pain',
      traits: ['sweat', 'pale', 'elderly'],
      greeting: 'Dok, dada kiri saya nyeri seperti ditindih beban berat sejak 1 jam lalu, keringat dingin mengucur terus!',
      greetingRemote: 'Dok dada kiri sakit macam tertindih batu besar, keringat dingin keluar terus, sesak sekali!',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Nyeri dada kiri tipikal seperti ditindih 1 jam + keringat dingin',
    topics: [
      {
        id: 'nyeri',
        label: 'Karakteristik Nyeri Dada',
        keywords: ['nyeri', 'dada', 'menjalar', 'lengan', 'rahang', 'punggung', 'kapan', 'lama', 'seperti', 'beban', 'istirahat'],
        answer: 'Sudah 1 jam tidak membaik meski istirahat Dok! Rasanya seperti ditindih batu, menjalar ke lengan kiri dan rahang bawah.',
        answerRemote: 'Sudah sejam tak hilang meski duduk diam, menjalar ke bahu dan lengan kiri.'
      },
      {
        id: 'penyerta',
        label: 'Gejala Penyerta & Risiko',
        keywords: ['keringat', 'mual', 'sesak', 'rokok', 'hipertensi', 'tensi', 'gula', 'dm', 'riwayat', 'alergi', 'kolesterol'],
        answer: 'Keringat dingin bercucuran, mual dan agak sesak. Saya perokok berat, ada hipertensi dan kolesterol tinggi. Tidak alergi aspirin.',
        answerRemote: 'Keringat dingin deras, mual, perokok lama ada darah tinggi. Tak ada alergi.'
      }
    ],
    pf: {
      required: ['ttv', 'jantung', 'paru', 'akral_crt'],
      optional: ['abcde'],
      findings: {
        ttv: { text: 'TD 96/64 | N 110x/m | RR 24x/m | S 36.4°C | SpO2 93%', abnormal: true },
        jantung: { text: 'BJ I-II agak lemah, tidak ada murmur jelas, S4 (+)', abnormal: true },
        paru: { text: 'Ronkhi basah halus minimal di basal kedua paru', abnormal: true },
        akral_crt: { text: 'Akral dingin berkeringat, CRT 2.5 detik', abnormal: true },
        abcde: { text: 'Airway paten, nyeri dada tipikal berat', abnormal: true }
      }
    },
    labs: {
      required: ['ekg'],
      optional: ['troponin', 'gds'],
      results: {
        ekg: { text: 'ST-Elevasi ≥2 mm di lead V1–V4 (STEMI Anterior Akut!)', abnormal: true },
        troponin: { text: 'Troponin I meningkat tajam', abnormal: true },
        gds: { text: 'GDS 154 mg/dL', abnormal: false }
      }
    },
    diagnosis: {
      canonical: 'Sindrom Koroner Akut (ACS / STEMI Anterior)',
      aliases: ['acs', 'stemi', 'ska', 'sindrom koroner akut', 'infark miokard', 'ami', 'serangan jantung', 'angina', 'acute coronary syndrome', 'nstemi']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'aspirin' }],
      optionalMeds: ['clopidogrel', 'isdn'],
      forbiddenMeds: ['ibuprofen', 'na_diklofenak', 'asam_mefenamat'],
      requiredProcs: ['o2_terapi'],
      optionalProcs: ['ivfd_rl', 'monitor_ttv'],
      pearl: 'Time is Muscle! Nyeri dada tipikal >20 mnt + keringat dingin + ST-elevasi V1–V4 = STEMI! Stabilisasi MONACO/FKTP (O2 bila SpO2 <94%, Aspirin kunyah 160–320 mg + Clopidogrel 300 mg bila tersedia; ISDN SL hati-hati bila TD rendah/infark RV!) → RUJUK SEGERA ke RS dengan fasilitas PCI/fibrinolitik! (Note: di mode Hardcore tanpa EKG, tetap wajib curiga ACS dari klinis!)'
    }
  },

  {
    id: 'stroke_iskemik',
    title: 'Stroke Iskemik Akut',
    category: 'redflag',
    storyDay: 4,
    difficulty: 3,
    icd10: 'I63.9',
    skdi: '3B',
    patient: {
      name: 'Ibu Aminah (Anak: Budi)',
      age: 64,
      sex: 'P',
      job: 'Pensiunan',
      payment: 'BPJS',
      address: 'Jl. Kartini No. 15',
      expression: 'anxious',
      traits: ['hijab', 'elderly', 'droopy_mouth'],
      greeting: 'Dok, ibu saya tadi pagi mendadak bicara pelo, mulutnya mencong ke kiri, lengan kanan nggak bisa diangkat!',
      greetingRemote: 'Dok tolong! Mama tiba-tiba mulut miring sebelah, ngomong cadel, tangan kanan lemas tak bergerak!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Mendadak bicara pelo, mulut mencong & lemah separuh tubuh',
    topics: [
      {
        id: 'onset',
        label: 'Onset (Golden Period)',
        keywords: ['kapan', 'jam', 'mulai', 'onset', 'bangun', 'mendadak', 'terakhir', 'normal'],
        answer: 'Baru 2 jam yang lalu Dok! Jam 6 pagi tadi masih normal nyeduh teh, jam 7 tiba-tiba pelo dan jatuh duduk.',
        answerRemote: 'Baru 2 jam lalu Dok, waktu habis salat subuh masih sehat.'
      },
      {
        id: 'gejala',
        label: 'Tanda TIK Meningkat / Risiko',
        keywords: ['sakit kepala', 'muntah', 'pingsan', 'kejang', 'tensi', 'hipertensi', 'gula', 'dm', 'jantung', 'alergi', 'darah'],
        answer: 'Tidak muntah menyemprot, tidak pingsan, tidak kejang. Punya darah tinggi lama tapi jarang kontrol, obat sering bolong.',
        answerRemote: 'Tra ada muntah, masih sadar. Ada darah tinggi lama tapi jarang minum obat.'
      }
    ],
    pf: {
      required: ['ttv', 'neurologis', 'keadaan_umum'],
      optional: ['jantung', 'pupil_refleks'],
      findings: {
        ttv: { text: 'TD 192/108 | N 86x/m | RR 20x/m | S 36.7°C | SpO2 97%', abnormal: true },
        keadaan_umum: { text: 'GCS E4M6V4 (14) — afasia motorik/disartria ringan', abnormal: true },
        neurologis: { text: 'Paresis N. VII sentral dextra (sudut mulut kiri tertarik), hemiparesis dextra (motorik 2/5), Babinski (+) kanan', abnormal: true },
        pupil_refleks: { text: 'Pupil isokor 3mm/3mm, refleks cahaya +/+', abnormal: false },
        jantung: { text: 'BJ I-II reguler, murmur (-)', abnormal: false }
      }
    },
    labs: {
      required: ['gds'],
      optional: ['ct_scan'],
      results: {
        gds: { text: 'GDS 126 mg/dL (bukan hipoglikemia!)', abnormal: false },
        ct_scan: { text: 'Tidak tampak perdarahan intraserebral akut (curiga infark serebri / iskemik)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Stroke Iskemik Akut (Golden Period)',
      aliases: ['stroke', 'stroke iskemik', 'stroke akut', 'cva', 'cerebrovascular accident', 'snh', 'stroke non hemoragik', 'infark serebri', 'suspek stroke']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [],
      optionalMeds: [],
      forbiddenMeds: ['aspirin', 'clopidogrel', 'nifedipine', 'captopril'],
      requiredProcs: ['posisi_kepala'],
      optionalProcs: ['o2_terapi', 'ivfd_rl', 'monitor_ttv'],
      pearl: 'Skor FAST positif + onset 2 jam (Golden Period <4.5 jam)! WAJIB cek GDS untuk menyingkirkan hipoglikemia (stroke mimic). JANGAN berikan Aspirin sebelum CT-Scan memastikan bukan stroke hemoragik! JANGAN turunkan tensi agresif (TD 192/108 masih ditoleransi sebelum >220/120). Posisi head-up 30°, NPO, segera RUJUK ke RS dengan CT-Scan/Stroke Unit!'
    }
  },

  {
    id: 'apendisitis',
    title: 'Apendisitis Akut',
    category: 'redflag',
    storyDay: 3,
    difficulty: 2,
    icd10: 'K35.8',
    skdi: '3B',
    patient: {
      name: 'Fajar Nugroho',
      age: 22,
      sex: 'L',
      job: 'Teknisi Motor',
      payment: 'BPJS',
      address: 'Jl. Veteran No. 12',
      expression: 'pain',
      traits: ['sweat'],
      greeting: 'Dok, perut kanan bawah saya sakit banget sejak pagi, awalnya dari sekitar pusar terus pindah ke kanan bawah.',
      greetingRemote: 'Dok perut kanan bawah sakit sekali, awalnya di tengah pusar tapi sekarang jalan aja harus membungkuk.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Nyeri perut bermigrasi ke kanan bawah',
    topics: [
      {
        id: 'nyeri',
        label: 'Migrasi Nyeri (Alvarado)',
        keywords: ['nyeri', 'perut', 'kapan', 'pindah', 'pusar', 'kanan bawah', 'batuk', 'jalan'],
        answer: 'Sejak kemarin malam nyeri di sekitar pusar, pagi ini pindah menetap di perut kanan bawah. Kalau batuk atau jalan makin nyeri menusuk.',
        answerRemote: 'Semalam nyeri di pusar, pagi ini pindah ke kanan bawah makin tajam.'
      },
      {
        id: 'penyerta',
        label: 'Mual/Demam/BAB',
        keywords: ['mual', 'muntah', 'nafsu', 'makan', 'demam', 'panas', 'bab', 'diare', 'kencing', 'alergi'],
        answer: 'Nafsu makan hilang sama sekali, mual muntah 1 kali, badan terasa hangat. BAK lancar tidak perih.',
        answerRemote: 'Tidak mau makan sama sekali, mual ada, badan hangat.'
      }
    ],
    pf: {
      required: ['ttv', 'abdomen', 'mcburney'],
      optional: ['keadaan_umum'],
      findings: {
        ttv: { text: 'TD 118/76 | N 102x/m | RR 20x/m | S 38.1°C | SpO2 99%', abnormal: true },
        keadaan_umum: { text: 'Tampak kesakitan, posisi antalgik membungkuk ke kanan', abnormal: true },
        abdomen: { text: 'Nyeri tekan & nyeri lepas (rebound) (+) kuadran kanan bawah, defans muskular lokal (+)', abnormal: true },
        mcburney: { text: 'McBurney sign (+), Rovsing sign (+), Psoas sign (+)', abnormal: true }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['urinalisis', 'usg_abd'],
      results: {
        darah_rutin: { text: 'Hb 14.0 | Leu 15.600/µL (shift to the left, neutrofil 84%) | Trombo 270.000', abnormal: true },
        urinalisis: { text: 'Normal (menyingkirkan ISK/batu ureter)', abnormal: false },
        usg_abd: { text: 'Struktur tubuler non-kompresibel Ø 9 mm di RLQ', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Apendisitis Akut',
      aliases: ['apendisitis', 'apendisitis akut', 'appendicitis', 'usus buntu', 'radang usus buntu', 'acute appendicitis', 'app akut']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [],
      optionalMeds: ['ceftriaxone_inj'],
      forbiddenMeds: ['ibuprofen', 'asam_mefenamat', 'na_diklofenak'],
      requiredProcs: ['puasa_preop', 'ivfd_rl'],
      optionalProcs: ['monitor_ttv'],
      pearl: 'Skor Alvarado = 9/10 (migrasi nyeri, anoreksia, mual-muntah, nyeri RLQ, rebound tenderness, demam, leukositosis, shift-to-left)! Pasang IVFD RL, puasakan pasien (NPO), HINDARI analgesik kuat/NSAID sebelum evaluasi dokter bedah agar tidak menyamarkan perforasi, lalu RUJUK SEGERA untuk apendektomi!'
    }
  },

  {
    id: 'kejang_demam',
    title: 'Kejang Demam Kompleks',
    category: 'redflag',
    storyDay: 4,
    difficulty: 3,
    icd10: 'R56.0',
    skdi: '3B',
    patient: {
      name: 'Kirana (Ibu: Maya)',
      age: 2,
      sex: 'P',
      job: 'Balita (BB 11 kg)',
      payment: 'BPJS',
      address: 'Jl. Flamboyan No. 9',
      expression: 'anxious',
      traits: ['child', 'sweat'],
      greeting: 'Dok, anak saya baru kejang lagi barusan! Badan panas banget, tadi siang sudah kejang sekali 5 menit!',
      greetingRemote: 'Dok tolong anak saya barusan kejang kaku mata ke atas, ini sudah kedua kalinya hari ini!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Kejang berulang 2x dalam 24 jam disertai demam tinggi',
    topics: [
      {
        id: 'kejang',
        label: 'Ciri & Durasi Kejang',
        keywords: ['kejang', 'berapa lama', 'menit', 'kali', 'mata', 'kaku', 'sadar', 'sesudah', 'bangun'],
        answer: 'Barusan berhenti waktu sampai depan klinik Dok. Tadi siang jam 11 kejang kelojotan seluruh tubuh 5 menit, ini jam 3 sore kejang lagi. Di antara kejang sempat sadar penuh.',
        answerRemote: 'Sudah 2 kali hari ini Dok, tiap kejang sekitar 5 menit. Habis kejang nangis sadar.'
      },
      {
        id: 'demam',
        label: 'Demam & Infeksi Pemicu',
        keywords: ['demam', 'panas', 'batuk', 'pilek', 'telinga', 'muntah', 'bab', 'diare', 'bb', 'berat', 'riwayat'],
        answer: 'Demam tinggi sejak tadi malam, ada batuk pilek sedikit. Berat badan 11 kg. Belum pernah kejang sebelumnya. Tidak ada muntah menyemprot.',
        answerRemote: 'Panas tinggi sejak semalam, pilek sedikit. BB 11 kg, baru pertama kali kejang.'
      }
    ],
    pf: {
      required: ['ttv', 'keadaan_umum', 'leher_jvp', 'tht_faring'],
      optional: ['neurologis', 'antropometri'],
      findings: {
        ttv: { text: 'N 136x/m | RR 32x/m | S 39.6°C | SpO2 97%', abnormal: true },
        keadaan_umum: { text: 'Pasca-iktal: menangis lemah, kesadaran mulai pulih (CM)', abnormal: true },
        leher_jvp: { text: 'Kaku kuduk NEGATIF (-)', abnormal: false },
        tht_faring: { text: 'Faring hiperemis ringan, membran timpani intact', abnormal: false },
        neurologis: { text: 'Tidak ada defisit neurologis fokal', abnormal: false },
        antropometri: { text: 'BB 11 kg', abnormal: false }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['gds'],
      results: {
        darah_rutin: { text: 'Hb 11.4 | Leu 11.200/µL | Trombo 290.000', abnormal: false },
        gds: { text: 'GDS 94 mg/dL (normal)', abnormal: false }
      }
    },
    diagnosis: {
      canonical: 'Kejang Demam Kompleks (KDK)',
      aliases: ['kejang demam', 'kejang demam kompleks', 'kdk', 'febrile seizure', 'complex febrile seizure', 'kejang anak']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'paracetamol_syr' }],
      optionalMeds: ['diazepam_rect'],
      forbiddenMeds: ['aspirin'],
      requiredProcs: ['kompres_hangat', 'o2_terapi'],
      optionalProcs: ['monitor_ttv', 'ivfd_rl'],
      pearl: 'Kejang berulang ≥2 kali dalam 24 jam = KEJANG DEMAM KOMPLEKS (KDK)! Beda dengan KDS (sederhana), KDK berindikasi rawat inap / RUJUK untuk observasi & evaluasi infeksi SSP. Siapkan Diazepam rektal (BB 11 kg <12 kg = 5 mg) bila kejang berulang, turunkan demam dengan Paracetamol + kompres hangat, & amankan jalan napas (miringkan kepala).'
    }
  }
];
