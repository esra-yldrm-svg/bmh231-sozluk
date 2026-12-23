# BMH231 Kavram Sözlüğü

BMH231 Web Programlama dersinde gördüğümüz kavramları kendi cümlelerimle yazdığım bir sözlük sitesi. Ödev 4'te sayfanın sadece HTML ve CSS kısmı vardı. Finalde kartları elle yazmayı bıraktım, artık `kavramlar.json`'dan JavaScript ile geliyorlar. Arama kutusu ve hafta düğmeleri de çalışıyor.

## Site Adresi

https://esra-yldrm-svg.github.io/bmh231-sozluk/

## Kullandıklarım

- HTML (semantik etiketler)
- CSS (Flexbox, Grid, telefon görünümü, koyu tema)
- JavaScript (DOM, olaylar, fetch, async/await)
- JSON
- Git, GitHub ve GitHub Pages

## Sayfada Neler Var

- Kavramlar `kavramlar.json`'dan `fetch` ile geliyor. Gelene kadar "Kavramlar yükleniyor..." yazıyor, hata olursa kırmızı bir mesaj çıkıyor.
- Kartları `createElement` ve `textContent` ile oluşturdum, `index.html`'de elle yazılmış kart kalmadı.
- Arama kutusuna yazdıkça liste daralıyor. Hem terimde hem tanımda arıyor, "İ" ile "i" de eşleşiyor.
- Hafta düğmeleri json'daki haftalardan oluşuyor, seçili olan mavi görünüyor. Aramayla birlikte de çalışıyor.
- Listenin üstünde kaç kavram gösterildiği yazıyor, bir şey bulunamazsa "Aramanıza uygun kavram yok." çıkıyor.
- Ek özellik olarak tema düğmesi ekledim, açık ve koyu tema arasında geçiş yapıyor (`classList.toggle`).

## Dosyalar

| Dosya | Ne işe yarıyor |
|-------|----------------|
| `index.html` | Sayfa iskeleti (kartlar artık burada değil) |
| `stil.css` | Sayfanın görünüşü ve koyu tema |
| `betik.js` | Veri çekme, kartları çizme, arama, hafta süzgeci, tema |
| `kavramlar.json` | 33 kavram (id, terim, ingilizce, hafta, tanim, ornek) |
| `README.md` | Bu dosya |

## Bilgisayarda Açmak İçin

```
git clone https://github.com/esra-yldrm-svg/bmh231-sozluk.git
```

`index.html`'e çift tıklayınca `fetch` çalışmıyor. VS Code'da **Live Server** ile açmak ya da doğrudan site adresinden girmek gerekiyor.

## Geliştirici

**Ad Soyad:** Esra Yıldırım

**Öğrenci Numarası:** 16008125057
