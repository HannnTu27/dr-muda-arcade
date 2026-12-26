// Google AI Studio (Gemini API) Patient Roleplay Engine
// Uses user-provided API key (stored locally in browser localStorage or VITE_GEMINI_API_KEY)

const STORAGE_KEY_API = 'dr-muda-gemini-api-key';
const STORAGE_KEY_MODEL = 'dr-muda-gemini-model';

export const GEMINI_MODELS = [
  { id: 'gemini-flash-latest', label: 'Gemini Flash Latest (Rekomendasi — Selalu Terbaru)' },
  { id: 'gemini-flash-lite-latest', label: 'Gemini Flash-Lite Latest (Super Hemat)' },
  { id: 'gemini-3-flash-preview', label: 'Gemini 3 Flash Preview' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite' }
];

const DEPRECATED_MODEL_IDS = new Set([
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-1.5-flash',
  'gemini-1.5-pro'
]);

function extractResponseText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .filter((p) => !p?.thought && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();
}

export function getStoredApiKey() {
  try {
    const local = localStorage.getItem(STORAGE_KEY_API);
    if (local && local.trim()) return local.trim();
  } catch {
    // ignore storage errors
  }
  const envKey = import.meta.env?.VITE_GEMINI_API_KEY;
  return envKey ? String(envKey).trim() : '';
}

export function setStoredApiKey(key) {
  try {
    if (key && key.trim()) {
      localStorage.setItem(STORAGE_KEY_API, key.trim());
    } else {
      localStorage.removeItem(STORAGE_KEY_API);
    }
  } catch {
    // ignore
  }
}

export function getStoredModel() {
  try {
    const m = localStorage.getItem(STORAGE_KEY_MODEL)?.trim();
    if (m && !DEPRECATED_MODEL_IDS.has(m)) return m;
  } catch {
    // ignore
  }
  return GEMINI_MODELS[0].id;
}

export async function fetchAvailableGeminiModels(apiKey) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
    apiKey
  )}&pageSize=100`;

  const res = await fetch(endpoint);
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const j = await res.json();
      msg = j?.error?.message || msg;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }

  const data = await res.json();
  const excluded = /(embedding|imagen|veo|lyria|aqa|-tts|-image|robotics|computer-use|native-audio|gemini-1\.|gemini-2\.0)/i;

  return (data?.models || [])
    .filter(
      (m) =>
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent') &&
        typeof m.name === 'string' &&
        m.name.startsWith('models/gemini-') &&
        !excluded.test(m.name)
    )
    .map((m) => {
      const id = m.name.replace(/^models\//, '');
      return {
        id,
        label: m.displayName ? `${m.displayName} (${id})` : id
      };
    });
}

export function setStoredModel(modelId) {
  try {
    localStorage.setItem(STORAGE_KEY_MODEL, modelId);
  } catch {
    // ignore
  }
}

function buildSystemInstruction(patientCase, isHardcore) {
  const { patient, chiefComplaint, topics } = patientCase;
  const topicFacts = topics
    .map(
      (t) =>
        `- [id: "${t.id}"] ${t.label}: ${isHardcore && t.answerRemote ? t.answerRemote : t.answer}`
    )
    .join('\n');

  const accentRule = isHardcore
    ? `Kamu berada di Puskesmas Terpencil daerah ${patient.remoteRegion || 'pelosok Indonesia'}. Boleh selipkan logat/partikel daerah ringan yang tetap sangat mudah dipahami (mis. "su", "tra", "beta", "tak", "deng") secara natural, jangan berlebihan.`
    : 'Gunakan bahasa Indonesia sehari-hari yang natural seperti pasien di Klinik Pratama di Indonesia (santai, manusiawi, bukan bahasa buku kedokteran).';

  const kdrtSpecial =
    patientCase.id === 'kdrt'
      ? 'PENTING: Di awal kamu SANGAT TAKUT dan defensif (bilang kepeleset di kamar mandi). Kamu HANYA boleh mengaku jujur tentang kekerasan suami jika dokter bertanya dengan empati, lembut, memastikan privasi/keamanan, atau menggali kejanggalan luka dengan sopan.'
      : '';

  return `Kamu sedang bermain peran (roleplay) menjadi PASIEN sungguhan di dalam ruangan periksa dokter di Indonesia.

PROFIL PASIEN:
- Nama: ${patient.name}
- Usia / JK: ${patient.age} tahun / ${patient.sex === 'L' ? 'Laki-laki' : 'Perempuan'}
- Pekerjaan / Keterangan: ${patient.job}
- Keluhan Utama: ${chiefComplaint}
- Kondisi/Ekspresi Awal: ${patient.expression}

