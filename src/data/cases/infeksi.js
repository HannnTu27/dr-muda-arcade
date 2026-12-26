// Kategori 1: Infeksi Tropis & Umum FKTP (8 kasus)
export const INFEKSI_CASES = [
  {
    id: 'ispa_viral',
    title: 'ISPA Viral (Common Cold)',
    category: 'infeksi',
    storyDay: 1,
    difficulty: 1,
    icd10: 'J00',
    skdi: '4A',
    patient: {
      name: 'Rizky Pratama',
      age: 23,
      sex: 'L',
      job: 'Mahasiswa',
      payment: 'BPJS PBI',
      address: 'Jl. Kenanga No. 14',
      expression: 'cough',
      traits: ['mask', 'glasses'],
      greeting: 'Dok, saya pilek sama batuk-batuk sejak 3 hari ini, badan agak meriang.',
      greetingRemote: 'Dok, beta pilek deng batuk su 3 hari, badan rasa panas dingin sedikit.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Batuk pilek sejak 3 hari',
    topics: [
      {
        id: 'onset',
        label: 'Onset & Demam',
        keywords: ['sejak', 'kapan', 'berapa lama', 'demam', 'panas', 'meriang', 'suhu', 'mulai'],
        answer: 'Sudah 3 hari Dok, mulainya gara-gara kehujanan. Kemarin sempat sumeng aja, tidak sampai menggigil tinggi.',
        answerRemote: 'Su 3 hari Dok, habis kena hujan di kebun. Sumeng saja, tra sampai menggigil.'
      },
      {
        id: 'sputum',
        label: 'Ciri Batuk/Pilek',
        keywords: ['dahak', 'lendir', 'berdarah', 'kering', 'ingus', 'pilek', 'hidung', 'tersumbat', 'melernya', 'warna'],
        answer: 'Ingusnya encer bening Dok, batuknya kering sedikit berdahak bening. Tidak ada darah sama sekali.',
        answerRemote: 'Ingus bening cair saja Dok, batuk tra ada darah.'
      },
      {
        id: 'redflag',
        label: 'Tanda Bahaya/Sesak',
        keywords: ['sesak', 'napas', 'nyeri dada', 'tenggorokan', 'menelan', 'berat', 'turun', 'keringat malam'],
        answer: 'Tidak sesak Dok, nyeri dada juga tidak. Tenggorokan cuma agak gatal aja, makan minum masih lancar.',
        answerRemote: 'Tra sesak Dok, makan masih enak, tenggorok cuma gatal sedikit.'
      },
      {
        id: 'rpd_obat',
        label: 'Riwayat & Alergi',
        keywords: ['riwayat', 'alergi', 'obat', 'minum', 'rokok', 'merokok', 'komorbid', 'asma', 'tb', 'kontak'],
        answer: 'Tidak ada alergi obat, tidak punya asma, tidak merokok. Belum minum obat apa-apa selain air hangat.',
        answerRemote: 'Tra ada alergi Dok, cuma minum jahe hangat saja di rumah.'
      }
    ],
    pf: {
      required: ['ttv', 'tht_faring', 'paru'],
      optional: ['tht_hidung', 'leher_kgb'],
      findings: {
        ttv: { text: 'TD 118/76 | N 82x/m | RR 18x/m | S 37.6°C | SpO2 99%', abnormal: false },
        tht_faring: { text: 'Faring hiperemis ringan, tonsil T1-T1, tidak ada eksudat/detritus', abnormal: false },
        tht_hidung: { text: 'Mukosa konka edema ringan, sekret serosa bening', abnormal: false },
        paru: { text: 'Vesikuler +/+, tidak ada ronkhi, tidak ada wheezing', abnormal: false },
        leher_kgb: { text: 'Tidak ada pembesaran KGB leher', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'ISPA Viral (Common Cold / Nasofaringitis Akut)',
      aliases: ['ispa', 'common cold', 'nasofaringitis', 'nasofaringitis akut', 'rhinofaringitis', 'rinitis akut', 'batuk pilek viral', 'commond cold', 'flu', 'selesma']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'paracetamol' }],
      optionalMeds: ['ctm', 'ambroxol', 'vit_c'],
      forbiddenMeds: ['amoxicillin', 'cefadroxil', 'cefixime', 'azitromisin', 'kloramfenikol', 'eritromisin', 'doksisiklin'],
      requiredProcs: ['edukasi_rehidrasi', 'edukasi_hindari_oa'],
      optionalProcs: [],
      pearl: 'ISPA viral (common cold, J00) bersifat self-limiting. Tatalaksana utama adalah suportif & simtomatik (Paracetamol bila demam, istirahat, cairan cukup). Hindari meresepkan antibiotik tanpa indikasi infeksi bakteri (Prinsip Stewardship Antibiotik PPK FKTP).'
    }
  },

  {
    id: 'faringitis_bakterial',
    title: 'Faringitis Akut Bakterial',
    category: 'infeksi',
    storyDay: 2,
    difficulty: 1,
    icd10: 'J02.0',
    skdi: '4A',
    patient: {
      name: 'Nadia Safitri',
      age: 19,
      sex: 'P',
      job: 'Pelajar SMA',
      payment: 'BPJS',
      address: 'Perum Asri Blok C2',
      expression: 'pain',
      traits: ['hijab', 'sweat'],
      greeting: 'Dok, tenggorokan saya sakit banget buat menelan sejak 2 hari, badan juga panas tinggi.',
      greetingRemote: 'Dok, leher sakit sekali kalo telan makan, badan panas sejak 2 hari.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Nyeri menelan & demam tinggi 2 hari',
    topics: [
      {
        id: 'onset',
        label: 'Onset & Demam',
        keywords: ['kapan', 'sejak', 'demam', 'panas', 'suhu', 'hari', 'menggigil'],
        answer: 'Sudah 2 hari Dok, demamnya langsung tinggi sampai meriang dan lemas.',
        answerRemote: 'Sudah 2 hari Dok, demam tinggi betul sampai meriang badan.'
      },
      {
        id: 'centor',
        label: 'Kriteria Centor (Batuk/Leher)',
        keywords: ['batuk', 'pilek', 'ingus', 'leher', 'benjolan', 'bengkak', 'nanah', 'amandel', 'menelan'],
        answer: 'Anehnya tidak batuk dan tidak pilek Dok! Cuma nyeri menelan parah banget dan ada benjolan nyeri di leher depan kiri-kanan.',
        answerRemote: 'Tak ada batuk pilek Dok, tapi di leher ada bengkak kecil nyeri kalau ditekan.'
      },
      {
        id: 'alergi',
        label: 'Alergi & Riwayat',
        keywords: ['alergi', 'obat', 'penisilin', 'amox', 'riwayat', 'minum'],
        answer: 'Tidak pernah alergi obat Dok, tadi pagi baru minum air garam hangat.',
        answerRemote: 'Tidak ada alergi obat Dok.'
      }
    ],
    pf: {
      required: ['ttv', 'tht_faring', 'leher_kgb'],
      optional: ['paru'],
      findings: {
        ttv: { text: 'TD 112/72 | N 98x/m | RR 20x/m | S 38.9°C | SpO2 98%', abnormal: true },
        tht_faring: { text: 'Faring hiperemis berat, tonsil T2-T2 dengan eksudat/bercak putih kekuningan', abnormal: true },
        leher_kgb: { text: 'Limfadenopati servikal anterior bilateral, nyeri tekan (+)', abnormal: true },
        paru: { text: 'Vesikuler +/+, ronkhi (-), wheezing (-)', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: ['darah_rutin'],
      results: {
        darah_rutin: { text: 'Hb 12.6 | Leu 14.800/µL (neutrofil dominan) | Trombo 280.000', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Faringitis Akut Bakterial (Tonsilofaringitis Streptokokus)',
      aliases: ['faringitis', 'faringitis akut', 'faringitis bakterial', 'tonsilofaringitis', 'tonsilitis akut', 'tonsilitis bakterial', 'radang tenggorokan bakteri', 'strep throat', 'pharyngitis']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'amoxicillin', substitutes: ['eritromisin', 'cefadroxil'] }, { id: 'paracetamol' }],
      optionalMeds: ['ibuprofen'],
      forbiddenMeds: ['dexamethasone'],
      requiredProcs: ['edukasi_rehidrasi'],
      optionalProcs: [],
      pearl: 'Skor Centor/McIsaac = 4 (demam >38°C, eksudat tonsil, limfadenopati servikal anterior nyeri, tidak ada batuk) → indikasi kuat antibiotik lini pertama Amoxicillin 3x500mg (10 hari untuk eradikasi GAS) atau Eritromisin bila alergi penisilin.'
    }
  },

  {
    id: 'dbd_grade2',
    title: 'Demam Berdarah Dengue (DBD)',
    category: 'infeksi',
    storyDay: 2,
    difficulty: 2,
    icd10: 'A91',
    skdi: '4A',
    patient: {
      name: 'Budi Santoso',
      age: 27,
      sex: 'L',
      job: 'Kurir Paket',
      payment: 'BPJS Mandiri',
      address: 'Kel. Sukamaju RT 03',
      expression: 'fever',
      traits: ['sweat', 'rash'],
      greeting: 'Dok, saya panas tinggi 4 hari, belakang mata nyeri sama badan pegal semua. Tadi sikat gigi gusi berdarah.',
      greetingRemote: 'Dok, su 4 hari panas tinggi sekali, mata belakang sakit, tadi pagi gusi berdarah.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Demam 4 hari, nyeri retroorbital, gusi berdarah',
    topics: [
      {
        id: 'demam',
        label: 'Pola Demam & Hari Sakit',
        keywords: ['kapan', 'demam', 'panas', 'pola', 'turun', 'hari', 'menggigil', 'suhu'],
        answer: 'Demamnya tinggi mendadak sejak 4 hari lalu Dok, sempat turun sedikit pagi ini tapi badan malah makin lemas.',
        answerRemote: 'Panas naik cepat su 4 hari Dok, pagi ini agak turun tapi badan makin lemas.'
      },
      {
        id: 'bleeding',
        label: 'Tanda Perdarahan & Warning Sign',
        keywords: ['darah', 'mimisan', 'gusi', 'bintik', 'merah', 'bab', 'hitam', 'muntah', 'nyeri perut', 'perut', 'mual'],
        answer: 'Gusi berdarah tadi pagi, di lengan muncul bintik merah kecil. Mual ada, nyeri ulu hati juga mulai terasa, tapi belum muntah darah.',
        answerRemote: 'Ada bintik merah di tangan, gusi berdarah sedikit, perut bagian atas agak sakit.'
      },
      {
        id: 'cairan',
        label: 'Asupan Cairan & BAK',
        keywords: ['minum', 'kencing', 'bak', 'pipis', 'makan', 'cairan', 'haus'],
        answer: 'Susah minum Dok karena mual, kencing terakhir 5 jam lalu warnanya agak pekat.',
        answerRemote: 'Kurang minum karena mual, kencing jarang warna kuning tua.'
      },
      {
        id: 'lingkungan',
        label: 'Epidemiologi / Nyamuk',
        keywords: ['tetangga', 'nyamuk', 'dbd', 'hujan', 'genangan', 'kontak', 'wabah', 'alergi'],
        answer: 'Tetangga sebelah rumah minggu lalu masuk RS karena DBD Dok. Alergi obat tidak ada.',
        answerRemote: 'Di kampung ada 2 orang juga kena demam berdarah Dok. Tra ada alergi.'
      }
    ],
    pf: {
      required: ['ttv', 'tourniquet', 'abdomen', 'akral_crt'],
      optional: ['kulit_ekstremitas', 'status_hidrasi'],
      findings: {
        ttv: { text: 'TD 105/72 | N 104x/m | RR 22x/m | S 37.9°C | SpO2 98%', abnormal: true },
        tourniquet: { text: 'Uji Torniquet (Rumple Leed) POSITIF (>20 petekie per 2,5 cm²)', abnormal: true },
        abdomen: { text: 'Nyeri tekan epigastrium & hipokondrium kanan, hepatomegali ringan (+)', abnormal: true },
        akral_crt: { text: 'Akral hangat namun lembab, CRT < 2 detik', abnormal: false },
        kulit_ekstremitas: { text: 'Petekie multipel di ekstremitas atas & bawah', abnormal: true },
        status_hidrasi: { text: 'Mukosa mulut agak kering', abnormal: true }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['ns1_dengue'],
      results: {
        darah_rutin: { text: 'Hb 15.8 g/dL | Ht 48% (meningkat) | Leu 3.100/µL | Trombo 68.000/µL', abnormal: true },
        ns1_dengue: { text: 'NS1 Dengue POSITIF (+)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Demam Berdarah Dengue (DBD / DHF) dengan Warning Signs',
      aliases: ['dbd', 'dhf', 'demam berdarah', 'demam berdarah dengue', 'dengue hemorrhagic fever', 'dengue', 'infeksi dengue', 'dengue warning sign']
    },
    management: {
      disposition: 'OBSERVASI',
      allowedDispositions: ['OBSERVASI', 'RUJUK'],
      requiredMeds: [{ id: 'paracetamol' }],
      optionalMeds: ['domperidone'],
      forbiddenMeds: ['ibuprofen', 'asam_mefenamat', 'na_diklofenak', 'aspirin', 'dexamethasone'],
      requiredProcs: ['ivfd_rl', 'monitor_ttv'],
      optionalProcs: ['edukasi_rehidrasi'],
      pearl: 'DBD hari ke-4 adalah FASE KRITIS! Ditemukan trombositopenia (<100.000), hemokonsentrasi (Ht 48%), & warning sign (gusi berdarah, nyeri perut, asupan kurang). Wajib pasang IVFD RL, observasi ketat/rujuk rawat inap, & HINDARI NSAID/Aspirin karena memicu perdarahan.'
    }
  },

  {
    id: 'tifoid',
    title: 'Demam Tifoid',
    category: 'infeksi',
    storyDay: 3,
    difficulty: 2,
    icd10: 'A01.0',
    skdi: '4A',
    patient: {
      name: 'Dimas Aditya',
      age: 24,
      sex: 'L',
      job: 'Pekerja Kantoran',
      payment: 'BPJS',
      address: 'Jl. Melati No. 8',
      expression: 'weak',
      traits: ['sweat'],
      greeting: 'Dok, saya demam sudah seminggu, biasanya sore sampai malam makin tinggi. Lidah rasanya pahit banget.',
      greetingRemote: 'Dok, badan panas sudah 7 hari, tiap malam makin panas, makan tidak enak dan perut kembung.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Demam 7 hari terutama sore-malam & gangguan GI',
    topics: [
      {
        id: 'demam',
        label: 'Pola Demam (Step-ladder)',
        keywords: ['kapan', 'demam', 'pola', 'malam', 'sore', 'hari', 'panas', 'naik'],
        answer: 'Sudah 7 hari Dok, awalnya agak hangat lalu makin hari makin tinggi terutama sore ke malam.',
        answerRemote: 'Sudah seminggu Dok, makin hari makin panas terutama waktu petang dan malam.'
      },
      {
        id: 'gi',
        label: 'Keluhan Saluran Cerna',
        keywords: ['perut', 'mual', 'muntah', 'bab', 'sembelit', 'diare', 'mencret', 'nafsu', 'makan', 'lidah', 'pahit'],
        answer: 'Nafsu makan hilang, lidah terasa pahit, perut kembung, sudah 3 hari ini susah BAB (konstipasi).',
        answerRemote: 'Perut sebah, nafsu makan tak ada, sudah 3 hari susah buang air besar.'
      },
      {
        id: 'risiko',
        label: 'Faktor Risiko Makanan',
        keywords: ['jajan', 'makan', 'sembarangan', 'air', 'higienitas', 'riwayat', 'alergi', 'perdarahan'],
        answer: 'Minggu lalu sering jajan pinggir jalan habis lembur. Tidak ada gusi berdarah, tidak ada alergi obat.',
        answerRemote: 'Sering makan sembarangan di warung dekat proyek. Tidak ada alergi obat.'
      }
    ],
    pf: {
      required: ['ttv', 'tht_faring', 'abdomen'],
      optional: ['akral_crt'],
      findings: {
        ttv: { text: 'TD 112/74 | N 76x/m (bradikardia relatif!) | RR 18x/m | S 39.0°C | SpO2 98%', abnormal: true },
        tht_faring: { text: 'Lidah kotor (coated tongue) putih di tengah, tepi hiperemis & tremor (+)', abnormal: true },
        abdomen: { text: 'Distensi ringan, nyeri tekan regio epigastrium & iliaka kanan, meteorismus (+)', abnormal: true },
        akral_crt: { text: 'Akral hangat, CRT < 2 detik', abnormal: false }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['widal_tubex'],
      results: {
        darah_rutin: { text: 'Hb 13.1 | Ht 39% | Leu 3.800/µL (leukopenia) | Trombo 195.000', abnormal: true },
        widal_tubex: { text: 'Tubex TF Skor 6 (Positif kuat infeksi Salmonella typhi)', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Demam Tifoid (Typhoid Fever)',
      aliases: ['tifoid', 'demam tifoid', 'typhoid', 'typhoid fever', 'tipes', 'thypoid', 'demam tipes', 'salmonella']
    },
    management: {
      disposition: 'PULANG',
      allowedDispositions: ['PULANG', 'OBSERVASI'],
      requiredMeds: [{ id: 'kloramfenikol', substitutes: ['cefixime', 'amoxicillin'] }, { id: 'paracetamol' }],
      optionalMeds: ['domperidone', 'omeprazole'],
      forbiddenMeds: ['dexamethasone'],
      requiredProcs: ['edukasi_rehidrasi'],
      optionalProcs: ['edukasi_gaya_hidup'],
      pearl: 'Trias klinis tifoid: demam step-ladder ≥7 hari (terutama sore-malam), lidah kotor dengan tepi hiperemis, bradikardia relatif (S 39°C namun N 76x/m), plus konstipasi/nyeri perut. Lini pertama FKTP (Kemenkes/Fornas): Kloramfenikol atau Cefixime (hindari kuinolon pada anak/bumil). Diet lunak rendah serat & istirahat total!'
    }
  },

  {
    id: 'malaria',
    title: 'Malaria Falciparum Tanpa Komplikasi',
    category: 'infeksi',
    storyDay: 4,
    difficulty: 2,
    icd10: 'B50.9',
    skdi: '4A',
    patient: {
      name: 'Yohanes Wetipo',
      age: 31,
      sex: 'L',
      job: 'Teknisi Lapangan',
      payment: 'BPJS',
      address: 'Mess Tambang Blok A',
      expression: 'fever',
      traits: ['sweat', 'pale'],
      greeting: 'Dok, saya menggigil hebat terus panas tinggi dan keringat deras. Baru pulang tugas dari Papua 10 hari lalu.',
      greetingRemote: 'Dok, beta menggigil dingin sekali habis itu panas tinggi lalu keringat basah kuyup.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Demam menggigil & berkeringat pasca bepergian ke Papua',
    topics: [
      {
        id: 'trias',
        label: 'Pola Demam (Trias Malaria)',
        keywords: ['demam', 'menggigil', 'keringat', 'pola', 'kapan', 'hari', 'panas'],
        answer: 'Sudah 3 hari Dok. Awalnya dingin menggigil sampai selimut 3 lapis, lanjut panas tinggi, terus banjir keringat dan badan lemas.',
        answerRemote: 'Su 3 hari Dok: menggigil dingin, panas tinggi, lalu keringat deras sekali.'
      },
      {
        id: 'travel',
        label: 'Riwayat Bepergian Endemis',
        keywords: ['bepergian', 'perjalanan', 'papua', 'luar', 'kota', 'endemis', 'nyamuk', 'kelambu', 'kerja'],
        answer: 'Iya Dok, baru pulang dari pedalaman Papua 10 hari lalu dan sempat tidur tanpa kelambu.',
        answerRemote: 'Beta tinggal di dekat rawa Dok, malam sering tra pakai kelambu.'
      },
      {
        id: 'berat',
        label: 'Tanda Malaria Berat',
        keywords: ['kejang', 'kuning', 'hitam', 'kencing', 'sesak', 'pingsan', 'muntah', 'alergi', 'g6pd'],
        answer: 'Tidak kejang, kesadaran masih bagus, kencing belum warna teh/hitam. Mual ringan aja. Tidak ada alergi obat.',
        answerRemote: 'Tra ada kejang, tra ada pingsan, kencing masih kuning biasa.'
      }
    ],
    pf: {
      required: ['ttv', 'mata_konjungtiva', 'abdomen'],
      optional: ['keadaan_umum', 'akral_crt'],
      findings: {
        ttv: { text: 'TD 110/70 | N 102x/m | RR 20x/m | S 39.4°C | SpO2 98%', abnormal: true },
        mata_konjungtiva: { text: 'Konjungtiva agak pucat (+/+), sklera subikterik ringan', abnormal: true },
        abdomen: { text: 'Splenomegali Schuffner I (+), nyeri tekan minimal', abnormal: true },
        keadaan_umum: { text: 'Tampak sakit sedang, CM (GCS 15)', abnormal: false },
        akral_crt: { text: 'Akral hangat, CRT < 2 detik', abnormal: false }
      }
    },
    labs: {
      required: ['rdt_malaria'],
      optional: ['darah_rutin'],
      results: {
        rdt_malaria: { text: 'RDT Malaria POSITIF Plasmodium falciparum (++)', abnormal: true },
        darah_rutin: { text: 'Hb 10.6 g/dL | Leu 4.900/µL | Trombo 128.000/µL', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Malaria Falciparum Tanpa Komplikasi',
      aliases: ['malaria', 'malaria falciparum', 'plasmodium falciparum', 'malaria tropika', 'malaria tanpa komplikasi']
    },
    management: {
      disposition: 'PULANG',
      allowedDispositions: ['PULANG', 'OBSERVASI'],
      requiredMeds: [{ id: 'dhp_primaquin' }, { id: 'paracetamol' }],
      optionalMeds: [],
      forbiddenMeds: ['ibuprofen'],
      requiredProcs: ['edukasi_rehidrasi'],
      optionalProcs: [],
      pearl: 'Standar Kemenkes RI untuk malaria falciparum tanpa komplikasi: ACT lini pertama = DHP (Dihidroartemisinin-Piperakuin) 3 hari + Primakuin dosis tunggal hari ke-1 (gametosidal). Selalu cek tanda malaria berat (penurunan kesadaran, ikterus, blackwater fever, syok)!'
    }
  },

  {
    id: 'diare_dehidrasi',
    title: 'Diare Akut Dehidrasi Ringan-Sedang (Anak)',
    category: 'infeksi',
    storyDay: 1,
    difficulty: 2,
    icd10: 'A09',
    skdi: '4A',
    patient: {
      name: 'Bima (Ibu: Sari)',
      age: 3,
      sex: 'L',
      job: 'Balita (BB 14 kg)',
      payment: 'BPJS PBI',
      address: 'Kp. Tengah RT 02',
      expression: 'weak',
      traits: ['child', 'sweat'],
      greeting: 'Dok, anak saya (3 tahun, 14 kg) mencret cair 8 kali sejak kemarin, anaknya rewel terus minta minum.',
      greetingRemote: 'Dok, anak saya mencret air terus 8 kali dari semalam, nangis rewel minta minum terus.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Diare cair 8x sejak kemarin, rewel & haus',
    topics: [
      {
        id: 'bab',
        label: 'Ciri BAB & Darah/Lendir',
        keywords: ['bab', 'mencret', 'diare', 'darah', 'lendir', 'warna', 'kali', 'cair', 'bau', 'sejak'],
        answer: 'Sudah 8 kali sejak kemarin siang Dok, cair kuning ampas sedikit. TIDAK ada darah dan tidak ada lendir.',
        answerRemote: 'Cair macam air cucian beras kekuningan, tak ada darah tak ada lendir.'
      },
      {
        id: 'dehidrasi',
        label: 'Tanda Dehidrasi & Kencing',
        keywords: ['minum', 'haus', 'muntah', 'kencing', 'pipis', 'bak', 'air mata', 'rewel', 'lemas', 'tidur'],
        answer: 'Tampak rewel, haus banget kalau dikasih minum langsung lahap. Muntah 1 kali aja tadi pagi. Kencing agak jarang.',
        answerRemote: 'Minum lahap sekali Dok, rewel terus, kencing tinggal sedikit.'
      },
      {
        id: 'asi_makan',
        label: 'Riwayat Makan & Demam',
        keywords: ['makan', 'susu', 'asi', 'demam', 'panas', 'alergi', 'berat', 'bb'],
        answer: 'Berat badan terakhir 14 kg. Sempat hangat sedikit tapi tidak tinggi. Tidak ada alergi obat.',
        answerRemote: 'Berat 14 kg Dok, badan hangat saja.'
      }
    ],
    pf: {
      required: ['ttv', 'status_hidrasi', 'abdomen'],
      optional: ['keadaan_umum', 'antropometri'],
      findings: {
        ttv: { text: 'N 116x/m | RR 28x/m | S 37.7°C | SpO2 98%', abnormal: true },
        keadaan_umum: { text: 'Rewel, gelisah, tampak sangat haus (minum lahap)', abnormal: true },
        status_hidrasi: { text: 'Mata cekung (+), air mata berkurang, mukosa kering, turgor kulit kembali LAMBAT (<2 dtk)', abnormal: true },
        abdomen: { text: 'Bising usus meningkat, supel, tidak ada defans', abnormal: true },
        antropometri: { text: 'BB 14 kg (gizi baik)', abnormal: false }
      }
    },
    labs: {
      required: [],
      optional: [],
      results: {}
    },
    diagnosis: {
      canonical: 'Diare Akut dengan Dehidrasi Ringan-Sedang',
      aliases: ['diare akut', 'diare dehidrasi ringan sedang', 'ge akut', 'gastroenteritis akut', 'gea', 'diare dehidrasi sedang', 'diare anak']
    },
    management: {
      disposition: 'OBSERVASI',
      requiredMeds: [{ id: 'oralit' }, { id: 'zinc' }],
      optionalMeds: ['paracetamol_syr'],
      forbiddenMeds: ['loperamide', 'amoxicillin', 'cefixime', 'kloramfenikol'],
      requiredProcs: ['edukasi_rehidrasi'],
      optionalProcs: ['monitor_ttv'],
      pearl: 'Lima Lintas Diare IDAI/Kemenkes: (1) Oralit Plan B: 75 mL/kgBB dalam 3 jam = 1.050 mL pada BB 14 kg, (2) Zinc 20 mg/hari selama 10 hari penuh (>6 bulan), (3) Teruskan makan/ASI, (4) Antibiotik selektif (TIDAK perlu jika tanpa darah!), (5) Edukasi tanda bahaya. DILARANG memberi Loperamide pada anak!'
    }
  },

  {
    id: 'tb_paru',
    title: 'Tuberkulosis (TB) Paru Kasus Baru',
    category: 'infeksi',
    storyDay: 4,
    difficulty: 2,
    icd10: 'A15.0',
    skdi: '4A',
    patient: {
      name: 'Hendra Wijaya',
      age: 42,
      sex: 'L',
      job: 'Kuli Bangunan (BB 52 kg)',
      payment: 'BPJS PBI',
      address: 'Gang Mesjid No. 5',
      expression: 'cough',
      traits: ['mask', 'pale'],
      greeting: 'Dok, batuk saya nggak sembuh-sembuh sudah lebih dari 3 minggu, berat badan juga turun drastis.',
      greetingRemote: 'Dok, batuk su hampir sebulan tra sembuh, badan makin kurus deng malam sering keringat basah.',
      remoteRegion: 'Timur'
    },
    chiefComplaint: 'Batuk berdahak >3 minggu, penurunan BB',
    topics: [
      {
        id: 'batuk',
        label: 'Lama Batuk & Hemoptisis',
        keywords: ['batuk', 'kapan', 'lama', 'minggu', 'dahak', 'darah', 'lendir'],
        answer: 'Sudah sekitar 1 bulan Dok, batuk berdahak kuning kehijauan. Kemarin sempat ada bercak darah merah segar sedikit di dahak.',
        answerRemote: 'Su 4 minggu Dok, kadang dahak campur garis darah merah.'
      },
      {
        id: 'konstitusi',
        label: 'Gejala Konstitusi (BB/Keringat)',
        keywords: ['berat', 'bb', 'turun', 'kurus', 'keringat', 'malam', 'demam', 'sumeng', 'nafsu'],
        answer: 'Iya Dok, berat badan turun 5 kg sebulan ini (sekarang 52 kg). Tiap malam keringat dingin padahal nggak gerah, badan agak sumeng.',
        answerRemote: 'Turun banyak Dok, sekarang tinggal 52 kg. Malam keringat basah terus.'
      },
      {
        id: 'kontak',
        label: 'Riwayat TB / Kontak / Komorbid',
        keywords: ['kontak', 'keluarga', 'tetangga', 'riwayat', 'oat', 'sebelumnya', 'merokok', 'dm', 'gula', 'hiv', 'alergi'],
        answer: 'Belum pernah minum obat TB sebelumnya. Adik saya yang tinggal serumah tahun lalu berobat flek paru 6 bulan. Merokok 1 bungkus sehari.',
        answerRemote: 'Paman di rumah juga pernah berobat paru 6 bulan Dok. Beta belum pernah kena.'
      }
    ],
    pf: {
      required: ['ttv', 'antropometri', 'paru'],
      optional: ['leher_kgb'],
      findings: {
        ttv: { text: 'TD 110/70 | N 88x/m | RR 22x/m | S 37.5°C | SpO2 97%', abnormal: false },
        antropometri: { text: 'BB 52 kg | TB 168 cm | IMT 18.4 (underweight ringan)', abnormal: true },
        paru: { text: 'Ronkhi basah kasar (+) di apeks paru kanan, suara napas bronkovesikuler', abnormal: true },
        leher_kgb: { text: 'Tidak ada pembesaran KGB servikal', abnormal: false }
      }
    },
    labs: {
      required: ['bta_tcm'],
      optional: ['ro_toraks', 'gds'],
      results: {
        bta_tcm: { text: 'Sputum BTA (+) / TCM MTB Detected, Rifampisin SENSITIF', abnormal: true },
        ro_toraks: { text: 'Infiltrat fibro-kavitas di apeks paru kanan', abnormal: true },
        gds: { text: 'GDS 108 mg/dL (normal)', abnormal: false }
      }
    },
    diagnosis: {
      canonical: 'TB Paru Kasus Baru Terkonfirmasi Bakteriologis',
      aliases: ['tb paru', 'tbc', 'tuberkulosis', 'tuberkulosis paru', 'tb paru kasus baru', 'tb', 'flek paru', 'tuberculosis']
    },
    management: {
      disposition: 'PULANG',
      requiredMeds: [{ id: 'oat_fdc' }],
      optionalMeds: ['paracetamol', 'ambroxol'],
      forbiddenMeds: [],
      requiredProcs: ['edukasi_tb'],
      optionalProcs: ['edukasi_gaya_hidup'],
      pearl: 'Standar TB Nasional (Kemenkes): Konfirmasi dengan TCM/BTA sebelum memulai OAT! Untuk BB 52 kg (rentang 38–54 kg), dosis 4FDC (RHZE) fase intensif = 3 tablet/hari selama 2 bulan, lanjut 2FDC (RH) 4 bulan. Wajib tunjuk PMO, etika batuk, & skrining kontak serumah!'
    }
  },

  {
    id: 'pneumonia',
    title: 'Pneumonia Komunitas (CAP) Derajat Ringan-Sedang',
    category: 'infeksi',
    storyDay: 3,
    difficulty: 2,
    icd10: 'J18.9',
    skdi: '4A',
    patient: {
      name: 'Slamet Riyadi',
      age: 58,
      sex: 'L',
      job: 'Petani',
      payment: 'BPJS',
      address: 'Desa Makmur RT 05',
      expression: 'cough',
      traits: ['elderly', 'peci', 'sweat'],
      greeting: 'Dok, saya batuk berdahak kental, demam tinggi 3 hari, dada kanan rasanya sakit pas tarik napas sama agak sesak.',
      greetingRemote: 'Dok, dada sakit sekali waktu tarik napas, batuk dahak kuning kental, badan panas 3 hari.',
      remoteRegion: 'Melayu'
    },
    chiefComplaint: 'Batuk purulen, demam tinggi, sesak & nyeri pleuritik 3 hari',
    topics: [
      {
        id: 'batuk_sesak',
        label: 'Batuk, Dahak & Sesak',
        keywords: ['batuk', 'dahak', 'warna', 'sesak', 'napas', 'nyeri', 'dada', 'kapan', 'demam'],
        answer: 'Sudah 3 hari Dok. Dahaknya kental kuning kehijauan, dada kanan nyeri menusuk saat tarik napas dalam, napas jadi cepat.',
        answerRemote: 'Sudah 3 hari Dok, dahak kuning kental, napas agak pendek dan dada kanan menusuk.'
      },
      {
        id: 'curb',
        label: 'Skor CURB-65 & Komorbid',
        keywords: ['bingung', 'pingsan', 'sadar', 'riwayat', 'merokok', 'asma', 'ppok', 'alergi', 'kencing'],
        answer: 'Saya masih sadar penuh Dok, nggak bingung. Tidak punya alergi obat, merokok kretek sejak muda.',
        answerRemote: 'Sadar penuh Dok, tak ada alergi obat, perokok lama.'
      }
    ],
    pf: {
      required: ['ttv', 'paru'],
      optional: ['keadaan_umum', 'akral_crt'],
      findings: {
        ttv: { text: 'TD 124/78 | N 104x/m | RR 26x/m | S 38.8°C | SpO2 94%', abnormal: true },
        keadaan_umum: { text: 'Tampak sakit sedang, CM (GCS 15)', abnormal: false },
        paru: { text: 'Perkusi redup di basal kanan, ronkhi basah halus (+), suara napas bronkial di lobus bawah kanan', abnormal: true },
        akral_crt: { text: 'Akral hangat, CRT < 2 detik', abnormal: false }
      }
    },
    labs: {
      required: ['darah_rutin'],
      optional: ['ro_toraks'],
      results: {
        darah_rutin: { text: 'Hb 13.4 | Leu 16.200/µL (leukositosis) | Trombo 240.000', abnormal: true },
        ro_toraks: { text: 'Konsolidasi/infiltrat homogen di lobus inferior paru kanan', abnormal: true }
      }
    },
    diagnosis: {
      canonical: 'Pneumonia Komunitas (Community-Acquired Pneumonia)',
      aliases: ['pneumonia', 'pneumonia komunitas', 'cap', 'radang paru', 'bronkopneumonia']
    },
    management: {
      disposition: 'OBSERVASI',
      allowedDispositions: ['OBSERVASI', 'RUJUK'],
      requiredMeds: [{ id: 'amoxicillin', substitutes: ['eritromisin', 'azitromisin'] }, { id: 'paracetamol' }],
      optionalMeds: ['azitromisin', 'doksisiklin', 'ambroxol', 'ceftriaxone_inj'],
      forbiddenMeds: [],
      requiredProcs: ['o2_terapi'],
      optionalProcs: ['ivfd_rl', 'monitor_ttv'],
      pearl: 'Waspada takipnea (RR 26x/m) dan SpO2 94%! Berikan oksigen, antipiretik, dan antibiotik empiris lini pertama CAP (Amoxicillin dosis tinggi / Beta-laktam ± makrolid/doksisiklin atau Ceftriaxone IV jika rawat/rujuk). Skor CURB-65 membantu menentukan rawat jalan vs rujuk!'
    }
  }
];
