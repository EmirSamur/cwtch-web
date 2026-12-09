# CWTCH · İlan Platformu

**Emlak, vasıta ve ikinci el ilanlarının verilip arandığı bir web uygulaması.**
React, TypeScript ve Tailwind CSS ile geliştirildi. Veriler tarayıcının LocalStorage'ında saklanır.

🔗 **Canlı demo:** https://yeniilanlar.netlify.app

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

![CWTCH ana sayfa](docs/screenshots/01-ana-sayfa.jpg)

---

## Ekran görüntüleri

| İlanlar (Listele) | İlan detayı |
|---|---|
| ![İlanlar sayfası](docs/screenshots/03-ilanlar.jpg) | ![İlan detayı](docs/screenshots/04-ilan-detayi.jpg) |
| **İlan ver (Ekle)** | **İlanlarım (Güncelle / Sil)** |
| ![İlan ver formu](docs/screenshots/05-ilan-ver.jpg) | ![İlanlarım sayfası](docs/screenshots/06-ilanlarim.jpg) |

![Vitrin](docs/screenshots/02-vitrin.jpg)

İlanlar sayfasındaki ortadaki kartta, kartın üzerine gelindiğinde iki kolun içeri kapanıp ilanı "sardığı" an görülüyor.

---

## Proje hakkında

*Cwtch*, Galce'de "kucaklama, güvenli yer" anlamına gelir (okunuşu: **kuç**). Logodaki iki kol, ortadaki kareyi sarar. Site bu fikir üzerine tasarlandı: her ilan logodaki iki kolun arasında "tutulur".

- Bir ilan kartının üzerine gelince iki kol dışarıdan içeri kapanır ve fotoğraf hafifçe "sıkılır".
- Favori butonu logonun kendisidir. Bir ilanı favoriye eklemek, kolların arasındaki kareyi doldurmaktır.
- Ana sayfadaki arama kutusu logonun kolları arasında durur ve kollar yavaşça "nefes alır".
- Liste kartındaki fotoğraf, ilan detay sayfasındaki büyük fotoğrafa dönüşerek açılır (View Transitions API).

Renkler: marka renkleri (mürekkep `#141414`, krem `#F6F3EE`) ve vurgu rengi olarak Pantone'un 2027 yılının rengi **Aqua Splash** (`#85CED1`).

## CRUD işlemleri

| İşlem | Nerede | Açıklama |
|---|---|---|
| **Ekle** | `/ilan-ver` | 5 adımlı form: kategori, ilan bilgileri, kategoriye özel alanlar, fotoğraflar, iletişim. Sağda canlı önizleme. |
| **Listele** | `/ilanlar`, `/`, `/ilanlarim`, `/favoriler` | Kelime, kategori, alt kategori, şehir ve fiyat aralığı ile filtreleme; 4 farklı sıralama; ızgara ve liste görünümü. |
| **Güncelle** | `/ilan/:id/duzenle` | Form mevcut bilgilerle dolu açılır, değişiklikler kaydedilir. |
| **Sil** | İlan detayı ve İlanlarım | Onay penceresinden sonra ilan kalıcı olarak silinir. |

## Özellikler

- **Kategoriye özel alanlar:** Emlakta m² ve oda sayısı, vasıtada yıl, km, yakıt ve vites, ikinci elde durum ve garanti
- **Fotoğraf yükleme:** Sürükle-bırak, kapak fotoğrafı seçme. Fotoğraflar tarayıcıda küçültülüp sıkıştırılır (LocalStorage sınırı için).
- **Form doğrulama:** Alan bazlı hata mesajları, ilk hatalı alana otomatik odaklanma
- **Favoriler:** Bütün sayfalarda anında güncellenir
- **Filtreler URL'de:** Filtrelenmiş bir listeyi linkiyle paylaşmak mümkün (`/ilanlar?category=emlak&city=Van`)
- **Örnek veriler:** Site ilk açıldığında 16 örnek ilan yüklenir. "İlanlarım" sayfasından sıfırlanabilir.
- **Erişilebilirlik:** Klavyeyle tam kullanım, "içeriğe geç" linki, görünür odak çerçevesi, ekran okuyucu etiketleri, azaltılmış hareket desteği
- **Mobil uyumlu:** Telefonda ayrı menü, alttan açılan filtre paneli, dokunmatik ekrana göre uyarlanmış etkileşimler

