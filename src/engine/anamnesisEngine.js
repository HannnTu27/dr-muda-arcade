// 100% Local Offline Indonesian Anamnesis Engine
// Supports conversational Indonesian, slang/abbreviations, stemming, synonyms, typo tolerance, and open-ended follow-ups.

const SLANG_MAP = {
  udh: 'sudah',
  udah: 'sudah',
  sdh: 'sudah',
  blm: 'belum',
  belom: 'belum',
  ga: 'tidak',
  gak: 'tidak',
  ngga: 'tidak',
  nggak: 'tidak',
  gk: 'tidak',
  tdk: 'tidak',
  tak: 'tidak',
  yg: 'yang',
  dgn: 'dengan',
  dg: 'dengan',
  sm: 'sama',
  dr: 'dari',
  brp: 'berapa',
  bbrp: 'beberapa',
  gmn: 'bagaimana',
  gimana: 'bagaimana',
  bgmn: 'bagaimana',
  knp: 'kenapa',
  napa: 'kenapa',
  skrg: 'sekarang',
  skg: 'sekarang',
  dlu: 'dulu',
  sblm: 'sebelum',
  sblmnya: 'sebelumnya',
  klo: 'kalau',
  klu: 'kalau',
  kl: 'kalau',
  bgt: 'banget',
  org: 'orang',
  skt: 'sakit',
  mkn: 'makan',
  mnum: 'minum',
  tdr: 'tidur',
  sesek: 'sesak',
  ngerokok: 'merokok',
  sebat: 'merokok',
  udud: 'merokok',
  nelan: 'menelan',
  telan: 'menelan',
  keringetan: 'keringat',
  keringet: 'keringat',
  eneg: 'mual',
  enekan: 'mual',
  nek: 'mual',
  kencing: 'bak',
  pipis: 'bak',
  berak: 'bab',
  mencret: 'diare',
  belek: 'belek',
  belekan: 'belek',
  cedal: 'pelo',
  klenger: 'pingsan',
  sempoyongan: 'pusing',
  keliyengan: 'pusing',
  kliyengan: 'pusing',
  ngilu: 'nyeri',
  cenut: 'nyeri',
  nyut: 'nyeri',
  cekot: 'nyeri',
  kemeng: 'nyeri',
  pegel: 'pegal',
  gatel: 'gatal',
  merah: 'merah',
  bengkak: 'bengkak',
  lemes: 'lemas',
  capek: 'lemas',
  cape: 'lemas',
  letih: 'lemas',
  lesu: 'lemas',
  haus: 'haus',
  laper: 'lapar',
  lapar: 'lapar',
  kurusan: 'kurus',
  bb: 'berat badan',
  tb: 'tbc',
  tbc: 'tb',
  ht: 'hipertensi',
  dm: 'diabetes',
  gula: 'diabetes',
  kencingmanis: 'diabetes',
  tensinya: 'hipertensi',
  tensi: 'hipertensi',
  darah_tinggi: 'hipertensi',
  bumil: 'hamil',
  kandungan: 'hamil',
  janinnya: 'janin',
  bayinya: 'janin',
  sendinya: 'sendi',
  jempol: 'sendi',
  asamurat: 'gout',
  kambuh: 'kambuh',
  berobat: 'obat',
  dikasih: 'obat',
  konsumsi: 'minum'
};

