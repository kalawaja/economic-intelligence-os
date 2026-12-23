// Delta — 2026-12-23 günlük raporu (pencere: 22–23 Ara)
// Nvidia S&P AA- downgrade + Huang rental model + Amazon Beaver Valley PPA + SpaceX ship catch + Hürmüz düşük restricted.
window.DELTAS.push({
  tarih: "2026-12-23",
  rapor: "raporlar/gunluk/2026-12-23.html",
  ozet: "S&P Nvidia AA→AA- (yönetişim/ihracat) + Amazon 20y ~1,9 GW nükleer PPA + SpaceX Flight 16 ship catch + Hürmüz 22:7 düşük restricted — sıkılaşan darlık ayakta",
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
      gerekce: "S&P Global Ratings uzun vadeli notu AA’dan AA-’ye indirdi; yönetişim zafiyeti, ihracat incelemesi ve malzeme kontrol zayıflıkları. Huang interim operating team + çip sahipliğini koruyarak kiralama modeli açıkladı (leakage önleme). Kredi riski ve ihracat modeli değişimi (Reuters 22 Ara)."
    },
    {
      sirket: "sirket:asml",
      yon: "kisit",
      buyukluk: 1,
      tema: "tema:ai-capex",
      gerekce: "MATCH Act pakette müttefik ekipman kısıtı. ASML genişleme planlarını sürdürüyor ancak tedarik zinciri bozulması riski uyarısı (Reuters 22 Ara)."
    },
    {
      sirket: "sirket:amazon",
      yon: "pozitif",
      buyukluk: 2,
      tema: "tema:enerji",
      gerekce: "Vistra ile Beaver Valley mevcut ~1.872 MW için 20 yıl PPA imzalandı (2027-2029 ramp) + 960 MW Xe-100 SMR fizibilite fonu. Enerji kısıtı ofseti, imzalı PPA (Vistra 8-K/PR 21-22 Ara)."
    },
    {
      sirket: "sirket:spacex",
      yon: "pozitif",
      buyukluk: 1,
      tema: "tema:uzay-firlama",
      gerekce: "Starship Flight 16 ship upper stage tower catch 22 Ara tamamlandı, ilk double catch (booster + ship). Musk “good shape, reflown”. Yeniden kullanılabilirlik ilerleme (BBC/Space 22 Ara)."
    }
  ]
});
