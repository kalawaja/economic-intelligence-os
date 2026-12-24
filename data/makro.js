// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-24",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (23:6-8 / 24:0) + SpaceX ~$250 mlr $ Nvidia sipariş iddiası. 10Y ~%4,98-5,01 izlemede; VIX ~17 normal. SP500 ~%6-8 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,18 / 10Y %4,98-4,99",
      durum: "izleme",
      puanli: true,
      detay: "22 Ara civarı 10Y ~%4,98-4,99. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~17",
      durum: "normal",
      puanli: true,
      detay: "23 Ara civarı ~17. ≥20 izleme eşiğinin altında, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "~%6-8 rekor altı",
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
    }
  ]
};
