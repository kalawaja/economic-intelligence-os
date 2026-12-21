// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-21",
  puan: 5,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 5/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (19:9 / 20:8 / 21 sabah 0) + Nvidia Sheba sağlık AI lab + Siemens Energy Mısır servis. 10Y ~%4,98-4,99 izlemede; VIX ~17-20 izlemede. SP500 önceki rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,18 / 10Y %4,98-4,99",
      durum: "izleme",
      puanli: true,
      detay: "21 Ara civarı 10Y ~%4,98-4,99. Seviye %5,00 bandı altında.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~17-20",
      durum: "izleme",
      puanli: true,
      detay: "21 Ara civarı ~17-20. ≥20 izleme eşiğinin üstünde veya yakın, 30 alarm altında.",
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
      deger: "~105-106",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.680 $",
      durum: "normal",
      puanli: true,
      detay: "Önceki band.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~46.000 $",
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
      deger: "düşük restricted",
      durum: "izleme",
      detay: "19 Ara 9, 20 Ara 8 geçiş, 21 sabah 0 (7d 9,1, ~%11 normal). Restricted.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "Nvidia Sheba",
      deger: "sağlık AI lab Sderot",
      durum: "izleme",
      detay: "20 Ara: ~$21 mn kamu hibesi, Nvidia compute + modeller, ~10 bin kişi kohort.",
      esik: "altyapı teslimi",
      kaynak: "Reuters"
    },
    {
      ad: "Siemens Energy Mısır",
      deger: "€2,7 mlr $ servis",
      durum: "izleme",
      detay: "18-21 Ara: üç santral (14,4 GW) için 12 yıl bakım sözleşmesi.",
      esik: "kapsam teyidi",
      kaynak: "IR/haber"
    },
    {
      ad: "Nvidia İhracat / Çin",
      deger: "iç uyum, yeni kural yok",
      durum: "izleme",
      detay: "19 Ara Trump: Lutnick-Bessent anlaşmazlık 'düzeltildi'. Model teklifi sürüyor.",
      esik: "resmi teyit veya ofset",
      kaynak: "Reuters"
    }
  ]
};
