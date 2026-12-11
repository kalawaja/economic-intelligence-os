// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-11",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı (10 Ara 4 / 11 sabah 0-3, 7d ~13) + Nvidia Huang kapalı oturum (özür + sapma teyidi) + SpaceX Arizona zoning. 10Y ~%4,93 izlemede; VIX ~26,23 izlemede. SP500 önceki rekor altı. Fed 25 bp artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,15 / 10Y %4,93",
      durum: "izleme",
      puanli: true,
      detay: "10–11 Ara 10Y ~%4,93. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~26,23",
      durum: "izleme",
      puanli: true,
      detay: "10 Ara kapanış ~26,23. ≥20 izleme eşiğinin üstünde, 30 alarm altında.",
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
      deger: "düşük",
      durum: "izleme",
      detay: "10 Ara 4, 11 Ara sabah 0-3, 7-gün ort. ~12,7-12,9 (~%15 normal). Restricted.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Uyum / İzleme",
      deger: "kapalı oturum baskısı",
      durum: "izleme",
      detay: "10 Ara House Intel kapalı oturum: Huang özür + sapma teyidi, cihazlar incelenmedi. 10-Q controls not effective sürüyor.",
      esik: "fine veya restatement",
      kaynak: "CNN / Wired / SEC EDGAR"
    },
    {
      ad: "SpaceX Arizona",
      deger: "zoning onayı",
      durum: "izleme",
      detay: "10 Ara Cochise County Colossus 3 ($50 mlr $, 6 GW) zoning onayı. Board of Supervisors bekliyor.",
      esik: "tam izin",
      kaynak: "Bloomberg / Reuters"
    },
    {
      ad: "Nscale Monarch",
      deger: "finansman pause",
      durum: "izleme",
      detay: "Nvidia-backed Nscale Monarch (Anthropic $45 mlr $) inşaatı finansman gecikmesiyle pause (Q1 2027).",
      esik: "finansman kapanışı",
      kaynak: "Reuters / FT"
    }
  ]
};
