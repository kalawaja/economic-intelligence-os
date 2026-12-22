// Delta — 2026-12-22 günlük raporu (pencere: 21–22 Ara)
// Kongre AI çip ihracat paketi (Nvidia/ASML) + SpaceX Flight 16 + Hürmüz düşük restricted.
window.DELTAS.push({
  tarih: "2026-12-22",
  rapor: "raporlar/gunluk/2026-12-22.html",
  ozet: "ABD Kongresi AI çip ihracat paketi (AI Overwatch + MATCH) 331-0 geçti + SpaceX Starship Flight 16 booster catch + Hürmüz 21:5/22:0 düşük restricted — sıkılaşan darlık ayakta",
  dugumler: [
    { id: "tema:ai-capex", tur: "tema", ad: "AI Capex" },
    { id: "tema:enerji", tur: "tema", ad: "Enerji" }
  ],
  etkiler: [
    {
      sirket: "sirket:nvidia",
      yon: "kisit",
      buyukluk: 2,
      tema: "tema:ai-capex",
      gerekce: "Kongre Export Controls Modernization Act (S.6088) paketini oybirliğiyle geçirdi (House 331-0, Senate unanimous); AI Overwatch Act presumption of denial + Kongre bildirimi, Chip Security Act konum doğrulama. İhracat kodifikasyonu, lisans esnekliği azaldı (CNBC/Roll Call 21 Ara)."
    },
    {
      sirket: "sirket:asml",
      yon: "kisit",
      buyukluk: 1,
      tema: "tema:ai-capex",
      gerekce: "MATCH Act pakette: çip üretim ekipmanı kısıtı ve müttefik baskısı. ASML DUV/EUV satışları Çin’e ek baskı altında (Yahoo/GuruFocus 21 Ara)."
    },
    {
      sirket: "sirket:spacex",
      yon: "pozitif",
      buyukluk: 1,
      tema: "tema:uzay-firlama",
      gerekce: "Starship Flight 16 21 Ara kalktı, Super Heavy V3 booster tower catch (ilk V3), Ship 43 Starlink V3 deploy. Yeniden kullanılabilirlik ilerleme, ship catch 22 Ara planlandı (Reuters/Space 21 Ara)."
    }
  ]
});
