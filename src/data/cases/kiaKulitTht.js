// Kategori 4: KIA, Kulit, THT & Mata (4 kasus)
export const KIA_KULIT_CASES = [
  {
    id: 'preeklamsia_berat',
    title: 'Preeklamsia Berat (PEB)',
    category: 'kia_kulit',
    storyDay: 4,
    difficulty: 3,
    icd10: 'O14.1',
    skdi: '3B',
    patient: {
      name: 'Ibu Dewi Lestari',
      age: 29,
      sex: 'P',
      job: 'Ibu Hamil (G1P0A0, UK 34 mgg)',
      payment: 'BPJS',
      address: 'Jl. Kenari No. 31',
      expression: 'dizzy',
      traits: ['hijab', 'pregnant', 'swollen_face'],
      greeting: 'Dok, saya hamil 8 bulan. Kepala saya pusing banget, mata kunang-kunang, sama ulu hati nyeri!',
      greetingRemote: 'Dok, beta hamil 8 bulan, kepala sakit sekali, mata gelap berkunang, kaki sama muka bengkak!',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Hamil 34 mgg, nyeri kepala berat, pandangan kabur & nyeri epigastrium',
    topics: [
      {
        id: 'kehamilan',
        label: 'Usia Kehamilan & Gerak Janin',
        keywords: ['hamil', 'minggu', 'bulan', 'anak', 'gerak', 'janin', 'mules', 'keluar', 'air', 'darah'],
        answer: 'Kehamilan pertama, usia 34 minggu Dok. Gerakan janin masih ada tapi agak berkurang. Belum ada mules atau keluar darah/air ketuban.',
        answerRemote: 'Anak pertama, 8 bulan. Gerak bayi masih rasa, belum ada mules.'
      },
      {
        id: 'impending',
        label: 'Tanda Impending Eclampsia',
        keywords: ['pusing', 'kepala', 'mata', 'kabur', 'kunang', 'ulu hati', 'nyeri', 'mual', 'kejang', 'bengkak', 'tensi', 'alergi'],
        answer: 'Sakit kepala berat nggak hilang-hilang, pandangan berkunang-kunang, nyeri ulu hati, wajah dan kaki bengkak sejak minggu lalu. Tidak kejang, tidak alergi.',
        answerRemote: 'Kepala berat sekali, mata kabur berkunang, ulu hati panas nyeri.'
      }
    ],
    pf: {
      required: ['ttv', 'obstetri', 'paru'],
      optional: ['keadaan_umum', 'neurologis'],
      findings: {
        ttv: { text: 'TD 174/112 (ulang: 172/110) | N 96x/m | RR 22x/m | S 36.7°C | SpO2 97%', abnormal: true },
        obstetri: { text: 'TFU 30 cm, DJJ 146x/m reguler, edema pretibial (++/++) & wajah (+)', abnormal: true },
        paru: { text: 'Vesikuler +/+, ronkhi (-), belum ada edema paru', abnormal: false },
        neurologis: { text: 'Refleks patella (+3/+3) hiperrefleksia', abnormal: true },
        keadaan_umum: { text: 'Tampak gelisah & kesakitan, CM', abnormal: false }
      }
    },
    labs: {
      required: ['urinalisis'],
      optional: ['darah_rutin', 'fungsi_ginjal'],
      results: {
        urinalisis: { text: 'Proteinuria DIPSTICK (+++)!', abnormal: true },
        darah_rutin: { text: 'Hb 11.2 | Trombo 118.000/µL', abnormal: true },
        fungsi_ginjal: { text: 'SGOT 64 | SGPT 72 (mulai meningkat)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Preeklamsia Berat (PEB)',
      aliases: ['peb', 'preeklamsia berat', 'preeklamsia', 'pre-eklamsia', 'preeclampsia', 'severe preeclampsia', 'impending eklamsia']
    },
    management: {
      disposition: 'RUJUK',
      requiredMeds: [{ id: 'mgso4' }],
      optionalMeds: ['nifedipine'],
      forbiddenMeds: ['captopril', 'ibuprofen', 'asam_mefenamat'],
      requiredProcs: ['o2_terapi', 'ivfd_rl', 'pasang_kateter'],
      optionalProcs: ['monitor_ttv'],
      pearl: 'GAWAT OBSTETRI (SKDI 3B)! TD ≥160/110 + gejala impending eklamsia (nyeri kepala, skotoma, nyeri epigastrium) + proteinuria +++ = PEB! Stabilisasi WAJIB pre-rujuk: Loading MgSO4 4 g IV (cegah kejang/eklamsia), antihipertensi aman bumil (Nifedipine PO), pasang kateter Foley pantau urin (≥30 mL/jam), HINDARI ACE-i (Captopril) karena teratogenik! Segera RUJUK ke RS PONEK!'
    }
  },

  {
    id: 'anemia_bumil',
    title: 'Anemia Defisiensi Besi pada Ibu Hamil',
    category: 'kia_kulit',
    storyDay: 1,
    difficulty: 1,
    icd10: 'O99.0',
    skdi: '4A',
    patient: {
      name: 'Ibu Nurul Hidayah',
      age: 25,
      sex: 'P',
      job: 'Ibu Hamil (G2P1A0, UK 24 mgg)',
      payment: 'BPJS PBI',
      address: 'Desa Sukasari RT 04',
      expression: 'weak',
      traits: ['hijab', 'pregnant', 'pale'],
      greeting: 'Dok, saya hamil 6 bulan, badan gampang capek banget, lemas, dan pusing berkunang kalau berdiri cepat.',
      greetingRemote: 'Dok, beta hamil 6 bulan rasa loyo sekali, cepat lelah kalau jalan sedikit.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Lemas, cepat lelah & pusing pada kehamilan 24 minggu',
    topics: [
      {
        id: 'kehamilan',
        label: 'Status Kehamilan & Perdarahan',
        keywords: ['hamil', 'minggu', 'perdarahan', 'darah', 'flek', 'mules', 'anak', 'anc'],
        answer: 'Hamil anak kedua 24 minggu Dok. Tidak ada keluar flek atau perdarahan. Gerak janin aktif bagus.',
        answerRemote: 'Anak kedua 6 bulan, tak ada darah keluar, gerak bayi bagus.'
      },
      {
        id: 'makan_ttd',
        label: 'Kepatuhan TTD & Diet',
        keywords: ['ttd', 'tablet', 'tambah darah', 'besi', 'makan', 'daging', 'sayur', 'teh', 'kopi', 'mual', 'alergi'],
        answer: 'Saya sering nggak minum tablet tambah darah dari bidan karena baunya bikin mual, terus tiap habis makan selalu minum teh manis. Jarang makan daging.',
        answerRemote: 'Obat merah dari bidan jarang diminum karena mual, suka minum teh habis makan.'
      }
    ],
    pf: {
      required: ['ttv', 'mata_konjungtiva', 'obstetri'],
      optional: ['akral_crt'],
      findings: {
        ttv: { text: 'TD 106/68 | N 92x/m | RR 18x/m | S 36.6°C | SpO2 99%', abnormal: false },
        mata_konjungtiva: { text: 'Konjungtiva anemis (+/+), sklera tidak ikterik', abnormal: true },
        obstetri: { text: 'TFU 23 cm (sesuai UK), DJJ 144x/m reguler, edema (-)', abnormal: false },
        akral_crt: { text: 'Telapak tangan tampak agak pucat, CRT < 2 detik', abnormal: true }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: [],
      results: {
        darah_rutin: { text: 'Hb 9.2 g/dL (<11 g/dL!) | MCV 72 fL (mikrositik hipokrom) | Trombo 240.000', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Anemia Defisiensi Besi pada Kehamilan',
      aliases: ['anemia', 'anemia ibu hamil', 'anemia bumil', 'anemia defisiensi besi', 'adb', 'anemia kehamilan', 'kurang darah bumil']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'ttd_fe' }],
      optionalMeds: ['vit_c'],
      forbiddenMeds: [],
      requiredProcs: ['edukasi_gaya_hidup'],
      optionalProcs: [],
      pearl: 'Batas anemia ibu hamil trimester II menurut WHO/Kemenkes = Hb <10.5–11 g/dL! Berikan terapi Tablet Tambah Darah (Fe 60 mg + Asam Folat 400 mcg) rutin setiap hari (malam hari agar tidak mual), kombinasikan Vitamin C untuk meningkatkan absorpsi, dan HINDARI minum teh/kopi bersamaan dengan Fe!'
    }
  },

  {
    id: 'skabies',
    title: 'Skabies (Infestasi Tungau)',
    category: 'kia_kulit',
    storyDay: 2,
    difficulty: 1,
    icd10: 'B86',
    skdi: '4A',
    patient: {
      name: 'Zaki Alfarizi',
      age: 16,
      sex: 'L',
      job: 'Santri Pesantren',
      payment: 'BPJS',
      address: 'Asrama Putra Kamar 4',
      expression: 'pain',
      traits: ['peci', 'rash'],
      greeting: 'Dok, gatal banget di sela-sela jari sama selangkangan, apalagi pas malam hari mau tidur!',
      greetingRemote: 'Dok, sela jari gatal luar biasa pas malam hari, teman sekamar juga pada gatal semua.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Gatal hebat malam hari di sela jari & teman sekamar serupa',
    topics: [
      {
        id: 'kardinal',
        label: '4 Tanda Kardinal Skabies',
        keywords: ['kapan', 'malam', 'lokasi', 'sela', 'jari', 'teman', 'keluarga', 'serumah', 'pesantren', 'asrama', 'tular'],
        answer: 'Sudah 2 minggu Dok! Gatal banget pas malam hari (pruritus nokturna). Di sela jari, pergelangan tangan, dan lipat paha. Teman satu kamar di pesantren 4 orang juga gatal sama persis!',
        answerRemote: 'Sudah 2 minggu, paling gatal waktu malam, 3 orang serumah juga gatal sama.'
      },
      {
        id: 'riwayat',
        label: 'Riwayat Obat & Alergi',
        keywords: ['obat', 'salep', 'nanah', 'demam', 'alergi', 'mandi', 'handuk'],
        answer: 'Sering pinjam handuk bareng teman. Belum pernah berobat, tidak ada demam atau luka bernanah luas. Tidak ada alergi.',
        answerRemote: 'Handuk kadang pakai bersama, belum diobati.'
      }
    ],
    pf: {
      required: ['kulit_ekstremitas'],
      optional: ['ttv'],
      findings: {
        kulit_ekstremitas: { text: 'Papul eritematosa, ekskoriasi & terowongan (kanalikuli) keabu-abuan di sela jari tangan, pergelangan tangan volar, dan aksila. Tidak ada infeksi sekunder berat.', abnormal: true },
        ttv: { text: 'TD 112/70 | N 78x/m | S 36.6°C', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Skabies',
      aliases: ['skabies', 'scabies', 'gudik', 'kudis', 'budukan', 'sarcoptes scabiei']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'permethrin', substitutes: ['salep_24'] }],
      optionalMeds: ['ctm'],
      forbiddenMeds: ['amoxicillin', 'dexamethasone'],
      requiredProcs: ['edukasi_kontak'],
      optionalProcs: [],
      pearl: 'Skabies (B86, 4A): lini pertama = Permetrin krim 5% dioles seluruh tubuh dari leher ke kaki selama 8–12 jam (ulang hari ke-7). Di Puskesmas Terpencil bila habis → substitusi Salep 2-4 (Sulfur presipitatum 3 malam berturut-turut)! WAJIB obati kontak sekamar/serumah serentak & cuci sprei/pakaian dengan air panas!'
    }
  },

  {
    id: 'konjungtivitis_bakterial',
    title: 'Konjungtivitis Bakterial Akut',
    category: 'kia_kulit',
    storyDay: 1,
    difficulty: 1,
    icd10: 'H10.0',
    skdi: '4A',
    patient: {
      name: 'Bagus Saputra',
      age: 20,
      sex: 'L',
      job: 'Mahasiswa',
      payment: 'Umum',
      address: 'Jl. Kampus No. 5',
      expression: 'pain',
      traits: ['red_eye'],
      greeting: 'Dok, mata kanan saya merah dan belekan kuning lengket sejak 2 hari, bangun tidur sampai susah dibuka.',
      greetingRemote: 'Dok mata merah belekan kuning kental sejak 2 hari, pagi hari kelopak lengket semua.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Mata merah & sekret mukopurulen sejak 2 hari',
    topics: [
      {
        id: 'visus',
        label: 'Visus & Nyeri Hebat (Red Flag Mata)',
        keywords: ['kabur', 'buram', 'lihat', 'penglihatan', 'visus', 'silau', 'nyeri', 'sakit', 'belek', 'kotoran', 'warna'],
        answer: 'Beleknya kuning kental banget Dok! Alhamdulillah penglihatan tetap JELAS (tidak kabur), tidak silau, cuma terasa mengganjal berpasir.',
        answerRemote: 'Penglihatan masih terang jelas Dok, tra kabur, cuma belekan kuning lengket.'
      },
      {
        id: 'kontak',
        label: 'Kontak, Lensa & Alergi',
        keywords: ['kontak', 'lensa', 'softlens', 'debu', 'kimia', 'benturan', 'alergi', 'sebelah'],
        answer: 'Tidak pakai softlens, tidak kena bahan kimia/trauma. Dua hari lalu habis pinjam handuk teman kos yang matanya merah juga. Tidak ada alergi obat.',
        answerRemote: 'Tra pakai softlens, tra kena trauma. Ada teman juga mata merah.'
      }
    ],
    pf: {
      required: ['mata_konjungtiva'],
      optional: ['pupil_refleks', 'ttv'],
      findings: {
        mata_konjungtiva: { text: 'OD: visus 6/6, injeksi konjungtiva (+), sekret mukopurulen kuning (+), kornea jernih. OS normal.', abnormal: true },
        pupil_refleks: { text: 'Pupil isokor, refleks cahaya (+/+) normal', abnormal: false },
        ttv: { text: 'TD 118/76 | N 76x/m | S 36.7°C', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Konjungtivitis Bakterial Akut',
      aliases: ['konjungtivitis', 'konjungtivitis bakterial', 'konjungtivitis akut', 'mata merah', 'conjunctivitis', 'pink eye', 'belek']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'kloramfenikol_tm' }],
      optionalMeds: [],
      forbiddenMeds: ['dexamethasone'],
      requiredProcs: ['edukasi_kontak'],
      optionalProcs: [],
      pearl: 'Mata merah + visus normal (6/6) + injeksi konjungtiva + sekret mukopurulen = Konjungtivitis Bakterial (4A)! Terapi = tetes/salep mata antibiotik topikal (Kloramfenikol 0.5% 4–6x1 tetes 5 hari). HINDARI steroid tetes mata sembarangan & edukasi cuci tangan serta pisahkan handuk agar tidak menular!'
    }
  }
];
