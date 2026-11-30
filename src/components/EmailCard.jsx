import MessageText from "./MessageText.jsx"

export default function EmailCard({ question, highlight, enableLens = false }) {
  const clues = question.isPhishing ? question.flags : question.trustSignals
  const senderTip = clues?.find((item) => item.id === "gonderen")?.title
  const senderClass = highlight
    ? question.isPhishing
      ? "flag-mark"
      : "trust-mark"
    : ""

  return (
    <article className="mail" aria-label="E-posta örneği">
      <span className="scan-sweep" aria-hidden="true" />
      <header className="mail-chrome">
        <span className="mail-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mail-chrome-title">Gelen Kutusu</span>
        <span className="mail-chrome-meta">{question.time}</span>
      </header>

      <div className="mail-head">
        <div className="mail-avatar" aria-hidden="true">
          {question.fromName.slice(0, 1)}
        </div>
        <div className="mail-fields">
          <p>
            <span>Kimden</span>
            <strong>{question.fromName}</strong>
            <em
              className={senderClass}
              data-tip={highlight ? senderTip || (question.isPhishing ? "Şüpheli gönderen" : "Bilinen gönderen adresi") : undefined}
              title={highlight ? senderTip : undefined}
              tabIndex={highlight ? 0 : undefined}
            >
              {question.fromEmail}
            </em>
          </p>
          <p>
            <span>Kime</span>
            <strong>{question.to}</strong>
          </p>
          <p>
            <span>Konu</span>
            <strong className="mail-subject">{question.subject}</strong>
          </p>
        </div>
      </div>

      <div className="mail-content">
        <MessageText parts={question.body} highlight={highlight} clues={clues} isPhishing={question.isPhishing} enableLens={enableLens} />
      </div>
    </article>
  )
}
