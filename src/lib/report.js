// Sonuçtaki kategori raporunu buradan çıkarıyorum:
// e-posta / SMS başarı oranı, tuzak türleri, süre ve seri.

const FLAG_LABELS = {
  acil: "Acil baskı",
  baglanti: "Sahte bağlantı",
  gonderen: "Sahte gönderen",
  numara: "Bilinmeyen numara",
  veri: "Bilgi isteme",
  odeme: "Ödeme tuzağı",
  kazanc: "Beklenmedik kazanç",
  wifi: "Sahte giriş sayfası",
  ucret: "Ücret tuzağı",
  iban: "IBAN tuzağı",
  sifre: "Şifre veya kimlik isteği",
  hedef: "Sahte yönetici isteği",
  kod: "Kod tuzağı",
  istek: "Para veya yardım isteği",
  sim: "SIM tuzağı",
}

const AYLAR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
]

function labelForFlag(flag) {
  if (!flag) return null
  if (FLAG_LABELS[flag.id]) return FLAG_LABELS[flag.id]
  return flag.title || null
}

export function formatCardDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(date)
  const value = (type) => parts.find((part) => part.type === type)?.value
  return `${Number(value("day"))} ${AYLAR[Number(value("month")) - 1]} ${value("year")}`
}

export function formatSeconds(value) {
  if (value == null || Number.isNaN(value)) return "—"
  const rounded = Math.round(value * 10) / 10
  const text = Number.isInteger(rounded) ? String(rounded) : String(rounded.toFixed(1)).replace(".", ",")
  return `${text} sn`
}

export function formatRatio(part) {
  if (!part || part.total === 0) return "—"
  const percent = Math.round((part.correct / part.total) * 100)
  return `${part.correct}/${part.total} (%${percent})`
}

export function buildReport(answers, pool) {
  const rows = answers.map((answer) => {
    const question = pool.find((item) => item.id === answer.id)
    return { ...answer, question }
  })

  const byType = (type) => {
    const list = rows.filter((row) => row.question?.type === type)
    const correct = list.filter((row) => row.correct).length
    return { total: list.length, correct }
  }

  const email = byType("email")
  const sms = byType("sms")
  const phishing = { total: 0, correct: 0 }
  const safe = { total: 0, correct: 0 }
  const flagMap = new Map()
  const trapCounts = new Map()
  let safeMisses = 0

  for (const row of rows) {
    const question = row.question
    if (!question) continue

    if (question.isPhishing) {
      phishing.total += 1
      if (row.correct) phishing.correct += 1
      const flags = question.flags || []
      const labels = [...new Set(flags.map(labelForFlag).filter(Boolean))]
      for (const label of labels) {
        const rec = flagMap.get(label) || { total: 0, correct: 0 }
        rec.total += 1
        if (row.correct) rec.correct += 1
        flagMap.set(label, rec)
        if (!row.correct) trapCounts.set(label, (trapCounts.get(label) || 0) + 1)
      }
    } else {
      safe.total += 1
      if (row.correct) safe.correct += 1
      else safeMisses += 1
    }
  }

  const flags = [...flagMap.entries()]
    .map(([label, value]) => ({ label, ...value }))
    .sort((a, b) => a.label.localeCompare(b.label, "tr"))

  let weakest = null
  let weakestCount = 0
  for (const [label, count] of trapCounts) {
    if (count > weakestCount) {
      weakest = label
      weakestCount = count
    }
  }
  if (safeMisses > weakestCount) {
    weakest = "Güvenli mesajı oltalama sanma"
    weakestCount = safeMisses
  }

  const wrong = rows.filter((row) => !row.correct).length
  let summary
  if (wrong === 0) {
    summary = "Bu turda bir zayıf yön görünmedi. Tebrikler!"
  } else if (weakest === "Güvenli mesajı oltalama sanma") {
    summary = "En çok zorlandığın nokta: güvenli bir mesajı oltalama sanmak."
  } else if (weakest) {
    summary = `En çok şu tuzakta zorlandın: ${weakest}.`
  } else {
    summary = "Kaçırdığın soruları aşağıdan tekrar edebilirsin."
  }

  const timed = rows.filter((row) => typeof row.seconds === "number")
  const avgSeconds = timed.length
    ? timed.reduce((sum, row) => sum + row.seconds, 0) / timed.length
    : null

  let bestStreak = 0
  let current = 0
  for (const row of rows) {
    if (row.correct) {
      current += 1
      if (current > bestStreak) bestStreak = current
    } else {
      current = 0
    }
  }

  return {
    email,
    sms,
    phishing,
    safe,
    flags,
    weakest,
    weakestCount,
    wrong,
    summary,
    avgSeconds,
    bestStreak,
  }
}