const SYNONYM_GROUPS = [
  ['demam', 'panas', 'meriang', 'sumeng', 'febris', 'suhu', 'hangat', 'menggigil', 'gigil', 'naik turun', 'sore', 'malam'],
  ['batuk', 'dahak', 'lendir', 'berdahak', 'kering', 'tenggorok', 'tenggorokan', 'pilek', 'ingus', 'flu', 'hidung', 'meler', 'tersumbat', 'menelan'],
  ['sesak', 'napas', 'nafas', 'engap', 'ngos', 'mengi', 'ngik', 'asma', 'napas pendek', 'terengah', 'dada berat', 'inhaler'],
  ['nyeri', 'sakit', 'perih', 'mules', 'melilit', 'linu', 'pegal', 'menusuk', 'terbakar', 'ngilu', 'tertindih', 'menjalar', 'skala', 'berdenyut', 'nyut', 'cekot'],
  ['perut', 'ulu hati', 'epigastrium', 'lambung', 'maag', 'kembung', 'sebah', 'pusar', 'kanan bawah', 'dada', 'heartburn', 'asam lambung', 'sendawa'],
  ['mual', 'muntah', 'eneg', 'nek', 'gumoh', 'muntah darah'],
  ['bab', 'mencret', 'diare', 'buang air besar', 'berak', 'sembelit', 'konstipasi', 'kotoran', 'tinja', 'cair', 'ampas', 'lendir'],
  ['bak', 'kencing', 'pipis', 'buang air kecil', 'air seni', 'urin', 'sering kencing', 'sedikit', 'pekat', 'poliuria'],
  ['darah', 'berdarah', 'mimisan', 'gusi', 'bintik', 'petekie', 'hitam', 'melena', 'hemoptisis', 'perdarahan', 'flek', 'keluar darah'],
  ['pusing', 'sakit kepala', 'pening', 'kunang', 'kabur', 'buram', 'penglihatan', 'visus', 'mata', 'belek', 'silau', 'kotoran mata', 'lensa', 'softlens'],
  ['bengkak', 'edema', 'memar', 'benjolan', 'lebam', 'merah', 'gatal', 'ruam', 'bintil', 'koreng', 'luka', 'terbuka', 'tulang', 'bakar', 'melepuh', 'sendi'],
  ['kapan', 'sejak', 'lama', 'mulai', 'onset', 'berapa hari', 'berapa lama', 'jam berapa', 'tadi', 'awal', 'awalnya', 'kronologi', 'mendadak', 'tiba tiba', 'pelan'],
  ['alergi', 'gatal obat', 'biduran', 'penisilin', 'pantangan', 'tidak cocok obat'],
  ['riwayat', 'dulu', 'sebelumnya', 'komorbid', 'penyakit lain', 'sakit lama', 'keluarga', 'keturunan', 'turunan', 'orang tua', 'pernah sakit', 'hipertensi', 'diabetes', 'jantung', 'stroke', 'asma', 'tb'],
  ['obat', 'minum apa', 'berobat', 'sudah diobati', 'warung', 'jamu', 'inhaler', 'ttd', 'tablet tambah darah', 'salep', 'kontrol', 'rutin', 'teratur'],
  ['rokok', 'merokok', 'alkohol', 'minuman', 'kopi', 'makan', 'jajan', 'pedas', 'garam', 'asin', 'jeroan', 'manis', 'teh', 'diet', 'pola makan', 'gaya hidup', 'olahraga', 'asi', 'susu'],
  ['berat', 'berat badan', 'bb', 'turun', 'kurus', 'nafsu makan', 'keringat malam', 'lemas', 'haus', 'lapar', 'dehidrasi', 'minum', 'cairan'],
  ['kejang', 'kaku', 'pingsan', 'sadar', 'kesadaran', 'bingung', 'pelo', 'mencong', 'lemas', 'kebas', 'kesemutan', 'baal', 'lumpuh', 'lemah separuh', 'jari', 'gerak'],
  ['hamil', 'janin', 'gerakan bayi', 'kehamilan', 'usia kandungan', 'mules melahirkan', 'kontrol bidan', 'anc', 'usia kehamilan'],
  ['kecelakaan', 'kll', 'jatuh', 'tabrak', 'motor', 'helm', 'begal', 'klitih', 'senjata', 'celurit', 'parang', 'pisau', 'bacok', 'sayat', 'pukul', 'suami', 'kdrt', 'kekerasan', 'aman', 'polisi', 'visum', 'rahasia', 'privasi', 'jujur', 'anak', 'kejadian', 'terbakar', 'api', 'gas', 'asap', 'ruangan tertutup'],
  ['tetanus', 'imunisasi', 'vaksin', 'suntik'],
  ['perjalanan', 'bepergian', 'papua', 'luar kota', 'nyamuk', 'tetangga', 'kontak', 'teman', 'serumah', 'pesantren', 'asrama', 'lingkungan', 'kelambu', 'genangan']
];

