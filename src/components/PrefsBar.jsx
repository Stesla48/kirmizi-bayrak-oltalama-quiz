// Ses ve tema: sadece simge; durum aria-label, title ve aria-pressed ile okunur.

function IconSpeaker({ on }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M4 9.5h3.2L12 6v12l-4.8-3.5H4V9.5z" fill="currentColor" />
      {on ? (
        <>
          <path d="M16 9.2a3.6 3.6 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M18.2 7a6.2 6.2 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : (
        <path d="M16.2 9.2 20 13m0-3.8-3.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      )}
    </svg>
  )
}

function IconSun() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 3.2v1.8M12 19v1.8M3.2 12h1.8M19 12h1.8M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M5.6 18.4l1.3-1.3M17.1 6.9l1.3-1.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M16.4 13.8A6.2 6.2 0 0 1 10 5.2a6.4 6.4 0 1 0 6.4 8.6z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function PrefsBar({ theme, soundOn, onToggleTheme, onToggleSound }) {
  const soundLabel = soundOn ? "Sesi kapat" : "Sesi aç"
  const themeLabel = theme === "light" ? "Karanlık tema" : "Açık tema"

  return (
    <div className="prefs-bar">
      <button
        type="button"
        className="prefs-btn"
        onClick={onToggleSound}
        aria-pressed={soundOn}
        aria-label={soundLabel}
        title={soundLabel}
      >
        <IconSpeaker on={soundOn} />
      </button>
      <button
        type="button"
        className="prefs-btn"
        onClick={onToggleTheme}
        aria-pressed={theme === "light"}
        aria-label={themeLabel}
        title={themeLabel}
      >
        {theme === "light" ? <IconMoon /> : <IconSun />}
      </button>
    </div>
  )
}