## Kullanılan teknolojiler

| Teknoloji | Neden |
|---|---|
| **React 19** | Bileşen tabanlı arayüz |
| **TypeScript** | Veri tipleri `interfaces/` klasöründe tanımlı, hatalar derleme sırasında yakalanır |
| **Tailwind CSS 4** | Tasarım token'ları (`@theme`) ve utility sınıfları |
| **React Router 7** | Sayfa yönlendirme ve sayfa geçiş animasyonları |
| **Vite** | Geliştirme sunucusu ve build |
| **LocalStorage** | Veri saklama (sunucu gerekmez) |

## Kurulum

Gereksinim: [Node.js](https://nodejs.org/) 20 veya üzeri

```bash
git clone https://github.com/EmirSamur/cwtch-web.git
cd cwtch-web
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Yayın için `dist/` klasörüne derler |
| `npm run preview` | Derlenmiş sürümü yerelde çalıştırır |
| `npm run lint` | Kod kontrolü (oxlint) |

## Netlify'da yayınlama

Proje Netlify'a hazır gelir (`netlify.toml`):

1. Netlify'da **Add new project → Import an existing project → GitHub** seçilir ve bu repo bağlanır.
2. Build ayarları `netlify.toml`'dan otomatik okunur: komut `npm run build`, klasör `dist`.
3. **Deploy** ile site yayına alınır. Her `git push`'ta site otomatik güncellenir.

Tek sayfa uygulaması olduğu için tüm adresler `index.html`'e yönlendirilir (`netlify.toml` ve `public/_redirects`). Böylece `/ilanlar` gibi bir sayfa yenilendiğinde 404 hatası alınmaz.

## Klasör yapısı

```
src/
├── components/        # Tekrar kullanılan arayüz parçaları
│   ├── ListingCard.tsx      # İlan kartı (kolların kapandığı kart)
│   ├── ListingForm.tsx      # Ekle ve Güncelle formu
│   ├── FilterPanel.tsx      # Filtreler
│   ├── ImageUploader.tsx    # Fotoğraf yükleme
│   ├── FavoriteButton.tsx   # Logo şeklindeki favori butonu
│   ├── ConfirmDialog.tsx    # Silme onayı
│   ├── Header.tsx, Footer.tsx, Layout.tsx, Toast.tsx …
├── pages/             # Her adres için bir sayfa
│   ├── HomePage.tsx           /
│   ├── ListingsPage.tsx       /ilanlar
│   ├── ListingDetailPage.tsx  /ilan/:id
│   ├── CreateListingPage.tsx  /ilan-ver
│   ├── EditListingPage.tsx    /ilan/:id/duzenle
│   ├── MyListingsPage.tsx     /ilanlarim
│   ├── FavoritesPage.tsx      /favoriler
│   └── NotFoundPage.tsx       404
├── interfaces/        # TypeScript tipleri (Listing, Category, ListingFilters …)
├── services/
│   └── listingStore.ts      # LocalStorage CRUD katmanı
├── hooks/             # useListings, useFavorites, useTitle, useInView
├── data/              # Kategoriler, şehirler, örnek ilanlar
├── utils/             # Fiyat/tarih biçimleme, filtreleme, fotoğraf sıkıştırma
└── index.css          # Tasarım token'ları ve bileşen stilleri
```

Tasarım kararları (renk, tipografi, grid, hareket) `DESIGN.md` dosyasında anlatılıyor.

## Notlar

- İlanlar ve satıcılar **kurgusaldır**. Örnek ilan fotoğrafları [Unsplash](https://unsplash.com)'tan bağlantı olarak kullanılır. Bir fotoğraf açılamazsa yerine kategoriye özel kapak görünür.
- Veriler yalnızca o tarayıcıda saklanır. Başka bir cihazdan girildiğinde örnek ilanlar görünür.
- CWTCH logosu ve marka kimliği Emir Samur'a aittir.

---

**Geliştiren:** Emir Samur · Software Persona Web Geliştirme (JavaScript) Projesi
