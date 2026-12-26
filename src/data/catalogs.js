// Katalog Pemeriksaan Fisik, Penunjang, Obat Fornas, dan Tindakan & Medikolegal (Indonesia)

export const CASE_CATEGORIES = {
  infeksi: { id: 'infeksi', label: 'Infeksi & Tropis', color: 'teal' },
  kronis: { id: 'kronis', label: 'Kronis / Prolanis', color: 'amber' },
  redflag: { id: 'redflag', label: 'Red Flag / Rujuk', color: 'red' },
  kia_kulit: { id: 'kia_kulit', label: 'KIA, Kulit, THT & Mata', color: 'green' },
  trauma: { id: 'trauma', label: 'IGD, Trauma & Medikolegal', color: 'red' }
};

export const PF_CATALOG = [
  // Tanda Vital & Umum
  { id: 'ttv', label: 'Tanda Vital (TD, N, RR, S, SpO2)', group: 'Tanda Vital & Umum' },
  { id: 'keadaan_umum', label: 'Keadaan Umum & GCS', group: 'Tanda Vital & Umum' },
  { id: 'antropometri', label: 'Antropometri (BB/TB/IMT)', group: 'Tanda Vital & Umum' },
  { id: 'status_hidrasi', label: 'Turgor Kulit & Mukosa (Hidrasi)', group: 'Tanda Vital & Umum' },
  { id: 'akral_crt', label: 'Akral & CRT (Perfusi)', group: 'Tanda Vital & Umum' },

  // Kepala, Mata, THT, Leher
  { id: 'mata_konjungtiva', label: 'Mata (Konjungtiva/Sklera/Sekret)', group: 'Kepala, Mata, THT & Leher' },
  { id: 'pupil_refleks', label: 'Pupil & Refleks Cahaya', group: 'Kepala, Mata, THT & Leher' },
  { id: 'tht_faring', label: 'Tenggorok / Faring & Tonsil', group: 'Kepala, Mata, THT & Leher' },
  { id: 'tht_otoskop', label: 'Otoskopi Telinga', group: 'Kepala, Mata, THT & Leher' },
  { id: 'tht_hidung', label: 'Rinoskopi Anterior (Hidung)', group: 'Kepala, Mata, THT & Leher' },
  { id: 'leher_kgb', label: 'Palpasi KGB & Tiroid Leher', group: 'Kepala, Mata, THT & Leher' },
  { id: 'leher_jvp', label: 'Pemeriksaan JVP & Kaku Kuduk', group: 'Kepala, Mata, THT & Leher' },

  // Toraks, Jantung, Paru
  { id: 'paru', label: 'Pemeriksaan Paru (Auskultasi/Perkusi)', group: 'Toraks, Jantung & Paru' },
  { id: 'jantung', label: 'Pemeriksaan Jantung (Bunyi/Murmur)', group: 'Toraks, Jantung & Paru' },

  // Abdomen & Obstetri
  { id: 'abdomen', label: 'Palpasi & Auskultasi Abdomen', group: 'Abdomen & Obstetri' },
  { id: 'mcburney', label: 'Uji Nyeri Tekan McBurney / Rovsing', group: 'Abdomen & Obstetri' },
  { id: 'obstetri', label: 'TFU, DJJ & Edema Tungkai (Bumil)', group: 'Abdomen & Obstetri' },

  // Neurologi & Kulit/Ekstremitas
  { id: 'neurologis', label: 'Status Neurologis (Motorik/N. VII/XII)', group: 'Neurologi, Kulit & Sendi' },
  { id: 'tourniquet', label: 'Uji Torniquet (Rumple Leed)', group: 'Neurologi, Kulit & Sendi' },
  { id: 'kulit_ekstremitas', label: 'Status Dermatologis / Efloresensi', group: 'Neurologi, Kulit & Sendi' },
  { id: 'sendi', label: 'Pemeriksaan Sendi (Tanda Radang/Tofus)', group: 'Neurologi, Kulit & Sendi' },

  // Trauma & ABCDE
  { id: 'abcde', label: 'Primary Survey ABCDE', group: 'Trauma & Gawat Darurat' },
  { id: 'status_lokalis_luka', label: 'Status Lokalis Luka / Fraktur / Memar', group: 'Trauma & Gawat Darurat' },
  { id: 'luas_bakar', label: 'Estimasi Luas & Derajat Luka Bakar', group: 'Trauma & Gawat Darurat' },
  { id: 'rt_genital', label: 'Rectal Touche (Colok Dubur)', group: 'Trauma & Gawat Darurat' }
];

