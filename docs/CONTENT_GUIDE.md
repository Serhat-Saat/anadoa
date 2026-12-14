# Anadoa – Haftalık İçerik Rehberi

Bu rehber, anadoa.com için her hafta yazılan **2 blog + 2 tarif** sayfasının nasıl üretileceğini anlatır.
Haftalık otomatik görev (Claude) ve elle içerik ekleyen herkes bu kurallara uyar.

## 1. Sitenin amacı

anadoa.com bir **besleyici sitedir**: Google'dan ve AI aramalarından bilgi arayan insanları çeker ve
**anadoanaturhaus.com** mağazasına yönlendirir.

- anadoa.com **bilgi aramalarını** hedefler: "Was ist …", "… auf Deutsch", "Anwendung", "Zubereitung", "Rezept".
- "kaufen" aramaları mağazanın işidir. Yeni sayfaların başlığında **"kaufen" kullanılmaz**.
- Her sayfada mağazaya en az bir bağlam içi link ve bir ana buton vardır. Amazon yalnızca ikincil butondur.
- En iyi çalışan içerik türleri (Search Console): **tarifler** (tarif galerisi) ve **Türkçe–Almanca isim** aramaları.

## 2. Haftalık akış

1. `docs/content-plan.md` dosyasında işaretlenmemiş ilk **2 blog** ve ilk **2 tarif** konusunu seç.
   Aynı konuda sayfa varsa (`ls *.html`) atla ve bir sonrakini al.
2. Her konu için gerekirse kısa bir web araştırması yap (Almanca kaynaklar, gerçek bilgiler). Uydurma rakam, çalışma veya alıntı yok.
3. Şablonu kopyala, içeriği yaz (bölüm 4 ve 5).
4. Görseli hazırla (bölüm 7).
5. İlgili dosyaları güncelle (bölüm 8).
6. Komutları çalıştır:
   ```
   npm install --silent && npm run -s build:css && rm -rf node_modules
   python3 tools/prerender.py
   python3 tools/gen_llms.py
   python3 tools/check.py yeni-1.html yeni-2.html yeni-3.html yeni-4.html
   ```
   `check.py` hata verirse düzelt, tekrar çalıştır. Hata kalmadan PR açma.
7. Sayfaları headless Chrome ile aç (`python3 -m http.server` + Playwright), konsol hatası ve kırık görsel olmadığını kontrol et, bir ekran görüntüsüne bak.
8. `content-plan.md` içinde kutuları işaretle, "Yayınlananlar" bölümüne ekle.
9. Branch `content/YYYY-MM-DD` aç, commit et, push et ve **PR aç** (merge etme). PR açıklaması bölüm 9'daki gibi.

## 3. Dosya adları ve URL

- Blog: `konu-anahtar-kelime.html` (küçük harf, Almanca, umlaut yerine ae/oe/ue/ss). Örnek: `aleppo-seife-oder-lorbeerseife.html`
- Tarif: `rezept-gericht-name.html`. Örnek: `rezept-muhammara-granatapfelsirup.html`

## 4. Şablonlar

Yeni sayfa her zaman mevcut bir sayfanın **kopyası** olarak başlar; yapı, CSS ve scriptler korunur.

| Tür | Şablon | Not |
|---|---|---|
| Blog | `gilaburu-saft-wirkung-beere-gesundheit.html` | `assets/css/tw-main.css` kullanır |
| Tarif | `rezept-gefuellte-weinblaetter.html` | Recipe schema, malzeme listesi, adımlar, yazdır butonu |

