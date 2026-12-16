// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-16",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (15 Ara 6 geçiş / 16 sabah 0, 7d ~11,4) + Tesla AB Assisted Driving onayı (Reuters 15 Ara) + SpaceX Suriye Starlink lisansı (Reuters 15 Ara). 10Y ~%4,84 izlemede; VIX ~25,4 izlemede. SP500 önceki rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "10Y ~%4,84",
      durum: "izleme",
      puanli: true,
      detay: "15–16 Ara 10Y ~%4,84. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~25,4",
      durum: "izleme",
      puanli: true,
      detay: "15–16 Ara ~25,4. ≥20 izleme eşiğinin üstünde, 30 alarm altında.",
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
      deger: "~105",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.700 $",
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
      deger: "15:6 / 16 sabah 0",
      durum: "izleme",
      detay: "15 Ara 6 geçiş, 16 sabah 0, 7-gün ort. ~11,4 (baseline ~85’in ~%13’ü). Restricted.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Tesla AB Onayı",
      deger: "Assisted Driving hands-free",
      durum: "izleme",
      detay: "15 Ara Reuters: AB üye devletleri Assisted Driving (hands-free) sistemini AB genelinde onayladı; Hollanda RDW yetkisi bloğa genişliyor, rollout Komisyon yayını sonrası.",
      esik: "Komisyon yayını",
      kaynak: "Reuters"
    },
    {
      ad: "SpaceX Suriye Starlink",
      deger: "ülke geneli lisans",
      durum: "izleme",
      detay: "15 Ara Reuters: Suriye ülke genelinde Starlink lisansı (iletişim bakanı huzurunda imza).",
      esik: "ticari lansman",
      kaynak: "Reuters"
    }
  ]
};
