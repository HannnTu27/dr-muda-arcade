import React, { useMemo, useState } from 'react';
import { CheckCircle2, KeyRound, Loader2, RefreshCw, Sparkles, Trash2, X, AlertCircle } from 'lucide-react';
import {
  GEMINI_MODELS,
  fetchAvailableGeminiModels,
  setStoredApiKey,
  setStoredModel,
  testGeminiConnection
} from '../engine/geminiAnamnesis.js';
import { sfx } from '../utils/sfx.js';

export function ApiKeyModal({ apiKey, model, onSave, onClose }) {
  const [draftKey, setDraftKey] = useState(apiKey || '');
  const [draftModel, setDraftModel] = useState(model || GEMINI_MODELS[0].id);
  const [liveModels, setLiveModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, message: string }

  const modelOptions = useMemo(() => {
    const base = liveModels.length > 0 ? liveModels : GEMINI_MODELS;
    if (draftModel && !base.some((m) => m.id === draftModel)) {
      return [{ id: draftModel, label: `${draftModel} (Tersimpan)` }, ...base];
    }
    return base;
  }, [liveModels, draftModel]);

  const handleLoadModels = async () => {
    const k = draftKey.trim();
    if (!k) {
      setStatus({ ok: false, message: 'Masukkan API key dulu untuk memuat daftar model dari akun kamu.' });
      return;
    }
    setLoadingModels(true);
    setStatus(null);
    try {
      const models = await fetchAvailableGeminiModels(k);
      if (models.length === 0) {
        setStatus({ ok: false, message: 'Tidak ada model Gemini aktif ditemukan untuk API key ini.' });
        return;
      }
      setLiveModels(models);
      if (!models.some((m) => m.id === draftModel)) {
        const preferred = models.find((m) => /flash/i.test(m.id)) || models[0];
        setDraftModel(preferred.id);
      }
      sfx.click();
      setStatus({ ok: true, message: `Berhasil memuat ${models.length} model aktif dari Google AI Studio.` });
    } catch (err) {
      sfx.examIrrelevant();
      setStatus({ ok: false, message: `Gagal memuat daftar model: ${err.message}` });
    } finally {
      setLoadingModels(false);
    }
  };

  const handleTest = async () => {
    const k = draftKey.trim();
    if (!k) {
      setStatus({ ok: false, message: 'Masukkan API key dari Google AI Studio dulu.' });
      return;
    }
    setTesting(true);
    setStatus(null);
    try {
      const reply = await testGeminiConnection(k, draftModel);
      sfx.examGood();
      setStatus({ ok: true, message: `Terhubung! Respons ${draftModel}: "${reply}"` });
    } catch (err) {
      sfx.examIrrelevant();
      setStatus({ ok: false, message: `Gagal terhubung: ${err.message}` });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = () => {
    const k = draftKey.trim();
    setStoredApiKey(k);
    setStoredModel(draftModel);
    sfx.click();
    onSave(k, draftModel);
    onClose();
  };

  const handleClear = () => {
    setDraftKey('');
    setStoredApiKey('');
    setStatus({ ok: true, message: 'API key dihapus. Game akan memakai pasien offline lokal.' });
    sfx.click();
    onSave('', draftModel);
  };

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div className="feedback-card" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 800 }}>
            <Sparkles size={18} color="#0f766e" /> Pengaturan AI Pasien (Google AI Studio)
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup">
            <X size={15} />
          </button>
        </div>

        <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 0, lineHeight: 1.5 }}>
          Hubungkan API key dari <strong>Google AI Studio (aistudio.google.com)</strong> supaya pasien menjawab anamnesis secara super natural, empatik, dan menyesuaikan gaya bicara dokter (termasuk logat daerah di mode Hardcore). Key <strong>hanya disimpan lokal di browser kamu</strong>.
        </p>

        <div style={{ display: 'grid', gap: 11 }}>
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, marginBottom: 5, textTransform: 'uppercase' }}>
              <KeyRound size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              Gemini API Key
            </label>
            <input
              type="password"
              className="chat-input"
              style={{ width: '100%', fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              placeholder="AIzaSy..."
              autoComplete="off"
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>
                Model Gemini
              </label>
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '3px 8px', fontSize: 11 }}
                onClick={handleLoadModels}
                disabled={loadingModels}
                title="Ambil daftar model terbaru langsung dari Google AI Studio"
              >
                {loadingModels ? <Loader2 size={12} className="spin" /> : <RefreshCw size={12} />}
                {loadingModels ? 'Memuat...' : 'Muat Model Aktif'}
              </button>
            </div>
            <select
              className="chat-input"
              style={{ width: '100%', fontSize: 13 }}
              value={draftModel}
              onChange={(e) => setDraftModel(e.target.value)}
            >
              {modelOptions.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {status && (
            <div
              style={{
                padding: '8px 11px',
                borderRadius: 8,
                fontSize: 12,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 7,
                background: status.ok ? '#ecfdf5' : '#fef2f2',
                border: `1.5px solid ${status.ok ? '#16a34a' : '#dc2626'}`,
                color: status.ok ? '#166534' : '#991b1b'
              }}
            >
              {status.ok ? <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 1 }} /> : <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />}
              <span>{status.message}</span>
            </div>
          )}

          <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', background: '#f4eee0', borderRadius: 6, padding: '8px 10px', borderLeft: '3px solid #d97706' }}>
            Jika API key kosong atau sedang gagal/limit, game otomatis kembali ke <strong>mesin pasien offline lokal</strong> tanpa mengganggu permainan.
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <button type="button" className="btn-secondary" onClick={handleTest} disabled={testing}>
                {testing ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                {testing ? 'Mengetes...' : 'Tes Koneksi'}
              </button>
              {apiKey && (
                <button type="button" className="btn-secondary" onClick={handleClear} style={{ color: '#b91c1c' }}>
                  <Trash2 size={14} /> Hapus
                </button>
              )}
            </div>

            <button type="button" className="btn-primary" onClick={handleSave}>
              SIMPAN PENGATURAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
