// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-23",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (22:7 / 23 düşük) + Nvidia S&P AA- + Amazon nükleer PPA + SpaceX ship catch. 10Y ~%4,98-5,01 izlemede; VIX ~17,35 normal. SP500 ~%6 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,18 / 10Y %4,98-4,99",
      durum: "izleme",
      puanli: true,
      detay: "22 Ara civarı 10Y ~%4,98-4,99. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~17,35",
      durum: "normal",
      puanli: true,
      detay: "22 Ara kapanış ~17,35. ≥20 izleme eşiğinin altında, 30 alarm altında.",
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
      deger: "~105-106",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.680 $",
      durum: "normal",
      puanli: true,
      detay: "Önceki band.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~46.000 $",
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
      detay: "22 Ara 7 geçiş, 23 sabah düşük (7d ~9, ~%10 normal). Restricted.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Kredi / Model",
      deger: "AA- + rental",
      durum: "izleme",
      detay: "22 Ara: S&P AA→AA-. Huang interim team + chip ownership/rental model.",
      esik: "daha fazla not veya uygulama",
      kaynak: "Reuters"
    },
    {
      ad: "Amazon Nükleer PPA",
      deger: "20y ~1,9 GW",
      durum: "izleme",
      detay: "21-22 Ara: Beaver Valley mevcut kapasite 20y PPA + 960 MW SMR fizibilite.",
      esik: "FID veya ramp",
      kaynak: "Vistra PR/8-K"
    },
    {
      ad: "SpaceX Double Catch",
      deger: "ship catch tamam",
      durum: "izleme",
      detay: "22 Ara: Flight 16 ship upper stage catch, ilk double catch.",
      esik: "reflight",
      kaynak: "BBC/Space"
    },
  ]
};
