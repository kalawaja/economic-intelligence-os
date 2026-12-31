DELTAS.push({
  tarih: "2026-12-31",
  rapor: "raporlar/gunluk/2026-12-31.html",
  etkiler: [
    { id: "sirket:asml", yon: "pozitif", gerekce: "SK Hynix €6,53 mlr $ DUV lithography scanner taahhüdü (Reuters/Bloomberg 30 Ara, 2028’e teslim); bellek kapasite ekipmanı sermayesi ASML’ye kilitleniyor." },
    { id: "sirket:micron", yon: "kisit", gerekce: "Rakip SK Hynix ASML DUV siparişiyle HBM/DRAM kapasite genişletme taahhüdü; arz ofseti ve rekabet baskısı artıyor (Micron 2027 HBM sold-out bağlamı)." }
  ],
  iliskiler: [
    { kaynak: "sirket:asml", hedef: "sirket:micron", tip: "rekabet", gerekce: "SK Hynix (HBM lideri) ASML DUV kapasite taahhüdü Micron arz konumunu sıkıştırıyor." }
  ],
  sermaye: [
    { id: "sirket:asml", tip: "siparis", miktar: "€6,53 mlr $", gerekce: "SK Hynix DUV scanner alım taahhüdü (teslim bazlı, 2028)." }
  ]
});
