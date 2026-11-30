import { useEffect, useMemo, useRef, useState } from "react"
import Background from "./components/Background.jsx"
import PrefsBar from "./components/PrefsBar.jsx"
import StartScreen from "./components/StartScreen.jsx"
import QuizScreen from "./components/QuizScreen.jsx"
import ResultScreen from "./components/ResultScreen.jsx"
import { questions, GAME_SIZE, poolSize, pickRound } from "./data/questions.js"
import {
  loadScore,
  saveScore,
  loadSeenIds,
  saveSeenIds,
  loadTheme,
  saveTheme,
  loadSoundOn,
  saveSoundOn,
  loadDifficulty,
  saveDifficulty,
  loadHistory,
  saveHistoryRound,
} from "./lib/storage.js"
import { setSoundOn, unlockSound, playSound } from "./lib/sound.js"
import { QUESTION_SECONDS } from "./components/TimerRing.jsx"

// Ekran görüntüsü alırken ?ekran=acilis|soru|sonuc ile sabit sahne açıyorum.
function getPreview() {
  const params = new URLSearchParams(window.location.search)
  const ekran = params.get("ekran")
  if (!ekran) return null
  const wanted = Number(params.get("id"))
  const found = questions.find((item) => item.id === wanted)
  const sabitDest = found
    ? [found, ...questions.filter((item) => item.id !== found.id)].slice(0, GAME_SIZE)
    : questions.slice(0, GAME_SIZE)
  const theme = params.get("tema") === "acik" ? "light" : params.get("tema") === "light" ? "light" : "dark"
  const difficulty = ["kolay", "orta", "zor"].includes(params.get("zorluk")) ? params.get("zorluk") : "orta"
  const previewSeconds = params.has("sayac") ? Number(params.get("sayac")) : 22
  const base = { theme, difficulty, previewSeconds, retrying: false, streak: Number(params.get("seri") || 0) }

  if (ekran === "acilis") return { ...base, screen: "start" }
  if (ekran === "soru") {
    const index = Number(params.get("soru") || 0)
    const revealed = params.get("ipucu") === "1" || params.get("yanlis") === "1"
    const question = sabitDest[index]
    const wrong = params.get("yanlis") === "1"
    return {
      ...base,
      screen: "quiz",
      deck: sabitDest,
      index,
      revealed,
      selected: revealed ? (wrong ? !question.isPhishing : question.isPhishing) : null,
      score: revealed && !wrong ? 1 : 0,
      timedOut: false,
    }
  }
  if (ekran === "sonuc") {
    const score = Number(params.get("skor") || GAME_SIZE)
    if (params.get("bos") === "1") {
      return { ...base, screen: "result", deck: sabitDest, score: 0, answers: [] }
    }
    const ornekSure = [7.2, 11.4, 5.1, 18.6, 9, 14.2, 8.8, 22, 6.5, 12.3]
    const answers = sabitDest.map((question, index) => ({
      id: question.id,
      correct: index < score,
      timedOut: false,
      seconds: ornekSure[index] ?? 10,
    }))
    return { ...base, screen: "result", deck: sabitDest, score, answers }
  }
  return null
}

