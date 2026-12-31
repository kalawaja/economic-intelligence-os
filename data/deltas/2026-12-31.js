window.DELTAS.push({
  tarih: "2026-12-31",
  rapor: "raporlar/gunluk/2026-12-31.html",
  etkiler: [
    { sirket: "sirket:asml", yon: "pozitif", gerekce: "SK Hynix €6,53 mlr $ DUV lithography scanner taahhüdü (Reuters/Bloomberg 30 Ara, 2028’e teslim); bellek kapasite ekipmanı sermayesi ASML’ye kilitleniyor." },
    { sirket: "sirket:micron", yon: "negatif", gerekce: "Rakip SK Hynix ASML DUV siparişiyle HBM/DRAM kapasite genişletme taahhüdü; arz ofseti ve rekabet baskısı artıyor (Micron 2027 HBM sold-out bağlamı)." }
  ],
  iliskiler: [
    { kaynak: "sirket:asml", hedef: "sirket:micron", tur: "rekabet", aciklama: "SK Hynix (HBM lideri) ASML DUV kapasite taahhüdü Micron arz konumunu sıkıştırıyor." }
  ],
  sermaye: [
    { hedef: "sirket:asml", tip: "capex", aciklama: "SK Hynix €6,53 mlr $ (~$6,94 mlr $) DUV lithography scanner alım taahhüdü (Reuters/Bloomberg 30 Ara; teslim bazlı, 2028; kapanış değil)." }
  ]
});