FAKTA KLINIS YANG KAMU KETAHUI SEBAGAI PASIEN (ungkapkan HANYA jika ditanya atau sangat relevan):
${topicFacts}

ATURAN ROLEPLAY KETAT:
1. ${accentRule}
2. ${kdrtSpecial}
3. JANGAN PERNAH menyebut nama diagnosis medis, ICD-10, SKDI, hasil lab, atau hasil pemeriksaan fisik dokter yang belum kamu alami. Kamu adalah orang awam!
4. Jawab singkat dan natural layaknya dialog lisan tatap muka: 1–3 kalimat saja (maksimal ~55 kata). Boleh tambahkan satu isyarat fisik singkat di tanda kurung seperti *(meringis)* atau *(menarik napas berat)* bila pas.
5. Jangan langsung menumpahkan semua fakta klinis dalam satu jawaban — biarkan dokter menggali secara bertahap!
6. Jika dokter menanyakan hal di luar fakta (mis. alergi tertentu, riwayat jarang), jawab konsisten & wajar sebagai pasien awam tanpa mengarang red flag yang bertentangan dengan fakta kasus.

FORMAT OUTPUT WAJIB JSON VALID:
{
  "reply": "ucapan langsung pasien dalam bahasa Indonesia natural",
  "mood": "salah satu dari: calm | pain | dizzy | anxious | weak | fever | cough",
  "revealedTopics": ["array id topik yang benar-benar terjawab di giliran ini, gunakan id persis dari daftar di atas"],
  "note": "ringkasan 4-10 kata ala catatan dokter jika ada informasi medis baru yang penting, atau string kosong jika hanya basa-basi"
}`;
}

export async function askPatientGemini({
  patientCase,
  conversationHistory,
  doctorQuestion,
  isHardcore,
  apiKey,
  model
}) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model || GEMINI_MODELS[0].id
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  // Convert local message log (including hidden [SISTEM: ...] room action events) into Gemini contents
  const contents = [];
  for (const m of conversationHistory) {
    if (m.role === 'doctor') {
      contents.push({ role: 'user', parts: [{ text: `Dokter: "${m.text}"` }] });
    } else if (m.role === 'system' && m.text.startsWith('[SISTEM:')) {
      contents.push({ role: 'user', parts: [{ text: m.text }] });
    } else if (m.role === 'patient') {
      contents.push({ role: 'model', parts: [{ text: m.text }] });
    }
  }
  contents.push({
    role: 'user',
    parts: [{ text: doctorQuestion.startsWith('[SISTEM:') ? doctorQuestion : `Dokter: "${doctorQuestion}"` }]
  });

  const payload = {
    systemInstruction: {
      parts: [{ text: buildSystemInstruction(patientCase, isHardcore) }]
    },
    contents,
    generationConfig: {
      temperature: 0.72,
      maxOutputTokens: 1024,
      responseMimeType: 'application/json'
    }
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    let errDetail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      errDetail = errJson?.error?.message || errDetail;
    } catch {
      // ignore
    }
    throw new Error(errDetail);
  }

  const data = await res.json();
  const rawText = extractResponseText(data);
  if (!rawText) {
    throw new Error('Respons kosong dari Gemini API');
  }

  let parsed = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    // Strip markdown code fence if returned
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    parsed = JSON.parse(cleaned);
  }

  const validTopicIds = new Set(patientCase.topics.map((t) => t.id));
  const validMoods = new Set(['calm', 'pain', 'dizzy', 'anxious', 'weak', 'fever', 'cough']);

  const revealed = Array.isArray(parsed.revealedTopics)
    ? parsed.revealedTopics.filter((id) => validTopicIds.has(id))
    : [];

  return {
    reply: String(parsed.reply || 'Maaf Dok, saya agak kurang dengar barusan...').trim(),
    mood: validMoods.has(parsed.mood) ? parsed.mood : patientCase.patient.expression,
    matchedTopicIds: revealed,
    matchedLabels: revealed
      .map((id) => patientCase.topics.find((t) => t.id === id)?.label)
      .filter(Boolean),
    note: typeof parsed.note === 'string' ? parsed.note.trim() : '',
    source: 'gemini'
  };
}

export async function testGeminiConnection(apiKey, model) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model || GEMINI_MODELS[0].id
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: 'Balas satu kata saja: SIAP' }] }],
      generationConfig: { maxOutputTokens: 128 }
    })
  });

  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const j = await res.json();
      msg = j?.error?.message || msg;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }

  const data = await res.json();
  return extractResponseText(data) || 'OK';
}
