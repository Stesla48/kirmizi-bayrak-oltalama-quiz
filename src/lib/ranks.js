// Skora göre rütbe metinlerini buradan veriyorum; sonuç ekranı ve skor kartı ortak kullanır.

export function rankFor(score, total) {
  const ratio = total > 0 ? score / total : 0
  if (ratio === 1) {
    return {
      title: "Siber Gözcü",
      text: "Tüm tuzakları yakaladın! Oltalama mesajları seni kolay kolay kandıramaz.",
      crest: "gözcü",
    }
  }
  if (ratio >= 0.75) {
    return {
      title: "Dikkatli Kullanıcı",
      text: "Çok iyisin! Kaçırdığın birkaç detaya göz atman yeterli.",
      crest: "dikkat",
    }
  }
  if (ratio >= 0.5) {
    return {
      title: "Farkındalık Gelişiyor",
      text: "Fena değil! Temel tuzakları görmeye başladın, biraz pratikle daha da iyi olacaksın.",
      crest: "gelisiyor",
    }
  }
  return {
    title: "Oltaya Takıldın",
    text: "Bu sefer tuzaklar seni yakaladı ama sorun değil, bu eğitim tam bunun için. Açıklamaları okuyup tekrar dene!",
    crest: "olta",
  }
}
