// Cevaptan sonra şüpheli parçalar kırmızı, güven işaretleri yeşil görünür.
// Bağlantılar gerçek sayfaya gitmez; alan adı büyüteci ile incelenir.

import DomainLens from "./DomainLens.jsx"

export default function MessageText({ parts, highlight, clues = [], isPhishing = false, enableLens = false }) {
  return (
    <p className="msg-body">
      {parts.map((part, index) => {
        let text = part.text
        if (index > 0) {
          const prev = parts[index - 1]?.text || ""
          if (prev && text && !/\s$/.test(prev) && !/^[\s’'”"]/.test(text)) {
            text = ` ${text}`
          }
        }
        const tipId = part.flag || part.trust
        const tip =
          part.tip ||
          clues.find((clue) => clue.id === tipId)?.title ||
          (part.flag ? "Şüpheli ifade" : part.trust ? "Güven işareti" : "")
        const mark = highlight && (part.flag || part.trust)
        const className = [
          highlight && part.flag ? "flag-mark" : "",
          highlight && part.trust ? "trust-mark" : "",
        ]
          .filter(Boolean)
          .join(" ")

        if (part.href) {
          return (
            <DomainLens
              key={index}
              href={part.href}
              text={text}
              className={className}
              isPhishing={Boolean(part.flag) || (isPhishing && !part.trust)}
              enabled={enableLens}
            />
          )
        }

        return (
          <span
            key={index}
            className={className}
            title={mark ? tip : undefined}
            data-tip={mark ? tip : undefined}
            tabIndex={mark ? 0 : undefined}
          >
            {text}
          </span>
        )
      })}
    </p>
  )
}