export const LAB_CATALOG = [
  { id: 'darah_rutin', label: 'Darah Rutin (Hb, Ht, Leu, Trombo)', group: 'Hematologi & Infeksi', cost: 45, remoteAvailable: true },
  { id: 'ns1_dengue', label: 'Rapid NS1 / IgM-IgG Dengue', group: 'Hematologi & Infeksi', cost: 85, remoteAvailable: false, remoteNote: 'Reagen NS1 habis di Puskesmas Terpencil' },
  { id: 'rdt_malaria', label: 'RDT Malaria / Sediaan Apus Darah', group: 'Hematologi & Infeksi', cost: 50, remoteAvailable: true },
  { id: 'widal_tubex', label: 'Tes Tubex TF / Widal', group: 'Hematologi & Infeksi', cost: 70, remoteAvailable: false, remoteNote: 'Lab serologi Tubex tidak tersedia di daerah terpencil' },
  { id: 'bta_tcm', label: 'Sputum BTA / TCM (GeneXpert)', group: 'Hematologi & Infeksi', cost: 60, remoteAvailable: true, remoteNote: 'Tersedia pot sputum BTA (kirim ke kab. jika TCM)' },
  { id: 'gds', label: 'Gula Darah Sewaktu (GDS Stik)', group: 'Kimia & Metabolik', cost: 25, remoteAvailable: true },
  { id: 'gdp_hba1c', label: 'GDP / GD2PP / HbA1c', group: 'Kimia & Metabolik', cost: 90, remoteAvailable: false, remoteNote: 'HbA1c hanya tersedia di RSUD kabupaten' },
  { id: 'asam_urat', label: 'Cek Asam Urat Darah', group: 'Kimia & Metabolik', cost: 30, remoteAvailable: true },
  { id: 'lipid', label: 'Profil Lipid (Kolesterol/LDL/TG)', group: 'Kimia & Metabolik', cost: 80, remoteAvailable: false, remoteNote: 'Reagen kimia klinik penuh/rusak' },
  { id: 'fungsi_ginjal', label: 'Ureum / Kreatinin / SGOT-SGPT', group: 'Kimia & Metabolik', cost: 95, remoteAvailable: false, remoteNote: 'Kimia darah lengkap tidak tersedia' },
  { id: 'urinalisis', label: 'Urinalisis / Dipstick Proteinurin', group: 'Urin & Cairan', cost: 30, remoteAvailable: true },
  { id: 'tes_kehamilan', label: 'Tes Kehamilan (hCG Strip)', group: 'Urin & Cairan', cost: 20, remoteAvailable: true },
  { id: 'ekg', label: 'EKG 12 Sadapan', group: 'Penunjang Alat', cost: 75, remoteAvailable: false, remoteNote: 'Mesin EKG rusak / listrik genset tidak stabil' },
  { id: 'ro_toraks', label: 'Rontgen Toraks (PA)', group: 'Penunjang Alat', cost: 110, remoteAvailable: false, remoteNote: 'Tidak ada fasilitas radiologi di Puskesmas' },
  { id: 'ct_scan', label: 'CT-Scan Kepala Non-Kontras', group: 'Penunjang Alat', cost: 450, remoteAvailable: false, remoteNote: 'CT-Scan hanya ada di RS Rujukan (FKTL)' },
  { id: 'usg_abd', label: 'USG Abdomen / Obstetri', group: 'Penunjang Alat', cost: 150, remoteAvailable: false, remoteNote: 'USG tidak tersedia di shift terpencil' },
  { id: 'troponin', label: 'Troponin I / CKMB', group: 'Penunjang Alat', cost: 160, remoteAvailable: false, remoteNote: 'Biomarker jantung tidak tersedia' },
  { id: 'xray_ekstremitas', label: 'Rontgen Ekstremitas (AP/Lat)', group: 'Penunjang Alat', cost: 100, remoteAvailable: false, remoteNote: 'Rontgen tidak tersedia di Puskesmas' }
];