const SYNONYM_MAP = {};
for (const group of SYNONYM_GROUPS) {
  for (const term of group) {
    SYNONYM_MAP[term] = group;
  }
}

const INTENT_RULES = [
  {
    name: 'onset',
    phrases: [
      'sejak kapan', 'berapa lama', 'berapa hari', 'berapa jam', 'dari kapan', 'mulai kapan',
      'awal mula', 'awalnya', 'mulainya', 'kronologi', 'kejadiannya', 'gimana ceritanya',
      'bagaimana ceritanya', 'mendadak', 'tiba tiba', 'pelan pelan', 'waktu kejadian'
    ],
    targetHint: /(onset|demam|kejadian|moi|pemicu|kehamilan|trias|kejang|nyeri|batuk|mekanisme)/i
  },
  {
    name: 'quality_severity',
    phrases: [
      'sebelah mana', 'bagian mana', 'di mana sakit', 'menjalar', 'nyebar', 'pindah',
      'seberapa parah', 'skala', 'rasanya', 'seperti apa', 'hilang timbul', 'terus menerus',
      'makin parah', 'mengganggu', 'karakteristik', 'cirinya', 'warnanya', 'frekuensi', 'berapa kali'
    ],
    targetHint: /(nyeri|ciri|berat|sputum|bab|kejang|kardinal|visus|demam|trias|batuk|neurovask|centor)/i
  },
  {
    name: 'redflag',
    phrases: [
      'tanda bahaya', 'red flag', 'bahaya', 'komplikasi', 'peringatan', 'warning',
      'gejala penyerta', 'keluhan penyerta', 'ada sesak', 'ada darah', 'pingsan', 'kejang', 'lemas banget'
    ],
    targetHint: /(redflag|bleeding|syok|komplikasi|berat|penyerta|impending|cedera|dehidrasi|curb|visus|konstitusi)/i
  },
  {
    name: 'history_lifestyle',
    phrases: [
      'riwayat penyakit', 'penyakit lain', 'penyakit terdahulu', 'dulu pernah', 'sebelumnya pernah',
      'di keluarga', 'keluarga ada', 'keturunan', 'ada alergi', 'alergi obat', 'minum obat',
      'sudah berobat', 'pola makan', 'gaya hidup', 'sehari hari', 'kebiasaan', 'lingkungan',
      'tetangga', 'kontak erat', 'bepergian', 'luar kota', 'imunisasi', 'vaksin', 'tetanus'
    ],
    targetHint: /(rpd|riwayat|alergi|keluarga|gaya_hidup|pemicu|kontak|lingkungan|travel|risiko|makan_ttd|asi_makan|cairan)/i
  },
  {
    name: 'empathy_safety',
    phrases: [
      'aman di rumah', 'merasa aman', 'tenang saja', 'ini rahasia', 'jaga privasi', 'privasi',
      'jujur saja', 'cerita jujur', 'tidak apa apa', 'siapa yang pukul', 'siapa yang mukul',
      'suami', 'kekerasan', 'kdrt', 'anak aman', 'perlindungan', 'visum'
    ],
    targetHint: /(mekanisme|keamanan|cedera)/i
  }
];

const OPEN_FOLLOWUP_PATTERNS = [
  /\b(keluhan|gejala)\s+(lain|tambahan|penyerta)\b/,
  /\b(ada|punya)\s+(keluhan|gejala|yang)\s+lain\b/,
  /\bselain\s+(itu|ini)\b/,
  /\bapa\s+lagi\b/,
  /\bada\s+lagi\b/,
  /\bterus\s*(bagaimana|gimana|apa)?\b/,
  /\bcerita(kan|in)?\s+(lebih|lagi|detail)\b/,
  /\bjelas(kan|in)\s+(lebih|lagi|detail)\b/,
  /\bdetail(nya)?\b/,
  /\blanjut(kan)?\b/
];

