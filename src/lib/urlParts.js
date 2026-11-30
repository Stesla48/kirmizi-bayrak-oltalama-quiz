// Eğitim amaçlı adres parçalayıcı. Kayıtlı alan adını (registrable domain) ayırır.

const COKLU_EK = new Set([
  "com.tr", "org.tr", "net.tr", "gov.tr", "bel.tr", "edu.tr", "k12.tr",
  "av.tr", "dr.tr", "gen.tr", "pol.tr", "tsk.tr", "web.tr",
  "co.uk", "org.uk", "ac.uk", "gov.uk", "com.au", "co.jp", "com.br",
])

export function parseUrlParts(href) {
  if (!href || typeof href !== "string") return { href: "", valid: false }
  try {
    const url = new URL(href)
    const host = url.hostname.toLowerCase()
    const labels = host.split(".").filter(Boolean)
    let domain = host
    let subdomain = ""
    if (labels.length >= 3 && COKLU_EK.has(labels.slice(-2).join("."))) {
      domain = labels.slice(-3).join(".")
      subdomain = labels.slice(0, -3).join(".")
    } else if (labels.length >= 2) {
      domain = labels.slice(-2).join(".")
      subdomain = labels.slice(0, -2).join(".")
    }
    const path = `${url.pathname || ""}${url.search || ""}${url.hash || ""}`
    return {
      href,
      valid: true,
      protocol: `${url.protocol}//`,
      subdomain,
      domain,
      path: path === "/" ? "" : path,
      host,
    }
  } catch {
    return { href, valid: false }
  }
}

export function describeUrl(parts, isPhishing) {
  if (!parts?.valid) {
    return isPhishing
      ? "Bu adres düzgün bir bağlantı gibi durmuyor. Tıklamadan önce dikkatli bak."
      : "Bu bir bağlantı; yine de göndereni ve adresi birlikte kontrol et."
  }
  if (isPhishing) {
    return `Asıl alan adı “${parts.domain}”. İsimde bir kurum geçse bile bu adres o kuruma ait değil; tuzak burada.`
  }
  return `Asıl alan adı “${parts.domain}”. Bu, bilinen resmi bir adrese uyuyor.`
}
