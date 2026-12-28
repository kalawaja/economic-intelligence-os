// Makro Kriz İzleme — günlük okuma. Her koşuda yeni değerlerle üretilir.
// Şema: gostergeler[].durum = "normal" | "izleme" | "alarm"
// Puan: izleme=1, alarm=2; puanli:false kartlar termometreye sayılmaz.
window.MAKRO = {
  tarih: "2026-12-28",
  puan: 4,
  azami: 18,
  seviye: "YÜKSELMİŞ",
  ozet: "Termometre 4/18 YÜKSELMİŞ — termometre alarmı yok. Saha: Hürmüz restricted (26:9 / 27:8, 7d ~8) + SK Hynix HBM4E 8-High production start. 10Y ~%5,02 izlemede; VIX ~14,8 normal. SP500 rekor altı. Fed artırım sonrası.",
  gostergeler: [
    {
      id: "getiri-egrisi",
      ad: "Getiri Eğrisi (10Y−2Y)",
      deger: "~+0,17 / 10Y %5,02",
      durum: "izleme",
      puanli: true,
      detay: "28 Ara 10Y ~%5,02. Seviye %5,00 bandı üzerinde.",
      esik: "< +0,50 izleme · < 0 alarm",
      kaynak: "MarketWatch TNX / H.15"
    },
    {
      id: "vix",
      ad: "VIX (Oynaklık)",
      deger: "~14,82",
      durum: "normal",
      puanli: true,
      detay: "Son kapanış ~14,82. ≥20 izleme eşiğinin altında, 30 alarm altında.",
      esik: "≥ 20 izleme · ≥ 30 alarm",
      kaynak: "Cboe VIX"
    },
    {
      id: "sp500",
      ad: "S&P 500 Düzeltme",
      deger: "rekor altı",
      durum: "izleme",
      puanli: true,
      detay: "Rekor altı, düzeltme eşiğinin (%10) dışında.",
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
      deger: "~93 $",
      durum: "normal",
      puanli: true,
      detay: "28 Ara band ~93 $. 100 $ alarm eşiği altında.",
      esik: "> 100 $ izleme/alarm",
      kaynak: "ICE Brent"
    },
    {
      id: "dxy",
      ad: "Dolar Endeksi (DXY)",
      deger: "~106",
      durum: "normal",
      puanli: true,
      detay: "Stabil bant.",
      esik: "> 105 izleme",
      kaynak: "ICE"
    },
    {
      id: "altin",
      ad: "Altın",
      deger: "~3.646 $",
      durum: "normal",
      puanli: true,
      detay: "Stabil.",
      esik: "sert hareket izleme",
      kaynak: "COMEX"
    },
    {
      id: "bitcoin",
      ad: "Bitcoin",
      deger: "~49.000 $",
      durum: "normal",
      puanli: true,
      detay: "Band.",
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
      detay: "26 Ara 9 geçiş, 27 Ara 8 (7d ~8, ~%9 normal). Restricted.",
      esik: "50+ gemi normal",
      kaynak: "hormuz.now"
    },
    {
      ad: "SK Hynix HBM4E",
      deger: "8-High production start",
      durum: "izleme",
      detay: "27 Ara mass production start (samples/qualification). Specs: 32GB, >16 Gbps, >4.1 TB/s.",
      esik: "volume veya qualification teyidi",
      kaynak: "SK IR/Reuters"
    },
    {
      ad: "Nvidia Kredi / Model",
      deger: "AA- + rental",
      durum: "izleme",
      detay: "S&P AA→AA-. Trump imza taahhüdü ile ihracat kontrolü netleşme bekliyor.",
      esik: "imza veya daha fazla not",
      kaynak: "Reuters"
    },
    {
      ad: "Amazon Nükleer PPA",
      deger: "20y ~1,9 GW",
      durum: "izleme",
      detay: "21-22 Ara: Beaver Valley mevcut kapasite 20y PPA + 960 MW SMR fizibilite.",
      esik: "FID veya ramp",
      kaynak: "Vistra PR/8-K"
    }
  ]
};