export const MED_SHELF = [
  // Analgesik, Antipiretik, Anti-inflamasi
  {
    id: 'paracetamol', name: 'Paracetamol', form: 'Tab 500mg', cat: 'analg',
    doses: ['250 mg', '500 mg', '1000 mg'], freqs: ['1x1', '2x1', '3x1', '3x1 prn'], durations: ['3 hari', '5 hari', '7 hari', 'prn'],
    defaultDose: '500 mg', defaultFreq: '3x1 prn', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'paracetamol_syr', name: 'Paracetamol Sirup', form: '120mg/5mL', cat: 'analg',
    doses: ['5 mL (1 cth)', '7.5 mL', '10 mL (2 cth)'], freqs: ['3x1 prn', '4x1 prn', '1x1'], durations: ['3 hari', '5 hari', 'prn'],
    defaultDose: '5 mL (1 cth)', defaultFreq: '3x1 prn', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'ibuprofen', name: 'Ibuprofen', form: 'Tab 400mg', cat: 'analg',
    doses: ['200 mg', '400 mg'], freqs: ['2x1', '3x1 pc', '3x1 prn'], durations: ['3 hari', '5 hari', '7 hari'],
    defaultDose: '400 mg', defaultFreq: '3x1 pc', defaultDur: '5 hari',
    hardcoreAvailable: true
  },
  {
    id: 'asam_mefenamat', name: 'Asam Mefenamat', form: 'Tab 500mg', cat: 'analg',
    doses: ['500 mg'], freqs: ['3x1 pc', '3x1 prn'], durations: ['3 hari', '5 hari'],
    defaultDose: '500 mg', defaultFreq: '3x1 pc', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'na_diklofenak', name: 'Natrium Diklofenak', form: 'Tab 50mg', cat: 'analg',
    doses: ['25 mg', '50 mg'], freqs: ['2x1 pc', '3x1 pc'], durations: ['3 hari', '5 hari'],
    defaultDose: '50 mg', defaultFreq: '2x1 pc', defaultDur: '5 hari',
    hardcoreAvailable: true
  },
  {
    id: 'kolkisin', name: 'Kolkisin (Colchicine)', form: 'Tab 0.5mg', cat: 'analg',
    doses: ['0.5 mg', '1 mg lalu 0.5 mg'], freqs: ['2x1', '1x1', '3x1'], durations: ['3 hari', '5 hari', '7 hari'],
    defaultDose: '1 mg lalu 0.5 mg', defaultFreq: '2x1', defaultDur: '3 hari',
    hardcoreAvailable: false, substituteHint: 'Kosong di Puskesmas Terpencil — gunakan NSAID (Diklofenak/Ibuprofen)'
  },

  // Antibiotik & Antimikroba
  {
    id: 'amoxicillin', name: 'Amoxicillin', form: 'Kap 500mg', cat: 'abx',
    doses: ['250 mg', '500 mg', '1000 mg'], freqs: ['2x1', '3x1'], durations: ['5 hari', '7 hari', '10 hari'],
    defaultDose: '500 mg', defaultFreq: '3x1', defaultDur: '5 hari',
    hardcoreAvailable: true
  },
  {
    id: 'cefadroxil', name: 'Cefadroxil', form: 'Kap 500mg', cat: 'abx',
    doses: ['500 mg'], freqs: ['2x1', '1x1'], durations: ['5 hari', '7 hari', '10 hari'],
    defaultDose: '500 mg', defaultFreq: '2x1', defaultDur: '7 hari',
    hardcoreAvailable: false, substituteHint: 'Habis — pakai Amoxicillin atau Eritromisin sesuai indikasi'
  },
  {
    id: 'cefixime', name: 'Cefixime', form: 'Kap 100/200mg', cat: 'abx',
    doses: ['100 mg', '200 mg'], freqs: ['2x1', '1x1'], durations: ['5 hari', '7 hari', '10 hari'],
    defaultDose: '200 mg', defaultFreq: '2x1', defaultDur: '7 hari',
    hardcoreAvailable: false, substituteHint: 'Kosong — substitusi Kloramfenikol/Amoxicillin/Kotrimoksazol untuk tifoid sesuai panduan'
  },
  {
    id: 'kloramfenikol', name: 'Kloramfenikol', form: 'Kap 500mg', cat: 'abx',
    doses: ['250 mg', '500 mg'], freqs: ['3x1', '4x1'], durations: ['7 hari', '10 hari', '14 hari'],
    defaultDose: '500 mg', defaultFreq: '4x1', defaultDur: '10 hari',
    hardcoreAvailable: true
  },
  {
    id: 'azitromisin', name: 'Azitromisin', form: 'Tab 500mg', cat: 'abx',
    doses: ['500 mg'], freqs: ['1x1'], durations: ['3 hari', '5 hari'],
    defaultDose: '500 mg', defaultFreq: '1x1', defaultDur: '5 hari',
    hardcoreAvailable: false, substituteHint: 'Kosong — gunakan Amoxicillin / Doksisiklin / Eritromisin'
  },
  {
    id: 'doksisiklin', name: 'Doksisiklin', form: 'Kap 100mg', cat: 'abx',
    doses: ['100 mg'], freqs: ['2x1', '1x1'], durations: ['5 hari', '7 hari'],
    defaultDose: '100 mg', defaultFreq: '2x1', defaultDur: '7 hari',
    hardcoreAvailable: true
  },
  {
    id: 'ceftriaxone_inj', name: 'Ceftriaxone Inj', form: 'Vial 1g IV', cat: 'abx',
    doses: ['1 g IV', '2 g IV'], freqs: ['1x1', 'dosis awal'], durations: ['dosis awal', '5 hari'],
    defaultDose: '1 g IV', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'oat_fdc', name: 'OAT KDT (4FDC) Fase Intensif', form: 'RHZE', cat: 'abx',
    doses: ['3 tab (38-54 kg)', '4 tab (55-70 kg)', '2 tab (<38 kg)'], freqs: ['1x1 pagi'], durations: ['2 bulan', '4 bulan', '6 bulan'],
    defaultDose: '3 tab (38-54 kg)', defaultFreq: '1x1 pagi', defaultDur: '2 bulan',
    hardcoreAvailable: true
  },
  {
    id: 'dhp_primaquin', name: 'DHP + Primakuin (ACT)', form: 'Program Malaria', cat: 'abx',
    doses: ['Sesuai BB (DHP 3 hr + PQ 1 hr)', 'DHP 3 hr + PQ 14 hr'], freqs: ['1x1'], durations: ['3 hari', '14 hari'],
    defaultDose: 'Sesuai BB (DHP 3 hr + PQ 1 hr)', defaultFreq: '1x1', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'eritromisin', name: 'Eritromisin', form: 'Tab 500mg', cat: 'abx',
    doses: ['250 mg', '500 mg'], freqs: ['3x1', '4x1'], durations: ['5 hari', '7 hari', '10 hari'],
    defaultDose: '500 mg', defaultFreq: '4x1', defaultDur: '7 hari',
    hardcoreAvailable: true
  },

  // GI & Cairan Oral
  {
    id: 'oralit', name: 'Oralit (ORS)', form: 'Sachet 200mL', cat: 'gi',
    doses: ['1 sachet/BAB cair', '75 mL/kgBB (3 jam)'], freqs: ['setiap mencret', 'habis 3 jam'], durations: ['3 hari', 'sampai berhenti'],
    defaultDose: '75 mL/kgBB (3 jam)', defaultFreq: 'habis 3 jam', defaultDur: 'sampai berhenti',
    hardcoreAvailable: true
  },
  {
    id: 'zinc', name: 'Zinc Sulfat', form: 'Tab disp 20mg', cat: 'gi',
    doses: ['10 mg (<6 bln)', '20 mg (>6 bln)'], freqs: ['1x1'], durations: ['5 hari', '10 hari', '14 hari'],
    defaultDose: '20 mg (>6 bln)', defaultFreq: '1x1', defaultDur: '10 hari',
    hardcoreAvailable: true
  },
  {
    id: 'omeprazole', name: 'Omeprazole', form: 'Kap 20mg', cat: 'gi',
    doses: ['20 mg', '40 mg'], freqs: ['1x1 ac', '2x1 ac'], durations: ['7 hari', '14 hari', '28 hari'],
    defaultDose: '20 mg', defaultFreq: '1x1 ac', defaultDur: '14 hari',
    hardcoreAvailable: true
  },
  {
    id: 'antasida', name: 'Antasida DOEN', form: 'Tab kunyah', cat: 'gi',
    doses: ['1 tab', '2 tab'], freqs: ['3x1 ac/prn', '3x1 pc'], durations: ['5 hari', '7 hari', '14 hari'],
    defaultDose: '1 tab', defaultFreq: '3x1 ac/prn', defaultDur: '7 hari',
    hardcoreAvailable: true
  },
  {
    id: 'domperidone', name: 'Domperidone', form: 'Tab 10mg', cat: 'gi',
    doses: ['10 mg'], freqs: ['3x1 ac prn'], durations: ['3 hari', '5 hari'],
    defaultDose: '10 mg', defaultFreq: '3x1 ac prn', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'loperamide', name: 'Loperamide', form: 'Tab 2mg', cat: 'gi',
    doses: ['2 mg'], freqs: ['prn diare'], durations: ['3 hari'],
    defaultDose: '2 mg', defaultFreq: 'prn diare', defaultDur: '3 hari',
    hardcoreAvailable: true
  },

  // Kardiovaskular & Emergensi
  {
    id: 'amlodipine', name: 'Amlodipine', form: 'Tab 5/10mg', cat: 'cv',
    doses: ['5 mg', '10 mg'], freqs: ['1x1'], durations: ['30 hari (kronis)', '14 hari'],
    defaultDose: '5 mg', defaultFreq: '1x1', defaultDur: '30 hari (kronis)',
    hardcoreAvailable: true
  },
  {
    id: 'captopril', name: 'Captopril', form: 'Tab 12.5/25mg', cat: 'cv',
    doses: ['12.5 mg', '25 mg'], freqs: ['2x1 ac', '3x1 ac', '1x1'], durations: ['30 hari (kronis)', '14 hari'],
    defaultDose: '25 mg', defaultFreq: '2x1 ac', defaultDur: '30 hari (kronis)',
    hardcoreAvailable: true
  },
  {
    id: 'aspirin', name: 'Aspirin (Aspilet)', form: 'Tab kunyah 80mg', cat: 'emerg',
    doses: ['80 mg', '160-320 mg (loading kunyah)'], freqs: ['dosis awal', '1x1'], durations: ['dosis awal', '30 hari (kronis)'],
    defaultDose: '160-320 mg (loading kunyah)', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'clopidogrel', name: 'Clopidogrel', form: 'Tab 75mg', cat: 'emerg',
    doses: ['75 mg', '300 mg (loading)'], freqs: ['dosis awal', '1x1'], durations: ['dosis awal', '30 hari (kronis)'],
    defaultDose: '300 mg (loading)', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: false, substituteHint: 'Kosong di Puskesmas Terpencil — wajib berikan Aspirin kunyah & segera rujuk!'
  },
  {
    id: 'isdn', name: 'ISDN (Isosorbid Dinitrat)', form: 'Tab SL 5mg', cat: 'emerg',
    doses: ['5 mg sublingual'], freqs: ['prn (ulang tiap 5 mnt)'], durations: ['dosis awal'],
    defaultDose: '5 mg sublingual', defaultFreq: 'prn (ulang tiap 5 mnt)', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'mgso4', name: 'MgSO4 40% Inj', form: 'Loading PEB', cat: 'emerg',
    doses: ['4 g IV (10-15 mnt)', '4 g IV + 6 g IM'], freqs: ['dosis awal'], durations: ['dosis awal'],
    defaultDose: '4 g IV (10-15 mnt)', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'nifedipine', name: 'Nifedipine', form: 'Tab 10mg', cat: 'cv',
    doses: ['10 mg PO'], freqs: ['dosis awal', '3x1'], durations: ['dosis awal', '14 hari'],
    defaultDose: '10 mg PO', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'diazepam_rect', name: 'Diazepam Rektal / IV', form: 'Tube 5/10mg', cat: 'emerg',
    doses: ['5 mg (<12 kg)', '10 mg (≥12 kg)'], freqs: ['dosis awal prn kejang'], durations: ['dosis awal'],
    defaultDose: '5 mg (<12 kg)', defaultFreq: 'dosis awal prn kejang', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },

  // Diabetes & Metabolik
  {
    id: 'metformin', name: 'Metformin', form: 'Tab 500mg', cat: 'dm',
    doses: ['500 mg', '850 mg'], freqs: ['1x1 pc', '2x1 pc', '3x1 pc'], durations: ['30 hari (kronis)', '14 hari'],
    defaultDose: '500 mg', defaultFreq: '2x1 pc', defaultDur: '30 hari (kronis)',
    hardcoreAvailable: true
  },
  {
    id: 'glimepiride', name: 'Glimepiride', form: 'Tab 1/2mg', cat: 'dm',
    doses: ['1 mg', '2 mg'], freqs: ['1x1 ac pagi'], durations: ['30 hari (kronis)'],
    defaultDose: '1 mg', defaultFreq: '1x1 ac pagi', defaultDur: '30 hari (kronis)',
    hardcoreAvailable: true
  },
  {
    id: 'ttd_fe', name: 'Tablet Tambah Darah (Fe+Folat)', form: '60mg Fe/400mcg', cat: 'dm',
    doses: ['1 tab (60mg Fe)', '2 tab'], freqs: ['1x1 malam', '2x1'], durations: ['30 hari (kronis)', '90 hari'],
    defaultDose: '1 tab (60mg Fe)', defaultFreq: '1x1 malam', defaultDur: '90 hari',
    hardcoreAvailable: true
  },

  // Respirasi & Alergi
  {
    id: 'salbutamol_neb', name: 'Salbutamol Nebul / Inhaler', form: '2.5mg neb / MDI', cat: 'resp',
    doses: ['2.5 mg nebul', '100 mcg (2-4 puff)'], freqs: ['dosis awal/prn', '3x1 prn'], durations: ['dosis awal', 'prn'],
    defaultDose: '2.5 mg nebul', defaultFreq: 'dosis awal/prn', defaultDur: 'dosis awal',
    hardcoreAvailable: true
  },
  {
    id: 'dexamethasone', name: 'Dexamethasone', form: 'Tab 0.5mg / Inj', cat: 'resp',
    doses: ['0.5 mg', '5 mg IV'], freqs: ['3x1', 'dosis awal'], durations: ['3 hari', '5 hari', 'dosis awal'],
    defaultDose: '0.5 mg', defaultFreq: '3x1', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'ctm', name: 'CTM (Klorfeniramin)', form: 'Tab 4mg', cat: 'resp',
    doses: ['4 mg'], freqs: ['2x1', '3x1 prn'], durations: ['3 hari', '5 hari'],
    defaultDose: '4 mg', defaultFreq: '3x1 prn', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'ambroxol', name: 'Ambroxol / GG', form: 'Tab 30mg', cat: 'resp',
    doses: ['30 mg'], freqs: ['3x1'], durations: ['5 hari', '7 hari'],
    defaultDose: '30 mg', defaultFreq: '3x1', defaultDur: '5 hari',
    hardcoreAvailable: true
  },
  {
    id: 'vit_c', name: 'Vitamin C / Multivitamin', form: 'Tab 50/500mg', cat: 'resp',
    doses: ['50 mg', '500 mg'], freqs: ['1x1', '2x1'], durations: ['5 hari', '7 hari'],
    defaultDose: '50 mg', defaultFreq: '1x1', defaultDur: '5 hari',
    hardcoreAvailable: true
  },

  // Topikal, Kulit, Mata
  {
    id: 'permethrin', name: 'Permetrin Krim 5%', form: 'Tube 30g', cat: 'topical',
    doses: ['Oles seluruh tubuh leher-kaki'], freqs: ['1x malam (diam 8-12 jam)'], durations: ['1x (ulang hr ke-7)'],
    defaultDose: 'Oles seluruh tubuh leher-kaki', defaultFreq: '1x malam (diam 8-12 jam)', defaultDur: '1x (ulang hr ke-7)',
    hardcoreAvailable: false, substituteHint: 'Kosong — gunakan Salep 2-4 (Asam Salisilat + Sulfur) selama 3 malam!'
  },
  {
    id: 'salep_24', name: 'Salep 2-4 (Sulfur)', form: 'Pot 15g', cat: 'topical',
    doses: ['Oles seluruh tubuh'], freqs: ['1x malam'], durations: ['3 hari'],
    defaultDose: 'Oles seluruh tubuh', defaultFreq: '1x malam', defaultDur: '3 hari',
    hardcoreAvailable: true
  },
  {
    id: 'kloramfenikol_tm', name: 'Tetes Mata Kloramfenikol 0.5%', form: 'Botol 5mL', cat: 'topical',
    doses: ['1-2 tetes'], freqs: ['4x1', '6x1'], durations: ['5 hari', '7 hari'],
    defaultDose: '1-2 tetes', defaultFreq: '4x1', defaultDur: '5 hari',
    hardcoreAvailable: true
  },
  {
    id: 'asam_traneksamat', name: 'Asam Traneksamat Inj', form: 'Amp 500mg IV', cat: 'emerg',
    doses: ['1 g IV (10 mnt)'], freqs: ['dosis awal'], durations: ['dosis awal'],
    defaultDose: '1 g IV (10 mnt)', defaultFreq: 'dosis awal', defaultDur: 'dosis awal',
    hardcoreAvailable: false, substituteHint: 'Habis — utamakan balut tekan, IVFD RL/NaCl & percepat rujukan!'
  }
];