const GENERIC_GREETINGS = ['halo', 'hai', 'selamat', 'pagi', 'siang', 'sore', 'malam', 'assalamualaikum', 'apa kabar', 'permisi', 'perkenalkan', 'nama saya', 'dokter'];
const GENERIC_COMPLAINT = ['keluhan utama', 'keluhannya apa', 'sakit apa', 'ada keluhan apa', 'ada apa', 'bisa dibantu', 'kenapa datang', 'keluhan'];
const GENERIC_ALLERGY = ['alergi'];

export function normalizeText(str = '') {
  const cleaned = str
    .toLowerCase()
    .replace(/([a-z]+)2\b/g, '$1') // reduplikasi: batuk2 -> batuk
    .replace(/([a-z])\1{2,}/g, '$1') // typo huruf dobel: pusinggg -> pusing
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';
  return cleaned
    .split(' ')
    .map((w) => SLANG_MAP[w] || w)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stemIndo(word) {
  if (!word || word.length < 4) return word;
  let w = word;
  // Possessive & particle suffixes
  w = w.replace(/(nya|lah|kah|pun|ku|mu)$/, '');
  if (w.length >= 5) {
    w = w.replace(/(kan|an|i)$/, '');
  }
  // Common Indonesian prefixes
  if (w.length >= 6) {
    if (/^(meng|meny|mem|men)/.test(w)) {
      w = w.replace(/^(meng|meny|mem|men)/, '');
    } else if (/^(ber|ter|per|pel|pen|pem|peng)/.test(w)) {
      w = w.replace(/^(ber|ter|per|pel|pen|pem|peng)/, '');
    } else if (/^(di|ke|se|me|pe)/.test(w)) {
      w = w.replace(/^(di|ke|se|me|pe)/, '');
    }
  }
  return w.length >= 3 ? w : word;
}

function editDistance(a, b, maxDist = 2) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let curr = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr.push(val);
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function fuzzyMatchWord(token, target) {
  if (token === target) return true;
  if (target.length < 4 || token.length < 4) return false;
  const maxDist = target.length >= 7 ? 2 : 1;
  return editDistance(token, target, maxDist) <= maxDist;
}

function hasWholeWord(text, word) {
  return new RegExp(`(^|\\s)${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(text);
}

function expandTerms(normText) {
  const rawWords = normText.split(' ').filter(Boolean);
  const stems = rawWords.map(stemIndo);
  const expanded = new Set([...rawWords, ...stems]);

  // Expand synonyms from multi-word phrases, exact words, stems, and fuzzy matches
  for (const group of SYNONYM_GROUPS) {
    let matched = false;
    for (const term of group) {
      if (term.includes(' ')) {
        if (normText.includes(term)) {
          matched = true;
          break;
        }
      } else if (expanded.has(term)) {
        matched = true;
        break;
      } else if (term.length >= 5) {
        for (const w of rawWords) {
          if (fuzzyMatchWord(w, term)) {
            matched = true;
            break;
          }
        }
        if (matched) break;
      }
    }
    if (matched) {
      for (const syn of group) expanded.add(syn);
    }
  }

  return { rawWords, stems, expanded };
}

export function askPatient(patientCase, rawQuestion, isHardcore = false, discoveredTopics = []) {
  const q = normalizeText(rawQuestion);
  if (!q) {
    return {
      reply: 'Silakan ketik pertanyaan anamnesis dulu Dok...',
      matchedTopicIds: [],
      matchedLabels: []
    };
  }

  const { rawWords, stems, expanded } = expandTerms(q);
  const discoveredSet = new Set(discoveredTopics);

  // Greeting-only check
  const isOnlyGreeting =
    rawWords.length <= 4 &&
    rawWords.some((w) => GENERIC_GREETINGS.includes(w)) &&
    !rawWords.some((w) => SYNONYM_MAP[w]);
  if (isOnlyGreeting) {
    return {
      reply: isHardcore
        ? `Halo Dok... ${patientCase.patient.greetingRemote}`
        : `Halo Dok... ${patientCase.patient.greeting}`,
      matchedTopicIds: [],
      matchedLabels: []
    };
  }

  // Detect clinical question intents
  const activeIntents = INTENT_RULES.filter((rule) =>
    rule.phrases.some((p) => q.includes(p))
  );

  const scoredTopics = [];

  for (const topic of patientCase.topics) {
    let score = 0;

    // 1. Score against topic.keywords (exact, stem, synonym, fuzzy)
    for (const kw of topic.keywords) {
      const nkw = normalizeText(kw);
      if (!nkw) continue;

      if (nkw.includes(' ')) {
        if (q.includes(nkw)) {
          score += 3.5;
        } else {
          const parts = nkw.split(' ');
          if (parts.every((part) => expanded.has(part) || expanded.has(stemIndo(part)))) {
            score += 2;
          }
        }
      } else if (nkw.length <= 3) {
        if (hasWholeWord(q, nkw)) {
          score += 3;
        } else if (expanded.has(nkw)) {
          score += 1.5;
        }
      } else {
        const kwStem = stemIndo(nkw);
        if (hasWholeWord(q, nkw) || q.includes(nkw)) {
          score += 3;
        } else if (stems.includes(kwStem) || expanded.has(nkw) || expanded.has(kwStem)) {
          score += 1.8;
        } else if (rawWords.some((w) => fuzzyMatchWord(w, nkw) || fuzzyMatchWord(stemIndo(w), kwStem))) {
          score += 1.6;
        }
      }
    }

    // 2. Score against meaningful words in topic.label
    const labelWords = normalizeText(topic.label)
      .split(' ')
      .filter((w) => w.length >= 4 && !['tanda', 'ciri', 'pola', 'lama', 'gejala', 'status', 'faktor'].includes(w));
    for (const lw of labelWords) {
      if (hasWholeWord(q, lw) || stems.includes(stemIndo(lw))) {
        score += 1.5;
      } else if (expanded.has(lw)) {
        score += 0.8;
      }
    }

    // 3. Intent boost (Sacred Seven & Fundamental Four phrasing)
    const topicMeta = `${topic.id} ${topic.label}`;
    for (const intent of activeIntents) {
      if (intent.targetHint.test(topicMeta)) {
        score += score > 0 ? 1.5 : 1.8;
      }
    }

    if (score > 0) {
      // Slight tie-breaker preference for undiscovered topics
      const tieBonus = discoveredSet.has(topic.id) ? 0 : 0.25;
      scoredTopics.push({ topic, score: score + tieBonus, rawScore: score });
    }
  }

  scoredTopics.sort((a, b) => b.score - a.score);

  if (scoredTopics.length > 0 && scoredTopics[0].rawScore >= 1.5) {
    const top = scoredTopics[0].topic;
    // If question clearly asks 2 distinct strong topics, combine up to 2!
    const picked = [top];
    if (scoredTopics.length > 1 && scoredTopics[1].rawScore >= 3 && scoredTopics[1].topic.id !== top.id) {
      picked.push(scoredTopics[1].topic);
    }
    const reply = picked
      .map((t) => (isHardcore && t.answerRemote ? t.answerRemote : t.answer))
      .join(' ');
    return {
      reply,
      matchedTopicIds: picked.map((t) => t.id),
      matchedLabels: picked.map((t) => t.label)
    };
  }

  // Open-ended follow-up ("ada keluhan lain?", "selain itu?", "terus gimana?")
  if (OPEN_FOLLOWUP_PATTERNS.some((re) => re.test(q))) {
    const nextTopic = patientCase.topics.find((t) => !discoveredSet.has(t.id));
    if (nextTopic) {
      const answer = isHardcore && nextTopic.answerRemote ? nextTopic.answerRemote : nextTopic.answer;
      return {
        reply: answer,
        matchedTopicIds: [nextTopic.id],
        matchedLabels: [nextTopic.label]
      };
    }
    return {
      reply: isHardcore
        ? 'Itu saja yang beta rasa Dok, semua su beta cerita tadi.'
        : 'Kayaknya itu saja sih Dok keluhan saya, sudah saya ceritakan semua tadi.',
      matchedTopicIds: [],
      matchedLabels: []
    };
  }

  // Generic chief complaint check (only if no specific topic matched)
  if (GENERIC_COMPLAINT.some((p) => q.includes(p)) && q.length < 40) {
    return {
      reply: isHardcore ? patientCase.patient.greetingRemote : patientCase.patient.greeting,
      matchedTopicIds: [],
      matchedLabels: []
    };
  }

  // Allergy fallback
  if (GENERIC_ALLERGY.some((a) => q.includes(a))) {
    return {
      reply: isHardcore ? 'Setahu saya tra ada alergi obat Dok.' : 'Setahu saya tidak ada alergi obat Dok.',
      matchedTopicIds: [],
      matchedLabels: []
    };
  }

  // Generic helpful fallback hinting what's safe to explore
  const fallbacks = isHardcore
    ? [
        'Hmm, beta kurang paham maksud Dokter. Coba tanya soal sejak kapan sakit, keluhan lain, atau riwayat minum obat.',
        'Maaf Dok, soal itu biasa saja / tra ada. Mungkin Dokter mau tanya keluhan utamanya atau tanda bahaya?'
      ]
    : [
        'Kurang terasa sih Dok soal itu. Coba tanyakan lebih spesifik tentang keluhan, lamanya sakit, tanda bahaya, atau riwayat sebelumnya.',
        'Kalau itu tidak ada / biasa saja Dok. Ada pertanyaan lain seputar gejala, riwayat penyakit, atau obat?'
      ];

  return {
    reply: fallbacks[Math.floor(Math.random() * fallbacks.length)],
    matchedTopicIds: [],
    matchedLabels: []
  };
}

// Natural offline patient reaction when doctor interacts with physical room objects
export function reactToRoomAction(patientCase, hotspotId, isHardcore = false) {
  const expr = patientCase?.patient?.expression || 'calm';
  const reactions = {
    bed: isHardcore
      ? 'Baik Dok, beta naik pelan-pelan ke bed periksa ya...'
      : expr === 'pain' || expr === 'weak'
      ? 'Aduh pelan-pelan ya Dok, saya bantu naik ke bed periksa...'
      : 'Baik Dok, saya pindah ke bed periksa sekarang ya.',
    stetoskop: isHardcore
      ? 'Silakan periksa dada beta Dok, beta tarik napas pelan-pelan ya...'
      : 'Silakan Dok, saya tarik napas dalam-dalam ya saat didengarkan...',
    tensimeter: isHardcore
      ? 'Ini lengan beta Dok, silakan ukur tensinya...'
      : 'Ini lengan saya Dok, silakan diukur tensinya.',
    timbangan: isHardcore
      ? 'Baik Dok, beta naik ke timbangan sebentar ya...'
      : 'Baik Dok, saya timbang berat badan dulu ya.',
    lemari: isHardcore
      ? 'Perlu cek darah atau alat lain ya Dok? Semoga alatnya ada...'
      : 'Oh mau dicek lab/penunjang ya Dok? Saya siap kok Dok.',
    laptop: isHardcore
      ? 'Jadi kira-kira beta sakit apa ya Dok?'
      : 'Dari hasil pemeriksaan tadi, kira-kira saya kenapa ya Dok?',
    folder: isHardcore
      ? 'Itu catatan rekam medis beta ya Dok?'
      : 'Ada catatan penting dari pemeriksaan saya tadi Dok?',
    resep: isHardcore
      ? 'Semoga obatnya ada di sini ya Dok, beta ikut anjuran Dokter.'
      : 'Baik Dok, nanti saya tebus resep dan ikuti petunjuk Dokter.'
  };
  return reactions[hotspotId] || '';
}
