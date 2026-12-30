# Ajan kuralları

## data/manifest.js yalnız eklenir

`data/manifest.js` baştan yazılmaz. Liste bellekten, eski sohbetten, `/tmp`
kopyasından veya takvimden üretilmez. `PLACEHOLDER_MANIFEST`, `$(cat ...)`,
`window.MANIFEST` yazılmaz.

Rapor ajanı depodaki güncel dosyayı göremiyorsa manifest içeriği üretmez.
Yalnızca eklenecek uzantısız id'yi söyler. Eklemeyi klonun olduğu makine yapar:

    node arac/manifest-ekle.js YYYY-AA-GG

Betik `window.DELTA_FILES` sonuna tek satır ekler. Var olan satır silinmez,
sırası değişmez.

Commit öncesi (ve kanca, kuruluysa):

    node arac/manifest-kontrol.js

Önceki bir id eksikse, sırası bozulduysa, JS ayrışmıyorsa veya id'nin
`data/deltas/<id>.js` dosyası yoksa komut 1 ile çıkar. İstisna: tabanda
delta dosyası hiç bulunmayan boş referans düşürülebilir. Taban manifest
disk ile uyumsuzsa ekleme kıyası atlanır; aday yine diskteki dosyalarla
örtüşmek zorundadır. Kanca kurulumu:

    git config core.hooksPath .githooks

Yayınlanan site `data/manifest.js` içeriğine güvenmez. Vercel derlemesi
`node arac/manifest-uret.js` çalıştırır ve listeyi `data/deltas/` içindeki
dosyalardan kurar. `main`'e düşen bozuk manifest GitHub Action
`manifest-onar` ile aynı betikle onarılır. Elle onarım:

    node arac/manifest-uret.js

`durum-notu.md` commit edilmez. `git add -A` kullanılmaz.
