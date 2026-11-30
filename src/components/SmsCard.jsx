import MessageText from "./MessageText.jsx"

export default function SmsCard({ question, highlight, enableLens = false }) {
  const initial = (question.contactName || question.from).slice(0, 1)
  const clues = question.isPhishing ? question.flags : question.trustSignals
  const senderTip = clues?.find((item) => item.id === "gonderen" || item.id === "numara")?.title
  const senderClass = highlight
    ? question.isPhishing
      ? "flag-mark flag-mark-inline"
      : "trust-mark flag-mark-inline"
    : ""

  return (
    <figure className="phone" aria-label="SMS örneği">
      <div className="phone-bezel">
        <span className="scan-sweep" aria-hidden="true" />
        <div className="phone-island" aria-hidden="true" />

        <div className="phone-status">
          <span>{question.time}</span>
          <span className="phone-icons" aria-hidden="true">
            <svg viewBox="0 0 16 12" width="16" height="12">
              <rect x="0" y="8" width="3" height="4" rx="0.6" fill="currentColor" />
              <rect x="4.2" y="5" width="3" height="7" rx="0.6" fill="currentColor" />
              <rect x="8.4" y="2.5" width="3" height="9.5" rx="0.6" fill="currentColor" />
              <rect x="12.6" y="0" width="3" height="12" rx="0.6" fill="currentColor" opacity="0.4" />
            </svg>
            <svg viewBox="0 0 16 12" width="15" height="12">
              <path d="M2.2 8.2a6.5 6.5 0 0 1 11.6 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M4.6 9.6a3.6 3.6 0 0 1 6.8 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="1" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 25 12" width="25" height="12">
              <rect x="0.7" y="1" width="20" height="10" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <rect x="2.2" y="2.5" width="15" height="7" rx="1" fill="#3ee0a0" />
              <rect x="22" y="4" width="2" height="4" rx="0.7" fill="currentColor" />
            </svg>
          </span>
        </div>

        <div className="phone-contact">
          <span className="phone-back" aria-hidden="true">
            ‹
          </span>
          <span className="phone-avatar">{initial}</span>
          <div>
            <strong>{question.contactName}</strong>
            <em
              className={senderClass}
              data-tip={highlight ? senderTip || (question.isPhishing ? "Tanınmayan gönderen" : "Kayıtlı kısa ad") : undefined}
              title={highlight ? senderTip : undefined}
              tabIndex={highlight ? 0 : undefined}
            >
              {question.from}
            </em>
          </div>
        </div>

        <div className="phone-thread">
          <time>{question.time}</time>
          <div className="sms-bubble">
            <MessageText parts={question.body} highlight={highlight} clues={clues} isPhishing={question.isPhishing} enableLens={enableLens} />
          </div>
        </div>

        <div className="phone-composer" aria-hidden="true">
          <span className="phone-plus">+</span>
          <span className="phone-input">Mesaj</span>
          <span className="phone-send">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M3.2 20.8 21 12 3.2 3.2 3 10.2 15 12 3 13.8z" fill="currentColor" />
            </svg>
          </span>
        </div>
      </div>
    </figure>
  )
}
