import { emailQuestions } from "./emailQuestions.js"
import { emailQuestions2 } from "./emailQuestions2.js"
import { smsQuestions } from "./smsQuestions.js"
import { smsQuestions2 } from "./smsQuestions2.js"

// Tüm hayalî senaryolar tek havuzda toplanıyor.
export const questions = [
  ...emailQuestions,
  ...emailQuestions2,
  ...smsQuestions,
  ...smsQuestions2,
].sort((a, b) => a.id - b.id)

export const poolSize = questions.length
export const GAME_SIZE = 10
export const MIN_EACH = 3

// Fisher-Yates: diziyi kopyalayıp karıştırıyorum, her eleman eşit şansla herhangi bir yere gelebilir.
export function shuffle(list) {
  const next = [...list]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const gecici = next[i]
    next[i] = next[j]
    next[j] = gecici
  }
  return next
}

// Görülmemişlerden 10 soru seçmeye çalışıyorum.
// Havuz 60/40 olduğu için mümkünse 6 oltalama + 4 güvenli alıyorum; böylece 10 tur tekrar etmeden biter.
// Kalanlar 3+3 kuralını doldurmuyorsa görülen listesi sıfırlanır.
function desteyiKur(adaylar) {
  const oltalama = shuffle(adaylar.filter((item) => item.isPhishing))
  const guvenli = shuffle(adaylar.filter((item) => !item.isPhishing))
  const enAzOltalama = Math.max(MIN_EACH, GAME_SIZE - guvenli.length)
  const enCokOltalama = Math.min(GAME_SIZE - MIN_EACH, oltalama.length)
  if (oltalama.length < MIN_EACH || guvenli.length < MIN_EACH || enAzOltalama > enCokOltalama) {
    return null
  }
  // Mümkünse 6/4 dengesini koru, değilse kalanlara göre uyarlanabilir bir sayı seç.
  const oltalamaSayisi = Math.min(enCokOltalama, Math.max(enAzOltalama, 6))
  const guvenliSayisi = GAME_SIZE - oltalamaSayisi
  if (guvenliSayisi > guvenli.length) return null
  return shuffle([...oltalama.slice(0, oltalamaSayisi), ...guvenli.slice(0, guvenliSayisi)])
}

export function pickRound(pool = questions, seenIds = []) {
  const gorulen = new Set(seenIds)
  const yeniAdaylar = pool.filter((item) => !gorulen.has(item.id))
  const desteden = desteyiKur(yeniAdaylar)
  if (desteden) {
    return {
      deck: desteden,
      nextSeen: [...gorulen, ...desteden.map((item) => item.id)],
      reset: false,
    }
  }
  // Havuz tükendi (veya kalanlar kuralı sağlamıyor): listeyi sıfırla, baştan seç.
  const yeniDesteden = desteyiKur(pool)
  return {
    deck: yeniDesteden,
    nextSeen: yeniDesteden.map((item) => item.id),
    reset: true,
  }
}

export const totalQuestions = GAME_SIZE
