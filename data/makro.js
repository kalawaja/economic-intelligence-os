// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-18",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (17:11, 18 sabah 0) + Nvidia Lutnick ~127k H200 lisans + overseas revenue-share teklifi + Micron rekor FQ1. 10Y ~%4,99 izlemede; VIX ~20,38 izlemede. SP500 önceki rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,18 / 10Y %4,99",
      durum: "izleme",
      puanli: true,
      detay: "16 Ara civarı 10Y ~%4,84. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~20,38",
      durum: "izleme",
      puanli: true,
      detay: "16 Ara kapanış ~20,38. ≥20 izleme eşiğinin üstünde, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "~%8+ rekor altı",
      durum: "izleme",
      puanli: true,
      detay: "Önceki rekor altı; düzeltme eşiğinin (%10) dışında.",
      esik: "≥10% düzeltme izleme/alarm",
      kaynak: "S&P Dow Jones"
    },
    {
      id: "enflasyon",
      ad: "Enflasyon (CPI / PCE)",
      deger: "Eylül CPI %3,7 / PCE %3,4",
      durum: "izleme",
      puanli: true,
      detay: "Son resmi veri Eylül. Kasım verisi bekleniyor.",
      esik: "CPI > %3,5 izleme",
      kaynak: "BLS / BEA"
    },
    {
      id: "brent",
      ad: "Brent Petrol",
      deger: "~87-90 $",
      durum: "normal",
      puanli: true,
      detay: "Band ~87-90 $. 100 $ alarm eşiği altında.",
      esik: "> 100 $ izleme/alarm",
      kaynak: "ICE Brent"
    },
    {
      id: "dxy",
      ad: "Dolar Endeksi (DXY)",
      deger: "~105",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.700 $",
      durum: "normal",
      puanli: true,
      detay: "Önceki band.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~47.000 $",
      durum: "normal",
      puanli: true,
      detay: "Önceki bant.",
      esik: "sert düşüş izleme",
      kaynak: "spot"
    },
    {
      id: "tcmb-rezerv",
      ad: "TCMB Brüt Rezerv",
      deger: "önceki veri",
      durum: "normal",
      puanli: true,
      detay: "Son açıklanan brüt rezerv. Yeni veri bekleniyor.",
      esik: "sert düşüş izleme",
      kaynak: "TCMB"
    }
  ],
  bilgi_kartlari: [
    {
      ad: "Hürmüz AIS",
      deger: "düşük restricted",
      durum: "izleme",
      detay: "16 Ara 7 geçiş, 17 sabah ~1-2 (7d düşük, ~%10 normal). Restricted.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Micron-Apple Bellek",
      deger: "$8,5 mlr $ ABD ortaklık",
      durum: "izleme",
      detay: "16 Ara: Manassas LPDDR5X (Apple 5G modem) 2028+, Micron >$1 mlr $ yatırım. Domestik tedarik.",
      esik: "üretim başlangıcı",
      kaynak: "Apple/Micron IR + Reuters"
    },
    {
      ad: "Tesla Otonomi",
      deger: "CA driverless başvuru",
      durum: "izleme",
      detay: "16-17 Ara: Kaliforniya DMV sürücüsüz test izni başvurusu (incelemede).",
      esik: "onay veya ret",
      kaynak: "Reuters/Bloomberg"
    },
    {
      ad: "Nvidia İhracat / Çin",
      deger: "uyumlu sevkiyat askı",
      durum: "izleme",
      detay: "15 Ara Reuters: Çin müşterilerine uyumlu AI çip (L20, RTX Pro) sevkiyatı askıya alındı; RTX Pro 5500 iptal. Strateji tersine dönüşü. Sürüyor.",
      esik: "resmi teyit veya ofset",
      kaynak: "Reuters"
    }
  ]
};
