# CWTCH — Tasarım Notları

## Brief

- **Ne:** CWTCH, Emlak, Vasıta ve İkinci El kategorilerinde ilan verilip aranabilen bir ilan platformu (web).
- **Kimin için:** Bir şey satmak ya da almak isteyen sıradan kullanıcılar. Mobilde de rahat kullanılmalı.
- **Sitenin işi:** 3 saniyede "burada ilan var, arayabilirim, ilan verebilirim" dedirtmek. İlan ver, listele, düzenle, sil (CRUD) eksiksiz çalışmalı.
- **Kısıtlar:** React + Vite + TypeScript, Tailwind CSS, veriler LocalStorage'da, Netlify'da statik yayın. Marka kılavuzu: gradyan, gölge, neon yok. Logo dosyadan kullanılır, yeniden çizilmez.
- **Varsayımlar:** Örnek ilanlar kurgusaldır (placeholder). Fotoğraflar Unsplash'tan bağlantı ile gelir. Fotoğraf yüklenemezse kategoriye özel tipografik kapak gösterilir.

## Konsept

Üç konsept değerlendirildi:

| | Fikir | Dayanak | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. İsim | *Cwtch* Galcede "kucaklama, güvenli yer" demek. Logo da iki kolun ortadaki kareyi sarması. Sitedeki her ilan bu iki kolun arasında "tutulur". | Markanın adı ve logosu | Bir ilana gelindiğinde iki kol içeri kapanıp ilanı sarar. Favoriye eklemek ilanı "kucaklamak"tır. | 4 / 5 / 5 / 1 |
| B. Pazar yeri (yer) | Van'ın çarşısı gibi: ilanlar tezgâhlara dizilir, kategori = sokak | Kurucunun şehri | Kategoriler arası geçişte tezgâh kepengi açılır | 3 / 3 / 3 / 3 |
| C. Formal | Her ilan tek satır, site bir dev ilan defteri | İlan = satır mantığı | Satır açılınca fotoğraf satırın içinden büyür | 3 / 3 / 4 / 4 |

**Seçim: A.** Markanın kendi anlamından doğuyor, başka bir platforma taşınamaz, layout'tan mikro etkileşime kadar karar üretiyor. C'den bir detay alındı: "İlanlarım" sayfası satır mantığıyla çalışır.

```
Idea:        Her ilan, CWTCH logosundaki iki kolun arasında güvenle tutulur.
Metaphor:    Kucaklama: iki kol + ortada tutulan şey (logo: [■]).
Signature:   İlan kartına gelince (hover/focus) iki kol dışarıdan içeri kapanır, fotoğraf hafifçe
             "sıkılır" (scale .96). Favoriye eklemek = kolların arasındaki kareyi aqua ile doldurmak.
             Ana sayfadaki arama kutusu logonun kendisidir: kolların arasında arama yapılır.
Emotion:     Sakin, güvenli, düzenli. Kalabalık ilan sitelerinin tersine nefes alan bir pazar.
Motion verb: "Sarmak": kollar içeri kapanır, tutulan şey yerine oturur. Kısa, yumuşak, yaylanmadan.
Screenshot:  Ana sayfa hero: dev cümle + logonun kolları arasında duran arama kutusu.
```

**Idle (dururken hareket):** Hero'daki arama kutusunun kolları yavaşça "nefes alır" (±3 px).
Kavramın kendisi hareket ediyor, ek dekor yok. Reduced motion'da kapalı.

**Yükleyici (loader) yok, WebGL yok.** Bu bir ürün/uygulama sitesi; zanaat tipografi, düzen ve
etkileşimde. Sayfa geçişleri View Transitions API ile: liste kartındaki fotoğraf, detay
sayfasının büyük fotoğrafına dönüşür (shared element).

## Sistem

### Renkler

| Rol | HEX | Not |
|---|---|---|
| ground (krem) | `#F6F3EE` | Marka kreması, ana zemin |
| paper | `#FFFFFF` | Form alanları, paneller |
| ink (mürekkep) | `#141414` | Metin, logo, koyu zemin |
| muted | `#5C5852` | İkincil metin (kremde 6.4:1) |
| line | `#DDD8CF` | İnce çizgiler |
| accent (Aqua Splash) | `#85CED1` | Pantone 2027. Yalnız dolgu olarak: birincil buton, favori kare, seçili filtre, fiyat rozeti. Üstünde her zaman ink metin (11:1). |
| accent-ink | `#256B6E` | Aqua'nın metin olarak gerektiği nadir yerler (kremde 5.6:1) |
| danger | `#A1271D` | Silme |

