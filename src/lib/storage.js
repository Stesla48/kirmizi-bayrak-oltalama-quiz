// Tercihleri ve ilerlemeyi tarayıcının LocalStorage'ında tutuyorum.
// Sunucu yok, veri sadece bu tarayıcıda kalır. Okurken her değer doğrulanır.

const SCORE_KEY = "kirmizi-bayrak-skor"
const SEEN_KEY = "kirmizi-bayrak-gorulen"
const THEME_KEY = "kirmizi-bayrak-tema"
const SOUND_KEY = "kirmizi-bayrak-ses"
const DIFFICULTY_KEY = "kirmizi-bayrak-zorluk"
const HISTORY_KEY = "kirmizi-bayrak-gecmis"
const HISTORY_LIMIT = 20

function readJson(key) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null || raw === "") return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function loadScore() {
  const data = readJson(SCORE_KEY)
  if (!data || typeof data !== "object") return { bestScore: 0, attempts: 0 }
  return {
    bestScore: Number.isFinite(Number(data.bestScore)) ? Math.max(0, Number(data.bestScore)) : 0,
    attempts: Number.isFinite(Number(data.attempts)) ? Math.max(0, Number(data.attempts)) : 0,
  }
}

export function saveScore(score) {
  const value = Number.isFinite(Number(score)) ? Math.max(0, Number(score)) : 0
  const prev = loadScore()
  const next = {
    bestScore: Math.max(prev.bestScore, value),
    attempts: prev.attempts + 1,
    lastScore: value,
    lastDate: new Date().toISOString(),
  }
  try {
    localStorage.setItem(SCORE_KEY, JSON.stringify(next))
  } catch {
    /* kota doluysa sessizce geç */
  }
  return next
}

export function loadSeenIds() {
  const ids = readJson(SEEN_KEY)
  if (!Array.isArray(ids)) return []
  return ids.map(Number).filter((id) => Number.isFinite(id) && id > 0)
}

export function saveSeenIds(ids) {
  const temiz = [...new Set((Array.isArray(ids) ? ids : []).map(Number).filter((id) => Number.isFinite(id) && id > 0))]
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(temiz))
  } catch {
    /* boş */
  }
  return temiz
}

export function loadTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY)
    return value === "light" ? "light" : "dark"
  } catch {
    return "dark"
  }
}

export function saveTheme(theme) {
  const next = theme === "light" ? "light" : "dark"
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    /* boş */
  }
  return next
}

export function loadSoundOn() {
  try {
    const value = localStorage.getItem(SOUND_KEY)
    if (value === "0") return false
    return true
  } catch {
    return true
  }
}

export function saveSoundOn(on) {
  try {
    localStorage.setItem(SOUND_KEY, on ? "1" : "0")
  } catch {
    /* boş */
  }
  return Boolean(on)
}

export function loadDifficulty() {
  try {
    const value = localStorage.getItem(DIFFICULTY_KEY)
    if (value === "kolay" || value === "orta" || value === "zor") return value
  } catch {
    /* boş */
  }
  return "orta"
}

export function saveDifficulty(level) {
  const next = level === "kolay" || level === "zor" ? level : "orta"
  try {
    localStorage.setItem(DIFFICULTY_KEY, next)
  } catch {
    /* boş */
  }
  return next
}

function normalizeRound(item) {
  if (!item || typeof item !== "object") return null
  const score = Number(item.score)
  const total = Number(item.total)
  const difficulty = item.difficulty === "kolay" || item.difficulty === "zor" ? item.difficulty : "orta"
  const date = typeof item.date === "string" && item.date.length > 8 ? item.date : ""
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0) return null
  return { score, total, difficulty, date: date || new Date().toISOString() }
}

export function loadHistory() {
  const data = readJson(HISTORY_KEY)
  if (!Array.isArray(data)) return []
  return data.map(normalizeRound).filter(Boolean).slice(-HISTORY_LIMIT)
}

export function saveHistoryRound({ score, total, difficulty }) {
  const entry = normalizeRound({
    score,
    total,
    difficulty,
    date: new Date().toISOString(),
  })
  if (!entry) return loadHistory()
  const next = [...loadHistory(), entry].slice(-HISTORY_LIMIT)
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
  } catch {
    /* boş */
  }
  return next
}
