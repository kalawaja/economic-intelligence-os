// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-07",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı + Nvidia iç kontrol ofseti (material weakness + 10-Q gecikmesi). 10Y ~%5,02 izlemede; VIX ~21,67 izlemede. SP500 önceki rekor altı.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,20 / 10Y %5,02",
      durum: "izleme",
      puanli: true,
      detay: "4–6 Ara kapanış 10Y ~%5,02. Seviye %5,00 bandının üstünde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "21,67",
      durum: "izleme",
      puanli: true,
      detay: "4 Ara kapanış ~21,67. ≥20 izleme eşiğinin üstünde.",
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
      detay: "5 Ara 5, 6 Ara 5, 7 Ara so far 4. 7-gün ort. 7,1 (~%8 normal). Kısıt devam ediyor.",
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
      deger: "birleşme görüşmesi",
      durum: "izleme",
      detay: "Önceki ilerleme, imza yok. Terafab kayması.",
      esik: "oran veya imza",
      kaynak: "WSJ / FT"
    }
  ]
};
