// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-08",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı + Nvidia iç kontrol ofseti (10-Q deadline 9 Ara) + SpaceX-Tesla birleşme durması. 10Y ~%5,01 izlemede; VIX 23,26 izlemede. SP500 önceki rekor altı.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,20 / 10Y %5,01",
      durum: "izleme",
      puanli: true,
      detay: "7 Ara kapanış 10Y ~%5,01. Seviye %5,00 bandının üstünde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "23,26",
      durum: "izleme",
      puanli: true,
      detay: "7 Ara kapanış 23,26. ≥20 izleme eşiğinin üstünde.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "~%8 rekor altı",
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
      deger: "~91-92 $",
      durum: "normal",
      puanli: true,
      detay: "Band ~91-92 $. 100 $ alarm eşiği altında.",
      esik: "> 100 $ izleme/alarm",
      kaynak: "ICE Brent"
    },
    {
      id: "dxy",
      ad: "Dolar Endeksi (DXY)",
      deger: "~104,9",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.790 $",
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
      deger: "düşük",
      durum: "izleme",
      detay: "7 Ara 12, 8 Ara so far 0. 7-gün ort. ~7,7 (~%9 normal). Kısıt devam ediyor.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Uyum / İzleme",
      deger: "iç kontrol ofseti",
      durum: "izleme",
      detay: "4 Ara NT 10-Q; material weaknesses (related-party, tone at the top). Deadline 9 Ara. Kurul soruşturması devam.",
      esik: "10-Q veya restatement",
      kaynak: "SEC / edgarstat"
    },
    {
      ad: "Terafab ASML",
      deger: "EUV kayması",
      durum: "izleme",
      detay: "SpaceX-Tesla Terafab ASML EUV teslimi erken 2027'ye kaydı.",
      esik: "teslim teyidi",
      kaynak: "The Information"
    },
    {
      ad: "SpaceX-Tesla",
      deger: "birleşme durdu",
      durum: "izleme",
      detay: "7 Ara 8-K’ler: birleşme görüşmesi sonlandı, komiteler dağıldı. Fiyat anlaşması yok.",
      esik: "yeniden açılma veya durma",
      kaynak: "SpaceX IR / TechSpot"
    }
  ]
};