Kopyaladıktan sonra **her şeyi** değiştir: title, meta description, canonical, hreflang, og/twitter etiketleri,
breadcrumb, JSON-LD, H1, içerik, görseller, FAQ, ilgili ürün kutuları, sticky bar ürünü.
Sayfada önceki konudan kalan tek bir cümle bile olmamalı (kontrol: eski sayfanın H1'ini yeni dosyada ara).

Prerender blokları (`<!--prerender:...-->`) olduğu gibi kalır; `tools/prerender.py` onları günceller.

## 5. İçerik kuralları

### Dil ve yapı
- Dil: Almanca, "Sie" hitabı. Türkçe adlar ilk geçtiği yerde parantez içinde: "Maulbeermelasse (Dut Pekmezi)".
- Blog: 1.200–1.800 kelime, H2 bölümleri, başta "Das Wichtigste in Kürze" kutusu, sonda 4–6 soruluk FAQ.
- Tarif: giriş (hikaye/köken, 150–250 kelime), malzemeler, adımlar, ipuçları, varyasyonlar, saklama, FAQ (3–5).
- Her sayfa en az **3 iç link** içerir (ilgili ürün sayfası, ilgili tarif/blog, kategori).
- Başlık ≤ 60 karakter, sonu `| Anadoa`. Meta açıklama 120–155 karakter.
- Türkçe–Almanca isim konusu ise başlıkta "… auf Deutsch" ifadesi kullanılır.

### Sağlık ve yasal kurallar (çok önemli)
Ürünler gıda ve kozmetiktir. Almanya'da HWG ve AB Health Claims Yönetmeliği (1924/2006) geçerlidir.

**Yasak:** iyileştirir/heilt, tedavi eder, önler, "gegen [hastalık]", "hilft bei [hastalık]", lindert,
Wundermittel, Antibiotikum, Detox/Entgiftung vaadi, tansiyon/kan şekeri/kolesterol düşürür,
bağışıklığı güçlendirir, kanser, diyabet, böbrek taşı, nörodermatit vb. hastalık adlarıyla fayda iddiası,
çocuklar için herhangi bir sağlık faydası.

**İzinli:** gelenek ("in Anatolien traditionell …"), köken, üretim, tat, kullanım, tarif, kozmetik bakım
("pflegt", "spendet Feuchtigkeit"), ve yalnızca **AB onaylı health claim** cümleleri, birebir şu şekilde:
- Vitamin C: "Vitamin C trägt zu einer normalen Funktion des Immunsystems bei."
- Zink: "Zink trägt zu einer normalen Funktion des Immunsystems bei."
- Eisen: "Eisen trägt zur normalen Bildung von roten Blutkörperchen bei."
- Magnesium: "Magnesium trägt zu einer normalen Muskelfunktion bei."
- Linolsäure: "Linolsäure trägt zur Aufrechterhaltung eines normalen Cholesterinspiegels im Blut bei (bei einer täglichen Aufnahme von 10 g Linolsäure)."
- ALA: "Alpha-Linolensäure trägt zur Aufrechterhaltung eines normalen Cholesterinspiegels im Blut bei (bei einer täglichen Aufnahme von 2 g ALA)."
Sadece ürün o besin öğesinden kayda değer miktarda içeriyorsa kullan.

Araştırmadan bahsedilecekse: "wird in Studien untersucht", "gesicherte Aussagen gibt es noch nicht".
Gerekli yerlerde uyarı: "Bei Beschwerden wenden Sie sich bitte an Ihren Arzt." Ballı ürünler: "erst ab 12 Monaten".
Uçucu yağlar: her zaman seyreltme oranı ve güvenlik notu.

### Puan ve yorumlar
- Yeni sayfalara **hiçbir şekilde** `aggregateRating`, yıldız veya "4.9 / 5.0 (48 Bewertungen)" eklenmez.
  Tarif şablonundaki `aggregateRating` bloğu ve görünür yıldızlar **silinir**.
- Uydurma müşteri yorumu, uydurma uzman, uydurma istatistik yok.

## 6. Schema ve meta

- Blog: `Article` (headline, description, image, `author` = Anadoa Team, publisher, datePublished, dateModified, mainEntityOfPage),
  `BreadcrumbList`, `FAQPage`.
- Tarif: `Recipe` (name, image, description, author = Anadoa Team, datePublished, prepTime, cookTime, totalTime,
  recipeYield, recipeCategory, recipeCuisine "Türkisch", recipeIngredient, recipeInstructions HowToStep, keywords),
  `BreadcrumbList`, `FAQPage`. Kalori bilgisi sadece hesaplanabiliyorsa.
- Yazar bloğu (birebir):
  ```json
  "author": {"@type": "Organization", "name": "Anadoa Team", "url": "https://www.anadoa.com/team.html"}
  ```
- H1'in hemen altında görünür byline (birebir format):
  ```html
  <p class="anadoa-byline text-sm text-ash-light mt-3 mb-4">Von <a href="team.html" class="underline decoration-gold/50 hover:text-gold">Anadoa Team</a> · Veröffentlicht am <time datetime="2026-12-18">18.12.2026</time> · Aktualisiert am <time datetime="2026-12-18">18.12.2026</time></p>
  ```

## 7. Görseller

Her sayfanın bir hero görseli olur (tariflerde zorunlu; Google tarif galerisi görsel ister).

1. **Canva** bağlıysa `generate-image` ile görsel üret (yatay, `LANDSCAPE_3_2`).
   Prompt örneği: "Realistic food photography, [yemek], rustic ceramic, linen, warm wooden table, soft daylight,
   earthy cream and brown tones, no text, no logos." Ürün şişesi/etiketi veya marka logosu çizdirme.
2. Bu ortam Canva'nın tam çözünürlüklü dosyasını indiremiyorsa: sayfada geçici olarak `assets/` içindeki
   konuya en yakın mevcut görseli kullan (`ls assets | grep -i anahtar`) ve PR açıklamasına Canva linkini
   "Görseli değiştir" notuyla ekle. Kullanıcı görseli indirip aynı dosya adıyla `assets/` içine koyar.
3. Yeni bir görsel dosyası eklenirse:
   - `assets/DOSYA.webp` (en fazla 1600 px genişlik, kalite 80)
   - `assets/social/DOSYA.jpg` (1200 px genişlik, kalite 82) → og:image, twitter:image ve JSON-LD `image` bunu kullanır
   - `<img>` etiketlerinde `alt`, `width`, `height`, hero dışında `loading="lazy" decoding="async"`

## 8. Güncellenecek dosyalar (her yeni sayfa için)

| Dosya | Ne yapılır |
|---|---|
| `magazin.html` (blog) / `rezepte.html` (tarif) | Grid'in **başına** mevcut bir kartın kopyasıyla yeni kart |
| `components/latest-blogs.js` / `components/latest-recipes.js` | En yeni 4 kartı göster: yeniyi başa ekle, sondakini çıkar |
| `components/nav.js` → `searchIndex` | Yeni kayıt: title, description (≤140 karakter + "..."), h1, url, image, category ("Ratgeber & Wissen" veya "Rezepte & Kulinarik"), keywords, isProduct: false |
| `sitemap.xml` | Yeni `<url>` (lastmod bugünün tarihi) |
| İlgili ürün sayfaları | 1–2 ürün sayfasına yeni yazıya bağlam içi link ("Passendes Rezept: …") |
| `docs/content-plan.md` | Kutuyu işaretle, "Yayınlananlar"a ekle |
| `llms.txt` | `python3 tools/gen_llms.py` ile otomatik |

### Mağaza linkleri
- Sadece `docs/shop-handles.txt` içindeki handle'lar kullanılır. Format:
  `https://anadoanaturhaus.com/products/HANDLE?utm_source=anadoa.com&amp;utm_medium=referral&amp;utm_campaign=SAYFA-ADI`
  (`SAYFA-ADI` = dosya adı, `.html` olmadan)
- Amazon linkleri yalnızca link listesindeki ASIN'lerle (mevcut sayfalardan kopyala), mağaza butonundan **sonra**,
  ikincil stilde (`bg-white text-mocha border-2 border-mocha/30`).

## 9. PR açıklaması

```
## Bu haftanın içerikleri (YYYY-MM-DD)

Blog:
- [Başlık](https://www.anadoa.com/dosya.html) – hedef sorgu: "...", ~X kelime, linklenen ürün: ...
Tarif:
- ...

Görseller:
- dosya.html: Canva görseli → [Open generated image](link)  (sayfada geçici olarak assets/xxx.webp)

Kontroller: tools/check.py ✓, tarayıcı testi ✓
```

## 10. Yapılmayacaklar

- Mevcut sayfaları silmek, URL değiştirmek, yasal sayfalara (Impressum, Datenschutz, AGB) dokunmak.
- `main` branch'e doğrudan push veya PR'ı merge etmek.
- Sağlık iddiası, sahte puan, uydurma kaynak.
