// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-10",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı (9 Ara 37 uptick, 7d ~13) + Nvidia 10-Q dosyalandı ama controls not effective. 10Y ~%4,95–5,01 izlemede; VIX ~20,73 izlemede. SP500 önceki rekor altı. Fed 25 bp artırım.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,18 / 10Y %4,95–5,01",
      durum: "izleme",
      puanli: true,
      detay: "9–10 Ara 10Y ~%4,95–5,01. Seviye %5,00 bandı civarında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~20,73",
      durum: "izleme",
      puanli: true,
      detay: "9 Ara kapanış ~20,73. ≥20 izleme eşiğinin üstünde.",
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
      deger: "~90 $",
      durum: "normal",
      puanli: true,
      detay: "Band ~90 $. 100 $ alarm eşiği altında.",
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
      detay: "9 Ara 37 (ayın en yüksek), 7-gün ort. ~13,1 (~%15 normal). Restricted. 10 Ara sabah 0.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Uyum / İzleme",
      deger: "dosyalandı ama zayıflık",
      durum: "izleme",
      detay: "9 Ara 10-Q dosyalandı (sayılar aynı). Controls not effective, SEC/DOJ/Commerce soruşturmaları açık, potansiyel material fine. Huang $1 maaş.",
      esik: "fine veya restatement",
      kaynak: "SEC EDGAR"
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
      detay: "7 Ara 8-K’ler: birleşme görüşmesi sonlandı, komiteler dağıldı. Fiyat anlaşması yok.",
      esik: "yeniden açılma veya durma",
      kaynak: "WSJ / FT"
    }
  ]
};
