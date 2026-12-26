import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  FileText,
  Mic,
  Send,
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { askPatient } from '../engine/anamnesisEngine.js';
import { askPatientGemini } from '../engine/geminiAnamnesis.js';
import { sfx } from '../utils/sfx.js';

const QUICK_ASK_CHIPS = [
  { label: 'Sejak kapan?', q: 'Sejak kapan keluhannya mulai?' },
  { label: 'Keluhan lain?', q: 'Ada keluhan lain selain ini?' },
  { label: 'Tanda bahaya?', q: 'Ada sesak, nyeri berat, atau tanda bahaya?' },
  { label: 'Riwayat & alergi?', q: 'Dulu pernah sakit serupa atau ada alergi obat?' },
  { label: 'Minum obat?', q: 'Sudah minum obat apa saja di rumah?' }
];

export function StageAnamnesis({
  patientCase,
  messages,
  discoveredTopics,
  onAddExchange,
  onMoodChange,
  isHardcore,
  geminiApiKey,
  geminiModel,
  onOpenAiSettings,
  onNext
}) {
  const [input, setInput] = useState('');
  const [showTranscript, setShowTranscript] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [lastError, setLastError] = useState('');
  const inputRef = useRef(null);

  const lastDoctorMsg = [...messages].reverse().find((m) => m.role === 'doctor');
  const hasGemini = Boolean(geminiApiKey && geminiApiKey.trim());

  useEffect(() => {
    setLastError('');
  }, [patientCase.id]);

  const sendQuestion = async (rawText) => {
    const q = rawText.trim();
    if (!q || isThinking) return;

    setInput('');
    setLastError('');
    setIsThinking(true);
    sfx.click();

    try {
      if (hasGemini) {
        const res = await askPatientGemini({
          patientCase,
          conversationHistory: messages,
          doctorQuestion: q,
          isHardcore,
          apiKey: geminiApiKey,
          model: geminiModel
        });
        if (res.mood) onMoodChange(res.mood);
        sfx.chatReply();
        onAddExchange(q, res);
      } else {
        await new Promise((r) => setTimeout(r, 180));
        const res = askPatient(patientCase, q, isHardcore, discoveredTopics);
        sfx.chatReply();
        onAddExchange(q, { ...res, source: 'local' });
      }
    } catch (err) {
      setLastError(`Gemini fallback ke mode lokal (${err.message})`);
      const res = askPatient(patientCase, q, isHardcore, discoveredTopics);
      sfx.chatReply();
      onAddExchange(q, { ...res, source: 'local' });
    } finally {
      setIsThinking(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const qCount = messages.filter((m) => m.role === 'doctor').length;

  return (
    <div className="anamnesis-slim-dock">
      {/* Row 1: Compact Quick-Ask Chips + Controls */}
      <div className="anamnesis-slim-top">
        <div className="quick-ask-bar slim">
          {QUICK_ASK_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className="quick-ask-chip"
              disabled={isThinking}
              onClick={() => sendQuestion(chip.q)}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="anamnesis-slim-actions">
          <button
            type="button"
            className={`ai-status-pill slim ${hasGemini ? 'connected' : ''}`}
            onClick={() => {
              sfx.click();
              onOpenAiSettings();
            }}
            title="Atur API key Google AI Studio (Gemini)"
          >
            <Sparkles size={11} /> {hasGemini ? 'AI' : 'Offline'}
          </button>

          <button
            type="button"
            className="icon-btn slim"
            onClick={() => {
              sfx.paper();
              setShowTranscript((s) => !s);
            }}
            title="Lihat transkrip percakapan"
          >
            <FileText size={12} /> {qCount}
          </button>

          <button
            type="button"
            className="btn-secondary slim"
            onClick={onNext}
            title="Klik Ranjang Periksa atau Stetoskop di ruangan untuk PF"
          >
            PF <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {lastError && (
        <div className="helper-note" style={{ borderLeftColor: '#b91c1c', background: '#fef2f2', color: '#7f1d1d', padding: '4px 8px', fontSize: 11 }}>
          {lastError}
        </div>
      )}

      {/* Toggleable Transcript Drawer (opens above input) */}
      {showTranscript && (
        <div className="transcript-drawer slim">
          {messages
            .filter((m) => m.role === 'doctor' || m.role === 'patient')
            .map((m, i) => (
              <div key={i} className="transcript-line">
                <strong style={{ color: m.role === 'doctor' ? '#0284c7' : '#b45309' }}>
                  {m.role === 'doctor' ? 'Dokter:' : `${patientCase.patient.name}:`}
                </strong>
                <span>{m.text}</span>
              </div>
            ))}
        </div>
      )}

      {/* Row 2: Slim Face-to-Face Input Bar */}
      <form className="speak-desk-bar slim" onSubmit={handleSubmit}>
        <Mic size={15} color="var(--accent-primary)" style={{ marginLeft: 5, flexShrink: 0 }} />
        <input
          ref={inputRef}
          type="text"
          className="chat-input slim"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isThinking}
          placeholder={
            lastDoctorMsg
              ? `Terakhir: "${lastDoctorMsg.text}" — ketik pertanyaan berikutnya...`
              : 'Ketik bebas pertanyaan ke pasien... (mis: "udh brp hari demamnya?")'
          }
          autoComplete="off"
        />
        <button type="submit" className="btn-primary slim" disabled={isThinking}>
          <Send size={13} /> {isThinking ? '...' : 'TANYA'}
        </button>
      </form>
    </div>
  );
}