export default function App() {
  const preview = useMemo(() => getPreview(), [])
  const [screen, setScreen] = useState(preview?.screen || "start")
  const [deck, setDeck] = useState(preview?.deck || [])
  const [index, setIndex] = useState(preview?.index || 0)
  const [score, setScore] = useState(preview?.score || 0)
  const [selected, setSelected] = useState(preview?.selected ?? null)
  const [revealed, setRevealed] = useState(Boolean(preview?.revealed))
  const [timedOut, setTimedOut] = useState(Boolean(preview?.timedOut))
  const [answers, setAnswers] = useState(preview?.answers || [])
  const [record, setRecord] = useState(() => loadScore())
  const [difficulty, setDifficulty] = useState(preview?.difficulty || loadDifficulty())
  const [theme, setTheme] = useState(preview?.theme || loadTheme())
  const [soundEnabled, setSoundEnabled] = useState(() => loadSoundOn())
  const [retrying, setRetrying] = useState(Boolean(preview?.retrying))
  const [streak, setStreak] = useState(preview?.streak || 0)
  const [history, setHistory] = useState(() => loadHistory())

  const question = deck[index]
  const startedAt = useRef(0)

  useEffect(() => {
    if (screen === "quiz") startedAt.current = performance.now()
  }, [screen, index, question?.id])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    setSoundOn(soundEnabled)
    saveSoundOn(soundEnabled)
  }, [soundEnabled])

  const startQuiz = (level = difficulty, options = {}) => {
    unlockSound()
    const chosen = saveDifficulty(level || "orta")
    setDifficulty(chosen)
    setRetrying(Boolean(options.retry))

    if (options.retry) {
      const wrong = answers
        .filter((item) => !item.correct)
        .map((item) => questions.find((entry) => entry.id === item.id))
        .filter(Boolean)
      if (!wrong.length) return
      setDeck(wrong)
    } else {
      const tur = pickRound(questions, loadSeenIds())
      saveSeenIds(tur.nextSeen)
      setDeck(tur.deck)
    }

    setScreen("quiz")
    setIndex(0)
    setScore(0)
    setSelected(null)
    setTimedOut(false)
    setRevealed(false)
    setAnswers([])
    setStreak(0)
  }

  const answer = (choiceIsPhishing) => {
    if (revealed) return
    const expired = choiceIsPhishing === null
    const correct = !expired && choiceIsPhishing === question.isPhishing
    setSelected(expired ? null : choiceIsPhishing)
    setTimedOut(expired)
    setRevealed(true)
    if (correct) {
      setScore((value) => value + 1)
      setStreak((value) => value + 1)
    } else {
      setStreak(0)
    }
    const elapsed = (performance.now() - startedAt.current) / 1000
    const seconds = expired ? QUESTION_SECONDS : Math.min(QUESTION_SECONDS, Math.max(0.1, elapsed))
    setAnswers((list) => [...list, { id: question.id, correct, timedOut: expired, seconds }])
    playSound(expired ? "timeout" : correct ? "correct" : "wrong")
  }

  const finishRound = (list) => {
    const finalScore = list.filter((item) => item.correct).length
    if (!retrying && list.length > 0) {
      if (list.length >= GAME_SIZE) {
        setRecord(saveScore(finalScore))
      }
      setHistory(saveHistoryRound({ score: finalScore, total: list.length, difficulty }))
    }
    setScreen("result")
  }

  const next = () => {
    if (index + 1 >= deck.length) {
      finishRound(answers)
      return
    }
    setIndex((value) => value + 1)
    setSelected(null)
    setTimedOut(false)
    setRevealed(false)
  }

  const endRound = () => {
    // Yarım tur ana sayfaya döner; skor geçmişe yazılmaz.
    setSelected(null)
    setTimedOut(false)
    setRevealed(false)
    setScreen("start")
  }

  return (
    <main className={`app app-${screen}`}>
      <Background />
      <PrefsBar
        theme={theme}
        soundOn={soundEnabled}
        onToggleTheme={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
        onToggleSound={() => {
          unlockSound()
          setSoundEnabled((value) => !value)
        }}
      />
      {screen === "start" && (
        <StartScreen
          onStart={startQuiz}
          bestScore={record.bestScore}
          gameSize={GAME_SIZE}
          poolSize={poolSize}
          difficulty={difficulty}
          onDifficulty={(level) => setDifficulty(saveDifficulty(level))}
          history={history}
        />
      )}
      {screen === "quiz" && question && (
        <QuizScreen
          question={question}
          index={index}
          total={deck.length}
          score={score}
          selected={selected}
          revealed={revealed}
          timedOut={timedOut}
          difficulty={difficulty}
          onAnswer={answer}
          onTimeout={() => answer(null)}
          onNext={next}
          previewSeconds={preview ? preview.previewSeconds : null}
          streak={preview?.streak || streak}
          onEndRound={endRound}
        />
      )}
      {screen === "result" && (
        <ResultScreen
          score={answers.filter((item) => item.correct).length}
          total={answers.length}
          answers={answers}
          bestScore={record.bestScore}
          difficulty={difficulty}
          retrying={retrying}
          history={history}
          onRestart={() => startQuiz(difficulty)}
          onRetry={() => startQuiz(difficulty, { retry: true })}
        />
      )}
    </main>
  )
}
