// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-01",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı + Nvidia uyum + Amazon silikon test + SpaceX-Tesla görüşme. 10Y ~%4,92 izlemede; VIX 21,96 izlemede. SP500 önceki rekor altı.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,16 / 10Y %4,92",
      durum: "izleme",
      puanli: true,
      detay: "30 Kas kapanış 10Y ~%4,92. Seviye %5,00 bandının altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "21,96",
      durum: "izleme",
      puanli: true,
      detay: "30 Kas kapanış 21,96. ≥20 izleme, ≥30 alarm altında.",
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
      deger: "~103,7",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.590 $",
      durum: "normal",
      puanli: true,
      detay: "Önceki band.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~60.000 $",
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
      detay: "30 Kas 9, 1 Ara sabah 0. 7-gün ort. ~5,7. Kısıt devam ediyor.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Uyum / İzleme",
      deger: "Fleet Intelligence + yeni roller",
      durum: "izleme",
      detay: "30 Kas Reuters: non-US neocloud’lara Fleet Intelligence zorunlu, yeni CCO/CSO/VP Huang’a rapor. Kongre bu hafta.",
      esik: "kongre veya BIS teyidi",
      kaynak: "Reuters"
    },
    {
      ad: "Amazon Silikon",
      deger: "Trainium dış test",
      durum: "izleme",
      detay: "AWS dışı test teyidi, geç 2027 hedef duruyor (re:Invent).",
      esik: "sevkiyat teyidi",
      kaynak: "Network World / Bloomberg"
    },
    {
      ad: "SpaceX-Tesla",
      deger: "birleşme görüşmesi",
      durum: "izleme",
      detay: "WSJ 29-30 Kas: all-stock, yıl sonu mümkün. İmza yok.",
      esik: "oran veya imza",
      kaynak: "WSJ"
    }
  ]
};