Marka kılavuzundaki konyak (`#C27A3E`) kullanılmadı: kullanıcının isteğiyle logonun siyah versiyonu
kullanılıyor, vurgu rengi Aqua Splash.

Genericness notu: "Krem zemin" AI-varsayılanlarından biri, ama burada markanın kendi zemin rengi.
Onu klişeden ayıran: serif yok, terracotta yok; tek grotesk + soğuk aqua vurgu.

### Tipografi

- **Schibsted Grotesk (variable, 400–900)**: tek aile. Türkçe karakterleri tam destekler.
  Display 800, başlıklar 700, metin 400/500. Fiyat ve sayılarda `tabular-nums`.
- Ölçek (akışkan):
  - display: `clamp(2.6rem, 6.6vw, 6.25rem)`, tracking -0.045em, leading 0.92
  - h2: `clamp(1.75rem, 3.4vw, 2.9rem)`, tracking -0.035em, leading 1
  - h3: 1.25rem, tracking -0.015em
  - body: 17px / 1.55
  - small (meta, etiket): 13–14px

### Grid ve ritim

- 12 kolon, gutter `clamp(16px, 2.2vw, 32px)`, dış boşluk = gutter. Max genişlik 1440 px.
- Hizalama çizgileri: kolon 1 ve kolon 8. Başlıklar 1'den, yan metinler 8'den başlar.
- Bölüm boşlukları değişken: sıkı (64), normal (112), geniş (176).

### Şekil

- Tek radius kuralı: **14 px** her kap (kart görseli, panel, buton, input). İç öğeler 8 px.
  Logo karesinin oranından (rx 9 / 56).
- Kollar (bracket): 4 px ink kenarlık, uçlar yuvarlak. Logonun kolunun CSS karşılığı.

### Hareket

- Tek easing: `cubic-bezier(.22, 1, .36, 1)` ("sarma").
- Süreler: küçük 180 ms, orta 320 ms, büyük 560 ms. Büyük şeyler daha yavaş.
- Hover dilleri (rol başına bir):
  - İlan kartı: kollar içeri kapanır + görsel .96 (signature).
  - Birincil buton (aqua/ink): içteki metin satırı yukarı kayar, aynısı alttan gelir (roll).
  - Nav linkleri: alt çizgi soldan çizilir.
  - Utility linkler (footer): sadece renk.
- Reduced motion: tüm geçişler kapalı, view transition yok, içerik tam görünür.

## Kompozisyon

```
ANA SAYFA
┌───────────────────────────────────────────────────────────┐
│ [■] CWTCH   İlanlar Emlak Vasıta İkinci el   ♡ İlanlarım [İlan ver] │
├───────────────────────────────────────────────────────────┤
│ Ev, araba, eşya.                     (statement, col 1–9)  │
│ Ne arıyorsan, burada güvende.                              │
│ ┃ [ ne arıyorsun?            | şehir ▾ |  Ara ] ┃  ← kollar │
│ hızlı: Satılık daire · Otomobil · Telefon …                │
├───────────────────────────────────────────────────────────┤
│ KATEGORİLER: index list, 3 dev satır + hover'da önizleme   │
│ Emlak ............................. 6 ilan   [foto]        │
├───────────────────────────────────────────────────────────┤
│ VİTRİN: galeri duvarı — 1 büyük (7 kol) + 2 küçük üst üste │
├───────────────────────────────────────────────────────────┤
│ EN YENİ: 4'lü grid kart (kollar hover'da kapanır)          │
├───────────────────────────────────────────────────────────┤
│ FOOTER (ink): "Elindekini başkası sarsın." CTA + beyaz logo │
└───────────────────────────────────────────────────────────┘

İLANLAR              DETAY                    İLAN VER / DÜZENLE
┌────┬──────────┐    ┌───────────┬──────┐     ┌──────────┬──────┐
│filt│ sonuç    │    │ galeri    │ fiyat│     │ form     │ canlı│
│ re │ grid/list│    │ (7 kol)   │ satıcı│    │ adımları │ önizl│
│    │          │    │ özellikler│ (sticky)│  │          │ eme  │
└────┴──────────┘    └───────────┴──────┘     └──────────┴──────┘
```

Telefonda (390 px): üst bar + "Menü" overlay, filtreler alttan açılan panel, kartlar tek/iki
kolon, kollar hover yerine görünür olduklarında (scroll ile ekrana girince) bir kez kapanır.
