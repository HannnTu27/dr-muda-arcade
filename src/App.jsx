import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  Flag,
  FlaskConical,
  Heart,
  Home,
  Lock,
  MessageCircle,
  Pill,
  Sparkles,
  Stethoscope,
  UserRound,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { ALL_CASES, getCasesByCategory, getCasesForStoryDay, STORY_DAYS } from './data/cases/index.js';
import { CASE_CATEGORIES, LAB_MAP, MED_SHELF, PF_MAP, PROCEDURE_CATALOG } from './data/catalogs.js';
import { evaluateCaseAttempt } from './engine/scoringEngine.js';
import { reactToRoomAction } from './engine/anamnesisEngine.js';
import { askPatientGemini, getStoredApiKey, getStoredModel } from './engine/geminiAnamnesis.js';
import { bgm, isMuted, setMuted, sfx } from './utils/sfx.js';
import { MenuScreen } from './components/MenuScreen.jsx';
import { PatientPortrait } from './components/PatientPortrait.jsx';
import { PixelClinicRoom } from './components/PixelClinicRoom.jsx';
import { RoomHotspots } from './components/RoomHotspots.jsx';
import { StageAnamnesis } from './components/StageAnamnesis.jsx';
import { StageExams } from './components/StageExams.jsx';
import { StageDiagnosis } from './components/StageDiagnosis.jsx';
import { StageTatalaksana } from './components/StageTatalaksana.jsx';
import { FeedbackModal } from './components/FeedbackModal.jsx';
import { ShiftReportModal } from './components/ShiftReportModal.jsx';
import { ApiKeyModal } from './components/ApiKeyModal.jsx';

