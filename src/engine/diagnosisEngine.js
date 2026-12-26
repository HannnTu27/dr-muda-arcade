// Fuzzy Indonesian/English/Abbreviation Diagnosis Matcher (100% local)

function normalizeDx(str = '') {
  return str
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  const dist = levenshtein(a, b);
  return 1 - dist / maxLen;
}

export function evaluateDiagnosis(patientCase, rawInput) {
  const input = normalizeDx(rawInput);
  if (!input) {
    return { status: 'empty', score: 0, maxScore: 30, similarity: 0, note: 'Diagnosis belum diisi!' };
  }

  const candidates = [patientCase.diagnosis.canonical, ...(patientCase.diagnosis.aliases || [])]
    .map(normalizeDx)
    .filter(Boolean);

  let bestSim = 0;
  let bestCandidate = '';

  for (const cand of candidates) {
    // Direct exact match
    if (input === cand) {
      return {
        status: 'exact',
        score: 30,
        maxScore: 30,
        similarity: 1,
        matched: cand,
        note: 'Diagnosis tepat!'
      };
    }

    // Substring match for descriptive entries (e.g., "suspek dbd grade 2" matches "dbd")
    if (cand.length >= 3 && (input.includes(cand) || (input.length >= 4 && cand.includes(input)))) {
      const lenRatio = Math.min(input.length, cand.length) / Math.max(input.length, cand.length);
      const subSim = Math.max(0.84, lenRatio * 0.98);
      if (subSim > bestSim) {
        bestSim = subSim;
        bestCandidate = cand;
      }
    }

    // Whole string Levenshtein
    const sim = similarity(input, cand);
    if (sim > bestSim) {
      bestSim = sim;
      bestCandidate = cand;
    }

    // Token overlap similarity
    const inTokens = input.split(' ').filter((t) => t.length >= 2);
    const caTokens = cand.split(' ').filter((t) => t.length >= 2);
    if (inTokens.length > 0 && caTokens.length > 0) {
      let hits = 0;
      for (const ct of caTokens) {
        if (inTokens.some((it) => it === ct || similarity(it, ct) >= 0.8)) hits++;
      }
      const overlap = hits / caTokens.length;
      if (overlap >= 0.6 && overlap > bestSim * 0.9) {
        bestSim = Math.max(bestSim, 0.78 + overlap * 0.2);
        bestCandidate = cand;
      }
    }
  }

  if (bestSim >= 0.82) {
    return {
      status: 'exact',
      score: 30,
      maxScore: 30,
      similarity: bestSim,
      matched: bestCandidate,
      note: 'Diagnosis sesuai!'
    };
  }
  if (bestSim >= 0.58) {
    return {
      status: 'close',
      score: 18,
      maxScore: 30,
      similarity: bestSim,
      matched: bestCandidate,
      note: 'Diagnosis mendekati / kurang spesifik.'
    };
  }

  return {
    status: 'wrong',
    score: 0,
    maxScore: 30,
    similarity: bestSim,
    matched: bestCandidate,
    note: `Diagnosis kurang tepat (Jawaban: ${patientCase.diagnosis.canonical}).`
  };
}
