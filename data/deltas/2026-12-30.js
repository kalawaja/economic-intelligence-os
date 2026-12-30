DELTAS.push({
  tarih: "2026-12-30",
  rapor: "raporlar/gunluk/2026-12-30.html",
  etkiler: [
    { id: "sirket:nvidia", yon: "kisit", gerekce: "Müşteri diversifikasyonu (Google TPU 2027 hacim eşleşmesi + Meta Crux kiralama) + Export Controls Modernization Act imzasız yasalaşma yolu; AI çip talebi ofsete kayıyor, ihracat lisansı sıkılaşması sürüyor." },
    { id: "sirket:asml", yon: "kisit", gerekce: "Aynı yasa ekipman ihracat kontrollerini güçlendiriyor; MATCH baskısı artıyor." },
    { id: "sirket:micron", yon: "kisit", gerekce: "Nvidia/Google TPU ofseti HBM talebini diversifiye ediyor; SK Hynix HBM4E samples devam, rekabet baskısı." },
    { id: "sirket:alphabet", yon: "pozitif", gerekce: "Google TPU 2027 üretim hacmi Nvidia’yı eşleştirmeyi bekliyor; müşteri ofseti kendi silikonuna kayıyor." },
    { id: "sirket:meta", yon: "pozitif", gerekce: "Crux AI (Google/Blackstone) 2027 TPU kapasitesinin büyük kısmını kiralıyor; Nvidia bağımlılığı azalıyor." }
  ],
  iliskiler: [
    { kaynak: "sirket:alphabet", hedef: "sirket:nvidia", tip: "rekabet", gerekce: "TPU volume eşleşmesi ile AI çip talebi ofseti." },
    { kaynak: "sirket:meta", hedef: "sirket:alphabet", tip: "talep", gerekce: "Crux AI TPU kiralama ile ofset ilişkisi." }
  ],
  sermaye: []
});
