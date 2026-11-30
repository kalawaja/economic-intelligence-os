// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-11-30",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz kısıtı + Amazon silikon ofseti + Nvidia ihracat. 10Y ~%4,94 izlemede; VIX ~23,8 izlemede. SP500 önceki rekor altı.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,16 / 10Y %4,94",
      durum: "izleme",
      puanli: true,
      detay: "27 Kas kapanış 10Y ~%4,94. Seviye %5,00 bandının altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~23,8",
      durum: "izleme",
      puanli: true,
      detay: "27 Kas kapanış ~23,8. ≥20 izleme, ≥30 alarm altında.",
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
      detay: "28 Kas 5, 29 Kas 3, 30 sabah 1. Kısıt devam ediyor.",
      esik: "20+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Amazon Silikon",
      deger: "Trainium dış satış planı",
      durum: "izleme",
      detay: "29 Kas Bloomberg: multibillion-dollar franchise, Bezos 4. pillar.",
      esik: "IR/sevkiyat teyidi",
      kaynak: "Bloomberg"
    },
    {
      ad: "Nvidia Yönetişim / İhracat",
      deger: "SE Asya durdurma + kongre",
      durum: "izleme",
      detay: "SE Asya sunucu sevkiyat durdurması önceki. Huang kongre sorgusu bu hafta. S&P CreditWatch önceki.",
      esik: "not indirimi veya lisans teyidi",
      kaynak: "Reuters / FT / S&P"
    },
    {
      ad: "SpaceX GPU Borcu",
      deger: "önceki pencerede fiyatlandı",
      durum: "normal",
      detay: "~$32-44 mlr $, off-BS. Emilim ölçülmedi.",
      esik: "kilit emilim teyidi",
      kaynak: "önceki rapor"
    }
  ]
};
