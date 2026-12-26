// Exact 11 Interactive Room Hotspots from Asset Builder Game (scenes/ruang_periksa/script.js)
// Calibrated 1:1 to public/assets/ruang_periksa_v2.webp inside the 16:9 stage.

const RUANG_PERIKSA_HOTSPOTS = [
  {
    id: 'pintu',
    label: 'Pintu Ruang Periksa',
    hint: 'Panggil Pasien Berikutnya',
    stage: null,
    utilityAction: 'next_patient',
    left: 2.8,
    top: 16.0,
    width: 10.2,
    height: 64.0,
    systemEvent: '[SISTEM: Dokter membuka pintu dan memanggil pasien berikutnya masuk ke ruang periksa]'
  },
  {
    id: 'wastafel',
    label: 'Wastafel',
    hint: 'Cuci Tangan 6 Langkah WHO',
    stage: null,
    utilityAction: 'wash_hands',
    left: 15.8,
    top: 47.5,
    width: 7.6,
    height: 14.2,
    systemEvent: '[SISTEM: Dokter mencuci tangan di wastafel (6 langkah WHO)]'
  },
  {
    id: 'lemari',
    label: 'Lemari Obat & Lab',
    hint: 'Order Pemeriksaan Penunjang / Lab',
    stage: 'lab',
    left: 34.0,
    top: 41.5,
    width: 9.2,
    height: 25.0,
    systemEvent: '[SISTEM: Dokter memeriksa lemari alat medis untuk menyiapkan pemeriksaan penunjang / lab]'
  },
  {
    id: 'timbangan',
    label: 'Timbangan',
    hint: 'Shortcut: Tanda Vital & Antropometri',
    stage: 'pf',
    shortcutPfId: 'ttv',
    left: 54.8,
    top: 42.5,
    width: 6.0,
    height: 26.0,
    systemEvent: '[SISTEM: Dokter meminta pasien menimbang berat badan dan memeriksa tanda vital]'
  },
  {
    id: 'bed',
    label: 'Bed Periksa',
    hint: 'Pemeriksaan Fisik (PF)',
    stage: 'pf',
    movesToBed: true,
    left: 66.2,
    top: 48.2,
    width: 22.0,
    height: 25.5,
    systemEvent: '[SISTEM: Dokter meminta pasien pindah ke bed periksa untuk pemeriksaan fisik]'
  },
  {
    id: 'laptop',
    label: 'Laptop Rekam Medis',
    hint: 'Catatan Klinis & Diagnosis Kerja',
    stage: 'dx',
    left: 4.6,
    top: 64.2,
    width: 19.2,
    height: 29.5,
    systemEvent: '[SISTEM: Dokter membuka laptop rekam medis elektronik untuk merumuskan diagnosis kerja]'
  },
  {
    id: 'sanitizer',
    label: 'Hand Sanitizer',
    hint: 'Cuci Tangan 6 Langkah WHO',
    stage: null,
    utilityAction: 'wash_hands',
    left: 20.8,
    top: 70.5,
    width: 3.3,
    height: 12.2,
    systemEvent: '[SISTEM: Dokter membersihkan tangan dengan hand sanitizer (6 langkah WHO)]'
  },
  {
    id: 'folder',
    label: 'Map Rekam Medis',
    hint: 'Lihat Status & Diagnosis',
    stage: 'dx',
    left: 34.8,
    top: 78.2,
    width: 9.8,
    height: 14.0,
    systemEvent: '[SISTEM: Dokter membuka map rekam medis pasien di meja]'
  },
  {
    id: 'resep',
    label: 'Blanko Resep',
    hint: 'Tulis Resep Obat & Tatalaksana',
    stage: 'tx',
    left: 42.8,
    top: 83.8,
    width: 7.6,
    height: 11.8,
    systemEvent: '[SISTEM: Dokter mengambil blanko resep untuk menulis terapi dan rencana tatalaksana]'
  },
  {
    id: 'stetoskop',
    label: 'Stetoskop',
    hint: 'Shortcut: Auskultasi Paru & PF',
    stage: 'pf',
    shortcutPfId: 'paru',
    left: 53.0,
    top: 79.5,
    width: 11.8,
    height: 15.0,
    systemEvent: '[SISTEM: Dokter mengambil stetoskop untuk mendengarkan suara napas dan jantung pasien]'
  },
  {
    id: 'tensimeter',
    label: 'Tensimeter',
    hint: 'Shortcut: Tanda Vital (TTV) & PF',
    stage: 'pf',
    shortcutPfId: 'ttv',
    left: 59.8,
    top: 75.2,
    width: 10.2,
    height: 10.2,
    systemEvent: '[SISTEM: Dokter memasang manset tensimeter untuk mengukur tekanan darah dan tanda vital pasien]'
  }
];

export const ROOM_HOTSPOTS = {
  normal: RUANG_PERIKSA_HOTSPOTS,
  hardcore: RUANG_PERIKSA_HOTSPOTS
};
