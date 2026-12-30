# Günlük Akış — raporu haritaya işleme talimatı

Bu dosya iki şey içerir: (1) Claude projesinin talimatlarına (ana prompt)
yapıştırılacak blok, (2) push ritüeli, (3) rapor HTML şablonu.

## 1) Proje talimatına yapıştırılacak blok

---

### Ağ Haritası güncelleme kuralı

Her günlük rapor yazıldığında, aynı yanıt içinde raporun ağ haritası
deltasını da üret:

1. Repo'daki `data/schema.md` şemasına birebir uyan
   `data/deltas/YYYY-AA-GG.js` dosyasını oluştur. İçine yalnızca o raporda
   geçenleri koy: yeni şirket/sektör/tema düğümleri, şirketler arası
   ilişkiler (yatırım, satın alma, tedarik, PPA, ortaklık, rekabet), her
   ilgili şirket için etki kaydı (`pozitif`/`negatif`/`notr` + rapora dayanan
   tek cümle gerekçe + varsa tema) ve sermaye olayları (capex, M&A,
   finansman, içeriden alım).
   Zorunlu alan adları ve değerler:
   - etki kaydı şirket alanı `sirket` olmalı (`id` yazma)
   - `yon` yalnızca `pozitif`, `negatif` veya `notr` (`kisit`, `iliski`,
     `izleme`, `nötr` yazma)
   - `tema` varsa `tema:` önekli mevcut düğüm id'si olmalı; yeni konu
     geçiyorsa önce `tur: "tema"` düğümünü tanımla
   - sermaye kaydı `hedef` + `tip` kullanır (`sirket`/`id`/`tur` yazma);
     `tip` yalnızca `capex` / `ma` / `finansman` / `insider`
   - etki veya sermaye yazılan şirket düğümü haritada yoksa önce düğümü ekle
   - makro gösterge (`makro:vix` gibi) etki kaydı değildir
2. Kimlik tutarlılığı için önce `data/deltas/` içindeki son dosyalara bak;
   var olan varlıklar için aynı id'yi kullan (`sirket:sk-hynix` gibi), yeni
   varlıklara aynı kurala uygun yeni id ver.
3. `data/manifest.js` dosyasını SEN ÜRETME ve baştan yazma. Depo gizli olduğu
   için bellekten, eski sohbetten, `/tmp/report_files/manifest.js` çıktısından
   veya `PLACEHOLDER_MANIFEST` / `window.MANIFEST` yedeğinden yazılan tam liste
   eski girdileri siler. Yapılacak tek şey, eklenecek uzantısız id'yi söylemek
   (`YYYY-AA-GG` veya `YYYY-AA-GG-ek`). Dosyanın kendisini yanıtına koyma.
   Yayın yine de `data/deltas/` dosyalarından kurulur (`manifest-uret.js`);
   bu, bozuk yazımı meşru kılmaz.
4. Raporu iki biçimde kaydet: `raporlar/gunluk/YYYY-AA-GG.md` (kanonik metin)
   ve `raporlar/gunluk/YYYY-AA-GG.html` (okunabilir ikiz —
   `docs/gunluk-akis.md` içindeki şablona markdown aynen gömülür; şablondaki
   `{md}` yerine rapor metni, `{on}` yerine `../..` yazılır). HTML ikizi
   atlanmaz. Kısayol: `python3 arac/rapor-html.py raporlar/gunluk/YYYY-AA-GG.md`.
   Şablondaki marked yolu `{on}/assets/vendor/marked.min.js` kalır
   (günlük klasörde `../../assets/vendor/marked.min.js`).
5. Kullanıcıya push edilecek dosyaları ver: delta + .md + .html. Manifest
   için yalnızca id'yi ver; eklemeyi klondaki betik yapar.
6. Push öncesi `node arac/dogrula.js` çalıştır; HATA varsa düzeltmeden
   gönderme.

Etki kayıtları spekülasyon içermez; yalnızca rapordaki bilgiye dayanır.
Delta dosyaları ve manifest geçmişe dönük değiştirilmez, yalnızca eklenir.

---

## 2) Push ritüeli (her rapor sonrası)

Claude delta, .md ve .html dosyalarını ve eklenecek manifest id'sini
verdikten sonra, bunları yerel klasördeki aynı yerlere koy ve:

    cd ~/Desktop/economic-intelligence-os
    git config core.hooksPath .githooks
    node arac/manifest-ekle.js YYYY-AA-GG
    node arac/manifest-kontrol.js
    node arac/dogrula.js
    git add raporlar/gunluk/YYYY-AA-GG.md raporlar/gunluk/YYYY-AA-GG.html \
            data/deltas/YYYY-AA-GG.js data/manifest.js data/makro.js
    git commit -m "rapor: YYYY-AA-GG"
    git push

`git add -A` kullanılmaz (`durum-notu.md` ve yanlışlıkla üretilmiş bir
manifest kopyası commit'e girer). Manifest satırını elle eklemek gerekirse
yalnızca `window.DELTA_FILES` kapanışından hemen önce tek satır konur; diğer
satırlar ve sıra durur.

`node arac/manifest-kontrol.js` zorunludur: önceki id eksikse, sıra
bozulduysa veya delta dosyası yoksa çıkar ve commit kancası da aynı kontrolü
yapar. Taban zaten bozuksa kıyas atlanır; listedeki her id'nin dosyası
olmalı ve diskteki her dosya listede durmalıdır. `node arac/dogrula.js` de
zorunludur: çıkış kodu 0 olmalı. Sık hatalar: etki alanında `id` yerine
`sirket`, izin verilmeyen `yon`, eksik `.html` ikizi, `tema:` öneksiz konu,
sermayede `hedef`/`tip` yerine başka alan adları.

Vercel her dağıtımda (`create_deployment` ile seçilen git sha dahil)
`node arac/manifest-uret.js` çalıştırır; yayınlanan `data/manifest.js`
o sha'daki `data/deltas/` dosyalarından yazılır. Çıktı yolları aynı kalır.
`main`'e bozuk liste düşerse `manifest-onar` Action aynı betikle onarıp
commit eder.

1-2 dakika içinde GitHub Pages sitesi de güncellenir; yerelde `index.html`
zaten anında günceldir.

## 3) Rapor HTML şablonu

`{on}` = kökten göreli önek (günlük ve modül klasörleri için `../..`),
`{md}` = raporun markdown metni aynen (içinde `</script` geçerse
`<\/script` yapılır). Bilgisayar erişimi olan oturumlar kısayol olarak
`python3 arac/rapor-html.py raporlar/gunluk/YYYY-AA-GG.md` çalıştırabilir.

```html
<!doctype html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rapor — Ağ Haritası</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Fragment+Mono&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{on}/assets/rapor.css" />
</head>
<body>
  <nav class="rapor-ust"><a href="{on}/index.html">← Ağ Haritası</a></nav>
  <article id="rapor"></article>
  <script type="text/markdown" id="icerik">
{md}
  </script>
  <script src="{on}/assets/vendor/marked.min.js"></script>
  <script src="{on}/assets/rapor-goruntule.js"></script>
</body>
</html>
```
