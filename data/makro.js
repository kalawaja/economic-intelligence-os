// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-30",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (28:7 / 29:4 / 30:0, 7d ~7,4) + tanker isabeti (279-26) + Nvidia müşteri ofseti. 10Y ~%5,07 izlemede; VIX ~15,55 normal. SP500 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,22 / 10Y %5,07",
      durum: "izleme",
      puanli: true,
      detay: "29 Ara 10Y ~%5,07. Seviye %5,00 bandı üzerinde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~15,55",
      durum: "normal",
      puanli: true,
      detay: "Son kapanış ~15,55. ≥20 izleme eşiğinin altında, 30 alarm altında.",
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
    {
      ad: "Hürmüz AIS",
      deger: "düşük restricted",
      durum: "izleme",
      detay: "28 Ara 7, 29 Ara 4 (1 in/3 out), 30 Ara sabah 0; 7d ~7,4 (~%9 baseline). UKMTO 279-26 inbound tanker isabeti.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now / UKMTO"
    },
    {
      ad: "SK Hynix HBM4E",
      deger: "8-High production start",
      durum: "izleme",
      detay: "27 Ara mass production start devam (samples/qualification, full volume teyitsiz). Specs: 32GB, >16 Gbps, >4.1 TB/s.",
      esik: "volume veya qualification teyidi",
      kaynak: "SK IR/Reuters"
    },
    {
      ad: "Nvidia Müşteri Ofseti",
      deger: "TPU ofset + imzasız yasa",
      durum: "izleme",
      detay: "Google TPU 2027 hacim eşleşmesi + Meta Crux kiralama (Reuters 29 Ara). Export Controls Modernization Act imzasız, 1 Oca 2027 yürürlük.",
      esik: "Commerce lisans kuralı veya uygulama",
      kaynak: "Reuters"
    },
    {
      ad: "Amazon Nükleer PPA",
      deger: "20y ~1,9 GW",
      durum: "izleme",
      detay: "21-22 Ara: Beaver Valley mevcut kapasite 20y PPA + 960 MW SMR fizibilite. 30 Ara: yeni imzalı PPA yok.",
      esik: "FID veya ramp",
      kaynak: "Vistra PR/8-K"
    },
    {
      ad: "USD/TRY",
      deger: "~51,6",
      durum: "normal",
      detay: "TCMB 29.12.2026: alış 51,5831 / satış 51,6761. 28.12.2026: alış 51,5575 / satış 51,6504.",
      kaynak: "TCMB"
    }
  ]
};