const STORAGE_BEST_KEY = 'dr-muda-arcade-best-endless';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTimerSeconds(patientCase, mode, isHardcore) {
  if (mode === 'practice') return null;
  const base = patientCase.difficulty === 1 ? 150 : patientCase.difficulty === 2 ? 185 : 220;
  return isHardcore ? base - 15 : base;
}

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'playing' | 'shift_report'
  const [facility, setFacility] = useState('normal'); // 'normal' | 'hardcore'
  const [mode, setMode] = useState('story'); // 'story' | 'endless' | 'practice'
  const [selectedDay, setSelectedDay] = useState(1);
  const [practiceCategory, setPracticeCategory] = useState('all');
  const [mutedState, setMutedState] = useState(isMuted());
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_BEST_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [geminiApiKey, setGeminiApiKey] = useState(() => getStoredApiKey());
  const [geminiModel, setGeminiModel] = useState(() => getStoredModel());
  const [showAiModal, setShowAiModal] = useState(false);

  // Active shift state
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [sipLeft, setSipLeft] = useState(3);
  const [totalPoints, setTotalPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [history, setHistory] = useState([]);
  const [gameOverReason, setGameOverReason] = useState('');

  // Per-patient clinical workspace state
  const [activeTab, setActiveTab] = useState('anamnesis'); // 'anamnesis' | 'pf' | 'lab' | 'dx' | 'tx'
  const [messages, setMessages] = useState([]);
  const [discoveredTopics, setDiscoveredTopics] = useState([]);
  const [clinicalNotes, setClinicalNotes] = useState([]);
  const [liveMood, setLiveMood] = useState(null);
  const [selectedPf, setSelectedPf] = useState([]);
  const [selectedLabs, setSelectedLabs] = useState([]);
  const [diagnosisText, setDiagnosisText] = useState('');
  const [prescribedMeds, setPrescribedMeds] = useState([]);
  const [selectedProcs, setSelectedProcs] = useState([]);
  const [latestSpeech, setLatestSpeech] = useState('');
  const [typedSpeech, setTypedSpeech] = useState('');
  const [isTypingSpeech, setIsTypingSpeech] = useState(false);
  const typeTimerRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [maxTime, setMaxTime] = useState(180);
  const [pendingFeedback, setPendingFeedback] = useState(null);
  const [shaking, setShaking] = useState(false);
  const [patientPhase, setPatientPhase] = useState('seated'); // 'entering' | 'seated' | 'leaving'
  const phaseTimerRef = useRef(null);
  const [unlockedStages, setUnlockedStages] = useState(['anamnesis']);
  const [patientOnBed, setPatientOnBed] = useState(false);
  const [waitingForNextPatient, setWaitingForNextPatient] = useState(false);
  const [handsWashed, setHandsWashed] = useState(false);
  const [highlightedStage, setHighlightedStage] = useState(null);
  const highlightTimerRef = useRef(null);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  // Auto-start BGM on first user gesture & switch tracks between Main Menu and Clinic
  useEffect(() => {
    const unlock = () => bgm.start();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    if (screen === 'playing') {
      bgm.setTrack('clinic');
    } else if (screen === 'menu') {
      bgm.setTrack('menu');
    }
  }, [screen]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 1500);
  }, []);

  const isHardcore = facility === 'hardcore';
  const isPractice = mode === 'practice';
  const currentCase = queue[queueIndex] || null;
  const timerPaused = Boolean(pendingFeedback) || waitingForNextPatient || screen !== 'playing' || isPractice;
  const lastTickRef = useRef(null);

  const initCaseWorkspace = useCallback((patientCase, m, hc) => {
    const greet = hc ? patientCase.patient.greetingRemote : patientCase.patient.greeting;
    setActiveTab('anamnesis');
    setMessages([
      { role: 'system', text: `Pasien masuk ruang periksa • ${patientCase.patient.name} (${patientCase.patient.age} thn, ${patientCase.patient.sex})` },
      { role: 'patient', text: greet }
    ]);
    setLatestSpeech(greet);
    setDiscoveredTopics([]);
    setClinicalNotes([]);
    setLiveMood(patientCase.patient.expression);
    setSelectedPf([]);
    setSelectedLabs([]);
    setDiagnosisText('');
    setPrescribedMeds([]);
    setSelectedProcs([]);
    setUnlockedStages(['anamnesis']);
    setPatientOnBed(false);
    setWaitingForNextPatient(false);
    setHandsWashed(false);
    setHighlightedStage(null);
    setPendingFeedback(null);
    const secs = getTimerSeconds(patientCase, m, hc);
    setTimeLeft(secs);
    setMaxTime(secs || 180);
    setPatientPhase('entering');
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    phaseTimerRef.current = setTimeout(() => setPatientPhase('seated'), 680);
    sfx.patientArrive();
    sfx.patientWalk();
    bgm.start('clinic');
  }, []);

  const startSession = useCallback((overrideDay = null) => {
    const dayToUse = overrideDay ?? selectedDay;
    if (overrideDay !== null) setSelectedDay(overrideDay);

    let list = [];
    if (mode === 'story') {
      list = getCasesForStoryDay(dayToUse);
    } else if (mode === 'endless') {
      list = shuffle(ALL_CASES);
    } else {
      list = shuffle(getCasesByCategory(practiceCategory));
    }

    if (list.length === 0) list = shuffle(ALL_CASES);

    setQueue(list);
    setQueueIndex(0);
    setSipLeft(3);
    setTotalPoints(0);
    setCombo(0);
    setMaxCombo(0);
    setHistory([]);
    setGameOverReason('');
    setScreen('playing');
    initCaseWorkspace(list[0], mode, isHardcore);
  }, [mode, selectedDay, practiceCategory, isHardcore, initCaseWorkspace]);

  const finishCase = useCallback((disposition, timedOut = false) => {
    if (!currentCase || pendingFeedback) return;
    sfx.stamp();

    const evalRes = evaluateCaseAttempt({
      patientCase: currentCase,
      discoveredTopics,
      selectedPf,
      selectedLabs,
      diagnosisText,
      prescribedMeds,
      selectedProcs,
      disposition,
      isHardcore
    });

    if (timedOut) {
      evalRes.verdict = 'danger';
      evalRes.stampLabel = 'WAKTU HABIS';
      evalRes.sipLost = true;
      evalRes.fatalReasons = ['Pasien terlalu lama menunggu tanpa keputusan (timer habis)!'];
    }

    // Score & Combo calculation
    const nextCombo = evalRes.verdict === 'ok' ? combo + 1 : 0;
    const speedBonus = !isPractice && timeLeft !== null && evalRes.verdict !== 'danger'
      ? Math.round((timeLeft / maxTime) * 25)
      : 0;
    const hardcoreMult = isHardcore ? 1.3 : 1.0;
    const earnedPoints = Math.round((evalRes.totalScore + nextCombo * 15 + speedBonus) * hardcoreMult);

    const newTotal = totalPoints + earnedPoints;
    const newSip = isPractice ? sipLeft : Math.max(0, sipLeft - (evalRes.sipLost ? 1 : 0));

    setCombo(nextCombo);
    setMaxCombo((mc) => Math.max(mc, nextCombo));
    setTotalPoints(newTotal);
    setSipLeft(newSip);

    if (mode === 'endless' && newTotal > bestScore) {
      setBestScore(newTotal);
      try {
        localStorage.setItem(STORAGE_BEST_KEY, String(newTotal));
      } catch {
        // ignore storage errors
      }
    }

    setHistory((prev) => [...prev, { patientCase: currentCase, result: evalRes, earnedPoints }]);
    setPendingFeedback({ result: evalRes, earnedPoints, combo: nextCombo, newSip });

    if (evalRes.verdict === 'ok') {
      sfx.success();
    } else if (evalRes.verdict === 'partial') {
      sfx.partial();
    } else {
      sfx.danger();
      setShaking(true);
      setTimeout(() => setShaking(false), 450);
    }
  }, [currentCase, pendingFeedback, discoveredTopics, selectedPf, selectedLabs, diagnosisText, prescribedMeds, selectedProcs, isHardcore, combo, isPractice, timeLeft, maxTime, totalPoints, sipLeft, mode, bestScore]);

  // Countdown timer
  useEffect(() => {
    if (timerPaused || timeLeft === null) return;
    if (timeLeft <= 0) {
      finishCase('PULANG', true);
      return;
    }
    const id = setTimeout(() => {
      setTimeLeft((t) => (t === null ? null : Math.max(0, t - 1)));
      if (timeLeft <= 11 && lastTickRef.current !== timeLeft) {
        lastTickRef.current = timeLeft;
        sfx.tick();
      }
    }, 1000);
    return () => clearTimeout(id);
  }, [timerPaused, timeLeft, finishCase]);

  const callNextPatientFromDoor = useCallback(() => {
    if (!waitingForNextPatient) return;
    if (queueIndex + 1 < queue.length) {
      const nextIdx = queueIndex + 1;
      setQueueIndex(nextIdx);
      initCaseWorkspace(queue[nextIdx], mode, isHardcore);
      return;
    }
    if (mode === 'endless') {
      const fresh = shuffle(ALL_CASES);
      setQueue((prev) => [...prev, ...fresh]);
      const nextIdx = queueIndex + 1;
      setQueueIndex(nextIdx);
      initCaseWorkspace(fresh[0], mode, isHardcore);
    }
  }, [waitingForNextPatient, queueIndex, queue, mode, isHardcore, initCaseWorkspace]);

  const handleNextAfterFeedback = () => {
    const sipNow = pendingFeedback?.newSip ?? sipLeft;
    setPendingFeedback(null);

    if (!isPractice && sipNow <= 0) {
      setGameOverReason('3 pelanggaran fatal — Izin Praktek (SIP) dibekukan sementara oleh Dinkes!');
      sfx.danger();
      setScreen('shift_report');
      return;
    }

    const hasMorePatients = queueIndex + 1 < queue.length || mode === 'endless';
    if (!hasMorePatients) {
      sfx.shiftClear();
      setScreen('shift_report');
      return;
    }

    // Current patient walks out; doctor clicks the Door (Pintu) to call the next patient!
    sfx.patientWalk();
    setPatientOnBed(false);
    setActiveTab('anamnesis');
    setPatientPhase('leaving');
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    phaseTimerRef.current = setTimeout(() => {
      setWaitingForNextPatient(true);
      showToast('🚪 Klik PINTU di sebelah kiri untuk memanggil pasien berikutnya!');
    }, 420);
  };

  const handleAddExchange = (doctorQ, res) => {
    setMessages((prev) => [
      ...prev,
      { role: 'doctor', text: doctorQ },
      { role: 'patient', text: res.reply }
    ]);
    setLatestSpeech(res.reply);
    if (res.matchedTopicIds.length > 0) {
      setDiscoveredTopics((prev) => Array.from(new Set([...prev, ...res.matchedTopicIds])));
      showToast(`✦ Petunjuk baru: ${res.matchedLabels?.[0] || 'Info Klinis'}`);
    }
    if (res.note) {
      setClinicalNotes((prev) => (prev.includes(res.note) ? prev : [...prev, res.note]));
    } else if (res.matchedLabels && res.matchedLabels.length > 0) {
      const compact = `${res.matchedLabels.join(' & ')}: ${res.reply.slice(0, 95)}${res.reply.length > 95 ? '...' : ''}`;
      setClinicalNotes((prev) => (prev.includes(compact) ? prev : [...prev, compact]));
    }
  };

  // Typewriter effect for patient speech bubble (click bubble to skip)
  useEffect(() => {
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    if (!latestSpeech) {
      setTypedSpeech('');
      setIsTypingSpeech(false);
      return;
    }
    let idx = 0;
    let tickCount = 0;
    setTypedSpeech('');
    setIsTypingSpeech(true);
    const step = latestSpeech.length > 150 ? 3 : 2;
    typeTimerRef.current = setInterval(() => {
      idx += step;
      tickCount += 1;
      if (idx >= latestSpeech.length) {
        setTypedSpeech(latestSpeech);
        setIsTypingSpeech(false);
        clearInterval(typeTimerRef.current);
        typeTimerRef.current = null;
      } else {
        setTypedSpeech(latestSpeech.slice(0, idx));
        if (tickCount % 3 === 1) sfx.typeSoft();
      }
    }, 22);
    return () => {
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    };
  }, [latestSpeech]);

  const skipTypewriter = useCallback(() => {
    if (!isTypingSpeech) return;
    if (typeTimerRef.current) {
      clearInterval(typeTimerRef.current);
      typeTimerRef.current = null;
    }
    setTypedSpeech(latestSpeech);
    setIsTypingSpeech(false);
  }, [isTypingSpeech, latestSpeech]);

  const toggleMute = () => {
    const next = !mutedState;
    setMuted(next);
    setMutedState(next);
  };

  const formatTime = (sec) => {
    if (sec === null) return '∞';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const patiencePct = timeLeft !== null ? Math.max(0, Math.min(100, (timeLeft / maxTime) * 100)) : 100;
  const isLastInQueue = mode !== 'endless' && queueIndex + 1 >= queue.length;

  const flashHotspotHint = useCallback((stage, hintText) => {
    setHighlightedStage(stage);
    showToast(hintText);
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = setTimeout(() => setHighlightedStage(null), 2600);
  }, [showToast]);

  const handleSelectHotspot = useCallback(async (spot) => {
    if (!currentCase) return;

    // Door action: call next patient when room is empty!
    if (spot.utilityAction === 'next_patient') {
      if (waitingForNextPatient) {
        callNextPatientFromDoor();
      } else {
        sfx.locked();
        showToast('Selesaikan pasien saat ini dulu sebelum memanggil pasien berikutnya!');
      }
      return;
    }

    if (waitingForNextPatient) {
      sfx.locked();
      showToast('🚪 Ruang kosong — klik PINTU dulu untuk memanggil pasien berikutnya!');
      return;
    }

    // Utility room actions (Wash Hands at Sanitizer / Wastafel)
    if (spot.utilityAction === 'wash_hands') {
      sfx.washHands();
      setHandsWashed(true);
      showToast('🧼 Tangan bersih — 6 langkah WHO ✓');
      setMessages((prev) => [...prev, { role: 'system', text: spot.systemEvent }]);
      return;
    }

    // Play object-specific tactile clinic SFX
    if (spot.id === 'bed' || spot.id === 'timbangan') sfx.patientWalk();
    else if (spot.id === 'stetoskop') sfx.stethoscope();
    else if (spot.id === 'tensimeter') sfx.cuffPump();
    else if (spot.id === 'lemari') sfx.labBeep();
    else if (spot.id === 'resep' || spot.id === 'folder' || spot.id === 'laptop') sfx.paper();
    else sfx.tab();

    setUnlockedStages((prev) => (prev.includes(spot.stage) ? prev : [...prev, spot.stage]));
    setPatientOnBed(Boolean(spot.movesToBed));
    setHighlightedStage(null);
    setActiveTab(spot.stage);

    // Shortcut: clicking Stethoscope / Tensimeter / Timbangan immediately runs that PF exam if not yet done
    if (spot.shortcutPfId && !selectedPf.includes(spot.shortcutPfId)) {
      setSelectedPf((prev) => (prev.includes(spot.shortcutPfId) ? prev : [...prev, spot.shortcutPfId]));
      showToast(
        `${handsWashed ? '' : 'Tips: cuci tangan dulu! • '}🩺 ${spot.label}: ${PF_MAP[spot.shortcutPfId]?.label || spot.shortcutPfId}`
      );
    } else {
      showToast(`✦ ${spot.label}`);
    }

    // Push hidden [SISTEM: ...] room action context into chat history for LLM / transcript
    const sysMsg = { role: 'system', text: spot.systemEvent };
    const nextHistory = [...messages, sysMsg];
    setMessages(nextHistory);

    if (geminiApiKey && geminiApiKey.trim()) {
      try {
        const res = await askPatientGemini({
          patientCase: currentCase,
          conversationHistory: nextHistory,
          doctorQuestion: spot.systemEvent,
          isHardcore,
          apiKey: geminiApiKey,
          model: geminiModel
        });
        if (res.mood) setLiveMood(res.mood);
        setMessages((prev) => [...prev, { role: 'patient', text: res.reply }]);
        setLatestSpeech(res.reply);
        sfx.chatReply();
      } catch {
        const fallback = reactToRoomAction(currentCase, spot.id, isHardcore);
        if (fallback) {
          setMessages((prev) => [...prev, { role: 'patient', text: fallback }]);
          setLatestSpeech(fallback);
        }
      }
    } else {
      const reaction = reactToRoomAction(currentCase, spot.id, isHardcore);
      if (reaction) {
        setMessages((prev) => [...prev, { role: 'patient', text: reaction }]);
        setLatestSpeech(reaction);
      }
    }
  }, [currentCase, waitingForNextPatient, callNextPatientFromDoor, handsWashed, selectedPf, messages, geminiApiKey, geminiModel, isHardcore, showToast]);

  const handleStageButtonClick = useCallback((stageId) => {
    if (stageId === 'anamnesis') {
      sfx.tab();
      setPatientOnBed(false);
      setActiveTab('anamnesis');
      return;
    }
    if (!unlockedStages.includes(stageId)) {
      sfx.locked();
      const hints = {
        pf: 'Klik Ranjang Periksa atau Stetoskop di ruangan untuk mulai PF!',
        lab: 'Klik Troli Alat Medis di ruangan untuk order Lab / Penunjang!',
        dx: 'Klik Monitor / Buku Catatan Dokter di meja untuk isi Diagnosis!',
        tx: 'Klik Kertas RESEP di meja untuk menulis Resep & Tatalaksana!'
      };
      setActiveTab('anamnesis');
      setLeftOpen(false);
      flashHotspotHint(stageId, hints[stageId] || 'Klik objek terkait di ruangan dulu!');
      return;
    }
    sfx.tab();
    if (stageId !== 'pf') setPatientOnBed(false);
    setActiveTab(stageId);
  }, [unlockedStages, flashHotspotHint]);

  const recommendedStage = useMemo(() => {
    if (!currentCase) return 'anamnesis';
    if (discoveredTopics.length === 0) return 'anamnesis';
    if (selectedPf.length === 0) return 'pf';
    if ((currentCase.labs.required || []).length > 0 && selectedLabs.length === 0) return 'lab';
    if (diagnosisText.trim().length <= 2) return 'dx';
    return 'tx';
  }, [currentCase, discoveredTopics.length, selectedPf.length, selectedLabs.length, diagnosisText]);

  const categoryInfo = useMemo(() => {
    if (!currentCase) return null;
    return CASE_CATEGORIES[currentCase.category];
  }, [currentCase]);

  const currentStoryTitle = STORY_DAYS.find((d) => d.day === selectedDay)?.title;

  return (
    <div className={`app-shell ${isHardcore ? 'theme-hardcore' : ''}`}>
      {/* Persistent Top Arcade HUD */}
      <header className="hud-bar">
        <div className="hud-brand">
          <span className={`hud-badge ${isHardcore ? 'hardcore' : ''}`}>
            {isHardcore ? 'HARDCORE' : 'NORMAL'}
          </span>
          <span className="hud-title">
            {screen === 'menu'
              ? 'DOKTER UMUM SIMULATOR'
              : mode === 'story'
              ? `HARI ${selectedDay}`
              : mode === 'endless'
              ? 'ENDLESS RUSH'
              : 'LATIHAN'}
          </span>
        </div>

        {screen === 'playing' && (
          <div className="hud-metrics">
            <div className="led-box">
              <span className="led-label">Skor</span>
              <span className="led-val">{totalPoints}</span>
            </div>
            <div className="led-box">
              <span className="led-label">Combo</span>
              <span className="led-val amber">×{combo}</span>
            </div>
            {!isPractice && (
              <div className="led-box">
                <Clock size={12} color="#93a79e" />
                <span className={`led-val ${timeLeft <= 20 ? 'red' : timeLeft <= 50 ? 'amber' : ''}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            )}
            {!isPractice && (
              <div className="led-box" title="Sisa Izin Praktek (SIP)">
                <span className="led-label">SIP</span>
                <div className="sip-seals">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`sip-seal ${i >= sipLeft ? 'lost' : ''}`}>
                      <Heart size={12} fill={i >= sipLeft ? 'none' : 'currentColor'} />
                    </span>
                  ))}
                </div>
              </div>
            )}
            {mode !== 'endless' && queue.length > 0 && (
              <div className="cabin-queue-strip" title="Antrean Pasien Shift Ini">
                {queue.map((c, idx) => (
                  <span
                    key={c.id}
                    className={`cabin-queue-dot ${idx < queueIndex ? 'done' : idx === queueIndex ? 'current' : ''}`}
                  >
                    {idx < queueIndex ? '✓' : idx + 1}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="hud-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              sfx.click();
              setShowAiModal(true);
            }}
            style={geminiApiKey ? { borderColor: '#16a34a', color: '#86efac' } : undefined}
            title="Atur API key Google AI Studio (Gemini)"
          >
            <Sparkles size={14} /> {geminiApiKey ? 'AI ON' : 'API AI'}
          </button>
          {screen === 'playing' && (
            <>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  sfx.shiftClear();
                  setScreen('shift_report');
                }}
                title="Akhiri shift & lihat rekap"
              >
                <Flag size={14} /> Rekap
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  sfx.click();
                  setScreen('menu');
                }}
              >
                <Home size={14} /> Menu
              </button>
            </>
          )}
          <button type="button" className="icon-btn" onClick={toggleMute} title={mutedState ? 'Aktifkan suara' : 'Bisukan suara'}>
            {mutedState ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </header>

      {/* SCREEN: MENU */}
      {screen === 'menu' && (
        <MenuScreen
          facility={facility}
          setFacility={setFacility}
          mode={mode}
          setMode={setMode}
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          practiceCategory={practiceCategory}
          setPracticeCategory={setPracticeCategory}
          bestScore={bestScore}
          onStart={() => startSession()}
        />
      )}

      {/* SCREEN: PLAYING (3-COLUMN LAYOUT: PERMANENT SIDE PANELS + EXACT UNCROPPED 16:9 CLINIC ROOM + ANAMNESIS CONSOLE) */}
      {screen === 'playing' && currentCase && (
        <main className={`fullscreen-stage clinic-three-col ${shaking ? 'shake' : ''}`}>
          {/* LEFT PERMANENT SIDE PANEL (Kartu Pasien & Tahap Layanan) */}
          <aside className="side-pane left-pane permanent-side-col left">
            {!isPractice && (
              <div className="patience-bar-wrap glass-card">
                <div className="patience-bar-top">
                  <span>KESABARAN PASIEN</span>
                  <span>{formatTime(timeLeft)}</span>
                </div>
                <div className="patience-track">
                  <div
                    className={`patience-fill ${patiencePct < 20 ? 'crit' : patiencePct < 45 ? 'warn' : ''}`}
                    style={{ width: `${patiencePct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="rm-card glass-card">
              <div className="rm-card-header">
                <span>Kartu Pasien</span>
                <span className={`pill pill-${categoryInfo?.color || 'slate'}`}>
                  {isPractice ? categoryInfo?.label : `NO.${String(queueIndex + 1).padStart(2, '0')}`}
                </span>
              </div>
              <div className="rm-grid">
                <span className="rm-key">Nama:</span>
                <span className="rm-val">{currentCase.patient.name}</span>
                <span className="rm-key">Usia/JK:</span>
                <span className="rm-val">{currentCase.patient.age} thn / {currentCase.patient.sex === 'L' ? 'L' : 'P'}</span>
                <span className="rm-key">Profesi:</span>
                <span className="rm-val">{currentCase.patient.job}</span>
                <span className="rm-key">Bayar:</span>
                <span className="rm-val">{currentCase.patient.payment}</span>
                <span className="rm-key">Keluhan:</span>
                <span className="rm-val">{currentCase.chiefComplaint}</span>
              </div>
            </div>

            <div className="side-card glass-card">
              <div className="side-card-title">
                <span>Tahap Layanan</span>
                <small style={{ fontSize: 9.5, color: 'var(--ink-muted)' }}>Klik objek ruangan</small>
              </div>
              <div className="order-bubbles-list">
                {[
                  {
                    id: 'anamnesis',
                    title: '1. Anamnesis',
                    meta: `${discoveredTopics.length}/${currentCase.topics.length} poin`,
                    icon: MessageCircle,
                    done: discoveredTopics.length >= Math.max(1, currentCase.topics.length - 1)
                  },
                  {
                    id: 'pf',
                    title: '2. Pemeriksaan Fisik',
                    meta: unlockedStages.includes('pf') ? `${selectedPf.length} diperiksa` : 'Klik Ranjang / Stetoskop',
                    icon: Stethoscope,
                    done: selectedPf.length > 0
                  },
                  {
                    id: 'lab',
                    title: '3. Penunjang / Lab',
                    meta: unlockedStages.includes('lab') ? `${selectedLabs.length} diminta` : 'Klik Troli Alat Medis',
                    icon: FlaskConical,
                    done: selectedLabs.length > 0 || (currentCase.labs.required || []).length === 0
                  },
                  {
                    id: 'dx',
                    title: '4. Diagnosis Kerja',
                    meta: unlockedStages.includes('dx') ? (diagnosisText.trim() ? 'Sudah diisi' : 'Belum diisi') : 'Klik Buku Catatan / PC',
                    icon: ClipboardCheck,
                    done: diagnosisText.trim().length > 2
                  },
                  {
                    id: 'tx',
                    title: '5. Tatalaksana & Serve',
                    meta: unlockedStages.includes('tx') ? `${prescribedMeds.length} obat • ${selectedProcs.length} tindakan` : 'Klik Kertas RESEP',
                    icon: Pill,
                    done: prescribedMeds.length > 0 || selectedProcs.length > 0
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  const locked = !unlockedStages.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`order-step-btn ${activeTab === item.id ? 'active' : ''} ${item.done ? 'done' : ''} ${locked ? 'locked' : ''}`}
                      onClick={() => handleStageButtonClick(item.id)}
                    >
                      <span className="order-bubble-icon">
                        {item.done ? <Check size={13} strokeWidth={3} /> : locked ? <Lock size={12} /> : <Icon size={13} />}
                      </span>
                      <span className="order-step-text">
                        <strong>{item.title}</strong>
                        <small>{item.meta}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isHardcore && (
              <div className="hardcore-alert glass-card">
                <strong>⚠ Puskesmas Terpencil</strong>
                Stok obat &amp; lab terbatas. Logat: <em>{currentCase.patient.remoteRegion || 'Daerah'}</em>.
              </div>
            )}

            {mode === 'story' && (
              <div className="story-day-pill">{currentStoryTitle}</div>
            )}
          </aside>

          {/* CENTER COLUMN: Exact 16:9 Uncropped Clinic Room + Dedicated Anamnesis Console Below */}
          <div className="center-clinic-col">
            <div className="clinic-room-viewport">
              <div className="room-stage-16x9">
                <PixelClinicRoom isHardcore={isHardcore} />

                {/* Single Centered Patient Seated Behind the Desk (hidden while waiting to call next patient) */}
                {!waitingForNextPatient && (
                  <div
                    key={currentCase.id + '-' + queueIndex}
                    className={`fullscreen-patient-wrap phase-${patientPhase} ${patientOnBed ? 'on-exam-bed' : ''}`}
                  >
                    <PatientPortrait
                      patient={{
                        ...currentCase.patient,
                        id: currentCase.id,
                        expression: liveMood || currentCase.patient.expression
                      }}
                      pulse={isTypingSpeech}
                      isHardcore={isHardcore}
                    />
                  </div>
                )}

                {/* 11 Interactive Room Object Hotspots from Asset Builder Game */}
                {activeTab === 'anamnesis' && (
                  <RoomHotspots
                    isHardcore={isHardcore}
                    recommendedStage={recommendedStage}
                    highlightedStage={highlightedStage}
                    unlockedStages={unlockedStages}
                    waitingForNextPatient={waitingForNextPatient}
                    liveState={{
                      prescribedCount: prescribedMeds.length,
                      labCount: selectedLabs.length,
                      hasDx: diagnosisText.trim().length > 2,
                      patientName: currentCase.patient.name
                    }}
                    onSelectHotspot={handleSelectHotspot}
                  />
                )}

                {/* Atmospheric Sunrays & Floating Dust Motes Ambience (jendela nako di kanan) */}
                <div className="room-ambience-layer from-right" aria-hidden="true">
                  <div className="sunray ray-1" />
                  <div className="sunray ray-2" />
                  <div className="sunray ray-3" />
                  <div className="dust-field">
                    {Array.from({ length: 18 }, (_, i) => (
                      <span
                        key={i}
                        className="dust-mote"
                        style={{
                          left: `${32 + ((i * 19) % 62)}%`,
                          top: `${10 + ((i * 13) % 68)}%`,
                          width: `${2.5 + (i % 3) * 1.4}px`,
                          height: `${2.5 + (i % 3) * 1.4}px`,
                          animationDelay: `${-(i * 0.85)}s`,
                          animationDuration: `${7 + (i % 5) * 2.2}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {toastMsg && <div className="serve-toast">{toastMsg}</div>}

              {waitingForNextPatient && (
                <div className="center-floating-layer waiting-only">
                  <div className="waiting-door-banner">
                    <strong>RUANG PERIKSA KOSONG</strong>
                    <span>Klik <b>PINTU</b> di sisi kiri untuk memanggil pasien berikutnya!</span>
                  </div>
                </div>
              )}
            </div>

            {/* DEDICATED ANAMNESIS CONSOLE (fills space below the exact 16:9 room — zero crop, zero overlap!) */}
            <div className="anamnesis-bottom-tray">
              {waitingForNextPatient ? (
                <div className="anamnesis-waiting-strip">
                  🚪 Ruang kosong — klik <strong>PINTU</strong> di kiri ruangan untuk memanggil pasien berikutnya.
                </div>
              ) : (
                <div className="desk-folder center-bottom-deck glass-deck compact-chat-dock non-blocking-dock anamnesis-wide-dock">
                  {/* Patient Speech Bubble positioned inside the Anamnesis Dock */}
                  <div
                    className={`patient-speech-bubble semi3d-bubble dock-speech-bubble ${isTypingSpeech ? 'typing-clickable' : ''}`}
                    onClick={skipTypewriter}
                    title={isTypingSpeech ? 'Klik untuk langsung tampilkan semua teks' : undefined}
                  >
                    <div className="semi3d-speaker-tag">
                      <span>
                        {currentCase.patient.name}
                        {patientOnBed ? ' • Di Bed Periksa' : ''}
                        {handsWashed ? ' • 🧼' : ''}
                      </span>
                      <span>
                        {isTypingSpeech ? 'Klik untuk lewati ▸' : geminiApiKey ? '✦ AI Gemini' : 'Mode Offline'}
                      </span>
                    </div>
                    “{typedSpeech}
                    {isTypingSpeech ? <span className="type-caret">▍</span> : '”'}
                  </div>

                  <StageAnamnesis
                    patientCase={currentCase}
                    messages={messages}
                    discoveredTopics={discoveredTopics}
                    clinicalNotes={clinicalNotes}
                    liveMood={liveMood}
                    onAddExchange={handleAddExchange}
                    onMoodChange={setLiveMood}
                    isHardcore={isHardcore}
                    isPractice={isPractice}
                    geminiApiKey={geminiApiKey}
                    geminiModel={geminiModel}
                    onOpenAiSettings={() => setShowAiModal(true)}
                    onToggleChatLog={() => {
                      sfx.paper();
                      document.getElementById('side-chat-log-card')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }}
                    onNext={() => handleStageButtonClick('pf')}
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PERMANENT SIDE PANEL (Log Chat, Catatan Anamnesis, Temuan Klinis & Ringkasan) */}
          <aside className="side-pane right-pane permanent-side-col right">
            <div id="side-chat-log-card" className="side-card glass-card">
              <div className="side-card-title">
                <span>Log Chat</span>
                <span className="pill pill-slate">
                  {messages.filter((m) => m.role === 'doctor' || m.role === 'patient').length}
                </span>
              </div>
              {messages.filter((m) => m.role === 'doctor' || m.role === 'patient').length > 0 ? (
                <div className="side-chat-log">
                  {messages
                    .filter((m) => m.role === 'doctor' || m.role === 'patient')
                    .map((m, i) => (
                      <div key={i} className={`side-chat-entry ${m.role}`}>
                        <strong>{m.role === 'doctor' ? 'Dokter' : currentCase.patient.name}:</strong>{' '}
                        <span>{m.text}</span>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="right-empty">Belum ada percakapan.</p>
              )}
            </div>

            <div className="side-card glass-card">
              <div className="side-card-title">
                <span>Catatan Anamnesis</span>
                <span className="pill pill-teal">
                  {discoveredTopics.length}/{currentCase.topics.length}
                </span>
              </div>
              <div className="right-topic-pills">
                {currentCase.topics.map((t, idx) => {
                  const found = discoveredTopics.includes(t.id);
                  return (
                    <span key={t.id} className={`topic-badge ${found ? 'found' : ''}`} style={{ fontSize: 10 }}>
                      {found ? `✓ ${t.label}` : isPractice ? `? ${t.label}` : `Poin #${idx + 1}`}
                    </span>
                  );
                })}
              </div>
              {clinicalNotes.length > 0 ? (
                <ul className="right-mini-list">
                  {clinicalNotes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              ) : (
                <p className="right-empty">Tanya pasien di bawah untuk mencatat info penting.</p>
              )}
            </div>

            <div className="side-card glass-card">
              <div className="side-card-title">
                <span>Temuan Klinis</span>
                <span className="pill pill-amber">{selectedPf.length + selectedLabs.length}</span>
              </div>
              {selectedPf.length === 0 && selectedLabs.length === 0 ? (
                <p className="right-empty">Belum ada PF / Lab dipilih.</p>
              ) : (
                <ul className="right-mini-list">
                  {selectedPf.map((id) => {
                    const info = currentCase.pf.findings[id];
                    return (
                      <li key={`pf-${id}`} className={info?.abnormal ? 'is-abnormal' : ''}>
                        <strong>{PF_MAP[id]?.label || id}:</strong> {info ? info.text : 'Normal'}
                      </li>
                    );
                  })}
                  {selectedLabs.map((id) => {
                    const info = currentCase.labs.results[id];
                    return (
                      <li key={`lab-${id}`} className={info?.abnormal ? 'is-abnormal' : ''}>
                        <strong>{LAB_MAP[id]?.label || id}:</strong> {info ? info.text : 'Normal'}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="side-card glass-card">
              <div className="side-card-title">
                <span>Ringkasan Nampan</span>
                <span className="pill pill-green">{prescribedMeds.length + selectedProcs.length}</span>
              </div>
              <div className="right-dx-preview">
                <strong>Dx:</strong>{' '}
                {diagnosisText.trim() || <span style={{ color: '#94a3b8' }}>Belum diisi</span>}
              </div>
              {prescribedMeds.length === 0 && selectedProcs.length === 0 ? (
                <p className="right-empty">Belum ada obat / tindakan di nampan.</p>
              ) : (
                <div className="right-tray-chips">
                  {prescribedMeds.map((pm) => {
                    const med = MED_SHELF.find((m) => m.id === pm.id);
                    return (
                      <span key={pm.id} className="tray-chip">
                        💊 {med?.name || pm.id}
                      </span>
                    );
                  })}
                  {selectedProcs.map((pid) => {
                    const proc = PROCEDURE_CATALOG.find((p) => p.id === pid);
                    return (
                      <span key={pid} className="tray-chip proc">
                        🩺 {proc?.label || pid}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>

          {/* CLINICAL ACTION MODAL OVERLAY (Triggered by clicking Room Objects!) */}
          {activeTab !== 'anamnesis' && (
            <div
              className="room-stage-modal-backdrop"
              onClick={() => {
                sfx.paper();
                setPatientOnBed(false);
                setActiveTab('anamnesis');
              }}
            >
              <div
                className="desk-folder glass-deck room-stage-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="room-modal-topbar">
                  <span className="room-modal-badge">
                    {activeTab === 'pf' && (patientOnBed ? '🛏️ Mode Ranjang Periksa — Pemeriksaan Fisik' : '🩺 Pemeriksaan Fisik')}
                    {activeTab === 'lab' && '🧪 Troli Alat Medis — Penunjang & Lab'}
                    {activeTab === 'dx' && '📒 Catatan Rekam Medis — Diagnosis Kerja'}
                    {activeTab === 'tx' && '📋 Kertas RESEP — Tatalaksana & Keputusan'}
                  </span>
                  <button
                    type="button"
                    className="icon-btn slim"
                    onClick={() => {
                      sfx.paper();
                      setPatientOnBed(false);
                      setActiveTab('anamnesis');
                    }}
                  >
                    <X size={13} /> Kembali ke Ruangan
                  </button>
                </div>

                {activeTab === 'pf' && (
                  <StageExams
                    mode="pf"
                    patientCase={currentCase}
                    selectedIds={selectedPf}
                    onToggle={(id) => {
                      setSelectedPf((prev) => (prev.includes(id) ? prev : [...prev, id]));
                      showToast(`🩺 PF dicatat: ${PF_MAP[id]?.label || id}`);
                    }}
                    isHardcore={isHardcore}
                    onPrev={() => {
                      sfx.paper();
                      setPatientOnBed(false);
                      setActiveTab('anamnesis');
                    }}
                    onNext={() => handleStageButtonClick('lab')}
                  />
                )}

                {activeTab === 'lab' && (
                  <StageExams
                    mode="lab"
                    patientCase={currentCase}
                    selectedIds={selectedLabs}
                    onToggle={(id) => {
                      setSelectedLabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
                      showToast(`🧪 Hasil Lab masuk: ${LAB_MAP[id]?.label || id}`);
                    }}
                    isHardcore={isHardcore}
                    onPrev={() => handleStageButtonClick('pf')}
                    onNext={() => handleStageButtonClick('dx')}
                  />
                )}

                {activeTab === 'dx' && (
                  <StageDiagnosis
                    patientCase={currentCase}
                    diagnosisText={diagnosisText}
                    setDiagnosisText={setDiagnosisText}
                    selectedPf={selectedPf}
                    selectedLabs={selectedLabs}
                    discoveredTopics={discoveredTopics}
                    onPrev={() => handleStageButtonClick('lab')}
                    onNext={() => handleStageButtonClick('tx')}
                  />
                )}

                {activeTab === 'tx' && (
                  <StageTatalaksana
                    patientCase={currentCase}
                    prescribedMeds={prescribedMeds}
                    onAddMed={(item) => {
                      setPrescribedMeds((prev) => [...prev, item]);
                      showToast('💊 Ditambahkan ke Nampan Resep!');
                    }}
                    onUpdateMed={(id, field, value) =>
                      setPrescribedMeds((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)))
                    }
                    onRemoveMed={(id) => setPrescribedMeds((prev) => prev.filter((m) => m.id !== id))}
                    selectedProcs={selectedProcs}
                    onToggleProc={(id) => {
                      setSelectedProcs((prev) => {
                        const exists = prev.includes(id);
                        if (!exists) showToast('🩺 Tindakan siap di Nampan!');
                        return exists ? prev.filter((x) => x !== id) : [...prev, id];
                      });
                    }}
                    diagnosisText={diagnosisText}
                    isHardcore={isHardcore}
                    onPrev={() => handleStageButtonClick('dx')}
                    onStampDecision={(disp) => finishCase(disp, false)}
                  />
                )}
              </div>
            </div>
          )}
        </main>
      )}

      {/* Instant Case Stamp Feedback Modal */}
      {pendingFeedback && currentCase && (
        <FeedbackModal
          patientCase={currentCase}
          result={pendingFeedback.result}
          earnedPoints={pendingFeedback.earnedPoints}
          combo={pendingFeedback.combo}
          isLast={isLastInQueue || (!isPractice && pendingFeedback.newSip <= 0)}
          onNext={handleNextAfterFeedback}
        />
      )}

      {/* End of Shift Dinkes Report */}
      {screen === 'shift_report' && (
        <ShiftReportModal
          mode={mode}
          facility={facility}
          currentDay={selectedDay}
          sipLeft={sipLeft}
          totalPoints={totalPoints}
          maxCombo={maxCombo}
          history={history}
          gameOverReason={gameOverReason}
          onNextDay={() => startSession(selectedDay + 1)}
          onRetry={() => startSession()}
          onMenu={() => setScreen('menu')}
        />
      )}

      {/* Google AI Studio (Gemini) API Key Modal */}
      {showAiModal && (
        <ApiKeyModal
          apiKey={geminiApiKey}
          model={geminiModel}
          onSave={(k, m) => {
            setGeminiApiKey(k);
            setGeminiModel(m);
          }}
          onClose={() => setShowAiModal(false)}
        />
      )}
    </div>
  );
}
