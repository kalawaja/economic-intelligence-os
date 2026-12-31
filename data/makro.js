// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-31",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (30:3-4 / 31:0, 7d ~7,4) + SK Hynix ASML €6,53 mlr $ DUV. 10Y ~%5,06 izlemede; VIX ~15,5-16,8 normal. SP500 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,20 / 10Y %5,06",
      durum: "izleme",
      puanli: true,
      detay: "30 Ara kapanış 10Y ~%5,06. Seviye %5,00 bandı üzerinde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~15,5-16,8",
      durum: "normal",
      puanli: true,
      detay: "30 Ara kapanış ~15,5-16,8. ≥20 izleme eşiğinin altında, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "rekor altı",
      durum: "izleme",
      puanli: true,
      detay: "30 Ara kapanış rekor altı, düzeltme eşiğinin (%10) dışında.",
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
    }
  ],
  bilgi_kartlari: [
    {
      ad: "Hürmüz AIS",
      deger: "düşük restricted",
      durum: "izleme",
      detay: "30 Ara 3-4 geçiş, 31 Ara sabah 0; 7d ~7,4 (~%9 baseline). UKMTO Fujairah yakınında araç taşıyıcı mermi isabeti.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now / UKMTO"
    },
    {
      ad: "SK Hynix HBM4E",
      deger: "€6,53 mlr $ ASML DUV",
      durum: "izleme",
      detay: "30 Ara: SK Hynix €6,53 mlr $ (~$6,94 mlr $) ASML DUV lithography scanner alımı (Reuters/Bloomberg; 2 yıl, 2028 sonuna teslim, ödemeler teslimde). Amaç HBM/DRAM kapasite, Yongin lead time. 27 Ara HBM4E 8-High production start (samples/qualification, full volume teyitsiz) duruyor.",
      esik: "ASML IR teyidi veya volume/qualification",
      kaynak: "SK IR/Reuters"
    },
    {
      ad: "Nvidia Müşteri Ofseti",
      deger: "TPU ofset + imzasız yasa",
      durum: "izleme",
      detay: "Google TPU 2027 hacim eşleşmesi + Meta Crux kiralama (Reuters 29 Ara). Export Controls Modernization Act imzasız; 31 Ara rapor 1 Oca yürürlük diyor.",
      esik: "Commerce lisans kuralı veya uygulama",
      kaynak: "Reuters"
    },
    {
      ad: "Amazon Nükleer PPA",
      deger: "20y ~1,9 GW",
      durum: "izleme",
      detay: "21-22 Ara: Beaver Valley mevcut kapasite 20y PPA + 960 MW SMR fizibilite. 31 Ara: yeni imzalı PPA yok.",
      esik: "FID veya ramp",
      kaynak: "Vistra PR/8-K"
    },
    {
      ad: "USD/TRY",
      deger: "~51,6",
      durum: "normal",
      detay: "TCMB 31.12.2026: alış 51,5993 / satış 51,6922. Önceki kart 29.12.2026: alış 51,5831 / satış 51,6761.",
      kaynak: "TCMB"
    }
  ]
};
