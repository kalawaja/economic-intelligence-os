// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-29",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (28:5 / 29:0, 7d ~8) + Hürmüz tanker isabeti + Trump yasası imzasız. 10Y ~%5,04 izlemede; VIX ~15,4 normal. SP500 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,19 / 10Y %5,04",
      durum: "izleme",
      puanli: true,
      detay: "29 Ara 10Y ~%5,04. Seviye %5,00 bandı üzerinde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~15,4",
      durum: "normal",
      puanli: true,
      detay: "Son kapanış ~15,4. ≥20 izleme eşiğinin altında, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "rekor altı",
      durum: "izleme",
      puanli: true,
      detay: "Rekor altı, düzeltme eşiğinin (%10) dışında.",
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
      deger: "~93 $",
      durum: "normal",
      puanli: true,
      detay: "29 Ara band ~93 $. 100 $ alarm eşiği altında.",
      esik: "> 100 $ izleme/alarm",
      kaynak: "ICE Brent"
    },
    {
      id: "dxy",
      ad: "Dolar Endeksi (DXY)",
      deger: "~106",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.646 $",
      durum: "normal",
      puanli: true,
      detay: "Stabil.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~49.000 $",
      durum: "normal",
      puanli: true,
      detay: "Band.",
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
    { id: "hy-oas", ad: "HY OAS", deger: "~355 bp", durum: "normal", puanli: false, detay: "Stabil.", kaynak: "ICE BofA" },
    { id: "sp500-seviye", ad: "S&P 500", deger: "~7.419", durum: "normal", puanli: false, detay: "Rekor altı.", kaynak: "S&P" },
    { id: "nfci", ad: "NFCI", deger: "önceki", durum: "normal", puanli: false, detay: "Son veri.", kaynak: "Chicago Fed" },
    { id: "sahm", ad: "Sahm Kuralı", deger: "normal", durum: "normal", puanli: false, detay: "Eşik altı.", kaynak: "FRED" },
    { id: "enflasyon-beklenti", ad: "Enflasyon Beklentisi", deger: "önceki", durum: "normal", puanli: false, detay: "Stabil.", kaynak: "BEA" },
    { id: "fed-fon", ad: "Fed Fon", deger: "%4,00-4,25", durum: "normal", puanli: false, detay: "Artırım sonrası.", kaynak: "Fed" },
    { id: "usd-try", ad: "USD/TRY", deger: "~35", durum: "normal", puanli: false, detay: "Band.", kaynak: "spot" },
    { id: "tcmb-faiz", ad: "TCMB Faiz", deger: "önceki", durum: "normal", puanli: false, detay: "Son karar.", kaynak: "TCMB" },
    { id: "bis", ad: "BIS", deger: "önceki", durum: "normal", puanli: false, detay: "Son rapor.", kaynak: "BIS" }
  ]
};
