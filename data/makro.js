// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2027-01-01",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (31:7 / 1:0, 7d ~7,1) + ECMA 1 Oca yürürlük (imzasız). 10Y ~%5,20 izlemede; VIX ~17,7 normal. SP500 7265 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,23 / 10Y %5,20",
      durum: "izleme",
      puanli: true,
      detay: "31 Ara kapanış 10Y ~%5,20. Seviye %5,00 bandı üzerinde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~17,7",
      durum: "normal",
      puanli: true,
      detay: "31 Ara kapanış ~17,69. ≥20 izleme eşiğinin altında, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "rekor altı",
      durum: "izleme",
      puanli: true,
      detay: "31 Ara kapanış 7265,61 (-0,9%), rekor altı, düzeltme eşiğinin (%10) dışında.",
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
      deger: "~107,4",
      durum: "normal",
      puanli: true,
      detay: "31 Ara ~107,4. Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.589 $",
      durum: "normal",
      puanli: true,
      detay: "Stabil.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~49.100 $",
      durum: "normal",
      puanli: true,
      detay: "Band.",
      esik: "sert düşüş izleme",
      kaynak: "spot"
    }
  ],
  bilgi_kartlari: [
    {
      ad: "Hürmüz AIS",
      deger: "düşük restricted",
      durum: "izleme",
      detay: "31 Ara 7 geçiş, 1 Oca sabah 0; 7d ~7,1 (~%8 baseline). UKMTO 31 Ara tanker patlama.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now / UKMTO"
    },
    {
      ad: "Çip İhracat Yasası",
      deger: "ECMA yürürlük",
      durum: "izleme",
      detay: "1 Oca: Export Controls Modernization Act imzasız yürürlük (CBS/AP). Blackwell Çin yasağı + MATCH ekipman.",
      esik: "Commerce uygulama veya BIS kuralı",
      kaynak: "CBS/AP"
    },
    {
      ad: "SK Hynix HBM4E",
      deger: "production + ASML DUV",
      durum: "izleme",
      detay: "27 Ara HBM4E 8-High mass production start + 30 Ara €6,53 mlr $ ASML DUV. Volume teyitsiz.",
      esik: "ASML IR teyidi veya volume",
      kaynak: "SK IR/Reuters"
    },
    {
      ad: "Amazon Nükleer PPA",
      deger: "20y ~1,9 GW",
      durum: "izleme",
      detay: "21-22 Ara: Beaver Valley mevcut kapasite 20y PPA + 960 MW SMR fizibilite. Yeni imzalı PPA yok.",
      esik: "FID veya ramp",
      kaynak: "Vistra PR/8-K"
    },
    {
      ad: "USD/TRY",
      deger: "~51,6",
      durum: "normal",
      detay: "TCMB 31.12.2026: alış 51,5993 / satış 51,6922.",
      kaynak: "TCMB"
    }
  ]
};