export const PROCEDURE_CATALOG = [
  // Stabilisasi & Gawat Darurat
  { id: 'abcde_stabilisasi', label: 'Primary Survey ABCDE & Imobilisasi C-Spine', group: 'Emergensi & Resusitasi' },
  { id: 'o2_terapi', label: 'Terapi Oksigen (Nasal Kanul / NRM)', group: 'Emergensi & Resusitasi' },
  { id: 'ivfd_rl', label: 'Pasang IV Line & Resusitasi Cairan RL / NaCl 0.9%', group: 'Emergensi & Resusitasi' },
  { id: 'monitor_ttv', label: 'Observasi Ketat TTV, Urin Output & Tanda Syok', group: 'Emergensi & Resusitasi' },
  { id: 'nebulisasi', label: 'Nebulisasi & Posisi Semi-Fowler', group: 'Emergensi & Resusitasi' },
  { id: 'posisi_kepala', label: 'Head-up 30°, Cek GDS & Puasa (NPO)', group: 'Emergensi & Resusitasi' },
  { id: 'kompres_hangat', label: 'Kompres Hangat & Cegah Hipotermia/Kejang', group: 'Emergensi & Resusitasi' },

  // Trauma & Luka
  { id: 'balut_tekan', label: 'Kontrol Perdarahan (Balut Tekan / Direct Pressure)', group: 'Trauma & Perawatan Luka' },
  { id: 'irigasi_rawat_luka', label: 'Irigasi NaCl 0.9%, Debridemen & Rawat Luka', group: 'Trauma & Perawatan Luka' },
  { id: 'hecting', label: 'Hecting / Penjahitan Luka (Anestesi Lokal)', group: 'Trauma & Perawatan Luka' },
  { id: 'bidai_fraktur', label: 'Bidai / Splinting Fraktur (2 Sendi)', group: 'Trauma & Perawatan Luka' },
  { id: 'ats_tt', label: 'Profilaksis Tetanus (Vaksin TT / ATS)', group: 'Trauma & Perawatan Luka' },
  { id: 'rule_of_nines', label: 'Hitung Cairan Parkland (Rule of Nines)', group: 'Trauma & Perawatan Luka' },
  { id: 'pendinginan_bakar', label: 'Guyur Air Mengalir 15-20 mnt & Tutup Kasa Lembab', group: 'Trauma & Perawatan Luka' },

  // Medikolegal & Perlindungan
  { id: 'visum', label: 'Dokumentasi Luka & Persiapan Visum et Repertum', group: 'Medikolegal & Sosial' },
  { id: 'skrining_kdrt', label: 'Skrining Keamanan, Konseling Empati & Rujuk P2TP2A/Polisi', group: 'Medikolegal & Sosial' },
  { id: 'lapor_polisi', label: 'Edukasi Lapor Kepolisian (SPV) & Pendampingan Keluarga', group: 'Medikolegal & Sosial' },

  // Edukasi & Non-Farmakologi
  { id: 'edukasi_rehidrasi', label: 'Edukasi Banyak Minum, Istirahat & Tanda Bahaya', group: 'Edukasi & Non-Farmakologi' },
  { id: 'edukasi_gaya_hidup', label: 'Edukasi Diet, Aktivitas Fisik & Kontrol Rutin', group: 'Edukasi & Non-Farmakologi' },
  { id: 'edukasi_tb', label: 'Edukasi Kepatuhan OAT 6 Bln, PMO & Etika Batuk', group: 'Edukasi & Non-Farmakologi' },
  { id: 'edukasi_kontak', label: 'Edukasi Cuci Tangan / Dekontaminasi Pakaian & Kontak Serumah', group: 'Edukasi & Non-Farmakologi' },
  { id: 'edukasi_hindari_oa', label: 'Edukasi Hindari Antibiotik Tanpa Indikasi / Obat Warung', group: 'Edukasi & Non-Farmakologi' },
  { id: 'puasa_preop', label: 'Puasa (NPO) & Jangan Beri Analgesik Kuat Sebelum Evaluasi Bedah', group: 'Edukasi & Non-Farmakologi' },
  { id: 'pasang_kateter', label: 'Pasang Kateter Foley (Pantau Diuresis)', group: 'Emergensi & Resusitasi' }
];

export const MED_MAP = Object.fromEntries(MED_SHELF.map((m) => [m.id, m]));
export const PF_MAP = Object.fromEntries(PF_CATALOG.map((p) => [p.id, p]));
export const LAB_MAP = Object.fromEntries(LAB_CATALOG.map((l) => [l.id, l]));
export const PROC_MAP = Object.fromEntries(PROCEDURE_CATALOG.map((p) => [p.id, p]));
