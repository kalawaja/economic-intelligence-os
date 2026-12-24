// Delta — 2026-12-24 günlük raporu (pencere: 23–24 Ara)
// SpaceX ~$250 mlr $ Nvidia sipariş iddiası + Hürmüz restricted + Trump çip yasası şüphesi.
window.DELTAS.push({
  tarih: "2026-12-24",
  rapor: "raporlar/gunluk/2026-12-24.html",
  ozet: "SpaceX ~$250 mlr $ Nvidia çip sipariş iddiası (NYT) + Hürmüz 23:6-8 / 24:0 düşük restricted — sıkılaşan darlık ayakta, orbital AI talebi",
  dugumler: [
    { id: "tema:ai-capex", tur: "tema", ad: "AI Capex" },
    { id: "tema:uzay-firlama", tur: "tema", ad: "Uzay Fırlatma" }
  ],
  etkiler: [
    {
      sirket: "sirket:nvidia",
      yon: "pozitif",
      buyukluk: 2,
      tema: "tema:ai-capex",
      gerekce: "NYT 23 Ara SpaceX’in 2027’de ~$250 mlr $ Nvidia çip alımı planı (kişi tanıdık, ~1/3 satış projeksiyonu; iskonto ve öncelik erişim iddiası). Orbital AI talep artışı, IR/term sheet yok (NYT/CNBC/Forbes 23 Ara)."
    },
    {
      sirket: "sirket:spacex",
      yon: "pozitif",
      buyukluk: 2,
      tema: "tema:uzay-firlama",
      gerekce: "SpaceX 2027 ~$250 mlr $ Nvidia çip sipariş iddiası (NYT). Orbital compute genişlemesi, iskonto/öncelik iddiası, IR yok (NYT/CNBC 23 Ara)."
    }
  ]
});
