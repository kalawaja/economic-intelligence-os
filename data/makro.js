// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-03",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı + Nvidia Senato uyum derinleşmesi + Terafab ASML kayması. 10Y ~%5,08 izlemede; VIX ~18,4 normal. SP500 önceki rekor altı.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,20 / 10Y %5,08",
      durum: "izleme",
      puanli: true,
      detay: "2 Ara kapanış 10Y ~%5,08. Seviye %5,00 bandının üstünde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "18,4",
      durum: "normal",
      puanli: true,
      detay: "2 Ara kapanış ~18,4. ≥20 izleme eşiğinin altında.",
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
      deger: "~92-95 $",
      durum: "normal",
      puanli: true,
      detay: "Band ~92-95 $. 100 $ alarm eşiği altında.",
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
      detay: "2 Ara ~9-10, 3 Ara sabah 0. 7-gün ort. ~6,6 (~%8 normal). Kısıt devam ediyor.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Uyum / İzleme",
      deger: "Senato kamu oturumu",
      durum: "izleme",
      detay: "Huang hazırlanan açıklamada Megaspeed'i araştıracağını söyledi; Teter çelişkisi; Rubio işbirliği. Kongre devam.",
      esik: "kongre veya BIS teyidi",
      kaynak: "CBS / Reuters"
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
      detay: "WSJ devam: all-stock, yıl sonu mümkün. İmza yok. Terafab kayması.",
      esik: "oran veya imza",
      kaynak: "WSJ"
    }
  ]
};
